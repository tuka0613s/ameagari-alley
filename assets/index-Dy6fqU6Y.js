(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Vr="180",Td=0,wu=1,Ad=2,yf=1,Rd=2,ei=3,Wn=0,Xe=1,_n=2,Ti=0,zs=1,kc=2,Eu=3,Tu=4,Cd=5,Zi=100,Pd=101,Id=102,Dd=103,Ld=104,Ud=200,Nd=201,Fd=202,Bd=203,Hc=204,Vc=205,Od=206,zd=207,kd=208,Hd=209,Vd=210,Gd=211,Wd=212,Xd=213,qd=214,Gc=0,Wc=1,Xc=2,Gs=3,qc=4,Yc=5,$c=6,Zc=7,Mf=0,Yd=1,$d=2,Ai=0,Zd=1,Kd=2,Jd=3,Sf=4,jd=5,Qd=6,tp=7,bf=300,Ws=301,Xs=302,aa=303,Kc=304,va=306,qs=1e3,oi=1001,Jc=1002,un=1003,ep=1004,Yr=1005,Oe=1006,Ua=1007,Hn=1008,li=1009,wf=1010,Ef=1011,Ir=1012,Wl=1013,Ri=1014,Ke=1015,vn=1016,Xl=1017,ql=1018,Dr=1020,Tf=35902,Af=35899,Rf=1021,Cf=1022,ln=1023,Lr=1026,Ur=1027,ya=1028,Ma=1029,Pf=1030,Yl=1031,$l=1033,ea=33776,na=33777,ia=33778,sa=33779,jc=35840,Qc=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,cl=37811,ll=37812,ul=37813,hl=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,_l=37820,xl=37821,vl=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,wl=36285,El=36286,np=3200,ip=3201,If=0,sp=1,Si="",Pe="srgb",Ci="srgb-linear",ca="linear",le="srgb",es=7680,Au=519,rp=512,op=513,ap=514,Df=515,cp=516,lp=517,up=518,hp=519,Tl=35044,Ru="300 es",Cn=2e3,la=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cu=1234567;const Er=Math.PI/180,Nr=180/Math.PI;function Gn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Vt(s,t,e){return Math.max(t,Math.min(e,s))}function Zl(s,t){return(s%t+t)%t}function fp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function dp(s,t,e){return s!==t?(e-s)/(t-s):0}function Tr(s,t,e){return(1-e)*s+e*t}function pp(s,t,e,n){return Tr(s,t,1-Math.exp(-e*n))}function mp(s,t=1){return t-Math.abs(Zl(s,t*2)-t)}function gp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function _p(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function vp(s,t){return s+Math.random()*(t-s)}function yp(s){return s*(.5-Math.random())}function Mp(s){s!==void 0&&(Cu=s);let t=Cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sp(s){return s*Er}function bp(s){return s*Nr}function wp(s){return(s&s-1)===0&&s!==0}function Ep(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Tp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ap(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*_,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*_,a*l);break;case"ZYZ":s.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sa={DEG2RAD:Er,RAD2DEG:Nr,generateUUID:Gn,clamp:Vt,euclideanModulo:Zl,mapLinear:fp,inverseLerp:dp,lerp:Tr,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:_p,randInt:xp,randFloat:vp,randFloatSpread:yp,seededRandom:Mp,degToRad:Sp,radToDeg:bp,isPowerOfTwo:wp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ap,normalize:oe,denormalize:Rn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Js{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[o+0],d=r[o+1],_=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=_,t[e+3]=y;return}if(h!==y||c!==f||l!==d||u!==_){let m=1-a;const p=c*f+l*d+u*_+h*y,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),T=Math.atan2(S,p*v);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}const g=a*v;if(c=c*m+f*g,l=l*m+d*g,u=u*m+_*g,h=h*m+y*g,m===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+u*h+c*d-l*f,t[e+1]=c*_+u*f+l*h-a*d,t[e+2]=l*_+u*d+a*f-c*h,t[e+3]=u*_-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new N,Pu=new Js;class Yt{constructor(t,e,n,i,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],y=i[0],m=i[3],p=i[6],v=i[1],x=i[4],g=i[7],S=i[2],T=i[5],b=i[8];return r[0]=o*y+a*v+c*S,r[3]=o*m+a*x+c*T,r[6]=o*p+a*g+c*b,r[1]=l*y+u*v+h*S,r[4]=l*m+u*x+h*T,r[7]=l*p+u*g+h*b,r[2]=f*y+d*v+_*S,r[5]=f*m+d*x+_*T,r[8]=f*p+d*g+_*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,_=e*h+n*f+i*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return t[0]=h*y,t[1]=(i*l-u*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(u*e-i*c)*y,t[5]=(i*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new Yt;function Lf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rp(){const s=Fr("canvas");return s.style.display="block",s}const Iu={};function Br(s){s in Iu||(Iu[s]=!0,console.warn(s))}function Cp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Du=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){const s={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ci]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:Du,fromXYZ:Lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Du,fromXYZ:Lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),s}const ie=Pp();function ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ns;class Ip{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Fr("canvas")),ns.width=t.width,ns.height=t.height;const i=ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dp=0;class Kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ba(i[o].image)):r.push(Ba(i[o]))}else r=Ba(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ip.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lp=0;const Oa=new N;class ze extends Ks{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=oi,i=oi,r=Oe,o=Hn,a=ln,c=li,l=ze.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Gn(),this.name="",this.source=new Kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=bf;ze.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,g=(d+1)/2,S=(p+1)/2,T=(u+f)/4,b=(h+y)/4,A=(_+m)/4;return x>g&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=b/n):g>S?g<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(g),n=T/i,r=A/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=b/r,i=A/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(h-y)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Up extends Ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new ze(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Kl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Up{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uf extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class me{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Zr.subVectors(this.max,nr),is.subVectors(t.a,nr),ss.subVectors(t.b,nr),rs.subVectors(t.c,nr),fi.subVectors(ss,is),di.subVectors(rs,ss),Ni.subVectors(is,rs);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Ni.z,Ni.y,fi.z,0,-fi.x,di.z,0,-di.x,Ni.z,0,-Ni.x,-fi.y,fi.x,0,-di.y,di.x,0,-Ni.y,Ni.x,0];return!za(e,is,ss,rs,Zr)||(e=[1,0,0,0,1,0,0,0,1],!za(e,is,ss,rs,Zr))?!1:(Kr.crossVectors(fi,di),e=[Kr.x,Kr.y,Kr.z],za(e,is,ss,rs,Zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new N,new N,new N,new N,new N,new N,new N,new N],bn=new N,$r=new me,is=new N,ss=new N,rs=new N,fi=new N,di=new N,Ni=new N,nr=new N,Zr=new N,Kr=new N,Fi=new N;function za(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Fi.fromArray(s,r);const a=i.x*Math.abs(Fi.x)+i.y*Math.abs(Fi.y)+i.z*Math.abs(Fi.z),c=t.dot(Fi),l=e.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Np=new me,ir=new N,ka=new N;class nn{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(ka)),this.expandByPoint(ir.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new N,Ha=new N,Jr=new N,pi=new N,Va=new N,jr=new N,Ga=new N;class Gr{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ha.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Jr),a=pi.dot(this.direction),c=-pi.dot(Jr),l=pi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){const y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ha).addScaledVector(Jr,f),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){Va.subVectors(e,t),jr.subVectors(n,t),Ga.crossVectors(Va,jr);let o=this.direction.dot(Ga),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);const c=a*this.direction.dot(jr.crossVectors(pi,jr));if(c<0)return null;const l=a*this.direction.dot(Va.cross(pi));if(l<0||c+l>o)return null;const u=-a*pi.dot(Ga);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,i,r,o,a,c,l,u,h,f,d,_,y,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,h,f,d,_,y,m)}set(t,e,n,i,r,o,a,c,l,u,h,f,d,_,y,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,_=a*u,y=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+_*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,_=l*u,y=l*h;e[0]=f+y*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-_,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,_=l*u,y=l*h;e[0]=f-y*a,e[4]=-o*h,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,_=a*u,y=a*h;e[0]=c*u,e[4]=_*l-d,e[8]=f*l+y,e[1]=c*h,e[5]=y*l+f,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,_=a*c,y=a*l;e[0]=c*u,e[4]=y-f*h,e[8]=_*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+_,e[10]=f-y*h}else if(t.order==="XZY"){const f=o*c,d=o*l,_=a*c,y=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+y,e[5]=o*u,e[9]=d*h-_,e[2]=_*h-d,e[6]=a*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Bp)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),mi.crossVectors(n,on),mi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),mi.crossVectors(n,on)),mi.normalize(),Qr.crossVectors(on,mi),i[0]=mi.x,i[4]=Qr.x,i[8]=on.x,i[1]=mi.y,i[5]=Qr.y,i[9]=on.y,i[2]=mi.z,i[6]=Qr.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],y=n[6],m=n[10],p=n[14],v=n[3],x=n[7],g=n[11],S=n[15],T=i[0],b=i[4],A=i[8],w=i[12],M=i[1],C=i[5],E=i[9],R=i[13],I=i[2],D=i[6],L=i[10],k=i[14],B=i[3],z=i[7],W=i[11],J=i[15];return r[0]=o*T+a*M+c*I+l*B,r[4]=o*b+a*C+c*D+l*z,r[8]=o*A+a*E+c*L+l*W,r[12]=o*w+a*R+c*k+l*J,r[1]=u*T+h*M+f*I+d*B,r[5]=u*b+h*C+f*D+d*z,r[9]=u*A+h*E+f*L+d*W,r[13]=u*w+h*R+f*k+d*J,r[2]=_*T+y*M+m*I+p*B,r[6]=_*b+y*C+m*D+p*z,r[10]=_*A+y*E+m*L+p*W,r[14]=_*w+y*R+m*k+p*J,r[3]=v*T+x*M+g*I+S*B,r[7]=v*b+x*C+g*D+S*z,r[11]=v*A+x*E+g*L+S*W,r[15]=v*w+x*R+g*k+S*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],_=t[3],y=t[7],m=t[11],p=t[15];return _*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+y*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-e*c*h+e*a*f+i*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],_=t[12],y=t[13],m=t[14],p=t[15],v=h*m*l-y*f*l+y*c*d-a*m*d-h*c*p+a*f*p,x=_*f*l-u*m*l-_*c*d+o*m*d+u*c*p-o*f*p,g=u*y*l-_*h*l+_*a*d-o*y*d-u*a*p+o*h*p,S=_*h*c-u*y*c-_*a*f+o*y*f+u*a*m-o*h*m,T=e*v+n*x+i*g+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=v*b,t[1]=(y*f*r-h*m*r-y*i*d+n*m*d+h*i*p-n*f*p)*b,t[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*p+n*c*p)*b,t[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*b,t[4]=x*b,t[5]=(u*m*r-_*f*r+_*i*d-e*m*d-u*i*p+e*f*p)*b,t[6]=(_*c*r-o*m*r-_*i*l+e*m*l+o*i*p-e*c*p)*b,t[7]=(o*f*r-u*c*r+u*i*l-e*f*l-o*i*d+e*c*d)*b,t[8]=g*b,t[9]=(_*h*r-u*y*r-_*n*d+e*y*d+u*n*p-e*h*p)*b,t[10]=(o*y*r-_*a*r+_*n*l-e*y*l-o*n*p+e*a*p)*b,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*b,t[12]=S*b,t[13]=(u*y*i-_*h*i+_*n*f-e*y*f-u*n*m+e*h*m)*b,t[14]=(_*a*i-o*y*i-_*n*c+e*y*c+o*n*m-e*a*m)*b,t[15]=(o*h*i-u*a*i+u*n*c-e*h*c-o*n*f+e*a*f)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,_=r*h,y=o*u,m=o*h,p=a*h,v=c*l,x=c*u,g=c*h,S=n.x,T=n.y,b=n.z;return i[0]=(1-(y+p))*S,i[1]=(d+g)*S,i[2]=(_-x)*S,i[3]=0,i[4]=(d-g)*T,i[5]=(1-(f+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(_+x)*b,i[9]=(m-v)*b,i[10]=(1-(f+y))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=os.set(i[0],i[1],i[2]).length();const o=os.set(i[4],i[5],i[6]).length(),a=os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const l=1/r,u=1/o,h=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Cn,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let _,y;if(c)_=r/(o-r),y=o*r/(o-r);else if(a===Cn)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===la)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Cn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let _,y;if(c)_=1/(o-r),y=o/(o-r);else if(a===Cn)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===la)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new N,wn=new jt,Fp=new N(0,0,0),Bp=new N(1,1,1),mi=new N,Qr=new N,on=new N,Uu=new jt,Nu=new Js;class Xn{constructor(t=0,e=0,n=0,i=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Op=0;const Fu=new N,as=new Js,Jn=new jt,to=new N,sr=new N,zp=new N,kp=new Js,Bu=new N(1,0,0),Ou=new N(0,1,0),zu=new N(0,0,1),ku={type:"added"},Hp={type:"removed"},cs={type:"childadded",child:null},Wa={type:"childremoved",child:null};class ke extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new N,e=new Xn,n=new Js,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new Yt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(sr,to,this.up):Jn.lookAt(to,sr,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Jn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ke.DEFAULT_UP=new N(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new N,jn=new N,Xa=new N,Qn=new N,ls=new N,us=new N,Hu=new N,qa=new N,Ya=new N,$a=new N,Za=new fe,Ka=new fe,Ja=new fe;class Ie{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){En.subVectors(i,e),jn.subVectors(n,e),Xa.subVectors(t,e);const o=En.dot(En),a=En.dot(jn),c=En.dot(Xa),l=jn.dot(jn),u=jn.dot(Xa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Za.setScalar(0),Ka.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ka,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),jn.subVectors(t,e),En.cross(jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ie.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ie.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ie.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ie.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ie.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ls.subVectors(i,n),us.subVectors(r,n),qa.subVectors(t,n);const c=ls.dot(qa),l=us.dot(qa);if(c<=0&&l<=0)return e.copy(n);Ya.subVectors(t,i);const u=ls.dot(Ya),h=us.dot(Ya);if(u>=0&&h<=u)return e.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ls,o);$a.subVectors(t,r);const d=ls.dot($a),_=us.dot($a);if(_>=0&&d<=_)return e.copy(r);const y=d*l-c*_;if(y<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(us,a);const m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return Hu.subVectors(r,i),a=(h-u)/(h-u+(d-_)),e.copy(i).addScaledVector(Hu,a);const p=1/(m+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(ls,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function ja(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Zl(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ja(o,r,t+1/3),this.g=ja(o,r,t),this.b=ja(o,r,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ie.workingToColorSpace(Ve.copy(this),t),Math.round(Vt(Ve.r*255,0,255))*65536+Math.round(Vt(Ve.g*255,0,255))*256+Math.round(Vt(Ve.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Pe){ie.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(eo);const n=Tr(gi.h,eo.h,e),i=Tr(gi.s,eo.s,e),r=Tr(gi.l,eo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Jt;Jt.NAMES=Ff;let Vp=0;class Ii extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=zs,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Vc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hc&&(n.blendSrc=this.blendSrc),this.blendDst!==Vc&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jl extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const si=Gp();function Gp(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Wp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Vt(s,-65504,65504),si.floatView[0]=s;const t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function Xp(s){const t=s>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(s&1023)]+si.exponentTable[t],si.floatView[0]}class yr{static toHalfFloat(t){return Wp(t)}static fromHalfFloat(t){return Xp(t)}}const be=new N,no=new st;let qp=0;class Me{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}}class Bf extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Of extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yp=0;const pn=new jt,Qa=new ke,hs=new N,an=new me,rr=new me,Ce=new N;class ue extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?Of:Bf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(an.min,rr.min),an.expandByPoint(Ce),Ce.addVectors(an.max,rr.max),an.expandByPoint(Ce)):(an.expandByPoint(rr.min),an.expandByPoint(rr.max))}an.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ce.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(t,l),Ce.add(hs)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new N,c[A]=new N;const l=new N,u=new N,h=new N,f=new st,d=new st,_=new st,y=new N,m=new N;function p(A,w,M){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),_.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),_.sub(f);const C=1/(d.x*_.y-_.x*d.y);isFinite(C)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(C),a[A].add(y),a[w].add(y),a[M].add(y),c[A].add(m),c[w].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,w=v.length;A<w;++A){const M=v[A],C=M.start,E=M.count;for(let R=C,I=C+E;R<I;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const x=new N,g=new N,S=new N,T=new N;function b(A){S.fromBufferAttribute(i,A),T.copy(S);const w=a[A];x.copy(w),x.sub(S.multiplyScalar(S.dot(w))).normalize(),g.crossVectors(T,w);const C=g.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,C)}for(let A=0,w=v.length;A<w;++A){const M=v[A],C=M.start,E=M.count;for(let R=C,I=C+E;R<I;R+=3)b(t.getX(R+0)),b(t.getX(R+1)),b(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,_=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let p=0;p<u;p++)f[_++]=l[d++]}return new Me(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vu=new jt,Bi=new Gr,io=new nn,Gu=new N,so=new N,ro=new N,oo=new N,tc=new N,ao=new N,Wu=new N,co=new N;class Kt extends ke{constructor(t=new ue,e=new jl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(tc.fromBufferAttribute(h,t),o?ao.addScaledVector(tc,u):ao.addScaledVector(tc.sub(e),u))}e.add(ao)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(io.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(io,Gu)===null||Bi.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){const m=f[_],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=v,S=x;g<S;g+=3){const T=a.getX(g),b=a.getX(g+1),A=a.getX(g+2);i=lo(this,p,t,n,l,u,h,T,b,A),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=_,p=y;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),g=a.getX(m+2);i=lo(this,o,t,n,l,u,h,v,x,g),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){const m=f[_],p=o[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=v,S=x;g<S;g+=3){const T=g,b=g+1,A=g+2;i=lo(this,p,t,n,l,u,h,T,b,A),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=_,p=y;m<p;m+=3){const v=m,x=m+1,g=m+2;i=lo(this,o,t,n,l,u,h,v,x,g),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function $p(s,t,e,n,i,r,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Wn,a),c===null)return null;co.copy(a),co.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:s}}function lo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,so),s.getVertexPosition(c,ro),s.getVertexPosition(l,oo);const u=$p(s,t,e,n,so,ro,oo,Wu);if(u){const h=new N;Ie.getBarycoord(Wu,so,ro,oo,h),i&&(u.uv=Ie.getInterpolatedAttribute(i,a,c,l,h,new st)),r&&(u.uv1=Ie.getInterpolatedAttribute(r,a,c,l,h,new st)),o&&(u.normal=Ie.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};Ie.getNormal(so,ro,oo,f.normal),u.face=f,u.barycoord=h}return u}class js extends ue{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(h,2));function _(y,m,p,v,x,g,S,T,b,A,w){const M=g/b,C=S/A,E=g/2,R=S/2,I=T/2,D=b+1,L=A+1;let k=0,B=0;const z=new N;for(let W=0;W<L;W++){const J=W*C-R;for(let ot=0;ot<D;ot++){const St=ot*M-E;z[y]=St*v,z[m]=J*x,z[p]=I,l.push(z.x,z.y,z.z),z[y]=0,z[m]=0,z[p]=T>0?1:-1,u.push(z.x,z.y,z.z),h.push(ot/b),h.push(1-W/A),k+=1}}for(let W=0;W<A;W++)for(let J=0;J<b;J++){const ot=f+J+D*W,St=f+J+D*(W+1),Tt=f+(J+1)+D*(W+1),yt=f+(J+1)+D*W;c.push(ot,St,yt),c.push(St,Tt,yt),B+=6}a.addGroup(d,B,w),d+=B,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=Ys(s[e]);for(const i in n)t[i]=n[i]}return t}function Zp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Ql={clone:Ys,merge:$e};var Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kf extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new N,Xu=new st,qu=new st;class cn extends kf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ds=1;class jp extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(fs,ds,t,e);i.layers=this.layers,this.add(i);const r=new cn(fs,ds,t,e);r.layers=this.layers,this.add(r);const o=new cn(fs,ds,t,e);o.layers=this.layers,this.add(o);const a=new cn(fs,ds,t,e);a.layers=this.layers,this.add(a);const c=new cn(fs,ds,t,e);c.layers=this.layers,this.add(c);const l=new cn(fs,ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Hf extends ze{constructor(t=[],e=Ws,n,i,r,o,a,c,l,u){super(t,e,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qp extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hf(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new js(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ti});r.uniforms.tEquirect.value=e;const o=new Kt(i,r),a=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Oe),new jp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ai extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class tu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new tu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class em extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new N;class Vn{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vn(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gf extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const or=new N,ms=new N,gs=new N,_s=new st,ar=new st,Wf=new jt,uo=new N,cr=new N,ho=new N,Yu=new st,nc=new st,$u=new st;class nm extends ke{constructor(t=new Gf){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vf(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Vn(n,3,0,!1)),ps.setAttribute("uv",new Vn(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new st(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;fo(uo.set(-.5,-.5,0),gs,o,ms,i,r),fo(cr.set(.5,-.5,0),gs,o,ms,i,r),fo(ho.set(.5,.5,0),gs,o,ms,i,r),Yu.set(0,0),nc.set(1,0),$u.set(1,1);let a=t.ray.intersectTriangle(uo,cr,ho,!1,or);if(a===null&&(fo(cr.set(-.5,.5,0),gs,o,ms,i,r),nc.set(0,1),a=t.ray.intersectTriangle(uo,ho,cr,!1,or),a===null))return;const c=t.ray.origin.distanceTo(or);c<t.near||c>t.far||e.push({distance:c,point:or.clone(),uv:Ie.getInterpolation(or,uo,cr,ho,Yu,nc,$u,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fo(s,t,e,n,i,r){_s.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ar.x=r*_s.x-i*_s.y,ar.y=i*_s.x+r*_s.y):ar.copy(_s),s.copy(t),s.x+=ar.x,s.y+=ar.y,s.applyMatrix4(Wf)}class Hs extends ze{constructor(t=null,e=1,n=1,i,r,o,a,c,l=un,u=un,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zu extends Me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new jt,Ku=new jt,po=[],Ju=new me,im=new jt,lr=new Kt,ur=new nn;class ic extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,im)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Ju.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Ju)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ur.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xs),Ku.multiplyMatrices(n,xs),lr.matrixWorld=Ku,lr.raycast(t,po);for(let o=0,a=po.length;o<a;o++){const c=po[o];c.instanceId=r,c.object=this,e.push(c)}po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(i*this.count),i,this.count,ya,Ke));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sc=new N,sm=new N,rm=new Yt;class ni{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=sc.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rm.getNormalMatrix(t),i=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new nn,om=new st(.5,.5),mo=new N;class ba{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],y=r[9],m=r[10],p=r[11],v=r[12],x=r[13],g=r[14],S=r[15];if(i[0].setComponents(l-o,d-u,p-_,S-v).normalize(),i[1].setComponents(l+o,d+u,p+_,S+v).normalize(),i[2].setComponents(l+a,d+h,p+y,S+x).normalize(),i[3].setComponents(l-a,d-h,p-y,S-x).normalize(),n)i[4].setComponents(c,f,m,g).normalize(),i[5].setComponents(l-c,d-f,p-m,S-g).normalize();else if(i[4].setComponents(l-c,d-f,p-m,S-g).normalize(),e===Cn)i[5].setComponents(l+c,d+f,p+m,S+g).normalize();else if(e===la)i[5].setComponents(c,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=om.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ln=new jt,Un=new ba;class eu{constructor(){this.coordinateSystem=Cn}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){const i=e.cameras[n];if(Ln.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Un.setFromProjectionMatrix(Ln,i.coordinateSystem,i.reversedDepth),Un.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){const i=e.cameras[n];if(Ln.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Un.setFromProjectionMatrix(Ln,i.coordinateSystem,i.reversedDepth),Un.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){const i=e.cameras[n];if(Ln.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Un.setFromProjectionMatrix(Ln,i.coordinateSystem,i.reversedDepth),Un.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){const i=e.cameras[n];if(Ln.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Un.setFromProjectionMatrix(Ln,i.coordinateSystem,i.reversedDepth),Un.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){const i=e.cameras[n];if(Ln.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Un.setFromProjectionMatrix(Ln,i.coordinateSystem,i.reversedDepth),Un.containsPoint(t))return!0}return!1}clone(){return new eu}}function rc(s,t){return s-t}function am(s,t){return s.z-t.z}function cm(s,t){return t.z-s.z}class lm{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const tn=new jt,um=new Jt(1,1,1),ju=new ba,hm=new eu,go=new me,zi=new nn,hr=new N,Qu=new N,fm=new N,oc=new lm,Ge=new Kt,_o=[];function dm(s,t,e=0){const n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ki(s,t){if(s.constructor!==t.constructor){const e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{const e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}class pm extends Kt{constructor(t,e,n=e*2,i){super(new ue,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Hs(e,t,t,ln,Ke);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Hs(e,t,t,Ma,Ri);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Hs(e,t,t,ln,Ke);n.colorSpace=ie.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),h=new Me(u,c,l);e.setAttribute(r,h)}if(t.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Me(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,tn),this.getBoundingBoxAt(r,go).applyMatrix4(tn),t.union(go)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,tn),this.getBoundingSphereAt(r,zi).applyMatrix4(tn),t.union(zi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(rc),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;tn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(um.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(rc),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const u in n.attributes){const h=e.getAttribute(u),f=n.getAttribute(u);dm(h,f,c);const d=h.itemSize;for(let _=h.count,y=l;_<y;_++){const m=c+_;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){const u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(u+f,c+o.getX(f));for(let f=o.count,d=h;f<d;f++)r.setX(u+f,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){const c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){const{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,d=r.index,_=d.array,y=t-h;for(let m=u;m<u+f;m++)_[m]=_[m]+y;d.array.copyWithin(e,u,u+f),d.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){const{vertexStart:u,reservedVertexCount:h}=l,f=r.attributes;for(const d in f){const _=f[d],{array:y,itemSize:m}=_;y.copyWithin(t*m,u*m,(u+h)*m),_.addUpdateRange(t*m,h*m)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){const r=new me,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(hr.fromBufferAttribute(a,u))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){const r=new nn;this.getBoundingBoxAt(t,go),go.getCenter(r.center);const o=n.index,a=n.attributes.position;let c=0;for(let l=i.start,u=i.start+i.count;l<u;l++){let h=l;o&&(h=o.getX(h)),hr.fromBufferAttribute(a,h),c=Math.max(c,r.center.distanceToSquared(hr))}r.radius=Math.sqrt(c),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(rc);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const i=new Int32Array(t),r=new Int32Array(t);ki(this._multiDrawCounts,i),ki(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;const o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ki(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ki(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),ki(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ue,this._initializeGeometry(r));const o=this.geometry;r.index&&ki(r.index.array,o.index.array);for(const a in r.attributes)ki(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Ge.material=this.material,Ge.geometry.index=o.index,Ge.geometry.attributes=o.attributes,Ge.geometry.boundingBox===null&&(Ge.geometry.boundingBox=new me),Ge.geometry.boundingSphere===null&&(Ge.geometry.boundingSphere=new nn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;const l=n[a].geometryIndex,u=i[l];Ge.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Ge.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Ge.geometry.boundingBox),this.getBoundingSphereAt(l,Ge.geometry.boundingSphere),Ge.raycast(t,_o);for(let h=0,f=_o.length;h<f;h++){const d=_o[h];d.object=this,d.batchId=a,e.push(d)}_o.length=0}Ge.material=null,Ge.geometry.index=null,Ge.geometry.attributes={},Ge.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,_=d.image.data,y=n.isArrayCamera?hm:ju;f&&!n.isArrayCamera&&(tn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),ju.setFromProjectionMatrix(tn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){tn.copy(this.matrixWorld).invert(),hr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(tn),Qu.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(tn);for(let x=0,g=c.length;x<g;x++)if(c[x].visible&&c[x].active){const S=c[x].geometryIndex;this.getMatrixAt(x,tn),this.getBoundingSphereAt(S,zi).applyMatrix4(tn);let T=!1;if(f&&(T=!y.intersectsSphere(zi,n)),!T){const b=h[S],A=fm.subVectors(zi.center,hr).dot(Qu);oc.push(b.start,b.count,A,x)}}const p=oc.list,v=this.customSort;v===null?p.sort(r.transparent?cm:am):v.call(this,p,n);for(let x=0,g=p.length;x<g;x++){const S=p[x];l[m]=S.start*a,u[m]=S.count,_[m]=S.index,m++}oc.reset()}else for(let p=0,v=c.length;p<v;p++)if(c[p].visible&&c[p].active){const x=c[p].geometryIndex;let g=!1;if(f&&(this.getMatrixAt(p,tn),this.getBoundingSphereAt(x,zi).applyMatrix4(tn),g=!y.intersectsSphere(zi,n)),!g){const S=h[x];l[m]=S.start*a,u[m]=S.count,_[m]=p,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}}class mm extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ua=new N,ha=new N,th=new jt,fr=new Gr,xo=new nn,ac=new N,eh=new N;class wa extends ke{constructor(t=new ue,e=new mm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ua.fromBufferAttribute(e,i-1),ha.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ua.distanceTo(ha);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;th.copy(i).invert(),fr.copy(t.ray).applyMatrix4(th);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let y=d,m=_-1;y<m;y+=l){const p=u.getX(y),v=u.getX(y+1),x=vo(this,t,fr,c,p,v,y);x&&e.push(x)}if(this.isLineLoop){const y=u.getX(_-1),m=u.getX(d),p=vo(this,t,fr,c,y,m,_-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let y=d,m=_-1;y<m;y+=l){const p=vo(this,t,fr,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){const y=vo(this,t,fr,c,_-1,d,_-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(ua.fromBufferAttribute(a,i),ha.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,ha,ac,eh)>n)return;ac.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ac);if(!(l<t.near||l>t.far))return{distance:l,point:eh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const nh=new N,ih=new N;class Xf extends wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nh.distanceTo(ih);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qf extends wa{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class gm extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sh=new jt,Al=new Gr,yo=new nn,Mo=new N;class Yf extends ke{constructor(t=new ue,e=new gm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;sh.copy(i).invert(),Al.copy(t.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,y=d;_<y;_++){const m=l.getX(_);Mo.fromBufferAttribute(h,m),rh(Mo,m,c,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,y=d;_<y;_++)Mo.fromBufferAttribute(h,_),rh(Mo,_,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rh(s,t,e,n,i,r,o){const a=Al.distanceSqToPoint(s);if(a<e){const c=new N;Al.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Qi extends ze{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nu extends ze{constructor(t,e,n=Ri,i,r,o,a=un,c=un,l,u=Lr,h=1){if(u!==Lr&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $f extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ea extends ue{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let _=0;const y=[],m=n/2;let p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function v(){const g=new N,S=new N;let T=0;const b=(e-t)/n;for(let A=0;A<=r;A++){const w=[],M=A/r,C=M*(e-t)+t;for(let E=0;E<=i;E++){const R=E/i,I=R*c+a,D=Math.sin(I),L=Math.cos(I);S.x=C*D,S.y=-M*n+m,S.z=C*L,h.push(S.x,S.y,S.z),g.set(D,b,L).normalize(),f.push(g.x,g.y,g.z),d.push(R,1-M),w.push(_++)}y.push(w)}for(let A=0;A<i;A++)for(let w=0;w<r;w++){const M=y[w][A],C=y[w+1][A],E=y[w+1][A+1],R=y[w][A+1];(t>0||w!==0)&&(u.push(M,C,R),T+=3),(e>0||w!==r-1)&&(u.push(C,E,R),T+=3)}l.addGroup(p,T,0),p+=T}function x(g){const S=_,T=new st,b=new N;let A=0;const w=g===!0?t:e,M=g===!0?1:-1;for(let E=1;E<=i;E++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),_++;const C=_;for(let E=0;E<=i;E++){const I=E/i*c+a,D=Math.cos(I),L=Math.sin(I);b.x=w*L,b.y=m*M,b.z=w*D,h.push(b.x,b.y,b.z),f.push(0,M,0),T.x=D*.5+.5,T.y=L*.5*M+.5,d.push(T.x,T.y),_++}for(let E=0;E<i;E++){const R=S+E,I=C+E;g===!0?u.push(I,I+1,R):u.push(I+1,I,R),A+=3}l.addGroup(p,A,g===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class iu extends ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new N,g=new N,S=new N;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],g),d(e[T+2],S),c(x,g,S,v)}function c(v,x,g,S){const T=S+1,b=[];for(let A=0;A<=T;A++){b[A]=[];const w=v.clone().lerp(g,A/T),M=x.clone().lerp(g,A/T),C=T-A;for(let E=0;E<=C;E++)E===0&&A===T?b[A][E]=w:b[A][E]=w.clone().lerp(M,E/C)}for(let A=0;A<T;A++)for(let w=0;w<2*(T-A)-1;w++){const M=Math.floor(w/2);w%2===0?(f(b[A][M+1]),f(b[A+1][M]),f(b[A][M])):(f(b[A][M+1]),f(b[A+1][M+1]),f(b[A+1][M]))}}function l(v){const x=new N;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(v),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function u(){const v=new N;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const g=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(g,1-S)}_(),h()}function h(){for(let v=0;v<o.length;v+=6){const x=o[v+0],g=o[v+2],S=o[v+4],T=Math.max(x,g,S),b=Math.min(x,g,S);T>.9&&b<.1&&(x<.2&&(o[v+0]+=1),g<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const g=v*3;x.x=t[g+0],x.y=t[g+1],x.z=t[g+2]}function _(){const v=new N,x=new N,g=new N,S=new N,T=new st,b=new st,A=new st;for(let w=0,M=0;w<r.length;w+=9,M+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),g.set(r[w+6],r[w+7],r[w+8]),T.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),S.copy(v).add(x).add(g).divideScalar(3);const C=m(S);y(T,M+0,v,C),y(b,M+2,x,C),y(A,M+4,g,C)}}function y(v,x,g,S){S<0&&v.x===1&&(o[x]=v.x-1),g.x===0&&g.z===0&&(o[x]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new iu(t.vertices,t.indices,t.radius,t.details)}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new st:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,i=[],r=[],o=[],a=new N,c=new jt;for(let d=0;d<=t;d++){const _=d/t;i[d]=this.getTangentAt(_,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Vt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Vt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(i[_],d*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class su extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new st){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class _m extends su{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ru(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const So=new N,cc=new ru,lc=new ru,uc=new ru;class xm extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(So.subVectors(i[0],i[1]).add(i[0]),l=So);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(So.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=So),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),cc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,_,y,m),lc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,_,y,m),uc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,_,y,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),lc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),uc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(cc.calc(c),lc.calc(c),uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function oh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function vm(s,t){const e=1-s;return e*e*t}function ym(s,t){return 2*(1-s)*s*t}function Mm(s,t){return s*s*t}function Ar(s,t,e,n){return vm(s,t)+ym(s,e)+Mm(s,n)}function Sm(s,t){const e=1-s;return e*e*e*t}function bm(s,t){const e=1-s;return 3*e*e*s*t}function wm(s,t){return 3*(1-s)*s*s*t}function Em(s,t){return s*s*s*t}function Rr(s,t,e,n,i){return Sm(s,t)+bm(s,e)+wm(s,n)+Em(s,i)}class Zf extends Yn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,i.x,r.x,o.x,a.x),Rr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tm extends Yn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,i.x,r.x,o.x,a.x),Rr(t,i.y,r.y,o.y,a.y),Rr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kf extends Yn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Am extends Yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jf extends Yn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,i.x,r.x,o.x),Ar(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends Yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,i.x,r.x,o.x),Ar(t,i.y,r.y,o.y),Ar(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jf extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(oh(a,c.x,l.x,u.x,h.x),oh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new st().fromArray(i))}return this}}var fa=Object.freeze({__proto__:null,ArcCurve:_m,CatmullRomCurve3:xm,CubicBezierCurve:Zf,CubicBezierCurve3:Tm,EllipseCurve:su,LineCurve:Kf,LineCurve3:Am,QuadraticBezierCurve:Jf,QuadraticBezierCurve3:ou,SplineCurve:jf});class Rm extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new fa[i.type]().fromJSON(i))}return this}}class ah extends Rm{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Kf(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Jf(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Zf(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new su(t,e,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rl extends ah{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ah().fromJSON(i))}return this}}function Cm(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Qf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Um(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<i;f+=e){const d=s[f],_=s[f+1];d<a&&(a=d),_<c&&(c=_),d>u&&(u=d),_>h&&(h=_)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Or(r,o,e,a,c,l,0),o}function Qf(s,t,e,n,i){let r;if(i===Xm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ch(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ch(o/n|0,s[o],s[o+1],r);return r&&$s(r,r.next)&&(kr(r),r=r.next),r}function ji(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&($s(e,e.next)||xe(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(s,t,e,n,i,r,o){if(!s)return;!o&&r&&zm(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?Im(s,n,i,r):Pm(s)){t.push(c.i,s.i,l.i),kr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Dm(ji(s),t),Or(s,t,e,n,i,r,2)):o===2&&Lm(s,t,e,n,i,r):Or(ji(s),t,e,n,i,r,1);break}}}function Pm(s){const t=s.prev,e=s,n=s.next;if(xe(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l);let _=n.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=h&&_.y<=d&&Mr(i,a,r,c,o,l,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Im(s,t,e,n){const i=s.prev,r=s,o=s.next;if(xe(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,c,l),_=Math.min(u,h,f),y=Math.max(a,c,l),m=Math.max(u,h,f),p=Cl(d,_,t,e,n),v=Cl(y,m,t,e,n);let x=s.prevZ,g=s.nextZ;for(;x&&x.z>=p&&g&&g.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Mr(a,u,c,h,l,f,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,g.x>=d&&g.x<=y&&g.y>=_&&g.y<=m&&g!==i&&g!==o&&Mr(a,u,c,h,l,f,g.x,g.y)&&xe(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Mr(a,u,c,h,l,f,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;g&&g.z<=v;){if(g.x>=d&&g.x<=y&&g.y>=_&&g.y<=m&&g!==i&&g!==o&&Mr(a,u,c,h,l,f,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Dm(s,t){let e=s;do{const n=e.prev,i=e.next.next;!$s(n,i)&&ed(n,e,e.next,i)&&zr(n,i)&&zr(i,n)&&(t.push(n.i,e.i,i.i),kr(e),kr(e.next),e=s=i),e=e.next}while(e!==s);return ji(e)}function Lm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vm(o,a)){let c=nd(o,a);o=ji(o,o.next),c=ji(c,c.next),Or(o,t,e,n,i,r,0),Or(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Um(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Qf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Hm(l))}i.sort(Nm);for(let r=0;r<i.length;r++)e=Fm(i[r],e);return e}function Nm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Fm(s,t){const e=Bm(s,t);if(!e)return t;const n=nd(e,s);return ji(n,n.next),ji(e,e.next)}function Bm(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if($s(s,e))return e;do{if($s(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&td(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const h=Math.abs(i-e.y)/(n-e.x);zr(e,s)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Om(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Om(s,t){return xe(s.prev,s,t.prev)<0&&xe(t.next,s,s.next)<0}function zm(s,t,e,n){let i=s;do i.z===0&&(i.z=Cl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,km(i)}function km(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Cl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Hm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function td(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Mr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&td(s,t,e,n,i,r,o,a)}function Vm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Gm(s,t)&&(zr(s,t)&&zr(t,s)&&Wm(s,t)&&(xe(s.prev,s,t.prev)||xe(s,t.prev,t))||$s(s,t)&&xe(s.prev,s,s.next)>0&&xe(t.prev,t,t.next)>0)}function xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function $s(s,t){return s.x===t.x&&s.y===t.y}function ed(s,t,e,n){const i=wo(xe(s,t,e)),r=wo(xe(s,t,n)),o=wo(xe(e,n,s)),a=wo(xe(e,n,t));return!!(i!==r&&o!==a||i===0&&bo(s,e,t)||r===0&&bo(s,n,t)||o===0&&bo(e,s,n)||a===0&&bo(e,t,n))}function bo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wo(s){return s>0?1:s<0?-1:0}function Gm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function zr(s,t){return xe(s.prev,s,s.next)<0?xe(s,t,s.next)>=0&&xe(s,s.prev,t)>=0:xe(s,t,s.prev)<0||xe(s,s.next,t)<0}function Wm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function nd(s,t){const e=Pl(s.i,s.x,s.y),n=Pl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ch(s,t,e,n){const i=Pl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class qm{static triangulate(t,e,n=2){return Cm(t,e,n)}}class Ns{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];lh(t),uh(n,t);let o=t.length;e.forEach(lh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,uh(n,e[c]);const a=qm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function lh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function uh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class da extends ue{constructor(t=new Rl([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ym;let x,g=!1,S,T,b,A;p&&(x=p.getSpacedPoints(u),g=!0,f=!1,S=p.computeFrenetFrames(u,!1),T=new N,b=new N,A=new N),f||(m=0,d=0,_=0,y=0);const w=a.extractPoints(l);let M=w.shape;const C=w.holes;if(!Ns.isClockWise(M)){M=M.reverse();for(let rt=0,nt=C.length;rt<nt;rt++){const et=C[rt];Ns.isClockWise(et)&&(C[rt]=et.reverse())}}function R(rt){const et=10000000000000001e-36;let tt=rt[0];for(let gt=1;gt<=rt.length;gt++){const lt=gt%rt.length,_t=rt[lt],Wt=_t.x-tt.x,Gt=_t.y-tt.y,F=Wt*Wt+Gt*Gt,P=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(tt.x),Math.abs(tt.y)),q=et*P*P;if(F<=q){rt.splice(lt,1),gt--;continue}tt=_t}}R(M),C.forEach(R);const I=C.length,D=M;for(let rt=0;rt<I;rt++){const nt=C[rt];M=M.concat(nt)}function L(rt,nt,et){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(nt,et)}const k=M.length;function B(rt,nt,et){let tt,gt,lt;const _t=rt.x-nt.x,Wt=rt.y-nt.y,Gt=et.x-rt.x,F=et.y-rt.y,P=_t*_t+Wt*Wt,q=_t*F-Wt*Gt;if(Math.abs(q)>Number.EPSILON){const K=Math.sqrt(P),at=Math.sqrt(Gt*Gt+F*F),Q=nt.x-Wt/K,Ut=nt.y+_t/K,mt=et.x-F/at,It=et.y+Gt/at,Dt=((mt-Q)*F-(It-Ut)*Gt)/(_t*F-Wt*Gt);tt=Q+_t*Dt-rt.x,gt=Ut+Wt*Dt-rt.y;const ut=tt*tt+gt*gt;if(ut<=2)return new st(tt,gt);lt=Math.sqrt(ut/2)}else{let K=!1;_t>Number.EPSILON?Gt>Number.EPSILON&&(K=!0):_t<-Number.EPSILON?Gt<-Number.EPSILON&&(K=!0):Math.sign(Wt)===Math.sign(F)&&(K=!0),K?(tt=-Wt,gt=_t,lt=Math.sqrt(P)):(tt=_t,gt=Wt,lt=Math.sqrt(P/2))}return new st(tt/lt,gt/lt)}const z=[];for(let rt=0,nt=D.length,et=nt-1,tt=rt+1;rt<nt;rt++,et++,tt++)et===nt&&(et=0),tt===nt&&(tt=0),z[rt]=B(D[rt],D[et],D[tt]);const W=[];let J,ot=z.concat();for(let rt=0,nt=I;rt<nt;rt++){const et=C[rt];J=[];for(let tt=0,gt=et.length,lt=gt-1,_t=tt+1;tt<gt;tt++,lt++,_t++)lt===gt&&(lt=0),_t===gt&&(_t=0),J[tt]=B(et[tt],et[lt],et[_t]);W.push(J),ot=ot.concat(J)}let St;if(m===0)St=Ns.triangulateShape(D,C);else{const rt=[],nt=[];for(let et=0;et<m;et++){const tt=et/m,gt=d*Math.cos(tt*Math.PI/2),lt=_*Math.sin(tt*Math.PI/2)+y;for(let _t=0,Wt=D.length;_t<Wt;_t++){const Gt=L(D[_t],z[_t],lt);pt(Gt.x,Gt.y,-gt),tt===0&&rt.push(Gt)}for(let _t=0,Wt=I;_t<Wt;_t++){const Gt=C[_t];J=W[_t];const F=[];for(let P=0,q=Gt.length;P<q;P++){const K=L(Gt[P],J[P],lt);pt(K.x,K.y,-gt),tt===0&&F.push(K)}tt===0&&nt.push(F)}}St=Ns.triangulateShape(rt,nt)}const Tt=St.length,yt=_+y;for(let rt=0;rt<k;rt++){const nt=f?L(M[rt],ot[rt],yt):M[rt];g?(b.copy(S.normals[0]).multiplyScalar(nt.x),T.copy(S.binormals[0]).multiplyScalar(nt.y),A.copy(x[0]).add(b).add(T),pt(A.x,A.y,A.z)):pt(nt.x,nt.y,0)}for(let rt=1;rt<=u;rt++)for(let nt=0;nt<k;nt++){const et=f?L(M[nt],ot[nt],yt):M[nt];g?(b.copy(S.normals[rt]).multiplyScalar(et.x),T.copy(S.binormals[rt]).multiplyScalar(et.y),A.copy(x[rt]).add(b).add(T),pt(A.x,A.y,A.z)):pt(et.x,et.y,h/u*rt)}for(let rt=m-1;rt>=0;rt--){const nt=rt/m,et=d*Math.cos(nt*Math.PI/2),tt=_*Math.sin(nt*Math.PI/2)+y;for(let gt=0,lt=D.length;gt<lt;gt++){const _t=L(D[gt],z[gt],tt);pt(_t.x,_t.y,h+et)}for(let gt=0,lt=C.length;gt<lt;gt++){const _t=C[gt];J=W[gt];for(let Wt=0,Gt=_t.length;Wt<Gt;Wt++){const F=L(_t[Wt],J[Wt],tt);g?pt(F.x,F.y+x[u-1].y,x[u-1].x+et):pt(F.x,F.y,h+et)}}}Z(),j();function Z(){const rt=i.length/3;if(f){let nt=0,et=k*nt;for(let tt=0;tt<Tt;tt++){const gt=St[tt];Mt(gt[2]+et,gt[1]+et,gt[0]+et)}nt=u+m*2,et=k*nt;for(let tt=0;tt<Tt;tt++){const gt=St[tt];Mt(gt[0]+et,gt[1]+et,gt[2]+et)}}else{for(let nt=0;nt<Tt;nt++){const et=St[nt];Mt(et[2],et[1],et[0])}for(let nt=0;nt<Tt;nt++){const et=St[nt];Mt(et[0]+k*u,et[1]+k*u,et[2]+k*u)}}n.addGroup(rt,i.length/3-rt,0)}function j(){const rt=i.length/3;let nt=0;ct(D,nt),nt+=D.length;for(let et=0,tt=C.length;et<tt;et++){const gt=C[et];ct(gt,nt),nt+=gt.length}n.addGroup(rt,i.length/3-rt,1)}function ct(rt,nt){let et=rt.length;for(;--et>=0;){const tt=et;let gt=et-1;gt<0&&(gt=rt.length-1);for(let lt=0,_t=u+m*2;lt<_t;lt++){const Wt=k*lt,Gt=k*(lt+1),F=nt+tt+Wt,P=nt+gt+Wt,q=nt+gt+Gt,K=nt+tt+Gt;Bt(F,P,q,K)}}}function pt(rt,nt,et){c.push(rt),c.push(nt),c.push(et)}function Mt(rt,nt,et){te(rt),te(nt),te(et);const tt=i.length/3,gt=v.generateTopUV(n,i,tt-3,tt-2,tt-1);O(gt[0]),O(gt[1]),O(gt[2])}function Bt(rt,nt,et,tt){te(rt),te(nt),te(tt),te(nt),te(et),te(tt);const gt=i.length/3,lt=v.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);O(lt[0]),O(lt[1]),O(lt[3]),O(lt[1]),O(lt[2]),O(lt[3])}function te(rt){i.push(c[rt*3+0]),i.push(c[rt*3+1]),i.push(c[rt*3+2])}function O(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $m(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fa[i.type]().fromJSON(i)),new da(n,t.options)}}const Ym={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new st(r,o),new st(a,c),new st(l,u)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],_=t[i*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new st(o,1-c),new st(l,1-h),new st(f,1-_),new st(y,1-p)]:[new st(a,1-c),new st(u,1-h),new st(d,1-_),new st(m,1-p)]}};function $m(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class au extends iu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new au(t.radius,t.detail)}}class cu extends ue{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Vt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new N,f=new st,d=new N,_=new N,y=new N;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(_)}for(let v=0;v<=e;v++){const x=n+v*u*i,g=Math.sin(x),S=Math.cos(x);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*g,h.y=t[T].y,h.z=t[T].x*S,o.push(h.x,h.y,h.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);const b=c[3*T+0]*g,A=c[3*T+1],w=c[3*T+0]*S;l.push(b,A,w)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){const g=x+v*t.length,S=g,T=g+t.length,b=g+t.length+1,A=g+1;r.push(S,T,A),r.push(b,A,T)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.points,t.segments,t.phiStart,t.phiLength)}}class Pi extends ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=t/a,f=e/c,d=[],_=[],y=[],m=[];for(let p=0;p<u;p++){const v=p*f-o;for(let x=0;x<l;x++){const g=x*h-r;_.push(g,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const x=v+l*p,g=v+l*(p+1),S=v+1+l*(p+1),T=v+1+l*p;d.push(x,g,T),d.push(g,S,T)}this.setIndex(d),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.width,t.height,t.widthSegments,t.heightSegments)}}class bi extends ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new N,f=new N,d=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){const T=S/e;h.x=-t*Math.cos(i+T*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(i+T*r)*Math.sin(o+x*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(T+g,1-x),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const x=u[p][v+1],g=u[p][v],S=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(x,g,T),(p!==n-1||c<Math.PI)&&d.push(g,S,T)}this.setIndex(d),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ta extends ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let _=0;_<=i;_++){const y=_/i*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=i;_++){const y=(i+1)*d+_-1,m=(i+1)*(d-1)+_-1,p=(i+1)*(d-1)+_,v=(i+1)*d+_;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lu extends ue{constructor(t=new ou(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new st;let u=new N;const h=[],f=[],d=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function y(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){u=t.getPointAt(x/e,u);const g=o.normals[x],S=o.binormals[x];for(let T=0;T<=i;T++){const b=T/i*Math.PI*2,A=Math.sin(b),w=-Math.cos(b);c.x=w*g.x+A*S.x,c.y=w*g.y+A*S.y,c.z=w*g.z+A*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let g=1;g<=i;g++){const S=(i+1)*(x-1)+(g-1),T=(i+1)*x+(g-1),b=(i+1)*x+g,A=(i+1)*(x-1)+g;_.push(S,T,A),_.push(T,b,A)}}function v(){for(let x=0;x<=e;x++)for(let g=0;g<=i;g++)l.x=x/e,l.y=g/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new lu(new fa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Zm extends ue{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,i=new N,r=new N;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){const h=c[l],f=h.start,d=h.count;for(let _=f,y=f+d;_<y;_+=3)for(let m=0;m<3;m++){const p=a.getX(_+m),v=a.getX(_+(m+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,v),hh(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const u=3*a+l,h=3*a+(l+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),hh(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function hh(s,t,e){const n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}class Pn extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eo extends Pn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Km extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jm extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Cr={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class jm{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Qm=new jm;class Wr{constructor(t){this.manager=t!==void 0?t:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class t0 extends Error{constructor(t,e){super(t),this.response=e}}class e0 extends Wr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Cr.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ti[t],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0;let y=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:g})=>{if(x)p.close();else{y+=g.byteLength;const S=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:d});for(let T=0,b=u.length;T<b;T++){const A=u[T];A.onProgress&&A.onProgress(S)}p.enqueue(g),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new t0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{Cr.add(`file:${t}`,l);const u=ti[t];delete ti[t];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=ti[t];if(u===void 0)throw this.manager.itemError(t),l;delete ti[t];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const vs=new WeakMap;class n0 extends Wr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Cr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=vs.get(o);h===void 0&&(h=[],vs.set(o,h)),h.push({onLoad:e,onError:i})}return o}const a=Fr("img");function c(){u(),e&&e(this);const h=vs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function l(h){u(),i&&i(h),Cr.remove(`image:${t}`);const f=vs.get(this)||[];for(let d=0;d<f.length;d++){const _=f[d];_.onError&&_.onError(h)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Cr.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class i0 extends Wr{constructor(t){super(t)}load(t,e,n,i){const r=this,o=new Hs,a=new e0(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(c){let l;try{l=r.parse(c)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:oi,o.wrapT=l.wrapT!==void 0?l.wrapT:oi,o.magFilter=l.magFilter!==void 0?l.magFilter:Oe,o.minFilter=l.minFilter!==void 0?l.minFilter:Oe,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Hn),l.mipmapCount===1&&(o.minFilter=Oe),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,i),o}}class id extends Wr{constructor(t){super(t)}load(t,e,n,i){const r=new ze,o=new n0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class sd extends kf{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class s0 extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class r0 extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Il extends Vf{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const fh=new jt;class o0{constructor(t,e,n=0,i=1/0){this.ray=new Gr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(t,e=!0,n=[]){return Dl(t,this,n,e),n.sort(dh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Dl(t[i],this,n,e);return n.sort(dh),n}}function dh(s,t){return s.distance-t.distance}function Dl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Dl(r[o],t,e,!0)}}const ph=new N,To=new N,ys=new N,Ms=new N,hc=new N,a0=new N,c0=new N;class qn{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ph.subVectors(t,this.start),To.subVectors(this.end,this.start);const n=To.dot(To);let r=To.dot(ph)/n;return e&&(r=Vt(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=a0,n=c0){const i=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,u=t.end;ys.subVectors(l,a),Ms.subVectors(u,c),hc.subVectors(a,c);const h=ys.dot(ys),f=Ms.dot(Ms),d=Ms.dot(hc);if(h<=i&&f<=i)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=i)r=0,o=d/f,o=Vt(o,0,1);else{const _=ys.dot(hc);if(f<=i)o=0,r=Vt(-_/h,0,1);else{const y=ys.dot(Ms),m=h*f-y*y;m!==0?r=Vt((y*d-_*f)/m,0,1):r=0,o=(y*r+d)/f,o<0?(o=0,r=Vt(-_/h,0,1)):o>1&&(o=1,r=Vt((y-_)/h,0,1))}}return e.copy(a).add(ys.multiplyScalar(r)),n.copy(c).add(Ms.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function mh(s,t,e,n){const i=l0(n);switch(e){case Rf:return s*t;case ya:return s*t/i.components*i.byteLength;case Ma:return s*t/i.components*i.byteLength;case Pf:return s*t*2/i.components*i.byteLength;case Yl:return s*t*2/i.components*i.byteLength;case Cf:return s*t*3/i.components*i.byteLength;case ln:return s*t*4/i.components*i.byteLength;case $l:return s*t*4/i.components*i.byteLength;case ea:case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qc:case el:return Math.max(s,16)*Math.max(t,8)/4;case jc:case tl:return Math.max(s,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vl:case yl:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Sl:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wl:case El:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l0(s){switch(s){case li:case wf:return{byteLength:1,components:1};case Ir:case Ef:case vn:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Ri:case Wl:case Ke:return{byteLength:4,components:1};case Tf:case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vr);function rd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function u0(s){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){const _=h[f],y=h[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){const y=h[d];s.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ig=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ug=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,R_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,I_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,D_=`#define PHONG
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
}`,L_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,U_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,F_=`#define TOON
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
}`,B_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O_=`uniform float size;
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
}`,z_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,H_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,V_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:h0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:_0,aomap_pars_fragment:x0,batching_pars_vertex:v0,batching_vertex:y0,begin_vertex:M0,beginnormal_vertex:S0,bsdfs:b0,iridescence_fragment:w0,bumpmap_pars_fragment:E0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:D0,color_vertex:L0,common:U0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:F0,displacementmap_pars_vertex:B0,displacementmap_vertex:O0,emissivemap_fragment:z0,emissivemap_pars_fragment:k0,colorspace_fragment:H0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:ig,envmap_vertex:Y0,fog_vertex:$0,fog_pars_vertex:Z0,fog_fragment:K0,fog_pars_fragment:J0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:cg,lights_physical_pars_fragment:lg,lights_fragment_begin:ug,lights_fragment_maps:hg,lights_fragment_end:fg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:_g,map_pars_fragment:xg,map_particle_fragment:vg,map_particle_pars_fragment:yg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:bg,morphcolor_vertex:wg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:Rg,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Dg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Bg,opaque_fragment:Og,packing:zg,premultiplied_alpha_fragment:kg,project_vertex:Hg,dithering_fragment:Vg,dithering_pars_fragment:Gg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:$g,shadowmask_pars_fragment:Zg,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:jg,skinnormal_vertex:Qg,specularmap_fragment:t_,specularmap_pars_fragment:e_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:s_,transmission_pars_fragment:r_,uv_pars_fragment:o_,uv_pars_vertex:a_,uv_vertex:c_,worldpos_vertex:l_,background_vert:u_,background_frag:h_,backgroundCube_vert:f_,backgroundCube_frag:d_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:__,distanceRGBA_vert:x_,distanceRGBA_frag:v_,equirect_vert:y_,equirect_frag:M_,linedashed_vert:S_,linedashed_frag:b_,meshbasic_vert:w_,meshbasic_frag:E_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:R_,meshmatcap_frag:C_,meshnormal_vert:P_,meshnormal_frag:I_,meshphong_vert:D_,meshphong_frag:L_,meshphysical_vert:U_,meshphysical_frag:N_,meshtoon_vert:F_,meshtoon_frag:B_,points_vert:O_,points_frag:z_,shadow_vert:k_,shadow_frag:H_,sprite_vert:V_,sprite_frag:G_},vt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},en={basic:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:$e([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:$e([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:$e([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:$e([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:$e([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:$e([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:$e([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:$e([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:$e([vt.common,vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:$e([vt.lights,vt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};en.physical={uniforms:$e([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ao={r:0,b:0,g:0},Hi=new Xn,W_=new jt;function X_(s,t,e,n,i,r,o){const a=new Jt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function _(x){let g=x.isScene===!0?x.background:null;return g&&g.isTexture&&(g=(x.backgroundBlurriness>0?e:t).get(g)),g}function y(x){let g=!1;const S=_(x);S===null?p(a,c):S&&S.isColor&&(p(S,1),g=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,g){const S=_(g);S&&(S.isCubeTexture||S.mapping===va)?(u===void 0&&(u=new Kt(new js(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ys(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Hi.copy(g.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(Hi)),u.material.toneMapped=ie.getTransfer(S.colorSpace)!==le,(h!==S||f!==S.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Kt(new Pi(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ys(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ie.getTransfer(S.colorSpace)!==le,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,g){x.getRGB(Ao,zf(s)),n.buffers.color.setClear(Ao.r,Ao.g,Ao.b,g,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,g=1){a.set(x),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:y,addToRenderList:m,dispose:v}}function q_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,C,E,R,I){let D=!1;const L=h(R,E,C);r!==L&&(r=L,l(r.object)),D=d(M,R,E,I),D&&_(M,R,E,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,g(M,C,E,R),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,C,E){const R=E.wireframe===!0;let I=n[M.id];I===void 0&&(I={},n[M.id]=I);let D=I[C.id];D===void 0&&(D={},I[C.id]=D);let L=D[R];return L===void 0&&(L=f(c()),D[R]=L),L}function f(M){const C=[],E=[],R=[];for(let I=0;I<e;I++)C[I]=0,E[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:R,object:M,attributes:{},index:null}}function d(M,C,E,R){const I=r.attributes,D=C.attributes;let L=0;const k=E.getAttributes();for(const B in k)if(k[B].location>=0){const W=I[B];let J=D[B];if(J===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),W===void 0||W.attribute!==J||J&&W.data!==J.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function _(M,C,E,R){const I={},D=C.attributes;let L=0;const k=E.getAttributes();for(const B in k)if(k[B].location>=0){let W=D[B];W===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));const J={};J.attribute=W,W&&W.data&&(J.data=W.data),I[B]=J,L++}r.attributes=I,r.attributesNum=L,r.index=R}function y(){const M=r.newAttributes;for(let C=0,E=M.length;C<E;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const E=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;E[M]=1,R[M]===0&&(s.enableVertexAttribArray(M),R[M]=1),I[M]!==C&&(s.vertexAttribDivisor(M,C),I[M]=C)}function v(){const M=r.newAttributes,C=r.enabledAttributes;for(let E=0,R=C.length;E<R;E++)C[E]!==M[E]&&(s.disableVertexAttribArray(E),C[E]=0)}function x(M,C,E,R,I,D,L){L===!0?s.vertexAttribIPointer(M,C,E,I,D):s.vertexAttribPointer(M,C,E,R,I,D)}function g(M,C,E,R){y();const I=R.attributes,D=E.getAttributes(),L=C.defaultAttributeValues;for(const k in D){const B=D[k];if(B.location>=0){let z=I[k];if(z===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),z!==void 0){const W=z.normalized,J=z.itemSize,ot=t.get(z);if(ot===void 0)continue;const St=ot.buffer,Tt=ot.type,yt=ot.bytesPerElement,Z=Tt===s.INT||Tt===s.UNSIGNED_INT||z.gpuType===Wl;if(z.isInterleavedBufferAttribute){const j=z.data,ct=j.stride,pt=z.offset;if(j.isInstancedInterleavedBuffer){for(let Mt=0;Mt<B.locationSize;Mt++)p(B.location+Mt,j.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<B.locationSize;Mt++)m(B.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,St);for(let Mt=0;Mt<B.locationSize;Mt++)x(B.location+Mt,J/B.locationSize,Tt,W,ct*yt,(pt+J/B.locationSize*Mt)*yt,Z)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)p(B.location+j,z.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<B.locationSize;j++)m(B.location+j);s.bindBuffer(s.ARRAY_BUFFER,St);for(let j=0;j<B.locationSize;j++)x(B.location+j,J/B.locationSize,Tt,W,J*yt,J/B.locationSize*j*yt,Z)}}else if(L!==void 0){const W=L[k];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(B.location,W);break;case 3:s.vertexAttrib3fv(B.location,W);break;case 4:s.vertexAttrib4fv(B.location,W);break;default:s.vertexAttrib1fv(B.location,W)}}}}v()}function S(){A();for(const M in n){const C=n[M];for(const E in C){const R=C[E];for(const I in R)u(R[I].object),delete R[I];delete C[E]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const E in C){const R=C[E];for(const I in R)u(R[I].object),delete R[I];delete C[E]}delete n[M.id]}function b(M){for(const C in n){const E=n[C];if(E[M.id]===void 0)continue;const R=E[M.id];for(const I in R)u(R[I].object),delete R[I];delete E[M.id]}}function A(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Y_(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let y=0;y<h;y++)_+=u[y]*f[y];e.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==ln&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==li&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ke&&!A)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),g=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=_>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:S,maxSamples:T}}function Z_(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ni,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||_===null||_.length===0||r&&!m)r?u(null):l();else{const v=r?0:n,x=v*4;let g=p.clippingState||null;c.value=g,g=u(_,f,x,d);for(let S=0;S!==x;++S)g[S]=e[S];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,_){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=c.value,_!==!0||m===null){const p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,g=d;x!==y;++x,g+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function K_(s){let t=new WeakMap;function e(o,a){return a===aa?o.mapping=Ws:a===Kc&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===aa||a===Kc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qp(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Fs=4,gh=[.125,.215,.35,.446,.526,.582],Ki=20,fc=new sd,_h=new Jt;let dc=null,pc=0,mc=0,gc=!1;const $i=(1+Math.sqrt(5))/2,Ss=1/$i,xh=[new N(-$i,Ss,0),new N($i,Ss,0),new N(-Ss,0,$i),new N(Ss,0,$i),new N(0,$i,-Ss),new N(0,$i,Ss),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],J_=new N;class vh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=J_}=r;dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,pc,mc),this._renderer.xr.enabled=gc,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:vn,format:ln,colorSpace:Ci,depthBuffer:!1},i=yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j_(r)),this._blurMaterial=Q_(r,t,e)}return i}_compileMaterial(t){const e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,n,i,r){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(_h),h.toneMapping=Ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const y=new jl({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Kt(new js,y);let p=!1;const v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,p=!0):(y.color.copy(_h),p=!0);for(let x=0;x<6;x++){const g=x%3;g===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):g===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const S=this._cubeSize;Ro(i,g*S,x>2?S:0,S,S),h.setRenderTarget(i),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ws||t.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xh[(i-r-1)%xh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Kt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);const p=[];let v=0;for(let b=0;b<Ki;++b){const A=b/y,w=Math.exp(-A*A/2);p.push(w),b===0?v+=w:b<m&&(v+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-n;const g=this._sizeLods[i],S=3*g*(i>x-Fs?i-x+Fs:0),T=4*(this._cubeSize-g);Ro(e,S,T,3*g,2*g),c.setRenderTarget(e),c.render(h,fc)}}function j_(s){const t=[],e=[],n=[];let i=s;const r=s-Fs+1+gh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Fs?c=gh[o-s+Fs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,y=3,m=2,p=1,v=new Float32Array(y*_*d),x=new Float32Array(m*_*d),g=new Float32Array(p*_*d);for(let T=0;T<d;T++){const b=T%3*2/3-1,A=T>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];v.set(w,y*_*T),x.set(f,m*_*T);const M=[T,T,T,T,T,T];g.set(M,p*_*T)}const S=new ue;S.setAttribute("position",new Me(v,y)),S.setAttribute("uv",new Me(x,m)),S.setAttribute("faceIndex",new Me(g,p)),t.push(S),i>Fs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yh(s,t,e){const n=new ui(s,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Q_(s,t,e){const n=new Float32Array(Ki),i=new N(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Mh(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Sh(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function uu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===aa||c===Kc,u=c===Ws||c===Xs;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new vh(s)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new vh(s)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ex(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nx(s,t,e,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,_=h.attributes.position;let y=0;if(d!==null){const v=d.array;y=d.version;for(let x=0,g=v.length;x<g;x+=3){const S=v[x+0],T=v[x+1],b=v[x+2];f.push(S,T,T,b,b,S)}}else if(_!==void 0){const v=_.array;y=_.version;for(let x=0,g=v.length/3-1;x<g;x+=3){const S=x+0,T=x+1,b=x+2;f.push(S,T,T,b,b,S)}}else return;const m=new(Lf(f)?Of:Bf)(f,1);m.version=y;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function ix(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,_){_!==0&&(s.drawElementsInstanced(n,d,r,f*o,_),e.update(d,n,_))}function u(f,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,n,1)}function h(f,d,_,y){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,_);let p=0;for(let v=0;v<_;v++)p+=d[v]*y[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rx(s,t,e){const n=new WeakMap,i=new fe;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let g=0;_===!0&&(g=1),y===!0&&(g=2),m===!0&&(g=3);let S=a.attributes.position.count*g,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const b=new Float32Array(S*T*4*h),A=new Uf(b,S,T,h);A.type=Ke,A.needsUpdate=!0;const w=g*4;for(let C=0;C<h;C++){const E=p[C],R=v[C],I=x[C],D=S*T*4*C;for(let L=0;L<E.count;L++){const k=L*w;_===!0&&(i.fromBufferAttribute(E,L),b[D+k+0]=i.x,b[D+k+1]=i.y,b[D+k+2]=i.z,b[D+k+3]=0),y===!0&&(i.fromBufferAttribute(R,L),b[D+k+4]=i.x,b[D+k+5]=i.y,b[D+k+6]=i.z,b[D+k+7]=0),m===!0&&(i.fromBufferAttribute(I,L),b[D+k+8]=i.x,b[D+k+9]=i.y,b[D+k+10]=i.z,b[D+k+11]=I.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new st(S,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const y=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",y),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ox(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const od=new ze,bh=new nu(1,1),ad=new Uf,cd=new Nf,ld=new Hf,wh=[],Eh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function Qs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=wh[i];if(r===void 0&&(r=new Float32Array(i),wh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Aa(s,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ax(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function lx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function ux(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function hx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Rh.set(n),s.uniformMatrix2fv(this.addr,!1,Rh),Re(e,n)}}function fx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Ah.set(n),s.uniformMatrix3fv(this.addr,!1,Ah),Re(e,n)}}function dx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Th.set(n),s.uniformMatrix4fv(this.addr,!1,Th),Re(e,n)}}function px(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function _x(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function xx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function yx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function Mx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Sx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bh.compareFunction=Df,r=bh):r=od,e.setTexture2D(t||r,i)}function bx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||cd,i)}function wx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ld,i)}function Ex(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ad,i)}function Tx(s){switch(s){case 5126:return ax;case 35664:return cx;case 35665:return lx;case 35666:return ux;case 35674:return hx;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return xx;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Ax(s,t){s.uniform1fv(this.addr,t)}function Rx(s,t){const e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Cx(s,t){const e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Px(s,t){const e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Ix(s,t){const e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dx(s,t){const e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lx(s,t){const e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ux(s,t){s.uniform1iv(this.addr,t)}function Nx(s,t){s.uniform2iv(this.addr,t)}function Fx(s,t){s.uniform3iv(this.addr,t)}function Bx(s,t){s.uniform4iv(this.addr,t)}function Ox(s,t){s.uniform1uiv(this.addr,t)}function zx(s,t){s.uniform2uiv(this.addr,t)}function kx(s,t){s.uniform3uiv(this.addr,t)}function Hx(s,t){s.uniform4uiv(this.addr,t)}function Vx(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||od,r[o])}function Gx(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||cd,r[o])}function Wx(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ld,r[o])}function Xx(s,t,e){const n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ad,r[o])}function qx(s){switch(s){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Dx;case 35676:return Lx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return Bx;case 5125:return Ox;case 36294:return zx;case 36295:return kx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}class Yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}}class $x{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qx(e.type)}}class Zx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const _c=/(\w+)(\])?(\[|\.)?/g;function Ch(s,t){s.seq.push(t),s.map[t.id]=t}function Kx(s,t,e){const n=s.name,i=n.length;for(_c.lastIndex=0;;){const r=_c.exec(n),o=_c.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ch(e,l===void 0?new Yx(a,s,t):new $x(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Zx(a),Ch(e,h)),e=h}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ph(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Jx=37297;let jx=0;function Qx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ih=new Yt;function tv(s){ie._getMatrix(Ih,ie.workingColorSpace,s);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case ca:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qx(s.getShaderSource(t),a)}else return r}function ev(s,t){const e=tv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nv(s,t){let e;switch(t){case Zd:e="Linear";break;case Kd:e="Reinhard";break;case Jd:e="Cineon";break;case Sf:e="ACESFilmic";break;case Qd:e="AgX";break;case tp:e="Neutral";break;case jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Co=new N;function iv(){ie.getLuminanceCoefficients(Co);const s=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function rv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Sr(s){return s!==""}function Lh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(s){return s.replace(av,lv)}const cv=new Map;function lv(s,t){let e=Zt[t];if(e===void 0){const n=cv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}const uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(s){return s.replace(uv,hv)}function hv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function mv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mf:t="ENVMAP_BLENDING_MULTIPLY";break;case Yd:t="ENVMAP_BLENDING_MIX";break;case $d:t="ENVMAP_BLENDING_ADD";break}return t}function gv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _v(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=fv(e),l=dv(e),u=pv(e),h=mv(e),f=gv(e),d=sv(e),_=rv(r),y=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(m=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Ll(o),o=Lh(o,e),o=Uh(o,e),a=Ll(a),a=Lh(a,e),a=Uh(a,e),o=Nh(o),a=Nh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+o,g=v+p+a,S=Ph(i,i.VERTEX_SHADER,x),T=Ph(i,i.FRAGMENT_SHADER,g);i.attachShader(y,S),i.attachShader(y,T),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function b(C){if(s.debug.checkShaderErrors){const E=i.getProgramInfoLog(y)||"",R=i.getShaderInfoLog(S)||"",I=i.getShaderInfoLog(T)||"",D=E.trim(),L=R.trim(),k=I.trim();let B=!0,z=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,S,T);else{const W=Dh(i,S,"vertex"),J=Dh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+J)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||k==="")&&(z=!1);z&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(S),i.deleteShader(T),A=new ra(i,y),w=ov(i,y)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(y,Jx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}let xv=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yv(t),e.set(t,n)),n}}class yv{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}}function Mv(s,t,e,n,i,r,o){const a=new Jl,c=new vv,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,C,E,R){const I=E.fog,D=R.geometry,L=w.isMeshStandardMaterial?E.environment:null,k=(w.isMeshStandardMaterial?e:t).get(w.envMap||L),B=k&&k.mapping===va?k.image.height:null,z=_[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=W!==void 0?W.length:0;let ot=0;D.morphAttributes.position!==void 0&&(ot=1),D.morphAttributes.normal!==void 0&&(ot=2),D.morphAttributes.color!==void 0&&(ot=3);let St,Tt,yt,Z;if(z){const re=en[z];St=re.vertexShader,Tt=re.fragmentShader}else St=w.vertexShader,Tt=w.fragmentShader,c.update(w),yt=c.getVertexShaderID(w),Z=c.getFragmentShaderID(w);const j=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),pt=R.isInstancedMesh===!0,Mt=R.isBatchedMesh===!0,Bt=!!w.map,te=!!w.matcap,O=!!k,rt=!!w.aoMap,nt=!!w.lightMap,et=!!w.bumpMap,tt=!!w.normalMap,gt=!!w.displacementMap,lt=!!w.emissiveMap,_t=!!w.metalnessMap,Wt=!!w.roughnessMap,Gt=w.anisotropy>0,F=w.clearcoat>0,P=w.dispersion>0,q=w.iridescence>0,K=w.sheen>0,at=w.transmission>0,Q=Gt&&!!w.anisotropyMap,Ut=F&&!!w.clearcoatMap,mt=F&&!!w.clearcoatNormalMap,It=F&&!!w.clearcoatRoughnessMap,Dt=q&&!!w.iridescenceMap,ut=q&&!!w.iridescenceThicknessMap,At=K&&!!w.sheenColorMap,kt=K&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,bt=!!w.specularColorMap,$t=!!w.specularIntensityMap,H=at&&!!w.transmissionMap,dt=at&&!!w.thicknessMap,xt=!!w.gradientMap,Ct=!!w.alphaMap,ht=w.alphaTest>0,it=!!w.alphaHash,Lt=!!w.extensions;let Xt=Ai;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Xt=s.toneMapping);const de={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:St,fragmentShader:Tt,defines:w.defines,customVertexShaderID:yt,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&R._colorsTexture!==null,instancing:pt,instancingColor:pt&&R.instanceColor!==null,instancingMorph:pt&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ci,alphaToCoverage:!!w.alphaToCoverage,map:Bt,matcap:te,envMap:O,envMapMode:O&&k.mapping,envMapCubeUVHeight:B,aoMap:rt,lightMap:nt,bumpMap:et,normalMap:tt,displacementMap:f&&gt,emissiveMap:lt,normalMapObjectSpace:tt&&w.normalMapType===sp,normalMapTangentSpace:tt&&w.normalMapType===If,metalnessMap:_t,roughnessMap:Wt,anisotropy:Gt,anisotropyMap:Q,clearcoat:F,clearcoatMap:Ut,clearcoatNormalMap:mt,clearcoatRoughnessMap:It,dispersion:P,iridescence:q,iridescenceMap:Dt,iridescenceThicknessMap:ut,sheen:K,sheenColorMap:At,sheenRoughnessMap:kt,specularMap:Nt,specularColorMap:bt,specularIntensityMap:$t,transmission:at,transmissionMap:H,thicknessMap:dt,gradientMap:xt,opaque:w.transparent===!1&&w.blending===zs&&w.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ht,alphaHash:it,combine:w.combine,mapUv:Bt&&y(w.map.channel),aoMapUv:rt&&y(w.aoMap.channel),lightMapUv:nt&&y(w.lightMap.channel),bumpMapUv:et&&y(w.bumpMap.channel),normalMapUv:tt&&y(w.normalMap.channel),displacementMapUv:gt&&y(w.displacementMap.channel),emissiveMapUv:lt&&y(w.emissiveMap.channel),metalnessMapUv:_t&&y(w.metalnessMap.channel),roughnessMapUv:Wt&&y(w.roughnessMap.channel),anisotropyMapUv:Q&&y(w.anisotropyMap.channel),clearcoatMapUv:Ut&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:mt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&y(w.sheenRoughnessMap.channel),specularMapUv:Nt&&y(w.specularMap.channel),specularColorMapUv:bt&&y(w.specularColorMap.channel),specularIntensityMapUv:$t&&y(w.specularIntensityMap.channel),transmissionMapUv:H&&y(w.transmissionMap.channel),thicknessMapUv:dt&&y(w.thicknessMap.channel),alphaMapUv:Ct&&y(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(tt||Gt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Bt||Ct),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ct,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Bt&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===le,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===Xe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(M,w),x(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function g(w){const M=_[w.type];let C;if(M){const E=en[M];C=Ql.clone(E.uniforms)}else C=w.uniforms;return C}function S(w,M){let C;for(let E=0,R=u.length;E<R;E++){const I=u[E];if(I.cacheKey===M){C=I,++C.usedTimes;break}}return C===void 0&&(C=new _v(s,M,w,r),u.push(C)),C}function T(w){if(--w.usedTimes===0){const M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function b(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:S,releaseProgram:T,releaseShaderCache:b,programs:u,dispose:A}}function Sv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function bv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Bh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Oh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,f,d,_,y,m){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:y,group:m},s[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=y,p.group=m),t++,p}function a(h,f,d,_,y,m){const p=o(h,f,d,_,y,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(h,f,d,_,y,m){const p=o(h,f,d,_,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||bv),n.length>1&&n.sort(f||Bh),i.length>1&&i.sort(f||Bh)}function u(){for(let h=t,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function wv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Oh,s.set(n,[o])):i>=r.length?(o=new Oh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ev(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Jt};break;case"SpotLight":e={position:new N,direction:new N,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Tv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Av=0;function Rv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cv(s){const t=new Ev,e=Tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new jt,o=new jt;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,_=0,y=0,m=0,p=0,v=0,x=0,g=0,S=0,T=0,b=0;l.sort(Rv);for(let w=0,M=l.length;w<M;w++){const C=l[w],E=C.color,R=C.intensity,I=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=E.r*R,h+=E.g*R,f+=E.b*R;else if(C.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(C.sh.coefficients[L],R);b++}else if(C.isDirectionalLight){const L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,B=e.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=L,d++}else if(C.isSpotLight){const L=t.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(E).multiplyScalar(R),L.distance=I,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,n.spot[y]=L;const k=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,k.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[y]=k.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=D,g++}y++}else if(C.isRectAreaLight){const L=t.get(C);L.color.copy(E).multiplyScalar(R),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=L,m++}else if(C.isPointLight){const L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){const k=C.shadow,B=e.get(C);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=D,n.pointShadowMatrix[_]=C.shadow.matrix,x++}n.point[_]=L,_++}else if(C.isHemisphereLight){const L=t.get(C);L.skyColor.copy(C.color).multiplyScalar(R),L.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[p]=L,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==_||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==x||A.numSpotShadows!==g||A.numSpotMaps!==S||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,A.directionalLength=d,A.pointLength=_,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=x,A.numSpotShadows=g,A.numSpotMaps=S,A.numLightProbes=b,n.version=Av++)}function c(l,u){let h=0,f=0,d=0,_=0,y=0;const m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const x=l[p];if(x.isDirectionalLight){const g=n.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),h++}else if(x.isSpotLight){const g=n.spot[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const g=n.point[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const g=n.hemi[y];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function zh(s){const t=new Cv(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Pv(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new zh(s),t.set(i,[a])):r>=o.length?(a=new zh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lv(s,t,e){let n=new ba;const i=new st,r=new st,o=new fe,a=new Km({depthPacking:ip}),c=new Jm,l={},u=e.maxTextureSize,h={[Wn]:Xe,[Xe]:Wn,[_n]:_n},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Iv,fragmentShader:Dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new ue;_.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Kt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(T,b,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),E=s.state;E.setBlending(Ti),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const R=p!==ei&&this.type===ei,I=p===ei&&this.type!==ei;for(let D=0,L=T.length;D<L;D++){const k=T[D],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const z=B.getFrameExtents();if(i.multiply(z),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/z.x),i.x=r.x*z.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/z.y),i.y=r.y*z.y,B.mapSize.y=r.y)),B.map===null||R===!0||I===!0){const J=this.type!==ei?{minFilter:un,magFilter:un}:{};B.map!==null&&B.map.dispose(),B.map=new ui(i.x,i.y,J),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const W=B.getViewportCount();for(let J=0;J<W;J++){const ot=B.getViewport(J);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),E.viewport(o),B.updateMatrices(k,J),n=B.getFrustum(),g(b,A,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===ei&&v(B,A),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,C)};function v(T,b){const A=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(b,null,A,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(b,null,A,d,y,null)}function x(T,b,A,w){let M=null;const C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const E=M.uuid,R=b.uuid;let I=l[E];I===void 0&&(I={},l[E]=I);let D=I[R];D===void 0&&(D=M.clone(),I[R]=D,b.addEventListener("dispose",S)),M=D}if(M.visible=b.visible,M.wireframe=b.wireframe,w===ei?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const E=s.properties.get(M);E.light=A}return M}function g(T,b,A,w,M){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const R=t.update(T),I=T.material;if(Array.isArray(I)){const D=R.groups;for(let L=0,k=D.length;L<k;L++){const B=D[L],z=I[B.materialIndex];if(z&&z.visible){const W=x(T,z,w,M);T.onBeforeShadow(s,T,b,A,R,W,B),s.renderBufferDirect(A,null,R,W,T,B),T.onAfterShadow(s,T,b,A,R,W,B)}}}else if(I.visible){const D=x(T,I,w,M);T.onBeforeShadow(s,T,b,A,R,D,null),s.renderBufferDirect(A,null,R,D,T,null),T.onAfterShadow(s,T,b,A,R,D,null)}}const E=T.children;for(let R=0,I=E.length;R<I;R++)g(E[R],b,A,w,M)}function S(T){T.target.removeEventListener("dispose",S);for(const A in l){const w=l[A],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Uv={[Gc]:Wc,[Xc]:$c,[qc]:Zc,[Gs]:Yc,[Wc]:Gc,[$c]:Xc,[Zc]:qc,[Yc]:Gs};function Nv(s,t){function e(){let H=!1;const dt=new fe;let xt=null;const Ct=new fe(0,0,0,0);return{setMask:function(ht){xt!==ht&&!H&&(s.colorMask(ht,ht,ht,ht),xt=ht)},setLocked:function(ht){H=ht},setClear:function(ht,it,Lt,Xt,de){de===!0&&(ht*=Xt,it*=Xt,Lt*=Xt),dt.set(ht,it,Lt,Xt),Ct.equals(dt)===!1&&(s.clearColor(ht,it,Lt,Xt),Ct.copy(dt))},reset:function(){H=!1,xt=null,Ct.set(-1,0,0,0)}}}function n(){let H=!1,dt=!1,xt=null,Ct=null,ht=null;return{setReversed:function(it){if(dt!==it){const Lt=t.get("EXT_clip_control");it?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),dt=it;const Xt=ht;ht=null,this.setClear(Xt)}},getReversed:function(){return dt},setTest:function(it){it?j(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(it){xt!==it&&!H&&(s.depthMask(it),xt=it)},setFunc:function(it){if(dt&&(it=Uv[it]),Ct!==it){switch(it){case Gc:s.depthFunc(s.NEVER);break;case Wc:s.depthFunc(s.ALWAYS);break;case Xc:s.depthFunc(s.LESS);break;case Gs:s.depthFunc(s.LEQUAL);break;case qc:s.depthFunc(s.EQUAL);break;case Yc:s.depthFunc(s.GEQUAL);break;case $c:s.depthFunc(s.GREATER);break;case Zc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=it}},setLocked:function(it){H=it},setClear:function(it){ht!==it&&(dt&&(it=1-it),s.clearDepth(it),ht=it)},reset:function(){H=!1,xt=null,Ct=null,ht=null,dt=!1}}}function i(){let H=!1,dt=null,xt=null,Ct=null,ht=null,it=null,Lt=null,Xt=null,de=null;return{setTest:function(re){H||(re?j(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(re){dt!==re&&!H&&(s.stencilMask(re),dt=re)},setFunc:function(re,$n,Dn){(xt!==re||Ct!==$n||ht!==Dn)&&(s.stencilFunc(re,$n,Dn),xt=re,Ct=$n,ht=Dn)},setOp:function(re,$n,Dn){(it!==re||Lt!==$n||Xt!==Dn)&&(s.stencilOp(re,$n,Dn),it=re,Lt=$n,Xt=Dn)},setLocked:function(re){H=re},setClear:function(re){de!==re&&(s.clearStencil(re),de=re)},reset:function(){H=!1,dt=null,xt=null,Ct=null,ht=null,it=null,Lt=null,Xt=null,de=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],_=null,y=!1,m=null,p=null,v=null,x=null,g=null,S=null,T=null,b=new Jt(0,0,0),A=0,w=!1,M=null,C=null,E=null,R=null,I=null;const D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,k=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),L=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),L=k>=2);let z=null,W={};const J=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),St=new fe().fromArray(J),Tt=new fe().fromArray(ot);function yt(H,dt,xt,Ct){const ht=new Uint8Array(4),it=s.createTexture();s.bindTexture(H,it),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<xt;Lt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(dt+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return it}const Z={};Z[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(Gs),et(!1),tt(wu),j(s.CULL_FACE),rt(Ti);function j(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function ct(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function pt(H,dt){return h[H]!==dt?(s.bindFramebuffer(H,dt),h[H]=dt,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=dt),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Mt(H,dt){let xt=d,Ct=!1;if(H){xt=f.get(dt),xt===void 0&&(xt=[],f.set(dt,xt));const ht=H.textures;if(xt.length!==ht.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Lt=ht.length;it<Lt;it++)xt[it]=s.COLOR_ATTACHMENT0+it;xt.length=ht.length,Ct=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(xt)}function Bt(H){return _!==H?(s.useProgram(H),_=H,!0):!1}const te={[Zi]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Id]:s.FUNC_REVERSE_SUBTRACT};te[Dd]=s.MIN,te[Ld]=s.MAX;const O={[Ud]:s.ZERO,[Nd]:s.ONE,[Fd]:s.SRC_COLOR,[Hc]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[kd]:s.DST_COLOR,[Od]:s.DST_ALPHA,[Bd]:s.ONE_MINUS_SRC_COLOR,[Vc]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[zd]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Wd]:s.ONE_MINUS_CONSTANT_COLOR,[Xd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(H,dt,xt,Ct,ht,it,Lt,Xt,de,re){if(H===Ti){y===!0&&(ct(s.BLEND),y=!1);return}if(y===!1&&(j(s.BLEND),y=!0),H!==Cd){if(H!==m||re!==w){if((p!==Zi||g!==Zi)&&(s.blendEquation(s.FUNC_ADD),p=Zi,g=Zi),re)switch(H){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kc:s.blendFunc(s.ONE,s.ONE);break;case Eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,x=null,S=null,T=null,b.set(0,0,0),A=0,m=H,w=re}return}ht=ht||dt,it=it||xt,Lt=Lt||Ct,(dt!==p||ht!==g)&&(s.blendEquationSeparate(te[dt],te[ht]),p=dt,g=ht),(xt!==v||Ct!==x||it!==S||Lt!==T)&&(s.blendFuncSeparate(O[xt],O[Ct],O[it],O[Lt]),v=xt,x=Ct,S=it,T=Lt),(Xt.equals(b)===!1||de!==A)&&(s.blendColor(Xt.r,Xt.g,Xt.b,de),b.copy(Xt),A=de),m=H,w=!1}function nt(H,dt){H.side===_n?ct(s.CULL_FACE):j(s.CULL_FACE);let xt=H.side===Xe;dt&&(xt=!xt),et(xt),H.blending===zs&&H.transparent===!1?rt(Ti):rt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ct=H.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(H){M!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),M=H)}function tt(H){H!==Td?(j(s.CULL_FACE),H!==C&&(H===wu?s.cullFace(s.BACK):H===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),C=H}function gt(H){H!==E&&(L&&s.lineWidth(H),E=H)}function lt(H,dt,xt){H?(j(s.POLYGON_OFFSET_FILL),(R!==dt||I!==xt)&&(s.polygonOffset(dt,xt),R=dt,I=xt)):ct(s.POLYGON_OFFSET_FILL)}function _t(H){H?j(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function Wt(H){H===void 0&&(H=s.TEXTURE0+D-1),z!==H&&(s.activeTexture(H),z=H)}function Gt(H,dt,xt){xt===void 0&&(z===null?xt=s.TEXTURE0+D-1:xt=z);let Ct=W[xt];Ct===void 0&&(Ct={type:void 0,texture:void 0},W[xt]=Ct),(Ct.type!==H||Ct.texture!==dt)&&(z!==xt&&(s.activeTexture(xt),z=xt),s.bindTexture(H,dt||Z[H]),Ct.type=H,Ct.texture=dt)}function F(){const H=W[z];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function P(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(H){St.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),St.copy(H))}function kt(H){Tt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),Tt.copy(H))}function Nt(H,dt){let xt=l.get(dt);xt===void 0&&(xt=new WeakMap,l.set(dt,xt));let Ct=xt.get(H);Ct===void 0&&(Ct=s.getUniformBlockIndex(dt,H.name),xt.set(H,Ct))}function bt(H,dt){const Ct=l.get(dt).get(H);c.get(dt)!==Ct&&(s.uniformBlockBinding(dt,Ct,H.__bindingPointIndex),c.set(dt,Ct))}function $t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},z=null,W={},h={},f=new WeakMap,d=[],_=null,y=!1,m=null,p=null,v=null,x=null,g=null,S=null,T=null,b=new Jt(0,0,0),A=0,w=!1,M=null,C=null,E=null,R=null,I=null,St.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ct,bindFramebuffer:pt,drawBuffers:Mt,useProgram:Bt,setBlending:rt,setMaterial:nt,setFlipSided:et,setCullFace:tt,setLineWidth:gt,setPolygonOffset:lt,setScissorTest:_t,activeTexture:Wt,bindTexture:Gt,unbindTexture:F,compressedTexImage2D:P,compressedTexImage3D:q,texImage2D:Dt,texImage3D:ut,updateUBOMapping:Nt,uniformBlockBinding:bt,texStorage2D:mt,texStorage3D:It,texSubImage2D:K,texSubImage3D:at,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ut,scissor:At,viewport:kt,reset:$t}}function Fv(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,P){return d?new OffscreenCanvas(F,P):Fr("canvas")}function y(F,P,q){let K=1;const at=Gt(F);if((at.width>q||at.height>q)&&(K=q/Math.max(at.width,at.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Q=Math.floor(K*at.width),Ut=Math.floor(K*at.height);h===void 0&&(h=_(Q,Ut));const mt=P?_(Q,Ut):h;return mt.width=Q,mt.height=Ut,mt.getContext("2d").drawImage(F,0,0,Q,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Ut+")."),mt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){s.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(F,P,q,K,at=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Q=P;if(P===s.RED&&(q===s.FLOAT&&(Q=s.R32F),q===s.HALF_FLOAT&&(Q=s.R16F),q===s.UNSIGNED_BYTE&&(Q=s.R8)),P===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.R8UI),q===s.UNSIGNED_SHORT&&(Q=s.R16UI),q===s.UNSIGNED_INT&&(Q=s.R32UI),q===s.BYTE&&(Q=s.R8I),q===s.SHORT&&(Q=s.R16I),q===s.INT&&(Q=s.R32I)),P===s.RG&&(q===s.FLOAT&&(Q=s.RG32F),q===s.HALF_FLOAT&&(Q=s.RG16F),q===s.UNSIGNED_BYTE&&(Q=s.RG8)),P===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RG8UI),q===s.UNSIGNED_SHORT&&(Q=s.RG16UI),q===s.UNSIGNED_INT&&(Q=s.RG32UI),q===s.BYTE&&(Q=s.RG8I),q===s.SHORT&&(Q=s.RG16I),q===s.INT&&(Q=s.RG32I)),P===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),q===s.UNSIGNED_INT&&(Q=s.RGB32UI),q===s.BYTE&&(Q=s.RGB8I),q===s.SHORT&&(Q=s.RGB16I),q===s.INT&&(Q=s.RGB32I)),P===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),q===s.UNSIGNED_INT&&(Q=s.RGBA32UI),q===s.BYTE&&(Q=s.RGBA8I),q===s.SHORT&&(Q=s.RGBA16I),q===s.INT&&(Q=s.RGBA32I)),P===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),P===s.RGBA){const Ut=at?ca:ie.getTransfer(K);q===s.FLOAT&&(Q=s.RGBA32F),q===s.HALF_FLOAT&&(Q=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Q=Ut===le?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(F,P){let q;return F?P===null||P===Ri||P===Dr?q=s.DEPTH24_STENCIL8:P===Ke?q=s.DEPTH32F_STENCIL8:P===Ir&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ri||P===Dr?q=s.DEPTH_COMPONENT24:P===Ke?q=s.DEPTH_COMPONENT32F:P===Ir&&(q=s.DEPTH_COMPONENT16),q}function S(F,P){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==un&&F.minFilter!==Oe?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function T(F){const P=F.target;P.removeEventListener("dispose",T),A(P),P.isVideoTexture&&u.delete(P)}function b(F){const P=F.target;P.removeEventListener("dispose",b),M(P)}function A(F){const P=n.get(F);if(P.__webglInit===void 0)return;const q=F.source,K=f.get(q);if(K){const at=K[P.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(F),Object.keys(K).length===0&&f.delete(q)}n.remove(F)}function w(F){const P=n.get(F);s.deleteTexture(P.__webglTexture);const q=F.source,K=f.get(q);delete K[P.__cacheKey],o.memory.textures--}function M(F){const P=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(P.__webglFramebuffer[K]))for(let at=0;at<P.__webglFramebuffer[K].length;at++)s.deleteFramebuffer(P.__webglFramebuffer[K][at]);else s.deleteFramebuffer(P.__webglFramebuffer[K]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[K])}else{if(Array.isArray(P.__webglFramebuffer))for(let K=0;K<P.__webglFramebuffer.length;K++)s.deleteFramebuffer(P.__webglFramebuffer[K]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let K=0;K<P.__webglColorRenderbuffer.length;K++)P.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[K]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const q=F.textures;for(let K=0,at=q.length;K<at;K++){const Q=n.get(q[K]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(q[K])}n.remove(F)}let C=0;function E(){C=0}function R(){const F=C;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),C+=1,F}function I(F){const P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function D(F,P){const q=n.get(F);if(F.isVideoTexture&&_t(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&q.__version!==F.version){const K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,F,P);return}}else F.isExternalTexture&&(q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+P)}function L(F,P){const q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){Z(q,F,P);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+P)}function k(F,P){const q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){Z(q,F,P);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+P)}function B(F,P){const q=n.get(F);if(F.version>0&&q.__version!==F.version){j(q,F,P);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+P)}const z={[qs]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[Jc]:s.MIRRORED_REPEAT},W={[un]:s.NEAREST,[ep]:s.NEAREST_MIPMAP_NEAREST,[Yr]:s.NEAREST_MIPMAP_LINEAR,[Oe]:s.LINEAR,[Ua]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},J={[rp]:s.NEVER,[hp]:s.ALWAYS,[op]:s.LESS,[Df]:s.LEQUAL,[ap]:s.EQUAL,[up]:s.GEQUAL,[cp]:s.GREATER,[lp]:s.NOTEQUAL};function ot(F,P){if(P.type===Ke&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Oe||P.magFilter===Ua||P.magFilter===Yr||P.magFilter===Hn||P.minFilter===Oe||P.minFilter===Ua||P.minFilter===Yr||P.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,z[P.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,z[P.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,z[P.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,W[P.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,W[P.minFilter]),P.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,J[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===un||P.minFilter!==Yr&&P.minFilter!==Hn||P.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function St(F,P){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",T));const K=P.source;let at=f.get(K);at===void 0&&(at={},f.set(K,at));const Q=I(P);if(Q!==F.__cacheKey){at[Q]===void 0&&(at[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[Q].usedTimes++;const Ut=at[F.__cacheKey];Ut!==void 0&&(at[F.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(P)),F.__cacheKey=Q,F.__webglTexture=at[Q].texture}return q}function Tt(F,P,q){return Math.floor(Math.floor(F/q)/P)}function yt(F,P,q,K){const Q=F.updateRanges;if(Q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,q,K,P.data);else{Q.sort((ut,At)=>ut.start-At.start);let Ut=0;for(let ut=1;ut<Q.length;ut++){const At=Q[Ut],kt=Q[ut],Nt=At.start+At.count,bt=Tt(kt.start,P.width,4),$t=Tt(At.start,P.width,4);kt.start<=Nt+1&&bt===$t&&Tt(kt.start+kt.count-1,P.width,4)===bt?At.count=Math.max(At.count,kt.start+kt.count-At.start):(++Ut,Q[Ut]=kt)}Q.length=Ut+1;const mt=s.getParameter(s.UNPACK_ROW_LENGTH),It=s.getParameter(s.UNPACK_SKIP_PIXELS),Dt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let ut=0,At=Q.length;ut<At;ut++){const kt=Q[ut],Nt=Math.floor(kt.start/4),bt=Math.ceil(kt.count/4),$t=Nt%P.width,H=Math.floor(Nt/P.width),dt=bt,xt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$t),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,$t,H,dt,xt,q,K,P.data)}F.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,mt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,It),s.pixelStorei(s.UNPACK_SKIP_ROWS,Dt)}}function Z(F,P,q){let K=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(K=s.TEXTURE_3D);const at=St(F,P),Q=P.source;e.bindTexture(K,F.__webglTexture,s.TEXTURE0+q);const Ut=n.get(Q);if(Q.version!==Ut.__version||at===!0){e.activeTexture(s.TEXTURE0+q);const mt=ie.getPrimaries(ie.workingColorSpace),It=P.colorSpace===Si?null:ie.getPrimaries(P.colorSpace),Dt=P.colorSpace===Si||mt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ut=y(P.image,!1,i.maxTextureSize);ut=Wt(P,ut);const At=r.convert(P.format,P.colorSpace),kt=r.convert(P.type);let Nt=x(P.internalFormat,At,kt,P.colorSpace,P.isVideoTexture);ot(K,P);let bt;const $t=P.mipmaps,H=P.isVideoTexture!==!0,dt=Ut.__version===void 0||at===!0,xt=Q.dataReady,Ct=S(P,ut);if(P.isDepthTexture)Nt=g(P.format===Ur,P.type),dt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Nt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Nt,ut.width,ut.height,0,At,kt,null));else if(P.isDataTexture)if($t.length>0){H&&dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Nt,$t[0].width,$t[0].height);for(let ht=0,it=$t.length;ht<it;ht++)bt=$t[ht],H?xt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,bt.width,bt.height,At,kt,bt.data):e.texImage2D(s.TEXTURE_2D,ht,Nt,bt.width,bt.height,0,At,kt,bt.data);P.generateMipmaps=!1}else H?(dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Nt,ut.width,ut.height),xt&&yt(P,ut,At,kt)):e.texImage2D(s.TEXTURE_2D,0,Nt,ut.width,ut.height,0,At,kt,ut.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){H&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Nt,$t[0].width,$t[0].height,ut.depth);for(let ht=0,it=$t.length;ht<it;ht++)if(bt=$t[ht],P.format!==ln)if(At!==null)if(H){if(xt)if(P.layerUpdates.size>0){const Lt=mh(bt.width,bt.height,P.format,P.type);for(const Xt of P.layerUpdates){const de=bt.data.subarray(Xt*Lt/bt.data.BYTES_PER_ELEMENT,(Xt+1)*Lt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Xt,bt.width,bt.height,1,At,de)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,bt.width,bt.height,ut.depth,At,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Nt,bt.width,bt.height,ut.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,bt.width,bt.height,ut.depth,At,kt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Nt,bt.width,bt.height,ut.depth,0,At,kt,bt.data)}else{H&&dt&&e.texStorage2D(s.TEXTURE_2D,Ct,Nt,$t[0].width,$t[0].height);for(let ht=0,it=$t.length;ht<it;ht++)bt=$t[ht],P.format!==ln?At!==null?H?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,bt.width,bt.height,At,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Nt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?xt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,bt.width,bt.height,At,kt,bt.data):e.texImage2D(s.TEXTURE_2D,ht,Nt,bt.width,bt.height,0,At,kt,bt.data)}else if(P.isDataArrayTexture)if(H){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Nt,ut.width,ut.height,ut.depth),xt)if(P.layerUpdates.size>0){const ht=mh(ut.width,ut.height,P.format,P.type);for(const it of P.layerUpdates){const Lt=ut.data.subarray(it*ht/ut.data.BYTES_PER_ELEMENT,(it+1)*ht/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,At,kt,Lt)}P.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,kt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,ut.width,ut.height,ut.depth,0,At,kt,ut.data);else if(P.isData3DTexture)H?(dt&&e.texStorage3D(s.TEXTURE_3D,Ct,Nt,ut.width,ut.height,ut.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,kt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,ut.width,ut.height,ut.depth,0,At,kt,ut.data);else if(P.isFramebufferTexture){if(dt)if(H)e.texStorage2D(s.TEXTURE_2D,Ct,Nt,ut.width,ut.height);else{let ht=ut.width,it=ut.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(s.TEXTURE_2D,Lt,Nt,ht,it,0,At,kt,null),ht>>=1,it>>=1}}else if($t.length>0){if(H&&dt){const ht=Gt($t[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Nt,ht.width,ht.height)}for(let ht=0,it=$t.length;ht<it;ht++)bt=$t[ht],H?xt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,At,kt,bt):e.texImage2D(s.TEXTURE_2D,ht,Nt,At,kt,bt);P.generateMipmaps=!1}else if(H){if(dt){const ht=Gt(ut);e.texStorage2D(s.TEXTURE_2D,Ct,Nt,ht.width,ht.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,kt,ut)}else e.texImage2D(s.TEXTURE_2D,0,Nt,At,kt,ut);m(P)&&p(K),Ut.__version=Q.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function j(F,P,q){if(P.image.length!==6)return;const K=St(F,P),at=P.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+q);const Q=n.get(at);if(at.version!==Q.__version||K===!0){e.activeTexture(s.TEXTURE0+q);const Ut=ie.getPrimaries(ie.workingColorSpace),mt=P.colorSpace===Si?null:ie.getPrimaries(P.colorSpace),It=P.colorSpace===Si||Ut===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=P.isCompressedTexture||P.image[0].isCompressedTexture,ut=P.image[0]&&P.image[0].isDataTexture,At=[];for(let it=0;it<6;it++)!Dt&&!ut?At[it]=y(P.image[it],!0,i.maxCubemapSize):At[it]=ut?P.image[it].image:P.image[it],At[it]=Wt(P,At[it]);const kt=At[0],Nt=r.convert(P.format,P.colorSpace),bt=r.convert(P.type),$t=x(P.internalFormat,Nt,bt,P.colorSpace),H=P.isVideoTexture!==!0,dt=Q.__version===void 0||K===!0,xt=at.dataReady;let Ct=S(P,kt);ot(s.TEXTURE_CUBE_MAP,P);let ht;if(Dt){H&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,$t,kt.width,kt.height);for(let it=0;it<6;it++){ht=At[it].mipmaps;for(let Lt=0;Lt<ht.length;Lt++){const Xt=ht[Lt];P.format!==ln?Nt!==null?H?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,0,0,Xt.width,Xt.height,Nt,Xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,0,0,Xt.width,Xt.height,Nt,bt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,$t,Xt.width,Xt.height,0,Nt,bt,Xt.data)}}}else{if(ht=P.mipmaps,H&&dt){ht.length>0&&Ct++;const it=Gt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,$t,it.width,it.height)}for(let it=0;it<6;it++)if(ut){H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,At[it].width,At[it].height,Nt,bt,At[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,At[it].width,At[it].height,0,Nt,bt,At[it].data);for(let Lt=0;Lt<ht.length;Lt++){const de=ht[Lt].image[it].image;H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,0,0,de.width,de.height,Nt,bt,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,$t,de.width,de.height,0,Nt,bt,de.data)}}else{H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Nt,bt,At[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,Nt,bt,At[it]);for(let Lt=0;Lt<ht.length;Lt++){const Xt=ht[Lt];H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,0,0,Nt,bt,Xt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,$t,Nt,bt,Xt.image[it])}}}m(P)&&p(s.TEXTURE_CUBE_MAP),Q.__version=at.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function ct(F,P,q,K,at,Q){const Ut=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),It=x(q.internalFormat,Ut,mt,q.colorSpace),Dt=n.get(P),ut=n.get(q);if(ut.__renderTarget=P,!Dt.__hasExternalTextures){const At=Math.max(1,P.width>>Q),kt=Math.max(1,P.height>>Q);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,It,At,kt,P.depth,0,Ut,mt,null):e.texImage2D(at,Q,It,At,kt,0,Ut,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),lt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,at,ut.__webglTexture,0,gt(P)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,at,ut.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(F,P,q){if(s.bindRenderbuffer(s.RENDERBUFFER,F),P.depthBuffer){const K=P.depthTexture,at=K&&K.isDepthTexture?K.type:null,Q=g(P.stencilBuffer,at),Ut=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=gt(P);lt(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Q,P.width,P.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Q,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Q,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,F)}else{const K=P.textures;for(let at=0;at<K.length;at++){const Q=K[at],Ut=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),It=x(Q.internalFormat,Ut,mt,Q.colorSpace),Dt=gt(P);q&&lt(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,It,P.width,P.height):lt(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt,It,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,It,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(F,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(P.depthTexture);K.__renderTarget=P,(!K.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),D(P.depthTexture,0);const at=K.__webglTexture,Q=gt(P);if(P.depthTexture.format===Lr)lt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(P.depthTexture.format===Ur)lt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Bt(F){const P=n.get(F),q=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){const K=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),K){const at=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,K.removeEventListener("dispose",at)};K.addEventListener("dispose",at),P.__depthDisposeCallback=at}P.__boundDepthTexture=K}if(F.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const K=F.texture.mipmaps;K&&K.length>0?Mt(P.__webglFramebuffer[0],F):Mt(P.__webglFramebuffer,F)}else if(q){P.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[K]),P.__webglDepthbuffer[K]===void 0)P.__webglDepthbuffer[K]=s.createRenderbuffer(),pt(P.__webglDepthbuffer[K],F,!1);else{const at=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=P.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,Q)}}else{const K=F.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),pt(P.__webglDepthbuffer,F,!1);else{const at=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,Q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(F,P,q){const K=n.get(F);P!==void 0&&ct(K.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Bt(F)}function O(F){const P=F.texture,q=n.get(F),K=n.get(P);F.addEventListener("dispose",b);const at=F.textures,Q=F.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=P.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let It=0;It<P.mipmaps.length;It++)q.__webglFramebuffer[mt][It]=s.createFramebuffer()}else q.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<P.mipmaps.length;mt++)q.__webglFramebuffer[mt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let mt=0,It=at.length;mt<It;mt++){const Dt=n.get(at[mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&lt(F)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let mt=0;mt<at.length;mt++){const It=at[mt];q.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[mt]);const Dt=r.convert(It.format,It.colorSpace),ut=r.convert(It.type),At=x(It.internalFormat,Dt,ut,It.colorSpace,F.isXRRenderTarget===!0),kt=gt(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,At,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,q.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ot(s.TEXTURE_CUBE_MAP,P);for(let mt=0;mt<6;mt++)if(P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)ct(q.__webglFramebuffer[mt][It],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,It);else ct(q.__webglFramebuffer[mt],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(P)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let mt=0,It=at.length;mt<It;mt++){const Dt=at[mt],ut=n.get(Dt);let At=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(At=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,ut.__webglTexture),ot(At,Dt),ct(q.__webglFramebuffer,F,Dt,s.COLOR_ATTACHMENT0+mt,At,0),m(Dt)&&p(At)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),ot(mt,P),P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)ct(q.__webglFramebuffer[It],F,P,s.COLOR_ATTACHMENT0,mt,It);else ct(q.__webglFramebuffer,F,P,s.COLOR_ATTACHMENT0,mt,0);m(P)&&p(mt),e.unbindTexture()}F.depthBuffer&&Bt(F)}function rt(F){const P=F.textures;for(let q=0,K=P.length;q<K;q++){const at=P[q];if(m(at)){const Q=v(F),Ut=n.get(at).__webglTexture;e.bindTexture(Q,Ut),p(Q),e.unbindTexture()}}}const nt=[],et=[];function tt(F){if(F.samples>0){if(lt(F)===!1){const P=F.textures,q=F.width,K=F.height;let at=s.COLOR_BUFFER_BIT;const Q=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=n.get(F),mt=P.length>1;if(mt)for(let Dt=0;Dt<P.length;Dt++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const It=F.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<P.length;Dt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ut=n.get(P[Dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,q,K,0,0,q,K,at,s.NEAREST),c===!0&&(nt.length=0,et.length=0,nt.push(s.COLOR_ATTACHMENT0+Dt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(nt.push(Q),et.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,et)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Dt=0;Dt<P.length;Dt++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ut=n.get(P[Dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const P=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function gt(F){return Math.min(i.maxSamples,F.samples)}function lt(F){const P=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function _t(F){const P=o.render.frame;u.get(F)!==P&&(u.set(F,P),F.update())}function Wt(F,P){const q=F.colorSpace,K=F.format,at=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==Ci&&q!==Si&&(ie.getTransfer(q)===le?(K!==ln||at!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}function Gt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=E,this.setTexture2D=D,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=te,this.setupRenderTarget=O,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=lt}function Bv(s,t){function e(n,i=Si){let r;const o=ie.getTransfer(i);if(n===li)return s.UNSIGNED_BYTE;if(n===Xl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Af)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===wf)return s.BYTE;if(n===Ef)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===Wl)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===Ke)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===Rf)return s.ALPHA;if(n===Cf)return s.RGB;if(n===ln)return s.RGBA;if(n===Lr)return s.DEPTH_COMPONENT;if(n===Ur)return s.DEPTH_STENCIL;if(n===ya)return s.RED;if(n===Ma)return s.RED_INTEGER;if(n===Pf)return s.RG;if(n===Yl)return s.RG_INTEGER;if(n===$l)return s.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===Qc||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===bl||n===wl||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new $f(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mn({vertexShader:Ov,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends Ks{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null;const y=typeof XRWebGLBinding<"u",m=new kv,p={},v=e.getContextAttributes();let x=null,g=null;const S=[],T=[],b=new st;let A=null;const w=new cn;w.viewport=new fe;const M=new cn;M.viewport=new fe;const C=[w,M],E=new r0;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=S[Z];return j===void 0&&(j=new ec,S[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=S[Z];return j===void 0&&(j=new ec,S[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=S[Z];return j===void 0&&(j=new ec,S[Z]=j),j.getHandSpace()};function D(Z){const j=T.indexOf(Z.inputSource);if(j===-1)return;const ct=S[j];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,l||o),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<S.length;Z++){const j=T[Z];j!==null&&(T[Z]=null,S[Z].disconnect(j))}R=null,I=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(x),d=null,f=null,h=null,i=null,g=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",L),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,pt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?Ur:Lr,pt=v.stencil?Dr:Ri);const Bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),g=new ui(f.textureWidth,f.textureHeight,{format:ln,type:li,depthTexture:new nu(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new ui(d.framebufferWidth,d.framebufferHeight,{format:ln,type:li,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),yt.setContext(i),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let j=0;j<Z.removed.length;j++){const ct=Z.removed[j],pt=T.indexOf(ct);pt>=0&&(T[pt]=null,S[pt].disconnect(ct))}for(let j=0;j<Z.added.length;j++){const ct=Z.added[j];let pt=T.indexOf(ct);if(pt===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=T.length){T.push(ct),pt=Bt;break}else if(T[Bt]===null){T[Bt]=ct,pt=Bt;break}if(pt===-1)break}const Mt=S[pt];Mt&&Mt.connect(ct)}}const B=new N,z=new N;function W(Z,j,ct){B.setFromMatrixPosition(j.matrixWorld),z.setFromMatrixPosition(ct.matrixWorld);const pt=B.distanceTo(z),Mt=j.projectionMatrix.elements,Bt=ct.projectionMatrix.elements,te=Mt[14]/(Mt[10]-1),O=Mt[14]/(Mt[10]+1),rt=(Mt[9]+1)/Mt[5],nt=(Mt[9]-1)/Mt[5],et=(Mt[8]-1)/Mt[0],tt=(Bt[8]+1)/Bt[0],gt=te*et,lt=te*tt,_t=pt/(-et+tt),Wt=_t*-et;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Wt),Z.translateZ(_t),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Mt[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Gt=te+_t,F=O+_t,P=gt-Wt,q=lt+(pt-Wt),K=rt*O/F*Gt,at=nt*O/F*Gt;Z.projectionMatrix.makePerspective(P,q,K,at,Gt,F),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function J(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let j=Z.near,ct=Z.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),E.near=M.near=w.near=j,E.far=M.far=w.far=ct,(R!==E.near||I!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,I=E.far),E.layers.mask=Z.layers.mask|6,w.layers.mask=E.layers.mask&3,M.layers.mask=E.layers.mask&5;const pt=Z.parent,Mt=E.cameras;J(E,pt);for(let Bt=0;Bt<Mt.length;Bt++)J(Mt[Bt],pt);Mt.length===2?W(E,w,M):E.projectionMatrix.copy(w.projectionMatrix),ot(Z,E,pt)};function ot(Z,j,ct){ct===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(Z){return p[Z]};let St=null;function Tt(Z,j){if(u=j.getViewerPose(l||o),_=j,u!==null){const ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let pt=!1;ct.length!==E.cameras.length&&(E.cameras.length=0,pt=!0);for(let O=0;O<ct.length;O++){const rt=ct[O];let nt=null;if(d!==null)nt=d.getViewport(rt);else{const tt=h.getViewSubImage(f,rt);nt=tt.viewport,O===0&&(t.setRenderTargetTextures(g,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(g))}let et=C[O];et===void 0&&(et=new cn,et.layers.enable(O),et.viewport=new fe,C[O]=et),et.matrix.fromArray(rt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(rt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(nt.x,nt.y,nt.width,nt.height),O===0&&(E.matrix.copy(et.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),pt===!0&&E.cameras.push(et)}const Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const O=h.getDepthInformation(ct[0]);O&&O.isValid&&O.texture&&m.init(O,i.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let O=0;O<ct.length;O++){const rt=ct[O].camera;if(rt){let nt=p[rt];nt||(nt=new $f,p[rt]=nt);const et=h.getCameraImage(rt);nt.sourceTexture=et}}}}for(let ct=0;ct<S.length;ct++){const pt=T[ct],Mt=S[ct];pt!==null&&Mt!==void 0&&Mt.update(pt,j,l||o)}St&&St(Z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}const yt=new rd;yt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){St=Z},this.dispose=function(){}}}const Vi=new Xn,Vv=new jt;function Gv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),x=v.envMap,g=v.envMapRotation;x&&(m.envMap.value=x,Vi.copy(g),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(Vi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const g=x.program;n.uniformBlockBinding(v,g)}function l(v,x){let g=i[v.id];g===void 0&&(_(v),g=u(v),i[v.id]=g,v.addEventListener("dispose",m));const S=x.program;n.updateUBOMapping(v,S);const T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function u(v){const x=h();v.__bindingPointIndex=x;const g=s.createBuffer(),S=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,g),g}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=i[v.id],g=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,b=g.length;T<b;T++){const A=Array.isArray(g[T])?g[T]:[g[T]];for(let w=0,M=A.length;w<M;w++){const C=A[w];if(d(C,T,w,S)===!0){const E=C.__offset,R=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let D=0;D<R.length;D++){const L=R[D],k=y(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,E+I,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,E,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,x,g,S){const T=v.value,b=x+"_"+g;if(S[b]===void 0)return typeof T=="number"||typeof T=="boolean"?S[b]=T:S[b]=T.clone(),!0;{const A=S[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function _(v){const x=v.uniforms;let g=0;const S=16;for(let b=0,A=x.length;b<A;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,C=w.length;M<C;M++){const E=w[M],R=Array.isArray(E.value)?E.value:[E.value];for(let I=0,D=R.length;I<D;I++){const L=R[I],k=y(L),B=g%S,z=B%k.boundary,W=B+z;g+=z,W!==0&&S-W<k.storage&&(g+=S-W),E.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=g,g+=k.storage}}}const T=g%S;return T>0&&(g+=S-T),v.__size=g,v.__cache={},this}function y(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const g=o.indexOf(x.__bindingPointIndex);o.splice(g,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Xv{constructor(t={}){const{canvas:e=Rp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const g=this;let S=!1;this._outputColorSpace=Pe;let T=0,b=0,A=null,w=-1,M=null;const C=new fe,E=new fe;let R=null;const I=new Jt(0);let D=0,L=e.width,k=e.height,B=1,z=null,W=null;const J=new fe(0,0,L,k),ot=new fe(0,0,L,k);let St=!1;const Tt=new ba;let yt=!1,Z=!1;const j=new jt,ct=new N,pt=new fe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function te(){return A===null?B:1}let O=n;function rt(U,G){return e.getContext(U,G)}try{const U={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vr}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ht,!1),O===null){const G="webgl2";if(O=rt(G,U),O===null)throw rt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let nt,et,tt,gt,lt,_t,Wt,Gt,F,P,q,K,at,Q,Ut,mt,It,Dt,ut,At,kt,Nt,bt,$t;function H(){nt=new ex(O),nt.init(),Nt=new Bv(O,nt),et=new $_(O,nt,t,Nt),tt=new Nv(O,nt),et.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),gt=new sx(O),lt=new Sv,_t=new Fv(O,nt,tt,lt,et,Nt,gt),Wt=new K_(g),Gt=new tx(g),F=new u0(O),bt=new q_(O,F),P=new nx(O,F,gt,bt),q=new ox(O,P,F,gt),ut=new rx(O,et,_t),mt=new Z_(lt),K=new Mv(g,Wt,Gt,nt,et,bt,mt),at=new Gv(g,lt),Q=new wv,Ut=new Pv(nt),Dt=new X_(g,Wt,Gt,tt,q,d,c),It=new Lv(g,q,et),$t=new Wv(O,gt,et,tt),At=new Y_(O,nt,gt),kt=new ix(O,nt,gt),gt.programs=K.programs,g.capabilities=et,g.extensions=nt,g.properties=lt,g.renderLists=Q,g.shadowMap=It,g.state=tt,g.info=gt}H();const dt=new Hv(g,O);this.xr=dt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const U=nt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=nt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(U){U!==void 0&&(B=U,this.setSize(L,k,!1))},this.getSize=function(U){return U.set(L,k)},this.setSize=function(U,G,Y=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=U,k=G,e.width=Math.floor(U*B),e.height=Math.floor(G*B),Y===!0&&(e.style.width=U+"px",e.style.height=G+"px"),this.setViewport(0,0,U,G)},this.getDrawingBufferSize=function(U){return U.set(L*B,k*B).floor()},this.setDrawingBufferSize=function(U,G,Y){L=U,k=G,B=Y,e.width=Math.floor(U*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,U,G)},this.getCurrentViewport=function(U){return U.copy(C)},this.getViewport=function(U){return U.copy(J)},this.setViewport=function(U,G,Y,$){U.isVector4?J.set(U.x,U.y,U.z,U.w):J.set(U,G,Y,$),tt.viewport(C.copy(J).multiplyScalar(B).round())},this.getScissor=function(U){return U.copy(ot)},this.setScissor=function(U,G,Y,$){U.isVector4?ot.set(U.x,U.y,U.z,U.w):ot.set(U,G,Y,$),tt.scissor(E.copy(ot).multiplyScalar(B).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(U){tt.setScissorTest(St=U)},this.setOpaqueSort=function(U){z=U},this.setTransparentSort=function(U){W=U},this.getClearColor=function(U){return U.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(U=!0,G=!0,Y=!0){let $=0;if(U){let X=!1;if(A!==null){const ft=A.texture.format;X=ft===$l||ft===Yl||ft===Ma}if(X){const ft=A.texture.type,wt=ft===li||ft===Ri||ft===Ir||ft===Dr||ft===Xl||ft===ql,Pt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),zt=Pt.r,Ht=Pt.g,Ft=Pt.b;wt?(_[0]=zt,_[1]=Ht,_[2]=Ft,_[3]=Rt,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=zt,y[1]=Ht,y[2]=Ft,y[3]=Rt,O.clearBufferiv(O.COLOR,0,y))}else $|=O.COLOR_BUFFER_BIT}G&&($|=O.DEPTH_BUFFER_BIT),Y&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Dt.dispose(),Q.dispose(),Ut.dispose(),lt.dispose(),Wt.dispose(),Gt.dispose(),q.dispose(),bt.dispose(),$t.dispose(),K.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Dn),dt.removeEventListener("sessionend",xu),Li.stop()};function xt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const U=gt.autoReset,G=It.enabled,Y=It.autoUpdate,$=It.needsUpdate,X=It.type;H(),gt.autoReset=U,It.enabled=G,It.autoUpdate=Y,It.needsUpdate=$,It.type=X}function ht(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function it(U){const G=U.target;G.removeEventListener("dispose",it),Lt(G)}function Lt(U){Xt(U),lt.remove(U)}function Xt(U){const G=lt.get(U).programs;G!==void 0&&(G.forEach(function(Y){K.releaseProgram(Y)}),U.isShaderMaterial&&K.releaseShaderCache(U))}this.renderBufferDirect=function(U,G,Y,$,X,ft){G===null&&(G=Mt);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Pt=yd(U,G,Y,$,X);tt.setMaterial($,wt);let Rt=Y.index,zt=1;if($.wireframe===!0){if(Rt=P.getWireframeAttribute(Y),Rt===void 0)return;zt=2}const Ht=Y.drawRange,Ft=Y.attributes.position;let ee=Ht.start*zt,ce=(Ht.start+Ht.count)*zt;ft!==null&&(ee=Math.max(ee,ft.start*zt),ce=Math.min(ce,(ft.start+ft.count)*zt)),Rt!==null?(ee=Math.max(ee,0),ce=Math.min(ce,Rt.count)):Ft!=null&&(ee=Math.max(ee,0),ce=Math.min(ce,Ft.count));const ve=ce-ee;if(ve<0||ve===1/0)return;bt.setup(X,$,Pt,Y,Rt);let pe,he=At;if(Rt!==null&&(pe=F.get(Rt),he=kt,he.setIndex(pe)),X.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*te()),he.setMode(O.LINES)):he.setMode(O.TRIANGLES);else if(X.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),tt.setLineWidth(Ot*te()),X.isLineSegments?he.setMode(O.LINES):X.isLineLoop?he.setMode(O.LINE_LOOP):he.setMode(O.LINE_STRIP)}else X.isPoints?he.setMode(O.POINTS):X.isSprite&&he.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ot=X._multiDrawStarts,ge=X._multiDrawCounts,se=X._multiDrawCount,sn=Rt?F.get(Rt).bytesPerElement:1,ts=lt.get($).currentProgram.getUniforms();for(let rn=0;rn<se;rn++)ts.setValue(O,"_gl_DrawID",rn),he.render(Ot[rn]/sn,ge[rn])}else if(X.isInstancedMesh)he.renderInstances(ee,ve,X.count);else if(Y.isInstancedBufferGeometry){const Ot=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ge=Math.min(Y.instanceCount,Ot);he.renderInstances(ee,ve,ge)}else he.render(ee,ve)};function de(U,G,Y){U.transparent===!0&&U.side===_n&&U.forceSinglePass===!1?(U.side=Xe,U.needsUpdate=!0,qr(U,G,Y),U.side=Wn,U.needsUpdate=!0,qr(U,G,Y),U.side=_n):qr(U,G,Y)}this.compile=function(U,G,Y=null){Y===null&&(Y=U),p=Ut.get(Y),p.init(G),x.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),U!==Y&&U.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const $=new Set;return U.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ft=X.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){const Pt=ft[wt];de(Pt,Y,X),$.add(Pt)}else de(ft,Y,X),$.add(ft)}),p=x.pop(),$},this.compileAsync=function(U,G,Y=null){const $=this.compile(U,G,Y);return new Promise(X=>{function ft(){if($.forEach(function(wt){lt.get(wt).currentProgram.isReady()&&$.delete(wt)}),$.size===0){X(U);return}setTimeout(ft,10)}nt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let re=null;function $n(U){re&&re(U)}function Dn(){Li.stop()}function xu(){Li.start()}const Li=new rd;Li.setAnimationLoop($n),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(U){re=U,dt.setAnimationLoop(U),U===null?Li.stop():Li.start()},dt.addEventListener("sessionstart",Dn),dt.addEventListener("sessionend",xu),this.render=function(U,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(G),G=dt.getCamera()),U.isScene===!0&&U.onBeforeRender(g,U,G,A),p=Ut.get(U,x.length),p.init(G),x.push(p),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Tt.setFromProjectionMatrix(j,Cn,G.reversedDepth),Z=this.localClippingEnabled,yt=mt.init(this.clippingPlanes,Z),m=Q.get(U,v.length),m.init(),v.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ft=g.xr.getDepthSensingMesh();ft!==null&&Da(ft,G,-1/0,g.sortObjects)}Da(U,G,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(z,W),Bt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Bt&&Dt.addToRenderList(m,U),this.info.render.frame++,yt===!0&&mt.beginShadows();const Y=p.state.shadowsArray;It.render(Y,U,G),yt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,X=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ft=G.cameras;if(X.length>0)for(let wt=0,Pt=ft.length;wt<Pt;wt++){const Rt=ft[wt];yu($,X,U,Rt)}Bt&&Dt.render(U);for(let wt=0,Pt=ft.length;wt<Pt;wt++){const Rt=ft[wt];vu(m,U,Rt,Rt.viewport)}}else X.length>0&&yu($,X,U,G),Bt&&Dt.render(U),vu(m,U,G);A!==null&&b===0&&(_t.updateMultisampleRenderTarget(A),_t.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(g,U,G),bt.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],yt===!0&&mt.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Da(U,G,Y,$){if(U.visible===!1)return;if(U.layers.test(G.layers)){if(U.isGroup)Y=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(G);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Tt.intersectsSprite(U)){$&&pt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(j);const wt=q.update(U),Pt=U.material;Pt.visible&&m.push(U,wt,Pt,Y,pt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Tt.intersectsObject(U))){const wt=q.update(U),Pt=U.material;if($&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),pt.copy(U.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),pt.copy(wt.boundingSphere.center)),pt.applyMatrix4(U.matrixWorld).applyMatrix4(j)),Array.isArray(Pt)){const Rt=wt.groups;for(let zt=0,Ht=Rt.length;zt<Ht;zt++){const Ft=Rt[zt],ee=Pt[Ft.materialIndex];ee&&ee.visible&&m.push(U,wt,ee,Y,pt.z,Ft)}}else Pt.visible&&m.push(U,wt,Pt,Y,pt.z,null)}}const ft=U.children;for(let wt=0,Pt=ft.length;wt<Pt;wt++)Da(ft[wt],G,Y,$)}function vu(U,G,Y,$){const X=U.opaque,ft=U.transmissive,wt=U.transparent;p.setupLightsView(Y),yt===!0&&mt.setGlobalState(g.clippingPlanes,Y),$&&tt.viewport(C.copy($)),X.length>0&&Xr(X,G,Y),ft.length>0&&Xr(ft,G,Y),wt.length>0&&Xr(wt,G,Y),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function yu(U,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ui(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?vn:li,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ft=p.state.transmissionRenderTarget[$.id],wt=$.viewport||C;ft.setSize(wt.z*g.transmissionResolutionScale,wt.w*g.transmissionResolutionScale);const Pt=g.getRenderTarget(),Rt=g.getActiveCubeFace(),zt=g.getActiveMipmapLevel();g.setRenderTarget(ft),g.getClearColor(I),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear(),Bt&&Dt.render(Y);const Ht=g.toneMapping;g.toneMapping=Ai;const Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),yt===!0&&mt.setGlobalState(g.clippingPlanes,$),Xr(U,Y,$),_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ce=0,ve=G.length;ce<ve;ce++){const pe=G[ce],he=pe.object,Ot=pe.geometry,ge=pe.material,se=pe.group;if(ge.side===_n&&he.layers.test($.layers)){const sn=ge.side;ge.side=Xe,ge.needsUpdate=!0,Mu(he,Y,$,Ot,ge,se),ge.side=sn,ge.needsUpdate=!0,ee=!0}}ee===!0&&(_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft))}g.setRenderTarget(Pt,Rt,zt),g.setClearColor(I,D),Ft!==void 0&&($.viewport=Ft),g.toneMapping=Ht}function Xr(U,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ft=U.length;X<ft;X++){const wt=U[X],Pt=wt.object,Rt=wt.geometry,zt=wt.group;let Ht=wt.material;Ht.allowOverride===!0&&$!==null&&(Ht=$),Pt.layers.test(Y.layers)&&Mu(Pt,G,Y,Rt,Ht,zt)}}function Mu(U,G,Y,$,X,ft){U.onBeforeRender(g,G,Y,$,X,ft),U.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),X.onBeforeRender(g,G,Y,$,U,ft),X.transparent===!0&&X.side===_n&&X.forceSinglePass===!1?(X.side=Xe,X.needsUpdate=!0,g.renderBufferDirect(Y,G,$,X,U,ft),X.side=Wn,X.needsUpdate=!0,g.renderBufferDirect(Y,G,$,X,U,ft),X.side=_n):g.renderBufferDirect(Y,G,$,X,U,ft),U.onAfterRender(g,G,Y,$,X,ft)}function qr(U,G,Y){G.isScene!==!0&&(G=Mt);const $=lt.get(U),X=p.state.lights,ft=p.state.shadowsArray,wt=X.state.version,Pt=K.getParameters(U,X.state,ft,G,Y),Rt=K.getProgramCacheKey(Pt);let zt=$.programs;$.environment=U.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(U.isMeshStandardMaterial?Gt:Wt).get(U.envMap||$.environment),$.envMapRotation=$.environment!==null&&U.envMap===null?G.environmentRotation:U.envMapRotation,zt===void 0&&(U.addEventListener("dispose",it),zt=new Map,$.programs=zt);let Ht=zt.get(Rt);if(Ht!==void 0){if($.currentProgram===Ht&&$.lightsStateVersion===wt)return bu(U,Pt),Ht}else Pt.uniforms=K.getUniforms(U),U.onBeforeCompile(Pt,g),Ht=K.acquireProgram(Pt,Rt),zt.set(Rt,Ht),$.uniforms=Pt.uniforms;const Ft=$.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ft.clippingPlanes=mt.uniform),bu(U,Pt),$.needsLights=Sd(U),$.lightsStateVersion=wt,$.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.lightProbe.value=X.state.probe,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.directionalShadowMap.value=X.state.directionalShadowMap,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotShadowMap.value=X.state.spotShadowMap,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMap.value=X.state.pointShadowMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=Ht,$.uniformsList=null,Ht}function Su(U){if(U.uniformsList===null){const G=U.currentProgram.getUniforms();U.uniformsList=ra.seqWithValue(G.seq,U.uniforms)}return U.uniformsList}function bu(U,G){const Y=lt.get(U);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function yd(U,G,Y,$,X){G.isScene!==!0&&(G=Mt),_t.resetTextureUnits();const ft=G.fog,wt=$.isMeshStandardMaterial?G.environment:null,Pt=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ci,Rt=($.isMeshStandardMaterial?Gt:Wt).get($.envMap||wt),zt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ht=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,ce=!!Y.morphAttributes.color;let ve=Ai;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=g.toneMapping);const pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,he=pe!==void 0?pe.length:0,Ot=lt.get($),ge=p.state.lights;if(yt===!0&&(Z===!0||U!==M)){const qe=U===M&&$.id===w;mt.setState($,U,qe)}let se=!1;$.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ge.state.version||Ot.outputColorSpace!==Pt||X.isBatchedMesh&&Ot.batching===!1||!X.isBatchedMesh&&Ot.batching===!0||X.isBatchedMesh&&Ot.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ot.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ot.instancing===!1||!X.isInstancedMesh&&Ot.instancing===!0||X.isSkinnedMesh&&Ot.skinning===!1||!X.isSkinnedMesh&&Ot.skinning===!0||X.isInstancedMesh&&Ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ot.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ot.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ot.instancingMorph===!1&&X.morphTexture!==null||Ot.envMap!==Rt||$.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==mt.numPlanes||Ot.numIntersection!==mt.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Ft||Ot.morphNormals!==ee||Ot.morphColors!==ce||Ot.toneMapping!==ve||Ot.morphTargetsCount!==he)&&(se=!0):(se=!0,Ot.__version=$.version);let sn=Ot.currentProgram;se===!0&&(sn=qr($,G,X));let ts=!1,rn=!1,er=!1;const _e=sn.getUniforms(),fn=Ot.uniforms;if(tt.useProgram(sn.program)&&(ts=!0,rn=!0,er=!0),$.id!==w&&(w=$.id,rn=!0),ts||M!==U){tt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",U.projectionMatrix),_e.setValue(O,"viewMatrix",U.matrixWorldInverse);const Qe=_e.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,ct.setFromMatrixPosition(U.matrixWorld)),et.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),M!==U&&(M=U,rn=!0,er=!0)}if(X.isSkinnedMesh){_e.setOptional(O,X,"bindMatrix"),_e.setOptional(O,X,"bindMatrixInverse");const qe=X.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),_e.setValue(O,"boneTexture",qe.boneTexture,_t))}X.isBatchedMesh&&(_e.setOptional(O,X,"batchingTexture"),_e.setValue(O,"batchingTexture",X._matricesTexture,_t),_e.setOptional(O,X,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",X._indirectTexture,_t),_e.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",X._colorsTexture,_t));const dn=Y.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ut.update(X,Y,sn),(rn||Ot.receiveShadow!==X.receiveShadow)&&(Ot.receiveShadow=X.receiveShadow,_e.setValue(O,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(fn.envMap.value=Rt,fn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(fn.envMapIntensity.value=G.environmentIntensity),rn&&(_e.setValue(O,"toneMappingExposure",g.toneMappingExposure),Ot.needsLights&&Md(fn,er),ft&&$.fog===!0&&at.refreshFogUniforms(fn,ft),at.refreshMaterialUniforms(fn,$,B,k,p.state.transmissionRenderTarget[U.id]),ra.upload(O,Su(Ot),fn,_t)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ra.upload(O,Su(Ot),fn,_t),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(O,"center",X.center),_e.setValue(O,"modelViewMatrix",X.modelViewMatrix),_e.setValue(O,"normalMatrix",X.normalMatrix),_e.setValue(O,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const qe=$.uniformsGroups;for(let Qe=0,La=qe.length;Qe<La;Qe++){const Ui=qe[Qe];$t.update(Ui,sn),$t.bind(Ui,sn)}}return sn}function Md(U,G){U.ambientLightColor.needsUpdate=G,U.lightProbe.needsUpdate=G,U.directionalLights.needsUpdate=G,U.directionalLightShadows.needsUpdate=G,U.pointLights.needsUpdate=G,U.pointLightShadows.needsUpdate=G,U.spotLights.needsUpdate=G,U.spotLightShadows.needsUpdate=G,U.rectAreaLights.needsUpdate=G,U.hemisphereLights.needsUpdate=G}function Sd(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,G,Y){const $=lt.get(U);$.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),lt.get(U.texture).__webglTexture=G,lt.get(U.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,G){const Y=lt.get(U);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const bd=O.createFramebuffer();this.setRenderTarget=function(U,G=0,Y=0){A=U,T=G,b=Y;let $=!0,X=null,ft=!1,wt=!1;if(U){const Rt=lt.get(U);if(Rt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(Rt.__webglFramebuffer===void 0)_t.setupRenderTarget(U);else if(Rt.__hasExternalTextures)_t.rebindTextures(U,lt.get(U.texture).__webglTexture,lt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Ft=U.depthTexture;if(Rt.__boundDepthTexture!==Ft){if(Ft!==null&&lt.has(Ft)&&(U.width!==Ft.image.width||U.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(U)}}const zt=U.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);const Ht=lt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?X=Ht[G][Y]:X=Ht[G],ft=!0):U.samples>0&&_t.useMultisampledRTT(U)===!1?X=lt.get(U).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[Y]:X=Ht,C.copy(U.viewport),E.copy(U.scissor),R=U.scissorTest}else C.copy(J).multiplyScalar(B).floor(),E.copy(ot).multiplyScalar(B).floor(),R=St;if(Y!==0&&(X=bd),tt.bindFramebuffer(O.FRAMEBUFFER,X)&&$&&tt.drawBuffers(U,X),tt.viewport(C),tt.scissor(E),tt.setScissorTest(R),ft){const Rt=lt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Rt.__webglTexture,Y)}else if(wt){const Rt=G;for(let zt=0;zt<U.textures.length;zt++){const Ht=lt.get(U.textures[zt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+zt,Ht.__webglTexture,Y,Rt)}}else if(U!==null&&Y!==0){const Rt=lt.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(U,G,Y,$,X,ft,wt,Pt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){tt.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const zt=U.textures[Pt],Ht=zt.format,Ft=zt.type;if(!et.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=U.width-$&&Y>=0&&Y<=U.height-X&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pt),O.readPixels(G,Y,$,X,Nt.convert(Ht),Nt.convert(Ft),ft))}finally{const zt=A!==null?lt.get(A).__webglFramebuffer:null;tt.bindFramebuffer(O.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(U,G,Y,$,X,ft,wt,Pt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(G>=0&&G<=U.width-$&&Y>=0&&Y<=U.height-X){tt.bindFramebuffer(O.FRAMEBUFFER,Rt);const zt=U.textures[Pt],Ht=zt.format,Ft=zt.type;if(!et.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ee),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pt),O.readPixels(G,Y,$,X,Nt.convert(Ht),Nt.convert(Ft),0);const ce=A!==null?lt.get(A).__webglFramebuffer:null;tt.bindFramebuffer(O.FRAMEBUFFER,ce);const ve=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cp(O,ve,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ee),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.deleteBuffer(ee),O.deleteSync(ve),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,G=null,Y=0){const $=Math.pow(2,-Y),X=Math.floor(U.image.width*$),ft=Math.floor(U.image.height*$),wt=G!==null?G.x:0,Pt=G!==null?G.y:0;_t.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,wt,Pt,X,ft),tt.unbindTexture()};const wd=O.createFramebuffer(),Ed=O.createFramebuffer();this.copyTextureToTexture=function(U,G,Y=null,$=null,X=0,ft=null){ft===null&&(X!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=X,X=0):ft=0);let wt,Pt,Rt,zt,Ht,Ft,ee,ce,ve;const pe=U.isCompressedTexture?U.mipmaps[ft]:U.image;if(Y!==null)wt=Y.max.x-Y.min.x,Pt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,zt=Y.min.x,Ht=Y.min.y,Ft=Y.isBox3?Y.min.z:0;else{const dn=Math.pow(2,-X);wt=Math.floor(pe.width*dn),Pt=Math.floor(pe.height*dn),U.isDataArrayTexture?Rt=pe.depth:U.isData3DTexture?Rt=Math.floor(pe.depth*dn):Rt=1,zt=0,Ht=0,Ft=0}$!==null?(ee=$.x,ce=$.y,ve=$.z):(ee=0,ce=0,ve=0);const he=Nt.convert(G.format),Ot=Nt.convert(G.type);let ge;G.isData3DTexture?(_t.setTexture3D(G,0),ge=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(_t.setTexture2DArray(G,0),ge=O.TEXTURE_2D_ARRAY):(_t.setTexture2D(G,0),ge=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const se=O.getParameter(O.UNPACK_ROW_LENGTH),sn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ts=O.getParameter(O.UNPACK_SKIP_PIXELS),rn=O.getParameter(O.UNPACK_SKIP_ROWS),er=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ft);const _e=U.isDataArrayTexture||U.isData3DTexture,fn=G.isDataArrayTexture||G.isData3DTexture;if(U.isDepthTexture){const dn=lt.get(U),qe=lt.get(G),Qe=lt.get(dn.__renderTarget),La=lt.get(qe.__renderTarget);tt.bindFramebuffer(O.READ_FRAMEBUFFER,Qe.__webglFramebuffer),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let Ui=0;Ui<Rt;Ui++)_e&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.get(U).__webglTexture,X,Ft+Ui),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.get(G).__webglTexture,ft,ve+Ui)),O.blitFramebuffer(zt,Ht,wt,Pt,ee,ce,wt,Pt,O.DEPTH_BUFFER_BIT,O.NEAREST);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||U.isRenderTargetTexture||lt.has(U)){const dn=lt.get(U),qe=lt.get(G);tt.bindFramebuffer(O.READ_FRAMEBUFFER,wd),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ed);for(let Qe=0;Qe<Rt;Qe++)_e?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,X,Ft+Qe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,X),fn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,ft,ve+Qe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,ft),X!==0?O.blitFramebuffer(zt,Ht,wt,Pt,ee,ce,wt,Pt,O.COLOR_BUFFER_BIT,O.NEAREST):fn?O.copyTexSubImage3D(ge,ft,ee,ce,ve+Qe,zt,Ht,wt,Pt):O.copyTexSubImage2D(ge,ft,ee,ce,zt,Ht,wt,Pt);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fn?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(ge,ft,ee,ce,ve,wt,Pt,Rt,he,Ot,pe.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(ge,ft,ee,ce,ve,wt,Pt,Rt,he,pe.data):O.texSubImage3D(ge,ft,ee,ce,ve,wt,Pt,Rt,he,Ot,pe):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,ee,ce,wt,Pt,he,Ot,pe.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,ee,ce,pe.width,pe.height,he,pe.data):O.texSubImage2D(O.TEXTURE_2D,ft,ee,ce,wt,Pt,he,Ot,pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,se),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,sn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ts),O.pixelStorei(O.UNPACK_SKIP_ROWS,rn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,er),ft===0&&G.generateMipmaps&&O.generateMipmap(ge),tt.unbindTexture()},this.initRenderTarget=function(U){lt.get(U).__webglFramebuffer===void 0&&_t.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?_t.setTextureCube(U,0):U.isData3DTexture?_t.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?_t.setTexture2DArray(U,0):_t.setTexture2D(U,0),tt.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,tt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}function Di(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function Je(s){return 1.94*(1-Math.cos(s*.089))-.048*s-1.55*Math.sin(Math.max(0,s-19)*.096)**2}const xc=Di(720),Bs=[-1,1].flatMap(s=>Array.from({length:13},(t,e)=>({side:s,index:e-4,s:(s<0?4:1)+(e-4)*8.8,width:7.4+xc()*.65,front:3.9+xc()*.75,door:xc()>.5?1.65:-1.65})));function wi(s,t=0,e=0,n=0,i=0){const r=new ai;return r.position.set(t,e,n),r.rotation.y=i,s.add(r),r}function gn(s,t,e,n){const i=-Math.atan(Je(e+.5)-Je(e-.5));return wi(s,Je(e)+t*n,0,-e,i-t*Math.PI/2)}const pa={};async function qv(){const s=new id;await Promise.all(["road","plaster","concrete","wood","tile","metal"].map(async t=>{const[e,n]=await Promise.all([".webp","-detail.png"].map(i=>s.loadAsync(`./maps/${t}${i}`)));e.colorSpace=Pe;for(const i of[e,n])i.wrapS=i.wrapT=qs,i.anisotropy=t==="road"?8:4;pa[t]={map:e,normalMap:n}}))}const Vs=new Map;function Et(s,t="",e=.76,n=0){const i=`${s}/${t}/${e}/${n}`;if(!Vs.has(i)){const r=new Pn({color:s,...pa[t],roughness:e,metalness:n});r.userData.surface=t,Vs.set(i,r)}return Vs.get(i)}function br(s,t=1){const e=`light/${s}/${t}`;if(!Vs.has(e)){const n=new Pn({color:2103572,emissive:s,emissiveIntensity:t});n.userData.surface="light",Vs.set(e,n)}return Vs.get(e)}const ud=new js,vc=new Map,Yv=new N(0,1,0);function hd(s,t,e,n,i,r,o,a,c,l,u,h){const f=new Kt(t,e);return f.position.set(n,i,r),f.scale.set(o,a,c),(l||u||h)&&f.rotation.set(l,u,h),s.add(f),f}function V(s,t,e,n,i,r,o,a,c=0,l=0,u=0){return hd(s,ud,t,e,n,i,r,o,a,c,l,u)}function qt(s,t,e,n,i,r,o,a,c=10,l=0,u=0,h=0){const f=Math.max(r,o,1e-5),d=Math.round(100*r/f),_=Math.round(100*o/f),y=`${d}/${_}/${c}`;return vc.has(y)||vc.set(y,new Ea(d/100,_/100,1,c)),hd(s,vc.get(y),t,e,n,i,f,a,f,l,u,h)}function Qt(s,t,e,n,i,r=7,o=i){const a=new N().fromArray(n).sub(new N().fromArray(e)),c=qt(s,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,o,i,a.length(),r);return c.quaternion.setFromUnitVectors(Yv,a.normalize()),c}const Ra=[],fd=[];function ma(s,t,e,n,i,r,o,a=.15){Ra.push({position:s.localToWorld(new N(t,e,n)),color:new Jt(i),intensity:r,range:o,radius:a})}function Ze(s,t,e,n,i,r,o=.6){const a=s.localToWorld(new N(t,e,n)),c=new N(1,0,0).transformDirection(s.matrixWorld);fd.push({position:a,axis:c,width:i,depth:r,opacity:o})}function kh(s){const t=new ai,e=new Map,n=new Map;s.updateMatrixWorld(!0),s.traverseVisible(i=>{if(!i.isMesh)return;const r=i.material,o=i.geometry;if(i.isInstancedMesh||Array.isArray(r)||!o.attributes.normal||r.transparent){const d=i.clone(!1);i.matrixWorld.decompose(d.position,d.quaternion,d.scale),t.add(d);return}const a=r.userData.surface,c=a!==void 0&&!r.vertexColors&&!r.alphaTest&&!r.map?.isCanvasTexture,l=c?`${a}:${r.side}`:r.id,u=Math.floor((i.matrixWorld.elements[14]+5)/15),h=`${l}/${u}`;if(!n.has(l)){const d=c?r.clone():r;c&&(d.color.set(16777215),d.vertexColors=!0,d.userData.packed=!0),n.set(l,d)}e.has(h)||e.set(h,{meshes:[],count:0,indices:0,material:n.get(l)});const f=e.get(h);f.meshes.push(i),f.count+=o.attributes.position.count,f.indices+=o.index?.count??o.attributes.position.count});for(const i of e.values())t.add($v(i));return t}function $v({meshes:s,count:t,indices:e,material:n}){const i=new ue,r=(v,x)=>{const g=new Me(new Float32Array(t*x),x);return i.setAttribute(v,g),g},o=r("position",3),a=r("normal",3),c=r("uv",2),l=n.vertexColors&&r("color",3),u=n.userData.packed,h=u&&r("surface",3),f=t<65536?new Uint16Array(e):new Uint32Array(e);let d=0,_=0;const y=new N,m=new Yt;for(const v of s){const{geometry:x,matrixWorld:g,material:S}=v,T=x.attributes,b=S.userData.surface==="light"?S.emissive:S.color;m.getNormalMatrix(g);const A=v.scale,w=x===ud&&S.userData.surface&&S.map,M=g.elements[12]+g.elements[14]*.376,C=g.elements[13]*.5;for(let R=0;R<T.position.count;++R){const I=d+R;if(y.fromBufferAttribute(T.position,R).applyMatrix4(g),o.setXYZ(I,y.x,y.y,y.z),y.fromBufferAttribute(T.normal,R).applyNormalMatrix(m),a.setXYZ(I,y.x,y.y,y.z),T.uv){const D=T.uv.getX(R),L=T.uv.getY(R);w?c.setXY(I,M+(D-.5)*(R<8?A.z:A.x)*.5,C+(L-.5)*(R>=8&&R<16?A.z:A.y)*.5):c.setXY(I,D,L)}u?(l.setXYZ(I,b.r,b.g,b.b),h.setXYZ(I,S.roughness,S.metalness,S.userData.surface==="light"?S.emissiveIntensity:0)):l&&T.color&&l.setXYZ(I,T.color.getX(R),T.color.getY(R),T.color.getZ(R))}const E=x.index?.count??T.position.count;for(let R=0;R<E;R++)f[_++]=d+(x.index?x.index.getX(R):R);d+=T.position.count}i.setIndex(new Me(f,1)),i.computeBoundingSphere();const p=new Kt(i,n);return p.castShadow=p.receiveShadow=!0,p}const ga=Sa.clamp,Po=Sa.damp,Zv=[[-1,-15,6.9,28.6,50.5],[1,-5,16,38,60]];function dd(s){const t=-ga(s.z,-51,12);s.z=-t;let e=ga(s.x-Je(t),-1.96,1.96);for(const[o,...a]of Zv)for(const c of a)Math.abs(t-c)<.58&&o*e>1.73&&(e=o*Math.min(o*e,1.73+.23*((t-c)/.58)**2));s.x=e+Je(t);const n=s.x-Je(23)-.66,i=1.13-Math.abs(n),r=2.16-Math.abs(t-23);i>0&&r>0&&(i<r&&n<0?s.x-=i:s.z+=Math.sign(23-t)*r)}class Kv{eye=new cn(65,1,.045,145);position=new N;velocity=new N;keys=new Set;stick=new st;pad=new st;run=!1;vy=0;airborne=!1;landDip=0;jumpHeld=!1;hook=null;GRAVITY=14;JUMP=5.2;EYE=1.56;phase=0;motion=0;constructor(t){this.eye.rotation.order="YXZ",this.home();const e=document.querySelector("#tips"),n=()=>e.classList.remove("visible"),i=c=>c.code.startsWith("Arrow")||c.code==="Space";window.addEventListener("keydown",c=>{c.altKey||c.ctrlKey||c.metaKey||(i(c)&&c.preventDefault(),this.keys.add(c.code),c.code==="KeyR"&&this.home(),c.code==="KeyH"?e.classList.toggle("visible"):n())}),window.addEventListener("keyup",c=>this.keys.delete(c.code));const r=(c,l)=>{this.yaw-=c,this.pitch=ga(this.pitch-l,-1.46,1.42)},o=new Map,a=document.querySelector("#pad");t.addEventListener("pointerdown",c=>{if(n(),c.button!==0)return;const l=c.pointerType!=="mouse"&&c.clientX<innerWidth*.45;o.set(c.pointerId,{moving:l,x:c.clientX,y:c.clientY}),t.setPointerCapture(c.pointerId),l&&(a.style.left=`${c.clientX}px`,a.style.top=`${c.clientY}px`,a.hidden=!1)}),t.addEventListener("pointermove",c=>{if(document.pointerLockElement===t){r(c.movementX*.0021,c.movementY*.0021);return}const l=o.get(c.pointerId);if(!l)return;const u=c.clientX-l.x,h=c.clientY-l.y;if(l.moving)this.stick.set(u/46,-h/46).clampLength(0,1),a.firstElementChild.style.transform=`translate(${this.stick.x*30}px,${-this.stick.y*30}px)`;else{const f=2.5/Math.max(480,innerHeight);r(u*f,h*f),l.x=c.clientX,l.y=c.clientY}}),t.addEventListener("lostpointercapture",c=>{o.get(c.pointerId)?.moving&&(this.stick.set(0,0),a.hidden=!0,a.firstElementChild.style.transform=""),o.delete(c.pointerId)}),t.addEventListener("dblclick",c=>{c.pointerType!=="touch"&&!document.pointerLockElement&&t.requestPointerLock?.()?.catch(()=>{})}),window.addEventListener("blur",()=>{this.keys.clear(),this.stick.set(0,0),o.clear(),a.hidden=!0})}home(){this.position.set(-.28,this.EYE,1.05),this.velocity.set(0,0,0),this.vy=0,this.airborne=!1,this.landDip=0,this.yaw=-.073,this.pitch=.084,this.motion=this.phase=0,this.eye.rotation.set(this.pitch,this.yaw,0),this.eye.position.copy(this.position)}jump(){return this.airborne?!1:(this.vy=this.JUMP,this.airborne=!0,!0)}update(t){const e=d=>Number(this.keys.has(d));this.yaw+=(e("ArrowLeft")-e("ArrowRight"))*t*1.37,this.pitch=ga(this.pitch+(e("ArrowUp")-e("ArrowDown"))*t,-1.46,1.42);const n=this.keys.has("Space");n&&!this.jumpHeld&&this.jump(),this.jumpHeld=n;const i=e("KeyD")-e("KeyA")+this.stick.x+this.pad.x,r=e("KeyW")-e("KeyS")+this.stick.y+this.pad.y,o=(e("ShiftLeft")||e("ShiftRight")||this.run?2.8:1.58)/Math.max(1,Math.hypot(i,r)),a=Math.cos(this.yaw),c=Math.sin(this.yaw),l=this.airborne?2.6:12;this.velocity.x=Po(this.velocity.x,(a*i-c*r)*o,l,t),this.velocity.z=Po(this.velocity.z,(-c*i-a*r)*o,l,t),this.airborne&&(this.vy-=this.GRAVITY*t,this.position.y+=this.vy*t),this.landDip=Po(this.landDip,0,9,t);const u=this.velocity.length();u>.003||this.airborne?(this.position.addScaledVector(this.velocity,t),dd(this.position)):this.velocity.setScalar(0),this.hook?.(t),this.airborne&&this.position.y<=this.EYE&&this.vy<=0&&(this.position.y=this.EYE,this.landDip=Math.min(1,-this.vy/9),this.vy=0,this.airborne=!1),this.phase+=t*Math.min(u*3.65,7.8),this.motion=Po(this.motion,Math.min(1,u*.65),10,t),this.motion<.002&&(this.motion=0);const h=Math.sin(this.phase)*this.motion,f=Math.cos(this.phase*2+.32)*this.motion;this.eye.position.copy(this.position),this.eye.position.x+=h*.025*a,this.eye.position.z-=h*.025*c,this.eye.position.y+=f*.022-this.landDip*.07,this.eye.rotation.set(this.pitch+f*.0024,this.yaw-h*.002,h*.0058),this.eye.updateMatrixWorld()}}const Jv=new sd(-1,1,1,-1,0,1);class jv extends ue{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const Qv=new jv;class ty{constructor(t){this._mesh=new Kt(Qv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}function ey(){const s=document.createElement("canvas");s.width=s.height=512;const t=s.getContext("2d");t.translate(256,256),t.fillStyle="#363a3b",t.fillRect(-256,-256,512,512),t.strokeStyle="#979487";for(let n=0;n<7;n++){const i=27+n*32;t.lineWidth=6;for(let r=0;r<8+n*5;r++)t.rotate(Math.PI*2/(8+n*5)),t.beginPath(),t.moveTo(i-9,-5),t.lineTo(i,6),t.lineTo(i+9,-5),t.stroke()}for(const n of[17,47,229,240,249])t.beginPath(),t.arc(0,0,n,0,Math.PI*2),t.stroke();for(const n of[-88,88])t.fillStyle="#191e1f",t.fillRect(n-11,-26,22,52);const e=new Qi(s);return e.colorSpace=Pe,e.anisotropy=8,new Pn({map:e,bumpMap:e,bumpScale:.004,metalness:.62,roughness:.42})}function ny(s){const t=Di(539),e=Et(7435891,"metal",.37,.62),n=Et(2697510,"concrete"),i=Et(6579040,"concrete",.62),r=[11184030,9670272,10066065,11183510,8750460].map(a=>Et(a,"concrete",.72));for(const a of[-1,1])for(let c=-52;c<125;c++){const l=c*.6,u=gn(s,a,l,2.2),h=Math.hypot(.6,Je(l+.3)-Je(l-.3));if(V(u,n,0,-.116,0,h+.008,.15,.35),V(u,i,0,-.057,.154,h-.004,.12,.039),V(u,i,0,-.055,-.154,h-.004,.13,.04),V(u,r[2],0,-.085,-.89,h+.006,.2,1.45),(c+a*2)%6===0){V(u,e,0,-.012,0,h-.01,.035,.026);for(const f of[-1,1])V(u,e,0,-.012,f*.123,h-.01,.035,.018);for(let f=-7;f<=7;f++)V(u,e,f*h/15,-.005,0,.012,.028,.236)}else{const f=r[Math.floor(t()*r.length)];V(u,f,0,-.033,0,h-.009,.075,.265);for(const d of[-1,1])V(u,n,d*(h/2-.023),.005,0,.031,.002,.066)}}const o=ey();for(const[a,c,l]of[[-6,.8,.28],[4.5,-.72,.31],[16.8,.53,.3],[31,-1.04,.3],[45,.66,.28],[57,-.44,.31]]){const u=gn(s,1,a,c);qt(u,n,0,-.012,0,l+.042,l+.042,.03,48),qt(u,e,0,-.008,0,l+.019,l+.019,.024,48),qt(u,o,0,-.005,0,l,l,.024,48)}V(s,Et(6710359,"concrete"),0,-.18,20,57,.25,42),V(s,Et(6842975,"concrete"),0,-.18,-40,57,.25,80);for(const a of[-31,74])V(s,r[2],0,.84,-a,35,1.7,.22),V(s,i,0,1.73,-a,35,.1,.3)}function iy(){const s=document.createElement("canvas");s.width=512,s.height=4096;const t=s.getContext("2d");t.fillStyle="white",t.fillRect(0,0,512,4096),t.scale(32,32);for(const{position:n,axis:i,width:r,depth:o,opacity:a}of fd){t.save(),t.translate(n.x+8,n.z+80),t.rotate(Math.atan2(i.z,i.x)),t.scale(r*.5,o*.5);const c=t.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,`rgba(0,0,0,${a})`),c.addColorStop(.52,`rgba(0,0,0,${a*.76})`),c.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(-1,-1,2,2),t.restore()}const e=new Qi(s);return e.flipY=!1,e}function sy(){const s=Di(342),t=Uint8Array.from({length:256*256},()=>s()*256),e=new Hs(t,256,256,ya);return e.wrapS=e.wrapT=qs,e.magFilter=e.minFilter=Oe,e.needsUpdate=!0,e}const ry=`
  varying vec3 point;
  varying float lateral;
  varying vec4 projection;
  uniform sampler2D mirror, stone, grain, rain, contact;
  uniform highp sampler3D indirectGrid, directGrid;
  uniform vec3 gridOrigin, gridSize;
  uniform vec4 src[LIGHTS];
  uniform vec3 hue[LIGHTS];
  uniform vec3 fog;
  uniform float density;
  float noise(vec2 p) { return texture2D(rain, p/256.).r; }
  float terrain(vec2 p) {
    return noise(p)*.49 + noise(2.27*p)*.24 + noise(p*5.72)*.13
      + noise(p*13.4)*.08 + noise(27.6*p)*.04 + noise(71.2*p)*.02;
  }
  void main(){
    vec2 p = point.xz;
    vec3 view = cameraPosition - point;
    float distanceToEye = length(view);
    vec3 V = view/distanceToEye;
    vec2 uv = vec2(p.x,-p.y)/5.;
    uv += vec2(noise(p*.95),noise(p*.61))*.032;
    vec3 base = texture2D(stone,uv).rgb;
    vec3 detail = texture2D(grain,uv).rgb;
    vec2 slope = detail.rg*2.-1.;
    float edge = smoothstep(1.54,2.07,abs(lateral));
    float gravel = texture2D(stone,uv*3.6).r;
    float h = terrain(p*vec2(1.25,1.63)+vec2(11.,23.)) + .18*(base.r-.1) + .1*(detail.b-.75);
    h -= .064*edge + .021*cos(lateral*6.1);
    float water = 1. - smoothstep(.403,.427,h);
    float wet = 1. - smoothstep(.385,.53,h);
    float wetGrain = noise(p*vec2(2.7,3.5)+vec2(5.,13.))*.55 + noise(p*vec2(8.9,7.7))*.45;
    float rough = mix(.78*detail.b,.23+.19*wetGrain,wet) * (1.-.92*water);
    vec2 ripple = vec2(noise(19.*p),noise(20.3*p))-.5;
    vec2 tilt = slope*(.12+rough*.31) + ripple*.057;
    vec2 normal = mix(tilt, ripple*(.007+.015*wetGrain), water);
    vec2 coord = projection.xy/projection.w*.5+.5;
    float blur = clamp(rough*7.1,0.,5.);
    coord += normal*vec2(.08,.27) / (1.+.045*distanceToEye);
    vec3 image = textureLod(mirror, coord, blur).rgb;
    float fresnel = .036+.91*pow(1.-max(V.y,0.),4.);
    float reflectivity = mix(.025,.48,wet)+.34*water;
    float ao = texture2D(contact,(p+vec2(8.,80.))/vec2(16.,128.)).r;
    ao *= (1.-edge*.41);
    vec3 probe = (point + vec3(0.,.16,0.) - gridOrigin)/gridSize;
    vec4 bounce = texture(indirectGrid,probe);
    vec3 illumination = vec3(.17,.335,.715)*(.13+.87*bounce.a)
      + bounce.rgb*.54 + texture(directGrid,probe).rgb*.20;
    vec3 color = base * (.96+.72*(gravel-.18)) * (1.-wet*.43) * illumination;
    vec3 gleam = vec3(0.);
    for (int i=0;i<LIGHTS;i++) {
      vec3 delta = src[i].xyz-point;
      float dist = length(delta);
      if (dist>17. || (src[i].y<1. && delta.z>0.)) continue;
      vec3 L = delta/dist;
      vec3 H = normalize(L+V);
      vec2 diff = H.xz + normal*.36;
      // Reflections on granular asphalt are wider along the viewing ray.
      vec2 tangent = normalize(V.xz+vec2(.00001));
      vec2 error = vec2(dot(diff,tangent),dot(diff,vec2(-tangent.y,tangent.x)));
      error /= vec2(.21,.035) * (.7+rough*1.8);
      float lobe = 1./(1.+dot(error,error));
      gleam += hue[i]*lobe*lobe * src[i].w / (dist*dist+.88) * (1.-dist/17.);
    }
    color += image * (fresnel+.039*water) * reflectivity + gleam*(.11+.89*wet)*(1.-.64*water);
    color *= ao;
    color = mix(fog,color,exp(-pow(distanceToEye*density,2.)));
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function oy(s,t,e){const n=[],i=[],r=[];for(let u=0;u<=432;u++){const h=u*.25-32;for(const d of[-2.044,2.044])n.push(Je(h)+d,0,-h),i.push(d,h);const f=u*2;u&&r.push(f-2,f-1,f,f,f-1,f+1)}const o=new ue;o.setAttribute("position",new ne(n,3)),o.setAttribute("uv",new ne(i,2)),o.setIndex(r);const a=Ra.filter(u=>u.intensity>9),c=new Mn({defines:{LIGHTS:a.length},uniforms:{...t.uniforms,mirror:{value:e.target.texture},mirrorClip:{value:e.clip},stone:{value:pa.road.map},grain:{value:pa.road.normalMap},rain:{value:sy()},fog:{value:s.fog.color},density:{value:s.fog.density},src:{value:a.map(u=>new fe(...u.position,u.intensity*(u.position.y<1?.62:1.15)))},hue:{value:a.map(u=>u.color)}},vertexShader:`
      varying vec3 point;
      varying float lateral;
      varying vec4 projection;
      uniform mat4 mirrorClip;
      void main(){
        point=position;
        lateral=uv.x;
        projection = mirrorClip*vec4(position,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:ry}),l=new Kt(o,c);e.excluded.push(l),s.add(l)}class ay{excluded=[];target=new ui(1,1,{type:vn,generateMipmaps:!0,minFilter:Hn});clip=new jt;camera=new cn;look=new N;orient=new Js;render(t,e,n){const i=this.camera;n.getWorldPosition(i.position),i.position.y*=-1,n.getWorldDirection(this.look),this.look.y*=-1,n.getWorldQuaternion(this.orient),i.up.set(0,1,0).applyQuaternion(this.orient),i.up.y*=-1,i.lookAt(this.look.add(i.position)),i.aspect=n.aspect,i.fov=n.fov+4,i.near=n.near,i.far=n.far,i.updateProjectionMatrix(),i.updateMatrixWorld(),this.clip.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);for(const r of this.excluded)r.visible=!1;t.setRenderTarget(this.target),t.render(e,i),t.setRenderTarget(null);for(const r of this.excluded)r.visible=!0}}const cy=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position = vec4(position.xy,0.,1.);
  }`;function Io(s,t){const e=Object.fromEntries(Object.entries(t).map(([n,i])=>[n,{value:i}]));return new Mn({vertexShader:cy,uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 uv0;
${s}`})}const ly=`
  uniform sampler2D frame, history, depth;
  uniform float weight;
  uniform vec2 texel, planes;
  float viewZ(vec2 p) {
    float d = texture2D(depth,p).r;
    return planes.x*planes.y / (planes.y-d*(planes.y-planes.x));
  }
  float occlusion(float center, vec2 offset) {
    float a = center - viewZ(uv0+offset);
    float b = center - viewZ(uv0-offset);
    float edge = min(abs(a),abs(b));
    float delta = max(0.,a+b-.0012*center);
    return clamp(delta / (.02+edge*2.),0.,1.) *
      (1.-smoothstep(.09,.42,max(abs(a),abs(b))));
  }
  void main(){
    vec3 sampleColor = texture2D(frame,uv0).rgb;
    float z = viewZ(uv0);
    if(z<23.) {
      vec2 stepSize = texel * clamp(60./z, 2., 17.);
      float ao = occlusion(z,stepSize*vec2(.21,.08)) + occlusion(z,stepSize*vec2(-.18,.39))
        + occlusion(z,stepSize*vec2(.68,-.29)) + occlusion(z,stepSize*vec2(.41,.89));
      sampleColor *= 1. - ao*.113*(1.-smoothstep(14.,23.,z));
    }
    vec3 old = texture2D(history,uv0).rgb;
    gl_FragColor = vec4(mix(old,sampleColor,weight),1.);
  }`,uy=`
  uniform sampler2D source;
  void main(){
    vec3 hdr = texture2D(source,uv0).rgb;
    float l = dot(hdr,vec3(.2126,.7152,.0722));
    gl_FragColor = vec4(min(hdr,vec3(8.))*smoothstep(.36,1.5,l),log2(clamp(l,.008,4.)));
  }`,hy=`
  uniform sampler2D old, pyramid;
  uniform float dt;
  void main() {
    float mean = exp2(textureLod(pyramid,vec2(.5),14.).a);
    float target = clamp(.90*pow(.078/mean,.38),.46,1.62);
    float prev = texture2D(old,vec2(.5)).r;
    float rate = target<prev ? 3.6 : 1.75;
    float ev = mix(prev,target,1.-exp(-dt*rate));
    gl_FragColor = vec4(ev,0.,0.,1.);
  }`,fy=`
  uniform sampler2D frame, bloom, exposure;
  uniform vec2 texel;
  uniform float time;
  float hash(vec2 p){
    return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
  }
  vec3 scatter(vec2 uv,float level){
    vec2 d = texel*exp2(level);
    return (textureLod(bloom, uv+d, level).rgb + textureLod(bloom, uv-d, level).rgb
      + textureLod(bloom, uv+d*vec2(-1.,1.), level).rgb
      + textureLod(bloom, uv+d*vec2(1.,-1.), level).rgb)*.25;
  }
  vec3 filmic(vec3 v) {
    // Soft roll-off and a small amount of highlight desaturation.
    v = max(vec3(0.), v);
    float peak = max(max(v.r,v.g),v.b);
    v = mix(v,vec3(peak),.115*smoothstep(1.3,6.,peak));
    return (v*(2.51*v+.03))/(v*(2.43*v+.59)+.14);
  }
  void main(){
    vec2 q = (uv0-.5)*2.;
    float r2 = dot(q,q);
    vec2 uv = .5+q*(.481+.009*r2);
    vec2 shift = .00044*q*r2;
    vec3 hdr = vec3(texture2D(frame,uv+shift).r,texture2D(frame,uv).g,texture2D(frame,uv-shift).b);
    vec3 mist = scatter(uv,1.)*.040 + scatter(uv,2.8)*.082 + scatter(uv,4.7)*.084;
    hdr = (hdr + mist) * texture2D(exposure,vec2(.5)).r;
    hdr *= 1. - r2*(.095+.03*r2);
    vec3 color = filmic(hdr);
    color = pow(max(color,vec3(0.)),vec3(.454545));
    color += vec3(.012,.019,.032)*pow(1.-clamp(color.g,0.,1.),4.);
    float grain = hash(gl_FragCoord.xy + mod(floor(time*24.),64.));
    color += (grain-.5)*.028;
    gl_FragColor = vec4(color,1.);
  }`,yc=[[0,0],[-.25,.25],[.25,-.25],[-.375,-.125],[.125,.375],[.375,.125],[-.125,-.375],[.0625,-.0625]],bs=(s={})=>new ui(1,1,{type:vn,depthBuffer:!1,...s});class dy{reflection=new ay;frame=bs({depthBuffer:!0,depthTexture:new nu(1,1)});history=[bs(),bs()];pyramid=bs({generateMipmaps:!0,minFilter:Hn});adaptation=[bs(),bs()];previous=new jt;texel=new st;samples=0;lastMove=0;first=!0;resolutionScale=1;reflectionScale=1;constructor(t,e){this.renderer=t,this.resolve=Io(ly,{frame:this.frame.texture,history:null,depth:this.frame.depthTexture,weight:1,texel:this.texel,planes:new st(e.near,e.far)}),this.meter=Io(uy,{source:null}),this.adapt=Io(hy,{old:null,pyramid:this.pyramid.texture,dt:1}),this.develop=Io(fy,{frame:null,bloom:this.pyramid.texture,exposure:null,time:0,texel:this.texel}),this.screen=new ty(this.develop)}resize(t,e,n){t.aspect=e/n,t.fov=t.aspect<1?78:67,t.updateProjectionMatrix();const i=Math.min(devicePixelRatio,Math.sqrt(22e5/(e*n)))*this.resolutionScale,r=Math.round(e*i),o=Math.round(n*i);this.renderer.setSize(r,o,!1),this.texel.set(1/r,1/o),this.frame.setSize(r,o),this.history.forEach(c=>c.setSize(r,o)),this.pyramid.setSize(Math.ceil(r*.5),Math.ceil(o*.5));const a=.58*this.reflectionScale;this.reflection.target.setSize(Math.max(1,Math.ceil(r*a)),Math.max(1,Math.ceil(o*a))),this.samples=0}draw(t,e){this.screen.material=t,this.renderer.setRenderTarget(e),this.screen.render(this.renderer)}render(t,e,n,i){if((!this.previous.equals(e.matrixWorld)||!this.samples)&&(this.previous.copy(e.matrixWorld),this.samples=0,this.lastMove=n),!(this.samples>=yc.length&&n-this.lastMove>3)){if(this.samples<yc.length){this.samples||this.reflection.render(this.renderer,t,e);const[r,o]=yc[this.samples++],{width:a,height:c}=this.frame;e.setViewOffset(a,c,r,o,a,c),this.renderer.setRenderTarget(this.frame),this.renderer.render(t,e),e.clearViewOffset(),this.resolve.uniforms.history.value=this.history[0].texture,this.resolve.uniforms.weight.value=1/this.samples,this.draw(this.resolve,this.history[1]),this.history.reverse(),this.meter.uniforms.source.value=this.history[0].texture,this.draw(this.meter,this.pyramid)}this.adapt.uniforms.old.value=this.adaptation[0].texture,this.adapt.uniforms.dt.value=this.first?5:i,this.first=!1,this.draw(this.adapt,this.adaptation[1]),this.adaptation.reverse(),this.develop.uniforms.exposure.value=this.adaptation[0].texture,this.develop.uniforms.frame.value=this.history[0].texture,this.develop.uniforms.time.value=n,this.draw(this.develop,null)}}}const Mc=.14,py=(s,t,e)=>Math.min(e,Math.max(t,s));function Hh(s,t){const e=Math.hypot(s,t);if(e<Mc)return[0,0];const n=Math.min(1,(e-Mc)/(1-Mc));return[s/e*n,t/e*n]}class my{constructor(t,e){this.walk=t,this.meter=e,this.buttons=[],this.announced=!1,window.addEventListener("gamepadconnected",()=>{if(document.body.classList.add("gp"),!this.announced){this.announced=!0;const n=document.querySelector("#tips");n.classList.add("visible"),setTimeout(()=>n.classList.remove("visible"),4200)}}),window.addEventListener("gamepaddisconnected",()=>{this.active()||document.body.classList.remove("gp")})}active(){const t=navigator.getGamepads?.()||[];for(const e of t)if(e?.connected)return e;return null}update(t){const e=this.active();if(!e){this.walk.pad.set(0,0),this.walk.run=!1,this.wire=!1;return}const n=e.axes,[i,r]=Hh(n[0]||0,n[1]||0);this.walk.pad.set(i,-r);const[o,a]=Hh(n[2]||0,n[3]||0),c=h=>h*h*Math.sign(h);this.walk.yaw-=c(o)*2.35*t,this.walk.pitch=py(this.walk.pitch-c(a)*1.65*t,-1.46,1.42),this.walk.run=!!(e.buttons[7]?.value>.25||e.buttons[7]?.pressed||e.buttons[10]?.pressed||e.buttons[5]?.pressed);const l=e.buttons.map(h=>!!h?.pressed),u=h=>l[h]&&!this.buttons[h];u(0)&&this.walk.jump(),u(3)&&this.walk.home(),u(9)&&document.querySelector("#tips").classList.toggle("visible"),u(11)&&this.meter?.toggle(),this.buttons=l,this.wire=!!(e.buttons[6]?.pressed||e.buttons[6]?.value>.3)}}class gy{constructor(t,e){this.renderer=t,this.renderer.info.autoReset=!1,this.dom=document.querySelector("#fps"),this.enabled=new URLSearchParams(location.search).get("fps")!=="0",this.frames=0,this.elapsed=0,this.windowStart=0,this.lastText="",this.canvas=document.createElement("canvas"),this.canvas.width=288,this.canvas.height=88,this.ctx=this.canvas.getContext("2d"),this.texture=new Qi(this.canvas),this.texture.colorSpace=Pe,this.quad=new Kt(new Pi(.16,.049),new jl({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1})),this.quad.position.set(0,-.142,-.45),this.quad.rotation.x=.38,this.quad.renderOrder=999,this.quad.visible=!1,e.add(this.quad)}toggle(){return this.enabled=!this.enabled,this.syncDom(),this.enabled}syncDom(){this.dom&&(this.dom.hidden=!this.enabled)}frame(t,e,n){this.frames++;const i=performance.now();if(this.windowStart||(this.windowStart=i),this.elapsed=(i-this.windowStart)/1e3,this.quad.visible=e&&this.enabled,this.dom&&(this.dom.hidden=!this.enabled||e),this.elapsed<.5){this.renderer.info.reset();return}const r=this.frames/this.elapsed,o=this.elapsed/this.frames*1e3,a=this.renderer.info.render.calls;this.frames=0,this.elapsed=0;const c=`${r.toFixed(0)} fps`,l=`${o.toFixed(1)}ms ${n} ${a}c`;if(this.dom&&this.enabled&&!e&&(this.dom.textContent=`${c} · ${l}`),!e||!this.enabled){this.renderer.info.reset();return}const u=c+l;if(u!==this.lastText){this.lastText=u;const{ctx:h,canvas:f}=this;h.clearRect(0,0,f.width,f.height),h.fillStyle="rgba(8,10,18,.72)",h.beginPath(),h.roundRect(0,0,f.width,f.height,14),h.fill(),h.fillStyle="#e8f0ff",h.font="700 34px ui-monospace,monospace",h.fillText(c,14,38),h.font="400 22px ui-monospace,monospace",h.fillStyle="#a8c4e8",h.fillText(l,14,70),this.texture.needsUpdate=!0}this.renderer.info.reset()}}function _y(s,t=!1){const e=Di(s),n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");i.lineCap="round";const r=(a,c,l,u,h)=>{const f=a+Math.cos(l)*u,d=c+Math.sin(l)*u;return i.strokeStyle="#423c2b",i.lineWidth=h,i.beginPath(),i.moveTo(a,c),i.lineTo(f,d),i.stroke(),[f,d]};for(let a=0;a<(t?29:35);a++){const c=e()*Math.PI*2,l=9+e()**1.65*113,u=256+Math.cos(c)*l,h=256+Math.sin(c)*l,f=c+(e()-.5)*.9,d=61+e()*100;r(u,h,f,d,t?3:2);const _=t?14:9;for(let y=1;y<=_;y++){const m=y/(_+1),p=u+Math.cos(f)*d*m,v=h+Math.sin(f)*d*m;if(t)for(let x=-3;x<=3;x++){const g=f+x*.27+(e()-.5)*.2;i.strokeStyle=["#344d32","#526744","#70815a","#263f30"][Math.floor(e()*4)],i.lineWidth=2.5+e(),i.beginPath(),i.moveTo(p,v),i.lineTo(p+Math.cos(g)*(21+e()*25),v+Math.sin(g)*(21+e()*25)),i.stroke()}else for(const x of[-1,1]){const g=f+x*(.65+e()*.6),S=Math.cos(g),T=Math.sin(g),b=13+e()*14;i.fillStyle=["#3d5436","#566c43","#778259","#324c35","#65784a"][Math.floor(e()*5)],i.beginPath(),i.ellipse(p+S*b*.65,v+T*b*.65,b,4+e()*4,g,0,Math.PI*2),i.fill()}}}const o=new Qi(n);return o.colorSpace=Pe,o.anisotropy=4,o}function xy(s){const t=Di(92174),e=Et(5851963,"wood",.95),n=Et(5326904,"wood",.95),i=Et(3419685,"",1),r=[Et(7951174,"tile",.88),Et(6842210,"concrete",.95),Et(5590339,"tile",.88),Et(8483682,"concrete",.95)],o=[Et(14137766),Et(11903651),Et(13352326)],a=[!1,!0].map((p,v)=>new Pn({map:_y(700+v*31,p),color:p?8884861:9608064,alphaTest:.365,side:_n,roughness:1})),c=new Pi(1,1),l=new ke,u={"-1":[-15,6.9,28.6,50.5,72.5],1:[-29,-5,16,38,60]};function h(p,v,x){if(!v.length)return;const g=new ic(c,a[x],v.length);v.forEach((S,T)=>{l.position.set(S.x,S.y,S.z),l.rotation.set(S.rx,S.ry,S.rz),l.scale.set(S.w,S.h,1),l.updateMatrix(),g.setMatrixAt(T,l.matrix)}),g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),p.add(g)}function f(p,v,x,g,S,T){const b=gn(s,p,v,x);b.scale.set(.85,1,v===12.9?.62:.56);const A=[],w=new N(T*.35,g*.61,.38),M=new N(0,0,0);Ze(b,0,.025,0,1.5,1.25,.48);const C=[M];for(let R=1;R<=6;R++){const I=w.clone().multiplyScalar(R/6);I.x+=Math.sin(R*1.24)*.11,I.z+=Math.cos(R*1.27)*.095,Qt(b,e,C[R-1].toArray(),I.toArray(),.196-R*.017,10,.183-R*.017),C.push(I)}for(let R=0;R<5;R++){const I=R*Math.PI*2/5+t()*.5;Qt(b,e,[0,.15,0],[Math.cos(I)*(.35+t()*.18),.025,Math.sin(I)*.32],.075,6,.015)}function E(R,I,D,L){const k=R.clone().lerp(I,.42).add(new N((t()-.5)*.34,(t()-.5)*.45,(t()-.5)*.37));if(Qt(b,L>1?e:n,R.toArray(),k.toArray(),D,6,D*.81),Qt(b,n,k.toArray(),I.toArray(),D*.83,6,D*.51),L===0){for(let z=0;z<5;z++)A.push({x:I.x+(t()-.5)*.9,y:I.y+(t()-.5)*.65,z:I.z+(t()-.5)*.85,rx:(t()-.5)*1.1,ry:t()*Math.PI,rz:(t()-.5)*1,w:(S?1.72:1.68)*(.7+t()*.8),h:(S?.91:1.52)*(.68+t()*.68)});return}const B=I.clone().sub(R);for(let z=0;z<(L===2?3:2);z++){const W=t()*Math.PI*2,J=I.clone().add(new N(B.x*.38+Math.cos(W)*(.36+t()*.55),(S?-.11:.21)+t()*.81,B.z*.38+Math.sin(W)*(.34+t()*.54)));E(z===2?k:I,J,D*.55,L-1)}}for(let R=0;R<10;R++){const I=R*2.4+t()*.6,D=C[Math.min(6,3+Math.floor(R*.45))],L=D.clone().add(new N(Math.cos(I)*(.72+t()*.96)+T*.3,(R<7?.8:1.55)+t()*.98,Math.sin(I)*(.52+t()*.84)+.24));E(D,L,.062+t()*.029,2)}h(b,A,S?1:0)}[[1,13.2,3.72,7.4,!1,-.8],[-1,.55,3.52,7.3,!0,.5],[-1,19,3.62,7.1,!1,.8],[1,30,3.72,6.8,!0,-.5],[-1,42,3.66,6.5,!1,-.5],[1,51,3.65,6.3,!1,.5],[-1,-10,3.7,5.8,!0,.3],[1,68,3.7,5.5,!0,-.3]].forEach(p=>f(...p));for(const p of Bs){if(p.s<-14||p.s>55)continue;const v=gn(s,p.side,p.s,2.68),x=[-3.45,-3.05,-2.61,-.87,-.48,-.05,.41,.85,2.65,3.09,3.49];for(const T of x){const b=T+(t()-.5)*.16;if(Math.abs(b-p.door)<1.15||p.index%2===0&&Math.abs(b+Math.sign(p.door)*2.2)<.65)continue;const A=p.s-p.side*b;if(p.side>0&&Math.abs(A-5.48)<1.15||p.side<0&&Math.abs(A-30.25)<1.2||u[String(p.side)].some(D=>Math.abs(A-D)<.8)||t()<.23)continue;const w=.3+t()*.15,M=.082+t()*.107,C=M*(1.12+t()*.8);Ze(v,b,.019,w,M*3,M*2.5,.42);const E=r[Math.floor(t()*r.length)];qt(v,E,b,.015+C/2,w,M,M*.68,C,10),qt(v,E,b,.015+C-.018,w,M*1.06,M*1.06,.045,10),qt(v,i,b,.017+C,w,M*.84,M*.84,.012,10);const R=[],I=.16+t()**1.9*.76;for(let D=0;D<9;D++){const L=t()*Math.PI*2,k=t()*M;Qt(v,n,[b,C,w],[b+Math.cos(L)*k,.015+C+I*.6,w+Math.sin(L)*k],.004,4,.002),R.push({x:b+Math.cos(L)*k,y:.015+C+I*(.45+t()*.25),z:w+Math.sin(L)*k,rx:(t()-.5)*.5,ry:t()*Math.PI,rz:(t()-.5)*.4,w:M*(2.1+t()),h:I*(1.1+t()*.35)})}if(h(v,R,0),t()<.33){const D=o[Math.floor(t()*o.length)];for(let L=0;L<3;L++){const k=t()*Math.PI*2,B=t()*M*.7,z=new Kt(new au(.018+t()*.01,0),D);z.position.set(b+Math.cos(k)*B,.015+C+I*(.75+t()*.2),w+Math.sin(k)*B),v.add(z)}}}const g=[],S=-Math.sign(p.door);for(let T=0;T<92;T++){const b=S*(1.1+t()*3),A=1.15+.46*Math.sin(p.s+b*2.4)+.15*b*S;g.push({x:b,y:.2+t()*A,z:-.2-t()*.52,rx:t()-.5,ry:t()*3,rz:t()*3,w:.7+t()*.76,h:.58+t()*.75})}p.index%3!==1&&h(v,g,0)}const d=new Pi(1,1),_=Et(6445379,"",.95),y=new ic(d,_,400);for(let p=0;p<400;p++){const v=-12+t()*64,x=t()<.5?-1:1;l.position.set(Je(v)+x*(2.4+t()*.22),.019+t()*.002,-v),l.rotation.set(-Math.PI/2,0,t()*Math.PI*2),l.scale.set(.025+t()*.035,.05+t()*.045,1),l.updateMatrix(),y.setMatrixAt(p,l.matrix)}y.receiveShadow=!0,y.computeBoundingSphere(),s.add(y);const m=new ic(d,Et(5266748,"",1),150);for(let p=0;p<150;p++){const v=-12+t()*64,x=t()<.5?-1:1;l.position.set(Je(v)+x*(2.58+t()*.08),.018,-v),l.rotation.set(-Math.PI/2,0,t()*Math.PI*2),l.scale.set(.035+t()*.08,.035+t()*.12,1),l.updateMatrix(),m.setMatrixAt(p,l.matrix)}m.receiveShadow=!0,m.computeBoundingSphere(),s.add(m)}function vy(){return{plasterA:Et(14472646,"plaster",.86),plasterB:Et(13024681,"plaster",.88),mortar:Et(11774876,"plaster",.92),sand:Et(12562071,"concrete",.9),woodWall:Et(8150852,"wood",.82),woodDark:Et(4864557,"wood",.8),cedar:Et(11111010,"wood",.85),tileGray:Et(7764864,"tile",.68),tileBlue:Et(5991030,"tile",.62),tileBrown:Et(7430223,"tile",.7),tileDark:Et(5198938,"tile",.6),concrete:Et(12828082,"concrete",.92),concreteD:Et(9736070,"concrete",.94),metalWhite:Et(13816009,"metal",.5,.3),metalDark:Et(5790559,"metal",.46,.5),metalBrown:Et(7626828,"metal",.52,.35),alum:Et(10396840,"metal",.38,.6),paint:Et(6056534,"metal",.5,.2),glass:Et(2239024,"",.07,.55),grime:Et(8222831,"",.95),lampWarm:br(16761466,2.05)}}let Sc=null;function yi(s,t=128){const e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d");s(n,t);const i=new Qi(e);return i.colorSpace=Pe,i.anisotropy=4,i}function Gi(s,t){return new Pn({color:329226,map:s,emissive:16777215,emissiveMap:s,emissiveIntensity:t,roughness:.42,metalness:.1})}function Vh(s,t,e,n){for(let i=0;i<9;i++){const r=s.createLinearGradient(i/9*t,0,(i+1)/9*t,0);r.addColorStop(0,e),r.addColorStop(.45,n),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(i/9*t,0,t/9+1,t)}}function Ul(){if(Sc)return Sc;const s=[],t=Di(527);s.push(Gi(yi((e,n)=>{e.fillStyle="#b86a28",e.fillRect(0,0,n,n),Vh(e,n,"#9c5a22","#f0ae62");const i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,"rgba(255,230,180,.55)"),i.addColorStop(.6,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,.45)"),e.fillStyle=i,e.fillRect(0,0,n,n)}),2.4)),s.push(Gi(yi((e,n)=>{e.fillStyle="#a85f24",e.fillRect(0,0,n,n),Vh(e,n,"#8d5020","#e2a158");const i=e.createRadialGradient(n*.72,n*.3,2,n*.72,n*.3,n*.5);i.addColorStop(0,"rgba(255,240,205,.95)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,n,n),e.fillStyle="rgba(20,12,8,.72)",e.beginPath(),e.ellipse(n*.34,n*.92,n*.16,n*.3,0,0,7),e.fill(),e.beginPath(),e.ellipse(n*.34,n*.6,n*.08,n*.09,0,0,7),e.fill()}),2.6)),s.push(Gi(yi((e,n)=>{const i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,"#ffe2b0"),i.addColorStop(.65,"#e8c186"),i.addColorStop(1,"#b98b52"),e.fillStyle=i,e.fillRect(0,0,n,n),e.fillStyle="rgba(60,38,20,.55)";for(let r=1;r<4;r++)e.fillRect(Math.round(r/4*n)-1,0,3,n);for(let r=1;r<6;r++)e.fillRect(0,Math.round(r/6*n)-1,n,3);e.fillStyle="rgba(30,18,10,.5)",e.beginPath(),e.ellipse(n*.6,n*.78,n*.2,n*.22,0,0,7),e.fill()}),2.2)),s.push(Gi(yi((e,n)=>{const i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,"#d8d2c0"),i.addColorStop(.5,"#efe6cb"),i.addColorStop(1,"#a89c84"),e.fillStyle=i,e.fillRect(0,0,n,n);for(let r=0;r<300;r++)e.fillStyle=`rgba(255,255,240,${.03+t()*.07})`,e.fillRect(t()*n,t()*n,3,3)}),1.9)),s.push(Gi(yi((e,n)=>{e.fillStyle="#6a4a28",e.fillRect(0,0,n,n);const i=e.createRadialGradient(n*.5,n*.12,2,n*.5,n*.2,n*.8);i.addColorStop(0,"#fff3cf"),i.addColorStop(.35,"#d9a35f"),i.addColorStop(1,"#4a3118"),e.fillStyle=i,e.fillRect(0,0,n,n),e.fillStyle="rgba(16,10,6,.8)",e.fillRect(0,n*.74,n,n*.26),e.fillStyle="rgba(16,10,6,.6)",e.fillRect(n*.05,n*.46,n*.26,n*.3)}),2.5)),s.push(Gi(yi((e,n)=>{e.fillStyle="#20160e",e.fillRect(0,0,n,n);const i=e.createLinearGradient(n*.4,0,n*.6,0);i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(.5,"#e9b36a"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(n*.38,0,n*.24,n),e.fillStyle="rgba(0,0,0,.5)",e.fillRect(0,n*.88,n,n*.12)}),1.6)),s.push(Gi(yi((e,n)=>{const i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,"#c79455"),i.addColorStop(.52,"#edc27f"),i.addColorStop(1,"#745238"),e.fillStyle=i,e.fillRect(0,0,n,n);for(let r=0;r<18;r++){const o=(r+.5)*n/18;e.fillStyle=r%2?"rgba(255,238,196,.16)":"rgba(45,28,18,.13)",e.fillRect(o-2,0,4,n)}e.fillStyle="rgba(24,15,10,.26)",e.fillRect(0,n*.76,n,n*.24)}),1.25));for(const e of s)e.emissiveIntensity*=.61;return Sc=s,s}function yy(s,t,e,n){const i=n.period,r=n.bump,o=n.lip,a=Math.max(4,Math.round(Math.max(s,t)/i*n.cpp)),c=Math.max(2,Math.round(e/n.rowStep)),l=[],u=[];for(let x=0;x<c;x++){const g=x*e/c,S=(x+1)*e/c;l.push(g),u.push(o),l.push(Math.max(g+.001,S-.013)),u.push(0)}l.push(e),u.push(o*.6);const h=l.length,f=a+1,d=new Float32Array(f*h*3),_=new Float32Array(f*h*2);let y=0,m=0;for(let x=0;x<h;x++){const g=l[x]/e,S=(s+(t-s)*g)*.5;for(let T=0;T<f;T++){const A=(T/a*2-1)*S,w=.5+.5*Math.cos(A/i*Math.PI*2),M=u[x]+r*Math.pow(w,1.5);d[y++]=A,d[y++]=M,d[y++]=l[x],_[m++]=A*.5,_[m++]=l[x]*.5}}const p=[];for(let x=0;x<h-1;x++)for(let g=0;g<f-1;g++){const S=x*f+g,T=S+1,b=S+f,A=b+1;p.push(S,b,T,T,b,A)}const v=new ue;return v.setAttribute("position",new Me(d,3)),v.setAttribute("uv",new Me(_,2)),v.setIndex(p),v.computeVertexNormals(),v}function xi(s,t,e,n,i,r,o,a){const c=wi(s,a.x||0,a.y,a.z,a.rotY||0);e.side=_n;const l=new Kt(yy(n,i,r,a.detail),e);if(l.rotation.x=-o,c.add(l),V(c,t.woodDark,0,-.055,.03,n+.03,.13,.06),a.soffit){const u=Math.min(r*Math.cos(o),a.soffit);V(c,a.soffitMat||t.woodDark,0,-.03+u*.5*Math.tan(o),u*.5-.02,n,.025,u,-o)}if(a.rafters){const u=Math.max(3,Math.round(n/.46));for(let h=0;h<=u;h++){const f=-n/2+h*n/u;V(c,t.woodDark,f,-.075+.21*Math.tan(o),.21,.052,.085,.46,-o)}}if(a.dripTiles){const u=Math.max(4,Math.round(n/a.detail.period));for(let h=0;h<u;h++){const f=-n/2+a.detail.period*(h+.5);qt(c,e,f,a.detail.bump*.55,-.015,.058,.058,.075,7,Math.PI/2)}}return c}function bc(s,t,e,n){const i=n.mat,r=n.pitch,o=n.w,a=n.d,c=n.zc,l=n.eaveY,u=a*.5,h=u*Math.tan(r),f=u/Math.cos(r),d=n.detail,_=l+h;if(n.type==="hip"){const y=Math.max(.6,o-2*u);xi(s,t,i,o,y,f,r,{y:l,z:c+u,rotY:Math.PI,detail:d,soffit:n.ov,rafters:n.rafters,dripTiles:n.dripTiles,soffitMat:n.soffitMat}),xi(s,t,i,o,y,f,r,{y:l,z:c-u,rotY:0,detail:d,soffit:.3});const m=Math.min(f,o*.5/Math.cos(r));xi(s,t,i,a,0,m,r,{x:-o*.5,y:l,z:c,rotY:Math.PI/2,detail:d,soffit:.3}),xi(s,t,i,a,0,m,r,{x:o*.5,y:l,z:c,rotY:-Math.PI/2,detail:d,soffit:.3}),V(s,i,0,_+.07,c,y+.12,.17,.3),Qt(s,i,[-y/2-.06,_+.19,c],[y/2+.06,_+.19,c],.085,7);for(const p of[-1,1]){for(const v of[-1,1])Qt(s,i,[p*(y/2),_+.12,c],[p*(o/2),l+.06,c+v*u],.075,6);V(s,i,p*(y/2+.04),_+.26,c,.16,.24,.26)}}else if(n.type==="gableZ"){const y=o*.5,m=y*Math.tan(r),p=y/Math.cos(r);xi(s,t,i,a,1e-4+a,p,r,{x:-y,y:l,z:c,rotY:Math.PI/2,detail:d,soffit:n.ov,rafters:n.rafters,dripTiles:n.dripTiles,soffitMat:n.soffitMat}),xi(s,t,i,a,a,p,r,{x:y,y:l,z:c,rotY:-Math.PI/2,detail:d,soffit:n.ov,rafters:n.rafters,dripTiles:n.dripTiles,soffitMat:n.soffitMat});const v=l+m;V(s,i,0,v+.07,c,.3,.17,a+.12),Qt(s,i,[0,v+.19,c-a/2-.06],[0,v+.19,c+a/2+.06],.085,7),V(s,i,0,v+.3,c+a/2+.02,.2,.3,.2);for(const x of[-1,1]){Gh(s,n.gableMat||t.plasterB,y,m,0,l,c+x*(a*.5-.04));for(const g of[-1,1])Qt(s,t.woodDark,[g*y,l+.02,c+x*(a/2+.05)],[0,v+.04,c+x*(a/2+.05)],.065,5)}}else{xi(s,t,i,o,o,f,r,{y:l,z:c+u,rotY:Math.PI,detail:d,soffit:n.ov,rafters:n.rafters,dripTiles:n.dripTiles,soffitMat:n.soffitMat}),xi(s,t,i,o,o,f,r,{y:l,z:c-u,rotY:0,detail:d,soffit:.3}),V(s,i,0,_+.07,c,o+.12,.17,.32),Qt(s,i,[-o/2-.06,_+.19,c],[o/2+.06,_+.19,c],.085,7);for(const y of[-1,1]){V(s,i,y*(o/2+.05),_+.26,c,.17,.26,.28),Gh(s,n.gableMat||t.plasterB,u,h,y*(o*.5-.07),l,c,Math.PI/2*y);for(const m of[-1,1])Qt(s,t.woodDark,[y*(o/2+.02),l+.02,c+m*(u+.04)],[y*(o/2+.02),_+.04,c],.06,5)}}return _}function Gh(s,t,e,n,i,r,o,a=0){const c=new ue,l=new Float32Array([-e,0,0,e,0,0,0,n,0,-e,0,0,0,n,0,e,0,0]),u=new Float32Array([-e*.5,0,e*.5,0,0,n*.5,-e*.5,0,0,n*.5,e*.5,0]);c.setAttribute("position",new Me(l,3)),c.setAttribute("uv",new Me(u,2)),c.computeVertexNormals();const h=new Kt(c,t);return h.position.set(i,r,o),h.rotation.y=a,s.add(h),h}function Do(s,t,e,n,i,r,o,a){const c=a.frameMat||t.alum,l=.055,u=wi(s,e,n,i),h=a.lit>=0?Ul()[a.lit]:t.glass;if(V(u,h,0,0,0,r-.05,o-.05,.02),V(u,a.reveal||t.concreteD,0,o/2+.08,.035,r+.2,.1,.11),V(u,c,0,o/2-l/2,.05,r,l,.1),V(u,c,0,-o/2+l/2,.05,r,l,.1),V(u,c,-r/2+l/2,0,.05,l,o,.1),V(u,c,r/2-l/2,0,.05,l,o,.1),a.mullion!==!1&&V(u,c,0,0,.032,.04,o-.07,.05),a.cross&&V(u,c,0,0,.032,r-.07,.035,.05),V(u,a.sillMat||t.concreteD,0,-o/2-.055,.075,r+.2,.07,.17),a.grille){const f=Math.max(3,Math.round(r/.17));V(u,t.alum,0,o/2-.02,.14,r+.04,.035,.035),V(u,t.alum,0,-o/2+.02,.14,r+.04,.035,.035);for(let d=0;d<=f;d++)V(u,t.alum,-r/2+d*r/f,0,.14,.022,o-.03,.022)}if(a.shutter==="box"){const f=(a.shutterSide||1)*(r/2+.17);V(u,t.woodDark,f,0,.085,.34,o+.1,.12),V(u,a.amadoMat||t.metalBrown,-(a.shutterSide||1)*(r*.26),0,.09,r*.48,o-.02,.035)}else if(a.shutter==="roll")V(u,t.metalWhite,0,o/2+.2,.09,r+.18,.26,.2),a.rollDown&&V(u,t.metalWhite,0,o/2-o*a.rollDown*.5+.02,.105,r+.06,o*a.rollDown,.03);else if(a.shutter==="ita")for(const f of[-1,1])V(u,t.woodWall,f*(r/2+.17),0,.09,.3,o+.06,.04);return u}function My(s,t,e,n,i,r){V(s,t.concrete,e,n+r/2-.025,i,r,.05,.11),V(s,t.concrete,e,n-r/2+.025,i,r,.05,.11),V(s,t.concrete,e-r/2+.025,n,i,.05,r,.11),V(s,t.concrete,e+r/2-.025,n,i,.05,r,.11),V(s,t.concrete,e,n,i,r,.045,.11),V(s,t.concrete,e,n,i,.045,r,.11)}function Wh(s,t,e,n,i,r,o,a){const c=i-n,l=(n+i)/2;if(!(c<=.05)){if(V(s,t.concrete,l,r/2,0,c,r,.13),V(s,t.concreteD,l,r+.025,.005,c+.05,.05,.17),V(s,t.grime,l,.09,.068,c,.18,.004),o){const u=Math.max(1,Math.round(r/.2));for(let h=1;h<u;h++)V(s,t.concreteD,l,h*r/u,.066,c,.018,.006);for(let h=1;h*.4<c;h++)V(s,t.concreteD,n+h*.4,r/2,.066,.016,r,.006)}if(a&&c>1.2&&r>.5){const u=Math.min(3,Math.floor(c/.6));for(let h=0;h<u;h++)My(s,t,l+(h-(u-1)/2)*.42,r-.21,0,.37)}Ze(s,l,0,0,c,.5,.5)}}function Xh(s,t,e,n,i,r,o,a){const c=i-n;if(c<=.1)return;V(s,t.woodDark,(n+i)/2,r+o+.03,0,c,.07,.07),V(s,t.woodDark,(n+i)/2,r+o*.45,-.045,c,.06,.04);const u=Math.max(2,Math.floor(c/(a?.116:.2)));for(let h=0;h<u;h++){const f=n+(h+.5)*(c/u),d=.2+.8*(h*7919%13)/13;V(s,d>.72?t.woodDark:t.cedar,f,r+o/2,0,c/u*.78,o,.022)}for(let h=0;h<=Math.floor(c/1.9);h++)V(s,t.woodDark,Math.min(i-.04,n+h*1.9+.04),r+o/2+.03,.02,.085,o+.1,.075)}function qh(s,t,e,n,i,r){const o=n-e,a=(e+n)/2,c=Math.max(2,Math.round(r/.17));for(let l=0;l<c;l++)V(s,t.alum,a,i+.05+(l+.5)*((r-.05)/c),0,o,.085,.025,.12);for(let l=0;l<=Math.floor(o/1.8);l++)V(s,t.alum,Math.min(n-.03,e+l*1.8+.03),i+r/2,0,.055,r,.055)}function Yh(s,t,e,n,i){const r=i===0?t.concrete:i===1?t.tileBrown:t.mortar;return V(s,r,e,n/2,0,.26,n,.26),V(s,t.concreteD,e,n+.03,0,.32,.06,.32),V(s,t.grime,e,.1,.132,.26,.2,.004),r}function Sy(s){const t=12+2*s.index+(s.side>0?1:0),e=yi((n,i)=>{n.fillStyle="#1b525c",n.fillRect(0,0,i,i),n.strokeStyle="#d8ddd2",n.lineWidth=4,n.strokeRect(6,8,i-12,i-16),n.scale(1,1.55),n.textAlign="center",n.fillStyle="#f6f1d8",n.font='bold 39px "Yu Gothic", sans-serif',n.fillText("朝日町 二丁目",128,55),n.font="bold 82px sans-serif",n.fillText(`8-${t}`,128,139)},256);return new Pn({map:e,roughness:.47})}let wr=0;function by(s,t,e){const n=(e.index+7)*131+(e.side>0?61:0),i=Di(n),r=(B,z)=>B+(z-B)*i(),o=B=>B[Math.floor(i()*B.length)%B.length],a=B=>i()<B,c=e.s>-13&&e.s<53,l=e.s>-22&&e.s<62,u=gn(s,e.side,e.s,2.68),h=e.door,f=Math.sign(h)||1,d=e.index%3===0?a(.6)?"trad":"showa":e.index%3===1?a(.55)?"showa":"modern":o(["trad","showa","modern"]),_=d==="trad"?r(.72,.95):r(.42,.62),y=d==="trad"?r(.34,.42):r(.26,.36),m=2.68-e.front,p=Math.max(4.9,Math.min(e.width-r(.75,1.65),e.width-.14-2*_)),v=r(6.1,7.6),x=m-v/2,g=r(2.78,3.05),S=r(2.5,3.07),T=g+S+r(.12,.36),b=r(.26,.42),A=d==="trad"?t.woodWall:o(d==="showa"?[t.mortar,t.plasterB,t.sand]:[t.plasterA,t.sand]),w=d==="trad"?o([t.plasterA,t.mortar]):d==="showa"?o([t.plasterA,t.plasterB,t.mortar]):A,M=o(d==="trad"?[t.tileGray,t.tileDark,t.tileBlue]:[t.tileBlue,t.tileBrown,t.tileGray]),C=d==="trad"?t.woodDark:o([t.metalBrown,t.metalDark,t.metalWhite]);if(V(u,t.concreteD,0,b/2,x,p+.12,b,v+.12),V(u,t.grime,0,b+.07,m+.068,p,.14,.004),V(u,A,0,b+g/2,x,p,g,v),V(u,w,0,b+(g+T)/2,x,p+.07,T-g,v+.07),V(u,t.woodDark,0,b+T-.054,x,p+_*1.89,.12,v+_*1.89),V(u,C,0,b+g+.02,x,p+.14,.15,v+.14),d!=="modern")for(const B of[-1,1])V(u,C,B*(p/2),b+g/2,m,.07,g,.07),V(u,C,B*(p/2+.035),b+g+S/2,m+.035,.07,S,.07);if(d==="trad"&&c)for(let B=1;B*.21<g-.1;B++)V(u,t.woodDark,0,b+B*.21,m+.015,p,.016,.03);const E=d==="trad"?a(.45)?"gableZ":"gableX":a(.5)?"hip":a(.6)?"gableX":"gableZ",R=c?{period:.305,rowStep:.33,bump:.035,lip:.028,cpp:2}:l?{period:.305,rowStep:.6,bump:.032,lip:.025,cpp:2}:{period:.61,rowStep:.95,bump:.03,lip:.02,cpp:1};if(bc(u,t,i,{type:E,mat:M,pitch:y,w:p+2*_,d:v+2*_,zc:x,eaveY:b+T,detail:R,ov:_,rafters:c&&d==="trad",dripTiles:c,gableMat:w,soffitMat:d==="trad"?t.woodDark:t.plasterA}),a(.55)){const B=r(1.5,2.3),z=r(2,3),W=-f*(p/2-B/2),J=x-v/2+z/2+r(.1,1);V(u,A,W,b+1.15,J,B,2.3,z),bc(u,t,i,{type:"gableX",mat:M,pitch:.2,w:B+.4,d:z+.4,zc:J,eaveY:b+2.3,detail:{period:c?.305:.61,rowStep:.62,bump:.03,lip:.022,cpp:c?2:1},ov:.25,gableMat:A})}const I=[0,1,2,3,4,5],D=m+.104;let L=null;{const B=r(1.7,2.5),z=r(1.35,1.6),W=-f*r(.9,Math.max(1,p/2-B/2-.25)),J=e.index===0?e.side<0?2:0:a(.62)?o(I):-1;Do(u,t,W,b+r(1,1.15)+z/2,D,B,z,{lit:J,grille:d!=="trad"&&a(.45),shutter:d==="trad"?"box":a(.4)?"roll":"",rollDown:r(.15,.55),cross:d==="trad",frameMat:d==="trad"?t.woodDark:t.alum,sillMat:d==="trad"?t.woodDark:t.concreteD,shutterSide:f}),J>=0&&(L=[W,b+1.7,D,B*z])}if(a(.8)){const B=r(.6,.95),z=r(.55,.8),W=f*r(.16,.37);Do(u,t,W,b+r(1.75,2),D,B,z,{lit:a(.45)?3:-1,grille:a(.6),mullion:a(.5),frameMat:t.alum,shutter:""})}const k=d!=="trad"&&a(.75);{const B=k?r(1.9,2.6):r(1.2,1.8),z=r(1.5,1.75),W=r(-.5,.5)*(p*.18),J=a(.68)?o(I):-1;Do(u,t,W,b+g+r(.75,.95)+z/2,D,B,z,{lit:J,shutter:d==="trad"?"box":a(.35)?"roll":"",rollDown:r(.1,.4),cross:d==="trad",frameMat:d==="trad"?t.woodDark:t.alum,shutterSide:-f});const ot=B*z;if(J>=0&&(!L||ot>L[3])&&(L=[W,b+g+1.6,D,ot]),a(.7)){const St=f*r(2.1,Math.max(2.2,p/2-.6));Do(u,t,St,b+g+r(1.3,1.6),D,r(.7,1.05),r(.9,1.2),{lit:a(.4)?o(I):-1,frameMat:t.alum,shutter:d==="trad"&&a(.5)?"ita":""})}if(k){const St=b+g+r(.55,.72),Tt=r(.85,1.1),yt=B+r(.5,1.1);V(u,t.concrete,W,St,m+Tt/2,yt,.11,Tt),V(u,t.concreteD,W,St-.09,m+Tt/2,yt-.1,.08,Tt-.1);const Z=r(1,1.15),j=a(.5);for(const ct of[-1,1])V(u,t.alum,W+ct*yt/2,St+Z/2,m+Tt-.04,.06,Z,.06);if(V(u,t.alum,W,St+Z,m+Tt-.04,yt,.07,.09,0,0,0),j){if(V(u,o([t.alum,t.metalWhite,t.metalDark]),W,St+Z/2,m+Tt-.04,yt-.1,Z-.08,.035),c)for(let ct=1;ct<4;ct++)V(u,t.metalDark,W,St+ct*Z/4,m+Tt-.021,yt-.1,.02,.006)}else{const ct=Math.round((yt-.1)/.12);for(let pt=0;pt<ct;pt++)V(u,t.alum,W-yt/2+.05+(pt+.5)*((yt-.1)/ct),St+Z/2,m+Tt-.04,.022,Z-.08,.022)}for(const ct of[-1,1])V(u,t.metalDark,W+ct*yt*.3,b+g+S-.25,m+Tt-.25,.04,.3,.04);Qt(u,t.alum,[W-yt*.38,b+g+S-.4,m+Tt-.25],[W+yt*.38,b+g+S-.4,m+Tt-.25],.022,6),Ze(u,W,0,m+Tt/2,yt,Tt+.4,.35)}}L&&c&&wr<44&&(ma(u,L[0],L[1],L[2]+.3,16756828,3,3,0),wr++);{const B=h,z=d==="trad"?1.42:1,W=2,J=d==="trad"?.4:.32,ot=m+J-.055;V(u,t.woodDark,B,b+W/2,m+.02,z+.06,W,.04);for(const pt of[-1,1])V(u,d==="trad"?t.woodDark:C,B+pt*(z/2+.12),b+(W+.22)/2,m+J/2,.24,W+.22,J);V(u,d==="trad"?t.woodDark:C,B,b+W+.11,m+J/2,z+.48,.24,J);const St=d==="trad"?t.woodDark:o([t.metalBrown,t.paint]);if(d==="trad"){for(const pt of[-1,1]){const Mt=B+pt*z*.25,Bt=ot+(pt>0?.035:0);V(u,St,Mt,b+W/2,Bt,z*.5,W,.045),V(u,t.cedar,Mt,b+.43,Bt+.028,z*.36,.68,.018),V(u,Ul()[6],Mt,b+1.42,Bt+.028,z*.33,.82,.018),V(u,t.woodDark,Mt,b+.91,Bt+.044,z*.42,.07,.024),V(u,t.woodDark,Mt,b+1.86,Bt+.044,z*.42,.07,.024);for(const te of[-.11,.11])V(u,t.woodDark,Mt+te,b+1.42,Bt+.045,.032,.84,.024)}V(u,t.woodDark,B,b+W+.02,ot+.02,z+.16,.1,.09)}else{V(u,St,B,b+W/2,ot,z,W,.06);for(const pt of[.58,1.08,1.58])V(u,t.metalDark,B,b+pt,ot+.037,z-.12,.024,.012);for(const pt of[-1,1])V(u,t.alum,B+pt*(z/2-.035),b+W/2,ot+.041,.035,W-.08,.014);V(u,t.alum,B,b+W-.055,ot+.041,z-.06,.04,.014),V(u,Ul()[6],B-z*.21,b+1.38,ot+.045,.24,.58,.018),V(u,t.metalDark,B-z*.21,b+1.38,ot+.058,.29,.035,.012),V(u,t.metalDark,B-z*.21,b+1.67,ot+.058,.29,.035,.012),V(u,t.metalDark,B-z*.21,b+1.09,ot+.058,.29,.035,.012),V(u,t.alum,B+z*.31,b+1.05,ot+.065,.055,.22,.025),Qt(u,t.alum,[B+z*.33,b+.8,ot+.083],[B+z*.33,b+1.45,ot+.083],.016,6)}const Tt=z+r(.5,1),yt=r(.6,.95);if(d==="trad"){bc(u,t,i,{type:"gableX",mat:M,pitch:.3,w:Tt+.3,d:yt*2,zc:m+.02,eaveY:b+W+.3,detail:{period:c?.305:.61,rowStep:.45,bump:.03,lip:.022,cpp:c?2:1},ov:.2,gableMat:A});for(const pt of[-1,1])Qt(u,t.woodDark,[B+pt*Tt*.45,b+.01,m+yt*.75],[B+pt*Tt*.45,b+W+.3,m+yt*.75],.055,7)}else V(u,C,B,b+W+.26,m+yt/2,Tt,.07,yt,-.12),V(u,C,B,b+W+.2,m+.03,Tt,.14,.08);V(u,t.concrete,B,b*.5,m+.3,z+.5,b,.6),V(u,t.concreteD,B,.03,m+.75,z+.9,.06,1.4);const Z=b+W+.12,j=B+f*(z/2+.26);d==="trad"?(V(u,t.woodDark,j,Z+.1,m+.12,.05,.05,.3),V(u,t.lampWarm,j,Z-.06,m+.24,.17,.26,.17),V(u,t.woodDark,j,Z+.09,m+.24,.22,.04,.22)):(qt(u,t.lampWarm,j,Z,m+.11,.075,.09,.2,8),V(u,C,j,Z+.12,m+.09,.14,.05,.16)),l&&wr<48&&(ma(u,j,Z-.05,m+.25,16765600,4,3,.12),wr++),V(u,t.metalWhite,B-f*(z/2+.22),b+1.4,m+.05,.1,.14,.04);const ct=B-f*(z/2+1);V(u,t.metalWhite,ct,b+1.55,m+.09,.3,.42,.14),c&&(qt(u,t.metalDark,ct,b+1.62,m+.172,.073,.073,.026,18,Math.PI/2),qt(u,t.metalWhite,ct,b+1.62,m+.188,.052,.052,.012,18,Math.PI/2),V(u,t.metalDark,ct+f*.07,b+1.39,m+.168,.1,.035,.012),Qt(u,t.metalDark,[ct,b+1.78,m+.11],[ct,b+T-.18,m+.11],.014,6),Qt(u,t.metalDark,[ct,b+.44,m+.11],[ct,b+1.32,m+.11],.014,6),V(u,t.metalDark,ct,b+.42,m+.11,.08,.035,.04)),Ze(u,B,0,m+.7,z+1,1.6,.45)}{const B=b+T-.07,z=m+_-.04,W=p/2+_;if(Qt(u,C,[-W,B,z],[W,B-.02,z],.055,7),c)for(let ot=-2;ot<=2;ot++)V(u,C,ot*W/2.2,B+.07,z-.03,.03,.12,.09);const J=(a(.5)?1:-1)*(p/2-.1);Qt(u,C,[J>0?W-.05:-W+.05,B-.03,z],[J,B-.22,m+.09],.04,6),Qt(u,C,[J,B-.22,m+.09],[J,.04,m+.09],.04,7);for(let ot=1;ot<4;ot++)V(u,C,J,ot*B/4,m+.05,.1,.035,.05);Ze(u,0,0,m+.2,p+.6,.9,.5)}{const B=e.width/2-.06;V(u,a(.5)?t.concreteD:t.concrete,0,.018,m/2+.02,B*2,.035,Math.max(.4,-m+.04));const z=r(.42,1.05),W=h-.775,J=h+.775,ot=a(.45);Wh(u,t,i,-B,Math.min(W-.13,B),z,c,ot),Wh(u,t,i,Math.max(J+.13,-B),B,z,c,ot);const St=d==="trad"?a(.75)?"cedar":"none":a(.5)?"alum":a(.5)?"cedar":"none",Tt=r(.6,1.05);St==="cedar"?(Xh(u,t,i,-B,Math.min(W-.13,B),z+.05,Tt,c),Xh(u,t,i,Math.max(J+.13,-B),B,z+.05,Tt,c)):St==="alum"&&(qh(u,t,-B,Math.min(W-.13,B),z+.05,Tt),qh(u,t,Math.max(J+.13,-B),B,z+.05,Tt));const yt=r(1.3,1.65),Z=Math.floor(i()*3);Yh(u,t,W,yt,Z),Yh(u,t,J,yt,Z);const j=f>0?J:W;if(V(u,t.metalWhite,j,yt-.22,.145,.21,.14,.02),c){const pt=new Kt(new Pi(.206,.136),Sy(e));pt.position.set(j,yt-.22,.156),u.add(pt)}V(u,t.metalWhite,j,yt-.46,.14,.11,.15,.03),V(u,t.metalDark,j,yt-.43,.16,.079,.058,.009),qt(u,t.alum,j,yt-.495,.161,.017,.017,.015,12,Math.PI/2);const ct=f>0?W:J;if(V(u,o([t.metalDark,t.metalBrown,t.metalWhite]),ct,yt-.4,.16,.3,.26,.26),V(u,t.metalDark,ct,yt-.33,.29,.22,.03,.02),a(.6)){const pt=r(.85,1.1);for(const Mt of[-1,1]){const Bt=h+Mt*.39;V(u,t.alum,Bt,pt/2,.02,.74,.05,.03),V(u,t.alum,Bt,pt-.03,.02,.74,.055,.03);for(let te=0;te<4;te++)V(u,t.alum,h+Mt*(.06+te*.22),pt/2,.02,.022,pt,.022)}}Ze(u,W,0,0,.5,.5,.6),Ze(u,J,0,0,.5,.5,.6)}}function wy(s){const t=vy();wr=0;for(const e of Bs)by(s,t,e)}const xn=56,tr=28,Zs=280,ri=xn*tr,zn=ri*Zs,pd=new N(-11.2,-.4,-78),Ey=new N(xn,tr,Zs).multiplyScalar(.4),Nl=s=>s.clone().sub(pd).multiplyScalar(2.5),Hr=(s,t,e)=>s+xn*t+ri*e;function Ty(s){const t=new Uint32Array(zn),e=new me;s.updateMatrixWorld(!0),s.traverseVisible(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent||n.material.alphaTest)return;const i=n.geometry;i.boundingBox||i.computeBoundingBox(),e.copy(i.boundingBox).applyMatrix4(n.matrixWorld);const r=Nl(e.min),o=Nl(e.max),a=o.x-r.x,c=o.y-r.y,l=o.z-r.z;if(Math.min(a,c,l)<.15||a*c*l<.65||o.y<1.25||l>32)return;const u=n.material.color?.clone()??new Jt(.25,.25,.25);u.multiplyScalar(n.material.map?.57:.86);const h=Math.max(1,u.getHex(Ci));r.addScalar(.32).floor().max(new N(0,1,0)),o.addScalar(.68).floor().min(new N(xn,tr,Zs));for(let f=r.z;f<o.z;f++)for(let d=r.y;d<o.y;d++)t.fill(h,Hr(r.x,d,f),Hr(Math.max(o.x,r.x),d,f))});for(let n=0;n<Zs;n++)t.fill(1447706,n*ri,n*ri+xn);return t}function Ay(s){const t=new Float32Array(zn*4),e=new Float32Array(zn*4);for(const n of Ra){const i=Nl(n.position),r=n.range*2.5,o=n.color;for(let a=Math.max(0,Math.floor(i.z-r));a<Math.min(Zs,i.z+r);++a)for(let c=Math.max(1,Math.floor(i.y-r));c<Math.min(tr,i.y+r);++c)for(let l=Math.max(0,Math.floor(i.x-r));l<Math.min(xn,i.x+r);++l){const u=Hr(l,c,a),h=i.x-l-.5,f=i.y-c-.5,d=i.z-a-.5,_=h*h+f*f+d*d;if(_>r*r)continue;const y=Math.max(1,Math.sqrt(_));let m=1;for(let x=1;x<y-1.25;x++){const g=x/y;if(s[Hr(Math.round(l+h*g),Math.round(c+f*g),Math.round(a+d*g))]){m=.075;break}}const p=(1-(_/(r*r))**2)**2;let v=n.intensity*p*m/(.38+_*.16);if(n.position.y<1&&n.intensity>9){const x=(-d+.135*f)/y;v*=Math.max(0,(x-.55)*2.18)**3*(f>-.3?1:.04)}else n.position.y>4&&n.intensity>9&&(v*=.18+.82*Math.max(0,f/y));t[u*4]+=o.r*v,t[u*4+1]+=o.g*v,t[u*4+2]+=o.b*v,e[u*4]+=h*v/y,e[u*4+1]+=f*v/y,e[u*4+2]+=d*v/y,e[u*4+3]+=v}}for(let n=0;n<zn*4;n+=4){const i=1/(e[n+3]+.001);for(let r=n;r<n+3;r++)e[r]*=i}return{energy:t,vector:e}}function Ry(s,t){const e=new Float32Array(zn*4),n=new Int32Array(zn);for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=Hr(a,o,r);if(!c)continue;const l=c>0?-1:1;let u=c>0?zn-1:0;for(let h=0;h<zn;h++,u+=l){const f=u+c,d=u%xn+a,_=(u%ri/xn|0)+o;d<0||d>=xn||_<0||_>=tr||f<0||f>=zn?n[u]=-1:n[u]=s[f]?f:n[f];const y=n[u];if(y<0){o>0&&(e[u*4+3]+=1/9);continue}const m=s[y],p=(y-c)*4,v=1/6630,x=o<0?.58:.19;e[u*4]+=(m>>16)*v*(t[p]*1.55+x*.57),e[u*4+1]+=(m>>8&255)*v*(t[p+1]*1.55+x*.77),e[u*4+2]+=(m&255)*v*(t[p+2]*1.55+x*1.24)}}const i=e.slice();for(let r=ri;r<zn-ri;r++)for(let o=r*4;o<r*4+4;o++)i[o]=(e[o]*2+e[o-4]+e[o+4]+e[o-4*xn]+e[o+4*xn]+e[o-4*ri]+e[o+4*ri])*.125;return i}function wc(s){const t=new Uint16Array(s.length);for(let n=0;n<s.length;n++)t[n]=yr.toHalfFloat(s[n]);const e=new Nf(t,xn,tr,Zs);return e.type=vn,e.magFilter=e.minFilter=Oe,e.needsUpdate=!0,e}const Cy=`
  uniform highp sampler3D indirectGrid, directGrid, directionGrid;
  uniform sampler2D contact;
  uniform vec3 gridOrigin, gridSize;
  varying vec3 streetPoint;
`,Py=`
  vec3 N = inverseTransformDirection(geometryNormal, viewMatrix);
  vec3 probe = (streetPoint + N*.24 - gridOrigin) / gridSize;
  vec4 bounced = texture(indirectGrid, probe);
  vec3 local = texture(directGrid, probe).rgb;
  vec3 incident = texture(directionGrid, probe).rgb;
  float openSky = mix(.12, 1., bounced.a);
  vec3 ambient = mix(vec3(.055,.084,.145),vec3(.27,.53,1.13),N.y*.5+.5);
  irradiance += bounced.rgb*1.16 + ambient*openSky;
  irradiance += local * (.05 + .74*max(dot(N,incident),0.));
  #ifdef USE_ALPHATEST
    // Thin leaves transmit diffuse sky from the opposite hemisphere.
    irradiance += vec3(.16,.27,.39)*(.20+openSky*.54) + local*.20;
  #endif
  iblIrradiance *= openSky * vec3(.36,.67,1.15);
  radiance *= (.14+.70*openSky)*vec3(.46,.68,1.);
`;function Iy(s,t){const e=Ty(s),{energy:n,vector:i}=Ay(e),r={gridOrigin:{value:pd},gridSize:{value:Ey},contact:{value:t},indirectGrid:{value:wc(Ry(e,n))},directGrid:{value:wc(n)},directionGrid:{value:wc(i)}},o=new Set;function a(c){if(!c.isMeshStandardMaterial||o.has(c))return;o.add(c);const l=c.userData.packed,u=c.normalMap&&c.userData.surface;c.customProgramCacheKey=()=>`grid/${!!l}/${!!u}`,c.onBeforeCompile=h=>{Object.assign(h.uniforms,r),h.vertexShader=`varying vec3 streetPoint;
`+h.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
streetPoint = worldPosition.xyz;`),h.fragmentShader=Cy+h.fragmentShader.replace("#include <lights_fragment_end>",Py+`
#include <lights_fragment_end>`).replace("#include <opaque_fragment>",`
          if (streetPoint.y < .22) {
            float contactAO = texture2D(contact,(streetPoint.xz+vec2(8.,80.))/vec2(16.,128.)).r;
            outgoingLight *= mix(contactAO,1.,smoothstep(.025,.22,streetPoint.y));
          }
          #include <opaque_fragment>`),l&&(h.vertexShader=`attribute vec3 surface; varying vec3 vSurface;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSurface = surface;`),h.fragmentShader=`varying vec3 vSurface;
`+h.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = vSurface.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSurface.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance = vSurface.z * vColor.rgb;")),u&&(h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`
          vec3 detail = texture2D(normalMap,vNormalMapUv).rgb;
          vec2 slope = (detail.xy * 2. - 1.) * .36;
          normal = normalize(tbn * vec3(slope,sqrt(max(.01,1.-dot(slope,slope)))));
          roughnessFactor *= clamp(detail.b * 1.28,.56,1.34);
          if (streetPoint.y < .65) {
            vec2 p = vec2(streetPoint.x+streetPoint.z,streetPoint.y);
            float speckle = texture2D(map,p*vec2(.7,.85)).g;
            float moss = smoothstep(.02,.20,.29-streetPoint.y+(speckle-.53)*.97+detail.g*.055);
            float wall = 1.-abs(inverseTransformDirection(nonPerturbedNormal,viewMatrix).y);
            diffuseColor.rgb *= mix(vec3(1.),vec3(.38,.475,.26),moss*wall);
          }
        `))}}return{uniforms:r,configure:a}}function Dy(s){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);for(const[r,o]of[[0,1],[.08,.76],[.21,.26],[.45,.072],[.78,.009],[1,0]])n.addColorStop(r,`rgba(255,255,255,${o})`);e.fillStyle=n,e.fillRect(0,0,128,128);const i=new Qi(t);for(const{position:r,radius:o,color:a,intensity:c}of Ra){if(!o)continue;const l=new nm(new Gf({map:i,color:a.clone().multiplyScalar(Math.min(c*.16,2.7)),blending:kc,transparent:!0,depthWrite:!1,fog:!1}));l.position.copy(r),l.scale.setScalar(o*4),s.add(l)}}const Lo={high:{scale:1,label:"HIGH"},med:{scale:.75,label:"MED"},low:{scale:.55,label:"LOW"}},Uo=[{every:2,size:1,label:"refl 2f"},{every:4,size:.6,label:"refl 4f"},{every:0,size:.6,label:"refl off"}];class Ly{constructor(t,e){this.renderer=t,this.film=e;const n=new URLSearchParams(location.search),i=localStorage.getItem("alley.quality"),r=n.get("q")||i||"med";this.preset=Lo[r]?r:"med";const o=n.get("refl");this.mode=o==="4f"?1:o==="off"?2:0,this.onChange=null,this.applyResolution(),this.applyReflection()}get scale(){return Lo[this.preset].scale}get reflEvery(){return Uo[this.mode].every}get label(){return`${Lo[this.preset].label} ${Uo[this.mode].label}`}applyResolution(){const t=this.scale;this.renderer.xr.setFramebufferScaleFactor(t),this.onChange?.()}applyReflection(){this.film.reflectionScale=Uo[this.mode].size,this.onChange?.()}setPreset(t){!Lo[t]||t===this.preset||(this.preset=t,localStorage.setItem("alley.quality",t),this.applyResolution())}cycleReflection(){return this.mode=(this.mode+1)%Uo.length,this.applyReflection(),this.label}}const md=0,Uy=1,Ny=2,$h=2,Ec=1.25,Zh=1,hn=32,we=hn/4,gd=65535,oa=Math.pow(2,-24),hu=Symbol("SKIP_GENERATION"),_d={strategy:md,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[hu]:!1};function ye(s,t,e){return e.min.x=t[s],e.min.y=t[s+1],e.min.z=t[s+2],e.max.x=t[s+3],e.max.y=t[s+4],e.max.z=t[s+5],e}function Fl(s){let t=-1,e=-1/0;for(let n=0;n<3;n++){const i=s[n+3]-s[n];i>e&&(e=i,t=n)}return t}function Kh(s,t,e){for(let n=0;n<3;n++){const i=t[s+2*n],r=t[s+2*n+1],o=i-r,a=i+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Tc(s){const t=s[3]-s[0],e=s[4]-s[1],n=s[5]-s[2];return 2*(t*e+e*n+n*t)}function Se(s,t){return t[s+15]===gd}function De(s,t){return t[s+6]}function We(s,t){return t[s+14]}function Ee(s){return s+we}function Te(s,t){const e=t[s+6];return s+e*we}function fu(s,t){return t[s+7]}function Ac(s,t,e,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,_=-1/0,y=-1/0,m=-1/0;const p=s.offset||0;for(let v=(t-p)*6,x=(t+e-p)*6;v<x;v+=6){const g=s[v+0],S=s[v+1],T=g-S,b=g+S;T<r&&(r=T),b>c&&(c=b),g<h&&(h=g),g>_&&(_=g);const A=s[v+2],w=s[v+3],M=A-w,C=A+w;M<o&&(o=M),C>l&&(l=C),A<f&&(f=A),A>y&&(y=A);const E=s[v+4],R=s[v+5],I=E-R,D=E+R;I<a&&(a=I),D>u&&(u=D),E<d&&(d=E),E>m&&(m=E)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,i[0]=h,i[1]=f,i[2]=d,i[3]=_,i[4]=y,i[5]=m}const On=8,du=8,Rc=new Int32Array(On),Nn=new Float32Array(On*6),ws=new Float32Array(On*6),Tn=new Float32Array(6),No=new Float32Array(6),vi=new Int32Array(du),Jh=new Float32Array(du*6);function Fy(s,t,e,n){for(let i=0;i<3;i++){const r=t[s+2*i],o=t[s+2*i+1],a=r-o,c=r+o;a<e[n+i]&&(e[n+i]=a),c>e[n+i+3]&&(e[n+i+3]=c)}}function jh(s,t){const e=s[t+3]-s[t],n=s[t+4]-s[t+1],i=s[t+5]-s[t+2];return 2*(e*n+n*i+i*e)}function By(s,t,e,n,i,r){let o=-1,a=0;if(r===md)o=Fl(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Uy)o=Fl(s),o!==-1&&(a=Oy(e,n,i,o));else if(r===Ny){const c=Tc(s);let l=Ec*i;const u=e.offset||0,h=(n-u)*6,f=(n+i-u)*6;for(let d=0;d<3;d++){const _=t[d],p=(t[d+3]-_)/On;if(i<du){for(let v=0;v<i;v++){const x=h+v*6,g=e[x+2*d];let S=v;for(;S>0&&e[vi[S-1]+2*d]>g;)vi[S]=vi[S-1],S--;vi[S]=x}for(let v=0;v<3;v++)Tn[v]=1/0,Tn[v+3]=-1/0,No[v]=1/0,No[v+3]=-1/0;for(let v=i-1;v>=0;v--)Kh(vi[v],e,No),Jh.set(No,v*6);for(let v=0;v<i-1;v++){Kh(vi[v],e,Tn);const x=e[vi[v+1]+2*d];if(e[vi[v]+2*d]===x)continue;const g=v+1,S=i-g,T=Tc(Tn)/c,b=jh(Jh,g*6)/c,A=Zh+Ec*(T*g+b*S);A<l&&(o=d,l=A,a=x)}}else{for(let g=0;g<On;g++){Rc[g]=0;for(let S=0;S<3;S++)Nn[g*6+S]=1/0,Nn[g*6+S+3]=-1/0}for(let g=h;g<f;g+=6){let b=~~((e[g+2*d]-_)/p);b>=On&&(b=On-1),Rc[b]++,Fy(g,e,Nn,b*6)}const v=(On-1)*6;for(let g=0;g<6;g++)ws[v+g]=Nn[v+g];for(let g=On-2;g>=0;g--){const S=g*6,T=S+6;for(let b=0;b<3;b++)ws[S+b]=Math.min(Nn[S+b],ws[T+b]),ws[S+b+3]=Math.max(Nn[S+b+3],ws[T+b+3])}let x=0;for(let g=0;g<On-1;g++){const S=g*6,T=Rc[g];if(T!==0)for(let C=0;C<3;C++)x===0?(Tn[C]=Nn[S+C],Tn[C+3]=Nn[S+C+3]):(Tn[C]=Math.min(Tn[C],Nn[S+C]),Tn[C+3]=Math.max(Tn[C+3],Nn[S+C+3]));x+=T;let b=0,A=0;x!==0&&(b=Tc(Tn)/c);const w=i-x;w!==0&&(A=jh(ws,S+6)/c);const M=Zh+Ec*(b*x+A*w);M<l&&(o=d,l=M,a=_+p+g*p)}}}}else typeof r=="function"?{axis:o,pos:a}=r(s,t,e,n,i,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Oy(s,t,e,n){let i=0;const r=s.offset;for(let o=t,a=t+e;o<a;o++)i+=s[(o-r)*6+n*2];return i/e}function zy(s,t,e,n,i,r){let o=n,a=n+i-1;const c=r.pos,l=r.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+l]<c;)o++;for(;o<=a&&e[(a-u)*6+l]>=c;)a--;if(o<a){for(let h=0;h<t;h++){let f=s[o*t+h];s[o*t+h]=s[a*t+h],s[a*t+h]=f}for(let h=0;h<6;h++){const f=o-u,d=a-u,_=e[f*6+h];e[f*6+h]=e[d*6+h],e[d*6+h]=_}o++,a--}else return o}}const ky=Math.pow(2,32),Es=new Float32Array(6),Fo=new Float32Array(6);function Hy(s,t,e,n,i,r){const{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:h,useSharedArrayBuffer:f=!1}=i,d=s.primitiveBuffer,_=s.primitiveBufferStride,y=f?SharedArrayBuffer:ArrayBuffer,m=new y(hn*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),v=new Uint32Array(m),x=new Uint16Array(m);let g=0,S=!1;return Ac(t,e,n,Es,Fo),A(e,n,0),m.slice(0,g*hn);function T(w){h&&h((w-r.offset)/r.count)}function b(w,M,C){const E=w*2;v[w+6]=M,x[E+14]=C,x[E+15]=gd,T(M+C)}function A(w,M,C){const E=g++,R=E*we;p.set(Es,R),!S&&C>=o&&(S=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const I=M>l;if(M<=c&&!I||C>=o){b(R,w,M);return}const D=By(Es,Fo,t,w,M,u);let L=D.axis===-1?-1:zy(d,_,t,w,M,D);if(D.axis===-1||L===w||L===w+M){if(!I){b(R,w,M);return}D.axis=Math.max(0,Fl(Es)),L=w+Math.max(1,Math.floor(M/2))}v[R+7]=D.axis;const k=L-w;Ac(t,w,k,Es,Fo),A(w,k,C+1);const B=g-E;if(B>ky)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[R+6]=B;const z=M-k;Ac(t,L,z,Es,Fo),A(L,z,C+1)}}function Vy(s,t){const e=s.getRootRanges(t.range),n=e[0],i=e[e.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=e.map(a=>Hy(s,o,a.offset,a.count,t,r))}class pu{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Gy{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const ae=new Gy;let Ei,Os;const Ts=[],Bo=new pu(()=>new me);function Wy(s,t,e,n,i,r){Ei=Bo.getPrimitive(),Os=Bo.getPrimitive(),Ts.push(Ei,Os),ae.setBuffer(s._roots[t]);const o=Bl(0,s.geometry,e,n,i,r);ae.clearBuffer(),Bo.releasePrimitive(Ei),Bo.releasePrimitive(Os),Ts.pop(),Ts.pop();const a=Ts.length;return a>0&&(Os=Ts[a-1],Ei=Ts[a-2]),o}function Bl(s,t,e,n,i=null,r=0,o=0){const{float32Array:a,uint16Array:c,uint32Array:l}=ae;let u=s*2;if(Se(u,c)){const _=De(s,l),y=We(u,c);return ye(s,a,Ei),n(_,y,!1,o,r+s/we,Ei)}else{let E=function(I){const{uint16Array:D,uint32Array:L}=ae;let k=I*2;for(;!Se(k,D);)I=Ee(I),k=I*2;return De(I,L)},R=function(I){const{uint16Array:D,uint32Array:L}=ae;let k=I*2;for(;!Se(k,D);)I=Te(I,L),k=I*2;return De(I,L)+We(k,D)};var f=E,d=R;const _=Ee(s),y=Te(s,l);let m=_,p=y,v,x,g,S;if(i&&(g=Ei,S=Os,ye(m,a,g),ye(p,a,S),v=i(g),x=i(S),x<v)){m=y,p=_;const I=v;v=x,x=I,g=S}g||(g=Ei,ye(m,a,g));const T=Se(m*2,c),b=e(g,T,v,o+1,r+m/we);let A;if(b===$h){const I=E(m),L=R(m)-I;A=n(I,L,!0,o+1,r+m/we,g)}else A=b&&Bl(m,t,e,n,i,r,o+1);if(A)return!0;S=Os,ye(p,a,S);const w=Se(p*2,c),M=e(S,w,x,o+1,r+p/we);let C;if(M===$h){const I=E(p),L=R(p)-I;C=n(I,L,!0,o+1,r+p/we,S)}else C=M&&Bl(p,t,e,n,i,r,o+1);return!!C}}const Pr=new ae.constructor,_a=new ae.constructor,Mi=new pu(()=>new me),As=new me,Rs=new me,Cc=new me,Pc=new me;let Ic=!1;function Xy(s,t,e,n){if(Ic)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ic=!0;const i=s._roots,r=t._roots;let o,a=0,c=0;const l=new jt().copy(e).invert();for(let u=0,h=i.length;u<h;u++){Pr.setBuffer(i[u]),c=0;const f=Mi.getPrimitive();ye(0,Pr.float32Array,f),f.applyMatrix4(l);for(let d=0,_=r.length;d<_&&(_a.setBuffer(r[d]),o=An(0,0,e,l,n,a,c,0,0,f),_a.clearBuffer(),c+=r[d].byteLength/hn,!o);d++);if(Mi.releasePrimitive(f),Pr.clearBuffer(),a+=i[u].byteLength/hn,o)break}return Ic=!1,o}function An(s,t,e,n,i,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=_a,f=Pr):(h=Pr,f=_a);const d=h.float32Array,_=h.uint32Array,y=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,x=s*2,g=t*2,S=Se(x,y),T=Se(g,v);let b=!1;if(T&&S)u?b=i(De(t,p),We(t*2,v),De(s,_),We(s*2,y),c,o+t/we,a,r+s/we):b=i(De(s,_),We(s*2,y),De(t,p),We(t*2,v),a,r+s/we,c,o+t/we);else if(T){const A=Mi.getPrimitive();ye(t,m,A),A.applyMatrix4(e);const w=Ee(s),M=Te(s,_);ye(w,d,As),ye(M,d,Rs);const C=A.intersectsBox(As),E=A.intersectsBox(Rs);b=C&&An(t,w,n,e,i,o,r,c,a+1,A,!u)||E&&An(t,M,n,e,i,o,r,c,a+1,A,!u),Mi.releasePrimitive(A)}else{const A=Ee(t),w=Te(t,p);ye(A,m,Cc),ye(w,m,Pc);const M=l.intersectsBox(Cc),C=l.intersectsBox(Pc);if(M&&C)b=An(s,A,e,n,i,r,o,a,c+1,l,u)||An(s,w,e,n,i,r,o,a,c+1,l,u);else if(M)if(S)b=An(s,A,e,n,i,r,o,a,c+1,l,u);else{const E=Mi.getPrimitive();E.copy(Cc).applyMatrix4(e);const R=Ee(s),I=Te(s,_);ye(R,d,As),ye(I,d,Rs);const D=E.intersectsBox(As),L=E.intersectsBox(Rs);b=D&&An(A,R,n,e,i,o,r,c,a+1,E,!u)||L&&An(A,I,n,e,i,o,r,c,a+1,E,!u),Mi.releasePrimitive(E)}else if(C)if(S)b=An(s,w,e,n,i,r,o,a,c+1,l,u);else{const E=Mi.getPrimitive();E.copy(Pc).applyMatrix4(e);const R=Ee(s),I=Te(s,_);ye(R,d,As),ye(I,d,Rs);const D=E.intersectsBox(As),L=E.intersectsBox(Rs);b=D&&An(w,R,n,e,i,o,r,c,a+1,E,!u)||L&&An(w,I,n,e,i,o,r,c,a+1,E,!u),Mi.releasePrimitive(E)}}return b}const Dc=new class{constructor(){let s=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=e=new Uint16Array(s),this.uint32Array=t=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!Se(o,e);)r=Ee(r),o=r*2;return De(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!Se(o,e);)r=Te(r,t),o=r*2;return De(r,t)+We(o,e)};const i=(r,o,a)=>{const c=o*2,l=Se(c,e);if(!r(a,l,o)&&!l){const h=Ee(o),f=Te(o,t);i(r,h,a+1),i(r,f,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,c)=>{if(a){const l=c*2,u=t[c+6],h=e[l+14];return r(o,a,new Float32Array(s,c*4,6),u,h)}else{const l=fu(c,t);return r(o,a,new Float32Array(s,c*4,6),l)}})}}},qy="0.10.0",Qh=new me,Cs=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=qy);class Yy{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={..._d,...t},Vy(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0;for(let h=t,f=t+e;h<f;h++){this.writePrimitiveBounds(h,Cs,0);const[d,_,y,m,p,v]=Cs;d<r&&(r=d),m>c&&(c=m),_<o&&(o=_),p>l&&(l=p),y<a&&(a=y),v>u&&(u=v)}return n[i+0]=r,n[i+1]=o,n[i+2]=a,n[i+3]=c,n[i+4]=l,n[i+5]=u,n}computePrimitiveBounds(t,e,n){const i=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Cs,0);const[a,c,l,u,h,f]=Cs,d=(a+u)/2,_=(c+h)/2,y=(l+f)/2,m=(u-a)/2,p=(h-c)/2,v=(f-l)/2,x=(r-i)*6;n[x+0]=d,n[x+1]=m+(Math.abs(d)+m)*oa,n[x+2]=_,n[x+3]=p+(Math.abs(_)+p)*oa,n[x+4]=y,n[x+5]=v+(Math.abs(y)+v)*oa}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){const n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,i=e.length;n<i;n++)e[n]+=t}else{const n=this._roots;for(let i=0;i<n.length;i++){const r=n[i],o=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/hn;for(let l=0;l<c;l++){const u=we*l,h=2*u;Se(h,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){Dc.setBVH(this,e),Dc.traverse(t),Dc.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const i=t[e],r=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),c=i.byteLength/hn;for(let l=c-1;l>=0;l--){const u=l*we,h=u*2;if(Se(h,o)){const d=De(u,r),_=We(h,o);this.writePrimitiveRangeBounds(d,_,Cs,0),a.set(Cs,u)}else{const d=Ee(u),_=Te(u,r);for(let y=0;y<3;y++){const m=a[d+y],p=a[d+y+3],v=a[_+y],x=a[_+y+3];a[u+y]=m<v?m:v,a[u+y+3]=p>x?p:x}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ye(0,new Float32Array(n),Qh),t.union(Qh)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(i&&r){const h=i;i=(f,d,_,y,m)=>h(f,d,_,y,m)?!0:a(f,d,this,r,_,y,o)}else i||(r?i=(h,f,d,_)=>a(h,f,this,r,d,_,o):i=(h,f,d)=>d);let c=!1,l=0;const u=this._roots;for(let h=0,f=u.length;h<f;h++){const d=u[h];if(c=Wy(this,h,n,i,e,l),c)break;l+=d.byteLength/hn}return c}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Xy(this,t,e,i)}}function $y(){return typeof SharedArrayBuffer<"u"}function mu(s){return s.index?s.index.count:s.attributes.position.count}function Ca(s){return mu(s)/3}function Zy(s,t=ArrayBuffer){return s>65535?new Uint32Array(new t(4*s)):new Uint16Array(new t(2*s))}function Ky(s,t){if(!s.index){const e=s.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Zy(e,n);s.setIndex(new Me(i,1));for(let r=0;r<e;r++)i[r]=r}}function Jy(s,t,e){const n=mu(s)/e,i=t||s.drawRange,r=i.start/e,o=(i.start+i.count)/e,a=Math.max(0,r),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function jy(s,t){return s.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function tf(s,t,e){const n=Jy(s,t,e),i=jy(s,e);if(!i.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,c=mu(s)/e,l=[];for(const f of i){const{offset:d,count:_}=f,y=d,m=isFinite(_)?_:c-d,p=d+m;y<a&&p>o&&(l.push({pos:Math.max(o,y),isStart:!0}),l.push({pos:Math.min(a,p),isStart:!1}))}l.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let u=0,h=null;for(const f of l){const d=f.pos;u!==0&&d!==h&&r.push({offset:h,count:d-h}),u+=f.isStart?1:-1,h=d}return r}function Qy(s,t){const e=s[s.length-1],n=e.offset+e.count>2**16,i=s.reduce((l,u)=>l+u.count,0),r=n?4:2,o=t?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(o):new Uint16Array(o);let c=0;for(let l=0;l<s.length;l++){const{offset:u,count:h}=s[l];for(let f=0;f<h;f++)a[c+f]=u+f;c+=h}return a}class tM extends Yy{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!$y())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={..._d,...e},e[hu]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const i=tf(e,t.range,n),r=Qy(i,t.useSharedArrayBuffer);this._indirectBuffer=r}else Ky(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new me))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:tf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class hi{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){const c=t[r][e];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],c=t.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}}hi.prototype.setFromBox=(function(){const s=new N;return function(e,n){const i=n.min,r=n.max;let o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*u+r.z*(1-u);const h=e.dot(s);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();const eM=(function(){const s=new N,t=new N,e=new N;return function(i,r,o){const a=i.start,c=s,l=r.start,u=t;e.subVectors(a,l),s.subVectors(i.end,i.start),t.subVectors(r.end,r.start);const h=e.dot(u),f=u.dot(c),d=u.dot(u),_=e.dot(c),m=c.dot(c)*d-f*f;let p,v;m!==0?p=(h*f-_*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),gu=(function(){const s=new st,t=new N,e=new N;return function(i,r,o,a){eM(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=i.start:u=i.end;let h;l<0?h=r.start:h=r.end;const f=t,d=e;if(i.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),nM=(function(){const s=new N,t=new N,e=new ni,n=new qn;return function(r,o){const{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;const y=o.getPlane(e);if(Math.abs(y.distanceToPoint(c))<=a){const p=y.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})(),iM=["x","y","z"],ii=1e-15,ef=ii*ii;function mn(s){return Math.abs(s)<ii}class In extends Ie{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new hi),this.points=[this.a,this.b,this.c],this.plane=new ni,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new qn,this.needsUpdate=!0}intersectsSphere(t){return nM(t,this)}update(){const t=this.a,e=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);const l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,i);const h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,i);const d=r[3],_=o[3];d.subVectors(n,t),_.setFromPoints(d,i);const y=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<ii?m<ii||p<ii?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<ii?p<ii?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<ii&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}In.prototype.closestPointToSegment=(function(){const s=new N,t=new N,e=new qn;return function(i,r=null,o=null){this.needsUpdate&&this.update();const{start:a,end:c}=i,l=this.points;let u,h=1/0;const f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(c);if(f*d<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let _=0;_<3;_++){const y=(_+1)%3;e.start.copy(l[_]),e.end.copy(l[y]),gu(e,i,s,t),u=s.distanceToSquared(t),u<h&&(h=u,r&&r.copy(s),o&&o.copy(t))}return this.closestPointToPoint(a,s),u=a.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),u=c.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(h)}})();In.prototype.intersectsTriangle=(function(){const s=new In,t=new hi,e=new hi,n=new N,i=new N,r=new N,o=new N,a=new qn,c=new qn,l=new N,u=new st,h=new st;function f(x,g,S,T){const b=n;!x.isDegenerateIntoPoint&&!x.isDegenerateIntoSegment?b.copy(x.plane.normal):b.copy(g.plane.normal);const A=x.satBounds,w=x.satAxes;for(let E=1;E<4;E++){const R=A[E],I=w[E];if(t.setFromPoints(I,g.points),R.isSeparated(t)||(o.copy(b).cross(I),t.setFromPoints(o,x.points),e.setFromPoints(o,g.points),t.isSeparated(e)))return!1}const M=g.satBounds,C=g.satAxes;for(let E=1;E<4;E++){const R=M[E],I=C[E];if(t.setFromPoints(I,x.points),R.isSeparated(t)||(o.crossVectors(b,I),t.setFromPoints(o,x.points),e.setFromPoints(o,g.points),t.isSeparated(e)))return!1}return S&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function d(x,g,S,T,b,A,w,M,C,E,R){let I=w/(w-M);E.x=T+(b-T)*I,R.start.subVectors(g,x).multiplyScalar(I).add(x),I=w/(w-C),E.y=T+(A-T)*I,R.end.subVectors(S,x).multiplyScalar(I).add(x)}function _(x,g,S,T,b,A,w,M,C,E,R){if(b>0)d(x.c,x.a,x.b,T,g,S,C,w,M,E,R);else if(A>0)d(x.b,x.a,x.c,S,g,T,M,w,C,E,R);else if(M*C>0||w!=0)d(x.a,x.b,x.c,g,S,T,w,M,C,E,R);else if(M!=0)d(x.b,x.a,x.c,S,g,T,M,w,C,E,R);else if(C!=0)d(x.c,x.a,x.b,T,g,S,C,w,M,E,R);else return!0;return!1}function y(x,g,S,T){const b=g.degenerateSegment,A=x.plane.distanceToPoint(b.start),w=x.plane.distanceToPoint(b.end);return mn(A)?mn(w)?f(x,g,S,T):(S&&(S.start.copy(b.start),S.end.copy(b.start)),x.containsPoint(b.start)):mn(w)?(S&&(S.start.copy(b.end),S.end.copy(b.end)),x.containsPoint(b.end)):x.plane.intersectLine(b,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),x.containsPoint(n)):!1}function m(x,g,S){const T=g.a;return mn(x.plane.distanceToPoint(T))&&x.containsPoint(T)?(S&&(S.start.copy(T),S.end.copy(T)),!0):!1}function p(x,g,S){const T=x.degenerateSegment,b=g.a;return T.closestPointToPoint(b,!0,n),b.distanceToSquared(n)<ef?(S&&(S.start.copy(b),S.end.copy(b)),!0):!1}function v(x,g,S,T){if(x.isDegenerateIntoSegment)if(g.isDegenerateIntoSegment){const b=x.degenerateSegment,A=g.degenerateSegment,w=i,M=r;b.delta(w),A.delta(M);const C=n.subVectors(A.start,b.start),E=w.x*M.y-w.y*M.x;if(mn(E))return!1;const R=(C.x*M.y-C.y*M.x)/E,I=-(w.x*C.y-w.y*C.x)/E;if(R<0||R>1||I<0||I>1)return!1;const D=b.start.z+w.z*R,L=A.start.z+M.z*I;return mn(D-L)?(S&&(S.start.copy(b.start).addScaledVector(w,R),S.end.copy(b.start).addScaledVector(w,R)),!0):!1}else return g.isDegenerateIntoPoint?p(x,g,S):y(g,x,S,T);else{if(x.isDegenerateIntoPoint)return g.isDegenerateIntoPoint?g.a.distanceToSquared(x.a)<ef?(S&&(S.start.copy(x.a),S.end.copy(x.a)),!0):!1:g.isDegenerateIntoSegment?p(g,x,S):m(g,x,S);if(g.isDegenerateIntoPoint)return m(x,g,S);if(g.isDegenerateIntoSegment)return y(x,g,S,T)}}return function(g,S=null,T=!1){this.needsUpdate&&this.update(),g.isExtendedTriangle?g.needsUpdate&&g.update():(s.copy(g),s.update(),g=s);const b=v(this,g,S,T);if(b!==void 0)return b;const A=this.plane,w=g.plane;let M=w.distanceToPoint(this.a),C=w.distanceToPoint(this.b),E=w.distanceToPoint(this.c);mn(M)&&(M=0),mn(C)&&(C=0),mn(E)&&(E=0);const R=M*C,I=M*E;if(R>0&&I>0)return!1;let D=A.distanceToPoint(g.a),L=A.distanceToPoint(g.b),k=A.distanceToPoint(g.c);mn(D)&&(D=0),mn(L)&&(L=0),mn(k)&&(k=0);const B=D*L,z=D*k;if(B>0&&z>0)return!1;i.copy(A.normal),r.copy(w.normal);const W=i.cross(r);let J=0,ot=Math.abs(W.x);const St=Math.abs(W.y);St>ot&&(ot=St,J=1),Math.abs(W.z)>ot&&(J=2);const yt=iM[J],Z=this.a[yt],j=this.b[yt],ct=this.c[yt],pt=g.a[yt],Mt=g.b[yt],Bt=g.c[yt];if(_(this,Z,j,ct,R,I,M,C,E,u,a))return f(this,g,S,T);if(_(g,pt,Mt,Bt,B,z,D,L,k,h,c))return f(this,g,S,T);if(u.y<u.x){const te=u.y;u.y=u.x,u.x=te,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){const te=h.y;h.y=h.x,h.x=te,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(S&&(h.x>u.x?S.start.copy(c.start):S.start.copy(a.start),h.y<u.y?S.end.copy(c.end):S.end.copy(a.end)),!0)}})();In.prototype.distanceToPoint=(function(){const s=new N;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})();In.prototype.distanceToTriangle=(function(){const s=new N,t=new N,e=["a","b","c"],n=new qn,i=new qn;return function(o,a=null,c=null){const l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f;const d=e[h],_=o[d];this.closestPointToPoint(_,s),f=_.distanceToSquared(s),f<u&&(u=f,a&&a.copy(s),c&&c.copy(_));const y=this[d];o.closestPointToPoint(y,s),f=y.distanceToSquared(s),f<u&&(u=f,a&&a.copy(y),c&&c.copy(s))}for(let h=0;h<3;h++){const f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let _=0;_<3;_++){const y=e[_],m=e[(_+1)%3];i.set(o[y],o[m]),gu(n,i,s,t);const p=s.distanceToSquared(t);p<u&&(u=p,a&&a.copy(s),c&&c.copy(t))}}return Math.sqrt(u)}})();class je{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new jt,this.invMatrix=new jt,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new hi),this.alignedSatBounds=new Array(3).fill().map(()=>new hi),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}je.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){const f=1*l|2*u|4*h,d=i[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){const u=o[l],h=r[l],f=1<<l,d=i[f];u.subVectors(a,d),h.setFromPoints(u,i)}const c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();je.prototype.intersectsBox=(function(){const s=new hi;return function(e){this.needsUpdate&&this.update();const n=e.min,i=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){const l=o[c],u=r[c];if(s.setFromBox(l,e),u.isSeparated(s))return!1}return!0}})();je.prototype.intersectsTriangle=(function(){const s=new In,t=new Array(3),e=new hi,n=new hi,i=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);const a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){const d=a[f],_=c[f];if(e.setFromPoints(_,t),d.isSeparated(e))return!1}const l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){const d=l[f],_=u[f];if(e.setFromPoints(_,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){const d=c[f];for(let _=0;_<4;_++){const y=u[_];if(i.crossVectors(d,y),e.setFromPoints(i,t),n.setFromPoints(i,h),e.isSeparated(n))return!1}}return!0}})();je.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();je.prototype.distanceToPoint=(function(){const s=new N;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})();je.prototype.distanceToBox=(function(){const s=["x","y","z"],t=new Array(12).fill().map(()=>new qn),e=new Array(12).fill().map(()=>new qn),n=new N,i=new N;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.clampPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;const u=a*a,h=o.min,f=o.max,d=this.points;let _=1/0;for(let m=0;m<8;m++){const p=d[m];i.copy(p).clamp(h,f);const v=p.distanceToSquared(i);if(v<_&&(_=v,c&&c.copy(p),l&&l.copy(i),v<u))return Math.sqrt(v)}let y=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){const x=(m+1)%3,g=(m+2)%3,S=p<<x|v<<g,T=1<<m|p<<x|v<<g,b=d[S],A=d[T];t[y].set(b,A);const M=s[m],C=s[x],E=s[g],R=e[y],I=R.start,D=R.end;I[M]=h[M],I[C]=p?h[C]:f[C],I[E]=v?h[E]:f[E],D[M]=f[M],D[C]=p?h[C]:f[C],D[E]=v?h[E]:f[E],y++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?f.x:h.x,i.y=p?f.y:h.y,i.z=v?f.z:h.z,this.closestPointToPoint(i,n);const x=i.distanceToSquared(n);if(x<_&&(_=x,c&&c.copy(n),l&&l.copy(i),x<u))return Math.sqrt(x)}for(let m=0;m<12;m++){const p=t[m];for(let v=0;v<12;v++){const x=e[v];gu(p,x,n,i);const g=n.distanceToSquared(i);if(g<_&&(_=g,c&&c.copy(n),l&&l.copy(i),g<u))return Math.sqrt(g)}}return Math.sqrt(_)}})();class sM extends pu{constructor(){super(()=>new In)}}const yn=new sM,dr=new N,Lc=new N;function rM(s,t,e={},n=0,i=1/0){const r=n*n,o=i*i;let a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:u=>(dr.copy(t).clamp(u.min,u.max),dr.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,dr);const f=t.distanceToSquared(dr);return f<a&&(Lc.copy(dr),a=f,c=h),f<r}}),a===1/0)return null;const l=Math.sqrt(a);return e.point?e.point.copy(Lc):e.point=Lc.clone(),e.distance=l,e.faceIndex=c,e}const Oo=parseInt(Vr)>=169,oM=parseInt(Vr)<=161,Wi=new N,Xi=new N,qi=new N,zo=new st,ko=new st,Ho=new st,nf=new N,sf=new N,rf=new N,pr=new N;function aM(s,t,e,n,i,r,o,a){let c;if(r===Xe?c=s.intersectTriangle(n,e,t,!0,i):c=s.intersectTriangle(t,e,n,r!==_n,i),c===null)return null;const l=s.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function of(s,t,e,n,i,r,o,a,c,l,u){Wi.fromBufferAttribute(t,r),Xi.fromBufferAttribute(t,o),qi.fromBufferAttribute(t,a);const h=aM(s,Wi,Xi,qi,pr,c,l,u);if(h){if(n){zo.fromBufferAttribute(n,r),ko.fromBufferAttribute(n,o),Ho.fromBufferAttribute(n,a),h.uv=new st;const d=Ie.getInterpolation(pr,Wi,Xi,qi,zo,ko,Ho,h.uv);Oo||(h.uv=d)}if(i){zo.fromBufferAttribute(i,r),ko.fromBufferAttribute(i,o),Ho.fromBufferAttribute(i,a),h.uv1=new st;const d=Ie.getInterpolation(pr,Wi,Xi,qi,zo,ko,Ho,h.uv1);Oo||(h.uv1=d),oM&&(h.uv2=h.uv1)}if(e){nf.fromBufferAttribute(e,r),sf.fromBufferAttribute(e,o),rf.fromBufferAttribute(e,a),h.normal=new N;const d=Ie.getInterpolation(pr,Wi,Xi,qi,nf,sf,rf,h.normal);h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1),Oo||(h.normal=d)}const f={a:r,b:o,c:a,normal:new N,materialIndex:0};if(Ie.getNormal(Wi,Xi,qi,f.normal),h.face=f,h.faceIndex=r,Oo){const d=new N;Ie.getBarycoord(pr,Wi,Xi,qi,d),h.barycoord=d}}return h}function af(s){return s&&s.isMaterial?s.side:s}function Pa(s,t,e,n,i,r,o){const a=n*3;let c=a+0,l=a+1,u=a+2;const{index:h,groups:f}=s;s.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));const{position:d,normal:_,uv:y,uv1:m}=s.attributes;if(Array.isArray(t)){const p=n*3;for(let v=0,x=f.length;v<x;v++){const{start:g,count:S,materialIndex:T}=f[v];if(p>=g&&p<g+S){const b=af(t[T]),A=of(e,d,_,y,m,c,l,u,b,r,o);if(A)if(A.faceIndex=n,A.face.materialIndex=T,i)i.push(A);else return A}}}else{const p=af(t),v=of(e,d,_,y,m,c,l,u,p,r,o);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function Le(s,t,e,n){const i=s.a,r=s.b,o=s.c;let a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function cM(s,t,e,n,i,r,o,a){const{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++)Pa(c,t,e,u,r,o,a)}function lM(s,t,e,n,i,r,o){const{geometry:a,_indirectBuffer:c}=s;let l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=Pa(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function uM(s,t,e,n,i,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=s,h=t+s;u<h;u++){let f;if(f=u,Le(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function hM(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position;let r,o,a,c,l=0;const u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,_=!1){const y=f*2;if(Se(y,a)){const m=De(f,o),p=We(y,a);let v=1/0,x=1/0,g=1/0,S=-1/0,T=-1/0,b=-1/0;for(let A=3*m,w=3*(m+p);A<w;A++){let M=n[A];const C=i.getX(M),E=i.getY(M),R=i.getZ(M);C<v&&(v=C),C>S&&(S=C),E<x&&(x=E),E>T&&(T=E),R<g&&(g=R),R>b&&(b=R)}return c[f+0]!==v||c[f+1]!==x||c[f+2]!==g||c[f+3]!==S||c[f+4]!==T||c[f+5]!==b?(c[f+0]=v,c[f+1]=x,c[f+2]=g,c[f+3]=S,c[f+4]=T,c[f+5]=b,!0):!1}else{const m=Ee(f),p=Te(f,o);let v=_,x=!1,g=!1;if(t){if(!v){const M=m/we+d/hn,C=p/we+d/hn;x=t.has(M),g=t.has(C),v=!x&&!g}}else x=!0,g=!0;const S=v||x,T=v||g;let b=!1;S&&(b=h(m,d,v));let A=!1;T&&(A=h(p,d,v));const w=b||A;if(w)for(let M=0;M<3;M++){const C=m+M,E=p+M,R=c[C],I=c[C+3],D=c[E],L=c[E+3];c[f+M]=R<D?R:D,c[f+M+3]=I>L?I:L}return w}}}function Sn(s,t,e,n,i){let r,o,a,c,l,u;const h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,_=e.origin.x,y=e.origin.y,m=e.origin.z;let p=t[s],v=t[s+3],x=t[s+1],g=t[s+3+1],S=t[s+2],T=t[s+3+2];return h>=0?(r=(p-_)*h,o=(v-_)*h):(r=(v-_)*h,o=(p-_)*h),f>=0?(a=(x-y)*f,c=(g-y)*f):(a=(g-y)*f,c=(x-y)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(S-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(S-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=i&&o>=n)}function fM(s,t,e,n,i,r,o,a){const{geometry:c,_indirectBuffer:l}=s;for(let u=n,h=n+i;u<h;u++){let f=l?l[u]:u;Pa(c,t,e,f,r,o,a)}}function dM(s,t,e,n,i,r,o){const{geometry:a,_indirectBuffer:c}=s;let l=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=Pa(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function pM(s,t,e,n,i,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=s,h=t+s;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),Le(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function mM(s,t,e,n,i,r,o){ae.setBuffer(s._roots[t]),Sn(0,ae.float32Array,n,r,o)&&Ol(0,s,e,n,i,r,o),ae.clearBuffer()}function Ol(s,t,e,n,i,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=ae,u=s*2;if(Se(u,c)){const f=De(s,l),d=We(u,c);cM(t,e,n,f,d,i,r,o)}else{const f=Ee(s);Sn(f,a,n,r,o)&&Ol(f,t,e,n,i,r,o);const d=Te(s,l);Sn(d,a,n,r,o)&&Ol(d,t,e,n,i,r,o)}}const gM=["x","y","z"];function _M(s,t,e,n,i,r){ae.setBuffer(s._roots[t]);let o=null;return Sn(0,ae.float32Array,n,i,r)&&(o=zl(0,s,e,n,i,r)),ae.clearBuffer(),o}function zl(s,t,e,n,i,r){const{float32Array:o,uint16Array:a,uint32Array:c}=ae;let l=s*2;if(Se(l,a)){const h=De(s,c),f=We(l,a);return lM(t,e,n,h,f,i,r)}else{const h=fu(s,c),f=gM[h],_=n.direction[f]>=0;let y,m;_?(y=Ee(s),m=Te(s,c)):(y=Te(s,c),m=Ee(s));const v=Sn(y,o,n,i,r)?zl(y,t,e,n,i,r):null;if(v){const S=v.point[f];if(_?S<=o[m+h]:S>=o[m+h+3])return v}const g=Sn(m,o,n,i,r)?zl(m,t,e,n,i,r):null;return v&&g?v.distance<=g.distance?v:g:v||g||null}}const Vo=new me,Ps=new In,Is=new In,mr=new jt,cf=new je,Go=new je;function xM(s,t,e,n){ae.setBuffer(s._roots[t]);const i=kl(0,s,e,n);return ae.clearBuffer(),i}function kl(s,t,e,n,i=null){const{float32Array:r,uint16Array:o,uint32Array:a}=ae;let c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),cf.set(e.boundingBox.min,e.boundingBox.max,n),i=cf),Se(c,o)){const u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,_=e.attributes.position,y=De(s,a),m=We(c,o);if(mr.copy(n).invert(),e.boundsTree)return ye(s,r,Go),Go.matrix.copy(mr),Go.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Go.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let x=y*3,g=(m+y)*3;x<g;x+=3)if(Le(Is,x,h,f),Is.needsUpdate=!0,v.intersectsTriangle(Is))return!0;return!1}});{const p=Ca(e);for(let v=y*3,x=(m+y)*3;v<x;v+=3){Le(Ps,v,h,f),Ps.a.applyMatrix4(mr),Ps.b.applyMatrix4(mr),Ps.c.applyMatrix4(mr),Ps.needsUpdate=!0;for(let g=0,S=p*3;g<S;g+=3)if(Le(Is,g,d,_),Is.needsUpdate=!0,Ps.intersectsTriangle(Is))return!0}}}else{const u=Ee(s),h=Te(s,a);return ye(u,r,Vo),!!(i.intersectsBox(Vo)&&kl(u,t,e,n,i)||(ye(h,r,Vo),i.intersectsBox(Vo)&&kl(h,t,e,n,i)))}}const Wo=new jt,Uc=new je,gr=new je,vM=new N,yM=new N,MM=new N,SM=new N;function bM(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Uc.set(t.boundingBox.min,t.boundingBox.max,e),Uc.needsUpdate=!0;const a=s.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=yn.getPrimitive(),d=yn.getPrimitive();let _=vM,y=yM,m=null,p=null;i&&(m=MM,p=SM);let v=1/0,x=null,g=null;return Wo.copy(e).invert(),gr.matrix.copy(Wo),s.shapecast({boundsTraverseOrder:S=>Uc.distanceToBox(S),intersectsBounds:(S,T,b)=>b<v&&b<o?(T&&(gr.min.copy(S.min),gr.max.copy(S.max),gr.needsUpdate=!0),!0):!1,intersectsRange:(S,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:A=>gr.distanceToBox(A),intersectsBounds:(A,w,M)=>M<v&&M<o,intersectsRange:(A,w)=>{for(let M=A,C=A+w;M<C;M++){Le(d,3*M,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=S,R=S+T;E<R;E++){Le(f,3*E,l,c),f.needsUpdate=!0;const I=f.distanceToTriangle(d,_,m);if(I<v&&(y.copy(_),p&&p.copy(m),v=I,x=E,g=M),I<r)return!0}}}});{const b=Ca(t);for(let A=0,w=b;A<w;A++){Le(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=S,C=S+T;M<C;M++){Le(f,3*M,l,c),f.needsUpdate=!0;const E=f.distanceToTriangle(d,_,m);if(E<v&&(y.copy(_),p&&p.copy(m),v=E,x=M,g=A),E<r)return!0}}}}}),yn.releasePrimitive(f),yn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Wo),y.applyMatrix4(Wo),i.distance=y.sub(i.point).length(),i.faceIndex=g),n)}function wM(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position;let r,o,a,c,l=0;const u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,_=!1){const y=f*2;if(Se(y,a)){const m=De(f,o),p=We(y,a);let v=1/0,x=1/0,g=1/0,S=-1/0,T=-1/0,b=-1/0;for(let A=m,w=m+p;A<w;A++){const M=3*s.resolveTriangleIndex(A);for(let C=0;C<3;C++){let E=M+C;E=n?n[E]:E;const R=i.getX(E),I=i.getY(E),D=i.getZ(E);R<v&&(v=R),R>S&&(S=R),I<x&&(x=I),I>T&&(T=I),D<g&&(g=D),D>b&&(b=D)}}return c[f+0]!==v||c[f+1]!==x||c[f+2]!==g||c[f+3]!==S||c[f+4]!==T||c[f+5]!==b?(c[f+0]=v,c[f+1]=x,c[f+2]=g,c[f+3]=S,c[f+4]=T,c[f+5]=b,!0):!1}else{const m=Ee(f),p=Te(f,o);let v=_,x=!1,g=!1;if(t){if(!v){const M=m/we+d/hn,C=p/we+d/hn;x=t.has(M),g=t.has(C),v=!x&&!g}}else x=!0,g=!0;const S=v||x,T=v||g;let b=!1;S&&(b=h(m,d,v));let A=!1;T&&(A=h(p,d,v));const w=b||A;if(w)for(let M=0;M<3;M++){const C=m+M,E=p+M,R=c[C],I=c[C+3],D=c[E],L=c[E+3];c[f+M]=R<D?R:D,c[f+M+3]=I>L?I:L}return w}}}function EM(s,t,e,n,i,r,o){ae.setBuffer(s._roots[t]),Sn(0,ae.float32Array,n,r,o)&&Hl(0,s,e,n,i,r,o),ae.clearBuffer()}function Hl(s,t,e,n,i,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=ae,u=s*2;if(Se(u,c)){const f=De(s,l),d=We(u,c);fM(t,e,n,f,d,i,r,o)}else{const f=Ee(s);Sn(f,a,n,r,o)&&Hl(f,t,e,n,i,r,o);const d=Te(s,l);Sn(d,a,n,r,o)&&Hl(d,t,e,n,i,r,o)}}const TM=["x","y","z"];function AM(s,t,e,n,i,r){ae.setBuffer(s._roots[t]);let o=null;return Sn(0,ae.float32Array,n,i,r)&&(o=Vl(0,s,e,n,i,r)),ae.clearBuffer(),o}function Vl(s,t,e,n,i,r){const{float32Array:o,uint16Array:a,uint32Array:c}=ae;let l=s*2;if(Se(l,a)){const h=De(s,c),f=We(l,a);return dM(t,e,n,h,f,i,r)}else{const h=fu(s,c),f=TM[h],_=n.direction[f]>=0;let y,m;_?(y=Ee(s),m=Te(s,c)):(y=Te(s,c),m=Ee(s));const v=Sn(y,o,n,i,r)?Vl(y,t,e,n,i,r):null;if(v){const S=v.point[f];if(_?S<=o[m+h]:S>=o[m+h+3])return v}const g=Sn(m,o,n,i,r)?Vl(m,t,e,n,i,r):null;return v&&g?v.distance<=g.distance?v:g:v||g||null}}const Xo=new me,Ds=new In,Ls=new In,_r=new jt,lf=new je,qo=new je;function RM(s,t,e,n){ae.setBuffer(s._roots[t]);const i=Gl(0,s,e,n);return ae.clearBuffer(),i}function Gl(s,t,e,n,i=null){const{float32Array:r,uint16Array:o,uint32Array:a}=ae;let c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),lf.set(e.boundingBox.min,e.boundingBox.max,n),i=lf),Se(c,o)){const u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,_=e.attributes.position,y=De(s,a),m=We(c,o);if(_r.copy(n).invert(),e.boundsTree)return ye(s,r,qo),qo.matrix.copy(_r),qo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>qo.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let x=y,g=m+y;x<g;x++)if(Le(Ls,3*t.resolveTriangleIndex(x),h,f),Ls.needsUpdate=!0,v.intersectsTriangle(Ls))return!0;return!1}});{const p=Ca(e);for(let v=y,x=m+y;v<x;v++){const g=t.resolveTriangleIndex(v);Le(Ds,3*g,h,f),Ds.a.applyMatrix4(_r),Ds.b.applyMatrix4(_r),Ds.c.applyMatrix4(_r),Ds.needsUpdate=!0;for(let S=0,T=p*3;S<T;S+=3)if(Le(Ls,S,d,_),Ls.needsUpdate=!0,Ds.intersectsTriangle(Ls))return!0}}}else{const u=Ee(s),h=Te(s,a);return ye(u,r,Xo),!!(i.intersectsBox(Xo)&&Gl(u,t,e,n,i)||(ye(h,r,Xo),i.intersectsBox(Xo)&&Gl(h,t,e,n,i)))}}const Yo=new jt,Nc=new je,xr=new je,CM=new N,PM=new N,IM=new N,DM=new N;function LM(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Nc.set(t.boundingBox.min,t.boundingBox.max,e),Nc.needsUpdate=!0;const a=s.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=yn.getPrimitive(),d=yn.getPrimitive();let _=CM,y=PM,m=null,p=null;i&&(m=IM,p=DM);let v=1/0,x=null,g=null;return Yo.copy(e).invert(),xr.matrix.copy(Yo),s.shapecast({boundsTraverseOrder:S=>Nc.distanceToBox(S),intersectsBounds:(S,T,b)=>b<v&&b<o?(T&&(xr.min.copy(S.min),xr.max.copy(S.max),xr.needsUpdate=!0),!0):!1,intersectsRange:(S,T)=>{if(t.boundsTree){const b=t.boundsTree;return b.shapecast({boundsTraverseOrder:A=>xr.distanceToBox(A),intersectsBounds:(A,w,M)=>M<v&&M<o,intersectsRange:(A,w)=>{for(let M=A,C=A+w;M<C;M++){const E=b.resolveTriangleIndex(M);Le(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=S,I=S+T;R<I;R++){const D=s.resolveTriangleIndex(R);Le(f,3*D,l,c),f.needsUpdate=!0;const L=f.distanceToTriangle(d,_,m);if(L<v&&(y.copy(_),p&&p.copy(m),v=L,x=R,g=M),L<r)return!0}}}})}else{const b=Ca(t);for(let A=0,w=b;A<w;A++){Le(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=S,C=S+T;M<C;M++){const E=s.resolveTriangleIndex(M);Le(f,3*E,l,c),f.needsUpdate=!0;const R=f.distanceToTriangle(d,_,m);if(R<v&&(y.copy(_),p&&p.copy(m),v=R,x=M,g=A),R<r)return!0}}}}}),yn.releasePrimitive(f),yn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=x,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Yo),y.applyMatrix4(Yo),i.distance=y.sub(i.point).length(),i.faceIndex=g),n)}function uf(s,t,e){return s===null?null:(s.point.applyMatrix4(t.matrixWorld),s.distance=s.point.distanceTo(e.ray.origin),s.object=t,s)}const $o=new je,Zo=new Gr,hf=new N,ff=new jt,df=new N,Fc=["getX","getY","getZ"];class xa extends tM{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,i=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:i,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));const a=new xa(e,{...n,[hu]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const l=e.getIndex();if(l===null){const u=new Me(t.index,1,!1);e.setIndex(u)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return a;function c(l){for(let u=0;u<l.length;u++){const h=l[u],f=new Uint32Array(h),d=new Uint16Array(h);for(let _=0,y=h.byteLength/hn;_<y;_++){const m=we*_,p=2*m;Se(p,d)||(f[m+6]=f[m+6]/we-_)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=(r?r[t]:t)*3;let u=l+0,h=l+1,f=l+2;a&&(u=a[u],h=a[h],f=a[f]);for(let d=0;d<3;d++){const _=o[Fc[d]](u),y=o[Fc[d]](h),m=o[Fc[d]](f);let p=_;y<p&&(p=y),m<p&&(p=m);let v=_;y>v&&(v=y),m>v&&(v=m),e[n+d]=p,e[n+d+3]=v}return e}computePrimitiveBounds(t,e,n){const i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=o.array,u=o.offset||0;let h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);const f=["getX","getY","getZ"],d=n.offset;for(let _=t,y=t+e;_<y;_++){const p=(r?r[_]:_)*3,v=(_-d)*6;let x=p+0,g=p+1,S=p+2;a&&(x=a[x],g=a[g],S=a[S]),c||(x=x*h+u,g=g*h+u,S=S*h+u);for(let T=0;T<3;T++){let b,A,w;c?(b=o[f[T]](x),A=o[f[T]](g),w=o[f[T]](S)):(b=l[x+T],A=l[g+T],w=l[S+T]);let M=b;A<M&&(M=A),w<M&&(M=w);let C=b;A>C&&(C=A),w>C&&(C=w);const E=(C-M)/2,R=T*2;n[v+R+0]=M+E,n[v+R+1]=E+(Math.abs(M)+E)*oa}}return n}raycastObject3D(t,e,n=[]){const{material:i}=t;if(i===void 0)return;ff.copy(t.matrixWorld).invert(),Zo.copy(e.ray).applyMatrix4(ff),df.setFromMatrixScale(t.matrixWorld),hf.copy(Zo.direction).multiply(df);const r=hf.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(Zo,i,o,a);c=uf(c,t,e),c&&n.push(c)}else{const c=this.raycast(Zo,i,o,a);for(let l=0,u=c.length;l<u;l++){const h=uf(c[l],t,e);h&&n.push(h)}}return n}refit(t=null){return(this.indirect?wM:hM)(this,t)}raycast(t,e=Wn,n=0,i=1/0){const r=this._roots,o=[],a=this.indirect?EM:mM;for(let c=0,l=r.length;c<l;c++)a(this,c,e,t,o,n,i);return o}raycastFirst(t,e=Wn,n=0,i=1/0){const r=this._roots;let o=null;const a=this.indirect?AM:_M;for(let c=0,l=r.length;c<l;c++){const u=a(this,c,e,t,n,i);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1;const i=this._roots,r=this.indirect?RM:xM;for(let o=0,a=i.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=yn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?pM:uM});return yn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:r}=n;const o=yn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=yn.getPrimitive(),u=t.geometry.index,h=t.geometry.attributes.position;if(r){if(!(t instanceof xa))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const f=(d,_,y,m,p,v,x,g)=>{for(let S=y,T=y+m;S<T;S++){const b=t.resolveTriangleIndex(S);Le(l,b*3,u,h),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let A=d,w=d+_;A<w;A++){const M=this.resolveTriangleIndex(A);if(Le(o,M*3,a,c),o.needsUpdate=!0,r(o,l,M,b,p,v,x,g))return!0}}return!1};if(i){const d=i;i=function(_,y,m,p,v,x,g,S){return d(_,y,m,p,v,x,g,S)?!0:f(_,y,m,p,v,x,g,S)}}else i=f}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return $o.set(t.min,t.max,e),$o.needsUpdate=!0,this.shapecast({intersectsBounds:n=>$o.intersectsBox(n),intersectsTriangle:n=>$o.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},r=0,o=1/0){return(this.indirect?LM:bM)(this,t,e,n,i,r,o)}closestPointToPoint(t,e={},n=0,i=1/0){return rM(this,t,e,n,i)}}const Us={Mesh:Kt.prototype.raycast,Line:wa.prototype.raycast,LineSegments:Xf.prototype.raycast,LineLoop:qf.prototype.raycast,Points:Yf.prototype.raycast,BatchedMesh:pm.prototype.raycast},Ue=new Kt,Ko=[];function UM(s,t){if(this.isBatchedMesh)NM.call(this,s,t);else{const{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,s,t);else{let n;if(this instanceof Kt)n=Us.Mesh;else if(this instanceof Xf)n=Us.LineSegments;else if(this instanceof qf)n=Us.LineLoop;else if(this instanceof wa)n=Us.Line;else if(this instanceof Yf)n=Us.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,s,t)}}}function NM(s,t){if(this.boundsTrees){const e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Ue.material=this.material,Ue.geometry=this.geometry;const o=Ue.geometry.boundsTree,a=Ue.geometry.drawRange;Ue.geometry.boundingSphere===null&&(Ue.geometry.boundingSphere=new nn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;const u=n[c].geometryIndex;if(Ue.geometry.boundsTree=e[u],this.getMatrixAt(c,Ue.matrixWorld).premultiply(r),!Ue.geometry.boundsTree){this.getBoundingBoxAt(u,Ue.geometry.boundingBox),this.getBoundingSphereAt(u,Ue.geometry.boundingSphere);const h=i[u];Ue.geometry.setDrawRange(h.start,h.count)}Ue.raycast(s,Ko);for(let h=0,f=Ko.length;h<f;h++){const d=Ko[h];d.object=this,d.batchId=c,t.push(d)}Ko.length=0}Ue.geometry.boundsTree=o,Ue.geometry.drawRange=a,Ue.material=null,Ue.geometry=null}else Us.BatchedMesh.call(this,s,t)}function FM(s={}){const{type:t=xa}=s;return this.boundsTree=new t(this,s),this.boundsTree}function BM(){this.boundsTree=null}const pf=new me,Jo=new N;class xd extends s0{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ne(t,3)),this.setAttribute("uv",new ne(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const n=new Il(e,6,1);return this.setAttribute("instanceStart",new Vn(n,3,0)),this.setAttribute("instanceEnd",new Vn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const n=new Il(e,6,1);return this.setAttribute("instanceColorStart",new Vn(n,3,0)),this.setAttribute("instanceColorEnd",new Vn(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Zm(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),pf.setFromBufferAttribute(e),this.boundingBox.union(pf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Jo.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Jo)),Jo.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jo));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}vt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new st(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};en.line={uniforms:Ql.merge([vt.common,vt.fog,vt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class _u extends Mn{constructor(t){super({type:"LineMaterial",uniforms:Ql.clone(en.line.uniforms),vertexShader:en.line.vertexShader,fragmentShader:en.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Bc=new fe,mf=new N,gf=new N,Ne=new fe,Fe=new fe,Fn=new fe,Oc=new N,zc=new jt,Be=new qn,_f=new N,jo=new me,Qo=new nn,Bn=new fe;let kn,Ji;function xf(s,t,e){return Bn.set(0,0,-t,1).applyMatrix4(s.projectionMatrix),Bn.multiplyScalar(1/Bn.w),Bn.x=Ji/e.width,Bn.y=Ji/e.height,Bn.applyMatrix4(s.projectionMatrixInverse),Bn.multiplyScalar(1/Bn.w),Math.abs(Math.max(Bn.x,Bn.y))}function OM(s,t){const e=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,c=o;a<c;a++){Be.start.fromBufferAttribute(i,a),Be.end.fromBufferAttribute(r,a),Be.applyMatrix4(e);const l=new N,u=new N;kn.distanceSqToSegment(Be.start,Be.end,u,l),u.distanceTo(l)<Ji*.5&&t.push({point:u,pointOnLine:l,distance:kn.origin.distanceTo(u),object:s,face:null,faceIndex:a,uv:null,uv1:null})}}function zM(s,t,e){const n=t.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-t.near;kn.at(1,Fn),Fn.w=1,Fn.applyMatrix4(t.matrixWorldInverse),Fn.applyMatrix4(n),Fn.multiplyScalar(1/Fn.w),Fn.x*=r.x/2,Fn.y*=r.y/2,Fn.z=0,Oc.copy(Fn),zc.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,d=u;f<d;f++){if(Ne.fromBufferAttribute(c,f),Fe.fromBufferAttribute(l,f),Ne.w=1,Fe.w=1,Ne.applyMatrix4(zc),Fe.applyMatrix4(zc),Ne.z>h&&Fe.z>h)continue;if(Ne.z>h){const x=Ne.z-Fe.z,g=(Ne.z-h)/x;Ne.lerp(Fe,g)}else if(Fe.z>h){const x=Fe.z-Ne.z,g=(Fe.z-h)/x;Fe.lerp(Ne,g)}Ne.applyMatrix4(n),Fe.applyMatrix4(n),Ne.multiplyScalar(1/Ne.w),Fe.multiplyScalar(1/Fe.w),Ne.x*=r.x/2,Ne.y*=r.y/2,Fe.x*=r.x/2,Fe.y*=r.y/2,Be.start.copy(Ne),Be.start.z=0,Be.end.copy(Fe),Be.end.z=0;const y=Be.closestPointToPointParameter(Oc,!0);Be.at(y,_f);const m=Sa.lerp(Ne.z,Fe.z,y),p=m>=-1&&m<=1,v=Oc.distanceTo(_f)<Ji*.5;if(p&&v){Be.start.fromBufferAttribute(c,f),Be.end.fromBufferAttribute(l,f),Be.start.applyMatrix4(o),Be.end.applyMatrix4(o);const x=new N,g=new N;kn.distanceSqToSegment(Be.start,Be.end,g,x),e.push({point:g,pointOnLine:x,distance:kn.origin.distanceTo(g),object:s,face:null,faceIndex:f,uv:null,uv1:null})}}}class kM extends Kt{constructor(t=new xd,e=new _u({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)mf.fromBufferAttribute(e,o),gf.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+mf.distanceTo(gf);const r=new Il(i,2,1);return t.setAttribute("instanceDistanceStart",new Vn(r,1,0)),t.setAttribute("instanceDistanceEnd",new Vn(r,1,1)),this}raycast(t,e){const n=this.material.worldUnits,i=t.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;kn=t.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;Ji=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Qo.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=Ji*.5;else{const h=Math.max(i.near,Qo.distanceToPoint(kn.origin));l=xf(i,h,c.resolution)}if(Qo.radius+=l,kn.intersectsSphere(Qo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),jo.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Ji*.5;else{const h=Math.max(i.near,jo.distanceToPoint(kn.origin));u=xf(i,h,c.resolution)}jo.expandByScalar(u),kn.intersectsBox(jo)!==!1&&(n?OM(this,e):zM(this,i,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Bc),this.material.uniforms.resolution.value.set(Bc.z,Bc.w))}}class vd extends xd{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setPositions(n),this}setColors(t){const e=t.length-3,n=new Float32Array(2*e);for(let i=0;i<e;i+=3)n[2*i]=t[i],n[2*i+1]=t[i+1],n[2*i+2]=t[i+2],n[2*i+3]=t[i+3],n[2*i+4]=t[i+4],n[2*i+5]=t[i+5];return super.setColors(n),this}setFromPoints(t){const e=t.length-1,n=new Float32Array(6*e);for(let i=0;i<e;i++)n[6*i]=t[i].x,n[6*i+1]=t[i].y,n[6*i+2]=t[i].z||0,n[6*i+3]=t[i+1].x,n[6*i+4]=t[i+1].y,n[6*i+5]=t[i+1].z||0;return super.setPositions(n),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class HM extends kM{constructor(t=new vd,e=new _u({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}const ta=22,VM=26,GM=[[0,0],[0,.05],[0,.1],[-.04,.05],[.04,.05]];Kt.prototype.raycast=UM;ue.prototype.computeBoundsTree=FM;ue.prototype.disposeBoundsTree=BM;class WM{attached=!1;wasHeld=!1;spaceHeld=!1;anchor=new N;length=0;flash=0;constructor(t,e,n){this.scene=t,this.walk=e,this.solids=n,this.targets=[];for(const i of n)i.traverse(r=>{if(!r.isMesh||!r.geometry?.attributes?.position)return;const o=r.geometry;(o.index?o.index.count:o.attributes.position.count)/3<300||(o.boundsTree||o.computeBoundsTree(),this.targets.push(r))});this.ray=new o0,this.ray.far=VM,this.ray.firstHitOnly=!0,this.center=new st(0,0),this.tmp=new N,this.radial=new N,this.hand=new N,this.mid=new N,this.positions=new Float32Array((ta+1)*3);for(let i=0;i<=ta;i++)this.positions[i*3]=0,this.positions[i*3+1]=-100-i*.01,this.positions[i*3+2]=0;this.geometry=new vd,this.geometry.setPositions(this.positions),this.material=new _u({color:15920868,linewidth:2.2,alphaToCoverage:!1,transparent:!0,opacity:.92}),this.material.resolution.set(innerWidth,innerHeight),this.line=new HM(this.geometry,this.material),this.line.visible=!1,this.line.frustumCulled=!1,t.add(this.line),this.reticle=document.querySelector("#reticle"),window.addEventListener("resize",()=>this.material.resolution.set(innerWidth,innerHeight))}aim(){for(const t of GM){this.center.set(t[0],t[1]),this.ray.setFromCamera(this.center,this.walk.eye);const e=this.ray.intersectObjects(this.targets,!1)[0];if(e&&e.point.y>=1.1)return this.center.set(0,0),e}return this.center.set(0,0),null}fire(t){this.attached=!0,this.walk.airborne=!0,this.walk.hook=e=>this.constrainStep(e),this.anchor.copy(t.point),this.rest=Math.max(1.6,t.distance*.62),this.length=t.distance*1.02,this.line.visible=!0}release(){this.attached=!1,this.line.visible=!1,this.walk.hook&&(this.walk.hook=null)}constrainStep(t){const e=this.walk,n=e.position;this.radial.copy(n).sub(this.anchor);const i=this.radial.length();if(!(i<.001)){if(this.radial.divideScalar(i),i>this.rest){const r=22*(i-this.rest)*t;e.velocity.x-=this.radial.x*r,e.vy-=this.radial.y*r,e.velocity.z-=this.radial.z*r;const a=(e.velocity.x*this.radial.x+e.vy*this.radial.y+e.velocity.z*this.radial.z)*(1-Math.exp(-3.6*t));e.velocity.x-=this.radial.x*a,e.vy-=this.radial.y*a,e.velocity.z-=this.radial.z*a}if(i>this.length){n.copy(this.anchor).addScaledVector(this.radial,this.length);const r=e.velocity.x*this.radial.x+e.vy*this.radial.y+e.velocity.z*this.radial.z;r>0&&(e.velocity.x-=this.radial.x*r,e.vy-=this.radial.y*r,e.velocity.z-=this.radial.z*r)}}}update(t,e,n){const i=this.walk,r=i.keys.has("Space");if(e&&!this.wasHeld&&!this.attached&&!n){const c=this.aim();c?this.fire(c):this.flash=1}if(this.wasHeld=e,this.attached&&r&&!this.spaceHeld&&(this.release(),i.airborne&&(i.vy=Math.max(i.vy+1.6,1.8))),this.spaceHeld=r,!e&&this.attached&&this.release(),n?this.line.visible=!1:this.attached&&(this.line.visible=!0),this.reticle&&(this.reticle.classList.toggle("hot",!!(!n&&!this.attached&&this._hot)),this.reticle.classList.toggle("on",this.attached),this.reticle.classList.toggle("miss",this.flash>.35)),this.flash=Math.max(0,this.flash-t*2.4),this._aimTick=(this._aimTick||0)+t,this._aimTick>.12&&!this.attached&&(this._aimTick=0,this._hot=!!this.aim()),!this.attached)return;const o=(i.keys.has("KeyW")?1:0)-(i.keys.has("KeyS")?1:0)+i.stick.y+i.pad.y,a=(i.keys.has("KeyD")?1:0)-(i.keys.has("KeyA")?1:0)+i.stick.x+i.pad.x;if(Math.abs(o)+Math.abs(a)>.08){const c=Math.cos(i.yaw),l=Math.sin(i.yaw),u=5.2*t;i.velocity.x+=(c*a-l*o)*u,i.velocity.z+=(-l*a-c*o)*u}this.drawLine()}drawLine(){const t=this.walk,e=t.eye;this.hand.set(.17,-.14,0).applyQuaternion(e.quaternion).add(e.position),this.radial.copy(t.position).sub(this.anchor);const i=Math.max(0,1-this.radial.length()/Math.max(this.length,.001))*this.length*.24+.02;for(let r=0;r<=ta;r++){const o=r/ta,a=this.hand.x+(this.anchor.x-this.hand.x)*o,c=this.hand.y+(this.anchor.y-this.hand.y)*o-Math.sin(o*Math.PI)*i,l=this.hand.z+(this.anchor.z-this.hand.z)*o;this.positions[r*3]=a,this.positions[r*3+1]=c,this.positions[r*3+2]=l}this.geometry.setPositions(this.positions)}}class XM extends i0{constructor(t){super(t),this.type=vn}parse(t){const o=function(A,w){switch(A){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},h=function(A,w,M){w=w||1024;let E=A.pos,R=-1,I=0,D="",L=String.fromCharCode.apply(null,new Uint16Array(A.subarray(E,E+128)));for(;0>(R=L.indexOf(`
`))&&I<w&&E<A.byteLength;)D+=L,I+=L.length,E+=128,L+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(E,E+128)));return-1<R?(A.pos+=I+R+1,D+L.slice(0,R)):!1},f=function(A){const w=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let D,L;for((A.pos>=A.byteLength||!(D=h(A)))&&o(1,"no header found"),(L=D.match(w))||o(3,"bad initial token"),I.valid|=1,I.programtype=L[1],I.string+=D+`
`;D=h(A),D!==!1;){if(I.string+=D+`
`,D.charAt(0)==="#"){I.comments+=D+`
`;continue}if((L=D.match(M))&&(I.gamma=parseFloat(L[1])),(L=D.match(C))&&(I.exposure=parseFloat(L[1])),(L=D.match(E))&&(I.valid|=2,I.format=L[1]),(L=D.match(R))&&(I.valid|=4,I.height=parseInt(L[1],10),I.width=parseInt(L[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},d=function(A,w,M){const C=w;if(C<8||C>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);C!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");const E=new Uint8Array(4*w*M);E.length||o(4,"unable to allocate buffer space");let R=0,I=0;const D=4*C,L=new Uint8Array(4),k=new Uint8Array(D);let B=M;for(;B>0&&I<A.byteLength;){I+4>A.byteLength&&o(1),L[0]=A[I++],L[1]=A[I++],L[2]=A[I++],L[3]=A[I++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=C)&&o(3,"bad rgbe scanline format");let z=0,W;for(;z<D&&I<A.byteLength;){W=A[I++];const ot=W>128;if(ot&&(W-=128),(W===0||z+W>D)&&o(3,"bad scanline data"),ot){const St=A[I++];for(let Tt=0;Tt<W;Tt++)k[z++]=St}else k.set(A.subarray(I,I+W),z),z+=W,I+=W}const J=C;for(let ot=0;ot<J;ot++){let St=0;E[R]=k[ot+St],St+=C,E[R+1]=k[ot+St],St+=C,E[R+2]=k[ot+St],St+=C,E[R+3]=k[ot+St],R+=4}B--}return E},_=function(A,w,M,C){const E=A[w+3],R=Math.pow(2,E-128)/255;M[C+0]=A[w+0]*R,M[C+1]=A[w+1]*R,M[C+2]=A[w+2]*R,M[C+3]=1},y=function(A,w,M,C){const E=A[w+3],R=Math.pow(2,E-128)/255;M[C+0]=yr.toHalfFloat(Math.min(A[w+0]*R,65504)),M[C+1]=yr.toHalfFloat(Math.min(A[w+1]*R,65504)),M[C+2]=yr.toHalfFloat(Math.min(A[w+2]*R,65504)),M[C+3]=yr.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const p=f(m),v=p.width,x=p.height,g=d(m.subarray(m.pos),v,x);let S,T,b;switch(this.type){case Ke:b=g.length/4;const A=new Float32Array(b*4);for(let M=0;M<b;M++)_(g,M*4,A,M*4);S=A,T=Ke;break;case vn:b=g.length/4;const w=new Uint16Array(b*4);for(let M=0;M<b;M++)y(g,M*4,w,M*4);S=w,T=vn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:x,data:S,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,n,i){function r(o,a){switch(o.type){case Ke:case vn:o.colorSpace=Ci,o.minFilter=Oe,o.magFilter=Oe,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,r,n,i)}}async function qM(s){const[e,n]=await Promise.all([new XM().loadAsync("./dusk.hdr"),new id().loadAsync("./cumulus.webp")]);e.mapping=aa,s.environment=e,s.environmentIntensity=.19,s.environmentRotation.y=2.28,n.wrapS=qs;const i=new Mn({uniforms:{sky:{value:e},clouds:{value:n}},depthWrite:!1,side:Xe,vertexShader:`
      varying vec3 ray;
      void main(){
        ray = position;
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform sampler2D sky, clouds;
      void main(){
        vec3 d = normalize(ray);
        float az = atan(d.x, -d.z) * .15915494;
        float a = max(0., asin(clamp(d.y, -1., 1.)) * .6366198);
        vec3 hdr = texture2D(sky, vec2(fract(.597 + az), .5 + .5*a)).rgb;
        float sun = pow(max(0., dot(d, normalize(vec3(.043,.09,-1.)))), 5.);
        float el = a * (1. + .24 * pow(1.-a, 2.));
        vec3 cover = texture2D(clouds, vec2(.382 + az - .025*sin(az*6.2831853), el)).rgb;
        float optical = smoothstep(.54,.91,cover.r / max(.01,cover.b));
        float lit = smoothstep(.62,.98,cover.r);
        vec3 blue = vec3(.028,.082,.215) * (.42+hdr.b*.26);
        vec3 peach = vec3(1.4,.32,.07) * sun + vec3(.185,.14,.26);
        vec3 skyColor = mix(blue, peach, exp(-a*8.8)) + hdr * vec3(.026,.020,.042);
        vec3 shade = mix(vec3(.091,.089,.19),vec3(.38,.10,.115),sun*exp(-a*3.));
        vec3 silver = mix(vec3(.31,.30,.55),vec3(2.85,.66,.165),sun);
        vec3 cloud = mix(shade, silver, lit) * (.22 + cover.r*cover.r);
        vec3 col = mix(skyColor, cloud, optical * smoothstep(.005,.08,a));
        col += sun * exp(-abs(a-.049)*17.) * vec3(1.98,.53,.074);
        col = mix(vec3(.36,.31,.40),col,smoothstep(-.14,.035,d.y));
        gl_FragColor = vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new Kt(new bi(1,48,24),i);r.frustumCulled=!1,r.renderOrder=50,s.add(r)}function YM(s,t=5534074){const e=wi(s);e.rotation.x=-.09,e.position.y=.0011;const n=Et(t,"metal",.62,.35),i=Et(9607061,"",.42,.8),r=Et(5397081,"",.55,.65),o=Et(2369575,"",.92),a=Et(3488313,"",.88),c=Et(3485226,"",.87),l=Et(5725786,"",.7,.55),u=Et(10299171,"",.48,.1),h=Et(13158061,"",.55,.1),f=(R,I,D=.012,L=n,k=7)=>Qt(e,L,R,I,D,k),d=(R,I,D,L,k,B,z=Math.PI*2,W=0)=>{const J=new Kt(new Ta(L,k,6,48,z),B);return J.position.set(R,I,D),J.rotation.z=W,e.add(J),J},_=.326;for(const R of[-.54,.54]){d(R,_,0,.312,.014,o),d(R,_,0,.289,.006,i),d(R,_,0,.324,.0015,a),qt(e,r,R,_,0,.018,.018,.09,10,Math.PI/2);for(let I=0;I<20;I++){const D=I*Math.PI*2/20;f([R,_,I%2?.032:-.032],[R+.286*Math.cos(D),_+.286*Math.sin(D),0],.0017,i,5)}d(R,_,0,.342,.012,n,Math.PI*.78,Math.PI*.11);for(const I of[-1,1])f([R,_,I*.025],[R-.23,_+.25,I*.012],.003,i,5),f([R,_,I*.025],[R+.23,_+.25,I*.012],.003,i,5)}const y=[-.54,_,0],m=[-.04,.305,0],p=[-.25,.67,0],v=[.38,.49,0],x=[.32,.79,0];f(y,p,.014),f(y,m,.013),f(p,m,.017),f(m,v,.018),f(v,x,.018),f(p,[-.12,.51,0],.014),f([-.12,.51,0],[.05,.46,0],.014),f([.05,.46,0],v,.014),f([.54,_,0],v,.014,i),f(v,x,.011,i),f(x,[.3,.93,0],.011,i),f([.3,.92,0],[.34,.96,0],.011,i);for(const R of[-1,1])f([.34,.96,0],[.34,.96,R*.15],.009,i),f([.34,.96,R*.15],[.26,.97,R*.205],.009,i),f([.26,.97,R*.205],[.18,.97,R*.205],.013,o),f([.25,.945,R*.2],[.18,.93,R*.2],.003,r,5);f(p,[-.29,.87,0],.011,i);const g=new Kt(new bi(1,16,8),c);g.position.set(-.3,.885,0),g.scale.set(.135,.027,.085),e.add(g),f([-.39,.85,-.045],[-.36,.865,-.045],.005,r),f([-.39,.85,.045],[-.36,.865,.045],.005,r),d(m[0],m[1],.035,.078,.006,r),d(-.54,_,.035,.031,.004,r),f([-.54,.354,.037],[-.04,.383,.037],.003,r,5),f([-.54,.298,.037],[-.04,.227,.037],.003,r,5),f([-.5,.39,.045],[-.05,.41,.045],.021,n),f([-.04,.305,.05],[.015,.245,.05],.007,i),f([.015,.245,.05],[.015,.245,.12],.006,i),V(e,o,.015,.245,.12,.075,.018,.05),f([-.04,.305,-.05],[-.095,.365,-.05],.007,i),f([-.095,.365,-.05],[-.095,.365,-.12],.006,i),V(e,o,-.095,.365,-.12,.075,.018,.05);for(const R of[-.065,.065])f([-.78,.71,R],[-.26,.71,R],.006,i),f([-.69,.71,R],[-.54,_,R*.45],.005,i),f([-.3,.71,R],[-.25,.67,0],.005,i);for(const R of[-.75,-.59,-.43,-.28])f([R,.71,-.065],[R,.71,.065],.004,i,5);V(e,u,-.795,.695,0,.018,.035,.05),f([-.18,.32,.045],[-.29,.02,.16],.007,r),f([-.31,.02,.15],[-.26,.02,.17],.006,o);const S=.72,T=1.005,b=.63,A=.16,w=.205,M=.135,C=.175,E=(R,I,D=.003)=>f(R,I,D,l,5);for(let R=0;R<=4;R++){const I=R/4,D=S+(T-S)*I,L=A+(w-A)*I,k=M+(C-M)*I,B=R===4?.005:.0025;E([b-L,D,-k],[b+L,D,-k],B),E([b-L,D,k],[b+L,D,k],B),E([b-L,D,-k],[b-L,D,k],B),E([b+L,D,-k],[b+L,D,k],B)}for(let R=0;R<=8;R++){const I=R/8*2-1;for(const D of[-1,1])E([b+I*A,S,D*M],[b+I*w,T,D*C])}for(let R=1;R<6;R++){const I=R/6*2-1;for(const D of[-1,1])E([b+D*A,S,I*M],[b+D*w,T,I*C]);E([b-A,S,I*M],[b+A,S,I*M])}return f([.4,.62,0],[.55,.72,0],.006,r),qt(e,r,.45,.74,0,.027,.027,.045,10,0,0,Math.PI/2),qt(e,h,.474,.74,0,.021,.021,.003,10,0,0,Math.PI/2),Ze(s,0,.002,-.025,1.75,.42,.46),e}function Ia(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const i=new Qi(n);return i.colorSpace=Pe,i.anisotropy=4,i}function $M(){return Ia(64,256,s=>{s.fillStyle="#f2c400",s.fillRect(0,0,64,256),s.fillStyle="#14140f";for(let t=-2;t<9;t++)s.save(),s.translate(32,t*42),s.rotate(-.62),s.fillRect(-70,-11,140,22),s.restore()})}function ZM(s,t){return Ia(96,160,e=>{e.fillStyle="#f1eee4",e.fillRect(0,0,96,160),e.strokeStyle="#27302a",e.lineWidth=4,e.strokeRect(4,4,88,152),e.fillStyle="#1f4436",e.font="bold 26px sans-serif",e.textAlign="center",e.fillText(s,48,44),e.fillStyle="#222",e.font="bold 44px sans-serif",e.fillText(t,48,105),e.fillStyle="#555",e.font="14px sans-serif",e.fillText("低圧  0348",48,140)})}function KM(){return Ia(128,128,s=>{s.fillStyle="#f6cf1a",s.fillRect(0,0,128,128),s.strokeStyle="#191919",s.lineWidth=7,s.strokeRect(7,7,114,114),s.translate(64,64),s.rotate(Math.PI/4),s.fillStyle="#191919",s.lineCap="round";for(const[t,e]of[[-16,1],[18,.77]])s.save(),s.translate(t,35),s.scale(e,e),s.beginPath(),s.arc(-4,-66,8,0,7),s.fill(),s.lineWidth=7,s.beginPath(),s.moveTo(-17,0),s.lineTo(0,-26),s.lineTo(13,0),s.moveTo(-20,-32),s.lineTo(-4,-51),s.lineTo(18,-34),s.stroke(),s.rotate(-.13),s.fillRect(-5,-58,16,34),s.fillRect(9,-53,8,22),s.restore()})}function JM(){return Ia(128,64,s=>{s.fillStyle="#f7cd12",s.fillRect(0,0,128,64),s.strokeStyle="#1a1a1a",s.lineWidth=3,s.strokeRect(2,2,124,60),s.fillStyle="#1a1a1a",s.textAlign="center",s.font="bold 15px sans-serif",s.fillText("多摩  580",64,22),s.font="bold 26px sans-serif",s.fillText("な  37-16",64,54)})}function Yi(s,t,e,n,i){const r=-Math.atan(Je(t+.5)-Je(t-.5))-s*Math.PI/2;return new N(Je(t)+s*e+Math.sin(r)*n,i,-t+Math.cos(r)*n)}function vr(s,t,e,n,i,r){const o=t.clone().lerp(e,.5);o.y-=n;const a=new ou(t,o,e),c=new lu(a,22,i,5,!1),l=new Kt(c,r);return s.add(l),l}function jM(s){const t=Di(7301),e={pole:Et(12104099,"concrete",.88,0),band:Et(7106676,"metal",.5,.7),arm:Et(5790816,"metal",.52,.7),ins:Et(14209474,"",.38,0),tank:Et(10133668,"metal",.45,.6),bush:Et(13156528,"",.42,0),wire:Et(2237736,"",.9,0),wire2:Et(4080199,"",.85,0),lampArm:Et(5003858,"metal",.5,.5),lampShade:Et(3099194,"metal",.5,.35),bulb:br(16757604,11.5),acBody:Et(14474452,"metal",.55,.15),acDark:Et(2763822,"",.82,0),duct:Et(13617596,"",.72,0),block:Et(11117980,"concrete",.9,0),orange:Et(14186282,"",.5,.15),mirror:Et(13621469,"",.12,.9),amber:br(14256682,1.2)},n=2.22,i=10.8,r={"-1":[-15,6.9,28.6,50.5,72.5],1:[-29,-5,16,38,60]},o=[[9.68,-.55,.016],[9.68,.2,.016],[9.68,.95,.016],[8.55,.1,.012],[8.55,.9,.012],[7.08,.6,.029],[7.08,.95,.019]];function a(E,R,I,D){qt(E,e.bush,R,I+.04,D,.032,.042,.08,8),qt(E,e.ins,R,I+.1,D,.075,.075,.035,10),qt(E,e.ins,R,I+.145,D,.06,.06,.03,10),qt(E,e.band,R,I+.185,D,.012,.012,.055,6)}function c(E){V(E,e.arm,0,7.28,.55,.08,.09,1.1),V(E,e.arm,0,6.82,.55,.08,.09,1.05),Qt(E,e.arm,[0,7.24,1.02],[0,6.86,.42],.018,6),qt(E,e.tank,0,7.62,.78,.34,.36,.98,18),qt(E,e.tank,0,8.14,.78,.3,.34,.07,16);for(let R=0;R<10;R++){const I=R/10*Math.PI*2;V(E,e.tank,Math.sin(I)*.365,7.62,.78+Math.cos(I)*.365,.025,.74,.1,0,I,0)}[.6,.78,.96].forEach((R,I)=>{qt(E,e.bush,0,8.26,R,.034,.045,.16,8),qt(E,e.band,0,8.37,R,.013,.013,.06,6),Qt(E,e.wire,[0,8.4,R],[0,9.55,[.2,.6,.95][I]],.009,5)}),qt(E,e.bush,0,8.72,.42,.03,.04,.1,8),Qt(E,e.arm,[0,8.76,.44],[0,8.34,.6],.018,6)}function l(E,R){const I=new Kt(new Ea(.161,.172,1.32,20,1,!0,-1.95,3.9),R);I.position.y=1.15,E.add(I);for(const D of[.51,1.78])qt(E,e.band,0,D,0,.175,.175,.034,16)}function u(E,R){const I=R?1.2:.95,D=R?4.64:5.14;Qt(E,e.lampArm,[0,D,.16],[0,D+.28,I*.55],.036,9),Qt(E,e.lampArm,[0,D+.28,I*.55],[0,D+.14,I],.03,9,.024),qt(E,e.lampArm,0,D,.18,.075,.075,.09,10);const L=[new st(.03,0),new st(.055,-.02),new st(.15,-.09),new st(.255,-.2),new st(.275,-.235)],k=new Kt(new cu(L,22),e.lampShade);k.position.set(0,D+.16,I),E.add(k),qt(E,e.lampArm,0,D+.17,I,.042,.05,.1,10);const B=new Kt(new bi(.085,14,10),e.bulb);B.position.set(0,D-.095,I),E.add(B),ma(E,0,D-.14,I,16756568,R?26:20,7.5,.41)}function h(E){Qt(E,e.arm,[0,2.75,.18],[0,3.05,.72],.02,7);const R=wi(E,0,3.08,.8,-1.06);R.rotation.order="YXZ",R.rotation.x=.22,qt(R,e.orange,0,0,-.012,.235,.235,.045,22,Math.PI/2,0,0);const I=new Kt(new bi(.42,30,12,0,Math.PI*2,0,.55),e.mirror);I.rotation.x=Math.PI/2,I.position.z=-.342,R.add(I)}const f={"-1":[],1:[]},d=new Pn({map:$M(),roughness:.72,metalness:.05}),_=[["本町","17"],["北町","42"],["西町","08"]].map(([E,R])=>new Pn({map:ZM(E,R),roughness:.55}));let y=0;const m=new Pn({map:KM(),roughness:.6}),p=new Set([6.9,16,50.5]),v=new Set([-5,6.9,16,28.6,38,50.5]);for(const E of["-1","1"]){const R=Number(E);for(const I of r[E]){const D=I>=-12&&I<=52,L=gn(s,R,I,n);f[E].push({s:I,g:L});const k=D?16:10;qt(L,e.pole,0,i/2,0,.105,.164,i,k),qt(L,e.pole,0,.19,0,.169,.186,.38,16);const B=z=>.164-.059*(z/i);for(const z of[1.1,2.5,4.2,6])qt(L,e.band,0,z,0,B(z)+.006,B(z)+.006,.05,14);if(qt(L,e.arm,0,i+.04,0,.13,.145,.12,12),V(L,e.arm,0,9.5,.2,.08,.14,2),a(L,0,9.57,-.55),a(L,0,9.57,.2),a(L,0,9.57,.95),V(L,e.arm,0,8.42,.5,.07,.12,1.3),a(L,0,8.49,.1),a(L,0,8.49,.9),V(L,e.arm,0,6.95,.75,.06,.08,.65),a(L,0,7.02,.6),a(L,0,7.02,.95),Qt(L,e.arm,[0,9.44,-.72],[0,8.72,-.04],.02,6),Qt(L,e.arm,[0,9.44,1.12],[0,8.72,.34],.02,6),Qt(L,e.arm,[0,8.36,1.1],[0,7.72,.22],.018,6),D){p.has(I)&&c(L),l(L,d),V(L,_[y++%_.length],0,2.22,.15,.15,.25,.02),Qt(L,e.wire,[-.095,.13,.144],[-.095,7.04,.116],.019);for(let z=0;z<9;++z){const W=3.8+z*.46;Qt(L,e.band,[0,W,0],[z%2?.28:-.28,W,0],.009)}Ze(L,0,.02,0,.55,.55,.5)}if(v.has(I)&&u(L,I===6.9),I===6.9){h(L);const z=wi(L,-.13,3.36,.14,-.89);z.rotation.z=Math.PI/4,V(z,m,0,0,0,.46,.46,.02)}if(I===16){const z=wi(L,.13,3.1,.14,.89);z.rotation.z=Math.PI/4,V(z,m,0,0,0,.4,.4,.02)}}}const x=wi(s,0,0,0,0);for(const E of["-1","1"]){const R=Number(E),I=f[E];for(let D=0;D<I.length-1;D++){const L=I[D].s,k=I[D+1].s,B=Math.abs(k-L);for(const[z,W,J]of o){const ot=Yi(R,L,n,W,z),St=Yi(R,k,n,W,z);if(vr(x,ot,St,B*(z<8?.054:.034)+t()*.54,J,J>.028?e.wire:e.wire2),J>.028){const Tt=Yi(R,L,n,W,z-.15),yt=Yi(R,k,n,W,z-.15);vr(x,Tt,yt,B*.026+t()*.2,.011,e.wire2)}}}}function g(E,R,I){const D=E.s+(R-.5)*3.4;return new N(Je(D)+E.side*(E.front-.03),4.9+I*.76,-D)}function S(E){const R=new Kt(new bi(.035,8,6),e.ins);R.position.copy(E),x.add(R)}for(const E of["-1","1"]){const R=Number(E);for(const{s:I}of f[E]){if(I<-12||I>52)continue;const D=Bs.filter(L=>L.side===R&&Math.abs(L.s-I)<11.5).sort((L,k)=>Math.abs(L.s-I)-Math.abs(k.s-I)).slice(0,3);for(const L of D){const k=Yi(R,I,n,.95,8.45),B=g(L,t(),t()),z=k.distanceTo(B);vr(x,k,B,z*.045,.012,e.wire2),S(B)}}}const T=[{side:-1,s:6.9},{side:1,s:16},{side:-1,s:28.6}];for(const{side:E,s:R}of T){const I=Bs.filter(z=>z.side===-E&&Math.abs(z.s-R)<14).sort((z,W)=>Math.abs(z.s-R)-Math.abs(W.s-R))[0];if(!I)continue;const D=Yi(E,R,n,.9,8.55),L=g(I,t(),t()),k=D.distanceTo(L);vr(x,D,L,k*.05,.012,e.wire2),S(L);const B=Bs.find(z=>z.side===-E&&z.index===I.index+(R<I.s?-1:1));if(B){const z=Yi(E,R,n,.6,7.1),W=g(B,t(),t());vr(x,z,W,z.distanceTo(W)*.05,.01,e.wire2),S(W)}}for(const E of Bs){if(E.index%2!==0)continue;const R=E.side,I=E.s,D=gn(s,R,I,2.31),L=-Math.sign(E.door||1)*2.2,k=I>=-12&&I<=52;if(V(D,e.block,L-.24,.07,-.1,.18,.14,.34),V(D,e.block,L+.24,.07,-.1,.18,.14,.34),Ze(D,L,.015,-.08,1,.55,.55),V(D,e.acBody,L,.43,-.1,.8,.58,.3),V(D,e.acBody,L,.735,-.1,.82,.03,.32),V(D,e.acDark,L,.43,-.245,.78,.54,.02),!!k){qt(D,e.acDark,L,.45,.055,.215,.215,.03,20,Math.PI/2,0,0);for(const B of[.214,.194,.174,.154,.134,.114,.094,.074,.054]){const z=new Kt(new Ta(B,.004,4,32),e.acBody);z.position.set(L,.45,.075),D.add(z)}V(D,e.acBody,L,.45,.078,.42,.008,.012),V(D,e.acBody,L,.45,.078,.008,.42,.012),V(D,e.acDark,L,.45,.062,.3,.05,.01,0,0,.7),V(D,e.acDark,L,.45,.062,.3,.05,.01,0,0,-.7),qt(D,e.acDark,L,.45,.082,.045,.045,.025,10,Math.PI/2,0,0),V(D,e.acDark,L+.405,.45,-.1,.012,.4,.22),V(D,Et(15659242,"",.5,0),L-.18,.66,.055,.2,.06,.01),V(D,e.duct,L+.44,1.05,-.31,.1,1.55,.08),V(D,e.duct,L+.44,.32,-.27,.1,.1,.15),Qt(D,e.duct,[L+.4,.3,-.12],[L+.44,.36,-.28],.035,8),Qt(D,e.acDark,[L-.28,.3,.02],[L-.33,.03,.14],.012,6),qt(D,e.arm,L+.44,.26,-.19,.03,.03,.09,8,Math.PI/2,0,0)}}const b=new Eo({color:12368298,roughness:.48,metalness:0,clearcoat:.2,clearcoatRoughness:.58}),A=[0,1,2].map(E=>{const R=new bi(1,14,10),I=R.attributes.position;for(let D=0;D<I.count;D++){let L=I.getX(D),k=I.getY(D),B=I.getZ(D);const z=1+.075*Math.sin(L*5.1+E*1.7)+.06*Math.sin(B*6.3-k*3.9+E);L*=.82*z,B*=.76*(1+.05*Math.cos(k*5+E)),k=k*.67-.08*Math.max(0,k),k<-.55&&(k=-.55-(k+.55)*.18),I.setXYZ(D,L,k,B)}return R.computeVertexNormals(),R});function w(E,R,I){const D=gn(s,E,R,I);[[-.28,-.08,.29,.24,.26,.2],[.18,-.12,.32,.26,.28,2.5],[0,.12,.26,.21,.23,1.4]].forEach(([k,B,z,W,J,ot],St)=>{const Tt=new Kt(A[St],b);Tt.position.set(k,W*.67,B),Tt.scale.set(z,W,J),Tt.rotation.y=ot,D.add(Tt),V(D,e.band,k,W*1.19,B,.055,.07,.045,.2,ot,-.15)}),Ze(D,.02,.012,0,1.05,.68,.48)}w(-1,18.25,2.48),w(1,44.4,2.5);function M(E,R,I){const D=gn(s,E,R,I),L=Et(9267522,"",.86,0),k=Et(5195066,"",.78,0);V(D,L,0,.18,0,.48,.34,.38,0,.08,0),V(D,L,.03,.47,-.02,.42,.23,.34,0,-.06,0),V(D,k,0,.655,-.02,.43,.012,.055,0,-.06,0),V(D,k,0,.35,.195,.055,.31,.012,0,.08,0),Ze(D,0,.012,0,.68,.52,.38)}M(1,9.15,2.5);function C(E,R,I){const D=gn(s,E,R,I),L=Et(2645891,"",.67,.05),k=new Eo({color:6046765,roughness:.18,metalness:0,clearcoat:.5,clearcoatRoughness:.18}),B=.48,z=.34,W=.3;for(const J of[-z/2,z/2]){V(D,L,0,.05,J,B,.06,.025),V(D,L,0,W,J,B,.055,.025);for(let ot=0;ot<5;ot++)V(D,L,-B/2+(ot+.5)*B/5,W/2,J,.026,W,.022)}for(const J of[-B/2,B/2]){V(D,L,J,.05,0,.025,.06,z),V(D,L,J,W,0,.025,.055,z);for(let ot=0;ot<3;ot++)V(D,L,J,W/2,-z/2+(ot+.5)*z/3,.022,W,.026)}for(const J of[-.14,0,.14])for(const ot of[-.075,.075])qt(D,k,J,.32,ot,.045,.052,.42,9),qt(D,k,J,.57,ot,.018,.025,.1,8);Ze(D,0,.012,0,.62,.48,.36)}C(-1,10.65,2.52);for(const[E,R,I,D,L]of[[-1,4.55,2.3,5467765,.05],[1,34.7,2.32,6185063,-.04]]){const k=gn(s,E,R,I),B=YM(k,D);B.rotation.y=L}{const E=gn(s,1,23,.66),R=new Eo({color:3098200,roughness:.36,metalness:.28,clearcoat:.28,clearcoatRoughness:.35}),I=new Eo({color:2832961,roughness:.07,metalness:.25,transparent:!0,opacity:.55}),D=Et(13225426,"",.25,.9),L=Et(3026995,"",.75,.05),k=Et(1513498,"",.95,0),B=Et(12172478,"metal",.4,.6),z=br(16773067,9.4),W=br(16720920,1.6),J=Et(2369066,"",.9,0),ot=new Pn({map:JM(),roughness:.5}),St=[[1.55,.3],[1.63,.46],[1.66,.6],[1.58,.74],[1.38,.8],[1.02,.86],[.5,.9],[-1.38,.92],[-1.54,.82],[-1.62,.6],[-1.57,.38],[-1.5,.3]],Tt=new Rl;Tt.moveTo(St[0][0],St[0][1]);for(let O=1;O<St.length;O++)Tt.lineTo(St[O][0],St[O][1]);Tt.closePath();const yt=new da(Tt,{depth:1.05,bevelEnabled:!0,bevelThickness:.13,bevelSize:.07,bevelSegments:4,steps:1});yt.translate(0,0,-.525),yt.computeBoundingBox();const Z=new Kt(yt,R);E.add(Z);const j=yt.boundingBox.max.x,ct=yt.boundingBox.min.x,pt=[[.55,.88],[.34,1.36],[-.5,1.43],[-1.08,1.4],[-1.42,1.02],[-1.38,.9]],Mt=new Rl;Mt.moveTo(pt[0][0],pt[0][1]);for(let O=1;O<pt.length;O++)Mt.lineTo(pt[O][0],pt[O][1]);Mt.closePath();const Bt=new da(Mt,{depth:.9,bevelEnabled:!0,bevelThickness:.1,bevelSize:.05,bevelSegments:3,steps:1});Bt.translate(0,0,-.45);const te=new Kt(Bt,I);E.add(te),V(E,R,-.38,1.455,0,1.49,.055,1);for(const O of[-1,1])Qt(E,R,[.56,.89,.53*O],[.33,1.41,.49*O],.046,7),Qt(E,R,[-1.45,.92,.53*O],[-1.09,1.43,.49*O],.059,7),V(E,L,-.34,1.16,.55*O,.079,.54,.03),V(E,L,-.43,.935,.552*O,1.86,.028,.02);V(E,J,-.35,1.05,0,1.55,.3,.92),V(E,J,.42,1.02,0,.3,.1,.95),V(E,J,-.15,1.22,.28,.13,.18,.12),V(E,J,-.15,1.22,-.28,.13,.18,.12);for(const O of[1.02,-1.02])for(const rt of[.6,-.6])qt(E,L,O,.3,rt*.97,.33,.33,.06,16,Math.PI/2,0,0),qt(E,k,O,.28,rt*1.06,.28,.28,.17,20,Math.PI/2,0,0),qt(E,B,O,.28,rt*1.1,.115,.115,.175,14,Math.PI/2,0,0);V(E,R,j-.05,.42,0,.22,.17,1.22),V(E,L,j+.055,.4,0,.04,.06,1.05),V(E,L,j+.005,.62,0,.03,.12,.55),V(E,D,j+.022,.635,0,.012,.015,.5),V(E,D,j+.022,.595,0,.012,.015,.5);for(const O of[.45,-.45])V(E,D,j+.005,.7,O,.03,.24,.36),V(E,z,j+.025,.7,O,.03,.17,.28),V(E,e.amber,j+.02,.7,O*1.38,.025,.1,.1),ma(E,j+.11,.7,O,16771524,10,7,.18);V(E,ot,j+.075,.4,0,.02,.17,.34),V(E,R,ct-.02,.44,0,.2,.16,1.18);for(const O of[.44,-.44])V(E,W,ct-.015,.7,O,.03,.17,.28);V(E,L,ct-.005,.9,0,.03,.06,.9),qt(E,D,ct-.08,.22,-.32,.045,.05,.22,10,0,0,Math.PI/2),V(E,D,-.05,.62,.665,2.65,.03,.015),V(E,D,-.05,.62,-.665,2.65,.03,.015),V(E,D,-.1,.8,.675,.13,.025,.02),V(E,D,-.85,.8,.675,.13,.025,.02),V(E,D,-.1,.8,-.675,.13,.025,.02),V(E,D,-.85,.8,-.675,.13,.025,.02);for(const O of[.62,-.62])Qt(E,L,[.48,1,O],[.52,1.07,O+Math.sign(O)*.12],.012,6),V(E,L,.52,1.08,O+Math.sign(O)*.15,.05,.09,.13);Qt(E,L,[.52,.93,.2],[.4,1.16,.02],.008,5),Qt(E,L,[.52,.93,-.2],[.4,1.16,-.02],.008,5),Qt(E,D,[1.15,.82,.52],[1.15,1.42,.52],.007,6),qt(E,D,1.15,1.44,.52,.014,.014,.03,6),Ze(E,0,.02,0,3.5,1.5,.85)}}const vf=new N(0,1,0),QM=Math.PI/6;class t1{constructor(t,e,n,i,r,o){if(this.renderer=t,this.scene=e,this.walk=n,this.film=i,this.quality=r,this.meter=o,this.rig=new ai,this.rig.add(n.eye),e.add(this.rig),this.session=null,this.frames=0,this.turnReady=!0,this.homeHeld=!1,this.reflHeld=!1,this.meterHeld=!1,this.entry={x:0,z:0,yaw:0},this.head=new N,this.forward=new N,this.levelForward=new N(0,0,-1),this.right=new N,this.delta=new N,this.probe=new N,this.button=document.querySelector("#vr"),!this.button)throw new Error("#vr button missing from the page");this.button.addEventListener("click",()=>this.toggle()),navigator.xr?.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(a=>{this.button.hidden=!a}).catch(()=>{}),t.xr.addEventListener("sessionstart",()=>this.begin()),t.xr.addEventListener("sessionend",()=>this.finish())}get active(){return this.renderer.xr.isPresenting}async toggle(){if(this.session){this.session.end();return}try{this.button.disabled=!0;const t=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});t.addEventListener("end",()=>{this.session=null,this.button.textContent="VR で入る"});try{await this.renderer.xr.setSession(t)}catch(e){throw t.end().catch(()=>{}),e}this.session=t,this.button.textContent="VR を終了"}catch(t){console.warn("VR session could not start",t)}finally{this.button.disabled=!1}}begin(){const{position:t,yaw:e}=this.walk;this.entry={x:t.x,z:t.z,yaw:e},this.rig.position.set(t.x,0,t.z),this.rig.rotation.set(0,0,0),this.frames=0,this.turnReady=!0,this.homeHeld=!1}finish(){const t=this.walk.eye;t.getWorldPosition(this.head),t.getWorldDirection(this.forward),this.walk.position.set(this.head.x,1.56,this.head.z),this.walk.yaw=Math.atan2(-this.forward.x,-this.forward.z),this.walk.pitch=Math.asin(Sa.clamp(this.forward.y,-1,1)),this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.walk.velocity.set(0,0,0),this.walk.motion=this.walk.phase=0,this.film.resize(this.walk.eye,innerWidth,innerHeight),this.walk.update(0),this.film.samples=0}rotateAroundHead(t){this.walk.eye.getWorldPosition(this.head);const n=this.head.clone();this.delta.copy(this.rig.position).sub(n).applyAxisAngle(vf,t),this.rig.position.copy(n).add(this.delta),this.rig.rotation.y+=t}headYaw(){return this.walk.eye.getWorldDirection(this.forward),Math.atan2(-this.forward.x,-this.forward.z)}align(t,e,n){const i=this.walk.eye;let r=n-this.headYaw();r=Math.atan2(Math.sin(r),Math.cos(r)),this.rotateAroundHead(r),i.getWorldPosition(this.head),this.rig.position.x+=t-this.head.x,this.rig.position.z+=e-this.head.z}update(t){const e=this.session;if(!e)return;this.frames++,this.frames===2&&this.align(this.entry.x,this.entry.z,this.entry.yaw);let n=0,i=0,r=0,o=!1,a=!1,c=!1,l=!1;for(let _=0;_<e.inputSources.length;_++){const y=e.inputSources[_],m=y.gamepad;if(!m)continue;const p=m.axes.length>=4?2:0,v=m.axes[p]||0,x=m.axes[p+1]||0;y.handedness==="left"?(n=v,i=x):y.handedness==="right"&&(r=v,m.buttons[3]?.pressed&&(l=!0)),m.buttons[1]?.pressed&&(o=!0),m.buttons[4]?.pressed&&(a=!0),m.buttons[5]?.pressed&&(c=!0)}a&&!this.homeHeld&&this.align(this.entry.x,this.entry.z,this.entry.yaw),this.homeHeld=a,c&&!this.reflHeld&&this.quality&&this.quality.cycleReflection(),this.reflHeld=c,l&&!this.meterHeld&&this.meter&&this.meter.toggle(),this.meterHeld=l,this.turnReady&&Math.abs(r)>.6?(this.rotateAroundHead(-Math.sign(r)*QM),this.turnReady=!1):Math.abs(r)<.3&&(this.turnReady=!0);const u=Math.hypot(n,i);if(u>.12){this.walk.eye.getWorldDirection(this.forward),this.forward.y=0,this.forward.lengthSq()>.04?(this.forward.normalize(),this.levelForward.copy(this.forward)):this.forward.copy(this.levelForward),this.right.crossVectors(this.forward,vf);const y=(o?2.6:1.45)*Math.min(1,u);this.rig.position.addScaledVector(this.forward,-i/u*y*t),this.rig.position.addScaledVector(this.right,n/u*y*t)}this.walk.eye.getWorldPosition(this.probe);const f=this.probe.x,d=this.probe.z;dd(this.probe),this.rig.position.x+=this.probe.x-f,this.rig.position.z+=this.probe.z-d}renderReflection(){this.renderer.xr.enabled=!1;try{this.film.reflection.render(this.renderer,this.scene,this.walk.eye)}finally{this.renderer.xr.enabled=!0}}}async function e1(){const s=document.querySelector("canvas"),t=new Xv({canvas:s,powerPreference:"high-performance"});if(!t.extensions.has("EXT_color_buffer_float"))throw new Error("HDR render targets unavailable");t.toneMapping=Sf,t.toneMappingExposure=1.15,t.xr.enabled=!0;const e=new em;e.fog=new tu(9606316,.0138);const n=new Kv(s),i=new dy(t,n.eye),r=()=>i.resize(n.eye,innerWidth,innerHeight);r(),window.addEventListener("resize",r),await Promise.all([qv(),qM(e)]);const o=new ai,a=new ai;wy(o),jM(o),xy(o),ny(a);const c=Iy(o,iy()),l=kh(a),u=kh(o);e.add(l,u),e.traverse(g=>{Array.isArray(g.material)?g.material.forEach(c.configure):g.material&&c.configure(g.material)}),oy(e,c,i.reflection),i.reflection.excluded.push(l),Dy(e);const h=new Ly(t,i);h.onChange=r,r();const f=new gy(t,n.eye);f.syncDom(),i.reflection.excluded.push(f.quad);for(const g of document.querySelectorAll("#panel button"))g.dataset.q===h.preset&&g.classList.add("on"),g.addEventListener("click",()=>{h.setPreset(g.dataset.q);for(const S of document.querySelectorAll("#panel button"))S.classList.toggle("on",S===g)});window.addEventListener("keydown",g=>{(g.key==="f"||g.key==="F")&&f.toggle()});const d=new t1(t,e,n,i,h,f),_=new my(n,f),y=new WM(e,n,[u,l]),m={key:!1,mouse:!1};window.addEventListener("keydown",g=>{g.code==="KeyE"&&!g.altKey&&!g.ctrlKey&&!g.metaKey&&(m.key=!0)}),window.addEventListener("keyup",g=>{g.code==="KeyE"&&(m.key=!1)}),s.addEventListener("contextmenu",g=>g.preventDefault()),s.addEventListener("pointerdown",g=>{g.button===2&&(m.mouse=!0)}),window.addEventListener("pointerup",g=>{g.button===2&&(m.mouse=!1)}),window.addEventListener("blur",()=>{m.key=m.mouse=!1});let p=performance.now(),v=0;t.setAnimationLoop(g=>{const S=Math.min(.1,Math.max(0,(g-p)*.001));if(p=g,t.xr.isPresenting){d.update(S),y.update(S,!1,!0);const T=h.reflEvery;T&&v++%T===0&&d.renderReflection(),t.render(e,n.eye)}else _.update(S),n.update(S),y.update(S,m.key||m.mouse||!!_.wire,!1),i.render(e,n.eye,g*.001,S);f.frame(S,t.xr.isPresenting,h.label)}),document.querySelector("#loading").classList.add("ready");const x=document.querySelector("#tips");x.classList.add("visible"),setTimeout(()=>x.classList.remove("visible"),5500)}e1().catch(s=>{console.error(s),document.querySelector("#loading p").textContent="読み込めませんでした。WebGL 2 対応のブラウザと配信環境をご確認ください。"});
