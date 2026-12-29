var Hg=0,Ed=1,Wg=2;var yl=1,Xg=2,Wo=3,ss=0,Xn=1,or=2,ks=0,os=1,Ad=2,Cd=3,Rd=4,qg=5;var Gs=100,Yg=101,Zg=102,Jg=103,$g=104,Kg=200,jg=201,Qg=202,e0=203,Pd=204,Id=205,t0=206,n0=207,i0=208,r0=209,s0=210,o0=211,a0=212,l0=213,c0=214,nh=0,ih=1,rh=2,Lo=3,sh=4,oh=5,ah=6,lh=7,Ld=0,h0=1,u0=2,ar=0,Dd=1,Nd=2,Fd=3,Vs=4,Ud=5,Od=6,Bd=7;var zd=300,Rr=301,as=302,Ml=303,Sl=304,ch=1e3,ji=1001,hh=1002,Jt=1003,Xh=1004;var kd=1005;var Vn=1006,f0=1007;var Hs=1008;var ti=1009,Gd=1010,Vd=1011,Xo=1012,qh=1013,Vi=1014,Ri=1015,Hi=1016,Yh=1017,Zh=1018,Ws=1020,Hd=35902,Wd=35899,Xd=1021,qd=1022,Wi=1023,tr=1026,lr=1027,Yd=1028,Jh=1029,ls=1030,$h=1031;var Kh=1033,bl=33776,wl=33777,Tl=33778,El=33779,jh=35840,Qh=35841,eu=35842,tu=35843,nu=36196,iu=37492,ru=37496,su=37488,ou=37489,Al=37490,au=37491,lu=37808,cu=37809,hu=37810,uu=37811,fu=37812,du=37813,pu=37814,mu=37815,gu=37816,_u=37817,xu=37818,vu=37819,yu=37820,Mu=37821,Su=36492,bu=36494,wu=36495,Tu=36283,Eu=36284,Cl=36285,Au=36286;var Ha=2300,uh=2301,eh=2302,dd=2303,pd=2400,md=2401,gd=2402;var d0=3200;var Cu=0,p0=1,Pr="",Mn="srgb",Wa="srgb-linear",Xa="linear",Lt="srgb";var th=7680;var m0=519,g0=512,_0=513,x0=514,Zd=515,v0=516,y0=517,Jd=518,$d=519,M0=35044;var Kd="300 es",Ci=2e3,Do=2001;function Fv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var Uv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uv.Float16Array=Float16Array);function Ov(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function qa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function S0(){let r=qa("canvas");return r.style.display="block",r}var sg={},No=null;function jd(...r){let e="THREE."+r.shift();No?No("log",e,...r):console.log(e,...r)}function b0(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function lt(...r){r=b0(r);let e="THREE."+r.shift();if(No)No("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ht(...r){r=b0(r);let e="THREE."+r.shift();if(No)No("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Qi(...r){let e=r.join(" ");e in sg||(sg[e]=!0,lt(...r))}function w0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var T0={[nh]:nh,[rh]:ah,[sh]:sh,[Lo]:oh,[ih]:ih,[ah]:rh,[lh]:lh,[oh]:Lo},nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zf=Math.PI/180,fh=180/Math.PI;function qo(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function yt(r,e,t){return Math.max(e,Math.min(t,r))}function Bv(r,e){return(r%e+e)%e}function kf(r,e,t){return(1-t)*r+t*e}function Ru(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Qd(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Qd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function kv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Qd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var sp=class sp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sp.prototype.isVector2=!0;var De=sp,ir=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let _=1-a;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);_=Math.sin(_*M)/S,a=Math.sin(a*M)/S,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+x*a}else{l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},op=class op{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(og.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(og.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gf.copy(this).projectOnVector(e),this.sub(Gf)}reflect(e){return this.sub(Gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};op.prototype.isVector3=!0;var z=op,Gf=new z,og=new ir,ap=class ap{constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],_=i[6],M=i[1],S=i[4],v=i[7],E=i[2],b=i[5],g=i[8];return s[0]=o*x+a*M+l*E,s[3]=o*m+a*S+l*b,s[6]=o*_+a*v+l*g,s[1]=c*x+h*M+d*E,s[4]=c*m+h*S+d*b,s[7]=c*_+h*v+d*g,s[2]=u*x+f*M+p*E,s[5]=u*m+f*S+p*b,s[8]=u*_+f*v+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vf.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vf.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ap.prototype.isMatrix3=!0;var ft=ap,Vf=new ft,ag=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lg=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gv(){let r={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(i.r=Io(i.r),i.g=Io(i.g),i.b=Io(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pr?Xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Wa]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:ag,fromXYZ:lg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:ag,fromXYZ:lg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),r}var St=Gv();function Tr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Io(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xo,dh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xo===void 0&&(xo=qa("canvas")),xo.width=e.width,xo.height=e.height;let i=xo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=xo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tr(t[n]/255)*255):t[n]=Tr(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vv=0,Fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=qo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Hf(i[o].image)):s.push(Hf(i[o]))}else s=Hf(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?dh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Hv=0,Wf=new z,ei=class r extends nr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ji,i=ji,s=Vn,o=Hs,a=Wi,l=ti,c=r.DEFAULT_ANISOTROPY,h=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=qo(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wf).x}get height(){return this.source.getSize(Wf).y}get depth(){return this.source.getSize(Wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ch:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ch:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=zd;ei.DEFAULT_ANISOTROPY=1;var lp=class lp{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(f+1)/2,E=(_+1)/2,b=(h+u)/4,g=(d+x)/4,y=(p+m)/4;return S>v&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=b/n,s=g/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=y/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=g/s,i=y/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lp.prototype.isVector4=!0;var Vt=lp,ph=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ei({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ph{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ya=class extends ei{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends ei{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wh=class Wh{constructor(e,t,n,i,s,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,d,u,f,p,x,m)}set(e,t,n,i,s,o,a,l,c,h,d,u,f,p,x,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/vo.setFromMatrixColumn(e,0).length(),s=1/vo.setFromMatrixColumn(e,1).length(),o=1/vo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wv,e,Xv)}lookAt(e,t,n){let i=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Jr.crossVectors(n,hi),Jr.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Jr.crossVectors(n,hi)),Jr.normalize(),bc.crossVectors(hi,Jr),i[0]=Jr.x,i[4]=bc.x,i[8]=hi.x,i[1]=Jr.y,i[5]=bc.y,i[9]=hi.y,i[2]=Jr.z,i[6]=bc.z,i[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],_=n[14],M=n[3],S=n[7],v=n[11],E=n[15],b=i[0],g=i[4],y=i[8],A=i[12],w=i[1],L=i[5],R=i[9],N=i[13],F=i[2],B=i[6],X=i[10],O=i[14],Y=i[3],q=i[7],D=i[11],de=i[15];return s[0]=o*b+a*w+l*F+c*Y,s[4]=o*g+a*L+l*B+c*q,s[8]=o*y+a*R+l*X+c*D,s[12]=o*A+a*N+l*O+c*de,s[1]=h*b+d*w+u*F+f*Y,s[5]=h*g+d*L+u*B+f*q,s[9]=h*y+d*R+u*X+f*D,s[13]=h*A+d*N+u*O+f*de,s[2]=p*b+x*w+m*F+_*Y,s[6]=p*g+x*L+m*B+_*q,s[10]=p*y+x*R+m*X+_*D,s[14]=p*A+x*N+m*O+_*de,s[3]=M*b+S*w+v*F+E*Y,s[7]=M*g+S*L+v*B+E*q,s[11]=M*y+S*R+v*X+E*D,s[15]=M*A+S*N+v*O+E*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],_=e[15],M=l*f-c*u,S=a*f-c*d,v=a*u-l*d,E=o*f-c*h,b=o*u-l*h,g=o*d-a*h;return t*(x*M-m*S+_*v)-n*(p*M-m*E+_*b)+i*(p*S-x*E+_*g)-s*(p*v-x*b+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],_=e[15],M=t*a-n*o,S=t*l-i*o,v=t*c-s*o,E=n*l-i*a,b=n*c-s*a,g=i*c-s*l,y=h*x-d*p,A=h*m-u*p,w=h*_-f*p,L=d*m-u*x,R=d*_-f*x,N=u*_-f*m,F=M*N-S*R+v*L+E*w-b*A+g*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(a*N-l*R+c*L)*B,e[1]=(i*R-n*N-s*L)*B,e[2]=(x*g-m*b+_*E)*B,e[3]=(u*b-d*g-f*E)*B,e[4]=(l*w-o*N-c*A)*B,e[5]=(t*N-i*w+s*A)*B,e[6]=(m*v-p*g-_*S)*B,e[7]=(h*g-u*v+f*S)*B,e[8]=(o*R-a*w+c*y)*B,e[9]=(n*w-t*R-s*y)*B,e[10]=(p*b-x*v+_*M)*B,e[11]=(d*v-h*b-f*M)*B,e[12]=(a*A-o*L-l*y)*B,e[13]=(t*L-n*A+i*y)*B,e[14]=(x*S-p*E-m*M)*B,e[15]=(h*E-d*S+u*M)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,p=s*d,x=o*h,m=o*d,_=a*d,M=l*c,S=l*h,v=l*d,E=n.x,b=n.y,g=n.z;return i[0]=(1-(x+_))*E,i[1]=(f+v)*E,i[2]=(p-S)*E,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(u+_))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(p+S)*g,i[9]=(m-M)*g,i[10]=(1-(u+x))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=vo.set(i[0],i[1],i[2]).length(),a=vo.set(i[4],i[5],i[6]).length(),l=vo.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Oi.copy(this);let c=1/o,h=1/a,d=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,t.setFromRotationMatrix(Oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=Ci,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Ci)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Do)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Ci,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Ci)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Do)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wh.prototype.isMatrix4=!0;var Pt=Wh,vo=new z,Oi=new Pt,Wv=new z(0,0,0),Xv=new z(1,1,1),Jr=new z,bc=new z,hi=new z,cg=new Pt,hg=new ir,di=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hg.setFromEuler(this),this.setFromQuaternion(hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qv=0,ug=new z,yo=new ir,yr=new Pt,wc=new z,Fa=new z,Yv=new z,Zv=new ir,fg=new z(1,0,0),dg=new z(0,1,0),pg=new z(0,0,1),mg={type:"added"},Jv={type:"removed"},Mo={type:"childadded",child:null},Xf={type:"childremoved",child:null},qf=!0,Yf=!0,Hn=class r extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new z,t=new di,n=new ir,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new ft}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=qf,this.matrixWorldAutoUpdate=Yf,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(fg,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(pg,e)}translateOnAxis(e,t){return ug.copy(e).applyQuaternion(this.quaternion),this.position.add(ug.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fg,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(pg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wc.copy(e):wc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(Fa,wc,this.up):yr.lookAt(wc,Fa,this.up),this.quaternion.setFromRotationMatrix(yr),i&&(yr.extractRotation(i.matrixWorld),yo.setFromRotationMatrix(yr),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mg),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jv),Xf.child=e,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mg),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,Yv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,Zv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yf=e}};Hn.DEFAULT_UP=new z(0,1,0);var Sn=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$v={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($v)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Zf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=St.workingColorSpace){if(e=Bv(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Zf(o,s,e+1/3),this.g=Zf(o,s,e),this.b=Zf(o,s,e-1/3)}return St.colorSpaceToWorking(this,i),this}setStyle(e,t=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=E0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return St.workingToColorSpace(In.copy(this),e),Math.round(yt(In.r*255,0,255))*65536+Math.round(yt(In.g*255,0,255))*256+Math.round(yt(In.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Mn){St.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Ps),Bi.s===0&&(Bi.h=Ps.h),Ps.s===0&&(Ps.h=Bi.h);let n=kf(Bi.h,Ps.h,t),i=kf(Bi.s,Ps.s,t),s=kf(Bi.l,Ps.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ct;ct.NAMES=E0;var Er=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new z,Mr=new z,Jf=new z,Sr=new z,So=new z,bo=new z,gg=new z,$f=new z,Kf=new z,jf=new z,Qf=new Vt,ed=new Vt,td=new Vt,Ja=class r{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zi.subVectors(e,t),i.cross(zi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){zi.subVectors(i,t),Mr.subVectors(n,t),Jf.subVectors(e,t);let o=zi.dot(zi),a=zi.dot(Mr),l=zi.dot(Jf),c=Mr.dot(Mr),h=Mr.dot(Jf),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sr.x),l.addScaledVector(o,Sr.y),l.addScaledVector(a,Sr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Qf.setScalar(0),ed.setScalar(0),td.setScalar(0),Qf.fromBufferAttribute(e,t),ed.fromBufferAttribute(e,n),td.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Qf,s.x),o.addScaledVector(ed,s.y),o.addScaledVector(td,s.z),o}static isFrontFacing(e,t,n,i){return zi.subVectors(n,t),Mr.subVectors(e,t),zi.cross(Mr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),zi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;So.subVectors(i,n),bo.subVectors(s,n),$f.subVectors(e,n);let l=So.dot($f),c=bo.dot($f);if(l<=0&&c<=0)return t.copy(n);Kf.subVectors(e,i);let h=So.dot(Kf),d=bo.dot(Kf);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(So,o);jf.subVectors(e,s);let f=So.dot(jf),p=bo.dot(jf);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(bo,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return gg.subVectors(s,i),a=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(gg,a);let _=1/(m+x+u);return o=x*_,a=u*_,t.copy(n).addScaledVector(So,o).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tc.copy(n.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ua),Ec.subVectors(this.max,Ua),wo.subVectors(e.a,Ua),To.subVectors(e.b,Ua),Eo.subVectors(e.c,Ua),!nd(Kv,wo,To,Eo,Ec)))return!1;$r.subVectors(To,wo),Kr.subVectors(Eo,To),Is.subVectors(wo,Eo);let t=[0,-$r.z,$r.y,0,-Kr.z,Kr.y,0,-Is.z,Is.y,$r.z,0,-$r.x,Kr.z,0,-Kr.x,Is.z,0,-Is.x,-$r.y,$r.x,0,-Kr.y,Kr.x,0,-Is.y,Is.x,0];return nd(t,wo,To,Eo,Ec)?(Ac.crossVectors($r,Kr),t=[Ac.x,Ac.y,Ac.z],nd(t,wo,To,Eo,Ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},br=[new z,new z,new z,new z,new z,new z,new z,new z],ki=new z,Tc=new Qr,wo=new z,To=new z,Eo=new z,$r=new z,Kr=new z,Is=new z,Ua=new z,Ec=new z,Ac=new z,Ls=new z,Kv=[1,0,0,0,1,0,0,0,1];function nd(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ls.fromArray(r,s);let a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new z,Cc=new De,jv=0,er=class extends nr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=M0,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?Qd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kv(e,this.array)}};var $a=class extends er{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ka=class extends er{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends er{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qv=new Qr,Oa=new z,id=new z,es=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Oa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(id)),this.expandByPoint(Oa.copy(e.center).sub(id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ey=0,Ai=new Pt,rd=new Hn,Ao=new z,ui=new Qr,Ba=new Qr,$i=new z,Rc=new z,Pc=new z,bn=class r extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fv(e)?Ka:$a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Rc.addVectors(this.boundingBox.min,ui.min),Pc.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Rc),this.boundingBox.expandByPoint(Pc)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ba.setFromBufferAttribute(a),this.morphTargetsRelative?(Rc.addVectors(ui.min,Ba.min),Pc.addVectors(ui.max,Ba.max),ui.expandByPoint(Rc),ui.expandByPoint(Pc)):(ui.expandByPoint(Ba.min),ui.expandByPoint(Ba.max))}ui.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)$i.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared($i));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$i.fromBufferAttribute(a,c),l&&(Ao.fromBufferAttribute(e,c),$i.add(Ao)),i=Math.max(i,n.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new er(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new z,l[A]=new z;let h=new z,d=new z,u=new z,f=new De,p=new De,x=new De,m=new z,_=new z;function M(A,w,L){c[A]=c[w]=c[L]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,L),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,w),x.fromBufferAttribute(s,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(R),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(R),a[A].add(m),a[w].add(m),a[L].add(m),l[A].add(_),l[w].add(_),l[L].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,w=S.length;A<w;++A){let L=S[A],R=L.start,N=L.count;for(let F=R,B=Math.min(e.count,R+N);F<B;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new z,E=new z,b=new z,g=new z;function y(A){b.fromBufferAttribute(i,A),g.copy(b);let w=a[A];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),E.crossVectors(g,w);let R=E.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,w=n.count;A<w;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new er(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$i.fromBufferAttribute(e,t),$i.normalize(),e.setXYZ(t,$i.x,$i.y,$i.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new er(u,h,d)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sd=new z,ty=new z,ny=new ft,Gi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sd.subVectors(n,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(sd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ny.getNormalMatrix(e),i=this.coplanarPoint(sd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iy=0,rr=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=qo(),this.name="",this.type="Material",this.blending=os,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pd,this.blendDst=Id,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=th,this.stencilZFail=th,this.stencilZPass=th,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wr=new z,od=new z,Ic=new z,Lc=new z,Oo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){od.copy(e).add(t).multiplyScalar(.5),Ic.copy(t).sub(e).normalize(),Lc.copy(this.origin).sub(od);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ic),a=Lc.dot(this.direction),l=-Lc.dot(Ic),c=Lc.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(od).addScaledVector(Ic,u),f}intersectSphere(e,t){if(e.radius<0)return null;wr.subVectors(e.center,this.origin);let n=wr.dot(this.direction),i=wr.dot(wr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,_=n.x-o.x,M=n.y-o.y,S=n.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),g,y,A,w,L,R,N,F,B,X,O,Y;if(v>=E&&v>=b?(A=l,R=d,B=p,Y=_,l>=0?(g=c,y=h,w=u,L=f,N=x,F=m,X=M,O=S):(g=h,y=c,w=f,L=u,N=m,F=x,X=S,O=M)):E>=b?(A=c,R=u,B=x,Y=M,c>=0?(g=h,y=l,w=f,L=d,N=m,F=p,X=S,O=_):(g=l,y=h,w=d,L=f,N=p,F=m,X=_,O=S)):(A=h,R=f,B=m,Y=S,h>=0?(g=l,y=c,w=d,L=u,N=p,F=x,X=_,O=M):(g=c,y=l,w=u,L=d,N=x,F=p,X=M,O=_)),A===0)return null;let q=g/A,D=y/A,de=1/A,Ae=w-q*R,Ze=L-D*R,K=N-q*B,Me=F-D*B,Ce=X-q*Y,Re=O-D*Y,xe=Ce*Me-Re*K,Pe=Ae*Re-Ze*Ce,Je=K*Ze-Me*Ae;if(i){if(xe<0||Pe<0||Je<0)return null}else if((xe<0||Pe<0||Je<0)&&(xe>0||Pe>0||Je>0))return null;let Ne=xe+Pe+Je;if(Ne===0)return null;let $e=de*(xe*R+Pe*B+Je*Y);return(Ne>0?$e<0:$e>0)?null:this.at($e/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bo=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_g=new Pt,Ds=new Oo,Dc=new es,xg=new z,Nc=new z,Fc=new z,Uc=new z,vg=new z,yg=new z,Mg=new z,Oc=new De,Bc=new De,zc=new De,ad=new Vt,kc=new Vt,Sg=new z,Gc=new z,Wn=class extends Hn{constructor(e=new bn,t=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){kc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(ad.fromBufferAttribute(o[c],t),a?kc.addScaledVector(ad,d):kc.addScaledVector(ad.sub(n),d))}n.add(kc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(s),Ds.copy(e.ray).recast(e.near),!(Dc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Dc,xg)===null||Ds.origin.distanceToSquared(xg)>(e.far-e.near)**2))&&(_g.copy(s).invert(),Ds.copy(e.ray).applyMatrix4(_g),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],_=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=S;v<E;v+=3){let b=a.getX(v),g=a.getX(v+1),y=a.getX(v+2);i=Vc(this,_,e,n,c,h,d,b,g,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let M=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=Vc(this,o,e,n,c,h,d,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],_=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=S;v<E;v+=3){let b=v,g=v+1,y=v+2;i=Vc(this,_,e,n,c,h,d,b,g,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let M=m,S=m+1,v=m+2;i=Vc(this,o,e,n,c,h,d,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function ry(r,e,t,n,i,s,o,a){let l;if(e.side===Xn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===ss,a),l===null)return null;Gc.copy(a),Gc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Gc);return c<t.near||c>t.far?null:{distance:c,point:Gc.clone(),object:r}}function Vc(r,e,t,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Nc),r.getVertexAttribute("position",l,Fc),r.getVertexAttribute("position",c,Uc);let h=ry(r,e,t,n,Nc,Fc,Uc,Sg);if(h){let d=new z;Ja.getBarycoord(Sg,Nc,Fc,Uc,d),i&&(r.getVertexAttribute("uv",a,Oc),r.getVertexAttribute("uv",l,Bc),r.getVertexAttribute("uv",c,zc),h.uv=new De().addScaledVector(Oc,d.x).addScaledVector(Bc,d.y).addScaledVector(zc,d.z)),s&&(r.getVertexAttribute("uv1",a,Oc),r.getVertexAttribute("uv1",l,Bc),r.getVertexAttribute("uv1",c,zc),h.uv1=new De().addScaledVector(Oc,d.x).addScaledVector(Bc,d.y).addScaledVector(zc,d.z)),o&&(r.getVertexAttribute("normal",a,vg),r.getVertexAttribute("normal",l,yg),r.getVertexAttribute("normal",c,Mg),h.normal=new z().addScaledVector(vg,d.x).addScaledVector(yg,d.y).addScaledVector(Mg,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ja.getNormal(Nc,Fc,Uc,u.normal),h.face=u,h.barycoord=d}return h}var gh=class extends ei{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Jt,h=Jt,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=new es,sy=new De(.5,.5),Hc=new z,ts=class{constructor(e=new Gi,t=new Gi,n=new Gi,i=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],m=s[10],_=s[11],M=s[12],S=s[13],v=s[14],E=s[15];if(i[0].setComponents(c-o,f-h,_-p,E-M).normalize(),i[1].setComponents(c+o,f+h,_+p,E+M).normalize(),i[2].setComponents(c+a,f+d,_+x,E+S).normalize(),i[3].setComponents(c-a,f-d,_-x,E-S).normalize(),n)i[4].setComponents(l,u,m,v).normalize(),i[5].setComponents(c-l,f-u,_-m,E-v).normalize();else if(i[4].setComponents(c-l,f-u,_-m,E-v).normalize(),t===Ci)i[5].setComponents(c+l,f+u,_+m,E+v).normalize();else if(t===Do)i[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=sy.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Hc.x=i.normal.x>0?e.max.x:e.min.x,Hc.y=i.normal.y>0?e.max.y:e.min.y,Hc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bg=new Pt,_h=class r{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];bg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ts),n[i].setFromProjectionMatrix(bg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ts),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var xh=class extends rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vh=new z,yh=new z,wg=new Pt,za=new Oo,Wc=new es,ld=new z,Tg=new z,Mh=class extends Hn{constructor(e=new bn,t=new xh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)vh.fromBufferAttribute(t,i-1),yh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=vh.distanceTo(yh);e.setAttribute("lineDistance",new Tt(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(i),Wc.radius+=s,e.ray.intersectsSphere(Wc)===!1)return;wg.copy(i).invert(),za.copy(e.ray).applyMatrix4(wg);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let _=h.getX(x),M=h.getX(x+1),S=Xc(this,e,za,l,_,M,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),_=Xc(this,e,za,l,x,m,p-1);_&&t.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let _=Xc(this,e,za,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=Xc(this,e,za,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xc(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(vh.fromBufferAttribute(a,i),yh.fromBufferAttribute(a,s),t.distanceSqToSegment(vh,yh,ld,Tg)>n)return;ld.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ld);if(!(c<e.near||c>e.far))return{distance:c,point:Tg.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Eg=new z,Ag=new z,ja=class extends Mh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Eg.fromBufferAttribute(t,i),Ag.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Eg.distanceTo(Ag);e.setAttribute("lineDistance",new Tt(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sh=class extends rr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cg=new Pt,_d=new Oo,qc=new es,Yc=new z,Qa=class extends Hn{constructor(e=new bn,t=new Sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(i),qc.radius+=s,e.ray.intersectsSphere(qc)===!1)return;Cg.copy(i).invert(),_d.copy(e.ray).applyMatrix4(Cg);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);Yc.fromBufferAttribute(d,m),Rg(Yc,m,l,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)Yc.fromBufferAttribute(d,p),Rg(Yc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rg(r,e,t,n,i,s,o){let a=_d.distanceSqToPoint(r);if(a<t){let l=new z;_d.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var el=class extends ei{constructor(e=[],t=Rr,n,i,s,o,a,l,c,h){super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ar=class extends ei{constructor(e,t,n=Vi,i,s,o,a=Jt,l=Jt,c,h=tr,d=1){if(h!==tr&&h!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends Ar{constructor(e,t=Vi,n=Rr,i,s,o=Jt,a=Jt,l,c=tr){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sr=class r extends bn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function p(x,m,_,M,S,v,E,b,g,y,A){let w=v/g,L=E/y,R=v/2,N=E/2,F=b/2,B=g+1,X=y+1,O=0,Y=0,q=new z;for(let D=0;D<X;D++){let de=D*L-N;for(let Ae=0;Ae<B;Ae++){let Ze=Ae*w-R;q[x]=Ze*M,q[m]=de*S,q[_]=F,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[_]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ae/g),d.push(1-D/y),O+=1}}for(let D=0;D<y;D++)for(let de=0;de<g;de++){let Ae=u+de+B*D,Ze=u+de+B*(D+1),K=u+(de+1)+B*(D+1),Me=u+(de+1)+B*D;l.push(Ae,Ze,Me),l.push(Ze,K,Me),Y+=6}a.addGroup(f,Y,A),f+=Y,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var il=class r extends bn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,_=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2));function M(){let v=new z,E=new z,b=0,g=(t-e)/n;for(let y=0;y<=s;y++){let A=[],w=y/s,L=w*(t-e)+e;for(let R=0;R<=i;R++){let N=R/i,F=N*l+a,B=Math.sin(F),X=Math.cos(F);E.x=L*B,E.y=-w*n+m,E.z=L*X,d.push(E.x,E.y,E.z),v.set(B,g,X).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-w),A.push(p++)}x.push(A)}for(let y=0;y<i;y++)for(let A=0;A<s;A++){let w=x[A][y],L=x[A+1][y],R=x[A+1][y+1],N=x[A][y+1];(e>0||A!==0)&&(h.push(w,L,N),b+=3),(t>0||A!==s-1)&&(h.push(L,R,N),b+=3)}c.addGroup(_,b,0),_+=b}function S(v){let E=p,b=new De,g=new z,y=0,A=v===!0?e:t,w=v===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),p++;let L=p;for(let R=0;R<=i;R++){let F=R/i*l+a,B=Math.cos(F),X=Math.sin(F);g.x=A*X,g.y=m*w,g.z=A*B,d.push(g.x,g.y,g.z),u.push(0,w,0),b.x=B*.5+.5,b.y=X*.5*w+.5,f.push(b.x,b.y),p++}for(let R=0;R<i;R++){let N=E+R,F=L+R;v===!0?h.push(F,F+1,N):h.push(F+1,F,N),y+=3}c.addGroup(_,y,v===!0?1:2),_+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bh=class r extends bn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new z,v=new z,E=new z;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],v),f(t[b+2],E),l(S,v,E,M)}function l(M,S,v,E){let b=E+1,g=[];for(let y=0;y<=b;y++){g[y]=[];let A=M.clone().lerp(v,y/b),w=S.clone().lerp(v,y/b),L=b-y;for(let R=0;R<=L;R++)R===0&&y===b?g[y][R]=A:g[y][R]=A.clone().lerp(w,R/L)}for(let y=0;y<b;y++)for(let A=0;A<2*(b-y)-1;A++){let w=Math.floor(A/2);A%2===0?(u(g[y][w+1]),u(g[y+1][w]),u(g[y][w])):(u(g[y][w+1]),u(g[y+1][w+1]),u(g[y+1][w]))}}function c(M){let S=new z;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(M),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){let M=new z;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let v=m(M)/2/Math.PI+.5,E=_(M)/Math.PI+.5;o.push(v,1-E)}p(),d()}function d(){for(let M=0;M<o.length;M+=6){let S=o[M+0],v=o[M+2],E=o[M+4],b=Math.max(S,v,E),g=Math.min(S,v,E);b>.9&&g<.1&&(S<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,S){let v=M*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){let M=new z,S=new z,v=new z,E=new z,b=new De,g=new De,y=new De;for(let A=0,w=0;A<s.length;A+=9,w+=6){M.set(s[A+0],s[A+1],s[A+2]),S.set(s[A+3],s[A+4],s[A+5]),v.set(s[A+6],s[A+7],s[A+8]),b.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),E.copy(M).add(S).add(v).divideScalar(3);let L=m(E);x(b,w+0,M,L),x(g,w+2,S,L),x(y,w+4,v,L)}}function x(M,S,v,E){E<0&&M.x===1&&(o[S]=M.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new De:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],s=[],o=[],a=new z,l=new Pt;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(yt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(yt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zo=class extends pi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wh=class extends zo{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ep(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Pg=new z,Ig=new z,cd=new ep,hd=new ep,ud=new ep,Th=class extends pi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ig.subVectors(i[0],i[1]).add(i[0]),c=Ig);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Pg.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Pg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),cd.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),hd.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),ud.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),hd.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ud.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(cd.calc(l),hd.calc(l),ud.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lg(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function oy(r,e){let t=1-r;return t*t*e}function ay(r,e){return 2*(1-r)*r*e}function ly(r,e){return r*r*e}function Ga(r,e,t,n){return oy(r,e)+ay(r,t)+ly(r,n)}function cy(r,e){let t=1-r;return t*t*t*e}function hy(r,e){let t=1-r;return 3*t*t*r*e}function uy(r,e){return 3*(1-r)*r*r*e}function fy(r,e){return r*r*r*e}function Va(r,e,t,n,i){return cy(r,e)+hy(r,t)+uy(r,n)+fy(r,i)}var rl=class extends pi{constructor(e=new De,t=new De,n=new De,i=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new De){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,i.x,s.x,o.x,a.x),Va(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eh=class extends pi{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,i.x,s.x,o.x,a.x),Va(e,i.y,s.y,o.y,a.y),Va(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends pi{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ah=class extends pi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends pi{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ga(e,i.x,s.x,o.x),Ga(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ch=class extends pi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ga(e,i.x,s.x,o.x),Ga(e,i.y,s.y,o.y),Ga(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Lg(a,l.x,c.x,h.x,d.x),Lg(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new De().fromArray(i))}return this}},xd=Object.freeze({__proto__:null,ArcCurve:wh,CatmullRomCurve3:Th,CubicBezierCurve:rl,CubicBezierCurve3:Eh,EllipseCurve:zo,LineCurve:sl,LineCurve3:Ah,QuadraticBezierCurve:ol,QuadraticBezierCurve3:Ch,SplineCurve:al}),Rh=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xd[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ll=class extends Rh{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sl(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ol(this.currentPoint.clone(),new De(e,t),new De(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new rl(this.currentPoint.clone(),new De(e,t),new De(n,i),new De(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new al(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new zo(e,t,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ko=class extends ll{constructor(e){super(e),this.uuid=qo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ll().fromJSON(i))}return this}};function dy(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=A0(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=xy(r,e,s,t)),r.length>80*t){a=r[0],l=r[1];let h=a,d=l;for(let u=t;u<i;u+=t){let f=r[u],p=r[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return cl(s,o,t,a,l,c,0),o}function A0(r,e,t,n,i){let s;if(i===Ry(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Dg(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Dg(o/n|0,r[o],r[o+1],s);return s&&Go(s,s.next)&&(ul(s),s=s.next),s}function Us(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Go(t,t.next)||Zt(t.prev,t,t.next)===0)){if(ul(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cl(r,e,t,n,i,s,o){if(!r)return;!o&&s&&by(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?my(r,n,i,s):py(r)){e.push(l.i,r.i,c.i),ul(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=gy(Us(r),e),cl(r,e,t,n,i,s,2)):o===2&&_y(r,e,t,n,i,s):cl(Us(r),e,t,n,i,s,1);break}}}function py(r){let e=r.prev,t=r,n=r.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,s,o),d=Math.min(a,l,c),u=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ka(i,a,s,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function my(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Zt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,d=s.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),_=vd(f,p,e,t,n),M=vd(x,m,e,t,n),S=r.prevZ,v=r.nextZ;for(;S&&S.z>=_&&v&&v.z<=M;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&ka(a,h,l,d,c,u,S.x,S.y)&&Zt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ka(a,h,l,d,c,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=_;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&ka(a,h,l,d,c,u,S.x,S.y)&&Zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&ka(a,h,l,d,c,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gy(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Go(n,i)&&R0(n,t,t.next,i)&&hl(n,i)&&hl(i,n)&&(e.push(n.i,t.i,i.i),ul(t),ul(t.next),t=r=i),t=t.next}while(t!==r);return Us(t)}function _y(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ey(o,a)){let l=P0(o,a);o=Us(o,o.next),l=Us(l,l.next),cl(o,e,t,n,i,s,0),cl(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function xy(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=A0(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ty(c))}i.sort(vy);for(let s=0;s<i.length;s++)t=yy(i[s],t);return t}function vy(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function yy(r,e){let t=My(r,e);if(!t)return e;let n=P0(t,r);return Us(n,n.next),Us(t,t.next)}function My(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(Go(r,t))return t;do{if(Go(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&C0(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);hl(t,r)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Sy(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Sy(r,e){return Zt(r.prev,r,e.prev)<0&&Zt(e.next,r,r.next)<0}function by(r,e,t,n){let i=r;do i.z===0&&(i.z=vd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,wy(i)}function wy(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function vd(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Ty(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function C0(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function ka(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&C0(r,e,t,n,i,s,o,a)}function Ey(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Ay(r,e)&&(hl(r,e)&&hl(e,r)&&Cy(r,e)&&(Zt(r.prev,r,e.prev)||Zt(r,e.prev,e))||Go(r,e)&&Zt(r.prev,r,r.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Go(r,e){return r.x===e.x&&r.y===e.y}function R0(r,e,t,n){let i=Jc(Zt(r,e,t)),s=Jc(Zt(r,e,n)),o=Jc(Zt(t,n,r)),a=Jc(Zt(t,n,e));return!!(i!==s&&o!==a||i===0&&Zc(r,t,e)||s===0&&Zc(r,n,e)||o===0&&Zc(t,r,n)||a===0&&Zc(t,e,n))}function Zc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Jc(r){return r>0?1:r<0?-1:0}function Ay(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&R0(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function hl(r,e){return Zt(r.prev,r,r.next)<0?Zt(r,e,r.next)>=0&&Zt(r,r.prev,e)>=0:Zt(r,e,r.prev)<0||Zt(r,r.next,e)<0}function Cy(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function P0(r,e){let t=yd(r.i,r.x,r.y),n=yd(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Dg(r,e,t,n){let i=yd(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ul(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function yd(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ry(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Md=class{static triangulate(e,t,n=2){return dy(e,t,n)}},Fs=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ng(e),Fg(n,e);let o=e.length;t.forEach(Ng);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Fg(n,t[l]);let a=Md.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Ng(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Fg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var fl=class r extends bn{constructor(e=new ko([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Tt(i,3)),this.setAttribute("uv",new Tt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Py,S,v=!1,E,b,g,y;if(_){S=_.getSpacedPoints(h),v=!0,u=!1;let te=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(h,te),b=new z,g=new z,y=new z}u||(m=0,f=0,p=0,x=0);let A=a.extractPoints(c),w=A.shape,L=A.holes;!Fs.isClockWise(w)&&(w=w.reverse());for(let te=0,ve=L.length;te<ve;te++){let _e=L[te];Fs.isClockWise(_e)&&(L[te]=_e.reverse())}function N(te){let _e=10000000000000001e-36,k=te[0];for(let Se=1;Se<=te.length;Se++){let Ke=Se%te.length,Fe=te[Ke],He=Fe.x-k.x,rt=Fe.y-k.y,ae=He*He+rt*rt,I=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(k.x),Math.abs(k.y)),he=_e*I*I;if(ae<=he){te.splice(Ke,1),Se--;continue}k=Fe}}N(w),L.forEach(N);let F=L.length,B=w;for(let te=0;te<F;te++){let ve=L[te];w=w.concat(ve)}function X(te,ve,_e){return ve||ht("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ve,_e)}let O=w.length;function Y(te,ve,_e){let k,Se,Ke,Fe=te.x-ve.x,He=te.y-ve.y,rt=_e.x-te.x,ae=_e.y-te.y,I=Fe*Fe+He*He,he=Fe*ae-He*rt;if(Math.abs(he)>Number.EPSILON){let pe=Math.sqrt(I),fe=Math.sqrt(rt*rt+ae*ae),$=ve.x-He/pe,Ie=ve.y+Fe/pe,j=_e.x-ae/fe,me=_e.y+rt/fe,P=((j-$)*ae-(me-Ie)*rt)/(Fe*ae-He*rt);k=$+Fe*P-te.x,Se=Ie+He*P-te.y;let T=k*k+Se*Se;if(T<=2)return new De(k,Se);Ke=Math.sqrt(T/2)}else{let pe=!1;Fe>Number.EPSILON?rt>Number.EPSILON&&(pe=!0):Fe<-Number.EPSILON?rt<-Number.EPSILON&&(pe=!0):Math.sign(He)===Math.sign(ae)&&(pe=!0),pe?(k=-He,Se=Fe,Ke=Math.sqrt(I)):(k=Fe,Se=He,Ke=Math.sqrt(I/2))}return new De(k/Ke,Se/Ke)}let q=[];for(let te=0,ve=B.length,_e=ve-1,k=te+1;te<ve;te++,_e++,k++)_e===ve&&(_e=0),k===ve&&(k=0),q[te]=Y(B[te],B[_e],B[k]);let D=[],de,Ae=q.concat();for(let te=0,ve=F;te<ve;te++){let _e=L[te];de=[];for(let k=0,Se=_e.length,Ke=Se-1,Fe=k+1;k<Se;k++,Ke++,Fe++)Ke===Se&&(Ke=0),Fe===Se&&(Fe=0),de[k]=Y(_e[k],_e[Ke],_e[Fe]);D.push(de),Ae=Ae.concat(de)}let Ze;if(m===0)Ze=Fs.triangulateShape(B,L);else{let te=[],ve=[];for(let _e=0;_e<m;_e++){let k=_e/m,Se=f*Math.cos(k*Math.PI/2),Ke=p*Math.sin(k*Math.PI/2)+x;for(let Fe=0,He=B.length;Fe<He;Fe++){let rt=X(B[Fe],q[Fe],Ke);Pe(rt.x,rt.y,-Se),k===0&&te.push(rt)}for(let Fe=0,He=F;Fe<He;Fe++){let rt=L[Fe];de=D[Fe];let ae=[];for(let I=0,he=rt.length;I<he;I++){let pe=X(rt[I],de[I],Ke);Pe(pe.x,pe.y,-Se),k===0&&ae.push(pe)}k===0&&ve.push(ae)}}Ze=Fs.triangulateShape(te,ve)}let K=Ze.length,Me=p+x;for(let te=0;te<O;te++){let ve=u?X(w[te],Ae[te],Me):w[te];v?(g.copy(E.normals[0]).multiplyScalar(ve.x),b.copy(E.binormals[0]).multiplyScalar(ve.y),y.copy(S[0]).add(g).add(b),Pe(y.x,y.y,y.z)):Pe(ve.x,ve.y,0)}for(let te=1;te<=h;te++)for(let ve=0;ve<O;ve++){let _e=u?X(w[ve],Ae[ve],Me):w[ve];v?(g.copy(E.normals[te]).multiplyScalar(_e.x),b.copy(E.binormals[te]).multiplyScalar(_e.y),y.copy(S[te]).add(g).add(b),Pe(y.x,y.y,y.z)):Pe(_e.x,_e.y,d/h*te)}for(let te=m-1;te>=0;te--){let ve=te/m,_e=f*Math.cos(ve*Math.PI/2),k=p*Math.sin(ve*Math.PI/2)+x;for(let Se=0,Ke=B.length;Se<Ke;Se++){let Fe=X(B[Se],q[Se],k);Pe(Fe.x,Fe.y,d+_e)}for(let Se=0,Ke=L.length;Se<Ke;Se++){let Fe=L[Se];de=D[Se];for(let He=0,rt=Fe.length;He<rt;He++){let ae=X(Fe[He],de[He],k);v?Pe(ae.x,ae.y+S[h-1].y,S[h-1].x+_e):Pe(ae.x,ae.y,d+_e)}}}Ce(),Re();function Ce(){let te=i.length/3;if(u){let ve=0,_e=O*ve;for(let k=0;k<K;k++){let Se=Ze[k];Je(Se[2]+_e,Se[1]+_e,Se[0]+_e)}ve=h+m*2,_e=O*ve;for(let k=0;k<K;k++){let Se=Ze[k];Je(Se[0]+_e,Se[1]+_e,Se[2]+_e)}}else{for(let ve=0;ve<K;ve++){let _e=Ze[ve];Je(_e[2],_e[1],_e[0])}for(let ve=0;ve<K;ve++){let _e=Ze[ve];Je(_e[0]+O*h,_e[1]+O*h,_e[2]+O*h)}}n.addGroup(te,i.length/3-te,0)}function Re(){let te=i.length/3,ve=0;xe(B,ve),ve+=B.length;for(let _e=0,k=L.length;_e<k;_e++){let Se=L[_e];xe(Se,ve),ve+=Se.length}n.addGroup(te,i.length/3-te,1)}function xe(te,ve){let _e=te.length;for(;--_e>=0;){let k=_e,Se=_e-1;Se<0&&(Se=te.length-1);for(let Ke=0,Fe=h+m*2;Ke<Fe;Ke++){let He=O*Ke,rt=O*(Ke+1),ae=ve+k+He,I=ve+Se+He,he=ve+Se+rt,pe=ve+k+rt;Ne(ae,I,he,pe)}}}function Pe(te,ve,_e){l.push(te),l.push(ve),l.push(_e)}function Je(te,ve,_e){$e(te),$e(ve),$e(_e);let k=i.length/3,Se=M.generateTopUV(n,i,k-3,k-2,k-1);Be(Se[0]),Be(Se[1]),Be(Se[2])}function Ne(te,ve,_e,k){$e(te),$e(ve),$e(k),$e(ve),$e(_e),$e(k);let Se=i.length/3,Ke=M.generateSideWallUV(n,i,Se-6,Se-3,Se-2,Se-1);Be(Ke[0]),Be(Ke[1]),Be(Ke[3]),Be(Ke[1]),Be(Ke[2]),Be(Ke[3])}function $e(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function Be(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Iy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new xd[i.type]().fromJSON(i)),new r(n,e.options)}},Py={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new De(s,o),new De(a,l),new De(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[s*3],m=e[s*3+1],_=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-d),new De(u,1-p),new De(x,1-_)]:[new De(a,1-l),new De(h,1-d),new De(f,1-p),new De(m,1-_)]}};function Iy(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dl=class r extends bh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var pl=class r extends bn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],x=[],m=[];for(let _=0;_<h;_++){let M=_*u-o;for(let S=0;S<c;S++){let v=S*d-s;p.push(v,-M,0),x.push(0,0,1),m.push(S/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<a;M++){let S=M+c*_,v=M+c*(_+1),E=M+1+c*(_+1),b=M+1+c*_;f.push(S,v,b),f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ml=class r extends bn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new z,u=new z,f=[],p=[],x=[],m=[];for(let _=0;_<=n;_++){let M=[],S=_/n,v=o+S*a,E=e*Math.cos(v),b=Math.sqrt(e*e-E*E),g=0;_===0&&o===0?g=.5/t:_===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let A=y/t,w=i+A*s;d.x=-b*Math.cos(w),d.y=E,d.z=b*Math.sin(w),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(A+g,1-S),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<t;M++){let S=h[_][M+1],v=h[_][M],E=h[_+1][M],b=h[_+1][M+1];(_!==0||o>0)&&f.push(S,v,b),(_!==n-1||l<Math.PI)&&f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class r extends bn{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new z,f=new z,p=new z;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let _=0;_<=i;_++){let M=_/i*s;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(_/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let _=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,v=(i+1)*x+m;l.push(_,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Ug(i))i.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ug(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ln(r){let e={};for(let t=0;t<r.length;t++){let n=Xs(r[t]);for(let i in n)e[i]=n[i]}return e}function Ug(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Ly(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function tp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var I0={clone:Xs,merge:Ln},Dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dy,this.fragmentShader=Ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new De().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ph=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ih=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lh=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Co(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function $c(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ns=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dh=class extends ns{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:s=e,a=2*t-n;break;case gd:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=e,l=2*n-t;break;case gd:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,_=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let E=0;E!==a;++E)s[E]=_*o[h+E]+M*o[c+E]+S*o[l+E]+v*o[d+E];return s}},Nh=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Fh=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Uh=class extends ns{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],_=f*u+p*2,M=d[_],S=d[_+1],v=e*u+p*2,E=h[v],b=h[v+1],g=Uy(n,t,M,E,i);s[p]=L0(g,x,S,b,m)}return s}};function L0(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Fy(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Uy(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=L0(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Fy(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var _i=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),$c(e.settings)&&(n.settings={inTangents:Co(e.settings.inTangents,Array),outTangents:Co(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case uh:t=this.InterpolantFactoryMethodLinear;break;case eh:t=this.InterpolantFactoryMethodSmooth;break;case dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return eh;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;$c(this.settings)&&(Og(this.settings.inTangents,e),Og(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;$c(this.settings)&&(Bg(this.settings.inTangents,e),Bg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ov(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===eh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,$c(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Og(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Bg(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=uh;var is=class extends _i{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ha;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}};Oh.prototype.ValueTypeName="color";var Bh=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}};Bh.prototype.ValueTypeName="number";var zh=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)ir.slerpFlat(s,0,o,c-a,o,c,l);return s}},gl=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zh(this.times,this.values,this.getValueSize(),e)}};gl.prototype.ValueTypeName="quaternion";gl.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends _i{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ha;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}};kh.prototype.ValueTypeName="vector";var Gh=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new Gh,Vh=class{constructor(e){this.manager=e!==void 0?e:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var fd=new Pt,zg=new z,kg=new z,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),kg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Do||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=new z,jc=new ir,Ki=new z,xl=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kc,jc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Kc,jc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,Ki.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},jr=new z,Gg=new De,Vg=new De,Xt=class extends xl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fh*2*Math.atan(Math.tan(zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,Gg,Vg),t.subVectors(Vg,Gg)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zf*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sd=class extends _l{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Bs=class extends Vo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vl=class extends xl{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bd=class extends _l{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zs=class extends Vo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ro=-90,Po=1,Ho=class extends Hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xt(Ro,Po,e,t);i.layers=this.layers,this.add(i);let s=new Xt(Ro,Po,e,t);s.layers=this.layers,this.add(s);let o=new Xt(Ro,Po,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Ro,Po,e,t);a.layers=this.layers,this.add(a);let l=new Xt(Ro,Po,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Ro,Po,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hh=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var np="\\[\\]\\.:\\/",Oy=new RegExp("["+np+"]","g"),ip="[^"+np+"]",By="[^"+np.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",ip),ky=/(WCOD+)?/.source.replace("WCOD",By),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ip),Vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ip),Hy=new RegExp("^"+zy+ky+Gy+Vy+"$"),Wy=["material","materials","bones","map"],Qc=["__proto__","constructor","prototype"],wd=class{constructor(e,t,n){let i=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Oy,"")}static parseTrackName(e){let t=Hy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qc.includes(n)||Qc.includes(t.objectIndex)||Qc.includes(i)||Qc.includes(s)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=wd;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nA=new Float32Array(1);var cp=class cp{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};cp.prototype.isMatrix2=!0;var Td=cp;function rp(r,e,t,n){let i=Xy(n);switch(t){case Xd:return r*e;case Yd:return r*e/i.components*i.byteLength;case Jh:return r*e/i.components*i.byteLength;case ls:return r*e*2/i.components*i.byteLength;case $h:return r*e*2/i.components*i.byteLength;case qd:return r*e*3/i.components*i.byteLength;case Wi:return r*e*4/i.components*i.byteLength;case Kh:return r*e*4/i.components*i.byteLength;case bl:case wl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Tl:case El:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Qh:case tu:return Math.max(r,16)*Math.max(e,8)/4;case jh:case eu:return Math.max(r,8)*Math.max(e,8)/2;case nu:case iu:case su:case ou:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ru:case Al:case au:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case fu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case du:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case mu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case gu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case _u:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case xu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case vu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Mu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Su:case bu:case wu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Tu:case Eu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Cl:case Au:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xy(r){switch(r){case ti:case Gd:return{byteLength:1,components:1};case Xo:case Vd:case Hi:return{byteLength:2,components:1};case Yh:case Zh:return{byteLength:2,components:4};case Vi:case qh:case Ri:return{byteLength:4,components:1};case Hd:case Wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function t_(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function qy(r){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];r.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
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
#endif`,Jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qy=`#ifdef USE_AOMAP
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
#endif`,eM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tM=`#ifdef USE_BATCHING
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
#endif`,nM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oM=`#ifdef USE_IRIDESCENCE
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
#endif`,aM=`#ifdef USE_BUMPMAP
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
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gM=`#define PI 3.141592653589793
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
} // validated`,_M=`vec3 transformedNormal = objectNormal;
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
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SM="gl_FragColor = linearToOutputTexel( gl_FragColor );",bM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wM=`#ifdef USE_ENVMAP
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
#endif`,TM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,EM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CM=`#ifdef USE_ENVMAP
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
#endif`,RM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DM=`#ifdef USE_GRADIENTMAP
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
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BM=`#ifdef USE_ANISOTROPY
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
#endif`,zM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HM=`PhysicalMaterial material;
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
#endif`,WM=`uniform sampler2D dfgLUT;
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
}`,XM=`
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
#endif`,qM=`#if defined( RE_IndirectDiffuse )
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
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$M=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nS=`#if defined( USE_POINTS_UV )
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
#endif`,iS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oS=`#if defined( USE_MORPHCOLORS )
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
#endif`,aS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`#ifdef USE_MORPHTARGETS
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
#endif`,cS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mS=`#ifdef USE_NORMALMAP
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
#endif`,gS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_S=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ES=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IS=`float getShadowMask() {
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
}`,LS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DS=`#ifdef USE_SKINNING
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
#endif`,NS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#ifdef USE_TRANSMISSION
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YS=`uniform sampler2D t2D;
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JS=`uniform float backgroundBlurriness;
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
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jS=`#include <common>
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
}`,QS=`#if DEPTH_PACKING == 3200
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
}`,eb=`#define DISTANCE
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
}`,tb=`#define DISTANCE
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rb=`uniform float scale;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define LAMBERT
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
}`,hb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,fb=`#define NORMAL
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
}`,db=`#define NORMAL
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
}`,pb=`#define PHONG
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
}`,mb=`#define PHONG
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
}`,gb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,xb=`#define TOON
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
}`,vb=`#define TOON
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
}`,yb=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Sb=`#include <common>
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
}`,bb=`uniform vec3 color;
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
}`,wb=`uniform float rotation;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Yy,alphahash_pars_fragment:Zy,alphamap_fragment:Jy,alphamap_pars_fragment:$y,alphatest_fragment:Ky,alphatest_pars_fragment:jy,aomap_fragment:Qy,aomap_pars_fragment:eM,batching_pars_vertex:tM,batching_vertex:nM,begin_vertex:iM,beginnormal_vertex:rM,bsdfs:sM,iridescence_fragment:oM,bumpmap_pars_fragment:aM,clipping_planes_fragment:lM,clipping_planes_pars_fragment:cM,clipping_planes_pars_vertex:hM,clipping_planes_vertex:uM,color_fragment:fM,color_pars_fragment:dM,color_pars_vertex:pM,color_vertex:mM,common:gM,defaultnormal_vertex:_M,displacementmap_pars_vertex:xM,displacementmap_vertex:vM,emissivemap_fragment:yM,emissivemap_pars_fragment:MM,colorspace_fragment:SM,colorspace_pars_fragment:bM,envmap_fragment:wM,envmap_common_pars_fragment:TM,envmap_pars_fragment:EM,envmap_pars_vertex:AM,envmap_physical_pars_fragment:BM,envmap_vertex:CM,fog_vertex:RM,fog_pars_vertex:PM,fog_fragment:IM,fog_pars_fragment:LM,gradientmap_pars_fragment:DM,lightmap_pars_fragment:NM,lights_lambert_fragment:FM,lights_lambert_pars_fragment:UM,lights_pars_begin:OM,lights_toon_fragment:zM,lights_toon_pars_fragment:kM,lights_phong_fragment:GM,lights_phong_pars_fragment:VM,lights_physical_fragment:HM,lights_physical_pars_fragment:WM,lights_fragment_begin:XM,lights_fragment_maps:qM,lights_fragment_end:YM,lightprobes_pars_fragment:ZM,logdepthbuf_fragment:JM,logdepthbuf_pars_fragment:$M,logdepthbuf_pars_vertex:KM,logdepthbuf_vertex:jM,map_fragment:QM,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:rS,morphinstance_vertex:sS,morphcolor_vertex:oS,morphnormal_vertex:aS,morphtarget_pars_vertex:lS,morphtarget_vertex:cS,normal_fragment_begin:hS,normal_fragment_maps:uS,normal_pars_fragment:fS,normal_pars_vertex:dS,normal_vertex:pS,normalmap_pars_fragment:mS,clearcoat_normal_fragment_begin:gS,clearcoat_normal_fragment_maps:_S,clearcoat_pars_fragment:xS,iridescence_pars_fragment:vS,opaque_fragment:yS,packing:MS,premultiplied_alpha_fragment:SS,project_vertex:bS,dithering_fragment:wS,dithering_pars_fragment:TS,roughnessmap_fragment:ES,roughnessmap_pars_fragment:AS,shadowmap_pars_fragment:CS,shadowmap_pars_vertex:RS,shadowmap_vertex:PS,shadowmask_pars_fragment:IS,skinbase_vertex:LS,skinning_pars_vertex:DS,skinning_vertex:NS,skinnormal_vertex:FS,specularmap_fragment:US,specularmap_pars_fragment:OS,tonemapping_fragment:BS,tonemapping_pars_fragment:zS,transmission_fragment:kS,transmission_pars_fragment:GS,uv_pars_fragment:VS,uv_pars_vertex:HS,uv_vertex:WS,worldpos_vertex:XS,background_vert:qS,background_frag:YS,backgroundCube_vert:ZS,backgroundCube_frag:JS,cube_vert:$S,cube_frag:KS,depth_vert:jS,depth_frag:QS,distance_vert:eb,distance_frag:tb,equirect_vert:nb,equirect_frag:ib,linedashed_vert:rb,linedashed_frag:sb,meshbasic_vert:ob,meshbasic_frag:ab,meshlambert_vert:lb,meshlambert_frag:cb,meshmatcap_vert:hb,meshmatcap_frag:ub,meshnormal_vert:fb,meshnormal_frag:db,meshphong_vert:pb,meshphong_frag:mb,meshphysical_vert:gb,meshphysical_frag:_b,meshtoon_vert:xb,meshtoon_frag:vb,points_vert:yb,points_frag:Mb,shadow_vert:Sb,shadow_frag:bb,sprite_vert:wb,sprite_frag:Tb},Il=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new el(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sr(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:ks});s.uniforms.tEquirect.value=t;let o=new Wn(i,s),a=t.minFilter;return t.minFilter===Hs&&(t.minFilter=Vn),new Ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Lu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new Wn(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Rr||e.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=N0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Du(r,e,t){return new Il(r,{minFilter:Hs,generateMipmaps:e,type:Hi,colorSpace:Wa,depthBuffer:t})}function Zo(r,e,t){return new mi({name:r,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Xn,blending:ks,depthTest:!1,depthWrite:!1})}function N0(r){return Zo(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function F0(r){return Zo(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eb=256,U0=256,Ab=512,fp=class{constructor(e){this._cubeMapGenerator=new Lu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Ru(6/s),16),Eb),a=Math.min(2*o,U0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Du(o,!1,!1),n.texture.minFilter=Vn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cb());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Rr||e.mapping===as?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ru(i),U0),Ab);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Du(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Cb(){return Zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},hr={basic:{uniforms:Ln([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Ln([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Ln([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Ln([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Ln([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ct(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Ln([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Ln([qe.points,qe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Ln([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Ln([qe.common,qe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Ln([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Ln([qe.sprite,qe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Ln([qe.common,qe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Ln([qe.lights,qe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};hr.physical={uniforms:Ln([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Pu={r:0,b:0,g:0},Rb=new Pt,n_=new ft;n_.set(-1,0,0,0,1,0,0,0,1);function Pb(r,e,t,n,i,s){let o=new ct(0),a=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Rr||g===as||g===Ml||g===Sl)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let y=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==y){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new fp(r)),g.renderTarget=p.fromTexture(b,y,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function _(E){let b=!1,g=x(E);g===null?S(o,a):g&&g.isColor&&(S(g,1),b=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(E,b){let g=x(b);g&&g.isCubeTexture?(c===void 0&&(c=new Wn(new sr(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Xs(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n_),c.material.toneMapped=St.getTransfer(g.colorSpace)!==Lt,(h!==g||d!==g.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Wn(new pl(2,2),new mi({name:"BackgroundMaterial",uniforms:Xs(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=St.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,b){E.getRGB(Pu,tp(r)),t.buffers.color.setClear(Pu.r,Pu.g,Pu.b,b,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:_,addToRenderList:M,dispose:v}}function Ib(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(L,R,N,F,B){let X=!1,O=d(L,F,N,R);s!==O&&(s=O,c(s.object)),X=f(L,F,N,B),X&&p(L,F,N,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(L,R,N,F),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function d(L,R,N,F){let B=F.wireframe===!0,X=n[R.id];X===void 0&&(X={},n[R.id]=X);let O=L.isInstancedMesh===!0?L.id:0,Y=X[O];Y===void 0&&(Y={},X[O]=Y);let q=Y[N.id];q===void 0&&(q={},Y[N.id]=q);let D=q[B];return D===void 0&&(D=u(l()),q[B]=D),D}function u(L){let R=[],N=[],F=[];for(let B=0;B<t;B++)R[B]=0,N[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:F,object:L,attributes:{},index:null}}function f(L,R,N,F){let B=s.attributes,X=R.attributes,O=0,Y=N.getAttributes();for(let q in Y)if(Y[q].location>=0){let de=B[q],Ae=X[q];if(Ae===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ae=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ae=L.instanceColor)),de===void 0||de.attribute!==Ae||Ae&&de.data!==Ae.data)return!0;O++}return s.attributesNum!==O||s.index!==F}function p(L,R,N,F){let B={},X=R.attributes,O=0,Y=N.getAttributes();for(let q in Y)if(Y[q].location>=0){let de=X[q];de===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(de=L.instanceColor));let Ae={};Ae.attribute=de,de&&de.data&&(Ae.data=de.data),B[q]=Ae,O++}s.attributes=B,s.attributesNum=O,s.index=F}function x(){let L=s.newAttributes;for(let R=0,N=L.length;R<N;R++)L[R]=0}function m(L){_(L,0)}function _(L,R){let N=s.newAttributes,F=s.enabledAttributes,B=s.attributeDivisors;N[L]=1,F[L]===0&&(r.enableVertexAttribArray(L),F[L]=1),B[L]!==R&&(r.vertexAttribDivisor(L,R),B[L]=R)}function M(){let L=s.newAttributes,R=s.enabledAttributes;for(let N=0,F=R.length;N<F;N++)R[N]!==L[N]&&(r.disableVertexAttribArray(N),R[N]=0)}function S(L,R,N,F,B,X,O){O===!0?r.vertexAttribIPointer(L,R,N,B,X):r.vertexAttribPointer(L,R,N,F,B,X)}function v(L,R,N,F){x();let B=F.attributes,X=N.getAttributes(),O=R.defaultAttributeValues;for(let Y in X){let q=X[Y];if(q.location>=0){let D=B[Y];if(D===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),D!==void 0){let de=D.normalized,Ae=D.itemSize,Ze=e.get(D);if(Ze===void 0)continue;let K=Ze.buffer,Me=Ze.type,Ce=Ze.bytesPerElement,Re=Me===r.INT||Me===r.UNSIGNED_INT||D.gpuType===qh;if(D.isInterleavedBufferAttribute){let xe=D.data,Pe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Je=D.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ne=0;Ne<q.locationSize;Ne++)_(q.location+Ne,xe.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)m(q.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Ne=0;Ne<q.locationSize;Ne++)S(q.location+Ne,Ae/q.locationSize,Me,de,Pe*Ce,(Je+Ae/q.locationSize*Ne)*Ce,Re)}else{if(D.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)_(q.location+xe,D.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let xe=0;xe<q.locationSize;xe++)m(q.location+xe);r.bindBuffer(r.ARRAY_BUFFER,K);for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,Ae/q.locationSize,Me,de,Ae*Ce,Ae/q.locationSize*xe*Ce,Re)}}else if(O!==void 0){let de=O[Y];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(q.location,de);break;case 3:r.vertexAttrib3fv(q.location,de);break;case 4:r.vertexAttrib4fv(q.location,de);break;default:r.vertexAttrib1fv(q.location,de)}}}}M()}function E(){A();for(let L in n){let R=n[L];for(let N in R){let F=R[N];for(let B in F){let X=F[B];for(let O in X)h(X[O].object),delete X[O];delete F[B]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let R=n[L.id];for(let N in R){let F=R[N];for(let B in F){let X=F[B];for(let O in X)h(X[O].object),delete X[O];delete F[B]}}delete n[L.id]}function g(L){for(let R in n){let N=n[R];for(let F in N){let B=N[F];if(B[L.id]===void 0)continue;let X=B[L.id];for(let O in X)h(X[O].object),delete X[O];delete B[L.id]}}}function y(L){for(let R in n){let N=n[R],F=L.isInstancedMesh===!0?L.id:0,B=N[F];if(B!==void 0){for(let X in B){let O=B[X];for(let Y in O)h(O[Y].object),delete O[Y];delete B[X]}delete N[F],Object.keys(N).length===0&&delete n[R]}}}function A(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Lb(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Db(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Wi&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let y=g===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ti&&g!==Ri&&!y&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:b}}function Nb(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Gi,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,S=M*4,v=_.clippingState||null;l.value=v,v=h(p,u,S,f);for(let E=0;E!==S;++E)v[E]=t[E];_.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let _=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,v=f;S!==x;++S,v+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var O0=256,Fb=3,Ub=20,i_=256,r_=16,Ob=3,Bb=new z,zb=new ct,Nu=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=Bb}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(zb));let m=new Ho(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(O0,Ru(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===as?this._setSize(e.image.length===0?O0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Du(e,!1,!1),n=Math.log2(e)-Fb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Du(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kb(),this._integrationMaterial=Gb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/r_);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-Ob)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(i_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vb());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function kb(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i_}u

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
	`)}function Gb(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r_}},`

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
	`)}function Vb(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ub}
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
	`)}function Hb(r){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ml||f===Sl)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Il(p.height);return x.fromEquirectangularTexture(r,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ml||f===Sl,x=f===Rr||f===as;if(p||x){let m=t.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Nu(r)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Nu(r)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Ml?u.mapping=Rr:f===Sl&&(u.mapping=as),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Wb(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Qi("WebGLRenderer: "+n+" extension not supported."),i}}}function Xb(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],r.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,S=m.count>=65535?Ka:$a,v=new S(Math.ceil(M/3)*6,1),E=v.array;if(x!==null){let g=x.array;_=x.version;for(let y=0,A=0;y<M;y+=3){let w=g[y+0],L=g[y+1],R=g[y+2];E[A++]=w,E[A++]=L,E[A++]=L,E[A++]=R,E[A++]=R,E[A++]=w}}else{_=m.version;for(let g=0,y=0;g<M;g+=3){let A=g+0,w=g+1,L=g+2;E[y++]=A,E[y++]=w,E[y++]=w,E[y++]=L,E[y++]=L,E[y++]=A}}v.version=_;let b=s.get(p);b&&e.remove(b),s.set(p,v)}function u(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function qb(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){r.drawElements(n,u,s,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Yb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Zb(r,e,t){let n=new WeakMap,i=new Vt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*E*4*d),g=new Ya(b,v,E,d);g.type=Ri,g.needsUpdate=!0;let y=S*4;for(let w=0;w<d;w++){let L=m[w],R=_[w],N=M[w],F=v*E*4*w;for(let B=0;B<L.count;B++){let X=B*y;f===!0&&(i.fromBufferAttribute(L,B),b[F+X+0]=i.x,b[F+X+1]=i.y,b[F+X+2]=i.z,b[F+X+3]=0),p===!0&&(i.fromBufferAttribute(R,B),b[F+X+4]=i.x,b[F+X+5]=i.y,b[F+X+6]=i.z,b[F+X+7]=0),x===!0&&(i.fromBufferAttribute(N,B),b[F+X+8]=i.x,b[F+X+9]=i.y,b[F+X+10]=i.z,b[F+X+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:g,size:new De(v,E)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Jb(r,e,t,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var $b={[Dd]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[Od]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Ud]:"CUSTOM_TONE_MAPPING"};function Kb(r,e,t,n,i,s){let o=new fi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new bn;h.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let d=new Ph({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Wn(h,d),f=new vl(-1,1,1,-1,0,1),p=null,x=null,m=!1,_,M=null,S=[],v=!1,E=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let y=0;y<S.length;y++){let A=S[y];A.setSize&&A.setSize(b,g)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let g=o.width,y=o.height;S.length>0&&a===null&&(a=new fi(g,y,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new fi(g,y,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&S.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ar(g,y),s===!0&&(c.format=lr,c.type=Ws)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<S.length;w++){let L=S[w];L.setSize&&L.setSize(g,y),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===ar&&S.length===0)return!1;if(M=g,g!==null){let y=g.width,A=g.height;(o.width!==y||o.height!==A)&&this.setSize(y,A)}return v===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=ar,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=_,m=!0;let g=performance.now(),y=(g-E)/1e3;E=g;let A=o,w=a;for(let L=0;L<S.length;L++){let R=S[L];R.enabled!==!1&&(R.render(b,w,A,y),R.needsSwap!==!1&&(A=w,w=w===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,d.defines={},St.getTransfer(p)===Lt&&(d.defines.SRGB_TRANSFER="");let L=$b[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(M),b.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var s_=new ei,o_=new Ar(1,1),a_=new tl(1),l_=new Ya,c_=new mh,h_=new el,B0=[],z0=[],k0=new Float32Array(16),G0=new Float32Array(9),V0=new Float32Array(4);function Jo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=B0[i];if(s===void 0&&(s=new Float32Array(i),B0[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function fn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Fu(r,e){let t=z0[e];t===void 0&&(t=new Int32Array(e),z0[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Qb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2fv(this.addr,e),dn(t,e)}}function e1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;r.uniform3fv(this.addr,e),dn(t,e)}}function t1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4fv(this.addr,e),dn(t,e)}}function n1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;V0.set(n),r.uniformMatrix2fv(this.addr,!1,V0),dn(t,n)}}function i1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;G0.set(n),r.uniformMatrix3fv(this.addr,!1,G0),dn(t,n)}}function r1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;k0.set(n),r.uniformMatrix4fv(this.addr,!1,k0),dn(t,n)}}function s1(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function o1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2iv(this.addr,e),dn(t,e)}}function a1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3iv(this.addr,e),dn(t,e)}}function l1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4iv(this.addr,e),dn(t,e)}}function c1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function h1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2uiv(this.addr,e),dn(t,e)}}function u1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3uiv(this.addr,e),dn(t,e)}}function f1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4uiv(this.addr,e),dn(t,e)}}function Uu(r){return r.version===0&&(r.compareFunction=$d,r.needsUpdate=!0),r}function d1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Uu(o_):s=s_,t.setTexture2D(e||s,i)}function p1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||c_,i)}function m1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Uu(a_):s=h_,t.setTextureCube(e||s,i)}function g1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||l_,i)}function _1(r){switch(r){case 5126:return jb;case 35664:return Qb;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return i1;case 35676:return r1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function x1(r,e){r.uniform1fv(this.addr,e)}function v1(r,e){let t=Jo(e,this.size,2);r.uniform2fv(this.addr,t)}function y1(r,e){let t=Jo(e,this.size,3);r.uniform3fv(this.addr,t)}function M1(r,e){let t=Jo(e,this.size,4);r.uniform4fv(this.addr,t)}function S1(r,e){let t=Jo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function b1(r,e){let t=Jo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function w1(r,e){let t=Jo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function T1(r,e){r.uniform1iv(this.addr,e)}function E1(r,e){r.uniform2iv(this.addr,e)}function A1(r,e){r.uniform3iv(this.addr,e)}function C1(r,e){r.uniform4iv(this.addr,e)}function R1(r,e){r.uniform1uiv(this.addr,e)}function P1(r,e){r.uniform2uiv(this.addr,e)}function I1(r,e){r.uniform3uiv(this.addr,e)}function L1(r,e){r.uniform4uiv(this.addr,e)}function D1(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Uu(o_):o=s_;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function N1(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||c_,s[o])}function F1(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Uu(a_):o=h_;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function U1(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||l_,s[o])}function O1(r){switch(r){case 5126:return x1;case 35664:return v1;case 35665:return y1;case 35666:return M1;case 35674:return S1;case 35675:return b1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return U1}}var dp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_1(t.type)}},pp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O1(t.type)}},mp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},hp=/(\w+)(\])?(\[|\.)?/g;function H0(r,e){r.seq.push(e),r.map[e.id]=e}function B1(r,e,t){let n=r.name,i=n.length;for(hp.lastIndex=0;;){let s=hp.exec(n),o=hp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){H0(t,c===void 0?new dp(a,r,e):new pp(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new mp(a),H0(t,d)),t=d}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);B1(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function W0(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var z1=37297,k1=0;function G1(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var X0=new ft;function V1(r){St._getMatrix(X0,St.workingColorSpace,r);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(r)){case Xa:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function q0(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+G1(r.getShaderSource(e),a)}else return s}function H1(r,e){let t=V1(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W1={[Dd]:"Linear",[Nd]:"Reinhard",[Fd]:"Cineon",[Vs]:"ACESFilmic",[Od]:"AgX",[Bd]:"Neutral",[Ud]:"Custom"};function X1(r,e){let t=W1[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Iu=new z;function q1(){St.getLuminanceCoefficients(Iu);let r=Iu.x.toFixed(4),e=Iu.y.toFixed(4),t=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function Z1(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J1(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Pl(r){return r!==""}function Y0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gp(r){return r.replace($1,K1)}function K1(r,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gp(t)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(r){return r.replace(j1,Q1)}function Q1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function $0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ew={[yl]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function tw(r){return ew[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nw={[as]:"ENVMAP_MODE_REFRACTION"};function iw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":nw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rw={[Ld]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[u0]:"ENVMAP_BLENDING_ADD"};function sw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":rw[r.combine]||"ENVMAP_BLENDING_NONE"}function ow(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iw(t),d=sw(t),u=Y1(t),f=Z1(s),p=i.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pl).join(`
`),m.length>0&&(m+=`
`)):(x=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),m=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?mt.tonemapping_pars_fragment:"",t.toneMapping!==ar?X1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,H1("linearToOutputTexel",t.outputColorSpace),q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pl).join(`
`)),o=gp(o),o=Y0(o,t),o=Z0(o,t),a=gp(a),a=Y0(a,t),a=Z0(a,t),o=J0(o),a=J0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+x+o,S=_+m+a,v=W0(i,i.VERTEX_SHADER,M),E=W0(i,i.FRAGMENT_SHADER,S);i.attachShader(p,v),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(w){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",R=i.getShaderInfoLog(v)||"",N=i.getShaderInfoLog(E)||"",F=L.trim(),B=R.trim(),X=N.trim(),O=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,v,E);else{let q=q0(i,v,"vertex"),D=q0(i,E,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+q+`
`+D)}else F!==""?lt("WebGLProgram: Program Info Log:",F):(B===""||X==="")&&(Y=!1);Y&&(w.diagnostics={runnable:O,programLog:F,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:m}})}i.deleteShader(v),i.deleteShader(E),g=new Yo(i,p),y=J1(i,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,z1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var aw=0,_p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xp(e),t.set(e,n)),n}},xp=class{constructor(e){this.id=aw++,this.code=e,this.usedTimes=0}};function lw(r){return r===ls||r===Al||r===Cl}function cw(r,e,t,n,i,s){let o=new Za,a=new _p,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,A,w,L,R){let N=w.fog,F=L.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||B,X),Y=u[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&lt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let D=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,de=D!==void 0?D.length:0,Ae=0;F.morphAttributes.position!==void 0&&(Ae=1),F.morphAttributes.normal!==void 0&&(Ae=2),F.morphAttributes.color!==void 0&&(Ae=3);let Ze,K,Me,Ce;if(Y){let V=hr[Y];Ze=V.vertexShader,K=V.fragmentShader}else{Ze=g.vertexShader,K=g.fragmentShader;let V=a.getVertexShaderStage(g),re=a.getFragmentShaderStage(g);a.update(g,V,re),Me=V.id,Ce=re.id}let Re=r.getRenderTarget(),xe=r.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,Je=L.isBatchedMesh===!0,Ne=!!g.map,$e=!!g.matcap,Be=!!O,te=Be&&O.isPMREMTexture===!0,ve=!!g.aoMap,_e=!!g.lightMap,k=!!g.bumpMap&&g.wireframe===!1,Se=!!g.normalMap,Ke=!!g.displacementMap,Fe=!!g.emissiveMap,He=!!g.metalnessMap,rt=!!g.roughnessMap,ae=g.anisotropy>0,I=g.clearcoat>0,he=g.diffuseRoughness>0,pe=g.dispersion>0,fe=g.retroreflectivity>0,$=g.iridescence>0,Ie=g.sheen>0,j=g.transmission>0,me=ae&&!!g.anisotropyMap,P=I&&!!g.clearcoatMap,T=I&&!!g.clearcoatNormalMap,H=I&&!!g.clearcoatRoughnessMap,le=he&&!!g.diffuseRoughnessMap,ie=$&&!!g.iridescenceMap,Te=$&&!!g.iridescenceThicknessMap,Ee=Ie&&!!g.sheenColorMap,Z=Ie&&!!g.sheenRoughnessMap,oe=!!g.specularMap,ye=!!g.specularColorMap,ze=!!g.specularIntensityMap,U=j&&!!g.transmissionMap,ne=j&&!!g.thicknessMap,ge=!!g.gradientMap,be=!!g.alphaMap,Le=g.alphaTest>0,ue=!!g.alphaHash,we=!!g.extensions,se=ar;g.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=r.toneMapping);let ce=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,W={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Ze,fragmentShader:K,defines:g.defines,customVertexShaderID:Me,customFragmentShaderID:Ce,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Je,batchingColor:Je&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:Re===null?r.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ne,matcap:$e,envMap:Be,envMapMode:Be&&O.mapping,envMapPMREM:te,envMapMaxLod:te?ce.length-1:null,envMapSize:te?ce[0].width:null,aoMap:ve,lightMap:_e,bumpMap:k,normalMap:Se,displacementMap:Ke,emissiveMap:Fe,normalMapObjectSpace:Se&&g.normalMapType===p0,normalMapTangentSpace:Se&&g.normalMapType===Cu,packedNormalMap:Se&&g.normalMapType===Cu&&lw(g.normalMap.format),metalnessMap:He,roughnessMap:rt,anisotropy:ae,anisotropyMap:me,clearcoat:I,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:he,diffuseRoughnessMap:le,dispersion:pe,retroreflection:fe,iridescence:$,iridescenceMap:ie,iridescenceThicknessMap:Te,sheen:Ie,sheenColorMap:Ee,sheenRoughnessMap:Z,specularMap:oe,specularColorMap:ye,specularIntensityMap:ze,transmission:j,transmissionMap:U,thicknessMap:ne,gradientMap:ge,opaque:g.transparent===!1&&g.blending===os&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:Le,alphaHash:ue,combine:g.combine,mapUv:Ne&&f(g.map.channel),aoMapUv:ve&&f(g.aoMap.channel),lightMapUv:_e&&f(g.lightMap.channel),bumpMapUv:k&&f(g.bumpMap.channel),normalMapUv:Se&&f(g.normalMap.channel),displacementMapUv:Ke&&f(g.displacementMap.channel),emissiveMapUv:Fe&&f(g.emissiveMap.channel),metalnessMapUv:He&&f(g.metalnessMap.channel),roughnessMapUv:rt&&f(g.roughnessMap.channel),anisotropyMapUv:me&&f(g.anisotropyMap.channel),clearcoatMapUv:P&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(g.sheenRoughnessMap.channel),specularMapUv:oe&&f(g.specularMap.channel),specularColorMapUv:ye&&f(g.specularColorMap.channel),specularIntensityMapUv:ze&&f(g.specularIntensityMap.channel),transmissionMapUv:U&&f(g.transmissionMap.channel),thicknessMapUv:ne&&f(g.thicknessMap.channel),alphaMapUv:be&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Se||ae),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Ne||be),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Se===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(V=>V.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&g.map.isVideoTexture===!0&&St.getTransfer(g.map.colorSpace)===Lt,decodeVideoTextureEmissive:Fe&&g.emissiveMap.isVideoTexture===!0&&St.getTransfer(g.emissiveMap.colorSpace)===Lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===or,flipSided:g.side===Xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:we&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&g.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return W.vertexUv1s=l.has(1),W.vertexUv2s=l.has(2),W.vertexUv3s=l.has(3),l.clear(),W}function x(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)y.push(A),y.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(y,g),_(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function _(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let y=u[g.type],A;if(y){let w=hr[y];A=I0.clone(w.uniforms)}else A=g.uniforms;return A}function S(g,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new ow(r,y,g,i),c.push(A),h.set(y,A)),A}function v(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function hw(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function uw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function K0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function j0(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,_){let M=r[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},r[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=_),e++,M}function l(u,f,p,x,m,_,M){M.reversedDepth===!0&&(m=-m);let S=a(u,f,p,x,m,_);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(u,f,p,x,m,_){let M=a(u,f,p,x,m,_);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||uw),n.length>1&&n.sort(f||K0),i.length>1&&i.sort(f||K0)}function d(){for(let u=e,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:h}}function fw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new j0,r.set(n,[o])):i>=s.length?(o=new j0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function dw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ct};break;case"SpotLight":t={position:new z,direction:new z,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new z,halfWidth:new z,halfHeight:new z};break}return r[e.id]=t,t}}}function pw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var mw=0;function gw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function _w(r){let e=new dw,t=pw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,s=new Pt,o=new Pt;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,_=0,M=0,S=0,v=0,E=0,b=0,g=0,y=0,A=0;c.sort(gw);for(let L=0,R=c.length;L<R;L++){let N=c[L],F=N.color,B=N.intensity,X=N.distance,O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*B,d+=F.g*B,u+=F.b*B;else if(N.isSunLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,D=t.get(N);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=D,n.sunShadowMap[p]=O;let de=q.getViewportCount();for(let Ae=0;Ae<de;Ae++)n.sunShadowMatrix[x+Ae]=q.getMatrix(Ae),n.sunShadowCascade[x+Ae]=q._cascadeData[Ae];x+=de,p++}n.sun[f]=Y,f++}else if(N.isDirectionalLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,D=t.get(N);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,n.directionalShadow[m]=D,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=Y,m++}else if(N.isSpotLight){let Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(F).multiplyScalar(B),Y.distance=X,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[M]=Y;let q=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,q.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[M]=q.matrix,N.castShadow){let D=t.get(N);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,n.spotShadow[M]=D,n.spotShadowMap[M]=O,g++}M++}else if(N.isRectAreaLight){let Y=e.get(N);Y.color.copy(F).multiplyScalar(B),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=Y,S++}else if(N.isPointLight){let Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let q=N.shadow,D=t.get(N);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,D.shadowCameraNear=q.camera.near,D.shadowCameraFar=q.camera.far,n.pointShadow[_]=D,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=N.shadow.matrix,b++}n.point[_]=Y,_++}else if(N.isHemisphereLight){let Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(B),Y.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[v]=Y,v++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let w=n.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==_||w.spotLength!==M||w.rectAreaLength!==S||w.hemiLength!==v||w.numSunShadows!==p||w.numDirectionalShadows!==E||w.numPointShadows!==b||w.numSpotShadows!==g||w.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=S,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,w.sunLength=f,w.directionalLength=m,w.pointLength=_,w.spotLength=M,w.rectAreaLength=S,w.hemiLength=v,w.numSunShadows=p,w.numDirectionalShadows=E,w.numPointShadows=b,w.numSpotShadows=g,w.numSpotMaps=y,n.version=mw++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,_=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),d++}else if(v.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),u++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(v.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),f++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function Q0(r){let e=new _w(r),t=[],n=[],i=[];function s(d){h.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xw(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Q0(r),e.set(i,[a])):s>=o.length?(a=new Q0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yw=`uniform sampler2D shadow_pass;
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
}`,Mw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Sw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],e_=new Pt,Rl=new z,up=new z;function bw(r,e,t){let n=new ts,i=new De,s=new De,o=new Vt,a=new Ih,l=new Lh,c={},h=t.maxTextureSize,d={[ss]:Xn,[Xn]:ss,[or]:or},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:vw,fragmentShader:yw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new bn;p.setAttribute("position",new er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Wn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let _=this.type;this.render=function(b,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Xg&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yl);let A=r.getRenderTarget(),w=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),R=r.state;R.setBlending(ks),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=_!==this.type;N&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=b.length;F<B;F++){let X=b[F],O=X.shadow;if(O===void 0){lt("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Y=O.getFrameExtents();i.multiply(Y),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,O.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Wo){if(X.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new fi(i.x,i.y,{format:ls,type:Hi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Ar(i.x,i.y,Ri),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=tr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Jt,O.map.depthTexture.magFilter=Jt}else X.isPointLight?(O.map=new Il(i.x),O.map.depthTexture=new tl(i.x,Vi)):(O.map=new fi(i.x,i.y),O.map.depthTexture=new Ar(i.x,i.y,Vi)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=tr,this.type===yl?(O.map.depthTexture.compareFunction=q?Jd:Zd,O.map.depthTexture.minFilter=Vn,O.map.depthTexture.magFilter=Vn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Jt,O.map.depthTexture.magFilter=Jt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let D=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,y);let de=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let Ae=0;Ae<D;Ae++){let Ze=O.getCamera(Ae);if(X.isPointLight){let K=O.camera,Me=O.matrix,Ce=X.distance||K.far;Ce!==K.far&&(K.far=Ce,K.updateProjectionMatrix()),Rl.setFromMatrixPosition(X.matrixWorld),K.position.copy(Rl),up.copy(K.position),up.add(Mw[Ae]),K.up.copy(Sw[Ae]),K.lookAt(up),K.updateMatrixWorld(),Me.makeTranslation(-Rl.x,-Rl.y,-Rl.z),e_.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(e_,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,Ae),r.clear();else{Ae===0&&(r.setRenderTarget(O.map),r.clear());let K=O.getViewport(Ae);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),R.viewport(o)}n=O.getFrustum(Ae),v(g,y,Ze,X,de,this.type)}O.isPointLightShadow!==!0&&this.type===Wo&&M(O,y),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(A,w,L)};function M(b,g){let y=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new fi(i.x,i.y,{format:ls,type:Hi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(g,null,y,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(g,null,y,f,x,null)}function S(b,g,y,A){let w=null,L=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)w=L;else if(w=y.isPointLight===!0?l:a,r.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let R=w.uuid,N=g.uuid,F=c[R];F===void 0&&(F={},c[R]=F);let B=F[N];B===void 0&&(B=w.clone(),F[N]=B,g.addEventListener("dispose",E)),w=B}if(w.visible=g.visible,w.wireframe=g.wireframe,A===Wo?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:d[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=r.properties.get(w);R.light=y}return w}function v(b,g,y,A,w,L){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Wo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let F=e.update(b),B=b.material;if(Array.isArray(B)){let X=F.groups;for(let O=0,Y=X.length;O<Y;O++){let q=X[O],D=B[q.materialIndex];if(D&&D.visible){let de=S(b,D,A,L);b.onBeforeShadow(r,b,g,y,F,de,q),r.renderBufferDirect(y,null,F,de,b,q),b.onAfterShadow(r,b,g,y,F,de,q)}}}else if(B.visible){let X=S(b,B,A,L);b.onBeforeShadow(r,b,g,y,F,X,null),r.renderBufferDirect(y,null,F,X,b,null),b.onAfterShadow(r,b,g,y,F,X,null)}}let N=b.children;for(let F=0,B=N.length;F<B;F++)v(N[F],g,y,A,w,L)}function E(b){b.target.removeEventListener("dispose",E);for(let y in c){let A=c[y],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function ww(r,e){function t(){let U=!1,ne=new Vt,ge=null,be=new Vt(0,0,0,0);return{setMask:function(Le){ge!==Le&&!U&&(r.colorMask(Le,Le,Le,Le),ge=Le)},setLocked:function(Le){U=Le},setClear:function(Le,ue,we,se,ce){ce===!0&&(Le*=se,ue*=se,we*=se),ne.set(Le,ue,we,se),be.equals(ne)===!1&&(r.clearColor(Le,ue,we,se),be.copy(ne))},reset:function(){U=!1,ge=null,be.set(-1,0,0,0)}}}function n(){let U=!1,ne=!1,ge=null,be=null,Le=null;return{setReversed:function(ue){if(ne!==ue){let we=e.get("EXT_clip_control");ue?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ne=ue;let se=Le;Le=null,this.setClear(se)}},getReversed:function(){return ne},setTest:function(ue){ue?xe(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(ue){ge!==ue&&!U&&(r.depthMask(ue),ge=ue)},setFunc:function(ue){if(ne&&(ue=T0[ue]),be!==ue){switch(ue){case nh:r.depthFunc(r.NEVER);break;case ih:r.depthFunc(r.ALWAYS);break;case rh:r.depthFunc(r.LESS);break;case Lo:r.depthFunc(r.LEQUAL);break;case sh:r.depthFunc(r.EQUAL);break;case oh:r.depthFunc(r.GEQUAL);break;case ah:r.depthFunc(r.GREATER);break;case lh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}be=ue}},setLocked:function(ue){U=ue},setClear:function(ue){Le!==ue&&(Le=ue,ne&&(ue=1-ue),r.clearDepth(ue))},reset:function(){U=!1,ge=null,be=null,Le=null,ne=!1}}}function i(){let U=!1,ne=null,ge=null,be=null,Le=null,ue=null,we=null,se=null,ce=null;return{setTest:function(W){U||(W?xe(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(W){ne!==W&&!U&&(r.stencilMask(W),ne=W)},setFunc:function(W,V,re){(ge!==W||be!==V||Le!==re)&&(r.stencilFunc(W,V,re),ge=W,be=V,Le=re)},setOp:function(W,V,re){(ue!==W||we!==V||se!==re)&&(r.stencilOp(W,V,re),ue=W,we=V,se=re)},setLocked:function(W){U=W},setClear:function(W){ce!==W&&(r.clearStencil(W),ce=W)},reset:function(){U=!1,ne=null,ge=null,be=null,Le=null,ue=null,we=null,se=null,ce=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,_=null,M=null,S=null,v=null,E=null,b=null,g=null,y=new ct(0,0,0),A=0,w=!1,L=null,R=null,N=null,F=null,B=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Y>=2);let D=null,de={},Ae=r.getParameter(r.SCISSOR_BOX),Ze=r.getParameter(r.VIEWPORT),K=new Vt().fromArray(Ae),Me=new Vt().fromArray(Ze);function Ce(U,ne,ge,be){let Le=new Uint8Array(4),ue=r.createTexture();r.bindTexture(U,ue),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let we=0;we<ge;we++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ne,0,r.RGBA,1,1,be,0,r.RGBA,r.UNSIGNED_BYTE,Le):r.texImage2D(ne+we,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Le);return ue}let Re={};Re[r.TEXTURE_2D]=Ce(r.TEXTURE_2D,r.TEXTURE_2D,1),Re[r.TEXTURE_CUBE_MAP]=Ce(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[r.TEXTURE_2D_ARRAY]=Ce(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Re[r.TEXTURE_3D]=Ce(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(r.DEPTH_TEST),o.setFunc(Lo),Se(!1),Ke(Ed),xe(r.CULL_FACE),_e(ks);function xe(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Pe(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Je(U,ne){return U===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===ne&&u[r.READ_FRAMEBUFFER]===ne?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ne),u[r.DRAW_FRAMEBUFFER]=ne,u[r.READ_FRAMEBUFFER]=ne,!0):u[U]===ne?!1:(r.bindFramebuffer(U,ne),u[U]=ne,!0)}function Ne(U){return U===r.FRAMEBUFFER&&(U=r.DRAW_FRAMEBUFFER),u[U]||null}function $e(U,ne){let ge=p,be=!1;if(U){ge=f.get(ne),ge===void 0&&(ge=[],f.set(ne,ge));let Le=U.textures;if(ge.length!==Le.length||ge[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,we=Le.length;ue<we;ue++)ge[ue]=r.COLOR_ATTACHMENT0+ue;ge.length=Le.length,be=!0}}else ge[0]!==r.BACK&&(ge[0]=r.BACK,be=!0);be&&r.drawBuffers(ge)}function Be(U){return x!==U?(r.useProgram(U),x=U,!0):!1}let te={[Gs]:r.FUNC_ADD,[Yg]:r.FUNC_SUBTRACT,[Zg]:r.FUNC_REVERSE_SUBTRACT};te[Jg]=r.MIN,te[$g]=r.MAX;let ve={[Kg]:r.ZERO,[jg]:r.ONE,[Qg]:r.SRC_COLOR,[Pd]:r.SRC_ALPHA,[s0]:r.SRC_ALPHA_SATURATE,[i0]:r.DST_COLOR,[t0]:r.DST_ALPHA,[e0]:r.ONE_MINUS_SRC_COLOR,[Id]:r.ONE_MINUS_SRC_ALPHA,[r0]:r.ONE_MINUS_DST_COLOR,[n0]:r.ONE_MINUS_DST_ALPHA,[o0]:r.CONSTANT_COLOR,[a0]:r.ONE_MINUS_CONSTANT_COLOR,[l0]:r.CONSTANT_ALPHA,[c0]:r.ONE_MINUS_CONSTANT_ALPHA};function _e(U,ne,ge,be,Le,ue,we,se,ce,W){if(U===ks){m===!0&&(Pe(r.BLEND),m=!1);return}if(m===!1&&(xe(r.BLEND),m=!0),U!==qg){if(U!==_||W!==w){if((M!==Gs||E!==Gs)&&(r.blendEquation(r.FUNC_ADD),M=Gs,E=Gs),W)switch(U){case os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ad:r.blendFunc(r.ONE,r.ONE);break;case Cd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ad:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Cd:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rd:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}S=null,v=null,b=null,g=null,y.set(0,0,0),A=0,_=U,w=W}return}Le=Le||ne,ue=ue||ge,we=we||be,(ne!==M||Le!==E)&&(r.blendEquationSeparate(te[ne],te[Le]),M=ne,E=Le),(ge!==S||be!==v||ue!==b||we!==g)&&(r.blendFuncSeparate(ve[ge],ve[be],ve[ue],ve[we]),S=ge,v=be,b=ue,g=we),(se.equals(y)===!1||ce!==A)&&(r.blendColor(se.r,se.g,se.b,ce),y.copy(se),A=ce),_=U,w=!1}function k(U,ne){U.side===or?Pe(r.CULL_FACE):xe(r.CULL_FACE);let ge=U.side===Xn;ne&&(ge=!ge),Se(ge),U.blending===os&&U.transparent===!1?_e(ks):_e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let be=U.stencilWrite;a.setTest(be),be&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),He(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Se(U){L!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),L=U)}function Ke(U){U!==Hg?(xe(r.CULL_FACE),U!==R&&(U===Ed?r.cullFace(r.BACK):U===Wg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),R=U}function Fe(U){U!==N&&(O&&r.lineWidth(U),N=U)}function He(U,ne,ge){U?(xe(r.POLYGON_OFFSET_FILL),(F!==ne||B!==ge)&&(F=ne,B=ge,o.getReversed()&&(ne=-ne,ge=-ge),r.polygonOffset(ne,ge))):Pe(r.POLYGON_OFFSET_FILL)}function rt(U){U?xe(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function ae(U){U===void 0&&(U=r.TEXTURE0+X-1),D!==U&&(r.activeTexture(U),D=U)}function I(U,ne,ge){ge===void 0&&(D===null?ge=r.TEXTURE0+X-1:ge=D);let be=de[ge];be===void 0&&(be={type:void 0,texture:void 0},de[ge]=be),(be.type!==U||be.texture!==ne)&&(D!==ge&&(r.activeTexture(ge),D=ge),r.bindTexture(U,ne||Re[U]),be.type=U,be.texture=ne)}function he(){let U=de[D];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{r.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function fe(){try{r.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function $(){try{r.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Ie(){try{r.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function me(){try{r.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function P(){try{r.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function T(){try{r.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function H(){try{r.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function le(){try{r.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function ie(U){return d[U]!==void 0?d[U]:r.getParameter(U)}function Te(U,ne){d[U]!==ne&&(r.pixelStorei(U,ne),d[U]=ne)}function Ee(U){K.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function Z(U){Me.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Me.copy(U))}function oe(U,ne){let ge=c.get(ne);ge===void 0&&(ge=new WeakMap,c.set(ne,ge));let be=ge.get(U);be===void 0&&(be=r.getUniformBlockIndex(ne,U.name),r.uniformBlockBinding(ne,be,be),ge.set(U,be))}function ye(U,ne,ge){let Le=c.get(ne).get(U);l[Le]!==ge&&(r.bindBufferBase(r.UNIFORM_BUFFER,Le,ge),l[Le]=ge)}function ze(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,de={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,_=null,M=null,S=null,v=null,E=null,b=null,g=null,y=new ct(0,0,0),A=0,w=!1,L=null,R=null,N=null,F=null,B=null,K.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xe,disable:Pe,bindFramebuffer:Je,getBoundFramebuffer:Ne,drawBuffers:$e,useProgram:Be,setBlending:_e,setMaterial:k,setFlipSided:Se,setCullFace:Ke,setLineWidth:Fe,setPolygonOffset:He,setScissorTest:rt,activeTexture:ae,bindTexture:I,unbindTexture:he,compressedTexImage2D:pe,compressedTexImage3D:fe,texImage2D:H,texImage3D:le,pixelStorei:Te,getParameter:ie,updateUBOMapping:oe,uniformBlockBinding:ye,texStorage2D:P,texStorage3D:T,texSubImage2D:$,texSubImage3D:Ie,compressedTexSubImage2D:j,compressedTexSubImage3D:me,scissor:Ee,viewport:Z,reset:ze}}function Tw(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return m?new OffscreenCanvas(P,T):qa("canvas")}function M(P,T,H){let le=1,ie=me(P);if((ie.width>H||ie.height>H)&&(le=H/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Te=Math.floor(le*ie.width),Ee=Math.floor(le*ie.height);u===void 0&&(u=_(Te,Ee));let Z=T?_(Te,Ee):u;return Z.width=Te,Z.height=Ee,Z.getContext("2d").drawImage(P,0,0,Te,Ee),lt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Te+"x"+Ee+")."),Z}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function S(P){return P.type===Ri&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){r.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(P,T,H,le,ie,Te=!1){if(P!==null){if(r[P]!==void 0)return r[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;le&&(Ee=e.get("EXT_texture_norm16"),Ee||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===r.RED&&(H===r.FLOAT&&(Z=r.R32F),H===r.HALF_FLOAT&&(Z=r.R16F),H===r.UNSIGNED_BYTE&&(Z=r.R8),H===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.R16_EXT),H===r.SHORT&&Ee&&(Z=Ee.R16_SNORM_EXT)),T===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(Z=r.R8UI),H===r.UNSIGNED_SHORT&&(Z=r.R16UI),H===r.UNSIGNED_INT&&(Z=r.R32UI),H===r.BYTE&&(Z=r.R8I),H===r.SHORT&&(Z=r.R16I),H===r.INT&&(Z=r.R32I)),T===r.RG&&(H===r.FLOAT&&(Z=r.RG32F),H===r.HALF_FLOAT&&(Z=r.RG16F),H===r.UNSIGNED_BYTE&&(Z=r.RG8),H===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.RG16_EXT),H===r.SHORT&&Ee&&(Z=Ee.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(Z=r.RG8UI),H===r.UNSIGNED_SHORT&&(Z=r.RG16UI),H===r.UNSIGNED_INT&&(Z=r.RG32UI),H===r.BYTE&&(Z=r.RG8I),H===r.SHORT&&(Z=r.RG16I),H===r.INT&&(Z=r.RG32I)),T===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),H===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),H===r.UNSIGNED_INT&&(Z=r.RGB32UI),H===r.BYTE&&(Z=r.RGB8I),H===r.SHORT&&(Z=r.RGB16I),H===r.INT&&(Z=r.RGB32I)),T===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),H===r.UNSIGNED_INT&&(Z=r.RGBA32UI),H===r.BYTE&&(Z=r.RGBA8I),H===r.SHORT&&(Z=r.RGBA16I),H===r.INT&&(Z=r.RGBA32I)),T===r.RGB&&(H===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.RGB16_EXT),H===r.SHORT&&Ee&&(Z=Ee.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),T===r.RGBA){let oe=Te?Xa:St.getTransfer(ie);H===r.FLOAT&&(Z=r.RGBA32F),H===r.HALF_FLOAT&&(Z=r.RGBA16F),H===r.UNSIGNED_BYTE&&(Z=oe===Lt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.RGBA16_EXT),H===r.SHORT&&Ee&&(Z=Ee.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(P,T){let H;return P?T===null||T===Vi||T===Ws?H=r.DEPTH24_STENCIL8:T===Ri?H=r.DEPTH32F_STENCIL8:T===Xo&&(H=r.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===Ws?H=r.DEPTH_COMPONENT24:T===Ri?H=r.DEPTH_COMPONENT32F:T===Xo&&(H=r.DEPTH_COMPONENT16),H}function y(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jt&&P.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function w(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(P){N(P.target)}function R(P){F(P.target)}function N(P){P.removeEventListener("dispose",L),w(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function F(P){P.removeEventListener("dispose",R),w(P),Y(P)}function B(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):N(T))}p.clear(),d.clear()}function X(P){let T=n.get(P);if(T.__webglInit===void 0)return;let H=P.source,le=f.get(H);if(le){let ie=le[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(P),Object.keys(le).length===0&&f.delete(H)}n.remove(P)}function O(P){let T=n.get(P);r.deleteTexture(T.__webglTexture);let H=P.source,le=f.get(H);delete le[T.__cacheKey],o.memory.textures--}function Y(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&N(H),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let Te=0;Te<T.__webglFramebuffer[ie].length;Te++)r.deleteFramebuffer(T.__webglFramebuffer[ie][Te]);else r.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)r.deleteFramebuffer(T.__webglFramebuffer[ie]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=P.textures;for(let ie=0,Te=le.length;ie<Te;ie++){let Ee=n.get(le[ie]);Ee.__webglTexture&&(r.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(le[ie])}n.remove(P)}let q=0;function D(){q=0}function de(){return q}function Ae(P){q=P}function Ze(){let P=q;return P>=i.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,P}function K(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Me(P,T){let H=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let le=P.image;if(le===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+T)}function Ce(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){_e(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+T)}function Re(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){_e(H,P,T);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+T)}function xe(P,T){let H=n.get(P);if(P.version>0&&H.__version!==P.version){k(H,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+T)}let Pe={[ch]:r.REPEAT,[ji]:r.CLAMP_TO_EDGE,[hh]:r.MIRRORED_REPEAT},Je={[Jt]:r.NEAREST,[Xh]:r.NEAREST_MIPMAP_NEAREST,[kd]:r.NEAREST_MIPMAP_LINEAR,[Vn]:r.LINEAR,[f0]:r.LINEAR_MIPMAP_NEAREST,[Hs]:r.LINEAR_MIPMAP_LINEAR},Ne={[g0]:r.NEVER,[$d]:r.ALWAYS,[_0]:r.LESS,[Zd]:r.LEQUAL,[x0]:r.EQUAL,[Jd]:r.GEQUAL,[v0]:r.GREATER,[y0]:r.NOTEQUAL};function $e(P,T){let H=T.magFilter,le=T.minFilter;if(T.type===Ri&&T.format!==tr&&T.format!==lr&&e.has("OES_texture_float_linear")===!1&&((H!==Jt||le!==Jt&&le!==Xh)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Jt,le=le!==Jt&&le!==Vn&&T.mipmaps.length>0?Xh:Jt),r.texParameteri(P,r.TEXTURE_WRAP_S,Pe[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Pe[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Pe[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Je[H]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Je[le]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Jt||T.minFilter!==kd&&T.minFilter!==Hs||T.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Be(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),A(T));let le=T.source,ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));let Te=K(T);if(Te!==P.__cacheKey){ie[Te]===void 0&&(ie[Te]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[Te].usedTimes++;let Ee=ie[P.__cacheKey];Ee!==void 0&&(ie[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&O(T)),P.__cacheKey=Te,P.__webglTexture=ie[Te].texture}return H}function te(P,T,H){return Math.floor(Math.floor(P/H)/T)}function ve(P,T,H,le){let Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,H,le,T.data);else{Te.sort((ze,U)=>ze.start-U.start);let Ee=0;for(let ze=1;ze<Te.length;ze++){let U=Te[Ee],ne=Te[ze],ge=U.start+U.count,be=te(ne.start,T.width,4),Le=te(U.start,T.width,4);ne.start<=ge+1&&be===Le&&te(ne.start+ne.count-1,T.width,4)===be?U.count=Math.max(U.count,ne.start+ne.count-U.start):(++Ee,Te[Ee]=ne)}Te.length=Ee+1;let Z=t.getParameter(r.UNPACK_ROW_LENGTH),oe=t.getParameter(r.UNPACK_SKIP_PIXELS),ye=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let ze=0,U=Te.length;ze<U;ze++){let ne=Te[ze],ge=Math.floor(ne.start/4),be=Math.ceil(ne.count/4),Le=ge%T.width,ue=Math.floor(ge/T.width),we=be,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(r.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(r.TEXTURE_2D,0,Le,ue,we,se,H,le,T.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Z),t.pixelStorei(r.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(r.UNPACK_SKIP_ROWS,ye)}}function _e(P,T,H){let le=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=r.TEXTURE_3D);let ie=Be(P,T),Te=T.source;t.bindTexture(le,P.__webglTexture,r.TEXTURE0+H);let Ee=n.get(Te);if(Te.version!==Ee.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=St.getPrimaries(St.workingColorSpace),ce=T.colorSpace===Pr?null:St.getPrimaries(T.colorSpace),W=T.colorSpace===Pr||se===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,W)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=M(T.image,!1,i.maxTextureSize);oe=j(T,oe);let ye=s.convert(T.format,T.colorSpace),ze=s.convert(T.type),U=b(T.internalFormat,ye,ze,T.normalized,T.colorSpace,T.isVideoTexture);$e(le,T);let ne,ge=T.mipmaps,be=T.isVideoTexture!==!0,Le=Ee.__version===void 0||ie===!0,ue=Te.dataReady,we=y(T,oe);if(T.isDepthTexture)U=g(T.format===lr,T.type),Le&&(be?t.texStorage2D(r.TEXTURE_2D,1,U,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,U,oe.width,oe.height,0,ye,ze,null));else if(T.isDataTexture)if(ge.length>0){be&&Le&&t.texStorage2D(r.TEXTURE_2D,we,U,ge[0].width,ge[0].height);for(let se=0,ce=ge.length;se<ce;se++)ne=ge[se],be?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,ne.width,ne.height,ye,ze,ne.data):t.texImage2D(r.TEXTURE_2D,se,U,ne.width,ne.height,0,ye,ze,ne.data);T.generateMipmaps=!1}else be?(Le&&t.texStorage2D(r.TEXTURE_2D,we,U,oe.width,oe.height),ue&&ve(T,oe,ye,ze)):t.texImage2D(r.TEXTURE_2D,0,U,oe.width,oe.height,0,ye,ze,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,U,ge[0].width,ge[0].height,oe.depth);for(let se=0,ce=ge.length;se<ce;se++)if(ne=ge[se],T.format!==Wi)if(ye!==null)if(be){if(ue)if(T.layerUpdates.size>0){let W=rp(ne.width,ne.height,T.format,T.type);for(let V of T.layerUpdates){let re=ne.data.subarray(V*W/ne.data.BYTES_PER_ELEMENT,(V+1)*W/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,V,ne.width,ne.height,1,ye,re)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,ne.width,ne.height,oe.depth,ye,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,U,ne.width,ne.height,oe.depth,0,ne.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?ue&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,ne.width,ne.height,oe.depth,ye,ze,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,U,ne.width,ne.height,oe.depth,0,ye,ze,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Le&&t.texStorage2D(r.TEXTURE_2D,we,U,ge[0].width,ge[0].height);for(let se=0,ce=ge.length;se<ce;se++)ne=ge[se],T.format!==Wi?ye!==null?be?ue&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,se,U,ne.width,ne.height,0,ne.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,ne.width,ne.height,ye,ze,ne.data):t.texImage2D(r.TEXTURE_2D,se,U,ne.width,ne.height,0,ye,ze,ne.data)}else if(T.isDataArrayTexture)if(be){if(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,U,oe.width,oe.height,oe.depth),ue)if(T.layerUpdates.size>0){let se=rp(oe.width,oe.height,T.format,T.type);for(let ce of T.layerUpdates){let W=oe.data.subarray(ce*se/oe.data.BYTES_PER_ELEMENT,(ce+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ce,oe.width,oe.height,1,ye,ze,W)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,ze,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,U,oe.width,oe.height,oe.depth,0,ye,ze,oe.data);else if(T.isData3DTexture)be?(Le&&t.texStorage3D(r.TEXTURE_3D,we,U,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,ze,oe.data)):t.texImage3D(r.TEXTURE_3D,0,U,oe.width,oe.height,oe.depth,0,ye,ze,oe.data);else if(T.isFramebufferTexture){if(Le)if(be)t.texStorage2D(r.TEXTURE_2D,we,U,oe.width,oe.height);else{let se=oe.width,ce=oe.height;for(let W=0;W<we;W++)t.texImage2D(r.TEXTURE_2D,W,U,se,ce,0,ye,ze,null),se>>=1,ce>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let se=r.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==se){se.appendChild(oe),d.add(T),se.onpaint=re=>{let We=re.changedElements;for(let Ge of d)We.includes(Ge.image)&&(Ge.needsUpdate=!0)},se.requestPaint();return}let ce;try{ce=se.getElementImageDefaultSize(oe)}catch(re){if(re.name!=="InvalidStateError")throw re;se.requestPaint();return}let W=Math.ceil(ce.width),V=Math.ceil(ce.height);if(W===0||V===0)return;(Le||P.__width!==W||P.__height!==V)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,W,V,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=W,P.__height=V),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,oe,{width:W,height:V}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ge.length>0){if(be&&Le){let se=me(ge[0]);t.texStorage2D(r.TEXTURE_2D,we,U,se.width,se.height)}for(let se=0,ce=ge.length;se<ce;se++)ne=ge[se],be?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,ye,ze,ne):t.texImage2D(r.TEXTURE_2D,se,U,ye,ze,ne);T.generateMipmaps=!1}else if(be){if(Le){let se=me(oe);t.texStorage2D(r.TEXTURE_2D,we,U,se.width,se.height)}ue&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ye,ze,oe)}else t.texImage2D(r.TEXTURE_2D,0,U,ye,ze,oe);S(T)&&T.mipmapsAutoUpdate===!0&&v(le),Ee.__version=Te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function k(P,T,H){if(T.image.length!==6)return;let le=Be(P,T),ie=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+H);let Te=n.get(ie);if(ie.version!==Te.__version||le===!0){t.activeTexture(r.TEXTURE0+H);let Ee=St.getPrimaries(St.workingColorSpace),Z=T.colorSpace===Pr?null:St.getPrimaries(T.colorSpace),oe=T.colorSpace===Pr||Ee===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,ze=T.image[0]&&T.image[0].isDataTexture,U=[];for(let V=0;V<6;V++)!ye&&!ze?U[V]=M(T.image[V],!0,i.maxCubemapSize):U[V]=ze?T.image[V].image:T.image[V],U[V]=j(T,U[V]);let ne=U[0],ge=s.convert(T.format,T.colorSpace),be=s.convert(T.type),Le=b(T.internalFormat,ge,be,T.normalized,T.colorSpace),ue=T.isVideoTexture!==!0,we=Te.__version===void 0||le===!0,se=ie.dataReady,ce=y(T,ne);$e(r.TEXTURE_CUBE_MAP,T);let W;if(T.isDepthTexture){if(Le=g(T.format===lr,T.type),we)if(ue)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Le,ne.width,ne.height);else for(let V=0;V<6;V++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Le,ne.width,ne.height,0,ge,be,null)}else if(ye){ue&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ce,Le,ne.width,ne.height);for(let V=0;V<6;V++){W=U[V].mipmaps;for(let re=0;re<W.length;re++){let We=W[re];T.format!==Wi?ge!==null?ue?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re,0,0,We.width,We.height,ge,We.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re,Le,We.width,We.height,0,We.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re,0,0,We.width,We.height,ge,be,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re,Le,We.width,We.height,0,ge,be,We.data)}}}else{if(W=T.mipmaps,ue&&we){W.length>0&&ce++;let V=me(U[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ce,Le,V.width,V.height)}for(let V=0;V<6;V++)if(ze){ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,U[V].width,U[V].height,ge,be,U[V].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Le,U[V].width,U[V].height,0,ge,be,U[V].data);for(let re=0;re<W.length;re++){let Ge=W[re].image[V].image;ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re+1,0,0,Ge.width,Ge.height,ge,be,Ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re+1,Le,Ge.width,Ge.height,0,ge,be,Ge.data)}}else{ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ge,be,U[V]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Le,ge,be,U[V]);for(let re=0;re<W.length;re++){let We=W[re];ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re+1,0,0,ge,be,We.image[V]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+V,re+1,Le,ge,be,We.image[V])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),Te.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Se(P,T,H,le,ie,Te){let Ee=s.convert(H.format,H.colorSpace),Z=s.convert(H.type),oe=b(H.internalFormat,Ee,Z,H.normalized,H.colorSpace),ye=n.get(T),ze=n.get(H);if(ze.__renderTarget=T,!ye.__hasExternalTextures){let U=Math.max(1,T.width>>Te),ne=Math.max(1,T.height>>Te);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,Te,oe,U,ne,T.depth,0,Ee,Z,null):t.texImage2D(ie,Te,oe,U,ne,0,Ee,Z,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),$(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,ie,ze.__webglTexture,0,fe(T)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,ie,ze.__webglTexture,Te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ke(P,T,H){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let le=T.depthTexture,ie=le&&le.isDepthTexture?le.type:null,Te=g(T.stencilBuffer,ie),Ee=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;$(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,fe(T),Te,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,fe(T),Te,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Te,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ee,r.RENDERBUFFER,P)}else{let le=T.textures;for(let ie=0;ie<le.length;ie++){let Te=le[ie],Ee=s.convert(Te.format,Te.colorSpace),Z=s.convert(Te.type),oe=b(Te.internalFormat,Ee,Z,Te.normalized,Te.colorSpace);$(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,fe(T),oe,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,fe(T),oe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,oe,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Fe(P,T,H){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(T.depthTexture);ie.__renderTarget=T;let Te=le?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),le?xe(T.depthTexture,0):Me(T.depthTexture,0);let Ee=ie.__webglTexture,Z=fe(T),oe=le?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,ye=T.depthTexture.format===lr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===tr)$(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ye,oe,Ee,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,ye,oe,Ee,0);else if(T.depthTexture.format===lr)$(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ye,oe,Ee,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,ye,oe,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(P){let T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)Fe(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?Fe(T.__webglFramebuffer[0],P,0):Fe(T.__webglFramebuffer,P,0);else if(H){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=r.createRenderbuffer(),Ke(T.__webglDepthbuffer[le],P,!1);else{let ie=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,Te),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ke(T.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Te),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,Te)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(P,T,H){let le=n.get(P);T!==void 0&&Se(le.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&He(P)}function ae(P){let T=P.texture,H=n.get(P),le=n.get(T);P.addEventListener("dispose",R),A(P);let ie=P.textures,Te=P.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(Ee||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=T.version,o.memory.textures++),Te){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let oe=0;oe<T.mipmaps.length;oe++)H.__webglFramebuffer[Z][oe]=r.createFramebuffer()}else H.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[Z]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Ee)for(let Z=0,oe=ie.length;Z<oe;Z++){let ye=n.get(ie[Z]);ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&$(P)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){let oe=ie[Z];H.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ye=s.convert(oe.format,oe.colorSpace),ze=s.convert(oe.type),U=b(oe.internalFormat,ye,ze,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ne=fe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,U,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ke(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Te){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),$e(r.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Se(H.__webglFramebuffer[Z][oe],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe);else Se(H.__webglFramebuffer[Z],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(T)?v(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let Z=0,oe=ie.length;Z<oe;Z++){let ye=ie[Z],ze=n.get(ye),U=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(U,ze.__webglTexture),$e(U,ye),Se(H.__webglFramebuffer,P,ye,r.COLOR_ATTACHMENT0+Z,U,0),S(ye)&&v(U)}t.unbindTexture()}else{let Z=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Z,le.__webglTexture),$e(Z,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Se(H.__webglFramebuffer[oe],P,T,r.COLOR_ATTACHMENT0,Z,oe);else Se(H.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,Z,0);S(T)?v(Z):T.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&He(P)}function I(P){let T=P.textures;for(let H=0,le=T.length;H<le;H++){let ie=T[H];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let Te=E(P),Ee=n.get(ie).__webglTexture;t.bindTexture(Te,Ee),v(Te),t.unbindTexture()}}}let he=[];function pe(P){if(P.samples>0){if($(P)===!1){let T=P.textures,H=P.width,le=P.height,ie=r.COLOR_BUFFER_BIT,Te=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=n.get(P),Z=T.length>1;if(Z)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let ze=n.get(T[ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ze,0)}r.blitFramebuffer(0,0,H,le,0,0,H,le,ie,r.NEAREST),l===!0&&(he.length=0,he.push(r.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&he.push(Te),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let ze=n.get(T[ye]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,ze,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function fe(P){return Math.min(i.maxSamples,P.samples)}function $(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function j(P,T){let H=P.colorSpace,le=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Wa&&H!==Pr&&(St.getTransfer(H)===Lt?(le!==Wi||ie!==ti)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",H)),T}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=D,this.getTextureUnits=de,this.setTextureUnits=Ae,this.setTexture2D=Me,this.setTexture2DArray=Ce,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=rt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=$,this.dispose=B}function Ew(r,e){function t(n,i=Pr){let s,o=St.getTransfer(i);if(n===ti)return r.UNSIGNED_BYTE;if(n===Yh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Zh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gd)return r.BYTE;if(n===Vd)return r.SHORT;if(n===Xo)return r.UNSIGNED_SHORT;if(n===qh)return r.INT;if(n===Vi)return r.UNSIGNED_INT;if(n===Ri)return r.FLOAT;if(n===Hi)return r.HALF_FLOAT;if(n===Xd)return r.ALPHA;if(n===qd)return r.RGB;if(n===Wi)return r.RGBA;if(n===tr)return r.DEPTH_COMPONENT;if(n===lr)return r.DEPTH_STENCIL;if(n===Yd)return r.RED;if(n===Jh)return r.RED_INTEGER;if(n===ls)return r.RG;if(n===$h)return r.RG_INTEGER;if(n===Kh)return r.RGBA_INTEGER;if(n===bl||n===wl||n===Tl||n===El)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===bl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===bl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===El)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jh||n===Qh||n===eu||n===tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nu||n===iu||n===ru||n===su||n===ou||n===Al||n===au)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nu||n===iu)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ru)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===su)return s.COMPRESSED_R11_EAC;if(n===ou)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Al)return s.COMPRESSED_RG11_EAC;if(n===au)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===_u||n===xu||n===vu||n===yu||n===Mu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===du)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_u)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mu)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Su||n===bu||n===wu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Su)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===Eu||n===Cl||n===Au)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cw=`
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

}`,vp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mi({vertexShader:Aw,fragmentShader:Cw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wn(new pl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yp=class extends nr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new vp,_={},M=t.getContextAttributes(),S=null,v=null,E=[],b=[],g=new De,y=null,A=null,w=new Xt;w.viewport=new Vt;let L=new Xt;L.viewport=new Vt;let R=[w,L],N=new Hh,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Me=E[K];return Me===void 0&&(Me=new Uo,E[K]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(K){let Me=E[K];return Me===void 0&&(Me=new Uo,E[K]=Me),Me.getGripSpace()},this.getHand=function(K){let Me=E[K];return Me===void 0&&(Me=new Uo,E[K]=Me),Me.getHandSpace()};function X(K){let Me=b.indexOf(K.inputSource);if(Me===-1)return;let Ce=E[Me];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,c||o),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<E.length;K++){let Me=b[K];Me!==null&&(b[K]=null,E[K].disconnect(Me))}F=null,B=null,m.reset();for(let K in _)delete _[K];if(e.setRenderTarget(S),f=null,u=null,d=null,i=null,v=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Re=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=M.stencil?lr:tr,Re=M.stencil?Ws:Vi);let Pe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Pe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new fi(u.textureWidth,u.textureHeight,{format:Wi,type:ti,depthTexture:new Ar(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Ce),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new fi(f.framebufferWidth,f.framebufferHeight,{format:Wi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ze.setContext(i),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let Me=0;Me<K.removed.length;Me++){let Ce=K.removed[Me],Re=b.indexOf(Ce);Re>=0&&(b[Re]=null,E[Re].disconnect(Ce))}for(let Me=0;Me<K.added.length;Me++){let Ce=K.added[Me],Re=b.indexOf(Ce);if(Re===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=b.length){b.push(Ce),Re=Pe;break}else if(b[Pe]===null){b[Pe]=Ce,Re=Pe;break}if(Re===-1)break}let xe=E[Re];xe&&xe.connect(Ce)}}function q(K,Me){Me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Me=K.near,Ce=K.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),N.near=L.near=w.near=Me,N.far=L.far=w.far=Ce,(F!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,B=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Re=K.parent,xe=N.cameras;q(N,Re);for(let Pe=0;Pe<xe.length;Pe++)q(xe[Pe],Re);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),D(K,N,Re)};function D(K,Me,Ce){Ce===null?K.matrix.copy(Me.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(Me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Me.projectionMatrix),K.projectionMatrixInverse.copy(Me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return _[K]};let de=null;function Ae(K,Me){if(h=Me.getViewerPose(c||o),p=Me,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Re=!1;Ce.length!==N.cameras.length&&(N.cameras.length=0,Re=!0);for(let Ne=0;Ne<Ce.length;Ne++){let $e=Ce[Ne],Be=null;if(f!==null)Be=f.getViewport($e);else{let ve=d.getViewSubImage(u,$e);Be=ve.viewport,Ne===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let te=R[Ne];te===void 0&&(te=new Xt,te.layers.enable(Ne),te.viewport=new Vt,R[Ne]=te),te.matrix.fromArray($e.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray($e.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Be.x,Be.y,Be.width,Be.height),Ne===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Re===!0&&N.cameras.push(te)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ne=d.getDepthInformation(Ce[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,i.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ne=0;Ne<Ce.length;Ne++){let $e=Ce[Ne].camera;if($e){let Be=_[$e];Be||(Be=new nl,_[$e]=Be);let te=d.getCameraImage($e);Be.sourceTexture=te}}}}for(let Ce=0;Ce<E.length;Ce++){let Re=b[Ce],xe=E[Ce];Re!==null&&xe!==void 0&&xe.update(Re,Me,c||o)}de&&de(K,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),p=null}let Ze=new t_;Ze.setAnimationLoop(Ae),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}},Rw=new Pt,u_=new ft;u_.set(-1,0,0,0,1,0,0,0,1);function Pw(r,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,tp(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,M,S,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,v)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),x(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,M,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Xn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Xn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let M=e.get(_),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Rw.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(u_),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,M,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*M,m.scale.value=S*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,M){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Xn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let M=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Iw(r,e,t,n){let i={},s={};function o(M,S){let v=S.program;n.uniformBlockBinding(M,v,i[M.id])}function a(M,S){let v=i[M.id];v===void 0&&(p(M),v=l(M),i[M.id]=v,M.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(M,E);let b=e.render.frame;s[M.id]!==b&&(c(M),s[M.id]=b)}function l(M){let S=r.createBuffer(),v=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,v,E),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(M){let S=i[M.id],v=M.uniforms,E=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,g=v.length;b<g;b++){let y=v[b];if(Array.isArray(y))for(let A=0,w=y.length;A<w;A++)h(y[A],b,A,E);else h(y,b,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(M,S,v,E){if(u(M,S,v,E)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let y=0;for(let A=0;A<g.length;A++){let w=g[A],L=x(w,!0);d(w,M.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,M.__data)}}function d(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function u(M,S,v,E){let b=M.value,g=S+"_"+v;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let y=E[g],A=!1;for(let w=0;w<b.length;w++)f(b[w],y,w)===!0&&(A=!0);return A}return f(b,E,g)}function f(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let E=S[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let S=M.uniforms,v=0,E=16;for(let g=0,y=S.length;g<y;g++){let A=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,L=A.length;w<L;w++){let R=A[w],N=Array.isArray(R.value)?R.value:[R.value],F=Array.isArray(S[g])||Array.isArray(R.value),B=v;for(let O=0,Y=N.length;O<Y;O++){let q=N[O],D=x(q,F),de=v%E,Ae=de%D.boundary,Ze=de+Ae;v+=Ae,Ze!==0&&E-Ze<D.storage&&(v+=E-Ze),O===0&&(B=v),v+=D.storage}let X=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new X((v-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let b=v%E;return b>0&&(v+=E-b),M.__size=v,M.__cache={},this}function x(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let S=M.target;S.removeEventListener("dispose",m),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function _(){for(let M in i)r.deleteBuffer(i[M]);i={},s={}}return{bind:o,update:a,dispose:_}}var Lw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;function Dw(){return cr===null&&(cr=new gh(Lw,16,16,ls,Hi),cr.name="DFG_LUT",cr.minFilter=Vn,cr.magFilter=Vn,cr.wrapS=ji,cr.wrapT=ji,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var cs=class{constructor(e={}){let{canvas:t=S0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Kh,$h,Jh]),_=new Set([ti,Vi,Xo,Ws,Yh,Zh]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,R=null,N=null,F=null,B=null;this._outputColorSpace=Mn;let X=0,O=0,Y=null,q=-1,D=null,de=new Vt,Ae=new Vt,Ze=null,K=new ct(0),Me=0,Ce=t.width,Re=t.height,xe=1,Pe=null,Je=null,Ne=new Vt(0,0,Ce,Re),$e=new Vt(0,0,Ce,Re),Be=!1,te=new ts,ve=new _h,_e=!1,k=!1,Se=new Pt,Ke=new z,Fe=new Vt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ae(){return Y===null?xe:1}let I=n;function he(C,G){return t.getContext(C,G)}let pe,fe,$,Ie,j,me,P,T,H,le,ie,Te,Ee,Z,oe,ye,ze,U,ne,ge,be,Le,ue;try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",V,!1),I===null){let G="webgl2";if(I=he(G,C),I===null)throw he(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(C){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",V,!1),ht("WebGLRenderer: "+C.message),C}function we(){pe=new Wb(I),pe.init(),be=new Ew(I,pe),fe=new Db(I,pe,e,be),$=new ww(I,pe),fe.reversedDepthBuffer&&u&&$.buffers.depth.setReversed(!0),N=I.createFramebuffer(),F=I.createFramebuffer(),B=I.createFramebuffer(),Ie=new Yb(I),j=new hw,me=new Tw(I,pe,$,j,fe,be,Ie),P=new Hb(w),T=new qy(I),Le=new Ib(I,T),H=new Xb(I,T,Ie,Le),le=new Jb(I,H,T,Le,Ie),U=new Zb(I,fe,me),oe=new Nb(j),ie=new cw(w,P,pe,fe,Le,oe),Te=new Pw(w,j),Ee=new fw,Z=new xw(pe),ze=new Pb(w,P,$,le,p,l),ye=new bw(w,le,fe),ue=new Iw(I,Ie,fe,$),ne=new Lb(I,pe,Ie),ge=new qb(I,pe,Ie),Ie.programs=ie.programs,w.capabilities=fe,w.extensions=pe,w.properties=j,w.renderLists=Ee,w.shadowMap=ye,w.state=$,w.info=Ie}x!==ti&&(A=new Kb(x,t.width,t.height,a,i,s));let se=new yp(w,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(C){C===void 0||C===xe||(xe=C,this.setSize(Ce,Re,!1))},this.getSize=function(C){return C.set(Ce,Re)},this.setSize=function(C,G,ee=!0){if(se.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=C,Re=G,t.width=Math.floor(C*xe),t.height=Math.floor(G*xe),ee===!0&&(t.style.width=C+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Ce*xe,Re*xe).floor()},this.setDrawingBufferSize=function(C,G,ee){Ce=C,Re=G,xe=ee,t.width=Math.floor(C*ee),t.height=Math.floor(G*ee),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(x===ti){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(de)},this.getViewport=function(C){return C.copy(Ne)},this.setViewport=function(C,G,ee,J){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,G,ee,J),$.viewport(de.copy(Ne).multiplyScalar(ae()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,G,ee,J){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,G,ee,J),$.scissor(Ae.copy($e).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(C){$.setScissorTest(Be=C)},this.setOpaqueSort=function(C){Pe=C},this.setTransparentSort=function(C){Je=C},this.getClearColor=function(C){return C.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,ee=!0){let J=0;if(C){let Q=!1;if(Y!==null){let Ue=Y.texture.format;Q=m.has(Ue)}if(Q){let Ue=Y.texture.type,Qe=_.has(Ue),Oe=ze.getClearColor(),Ye=ze.getClearAlpha(),ot=Oe.r,ut=Oe.g,Mt=Oe.b;Qe?(M[0]=ot,M[1]=ut,M[2]=Mt,M[3]=Ye,I.clearBufferuiv(I.COLOR,0,M)):(S[0]=ot,S[1]=ut,S[2]=Mt,S[3]=Ye,I.clearBufferiv(I.COLOR,0,S))}else J|=I.COLOR_BUFFER_BIT}G&&(J|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",V,!1),A!==null&&A.dispose(),ze.dispose(),Ee.dispose(),Z.dispose(),me.dispose(),j.dispose(),P.dispose(),le.dispose(),H.dispose(),Le.dispose(),ue.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",Xe),se.removeEventListener("sessionend",st),dt.stop()};function ce(C){C.preventDefault(),jd("WebGLRenderer: Context Lost."),L=!0}function W(){jd("WebGLRenderer: Context Restored."),L=!1;let C=Ie.autoReset,G=ye.enabled,ee=ye.autoUpdate,J=ye.needsUpdate,Q=ye.type;we(),Ie.autoReset=C,ye.enabled=G,ye.autoUpdate=ee,ye.needsUpdate=J,ye.type=Q}function V(C){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function re(C){let G=C.target;G.removeEventListener("dispose",re),We(G)}function We(C){Ge(C),j.remove(C)}function Ge(C){let G=j.get(C).programs;G!==void 0&&(G.forEach(function(ee){ie.releaseProgram(ee)}),(C.isShaderMaterial||C.isNodeMaterial)&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,ee,J,Q,Ue){G===null&&(G=He);let Qe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Oe=Ei(C,G,ee,J,Q);$.setMaterial(J,Qe);let Ye=ee.index,ot=1;if(J.wireframe===!0){if(Ye=H.getWireframeAttribute(ee),Ye===void 0)return;ot=2}let ut=ee.drawRange,Mt=ee.attributes.position,nt=ut.start*ot,vt=(ut.start+ut.count)*ot;Ue!==null&&(nt=Math.max(nt,Ue.start*ot),vt=Math.min(vt,(Ue.start+Ue.count)*ot)),Ye!==null?(nt=Math.max(nt,0),vt=Math.min(vt,Ye.count)):Mt!=null&&(nt=Math.max(nt,0),vt=Math.min(vt,Mt.count));let en=vt-nt;if(en<0||en===1/0)return;Le.setup(Q,J,Oe,ee,Ye);let Gt,Ut=ne;if(Ye!==null&&(Gt=T.get(Ye),Ut=ge,Ut.setIndex(Gt)),Q.isMesh)J.wireframe===!0?($.setLineWidth(J.wireframeLinewidth*ae()),Ut.setMode(I.LINES)):Ut.setMode(I.TRIANGLES);else if(Q.isLine){let Cn=J.linewidth;Cn===void 0&&(Cn=1),$.setLineWidth(Cn*ae()),Q.isLineSegments?Ut.setMode(I.LINES):Q.isLineLoop?Ut.setMode(I.LINE_LOOP):Ut.setMode(I.LINE_STRIP)}else Q.isPoints?Ut.setMode(I.POINTS):Q.isSprite&&Ut.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Cn=Q._multiDrawStarts,et=Q._multiDrawCounts,Gn=Q._multiDrawCount,Rt=Ye?T.get(Ye).bytesPerElement:1,Cs=j.get(J).currentProgram.getUniforms();for(let Rn=0;Rn<Gn;Rn++)Cs.setValue(I,"_gl_DrawID",Rn),Ut.render(Cn[Rn]/Rt,et[Rn])}else if(Q.isInstancedMesh)Ut.renderInstances(nt,en,Q.count);else if(ee.isInstancedBufferGeometry){let Cn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,et=Math.min(ee.instanceCount,Cn);Ut.renderInstances(nt,en,et)}else Ut.render(nt,en)};function tt(C,G,ee,J){R!==null&&C.isNodeMaterial&&R.setObject(J,C),_e===!0&&oe.setState(C,ee,!1),C.transparent===!0&&C.side===or&&C.forceSinglePass===!1?(C.side=Xn,C.needsUpdate=!0,An(C,G,J),C.side=ss,C.needsUpdate=!0,An(C,G,J),C.side=or):An(C,G,J)}this.compile=function(C,G,ee=null){ee===null&&(ee=C),R!==null&&R.renderStart(C,G,ee),b=Z.get(ee),b.init(G),y.push(b),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),C!==ee&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),k=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,k),_e===!0&&oe.setGlobalState(this.clippingPlanes,G),R!==null&&ye.render(b.state.shadowsArray,ee,G);let J=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ue=Q.material;if(Ue)if(Array.isArray(Ue))for(let Qe=0;Qe<Ue.length;Qe++){let Oe=Ue[Qe];tt(Oe,ee,G,Q),J.add(Oe)}else tt(Ue,ee,G,Q),J.add(Ue)}),b=y.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(C,G,ee=null){let J=this.compile(C,G,ee);return new Promise(Q=>{function Ue(){if(J.forEach(function(Qe){let Ye=j.get(Qe).currentProgram;(Ye===void 0||Ye.isReady())&&J.delete(Qe)}),J.size===0){Q(C);return}setTimeout(Ue,10)}pe.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ve=null;function ke(C){Ve&&Ve(C)}function Xe(){dt.stop()}function st(){dt.start()}let dt=new t_;dt.setAnimationLoop(ke),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(C){Ve=C,se.setAnimationLoop(C),C===null?dt.stop():dt.start()},se.addEventListener("sessionstart",Xe),se.addEventListener("sessionend",st),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;R!==null&&R.renderStart(C,G);let ee=se.enabled===!0&&se.isPresenting===!0,J=A!==null&&(Y===null||ee)&&A.begin(w,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(G),G=se.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,G,Y),b=Z.get(C,y.length),b.init(G),b.state.textureUnits=me.getTextureUnits(),y.push(b),Se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ve.setFromArrayCamera(G):te.setFromProjectionMatrix(Se,Ci,G.reversedDepth),k=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,k),E=Ee.get(C,g.length),E.init(),g.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Qe=w.xr.getDepthSensingMesh();Qe!==null&&at(Qe,G,-1/0,w.sortObjects)}at(C,G,0,w.sortObjects),E.finish(),R!==null&&R.updateLights(b.state.lightsArray),w.sortObjects===!0&&E.sort(Pe,Je),rt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,rt&&ze.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),_e===!0&&oe.beginShadows();let Q=b.state.shadowsArray;if(ye.render(Q,C,G),_e===!0&&oe.endShadows(),(J&&A.hasRenderPass())===!1){let Qe=E.opaque,Oe=E.transmissive;if(b.setupLights(),G.isArrayCamera){let Ye=G.cameras;if(Oe.length>0)for(let ot=0,ut=Ye.length;ot<ut;ot++){let Mt=Ye[ot];Yt(Qe,Oe,C,Mt)}rt&&ze.render(C);for(let ot=0,ut=Ye.length;ot<ut;ot++){let Mt=Ye[ot];It(E,C,Mt,Mt.viewport)}}else Oe.length>0&&Yt(Qe,Oe,C,G),rt&&ze.render(C),It(E,C,G)}Y!==null&&O===0&&(me.updateMultisampleRenderTarget(Y),me.updateRenderTargetMipmap(Y)),J&&A.end(w),C.isScene===!0&&C.onAfterRender(w,C,G),Le.resetDefaultState(),q=-1,D=null,y.pop(),y.length>0?(b=y[y.length-1],me.setTextureUnits(b.state.textureUnits),_e===!0&&oe.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,R!==null&&R.renderEnd()};function at(C,G,ee,J){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Qe=G.isArrayCamera?ve:te;if(!C.frustumCulled||C.intersectsFrustum(Qe)){J&&Fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Se);let Oe=le.update(C),Ye=C.material;Ye.visible&&E.push(C,Oe,Ye,ee,Fe.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Qe=G.isArrayCamera?ve:te;if(!C.frustumCulled||C.intersectsFrustum(Qe)){let Oe=le.update(C),Ye=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Fe.copy(C.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Fe.copy(Oe.boundingSphere.center)),Fe.applyMatrix4(C.matrixWorld).applyMatrix4(Se)),Array.isArray(Ye)){let ot=Oe.groups;for(let ut=0,Mt=ot.length;ut<Mt;ut++){let nt=ot[ut],vt=Ye[nt.materialIndex];vt&&vt.visible&&E.push(C,Oe,vt,ee,Fe.z,nt,G)}}else Ye.visible&&E.push(C,Oe,Ye,ee,Fe.z,null,G)}}}let Ue=C.children;for(let Qe=0,Oe=Ue.length;Qe<Oe;Qe++)at(Ue[Qe],G,ee,J)}function It(C,G,ee,J){let{opaque:Q,transmissive:Ue,transparent:Qe}=C;b.setupLightsView(ee),_e===!0&&oe.setGlobalState(w.clippingPlanes,ee),J&&$.viewport(de.copy(J)),Q.length>0&&Et(Q,G,ee),Ue.length>0&&Et(Ue,G,ee),Qe.length>0&&Et(Qe,G,ee),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Yt(C,G,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let nt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new fi(1,1,{generateMipmaps:!0,type:nt?Hi:ti,minFilter:Hs,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ue=b.state.transmissionRenderTarget[J.id],Qe=J.viewport||de;Ue.setSize(Qe.z*w.transmissionResolutionScale,Qe.w*w.transmissionResolutionScale);let Oe=w.getRenderTarget(),Ye=w.getActiveCubeFace(),ot=w.getActiveMipmapLevel();w.setRenderTarget(Ue),w.getClearColor(K),Me=w.getClearAlpha(),Me<1&&w.setClearColor(16777215,.5),w.clear(),rt&&ze.render(ee);let ut=w.toneMapping;w.toneMapping=ar;let Mt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),_e===!0&&oe.setGlobalState(w.clippingPlanes,J),Et(C,ee,J),me.updateMultisampleRenderTarget(Ue),me.updateRenderTargetMipmap(Ue),pe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let vt=0,en=G.length;vt<en;vt++){let Gt=G[vt],{object:Ut,geometry:Cn,material:et,group:Gn}=Gt;if(et.side===or&&Ut.layers.test(J.layers)){let Rt=et.side;et.side=Xn,et.needsUpdate=!0,wt(Ut,ee,J,Cn,et,Gn),et.side=Rt,et.needsUpdate=!0,nt=!0}}nt===!0&&(me.updateMultisampleRenderTarget(Ue),me.updateRenderTargetMipmap(Ue))}w.setRenderTarget(Oe,Ye,ot),w.setClearColor(K,Me),Mt!==void 0&&(J.viewport=Mt),w.toneMapping=ut}function Et(C,G,ee){let J=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Ue=C.length;Q<Ue;Q++){let Qe=C[Q],{object:Oe,geometry:Ye,group:ot}=Qe,ut=Qe.material;ut.allowOverride===!0&&J!==null&&(ut=J),Oe.layers.test(ee.layers)&&wt(Oe,G,ee,Ye,ut,ot)}}function wt(C,G,ee,J,Q,Ue){R!==null&&Q.isNodeMaterial&&R.setObject(C,Q),C.onBeforeRender(w,G,ee,J,Q,Ue),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(w,G,ee,J,C,Ue),Q.transparent===!0&&Q.side===or&&Q.forceSinglePass===!1?(Q.side=Xn,Q.needsUpdate=!0,w.renderBufferDirect(ee,G,J,Q,C,Ue),Q.side=ss,Q.needsUpdate=!0,w.renderBufferDirect(ee,G,J,Q,C,Ue),Q.side=or):w.renderBufferDirect(ee,G,J,Q,C,Ue),C.onAfterRender(w,G,ee,J,Q,Ue)}function Ct(C){let G=0;for(let ee of C)ee.texture!==null&&G++;return G}function An(C,G,ee){G.isScene!==!0&&(G=He);let J=j.get(C),Q=b.state.lights,Ue=b.state.shadowsArray,Qe=Q.state.version,Oe=ie.getParameters(C,Q.state,Ue,G,ee,b.state.lightProbeGridArray),Ye=ie.getProgramCacheKey(Oe),ot=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let ut=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=P.get(C.envMap||J.environment,ut),J.envMapRotation=J.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,ot===void 0&&(C.addEventListener("dispose",re),ot=new Map,J.programs=ot,J.programVariants=new Map);let Mt=ot.get(Ye);if(Mt!==void 0){if(J.currentProgram===Mt&&J.lightsStateVersion===Qe)return kt(C,Oe),Mt}else Oe.uniforms=ie.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,ee,Oe),C.onBeforeCompile(Oe,w),Mt=ie.acquireProgram(Oe,Ye),ot.set(Ye,Mt),J.uniforms=Oe.uniforms;let nt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(nt.clippingPlanes=oe.uniform),kt(C,Oe),J.needsLights=Mc(C),J.lightsStateVersion=Qe,J.needsLights&&(nt.ambientLightColor.value=Q.state.ambient,nt.sunLights.value=Q.state.sun,nt.sunLightShadows.value=Q.state.sunShadow,nt.directionalLights.value=Q.state.directional,nt.directionalLightShadows.value=Q.state.directionalShadow,nt.spotLights.value=Q.state.spot,nt.spotLightShadows.value=Q.state.spotShadow,nt.rectAreaLights.value=Q.state.rectArea,nt.ltc_1.value=Q.state.rectAreaLTC1,nt.ltc_2.value=Q.state.rectAreaLTC2,nt.pointLights.value=Q.state.point,nt.pointLightShadows.value=Q.state.pointShadow,nt.hemisphereLights.value=Q.state.hemi,nt.sunShadowMatrix.value=Q.state.sunShadowMatrix,nt.sunShadowCascade.value=Q.state.sunShadowCascade,nt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,nt.spotLightMatrix.value=Q.state.spotLightMatrix,nt.spotLightMap.value=Q.state.spotLightMap,nt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Ct(b.state.lightProbeGridArray),J.currentProgram=Mt,J.uniformsList=null,Mt}function qr(C,G,ee,J,Q){let Ue=j.get(C),Qe=Ue.currentProgram.id+","+J+","+Q,Oe=Ue.programVariants.get(Qe);return Oe===void 0?(Oe=An(C,G,ee),Ue.programVariants.set(Qe,Oe)):(Ue.currentProgram=Oe,Ue.uniformsList=null,Ue.outputColorSpace=J,Ue.toneMapping=Q),Oe}function Qt(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Yo.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function kt(C,G){let ee=j.get(C);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function Ei(C,G,ee,J,Q){G.isScene!==!0&&(G=He),me.resetTextureUnits();let Ue=G.fog,Qe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Oe=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:St.workingColorSpace,Ye=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ot=P.get(J.envMap||Qe,Ye),ut=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Mt=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),nt=!!ee.morphAttributes.position,vt=!!ee.morphAttributes.normal,en=!!ee.morphAttributes.color,Gt=ar;J.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Gt=w.toneMapping);let Ut=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Cn=Ut!==void 0?Ut.length:0,et=j.get(J),Gn=b.state.lights;if(_e===!0&&(k===!0||C!==D)){let Ht=C===D&&J.id===q;oe.setState(J,C,Ht)}let Rt=!1,Cs=!1;J.version===et.__version?et.needsLights&&et.lightsStateVersion!==Gn.state.version||Q.isBatchedMesh&&et.batching===!1||!Q.isBatchedMesh&&et.batching===!0||Q.isBatchedMesh&&et.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&et.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&et.instancing===!1||!Q.isInstancedMesh&&et.instancing===!0||Q.isSkinnedMesh&&et.skinning===!1||!Q.isSkinnedMesh&&et.skinning===!0||Q.isInstancedMesh&&et.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&et.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&et.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&et.instancingMorph===!1&&Q.morphTexture!==null||et.envMap!==ot||J.fog===!0&&et.fog!==Ue||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==oe.numPlanes||et.numIntersection!==oe.numIntersection)||et.vertexAlphas!==ut||et.vertexTangents!==Mt||et.morphTargets!==nt||et.morphNormals!==vt||et.morphColors!==en||et.morphTargetsCount!==Cn||et.numLightProbeGrids!==Ct(b.state.lightProbeGridArray)?Rt=!0:(et.outputColorSpace!==Oe||et.toneMapping!==Gt)&&(Cs=!0):(Rt=!0,et.__version=J.version);let Rn=et.currentProgram;(Rt===!0||Cs===!0)&&(Rn=Cs===!0?qr(J,G,Q,Oe,Gt):An(J,G,Q),R&&J.isNodeMaterial&&R.onUpdateProgram(J,Rn,et));let Sc=!1,Zr=!1,Rs=!1,At=Rn.getUniforms(),xn=et.uniforms;if($.useProgram(Rn.program)&&(Sc=!0,Zr=!0,Rs=!0),J.id!==q&&(q=J.id,Zr=!0),Sc||D!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(I,"projectionMatrix",C.projectionMatrix),At.setValue(I,"viewMatrix",C.matrixWorldInverse);let un=At.map.cameraPosition;un!==void 0&&un.setValue(I,Ke.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&At.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,Zr=!0,Rs=!0)}if(et.needsLights&&(Gn.state.sunShadowMap.length>0&&At.setValue(I,"sunShadowMap",Gn.state.sunShadowMap,me),Gn.state.directionalShadowMap.length>0&&At.setValue(I,"directionalShadowMap",Gn.state.directionalShadowMap,me),Gn.state.spotShadowMap.length>0&&At.setValue(I,"spotShadowMap",Gn.state.spotShadowMap,me),Gn.state.pointShadowMap.length>0&&At.setValue(I,"pointShadowMap",Gn.state.pointShadowMap,me)),Q.isSkinnedMesh){At.setOptional(I,Q,"bindMatrix"),At.setOptional(I,Q,"bindMatrixInverse");let Ht=Q.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),At.setValue(I,"boneTexture",Ht.boneTexture,me))}Q.isBatchedMesh&&(At.setOptional(I,Q,"batchingTexture"),At.setValue(I,"batchingTexture",Q._matricesTexture,me),At.setOptional(I,Q,"batchingIdTexture"),At.setValue(I,"batchingIdTexture",Q._indirectTexture,me),At.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(I,"batchingColorTexture",Q._colorsTexture,me));let Ui=ee.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&U.update(Q,ee,Rn),(Zr||et.receiveShadow!==Q.receiveShadow)&&(et.receiveShadow=Q.receiveShadow,At.setValue(I,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(xn.envMapIntensity.value=G.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Dw()),Zr){if(At.setValue(I,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&Na(xn,Rs),Ue&&J.fog===!0&&Te.refreshFogUniforms(xn,Ue),Te.refreshMaterialUniforms(xn,J,xe,Re,b.state.transmissionRenderTarget[C.id]),et.needsLights&&et.numLightProbeGrids>0){let Ht=v,un=0;for(let Ji of b.state.lightProbeGridArray)Ji.texture!==null&&(Ht.textures[un]=Ji.texture,Ht.min[un]=Ji.boundingBox.min,Ht.max[un]=Ji.boundingBox.max,Ht.resolution[un]=Ji.resolution,Ht.intensity[un]=Ji.intensity,un++);for(let Ji in Ht)Ht[Ji].length=un;xn.probesSH.value=Ht.textures,xn.probesMin.value=Ht.min,xn.probesMax.value=Ht.max,xn.probesResolution.value=Ht.resolution,xn.probesIntensity.value=Ht.intensity}Yo.upload(I,Qt(et),xn,me)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Yo.upload(I,Qt(et),xn,me),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&At.setValue(I,"center",Q.center),At.setValue(I,"modelViewMatrix",Q.modelViewMatrix),At.setValue(I,"normalMatrix",Q.normalMatrix),At.setValue(I,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Ht=J.uniformsGroups;for(let un=0,Ji=Ht.length;un<Ji;un++){let rg=Ht[un];ue.update(rg,Rn),ue.bind(rg,Rn)}}return Rn}function Na(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Mc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,G,ee){let J=j.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=G,j.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let ee=j.get(C);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,ee=0){Y=C,X=G,O=ee;let J=null,Q=!1,Ue=!1;if(C){let Oe=j.get(C);if(Oe.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(I.FRAMEBUFFER,Oe.__webglFramebuffer),de.copy(C.viewport),Ae.copy(C.scissor),Ze=C.scissorTest,$.viewport(de),$.scissor(Ae),$.setScissorTest(Ze),q=-1;return}else if(Oe.__webglFramebuffer===void 0)me.setupRenderTarget(C);else if(Oe.__hasExternalTextures)me.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ut=C.depthTexture;if(Oe.__boundDepthTexture!==ut){if(ut!==null&&j.has(ut)&&(C.width!==ut.image.width||C.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ue=!0);let ot=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ot[G])?J=ot[G][ee]:J=ot[G],Q=!0):C.samples>0&&me.useMultisampledRTT(C)===!1?J=j.get(C).__webglMultisampledFramebuffer:Array.isArray(ot)?J=ot[ee]:J=ot,de.copy(C.viewport),Ae.copy(C.scissor),Ze=C.scissorTest}else de.copy(Ne).multiplyScalar(xe).round(),Ae.copy($e).multiplyScalar(xe).round(),Ze=Be;if(ee!==0&&(J=N),$.bindFramebuffer(I.FRAMEBUFFER,J)&&$.drawBuffers(C,J),$.viewport(de),$.scissor(Ae),$.setScissorTest(Ze),Q){let Oe=j.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,ee)}else if(Ue){let Oe=G;for(let Ye=0;Ye<C.textures.length;Ye++){let ot=j.get(C.textures[Ye]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ye,ot.__webglTexture,ee,Oe)}}else if(C!==null&&ee!==0){let Oe=j.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,ee)}q=-1};function Yr(C){let G=j.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=fe.textureFormatReadable(C.format),G.__typeReadable=fe.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,ee,J,Q,Ue,Qe,Oe=0){if(!(C&&C.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ye=Ye[Qe]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let ot=$.getBoundFramebuffer(I.READ_FRAMEBUFFER);$.bindFramebuffer(I.READ_FRAMEBUFFER,Ye);try{let ut=C.textures[Oe],Mt=ut.format,nt=ut.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe);let vt=Yr(ut);if(vt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-J&&ee>=0&&ee<=C.height-Q&&I.readPixels(G,ee,J,Q,be.convert(Mt),be.convert(nt),Ue)}finally{$.bindFramebuffer(I.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(C,G,ee,J,Q,Ue,Qe,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qe!==void 0&&(Ye=Ye[Qe]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(G>=0&&G<=C.width-J&&ee>=0&&ee<=C.height-Q){let ot=$.getBoundFramebuffer(I.READ_FRAMEBUFFER);$.bindFramebuffer(I.READ_FRAMEBUFFER,Ye);let ut=C.textures[Oe],Mt=ut.format,nt=ut.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe);let vt=Yr(ut);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,en),I.bufferData(I.PIXEL_PACK_BUFFER,Ue.byteLength,I.STREAM_READ),I.readPixels(G,ee,J,Q,be.convert(Mt),be.convert(nt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(I.READ_FRAMEBUFFER,ot);let Gt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await w0(I,Gt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,en),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ue),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(en),I.deleteSync(Gt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,ee=0){let J=Math.pow(2,-ee),Q=Math.floor(C.image.width*J),Ue=Math.floor(C.image.height*J),Qe=G!==null?G.x:0,Oe=G!==null?G.y:0;me.setTexture2D(C,0),$.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Qe,Oe,Q,Ue),$.unbindTexture()},this.copyTextureToTexture=function(C,G,ee=null,J=null,Q=0,Ue=0){let Qe,Oe,Ye,ot,ut,Mt,nt,vt,en,Gt=C.isCompressedTexture?C.mipmaps[Ue]:C.image;if(ee!==null)Qe=ee.max.x-ee.min.x,Oe=ee.max.y-ee.min.y,Ye=ee.isBox3?ee.max.z-ee.min.z:1,ot=ee.min.x,ut=ee.min.y,Mt=ee.isBox3?ee.min.z:0;else{let At=Math.pow(2,-Q);Qe=Math.floor(C.width*At),Oe=Math.floor(C.height*At),C.isDataArrayTexture?Ye=Gt.depth:C.isData3DTexture?Ye=Math.floor(Gt.depth*At):Ye=1,ot=0,ut=0,Mt=0}J!==null?(nt=J.x,vt=J.y,en=J.z):(nt=0,vt=0,en=0);let Ut=be.convert(G.format),Cn=be.convert(G.type),et;G.isData3DTexture?(me.setTexture3D(G,0),et=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(me.setTexture2DArray(G,0),et=I.TEXTURE_2D_ARRAY):(me.setTexture2D(G,0),et=I.TEXTURE_2D),$.activeTexture(I.TEXTURE0),$.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),$.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),$.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Gn=$.getParameter(I.UNPACK_ROW_LENGTH),Rt=$.getParameter(I.UNPACK_IMAGE_HEIGHT),Cs=$.getParameter(I.UNPACK_SKIP_PIXELS),Rn=$.getParameter(I.UNPACK_SKIP_ROWS),Sc=$.getParameter(I.UNPACK_SKIP_IMAGES);$.pixelStorei(I.UNPACK_ROW_LENGTH,Gt.width),$.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Gt.height),$.pixelStorei(I.UNPACK_SKIP_PIXELS,ot),$.pixelStorei(I.UNPACK_SKIP_ROWS,ut),$.pixelStorei(I.UNPACK_SKIP_IMAGES,Mt);let Zr=C.isDataArrayTexture||C.isData3DTexture,Rs=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let At=j.get(C),xn=j.get(G),Ui=j.get(At.__renderTarget),Ht=j.get(xn.__renderTarget);$.bindFramebuffer(I.READ_FRAMEBUFFER,Ui.__webglFramebuffer),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let un=0;un<Ye;un++)Zr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,j.get(C).__webglTexture,Q,Mt+un),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,j.get(G).__webglTexture,Ue,en+un)),I.blitFramebuffer(ot,ut,ot+Qe,ut+Oe,nt,vt,nt+Qe,vt+Oe,I.DEPTH_BUFFER_BIT,I.NEAREST);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||j.has(C)){let At=j.get(C),xn=j.get(G);$.bindFramebuffer(I.READ_FRAMEBUFFER,F),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,B);for(let Ui=0;Ui<Ye;Ui++)Zr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.__webglTexture,Q,Mt+Ui):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,At.__webglTexture,Q),Rs?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xn.__webglTexture,Ue,en+Ui):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xn.__webglTexture,Ue),Q!==0?I.blitFramebuffer(ot,ut,ot+Qe,ut+Oe,nt,vt,nt+Qe,vt+Oe,I.COLOR_BUFFER_BIT,I.NEAREST):Rs?I.copyTexSubImage3D(et,Ue,nt,vt,en+Ui,ot,ut,Qe,Oe):I.copyTexSubImage2D(et,Ue,nt,vt,ot,ut,Qe,Oe);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rs?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(et,Ue,nt,vt,en,Qe,Oe,Ye,Ut,Cn,Gt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(et,Ue,nt,vt,en,Gt.width,Gt.height,Ye,Ut,Gt.data):I.texSubImage3D(et,Ue,nt,vt,en,Qe,Oe,Ye,Ut,Cn,Gt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ue,nt,vt,Qe,Oe,Ut,Cn,Gt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ue,nt,vt,Gt.width,Gt.height,Ut,Gt.data):I.texSubImage2D(I.TEXTURE_2D,Ue,nt,vt,Qe,Oe,Ut,Cn,Gt);$.pixelStorei(I.UNPACK_ROW_LENGTH,Gn),$.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt),$.pixelStorei(I.UNPACK_SKIP_PIXELS,Cs),$.pixelStorei(I.UNPACK_SKIP_ROWS,Rn),$.pixelStorei(I.UNPACK_SKIP_IMAGES,Sc),Ue===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&I.generateMipmap(et),$.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?me.setTextureCube(C,0):C.isData3DTexture?me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?me.setTexture2DArray(C,0):me.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){X=0,O=0,Y=null,$.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function Ir(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function y_(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ol={duration:.5,overwrite:!1,delay:0},Op,wn,qt,Ii=1e8,Ft=1/Ii,Rp=Math.PI*2,Nw=Rp/4,Fw=0,M_=Math.sqrt,Uw=Math.cos,Ow=Math.sin,pn=function(e){return typeof e=="string"},tn=function(e){return typeof e=="function"},Dr=function(e){return typeof e=="number"},Zu=function(e){return typeof e>"u"},dr=function(e){return typeof e=="object"},ri=function(e){return e!==!1},Bp=function(){return typeof window<"u"},Ou=function(e){return tn(e)||pn(e)},S_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,Bw=/random\([^)]+\)/g,zw=/,\s*/g,f_=/(?:-?\.?\d|\.)+/gi,zp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Js=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,kp=/[+-]=-?[.\d]+/,kw=/[^,'"\[\]\s]+/gi,Gw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Kt,ur,Pp,Gp,vi={},Gu={},b_,w_=function(e){return(Gu=Ko(e,vi))&&Fn},Ju=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Bl=function(e,t){return!t&&console.warn(e)},T_=function(e,t){return e&&(vi[e]=t)&&Gu&&(Gu[e]=t)||vi},zl=function(){return 0},Vw={suppressEvents:!0,isStart:!0,kill:!1},Bu={suppressEvents:!0,kill:!1},Hw={suppressEvents:!0},Vp={},us=[],Ip={},E_,ni={},bp={},d_=30,zu=[],Hp="",Wp=function(e){var t=e[0],n,i;if(dr(t)||tn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=zu.length;i--&&!zu[i].targetTest(t););n=zu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Zp(e[i],n)))||e.splice(i,1);return e},fs=function(e){return e._gsap||Wp(Li(e))[0]._gsap},Xp=function(e,t,n){return(n=e[t])&&tn(n)?e[t]():Zu(n)&&e.getAttribute&&e.getAttribute(t)||n},qn=function(e,t){return(e=e.split(",")).forEach(t)||e},nn=function(e){return Math.round(e*1e5)/1e5||0},$t=function(e){return Math.round(e*1e7)/1e7||0},$s=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Ww=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Vu=function(){var e=us.length,t=us.slice(0),n,i;for(Ip={},us.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},qp=function(e){return!!(e._initted||e._startAt||e.add)},A_=function(e,t,n,i){us.length&&!wn&&Vu(),e.render(t,n,i||!!(wn&&t<0&&qp(e))),us.length&&!wn&&Vu()},C_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(kw).length<2?t:pn(e)?e.trim():e},R_=function(e){return e},yi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Xw=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Ko=function(e,t){for(var n in t)e[n]=t[n];return e},p_=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=dr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Hu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Nl=function(e){var t=e.parent||Kt,n=e.keyframes?Xw(Nn(e.keyframes)):yi;if(ri(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},qw=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},P_=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},$u=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},ds=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Yw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Lp=function(e,t,n,i){return e._startAt&&(wn?e._startAt.revert(Bu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Zw=function r(e){return!e||e._ts&&r(e.parent)},m_=function(e){return e._repeat?jo(e._tTime,e=e.duration()+e._rDelay)*e:0},jo=function(e,t){var n=Math.floor(e=$t(e/t));return e&&n===e?n-1:n},Wu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ku=function(e){return e._end=$t(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ft)||0))},ju=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=$t(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ku(e),n._dirty||qs(n,e)),e},I_=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Wu(e.rawTime(),t),(!t._dur||Hl(0,t.totalDuration(),n)-t._tTime>Ft)&&t.render(n,!0)),qs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ft}},fr=function(e,t,n,i){return t.parent&&ds(t),t._start=$t((Dr(n)?n:!n&&Xu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Kt?Pi(e,n,t):e._time)+t._delay),t._end=$t(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),P_(e,t,"_first","_last",e._sort?"_start":0),Xu(t)||(e._recent=t),i||I_(e,t),e._ts<0&&ju(e,e._tTime),e},L_=function(e,t){return(vi.ScrollTrigger||Ju("scrollTrigger",t))&&vi.ScrollTrigger.create(t,e)},D_=function(e,t,n,i,s){if(Kp(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!wn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&E_!==ii.frame)return us.push(e),e._lazy=[s,i],1},Jw=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Xu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},$w=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&Jw(e)&&!(!e._initted&&Xu(e))||(e._ts<0||e._dp._ts<0)&&!Xu(e))?0:1,a=e._rDelay,l=0,c,h,d;if(a&&e._repeat&&(l=Hl(0,e._tDur,t),h=jo(l,a),e._yoyo&&h&1&&(o=1-o),h!==jo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||wn||i||e._zTime===Ft||!t&&e._zTime){if(!e._initted&&D_(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Ft:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Lp(e,t,n,!0),e._onUpdate&&!n&&xi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ds(e,1),!n&&!wn&&(xi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Kw=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Qo=function(e,t,n,i){var s=e._repeat,o=$t(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:$t(o*(s+1)+e._rDelay*s):o,a>0&&!i&&ju(e,e._tTime=e._tDur*a),e.parent&&Ku(e),n||qs(e.parent,e),e},g_=function(e){return e instanceof Dn?qs(e):Qo(e,e._dur)},jw={_start:0,endTime:zl,totalDuration:zl},Pi=function r(e,t,n){var i=e.labels,s=e._recent||jw,o=e.duration()>=Ii?s.endTime(!1):e._dur,a,l,c;return pn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Fl=function(e,t,n){var i=Dr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new sn(t[0],o,t[s+1])},ps=function(e,t){return e||e===0?t(e):t},Hl=function(e,t,n){return n<e?e:n>t?t:n},Tn=function(e,t){return!pn(e)||!(t=Gw.exec(e))?"":t[1]},Qw=function(e,t,n){return ps(n,function(i){return Hl(e,t,i)})},Dp=[].slice,N_=function(e,t){return e&&dr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&dr(e[0]))&&!e.nodeType&&e!==ur},eT=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return pn(i)&&!t||N_(i,1)?(s=n).push.apply(s,Li(i)):n.push(i)})||n},Li=function(e,t,n){return qt&&!t&&qt.selector?qt.selector(e):pn(e)&&!n&&(Pp||!ea())?Dp.call((t||Gp).querySelectorAll(e),0):Nn(e)?eT(e,n):N_(e)?Dp.call(e,0):e?[e]:[]},Np=function(e){return e=Li(e)[0]||Bl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Li(t,n.querySelectorAll?n:n===e?Bl("Invalid scope")||Gp.createElement("div"):e)}},F_=function(e){return e.sort(function(){return .5-Math.random()})},U_=function(e){if(tn(e))return e;var t=dr(e)?e:{each:e},n=Ys(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,h=i,d=i;return pn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],d=i[1]),function(u,f,p){var x=(p||t).length,m=o[x],_,M,S,v,E,b,g,y,A;if(!m){if(A=t.grid==="auto"?0:(t.grid||[1,Ii])[1],!A){for(g=-Ii;g<(g=p[A++].getBoundingClientRect().left)&&A<x;);A<x&&A--}for(m=o[x]=[],_=l?Math.min(A,x)*h-.5:i%A,M=A===Ii?0:l?x*d/A-.5:i/A|0,g=0,y=Ii,b=0;b<x;b++)S=b%A-_,v=M-(b/A|0),m[b]=E=c?Math.abs(c==="y"?v:S):M_(S*S+v*v),E>g&&(g=E),E<y&&(y=E);i==="random"&&F_(m),m.max=g-y,m.min=y,m.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(A>x?x-1:c?c==="y"?x/A:A:Math.max(A,x/A))||0)*(i==="edges"?-1:1),m.b=x<0?s-x:s,m.u=Tn(t.amount||t.each)||0,n=n&&x<0?dT(n):n}return x=(m[u]-m.min)/m.max||0,$t(m.b+(n?n(x):x)*m.v)+m.u}},Fp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=$t(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Dr(n)?0:Tn(n))}},O_=function(e,t){var n=Nn(e),i,s;return!n&&dr(e)&&(i=n=e.radius||Ii,e.values?(e=Li(e.values),(s=!Dr(e[0]))&&(i*=i)):e=Fp(e.increment)),ps(t,n?tn(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ii,h=0,d=e.length,u,f;d--;)s?(u=e[d].x-a,f=e[d].y-l,u=u*u+f*f):u=Math.abs(e[d]-a),u<c&&(c=u,h=d);return h=!i||c<=i?e[h]:o,s||h===o||Dr(o)?h:h+Tn(o)}:Fp(e))},B_=function(e,t,n,i){return ps(Nn(e)?!t:n===!0?!!(n=0):!i,function(){return Nn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},tT=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},nT=function(e,t){return function(n){return e(parseFloat(n))+(t||Tn(n))}},iT=function(e,t,n){return k_(e,t,0,1,n)},z_=function(e,t,n){return ps(n,function(i){return e[~~t(i)]})},rT=function r(e,t,n){var i=t-e;return Nn(e)?z_(e,r(0,e.length),t):ps(n,function(s){return(i+(s-e)%i)%i+e})},sT=function r(e,t,n){var i=t-e,s=i*2;return Nn(e)?z_(e,r(0,e.length-1),t):ps(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},ta=function(e){return e.replace(Bw,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(zw);return B_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},k_=function(e,t,n,i,s){var o=t-e,a=i-n;return ps(s,function(l){return n+((l-e)/o*a||0)})},oT=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=pn(e),a={},l,c,h,d,u;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Nn(e)&&!Nn(t)){for(h=[],d=e.length,u=d-2,c=1;c<d;c++)h.push(r(e[c-1],e[c]));d--,s=function(p){p*=d;var x=Math.min(u,~~p);return h[x](p-x)},n=t}else i||(e=Ko(Nn(e)?[]:{},e));if(!h){for(l in t)Jp.call(a,e,l,"get",t[l]);s=function(p){return em(p,a)||(o?e.p:e)}}}return ps(n,s)},__=function(e,t,n){var i=e.labels,s=Ii,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xi=function(e,t,n){var i=e.vars,s=i[t],o=qt,a=e._ctx,l,c,h;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&us.length&&Vu(),a&&(qt=a),h=l?s.apply(c,l):s.call(c),qt=o,h},Ll=function(e){return ds(e),e.scrollTrigger&&e.scrollTrigger.kill(!!wn),e.progress()<1&&xi(e,"onInterrupt"),e},$o,G_=[],V_=function(e){if(e)if(e=!e.name&&e.default||e,Bp()||e.headless){var t=e.name,n=tn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:zl,render:em,add:Jp,kill:bT,modifier:ST,rawVars:0},o={targetTest:0,get:0,getSetter:Qu,aliases:{},register:0};if(ea(),e!==i){if(ni[t])return;yi(i,yi(Hu(e,s),o)),Ko(i.prototype,Ko(s,Hu(e,o))),ni[i.prop=t]=i,e.targetTest&&(zu.push(i),Vp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}T_(t,i),e.register&&e.register(Fn,i,Yn)}else G_.push(e)},Ot=255,Dl={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},wp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ot+.5|0},H_=function(e,t,n){var i=e?Dr(e)?[e>>16,e>>8&Ot,e&Ot]:0:Dl.black,s,o,a,l,c,h,d,u,f,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Dl[e])i=Dl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ot,i&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(f_),!t)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=wp(l+1/3,s,o),i[1]=wp(l,s,o),i[2]=wp(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(zp),n&&i.length<4&&(i[3]=1),i}else i=e.match(f_)||Dl.transparent;i=i.map(Number)}return t&&!p&&(s=i[0]/Ot,o=i[1]/Ot,a=i[2]/Ot,d=Math.max(s,o,a),u=Math.min(s,o,a),h=(d+u)/2,d===u?l=c=0:(f=d-u,c=h>.5?f/(2-d-u):f/(d+u),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},W_=function(e){var t=[],n=[],i=-1;return e.split(Lr).forEach(function(s){var o=s.match(Js)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},x_=function(e,t,n){var i="",s=(e+i).match(Lr),o=t?"hsla(":"rgba(",a=0,l,c,h,d;if(!s)return e;if(s=s.map(function(u){return(u=H_(u,t,1))&&o+(t?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(h=W_(e),l=n.c,l.join(i)!==h.c.join(i)))for(c=e.replace(Lr,"1").split(Js),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=e.split(Lr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Lr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Dl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),aT=/hsl[a]?\(/,Yp=function(e){var t=e.join(" "),n;if(Lr.lastIndex=0,Lr.test(t))return n=aT.test(t),e[1]=x_(e[1],n),e[0]=x_(e[0],n,W_(e[1])),!0},kl,ii=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,d,u,f,p=function x(m){var _=r()-i,M=m===!0,S,v,E,b;if((_>e||_<0)&&(n+=_-t),i+=_,E=i-n,S=E-o,(S>0||M)&&(b=++d.frame,u=E-d.time*1e3,d.time=E=E/1e3,o+=S+(S>=s?0:s-S),v=1),M||(l=c(x)),v)for(f=0;f<a.length;f++)a[f](E,u,b,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){b_&&(!Pp&&Bp()&&(ur=Pp=window,Gp=ur.document||{},vi.gsap=Fn,(ur.gsapVersions||(ur.gsapVersions=[])).push(Fn.version),w_(Gu||ur.GreenSockGlobals||!ur.gsap&&ur||{}),G_.forEach(V_)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},kl=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),kl=0,c=zl},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,_,M){var S=_?function(v,E,b,g){m(v,E,b,g),d.remove(S)}:m;return d.remove(m),a[M?"unshift":"push"](S),ea(),S},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),ea=function(){return!kl&&ii.wake()},bt={},lT=/^[\d.\-M][\d.\-,\s]/,cT=/["']/g,hT=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(cT,"").trim():+c,i=l.substr(a+1).trim();return t},uT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},fT=function(e){var t=(e+"").split("("),n=bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[hT(t[1])]:uT(e).split(",").map(C_)):bt._CE&&lT.test(e)?bt._CE("",e):n},dT=function(e){return function(t){return 1-e(1-t)}},Ys=function(e,t){return e&&(tn(e)?e:bt[e]||fT(e))||t},Ks=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return qn(e,function(a){bt[a]=vi[a]=s,bt[o=a.toLowerCase()]=n;for(var l in s)bt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=bt[a+"."+l]=s[l]}),s},X_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Tp=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Rp*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Ow((h-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:X_(a);return s=Rp/s,l.config=function(c,h){return r(e,c,h)},l},Ep=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:X_(n);return i.config=function(s){return r(e,s)},i};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ks(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});bt.Linear.easeNone=bt.none=bt.Linear.easeIn;Ks("Elastic",Tp("in"),Tp("out"),Tp());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ks("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ks("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ks("Circ",function(r){return-(M_(1-r*r)-1)});Ks("Sine",function(r){return r===1?1:-Uw(r*Nw)+1});Ks("Back",Ep("in"),Ep("out"),Ep());bt.SteppedEase=bt.steps=vi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Ft;return function(a){return((i*Hl(0,o,a)|0)+s)*n}}};Ol.ease=bt["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Hp+=r+","+r+"Params,"});var Zp=function(e,t){this.id=Fw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Xp,this.set=t?t.getSetter:Qu},Gl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Qo(this,+t.duration,1,1),this.data=t.data,qt&&(this._ctx=qt,qt.data.push(this)),kl||ii.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Qo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ea(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ju(this,n),!s._dp||s.parent||I_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ft||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),A_(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+m_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+m_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?jo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ft?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Wu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ft?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Hl(-Math.abs(this._delay),a,s),i!==!1),Ku(this),Yw(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ea(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ft,o;if(s)for(this._tTime-=Ft,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ft){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=$t(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&fr(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Wu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Hw);var i=wn;return wn=n,qp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),wn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,g_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,g_(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Pi(this,n),ri(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Ft),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ft:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ft,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ft)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=tn(n)?n:R_,l=function(){var h=i.then;i.then=null,s&&s(),tn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ll(this)},r})();yi(Gl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ft,_prom:0,_ps:!1,_rts:1});var Dn=(function(r){y_(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ri(n.sortChildren),Kt&&fr(n.parent||Kt,Ir(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&L_(Ir(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Fl(0,arguments,this),this},t.from=function(i,s,o){return Fl(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Fl(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Nl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new sn(i,s,Pi(this,o),1),this},t.call=function(i,s,o){return fr(this,sn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new sn(i,o,Pi(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,Nl(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},t.staggerFromTo=function(i,s,o,a,l,c,h,d){return a.startAt=o,Nl(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,s,a,l,c,h,d)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:$t(i),d=this._zTime<0!=i<0&&(this._initted||!c),u,f,p,x,m,_,M,S,v,E,b,g;if(this!==Kt&&h>l&&i>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),u=h,v=this._start,S=this._ts,_=!S,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(u=$t(h%m),h===l?(x=this._repeat,u=c):(E=$t(h/m),x=~~E,x&&x===E&&(u=c,x--),u>c&&(u=c)),E=jo(this._tTime,m),!a&&this._tTime&&E!==x&&this._tTime-E*m-this._dur<=0&&(E=x),b&&x&1&&(u=c-u,g=1),x!==E&&!this._lock){var y=b&&E&1,A=y===(b&&x&1);if(x<E&&(y=!y),a=y?0:h%c?c:h,this._lock=1,this.render(a||(g?0:$t(x*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,E=x),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,a=y?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=Kw(this,$t(a),$t(u)),M&&(h-=u-(u=M._start))),this._tTime=h,this._time=u,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!E&&(xi(this,"onStart"),this._tTime!==h))return this;if(u>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||u>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,s,o),u!==this._time||!this._ts&&!_){M=0,p&&(h+=this._zTime=-Ft);break}}f=p}else{f=this._last;for(var w=i<0?i:u;f;){if(p=f._prev,(f._act||w<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(w-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(w-f._start)*f._ts,s,o||wn&&qp(f)),u!==this._time||!this._ts&&!_){M=0,p&&(h+=this._zTime=w?-Ft:Ft);break}}f=p}}if(M&&!s&&(this.pause(),M.render(u>=a?0:-Ft)._zTime=u>=a?1:-1,this._ts))return this._start=v,Ku(this),this.render(i,s,o);this._onUpdate&&!s&&xi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ds(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(xi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Dr(s)||(s=Pi(this,s,i)),!(i instanceof Gl)){if(Nn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(pn(i))return this.addLabel(i,s);if(tn(i))i=sn.delayedCall(0,i);else return this}return this!==i?fr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ii);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof sn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return pn(i)?this.removeLabel(i):tn(i)?this.killTweensOf(i):(i.parent===this&&$u(this,i),i===this._recent&&(this._recent=this._last),qs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=$t(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Pi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=sn.delayedCall(0,s||zl,o);return a.data="isPause",this._hasPause=1,fr(this,a,Pi(this,i))},t.removePause=function(i){var s=this._first;for(i=Pi(this,i);s;)s._start===i&&s.data==="isPause"&&ds(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)hs!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Li(i),l=this._first,c=Dr(s),h;l;)l instanceof sn?Ww(l._targets,a)&&(c?(!hs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Pi(o,i),l=s,c=l.startAt,h=l.onStart,d=l.onStartParams,u=l.immediateRender,f,p=sn.to(o,yi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ft,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Qo(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,d||[])}},s));return u?p.render(0):p},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,yi({startAt:{time:Pi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),__(this,Pi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),__(this,Pi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ft)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=$t(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return qs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),qs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ii,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,fr(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=$t(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Qo(o,o===Kt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Kt._ts&&(A_(Kt,Wu(i,Kt)),E_=ii.frame),ii.frame>=d_){d_+=si.autoSleep||120;var s=Kt._first;if((!s||!s._ts)&&si.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},e})(Gl);yi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});var pT=function(e,t,n,i,s,o,a){var l=new Yn(this._pt,e,t,0,1,Qp,null,s),c=0,h=0,d,u,f,p,x,m,_,M;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=ta(i)),o&&(M=[n,i],o(M,e,t),n=M[0],i=M[1]),u=n.match(Sp)||[];d=Sp.exec(i);)p=d[0],x=i.substring(c,d.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),p!==u[h++]&&(m=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:x||h===1?x:",",s:m,c:p.charAt(1)==="="?$s(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Sp.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(kp.test(i)||_)&&(l.e=0),this._pt=l,l},Jp=function(e,t,n,i,s,o,a,l,c,h){tn(i)&&(i=i(s||0,e,o));var d=e[t],u=n!=="get"?n:tn(d)?c?e[t.indexOf("set")||!tn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=tn(d)?c?vT:Y_:jp,p;if(pn(i)&&(~i.indexOf("random(")&&(i=ta(i)),i.charAt(1)==="="&&(p=$s(u,i)+(Tn(u)||0),(p||p===0)&&(i=p))),!h||u!==i||Up)return!isNaN(u*i)&&i!==""?(p=new Yn(this._pt,e,t,+u||0,i-(u||0),typeof d=="boolean"?MT:Z_,0,f),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&Ju(t,i),pT.call(this,e,t,u,i,f,l||si.stringFilter,c))},mT=function(e,t,n,i,s){if(tn(e)&&(e=Ul(e,s,t,n,i)),!dr(e)||e.style&&e.nodeType||Nn(e)||S_(e))return pn(e)?Ul(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Ul(e[a],s,t,n,i);return o},$p=function(e,t,n,i,s,o){var a,l,c,h;if(ni[e]&&(a=new ni[e]).init(s,a.rawVars?t[e]:mT(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Yn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==$o))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},hs,Up,Kp=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,u=i.keyframes,f=i.autoRevert,p=e._dur,x=e._startAt,m=e._targets,_=e.parent,M=_&&_.data==="nested"?_.vars.targets:m,S=e._overwrite==="auto"&&!Op,v=e.timeline,E=i.easeReverse||d,b,g,y,A,w,L,R,N,F,B,X,O,Y;if(v&&(!u||!s)&&(s="none"),e._ease=Ys(s,Ol.ease),e._rEase=E&&(Ys(E)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||u&&!i.stagger){if(N=m[0]?fs(m[0]).harness:0,O=N&&i[N.prop],b=Hu(i,Vp),x&&(x._zTime<0&&x.progress(1),t<0&&h&&a&&!f?x.render(-1,!0):x.revert(h&&p?Bu:Vw),x._lazy=0),o){if(ds(e._startAt=sn.set(m,yi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!x&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(wn||!a&&!f)&&e._startAt.revert(Bu),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(h&&p&&!x){if(t&&(a=!1),y=yi({overwrite:!1,data:"isFromStart",lazy:a&&!x&&ri(l),immediateRender:a,stagger:0,parent:_},b),O&&(y[N.prop]=O),ds(e._startAt=sn.set(m,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(wn?e._startAt.revert(Bu):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Ft,Ft);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&ri(l)||l&&!p,g=0;g<m.length;g++){if(w=m[g],R=w._gsap||Wp(m)[g]._gsap,e._ptLookup[g]=B={},Ip[R.id]&&us.length&&Vu(),X=M===m?g:M.indexOf(w),N&&(F=new N).init(w,O||b,e,X,M)!==!1&&(e._pt=A=new Yn(e._pt,w,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(q){B[q]=A}),F.priority&&(L=1)),!N||O)for(y in b)ni[y]&&(F=$p(y,b,e,X,w,M))?F.priority&&(L=1):B[y]=A=Jp.call(e,w,y,"get",b[y],X,M,0,i.stringFilter);e._op&&e._op[g]&&e.kill(w,e._op[g]),S&&e._pt&&(hs=e,Kt.killTweensOf(w,B,e.globalTime(t)),Y=!e.parent,hs=0),e._pt&&l&&(Ip[R.id]=1)}L&&tm(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Y,u&&t<=0&&v.render(Ii,!0,!0)},gT=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,d,u,f;if(!c)for(c=e._ptCache[t]=[],u=e._ptLookup,f=e._targets.length;f--;){if(h=u[f][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return Up=1,e.vars[t]="+=0",Kp(e,a),Up=0,l?Bl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)d=c[f],h=d._pt||d,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,d.e&&(d.e=nn(n)+Tn(d.e)),d.b&&(d.b=h.s+Tn(d.b))},_T=function(e,t){var n=e[0]?fs(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Ko({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},xT=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Nn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ul=function(e,t,n,i,s){return tn(e)?e.call(t,n,i,s):pn(e)&&~e.indexOf("random(")?ta(e):e},qu=Hp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",q_={};qn(qu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return q_[r]=1});qu=qu.split(",");var sn=(function(r){y_(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Nl(i))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,u=l.stagger,f=l.overwrite,p=l.keyframes,x=l.defaults,m=l.scrollTrigger,_=i.parent||Kt,M=(Nn(n)||S_(n)?Dr(n[0]):"length"in i)?[n]:Li(n),S,v,E,b,g,y,A,w;if(a._targets=M.length?Wp(M):Bl("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||u||Ou(c)||Ou(h)){i=a.vars;var L=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Dn({data:"nested",defaults:x||{},targets:_&&_.data==="nested"?_.vars.targets:M}),S.kill(),S.parent=S._dp=Ir(a),S._start=0,u||Ou(c)||Ou(h)){if(b=M.length,A=u&&U_(u),dr(u))for(g in u)~qu.indexOf(g)&&(w||(w={}),w[g]=u[g]);for(v=0;v<b;v++)E=Hu(i,q_),E.stagger=0,L&&(E.easeReverse=L),w&&Ko(E,w),y=M[v],E.duration=+Ul(c,Ir(a),v,y,M),E.delay=(+Ul(h,Ir(a),v,y,M)||0)-a._delay,!u&&b===1&&E.delay&&(a._delay=h=E.delay,a._start+=h,E.delay=0),S.to(y,E,A?A(v,y,M):0),S._ease=bt.none;S.duration()?c=h=0:a.timeline=0}else if(p){Nl(yi(S.vars.defaults,{ease:"none"})),S._ease=Ys(p.ease||i.ease||"none");var R=0,N,F,B;if(Nn(p))p.forEach(function(X){return S.to(M,X,">")}),S.duration();else{E={};for(g in p)g==="ease"||g==="easeEach"||xT(g,p[g],E,p.easeEach);for(g in E)for(N=E[g].sort(function(X,O){return X.t-O.t}),R=0,v=0;v<N.length;v++)F=N[v],B={ease:F.e,duration:(F.t-(v?N[v-1].t:0))/100*c},B[g]=F.v,S.to(M,B,R),R+=B.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return f===!0&&!Op&&(hs=Ir(a),Kt.killTweensOf(M),hs=0),fr(_,Ir(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===$t(_._time)&&ri(d)&&Zw(Ir(a))&&_.data!=="nested")&&(a._tTime=-Ft,a.render(Math.max(0,-h)||0)),m&&L_(Ir(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Ft&&!h?l:i<Ft?0:i,u,f,p,x,m,_,M,S;if(!c)$w(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=d,S=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+i,s,o);if(u=$t(d%x),d===l?(p=this._repeat,u=c):(m=$t(d/x),p=~~m,p&&p===m?(u=c,p--):u>c&&(u=c)),_=this._yoyo&&p&1,_&&(u=c-u),m=jo(this._tTime,x),u===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&u!==x&&this._initted&&(this._lock=o=1,this.render($t(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(D_(this,h?i:u,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=u<a;if(v!==this._inv){var E=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(v?-1:1)/E:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(u/c);if(this._from&&(this.ratio=M=1-M),this._tTime=d,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(xi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;S&&S.render(i<0?i:S._dur*S._ease(u/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Lp(this,i,s,o),xi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&xi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Lp(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ds(this,1),!s&&!(h&&!a)&&(d||a||_)&&(xi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){kl||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Kp(this,c),h=this._ease(c/this._dur),gT(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(ju(this,0),this.parent||P_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ll(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,hs&&hs.vars.overwrite!==!0)._first||Ll(this),this.parent&&o!==this.timeline.totalDuration()&&Qo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Li(i):a,c=this._ptLookup,h=this._pt,d,u,f,p,x,m,_;if((!s||s==="all")&&qw(a,l))return s==="all"&&(this._pt=0),Ll(this);for(d=this._op=this._op||[],s!=="all"&&(pn(s)&&(x={},qn(s,function(M){return x[M]=1}),s=x),s=_T(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){u=c[_],s==="all"?(d[_]=s,p=u,f={}):(f=d[_]=d[_]||{},p=s);for(x in p)m=u&&u[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&$u(this,m,"_pt"),delete u[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&h&&Ll(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Fl(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Fl(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Kt.killTweensOf(i,s,o)},e})(Gl);yi(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(r){sn[r]=function(){var e=new Dn,t=Dp.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var jp=function(e,t,n){return e[t]=n},Y_=function(e,t,n){return e[t](n)},vT=function(e,t,n,i){return e[t](i.fp,n)},yT=function(e,t,n){return e.setAttribute(t,n)},Qu=function(e,t){return tn(e[t])?Y_:Zu(e[t])&&e.setAttribute?yT:jp},Z_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},MT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Qp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},em=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},ST=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},bT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?$u(this,t,"_pt"):t.dep||(n=1),t=i;return!n},wT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},tm=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Yn=(function(){function r(t,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Z_,this.d=l||this,this.set=c||jp,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=wT,this.m=n,this.mt=s,this.tween=i},r})();qn(Hp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Vp[r]=1});vi.TweenMax=vi.TweenLite=sn;vi.TimelineLite=vi.TimelineMax=Dn;Kt=new Dn({sortChildren:!1,defaults:Ol,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=Yp;var Zs=[],ku={},TT=[],v_=0,ET=0,Ap=function(e){return(ku[e]||TT).map(function(t){return t()})},Vl=function(){var e=Date.now(),t=[];e-v_>2&&(Ap("matchMediaInit"),Zs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=ur.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Ap("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),v_=e,Ap("matchMedia"))},J_=(function(){function r(t,n){this.selector=n&&Np(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ET++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){tn(n)&&(s=i,i=n,n=tn);var o=this,a=function(){var c=qt,h=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Np(s)),qt=o,d=i.apply(o,arguments),tn(d)&&o._r.push(d),qt=c,o.selector=h,o.isReverted=!1,d};return o.last=a,n===tn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=qt;qt=null,n(this),qt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof sn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof sn)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Zs.length;o--;)Zs[o].id===this.id&&Zs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Vl):a.removeEventListener("change",Vl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),AT=(function(){function r(t){this.contexts=[],this.scope=t,qt&&qt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){dr(n)||(n={matches:n});var o=new J_(0,s||this.scope),a=o.conditions={},l,c,h;qt&&!o.selector&&(o.selector=qt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=ur.matchMedia(n[c]),l&&(Zs.indexOf(o)<0&&Zs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Vl):l.addEventListener("change",Vl),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Yu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return V_(i)})},timeline:function(e){return new Dn(e)},getTweensOf:function(e,t){return Kt.getTweensOf(e,t)},getProperty:function(e,t,n,i){pn(e)&&(e=Li(e)[0]);var s=fs(e||{}).get,o=n?R_:C_;return n==="native"&&(n=""),e&&(t?o((ni[t]&&ni[t].get||s)(e,t,n,i)):function(a,l,c){return o((ni[a]&&ni[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Li(e),e.length>1){var i=e.map(function(h){return Fn.quickSetter(h,t,n)}),s=i.length;return function(h){for(var d=s;d--;)i[d](h)}}e=e[0]||{};var o=ni[t],a=fs(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var d=new o;$o._pt=0,d.init(e,n?h+n:h,$o,0,[e]),d.render(1,d),$o._pt&&em(1,$o)}:a.set(e,l);return o?c:function(h){return c(e,l,n?h+n:h,a,1)}},quickTo:function(e,t,n){var i,s=Fn.to(e,yi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(t,l,c,h)};return o.tween=s,o},isTweening:function(e){return Kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ys(e.ease,Ol.ease)),p_(Ol,e||{})},config:function(e){return p_(si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ni[a]&&!vi[a]&&Bl(t+" effect requires "+a+" plugin.")}),bp[t]=function(a,l,c){return n(Li(a),yi(l||{},s),c)},o&&(Dn.prototype[t]=function(a,l,c){return this.add(bp[t](a,dr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){bt[e]=Ys(t)},parseEase:function(e,t){return arguments.length?Ys(e,t):bt},getById:function(e){return Kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Dn(e),i,s;for(n.smoothChildTiming=ri(e.smoothChildTiming),Kt.remove(n),n._dp=0,n._time=n._tTime=Kt._time,i=Kt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof sn&&i.vars.onComplete===i._targets[0]))&&fr(n,i,i._start-i._delay),i=s;return fr(Kt,n,0),n},context:function(e,t){return e?new J_(e,t):qt},matchMedia:function(e){return new AT(e)},matchMediaRefresh:function(){return Zs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Vl()},addEventListener:function(e,t){var n=ku[e]||(ku[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ku[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:rT,wrapYoyo:sT,distribute:U_,random:B_,snap:O_,normalize:iT,getUnit:Tn,clamp:Qw,splitColor:H_,toArray:Li,selector:Np,mapRange:k_,pipe:tT,unitize:nT,interpolate:oT,shuffle:F_},install:w_,effects:bp,ticker:ii,updateRoot:Dn.updateRoot,plugins:ni,globalTimeline:Kt,core:{PropTween:Yn,globals:T_,Tween:sn,Timeline:Dn,Animation:Gl,getCache:fs,_removeLinkedListItem:$u,reverting:function(){return wn},context:function(e){return e&&qt&&(qt.data.push(e),e._ctx=qt),qt},suppressOverwrites:function(e){return Op=e}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Yu[r]=sn[r]});ii.add(Dn.updateRoot);$o=Yu.to({},{duration:0});var CT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},RT=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=CT(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Cp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(pn(s)&&(l={},qn(s,function(h){return l[h]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}RT(a,s)}}}},Fn=Yu.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)wn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Cp("roundProps",Fp),Cp("modifiers"),Cp("snap",O_))||Yu;sn.version=Dn.version=Fn.version="3.15.1";b_=1;Bp()&&ea();var PT=bt.Power0,IT=bt.Power1,LT=bt.Power2,DT=bt.Power3,NT=bt.Power4,FT=bt.Linear,UT=bt.Quad,OT=bt.Cubic,BT=bt.Quart,zT=bt.Quint,kT=bt.Strong,GT=bt.Elastic,VT=bt.Back,HT=bt.SteppedEase,WT=bt.Bounce,XT=bt.Sine,qT=bt.Expo,YT=bt.Circ;var $_,ms,ia,am,to,ZT,K_,lm,JT=function(){return typeof window<"u"},Fr={},eo=180/Math.PI,ra=Math.PI/180,na=Math.atan2,j_=1e8,cm=/([A-Z])/g,$T=/(left|right|width|margin|padding|x)/i,KT=/[\s,\(]\S/,pr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},im=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},QT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},eE=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},tE=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ox=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ax=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},nE=function(e,t,n){return e.style[t]=n},iE=function(e,t,n){return e.style.setProperty(t,n)},rE=function(e,t,n){return e._gsap[t]=n},sE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},oE=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},aE=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},jt="transform",oi=jt+"Origin",lE=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Fr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=pr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Nr(i,a)}):this.tfm[e]=o.x?o[e]:Nr(i,e),e===oi&&(this.tfm.zOrigin=o.zOrigin);else return pr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(jt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(oi,t,"")),e=jt}(s||t)&&this.props.push(e,t,s[e])},lx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},cE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(cm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=lm(),(!s||!s.isStart)&&!n[jt]&&(lx(n),i.zOrigin&&n[oi]&&(n[oi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},cx=function(e,t){var n={target:e,props:[],revert:cE,save:lE};return e._gsap||Fn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},hx,rm=function(e,t){var n=ms.createElementNS?ms.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ms.createElement(e);return n&&n.style?n:ms.createElement(e)},Mi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(cm,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,sa(t)||t,1)||""},Q_="O,Moz,ms,Ms,Webkit".split(","),sa=function(e,t,n){var i=t||to,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Q_[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Q_[o]:"")+e},sm=function(){JT()&&window.document&&($_=window,ms=$_.document,ia=ms.documentElement,to=rm("div")||{style:{}},ZT=rm("div"),jt=sa(jt),oi=jt+"Origin",to.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",hx=!!sa("perspective"),lm=Fn.core.reverting,am=1)},ex=function(e){var t=e.ownerSVGElement,n=rm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ia.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ia.removeChild(n),s},tx=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ux=function(e){var t,n;try{t=e.getBBox()}catch{t=ex(e),n=1}return t&&(t.width||t.height)||n||(t=ex(e)),t&&!t.width&&!t.x&&!t.y?{x:+tx(e,["x","cx","x1"])||0,y:+tx(e,["y","cy","y1"])||0,width:0,height:0}:t},fx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ux(e))},_s=function(e,t){if(t){var n=e.style,i;t in Fr&&t!==oi&&(t=jt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(cm,"-$1").toLowerCase())):n.removeAttribute(t)}},gs=function(e,t,n,i,s,o){var a=new Yn(e._pt,t,n,0,1,o?ax:ox);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},nx={deg:1,rad:1,turn:1},hE={grid:1,flex:1},xs=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=to.style,l=$T.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,u=i==="px",f=i==="%",p,x,m,_;if(i===o||!s||nx[i]||nx[o])return s;if(o!=="px"&&!u&&(s=r(e,t,n,"px")),_=e.getCTM&&fx(e),(f||o==="%")&&(Fr[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[h],nn(f?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(u?o:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===ms||!x.appendChild)&&(x=ms.body),m=x._gsap,m&&f&&m.width&&l&&m.time===ii.time&&!m.uncache)return nn(s/m.width*d);if(f&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=d+i,p=e[h],M?e.style[t]=M:_s(e,t)}else(f||o==="%")&&!hE[Mi(x,"display")]&&(a.position=Mi(e,"position")),x===e&&(a.position="static"),x.appendChild(to),p=to[h],x.removeChild(to),a.position="absolute";return l&&f&&(m=fs(x),m.time=ii.time,m.width=x[h]),nn(u?p*s/d:p&&s?d/p*s:0)},Nr=function(e,t,n,i){var s;return am||sm(),t in pr&&t!=="transform"&&(t=pr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Fr[t]&&t!=="transform"?(s=ql(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:tf(Mi(e,oi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=ef[t]&&ef[t](e,t,n)||Mi(e,t)||Xp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?xs(e,t,s,n)+n:s},uE=function(e,t,n,i){if(!n||n==="none"){var s=sa(t,e,1),o=s&&Mi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Mi(e,"borderTopColor"))}var a=new Yn(this._pt,e.style,t,0,1,Qp),l=0,c=0,h,d,u,f,p,x,m,_,M,S,v,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Mi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=Mi(e,t)||i,x?e.style[t]=x:_s(e,t)),h=[n,i],Yp(h),n=h[0],i=h[1],u=n.match(Js)||[],E=i.match(Js)||[],E.length){for(;d=Js.exec(i);)m=d[0],M=i.substring(l,d.index),p?p=(p+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(p=1),m!==(x=u[c++]||"")&&(f=parseFloat(x)||0,v=x.substr((f+"").length),m.charAt(1)==="="&&(m=$s(f,m)+v),_=parseFloat(m),S=m.substr((_+"").length),l=Js.lastIndex-S.length,S||(S=S||si.units[t]||v,l===i.length&&(i+=S,a.e+=S)),v!==S&&(f=xs(e,t,x,S)||0),a._pt={_next:a._pt,p:M||c===1?M:",",s:f,c:_-f,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?ax:ox;return kp.test(i)&&(a.e=0),this._pt=a,a},ix={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},fE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=ix[n]||n,t[1]=ix[i]||i,t.join(" ")},dE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Fr[a]&&(l=1,a=a==="transformOrigin"?oi:jt),_s(n,a);l&&(_s(n,jt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ql(n,1),o.uncache=1,lx(i)))}},ef={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Yn(e._pt,t,n,0,0,dE);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Xl=[1,0,0,1,0,0],dx={},px=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},rx=function(e){var t=Mi(e,jt);return px(t)?Xl:t.substr(7).match(zp).map(nn)},hm=function(e,t){var n=e._gsap||fs(e),i=e.style,s=rx(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Xl:s):(s===Xl&&!e.offsetParent&&e!==ia&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ia.appendChild(e)),s=rx(e),l?i.display=l:_s(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ia.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},om=function(e,t,n,i,s,o){var a=e._gsap,l=s||hm(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,u=a.yOffset||0,f=l[0],p=l[1],x=l[2],m=l[3],_=l[4],M=l[5],S=t.split(" "),v=parseFloat(S[0])||0,E=parseFloat(S[1])||0,b,g,y,A;n?l!==Xl&&(g=f*m-p*x)&&(y=v*(m/g)+E*(-x/g)+(x*M-m*_)/g,A=v*(-p/g)+E*(f/g)-(f*M-p*_)/g,v=y,E=A):(b=ux(e),v=b.x+(~S[0].indexOf("%")?v/100*b.width:v),E=b.y+(~(S[1]||S[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&a.smooth?(_=v-c,M=E-h,a.xOffset=d+(_*f+M*x)-_,a.yOffset=u+(_*p+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[oi]="0px 0px",o&&(gs(o,a,"xOrigin",c,v),gs(o,a,"yOrigin",h,E),gs(o,a,"xOffset",d,a.xOffset),gs(o,a,"yOffset",u,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+E)},ql=function(e,t){var n=e._gsap||new Zp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Mi(e,oi)||"0",h,d,u,f,p,x,m,_,M,S,v,E,b,g,y,A,w,L,R,N,F,B,X,O,Y,q,D,de,Ae,Ze,K,Me;return h=d=u=x=m=_=M=S=v=0,f=p=1,n.svg=!!(e.getCTM&&fx(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[jt]!=="none"?l[jt]:"")),i.scale=i.rotate=i.translate="none"),g=hm(e,n.svg),n.svg&&(n.uncache?(Y=e.getBBox(),c=n.xOrigin-Y.x+"px "+(n.yOrigin-Y.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),om(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,g)),E=n.xOrigin||0,b=n.yOrigin||0,g!==Xl&&(L=g[0],R=g[1],N=g[2],F=g[3],h=B=g[4],d=X=g[5],g.length===6?(f=Math.sqrt(L*L+R*R),p=Math.sqrt(F*F+N*N),x=L||R?na(R,L)*eo:0,M=N||F?na(N,F)*eo+x:0,M&&(p*=Math.abs(Math.cos(M*ra))),n.svg&&(h-=E-(E*L+b*N),d-=b-(E*R+b*F))):(Me=g[6],Ze=g[7],D=g[8],de=g[9],Ae=g[10],K=g[11],h=g[12],d=g[13],u=g[14],y=na(Me,Ae),m=y*eo,y&&(A=Math.cos(-y),w=Math.sin(-y),O=B*A+D*w,Y=X*A+de*w,q=Me*A+Ae*w,D=B*-w+D*A,de=X*-w+de*A,Ae=Me*-w+Ae*A,K=Ze*-w+K*A,B=O,X=Y,Me=q),y=na(-N,Ae),_=y*eo,y&&(A=Math.cos(-y),w=Math.sin(-y),O=L*A-D*w,Y=R*A-de*w,q=N*A-Ae*w,K=F*w+K*A,L=O,R=Y,N=q),y=na(R,L),x=y*eo,y&&(A=Math.cos(y),w=Math.sin(y),O=L*A+R*w,Y=B*A+X*w,R=R*A-L*w,X=X*A-B*w,L=O,B=Y),m&&Math.abs(m)+Math.abs(x)>359.9&&(m=x=0,_=180-_),f=nn(Math.sqrt(L*L+R*R+N*N)),p=nn(Math.sqrt(X*X+Me*Me)),y=na(B,X),M=Math.abs(y)>2e-4?y*eo:0,v=K?1/(K<0?-K:K):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!px(Mi(e,jt)),O&&e.setAttribute("transform",O))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(f*=-1,M+=x<=0?180:-180,x+=x<=0?180:-180):(p*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=h-((n.xPercent=h&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=u+o,n.scaleX=nn(f),n.scaleY=nn(p),n.rotation=nn(x)+a,n.rotationX=nn(m)+a,n.rotationY=nn(_)+a,n.skewX=M+a,n.skewY=S+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[oi]=tf(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?mE:hx?mx:pE,n.uncache=0,n},tf=function(e){return(e=e.split(" "))[0]+" "+e[1]},nm=function(e,t,n){var i=Tn(t);return nn(parseFloat(t)+parseFloat(xs(e,"x",n+"px",i)))+i},pE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,mx(e,t)},js="0deg",Wl="0px",Qs=") ",mx=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,u=n.skewX,f=n.skewY,p=n.scaleX,x=n.scaleY,m=n.transformPerspective,_=n.force3D,M=n.target,S=n.zOrigin,v="",E=_==="auto"&&e&&e!==1||_===!0;if(S&&(d!==js||h!==js)){var b=parseFloat(h)*ra,g=Math.sin(b),y=Math.cos(b),A;b=parseFloat(d)*ra,A=Math.cos(b),o=nm(M,o,g*A*-S),a=nm(M,a,-Math.sin(b)*-S),l=nm(M,l,y*A*-S+S)}m!==Wl&&(v+="perspective("+m+Qs),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(E||o!==Wl||a!==Wl||l!==Wl)&&(v+=l!==Wl||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Qs),c!==js&&(v+="rotate("+c+Qs),h!==js&&(v+="rotateY("+h+Qs),d!==js&&(v+="rotateX("+d+Qs),(u!==js||f!==js)&&(v+="skew("+u+", "+f+Qs),(p!==1||x!==1)&&(v+="scale("+p+", "+x+Qs),M.style[jt]=v||"translate(0, 0)"},mE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,u=n.scaleY,f=n.target,p=n.xOrigin,x=n.yOrigin,m=n.xOffset,_=n.yOffset,M=n.forceCSS,S=parseFloat(o),v=parseFloat(a),E,b,g,y,A;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=ra,c*=ra,E=Math.cos(l)*d,b=Math.sin(l)*d,g=Math.sin(l-c)*-u,y=Math.cos(l-c)*u,c&&(h*=ra,A=Math.tan(c-h),A=Math.sqrt(1+A*A),g*=A,y*=A,h&&(A=Math.tan(h),A=Math.sqrt(1+A*A),E*=A,b*=A)),E=nn(E),b=nn(b),g=nn(g),y=nn(y)):(E=d,y=u,b=g=0),(S&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(S=xs(f,"x",o,"px"),v=xs(f,"y",a,"px")),(p||x||m||_)&&(S=nn(S+p-(p*E+x*g)+m),v=nn(v+x-(p*b+x*y)+_)),(i||s)&&(A=f.getBBox(),S=nn(S+i/100*A.width),v=nn(v+s/100*A.height)),A="matrix("+E+","+b+","+g+","+y+","+S+","+v+")",f.setAttribute("transform",A),M&&(f.style[jt]=A)},gE=function(e,t,n,i,s){var o=360,a=pn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?eo:1),c=l-i,h=i+c+"deg",d,u;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*j_)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*j_)%o-~~(c/o)*o)),e._pt=u=new Yn(e._pt,t,n,i,c,jT),u.e=h,u.u="deg",e._props.push(n),u},sx=function(e,t){for(var n in t)e[n]=t[n];return e},_E=function(e,t,n){var i=sx({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,d,u,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[jt]=t,a=ql(n,1),_s(n,jt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[jt],o[jt]=t,a=ql(n,1),o[jt]=c);for(l in Fr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(f=Tn(c),p=Tn(h),d=f!==p?xs(n,l,c,p):parseFloat(c),u=parseFloat(h),e._pt=new Yn(e._pt,a,l,d,u-d,im),e._pt.u=p||0,e._props.push(l));sx(a,i)};qn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});ef[e>1?"border"+r:r]=function(a,l,c,h,d){var u,f;if(arguments.length<4)return u=o.map(function(p){return Nr(a,p,c)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(h+"").split(" "),f={},o.forEach(function(p,x){return f[p]=u[x]=u[x]||u[(x-1)/2|0]}),a.init(l,f,d)}});var um={name:"css",register:sm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,h,d,u,f,p,x,m,_,M,S,v,E,b,g,y,A;am||sm(),this.styles=this.styles||cx(e),y=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(h=t[x],!(ni[x]&&$p(x,t,n,i,e,s)))){if(f=typeof h,p=ef[x],f==="function"&&(h=h.call(n,i,e,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=ta(h)),p)p(this,e,x,h,n)&&(g=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),h+="",Lr.lastIndex=0,Lr.test(c)||(m=Tn(c),_=Tn(h),_?m!==_&&(c=xs(e,x,c,_)+_):m&&(h+=m)),this.add(a,"setProperty",c,h,i,s,0,0,x),o.push(x),y.push(x,0,a[x]);else if(f!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,e,s):l[x],pn(c)&&~c.indexOf("random(")&&(c=ta(c)),Tn(c+"")||c==="auto"||(c+=si.units[x]||Tn(Nr(e,x))||""),(c+"").charAt(1)==="="&&(c=Nr(e,x))):c=Nr(e,x),u=parseFloat(c),M=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),M&&(h=h.substr(2)),d=parseFloat(h),x in pr&&(x==="autoAlpha"&&(u===1&&Nr(e,"visibility")==="hidden"&&d&&(u=0),y.push("visibility",0,a.visibility),gs(this,a,"visibility",u?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=pr[x],~x.indexOf(",")&&(x=x.split(",")[0]))),S=x in Fr,S){if(this.styles.save(x),A=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Mi(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var w=e.style.perspective;e.style.perspective=h,h=Mi(e,"perspective"),w?e.style.perspective=w:_s(e,"perspective")}d=parseFloat(h)}if(v||(E=e._gsap,E.renderTransform&&!t.parseTransform||ql(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,v=this._pt=new Yn(this._pt,a,jt,0,1,E.renderTransform,E,0,-1),v.dep=1),x==="scale")this._pt=new Yn(this._pt,E,"scaleY",E.scaleY,(M?$s(E.scaleY,M+d):d)-E.scaleY||0,im),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){y.push(oi,0,a[oi]),h=fE(h),E.svg?om(e,h,0,b,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==E.zOrigin&&gs(this,E,"zOrigin",E.zOrigin,_),gs(this,a,x,tf(c),tf(h)));continue}else if(x==="svgOrigin"){om(e,h,1,b,0,this);continue}else if(x in dx){gE(this,E,x,u,M?$s(u,M+h):h);continue}else if(x==="smoothOrigin"){gs(this,E,"smooth",E.smooth,h);continue}else if(x==="force3D"){E[x]=h;continue}else if(x==="transform"){_E(this,h,e);continue}}else x in a||(x=sa(x)||x);if(S||(d||d===0)&&(u||u===0)&&!KT.test(h)&&x in a)m=(c+"").substr((u+"").length),d||(d=0),_=Tn(h)||(x in si.units?si.units[x]:m),m!==_&&(u=xs(e,x,c,_)),this._pt=new Yn(this._pt,S?E:a,x,u,(M?$s(u,M+d):d)-u,!S&&(_==="px"||x==="zIndex")&&t.autoRound!==!1?tE:im),this._pt.u=_||0,S&&A!==h?(this._pt.b=c,this._pt.e=A,this._pt.r=eE):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=QT);else if(x in a)uE.call(this,e,x,c,M?M+h:h);else if(x in e)this.add(e,x,c||e[x],M?M+h:h,i,s);else if(x!=="parseTransform"){Ju(x,h);continue}S||(x in a?y.push(x,0,a[x]):typeof e[x]=="function"?y.push(x,2,e[x]()):y.push(x,1,c||e[x])),o.push(x)}}g&&tm(this)},render:function(e,t){if(t.tween._time||!lm())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Nr,aliases:pr,getSetter:function(e,t,n){var i=pr[t];return i&&i.indexOf(",")<0&&(t=i),t in Fr&&t!==oi&&(e._gsap.x||Nr(e,"x"))?n&&K_===n?t==="scale"?sE:rE:(K_=n||{})&&(t==="scale"?oE:aE):e.style&&!Zu(e.style[t])?nE:~t.indexOf("-")?iE:Qu(e,t)},core:{_removeProperty:_s,_getMatrix:hm}};Fn.utils.checkPrefix=sa;Fn.core.getStyleSaver=cx;(function(r,e,t,n){var i=qn(r+","+e+","+t,function(s){Fr[s]=1});qn(e,function(s){si.units[s]="deg",dx[s]=1}),pr[i[13]]=r+","+e,qn(n,function(s){var o=s.split(":");pr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});Fn.registerPlugin(um);var mn=Fn.registerPlugin(um)||Fn,SP=mn.core.Tween;function gx(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function xE(r,e,t){return e&&gx(r.prototype,e),t&&gx(r,t),r}var En,sf,vE,ai,vs,ys,aa,xx,no,la,vx,Ur,Xi,yx,Mx=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},Sx=1,oa=[],gt=[],qi=[],Zl=Date.now,fm=function(e,t){return t},yE=function(){var e=la.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,gt),i.push.apply(i,qi),gt=n,qi=i,fm=function(o,a){return t[o](a)}},Br=function(e,t){return~qi.indexOf(e)&&qi[qi.indexOf(e)+1][t]},Jl=function(e){return!!~vx.indexOf(e)},Jn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Zn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},nf="scrollLeft",rf="scrollTop",dm=function(){return Ur&&Ur.isPressed||gt.cache++},of=function(e,t){var n=function i(s){if(s||s===0){Sx&&ai.history.scrollRestoration!=="manual"&&(ai.history.scrollRestoration="manual");var o=Ur&&Ur.isPressed;s=i.v=Math.round(s)||(Ur&&Ur.iOS?1:0),e(s),i.cacheID=gt.cache,o&&fm("ss",s)}else(t||gt.cache!==i.cacheID||fm("ref"))&&(i.cacheID=gt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Un={s:nf,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:of(function(r){return arguments.length?ai.scrollTo(r,an.sc()):ai.pageXOffset||vs[nf]||ys[nf]||aa[nf]||0})},an={s:rf,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Un,sc:of(function(r){return arguments.length?ai.scrollTo(Un.sc(),r):ai.pageYOffset||vs[rf]||ys[rf]||aa[rf]||0})},$n=function(e,t){return(t&&t._ctx&&t._ctx.selector||En.utils.toArray)(e)[0]||(typeof e=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},ME=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Or=function(e,t){var n=t.s,i=t.sc;Jl(e)&&(e=vs.scrollingElement||ys);var s=gt.indexOf(e),o=i===an.sc?1:2;!~s&&(s=gt.push(e)-1),gt[s+o]||Jn(e,"scroll",dm);var a=gt[s+o],l=a||(gt[s+o]=of(Br(e,n),!0)||(Jl(e)?i:of(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=En.getProperty(e,"scrollBehavior")==="smooth"),l},af=function(e,t,n){var i=e,s=e,o=Zl(),a=o,l=t||50,c=Math.max(500,l*3),h=function(p,x){var m=Zl();x||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},u=function(p){var x=a,m=s,_=Zl();return(p||p===0)&&p!==i&&h(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-x)*1e3};return{update:h,reset:d,getVelocity:u}},Yl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},_x=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},bx=function(){la=En.core.globals().ScrollTrigger,la&&la.core&&yE()},wx=function(e){return En=e||Mx(),!sf&&En&&typeof document<"u"&&document.body&&(ai=window,vs=document,ys=vs.documentElement,aa=vs.body,vx=[ai,vs,ys,aa],vE=En.utils.clamp,yx=En.core.context||function(){},no="onpointerenter"in aa?"pointer":"mouse",xx=rn.isTouch=ai.matchMedia&&ai.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ai||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Xi=rn.eventTypes=("ontouchstart"in ys?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ys?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Sx=0},500),sf=1),la||bx(),sf};Un.op=an;gt.cache=0;var rn=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){sf||wx(En)||console.warn("Please gsap.registerPlugin(Observer)"),la||bx();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,u=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,x=n.event,m=n.onDragStart,_=n.onDragEnd,M=n.onDrag,S=n.onPress,v=n.onRelease,E=n.onRight,b=n.onLeft,g=n.onUp,y=n.onDown,A=n.onChangeX,w=n.onChangeY,L=n.onChange,R=n.onToggleX,N=n.onToggleY,F=n.onHover,B=n.onHoverEnd,X=n.onMove,O=n.ignoreCheck,Y=n.isNormalizer,q=n.onGestureStart,D=n.onGestureEnd,de=n.onWheel,Ae=n.onEnable,Ze=n.onDisable,K=n.onClick,Me=n.scrollSpeed,Ce=n.capture,Re=n.allowClicks,xe=n.lockAxis,Pe=n.onLockAxis;this.target=a=$n(a)||ys,this.vars=n,f&&(f=En.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,Me=Me||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ai.getComputedStyle(aa).lineHeight)||22);var Je,Ne,$e,Be,te,ve,_e,k=this,Se=0,Ke=0,Fe=n.passive||!h&&n.passive!==!1,He=Or(a,Un),rt=Or(a,an),ae=He(),I=rt(),he=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Xi[0]==="pointerdown",pe=Jl(a),fe=a.ownerDocument||vs,$=[0,0,0],Ie=[0,0,0],j=0,me=function(){return j=Zl()},P=function(we,se){return(k.event=we)&&f&&ME(we.target,f)||se&&he&&we.pointerType!=="touch"||O&&O(we,se)},T=function(){k._vx.reset(),k._vy.reset(),Ne.pause(),d&&d(k)},H=function(){var we=k.deltaX=_x($),se=k.deltaY=_x(Ie),ce=Math.abs(we)>=i,W=Math.abs(se)>=i;L&&(ce||W)&&L(k,we,se,$,Ie),ce&&(E&&k.deltaX>0&&E(k),b&&k.deltaX<0&&b(k),A&&A(k),R&&k.deltaX<0!=Se<0&&R(k),Se=k.deltaX,$[0]=$[1]=$[2]=0),W&&(y&&k.deltaY>0&&y(k),g&&k.deltaY<0&&g(k),w&&w(k),N&&k.deltaY<0!=Ke<0&&N(k),Ke=k.deltaY,Ie[0]=Ie[1]=Ie[2]=0),(Be||$e)&&(X&&X(k),$e&&(m&&$e===1&&m(k),M&&M(k),$e=0),Be=!1),ve&&!(ve=!1)&&Pe&&Pe(k),te&&(de(k),te=!1),Je=0},le=function(we,se,ce){$[ce]+=we,Ie[ce]+=se,k._vx.update(we),k._vy.update(se),c?Je||(Je=requestAnimationFrame(H)):H()},ie=function(we,se){xe&&!_e&&(k.axis=_e=Math.abs(we)>Math.abs(se)?"x":"y",ve=!0),_e!=="y"&&($[2]+=we,k._vx.update(we,!0)),_e!=="x"&&(Ie[2]+=se,k._vy.update(se,!0)),c?Je||(Je=requestAnimationFrame(H)):H()},Te=function(we){if(!P(we,1)){we=Yl(we,h);var se=we.clientX,ce=we.clientY,W=se-k.x,V=ce-k.y,re=k.isDragging;k.x=se,k.y=ce,(re||(W||V)&&(Math.abs(k.startX-se)>=s||Math.abs(k.startY-ce)>=s))&&($e||($e=re?2:1),re||(k.isDragging=!0),ie(W,V))}},Ee=k.onPress=function(ue){P(ue,1)||ue&&ue.button||(k.axis=_e=null,Ne.pause(),k.isPressed=!0,ue=Yl(ue),Se=Ke=0,k.startX=k.x=ue.clientX,k.startY=k.y=ue.clientY,k._vx.reset(),k._vy.reset(),Jn(Y?a:fe,Xi[1],Te,Fe,!0),k.deltaX=k.deltaY=0,S&&S(k))},Z=k.onRelease=function(ue){if(!P(ue,1)){Zn(Y?a:fe,Xi[1],Te,!0);var we=!isNaN(k.y-k.startY),se=k.isDragging,ce=se&&(Math.abs(k.x-k.startX)>3||Math.abs(k.y-k.startY)>3),W=Yl(ue);!ce&&we&&(k._vx.reset(),k._vy.reset(),h&&Re&&En.delayedCall(.08,function(){if(Zl()-j>300&&!ue.defaultPrevented){if(ue.target.click)ue.target.click();else if(fe.createEvent){var V=fe.createEvent("MouseEvents");V.initMouseEvent("click",!0,!0,ai,1,W.screenX,W.screenY,W.clientX,W.clientY,!1,!1,!1,!1,0,null),ue.target.dispatchEvent(V)}}})),k.isDragging=k.isGesturing=k.isPressed=!1,d&&se&&!Y&&Ne.restart(!0),$e&&H(),_&&se&&_(k),v&&v(k,ce)}},oe=function(we){return we.touches&&we.touches.length>1&&(k.isGesturing=!0)&&q(we,k.isDragging)},ye=function(){return(k.isGesturing=!1)||D(k)},ze=function(we){if(!P(we)){var se=He(),ce=rt();le((se-ae)*Me,(ce-I)*Me,1),ae=se,I=ce,d&&Ne.restart(!0)}},U=function(we){if(!P(we)){we=Yl(we,h),de&&(te=!0);var se=(we.deltaMode===1?l:we.deltaMode===2?ai.innerHeight:1)*p;le(we.deltaX*se,we.deltaY*se,0),d&&!Y&&Ne.restart(!0)}},ne=function(we){if(!P(we)){var se=we.clientX,ce=we.clientY,W=se-k.x,V=ce-k.y;k.x=se,k.y=ce,Be=!0,d&&Ne.restart(!0),(W||V)&&ie(W,V)}},ge=function(we){k.event=we,F(k)},be=function(we){k.event=we,B(k)},Le=function(we){return P(we)||Yl(we,h)&&K(k)};Ne=k._dc=En.delayedCall(u||.25,T).pause(),k.deltaX=k.deltaY=0,k._vx=af(0,50,!0),k._vy=af(0,50,!0),k.scrollX=He,k.scrollY=rt,k.isDragging=k.isGesturing=k.isPressed=!1,yx(this),k.enable=function(ue){return k.isEnabled||(Jn(pe?fe:a,"scroll",dm),o.indexOf("scroll")>=0&&Jn(pe?fe:a,"scroll",ze,Fe,Ce),o.indexOf("wheel")>=0&&Jn(a,"wheel",U,Fe,Ce),(o.indexOf("touch")>=0&&xx||o.indexOf("pointer")>=0)&&(Jn(a,Xi[0],Ee,Fe,Ce),Jn(fe,Xi[2],Z),Jn(fe,Xi[3],Z),Re&&Jn(a,"click",me,!0,!0),K&&Jn(a,"click",Le),q&&Jn(fe,"gesturestart",oe),D&&Jn(fe,"gestureend",ye),F&&Jn(a,no+"enter",ge),B&&Jn(a,no+"leave",be),X&&Jn(a,no+"move",ne)),k.isEnabled=!0,k.isDragging=k.isGesturing=k.isPressed=Be=$e=!1,k._vx.reset(),k._vy.reset(),ae=He(),I=rt(),ue&&ue.type&&Ee(ue),Ae&&Ae(k)),k},k.disable=function(){k.isEnabled&&(oa.filter(function(ue){return ue!==k&&Jl(ue.target)}).length||Zn(pe?fe:a,"scroll",dm),k.isPressed&&(k._vx.reset(),k._vy.reset(),Zn(Y?a:fe,Xi[1],Te,!0)),Zn(pe?fe:a,"scroll",ze,Ce),Zn(a,"wheel",U,Ce),Zn(a,Xi[0],Ee,Ce),Zn(fe,Xi[2],Z),Zn(fe,Xi[3],Z),Zn(a,"click",me,!0),Zn(a,"click",Le),Zn(fe,"gesturestart",oe),Zn(fe,"gestureend",ye),Zn(a,no+"enter",ge),Zn(a,no+"leave",be),Zn(a,no+"move",ne),k.isEnabled=k.isPressed=k.isDragging=!1,Ze&&Ze(k))},k.kill=k.revert=function(){k.disable();var ue=oa.indexOf(k);ue>=0&&oa.splice(ue,1),Ur===k&&(Ur=0)},oa.push(k),Y&&Jl(a)&&(Ur=k),k.enable(x)},xE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();rn.version="3.15.1";rn.create=function(r){return new rn(r)};rn.register=wx;rn.getAll=function(){return oa.slice()};rn.getById=function(r){return oa.filter(function(e){return e.vars.id===r})[0]};Mx()&&En.registerPlugin(rn);var je,fa,xt,Nt,wi,Dt,Am,bf,lc,nc,Kl,lf,On,Ef,ym,jn,Tx,Ex,da,Vx,pm,Hx,Kn,Mm,Wx,Xx,Ms,Sm,Cm,pa,Rm,Ss,bm,mm,cf=1,Bn=Date.now,gm=Bn(),Fi=0,jl=0,Ax=function(e,t,n){var i=bi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Cx=function(e,t){return t&&(!bi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},SE=function r(){return jl&&requestAnimationFrame(r)},Rx=function(){return Ef=1},Px=function(){return Ef=0},mr=function(e){return e},Ql=function(e){return Math.round(e*1e5)/1e5||0},qx=function(){return typeof window<"u"},Yx=function(){return je||qx()&&(je=window.gsap)&&je.registerPlugin&&je},lo=function(e){return!!~Am.indexOf(e)},Zx=function(e){return(e==="Height"?Rm:xt["inner"+e])||wi["client"+e]||Dt["client"+e]},Jx=function(e){return Br(e,"getBoundingClientRect")||(lo(e)?function(){return Sf.width=xt.innerWidth,Sf.height=Rm,Sf}:function(){return zr(e)})},bE=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Br(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Zx(s):e["client"+s])||0}},wE=function(e,t){return!t||~qi.indexOf(e)?Jx(e):function(){return Sf}},gr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Br(e,n))?o()-Jx(e)()[s]:lo(e)?(wi[n]||Dt[n])-Zx(i):e[n]-e["offset"+i])},hf=function(e,t){for(var n=0;n<da.length;n+=3)(!t||~t.indexOf(da[n+1]))&&e(da[n],da[n+1],da[n+2])},bi=function(e){return typeof e=="string"},zn=function(e){return typeof e=="function"},ec=function(e){return typeof e=="number"},io=function(e){return typeof e=="object"},$l=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},ca=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},ha=Math.abs,$x="left",Kx="top",Pm="right",Im="bottom",so="width",oo="height",ic="Right",rc="Left",sc="Top",oc="Bottom",ln="padding",Di="margin",ga="Width",Lm="Height",gn="px",Ni=function(e){return xt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},TE=function(e){var t=Ni(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Ix=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},zr=function(e,t){var n=t&&Ni(e)[ym]!=="matrix(1, 0, 0, 1, 0, 0)"&&je.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},wf=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},jx=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},EE=function(e){return function(t){return je.utils.snap(jx(e),t)}},Dm=function(e){var t=je.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},AE=function(e){return function(t,n){return Dm(jx(e))(t,n.direction)}},uf=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},yn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},ff=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Lx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},df={toggleActions:"play",anticipatePin:0},Tf={top:0,left:0,center:.5,bottom:1,right:1},xf=function(e,t){if(bi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Tf?Tf[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},pf=function(e,t,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,d=s.fontSize,u=s.indent,f=s.fontWeight,p=Nt.createElement("div"),x=lo(n)||Br(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=x?Dt:n.tagName==="IFRAME"?n.contentDocument.body:n,M=e.indexOf("start")!==-1,S=M?c:h,v="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&x?"fixed;":"absolute;"),(m||l||!x)&&(v+=(i===an?Pm:Im)+":"+(o+parseFloat(u))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=M,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],vf(p,0,i,M),p},vf=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ga]=1,s["border"+a+ga]=0,s[n.p]=t+"px",je.set(e,s)},_t=[],wm={},cc,Dx=function(){return Bn()-Fi>34&&(cc||(cc=requestAnimationFrame(kr)))},ua=function(){(!Kn||!Kn.isPressed||Kn.startX>Dt.clientWidth)&&(gt.cache++,Kn?cc||(cc=requestAnimationFrame(kr)):kr(),Fi||ho("scrollStart"),Fi=Bn())},_m=function(){Xx=xt.innerWidth,Wx=xt.innerHeight},tc=function(e){gt.cache++,(e===!0||!On&&!Hx&&!Nt.fullscreenElement&&!Nt.webkitFullscreenElement&&(!Mm||Xx!==xt.innerWidth||Math.abs(xt.innerHeight-Wx)>xt.innerHeight*.25))&&bf.restart(!0)},co={},CE=[],Qx=function r(){return vn(it,"scrollEnd",r)||ro(!0)},ho=function(e){return co[e]&&co[e].map(function(t){return t()})||CE},Si=[],ev=function(e){for(var t=0;t<Si.length;t+=5)(!e||Si[t+4]&&Si[t+4].query===e)&&(Si[t].style.cssText=Si[t+1],Si[t].getBBox&&Si[t].setAttribute("transform",Si[t+2]||""),Si[t+3].uncache=1)},tv=function(){gt.cache++,gt.forEach(function(e){return zn(e)&&(e.rec=e())})},Nm=function(e,t){var n;for(jn=0;jn<_t.length;jn++)n=_t[jn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ss=!0,t&&ev(t),t||ho("revert")},nv=function(e,t){gt.cache++,(t||!Qn)&&gt.forEach(function(n){return zn(n)&&n.cacheID++&&(n.rec=0)}),bi(e)&&(Cm=e,xt.history.scrollRestoration!==e&&(xt.history.scrollRestoration=e))},Qn,ao=0,Nx,RE=function(){if(Nx!==ao){var e=Nx=ao;requestAnimationFrame(function(){return e===ao&&ro(!0)})}},iv=function(){Dt.appendChild(pa),Rm=!Kn&&pa.offsetHeight||xt.innerHeight,Dt.removeChild(pa)},Fx=function(e){return lc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ro=function(e,t){if(wi=Nt.documentElement,Dt=Nt.body,Am=[xt,Nt,wi,Dt],Fi&&!e&&!Ss){yn(it,"scrollEnd",Qx);return}iv(),Qn=it.isRefreshing=!0,Ss||tv();var n=ho("refreshInit");Vx&&it.sort(),t||Nm(),gt.forEach(function(i){zn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),_t.slice(0).forEach(function(i){return i.refresh()}),Ss=!1,_t.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),bm=1,Fx(!0),_t.forEach(function(i){var s=gr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Fx(!1),bm=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),gt.forEach(function(i){zn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),nv(Cm,1),bf.pause(),ao++,Qn=2,kr(2),_t.forEach(function(i){return zn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Qn=it.isRefreshing=!1,ho("refresh")},Tm=0,yf=1,ac,kr=function(e){if(e===2||!Qn&&!Ss){it.isUpdating=!0,ac&&ac.update(0);var t=_t.length,n=Bn(),i=n-gm>=50,s=t&&_t[0].scroll();if(yf=Tm>s?-1:1,Qn||(Tm=s),i&&(Fi&&!Ef&&n-Fi>200&&(Fi=0,ho("scrollEnd")),Kl=gm,gm=n),yf<0){for(jn=t;jn-- >0;)_t[jn]&&_t[jn].update(0,i);yf=1}else for(jn=0;jn<t;jn++)_t[jn]&&_t[jn].update(0,i);it.isUpdating=!1}cc=0},Em=[$x,Kx,Im,Pm,Di+oc,Di+ic,Di+sc,Di+rc,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Mf=Em.concat([so,oo,"boxSizing","max"+ga,"max"+Lm,"position",Di,ln,ln+sc,ln+ic,ln+oc,ln+rc]),PE=function(e,t,n){ma(n);var i=e._gsap;if(i.spacerIsNative)ma(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},xm=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Em.length,o=t.style,a=e.style,l;s--;)l=Em[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Im]=a[Pm]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[so]=wf(e,Un)+gn,o[oo]=wf(e,an)+gn,o[ln]=a[Di]=a[Kx]=a[$x]="0",ma(i),a[so]=a["max"+ga]=n[so],a[oo]=a["max"+Lm]=n[oo],a[ln]=n[ln],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},IE=/([A-Z])/g,ma=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||je.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(IE,"-$1").toLowerCase())}},mf=function(e){for(var t=Mf.length,n=e.style,i=[],s=0;s<t;s++)i.push(Mf[s],n[Mf[s]]);return i.t=e,i},LE=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Sf={left:0,top:0},Ux=function(e,t,n,i,s,o,a,l,c,h,d,u,f,p){zn(e)&&(e=e(l)),bi(e)&&e.substr(0,3)==="max"&&(e=u+(e.charAt(4)==="="?xf("0"+e.substr(3),n):0));var x=f?f.time():0,m,_,M;if(f&&f.seek(0),isNaN(e)||(e=+e),ec(e))f&&(e=je.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,u,e)),a&&vf(a,n,i,!0);else{zn(t)&&(t=t(l));var S=(e||"0").split(" "),v,E,b,g;M=$n(t,l)||Dt,v=zr(M)||{},(!v||!v.left&&!v.top)&&Ni(M).display==="none"&&(g=M.style.display,M.style.display="block",v=zr(M),g?M.style.display=g:M.style.removeProperty("display")),E=xf(S[0],v[i.d]),b=xf(S[1]||"0",n),e=v[i.p]-c[i.p]-h+E+s-b,a&&vf(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var y=e+n,A=o._isStart;m="scroll"+i.d2,vf(o,y,i,A&&y>20||!A&&(d?Math.max(Dt[m],wi[m]):o.parentNode[m])<=y+1),d&&(c=zr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+gn))}return f&&M&&(m=zr(M),f.seek(u),_=zr(M),f._caScrollDist=m[i.p]-_[i.p],e=e/f._caScrollDist*u),f&&f.seek(x),f?e:Math.round(e)},DE=/(webkit|moz|length|cssText|inset)/i,Ox=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Dt){e._stOrig=s.cssText,a=Ni(e);for(o in a)!+o&&!DE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;je.core.getCache(e).uncache=1,t.appendChild(e)}},rv=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},gf=function(e,t,n){var i={};i[t.p]="+="+n,je.set(e,i)},Bx=function(e,t){var n=Or(e,t),i="_scroll"+t.p2,s=function o(a,l,c,h,d){var u=o.tween,f=l.onComplete,p={};c=c||n();var x=rv(n,c,function(){u.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,u&&u.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return x(c+h*u.ratio+d*u.ratio*u.ratio)},l.onUpdate=function(){gt.cache++,o.tween&&kr()},l.onComplete=function(){o.tween=0,f&&f.call(u)},u=o.tween=je.to(e,l),u};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},yn(e,"wheel",n.wheelHandler),it.isTouch&&yn(e,"touchmove",n.wheelHandler),s},it=(function(){function r(t,n){fa||r.register(je)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Sm(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!jl){this.update=this.refresh=this.kill=mr;return}n=Ix(bi(n)||ec(n)||n.nodeType?{trigger:n}:n,df);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,d=s.scrub,u=s.trigger,f=s.pin,p=s.pinSpacing,x=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,M=s.onSnapComplete,S=s.once,v=s.snap,E=s.pinReparent,b=s.pinSpacer,g=s.containerAnimation,y=s.fastScrollEnd,A=s.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Un:an,L=!d&&d!==0,R=$n(n.scroller||xt),N=je.core.getCache(R),F=lo(R),B=("pinType"in n?n.pinType:Br(R,"pinType")||F&&"fixed")==="fixed",X=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=L&&n.toggleActions.split(" "),Y="markers"in n?n.markers:df.markers,q=F?0:parseFloat(Ni(R)["border"+w.p2+ga])||0,D=this,de=n.onRefreshInit&&function(){return n.onRefreshInit(D)},Ae=bE(R,F,w),Ze=wE(R,F),K=0,Me=0,Ce=0,Re=Or(R,w),xe,Pe,Je,Ne,$e,Be,te,ve,_e,k,Se,Ke,Fe,He,rt,ae,I,he,pe,fe,$,Ie,j,me,P,T,H,le,ie,Te,Ee,Z,oe,ye,ze,U,ne,ge,be;if(D._startClamp=D._endClamp=!1,D._dir=w,m*=45,D.scroller=R,D.scroll=g?g.time.bind(g):Re,Ne=Re(),Ss&&Re.rec==null&&(Re.rec=Ne),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(Vx=1,n.refreshPriority===-9999&&(ac=D)),N.tweenScroll=N.tweenScroll||{top:Bx(R,an),left:Bx(R,Un)},D.tweenTo=xe=N.tweenScroll[w.p],D.scrubDuration=function(ce){oe=ec(ce)&&ce,oe?Z?Z.duration(ce):Z=je.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:oe,paused:!0,onComplete:function(){return _&&_(D)}}):(Z&&Z.progress(1).kill(),Z=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(d),Te=0,l||(l=i.vars.id)),v&&((!io(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Dt.style&&je.set(F?[Dt,wi]:R,{scrollBehavior:"auto"}),gt.forEach(function(ce){return zn(ce)&&ce.target===(F?Nt.scrollingElement||wi:R)&&(ce.smooth=!1)}),Je=zn(v.snapTo)?v.snapTo:v.snapTo==="labels"?EE(i):v.snapTo==="labelsDirectional"?AE(i):v.directional!==!1?function(ce,W){return Dm(v.snapTo)(ce,Bn()-Me<500?0:W.direction)}:je.utils.snap(v.snapTo),ye=v.duration||{min:.1,max:2},ye=io(ye)?nc(ye.min,ye.max):nc(ye,ye),ze=je.delayedCall(v.delay||oe/2||.1,function(){var ce=Re(),W=Bn()-Me<500,V=xe.tween;if((W||Math.abs(D.getVelocity())<10)&&!V&&!Ef&&K!==ce){var re=(ce-Be)/He,We=i&&!L?i.totalProgress():re,Ge=W?0:(We-Ee)/(Bn()-Kl)*1e3||0,tt=je.utils.clamp(-re,1-re,ha(Ge/2)*Ge/.185),Ve=re+(v.inertia===!1?0:tt),ke,Xe,st=v,dt=st.onStart,at=st.onInterrupt,It=st.onComplete;if(ke=Je(Ve,D),ec(ke)||(ke=Ve),Xe=Math.max(0,Math.round(Be+ke*He)),ce<=te&&ce>=Be&&Xe!==ce){if(V&&!V._initted&&V.data<=ha(Xe-ce))return;v.inertia===!1&&(tt=ke-re),xe(Xe,{duration:ye(ha(Math.max(ha(Ve-We),ha(ke-We))*.185/Ge/.05||0)),ease:v.ease||"power3",data:ha(Xe-ce),onInterrupt:function(){return ze.restart(!0)&&at&&ca(D,at)},onComplete:function(){D.update(),K=Re(),i&&!L&&(Z?Z.resetTo("totalProgress",ke,i._tTime/i._tDur):i.progress(ke)),Te=Ee=i&&!L?i.totalProgress():D.progress,M&&M(D),It&&ca(D,It)}},ce,tt*He,Xe-ce-tt*He),dt&&ca(D,dt,xe.tween)}}else D.isActive&&K!==ce&&ze.restart(!0)}).pause()),l&&(wm[l]=D),u=D.trigger=$n(u||f!==!0&&f),be=u&&u._gsap&&u._gsap.stRevert,be&&(be=be(D)),f=f===!0?u:$n(f),bi(a)&&(a={targets:u,className:a}),f&&(p===!1||p===Di||(p=!p&&f.parentNode&&f.parentNode.style&&Ni(f.parentNode).display==="flex"?!1:ln),D.pin=f,Pe=je.core.getCache(f),Pe.spacer?rt=Pe.pinState:(b&&(b=$n(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Pe.spacerIsNative=!!b,b&&(Pe.spacerState=mf(b))),Pe.spacer=he=b||Nt.createElement("div"),he.classList.add("pin-spacer"),l&&he.classList.add("pin-spacer-"+l),Pe.pinState=rt=mf(f)),n.force3D!==!1&&je.set(f,{force3D:!0}),D.spacer=he=Pe.spacer,ie=Ni(f),me=ie[p+w.os2],fe=je.getProperty(f),$=je.quickSetter(f,w.a,gn),xm(f,he,ie),I=mf(f)),Y){Ke=io(Y)?Ix(Y,Lx):Lx,k=pf("scroller-start",l,R,w,Ke,0),Se=pf("scroller-end",l,R,w,Ke,0,k),pe=k["offset"+w.op.d2];var Le=$n(Br(R,"content")||R);ve=this.markerStart=pf("start",l,Le,w,Ke,pe,0,g),_e=this.markerEnd=pf("end",l,Le,w,Ke,pe,0,g),g&&(ge=je.quickSetter([ve,_e],w.a,gn)),!B&&!(qi.length&&Br(R,"fixedMarkers")===!0)&&(TE(F?Dt:R),je.set([k,Se],{force3D:!0}),T=je.quickSetter(k,w.a,gn),le=je.quickSetter(Se,w.a,gn))}if(g){var ue=g.vars.onUpdate,we=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){D.update(0,0,1),ue&&ue.apply(g,we||[])})}if(D.previous=function(){return _t[_t.indexOf(D)-1]},D.next=function(){return _t[_t.indexOf(D)+1]},D.revert=function(ce,W){if(!W)return D.kill(!0);var V=ce!==!1||!D.enabled,re=On;V!==D.isReverted&&(V&&(U=Math.max(Re(),D.scroll.rec||0),Ce=D.progress,ne=i&&i.progress()),ve&&[ve,_e,k,Se].forEach(function(We){return We.style.display=V?"none":"block"}),V&&(On=D,D.update(V)),f&&(!E||!D.isActive)&&(V?PE(f,he,rt):xm(f,he,Ni(f),P)),V||D.update(V),On=re,D.isReverted=V)},D.refresh=function(ce,W,V,re){if(!((On||!D.enabled)&&!W)){if(f&&ce&&Fi){yn(r,"scrollEnd",Qx);return}!Qn&&de&&de(D),On=D,xe.tween&&!V&&(xe.tween.kill(),xe.tween=0),Z&&Z.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(J){return J.vars.immediateRender&&J.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var We=Ae(),Ge=Ze(),tt=g?g.duration():gr(R,w),Ve=He<=.01||!He,ke=0,Xe=re||0,st=io(V)?V.end:n.end,dt=n.endTrigger||u,at=io(V)?V.start:n.start||(n.start===0||!u?0:f?"0 0":"0 100%"),It=D.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,D),Yt=u&&Math.max(0,_t.indexOf(D))||0,Et=Yt,wt,Ct,An,qr,Qt,kt,Ei,Na,Mc,Yr,C,G,ee;for(Y&&io(V)&&(G=je.getProperty(k,w.p),ee=je.getProperty(Se,w.p));Et-- >0;)kt=_t[Et],kt.end||kt.refresh(0,1)||(On=D),Ei=kt.pin,Ei&&(Ei===u||Ei===f||Ei===It)&&!kt.isReverted&&(Yr||(Yr=[]),Yr.unshift(kt),kt.revert(!0,!0)),kt!==_t[Et]&&(Yt--,Et--);for(zn(at)&&(at=at(D)),at=Ax(at,"start",D),Be=Ux(at,u,We,w,Re(),ve,k,D,Ge,q,B,tt,g,D._startClamp&&"_startClamp")||(f?-.001:0),zn(st)&&(st=st(D)),bi(st)&&!st.indexOf("+=")&&(~st.indexOf(" ")?st=(bi(at)?at.split(" ")[0]:"")+st:(ke=xf(st.substr(2),We),st=bi(at)?at:(g?je.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Be):Be)+ke,dt=u)),st=Ax(st,"end",D),te=Math.max(Be,Ux(st||(dt?"100% 0":tt),dt,We,w,Re()+ke,_e,Se,D,Ge,q,B,tt,g,D._endClamp&&"_endClamp"))||-.001,ke=0,Et=Yt;Et--;)kt=_t[Et]||{},Ei=kt.pin,Ei&&kt.start-kt._pinPush<=Be&&!g&&kt.end>0&&(wt=kt.end-(D._startClamp?Math.max(0,kt.start):kt.start),(Ei===u&&kt.start-kt._pinPush<Be||Ei===It)&&isNaN(at)&&(ke+=wt*(1-kt.progress)),Ei===f&&(Xe+=wt));if(Be+=ke,te+=ke,D._startClamp&&(D._startClamp+=ke),D._endClamp&&!Qn&&(D._endClamp=te||-.001,te=Math.min(te,gr(R,w))),He=te-Be||(Be-=.01)&&.001,Ve&&(Ce=je.utils.clamp(0,1,je.utils.normalize(Be,te,U))),D._pinPush=Xe,ve&&ke&&(wt={},wt[w.a]="+="+ke,It&&(wt[w.p]="-="+Re()),je.set([ve,_e],wt)),f&&!(bm&&D.end>=gr(R,w)))wt=Ni(f),qr=w===an,An=Re(),Ie=parseFloat(fe(w.a))+Xe,!tt&&te>1&&(C=(F?Nt.scrollingElement||wi:R).style,C={style:C,value:C["overflow"+w.a.toUpperCase()]},F&&Ni(Dt)["overflow"+w.a.toUpperCase()]!=="scroll"&&(C.style["overflow"+w.a.toUpperCase()]="scroll")),xm(f,he,wt),I=mf(f),Ct=zr(f,!0),Na=B&&Or(R,qr?Un:an)(),p?(P=[p+w.os2,He+Xe+gn],P.t=he,Et=p===ln?wf(f,w)+He+Xe:0,Et&&(P.push(w.d,Et+gn),he.style.flexBasis!=="auto"&&(he.style.flexBasis=Et+gn)),ma(P),It&&_t.forEach(function(J){J.pin===It&&J.vars.pinSpacing!==!1&&(J._subPinOffset=!0)}),B&&Re(U)):(Et=wf(f,w),Et&&he.style.flexBasis!=="auto"&&(he.style.flexBasis=Et+gn)),B&&(Qt={top:Ct.top+(qr?An-Be:Na)+gn,left:Ct.left+(qr?Na:An-Be)+gn,boxSizing:"border-box",position:"fixed"},Qt[so]=Qt["max"+ga]=Math.ceil(Ct.width)+gn,Qt[oo]=Qt["max"+Lm]=Math.ceil(Ct.height)+gn,Qt[Di]=Qt[Di+sc]=Qt[Di+ic]=Qt[Di+oc]=Qt[Di+rc]="0",Qt[ln]=wt[ln],Qt[ln+sc]=wt[ln+sc],Qt[ln+ic]=wt[ln+ic],Qt[ln+oc]=wt[ln+oc],Qt[ln+rc]=wt[ln+rc],ae=LE(rt,Qt,E),Qn&&Re(0)),i?(Mc=i._initted,pm(1),i.render(i.duration(),!0,!0),j=fe(w.a)-Ie+He+Xe,H=Math.abs(He-j)>1,B&&H&&ae.splice(ae.length-2,2),i.render(0,!0,!0),Mc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),pm(0)):j=He,C&&(C.value?C.style["overflow"+w.a.toUpperCase()]=C.value:C.style.removeProperty("overflow-"+w.a));else if(u&&Re()&&!g)for(Ct=u.parentNode;Ct&&Ct!==Dt;)Ct._pinOffset&&(Be-=Ct._pinOffset,te-=Ct._pinOffset),Ct=Ct.parentNode;Yr&&Yr.forEach(function(J){return J.revert(!1,!0)}),D.start=Be,D.end=te,Ne=$e=Qn?U:Re(),!g&&!Qn&&!Ss&&(Ne<U&&Re(U),D.scroll.rec=0),D.revert(!1,!0),Me=Bn(),ze&&(K=-1,ze.restart(!0)),On=0,i&&L&&(i._initted||ne)&&i.progress()!==ne&&i.progress(ne||0,!0).render(i.time(),!0,!0),(Ve||Ce!==D.progress||g||x||i&&!i._initted)&&(i&&!L&&(i._initted||Ce||i.vars.immediateRender!==!1)&&i.totalProgress(g&&Be<-.001&&!Ce?je.utils.normalize(Be,te,0):Ce,!0),D.progress=Ve||(Ne-Be)/He===Ce?0:Ce),f&&p&&(he._pinOffset=Math.round(D.progress*j)),Z&&Z.invalidate(),isNaN(G)||(G-=je.getProperty(k,w.p),ee-=je.getProperty(Se,w.p),gf(k,w,G),gf(ve,w,G-(re||0)),gf(Se,w,ee),gf(_e,w,ee-(re||0))),Ve&&!Qn&&D.update(),h&&!Qn&&!Fe&&(Fe=!0,h(D),Fe=!1)}},D.getVelocity=function(){return(Re()-$e)/(Bn()-Kl)*1e3||0},D.endAnimation=function(){$l(D.callbackAnimation),i&&(Z?Z.progress(1):i.paused()?L||$l(i,D.direction<0,1):$l(i,i.reversed()))},D.labelToScroll=function(ce){return i&&i.labels&&(Be||D.refresh()||Be)+i.labels[ce]/i.duration()*He||0},D.getTrailing=function(ce){var W=_t.indexOf(D),V=D.direction>0?_t.slice(0,W).reverse():_t.slice(W+1);return(bi(ce)?V.filter(function(re){return re.vars.preventOverlaps===ce}):V).filter(function(re){return D.direction>0?re.end<=Be:re.start>=te})},D.update=function(ce,W,V){if(!(g&&!V&&!ce)){var re=Qn===!0?U:D.scroll(),We=ce?0:(re-Be)/He,Ge=We<0?0:We>1?1:We||0,tt=D.progress,Ve,ke,Xe,st,dt,at,It,Yt;if(W&&($e=Ne,Ne=g?Re():re,v&&(Ee=Te,Te=i&&!L?i.totalProgress():Ge)),m&&f&&!On&&!cf&&Fi&&(!Ge&&Be<re+(re-$e)/(Bn()-Kl)*m?Ge=1e-4:Ge===1&&te>re+(re-$e)/(Bn()-Kl)*m&&(Ge=.9999)),Ge!==tt&&D.enabled){if(Ve=D.isActive=!!Ge&&Ge<1,ke=!!tt&&tt<1,at=Ve!==ke,dt=at||!!Ge!=!!tt,D.direction=Ge>tt?1:-1,D.progress=Ge,dt&&!On&&(Xe=Ge&&!tt?0:Ge===1?1:tt===1?2:3,L&&(st=!at&&O[Xe+1]!=="none"&&O[Xe+1]||O[Xe],Yt=i&&(st==="complete"||st==="reset"||st in i))),A&&(at||Yt)&&(Yt||d||!i)&&(zn(A)?A(D):D.getTrailing(A).forEach(function(An){return An.endAnimation()})),L||(Z&&!On&&!cf?(Z._dp._time-Z._start!==Z._time&&Z.render(Z._dp._time-Z._start),Z.resetTo?Z.resetTo("totalProgress",Ge,i._tTime/i._tDur):(Z.vars.totalProgress=Ge,Z.invalidate().restart())):i&&i.totalProgress(Ge,!!(On&&(Me||ce)))),f){if(ce&&p&&(he.style[p+w.os2]=me),!B)$(Ql(Ie+j*Ge));else if(dt){if(It=!ce&&Ge>tt&&te+1>re&&re+1>=gr(R,w),E)if(!ce&&(Ve||It)){var Et=zr(f,!0),wt=re-Be;Ox(f,Dt,Et.top+(w===an?wt:0)+gn,Et.left+(w===an?0:wt)+gn)}else Ox(f,he);ma(Ve||It?ae:I),H&&Ge<1&&Ve||$(Ie+(Ge===1&&!It?j:0))}}v&&!xe.tween&&!On&&!cf&&ze.restart(!0),a&&(at||S&&Ge&&(Ge<1||!mm))&&lc(a.targets).forEach(function(An){return An.classList[Ve||S?"add":"remove"](a.className)}),o&&!L&&!ce&&o(D),dt&&!On?(L&&(Yt&&(st==="complete"?i.pause().totalProgress(1):st==="reset"?i.restart(!0).pause():st==="restart"?i.restart(!0):i[st]()),o&&o(D)),(at||!mm)&&(c&&at&&ca(D,c),X[Xe]&&ca(D,X[Xe]),S&&(Ge===1?D.kill(!1,1):X[Xe]=0),at||(Xe=Ge===1?1:3,X[Xe]&&ca(D,X[Xe]))),y&&!Ve&&Math.abs(D.getVelocity())>(ec(y)?y:2500)&&($l(D.callbackAnimation),Z?Z.progress(1):$l(i,st==="reverse"?1:!Ge,1))):L&&o&&!On&&o(D)}if(le){var Ct=g?re/g.duration()*(g._caScrollDist||0):re;T(Ct+(k._isFlipped?1:0)),le(Ct)}ge&&ge(-re/g.duration()*(g._caScrollDist||0))}},D.enable=function(ce,W){D.enabled||(D.enabled=!0,yn(R,"resize",tc),F||yn(R,"scroll",ua),de&&yn(r,"refreshInit",de),ce!==!1&&(D.progress=Ce=0,Ne=$e=K=Re()),W!==!1&&D.refresh())},D.getTween=function(ce){return ce&&xe?xe.tween:Z},D.setPositions=function(ce,W,V,re){if(g){var We=g.scrollTrigger,Ge=g.duration(),tt=We.end-We.start;ce=We.start+tt*ce/Ge,W=We.start+tt*W/Ge}D.refresh(!1,!1,{start:Cx(ce,V&&!!D._startClamp),end:Cx(W,V&&!!D._endClamp)},re),D.update()},D.adjustPinSpacing=function(ce){if(P&&ce){var W=P.indexOf(w.d)+1;P[W]=parseFloat(P[W])+ce+gn,P[1]=parseFloat(P[1])+ce+gn,ma(P)}},D.disable=function(ce,W){if(ce!==!1&&D.revert(!0,!0),D.enabled&&(D.enabled=D.isActive=!1,W||Z&&Z.pause(),U=0,Pe&&(Pe.uncache=1),de&&vn(r,"refreshInit",de),ze&&(ze.pause(),xe.tween&&xe.tween.kill()&&(xe.tween=0)),!F)){for(var V=_t.length;V--;)if(_t[V].scroller===R&&_t[V]!==D)return;vn(R,"resize",tc),F||vn(R,"scroll",ua)}},D.kill=function(ce,W){D.disable(ce,W),Z&&!W&&Z.kill(),l&&delete wm[l];var V=_t.indexOf(D);V>=0&&_t.splice(V,1),V===jn&&yf>0&&jn--,V=0,_t.forEach(function(re){return re.scroller===D.scroller&&(V=1)}),V||Qn||Ss||(D.scroll.rec=0),i&&(i.scrollTrigger=null,ce&&i.revert({kill:!1}),W||i.kill()),ve&&[ve,_e,k,Se].forEach(function(re){return re.parentNode&&re.parentNode.removeChild(re)}),ac===D&&(ac=0),f&&(Pe&&(Pe.uncache=1),V=0,_t.forEach(function(re){return re.pin===f&&V++}),V||(Pe.spacer=0)),n.onKill&&n.onKill(D)},_t.push(D),D.enable(!1,!1),be&&be(D),i&&i.add&&!He){var se=D.update;D.update=function(){D.update=se,gt.cache++,Be||te||D.refresh()},je.delayedCall(.01,D.update),He=.01,Be=te=0}else D.refresh();f&&RE()},r.register=function(n){return fa||(je=n||Yx(),qx()&&window.document&&r.enable(),fa=jl),fa},r.defaults=function(n){if(n)for(var i in n)df[i]=n[i];return df},r.disable=function(n,i){jl=0,_t.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(xt,"wheel",ua),vn(Nt,"scroll",ua),clearInterval(lf),vn(Nt,"touchcancel",mr),vn(Dt,"touchstart",mr),uf(vn,Nt,"pointerdown,touchstart,mousedown",Rx),uf(vn,Nt,"pointerup,touchend,mouseup",Px),bf.kill(),hf(vn);for(var s=0;s<gt.length;s+=3)ff(vn,gt[s],gt[s+1]),ff(vn,gt[s],gt[s+2])},r.enable=function(){if(xt=window,Nt=document,wi=Nt.documentElement,Dt=Nt.body,je){if(lc=je.utils.toArray,nc=je.utils.clamp,Sm=je.core.context||mr,pm=je.core.suppressOverwrites||mr,Cm=xt.history.scrollRestoration||"auto",Tm=xt.pageYOffset||0,je.core.globals("ScrollTrigger",r),Dt){jl=1,pa=document.createElement("div"),pa.style.height="100vh",pa.style.position="absolute",iv(),SE(),rn.register(je),r.isTouch=rn.isTouch,Ms=rn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Mm=rn.isTouch===1,yn(xt,"wheel",ua),Am=[xt,Nt,wi,Dt],je.matchMedia?(r.matchMedia=function(h){var d=je.matchMedia(),u;for(u in h)d.add(u,h[u]);return d},je.addEventListener("matchMediaInit",function(){tv(),Nm()}),je.addEventListener("matchMediaRevert",function(){return ev()}),je.addEventListener("matchMedia",function(){ro(0,1),ho("matchMedia")}),je.matchMedia().add("(orientation: portrait)",function(){return _m(),_m})):console.warn("Requires GSAP 3.11.0 or later"),_m(),yn(Nt,"scroll",ua);var n=Dt.hasAttribute("style"),i=Dt.style,s=i.borderTopStyle,o=je.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=zr(Dt),an.m=Math.round(a.top+an.sc())||0,Un.m=Math.round(a.left+Un.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Dt.setAttribute("style",""),Dt.removeAttribute("style")),lf=setInterval(Dx,250),je.delayedCall(.5,function(){return cf=0}),yn(Nt,"touchcancel",mr),yn(Dt,"touchstart",mr),uf(yn,Nt,"pointerdown,touchstart,mousedown",Rx),uf(yn,Nt,"pointerup,touchend,mouseup",Px),ym=je.utils.checkPrefix("transform"),Mf.push(ym),fa=Bn(),bf=je.delayedCall(.2,ro).pause(),da=[Nt,"visibilitychange",function(){var h=xt.innerWidth,d=xt.innerHeight;Nt.hidden?(Tx=h,Ex=d):(Tx!==h||Ex!==d)&&tc()},Nt,"DOMContentLoaded",ro,xt,"load",ro,xt,"resize",tc],hf(yn),_t.forEach(function(h){return h.enable(0,1)}),l=0;l<gt.length;l+=3)ff(vn,gt[l],gt[l+1]),ff(vn,gt[l],gt[l+2])}else if(Nt){var c=function h(){r.enable(),Nt.removeEventListener("DOMContentLoaded",h)};Nt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(mm=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(lf)||(lf=i)&&setInterval(Dx,i),"ignoreMobileResize"in n&&(Mm=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(hf(vn)||hf(yn,n.autoRefreshEvents||"none"),Hx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=$n(n),o=gt.indexOf(s),a=lo(s);~o&&gt.splice(o,a?6:2),i&&(a?qi.unshift(xt,i,Dt,i,wi,i):qi.unshift(s,i))},r.clearMatchMedia=function(n){_t.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(bi(n)?$n(n):n).getBoundingClientRect(),a=o[s?so:oo]*i||0;return s?o.right-a>0&&o.left+a<xt.innerWidth:o.bottom-a>0&&o.top+a<xt.innerHeight},r.positionInViewport=function(n,i,s){bi(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[s?so:oo],l=i==null?a/2:i in Tf?Tf[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/xt.innerWidth:(o.top+l)/xt.innerHeight},r.killAll=function(n){if(_t.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=co.killAll||[];co={},i.forEach(function(s){return s()})}},r})();it.version="3.15.1";it.saveStyles=function(r){return r?lc(r).forEach(function(e){if(e&&e.style){var t=Si.indexOf(e);t>=0&&Si.splice(t,5),Si.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),je.core.getCache(e),Sm())}}):Si};it.revert=function(r,e){return Nm(!r,e)};it.create=function(r,e){return new it(r,e)};it.refresh=function(r){return r?tc(!0):(fa||it.register())&&ro(!0)};it.update=function(r){return++gt.cache&&kr(r===!0?2:0)};it.clearScrollMemory=nv;it.maxScroll=function(r,e){return gr(r,e?Un:an)};it.getScrollFunc=function(r,e){return Or($n(r),e?Un:an)};it.getById=function(r){return wm[r]};it.getAll=function(){return _t.filter(function(r){return r.vars.id!=="ScrollSmoother"})};it.isScrolling=function(){return!!Fi};it.snapDirectional=Dm;it.addEventListener=function(r,e){var t=co[r]||(co[r]=[]);~t.indexOf(e)||t.push(e)};it.removeEventListener=function(r,e){var t=co[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};it.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,h){var d=[],u=[],f=je.delayedCall(i,function(){h(d,u),d=[],u=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),u.push(p),s<=d.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&zn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return zn(s)&&(s=s(),yn(it,"refresh",function(){return s=e.batchMax()})),lc(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(it.create(c))}),t};var zx=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},vm=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(rn.isTouch?" pinch-zoom":""):"none",e===wi&&r(Dt,t)},_f={auto:1,scroll:1},NE=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||je.core.getCache(s),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Dt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(_f[(l=Ni(s)).overflowY]||_f[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!lo(s)&&(_f[(l=Ni(s)).overflowY]||_f[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},sv=function(e,t,n,i){return rn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&NE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&yn(Nt,rn.eventTypes[0],Gx,!1,!0)},onDisable:function(){return vn(Nt,rn.eventTypes[0],Gx,!0)}})},FE=/(input|label|select|textarea)/i,kx,Gx=function(e){var t=FE.test(e.target.tagName);(t||kx)&&(e._gsapAllow=!0,kx=t)},UE=function(e){io(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=$n(e.target)||wi,h=je.core.globals().ScrollSmoother,d=h&&h.get(),u=Ms&&(e.content&&$n(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Or(c,an),p=Or(c,Un),x=1,m=(rn.isTouch&&xt.visualViewport?xt.visualViewport.scale*xt.visualViewport.width:xt.outerWidth)/xt.innerWidth,_=0,M=zn(i)?function(){return i(a)}:function(){return i||2.8},S,v,E=sv(c,e.type,!0,s),b=function(){return v=!1},g=mr,y=mr,A=function(){l=gr(c,an),y=nc(Ms?1:0,l),n&&(g=nc(0,gr(c,Un))),S=ao},w=function(){u._gsap.y=Ql(parseFloat(u._gsap.y)+f.offset)+"px",u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(u._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},L=function(){if(v){requestAnimationFrame(b);var Y=Ql(a.deltaY/2),q=y(f.v-Y);if(u&&q!==f.v+f.offset){f.offset=q-f.v;var D=Ql((parseFloat(u&&u._gsap.y)||0)-f.offset);u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",u._gsap.y=D+"px",f.cacheID=gt.cache,kr()}return!0}f.offset&&w(),v=!0},R,N,F,B,X=function(){A(),R.isActive()&&R.vars.scrollY>l&&(f()>l?R.progress(1)&&f(l):R.resetTo("scrollY",l))};return u&&je.set(u,{y:"+=0"}),e.ignoreCheck=function(O){return Ms&&O.type==="touchmove"&&L(O)||x>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){v=!1;var O=x;x=Ql((xt.visualViewport&&xt.visualViewport.scale||1)/m),R.pause(),O!==x&&vm(c,x>1.01?!0:n?!1:"x"),N=p(),F=f(),A(),S=ao},e.onRelease=e.onGestureStart=function(O,Y){if(f.offset&&w(),!Y)B.restart(!0);else{gt.cache++;var q=M(),D,de;n&&(D=p(),de=D+q*.05*-O.velocityX/.227,q*=zx(p,D,de,gr(c,Un)),R.vars.scrollX=g(de)),D=f(),de=D+q*.05*-O.velocityY/.227,q*=zx(f,D,de,gr(c,an)),R.vars.scrollY=y(de),R.invalidate().duration(q).play(.01),(Ms&&R.vars.scrollY>=l||D>=l-1)&&je.to({},{onUpdate:X,duration:q})}o&&o(O)},e.onWheel=function(){R._ts&&R.pause(),Bn()-_>1e3&&(S=0,_=Bn())},e.onChange=function(O,Y,q,D,de){if(ao!==S&&A(),Y&&n&&p(g(D[2]===Y?N+(O.startX-O.x):p()+Y-D[1])),q){f.offset&&w();var Ae=de[2]===q,Ze=Ae?F+O.startY-O.y:f()+q-de[1],K=y(Ze);Ae&&Ze!==K&&(F+=K-Ze),f(K)}(q||Y)&&kr()},e.onEnable=function(){vm(c,n?!1:"x"),it.addEventListener("refresh",X),yn(xt,"resize",X),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),E.enable()},e.onDisable=function(){vm(c,!0),vn(xt,"resize",X),it.removeEventListener("refresh",X),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new rn(e),a.iOS=Ms,Ms&&!f()&&f(1),Ms&&je.ticker.add(mr),B=a._dc,R=je.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:rv(f,f(),function(){return R.pause()})},onUpdate:kr,onComplete:B.vars.onComplete}),a};it.sort=function(r){if(zn(r))return _t.sort(r);var e=xt.pageYOffset||0;return it.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+xt.innerHeight}),_t.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};it.observe=function(r){return new rn(r)};it.normalizeScroll=function(r){if(typeof r>"u")return Kn;if(r===!0&&Kn)return Kn.enable();if(r===!1){Kn&&Kn.kill(),Kn=r;return}var e=r instanceof rn?r:UE(r);return Kn&&Kn.target===e.target&&Kn.kill(),lo(e.target)&&(Kn=e),e};it.core={_getVelocityProp:af,_inputObserver:sv,_scrollers:gt,_proxies:qi,bridge:{ss:function(){Fi||ho("scrollStart"),Fi=Bn()},ref:function(){return On}}};Yx()&&je.registerPlugin(it);mn.registerPlugin(it);var fo=document.documentElement,km=matchMedia("(prefers-reduced-motion: reduce)"),uo=matchMedia("(max-width: 760px)"),OE=matchMedia("(hover: hover) and (pointer: fine)"),Af=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),cn=Math.PI*2,_a=(r,e,t)=>r+(e-r)*t,Gr=new Xt(41,1,.1,40);Gr.position.set(0,0,5.25);Gr.updateMatrixWorld();var ov=new Pt,Fm=new di,xa=new z,av=new z,Um=new z,lv=new z,cv=new z,BE=new z(-.35,.7,.85).normalize(),zE={dark:["#8df9ef","#8ea9ff","#ab9af9"],light:["#127b8d","#315ab0","#6946ab"]};function _r(){let r=[],e=[],t=[],n=(l,c,h,d=0,u=1)=>(r.push({v:new z(l,c,h),c:d,size:u}),r.length-1),i=(l,c,h=0,d=1)=>e.push([l,c,h,d]),s=(l,c,h=0,d=!1,u=.5)=>{let f=r.length;for(let p=0;p<c;p++){let x=l(p/(d?c:c-1),p);n(...x,h,u),p&&i(f+p-1,f+p,h,.9)}return d&&i(f+c-1,f,h,.9),Array.from({length:c},(p,x)=>f+x)},o=(l,c=0,h=0,d=[0,0,0],u=44)=>s(f=>{let p=l*Math.cos(cn*f),x=l*Math.sin(cn*f);return(c===0?[p,x,0]:c===1?[p,0,x]:[0,p,x]).map((_,M)=>_+d[M])},u,h,!0,.04);function a(l,c,h,d,u,f,p=0){let x=[];for(let m=0;m<8;m++)x.push(n(l+(m&1?1:-1)*d/2,c+(m&2?1:-1)*u/2,h+(m&4?1:-1)*f/2,p,.7));for(let m=0;m<8;m++)for(let _ of[1,2,4])m&_||i(x[m],x[m|_],p,1.1);for(let m of[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])t.push([m.map(_=>x[_]),p]);return x}return{points:r,edges:e,faces:t,add:n,edge:i,path:s,ring:o,box:a}}var kE={projects(){let r=_r();return r.box(0,0,0,1.12,1.12,1.12,0),r.box(-.95,.35,-.4,.49,.49,.49,1),r.box(.95,-.35,.4,.49,.49,.49,2),r.ring(1.34,1,1),r.ring(1.41,0,0),r},about(){let r=_r();return r.ring(1.15,0,0),r.ring(1.15,1,1),r.ring(1.15,2,2),r.box(0,0,0,.42,.42,.42,0),r.add(0,0,0,0,2.3),r},publications(){let r=_r(),e=(i,s)=>r.path(o=>[Math.cos(o*cn*1.65+i)*.75,(o-.5)*2.6,Math.sin(o*cn*1.65+i)*.75],38,s,!1,.4),t=e(0,0),n=e(Math.PI,1);for(let i=0;i<t.length;i+=2)r.edge(t[i],n[i],2,1.35),r.points[t[i]].size=1.2,r.points[n[i]].size=1.2;return r.ring(1.12,1,0,[0,-1.41,0],50),r.ring(1.12,1,1,[0,1.41,0],50),r},casestudies(){let r=_r(),e=[];for(let t=0;t<25;t++){let n=1-2*t/24,i=Math.sqrt(Math.max(0,1-n*n)),s=t*2.39996;e.push(r.add(Math.cos(s)*i*1.18,n*1.18,Math.sin(s)*i*1.18,t%3,1.25))}for(let t=0;t<e.length;t++){let n=r.points[t].v,i=r.points.map((s,o)=>[o,s.v.distanceToSquared(n)]).filter(s=>s[0]!==t).sort((s,o)=>s[1]-o[1]).slice(0,3);for(let[s]of i)t<s&&r.edge(t,s,(t+s)%3,.65)}return r},experience(){let r=_r();return[-.88,-.3,.3,.88].forEach((e,t)=>{let n=.65+t*.46;r.box(e,n/2-1,0,.34,n,.48,t%3)}),r.path(e=>[(e-.5)*2.36,-.95+e*2.12,-.42],7,0,!1,1.1),r.ring(1.37,1,1,[0,-1.02,0]),r},skills(){let r=_r(),e=.94,t=.37,n=36,i=10;for(let s=0;s<n;s++)for(let o=0;o<i;o++){let a=cn*s/n,l=cn*o/i;r.add((e+t*Math.cos(l))*Math.cos(a),(e+t*Math.cos(l))*Math.sin(a),t*Math.sin(l),s%10<5?0:1,.12)}for(let s=0;s<n;s++)for(let o=0;o<i;o++){let a=s*i+o;r.edge(a,(s+1)%n*i+o,0,.58),s%2===0&&r.edge(a,s*i+(o+1)%i,1,.9),s%3===0&&o%2===0&&r.faces.push([[a,(s+1)%n*i+o,(s+1)%n*i+(o+1)%i,s*i+(o+1)%i],1])}return r.ring(1.37,1,2),r},education(){let r=_r();return[-.65,0,.65].forEach((e,t)=>{r.box(0,e,0,1.6,.15,.94,t%3),r.path(n=>[(n-.5)*1.25,e+.1,.48],5,0,!1,.25)}),r.ring(1.28,1,1,[0,-.97,0]),r},certs(){let r=_r();r.ring(.95,0,0),r.ring(1.14,0,1),r.ring(1.14,0,2,[0,0,-.14]);let e=r.add(-.53,.02,0,0,1.3),t=r.add(-.12,-.36,0,0,1.5),n=r.add(.59,.43,0,0,1.3);r.edge(e,t,0,2.4),r.edge(t,n,0,2.4);for(let i=0;i<12;i++){let s=i*cn/12,o=r.add(Math.cos(s)*.98,Math.sin(s)*.98,0,1,.3),a=r.add(Math.cos(s)*1.14,Math.sin(s)*1.14,0,1,.4);r.edge(o,a,1,1)}return r},journey(){let r=_r();r.path(e=>[Math.cos(cn*e*1.35)*.75,(e-.5)*2.5,Math.sin(cn*e*1.35)*.75],49,0,!1,.3);for(let e=0;e<5;e++){let t=e/4,n=cn*t*1.35;r.add(Math.cos(n)*.75,(t-.5)*2.5,Math.sin(n)*.75,1,2),r.ring(.92,1,2,[0,(t-.5)*2.5,0],28)}return r},contact(){let r=_r();for(let e=-2;e<=2;e++){let t=e*Math.PI/6;r.ring(1.07*Math.cos(t),1,0,[0,1.07*Math.sin(t),0],32)}for(let e=0;e<6;e++){let t=e*cn/6;r.path(n=>[Math.sin(n*cn)*Math.cos(t)*1.07,Math.cos(n*cn)*1.07,Math.sin(n*cn)*Math.sin(t)*1.07],32,1,!0,.07)}return r.ring(1.4,0,2),r}},li=[];function GE(r,e,t){if(r==="projects"){let s=e.querySelector(".gallery-heading"),o=s.querySelector("div");return o.classList.add("chapter-title"),s.classList.add("chapter-gallery"),s.insertBefore(t,s.querySelector(".secondary")),o}if(r==="about"){let s=e.querySelector(".sec"),o=document.createElement("div");return o.className="chapter-about",s.before(o),o.append(s,t),s.classList.add("chapter-title"),s}if(r==="contact"){let s=e.querySelector(".foot-intro"),o=s.querySelector("h3");return o.classList.add("chapter-title"),s.append(t),o}let n=e.querySelector(".sec"),i=document.createElement("div");return i.className="chapter-heading",n.before(i),i.append(n,t),n.classList.add("chapter-title"),n}for(let[r,e]of Object.entries(kE)){let t=document.getElementById(r);if(!t)continue;let n=document.createElement("div");n.className="chapter-visual",n.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="chapter-canvas",n.append(i);let s=GE(r,t,n),o=i.getContext("2d",{alpha:!0});if(!o){n.remove();continue}let a=e();li.push({id:r,panel:n,canvas:i,ctx:o,title:s,section:t,graph:a,visible:!1,started:!1,phase:0,x:0,y:0,w:1,h:1,dolly:0,pan:0,amount:{v:1},scroll:{entry:1,progress:0},tween:null}),t.classList.add("chapter-section")}fo.classList.add("chapter-fx");fo.dataset.chapterMotionEngine="threejs-gsap";fo.dataset.gsapVersion=mn.version;var hc=document.getElementById("intro"),Om=document.getElementById("particleMotion"),xr=()=>km.matches||Om?.dataset.playing==="false",Gm=0,Vm=0,ya=0,Cf=0,Bm=[],hv=null,uv=0,Hm=[...document.querySelectorAll(".fx-tilt:not(.portrait-area):not(.project-card),.about-copy,.cf")];Hm.forEach(r=>r.classList.add("chapter-depth-card"));var VE=r=>{let e=Number(r.section.dataset.cinemaHue),t=Number(r.section.dataset.cinemaSecondary),n=fo.dataset.theme==="dark";if(!Number.isFinite(e)||!Number.isFinite(t))return zE[n?"dark":"light"];let i=window.PortfolioThemes?.get();return[`hsl(${e} 95% ${n?76:35}%)`,`hsl(${t} 88% ${n?74:37}%)`,i?.reactor?n?i.reactor:i.reactorInk:`hsl(${(e+36)%360} 82% ${n?80:36}%)`]};function zm(r){let e=r.panel.getBoundingClientRect();r.w=Math.max(1,e.width),r.h=Math.max(1,e.height);let t=Math.min(devicePixelRatio||1,1.6);r.canvas.width=Math.round(r.w*t),r.canvas.height=Math.round(r.h*t),r.ctx.setTransform(t,0,0,t,0,0),uc(r,0)}function uc(r,e){let{ctx:t,w:n,h:i,graph:s}=r;if(n<=1||i<=1)return;let o=fo.dataset.theme==="dark",a=window.PortfolioThemes?.get()||{speed:1,glow:1},l=a.id?.startsWith("iron-armor"),c=l?o?["#8df4ff","#ffd17d","#f65446"]:["#087b91","#9d681a","#bf2835"]:VE(r),h=r.scroll.progress*cn*.68;if(xr())Fm.set(.27+r.y,r.phase*(r.id==="certs"?.32:.48)+r.x+.4+h,.12);else{r.phase+=e/1e3*a.speed;let y=r.panel.getBoundingClientRect(),A=Af((y.top+i/2-innerHeight/2)/innerHeight,-.85,.85),w=1-Af(Math.abs(A)*1.35),L=1-Math.exp(-e/230);r.dolly=_a(r.dolly,w,L),r.pan=_a(r.pan,A,L);let R=OE.matches&&!uo.matches?1:0;r.x=_a(r.x,Gm*R*.25,Math.min(e/160,1)),r.y=_a(r.y,Vm*R*.18,Math.min(e/160,1)),Fm.set(.27+r.y+A*.55+(.5-r.scroll.entry)*.35,r.phase*(r.id==="certs"?.32:.48)+r.x+.4+h,.12+Math.sin(r.phase*.44)*.14)}ov.makeRotationFromEuler(Fm);let d=xr()?0:r.dolly,u=xr()?0:r.pan;Gr.position.set(r.x*.65,u*.29+r.y*.3,5.85-.93*d),av.set(-r.x*.08,-u*.1,0),Gr.lookAt(av),Gr.fov=43-3.6*d,Gr.aspect=n/i,Gr.updateProjectionMatrix(),Gr.updateMatrixWorld(!0),r.panel.dataset.cameraDolly=(5.85-.93*d).toFixed(2);let f=(uo.matches?.98:1.22)*(.79+.21*r.amount.v)*(.86+.14*r.scroll.entry),p=s.points.map(({v:y,c:A,size:w})=>{xa.copy(y).multiplyScalar(f).applyMatrix4(ov);let L=xa.z,R=xa.clone();return xa.project(Gr),{x:(xa.x*.5+.5)*n,y:(-.5*xa.y+.5)*i+Math.sin(r.phase*.8)*i*.022,depth:L,c:A,size:w,world:R}}),x=uo.matches?7:10,m=1,_=1;for(let y of p)m=Math.max(m,Math.abs(y.x-n*.5)),_=Math.max(_,Math.abs(y.y-i*.5));let M=Math.min(1,Math.max(.2,(n*.5-x)/m),Math.max(.2,(i*.5-x)/_))*(.84+.15*d);for(let y of p)y.x=n*.5+(y.x-n*.5)*M,y.y=i*.5+(y.y-i*.5)*M;if(t.clearRect(0,0,n,i),l){let y=n*.5,A=i*.83,w=Math.min(n*.31,i*.43);t.save(),t.translate(y,A),t.scale(1,.23);for(let R=0;R<3;R++)t.beginPath(),t.arc(0,0,w*(.76+R*.19),0,cn),t.strokeStyle=c[R%3],t.globalAlpha=o?.42:.31,t.lineWidth=1.3,t.stroke();t.beginPath(),t.arc(0,0,w*1.12,r.phase*.8,r.phase*.8+1.45),t.strokeStyle=c[0],t.globalAlpha=.92,t.lineWidth=2,t.stroke(),t.restore(),t.globalAlpha=1;let L=t.createLinearGradient(0,i*.13,0,A);L.addColorStop(0,"transparent"),L.addColorStop(1,o?"#57e5ff1d":"#1b8ba716"),t.beginPath(),t.moveTo(y-w*.83,A),t.lineTo(y-w*.51,i*.1),t.lineTo(y+w*.51,i*.1),t.lineTo(y+w*.83,A),t.closePath(),t.fillStyle=L,t.fill()}let S=t.createRadialGradient(n*.5,i*.82,0,n*.5,i*.82,n*.34),v=window.PortfolioThemes?.effectColors(o)[0]||"53,222,240";S.addColorStop(0,"rgba("+v+","+(o?.29:.15)*a.glow+")"),S.addColorStop(1,"rgba(35,130,175,0)"),t.save(),t.translate(n*.5,i*.82),t.scale(1,.27),t.translate(-n*.5,-i*.82),t.fillStyle=S,t.fillRect(0,0,n,i*2),t.restore();let E=s.faces.map(([y,A])=>({ids:y,col:A,z:y.reduce((w,L)=>w+p[L].depth,0)/y.length})).sort((y,A)=>y.z-A.z);for(let{ids:y,col:A,z:w}of E){let L=p[y[0]];t.beginPath(),t.moveTo(L.x,L.y);for(let Y=1;Y<y.length;Y++){let q=p[y[Y]];t.lineTo(q.x,q.y)}t.closePath();let R=p[y[0]].world,N=p[y[1]].world,F=p[y[2]].world;lv.subVectors(N,R),cv.subVectors(F,R),Um.crossVectors(lv,cv).normalize();let B=Math.abs(Um.dot(BE)),X=Math.pow(1-Math.abs(Um.z),2),O=t.createLinearGradient(L.x,L.y,p[y[2]].x,p[y[2]].y);O.addColorStop(0,c[A]),O.addColorStop(1,o?"#071427":"#b2c9dc"),t.fillStyle=O,t.globalAlpha=(o?.055:.04)+B*.16+X*.11,t.fill()}let b=s.edges.map(y=>[y,(p[y[0]].depth+p[y[1]].depth)/2]).sort((y,A)=>y[1]-A[1]);t.lineCap="round",t.lineJoin="round";let g=(o?1:.92)*a.glow;for(let[[y,A,w,L],R]of b){let N=p[y],F=p[A],B=Af((R+1.5)/3);t.strokeStyle=c[w],t.beginPath(),t.moveTo(N.x,N.y),t.lineTo(F.x,F.y),o&&(t.globalAlpha=(.025+.05*B)*r.amount.v*a.glow,t.lineWidth=(7+B*7)*L,t.stroke(),t.globalAlpha=(.07+.12*B)*r.amount.v*a.glow,t.lineWidth=(2.8+B*3)*L,t.stroke()),t.globalAlpha=(.35+.65*B)*g*r.amount.v,t.lineWidth=(.75+B*1.65)*L,t.stroke(),o&&B>.64&&(t.strokeStyle="#e3faff",t.globalAlpha=(B-.6)*.69*r.amount.v,t.lineWidth=.55*L,t.stroke())}for(let y=0;y<s.edges.length;y+=Math.max(4,Math.floor(s.edges.length/12))){let[A,w,L]=s.edges[y],R=p[A],N=p[w],F=(r.phase*.48+y*.137)%1,B=_a(R.x,N.x,F),X=_a(R.y,N.y,F),O=uo.matches?1.3:2.1;t.fillStyle=c[L],t.globalAlpha=.17,t.beginPath(),t.arc(B,X,O*3.5,0,cn),t.fill(),t.globalAlpha=.95,t.beginPath(),t.arc(B,X,O,0,cn),t.fill()}for(let y of[...p].sort((A,w)=>A.depth-w.depth)){if(y.size<.15)continue;let A=Af((y.depth+1.5)/3);t.fillStyle=c[y.c],t.globalAlpha=(.32+.68*A)*r.amount.v;let w=(.75+A*1.04)*y.size;t.beginPath(),t.arc(y.x,y.y,w,0,cn),t.fill(),o&&y.size>=1.2&&(t.globalAlpha=.21*A*r.amount.v,t.beginPath(),t.arc(y.x,y.y,w*3.1,0,cn),t.fill())}if(t.globalAlpha=1,l){let y=i*.12+i*.62*(.5+.5*Math.sin(r.phase*1.5));t.beginPath(),t.moveTo(n*.17,y),t.lineTo(n*.83,y),t.strokeStyle=c[0],t.globalAlpha=o?.37:.24,t.lineWidth=.85,t.stroke(),t.globalAlpha=1;for(let A=0;A<8;A++){let w=A%2?n-8:8,L=12+Math.floor(A/2)*(i-24)/3;t.strokeStyle=c[A%4===0?1:0],t.globalAlpha=.4,t.beginPath(),t.moveTo(w,L),t.lineTo(w+(A%2?-6:6),L),t.stroke()}t.globalAlpha=1}}function Pf(){!ya&&!document.hidden&&!xr()&&li.some(r=>r.visible)&&(ya=requestAnimationFrame(HE))}function HE(r){if(ya=0,document.hidden||xr())return;let e=Cf?r-Cf:33;if(e>=30){Cf=r;for(let t of li)t.visible&&uc(t,Math.min(e,66))}Pf()}function fc(){ya&&cancelAnimationFrame(ya),ya=0,Cf=0;for(let r of li)xr()&&(r.tween&&(r.tween.kill(),r.tween=null),r.amount.v=1),(r.visible||km.matches)&&uc(r,0);Pf(),Wm()}function WE(r){if(!(r.started||xr())){r.started=!0,r.amount.v=.45;try{r.tween=mn.to(r.amount,{v:1,duration:1.05,ease:"power3.out",onComplete:()=>{r.tween=null}})}catch{r.amount.v=1}}}if("IntersectionObserver"in window){let r=new IntersectionObserver(e=>{for(let t of e){let n=li.find(i=>i.panel===t.target);n&&(n.visible=t.isIntersecting,n.visible&&(WE(n),uc(n,0)))}Pf()},{rootMargin:"100px",threshold:0});li.forEach(e=>r.observe(e.panel))}else li.forEach(r=>{r.visible=!0});if("ResizeObserver"in window){let r=new ResizeObserver(e=>{for(let t of e){let n=li.find(i=>i.panel===t.target);n&&zm(n)}});li.forEach(e=>r.observe(e.panel))}else addEventListener("resize",()=>li.forEach(zm),{passive:!0});li.forEach(zm);var Rf=[...document.querySelectorAll(".project-card")],fv=[...document.querySelectorAll("#education .ecard")],va=(r,e,t,n,i,s,o)=>{let a=mn.fromTo(r,e,{...t,ease:"none",immediateRender:!0,onUpdate:o,scrollTrigger:{trigger:n,start:i,end:s,scrub:uo.matches?.38:.72,invalidateOnRefresh:!0}});return Bm.push(a),a},bs=(r,e)=>{for(let[t,n]of Object.entries(e))r.style.setProperty(t,n)};function XE(){for(let r of Bm)r.scrollTrigger?.kill(),r.kill();Bm=[];for(let r of li)r.scroll.entry=1,r.scroll.progress=0,bs(r.title,{"--chapter-rise":"0px","--chapter-depth":"0px","--chapter-tilt":"0deg","--chapter-alpha":"1"}),r.section.style.setProperty("--chapter-progress","0");for(let r of Hm)bs(r,{"--flow-x":"0px","--flow-y":"0px","--flow-rotate":"0deg","--flow-scale":"1"});for(let r of Rf)bs(r,{"--gsap-project-shift":"0px","--gsap-project-scale":"1","--gsap-cover-parallax":"0px","--lens-cover-y":"0px"});for(let r of fv)r.style.removeProperty("--lens-cover-y");hc&&bs(hc,{"--hero-float":"0px","--hero-sink":"0px","--hero-depth":"0deg"})}function Wm(r=!1){let e=xr()?"paused":uo.matches?"compact":"desktop";if(!r&&e===hv||(hv=e,XE(),e==="paused"))return;let t=uo.matches?.52:1;for(let n of li)va(n.scroll,{entry:0},{entry:1},n.section,"top 98%","top 38%",()=>{let i=1-n.scroll.entry;bs(n.title,{"--chapter-rise":(i*64*t).toFixed(2)+"px","--chapter-depth":(-i*100*t).toFixed(2)+"px","--chapter-tilt":(i*15*t).toFixed(2)+"deg","--chapter-alpha":(1-i*.2).toFixed(3)})}),va(n.scroll,{progress:0},{progress:1},n.section,"top bottom","bottom top",()=>{n.section.style.setProperty("--chapter-progress",n.scroll.progress.toFixed(3))});Hm.forEach((n,i)=>{let s={p:1},o=i%2?1:-1;va(s,{p:0},{p:1},n,"top 104%","top 55%",()=>{let a=1-s.p;bs(n,{"--flow-x":(o*a*12*t).toFixed(2)+"px","--flow-y":(a*60*t).toFixed(2)+"px","--flow-rotate":(a*13*t).toFixed(2)+"deg","--flow-scale":(1-a*.065*t).toFixed(4)})})}),Rf.forEach(n=>{if(n.hidden)return;let i={p:1};va(i,{p:0},{p:1},n,"top 105%","top 53%",()=>{let s=1-i.p;bs(n,{"--gsap-project-shift":(s*22*t).toFixed(2)+"px","--gsap-project-scale":(1-s*.035*t).toFixed(4),"--gsap-cover-parallax":(-s*11*t).toFixed(2)+"px"})})});for(let n of[...Rf.filter(i=>!i.hidden),...fv]){let i={p:0},s=(n.classList.contains("ecard")?5:9)*t;va(i,{p:0},{p:1},n,"top bottom","bottom top",()=>{n.style.setProperty("--lens-cover-y",((.5-i.p)*2*s).toFixed(2)+"px")})}if(hc){let n={p:0};va(n,{p:0},{p:1},hc,"top top","bottom top",()=>{bs(hc,{"--hero-float":(-n.p*52*t).toFixed(2)+"px","--hero-sink":(n.p*38*t).toFixed(2)+"px","--hero-depth":(n.p*5*t).toFixed(2)+"deg"})})}it.refresh(),fo.dataset.scrollEngine="gsap-scrolltrigger"}function Ma(r=!1){clearTimeout(uv),uv=setTimeout(()=>{r?Wm(!0):xr()||it.refresh()},120)}addEventListener("resize",()=>{Wm(),Ma()},{passive:!0});document.addEventListener("change",r=>{r.target?.closest?.(".gallery-controls")&&Ma(!0)});document.addEventListener("input",r=>{r.target?.closest?.(".gallery-controls")&&Ma(!0)});document.addEventListener("toggle",()=>Ma(),!0);var qE=new MutationObserver(()=>Ma(!0));Rf.forEach(r=>qE.observe(r,{attributes:!0,attributeFilter:["hidden"]}));document.fonts?.ready.then(()=>Ma());addEventListener("pointermove",r=>{r.pointerType!=="touch"&&(Gm=(r.clientX/Math.max(innerWidth,1)-.5)*2,Vm=(r.clientY/Math.max(innerHeight,1)-.5)*2)},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>{Gm=Vm=0});document.addEventListener("visibilitychange",fc);km.addEventListener("change",fc);new MutationObserver(fc).observe(fo,{attributes:!0,attributeFilter:["data-theme"]});document.addEventListener("portfolio:theme-change",()=>queueMicrotask(()=>{for(let r of li)(r.visible||xr())&&uc(r,0);Pf()}));Om&&new MutationObserver(fc).observe(Om,{attributes:!0,attributeFilter:["data-playing"]});fc();var kn,mv,Vr,vr,ws,gv,Sa,If,_v=function(){return typeof window<"u"},xv=function(){return kn||_v()&&(kn=window.gsap)&&kn.registerPlugin&&kn},vv=function(e){return typeof e=="string"},dv=function(e){return typeof e=="function"},dc=function(e,t){var n=t==="x"?"Width":"Height",i="scroll"+n,s="client"+n;return e===Vr||e===vr||e===ws?Math.max(vr[i],ws[i])-(Vr["inner"+n]||vr[s]||ws[s]):e[i]-e["offset"+n]},pc=function(e,t){var n="scroll"+(t==="x"?"Left":"Top");return e===Vr&&(e.pageXOffset!=null?n="page"+t.toUpperCase()+"Offset":e=vr[n]!=null?vr:ws),function(){return e[n]}},YE=function(e,t,n,i){if(dv(e)&&(e=e(t,n,i)),typeof e!="object")return vv(e)&&e!=="max"&&e.charAt(1)!=="="?{x:e,y:e}:{y:e};if(e.nodeType)return{y:e,x:e};var s={},o;for(o in e)s[o]=o!=="onAutoKill"&&dv(e[o])?e[o](t,n,i):e[o];return s},yv=function(e,t){if(e=gv(e)[0],!e||!e.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var n=e.getBoundingClientRect(),i=!t||t===Vr||t===ws,s=i?{top:vr.clientTop-(Vr.pageYOffset||vr.scrollTop||ws.scrollTop||0),left:vr.clientLeft-(Vr.pageXOffset||vr.scrollLeft||ws.scrollLeft||0)}:t.getBoundingClientRect(),o={x:n.left-s.left,y:n.top-s.top};return!i&&t&&(o.x+=pc(t,"x")(),o.y+=pc(t,"y")()),o},pv=function(e,t,n,i,s){return!isNaN(e)&&typeof e!="object"?parseFloat(e)-s:vv(e)&&e.charAt(1)==="="?parseFloat(e.substr(2))*(e.charAt(0)==="-"?-1:1)+i-s:e==="max"?dc(t,n)-s:Math.min(dc(t,n),yv(e,t)[n]-s)},Xm=function(){kn=xv(),_v()&&kn&&typeof document<"u"&&document.body&&(Vr=window,ws=document.body,vr=document.documentElement,gv=kn.utils.toArray,kn.config({autoKillThreshold:7}),Sa=kn.config(),mv=1)},po={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(e){kn=e,Xm()},init:function(e,t,n,i,s){mv||Xm();var o=this,a=kn.getProperty(e,"scrollSnapType");o.isWin=e===Vr,o.target=e,o.tween=n,t=YE(t,i,e,s),o.vars=t,o.autoKill=!!("autoKill"in t?t:Sa).autoKill,o.getX=pc(e,"x"),o.getY=pc(e,"y"),o.x=o.xPrev=o.getX(),o.y=o.yPrev=o.getY(),If||(If=kn.core.globals().ScrollTrigger),kn.getProperty(e,"scrollBehavior")==="smooth"&&kn.set(e,{scrollBehavior:"auto"}),a&&a!=="none"&&(o.snap=1,o.snapInline=e.style.scrollSnapType,e.style.scrollSnapType="none"),t.x!=null?(o.add(o,"x",o.x,pv(t.x,e,"x",o.x,t.offsetX||0),i,s),o._props.push("scrollTo_x")):o.skipX=1,t.y!=null?(o.add(o,"y",o.y,pv(t.y,e,"y",o.y,t.offsetY||0),i,s),o._props.push("scrollTo_y")):o.skipY=1},render:function(e,t){for(var n=t._pt,i=t.target,s=t.tween,o=t.autoKill,a=t.xPrev,l=t.yPrev,c=t.isWin,h=t.snap,d=t.snapInline,u,f,p,x,m;n;)n.r(e,n.d),n=n._next;u=c||!t.skipX?t.getX():a,f=c||!t.skipY?t.getY():l,p=f-l,x=u-a,m=Sa.autoKillThreshold,t.x<0&&(t.x=0),t.y<0&&(t.y=0),o&&(!t.skipX&&(x>m||x<-m)&&u<dc(i,"x")&&(t.skipX=1),!t.skipY&&(p>m||p<-m)&&f<dc(i,"y")&&(t.skipY=1),t.skipX&&t.skipY&&(s.kill(),t.vars.onAutoKill&&t.vars.onAutoKill.apply(s,t.vars.onAutoKillParams||[]))),c?Vr.scrollTo(t.skipX?u:t.x,t.skipY?f:t.y):(t.skipY||(i.scrollTop=t.y),t.skipX||(i.scrollLeft=t.x)),h&&(e===1||e===0)&&(f=i.scrollTop,u=i.scrollLeft,d?i.style.scrollSnapType=d:i.style.removeProperty("scroll-snap-type"),i.scrollTop=f+1,i.scrollLeft=u+1,i.scrollTop=f,i.scrollLeft=u),t.xPrev=t.x,t.yPrev=t.y,If&&If.update()},kill:function(e){var t=e==="scrollTo",n=this._props.indexOf(e);return(t||e==="scrollTo_x")&&(this.skipX=1),(t||e==="scrollTo_y")&&(this.skipY=1),n>-1&&this._props.splice(n,1),!this._props.length}};po.max=dc;po.getOffset=yv;po.buildGetter=pc;po.config=function(r){Sa||Xm()||(Sa=kn.config());for(var e in r)Sa[e]=r[e]};xv()&&kn.registerPlugin(po);mn.registerPlugin(it,po);var _n=document.documentElement,Lv=matchMedia("(prefers-reduced-motion: reduce)"),Pa=matchMedia("(max-width: 760px)"),ZE=matchMedia("(hover: hover) and (pointer: fine)"),Zm=document.getElementById("particleMotion"),Es=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Hr=(r,e,t)=>r+(e-r)*t,Mv=r=>(r=Es(r),r*r*(3-2*r)),Of=(r,e,t)=>r+((e-r+540)%360-180)*t,Ts=Math.PI*2,xc=window.PortfolioThemes,go=()=>xc?.get()||{id:"cyber-ai",h:183,s:229,speed:1,glow:1,star:1,forms:0},Zi=[{id:"intro",h:183,s:229,form:0},{id:"projects",h:211,s:267,form:1},{id:"about",h:164,s:203,form:2},{id:"publications",h:274,s:205,form:3},{id:"casestudies",h:318,s:259,form:2},{id:"experience",h:216,s:187,form:1},{id:"skills",h:158,s:200,form:4},{id:"education",h:39,s:204,form:0},{id:"certs",h:47,s:279,form:4},{id:"journey",h:293,s:207,form:3},{id:"contact",h:185,s:255,form:2}].map(r=>({...r,baseH:r.h,baseS:r.s,baseForm:r.form,el:document.getElementById(r.id)})).filter(r=>r.el);for(let r of Zi)r.h=xc?.mapHue(r.baseH,!1)??r.baseH,r.s=xc?.mapHue(r.baseS,!0)??r.baseS,r.form=(r.baseForm+go().forms)%5;for(let r of Zi)if(r.el.dataset.cinemaHue=String(r.h),r.el.dataset.cinemaSecondary=String(r.s),r.el.style.setProperty("--chapter-hue",r.h),r.el.style.setProperty("--chapter-secondary",r.s),r.id!=="intro"){r.el.classList.add("cinema-chapter");let e=r.el.querySelector(".chapter-heading,.chapter-gallery,.chapter-about,.foot-intro");e&&e.classList.add("cinema-header")}_n.classList.add("cinematic-enabled");_n.dataset.cinematicEngine="gsap-scrolltrigger-three";_n.dataset.navigationEngine="gsap-scrollto";_n.dataset.cameraEngine="three-dolly-parallax";var Bt={travel:0,h:go().h,s:go().s,previous:0,next:0,blend:0,warp:0},hn=[],Jm="",Ea=0,Uf=0,Wr=0,Ta=null,Sv=null,qm=null,$m=new WeakMap,Aa=0,Ca=0,jm=0,Qm=0,Lf=0,Df=0,Ti=()=>Lv.matches||Zm?.dataset.playing==="false",Ia=document.createElement("canvas");Ia.className="cinema-neural-field";Ia.setAttribute("aria-hidden","true");var eg=document.createElement("div");eg.className="cinema-atmosphere";eg.setAttribute("aria-hidden","true");document.body.prepend(eg,Ia);var pt=Ia.getContext("2d",{alpha:!0}),Yi=new Xt(48,1,.1,50);Yi.position.set(0,0,7.7);Yi.updateMatrixWorld();var bv=new Pt,wv=new di,mo=new z,Tv=new z,Ev=new z,Av=new z,Ra=0,Km=0,mc=7.7,Nf=48,ba=0,wa=0,gc=(()=>{let r=29103;return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)})(),Cv=Array.from({length:88},()=>({x:(gc()-.5)*15,y:(gc()-.5)*11,z:-6+gc()*9,phase:gc()*Ts,r:.35+gc()*1.5})),Ym=new z,_c=new Map;function Rv(r,e){let t=Math.round(r/12)*12,n=t+":"+e;if(_c.has(n))return _c.get(n);_c.size>65&&_c.clear();let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");if(!s)return i;let o=s.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"hsla("+t+",98%,88%,.92)"),o.addColorStop(.12,"hsla("+t+",98%,"+(e?70:42)+"%,.58)"),o.addColorStop(.35,"hsla("+t+",91%,"+(e?65:44)+"%,.22)"),o.addColorStop(.65,"hsla("+t+",88%,55%,.07)"),o.addColorStop(1,"hsla("+t+",88%,55%,0)"),s.fillStyle=o,s.fillRect(0,0,64,64),_c.set(n,i),i}var Dv=0,Pv="",Ff=null;function JE(r){Ff?.kill(),Ff=null;let e=go(),t=Zi.map(o=>({h:o.h,s:o.s,form:o.form})),n=Zi.map(o=>({h:xc.mapHue(o.baseH,!1,e),s:xc.mapHue(o.baseS,!0,e),form:(o.baseForm+e.forms)%5})),i={p:0};function s(o){for(let a=0;a<Zi.length;a++){let l=Zi[a];l.h=Of(t[a].h,n[a].h,o),l.s=Of(t[a].s,n[a].s,o),o>=.5&&(l.form=n[a].form),l.el.dataset.cinemaHue=l.h.toFixed(2),l.el.dataset.cinemaSecondary=l.s.toFixed(2),l.el.style.setProperty("--chapter-hue",l.h.toFixed(2)),l.el.style.setProperty("--chapter-secondary",l.s.toFixed(2)),hn[a]&&Object.assign(hn[a],{h:l.h,s:l.s,form:l.form})}Jm="",La(),_o(0)}r.detail?.motion&&!Ti()?Ff=mn.to(i,{p:1,duration:.65,ease:"power2.inOut",onUpdate:()=>s(i.p),onComplete:()=>{s(1),Ff=null}}):s(1)}function vc(){hn=Zi.map(r=>{let e=r.el.getBoundingClientRect();return{...r,top:e.top+scrollY,height:r.el.offsetHeight,header:r.el.querySelector(".cinema-header")}})}function La(){if(!hn.length)return;let r=Bt.travel*Math.max(1,it.maxScroll(window)),e=r+innerHeight*.47,t=0,n=0,i=0;for(let u=1;u<hn.length;u++){let f=hn[u],p=Math.min(innerHeight*.54,Math.max(innerHeight*.32,f.height*.28));if(e>=f.top+p){t=u,n=u;continue}if(e>f.top-p){t=u-1,n=u,i=Mv((e-(f.top-p))/(2*p));break}n=t;break}let s=hn.at(-1);e>=s.top+innerHeight*.3&&(t=n=hn.length-1,i=0),Bt.previous=t,Bt.next=n,Bt.blend=i,Bt.warp=t===n?0:Math.sin(Math.PI*i),Bt.h=Of(hn[t].h,hn[n].h,i),Bt.s=Of(hn[t].s,hn[n].s,i);let o=[Math.round(Bt.h*2)/2,Math.round(Bt.s*2)/2,Math.round(Bt.warp*50)/50].join(",");o!==Jm&&(Jm=o,_n.style.setProperty("--cinema-hue",Bt.h.toFixed(2)),_n.style.setProperty("--cinema-secondary",Bt.s.toFixed(2)),_n.style.setProperty("--cinema-warp",Bt.warp.toFixed(3)),_n.dataset.cinematicChapter=hn[i>.5?n:t].id),Dv=Bt.travel;let a=hn[i>.5?n:t],l=hn[hn.indexOf(a)+1],c=Math.max(innerHeight*.9,l?l.top-a.top:a.height);Ra=Es((e-a.top)/c),Km=(e-a.top)/Math.max(innerHeight,1);let h=Ti()?0:Math.sin(Math.PI*Ra),d=[Math.round(h*100),Math.round(Bt.warp*100),Math.round(Km*50)].join(":");d!==Pv&&(Pv=d,_n.style.setProperty("--lens-focus",h.toFixed(3)),_n.style.setProperty("--lens-warp",Ti()?"0":Bt.warp.toFixed(3)),_n.style.setProperty("--lens-pan",((Ti()?0:Math.sin(Ra*Ts))*22).toFixed(1)+"px"));for(let u of hn){let f=Es((u.top-r-innerHeight*.39)/Math.max(innerHeight,1),-1.5,1.5),p=Ti()?0:f*(Pa.matches?.5:go().id==="studio-lilac-light"?1.3:1),x=Math.round(p*55);u.el.dataset.lensOffset!==String(x)&&(u.el.dataset.lensOffset=String(x),u.el.style.setProperty("--lens-panel-y",(p*25).toFixed(1)+"px"),u.el.style.setProperty("--lens-panel-x",(p*-12).toFixed(1)+"px"),u.el.style.setProperty("--lens-glow",String(Math.max(0,1-Math.abs(p)))))}if(!Ti()){let u=Pa.matches?.5:go().id==="studio-lilac-light"?1.23:1;for(let f of hn){let p=f.header;if(!p)continue;let x=Es((Math.max(r,scrollY)+innerHeight*.98-f.top)/(innerHeight*.62)),m=Mv(x),_=1-m,M=Math.round(m*1e3);$m.get(p)!==M&&($m.set(p,M),p.style.setProperty("--cinema-lift",(_*26*u).toFixed(2)+"px"),p.style.setProperty("--cinema-tilt",(_*19*u).toFixed(2)+"deg"),p.style.setProperty("--cinema-yaw",((Zi.indexOf(Zi.find(S=>S.id===f.id))%2?1:-1)*_*7*u).toFixed(2)+"deg"),p.style.setProperty("--cinema-scale",(1-_*.08*u).toFixed(4)),p.style.setProperty("--cinema-opacity",(1-_*.24).toFixed(3)),p.style.setProperty("--cinema-sweep",(-100+m*200).toFixed(1)+"%"),p.style.setProperty("--cinema-sweep-alpha",(Math.sin(m*Math.PI)*.48).toFixed(3)))}}}function Nv(){if(!pt)return;Aa=document.documentElement.clientWidth||innerWidth,Ca=innerHeight;let r=Math.min(devicePixelRatio||1,Pa.matches?1:1.35);Ia.width=Math.max(1,Math.round(Aa*r)),Ia.height=Math.max(1,Math.round(Ca*r)),pt.setTransform(r,0,0,r,0,0),Yi.aspect=Aa/Math.max(Ca,1),Yi.updateProjectionMatrix(),_o(0)}function Iv(r,e,t,n){let i=Ts*e,s=t*.35,o=t%2?-1:1;if(r===0){let l=1.98+.18*t+.19*Math.sin(i*3+s);return n.set(l*Math.cos(i),l*.72*Math.sin(i),.7*Math.sin(i*2+s)+.12*t)}if(r===1)return n.set((e-.5)*6.4,.92*Math.sin(i*1.55+s)+t*.18,1.06*Math.cos(i*1.55+s));if(r===2){let l=.45+1.95*e+.09*t,c=i*2.35+s;return n.set(l*Math.cos(c),l*.74*Math.sin(c),-1.45+3*e+t*.12)}if(r===3){let l=i*2+s;return n.set(1.1*Math.cos(l)+.1*t,(e-.5)*4.4,1.1*Math.sin(l)+t*.12)}let a=1.62+.35*Math.cos(i*3+s);return n.set((a+.1*t)*Math.cos(i),(a+.1*t)*Math.sin(i)*.68,.72*Math.sin(i*3+s)*o)}function _o(r){if(!pt||!Aa||!Ca)return;let e=go();Ti()||(Wr+=r*.001*e.speed,Lf=Hr(Lf,jm,1-Math.exp(-r/220)),Df=Hr(Df,Qm,1-Math.exp(-r/220)));let t=_n.dataset.theme==="dark",n=Pa.matches,i=Aa,s=Ca,o=hn[Bt.previous]||Zi[0],a=hn[Bt.next]||o;if(!o||!a)return;pt.clearRect(0,0,i,s);let l=Ti(),c=l?0:Math.sin(Ra*Math.PI),h=l?0:Bt.warp,d=n?.65:e.id==="studio-lilac-light"?1.17:1,u=1-Math.exp(-Math.max(r,1)/180),f=7.9-(1.12*c+.85*h)*d;if(mc=Hr(mc,l?7.9:f,u),Nf=Hr(Nf,l?48:48-5.2*c*d+2.1*h,u),ba=Hr(ba,l?0:(Lf*.28+Math.sin(Ra*Ts)*.36)*d,u),wa=Hr(wa,l?0:(-Df*.2+Math.cos(Ra*Ts)*.24)*d,u),l&&(mc=7.9,Nf=48,ba=wa=0),Yi.position.set(ba,wa,mc),Av.set(-ba*.13,-wa*.13,0),Yi.lookAt(Av),Yi.fov=Nf,Yi.updateProjectionMatrix(),Yi.updateMatrixWorld(!0),l)_n.dataset.cameraZoom="7.90";else{let A=mc.toFixed(2);_n.dataset.cameraZoom!==A&&(_n.dataset.cameraZoom=A)}wv.set(.23+Df*.21+Math.sin(Wr*.13)*.14,.18+Dv*1.85+Wr*.085+Lf*.23,-.19+Math.sin(Wr*.17)*.1),bv.makeRotationFromEuler(wv);let p=n?3:5,x=n?60:100,m=i*.67,_=s*(n?.5:.54),M=Math.min(i/2.1,s*.78),S=n?.79:1,v=[Rv(Bt.h,t),Rv(Bt.s,t)];for(let A=0;A<(n?40:Cv.length);A++){let w=Cv[A],L=w.z;Ym.set(w.x+.12*Math.sin(Wr*.15+w.phase),w.y+.13*Math.cos(Wr*.13+w.phase)-Km*.08,L).project(Yi);let R=i*(Ym.x+1)/2,N=s*(1-Ym.y)/2;if(R<-35||R>i+35||N<-35||N>s+35)continue;let F=Es((L+1)/4),B=Math.abs(L)*.55,X=(4+w.r*4+B*2+F*13)*(1+h*.28)*e.star,O=.68+.32*Math.sin(w.phase+Wr*.45);pt.globalAlpha=(t?.26:.14)*O*(.7+F*.45),pt.drawImage(v[A%2],R-X/2,N-X/2,X,X),L<-.7&&(pt.fillStyle=t?"#e0f9ff":"#497195",pt.globalAlpha=.3*O,pt.beginPath(),pt.arc(R,N,.5+w.r*.35,0,Ts),pt.fill())}let E=[],b=[];for(let A=0;A<p;A++){let w=[];for(let R=0;R<=x;R++){let N=R/x;Iv(o.form,N,A,Tv),Iv(a.form,N,A,Ev),mo.copy(Tv).lerp(Ev,Bt.blend),mo.y+=Math.sin(N*Ts*2+Wr*.52+A*.55)*.14,mo.multiplyScalar(S*(1+h*.12)).applyMatrix4(bv);let F=Es((mo.z+2.4)/4.8);mo.project(Yi),w.push({x:m+mo.x*M,y:_-mo.y*M,depth:F})}for(let R=1;R<w.length;R++)E.push({a:w[R-1],b:w[R],depth:(w[R-1].depth+w[R].depth)*.5,lane:A});let L=n?4:7;for(let R=0;R<L;R++){let N=(Wr*(.082+h*.08)+R/L+A*.17)%1*x,F=Math.floor(N),B=w[F],X=w[Math.min(x,F+1)],O=N-F;b.push({x:Hr(B.x,X.x,O),y:Hr(B.y,X.y,O),z:Hr(B.depth,X.depth,O),lane:A})}}E.sort((A,w)=>A.depth-w.depth);let g=(t?.84:.52)*(n?.68:1)*(1+h*.35)*e.glow,y=[Bt.h,Bt.s].map(A=>"hsl("+A+" 96% "+(t?73:39)+"%)");pt.lineCap="round",pt.lineJoin="round";for(let A of E){let{a:w,b:L,depth:R,lane:N}=A;pt.strokeStyle=y[N%2],pt.beginPath(),pt.moveTo(w.x,w.y),pt.lineTo(L.x,L.y);let F=.32+R*.68;pt.globalAlpha=(.024+.035*R)*g,pt.lineWidth=8+R*13,pt.stroke(),pt.globalAlpha=.075*g*F,pt.lineWidth=3.2+R*4.4,pt.stroke(),pt.globalAlpha=(.11+.35*R)*g,pt.lineWidth=.75+R*2.1,pt.stroke()}for(let A of b.sort((w,L)=>w.z-L.z)){let w=(1.2+2.1*A.z)*(1+h*.4)*e.star,L=w*12;pt.globalAlpha=.62*g,pt.drawImage(v[A.lane%2],A.x-L/2,A.y-L/2,L,L),pt.fillStyle=t?"#edfdff":y[A.lane%2],pt.globalAlpha=.65*g,pt.beginPath(),pt.arc(A.x,A.y,w*.57,0,Ts),pt.fill()}if(t&&!n){let A=i*.69+ba*80,w=s*.36+wa*65;pt.globalAlpha=.16+h*.13,pt.drawImage(v[0],A-100,w-100,200,200);let L=pt.createLinearGradient(A-135,w,A+135,w);L.addColorStop(0,"transparent"),L.addColorStop(.5,y[0]),L.addColorStop(1,"transparent"),pt.globalAlpha=.19+h*.12,pt.fillStyle=L,pt.fillRect(A-135,w,270,1.5)}pt.globalAlpha=1}function Bf(){!pt||Ea||Ti()||document.hidden||(Ea=requestAnimationFrame($E))}function $E(r){if(Ea=0,Ti()||document.hidden)return;let e=Uf?r-Uf:34;e>=(Pa.matches?43:31)&&(Uf=r,_o(Math.min(e,70))),Bf()}function KE(){Ta&&(Ta.scrollTrigger?.kill(),Ta.kill(),Ta=null);for(let r of Zi){let e=r.el.querySelector(".cinema-header");if(e){$m.delete(e);for(let t of["--cinema-lift","--cinema-tilt","--cinema-yaw","--cinema-scale","--cinema-opacity","--cinema-sweep","--cinema-sweep-alpha"])e.style.removeProperty(t)}}}function tg(r=!1){let e=Ti()?"static":Pa.matches?"mobile":"desktop";if(!(e===Sv&&!r)){if(Sv=e,KE(),vc(),Bt.travel=it.maxScroll(window)?scrollY/it.maxScroll(window):0,La(),e==="static"){_o(0);return}Ta=mn.fromTo(Bt,{travel:0},{travel:1,ease:"none",scrollTrigger:{start:0,end:()=>Math.max(1,it.maxScroll(window)),scrub:.88,onRefresh:vc,invalidateOnRefresh:!0},onUpdate:La}),Ta.progress(Es(scrollY/Math.max(1,it.maxScroll(window)))),it.refresh(),Bf()}}document.addEventListener("click",r=>{if(r.defaultPrevented||r.button!==0||r.metaKey||r.ctrlKey||r.shiftKey||r.altKey||Ti())return;let e=r.target instanceof Element?r.target.closest('a[href^="#"]'):null;if(!e||e.classList.contains("skip-link"))return;let t=e.getAttribute("href");if(!t||t==="#"||t==="#main-content")return;let n=document.getElementById(t.slice(1));if(!n)return;r.preventDefault(),qm?.kill();let i=document.querySelector(".bar")?.offsetHeight||76,s=Math.abs(n.getBoundingClientRect().top-i),o=_n.style.scrollBehavior;_n.style.scrollBehavior="auto";let a=!1,l=()=>{a||(a=!0,_n.style.scrollBehavior=o,qm=null)},c=()=>{l(),location.hash!==t&&history.pushState(null,"",t),r.detail===0&&(n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.focus({preventScroll:!0}))};qm=mn.to(window,{scrollTo:{y:n,offsetY:i+16,autoKill:!0,onAutoKill:l},duration:Es(.57+s/3400,.6,1.35),ease:"power3.inOut",onComplete:c,onInterrupt:l})});function ng(){Ea&&cancelAnimationFrame(Ea),Ea=0,Uf=0,tg(),_o(0),Bf()}addEventListener("resize",()=>{Nv(),tg(),vc(),La()},{passive:!0});addEventListener("scroll",()=>{Ti()&&(Bt.travel=scrollY/Math.max(1,it.maxScroll(window)),La(),_o(0))},{passive:!0});addEventListener("pointermove",r=>{!ZE.matches||r.pointerType==="touch"||(jm=2*(r.clientX/Math.max(Aa,1)-.5),Qm=2*(r.clientY/Math.max(Ca,1)-.5))},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>{jm=Qm=0});document.addEventListener("visibilitychange",ng);Lv.addEventListener("change",ng);new MutationObserver(()=>{_o(0)}).observe(_n,{attributes:!0,attributeFilter:["data-theme"]});Zm&&new MutationObserver(ng).observe(Zm,{attributes:!0,attributeFilter:["data-playing"]});it.addEventListener("refresh",()=>{vc(),La()});document.addEventListener("portfolio:theme-change",JE);vc();Nv();tg();Bf();var zt=document.querySelector("#intro .portrait-area"),Xr=document.getElementById("intro");zt&&Xr&&(zt.classList.contains("portrait-black")?jE():QE());function jE(){let r=matchMedia("(prefers-reduced-motion: reduce)"),e=matchMedia("(hover:hover) and (pointer:fine)"),t=document.getElementById("particleMotion"),n=()=>!r.matches&&e.matches&&t?.dataset.playing!=="false"&&!document.hidden;function i(){zt.style.setProperty("--plain-photo-x","0px"),zt.style.setProperty("--plain-photo-y","0px"),zt.style.setProperty("--plain-photo-scale","1")}Xr.addEventListener("pointermove",s=>{if(!n()||s.pointerType==="touch")return;let o=Xr.getBoundingClientRect(),a=Math.max(-1,Math.min(1,(s.clientX-o.left)/o.width*2-1)),l=Math.max(-1,Math.min(1,(s.clientY-o.top)/o.height*2-1));zt.style.setProperty("--plain-photo-x",(a*8).toFixed(2)+"px"),zt.style.setProperty("--plain-photo-y",(l*5).toFixed(2)+"px"),zt.style.setProperty("--plain-photo-scale","1.008")},{passive:!0}),Xr.addEventListener("pointerleave",i,{passive:!0}),addEventListener("blur",i),r.addEventListener("change",i),e.addEventListener("change",i),document.addEventListener("visibilitychange",i),t&&new MutationObserver(()=>{n()||i()}).observe(t,{attributes:!0,attributeFilter:["data-playing"]}),zt.dataset.heroRenderer="plain-portrait",i()}function QE(){let r=Math.PI*2,e=document.documentElement,t=matchMedia("(prefers-reduced-motion: reduce)"),n=matchMedia("(hover:hover) and (pointer:fine)"),i=document.getElementById("particleMotion"),s=zt.querySelector(".photo"),o=(W,V,re)=>Math.min(re,Math.max(V,W)),a=(W,V,re)=>W+(V-W)*re,l=()=>window.PortfolioThemes?.get()||{id:"cyber-ai",accent:"#70f4eb",alt:"#a99bff",bg:"#050915",speed:1,glow:1,mode:"dark"},c=()=>!t.matches&&i?.dataset.playing!=="false"&&!document.hidden,h=l(),d=0,u=.18,f=.6,p=0,x=0,m=!0,_=0,M=0,S=1,v=0,E=0,b=0,g=0,y=0,A=0,w="webgl",L=null,R=null,N,F=new ct(h.metal||h.accent),B=new ct(h.armor||h.alt),X=new ct(h.bg),O=new ct(h.reactor||h.accent),Y=F.clone(),q=B.clone(),D=X.clone(),de=O.clone(),Ae=h.glow,Ze=h.speed,K=new ct(16777215),Me=new ct("#14202a"),Ce=new Er,Re=new Xt(43,1,.1,40),xe=new Sn,Pe=new Sn,Je=new Sn,Ne=new Sn;Ce.add(xe),xe.add(Pe,Je,Ne);let $e=new gi({color:F.clone().lerp(Me,.42),metalness:.63,roughness:.24}),Be=new gi({color:B.clone(),metalness:.22,roughness:.37,emissive:B.clone(),emissiveIntensity:.17}),te=new gi({color:Me.clone(),metalness:.55,roughness:.34}),ve=new gi({color:O.clone(),emissive:O.clone(),emissiveIntensity:1.4,metalness:.2,roughness:.25}),_e=new gi({color:new ct("#b56b32"),metalness:.78,roughness:.28}),k=new gi({color:new ct("#24151b"),metalness:.6,roughness:.36}),Se=new gi({color:B.clone(),emissive:B.clone(),emissiveIntensity:.85,metalness:.35,roughness:.25}),Ke=new Bo({color:K.clone().lerp(F,.3)}),Fe=(W,V,re=Pe)=>{let We=new Wn(W,V);return re.add(We),We},He=(W,V,re,We=Pe,Ge=r)=>Fe(new Os(W,V,14,96,Ge),re,We);function rt(W,V,re,We){let Ge=new ko;Ge.moveTo(W*Math.cos(re),W*Math.sin(re)),Ge.lineTo(V*Math.cos(re),V*Math.sin(re));for(let tt=1;tt<=16;tt++){let Ve=re+(We-re)*tt/16;Ge.lineTo(V*Math.cos(Ve),V*Math.sin(Ve))}Ge.lineTo(W*Math.cos(We),W*Math.sin(We));for(let tt=15;tt>=0;tt--){let Ve=re+(We-re)*tt/16;Ge.lineTo(W*Math.cos(Ve),W*Math.sin(Ve))}return Ge.closePath(),Ge}for(let W=0;W<6;W++){let V=W*r/6+.065,re=V+.78,We=Fe(new fl(rt(2.01,2.43,V,re),{depth:.18,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.035}),Be,Je);We.position.z=-.2;let Ge=He(2.38,.045,$e,Je,re-V);Ge.rotation.z=V,Ge.position.z=.025;let tt=He(2.035,.043,$e,Je,re-V);tt.rotation.z=V,tt.position.z=.026;let Ve=He(2.205,.06,k,Je,re-V-.1);Ve.rotation.z=V+.05,Ve.position.z=.033;let ke=He(2.205,.025,ve,Je,re-V-.14);ke.rotation.z=V+.07,ke.position.z=.075;for(let Xe=0;Xe<2;Xe++){let st=Xe?re-.06:V+.06,dt=Fe(new il(.045,.045,.05,8),_e,Je);dt.rotation.x=Math.PI/2,dt.position.set(2.28*Math.cos(st),2.28*Math.sin(st),.08)}}for(let W=0;W<12;W++){let V=W*r/12+.045,re=He(1.87,.094,$e,Pe,.4);re.rotation.z=V,re.position.z=-.01;let We=He(1.78,.026,ve,Ne,.34);We.rotation.z=V+.035,We.position.z=.09;let Ge=Fe(new sr(.13,.06,.11),_e,Pe);Ge.position.set(1.91*Math.cos(V+.2),1.91*Math.sin(V+.2),.11),Ge.rotation.z=V+.2;for(let tt=0;tt<4;tt++){let Ve=V+.065+tt*.078,ke=Fe(new sr(.13,.018,.04),te,Pe);ke.position.set(1.87*Math.cos(Ve),1.87*Math.sin(Ve),.1),ke.rotation.z=Ve}}He(2.61,.009,Se,Ne);for(let W=0;W<48;W++){let V=W*r/48,re=Fe(new sr(W%4===0?.078:.029,.015,.018),W%4===0?ve:$e,Ne);re.position.set(2.61*Math.cos(V),2.61*Math.sin(V),-.07),re.rotation.z=V}let ae=new zs(16777215,1.38),I=new Cr(16774631,3.2);I.position.set(-3,4,5);let he=new Cr(B.clone(),2.15);he.position.set(4,1,2);let pe=new Bs(F.clone(),9,10,1.1);pe.position.set(-2,-3,3.2),Ce.add(ae,I,he,pe);let fe=new z,$=new z,Ie=new ft,j=new z,me=new z(-.48,.62,.62).normalize(),P=new z(-.23,.3,.92).normalize(),T=(W,V,re,We=0)=>(fe.set(V,re,We).applyMatrix4(W.matrixWorld),$.copy(fe).project(Re),{x:($.x*.5+.5)*_,y:(-.5*$.y+.5)*M,z:$.z}),H=W=>{let V=W.getHex();return[V>>16&255,V>>8&255,V&255]},le=(W,V,re=0)=>"rgb("+W.map(We=>Math.round(o(We*V+re*(255-We),0,255))).join(",")+")",ie=(W,V)=>"rgba("+W.join(",")+","+V+")",Te=[];function Ee(W,V,re,We,Ge=24,tt=7,Ve=0,ke=r,Xe=0){let st=[],dt=[];for(let at=0;at<=Ge;at++){let It=Ve+(ke-Ve)*at/Ge,Yt=Math.cos(It),Et=Math.sin(It);for(let wt=0;wt<tt;wt++){let Ct=wt*r/tt,An=Math.cos(Ct),qr=Math.sin(Ct);if(st.push([(W+V*An)*Yt,(W+V*An)*Et,V*qr+Xe]),at===Ge)continue;let Qt=It+(ke-Ve)/(2*Ge),kt=Ct+Math.PI/tt;dt.push({indices:[at*tt+wt,(at+1)*tt+wt,(at+1)*tt+(wt+1)%tt,at*tt+(wt+1)%tt],n:new z(Math.cos(kt)*Math.cos(Qt),Math.cos(kt)*Math.sin(Qt),Math.sin(kt)),kind:We,z:0,xy:null})}}Te.push({verts:st,faces:dt,parent:re,kind:We})}for(let W=0;W<12;W++)Ee(1.87,.094,Pe,"metal",10,7,W*r/12+.045,W*r/12+.445,-.01);let Z=[];function oe(W,V,re=0,We=r,Ge=0,tt=96){R.beginPath();for(let Ve=0;Ve<=tt;Ve++){let ke=a(re,We,Ve/tt),Xe=T(W,V*Math.cos(ke),V*Math.sin(ke),Ge);Ve?R.lineTo(Xe.x,Xe.y):R.moveTo(Xe.x,Xe.y)}We-re>=r-.001&&R.closePath()}function ye(W,V,re,We,Ge=0,tt=0,Ve=r,ke=96){oe(W,V,tt,Ve,Ge,ke),R.strokeStyle=re,R.lineWidth=We,R.stroke()}function ze(){if(!R||!_||!M)return;R.clearRect(0,0,_,M);let W=H(F),V=H(B),re=H(O),We=H(X),Ge=h.mode==="light";function tt(Ve,ke,Xe,st,dt,at,It,Yt){R.beginPath();for(let Et=0;Et<=22;Et++){let wt=a(st,dt,Et/22),Ct=T(Ve,Xe*Math.cos(wt),Xe*Math.sin(wt),at);Et?R.lineTo(Ct.x,Ct.y):R.moveTo(Ct.x,Ct.y)}for(let Et=22;Et>=0;Et--){let wt=a(st,dt,Et/22),Ct=T(Ve,ke*Math.cos(wt),ke*Math.sin(wt),at);R.lineTo(Ct.x,Ct.y)}R.closePath(),R.fillStyle=It,R.fill(),Yt&&(R.lineWidth=1,R.strokeStyle=Yt,R.stroke())}for(let Ve=0;Ve<6;Ve++){let ke=Ve*r/6+.065,Xe=ke+.78;tt(Je,1.99,2.46,ke,Xe,-.23,"#1b151a","#552c2b"),tt(Je,2.01,2.43,ke,Xe,-.1,"#47191e","#8b4936");let st=T(Je,2.43*Math.cos(ke),2.43*Math.sin(ke),.01),dt=T(Je,2.43*Math.cos(Xe),2.43*Math.sin(Xe),.01),at=R.createLinearGradient(st.x,st.y,dt.x,dt.y);at.addColorStop(0,"#3c1720"),at.addColorStop(.27,le(V,.76,.1)),at.addColorStop(.48,"#a63d33"),at.addColorStop(.7,"#65301e"),at.addColorStop(1,"#2b151b"),tt(Je,2.01,2.43,ke,Xe,.025,at,"#cb9b61"),ye(Je,2.38,"#513719",6.6,.035,ke,Xe,28),ye(Je,2.38,"#d2a565",3.8,.075,ke,Xe,28),ye(Je,2.38,"#ffe6ae",.9,.09,ke+.018,Xe-.018,28),ye(Je,2.035,"#d5a76a",4.2,.037,ke,Xe,28),ye(Je,2.205,"#0b1520",10,.055,ke+.05,Xe-.05,24),R.save(),R.shadowColor=ie(re,.9),R.shadowBlur=Ge?4:15,ye(Je,2.205,ie(re,.84),3.1,.095,ke+.07,Xe-.07,24),ye(Je,2.205,"#e9ffff",.95,.105,ke+.08,Xe-.08,24),R.restore();for(let It of[ke+.06,Xe-.06]){let Yt=T(Je,2.28*Math.cos(It),2.28*Math.sin(It),.09);R.beginPath(),R.arc(Yt.x,Yt.y,2.8,0,r),R.fillStyle="#301c1a",R.fill(),R.lineWidth=1,R.strokeStyle="#edb971",R.stroke()}}Z.length=0;for(let Ve of Te){Ie.getNormalMatrix(Ve.parent.matrixWorld);let ke=Ve.verts.map(Xe=>T(Ve.parent,...Xe));for(let Xe of Ve.faces){let st=Xe.indices.map(Yt=>ke[Yt]);Xe.xy=st,Xe.z=(st[0].z+st[1].z+st[2].z+st[3].z)/4,j.copy(Xe.n).applyMatrix3(Ie).normalize();let dt=Math.max(0,j.dot(me)),at=Math.pow(Math.max(0,j.dot(P)),19),It=Xe.kind==="metal"?W:V;Xe.color=le(It,.24+.64*dt+.12*Math.max(0,j.z),at*.88+.09),Z.push(Xe)}}Z.sort((Ve,ke)=>ke.z-Ve.z);for(let Ve of Z){let ke=Ve.xy;R.beginPath(),R.moveTo(ke[0].x,ke[0].y);for(let Xe=1;Xe<4;Xe++)R.lineTo(ke[Xe].x,ke[Xe].y);R.closePath(),R.fillStyle=Ve.color,R.fill(),R.strokeStyle=Ve.color,R.lineWidth=.6,R.stroke()}for(let Ve=0;Ve<12;Ve++){let ke=Ve*r/12+.045;for(let st=0;st<4;st++){let dt=ke+.065+st*.078,at=T(Pe,1.8*Math.cos(dt),1.8*Math.sin(dt),.1),It=T(Pe,1.94*Math.cos(dt),1.94*Math.sin(dt),.1);R.beginPath(),R.moveTo(at.x,at.y),R.lineTo(It.x,It.y),R.strokeStyle="#422318",R.lineWidth=1.8,R.stroke()}R.save(),R.shadowColor=ie(re,.8),R.shadowBlur=Ge?3:12;let Xe=.72+.24*Math.sin(d*2-Ve*.68);ye(Ne,1.78,ie(re,Xe),3,.09,ke+.035,ke+.375,18),ye(Ne,1.78,"#e8ffff",.8,.11,ke+.045,ke+.365,18),R.restore()}ye(Ne,2.61,ie(W,.32),.85,-.07);for(let Ve=0;Ve<48;Ve++){let ke=Ve*r/48,Xe=Ve%4===0?2.55:2.585,st=T(Ne,Xe*Math.cos(ke),Xe*Math.sin(ke),-.05),dt=T(Ne,2.65*Math.cos(ke),2.65*Math.sin(ke),-.05);R.beginPath(),R.moveTo(st.x,st.y),R.lineTo(dt.x,dt.y),R.lineWidth=Ve%4===0?2:1,R.strokeStyle=Ve%4===0?ie(re,.9):ie(W,.48),R.stroke()}}function U(W,V=!1){h=W,Y.set(W.metal||W.accent),q.set(W.armor||W.alt),D.set(W.bg),de.set(W.reactor||W.accent),V&&(F.copy(Y),B.copy(q),X.copy(D),O.copy(de),Ze=h.speed,Ae=h.glow),zt.dataset.heroTheme=W.id}function ne(){$e.color.copy(F).lerp(Me,.39),Be.color.copy(B),Be.emissive.copy(B),Be.emissiveIntensity=.065,ve.color.copy(O),ve.emissive.copy(O),ve.emissiveIntensity=(1.32+.23*Math.sin(d*2.3))*Ae,Se.color.copy(B),Se.emissive.copy(B),Se.emissiveIntensity=.86*Ae,Ke.color.copy(K).lerp(O,.35),he.color.copy(O),pe.color.copy(F)}function ge(W){let V=c(),re=W?1-Math.exp(-W/140):1,We=W?1-Math.exp(-W/150):1;V&&(d+=W*.001,u+=W*19e-5*Ze,f-=W*115e-6*Ze),b=a(b,V?v:0,re),g=a(g,V?E:0,re),A=a(A,V?y:0,re),F.lerp(Y,We),B.lerp(q,We),X.lerp(D,We),O.lerp(de,We),Ze=a(Ze,h.speed,We),Ae=a(Ae,h.glow,We);let Ge=-.15+Math.sin(d*.34)*.18+b*.22,tt=.13+Math.cos(d*.28)*.06-g*.16;xe.rotation.set(tt,Ge,.035*Math.sin(d*.3)),xe.position.set(-b*.1,.24+g*.085,0),Pe.rotation.z=u,Ne.rotation.z=-f*.8,Je.rotation.set(.08*Math.sin(d*.48),-.08*Math.cos(d*.52),f);let Ve=Math.min(_,M)*.449/2.65,ke=M/2/(Math.max(Ve,1)*Math.tan(Re.fov*Math.PI/360));Re.position.set(b*.15,-g*.12,ke*(1-A*.045)),Re.lookAt(0,0,0),Re.updateMatrixWorld(),Ce.updateMatrixWorld(!0),zt.style.setProperty("--hero-photo-x",(b*15).toFixed(2)+"px"),zt.style.setProperty("--hero-photo-y",(g*10).toFixed(2)+"px"),zt.style.setProperty("--hero-photo-scale",(1+Math.abs(b)*.012+Math.abs(g)*.008).toFixed(4)),zt.style.setProperty("--hero-halo-x",(-b*10).toFixed(2)+"px"),zt.style.setProperty("--hero-halo-y",(-g*7).toFixed(2)+"px"),zt.style.setProperty("--chamber-parallax-x",(-b*6).toFixed(2)+"px"),zt.style.setProperty("--chamber-parallax-y",(-g*5).toFixed(2)+"px"),zt.dataset.heroParallax=[b.toFixed(2),g.toFixed(2)].join(","),zt.dataset.heroRotation=u.toFixed(3),L?(ne(),L.render(Ce,Re)):ze()}function be(){let W=document.createElement("canvas");return W.className="hero-3d-canvas",W.setAttribute("aria-hidden","true"),zt.insertBefore(W,s),W}function Le(){_=N.clientWidth,M=N.clientHeight,!(!_||!M)&&(S=Math.min(devicePixelRatio||1,innerWidth<760?1.25:1.5),Re.aspect=_/M,Re.updateProjectionMatrix(),L?(L.setPixelRatio(S),L.setSize(_,M,!1)):(N.width=Math.max(1,Math.round(_*S)),N.height=Math.max(1,Math.round(M*S)),R?.setTransform(S,0,0,S,0,0)),ge(0))}function ue(){try{L?.dispose()}catch{}if(L=null,N&&N.remove(),w="canvas",N=be(),R=N.getContext("2d",{alpha:!0}),!R){N.remove(),zt.dataset.heroRenderer="css";return}zt.dataset.heroRenderer="three-projected-canvas",Le()}N=be();try{let W=N.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power",depth:!0,stencil:!1});if(!W)throw Error("WebGL2 unavailable");if(L=new cs({canvas:N,context:W,alpha:!0,antialias:!0,powerPreference:"low-power"}),L.setClearColor(0,0),L.outputColorSpace=Mn,L.toneMapping=Vs,L.toneMappingExposure=1.2,Le(),W.isContextLost()||L.info.render.calls<1||W.getError()!==W.NO_ERROR)throw Error("Hero WebGL draw unavailable");zt.dataset.heroRenderer="three-webgl",N.addEventListener("webglcontextlost",V=>{V.preventDefault(),ue(),ce()},{once:!0})}catch{ue()}if(!L&&!R)return;U(h,!0),zt.classList.add("hero-3d-ready"),Le();function we(){x&&cancelAnimationFrame(x),x=p=0}function se(W){if(x=0,!m||!c())return;let V=w==="canvas"?28:15,re=p?W-p:V;re>=V&&(p=W,ge(Math.min(re,60))),x=requestAnimationFrame(se)}function ce(){c()&&m?x||(p=0,x=requestAnimationFrame(se)):(we(),v=E=b=g=y=A=0,ge(0))}Xr.addEventListener("pointermove",W=>{if(!c()||!n.matches||W.pointerType==="touch")return;let V=Xr.getBoundingClientRect();v=o((W.clientX-V.left)/Math.max(1,V.width)*2-1,-1,1),E=o((W.clientY-V.top)/Math.max(1,V.height)*2-1,-1,1)},{passive:!0}),Xr.addEventListener("pointerleave",()=>{v=E=0},{passive:!0}),addEventListener("blur",()=>{v=E=0}),addEventListener("scroll",()=>{y=o(-Xr.getBoundingClientRect().top/Math.max(1,Xr.offsetHeight),0,1)},{passive:!0}),"ResizeObserver"in window?new ResizeObserver(Le).observe(zt):addEventListener("resize",Le,{passive:!0}),"IntersectionObserver"in window&&new IntersectionObserver(W=>{m=W.some(V=>V.isIntersecting),ce()},{threshold:.015}).observe(zt),i&&new MutationObserver(ce).observe(i,{attributes:!0,attributeFilter:["data-playing"]}),t.addEventListener("change",ce),n.addEventListener("change",()=>{v=E=0}),document.addEventListener("visibilitychange",ce),document.addEventListener("portfolio:theme-change",W=>{U(W.detail?.next||l(),!c()),c()?ce():ge(0)}),ce()}mn.registerPlugin(it);var eA=document.documentElement,Da=document.getElementById("intro"),As=Da?.querySelector(".studio-orbit");As&&tA();function tA(){let r=matchMedia("(prefers-reduced-motion: reduce)"),e=matchMedia("(max-width:760px)"),t=matchMedia("(pointer:fine)"),n=document.getElementById("particleMotion"),i=Math.PI*2,s=(I,he,pe)=>Math.max(he,Math.min(pe,I)),o=(I,he,pe)=>I+(he-I)*pe,a=()=>eA.dataset.spectrum==="studio-lilac-light",l=()=>a()&&!r.matches&&n?.dataset.playing!=="false"&&!document.hidden,c=null,h=null,d=null,u=null,f=0,p=0,x=1,m=0,_=0,M=0,S=!0,v=!1,E=0,b=0,g=0,y=0,A=0,w={progress:0},L=null,R=new Er,N=new Xt(42,1,.1,50),F=new Sn,B=[],X=[];R.add(F);let O=(I,he=.18,pe=.29)=>new gi({color:I,metalness:he,roughness:pe}),Y={lilac:"#a291ef",violet:"#7562ce",pearl:"#f6f4ff",mint:"#9fd9cf",teal:"#65b5ac"},q={lilac:O(Y.lilac,.32,.25),violet:O(Y.violet,.35,.23),pearl:O(Y.pearl,.16,.22),mint:O(Y.mint,.25,.25),teal:O(Y.teal,.22,.26)},D=new zs("#ffffff",2.2),de=new Cr("#ffffff",4),Ae=new Cr("#c9beff",2),Ze=new Bs("#b8f7ea",12,10,1);de.position.set(-4,5,7),Ae.position.set(4,-1,3),Ze.position.set(1,-3,4),R.add(D,de,Ae,Ze);function K(I,he,pe,fe,$=i,Ie=0,j=.13){let me=new Sn;me.rotation.set(...fe),F.add(me);let P=new Os(I,he,10,Math.round(64*$/i)+12,$),T=new Wn(P,q[pe]);T.rotation.z=Ie,me.add(T);let H=Math.ceil(92*$/i)+1,le=Array.from({length:H+1},(Te,Ee)=>new z(I*Math.cos($*Ee/H),I*Math.sin($*Ee/H),0)),ie={g:me,mesh:T,poly:le,radius:I,thickness:he,color:pe,phase:Ie,velocity:j,base:fe};return B.push(ie),ie}let Me=K(2.53,.025,"violet",[.14,.26,-.19],i,0,.17),Ce=K(2.33,.04,"lilac",[.35,-.38,.23],i,0,-.19);K(2.66,.012,"mint",[-.55,.32,.24],i,0,.12),K(2.57,.062,"lilac",[.14,.26,-.19],1.07,1.25,.22),K(2.37,.044,"pearl",[.35,-.38,.23],1.24,3.15,-.27),K(2.66,.045,"teal",[-.55,.32,.24],.62,4.21,.14);let Re=new ml(1,16,12),xe=new dl(1,0);function Pe(I,he=!1){let pe=he?I%2?Ce.g:Me.g:F,fe=he?["pearl","violet","mint","lilac","pearl","teal"][I%6]:["lilac","violet","mint","pearl"][I%4],$=he?[.115,.09,.14,.078,.105,.085][I%6]:.012+I%5*.0045,Ie=new Wn(he&&I%3===1?xe:Re,q[fe]);Ie.scale.setScalar($),pe.add(Ie);let j=I*2.399963+.42;X.push({m:Ie,color:fe,size:$,large:he,a:j,orbit:he?I%2?2.34:2.55:2.04+I%11*.074,z:he?.06:Math.sin(j*1.9)*.5,velocity:(he?.18:.1)*(I%2?-1:1),phase:j*1.3})}for(let I=0;I<6;I++)Pe(I,!0);for(let I=0;I<44;I++)Pe(I+6);let Je=new z,Ne=new z;function $e(I,he){Je.copy(I).applyMatrix4(he.matrixWorld);let pe=Je.z;return Ne.copy(Je).project(N),{x:(Ne.x*.5+.5)*f,y:(.5-Ne.y*.5)*p,z:pe}}function Be(I){let he=parseInt(I.slice(1),16);return[he>>16&255,he>>8&255,he&255]}let te=(I,he)=>"rgba("+I.join(",")+","+he+")";function ve(){d.clearRect(0,0,f,p);let I=[];B.forEach(he=>{let pe=Be(Y[he.color]),fe=he.poly.map($=>$e($,he.mesh));for(let $=1;$<fe.length;$++){let Ie=fe[$-1],j=fe[$],me=(Ie.z+j.z)*.5;I.push({z:me,draw:()=>{let P=s((me+1.8)/3.6,0,1),T=Math.max(.75,he.thickness*p*.135)*(.85+P*.3);d.beginPath(),d.moveTo(Ie.x,Ie.y),d.lineTo(j.x,j.y),d.strokeStyle=te(pe,.44+P*.47),d.lineWidth=T,d.lineCap="round",d.stroke(),he.thickness>.035&&(d.strokeStyle="rgba(255,255,255,.68)",d.lineWidth=Math.max(.65,T*.22),d.stroke())}})}}),X.forEach(he=>{let pe=$e(new z,he.m),fe=s((pe.z+2)/4,0,1),$=Math.max(1,he.size*p*.16*(.82+fe*.36)),Ie=Be(Y[he.color]);I.push({z:pe.z,draw:()=>{if(he.large){let me=d.createRadialGradient(pe.x,pe.y,0,pe.x,pe.y,$*2.3);me.addColorStop(0,te(Ie,.24)),me.addColorStop(1,te(Ie,0)),d.fillStyle=me,d.fillRect(pe.x-$*2.3,pe.y-$*2.3,$*4.6,$*4.6)}let j=d.createRadialGradient(pe.x-$*.34,pe.y-$*.42,0,pe.x,pe.y,$);j.addColorStop(0,"#ffffff"),j.addColorStop(.23,te(Ie,.94)),j.addColorStop(1,te(Ie,.75)),d.beginPath(),d.arc(pe.x,pe.y,$,0,i),d.fillStyle=j,d.fill(),he.large&&(d.strokeStyle=te(Ie,.65),d.lineWidth=.7,d.stroke())}})}),I.sort((he,pe)=>he.z-pe.z).forEach(he=>he.draw())}function _e(){let I=document.createElement("canvas");return I.className="studio-3d-canvas",I.setAttribute("aria-hidden","true"),As.append(I),I}function k(){if(h){try{h.dispose()}catch{}h=null}u&&u.remove(),u=_e(),d=u.getContext("2d",{alpha:!0}),c="three-projection",d&&(As.dataset.studioRenderer=c)}function Se(){if(!v){v=!0,u=_e();try{h=new cs({canvas:u,alpha:!0,antialias:!0,powerPreference:"low-power"}),h.setClearColor(0,0),h.outputColorSpace=Mn,h.toneMapping=Vs,h.toneMappingExposure=1.1,c="three-webgl",As.dataset.studioRenderer=c,u.addEventListener("webglcontextlost",I=>{I.preventDefault(),k(),Ke(),Fe(0),rt()},{once:!0})}catch{k()}L=mn.to(w,{progress:1,ease:"none",scrollTrigger:{trigger:Da,start:"top top",end:"bottom top",scrub:.7}}),Ke()}}function Ke(){if(!v||!a())return;let I=As.getBoundingClientRect();f=Math.max(1,Math.round(I.width)),p=Math.max(1,Math.round(I.height)),!(f<10||p<10)&&(x=Math.min(devicePixelRatio||1,e.matches?1.15:1.55),h?(h.setPixelRatio(x),h.setSize(f,p,!1)):d&&(u.width=Math.round(f*x),u.height=Math.round(p*x),d.setTransform(x,0,0,x,0,0)),N.aspect=f/p,N.updateProjectionMatrix(),Fe(0))}function Fe(I){if(!a()||!v||f<10||p<10)return;let he=l(),pe=1-Math.exp(-Math.max(I,1)/150);he?(M+=Math.min(I,50)*.001,g=o(g,E,pe),y=o(y,b,pe),A=o(A,w.progress,pe)):(g=0,y=0,A=0);let fe=he?M:0,$=he?A:0;F.rotation.set(.11+y*.19+Math.sin(fe*.42)*.12,.08+g*.28+Math.sin(fe*.31)*.15,-.035+$*.32),F.position.set(g*-.055,y*-.055-$*.12,0),B.forEach((j,me)=>{j.g.rotation.set(j.base[0]+Math.sin(fe*.4+me)*.07,j.base[1]+Math.cos(fe*.34+me)*.08,j.base[2]+$*.1),j.mesh.rotation.z=j.phase+fe*j.velocity+$*.25}),X.forEach(j=>{let me=j.a+fe*j.velocity+$*.37;j.m.position.set(j.orbit*Math.cos(me),j.orbit*Math.sin(me),j.z+(j.large?.07:.15)*Math.sin(fe*.73+j.phase)),j.m.rotation.set(fe*.3+j.a,fe*.45+j.phase,fe*.16),j.m.scale.setScalar(j.size*(1+.09*Math.sin(fe*.9+j.phase)))});let Ie=8/Math.min(N.aspect,1);if(N.position.set(g*.44,-y*.29,Ie-$*.6),N.lookAt(0,0,0),N.updateMatrixWorld(!0),R.updateMatrixWorld(!0),h)try{h.render(R,N)}catch{k(),Ke()}else d&&ve();As.dataset.orbitCamera=N.position.z.toFixed(2),As.dataset.orbitPhase=fe.toFixed(2)}function He(I){if(m=0,!l()||!S){_=0;return}Fe(_?I-_:16),_=I,m=requestAnimationFrame(He)}function rt(){l()&&S&&!m&&(m=requestAnimationFrame(He))}function ae(){a()?(Se(),Ke(),l()?rt():(cancelAnimationFrame(m),m=_=0,Fe(0))):(cancelAnimationFrame(m),m=_=0,E=b=g=y=0)}Da.addEventListener("pointermove",I=>{if(!l()||!t.matches||I.pointerType==="touch")return;let he=Da.getBoundingClientRect();E=s(2*(I.clientX-he.left)/he.width-1,-1,1),b=s(2*(I.clientY-he.top)/he.height-1,-1,1)},{passive:!0}),Da.addEventListener("pointerleave",()=>{E=b=0},{passive:!0}),addEventListener("blur",()=>{E=b=0}),new ResizeObserver(()=>{a()&&v&&Ke()}).observe(As),new IntersectionObserver(([I])=>{S=I.isIntersecting,S?ae():(cancelAnimationFrame(m),m=_=0)},{rootMargin:"50px"}).observe(Da),n&&new MutationObserver(ae).observe(n,{attributes:!0,attributeFilter:["data-playing"]}),r.addEventListener("change",ae),document.addEventListener("visibilitychange",ae),document.addEventListener("portfolio:theme-change",()=>requestAnimationFrame(ae)),ae()}mn.registerPlugin(it);var yc=document.getElementById("journey");if(yc){let f=function(){let M=r.getBoundingClientRect().top;c=e.map(S=>{let v=S.querySelector(".journey-node").getBoundingClientRect();return v.top+v.height/2-M}),c.length&&(r.style.setProperty("--journey-track-top",c[0]+"px"),r.style.setProperty("--journey-track-bottom",Math.max(0,r.offsetHeight-c.at(-1))+"px"))},p=function(M){if(d=a(M,0,1),r.style.setProperty("--journey-progress",String(d)),!c.length)return;let S=c[0]+d*(c.at(-1)-c[0]),v=0;for(let E=1;E<c.length;E++)Math.abs(S-c[E])<Math.abs(S-c[v])&&(v=E);v!==h&&(h=v,yc.dataset.journeyMilestone=String(v+1),e.forEach((E,b)=>{E.classList.toggle("is-current",b===v),E.classList.toggle("is-passed",b<v)}))},x=function(){for(let M of e)for(let S of["--j-depth","--j-slide","--j-turn","--j-hover-x","--j-hover-y","--j-lift"])M.style.removeProperty(S)},m=function(){if(l.forEach(S=>{S.kill()}),l=[],x(),f(),yc.dataset.journeyPaused=String(o()),o()){p(1);return}let M=it.create({trigger:r,start:()=>"top+="+(c[0]||0)+" 62%",end:()=>"top+="+(c.at(-1)||0)+" 62%",invalidateOnRefresh:!0,onRefresh:S=>{f(),p(S.progress)},onUpdate:S=>p(S.progress)});l.push(M),p(M.progress),e.forEach((S,v)=>{let E=v%2===0?1:-1,b=i.matches?.4:1,g=it.create({trigger:S,start:"top 100%",end:"top 68%",onUpdate:y=>{let A=Math.pow(1-y.progress,2);S.style.setProperty("--j-slide",E*A*34*b+"px"),S.style.setProperty("--j-depth",-A*72*b+"px"),S.style.setProperty("--j-turn",-E*A*14*b+"deg")}});l.push(g)})},r=yc.querySelector(".journey-timeline"),e=[...r.querySelectorAll(".journey-step")],t=document.getElementById("particleMotion"),n=matchMedia("(prefers-reduced-motion: reduce)"),i=matchMedia("(max-width:760px)"),s=matchMedia("(hover:hover) and (pointer:fine)"),o=()=>n.matches||t?.dataset.playing==="false",a=(M,S,v)=>Math.min(v,Math.max(S,M)),l=[],c=[],h=-1,d=0,u=0,_=()=>{u||(u=requestAnimationFrame(()=>{u=0,f(),o()?p(1):it.refresh()}))};for(let M of e){let S=M.querySelector(".journey-card"),v={x:0,y:0,lift:0},b={duration:.32,ease:"power3.out",onUpdate:()=>{M.style.setProperty("--j-hover-x",v.x+"deg"),M.style.setProperty("--j-hover-y",v.y+"deg"),M.style.setProperty("--j-lift",v.lift+"px")}},g=mn.quickTo(v,"x",b),y=mn.quickTo(v,"y",b),A=mn.quickTo(v,"lift",b),w=()=>{g(0),y(0),A(0)};S.addEventListener("pointermove",L=>{if(o()||!s.matches||L.pointerType==="touch")return;let R=S.getBoundingClientRect(),N=a((L.clientX-R.left)/R.width,0,1),F=a((L.clientY-R.top)/R.height,0,1);g((.5-F)*9),y((N-.5)*12),A(-4),S.style.setProperty("--j-hot-x",N*100+"%"),S.style.setProperty("--j-hot-y",F*100+"%")},{passive:!0}),S.addEventListener("pointerleave",w,{passive:!0}),document.addEventListener("portfolio:theme-change",w)}"ResizeObserver"in window&&new ResizeObserver(_).observe(r),n.addEventListener("change",m),i.addEventListener("change",m),t&&new MutationObserver(m).observe(t,{attributes:!0,attributeFilter:["data-playing"]}),document.addEventListener("portfolio:theme-change",_),document.fonts?.ready.then(_),m(),yc.dataset.journeyEngine="gsap-scrolltrigger"}var ci=document.documentElement,ig=document.getElementById("particleMotion");if(ig){let Re=function(){let ae=ci.dataset.theme==="dark",I=window.PortfolioThemes?.get()||{id:"cyber-ai",glow:1,star:1,h:183,s:246};Y.uLight.value=ae?0:1,Y.uGlow.value=I.glow,Y.uStarScale.value=I.star;let he=Number.parseFloat(ci.style.getPropertyValue("--cinema-hue")),pe=Number.parseFloat(ci.style.getPropertyValue("--cinema-secondary")),fe=Number.isFinite(he)?Math.round(he/6)*6:I.h,$=Number.isFinite(pe)?Math.round(pe/6)*6:I.s,Ie=[ae,fe,$,I.id].join(":");if(Ie===K)return;K=Ie;let j=I.reactor?ae?I.reactor:I.reactorInk:null,me=j?parseInt(j.slice(1),16):0,P=j?[me>>16&255,me>>8&255,me&255].map(H=>H/255):Ce(fe+(($-fe+540)%360-180)*.45,.83,ae?.8:.45),T=I.id.startsWith("iron-armor")?ae?[[1,.74,.3],[1,.24,.22],P]:[[.68,.39,.045],[.77,.13,.16],P]:[Ce(fe,.92,ae?.75:.43),Ce($,.88,ae?.74:.46),P];Me=T.map(H=>H.map(le=>Math.round(le*255)).join(",")),a.size>130&&a.clear(),[Y.uColorA,Y.uColorB,Y.uColorC].forEach((H,le)=>H.value.setRGB(...T[le]))},Ne=function(ae){Pe=[],Je=[];let I=e.matches?11:20,he=Math.ceil(ae/I);for(let fe=0;fe<ae;fe++){let $=((fe%I+xe())/I*2-1)*1.18,Ie=((Math.floor(fe/I)+xe())/he*2-1)*1.18,j=(xe()-.5)*4.7,me=xe()>.58?1:0;Pe.push({x:$,y:Ie,z:j,phase:xe()*Math.PI*2,size:me?12+xe()*13:4+xe()*7,palette:(()=>{let P=xe();return P<.46?0:P<.94?1:2})(),star:me,vec:new z})}let pe=new Set;for(let fe=0;fe<ae;fe++){let $=Pe[fe],Ie=Pe.map((j,me)=>[me,($.x-j.x)**2+($.y-j.y)**2+(($.z-j.z)*.39)**2]).filter(([j])=>j!==fe).sort((j,me)=>j[1]-me[1]).slice(0,2);for(let[j,me]of Ie){if(me>.125)continue;let P=Math.min(fe,j),T=Math.max(fe,j),H=P+":"+T;pe.has(H)||(pe.add(H),Je.push(P,T))}}},$e=function(ae,I,he){let pe=[],fe=[],$=[],Ie=[],j=[];for(let P of ae){let T=Pe[P];pe.push(T.x*I,T.y*he,T.z),fe.push(T.phase),$.push(T.size),Ie.push(T.star),j.push(T.palette)}let me=new bn;return me.setAttribute("position",new Tt(pe,3)),me.setAttribute("aPhase",new Tt(fe,1)),me.setAttribute("aSize",new Tt($,1)),me.setAttribute("aStar",new Tt(Ie,1)),me.setAttribute("aPalette",new Tt(j,1)),me},Be=function(){if(!v||x||(y=document.documentElement.clientWidth||innerWidth,A=innerHeight,!y||!A))return;g=Math.min(devicePixelRatio||1,e.matches?1.1:1.35),n==="webgl"&&l?(l.setPixelRatio(g),l.setSize(y,A,!1)):i&&(t.width=Math.round(y*g),t.height=Math.round(A*g),i.setTransform(g,0,0,g,0,0)),v.aspect=y/A,v.updateProjectionMatrix(),Y.uAspect.value=v.aspect,Y.uDpr.value=g;let ae=e.matches?132:310;if(w!==ae&&(w=ae,Ne(ae)),o=Math.tan(52*Math.PI/360)*8.7,s=o*v.aspect,n!=="webgl"){k(0);return}h&&h.dispose(),d&&d.dispose(),h=$e(Pe.map((I,he)=>he),s,o),d=$e(Je,s,o),E?(E.geometry=h,b.geometry=d):(E=new Qa(h,u),E.frustumCulled=!1,E.renderOrder=2,b=new ja(d,f),b.frustumCulled=!1,b.renderOrder=1,c.add(b,E)),k(0)},te=function(ae,I,he){let pe=ae+":"+I+":"+he;if(a.has(pe))return a.get(pe);let fe=document.createElement("canvas");fe.width=fe.height=64;let $=fe.getContext("2d"),Ie=32,j=$.createRadialGradient(Ie,Ie,0,Ie,Ie,32);return j.addColorStop(0,"rgba("+ae+",.9)"),j.addColorStop(.2,"rgba("+ae+",.54)"),j.addColorStop(.48,"rgba("+ae+",.18)"),j.addColorStop(1,"rgba("+ae+",0)"),$.fillStyle=j,$.fillRect(0,0,64,64),$.fillStyle="rgb("+ae+")",I&&($.beginPath(),$.moveTo(Ie,7),$.quadraticCurveTo(Ie+2,Ie-3,57,Ie),$.quadraticCurveTo(Ie+2,Ie+3,Ie,57),$.quadraticCurveTo(Ie-2,Ie+3,7,Ie),$.quadraticCurveTo(Ie-2,Ie-3,Ie,7),$.fill()),$.fillStyle=he?"rgba(248,248,255,.95)":"rgba("+ae+",.98)",$.beginPath(),$.arc(Ie,Ie,I?3.8:6,0,Math.PI*2),$.fill(),a.set(pe,fe),fe},ve=function(){if(!i||!y||!A)return;c.updateMatrixWorld(!0),v.updateMatrixWorld(!0);let ae=i,I=ci.dataset.theme==="dark",he=window.PortfolioThemes?.get()||{star:1,glow:1},pe=Me,fe=v.aspect,$=Pe.map(j=>{let me=M*(.19+.16*Math.sin(j.phase))+j.phase,P=j.vec.set(j.x*s+.2*Math.sin(me),j.y*o+.17*Math.cos(me*.83)-.05*Math.sin(M*.6+j.phase),j.z+.29*Math.sin(me*.67)).applyMatrix4(c.matrixWorld),T=O((11-(v.position.z-P.z))/5.5,0,1);P.project(v);let H=P.x,le=P.y,ie=(H-R.x)*fe,Te=le-R.y,Ee=Math.hypot(ie,Te),Z=Math.max(0,1-Ee/.43)**2*F;return Ee>.015&&(H+=ie/Ee*Z*.075/fe,le+=Te/Ee*Z*.075),{x:(H+1)*y/2,y:(1-le)*A/2,depth:T,energy:Z,p:j,pulse:.78+.22*Math.sin(M*(1.05+.4*Math.sin(j.phase))+j.phase*2.4)}});ae.clearRect(0,0,y,A);let Ie=e.matches?105:190;for(let j=0;j<Je.length;j+=2){let me=$[Je[j]],P=$[Je[j+1]],T=Math.hypot(me.x-P.x,me.y-P.y);if(T>Ie||T<3||Math.max(me.x,P.x)<0||Math.min(me.x,P.x)>y||Math.max(me.y,P.y)<0||Math.min(me.y,P.y)>A)continue;let H=(me.depth+P.depth)/2,le=(me.energy+P.energy)/2;ae.globalAlpha=(1-T/Ie)*(.13+.28*H+.27*le)*(I?1.15:.85)*he.glow,ae.strokeStyle="rgb("+pe[0]+")",ae.lineWidth=.7+.45*H,ae.beginPath(),ae.moveTo(me.x,me.y),ae.lineTo(P.x,P.y),ae.stroke()}$.sort((j,me)=>j.depth-me.depth);for(let j of $){if(j.x<-30||j.x>y+30||j.y<-30||j.y>A+30)continue;let me=j.p,P=me.size*(.73+.72*j.depth)*(1+.45*j.energy)*he.star;ae.globalAlpha=O((.44+.48*j.depth)*j.pulse+.38*j.energy,0,.98)*(I?1:.9)*Math.min(1.15,he.glow),ae.drawImage(te(pe[me.palette],me.star,I),j.x-P/2,j.y-P/2,P,P)}ae.globalAlpha=1},_e=function(){return!r.matches&&ig.dataset.playing==="true"&&!document.hidden},k=function(ae){if(!v||x)return;M+=ae/1e3*(window.PortfolioThemes?.get().speed||1),Re();let I=1-Math.exp(-ae/110);R.lerp(L,1-Math.exp(-ae/85)),F+=(Number(N)-F)*I,X+=(B-X)*(1-Math.exp(-ae/250)),Y.uTime.value=M,Y.uPointerMix.value=F;let he=Number(ci.style.getPropertyValue("--lens-focus"))||0,pe=Number(ci.style.getPropertyValue("--lens-warp"))||0,fe=_e()?1:0;v.position.x=fe*(R.x*.085+Math.sin(X*Math.PI*4)*.18),v.position.y=fe*(R.y*.075+Math.cos(X*Math.PI*4)*.15),v.position.z=8.7-fe*(.45*he+.3*pe),v.lookAt(0,0,0),v.updateMatrixWorld(!0),c.rotation.x=.085*Math.cos(M*.17)-R.y*.085*F,c.rotation.y=.135*Math.sin(M*.19)+R.x*.125*F+X*.2,n==="webgl"&&l?l.render(S,v):ve()},Se=function(){m&&cancelAnimationFrame(m),m=_=0},Ke=function(ae){if(m=0,x||!_e())return;let I=e.matches?30:14.5,he=_?ae-_:I;he>=I&&(k(Math.min(he,75)),_=ae),m=requestAnimationFrame(Ke)},Fe=function(){!p||x||(_e()?m||(_=0,m=requestAnimationFrame(Ke)):(Se(),N=!1,F=0,Y.uPointerMix.value=0,k(0)))},He=function(){p=!0,ci.dataset.particleRenderer=n==="webgl"?"three-webgl":"three-canvas",ci.dataset.threeVersion="188",document.dispatchEvent(new Event("portfolio:webgl-ready")),Fe()},rt=function(ae="WebGL unavailable"){if(!x){if(Se(),p=!1,n==="canvas"){x=!0,t.remove(),ci.dataset.particleRenderer="canvas2d",delete ci.dataset.threeVersion,document.dispatchEvent(new Event("portfolio:webgl-fallback"));return}ci.dataset.webglStatus=String(ae).slice(0,100),t.remove(),h?.dispose(),d?.dispose(),u?.dispose(),f?.dispose();try{l?.dispose()}catch{}l=null,h=d=u=f=void 0;try{if(n="canvas",t=document.createElement("canvas"),t.className="portfolio-particle-bg portfolio-three-canvas",t.setAttribute("aria-hidden","true"),i=t.getContext("2d",{alpha:!0}),!i)throw new Error("Canvas unavailable");document.body.prepend(t),Be(),He()}catch{rt("Canvas unavailable")}}},r=matchMedia("(prefers-reduced-motion: reduce)"),e=matchMedia("(max-width:760px)"),t=document.createElement("canvas");t.className="portfolio-particle-bg portfolio-webgl-bg",t.setAttribute("aria-hidden","true");let n="webgl",i=null,s=0,o=0,a=new Map,l,c,h,d,u,f,p=!1,x=!1,m=0,_=0,M=0,S,v,E,b,g=1,y=0,A=0,w=0,L=new De(0,0),R=new De(0,0),N=!1,F=0,B=0,X=0,O=(ae,I,he)=>Math.max(I,Math.min(he,ae)),Y={uTime:{value:0},uPointer:{value:R},uPointerMix:{value:0},uAspect:{value:1},uDpr:{value:1},uLight:{value:1},uGlow:{value:1},uStarScale:{value:1},uColorA:{value:new ct},uColorB:{value:new ct},uColorC:{value:new ct}},q=`
    uniform float uTime; uniform vec2 uPointer; uniform float uPointerMix;
    uniform float uAspect; uniform float uDpr; uniform float uLight; uniform float uStarScale;
    attribute float aPhase; attribute float aSize; attribute float aStar; attribute float aPalette;
    varying float vDepth; varying float vEnergy; varying float vPulse; varying float vStar; varying float vPalette;
    vec4 locatePoint(){
      vec3 p=position;
      float f=uTime*(.19+.16*sin(aPhase))+aPhase;
      p.x+=.20*sin(f); p.y+=.17*cos(f*.83)-.05*sin(uTime*.6+aPhase); p.z+=.29*sin(f*.67);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec4 clip=projectionMatrix*mv;
      vec2 ndc=clip.xy/clip.w;
      vec2 diff=(ndc-uPointer)*vec2(uAspect,1.);
      float d=length(diff);
      float power=pow(max(0.,1.-d/.43),2.)*uPointerMix;
      vec2 displacement=diff/max(d,.015)*power*.075;
      clip.xy+=vec2(displacement.x/uAspect,displacement.y)*clip.w;
      vDepth=clamp((11.-(-mv.z))/5.5,0.,1.);
      vEnergy=power; vStar=aStar; vPalette=aPalette;
      vPulse=.78+.22*sin(uTime*(1.05+.4*sin(aPhase))+aPhase*2.4);
      return clip;
    }
  `,D=q+`
    void main(){
      gl_Position=locatePoint();
      gl_PointSize=clamp(aSize*(.73+.72*vDepth)*(1.+.45*vEnergy)*uDpr*uStarScale,2.,44.);
    }
  `,de=`
    uniform float uLight; uniform float uGlow; uniform vec3 uColorA; uniform vec3 uColorB; uniform vec3 uColorC;
    varying float vDepth; varying float vEnergy; varying float vPulse; varying float vStar; varying float vPalette;
    void main(){
      vec2 p=(gl_PointCoord-.5)*2.;
      float r=length(p);
      if(r>1.) discard;
      float halo=exp(-r*r*6.)*.70;
      float dotCore=exp(-r*r*75.)*.94;
      float ray=pow(max(0.,1.-abs(p.x)*10.-abs(p.y)*1.12),2.0)
              +pow(max(0.,1.-abs(p.y)*10.-abs(p.x)*1.12),2.0);
      float crossStar=clamp(ray,0.,1.);
      float shape=halo+mix(dotCore,crossStar*.91+dotCore*.48,vStar);
      float brightness=clamp((.46+.48*vDepth)*vPulse+.45*vEnergy,0.,1.);
      float alpha=clamp(shape*brightness*(1.-uLight*.12)*uGlow,0.,.95);
      vec3 tint=vPalette<.5?uColorA:(vPalette<1.5?uColorB:uColorC);
      vec3 color=mix(tint,vec3(1.),dotCore*(1.-uLight)*.55);
      gl_FragColor=vec4(color,alpha);
    }
  `,Ae=q+"void main(){gl_Position=locatePoint();}",Ze=`
    uniform float uLight; uniform float uGlow; uniform vec3 uColorA;
    varying float vDepth; varying float vEnergy; varying float vPulse;
    void main(){float alpha=(.10+.19*vDepth+.21*vEnergy)*vPulse*(1.-.20*uLight)*uGlow;gl_FragColor=vec4(uColorA,alpha);}
  `,K="",Me=["191,166,255","99,219,255","235,150,255"],Ce=(ae,I,he)=>{ae=(ae%360+360)%360;let pe=(1-Math.abs(2*he-1))*I,fe=pe*(1-Math.abs(ae/60%2-1)),$=he-pe/2;return(ae<60?[pe,fe,0]:ae<120?[fe,pe,0]:ae<180?[0,pe,fe]:ae<240?[0,fe,pe]:ae<300?[fe,0,pe]:[pe,0,fe]).map(j=>j+$)},xe=(()=>{let ae=178192675;return()=>(ae=Math.imul(ae,1664525)+1013904223>>>0,ae/4294967296)})(),Pe=[],Je=[];S=new Er,v=new Xt(52,1,.1,45),v.position.z=8.7,c=new Sn,S.add(c),Re();try{let ae=t.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"low-power",depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!ae)throw new Error("No WebGL2 context");l=new cs({canvas:t,context:ae,alpha:!0,antialias:!1,powerPreference:"low-power"}),l.setClearColor(0,0);let I={uniforms:Y,transparent:!0,depthTest:!1,depthWrite:!1,blending:os};if(u=new mi({...I,vertexShader:D,fragmentShader:de}),f=new mi({...I,vertexShader:Ae,fragmentShader:Ze}),t.addEventListener("webglcontextlost",he=>{he.preventDefault(),rt("WebGL context lost")},{once:!0}),document.body.prepend(t),Be(),l.getContext().isContextLost())throw new Error("WebGL context lost");if(l.info.render.calls<2)throw new Error("WebGL draw did not complete");if(l.getContext().getError()!==l.getContext().NO_ERROR)throw new Error("WebGL draw error");ci.dataset.webglStatus="active",He()}catch(ae){rt(ae?.message||"WebGL unavailable")}x||(new MutationObserver(Fe).observe(ig,{attributes:!0,attributeFilter:["data-playing"]}),new MutationObserver(()=>{Re(),k(0)}).observe(ci,{attributes:!0,attributeFilter:["data-theme"]}),document.addEventListener("portfolio:theme-change",()=>queueMicrotask(()=>{Re(),k(0)})),addEventListener("resize",Be,{passive:!0}),addEventListener("scroll",()=>{B=O(scrollY/Math.max(1,ci.scrollHeight-innerHeight),0,1)},{passive:!0}),document.addEventListener("pointermove",ae=>{!_e()||ae.pointerType==="touch"||(L.set(ae.clientX/Math.max(y,1)*2-1,1-ae.clientY/Math.max(A,1)*2),N=!0)},{passive:!0}),document.addEventListener("pointerout",ae=>{ae.relatedTarget||(N=!1,L.set(0,0))},{passive:!0}),document.addEventListener("visibilitychange",Fe))}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollToPlugin.js:
  (*!
   * ScrollToPlugin 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
