(()=>{var mu=0,ic=1,gu=2;var dh=1,_u=2,Gn=3,ui=0,Xe=1,he=2,Ln=0,os=1,hs=2,sc=3,rc=4,xu=5,Ai=100,vu=101,yu=102,Mu=103,bu=104,Su=200,Eu=201,Tu=202,wu=203,sa=204,ra=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Lu=211,Uu=212,Du=213,Nu=214,oa=0,aa=1,la=2,us=3,ca=4,ha=5,ua=6,fa=7,wl=0,Fu=1,Ou=2,ci=0,Al=1,Rl=2,Cl=3,$s=4,Bu=5,Il=6,Pl=7;var ph=300,fs=301,ds=302,da=303,pa=304,ho=306,Un=1e3,Ii=1001,ma=1002,ln=1003,zu=1004;var er=1005;var an=1006,To=1007;var Pi=1008;var qn=1009,mh=1010,gh=1011,ks=1012,Ll=1013,Li=1014,Pn=1015,Ke=1016,Ul=1017,Dl=1018,ps=1020,_h=35902,xh=1021,vh=1022,En=1023,yh=1024,Mh=1025,as=1026,ms=1027,Nl=1028,Fl=1029,bh=1030,Ol=1031;var Bl=1033,Ar=33776,Rr=33777,Cr=33778,Ir=33779,ga=35840,_a=35841,xa=35842,va=35843,ya=36196,Ma=37492,ba=37496,Sa=37808,Ea=37809,Ta=37810,wa=37811,Aa=37812,Ra=37813,Ca=37814,Ia=37815,Pa=37816,La=37817,Ua=37818,Da=37819,Na=37820,Fa=37821,Pr=36492,Oa=36494,Ba=36495,Sh=36283,za=36284,ka=36285,Ha=36286;var Lr=2300,Va=2301,wo=2302,oc=2400,ac=2401,lc=2402;var ku=3200,Hu=3201;var zl=0,Vu=1,ai="",Fe="srgb",ys="srgb-linear",uo="linear",le="srgb";var Vi=7680;var cc=519,Gu=512,Wu=513,Xu=514,Eh=515,qu=516,Yu=517,Zu=518,$u=519,hc=35044,Th=35048;var uc="300 es",Wn=2e3,Ur=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=1234567,Ns=Math.PI/180,Hs=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function kl(i,t){return(i%t+t)%t}function Ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ku(i,t,e){return i!==t?(e-i)/(t-i):0}function Fs(i,t,e){return(1-e)*i+e*t}function Qu(i,t,e,n){return Fs(i,t,1-Math.exp(-e*n))}function ju(i,t=1){return t-Math.abs(kl(i,t*2)-t)}function tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sf(i,t){return i+Math.random()*(t-i)}function rf(i){return i*(.5-Math.random())}function of(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function af(i){return i*Ns}function lf(i){return i*Hs}function cf(i){return(i&i-1)===0&&i!==0}function hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ff(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ee={DEG2RAD:Ns,RAD2DEG:Hs,generateUUID:zi,clamp:Be,euclideanModulo:kl,mapLinear:Ju,inverseLerp:Ku,lerp:Fs,damp:Qu,pingpong:ju,smoothstep:tf,smootherstep:ef,randInt:nf,randFloat:sf,randFloatSpread:rf,seededRandom:of,degToRad:af,radToDeg:lf,isPowerOfTwo:cf,ceilPowerOfTwo:hf,floorPowerOfTwo:uf,setQuaternionFromProperEuler:ff,normalize:$e,denormalize:is},rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],b=s[2],T=s[5],w=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*m+a*v+l*T,r[6]=o*p+a*_+l*w,r[1]=c*x+h*y+u*b,r[4]=c*m+h*v+u*T,r[7]=c*p+h*_+u*w,r[2]=f*x+d*y+g*b,r[5]=f*m+d*v+g*T,r[8]=f*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new $t;function wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=Dr("canvas");return i.style.display="block",i}var dc={};function Us(i){i in dc||(dc[i]=!0,console.warn(i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?uo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pc=[.64,.33,.3,.6,.15,.06],mc=[.2126,.7152,.0722],gc=[.3127,.329],_c=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[ys]:{primaries:pc,whitePoint:gc,transfer:uo,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:mc,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:pc,whitePoint:gc,transfer:le,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:mc,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});var Gi,Ga=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=Dr("canvas")),Gi.width=t.width,Gi.height=t.height;let n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_f=0,Nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ro(s[o].image)):r.push(Ro(s[o]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xf=0,en=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=an,o=Pi,a=En,l=qn,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=zi(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ph;en.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,b=(p+1)/2,T=(h+f)/4,w=(u+x)/4,R=(g+m)/4;return v>_&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=w/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Nr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,p*y);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let _=a*y;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new L,vc=new gn,Yn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),ir.subVectors(this.max,ws),Wi.subVectors(t.a,ws),Xi.subVectors(t.b,ws),qi.subVectors(t.c,ws),ei.subVectors(Xi,Wi),ni.subVectors(qi,Xi),yi.subVectors(Wi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-yi.z,yi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,yi.z,0,-yi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-yi.y,yi.x,0];return!Io(e,Wi,Xi,qi,ir)||(e=[1,0,0,0,1,0,0,0,1],!Io(e,Wi,Xi,qi,ir))?!1:(sr.crossVectors(ei,ni),e=[sr.x,sr.y,sr.z],Io(e,Wi,Xi,qi,ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,nr=new Yn,Wi=new L,Xi=new L,qi=new L,ei=new L,ni=new L,yi=new L,ws=new L,ir=new L,sr=new L,Mi=new L;function Io(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vf=new Yn,As=new L,Po=new L,Ui=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Po)),this.expandByPoint(As.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new L,Lo=new L,rr=new L,ii=new L,Uo=new L,or=new L,Do=new L,qa=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rr),a=ii.dot(this.direction),l=-ii.dot(rr),c=ii.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lo).addScaledVector(rr,f),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Uo.subVectors(e,t),or.subVectors(n,t),Do.crossVectors(Uo,or);let o=this.direction.dot(Do),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);let l=a*this.direction.dot(or.crossVectors(ii,or));if(l<0)return null;let c=a*this.direction.dot(Uo.cross(ii));if(c<0||l+c>o)return null;let h=-a*ii.dot(Do);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,Mf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),si.crossVectors(n,rn),si.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),si.crossVectors(n,rn)),si.normalize(),ar.crossVectors(rn,si),s[0]=si.x,s[4]=ar.x,s[8]=rn.x,s[1]=si.y,s[5]=ar.y,s[9]=rn.y,s[2]=si.z,s[6]=ar.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],b=n[15],T=s[0],w=s[4],R=s[8],S=s[12],M=s[1],U=s[5],H=s[9],N=s[13],z=s[2],K=s[6],X=s[10],et=s[14],q=s[3],ot=s[7],vt=s[11],G=s[15];return r[0]=o*T+a*M+l*z+c*q,r[4]=o*w+a*U+l*K+c*ot,r[8]=o*R+a*H+l*X+c*vt,r[12]=o*S+a*N+l*et+c*G,r[1]=h*T+u*M+f*z+d*q,r[5]=h*w+u*U+f*K+d*ot,r[9]=h*R+u*H+f*X+d*vt,r[13]=h*S+u*N+f*et+d*G,r[2]=g*T+x*M+m*z+p*q,r[6]=g*w+x*U+m*K+p*ot,r[10]=g*R+x*H+m*X+p*vt,r[14]=g*S+x*N+m*et+p*G,r[3]=y*T+v*M+_*z+b*q,r[7]=y*w+v*U+_*K+b*ot,r[11]=y*R+v*H+_*X+b*vt,r[15]=y*S+v*N+_*et+b*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,b=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=e*y+n*v+s*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=y*w,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*w,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*w,t[4]=v*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=_*w,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=b*w,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,v=l*h,_=l*u,b=n.x,T=n.y,w=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+v)*w,s[9]=(m-y)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/o,u=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Wn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ur)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,g,x;if(a===Wn)g=(o+r)*u,x=-2*u;else if(a===Ur)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yi=new L,Mn=new ce,yf=new L(0,0,0),Mf=new L(1,1,1),si=new L,ar=new L,rn=new L,yc=new ce,Mc=new gn,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,bc=new L,Zi=new gn,kn=new ce,lr=new L,Rs=new L,Sf=new L,Ef=new gn,Sc=new L(1,0,0),Ec=new L(0,1,0),Tc=new L(0,0,1),wc={type:"added"},Tf={type:"removed"},$i={type:"childadded",child:null},No={type:"childremoved",child:null},Ie=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new cn,n=new gn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new $t}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lr.copy(t):lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Rs,lr,this.up):kn.lookAt(lr,Rs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(kn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ie.DEFAULT_UP=new L(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new L,Hn=new L,Fo=new L,Vn=new L,Ji=new L,Ki=new L,Ac=new L,Oo=new L,Bo=new L,zo=new L,ko=new se,Ho=new se,Vo=new se,Ri=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Hn.subVectors(n,e),Fo.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Hn),l=bn.dot(Fo),c=Hn.dot(Hn),h=Hn.dot(Fo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ko.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),ko.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ko,r.x),o.addScaledVector(Ho,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Hn.subVectors(t,e),bn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ji.subVectors(s,n),Ki.subVectors(r,n),Oo.subVectors(t,n);let l=Ji.dot(Oo),c=Ki.dot(Oo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,s);let h=Ji.dot(Bo),u=Ki.dot(Bo);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ji,o);zo.subVectors(t,r);let d=Ji.dot(zo),g=Ki.dot(zo);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ki,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ac.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ac,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Ji,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=kl(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Go(o,r,t+1/3),this.g=Go(o,r,t),this.b=Go(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return te.fromWorkingColorSpace(We.copy(this),t),Math.round(Be(We.r*255,0,255))*65536+Math.round(Be(We.g*255,0,255))*256+Math.round(Be(We.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Fe){te.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(cr);let n=Fs(ri.h,cr.h,e),s=Fs(ri.s,cr.s,e),r=Fs(ri.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new kt;kt.NAMES=Ah;var wf=0,di=class extends fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=zi(),this.name="",this.blending=os,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zn=class extends di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new L,hr=new rt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var Br=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=0,mn=new ce,Wo=new Ie,Qi=new L,on=new Yn,Cs=new Yn,Ne=new L,ue=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(on.min,Cs.min),on.expandByPoint(Ne),Ne.addVectors(on.max,Cs.max),on.expandByPoint(Ne)):(on.expandByPoint(Cs.min),on.expandByPoint(Cs.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(t,c),Ne.add(Qi)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,f=new rt,d=new rt,g=new rt,x=new L,m=new L;function p(R,S,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),a[R].add(x),a[S].add(x),a[M].add(x),l[R].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){let M=y[R],U=M.start,H=M.count;for(let N=U,z=U+H;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new L,_=new L,b=new L,T=new L;function w(R){b.fromBufferAttribute(s,R),T.copy(b);let S=a[R];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);let U=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,U)}for(let R=0,S=y.length;R<S;++R){let M=y[R],U=M.start,H=M.count;for(let N=U,z=U+H;N<z;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Re(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new ce,bi=new qa,ur=new Ui,Cc=new L,fr=new L,dr=new L,pr=new L,Xo=new L,mr=new L,Ic=new L,gr=new L,Ae=class extends Ie{constructor(t=new ue,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Xo.fromBufferAttribute(u,t),o?mr.addScaledVector(Xo,h):mr.addScaledVector(Xo.sub(e),h))}e.add(mr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(ur.containsPoint(bi.origin)===!1&&(bi.intersectSphere(ur,Cc)===null||bi.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let T=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=_r(this,p,t,n,c,h,u,T,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=_r(this,o,t,n,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let T=_,w=_+1,R=_+2;s=_r(this,p,t,n,c,h,u,T,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=_r(this,o,t,n,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rf(i,t,e,n,s,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;gr.copy(a),gr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gr);return c<e.near||c>e.far?null:{distance:c,point:gr.clone(),object:i}}function _r(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fr),i.getVertexPosition(l,dr),i.getVertexPosition(c,pr);let h=Rf(i,t,e,n,fr,dr,pr,Ic);if(h){let u=new L;Ri.getBarycoord(Ic,fr,dr,pr,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,l,c,u,new rt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Ri.getNormal(fr,dr,pr,f.normal),h.face=f,h.barycoord=u}return h}var Pe=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(x,m,p,y,v,_,b,T,w,R,S){let M=_/w,U=b/R,H=_/2,N=b/2,z=T/2,K=w+1,X=R+1,et=0,q=0,ot=new L;for(let vt=0;vt<X;vt++){let G=vt*U-N;for(let yt=0;yt<K;yt++){let Dt=yt*M-H;ot[x]=Dt*y,ot[m]=G*v,ot[p]=z,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[m]=0,ot[p]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(yt/w),u.push(1-vt/R),et+=1}}for(let vt=0;vt<R;vt++)for(let G=0;G<w;G++){let yt=f+G+K*vt,Dt=f+G+K*(vt+1),J=f+(G+1)+K*(vt+1),lt=f+(G+1)+K*vt;l.push(yt,Dt,lt),l.push(Dt,J,lt),q+=6}a.addGroup(d,q,S),d+=q,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Cf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var _i={clone:gs,merge:Je},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},kr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new L,Pc=new rt,Lc=new rt,Oe=class extends kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Lc),e.subVectors(Lc,Pc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ji=-90,ts=1,Ya=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(ji,ts,t,e);s.layers=this.layers,this.add(s);let r=new Oe(ji,ts,t,e);r.layers=this.layers,this.add(r);let o=new Oe(ji,ts,t,e);o.layers=this.layers,this.add(o);let a=new Oe(ji,ts,t,e);a.layers=this.layers,this.add(a);let l=new Oe(ji,ts,t,e);l.layers=this.layers,this.add(l);let c=new Oe(ji,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hr=class extends en{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ln});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=an),new Ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qo=new L,Lf=new L,Uf=new $t,Sn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qo.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uf.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Ui,xr=new L,Vs=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+h,m+g,_+y).normalize(),n[3].setComponents(l-o,f-h,m-g,_-y).normalize(),n[4].setComponents(l-a,f-u,m-x,_-v).normalize(),e===Wn)n[5].setComponents(l+a,f+u,m+x,_+v).normalize();else if(e===Ur)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ch(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Df(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ze=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<c;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),b=y+1+c*(p+1),T=y+1+c*p;d.push(v,_,T),d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sd=`#define PI 3.141592653589793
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
} // validated`,rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bd=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wd=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Dd=`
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wd=`#if defined( USE_POINTS_UV )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,Kp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,a1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,d1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Nf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Hf,aomap_pars_fragment:Vf,batching_pars_vertex:Gf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:jf,color_fragment:td,color_pars_fragment:ed,color_pars_vertex:nd,color_vertex:id,common:sd,cube_uv_reflection_fragment:rd,defaultnormal_vertex:od,displacementmap_pars_vertex:ad,displacementmap_vertex:ld,emissivemap_fragment:cd,emissivemap_pars_fragment:hd,colorspace_fragment:ud,colorspace_pars_fragment:fd,envmap_fragment:dd,envmap_common_pars_fragment:pd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Ad,envmap_vertex:_d,fog_vertex:xd,fog_pars_vertex:vd,fog_fragment:yd,fog_pars_fragment:Md,gradientmap_pars_fragment:bd,lightmap_pars_fragment:Sd,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Td,lights_pars_begin:wd,lights_toon_fragment:Rd,lights_toon_pars_fragment:Cd,lights_phong_fragment:Id,lights_phong_pars_fragment:Pd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Ud,lights_fragment_begin:Dd,lights_fragment_maps:Nd,lights_fragment_end:Fd,logdepthbuf_fragment:Od,logdepthbuf_pars_fragment:Bd,logdepthbuf_pars_vertex:zd,logdepthbuf_vertex:kd,map_fragment:Hd,map_pars_fragment:Vd,map_particle_fragment:Gd,map_particle_pars_fragment:Wd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:qd,morphinstance_vertex:Yd,morphcolor_vertex:Zd,morphnormal_vertex:$d,morphtarget_pars_vertex:Jd,morphtarget_vertex:Kd,normal_fragment_begin:Qd,normal_fragment_maps:jd,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:op,iridescence_pars_fragment:ap,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:hp,project_vertex:up,dithering_fragment:fp,dithering_pars_fragment:dp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:_p,shadowmap_vertex:xp,shadowmask_pars_fragment:vp,skinbase_vertex:yp,skinning_pars_vertex:Mp,skinning_vertex:bp,skinnormal_vertex:Sp,specularmap_fragment:Ep,specularmap_pars_fragment:Tp,tonemapping_fragment:wp,tonemapping_pars_fragment:Ap,transmission_fragment:Rp,transmission_pars_fragment:Cp,uv_pars_fragment:Ip,uv_pars_vertex:Pp,uv_vertex:Lp,worldpos_vertex:Up,background_vert:Dp,background_frag:Np,backgroundCube_vert:Fp,backgroundCube_frag:Op,cube_vert:Bp,cube_frag:zp,depth_vert:kp,depth_frag:Hp,distanceRGBA_vert:Vp,distanceRGBA_frag:Gp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:$p,meshlambert_vert:Jp,meshlambert_frag:Kp,meshmatcap_vert:Qp,meshmatcap_frag:jp,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:r1,meshtoon_vert:o1,meshtoon_frag:a1,points_vert:l1,points_frag:c1,shadow_vert:h1,shadow_frag:u1,sprite_vert:f1,sprite_frag:d1},St={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},In={basic:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([St.points,St.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([St.common,St.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([St.sprite,St.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Je([St.common,St.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Je([St.lights,St.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};In.physical={uniforms:Je([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var vr={r:0,b:0,g:0},Ei=new cn,p1=new ce;function m1(i,t,e,n,s,r,o){let a=new kt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=g(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===ho)?(h===void 0&&(h=new Ae(new Pe(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:gs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(v.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(Ei)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==le,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ae(new ze(2,2),new be({name:"BackgroundMaterial",uniforms:gs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(vr,Rh(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function g1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,U,H,N,z){let K=!1,X=u(N,H,U);r!==X&&(r=X,c(r.object)),K=d(M,N,H,z),K&&g(M,N,H,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(M,U,H,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,U,H){let N=H.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let K=z[U.id];K===void 0&&(K={},z[U.id]=K);let X=K[N];return X===void 0&&(X=f(l()),K[N]=X),X}function f(M){let U=[],H=[],N=[];for(let z=0;z<e;z++)U[z]=0,H[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,U,H,N){let z=r.attributes,K=U.attributes,X=0,et=H.getAttributes();for(let q in et)if(et[q].location>=0){let vt=z[q],G=K[q];if(G===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),vt===void 0||vt.attribute!==G||G&&vt.data!==G.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(M,U,H,N){let z={},K=U.attributes,X=0,et=H.getAttributes();for(let q in et)if(et[q].location>=0){let vt=K[q];vt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor));let G={};G.attribute=vt,vt&&vt.data&&(G.data=vt.data),z[q]=G,X++}r.attributes=z,r.attributesNum=X,r.index=N}function x(){let M=r.newAttributes;for(let U=0,H=M.length;U<H;U++)M[U]=0}function m(M){p(M,0)}function p(M,U){let H=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;H[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),z[M]!==U&&(i.vertexAttribDivisor(M,U),z[M]=U)}function y(){let M=r.newAttributes,U=r.enabledAttributes;for(let H=0,N=U.length;H<N;H++)U[H]!==M[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function v(M,U,H,N,z,K,X){X===!0?i.vertexAttribIPointer(M,U,H,z,K):i.vertexAttribPointer(M,U,H,N,z,K)}function _(M,U,H,N){x();let z=N.attributes,K=H.getAttributes(),X=U.defaultAttributeValues;for(let et in K){let q=K[et];if(q.location>=0){let ot=z[et];if(ot===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let vt=ot.normalized,G=ot.itemSize,yt=t.get(ot);if(yt===void 0)continue;let Dt=yt.buffer,J=yt.type,lt=yt.bytesPerElement,Et=J===i.INT||J===i.UNSIGNED_INT||ot.gpuType===Ll;if(ot.isInterleavedBufferAttribute){let ft=ot.data,Nt=ft.stride,Ht=ot.offset;if(ft.isInstancedInterleavedBuffer){for(let Pt=0;Pt<q.locationSize;Pt++)p(q.location+Pt,ft.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)m(q.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Pt=0;Pt<q.locationSize;Pt++)v(q.location+Pt,G/q.locationSize,J,vt,Nt*lt,(Ht+G/q.locationSize*Pt)*lt,Et)}else{if(ot.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)p(q.location+ft,ot.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ft=0;ft<q.locationSize;ft++)m(q.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let ft=0;ft<q.locationSize;ft++)v(q.location+ft,G/q.locationSize,J,vt,G*lt,G/q.locationSize*ft*lt,Et)}}else if(X!==void 0){let vt=X[et];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(q.location,vt);break;case 3:i.vertexAttrib3fv(q.location,vt);break;case 4:i.vertexAttrib4fv(q.location,vt);break;default:i.vertexAttrib1fv(q.location,vt)}}}}y()}function b(){R();for(let M in n){let U=n[M];for(let H in U){let N=U[H];for(let z in N)h(N[z].object),delete N[z];delete U[H]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let U=n[M.id];for(let H in U){let N=U[H];for(let z in N)h(N[z].object),delete N[z];delete U[H]}delete n[M.id]}function w(M){for(let U in n){let H=n[U];if(H[M.id]===void 0)continue;let N=H[M.id];for(let z in N)h(N[z].object),delete N[z];delete H[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function _1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==En&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Pn&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Sn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=h(g,f,v,d);for(let b=0;b!==v;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function y1(i){let t=new WeakMap;function e(o,a){return a===da?o.mapping=fs:a===pa&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===da||a===pa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Za(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _s=class extends kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ss=4,Uc=[.125,.215,.35,.446,.526,.582],Ci=20,Yo=new _s,Dc=new kt,Zo=null,$o=0,Jo=0,Ko=!1,wi=(1+Math.sqrt(5))/2,es=1/wi,Nc=[new L(-wi,es,0),new L(wi,es,0),new L(-es,0,wi),new L(es,0,wi),new L(0,wi,-es),new L(0,wi,es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Vr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zo,$o,Jo),this._renderer.xr.enabled=Ko,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Ke,format:En,colorSpace:ys,depthBuffer:!1},s=Fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(r)),this._blurMaterial=b1(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s){let a=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Dc),h.toneMapping=ci,h.autoClear=!1;let d=new Zn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new Ae(new Pe,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Dc),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;yr(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fs||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nc[(s-r-1)%Nc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let p=[],y=0;for(let w=0;w<Ci;++w){let R=w/x,S=Math.exp(-R*R/2);p.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[s],b=3*_*(s>v-ss?s-v+ss:0),T=4*(this._cubeSize-_);yr(e,b,T,3*_,2*_),l.setRenderTarget(e),l.render(u,Yo)}};function M1(i){let t=[],e=[],n=[],s=i,r=i-ss+1+Uc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ss?l=Uc[o-i+ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,R=T>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(S,x*g*T),v.set(f,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let b=new ue;b.setAttribute("position",new Re(y,x)),b.setAttribute("uv",new Re(v,m)),b.setAttribute("faceIndex",new Re(_,p)),t.push(b),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fc(i,t,e){let n=new Ce(i,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function b1(i,t,e){let n=new Float32Array(Ci),s=new L(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Oc(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Bc(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function S1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===da||l===pa,h=l===fs||l===ds;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Vr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Vr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function E1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],T=y[v+1],w=y[v+2];f.push(b,T,T,w,w,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,T=v+1,w=v+2;f.push(b,T,T,w,w,b)}}else return;let m=new(wh(f)?zr:Br)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function w1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R1(i,t,e){let n=new WeakMap,s=new se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*b*4*u),w=new Fr(T,_,b,u);w.type=Pn,w.needsUpdate=!0;let R=v*4;for(let M=0;M<u;M++){let U=m[M],H=p[M],N=y[M],z=_*b*4*M;for(let K=0;K<U.count;K++){let X=K*R;d===!0&&(s.fromBufferAttribute(U,K),T[z+X+0]=s.x,T[z+X+1]=s.y,T[z+X+2]=s.z,T[z+X+3]=0),g===!0&&(s.fromBufferAttribute(H,K),T[z+X+4]=s.x,T[z+X+5]=s.y,T[z+X+6]=s.z,T[z+X+7]=0),x===!0&&(s.fromBufferAttribute(N,K),T[z+X+8]=s.x,T[z+X+9]=s.y,T[z+X+10]=s.z,T[z+X+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new rt(_,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Gr=class extends en{constructor(t,e,n,s,r,o,a,l,c,h=as){if(h!==as&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Li),n===void 0&&h===ms&&(n=ps),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ih=new en,zc=new Gr(1,1),Ph=new Fr,Lh=new Xa,Uh=new Hr,kc=[],Hc=[],Vc=new Float32Array(16),Gc=new Float32Array(9),Wc=new Float32Array(4);function Ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kc[s];if(r===void 0&&(r=new Float32Array(s),kc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),Ue(e,n)}}function N1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Gc.set(n),i.uniformMatrix3fv(this.addr,!1,Gc),Ue(e,n)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),Ue(e,n)}}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=Eh,r=zc):r=Ih,e.setTexture2D(t||r,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uh,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ph,s)}function $1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return L1;case 35666:return U1;case 35674:return D1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return H1;case 36294:return V1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}function J1(i,t){i.uniform1fv(this.addr,t)}function K1(i,t){let e=Ms(t,this.size,2);i.uniform2fv(this.addr,e)}function Q1(i,t){let e=Ms(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){let e=Ms(t,this.size,4);i.uniform4fv(this.addr,e)}function t0(i,t){let e=Ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e0(i,t){let e=Ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n0(i,t){let e=Ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i0(i,t){i.uniform1iv(this.addr,t)}function s0(i,t){i.uniform2iv(this.addr,t)}function r0(i,t){i.uniform3iv(this.addr,t)}function o0(i,t){i.uniform4iv(this.addr,t)}function a0(i,t){i.uniform1uiv(this.addr,t)}function l0(i,t){i.uniform2uiv(this.addr,t)}function c0(i,t){i.uniform3uiv(this.addr,t)}function h0(i,t){i.uniform4uiv(this.addr,t)}function u0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ih,r[o])}function f0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lh,r[o])}function d0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uh,r[o])}function p0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ph,r[o])}function m0(i){switch(i){case 5126:return J1;case 35664:return K1;case 35665:return Q1;case 35666:return j1;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}var $a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$1(e.type)}},Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}},Ka=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qo=/(\w+)(\])?(\[|\.)?/g;function Xc(i,t){i.seq.push(t),i.map[t.id]=t}function g0(i,t,e){let n=i.name,s=n.length;for(Qo.lastIndex=0;;){let r=Qo.exec(n),o=Qo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xc(e,c===void 0?new $a(a,i,t):new Ja(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ka(a),Xc(e,u)),e=u}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);g0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _0=37297,x0=0;function v0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yc=new $t;function y0(i){te._getMatrix(Yc,te.workingColorSpace,i);let t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v0(i.getShaderSource(t),o)}else return s}function M0(i,t){let e=y0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b0(i,t){let e;switch(t){case Al:e="Linear";break;case Rl:e="Reinhard";break;case Cl:e="Cineon";break;case $s:e="ACESFilmic";break;case Il:e="AgX";break;case Pl:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mr=new L;function S0(){te.getLuminanceCoefficients(Mr);let i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function T0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ds(i){return i!==""}function $c(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(A0,C0)}var R0=new Map;function C0(i,t){let e=Jt[t];if(e===void 0){let n=R0.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(I0,P0)}function P0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function L0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function N0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wl:t="ENVMAP_BLENDING_MULTIPLY";break;case Fu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function F0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function O0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L0(e),c=U0(e),h=D0(e),u=N0(e),f=F0(e),d=E0(e),g=T0(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ci?b0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,M0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Qa(o),o=$c(o,e),o=Jc(o,e),a=Qa(a),a=$c(a,e),a=Jc(a,e),o=Kc(o),a=Kc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,b=qc(s,s.VERTEX_SHADER,v),T=qc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(U){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(b).trim(),z=s.getShaderInfoLog(T).trim(),K=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{let et=Zc(s,b,"vertex"),q=Zc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+et+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||z==="")&&(X=!1);X&&(U.diagnostics={runnable:K,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(b),s.deleteShader(T),R=new cs(s,x),S=w0(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,_0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var B0=0,ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tl(t),e.set(t,n)),n}},tl=class{constructor(t){this.id=B0++,this.code=t,this.usedTimes=0}};function z0(i,t,e,n,s,r,o){let a=new Or,l=new ja,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,U,H,N){let z=H.fog,K=N.geometry,X=S.isMeshStandardMaterial?H.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),q=et&&et.mapping===ho?et.image.height:null,ot=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let vt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,G=vt!==void 0?vt.length:0,yt=0;K.morphAttributes.position!==void 0&&(yt=1),K.morphAttributes.normal!==void 0&&(yt=2),K.morphAttributes.color!==void 0&&(yt=3);let Dt,J,lt,Et;if(ot){let Yt=In[ot];Dt=Yt.vertexShader,J=Yt.fragmentShader}else Dt=S.vertexShader,J=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),Et=l.getFragmentShaderID(S);let ft=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,Pt=N.isBatchedMesh===!0,Xt=!!S.map,it=!!S.matcap,ct=!!et,I=!!S.aoMap,Ut=!!S.lightMap,at=!!S.bumpMap,Rt=!!S.normalMap,_t=!!S.displacementMap,Vt=!!S.emissiveMap,Ct=!!S.metalnessMap,C=!!S.roughnessMap,E=S.anisotropy>0,W=S.clearcoat>0,Q=S.dispersion>0,st=S.iridescence>0,tt=S.sheen>0,Lt=S.transmission>0,bt=E&&!!S.anisotropyMap,It=W&&!!S.clearcoatMap,Kt=W&&!!S.clearcoatNormalMap,ht=W&&!!S.clearcoatRoughnessMap,D=st&&!!S.iridescenceMap,k=st&&!!S.iridescenceThicknessMap,$=tt&&!!S.sheenColorMap,B=tt&&!!S.sheenRoughnessMap,dt=!!S.specularMap,xt=!!S.specularColorMap,mt=!!S.specularIntensityMap,P=Lt&&!!S.transmissionMap,nt=Lt&&!!S.thicknessMap,V=!!S.gradientMap,j=!!S.alphaMap,gt=S.alphaTest>0,Mt=!!S.alphaHash,Tt=!!S.extensions,Qt=ci;S.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let ne={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:J,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:Et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ys,alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:it,envMap:ct,envMapMode:ct&&et.mapping,envMapCubeUVHeight:q,aoMap:I,lightMap:Ut,bumpMap:at,normalMap:Rt,displacementMap:f&&_t,emissiveMap:Vt,normalMapObjectSpace:Rt&&S.normalMapType===Vu,normalMapTangentSpace:Rt&&S.normalMapType===zl,metalnessMap:Ct,roughnessMap:C,anisotropy:E,anisotropyMap:bt,clearcoat:W,clearcoatMap:It,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ht,dispersion:Q,iridescence:st,iridescenceMap:D,iridescenceThicknessMap:k,sheen:tt,sheenColorMap:$,sheenRoughnessMap:B,specularMap:dt,specularColorMap:xt,specularIntensityMap:mt,transmission:Lt,transmissionMap:P,thicknessMap:nt,gradientMap:V,opaque:S.transparent===!1&&S.blending===os&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:gt,alphaHash:Mt,combine:S.combine,mapUv:Xt&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:Ut&&x(S.lightMap.channel),bumpMapUv:at&&x(S.bumpMap.channel),normalMapUv:Rt&&x(S.normalMap.channel),displacementMapUv:_t&&x(S.displacementMap.channel),emissiveMapUv:Vt&&x(S.emissiveMap.channel),metalnessMapUv:Ct&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:bt&&x(S.anisotropyMap.channel),clearcoatMapUv:It&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:k&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:$&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:B&&x(S.sheenRoughnessMap.channel),specularMapUv:dt&&x(S.specularMap.channel),specularColorMapUv:xt&&x(S.specularColorMap.channel),specularIntensityMapUv:mt&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:nt&&x(S.thicknessMap.channel),alphaMapUv:j&&x(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Rt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!K.attributes.uv&&(Xt||j),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:N.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===he,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)M.push(U),M.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],U;if(M){let H=In[M];U=_i.clone(H.uniforms)}else U=S.uniforms;return U}function b(S,M){let U;for(let H=0,N=h.length;H<N;H++){let z=h[H];if(z.cacheKey===M){U=z,++U.usedTimes;break}}return U===void 0&&(U=new O0(i,M,S,r),h.push(U)),U}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:R}}function k0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||H0),n.length>1&&n.sort(f||jc),s.length>1&&s.sort(f||jc)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function V0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new th,i.set(n,[o])):s>=r.length?(o=new th,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function G0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function W0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X0=0;function q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y0(i){let t=new G0,e=W0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ce,o=new ce;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,b=0,T=0,w=0;c.sort(q0);for(let S=0,M=c.length;S<M;S++){let U=c[S],H=U.color,N=U.intensity,z=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=H.r*N,u+=H.g*N,f+=H.b*N;else if(U.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(U.sh.coefficients[X],N);w++}else if(U.isDirectionalLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let et=U.shadow,q=e.get(U);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=U.shadow.matrix,y++}n.directional[d]=X,d++}else if(U.isSpotLight){let X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(H).multiplyScalar(N),X.distance=z,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,n.spot[x]=X;let et=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,et.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[x]=et.matrix,U.castShadow){let q=e.get(U);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=K,_++}x++}else if(U.isRectAreaLight){let X=t.get(U);X.color.copy(H).multiplyScalar(N),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=X,m++}else if(U.isPointLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){let et=U.shadow,q=e.get(U);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=U.shadow.matrix,v++}n.point[g]=X,g++}else if(U.isHemisphereLight){let X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(N),X.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=w,n.version=X0++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function eh(i){let t=new Y0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Z0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eh(i),t.set(s,[a])):r>=o.length?(a=new eh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var el=class extends di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J0=`uniform sampler2D shadow_pass;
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
}`;function K0(i,t,e){let n=new Vs,s=new rt,r=new rt,o=new se,a=new el({depthPacking:Hu}),l=new nl,c={},h=e.maxTextureSize,u={[ui]:Xe,[Xe]:ui,[he]:he},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:$0,fragmentShader:J0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let p=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ln),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=p!==Gn&&this.type===Gn,z=p===Gn&&this.type!==Gn;for(let K=0,X=T.length;K<X;K++){let et=T[K],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ot=q.getFrameExtents();if(s.multiply(ot),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y)),q.map===null||N===!0||z===!0){let G=this.type!==Gn?{minFilter:ln,magFilter:ln}:{};q.map!==null&&q.map.dispose(),q.map=new Ce(s.x,s.y,G),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let vt=q.getViewportCount();for(let G=0;G<vt;G++){let yt=q.getViewport(G);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),H.viewport(o),q.updateMatrices(et,G),n=q.getFrustum(),_(w,R,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===Gn&&y(q,R),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,U)};function y(T,w){let R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ce(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,R,d,x,null)}function v(T,w,R,S){let M=null,U=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)M=U;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let H=M.uuid,N=w.uuid,z=c[H];z===void 0&&(z={},c[H]=z);let K=z[N];K===void 0&&(K=M.clone(),z[N]=K,w.addEventListener("dispose",b)),M=K}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Gn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=R}return M}function _(T,w,R,S,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let N=t.update(T),z=T.material;if(Array.isArray(z)){let K=N.groups;for(let X=0,et=K.length;X<et;X++){let q=K[X],ot=z[q.materialIndex];if(ot&&ot.visible){let vt=v(T,ot,S,M);T.onBeforeShadow(i,T,w,R,N,vt,q),i.renderBufferDirect(R,null,N,vt,T,q),T.onAfterShadow(i,T,w,R,N,vt,q)}}}else if(z.visible){let K=v(T,z,S,M);T.onBeforeShadow(i,T,w,R,N,K,null),i.renderBufferDirect(R,null,N,K,T,null),T.onAfterShadow(i,T,w,R,N,K,null)}}let H=T.children;for(let N=0,z=H.length;N<z;N++)_(H[N],w,R,S,M)}function b(T){T.target.removeEventListener("dispose",b);for(let R in c){let S=c[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Q0={[oa]:aa,[la]:ua,[ca]:fa,[us]:ha,[aa]:oa,[ua]:la,[fa]:ca,[ha]:us};function j0(i,t){function e(){let P=!1,nt=new se,V=null,j=new se(0,0,0,0);return{setMask:function(gt){V!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),V=gt)},setLocked:function(gt){P=gt},setClear:function(gt,Mt,Tt,Qt,ne){ne===!0&&(gt*=Qt,Mt*=Qt,Tt*=Qt),nt.set(gt,Mt,Tt,Qt),j.equals(nt)===!1&&(i.clearColor(gt,Mt,Tt,Qt),j.copy(nt))},reset:function(){P=!1,V=null,j.set(-1,0,0,0)}}}function n(){let P=!1,nt=!1,V=null,j=null,gt=null;return{setReversed:function(Mt){if(nt!==Mt){let Tt=t.get("EXT_clip_control");nt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=gt;gt=null,this.setClear(Qt)}nt=Mt},getReversed:function(){return nt},setTest:function(Mt){Mt?ft(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Mt){V!==Mt&&!P&&(i.depthMask(Mt),V=Mt)},setFunc:function(Mt){if(nt&&(Mt=Q0[Mt]),j!==Mt){switch(Mt){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){gt!==Mt&&(nt&&(Mt=1-Mt),i.clearDepth(Mt),gt=Mt)},reset:function(){P=!1,V=null,j=null,gt=null,nt=!1}}}function s(){let P=!1,nt=null,V=null,j=null,gt=null,Mt=null,Tt=null,Qt=null,ne=null;return{setTest:function(Yt){P||(Yt?ft(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Yt){nt!==Yt&&!P&&(i.stencilMask(Yt),nt=Yt)},setFunc:function(Yt,Ee,ye){(V!==Yt||j!==Ee||gt!==ye)&&(i.stencilFunc(Yt,Ee,ye),V=Yt,j=Ee,gt=ye)},setOp:function(Yt,Ee,ye){(Mt!==Yt||Tt!==Ee||Qt!==ye)&&(i.stencilOp(Yt,Ee,ye),Mt=Yt,Tt=Ee,Qt=ye)},setLocked:function(Yt){P=Yt},setClear:function(Yt){ne!==Yt&&(i.clearStencil(Yt),ne=Yt)},reset:function(){P=!1,nt=null,V=null,j=null,gt=null,Mt=null,Tt=null,Qt=null,ne=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,T=null,w=new kt(0,0,0),R=0,S=!1,M=null,U=null,H=null,N=null,z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,et=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=et>=2);let ot=null,vt={},G=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Dt=new se().fromArray(G),J=new se().fromArray(yt);function lt(P,nt,V,j){let gt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<V;Tt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(nt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Mt}let Et={};Et[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(us),at(!1),Rt(ic),ft(i.CULL_FACE),I(Ln);function ft(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Nt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ht(P,nt){return u[P]!==nt?(i.bindFramebuffer(P,nt),u[P]=nt,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Pt(P,nt){let V=d,j=!1;if(P){V=f.get(nt),V===void 0&&(V=[],f.set(nt,V));let gt=P.textures;if(V.length!==gt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Tt=gt.length;Mt<Tt;Mt++)V[Mt]=i.COLOR_ATTACHMENT0+Mt;V.length=gt.length,j=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,j=!0);j&&i.drawBuffers(V)}function Xt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let it={[Ai]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};it[Mu]=i.MIN,it[bu]=i.MAX;let ct={[Su]:i.ZERO,[Eu]:i.ONE,[Tu]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(P,nt,V,j,gt,Mt,Tt,Qt,ne,Yt){if(P===Ln){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),P!==xu){if(P!==m||Yt!==S){if((p!==Ai||_!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,_=Ai),Yt)switch(P){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}y=null,v=null,b=null,T=null,w.set(0,0,0),R=0,m=P,S=Yt}return}gt=gt||nt,Mt=Mt||V,Tt=Tt||j,(nt!==p||gt!==_)&&(i.blendEquationSeparate(it[nt],it[gt]),p=nt,_=gt),(V!==y||j!==v||Mt!==b||Tt!==T)&&(i.blendFuncSeparate(ct[V],ct[j],ct[Mt],ct[Tt]),y=V,v=j,b=Mt,T=Tt),(Qt.equals(w)===!1||ne!==R)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ne),w.copy(Qt),R=ne),m=P,S=!1}function Ut(P,nt){P.side===he?Nt(i.CULL_FACE):ft(i.CULL_FACE);let V=P.side===Xe;nt&&(V=!V),at(V),P.blending===os&&P.transparent===!1?I(Ln):I(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let j=P.stencilWrite;a.setTest(j),j&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Vt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function Rt(P){P!==mu?(ft(i.CULL_FACE),P!==U&&(P===ic?i.cullFace(i.BACK):P===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),U=P}function _t(P){P!==H&&(X&&i.lineWidth(P),H=P)}function Vt(P,nt,V){P?(ft(i.POLYGON_OFFSET_FILL),(N!==nt||z!==V)&&(i.polygonOffset(nt,V),N=nt,z=V)):Nt(i.POLYGON_OFFSET_FILL)}function Ct(P){P?ft(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function C(P){P===void 0&&(P=i.TEXTURE0+K-1),ot!==P&&(i.activeTexture(P),ot=P)}function E(P,nt,V){V===void 0&&(ot===null?V=i.TEXTURE0+K-1:V=ot);let j=vt[V];j===void 0&&(j={type:void 0,texture:void 0},vt[V]=j),(j.type!==P||j.texture!==nt)&&(ot!==V&&(i.activeTexture(V),ot=V),i.bindTexture(P,nt||Et[P]),j.type=P,j.texture=nt)}function W(){let P=vt[ot];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function D(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function k(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(P){Dt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Dt.copy(P))}function B(P){J.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),J.copy(P))}function dt(P,nt){let V=c.get(nt);V===void 0&&(V=new WeakMap,c.set(nt,V));let j=V.get(P);j===void 0&&(j=i.getUniformBlockIndex(nt,P.name),V.set(P,j))}function xt(P,nt){let j=c.get(nt).get(P);l.get(nt)!==j&&(i.uniformBlockBinding(nt,j,P.__bindingPointIndex),l.set(nt,j))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,vt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,T=null,w=new kt(0,0,0),R=0,S=!1,M=null,U=null,H=null,N=null,z=null,Dt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Nt,bindFramebuffer:Ht,drawBuffers:Pt,useProgram:Xt,setBlending:I,setMaterial:Ut,setFlipSided:at,setCullFace:Rt,setLineWidth:_t,setPolygonOffset:Vt,setScissorTest:Ct,activeTexture:C,bindTexture:E,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:st,texImage2D:D,texImage3D:k,updateUBOMapping:dt,uniformBlockBinding:xt,texStorage2D:Kt,texStorage3D:ht,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:bt,compressedTexSubImage3D:It,scissor:$,viewport:B,reset:mt}}function nh(i,t,e,n){let s=tm(n);switch(e){case xh:return i*t;case yh:return i*t;case Mh:return i*t*2;case Nl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case bh:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(i,8)*Math.max(t,8)/2;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pr:case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sh:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tm(i){switch(i){case qn:case mh:return{byteLength:1,components:1};case ks:case gh:case Ke:return{byteLength:2,components:1};case Ul:case Dl:return{byteLength:2,components:4};case Li:case Ll:case Pn:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function em(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):Dr("canvas")}function x(C,E,W){let Q=1,st=Ct(C);if((st.width>W||st.height>W)&&(Q=W/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let tt=Math.floor(Q*st.width),Lt=Math.floor(Q*st.height);u===void 0&&(u=g(tt,Lt));let bt=E?g(tt,Lt):u;return bt.width=tt,bt.height=Lt,bt.getContext("2d").drawImage(C,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Lt+")."),bt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,E,W,Q,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=E;if(E===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),E===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),E===i.RGBA){let Lt=st?uo:te.getTransfer(Q);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=Lt===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(C,E){let W;return C?E===null||E===Li||E===ps?W=i.DEPTH24_STENCIL8:E===Pn?W=i.DEPTH32F_STENCIL8:E===ks&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Li||E===ps?W=i.DEPTH_COMPONENT24:E===Pn?W=i.DEPTH_COMPONENT32F:E===ks&&(W=i.DEPTH_COMPONENT16),W}function b(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function T(C){let E=C.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&h.delete(E)}function w(C){let E=C.target;E.removeEventListener("dispose",w),M(E)}function R(C){let E=n.get(C);if(E.__webglInit===void 0)return;let W=C.source,Q=f.get(W);if(Q){let st=Q[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(C),Object.keys(Q).length===0&&f.delete(W)}n.remove(C)}function S(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let W=C.source,Q=f.get(W);delete Q[E.__cacheKey],o.memory.textures--}function M(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let st=0;st<E.__webglFramebuffer[Q].length;st++)i.deleteFramebuffer(E.__webglFramebuffer[Q][st]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=C.textures;for(let Q=0,st=W.length;Q<st;Q++){let tt=n.get(W[Q]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(C)}let U=0;function H(){U=0}function N(){let C=U;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function K(C,E){let W=n.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,C,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function X(C,E){let W=n.get(C);if(C.version>0&&W.__version!==C.version){J(W,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function et(C,E){let W=n.get(C);if(C.version>0&&W.__version!==C.version){J(W,C,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function q(C,E){let W=n.get(C);if(C.version>0&&W.__version!==C.version){lt(W,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let ot={[Un]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},vt={[ln]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},G={[Gu]:i.NEVER,[$u]:i.ALWAYS,[Wu]:i.LESS,[Eh]:i.LEQUAL,[Xu]:i.EQUAL,[Zu]:i.GEQUAL,[qu]:i.GREATER,[Yu]:i.NOTEQUAL};function yt(C,E){if(E.type===Pn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===an||E.magFilter===To||E.magFilter===er||E.magFilter===Pi||E.minFilter===an||E.minFilter===To||E.minFilter===er||E.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,vt[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,vt[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==er&&E.minFilter!==Pi||E.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(C,E){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",T));let Q=E.source,st=f.get(Q);st===void 0&&(st={},f.set(Q,st));let tt=z(E);if(tt!==C.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[tt].usedTimes++;let Lt=st[C.__cacheKey];Lt!==void 0&&(st[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(E)),C.__cacheKey=tt,C.__webglTexture=st[tt].texture}return W}function J(C,E,W){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);let st=Dt(C,E),tt=E.source;e.bindTexture(Q,C.__webglTexture,i.TEXTURE0+W);let Lt=n.get(tt);if(tt.version!==Lt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let bt=te.getPrimaries(te.workingColorSpace),It=E.colorSpace===ai?null:te.getPrimaries(E.colorSpace),Kt=E.colorSpace===ai||bt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ht=x(E.image,!1,s.maxTextureSize);ht=Vt(E,ht);let D=r.convert(E.format,E.colorSpace),k=r.convert(E.type),$=v(E.internalFormat,D,k,E.colorSpace,E.isVideoTexture);yt(Q,E);let B,dt=E.mipmaps,xt=E.isVideoTexture!==!0,mt=Lt.__version===void 0||st===!0,P=tt.dataReady,nt=b(E,ht);if(E.isDepthTexture)$=_(E.format===ms,E.type),mt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,$,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,$,ht.width,ht.height,0,D,k,null));else if(E.isDataTexture)if(dt.length>0){xt&&mt&&e.texStorage2D(i.TEXTURE_2D,nt,$,dt[0].width,dt[0].height);for(let V=0,j=dt.length;V<j;V++)B=dt[V],xt?P&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,B.width,B.height,D,k,B.data):e.texImage2D(i.TEXTURE_2D,V,$,B.width,B.height,0,D,k,B.data);E.generateMipmaps=!1}else xt?(mt&&e.texStorage2D(i.TEXTURE_2D,nt,$,ht.width,ht.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,D,k,ht.data)):e.texImage2D(i.TEXTURE_2D,0,$,ht.width,ht.height,0,D,k,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,$,dt[0].width,dt[0].height,ht.depth);for(let V=0,j=dt.length;V<j;V++)if(B=dt[V],E.format!==En)if(D!==null)if(xt){if(P)if(E.layerUpdates.size>0){let gt=nh(B.width,B.height,E.format,E.type);for(let Mt of E.layerUpdates){let Tt=B.data.subarray(Mt*gt/B.data.BYTES_PER_ELEMENT,(Mt+1)*gt/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,Mt,B.width,B.height,1,D,Tt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,B.width,B.height,ht.depth,D,B.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,$,B.width,B.height,ht.depth,0,B.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,B.width,B.height,ht.depth,D,k,B.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,$,B.width,B.height,ht.depth,0,D,k,B.data)}else{xt&&mt&&e.texStorage2D(i.TEXTURE_2D,nt,$,dt[0].width,dt[0].height);for(let V=0,j=dt.length;V<j;V++)B=dt[V],E.format!==En?D!==null?xt?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,B.width,B.height,D,B.data):e.compressedTexImage2D(i.TEXTURE_2D,V,$,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?P&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,B.width,B.height,D,k,B.data):e.texImage2D(i.TEXTURE_2D,V,$,B.width,B.height,0,D,k,B.data)}else if(E.isDataArrayTexture)if(xt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,$,ht.width,ht.height,ht.depth),P)if(E.layerUpdates.size>0){let V=nh(ht.width,ht.height,E.format,E.type);for(let j of E.layerUpdates){let gt=ht.data.subarray(j*V/ht.data.BYTES_PER_ELEMENT,(j+1)*V/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ht.width,ht.height,1,D,k,gt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,D,k,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,ht.width,ht.height,ht.depth,0,D,k,ht.data);else if(E.isData3DTexture)xt?(mt&&e.texStorage3D(i.TEXTURE_3D,nt,$,ht.width,ht.height,ht.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,D,k,ht.data)):e.texImage3D(i.TEXTURE_3D,0,$,ht.width,ht.height,ht.depth,0,D,k,ht.data);else if(E.isFramebufferTexture){if(mt)if(xt)e.texStorage2D(i.TEXTURE_2D,nt,$,ht.width,ht.height);else{let V=ht.width,j=ht.height;for(let gt=0;gt<nt;gt++)e.texImage2D(i.TEXTURE_2D,gt,$,V,j,0,D,k,null),V>>=1,j>>=1}}else if(dt.length>0){if(xt&&mt){let V=Ct(dt[0]);e.texStorage2D(i.TEXTURE_2D,nt,$,V.width,V.height)}for(let V=0,j=dt.length;V<j;V++)B=dt[V],xt?P&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,D,k,B):e.texImage2D(i.TEXTURE_2D,V,$,D,k,B);E.generateMipmaps=!1}else if(xt){if(mt){let V=Ct(ht);e.texStorage2D(i.TEXTURE_2D,nt,$,V.width,V.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,D,k,ht)}else e.texImage2D(i.TEXTURE_2D,0,$,D,k,ht);m(E)&&p(Q),Lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function lt(C,E,W){if(E.image.length!==6)return;let Q=Dt(C,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let tt=n.get(st);if(st.version!==tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+W);let Lt=te.getPrimaries(te.workingColorSpace),bt=E.colorSpace===ai?null:te.getPrimaries(E.colorSpace),It=E.colorSpace===ai||Lt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,D=[];for(let j=0;j<6;j++)!Kt&&!ht?D[j]=x(E.image[j],!0,s.maxCubemapSize):D[j]=ht?E.image[j].image:E.image[j],D[j]=Vt(E,D[j]);let k=D[0],$=r.convert(E.format,E.colorSpace),B=r.convert(E.type),dt=v(E.internalFormat,$,B,E.colorSpace),xt=E.isVideoTexture!==!0,mt=tt.__version===void 0||Q===!0,P=st.dataReady,nt=b(E,k);yt(i.TEXTURE_CUBE_MAP,E);let V;if(Kt){xt&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,dt,k.width,k.height);for(let j=0;j<6;j++){V=D[j].mipmaps;for(let gt=0;gt<V.length;gt++){let Mt=V[gt];E.format!==En?$!==null?xt?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,Mt.width,Mt.height,$,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,Mt.width,Mt.height,$,B,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,dt,Mt.width,Mt.height,0,$,B,Mt.data)}}}else{if(V=E.mipmaps,xt&&mt){V.length>0&&nt++;let j=Ct(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,dt,j.width,j.height)}for(let j=0;j<6;j++)if(ht){xt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,D[j].width,D[j].height,$,B,D[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,dt,D[j].width,D[j].height,0,$,B,D[j].data);for(let gt=0;gt<V.length;gt++){let Tt=V[gt].image[j].image;xt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,Tt.width,Tt.height,$,B,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,dt,Tt.width,Tt.height,0,$,B,Tt.data)}}else{xt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,$,B,D[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,dt,$,B,D[j]);for(let gt=0;gt<V.length;gt++){let Mt=V[gt];xt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,$,B,Mt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,dt,$,B,Mt.image[j])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),tt.__version=st.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Et(C,E,W,Q,st,tt){let Lt=r.convert(W.format,W.colorSpace),bt=r.convert(W.type),It=v(W.internalFormat,Lt,bt,W.colorSpace),Kt=n.get(E),ht=n.get(W);if(ht.__renderTarget=E,!Kt.__hasExternalTextures){let D=Math.max(1,E.width>>tt),k=Math.max(1,E.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,It,D,k,E.depth,0,Lt,bt,null):e.texImage2D(st,tt,It,D,k,0,Lt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,st,ht.__webglTexture,0,at(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,st,ht.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(C,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let Q=E.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,tt=_(E.stencilBuffer,st),Lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=at(E);Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,tt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,C)}else{let Q=E.textures;for(let st=0;st<Q.length;st++){let tt=Q[st],Lt=r.convert(tt.format,tt.colorSpace),bt=r.convert(tt.type),It=v(tt.internalFormat,Lt,bt,tt.colorSpace),Kt=at(E);W&&Rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,It,E.width,E.height):Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,It,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,It,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K(E.depthTexture,0);let st=Q.__webglTexture,tt=at(E);if(E.depthTexture.format===as)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(E.depthTexture.format===ms)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Ht(C){let E=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=Q}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Nt(E.__webglFramebuffer,C)}else if(W){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),ft(E.__webglDepthbuffer[Q],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ft(E.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,E,W){let Q=n.get(C);E!==void 0&&Et(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ht(C)}function Xt(C){let E=C.texture,W=n.get(C),Q=n.get(E);C.addEventListener("dispose",w);let st=C.textures,tt=C.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,o.memory.textures++),tt){W.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[bt]=[];for(let It=0;It<E.mipmaps.length;It++)W.__webglFramebuffer[bt][It]=i.createFramebuffer()}else W.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)W.__webglFramebuffer[bt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let bt=0,It=st.length;bt<It;bt++){let Kt=n.get(st[bt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Rt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let bt=0;bt<st.length;bt++){let It=st[bt];W.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[bt]);let Kt=r.convert(It.format,It.colorSpace),ht=r.convert(It.type),D=v(It.internalFormat,Kt,ht,It.colorSpace,C.isXRRenderTarget===!0),k=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,W.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),yt(i.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)Et(W.__webglFramebuffer[bt][It],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,It);else Et(W.__webglFramebuffer[bt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let bt=0,It=st.length;bt<It;bt++){let Kt=st[bt],ht=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),yt(i.TEXTURE_2D,Kt),Et(W.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(bt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Q.__webglTexture),yt(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)Et(W.__webglFramebuffer[It],C,E,i.COLOR_ATTACHMENT0,bt,It);else Et(W.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,bt,0);m(E)&&p(bt),e.unbindTexture()}C.depthBuffer&&Ht(C)}function it(C){let E=C.textures;for(let W=0,Q=E.length;W<Q;W++){let st=E[W];if(m(st)){let tt=y(C),Lt=n.get(st).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}let ct=[],I=[];function Ut(C){if(C.samples>0){if(Rt(C)===!1){let E=C.textures,W=C.width,Q=C.height,st=i.COLOR_BUFFER_BIT,tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(C),bt=E.length>1;if(bt)for(let It=0;It<E.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let It=0;It<E.length;It++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let Kt=n.get(E[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,st,i.NEAREST),l===!0&&(ct.length=0,I.length=0,ct.push(i.COLOR_ATTACHMENT0+It),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ct.push(tt),I.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let It=0;It<E.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let Kt=n.get(E[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function Rt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _t(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Vt(C,E){let W=C.colorSpace,Q=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ys&&W!==ai&&(te.getTransfer(W)===le?(Q!==En||st!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=Pt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Rt}function nm(i,t){function e(n,s=ai){let r,o=te.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===En)return i.RGBA;if(n===yh)return i.LUMINANCE;if(n===Mh)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===bh)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Ir)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===Ma||n===ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===Ma)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Ua||n===Da||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pr||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===za||n===ka||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var il=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},li=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rm=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:sm,fragmentShader:rm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rl=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new sl,m=e.getContextAttributes(),p=null,y=null,v=[],_=[],b=new rt,T=null,w=new Oe;w.viewport=new se;let R=new Oe;R.viewport=new se;let S=[w,R],M=new il,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=v[J];return lt===void 0&&(lt=new Os,v[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=v[J];return lt===void 0&&(lt=new Os,v[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=v[J];return lt===void 0&&(lt=new Os,v[J]=lt),lt.getHandSpace()};function N(J){let lt=_.indexOf(J.inputSource);if(lt===-1)return;let Et=v[lt];Et!==void 0&&(Et.update(J.inputSource,J.frame,c||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let J=0;J<v.length;J++){let lt=_[J];lt!==null&&(_[J]=null,v[J].disconnect(lt))}U=null,H=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ce(d.framebufferWidth,d.framebufferHeight,{format:En,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Et=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ms:as,Et=m.stencil?ps:Li);let Nt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ce(f.textureWidth,f.textureHeight,{format:En,type:qn,depthTexture:new Gr(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(J){for(let lt=0;lt<J.removed.length;lt++){let Et=J.removed[lt],ft=_.indexOf(Et);ft>=0&&(_[ft]=null,v[ft].disconnect(Et))}for(let lt=0;lt<J.added.length;lt++){let Et=J.added[lt],ft=_.indexOf(Et);if(ft===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=_.length){_.push(Et),ft=Ht;break}else if(_[Ht]===null){_[Ht]=Et,ft=Ht;break}if(ft===-1)break}let Nt=v[ft];Nt&&Nt.connect(Et)}}let X=new L,et=new L;function q(J,lt,Et){X.setFromMatrixPosition(lt.matrixWorld),et.setFromMatrixPosition(Et.matrixWorld);let ft=X.distanceTo(et),Nt=lt.projectionMatrix.elements,Ht=Et.projectionMatrix.elements,Pt=Nt[14]/(Nt[10]-1),Xt=Nt[14]/(Nt[10]+1),it=(Nt[9]+1)/Nt[5],ct=(Nt[9]-1)/Nt[5],I=(Nt[8]-1)/Nt[0],Ut=(Ht[8]+1)/Ht[0],at=Pt*I,Rt=Pt*Ut,_t=ft/(-I+Ut),Vt=_t*-I;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Vt),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Nt[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Ct=Pt+_t,C=Xt+_t,E=at-Vt,W=Rt+(ft-Vt),Q=it*Xt/C*Ct,st=ct*Xt/C*Ct;J.projectionMatrix.makePerspective(E,W,Q,st,Ct,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ot(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,Et=J.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),M.near=R.near=w.near=lt,M.far=R.far=w.far=Et,(U!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,H=M.far),w.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,M.layers.mask=w.layers.mask|R.layers.mask;let ft=J.parent,Nt=M.cameras;ot(M,ft);for(let Ht=0;Ht<Nt.length;Ht++)ot(Nt[Ht],ft);Nt.length===2?q(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),vt(J,M,ft)};function vt(J,lt,Et){Et===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Hs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let G=null;function yt(J,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ft=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let Ht=0;Ht<Et.length;Ht++){let Pt=Et[Ht],Xt=null;if(d!==null)Xt=d.getViewport(Pt);else{let ct=u.getViewSubImage(f,Pt);Xt=ct.viewport,Ht===0&&(t.setRenderTargetTextures(y,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(y))}let it=S[Ht];it===void 0&&(it=new Oe,it.layers.enable(Ht),it.viewport=new se,S[Ht]=it),it.matrix.fromArray(Pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ht===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push(it)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Ht=u.getDepthInformation(Et[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,s.renderState)}}for(let Et=0;Et<v.length;Et++){let ft=_[Et],Nt=v[Et];ft!==null&&Nt!==void 0&&Nt.update(ft,lt,c||o)}G&&G(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Dt=new Ch;Dt.setAnimationLoop(yt),this.setAnimationLoop=function(J){G=J},this.dispose=function(){}}},Ti=new cn,om=new ce;function am(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Ti.copy(_),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(om.makeRotationFromEuler(Ti)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(y,b);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,w=_.length;T<w;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=R.length;S<M;S++){let U=R[S];if(d(U,T,S,b)===!0){let H=U.__offset,N=Array.isArray(U.value)?U.value:[U.value],z=0;for(let K=0;K<N.length;K++){let X=N[K],et=x(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,H+z,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,b){let T=y.value,w=v+"_"+_;if(b[w]===void 0)return typeof T=="number"||typeof T=="boolean"?b[w]=T:b[w]=T.clone(),!0;{let R=b[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,b=16;for(let w=0,R=v.length;w<R;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,U=S.length;M<U;M++){let H=S[M],N=Array.isArray(H.value)?H.value:[H.value];for(let z=0,K=N.length;z<K;z++){let X=N[z],et=x(X),q=_%b,ot=q%et.boundary,vt=q+ot;_+=ot,vt!==0&&b-vt<et.storage&&(_+=b-vt),H.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=et.storage}}}let T=_%b;return T>0&&(_+=b-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wr=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=ci,this.toneMappingExposure=1;let _=this,b=!1,T=0,w=0,R=null,S=-1,M=null,U=new se,H=new se,N=null,z=new kt(0),K=0,X=e.width,et=e.height,q=1,ot=null,vt=null,G=new se(0,0,X,et),yt=new se(0,0,X,et),Dt=!1,J=new Vs,lt=!1,Et=!1,ft=new ce,Nt=new ce,Ht=new L,Pt=new se,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ct(){return R===null?q:1}let I=n;function Ut(A,F){return e.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),I===null){let F="webgl2";if(I=Ut(F,A),I===null)throw Ut(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let at,Rt,_t,Vt,Ct,C,E,W,Q,st,tt,Lt,bt,It,Kt,ht,D,k,$,B,dt,xt,mt,P;function nt(){at=new E1(I),at.init(),xt=new nm(I,at),Rt=new x1(I,at,t,xt),_t=new j0(I,at),Rt.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Vt=new A1(I),Ct=new k0,C=new em(I,at,_t,Ct,Rt,xt,Vt),E=new y1(_),W=new S1(_),Q=new Df(I),mt=new g1(I,Q),st=new T1(I,Q,Vt,mt),tt=new C1(I,st,Q,Vt),$=new R1(I,Rt,C),ht=new v1(Ct),Lt=new z0(_,E,W,at,Rt,mt,ht),bt=new am(_,Ct),It=new V0,Kt=new Z0(at),k=new m1(_,E,W,_t,tt,d,l),D=new K0(_,tt,Rt),P=new lm(I,Vt,Rt,_t),B=new _1(I,at,Vt),dt=new w1(I,at,Vt),Vt.programs=Lt.programs,_.capabilities=Rt,_.extensions=at,_.properties=Ct,_.renderLists=It,_.shadowMap=D,_.state=_t,_.info=Vt}nt();let V=new rl(_,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(X,et,!1))},this.getSize=function(A){return A.set(X,et)},this.setSize=function(A,F,Y=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,et=F,e.width=Math.floor(A*q),e.height=Math.floor(F*q),Y===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(X*q,et*q).floor()},this.setDrawingBufferSize=function(A,F,Y){X=A,et=F,q=Y,e.width=Math.floor(A*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(G)},this.setViewport=function(A,F,Y,Z){A.isVector4?G.set(A.x,A.y,A.z,A.w):G.set(A,F,Y,Z),_t.viewport(U.copy(G).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(yt)},this.setScissor=function(A,F,Y,Z){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,F,Y,Z),_t.scissor(H.copy(yt).multiplyScalar(q).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){_t.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor.apply(k,arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha.apply(k,arguments)},this.clear=function(A=!0,F=!0,Y=!0){let Z=0;if(A){let O=!1;if(R!==null){let pt=R.texture.format;O=pt===Bl||pt===Ol||pt===Fl}if(O){let pt=R.texture.type,wt=pt===qn||pt===Li||pt===ks||pt===ps||pt===Ul||pt===Dl,Ft=k.getClearColor(),Ot=k.getClearAlpha(),qt=Ft.r,Zt=Ft.g,Bt=Ft.b;wt?(g[0]=qt,g[1]=Zt,g[2]=Bt,g[3]=Ot,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=qt,x[1]=Zt,x[2]=Bt,x[3]=Ot,I.clearBufferiv(I.COLOR,0,x))}else Z|=I.COLOR_BUFFER_BIT}F&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),It.dispose(),Kt.dispose(),Ct.dispose(),E.dispose(),W.dispose(),tt.dispose(),mt.dispose(),P.dispose(),Lt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Rn),V.removeEventListener("sessionend",Me),_e.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=Vt.autoReset,F=D.enabled,Y=D.autoUpdate,Z=D.needsUpdate,O=D.type;nt(),Vt.autoReset=A,D.enabled=F,D.autoUpdate=Y,D.needsUpdate=Z,D.type=O}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Tt(A){let F=A.target;F.removeEventListener("dispose",Tt),Qt(F)}function Qt(A){ne(A),Ct.remove(A)}function ne(A){let F=Ct.get(A).programs;F!==void 0&&(F.forEach(function(Y){Lt.releaseProgram(Y)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Y,Z,O,pt){F===null&&(F=Xt);let wt=O.isMesh&&O.matrixWorld.determinant()<0,Ft=fu(A,F,Y,Z,O);_t.setMaterial(Z,wt);let Ot=Y.index,qt=1;if(Z.wireframe===!0){if(Ot=st.getWireframeAttribute(Y),Ot===void 0)return;qt=2}let Zt=Y.drawRange,Bt=Y.attributes.position,ie=Zt.start*qt,fe=(Zt.start+Zt.count)*qt;pt!==null&&(ie=Math.max(ie,pt.start*qt),fe=Math.min(fe,(pt.start+pt.count)*qt)),Ot!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Ot.count)):Bt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Bt.count));let de=fe-ie;if(de<0||de===1/0)return;mt.setup(O,Z,Ft,Y,Ot);let tn,oe=B;if(Ot!==null&&(tn=Q.get(Ot),oe=dt,oe.setIndex(tn)),O.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*ct()),oe.setMode(I.LINES)):oe.setMode(I.TRIANGLES);else if(O.isLine){let zt=Z.linewidth;zt===void 0&&(zt=1),_t.setLineWidth(zt*ct()),O.isLineSegments?oe.setMode(I.LINES):O.isLineLoop?oe.setMode(I.LINE_LOOP):oe.setMode(I.LINE_STRIP)}else O.isPoints?oe.setMode(I.POINTS):O.isSprite&&oe.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let zt=O._multiDrawStarts,On=O._multiDrawCounts,ae=O._multiDrawCount,vn=Ot?Q.get(Ot).bytesPerElement:1,Hi=Ct.get(Z).currentProgram.getUniforms();for(let sn=0;sn<ae;sn++)Hi.setValue(I,"_gl_DrawID",sn),oe.render(zt[sn]/vn,On[sn])}else if(O.isInstancedMesh)oe.renderInstances(ie,de,O.count);else if(Y.isInstancedBufferGeometry){let zt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,On=Math.min(Y.instanceCount,zt);oe.renderInstances(ie,de,On)}else oe.render(ie,de)};function Yt(A,F,Y){A.transparent===!0&&A.side===he&&A.forceSinglePass===!1?(A.side=Xe,A.needsUpdate=!0,tr(A,F,Y),A.side=ui,A.needsUpdate=!0,tr(A,F,Y),A.side=he):tr(A,F,Y)}this.compile=function(A,F,Y=null){Y===null&&(Y=A),p=Kt.get(Y),p.init(F),v.push(p),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==Y&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let Z=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let pt=O.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){let Ft=pt[wt];Yt(Ft,Y,O),Z.add(Ft)}else Yt(pt,Y,O),Z.add(pt)}),v.pop(),p=null,Z},this.compileAsync=function(A,F,Y=null){let Z=this.compile(A,F,Y);return new Promise(O=>{function pt(){if(Z.forEach(function(wt){Ct.get(wt).currentProgram.isReady()&&Z.delete(wt)}),Z.size===0){O(A);return}setTimeout(pt,10)}at.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ee=null;function ye(A){Ee&&Ee(A)}function Rn(){_e.stop()}function Me(){_e.start()}let _e=new Ch;_e.setAnimationLoop(ye),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(A){Ee=A,V.setAnimationLoop(A),A===null?_e.stop():_e.start()},V.addEventListener("sessionstart",Rn),V.addEventListener("sessionend",Me),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(F),F=V.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,R),p=Kt.get(A,v.length),p.init(F),v.push(p),Nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Nt),Et=this.localClippingEnabled,lt=ht.init(this.clippingPlanes,Et),m=It.get(A,y.length),m.init(),y.push(m),V.enabled===!0&&V.isPresenting===!0){let pt=_.xr.getDepthSensingMesh();pt!==null&&De(pt,F,-1/0,_.sortObjects)}De(A,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,vt),it=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,it&&k.addToRenderList(m,A),this.info.render.frame++,lt===!0&&ht.beginShadows();let Y=p.state.shadowsArray;D.render(Y,A,F),lt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let pt=F.cameras;if(O.length>0)for(let wt=0,Ft=pt.length;wt<Ft;wt++){let Ot=pt[wt];He(Z,O,A,Ot)}it&&k.render(A);for(let wt=0,Ft=pt.length;wt<Ft;wt++){let Ot=pt[wt];Ze(m,A,Ot,Ot.viewport)}}else O.length>0&&He(Z,O,A,F),it&&k.render(A),Ze(m,A,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,F),mt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],lt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function De(A,F,Y,Z){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){Z&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);let wt=tt.update(A),Ft=A.material;Ft.visible&&m.push(A,wt,Ft,Y,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){let wt=tt.update(A),Ft=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Pt.copy(wt.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ft)){let Ot=wt.groups;for(let qt=0,Zt=Ot.length;qt<Zt;qt++){let Bt=Ot[qt],ie=Ft[Bt.materialIndex];ie&&ie.visible&&m.push(A,wt,ie,Y,Pt.z,Bt)}}else Ft.visible&&m.push(A,wt,Ft,Y,Pt.z,null)}}let pt=A.children;for(let wt=0,Ft=pt.length;wt<Ft;wt++)De(pt[wt],F,Y,Z)}function Ze(A,F,Y,Z){let O=A.opaque,pt=A.transmissive,wt=A.transparent;p.setupLightsView(Y),lt===!0&&ht.setGlobalState(_.clippingPlanes,Y),Z&&_t.viewport(U.copy(Z)),O.length>0&&Ve(O,F,Y),pt.length>0&&Ve(pt,F,Y),wt.length>0&&Ve(wt,F,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function He(A,F,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Ce(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ke:qn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let pt=p.state.transmissionRenderTarget[Z.id],wt=Z.viewport||U;pt.setSize(wt.z,wt.w);let Ft=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),it&&k.render(Y);let Ot=_.toneMapping;_.toneMapping=ci;let qt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),lt===!0&&ht.setGlobalState(_.clippingPlanes,Z),Ve(A,Y,Z),C.updateMultisampleRenderTarget(pt),C.updateRenderTargetMipmap(pt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Bt=0,ie=F.length;Bt<ie;Bt++){let fe=F[Bt],de=fe.object,tn=fe.geometry,oe=fe.material,zt=fe.group;if(oe.side===he&&de.layers.test(Z.layers)){let On=oe.side;oe.side=Xe,oe.needsUpdate=!0,js(de,Y,Z,tn,oe,zt),oe.side=On,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(C.updateMultisampleRenderTarget(pt),C.updateRenderTargetMipmap(pt))}_.setRenderTarget(Ft),_.setClearColor(z,K),qt!==void 0&&(Z.viewport=qt),_.toneMapping=Ot}function Ve(A,F,Y){let Z=F.isScene===!0?F.overrideMaterial:null;for(let O=0,pt=A.length;O<pt;O++){let wt=A[O],Ft=wt.object,Ot=wt.geometry,qt=Z===null?wt.material:Z,Zt=wt.group;Ft.layers.test(Y.layers)&&js(Ft,F,Y,Ot,qt,Zt)}}function js(A,F,Y,Z,O,pt){A.onBeforeRender(_,F,Y,Z,O,pt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,F,Y,Z,A,pt),O.transparent===!0&&O.side===he&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,_.renderBufferDirect(Y,F,Z,O,A,pt),O.side=ui,O.needsUpdate=!0,_.renderBufferDirect(Y,F,Z,O,A,pt),O.side=he):_.renderBufferDirect(Y,F,Z,O,A,pt),A.onAfterRender(_,F,Y,Z,O,pt)}function tr(A,F,Y){F.isScene!==!0&&(F=Xt);let Z=Ct.get(A),O=p.state.lights,pt=p.state.shadowsArray,wt=O.state.version,Ft=Lt.getParameters(A,O.state,pt,F,Y),Ot=Lt.getProgramCacheKey(Ft),qt=Z.programs;Z.environment=A.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(A.isMeshStandardMaterial?W:E).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",Tt),qt=new Map,Z.programs=qt);let Zt=qt.get(Ot);if(Zt!==void 0){if(Z.currentProgram===Zt&&Z.lightsStateVersion===wt)return ec(A,Ft),Zt}else Ft.uniforms=Lt.getUniforms(A),A.onBeforeCompile(Ft,_),Zt=Lt.acquireProgram(Ft,Ot),qt.set(Ot,Zt),Z.uniforms=Ft.uniforms;let Bt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),ec(A,Ft),Z.needsLights=pu(A),Z.lightsStateVersion=wt,Z.needsLights&&(Bt.ambientLightColor.value=O.state.ambient,Bt.lightProbe.value=O.state.probe,Bt.directionalLights.value=O.state.directional,Bt.directionalLightShadows.value=O.state.directionalShadow,Bt.spotLights.value=O.state.spot,Bt.spotLightShadows.value=O.state.spotShadow,Bt.rectAreaLights.value=O.state.rectArea,Bt.ltc_1.value=O.state.rectAreaLTC1,Bt.ltc_2.value=O.state.rectAreaLTC2,Bt.pointLights.value=O.state.point,Bt.pointLightShadows.value=O.state.pointShadow,Bt.hemisphereLights.value=O.state.hemi,Bt.directionalShadowMap.value=O.state.directionalShadowMap,Bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Bt.spotShadowMap.value=O.state.spotShadowMap,Bt.spotLightMatrix.value=O.state.spotLightMatrix,Bt.spotLightMap.value=O.state.spotLightMap,Bt.pointShadowMap.value=O.state.pointShadowMap,Bt.pointShadowMatrix.value=O.state.pointShadowMatrix),Z.currentProgram=Zt,Z.uniformsList=null,Zt}function tc(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=cs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function ec(A,F){let Y=Ct.get(A);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function fu(A,F,Y,Z,O){F.isScene!==!0&&(F=Xt),C.resetTextureUnits();let pt=F.fog,wt=Z.isMeshStandardMaterial?F.environment:null,Ft=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ys,Ot=(Z.isMeshStandardMaterial?W:E).get(Z.envMap||wt),qt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Zt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Bt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,fe=!!Y.morphAttributes.color,de=ci;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(de=_.toneMapping);let tn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,oe=tn!==void 0?tn.length:0,zt=Ct.get(Z),On=p.state.lights;if(lt===!0&&(Et===!0||A!==M)){let pn=A===M&&Z.id===S;ht.setState(Z,A,pn)}let ae=!1;Z.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==On.state.version||zt.outputColorSpace!==Ft||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==Ot||Z.fog===!0&&zt.fog!==pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==Zt||zt.morphTargets!==Bt||zt.morphNormals!==ie||zt.morphColors!==fe||zt.toneMapping!==de||zt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,zt.__version=Z.version);let vn=zt.currentProgram;ae===!0&&(vn=tr(Z,F,O));let Hi=!1,sn=!1,Es=!1,pe=vn.getUniforms(),Cn=zt.uniforms;if(_t.useProgram(vn.program)&&(Hi=!0,sn=!0,Es=!0),Z.id!==S&&(S=Z.id,sn=!0),Hi||M!==A){_t.buffers.depth.getReversed()?(ft.copy(A.projectionMatrix),mf(ft),gf(ft),pe.setValue(I,"projectionMatrix",ft)):pe.setValue(I,"projectionMatrix",A.projectionMatrix),pe.setValue(I,"viewMatrix",A.matrixWorldInverse);let jn=pe.map.cameraPosition;jn!==void 0&&jn.setValue(I,Ht.setFromMatrixPosition(A.matrixWorld)),Rt.logarithmicDepthBuffer&&pe.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pe.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,sn=!0,Es=!0)}if(O.isSkinnedMesh){pe.setOptional(I,O,"bindMatrix"),pe.setOptional(I,O,"bindMatrixInverse");let pn=O.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),pe.setValue(I,"boneTexture",pn.boneTexture,C))}O.isBatchedMesh&&(pe.setOptional(I,O,"batchingTexture"),pe.setValue(I,"batchingTexture",O._matricesTexture,C),pe.setOptional(I,O,"batchingIdTexture"),pe.setValue(I,"batchingIdTexture",O._indirectTexture,C),pe.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&pe.setValue(I,"batchingColorTexture",O._colorsTexture,C));let Ts=Y.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&$.update(O,Y,vn),(sn||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,pe.setValue(I,"receiveShadow",O.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Cn.envMap.value=Ot,Cn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(Cn.envMapIntensity.value=F.environmentIntensity),sn&&(pe.setValue(I,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&du(Cn,Es),pt&&Z.fog===!0&&bt.refreshFogUniforms(Cn,pt),bt.refreshMaterialUniforms(Cn,Z,q,et,p.state.transmissionRenderTarget[A.id]),cs.upload(I,tc(zt),Cn,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(cs.upload(I,tc(zt),Cn,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pe.setValue(I,"center",O.center),pe.setValue(I,"modelViewMatrix",O.modelViewMatrix),pe.setValue(I,"normalMatrix",O.normalMatrix),pe.setValue(I,"modelMatrix",O.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let pn=Z.uniformsGroups;for(let jn=0,ti=pn.length;jn<ti;jn++){let nc=pn[jn];P.update(nc,vn),P.bind(nc,vn)}}return vn}function du(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function pu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,Y){Ct.get(A.texture).__webglTexture=F,Ct.get(A.depthTexture).__webglTexture=Y;let Z=Ct.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){let Y=Ct.get(A);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Y=0){R=A,T=F,w=Y;let Z=!0,O=null,pt=!1,wt=!1;if(A){let Ot=Ct.get(A);if(Ot.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Ot.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Ot.__hasExternalTextures)C.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&Ct.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(wt=!0);let Zt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[F])?O=Zt[F][Y]:O=Zt[F],pt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?O=Zt[Y]:O=Zt,U.copy(A.viewport),H.copy(A.scissor),N=A.scissorTest}else U.copy(G).multiplyScalar(q).floor(),H.copy(yt).multiplyScalar(q).floor(),N=Dt;if(_t.bindFramebuffer(I.FRAMEBUFFER,O)&&Z&&_t.drawBuffers(A,O),_t.viewport(U),_t.scissor(H),_t.setScissorTest(N),pt){let Ot=Ct.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ot.__webglTexture,Y)}else if(wt){let Ot=Ct.get(A.texture),qt=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.__webglTexture,Y||0,qt)}S=-1},this.readRenderTargetPixels=function(A,F,Y,Z,O,pt,wt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft){_t.bindFramebuffer(I.FRAMEBUFFER,Ft);try{let Ot=A.texture,qt=Ot.format,Zt=Ot.type;if(!Rt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Z&&Y>=0&&Y<=A.height-O&&I.readPixels(F,Y,Z,O,xt.convert(qt),xt.convert(Zt),pt)}finally{let Ot=R!==null?Ct.get(R).__webglFramebuffer:null;_t.bindFramebuffer(I.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,F,Y,Z,O,pt,wt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(Ft=Ft[wt]),Ft){let Ot=A.texture,qt=Ot.format,Zt=Ot.type;if(!Rt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-Z&&Y>=0&&Y<=A.height-O){_t.bindFramebuffer(I.FRAMEBUFFER,Ft);let Bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Bt),I.bufferData(I.PIXEL_PACK_BUFFER,pt.byteLength,I.STREAM_READ),I.readPixels(F,Y,Z,O,xt.convert(qt),xt.convert(Zt),0);let ie=R!==null?Ct.get(R).__webglFramebuffer:null;_t.bindFramebuffer(I.FRAMEBUFFER,ie);let fe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pf(I,fe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pt),I.deleteBuffer(Bt),I.deleteSync(fe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,Y=0){A.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-Y),O=Math.floor(A.image.width*Z),pt=Math.floor(A.image.height*Z),wt=F!==null?F.x:0,Ft=F!==null?F.y:0;C.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,wt,Ft,O,pt),_t.unbindTexture()},this.copyTextureToTexture=function(A,F,Y=null,Z=null,O=0){A.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],F=arguments[2],O=arguments[3]||0,Y=null);let pt,wt,Ft,Ot,qt,Zt,Bt,ie,fe,de=A.isCompressedTexture?A.mipmaps[O]:A.image;Y!==null?(pt=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,Ft=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,qt=Y.min.y,Zt=Y.isBox3?Y.min.z:0):(pt=de.width,wt=de.height,Ft=de.depth||1,Ot=0,qt=0,Zt=0),Z!==null?(Bt=Z.x,ie=Z.y,fe=Z.z):(Bt=0,ie=0,fe=0);let tn=xt.convert(F.format),oe=xt.convert(F.type),zt;F.isData3DTexture?(C.setTexture3D(F,0),zt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),zt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),zt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let On=I.getParameter(I.UNPACK_ROW_LENGTH),ae=I.getParameter(I.UNPACK_IMAGE_HEIGHT),vn=I.getParameter(I.UNPACK_SKIP_PIXELS),Hi=I.getParameter(I.UNPACK_SKIP_ROWS),sn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,de.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ot),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);let Es=A.isDataArrayTexture||A.isData3DTexture,pe=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Cn=Ct.get(A),Ts=Ct.get(F),pn=Ct.get(Cn.__renderTarget),jn=Ct.get(Ts.__renderTarget);_t.bindFramebuffer(I.READ_FRAMEBUFFER,pn.__webglFramebuffer),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let ti=0;ti<Ft;ti++)Es&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,O,Zt+ti),A.isDepthTexture?(pe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,O,fe+ti),I.blitFramebuffer(Ot,qt,pt,wt,Bt,ie,pt,wt,I.DEPTH_BUFFER_BIT,I.NEAREST)):pe?I.copyTexSubImage3D(zt,O,Bt,ie,fe+ti,Ot,qt,pt,wt):I.copyTexSubImage2D(zt,O,Bt,ie,fe+ti,Ot,qt,pt,wt);_t.bindFramebuffer(I.READ_FRAMEBUFFER,null),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pe?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(zt,O,Bt,ie,fe,pt,wt,Ft,tn,oe,de.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(zt,O,Bt,ie,fe,pt,wt,Ft,tn,de.data):I.texSubImage3D(zt,O,Bt,ie,fe,pt,wt,Ft,tn,oe,de):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Bt,ie,pt,wt,tn,oe,de.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Bt,ie,de.width,de.height,tn,de.data):I.texSubImage2D(I.TEXTURE_2D,O,Bt,ie,pt,wt,tn,oe,de);I.pixelStorei(I.UNPACK_ROW_LENGTH,On),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ae),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Hi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,sn),O===0&&F.generateMipmaps&&I.generateMipmap(zt),_t.unbindTexture()},this.copyTextureToTexture3D=function(A,F,Y=null,Z=null,O=0){return A.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],F=arguments[3],O=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,Y,Z,O)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,_t.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}},Xr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ol=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ln,h=ln,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new ce,ih=new ce,br=[],sh=new Yn,cm=new ce,Is=new Ae,Ps=new Ui,Yr=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),sh.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ps.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),ih.multiplyMatrices(n,ns),Is.matrixWorld=ih,Is.raycast(t,br);for(let o=0,a=br.length;o<a;o++){let l=br[o];l.instanceId=r,l.object=this,e.push(l)}br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(s*this.count),s,this.count,Nl,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pi=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],o=[],a=new L,l=new ce;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ws=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends Ws{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Sr=new L,jo=new Vl,ta=new Vl,ea=new Vl,mi=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ta.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),ea.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ta.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ea.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(jo.calc(l),ta.calc(l),ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function hm(i,t){let e=1-i;return e*e*t}function um(i,t){return 2*(1-i)*i*t}function fm(i,t){return i*i*t}function Bs(i,t,e,n){return hm(i,t)+um(i,e)+fm(i,n)}function dm(i,t){let e=1-i;return e*e*e*t}function pm(i,t){let e=1-i;return 3*e*e*i*t}function mm(i,t){return 3*(1-i)*i*i*t}function gm(i,t){return i*i*i*t}function zs(i,t,e,n,s){return dm(i,t)+pm(i,e)+mm(i,n)+gm(i,s)}var Zr=class extends _n{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends _n{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends _n{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends _n{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends _n{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends _n{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y),Bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(rh(a,l.x,c.x,h.x,u.x),rh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},jr=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:mi,CubicBezierCurve:Zr,CubicBezierCurve3:ll,EllipseCurve:Ws,LineCurve:$r,LineCurve3:cl,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Kr,SplineCurve:Qr}),hl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jr[s.type]().fromJSON(s))}return this}},to=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jr(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Zr(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ws(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var qe=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function y(){let _=new L,b=new L,T=0,w=(e-t)/n;for(let R=0;R<=r;R++){let S=[],M=R/r,U=M*(e-t)+t;for(let H=0;H<=s;H++){let N=H/s,z=N*l+a,K=Math.sin(z),X=Math.cos(z);b.x=U*K,b.y=-M*n+m,b.z=U*X,u.push(b.x,b.y,b.z),_.set(K,w,X).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-M),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=x[S][R],U=x[S+1][R],H=x[S+1][R+1],N=x[S][R+1];(t>0||S!==0)&&(h.push(M,U,N),T+=3),(e>0||S!==r-1)&&(h.push(U,H,N),T+=3)}c.addGroup(p,T,0),p+=T}function v(_){let b=g,T=new rt,w=new L,R=0,S=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let U=g;for(let H=0;H<=s;H++){let z=H/s*l+a,K=Math.cos(z),X=Math.sin(z);w.x=S*X,w.y=m*M,w.z=S*K,u.push(w.x,w.y,w.z),f.push(0,M,0),T.x=K*.5+.5,T.y=X*.5*M+.5,d.push(T.x,T.y),g++}for(let H=0;H<s;H++){let N=b+H,z=U+H;_===!0?h.push(z,z+1,N):h.push(z+1,z,N),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ul=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new L,_=new L,b=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],_),d(e[T+2],b),l(v,_,b,y)}function l(y,v,_,b){let T=b+1,w=[];for(let R=0;R<=T;R++){w[R]=[];let S=y.clone().lerp(_,R/T),M=v.clone().lerp(_,R/T),U=T-R;for(let H=0;H<=U;H++)H===0&&R===T?w[R][H]=S:w[R][H]=S.clone().lerp(M,H/U)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){let M=Math.floor(S/2);S%2===0?(f(w[R][M+1]),f(w[R+1][M]),f(w[R][M])):(f(w[R][M+1]),f(w[R+1][M+1]),f(w[R+1][M]))}}function c(y){let v=new L;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],b=o[y+4],T=Math.max(v,_,b),w=Math.min(v,_,b);T>.9&&w<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new L,v=new L,_=new L,b=new L,T=new rt,w=new rt,R=new rt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),b.copy(y).add(v).add(_).divideScalar(3);let U=m(b);x(T,M+0,y,U),x(w,M+2,v,U),x(R,M+4,_,U)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var hn=class extends to{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new to().fromJSON(s))}return this}},_m={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Dh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=bm(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Xs(r,o,e,a,l,d,0),o}};function Dh(i,t,e,n,s){let r,o;if(s===Um(i,t,e,n)>0)for(r=t;r<e;r+=n)o=oh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=oh(r,i[r],i[r+1],o);return o&&po(o,o.next)&&(Ys(o),o=o.next),o}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(po(e,e.next)||xe(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Am(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?vm(i,n,s,r):xm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ys(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ym(Di(i),t,e),Xs(i,t,e,n,s,r,2)):o===2&&Mm(i,t,e,n,s,r):Xs(Di(i),t,e,n,s,r,1);break}}}function xm(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&rs(s,a,r,l,o,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=fl(d,g,t,e,n),y=fl(x,m,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&rs(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&rs(a,h,l,u,c,f,_.x,_.y)&&xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&rs(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&rs(a,h,l,u,c,f,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ym(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!po(s,r)&&Nh(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ys(n),Ys(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function Mm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Im(o,a)){let l=Fh(o,a);o=Di(o,o.next),l=Di(l,l.next),Xs(o,t,e,n,s,r,0),Xs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bm(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Dh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Cm(c));for(s.sort(Sm),r=0;r<s.length;r++)e=Em(s[r],e);return e}function Sm(i,t){return i.x-t.x}function Em(i,t){let e=Tm(i,t);if(!e)return t;let n=Fh(e,i);return Di(n,n.next),Di(e,e.next)}function Tm(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&rs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&wm(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function wm(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Am(i,t,e,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rm(s)}function Rm(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function fl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Im(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pm(i,t)&&(qs(i,t)&&qs(t,i)&&Lm(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||po(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function po(i,t){return i.x===t.x&&i.y===t.y}function Nh(i,t,e,n){let s=Tr(xe(i,t,e)),r=Tr(xe(i,t,n)),o=Tr(xe(e,n,i)),a=Tr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Er(i,e,t)||r===0&&Er(i,n,t)||o===0&&Er(e,i,n)||a===0&&Er(e,t,n))}function Er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tr(i){return i>0?1:i<0?-1:0}function Pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Lm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fh(i,t){let e=new dl(i.i,i.x,i.y),n=new dl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=new dl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Um(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ah(t),lh(n,t);let o=t.length;e.forEach(ah);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,lh(n,e[l]);let a=_m.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ah(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gi=class i extends ue{constructor(t=new hn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dm,v,_=!1,b,T,w,R;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,b=p.computeFrenetFrames(h,!1),T=new L,w=new L,R=new L),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(c),M=S.shape,U=S.holes;if(!hi.isClockWise(M)){M=M.reverse();for(let it=0,ct=U.length;it<ct;it++){let I=U[it];hi.isClockWise(I)&&(U[it]=I.reverse())}}let N=hi.triangulateShape(M,U),z=M;for(let it=0,ct=U.length;it<ct;it++){let I=U[it];M=M.concat(I)}function K(it,ct,I){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ct,I)}let X=M.length,et=N.length;function q(it,ct,I){let Ut,at,Rt,_t=it.x-ct.x,Vt=it.y-ct.y,Ct=I.x-it.x,C=I.y-it.y,E=_t*_t+Vt*Vt,W=_t*C-Vt*Ct;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(E),st=Math.sqrt(Ct*Ct+C*C),tt=ct.x-Vt/Q,Lt=ct.y+_t/Q,bt=I.x-C/st,It=I.y+Ct/st,Kt=((bt-tt)*C-(It-Lt)*Ct)/(_t*C-Vt*Ct);Ut=tt+_t*Kt-it.x,at=Lt+Vt*Kt-it.y;let ht=Ut*Ut+at*at;if(ht<=2)return new rt(Ut,at);Rt=Math.sqrt(ht/2)}else{let Q=!1;_t>Number.EPSILON?Ct>Number.EPSILON&&(Q=!0):_t<-Number.EPSILON?Ct<-Number.EPSILON&&(Q=!0):Math.sign(Vt)===Math.sign(C)&&(Q=!0),Q?(Ut=-Vt,at=_t,Rt=Math.sqrt(E)):(Ut=_t,at=Vt,Rt=Math.sqrt(E/2))}return new rt(Ut/Rt,at/Rt)}let ot=[];for(let it=0,ct=z.length,I=ct-1,Ut=it+1;it<ct;it++,I++,Ut++)I===ct&&(I=0),Ut===ct&&(Ut=0),ot[it]=q(z[it],z[I],z[Ut]);let vt=[],G,yt=ot.concat();for(let it=0,ct=U.length;it<ct;it++){let I=U[it];G=[];for(let Ut=0,at=I.length,Rt=at-1,_t=Ut+1;Ut<at;Ut++,Rt++,_t++)Rt===at&&(Rt=0),_t===at&&(_t=0),G[Ut]=q(I[Ut],I[Rt],I[_t]);vt.push(G),yt=yt.concat(G)}for(let it=0;it<m;it++){let ct=it/m,I=d*Math.cos(ct*Math.PI/2),Ut=g*Math.sin(ct*Math.PI/2)+x;for(let at=0,Rt=z.length;at<Rt;at++){let _t=K(z[at],ot[at],Ut);ft(_t.x,_t.y,-I)}for(let at=0,Rt=U.length;at<Rt;at++){let _t=U[at];G=vt[at];for(let Vt=0,Ct=_t.length;Vt<Ct;Vt++){let C=K(_t[Vt],G[Vt],Ut);ft(C.x,C.y,-I)}}}let Dt=g+x;for(let it=0;it<X;it++){let ct=f?K(M[it],yt[it],Dt):M[it];_?(w.copy(b.normals[0]).multiplyScalar(ct.x),T.copy(b.binormals[0]).multiplyScalar(ct.y),R.copy(v[0]).add(w).add(T),ft(R.x,R.y,R.z)):ft(ct.x,ct.y,0)}for(let it=1;it<=h;it++)for(let ct=0;ct<X;ct++){let I=f?K(M[ct],yt[ct],Dt):M[ct];_?(w.copy(b.normals[it]).multiplyScalar(I.x),T.copy(b.binormals[it]).multiplyScalar(I.y),R.copy(v[it]).add(w).add(T),ft(R.x,R.y,R.z)):ft(I.x,I.y,u/h*it)}for(let it=m-1;it>=0;it--){let ct=it/m,I=d*Math.cos(ct*Math.PI/2),Ut=g*Math.sin(ct*Math.PI/2)+x;for(let at=0,Rt=z.length;at<Rt;at++){let _t=K(z[at],ot[at],Ut);ft(_t.x,_t.y,u+I)}for(let at=0,Rt=U.length;at<Rt;at++){let _t=U[at];G=vt[at];for(let Vt=0,Ct=_t.length;Vt<Ct;Vt++){let C=K(_t[Vt],G[Vt],Ut);_?ft(C.x,C.y+v[h-1].y,v[h-1].x+I):ft(C.x,C.y,u+I)}}}J(),lt();function J(){let it=s.length/3;if(f){let ct=0,I=X*ct;for(let Ut=0;Ut<et;Ut++){let at=N[Ut];Nt(at[2]+I,at[1]+I,at[0]+I)}ct=h+m*2,I=X*ct;for(let Ut=0;Ut<et;Ut++){let at=N[Ut];Nt(at[0]+I,at[1]+I,at[2]+I)}}else{for(let ct=0;ct<et;ct++){let I=N[ct];Nt(I[2],I[1],I[0])}for(let ct=0;ct<et;ct++){let I=N[ct];Nt(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(it,s.length/3-it,0)}function lt(){let it=s.length/3,ct=0;Et(z,ct),ct+=z.length;for(let I=0,Ut=U.length;I<Ut;I++){let at=U[I];Et(at,ct),ct+=at.length}n.addGroup(it,s.length/3-it,1)}function Et(it,ct){let I=it.length;for(;--I>=0;){let Ut=I,at=I-1;at<0&&(at=it.length-1);for(let Rt=0,_t=h+m*2;Rt<_t;Rt++){let Vt=X*Rt,Ct=X*(Rt+1),C=ct+Ut+Vt,E=ct+at+Vt,W=ct+at+Ct,Q=ct+Ut+Ct;Ht(C,E,W,Q)}}}function ft(it,ct,I){l.push(it),l.push(ct),l.push(I)}function Nt(it,ct,I){Pt(it),Pt(ct),Pt(I);let Ut=s.length/3,at=y.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Xt(at[0]),Xt(at[1]),Xt(at[2])}function Ht(it,ct,I,Ut){Pt(it),Pt(ct),Pt(Ut),Pt(ct),Pt(I),Pt(Ut);let at=s.length/3,Rt=y.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Xt(Rt[0]),Xt(Rt[1]),Xt(Rt[3]),Xt(Rt[1]),Xt(Rt[2]),Xt(Rt[3])}function Pt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Xt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jr[s.type]().fromJSON(s)),new i(n,t.options)}},Dm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-g),new rt(x,1-p)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-g),new rt(m,1-p)]}};function Nm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var eo=class i extends ul{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xs=class i extends ue{constructor(t=new hn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;hi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];hi.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=hi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],v=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(v,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Fm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var un=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let T=b/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],b=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,T),(p!==n-1||l<Math.PI)&&d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var no=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ni=class i extends ue{constructor(t=new Kr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new rt,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),p()}function m(v){h=t.getPointAt(v/e,h);let _=o.normals[v],b=o.binormals[v];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,R=Math.sin(w),S=-Math.cos(w);l.x=S*_.x+R*b.x,l.y=S*_.y+R*b.y,l.z=S*_.z+R*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let b=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),w=(s+1)*v+_,R=(s+1)*(v-1)+_;g.push(b,T,R),g.push(T,w,R)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var io=class extends be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Tn=class extends di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fi=class extends di{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=t,a=2*e-n;break;case lc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=t,l=2*n-e;break;case lc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+y*o[c+b]+v*o[l+b]+_*o[u+b];return r}},ml=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},gl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Om(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Va;var Oi=class extends wn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Lr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends wn{};_l.prototype.ValueTypeName="color";var xl=class extends wn{};xl.prototype.ValueTypeName="number";var vl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},so=class extends wn{InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends wn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Lr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends wn{};yl.prototype.ValueTypeName="vector";var Ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Bm=new Ml,bl=class{constructor(t){this.manager=t!==void 0?t:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ro=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},na=new ce,ch=new L,hh=new L,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(ch),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var uh=new ce,Ls=new L,ia=new L,Sl=class extends oo{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ls),ia.copy(n.position),ia.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ia),n.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),uh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh)}},ao=class extends Zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},El=class extends oo{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new El}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var co=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=fh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function fh(){return performance.now()}var Gl="\\[\\]\\.:\\/",zm=new RegExp("["+Gl+"]","g"),Wl="[^"+Gl+"]",km="[^"+Gl.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Wl),Vm=/(WCOD+)?/.source.replace("WCOD",km),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Xm=new RegExp("^"+Hm+Vm+Gm+Wm+"$"),qm=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Tl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ym=new _s(-1,1,1,-1,0,1),Xl=class extends ue{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},Zm=new Xl,xi=class{constructor(t){this._mesh=new Ae(Zm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ym)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var go=class extends fn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_i.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new xi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Js=class extends fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_o=class extends fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new go(mo),this.copyPass.material.blending=Ln,this.clock=new co}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Js!==void 0&&(o instanceof Js?n=!0:o instanceof _o&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var vo=class extends fn{constructor(){super();let t=Oh;this.uniforms=_i.clone(t.uniforms),this.material=new io({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Al?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$s?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Il?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yo=class extends fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new kt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Bh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var bs=class i extends fn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(r,o,{type:Ke}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ce(r,o,{type:Ke});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ce(r,o,{type:Ke});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Bh;this.highPassUniforms=_i.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=mo;this.copyUniforms=_i.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new kt,this.oldClearAlpha=1,this.basic=new Zn,this.fsQuad=new xi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};bs.BlurDirectionX=new rt(1,0);bs.BlurDirectionY=new rt(0,1);var zh=`
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
    mix(hash(i+vec2(0,1)),hash(i+1.0),u.x),u.y);
}
float fbm(vec2 p) {
  mat2 r = mat2(.80,.60,-.60,.80);
  float v = 0.0, w = .53;
  for (int i = 0; i < 4; i++) { v += noise2(p) * w; p = r*p*2.13 + 7.3; w *= .48; }
  return v;
}
`;function kh(i){let t=new be({side:Xe,depthWrite:!1,uniforms:{dusk:{value:0}},vertexShader:`
      varying vec3 skyPoint;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        skyPoint = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }
    `,fragmentShader:`
      varying vec3 skyPoint;
      uniform float dusk;
      ${zh}
      void main() {
        vec3 d = normalize(skyPoint - cameraPosition);
        float elevation = max(d.y, 0.0);
        float west = pow(max(0.0, dot(normalize(vec2(d.x, d.z) + vec2(.0001)), vec2(-.97,.243))), 3.2);
        vec3 upper = mix(vec3(.008,.023,.068), vec3(.030,.063,.133), dusk);
        vec3 horizon = mix(vec3(.036,.052,.098), vec3(.090,.123,.197), dusk);
        vec3 sunset = mix(vec3(.049,.022,.010), vec3(.31,.111,.044), dusk);
        vec3 color = mix(horizon, upper, 1.0 - exp(-elevation * 4.5));
        color += sunset * west * exp(-elevation * 7.8);
        vec2 uv = d.xz / (max(.018, d.y) + .19);
        vec2 cloud = uv * vec2(2.8,6.8) + vec2(3.7,1.9);
        float vapor = fbm(cloud + 1.65 * vec2(fbm(cloud*.44),fbm(cloud*.41+13.6)));
        float layer = smoothstep(.41,.70,vapor) * smoothstep(-.025,.14,d.y) * (1.0 - smoothstep(.45,1.0,d.y));
        color = mix(color, color * .54 + vec3(.005,.004,.012) + sunset * .24 * west, layer * .67);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),e=new Ae(new un(10500,36,20),t);return e.position.x=1050,e.renderOrder=-100,e.frustumCulled=!1,i.add(e),t.uniforms.dusk}function Hh(i,t){let e=new Ce(768,432,{type:Ke,depthBuffer:!0,minFilter:an,magFilter:an}),n=new Oe,s=new ce,r={clock:{value:0},dusk:{value:0},distortion:{value:1},reflected:{value:e.texture},reflectedTransform:{value:s},texel:{value:new rt},boat:{value:new se(-9999,0,1,0)},wake:{value:1}},o=new be({uniforms:r,vertexShader:`
      varying vec3 positionOnRiver;
      varying vec4 mirrorUV;
      uniform mat4 reflectedTransform;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        positionOnRiver = world.xyz;
        mirrorUV = reflectedTransform * world;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform sampler2D reflected;
      uniform vec2 texel;
      uniform float clock;
      uniform float distortion;
      uniform float dusk;
      uniform vec4 boat;
      uniform float wake;
      varying vec3 positionOnRiver;
      varying vec4 mirrorUV;
      ${zh}
      void main() {
        vec2 p = positionOnRiver.xz, current = p - vec2(clock * .83, clock * .12);
        vec3 eye = cameraPosition - positionOnRiver;
        float distanceToEye = length(eye);
        vec3 view = eye / distanceToEye;
        float fine = 1. - smoothstep(100., 440., distanceToEye);
        float broad = noise2(current * vec2(.033,.16));
        float warp = noise2(current * vec2(.18,.31) + vec2(2.3,4.0));
        float r1 = sin(dot(current,vec2(.19,.78)) + broad * 6. + warp * 5.7);
        float r2 = sin(dot(current,vec2(-.37,1.54)) + clock * .52 + broad * 4.0 + warp * 9.8);
        float detail = (noise2(current * vec2(.58,1.69))-.5) * fine;

        vec2 fromBoat = p - boat.xy;
        float behind = -dot(fromBoat, boat.zw) - 22.;
        float across = dot(fromBoat, vec2(-boat.w, boat.z));
        float crest = abs(abs(across)-3.4 - .235 * max(0., behind));
        float hullWave = exp(-crest*crest / (1.7 + .035*max(0.,behind)));
        hullWave *= smoothstep(0.,8.,behind) * (1.0-smoothstep(40.,155.,behind)) * wake;
        float foam = (sin(behind * .73 - abs(across) * .87 + broad * 5.) * .5 + .5) * hullWave;
        float churn = (1.-smoothstep(1.,5.8 + .09 * clamp(behind,0.,80.),abs(across)));
        churn *= smoothstep(0.,4.,behind)*(1.-smoothstep(8.,82.,behind))*wake*noise2(current*.61);

        vec2 uv = mirrorUV.xy / max(.0001, mirrorUV.w);
        vec2 slope = vec2(.67*r1-.50*r2+detail*.72, .60*r1+.45*r2+detail);
        slope += vec2(across>0.?1.:-1.,-1.) * foam * .35;
        float shimmer = .67 + .5 * broad + .26 * fine;
        uv += slope * vec2(.0100,.0049) * shimmer * distortion * (.68 + .38 * view.y);
        vec2 kernel = texel * (1.2 + 1.35 * broad + min(2.,distanceToEye*.005));
        vec3 light = texture2D(reflected, clamp(uv, .001, .999)).rgb * .41;
        light += texture2D(reflected, clamp(uv + kernel * vec2(1.,.63), .001, .999)).rgb * .15;
        light += texture2D(reflected, clamp(uv - kernel * vec2(1.,.63), .001, .999)).rgb * .15;
        light += texture2D(reflected, clamp(uv + kernel * vec2(-.71,1.), .001, .999)).rgb * .145;
        light += texture2D(reflected, clamp(uv - kernel * vec2(-.71,1.), .001, .999)).rgb * .145;
        float fresnel = .37 + .68 * pow(1.0 - clamp(view.y,0.,1.), 3.6);
        vec3 deep = mix(vec3(.007,.017,.026),vec3(.023,.039,.055),dusk);
        vec3 color = deep + light * fresnel * vec3(.96,.89,1.02) * (.82+.36*broad);
        color += vec3(.018,.032,.041) * max(0.,r1*.25+r2*.30+detail*.56) * (fine*.56+.19)*warp;
        color += vec3(.103,.143,.155) * (foam * .60 + churn * .51);
        float fog = 1.0 - exp(-distanceToEye*.00023);
        color = mix(color, mix(vec3(.027,.038,.063),vec3(.072,.093,.133),dusk), fog*.73);
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),a=new Ae(new ze(20500,20200),o);a.rotation.x=-Math.PI/2,a.position.x=1350,i.add(a);let l=new L,c=new Sn(new L(0,1,0),0),h=new se,u=new se;function f(g,x,m){let p=Math.max(256,Math.round(g*m)),y=Math.max(144,Math.round(x*m));e.setSize(p,y),r.texel.value.set(1/p,1/y)}function d(g){g.getWorldDirection(l),n.position.copy(g.position),n.position.y*=-1,l.y*=-1,n.up.set(0,-1,0),n.lookAt(l.add(n.position)),n.updateMatrixWorld(),n.projectionMatrix.copy(g.projectionMatrix),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let x=c.clone().applyMatrix4(n.matrixWorldInverse);h.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let m=n.projectionMatrix.elements;u.set((Math.sign(h.x)+m[8])/m[0],(Math.sign(h.y)+m[9])/m[5],-1,(1+m[10])/m[14]),h.multiplyScalar(2/h.dot(u)),m[2]=h.x,m[6]=h.y,m[10]=h.z+1-.002,m[14]=h.w,a.visible=!1;let p=t.getRenderTarget();t.setRenderTarget(e),t.render(i,n),t.setRenderTarget(p),a.visible=!0}return{driver:r,resize:f,reflect:d}}function Vh(i){let{group:t,mesh:e,box:n,cyl:s,plane:r,beam:o,prismX:a,texture:l,material:c,customMaterial:h,emitting:u,instance:f,glow:d,noInk:g,emissives:x,nightVisible:m,DECK:p,font:y,rnd:v}=i,_=c("#c5c9c3"),b=c("#e0e1d7"),T=c("#9ca49f"),w=c("#9eaaa9"),R=c("#e7e5d5"),S=c("#c9b36f"),M=c("#4d595b"),U=u("#af3542",.16),H=p+.04,N=new L(0,1,0),z=[],K=[],X=[],et=[],q=[],ot=[],vt=[],G=[],yt=[],Dt=[],J=[],lt=[],Et=l(1024,1024,(D,k,$)=>{D.fillStyle="#363d40",D.fillRect(0,0,k,$);for(let B=0;B<29e3;B++){let dt=v(B*7+4),xt=.035+dt*.075;D.fillStyle=B%3?`rgba(196,200,193,${xt})`:`rgba(0,10,16,${xt})`;let mt=.65+v(B*7+5)*1.65;D.fillRect(v(B*7)*k,v(B*7+1)*$,mt,mt)}D.strokeStyle="rgba(18,26,30,.10)",D.lineWidth=1.5;for(let B=0;B<14;B++)D.beginPath(),D.moveTo(v(B+17)*k,v(B+71)*$),D.lineTo(v(B+27)*k,v(B+81)*$),D.stroke()});Et.wrapS=Et.wrapT=Un;let ft=h({color:"#ffffff",map:Et}),Nt=l(512,512,(D,k,$)=>{D.fillStyle="#b6bbb6",D.fillRect(0,0,k,$),D.strokeStyle="#8e9792",D.lineWidth=2;for(let B=0;B<$;B+=64)for(let dt=B%128?0:-64;dt<k;dt+=128)D.fillStyle=`rgba(226,225,208,${.05+v(dt+B)*.14})`,D.fillRect(dt+2,B+2,124,60),D.strokeRect(dt,B,128,64)});Nt.wrapS=Nt.wrapT=Un;let Ht=h({color:"#ffffff",map:Nt});function Pt(D){let k=Math.abs(D);return k<=468?p:k<=650?ee.lerp(p,23,(k-468)/182):k<=900?ee.lerp(23,17,(k-650)/250):ee.lerp(17,11,Math.min(1,(k-900)/220))}function Xt(D,k,$,B,dt,xt,mt=8){let P=Pt(D)+dt,nt=Pt(k)+dt,V=new ue;return V.setAttribute("position",new Wt([D,P,$,k,nt,$,k,nt,B,D,P,B],3)),V.setAttribute("uv",new Wt([D/mt,$/mt,k/mt,$/mt,k/mt,B/mt,D/mt,B/mt],2)),V.setIndex([0,2,1,0,3,2]),V.computeVertexNormals(),e(V,xt)}function it(D,k,$){let B=new L(...D),dt=new L(...k),xt=dt.clone().sub(B);return{pos:B.add(dt).multiplyScalar(.5).toArray(),scale:[$,xt.length(),$],quaternion:new gn().setFromUnitVectors(N,xt.normalize())}}function ct(D,k,$,B,dt,xt){let mt=[D,Pt(D)+B,$],P=[k,Pt(k)+B,$],nt=it(mt,P,dt),V=e(new qe(1,1,1,7),xt,...nt.pos);return V.scale.set(...nt.scale),V.quaternion.copy(nt.quaternion),V}function I(D,k,$,B){let dt=[],xt=[],mt=[];for(let[nt,V,j,gt]of $){let Mt=[[-V/2+gt,-j/2],[V/2-gt,-j/2],[V/2,-j/2+gt],[V/2,j/2-gt],[V/2-gt,j/2],[-V/2+gt,j/2],[-V/2,j/2-gt],[-V/2,-j/2+gt]];for(let[Tt,Qt]of Mt)dt.push(Tt+D,nt,Qt+k),xt.push((Tt+V/2)/V,(Qt+j/2)/j)}for(let nt=0;nt<$.length-1;nt++)for(let V=0;V<8;V++){let j=nt*8+V,gt=nt*8+(V+1)%8,Mt=(nt+1)*8+V,Tt=(nt+1)*8+(V+1)%8;mt.push(j,Mt,gt,gt,Mt,Tt)}for(let nt=1;nt<7;nt++){mt.push(0,nt,nt+1);let V=($.length-1)*8;mt.push(V,V+nt+1,V+nt)}let P=new ue;return P.setAttribute("position",new Wt(dt,3)),P.setAttribute("uv",new Wt(xt,2)),P.setIndex(mt),P.computeVertexNormals(),e(P,B)}let Ut=[-1120,-900,-650,-468,468,650,900,1120];for(let D=0;D<Ut.length-1;D++){let k=Ut[D],$=Ut[D+1],B=Pt(k),dt=Pt($),xt=a(k,$,[[-11.5,B],[11.5,B],[10.55,B-1.05],[8.9,B-2.65],[-8.9,B-2.65],[-10.55,B-1.05]],_),mt=xt.geometry.attributes.position;for(let P=0;P<mt.count;P++)mt.setY(P,mt.getY(P)+mt.getX(P)/($-k)*(dt-B));mt.needsUpdate=!0,xt.geometry.computeVertexNormals(),Xt(k,$,-9.25,9.25,.04,ft),Xt(k,$,-1.38,1.38,.1,Ht,2);for(let P of[-1,1]){Xt(k,$,P>0?9.32:-11.45,P>0?11.45:-9.32,.22,Ht,2),Xt(k,$,P>0?9.22:-9.4,P>0?9.4:-9.22,.27,b),Xt(k,$,P>0?11.3:-11.5,P>0?11.5:-11.3,.27,b),Xt(k,$,P>0?1.3:-1.5,P>0?1.5:-1.3,.3,b),Xt(k,$,P>0?1.57:-1.69,P>0?1.69:-1.57,.052,S),Xt(k,$,P>0?9.01:-9.12,P>0?9.12:-9.01,.052,R);for(let nt of[P*9.29,P*1.42])ct(k,$,nt,1.18,.095,U),ct(k,$,nt,.57,.071,U);ct(k,$,P*11.33,1.55,.058,w),ct(k,$,P*11.33,.42,.035,w),ct(k,$,P*11.33,1.22,.035,w)}}for(let D=-1116;D<1116;D+=15)for(let k of[-5.375,5.375])Xt(D,D+6,k-.075,k+.075,.055,R);for(let D=-1120;D<=1120;D+=2.8)for(let k of[-1,1]){let $=Pt(D);vt.push({pos:[D,$+.91,k*11.33],scale:[.105,1.38,.105]});for(let B of[k*9.29,k*1.42])G.push({pos:[D,$+.75,B],scale:[.12,1.25,.12]})}for(let D=-1119;D<1119;){let k=Pt(D),$=Math.abs(D)<475?.42:.78;for(let B of[-1,1])ot.push({pos:[D,k+.96,B*11.33],scale:[.036,1.04,.036]});D+=$}f(new Pe(1,1,1),w,ot).name="\u5916\u6CBF\u5BC6\u7AD6\u6746\u4EBA\u884C\u62A4\u680F",f(new Pe(1,1,1),w,vt),f(new Pe(1,1,1),c("#929b99"),G);for(let D of[-900,-650,-468,468,650,900])Xt(D-.09,D+.09,-11.45,11.45,.057,c("#444d4c"));function at(D,k,$){let B=new hn;[[-3,-.18],[.5,-.18],[.5,-.68],[3,0],[.5,.68],[.5,.18],[-3,.18]].forEach(([P,nt],V)=>V?B.lineTo(P*$,nt):B.moveTo(P*$,nt)),B.closePath();let xt=new xs(B);xt.rotateX(-Math.PI/2);let mt=xt.attributes.position;for(let P=0;P<mt.count;P++){let nt=mt.getX(P)+D,V=mt.getZ(P)+k;mt.setXYZ(P,nt,Pt(nt)+.062,V)}xt.computeVertexNormals(),e(xt,R)}for(let D of[-985,-805,-590,-442,442,590,805,985])for(let k of[-1,1])at(D,k*3.45,k),at(D,k*7.2,k);for(let D of[-1,1])for(let k=473;k<535;k+=2.7){let $=D*k,B=.068,dt=-.041,xt=[[$-.75-B,-1.24-dt],[$+.75-B,1.24-dt],[$+.75+B,1.24+dt],[$-.75+B,-1.24+dt]],mt=new ue;mt.setAttribute("position",new Wt(xt.flatMap(([P,nt])=>[P,Pt(P)+.065,nt]),3)),mt.setIndex([0,1,2,0,2,3]),mt.computeVertexNormals(),e(mt,S)}for(let D of[-1,1])for(let k of[391.5,430,510,570,630,705,780,855,935,1010]){let $=D*k,B=Pt($),dt=Math.abs($)<468?3.5:7.8;I($,0,[[dt,6.5,10,1.3],[dt+1,6.5,10,1.3]],T),I($,0,[[dt+.8,4.6,7.2,.75],[B-3.5,3.5,6.4,.6]],_),I($,0,[[B-4.2,3.5,7,.55],[B-2.65,8.4,13.6,1.1]],b)}let Rt=c("#e5e6df",{emissive:"#e9c58a",emissiveIntensity:0});x.push({mat:Rt,value:.5});let _t=c("#6f9ead"),Vt=c("#497e91"),Ct=u("#e6c58d",1.65),C=i.towerBulk||0,E=ee.lerp(6.5,9.2,C),W=ee.lerp(4.8,6.8,C);function Q(D,k){return ee.lerp(E,W,ee.clamp((D-p)/(k-p),0,1))}let st=ee.lerp(6.5,9.2,C);function tt(D,k,$){let B=k-p,dt=$?23.6:19.6,xt=$?34:30;I(D,0,[[-.6,dt+2,xt+2,4],[.65,dt+2,xt+2,4]],c("#765a4c")),I(D,0,[[.6,dt,xt,3.7],[2.45,dt,xt,3.7]],c("#a36150")),I(D,0,[[2.45,dt-1,xt-1,3.6],[3.1,dt-1,xt-1,3.6]],b),I(D,0,[[3.1,dt-4.4,xt-5.4,3.5],[p-5.4,dt-6.1,xt-8.8,3.1]],b),I(D,0,[[p-5.4,dt-6.1,xt-8.8,3.1],[p-2.5,14.8,30,2]],_);for(let Tt of[6.4,10.2,14,17.8])if(Tt<p-5.5){let Qt=(Tt-3.1)/(p-8.5),ne=ee.lerp(dt-4.4,dt-6.1,Qt),Yt=ee.lerp(xt-5.4,xt-8.8,Qt);I(D,0,[[Tt,ne+.015,Yt+.015,3.35],[Tt+.045,ne+.015,Yt+.015,3.35]],T)}let mt=new hn;mt.moveTo(-14.2,p-1.25),mt.lineTo(-5.3,p+B*.48),mt.bezierCurveTo(-3.4,p+B*.58,-2.64,p+B*.65,-2.58,p+B*.73),mt.lineTo(-2.42,k-.1),mt.lineTo(-1.66,k-.1),mt.lineTo(-1.61,k-.77),mt.quadraticCurveTo(0,k-1.15,1.61,k-.77),mt.lineTo(1.66,k-.1),mt.lineTo(2.42,k-.1),mt.lineTo(2.58,p+B*.73),mt.bezierCurveTo(2.64,p+B*.65,3.4,p+B*.58,5.3,p+B*.48),mt.lineTo(14.2,p-1.25),mt.lineTo(9.72,p-1.25),mt.lineTo(1.18,p+B*.558),mt.quadraticCurveTo(.72,p+B*.599,0,p+B*.608),mt.quadraticCurveTo(-.72,p+B*.599,-1.18,p+B*.558),mt.lineTo(-9.72,p-1.25),mt.closePath();let P=new gi(mt,{depth:st,steps:1,bevelEnabled:!0,bevelThickness:.095,bevelSize:.11,bevelSegments:2,curveSegments:14});P.translate(0,0,-st/2),P.rotateY(Math.PI/2);let nt=P.attributes.position;for(let Tt=0;Tt<nt.count;Tt++)nt.setX(Tt,nt.getX(Tt)*Q(nt.getY(Tt),k)/st);nt.needsUpdate=!0,P.computeVertexNormals();let V=e(P,Rt,D,0,0);V.name=$?"\u5937\u9675\u5927\u6865\u4E2D\u592E\u66F2\u80A9Y\u5854":"\u5937\u9675\u5927\u6865\u5CB8\u5854\u66F2\u80A9Y\u8F6E\u5ED3";for(let Tt of[-1,1])for(let Qt of[-1,1]){let ne=[];for(let Me=0;Me<=24;Me++){let _e=Me/24,De=p+.4+B*.98*_e,Ze;if(_e<.58)Ze=ee.lerp(11.8,1.83,_e/.58);else if(_e<.73){let He=(_e-.58)/.15;Ze=ee.lerp(1.83,.78,He*He*(3-2*He))}else Ze=.78;ne.push([De,Qt*Ze])}let Yt=[],Ee=[];ne.forEach(([Me,_e],De)=>{let Ze=De<13?1.35:.58,He=D+Tt*(Q(Me,k)/2+.13);if(Yt.push(He,Me,_e-Ze/2,He,Me,_e+Ze/2),De<ne.length-1){let Ve=De*2;Ee.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}});let ye=new ue;ye.setAttribute("position",new Wt(Yt,3)),ye.setIndex(Ee),ye.computeVertexNormals();let Rn=e(ye,_t);Rn.material.side=he;for(let Me=0;Me<ne.length-1;Me++){let[_e,De]=ne[Me],[Ze,He]=ne[Me+1],Ve=Me<13?.76:.35;o([D+Tt*(Q(_e,k)/2+.21),_e,De+Qt*Ve],[D+Tt*(Q(Ze,k)/2+.21),Ze,He+Qt*Ve],.11,.11,b)}}for(let Tt of[-1,1])for(let Qt of[-1,1]){let ne=[[p+.6,13.9],[p+B*.48,5.22],[p+B*.65,2.86],[k-1.3,2.42]].map(([ye,Rn])=>new L(D+Tt*(Q(ye,k)/2+.19),ye,Qt*Rn)),Yt=new Ni(new mi(ne),30,.078,5,!1),Ee=e(Yt,Ct,0,0,0,t,!1);Ee.visible=!1,m.push(Ee),g.push(Ee),d.push(Ee)}s(.12,.16,2.5,D,k+.8,0,w,8),n(.65,.45,.65,D,k-.7,0,b);let j=p+B*.65,gt=k-4.7,Mt=D===0?[[-1,174,20],[1,174,20]]:D<0?[[-1,120,19],[1,174,20]]:[[-1,174,20],[1,120,19]];for(let[Tt,Qt,ne]of Mt)for(let Yt=1;Yt<=ne;Yt++){let Ee=(Yt-1)/(ne-1),ye=ee.lerp(j,gt,Ee),Rn=D+Tt*(15+(Qt-15)*(Yt/ne));for(let Me of[-1,1]){let _e=new L(D+Tt*(Q(ye,k)/2+.21),ye,Me*.62),De=new L(Rn,p+.95,Me*.62),Ze=_e.clone().sub(De),He=Ze.clone().normalize();z.push(it(_e.toArray(),De.toArray(),.145));let Ve=De.clone().addScaledVector(He,5.4);K.push(it(De.toArray(),Ve.toArray(),.235)),X.push(it(De.clone().addScaledVector(He,.55).toArray(),De.clone().addScaledVector(He,.88).toArray(),.295)),et.push({pos:[D+Tt*(Q(ye,k)/2+.13),ye,Me*.62],scale:[.3,.08,.3],quaternion:new gn().setFromUnitVectors(N,new L(Tt,0,0))}),q.push({pos:_e.toArray(),scale:[.31,.16,.31],quaternion:new gn().setFromUnitVectors(N,He)});let js=n(1.55,.65,.67,Rn,p+.46,Me*.62,b);js.rotation.z=-Tt*.09,n(.38,.18,.66,Rn-Tt*.55,p+.88,Me*.62,c("#8d9998"))}}}tt(-348,106.5,!1),tt(0,126,!0),tt(348,106.5,!1);let Lt=f(new qe(1,1,1,6),u("#d9dcd5",.15),z);Lt.name="236\u6839\u6210\u5BF9\u4E2D\u592E\u659C\u62C9\u7D22",f(new qe(1,1,1,7),c("#dce0d9"),K).name="\u659C\u62C9\u7D22\u6865\u9762\u767D\u8272\u62A4\u5957",f(new qe(1,1,1,8),w,X),f(new qe(1,1,1,9),Vt,et),f(new qe(1,1,1,9),c("#b9c0b9"),q);for(let D=-1060;D<=1060;D+=38)for(let k of[-1,1]){let $=Pt(D),B=k*10.63;yt.push({pos:[D,$+4.95,B],scale:[.17,9.4,.17]}),s(.36,.42,.35,D,$+.43,B,w,8);let dt=[new L(D,$+8.45,B),new L(D+k*.12,$+9.12,B-k*.28),new L(D+k*.28,$+9.4,B-k*1.25),new L(D+k*.4,$+9.52,B-k*2.45)];if(e(new Ni(new mi(dt),8,.065,5,!1),w),Dt.push({pos:[D+k*.4,$+9.5,B-k*2.58],scale:[.52,.16,1],rotation:[0,0,k*.05]}),Math.abs(D)<480&&Math.abs(D)%76<38){o([D,$+8.3,B],[D,$+8.3,B+k*1.15],.06,.06,w);for(let xt=0;xt<3;xt++)J.push({pos:[D,$+7.92-xt*.52,B+k*1.08],scale:[.25,.32,.25]}),lt.push({pos:[D,$+8.18-xt*.52,B+k*1.08],scale:[.15,.1,.15]})}}f(new qe(.6,1,1,7),w,yt);let bt=f(new Pe(1,1,1),u("#ede2bf",1.45),Dt);d.push(bt),f(new un(1,7,5),u("#b52b35",.23),J),f(new qe(1,1,1,6),c("#cba95d"),lt);let It=l(2048,512,(D,k,$)=>{D.fillStyle="#dbe0dc",D.fillRect(0,0,k,$);for(let B=0;B<9e3;B++)D.fillStyle=`rgba(114,130,127,${v(B)*.06})`,D.fillRect(v(B*3)*k,v(B*3+1)*$,1+v(B)*3,1);D.strokeStyle="#9eaaa6",D.lineWidth=3;for(let B of[$*.08,$*.72])D.beginPath(),D.moveTo(0,B),D.lineTo(k,B),D.stroke();for(let B of[k*.25,k*.5,k*.75])D.beginPath(),D.moveTo(B,0),D.lineTo(B,$),D.stroke();D.fillStyle="#8b774d",D.textAlign="center",D.textBaseline="middle",D.font=y(205,500),D.fillText("\u5937\u9675\u957F\u6C5F\u5927\u6865",k/2,$*.42,k*.91),D.font=y(49,500),D.fillText("YILING YANGTZE BRIDGE",k/2,$*.85,k*.7)}),Kt=h({map:It,color:"#ffffff"}),ht=c("#8c4447");for(let D of[-1,1])for(let k of[-1,1]){let $=D*487,B=k*20.2,dt=Pt($)+.22;n(1.25,4.8,16.2,$,dt+2.4,B,ht),n(1.43,.18,16.5,$,dt+4.87,B,b),n(1.48,6.25,1.5,$,dt+3.125,B-k*7.45,ht);let xt=r(14.3,2.65,$+D*.643,dt+3.33,B+k*.45,Kt,D<0?-Math.PI/2:Math.PI/2);xt.renderOrder=1;for(let mt of[-5,-1,3,6]){let P=n(.22,.12,.4,$+D*.71,dt+1.7,B+mt,c("#424d4d"));P.rotation.z=D*.18}}return{deckHeightAt:Pt,mainSpan:936,deckWidth:23,cableCount:z.length,towerLocations:[-348,0,348],approachEnds:[-1120,1120],towerMaterial:Rt,cableMaterial:Lt.material,insetMaterial:_t,goldMaterial:Ct}}function Wh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ue,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Gh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Xh=Math.PI*2,$m=new Pe,Jm=new un(1,12,8),Km=new L(0,1,0);function Jn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Te(i,t){let e=new li;return e.name=t,i.add(e),e}function ki(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new pi(n);return s.colorSpace=Fe,s.anisotropy=4,s}function ge(i,t,e,n=0,s=0,r=0){let o=new Ae(t,e);return o.position.set(n,s,r),i.add(o),o}function At(i,t,e,n,s,r,o,a){let l=ge(i,$m,t,e,n,s);return l.scale.set(r,o,a),l}function Qe(i,t,e,n,s,r,o,a,l=12){return ge(i,new qe(r,o,a,l),t,e,n,s)}function qh(i,t,e,n,s,r,o,a){let l=ge(i,Jm,t,e,n,s);return l.scale.set(r,o,a),l}function ve(i,t,e,n,s,r=s){let o=new L(...e),a=new L(...n),l=a.clone().sub(o),c=At(i,t,...o.lerp(a,.5),s,l.length(),r);return c.quaternion.setFromUnitVectors(Km,l.normalize()),c}function Dn(i,t,e,n,s=6){let r=new mi(e.map(o=>new L(...o)));return ge(i,new Ni(r,Math.max(4,e.length-1),n,s,!1),t)}function Yh(i,t,e,n,s,r={}){let o=new ze(1,1,e,n),a=o.attributes.position,l=o.attributes.uv;for(let c=0;c<a.count;c++){let h=l.getX(c),u=l.getY(c),f=s(h,u);a.setXYZ(c,...f),r.texture&&l.setXY(c,...r.texture(f,h,u))}return o.computeVertexNormals(),ge(i,o,t)}function Ks(i,t,e,n,s,r,o,{vertical:a=!1,serif:l=!1,glow:c=.48,backing:h="#13252a",ink:u="#f9d68d"}={}){let f=ki(768,Math.max(96,Math.min(1200,Math.round(768*o/r))),(g,x,m)=>{g.fillStyle=h,g.fillRect(0,0,x,m),g.strokeStyle="#a68a50",g.lineWidth=Math.max(2,Math.min(x,m)*.035),g.strokeRect(x*.025,m*.06,x*.95,m*.88),g.fillStyle=u,g.textAlign="center",g.textBaseline="middle";let p=a?[...t]:[t],y=a?Math.min(x*.63,m/p.length*.83):m*.65;g.font=`600 ${y}px ${l?'"Songti SC",SimSun,serif':'"Microsoft YaHei",sans-serif'}`,p.forEach((v,_)=>g.fillText(v,x/2,m*(.5+(_-(p.length-1)/2)*.27),x*.88))}),d=new Tn({map:f,roughness:.79,emissiveMap:f,emissive:"#ffddab",emissiveIntensity:c});return ge(i,new ze(r,o),d,e,n,s)}function ke(i,t,e,n){if(!n.length)return null;let s=new Yr(t,e,n.length),r=new Ie;for(let o=0;o<n.length;o++){let a=n[o];r.position.set(...a.pos),r.scale.set(...a.scale),r.rotation.set(...a.rotation??[0,0,0]),a.quaternion&&r.quaternion.copy(a.quaternion),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.color&&s.setColorAt(o,a.color)}return s.computeBoundingSphere(),i.add(s),s}function vi(i){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),e=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material))return;let s=e.get(n.material)??[];s.push(n),e.set(n.material,s)});for(let[n,s]of e){if(s.length<2)continue;let r=s.map(a=>{let l=a.geometry,c=l.index?l.toNonIndexed():l.clone();c.applyMatrix4(new ce().multiplyMatrices(t,a.matrixWorld));let h=c.attributes.position.count;return c.hasAttribute("uv")||c.setAttribute("uv",new Re(new Float32Array(h*2),2)),c}),o=Wh(r);r.forEach(a=>a.dispose()),o&&(s.forEach(a=>a.removeFromParent()),ge(i,o,n))}}var Kn={north:[[-1580,-3500],[-1560,-3500],[-1540,-3471.82],[-1520,-3415.45],[-1500,-3359.09],[-1480,-3302.73],[-1460,-3246.36],[-1440,-2880.08],[-1420,-2844.63],[-1400,-2809.19],[-1380,-2772.24],[-1360,-2733.87],[-1340,-2695.51],[-1320,-2657.14],[-1300,-2618.77],[-1280,-2580.4],[-1260,-2539.46],[-1240,-2498.17],[-1220,-2456.88],[-1200,-2412.44],[-1180,-2366.85],[-1160,-2312.25],[-1140,-2257.65],[-1120,-2203.04],[-1100,-2148.44],[-1080,-2093.24],[-1060,-2037.36],[-1040,-1981.49],[-1020,-1923.16],[-1e3,-1865.66],[-980,-1809.18],[-960,-1752.7],[-940,-1696.22],[-920,-1639.74],[-900,-1582.69],[-880,-1525.28],[-860,-1467.87],[-840,-1410.45],[-820,-1353.04],[-800,-1295.63],[-780,-1238.22],[-760,-1180.99],[-740,-1124.09],[-720,-1067.2],[-700,-1010.3],[-680,-953.41],[-660,-896.52],[-640,-839.62],[-620,-784.45],[-600,-737.71],[-580,-694.05],[-560,-651.61],[-540,-613.14],[-520,-577.87],[-500,-545.32],[-480,-514.6],[-460,-484.62],[-440,-454.82],[-420,-425.18],[-400,-395.63],[-380,-366.08],[-360,-336.53],[-340,-306.98],[-320,-277.42],[-300,-247.87],[-280,-218.32],[-260,-188.95],[-240,-159.71],[-220,-130.92],[-200,-104.89],[-180,-79.14],[-160,-52.81],[-140,-25.5],[-120,1.18],[-100,22.1],[-80,39.78],[-60,56.46],[-40,70.52],[-20,84.58],[0,97.16],[20,108.75],[40,118.67],[60,126.41],[80,134.16],[100,141.94],[120,149.72],[140,156.61],[160,161.1],[180,165.49],[200,169.64],[220,173.8],[240,177.95],[260,182.1],[280,185.75],[300,188.53],[320,191.32],[340,194.14],[360,197.05],[380,199.95],[400,201.74],[420,202.56],[440,203.38],[460,203.79],[480,204.12],[500,204.45],[520,204.78],[540,205.12],[560,204.49],[580,204.12],[600,203.75],[620,203.38],[640,202.55],[660,201.27],[680,199.98],[700,198.7],[720,197.35],[740,195],[760,192.66],[780,190.31],[800,188.17],[820,187.18],[840,186.19],[860,185.2],[880,184.22],[900,183.23],[920,182.07],[940,180.47],[960,178.86],[980,177.26],[1e3,175.65],[1020,173.79],[1040,171.64],[1060,169.49],[1080,167.86],[1100,166.37],[1120,164.89],[1140,163.4],[1160,161.92],[1180,160.83],[1200,159.84],[1220,158.85],[1240,157.87],[1260,156.56],[1280,153.45],[1300,150.39],[1320,147.66],[1340,145.21],[1360,142.3],[1380,139.38],[1400,135.57],[1420,131.3],[1440,127.03],[1460,122.76],[1480,118.49],[1500,114.21],[1520,109.9],[1540,104.14],[1560,98.2],[1580,92.26],[1600,86.32],[1620,80.21],[1640,72.73],[1660,65.24],[1680,57.75],[1700,52.2],[1720,45.78],[1740,39.36],[1760,32.93],[1780,26.51],[1800,20.08],[1820,13.66],[1840,7.24],[1860,.28],[1880,-6.64],[1900,-13.25],[1920,-19.86],[1940,-26.45],[1960,-33.04],[1980,-37.61],[2e3,-43.59],[2020,-49.57],[2040,-57.14],[2060,-64.73],[2080,-72.31],[2100,-79.25],[2120,-86.17],[2140,-93.1],[2160,-100.02],[2180,-107.19],[2200,-113.76],[2220,-120.33],[2240,-126.9],[2260,-133.49],[2280,-140.08],[2300,-145.8],[2320,-151.36],[2340,-152.48],[2360,-150.25],[2380,-157.28],[2400,-180.1],[2420,-192.09],[2440,-196.55],[2460,-201.02],[2480,-211.4],[2500,-225.65],[2520,-230.89],[2540,-237.5],[2560,-247.2],[2580,-260.45],[2600,-267.25],[2620,-270.47],[2640,-273.72],[2660,-275.78],[2680,-277.04],[2700,-279.83],[2720,-284.9],[2740,-294.79],[2760,-309.72],[2780,-317.37],[2800,-324.39],[2820,-329.82],[2840,-335.26],[2860,-340.57],[2880,-344.7],[2900,-348.83],[2920,-355.31],[2940,-357.37],[2960,-352.55],[2980,-364.11],[3e3,-379.93],[3020,-384.32],[3040,-391.78],[3060,-399.01],[3080,-403.86],[3100,-409.38],[3120,-415.19],[3140,-421.01],[3160,-426.39],[3180,-431.32],[3200,-435.4],[3220,-436.35],[3240,-440.9],[3260,-451.82],[3280,-457.72],[3300,-463.46],[3320,-468.33],[3340,-470.18],[3360,-478.68],[3380,-484.57],[3400,-490.26],[3420,-495.85],[3440,-501.44],[3460,-507.03],[3480,-512.04],[3500,-516.51],[3520,-515.45],[3540,-527.73],[3560,-532.88],[3580,-542.33],[3600,-551.49],[3620,-557.09],[3640,-561.27],[3660,-565.15],[3680,-569.07],[3700,-573.46],[3720,-577.85],[3740,-583.67],[3760,-589.01],[3780,-593.94],[3800,-598.87],[3820,-603.79],[3840,-607.96],[3860,-611.91],[3880,-614.31],[3900,-616.38],[3920,-617.19],[3940,-617.75],[3960,-618.75],[3980,-624.65],[4e3,-630.17],[4020,-633.71],[4040,-637.99],[4060,-642.27],[4080,-646.42],[4100,-650.41],[4120,-654.4],[4140,-658.4],[4160,-662.39],[4180,-666.38],[4200,-670.13],[4220,-673.84],[4240,-677.54],[4260,-681.86],[4280,-685.3],[4300,-682.48],[4320,-677.42],[4340,-682.48],[4360,-685.18],[4380,-688.02],[4400,-690.85],[4420,-693.69],[4440,-696.38],[4460,-699.02],[4480,-701.65],[4500,-719.99],[4520,-737.07],[4540,-714.53],[4560,-708.43],[4580,-709],[4600,-709.56],[4620,-710.13],[4640,-710.7],[4660,-711.26],[4680,-711.82],[4700,-712.26],[4720,-712.69],[4740,-713.12],[4760,-713.64],[4780,-713.93],[4800,-714.4],[4820,-714.88],[4840,-715.12],[4860,-715.16],[4880,-715.2],[4900,-715.81],[4920,-715.54],[4940,-710.1],[4960,-701.15],[4980,-692.08]],south:[[-1580,-844.27],[-1560,-820.79],[-1540,-803.08],[-1520,-758.24],[-1500,-739.07],[-1480,-719.91],[-1460,-700.75],[-1440,-681.59],[-1420,-662.42],[-1400,-643.26],[-1380,-609.48],[-1360,-591.88],[-1340,-603.87],[-1320,-592.43],[-1300,-581],[-1280,-569.56],[-1260,-557.22],[-1240,-540.79],[-1220,-502.8],[-1200,-489.34],[-1180,-460.76],[-1160,-437.78],[-1140,-402.03],[-1120,-372.55],[-1100,-350.86],[-1080,-332.83],[-1060,-324.5],[-1040,-328.64],[-1020,-335.8],[-1e3,-303.26],[-980,-291.42],[-960,-287.74],[-940,-286.68],[-920,-277.08],[-900,-260.99],[-880,-241.87],[-860,-230.25],[-840,-218.14],[-820,130.5],[-800,165],[-780,199.5],[-760,234],[-740,571.32],[-720,569.78],[-700,570.48],[-680,571.9],[-660,573.64],[-640,578.47],[-620,583.31],[-600,588.15],[-580,592.98],[-560,598.3],[-540,604.13],[-520,609.96],[-500,614.43],[-480,618.73],[-460,622.99],[-440,626.43],[-420,631.12],[-400,645.47],[-380,842.42],[-360,778.74],[-340,725.36],[-320,706.37],[-300,711.02],[-280,719.33],[-260,729.95],[-240,740.09],[-220,753.28],[-200,764.49],[-180,769.43],[-160,775.91],[-140,782.54],[-120,789.18],[-100,796.05],[-80,803.14],[-60,810.21],[-40,817.04],[-20,823.87],[0,829.58],[20,835.07],[40,840.32],[60,843.83],[80,847.67],[100,843.46],[120,844],[140,849.49],[160,855.25],[180,861.32],[200,867.39],[220,873.28],[240,879.14],[260,882.21],[280,886.59],[300,892.41],[320,898.33],[340,904.1],[360,909.86],[380,915.63],[400,921.36],[420,926.48],[440,931.61],[460,938.14],[480,948.6],[500,962.58],[520,974],[540,982.41],[560,988.89],[580,990.16],[600,986.84],[620,988.18],[640,992.02],[660,995.54],[680,998.96],[700,1003.55],[720,1007.37],[740,1008.07],[760,1004],[780,1001.39],[800,1006.85],[820,1011.35],[840,1014.15],[860,1015.65],[880,1016.64],[900,1017.16],[920,1016.65],[940,1016.14],[960,1014.66],[980,1013.09],[1e3,1012.26],[1020,1012.02],[1040,1012.12],[1060,1010.28],[1080,1005.06],[1100,1001.73],[1120,997.72],[1140,995.93],[1160,987.29],[1180,979.81],[1200,972.48],[1220,966.86],[1240,961.24],[1260,955.62],[1280,950],[1300,944.31],[1320,938.6],[1340,932.88],[1360,927.16],[1380,921.44],[1400,915.4],[1420,908.31],[1440,901.23],[1460,894.14],[1480,887.05],[1500,879.78],[1520,872.47],[1540,865.15],[1560,857.6],[1580,849.62],[1600,841.63],[1620,833.64],[1640,825.66],[1660,817.77],[1680,810.35],[1700,801.69],[1720,792.14],[1740,784.01],[1760,775.37],[1780,766.73],[1800,756.38],[1820,745.99],[1840,735.61],[1860,726.47],[1880,717.86],[1900,709.24],[1920,700.56],[1940,691.87],[1960,683.19],[1980,673.28],[2e3,663.2],[2020,652.81],[2040,641.74],[2060,630.67],[2080,620.55],[2100,610.6],[2120,603.12],[2140,595.91],[2160,590.73],[2180,585.41],[2200,579.85],[2220,574.29],[2240,568.72],[2260,562.24],[2280,554.76],[2300,547.27],[2320,540.1],[2340,533.13],[2360,526.44],[2380,519.72],[2400,512.95],[2420,505.98],[2440,498.16],[2460,490.35],[2480,482.76],[2500,475.5],[2520,468.23],[2540,460.97],[2560,453.39],[2580,445.56],[2600,437.73],[2620,429.86],[2640,421.96],[2660,414.61],[2680,409.55],[2700,406.18],[2720,404.4],[2740,405.25],[2760,410.06],[2780,421.45],[2800,429.98],[2820,422.99],[2840,420.35],[2860,426.56],[2880,433.33],[2900,438.11],[2920,442.53],[2940,444.35],[2960,442.25],[2980,436.72],[3e3,423.7],[3020,415.27],[3040,408.22],[3060,426.77],[3080,440.93],[3100,499.13],[3120,444.09],[3140,414.34],[3160,397.62],[3180,389.21],[3200,381.74],[3220,373.08],[3240,367.06],[3260,351.75],[3280,346.51],[3300,356.57],[3320,359.42],[3340,355.17],[3360,349.69],[3380,345.69],[3400,345.03],[3420,348.85],[3440,347.69],[3460,340.6],[3480,328.71],[3500,318.39],[3520,316.03],[3540,311.14],[3560,306.82],[3580,302.01],[3600,298.66],[3620,295.39],[3640,292.11],[3660,288.65],[3680,284.61],[3700,277.12],[3720,269.22],[3740,273.53],[3760,271.2],[3780,266.27],[3800,266.81],[3820,270.87],[3840,272.94],[3860,275.38],[3880,278.55],[3900,281.72],[3920,284.88],[3940,288.52],[3960,292.16],[3980,295.8],[4e3,299.44],[4020,302.15],[4040,304.77],[4060,307.38],[4080,309.5],[4100,311.6],[4120,312.17],[4140,311.55],[4160,311.79],[4180,311.92],[4200,334.21],[4220,324.58],[4240,318.38],[4260,315.89],[4280,318.86],[4300,327.81],[4320,340.02],[4340,345.9],[4360,349.27],[4380,348.24],[4400,344.67],[4420,341.72],[4440,338.83],[4460,333.34],[4480,327.38],[4500,321.85],[4520,316.75],[4540,311.96],[4560,307.96],[4580,306.38],[4600,312.63],[4620,329.32],[4640,333.23],[4660,333.48],[4680,333.58],[4700,336.5],[4720,339.13],[4740,338.32],[4760,337.19],[4780,336.85],[4800,337.35],[4820,338.65],[4840,340.65],[4860,345.42],[4880,350.19],[4900,354.95],[4920,359.72],[4940,364.25],[4960,368.78],[4980,374.15]],bridge:[[2758.4,29.4],1.73796],buildings:[[[[3892.4,-767.2],[3891.8,-765.1],[3896.2,-740.4],[3897.4,-737.9],[3899.2,-736.6],[3901.3,-736.2],[3934.6,-741.5],[3936.3,-743.1],[3936.9,-745.1],[3936.9,-747.2],[3933.1,-772.3],[3931.3,-774.1],[3928.7,-774.3],[3894.3,-768.5]],230,4],[[[3526.5,-762.1],[3714.9,-789.9],[3801.5,-821.7],[3797.9,-838.5],[3835.5,-845],[3852.2,-752.3],[3853.4,-745.1],[3856.9,-723.8],[3799.3,-714.1],[3756.5,-708.4],[3745.6,-707.1],[3707.2,-702.4],[3690.6,-700.8],[3677.3,-699.3],[3640.7,-695.3],[3620.5,-693],[3605.8,-690.9],[3568.9,-685.8],[3537.8,-681.6]],22.1,0],[[[3799.3,-714.1],[3796,-736.2],[3853.4,-745.1],[3856.9,-723.8]],120,1],[[[3707.2,-702.4],[3702.2,-737.5],[3739.6,-743],[3745.6,-707.1]],120,3],[[[3640.7,-695.3],[3636.2,-730.4],[3672.5,-735.3],[3677.3,-699.3]],120,1],[[[3568.9,-685.8],[3563.8,-721.3],[3600.3,-726.6],[3605.8,-690.9]],120,5],[[[3790.4,-827.1],[3711.9,-798.6],[3525.5,-771.2],[3521.8,-782.3],[3529.4,-791.5],[3704.8,-822.1],[3784.3,-852.3]],53.5,4],[[[4028.8,-795.8],[4032.2,-776.5],[4061,-781.5],[4057.6,-800.9]],170,0],[[[3977,-790.8],[3980.2,-771.7],[4009.1,-776.6],[4005.9,-795.7]],170,6],[[[3369.4,-663.4],[3375.6,-642.8],[3379.8,-628.8],[3397.5,-634.2],[3393.1,-648.8],[3387.6,-667.3],[3395.8,-694.4],[3380.1,-699.1]],100,6],[[[3311.4,-644.4],[3321.8,-609.9],[3339.5,-615.3],[3335,-630.2],[3329.6,-648.3],[3337.8,-675.4],[3322.2,-680.1]],100,0],[[[3432,-683.6],[3437.9,-664.1],[3442.5,-649.1],[3460.2,-654.5],[3455.6,-669.6],[3450.2,-687.5],[3458.4,-714.6],[3442.8,-719.3]],100,0],[[[2741.7,-537.1],[2755.5,-482.7],[2792.1,-492.1],[2795.9,-477.2],[2809.4,-469.8],[2831,-475.4],[2818.9,-523.1],[2810.8,-554.9]],34.6,2],[[[1752.8,-518.6],[1835.2,-446.2],[1847.4,-460],[1844,-477.8],[1817.9,-501],[1779.2,-535],[1765.2,-519.2],[1758.5,-525.1]],100.8,0],[[[2922.3,-485.2],[2910.1,-540.7],[3033,-576.8],[3048.4,-515.2]],22.1,3],[[[2719.8,-453.1],[2723.9,-438.5],[2766.3,-450.4],[2762.9,-462.7],[2751.9,-459.6],[2741.8,-495.8],[2745.5,-496.9],[2742.9,-506.4],[2741.3,-506],[2731.2,-542.1],[2718.1,-538.4],[2719.7,-532.6],[2715.3,-531.4],[2722.7,-504.5],[2714.9,-502.3],[2718.9,-487.9],[2723.9,-489.3],[2733,-456.8]],53.5,0],[[[4223.2,-1431.7],[4333.9,-1413.5],[4361.8,-1411],[4376.6,-1428.9],[4357,-1441.9],[4360.4,-1446.8],[4319.9,-1500.4],[4290.3,-1527.7],[4301.2,-1548],[4280,-1571.6],[4239.3,-1575.3],[4232.6,-1548.4],[4235.8,-1508.2],[4231.9,-1487],[4235.3,-1457.6]],53.5,6],[[[1081.6,-484.6],[1098.3,-480.4],[1096.7,-473.8],[1103.4,-472.6],[1105.7,-444.5],[1129.3,-445.4],[1129.9,-436.6],[1172.5,-444.7],[1173.1,-459.8],[1174.7,-499.2],[1118.7,-507.9],[1087.5,-512.8]],78.8,5],[[[861.5,8.2],[854.8,-56.6],[853.2,-76],[899.2,-80],[898.3,-90.2],[900.6,-93.8],[936.9,-98.4],[941.6,-95],[944.8,-89.2],[952.9,-.5],[938.8,.9],[897,4.8]],22.1,0],[[[-551.4,-944.5],[-531.1,-897.5],[-521.8,-902.2],[-516.2,-885.3],[-495.6,-895.5],[-503.8,-917.8],[-511.2,-916.2],[-527.4,-955.7]],78.8,1],[[[2085.1,-287.5],[2090.5,-270.8],[2047.6,-256.8],[2042.2,-273.5]],96,4],[[[1979,-255.2],[1984.4,-238.5],[1941.5,-224.5],[1936.1,-241.2]],96,4],[[[1976.8,-570.9],[2016.5,-539.4],[2017.2,-526.7],[2031.1,-527.5],[2030.1,-544.5],[2041.5,-559],[2033.8,-565.1],[2054.5,-591.3],[2062.1,-585.3],[2070.1,-595.4],[2054.6,-607.5],[2015.5,-557.8],[2008.5,-563.3],[2005,-570.7],[1987.6,-584.5]],100.8,2],[[[2184.7,-476.4],[2198.3,-410.9],[2219.3,-415.3],[2205.8,-480.8]],78.8,6],[[[-346,-557.5],[-374.6,-607.8],[-358.4,-617],[-329.9,-566.7]],78.8,0],[[[1098.6,-16.3],[1126.4,-20.5],[1118.4,-74.9],[1090.7,-70.7]],53.5,6],[[[1389.7,-48.9],[1393,-35.9],[1447.8,-50.1],[1444.5,-63.1]],78.8,3],[[[4135.8,-809.1],[4145.3,-767.7],[4159.1,-770.9],[4149.6,-812.3]],78.8,0],[[[-412.1,-607.1],[-421.1,-624.7],[-380,-645.9],[-371,-628.3]],78.8,3],[[[465.4,-434.2],[508.9,-416.8],[523.2,-429.3],[523.1,-436.3],[533.9,-442.5],[538.1,-437.8],[553.8,-456.4],[535.4,-465],[495.2,-484.4],[492.8,-480.2],[483.3,-484.7],[472.1,-455.2]],78.8,6],[[[-144.4,-283.5],[-152.4,-291.1],[-141.3,-302.8],[-110.8,-273.8],[-121.9,-262.1],[-124.2,-264.2]],100.8,0],[[[3402.7,-748.4],[3403.1,-732.2],[3442.3,-733.4],[3441.9,-749.5]],100,2],[[[2716.9,-602.5],[2732.1,-547.9],[2749.5,-552.8],[2734.3,-607.4]],78.8,4],[[[3342.7,-745.1],[3343.2,-728.9],[3382.3,-730],[3381.9,-746.2]],100,2],[[[3051.7,-719.5],[3059.2,-699.6],[3010.6,-681],[3003.1,-700.8]],78.8,4],[[[3289.4,-779.6],[3290.4,-756.4],[3439.1,-763.8],[3438.1,-786.9]],34.6,3],[[[3283.9,-743.8],[3284.3,-727.6],[3323.5,-728.8],[3323,-745]],100,0],[[[-410.9,-568.3],[-389.4,-533.2],[-371.8,-544],[-385.9,-567.1],[-366.2,-579.2],[-373.6,-591.2]],53.5,2],[[[959.6,-166.8],[965.6,-123.8],[990.1,-127.3],[984,-170.3]],78.8,1],[[[1684.8,-169.4],[1688.3,-160.4],[1732.1,-177.7],[1743.9,-178.5],[1753.4,-181.9],[1756.5,-173.2],[1741.2,-167.6],[1746,-154.4],[1766.9,-162.1],[1772.5,-172],[1762.8,-197.1],[1736.5,-186.8],[1733.2,-195.3],[1758.2,-205.2],[1747.9,-231.8],[1724.7,-222.7],[1728.6,-212.7],[1700,-201.4],[1704.4,-190.2],[1725.7,-198.6],[1730.1,-187.2]],34.6,1],[[[3461.3,-750.1],[3461.7,-734.1],[3493.3,-735],[3492.9,-751]],100,5],[[[1791.6,-209.2],[1796.2,-195.2],[1845,-211.3],[1851.7,-190.6],[1899.8,-206.5],[1896.6,-216.6],[1876.1,-209.8],[1864.5,-245.2],[1839.4,-236.9],[1842.9,-226.1]],34.6,4],[[[954.4,-279.1],[957.4,-250.3],[985.4,-253.3],[984.9,-257.8],[1005.9,-260.1],[1005.5,-264.1],[1013.2,-264.9],[1011.1,-285.3]],78.8,6],[[[4093,-826.6],[4105.5,-764.3],[4119.3,-767.1],[4106.8,-829.4]],53.5,1],[[[3371.4,-535.7],[3365.3,-558.9],[3482.5,-590.2],[3488.6,-567.1]],19,4],[[[2304.7,-428.6],[2308.5,-416.9],[2333,-425.1],[2338.8,-407.5],[2351.8,-411.8],[2342.2,-441]],78.8,6],[[[249.4,-377.2],[301.7,-349.3],[311.8,-368.2],[259.5,-396.1]],100.8,1],[[[3883.1,-787.9],[3887.5,-766.2],[3892.8,-766.9],[3897.5,-740.4],[3898.9,-739],[3936.5,-745.3],[3948.6,-747.3],[3953.4,-746.4],[3958,-743.7],[3960.9,-738.7],[3961.3,-733.9],[3961.8,-729.9],[3963.8,-728.1],[3996.7,-734.3],[4023.8,-739.4],[4057.2,-745.6],[4058.8,-746.5],[4059.5,-747.9],[4059.4,-749.5],[4059.4,-751.7],[4059.5,-754.3],[4060.3,-756.9],[4061.9,-759.7],[4063.9,-761.8],[4067.6,-762.9],[4070.9,-763.8],[4071.6,-764.8],[4070,-772.3],[4063,-802.3],[4028.8,-795.9],[4028,-800],[3976.5,-790.7],[3975.9,-793.5],[3950.3,-788.9],[3948.1,-800]],9.4,3],[[[447.7,-243.3],[462.5,-239.3],[487.9,-332.9],[473.2,-336.9]],78.8,1],[[[83,-32.4],[102.1,-28.2],[107.7,-53],[88.6,-57.3]],78.8,5],[[[2484.6,-426.7],[2489.3,-410.8],[2506.2,-415.9],[2513.7,-390.7],[2545.3,-400.2],[2537.8,-425.6],[2533.1,-441.3]],34.6,1],[[[1511.8,-205.2],[1515.6,-192.4],[1572.1,-209.2],[1568.3,-222.1]],78.8,4],[[[3843,-960.2],[3849.5,-922.1],[3864.3,-924.7],[3857.8,-962.8]],100.8,3],[[[2120.7,-311.2],[2129.3,-278.7],[2153.3,-285.1],[2165,-308.4],[2160.3,-327.6],[2144.7,-336.2],[2125.9,-330.6]],34.6,6],[[[2283.2,-469.4],[2288.2,-449.1],[2323.3,-457.9],[2309.9,-512.3],[2290.2,-507.4],[2298.6,-473.3]],53.5,0],[[[521.4,-153.8],[532.9,-141.8],[573.9,-181.1],[562.4,-193.1]],78.8,5],[[[2103.9,-299.9],[2094.7,-284],[2075.9,-295],[2085.1,-310.8]],96,1],[[[1937.1,-247.9],[1927.9,-232.1],[1909,-243],[1918.3,-258.8]],96,5],[[[2043.2,-280.2],[2034,-264.4],[2015.2,-275.3],[2024.4,-291.1]],96,6],[[[1998.2,-270.3],[1989,-254.5],[1970.2,-265.4],[1979.4,-281.2]],96,4],[[[4148.2,-831.8],[4163.7,-855.6],[4191.5,-837.6],[4198.5,-848.3],[4168.3,-867.9],[4162.6,-859.2],[4155.7,-863.7],[4138.9,-837.9]],53.5,0],[[[2104,-322.6],[2094.7,-306.8],[2075.9,-317.7],[2085.1,-333.5]],96,4],[[[365.3,-398.3],[407.7,-382.8],[405.8,-377.6],[474.3,-352.5],[484.3,-379.6],[442.6,-394.9],[443.7,-398],[401.1,-413.6],[432.2,-498],[405.6,-507.7]],34.6,6],[[[1988.2,-991.3],[1976.9,-957],[1988.8,-947.4],[1984,-923.6],[2052.7,-904.4],[2062.8,-921.9],[2084.3,-939.2],[2091.4,-961.5],[2002.7,-986.5]],53.5,0],[[[1927.6,-366.8],[1922.8,-385.2],[1952.1,-393],[1956.9,-374.6]],96,0],[[[2109.9,-548],[2114.3,-529.9],[2121.8,-499.4],[2128.3,-471.2],[2149.8,-476.4],[2143.2,-504.8],[2135.7,-535.2],[2131.3,-553.2]],53.5,5],[[[2765.5,-604.8],[2769.1,-590.8],[2786.9,-595.6],[2794.5,-566.7],[2810.1,-570.8],[2798.7,-613.7]],53.5,1],[[[1886.8,-378.3],[1892.8,-396.3],[1921.5,-386.9],[1915.5,-368.8]],96,1],[[[3455.6,-669.6],[3460.2,-654.5],[3492.7,-665.4],[3490.2,-671],[3507.1,-676.9],[3498.3,-723.8],[3484,-721.3],[3491.9,-680.5]],34.6,4],[[[1617.4,-128.1],[1625.7,-106.1],[1673,-124.1],[1669.3,-134],[1681.9,-138.8],[1677.4,-150.8]],34.6,5],[[[1980.9,-324.7],[1987,-307.4],[2007.5,-314.7],[2001.5,-331.9]],96,1],[[[1219.6,-102.6],[1217.5,-123.4],[1221.4,-129.2],[1252.1,-137.6],[1268.1,-140.2],[1268.6,-137],[1282.2,-139.3],[1284.6,-124.6],[1271,-122.4],[1255,-119.7],[1258.9,-98.1],[1230,-94.5],[1229,-103.6]],34.6,6],[[[1957.2,-325.6],[1963.2,-308.3],[1983.8,-315.6],[1977.7,-332.8]],96,5],[[[-7.8,-68.1],[18.9,-50.1],[38.4,-43.9],[53.4,-40.8],[66.5,-66.8],[10.9,-99.1]],22.1,0],[[[749.8,-1514.8],[800.1,-1584.6],[874.3,-1531.2],[866.4,-1520.3],[871.3,-1516.8],[851.8,-1489.7],[841.7,-1475.7],[836.3,-1479.6],[823.4,-1461.8]],103,5],[[[2575.7,-441.4],[2583.7,-408.1],[2645.5,-423.2],[2637.5,-456.5]],22.1,0],[[[-507.9,-880.6],[-501.5,-866.1],[-496.9,-868.1],[-481.1,-832.2],[-464.1,-839.7],[-486.3,-890.2]],53.5,1],[[[2014.4,-326.8],[1997.7,-334.2],[2006.6,-354.1],[2023.3,-346.7]],96,2],[[[1905.8,-296.3],[1889.5,-304.4],[1899.2,-323.9],[1915.6,-315.8]],96,2],[[[-149.4,-327.9],[-108.5,-290.7],[-83.6,-318],[-124.5,-355.2]],34.6,1],[[[3236.2,-713.7],[3246,-672.3],[3238.8,-670.6],[3243.4,-651.2],[3270.6,-657.7],[3256.3,-718.5]],34.6,1],[[[1924,-311.6],[1907.7,-319.8],[1917.4,-339.3],[1933.8,-331.2]],96,2],[[[306.9,-226.5],[318.6,-214.3],[338,-232.9],[334.8,-236.2],[338,-239.3],[329.4,-248.2],[323.5,-242.5],[321.1,-245],[311.2,-235.5],[313.7,-232.9]],100.8,6],[[[-530.2,-796],[-520.7,-774.6],[-461.4,-801.1],[-470.9,-822.6]],34.6,4],[[[392.7,-1383.3],[475.9,-1490.8],[659.8,-1352.8],[572.1,-1241.1]],34.6,3],[[[1941.3,-617.9],[1948.9,-615.5],[1950.6,-620.8],[1961.3,-617.4],[1967.6,-637.6],[1958.7,-640.4],[1961.3,-648.8],[1970.9,-645.8],[1977.1,-665.4],[1968.2,-668.1],[1970,-673.5],[1959.8,-676.7]],96,2],[[[-343.5,-462.2],[-331.2,-444.5],[-294.3,-470.3],[-284.9,-476.9],[-297.2,-494.6]],34.6,2],[[[1903.8,-272.5],[1889.6,-280.9],[1899.1,-298.8],[1913.5,-292.1]],96,0],[[[2015.4,-350.5],[1998.8,-357.9],[2007.7,-377.9],[2024.3,-370.5]],96,2],[[[-489.8,-714.2],[-480.1,-694.6],[-422.8,-722.3],[-431.7,-741.4]],34.6,2],[[[862.1,-260],[865.3,-213.7],[868.4,-209.9],[891.8,-211.7],[888.3,-262]],53.5,3],[[[1524.2,-156],[1529.6,-130.2],[1544.6,-133.4],[1539.2,-159.2]],78.8,2],[[[1926.1,-335.4],[1909.7,-343.5],[1919.5,-363],[1935.9,-354.9]],96,5],[[[1457.1,-238.9],[1464.7,-211.1],[1511.7,-224.2],[1503.9,-252.6],[1491.8,-249.2],[1496.4,-232.4],[1475,-226.5],[1470.5,-242.6]],53.5,1],[[[4144.6,-903.3],[4175.1,-879.6],[4183.7,-890.8],[4156,-912.3],[4170.7,-931.2],[4196.7,-911],[4204.7,-921.4],[4176.2,-943.5],[4169.7,-935.3],[4163.3,-940.2],[4144.8,-916.3],[4151,-911.5]],34.6,3],[[[3918.9,-874.6],[3926,-833.4],[3941.2,-836.1],[3934.1,-877.2]],53.5,1],[[[1321.4,-190.2],[1325.3,-174.4],[1379.1,-188.1],[1375.1,-203.9]],53.5,3],[[[1910.9,-797.4],[1963,-782.4],[1981.8,-847.2],[1965.1,-851.9],[1951.1,-803.7],[1915.6,-813.9]],78.8,3],[[[3273.7,-867],[3274.4,-850.3],[3275.9,-831.3],[3386,-838],[3385,-856.5],[3384.1,-873.5],[3296.5,-868.3]],22.1,1],[[[87.2,-273.7],[113.2,-253],[135.1,-280.6],[109.1,-301.2]],53.5,3],[[[-441.8,-844],[-464,-890.4],[-444.3,-899.9],[-422.2,-853.4]],53.5,5],[[[2235.2,-347.4],[2239.9,-329.2],[2255.8,-333.3],[2261,-313.4],[2276.9,-316.9],[2268.3,-356.1]],34.6,4],[[[2792.1,-492.1],[2786.4,-514.8],[2818.9,-523.1],[2831,-475.4],[2809.4,-469.8],[2795.9,-477.2]],22.1,0],[[[-406.2,-605.9],[-401.1,-596.4],[-376.8,-609.4],[-381.8,-618.9]],78.8,6],[[[-58,-336.2],[-43.1,-322.8],[-30,-317.4],[5.2,-356.5],[-2.8,-363.7],[4.6,-372],[-12.2,-387.2]],34.6,2],[[[478.3,-435.6],[508.5,-419.7],[518.2,-429.6],[522.3,-438.8],[535.4,-465],[495.2,-484.4],[492.8,-480.2],[486.3,-468.6],[493.3,-465],[482.3,-443.1]],53.5,6],[[[1269.1,-23.2],[1283.9,-24.8],[1301.9,-26.9],[1322.4,-29.2],[1319.9,-51.9],[1299.5,-49.6],[1295.7,-84.5],[1302.5,-85.3],[1300.8,-101],[1291,-99.9],[1288.7,-120.9],[1268.9,-118.6],[1271.6,-94],[1263.9,-93.1],[1268,-55.3],[1280.5,-56.7],[1281.8,-44.6],[1267,-43]],15.8,4],[[[1454.7,-301],[1465,-266.9],[1504.7,-279],[1500.3,-293.4],[1519.4,-299.2],[1513.5,-318.9]],34.6,1],[[[2741.4,-604],[2752.6,-565.5],[2767.7,-570],[2756.6,-608.4]],53.5,3],[[[-71.2,-491.1],[-11.7,-563.9],[15.2,-541.9],[-44.3,-469.1]],34.6,3],[[[2202.3,-404.6],[2206,-388.1],[2240.2,-396],[2238.3,-404.3],[2264.5,-410.3],[2274.7,-365.5],[2285.9,-368.1],[2261.9,-474],[2246.3,-470.4],[2232.5,-467.2],[2231.5,-471.8],[2214,-467.8],[2227.1,-410.4]],15.8,1],[[[3187.1,-633.1],[3200.7,-582.6],[3229.4,-590.4],[3215.8,-640.9]],22.1,0],[[[3502.4,-1471.8],[3501.7,-1468.6],[3501.5,-1465.7],[3502.8,-1462.5],[3535.3,-1438.4],[3537.5,-1438.3],[3560.2,-1467.4],[3555.9,-1470.6],[3560.8,-1477.3],[3554.6,-1482.6],[3532.7,-1499.7],[3529.8,-1501.9],[3524.5,-1500],[3519.9,-1494.5]],78.8,1],[[[1273,-301.3],[1276.1,-287.1],[1278.3,-287.7],[1279.5,-270.3],[1292.7,-272.5],[1289.3,-295.3],[1286.9,-298.9],[1283.4,-302],[1279.6,-302.8]],100.8,3],[[[2544.6,-880.1],[2577.4,-865.9],[2571.8,-853],[2586.8,-846.6],[2598,-872.4],[2550.3,-893.1]],78.8,1],[[[353.8,-25],[346.4,-40.1],[361.3,-47.5],[368.8,-32.4]],78.8,4],[[[191.1,-402.5],[236.5,-380.5],[243.9,-395.8],[198.6,-417.8]],78.8,5],[[[3409.8,-908.1],[3411.1,-884.7],[3453.5,-887.2],[3452.2,-910.7]],50,1],[[[2474.2,-648.4],[2488.7,-645],[2498.1,-683.7],[2483.6,-687.2]],78.8,3],[[[2982.6,-1195.3],[2999.4,-1187.2],[3025.4,-1240.5],[3008.7,-1248.7]],100.8,5],[[[2362.3,-756.4],[2409.6,-743.1],[2402.8,-719.3],[2414.7,-716],[2426.4,-757.2],[2367.3,-773.8]],53.5,1],[[[4252.1,-1150.2],[4264.6,-1128.7],[4284.7,-1140.6],[4272.1,-1162]],78.8,2],[[[1842.3,-1064],[1882.1,-1053.3],[1886.4,-1055],[1900.2,-1102],[1898.7,-1106],[1858.5,-1116.8],[1854.1,-1100.4],[1881.3,-1093],[1875.4,-1071.4],[1846.4,-1079.2]],100.8,6],[[[455.1,129.1],[499.7,132.6],[500.2,123.8],[465.6,120.9],[465.2,115.4],[461.4,113.3],[455.2,115.2]],34.6,6],[[[4136.3,-879.5],[4120.3,-855.9],[4092.9,-874.4],[4085.7,-863.8],[4115.6,-843.7],[4121.5,-852.3],[4128.3,-847.7],[4145.5,-873.2]],34.6,0],[[[145.8,-532.7],[165.9,-517.4],[184.2,-541.3],[164.1,-556.6]],100.8,6],[[[2421.4,-543.1],[2427.2,-535.3],[2435.2,-541.3],[2439.3,-535.8],[2448.9,-543],[2444.6,-548.9],[2452,-554.4],[2446.4,-561.9]],78.8,6],[[[1281.7,-170.3],[1240.1,-163.1],[1239.1,-166.5],[1220.3,-165.9],[1216.3,-201.8],[1275.1,-210.5]],22.1,6],[[[2837.3,-663.8],[2887.2,-677.9],[2893.1,-656.7],[2843.2,-642.6]],34.6,4],[[[3409.8,-958.4],[3411.1,-934.9],[3453.5,-937.4],[3452.2,-960.9]],50,5],[[[2670.1,-653.7],[2673.2,-638.5],[2690.3,-642.1],[2687.2,-657.3]],100.8,6],[[[2737.8,-628.3],[2740.6,-616.1],[2771.3,-623.2],[2765.2,-649.5],[2752.1,-646.5],[2755.3,-632.4]],53.5,6],[[[2658.8,-594.5],[2669.1,-539.9],[2722.2,-550.1],[2712.9,-599.4],[2693.8,-595.7],[2700.8,-558.5],[2679.9,-554.5],[2671.9,-597]],22.1,2],[[[-570.6,-1011.7],[-549.6,-956.3],[-530.9,-964.4],[-551.1,-1020.3]],34.6,6],[[[3790.1,-921.1],[3804.2,-921.5],[3803.6,-945.2],[3789.5,-944.8]],78.8,5],[[[2137.7,-387.7],[2152,-379],[2155.2,-376.3],[2162.6,-388.1],[2144.6,-399]],78.8,5],[[[1279.5,-263.8],[1284.3,-241.3],[1296.5,-243.9],[1291.8,-266.4]],100.8,6],[[[1816,-739.3],[1835.1,-737.4],[1836.5,-751.3],[1804.1,-754.5],[1800.4,-719.1],[1813.8,-717.8]],100.8,4],[[[1252.1,-663.9],[1288.5,-646],[1294.9,-659],[1284.3,-664.2],[1289.1,-674],[1286.7,-675.2],[1291.8,-685.6],[1340.1,-661.6],[1323.7,-628.9],[1337.8,-621.8],[1356.3,-658.8],[1350.7,-661.6],[1361.8,-683.8],[1366.7,-681.4],[1376.3,-700.4],[1362.6,-707.2],[1354.1,-690.2],[1347.8,-693.3],[1357.6,-712.9],[1360.2,-711.6],[1380.3,-752],[1370.1,-757],[1380.8,-778.4],[1368.1,-784.7],[1357.4,-763],[1327.4,-777.9],[1302.4,-727.8],[1285.7,-719.9],[1273.9,-696],[1269.2,-698.4]],22.1,4],[[[-246.2,-321.3],[-290.5,-385.2],[-214.7,-438.5],[-194.1,-418.5],[-216.9,-392.1],[-203,-378.8],[-240.6,-340.4],[-232.7,-332.3]],9.4,4],[[[-51.8,-108.3],[-48.7,-95.2],[-20,-76.2],[-9.2,-92.5],[-14.3,-108.7],[.7,-131.1],[-25,-148.3]],15.8,1],[[[-397.2,-670.8],[-384.7,-646.8],[-368.9,-655.1],[-381.4,-679.1]],53.5,0],[[[1675.1,-345],[1684.5,-366.8],[1690.4,-365.7],[1706.6,-362.7],[1716.4,-368.1],[1721.8,-384.2],[1724.3,-391.4],[1754.5,-382.6],[1742.5,-340.5],[1719.4,-326.8]],22.1,0],[[[1139.4,-25.5],[1141.4,-.4],[1171,-2.8],[1169.8,-18],[1154.1,-16.8],[1153.3,-26.6]],34.6,1],[[[3171.1,-702.2],[3173.8,-687.1],[3227.2,-696.7],[3224.6,-711.8]],34.6,2],[[[1810.4,-364.1],[1814.4,-331.2],[1823.2,-315],[1872.4,-341.9],[1867.1,-351.6],[1829.9,-331.2],[1827.5,-335.4],[1823.9,-365.8]],34.6,5],[[[2686.7,-452.7],[2689.9,-439.4],[2696.4,-441],[2697.1,-438.2],[2714.9,-442.5],[2713.7,-447.5],[2717.2,-448.4],[2713.8,-462.7],[2709.8,-461.7],[2709.1,-464.5],[2693.1,-460.6],[2693.8,-457.7],[2687.9,-456.3],[2688.5,-453.8]],34.6,5],[[[3554.1,-1446.5],[3560.2,-1438.7],[3602.4,-1452.6],[3662.1,-1469.1],[3658.7,-1495],[3680.4,-1508.4],[3684.7,-1499.5],[3694.7,-1503.4],[3697,-1469.6],[3741.1,-1469.4],[3743.1,-1486.1],[3731.7,-1487.9],[3735.2,-1536.8],[3691.8,-1546.2],[3649.6,-1539.2],[3611.3,-1522],[3587,-1503.7],[3574.8,-1490.5],[3570.7,-1474.6]],22.1,2],[[[1254,-234.6],[1257.3,-220.6],[1274.4,-224.6],[1271.1,-238.6]],100.8,4],[[[2645.8,-768.9],[2678.1,-728.8],[2701.1,-724.4],[2705.6,-748],[2692.7,-750.4],[2665.3,-784.6]],34.6,2],[[[4078.5,-897.8],[4094.4,-921.3],[4121.8,-902.8],[4129,-913.4],[4099.1,-933.6],[4093.3,-924.9],[4086.5,-929.5],[4069.3,-904.1]],34.6,4],[[[4224.7,-1339],[4237.5,-1306.2],[4251.5,-1311.7],[4238.7,-1344.5]],100.8,5],[[[866.3,-282.9],[895.6,-283.8],[894.9,-308.4],[911.2,-327.2],[910.3,-336.8],[876.7,-333.7],[875.3,-329.2],[865.3,-318.4]],34.6,1],[[[1267,-43],[1281.8,-44.6],[1283.9,-24.8],[1269.1,-23.2]],53.5,5],[[[2333.9,-524],[2355.8,-460.8],[2370.2,-465.9],[2348.3,-529]],34.6,4],[[[2134.9,-420.5],[2152.9,-409.6],[2159.8,-420.9],[2141.8,-431.8]],78.8,6],[[[2145.3,-678.1],[2151.2,-655.4],[2175.9,-661.9],[2169.9,-684.6]],78.8,2],[[[3183.8,-1017.1],[3180.9,-991.4],[3257.9,-982.9],[3260.9,-1008.6]],34.6,1],[[[2562.4,-507],[2570.4,-473.7],[2632.3,-488.8],[2624.3,-522.1]],15.8,1],[[[2648.4,-658.1],[2666.6,-660.4],[2664.1,-679.1],[2708.2,-667.1],[2711.8,-681.8],[2660.3,-694.1],[2645.8,-678.8]],34.6,5],[[[2204.9,-377.1],[2218.5,-315.2],[2225.5,-307.1],[2228.5,-306.1],[2261,-313.4],[2276.9,-316.9],[2268.3,-356.1],[2260.9,-389.7]],9.4,4],[[[-318.5,-424.8],[-306.1,-407.4],[-261.1,-439.5],[-273.5,-456.9],[-281.1,-451.4]],22.1,1],[[[2127.1,-742.2],[2129.9,-731],[2136.5,-703.9],[2139.1,-692.8],[2162.2,-698.5],[2159.7,-709.1],[2152.9,-736.9],[2150.2,-747.9]],53.5,3],[[[2136.5,-703.9],[2159.7,-709.1],[2152.9,-736.9],[2129.9,-731]],78.8,6],[[[3915.8,-1210.4],[3960.6,-1211.3],[3960.4,-1225.2],[3915.6,-1224.3]],78.8,6],[[[950.5,-323.8],[954.1,-283.3],[991.3,-286.8],[987.7,-327.2]],34.6,4],[[[2377.5,-836],[2397.8,-830.2],[2406.3,-859.5],[2421.5,-855.1],[2428.7,-880.1],[2350.2,-902.6],[2343.3,-878.8],[2386.3,-866.4]],34.6,5],[[[327.1,-171.9],[338.8,-159.7],[358.2,-178.3],[355,-181.6],[358.1,-184.7],[349.6,-193.6],[343.6,-187.9],[341.3,-190.4],[331.4,-180.9],[333.9,-178.3]],53.5,2],[[[6.8,-463.2],[17.9,-454.5],[66,-515.8],[54.8,-524.5]],53.5,4],[[[2125.4,-909.4],[2121.9,-894.5],[2133.6,-874.6],[2148.4,-871.7],[2152.2,-884.6],[2137,-906.3]],100.8,0],[[[4404,-1052.2],[4463.6,-1064.1],[4462.7,-1066.5],[4464.9,-1068.3],[4467,-1070.4],[4469.2,-1072.5],[4469.8,-1074.8],[4470.2,-1077.9],[4469.3,-1080.5],[4467.4,-1083.1],[4465.7,-1085.2],[4463.8,-1087.2],[4461.7,-1088.6],[4458.7,-1090.3],[4456,-1091.8],[4451.7,-1092.8],[4453.5,-1096.5],[4450.9,-1098.3],[4431.5,-1106.7],[4410.2,-1115],[4392.2,-1120.7],[4380,-1087.5],[4408.1,-1077.4],[4406,-1075.9],[4404.7,-1074.4],[4403.4,-1072.3],[4402.2,-1068.8],[4401.7,-1066.1]],15.8,3],[[[2329.9,-386.7],[2334.2,-373.7],[2327.2,-371.3],[2331.2,-359.4],[2338.1,-361.7],[2340.7,-353.9],[2354.3,-358.4],[2343.4,-391.3]],34.6,5],[[[2183.7,-593.6],[2190.8,-582.6],[2239.4,-614.2],[2232.2,-625.3]],53.5,0],[[[-98.9,-282.8],[-88,-273.4],[-67.7,-296.9],[-78.7,-306.3]],53.5,0],[[[-480.3,-678.1],[-442.1,-617.6],[-423.1,-629.6],[-461.3,-690.1]],15.8,6],[[[903.6,-156.6],[916.9,-144.1],[922.5,-144.2],[922.6,-141.6],[926.9,-137.7],[936.2,-138],[939.4,-142.2],[939.2,-147.5],[936.2,-150.4],[940.3,-154.7],[935.1,-208.4],[912.3,-206.1],[915,-177.6]],22.1,4],[[[1888.1,-574.6],[1889.7,-558.5],[1905.3,-560.2],[1903.5,-578.1],[1899.6,-577.7],[1897.8,-594.3],[1884,-592.9],[1885.9,-574.3]],78.8,2],[[[3262.5,-624.4],[3272.5,-590.6],[3269.7,-585.6],[3246.3,-579.9],[3248.7,-569.7],[3276,-576.3],[3284,-590.1],[3272.9,-627.5]],22.1,3],[[[-64.8,-668.7],[-34.3,-677.8],[-30.4,-661.7],[-74.3,-650.5],[-105,-702.7],[-91.4,-709.2],[-69.5,-668.8]],53.5,2],[[[1581.5,-1225.5],[1668.9,-1183.2],[1689.4,-1225.3],[1602,-1267.6]],53.5,1],[[[3353.2,-1223.4],[3358.3,-1199.5],[3389.8,-1206.2],[3384.7,-1230.2]],78.8,6],[[[2237.4,-654.6],[2250.2,-643.5],[2262.3,-657.4],[2249.5,-668.5]],100.8,1],[[[1200.1,-365.4],[1201.4,-344.9],[1257.2,-348.5],[1255.5,-376],[1206.6,-372.8]],34.6,1],[[[-452.5,-1088.7],[-457.9,-1100.1],[-366.4,-1144.2],[-361.2,-1132.3]],53.5,6],[[[745.8,-423.3],[747,-402.3],[747.9,-387.8],[749.1,-368.9],[753.5,-364.5],[757.6,-362.2],[772.2,-363.1],[844.4,-367.8],[840.6,-429.4],[824.1,-428.3],[786.1,-425.9]],15.8,4],[[[422.6,-437.5],[440.9,-422.9],[451.3,-436.1],[458.7,-433.5],[476.1,-482.5],[442.8,-494.3]],34.6,5],[[[998.5,-390.7],[1000.1,-380.8],[1016.4,-384.1],[1024,-408.6],[978.7,-426.2],[973,-412],[1009.4,-401.9],[1008.9,-393.7]],53.5,0],[[[792.7,-179.9],[796.4,-140.3],[817.8,-142.4],[814,-182]],34.6,3],[[[4333.5,-1352.1],[4361,-1329.2],[4368.7,-1338.5],[4341.3,-1361.4]],100.8,0],[[[2263.9,-860.8],[2276,-857.2],[2288.2,-897],[2276.1,-900.7]],100.8,6],[[[-408.3,-856.9],[-389.1,-825.6],[-354.4,-847],[-361.6,-858.8],[-293,-901.1],[-302.4,-916.4],[-381.8,-867.5],[-384.4,-871.7],[-386.8,-870.2]],22.1,0],[[[4264.3,-807.1],[4268.2,-791.4],[4313.4,-802.8],[4302.1,-848.3],[4288.9,-845],[4296.3,-815.1]],15.8,3],[[[4105.1,-1123.6],[4115.1,-1113.3],[4128.9,-1097],[4144.5,-1074.8],[4151,-1065.7],[4163.5,-1071.8],[4153.3,-1088.6],[4142.6,-1103.4],[4125.9,-1122.7],[4113.4,-1133.7]],34.6,0],[[[991.9,-228],[993.5,-217.1],[1017.2,-206],[1027.9,-211.3],[1024.6,-242.5],[1012,-244.8]],34.6,3],[[[2134.9,-326.4],[2130.3,-322.8],[2127.2,-317.9],[2125.8,-312.2],[2126.3,-306.3],[2128.7,-300.9],[2132.8,-296.6],[2138.1,-293.8],[2144,-293],[2149.8,-294.1],[2155,-297.1],[2158.9,-301.7],[2161,-307.1],[2161.3,-312.9],[2159.7,-318.5],[2156.4,-323.3],[2151.7,-326.8],[2146.2,-328.5],[2140.4,-328.4]],22.1,4],[[[3534.5,-1178.8],[3536.7,-1166.7],[3582.6,-1175.3],[3580.3,-1187.4]],78.8,2],[[[1396.9,-387],[1407.3,-382.3],[1421.9,-414.4],[1389.1,-427.7],[1384.5,-417.9],[1399.8,-408.8]],53.5,0],[[[3393.1,-648.8],[3397.5,-634.2],[3442.5,-649.1],[3437.9,-664.1]],22.1,1],[[[2035.3,-489.5],[2041.4,-460.1],[2058.1,-463.7],[2052,-493]],53.5,5],[[[689.9,20.9],[595.4,28.2],[595.9,24],[580.6,23.8],[578.3,.4],[687.6,-5.9]],9.4,6],[[[-338.2,-1110.1],[-354.4,-1143.2],[-275.9,-1182],[-269.5,-1169],[-330.9,-1138.8],[-327.4,-1131.9],[-321,-1118.7]],53.5,2],[[[-151,-228.7],[-135.5,-214.2],[-103.7,-248.1],[-119.1,-262.6]],22.1,3],[[[-441.9,-906.1],[-464.2,-895.9],[-494.9,-969],[-472.7,-979.2]],22.8,2],[[[797.9,-56.3],[800,-15.1],[822.9,-16.4],[820.8,-57.6]],22.1,3],[[[317.3,-591.8],[390.9,-564.4],[398.3,-584.1],[412.9,-622.9],[366.2,-640.3],[353.7,-645],[335.7,-651.7],[325.1,-655.7],[311.2,-618.7],[325.4,-613.4]],22.1,0],[[[2489.3,-410.8],[2506.2,-415.9],[2537.8,-425.6],[2533.1,-441.3],[2484.6,-426.7]],22.1,5],[[[-412.6,-719.1],[-463.4,-825.3],[-452.8,-830.4],[-402,-724.3]],22.1,3],[[[2545.7,-532.6],[2587.6,-538.5],[2585.7,-552.8],[2543.8,-546.9]],34.6,5],[[[1807.3,-287.4],[1810.5,-272.3],[1831,-276.9],[1827.7,-291.9]],53.5,4],[[[4343.9,-1374],[4393.9,-1332.6],[4404.7,-1345.7],[4410.9,-1340.6],[4417.7,-1348.8],[4414.3,-1351.7],[4416.2,-1374.5],[4370.8,-1378.1],[4367.6,-1370.7],[4351.9,-1383.7]],34.6,5],[[[4133,-1175.3],[4165.2,-1148.2],[4186.7,-1124.8],[4205.6,-1100.8],[4223,-1111.7],[4212.6,-1125.6],[4199.2,-1142.7],[4179.8,-1161.8],[4159.2,-1180.8],[4147,-1191.2]],22.1,2],[[[-1003.3,-2378],[-1008.2,-2390.7],[-952.8,-2412.4],[-947.8,-2399.7]],53.5,0],[[[-498.9,-758.9],[-489.1,-737.4],[-450.8,-756.6],[-459.9,-778.4]],22.1,3],[[[1510.7,-236.9],[1514.5,-224.4],[1567.4,-240.6],[1563.6,-253.1]],34.6,5],[[[2461.4,-631.2],[2478.2,-603.8],[2516,-627],[2508.1,-640],[2486.4,-626.6],[2473.1,-634.6]],34.6,0],[[[-34.9,-297.2],[-28.8,-283.2],[-16.1,-274.2],[-.8,-273.2],[10,-279.6],[17.8,-289.5],[18.2,-298.2],[17.3,-304.5],[5,-319.2],[-6,-305.3],[-12.5,-310.5],[-22.8,-312.4],[-31.7,-307.7]],22.1,1],[[[1180.4,-41.4],[1181.2,-32.1],[1177.8,-31.8],[1180.3,-3.2],[1193.8,-4.4],[1201.7,-16.8],[1199.4,-43.2]],22.1,1],[[[453.7,-51.1],[439,-59.3],[447.1,-73.9],[461.8,-65.7]],53.5,6],[[[-156.4,-270.7],[-136,-251.5],[-124.2,-264.2],[-144.4,-283.5]],34.6,3],[[[3863,-1072],[3875.6,-1064.2],[3915,-1127.5],[3902.3,-1135.4]],34.6,5],[[[4192.3,-1004.7],[4194.3,-992.9],[4222.8,-997.9],[4220.8,-1009.6]],53.5,1],[[[1074,-179.1],[1078.3,-175.2],[1087.8,-175.9],[1091,-181.9],[1118.1,-184],[1117.3,-196],[1122.4,-196.4],[1117.9,-257.7],[1092.6,-255.8],[1093.5,-244],[1088.5,-243.6],[1091,-209.8],[1095.7,-210.2],[1096.7,-196.6],[1089.2,-196],[1083.9,-202.5],[1076.7,-201.7],[1072.2,-196.6]],15.8,2],[[[1407.9,-93.8],[1412.5,-65.1],[1435.5,-68.8],[1434.6,-74.5],[1462.2,-79],[1460.6,-88.8],[1423.2,-82.7],[1421,-96]],22.1,5],[[[1123,-583.6],[1149.2,-577.2],[1144.7,-559],[1158.1,-555.8],[1153.4,-536.7],[1167,-533.4],[1172.5,-555.6],[1161.5,-558.3],[1165.6,-575.2],[1157.6,-577.1],[1160.2,-588],[1126.2,-596.3]],53.5,5],[[[3499.1,-575.5],[3494.4,-593],[3534.1,-603.9],[3538.9,-586.4]],15.8,0],[[[3379.8,-628.8],[3339.5,-615.3],[3335,-630.2],[3375.6,-642.8]],22.1,4],[[[790.4,5.9],[791.1,21.8],[795.9,27.3],[824.1,25.9],[823.1,4.3]],22.1,2],[[[2357.4,-649.6],[2374.2,-634.9],[2383.7,-645.7],[2366.9,-660.5]],78.8,0],[[[1455.8,-137.9],[1468.4,-79.3],[1482.8,-82.4],[1470.3,-141.1]],22.1,1],[[[1941.9,-727.8],[1938.1,-714],[1974.7,-704.1],[1978.4,-718]],78.8,3],[[[3480.2,-900.4],[3481.1,-885.1],[3503.6,-886.5],[3504.5,-870.3],[3522.7,-871.4],[3520.8,-903]],30,2],[[[3136.4,-808],[3190.3,-819.5],[3184.1,-848.2],[3129.9,-836.7]],22.1,3],[[[-37.4,-869.2],[-51.8,-857.9],[-47.1,-852.6],[-53.9,-847.5],[-52.5,-846.2],[-62.6,-838],[-60.6,-835.6],[-69.6,-827.5],[-61.8,-818.7],[-54,-825.6],[-56.2,-827.9],[-38.2,-841.5],[-44.1,-848.9],[-29.6,-861.1],[-34.4,-867.4]],100.8,5],[[[3390.6,-1148.2],[3395.7,-1121.6],[3407.9,-1124.1],[3402.8,-1150.6]],100.8,3],[[[787.6,-246.2],[791.3,-206.7],[812.6,-208.8],[808.9,-248.3]],34.6,0],[[[3820.3,-925.3],[3834,-928.8],[3828.3,-951.8],[3814.6,-948.3]],53.5,1],[[[3051.2,-824.4],[3063.7,-793.1],[3076.7,-798.3],[3068.3,-819.3],[3093.4,-829.4],[3103.7,-803.7],[3091.2,-798.7],[3097.8,-782.2],[3112.2,-788.1],[3108.5,-797.4],[3117.5,-801],[3100.3,-844.2]],22.1,4],[[[3320.8,-1396.8],[3344.1,-1384.2],[3404.1,-1379.3],[3434.8,-1433.6],[3358.1,-1469.9]],22.1,6],[[[1222.3,-75.3],[1225.9,-40.5],[1237.6,-41.8],[1237,-47.5],[1253,-49.2],[1254.1,-38.1],[1265.5,-39.4],[1263.1,-62.7],[1250.9,-61.4],[1251.3,-57.9],[1234.2,-56.1],[1232.1,-76.3]],22.1,6],[[[-128.1,-178.8],[-115.8,-162.9],[-97.6,-170.9],[-84.8,-170.2],[-70.2,-164.7],[-58.7,-180.8],[-83.4,-191.8],[-105.3,-191]],15.8,6],[[[3662.8,-879.9],[3668.8,-860.8],[3722.1,-877.7],[3716.1,-896.7]],22.1,1],[[[3179.8,-667.4],[3182.4,-652.4],[3235.9,-661.9],[3233.2,-677]],22.1,3],[[[1810.4,-419.4],[1819.9,-413.1],[1816.6,-407],[1831,-399.3],[1833.7,-405.3],[1848.9,-399.3],[1863.6,-399.7],[1865.4,-408.7],[1832,-421],[1814.8,-429.1]],34.6,6],[[[928.2,89.9],[929.4,68.2],[951.3,69.4],[950,91.1]],22.1,0],[[[1109.6,-601.8],[1134.6,-595.7],[1143.7,-632.6],[1134.8,-634.7],[1137.5,-645.6],[1121.3,-649.6]],53.5,3],[[[-899,-1827.6],[-902.7,-1837.7],[-850.2,-1857],[-846.6,-1846.9]],34.6,3],[[[1638.7,-325.4],[1676.2,-312],[1678.3,-304.3],[1651,-297.1],[1654.1,-285],[1675.4,-290.6],[1678.2,-279.7],[1695.2,-284.2],[1689.1,-307.9],[1683.4,-306.4],[1682.1,-311.6],[1685.9,-322.2],[1643,-337.4]],22.1,1],[[[1066.1,-410.6],[1072.5,-409.2],[1069.2,-394.8],[1091.4,-389.8],[1108.1,-391.5],[1131,-394.1],[1126.4,-436.8],[1103.5,-434.2],[1101.1,-434.7],[1091.1,-436.8],[1089.3,-434.3],[1070.9,-431.8]],22.1,6],[[[3994.8,-836.8],[3997.3,-824],[4045.4,-833.5],[4050.4,-838.9],[4048.7,-847.5]],22.1,2],[[[905.7,-271.4],[910.7,-211.5],[936.6,-213.7],[931.6,-273.7]],22.1,1],[[[1053.5,-348.4],[1062.7,-359.9],[1092.8,-364.3],[1094.2,-353.9],[1071.8,-350.6],[1064.4,-341.7],[1069.9,-290.9],[1059.8,-289.8]],34.6,6],[[[4425.2,-1288.5],[4435,-1275.5],[4468.2,-1300.6],[4458.5,-1313.6]],53.5,4],[[[1375.6,-261],[1388.4,-261],[1388.6,-291.5],[1375.8,-291.5]],53.5,6],[[[168.2,-309.3],[267.1,-280.4],[279.4,-287.7],[291.9,-320.7],[261,-339.6],[263.3,-342.7],[233.8,-359.9],[225.4,-346.8],[253.5,-329.8],[241.1,-297.2],[171.8,-319.6]],15.8,6],[[[1652.2,-184.8],[1661.8,-158.8],[1675.4,-163.8],[1665.7,-189.8]],34.6,0],[[[1331.7,-403.8],[1354.4,-396.5],[1380.5,-476],[1345.6,-487.3],[1334.3,-452.8],[1346.5,-448.8]],22.1,5],[[[3178.1,-562.9],[3181.5,-550.1],[3217.5,-559.7],[3214.2,-572.5]],22.1,3],[[[-142.4,-1187.8],[-132.3,-1166.6],[-84.6,-1189.4],[-72.8,-1164.3],[-104.9,-1149.1],[-107,-1146.3],[-92,-1118.9],[-49.5,-1142.4],[-34.4,-1158.2],[-51.6,-1194.7],[-55.5,-1203.3],[-65.6,-1224.5],[-84.3,-1215.6]],34.6,1],[[[3546.4,-1814.1],[3565.7,-1788.7],[3616.9,-1823.6],[3607.4,-1837.3],[3585.4,-1824.2],[3577.9,-1835.5]],78.8,6],[[[142.3,-153.4],[175.4,-142.8],[180.1,-157.2],[147,-167.9]],34.6,1],[[[-318.5,-424.8],[-331.2,-444.5],[-294.3,-470.3],[-281.1,-451.4]],15.8,5],[[[1298.6,-302.1],[1305.5,-260.9],[1314.9,-262.5],[1308,-303.7]],53.5,1],[[[1374.7,-168],[1377.5,-156.6],[1405.7,-163.7],[1409.8,-147.2],[1448.7,-156.9],[1443.8,-176.8],[1438.7,-175.5],[1437.6,-179.8],[1458.3,-185],[1456.5,-192.4],[1435.5,-187.2],[1436.5,-183.4]],15.8,2],[[[3307.1,-929.2],[3373.3,-920.7],[3376.6,-945.5],[3310.4,-954]],22.1,5],[[[2057.1,-502.9],[2065.3,-465.5],[2083.6,-469.6],[2075.4,-507]],34.6,0],[[[3534.7,-861.7],[3535.6,-846.1],[3577,-848.9],[3576,-864.5]],30,3],[[[1423.6,-585.5],[1452.8,-581.3],[1454.5,-592.4],[1425.3,-596.6]],100.8,1],[[[-202.7,-355.5],[-158.2,-312],[-149.1,-321.4],[-193.6,-364.9]],22.1,4],[[[3075.6,-720.6],[3111.8,-732],[3123.8,-693.8],[3087.6,-682.3]],15.8,1],[[[770.8,-385.1],[826.6,-388.8],[824.1,-428.3],[840.6,-429.4],[844.4,-367.8],[772.2,-363.1]],22.1,0],[[[2772,-650.6],[2779,-622.9],[2796.1,-627.3],[2789.1,-655]],34.6,6],[[[3219.6,-822.3],[3224.8,-828.2],[3234.6,-833.2],[3244.6,-836.1],[3257.9,-836.9],[3267.4,-835.1],[3275.9,-831.3],[3274.4,-850.3],[3264.7,-855.1],[3254.1,-856.4],[3245.5,-856.4],[3230.6,-852.2],[3218.5,-846.4],[3212.6,-841.7],[3205.4,-833.8]],22.1,2],[[[2236.9,-534.4],[2240.3,-518.3],[2279.2,-526.5],[2275.8,-542.6]],34.6,6],[[[1321.9,-137],[1324.3,-124.9],[1377.3,-135.7],[1374.9,-147.3],[1366.3,-145.6],[1365.1,-151.5],[1330.2,-144.4],[1331.3,-138.9]],22.1,1],[[[3175.9,-758.1],[3182.2,-728.3],[3237.4,-736.5],[3235,-748.8],[3213.7,-764.5]],15.8,2],[[[3735.2,-1164.4],[3747.1,-1154.6],[3760.6,-1170.9],[3748.8,-1180.8]],78.8,0],[[[2318.5,-825.7],[2407,-800.9],[2413.1,-822.7],[2356.8,-838.5],[2363.5,-862.1],[2331.4,-871.1]],22.1,1],[[[2561.7,-601.6],[2565.9,-569.6],[2581.7,-571.7],[2577.4,-603.8]],34.6,0],[[[906,-277.2],[930.3,-279.1],[927.6,-315.9],[914.7,-314.9],[915,-310.5],[907.8,-309.9],[903.9,-305.5]],34.6,3],[[[1264.8,-453.6],[1316.8,-435.6],[1324.1,-455.4],[1342.6,-507.2],[1323.1,-514.1],[1301.1,-519.9],[1288.7,-523.3]],15.8,1],[[[94.1,-92.6],[105.5,-89.9],[110.9,-112.3],[134.5,-106.6],[137.7,-119.9],[102.7,-128.2]],22.1,1],[[[1542.5,-276.1],[1550.3,-251.8],[1561.4,-255.4],[1553.6,-279.7]],53.5,2],[[[1788.4,-301.1],[1792.6,-283],[1805.5,-286.1],[1801.3,-304.2]],53.5,1],[[[1196.3,-459.9],[1197.7,-428.6],[1214.9,-429.5],[1213.7,-455.2],[1220.6,-480.5],[1230.4,-494.2],[1217.9,-502.5],[1206.9,-488.5]],34.6,0],[[[1169,-119.9],[1169.8,-108.3],[1174.1,-108.6],[1173.9,-111.2],[1179.5,-111.7],[1182,-78],[1196.9,-79.1],[1194.1,-117.9],[1184.8,-117.1],[1184,-128.3],[1172.3,-127.4],[1172.8,-120.2]],22.1,6],[[[3721.6,-889.6],[3725.2,-878.7],[3749.4,-886.7],[3762.5,-891],[3758.9,-902]],34.6,4],[[[1142,-436.3],[1146.3,-397.2],[1173,-400.3],[1168.6,-439.4]],34.6,4],[[[184.8,-156.4],[185.1,-146.8],[188.5,-146.9],[188.9,-136.2],[208.2,-136.9],[207.8,-149.7],[212.1,-149.8],[211.8,-157.4]],34.6,6],[[[459.8,26],[446.7,15.5],[457.1,2.4],[470.2,12.9]],34.6,5],[[[2465.9,-704.9],[2532.3,-684.5],[2542,-715.5],[2526.8,-720.2],[2522.4,-706.3],[2479.8,-719.4],[2482.5,-728],[2473.9,-730.7]],22.1,1],[[[2517.3,-837.1],[2574.1,-820.1],[2579.2,-836.9],[2557,-843.5],[2558.1,-847.3],[2540.9,-852.5],[2520.6,-847.8]],34.6,4],[[[1140.2,-156.8],[1149.9,-156.6],[1149.7,-144.8],[1166.2,-144.7],[1166.3,-155.8],[1188.5,-155.6],[1188.7,-167],[1178.3,-167.1],[1168.3,-167.2],[1168.4,-172.5],[1168.4,-177.3],[1150.8,-177.5],[1150.7,-168.2],[1140.5,-168.3]],22.1,3],[[[250.3,-16.1],[256.6,-.5],[272.1,-6.8],[265.8,-22.4]],34.6,3],[[[962.1,-181.3],[983.4,-183.5],[978.4,-234.8],[957.2,-232.7]],22.1,3],[[[3148.8,-1099.4],[3150.7,-1079.9],[3219.3,-1086.8],[3221.8,-1046.2],[3229,-1046.5],[3275.9,-1048],[3285.5,-1048.2],[3284.5,-1068.9],[3246.8,-1068.7],[3244.6,-1109.1]],15.8,2],[[[2622.7,-1205.7],[2636.9,-1205.6],[2637.3,-1237],[2645.9,-1236.9],[2646.1,-1252.6],[2628.2,-1252.7],[2628,-1238],[2623,-1238.1]],78.8,0],[[[1193.9,-577.2],[1225.9,-563],[1231,-574.4],[1199,-588.6]],78.8,4],[[[2955.9,-991.1],[2972.5,-991],[2972.6,-1012],[2956,-1012.1]],78.8,4],[[[3022.3,-840.1],[3028.5,-823.9],[3047.3,-831.2],[3041.2,-847.3]],53.5,6],[[[2558.5,-704.5],[2575.6,-699],[2595.3,-679.2],[2603.6,-629.6],[2622.7,-632.3],[2613.9,-685.3],[2585.6,-715.1],[2562.4,-722.5]],15.8,2],[[[3974.2,-885],[3981.2,-843.8],[3996.4,-846.4],[3989.4,-887.6]],22.1,4],[[[3872.7,-812.7],[3875.4,-798.4],[3893.5,-801.8],[3890.8,-816.1]],34.6,6],[[[-81,-202.3],[-55.6,-183.2],[-33.4,-213],[-57.7,-231.6]],15.8,5],[[[4173.6,-1073],[4177.1,-1061.2],[4200.1,-1067.7],[4211.3,-1027.7],[4239.3,-1035.5],[4229.2,-1070],[4225.7,-1068.9],[4220.5,-1086.9]],15.8,5],[[[1786.7,-886],[1800.1,-882.2],[1809,-913.5],[1795.7,-917.3]],100.8,1],[[[-437.4,-668.8],[-428.7,-651.6],[-399.4,-666.4],[-408,-683.6],[-426.7,-674.2],[-433.4,-670.8]],22.1,5],[[[-440,-611.5],[-418,-576.1],[-401.9,-586.1],[-423.9,-621.6]],15.8,2],[[[2887.1,-884.8],[2937.8,-872.4],[2941.7,-888],[2891,-900.5]],34.6,6],[[[3963.3,-1516.4],[3986,-1519.9],[3978.6,-1569.4],[3955.8,-1565.9]],53.5,0],[[[4257.8,-831.5],[4250.5,-858.9],[4282.5,-867.5],[4279.2,-879.8],[4244.3,-870.4],[4247,-860.4],[4239.1,-858.2],[4247,-828.5]],15.8,0],[[[3368.1,-1143.9],[3373.3,-1117.4],[3385.5,-1119.8],[3380.3,-1146.3]],78.8,1],[[[3430,-1123.4],[3437.3,-1086],[3451,-1088.8],[3443.7,-1126.1]],53.5,6],[[[1142.2,-734.9],[1154.1,-719.1],[1232.5,-680.6],[1229.6,-674.7],[1249.6,-664.9],[1260.1,-685.9],[1277.6,-721.4],[1249.7,-735.1],[1243.4,-736.4],[1240.9,-736.9],[1216.6,-756.8],[1205.7,-743.6],[1195.3,-752.2],[1197.6,-764],[1179,-767.7],[1176.3,-754.3],[1173.4,-752.2],[1168.5,-748.7],[1150.6,-755.9],[1143.5,-738.9]],15.8,1],[[[853.2,-76],[854.8,-56.6],[909.3,-61.3],[907.7,-80.7],[899.2,-80]],15.8,1],[[[2417.2,-795.4],[2477.8,-775.2],[2482.6,-789.4],[2421.9,-809.6]],34.6,6],[[[438.3,-192.6],[427,-205.1],[446.9,-223.2],[450,-219.7],[453.2,-222.7],[461.6,-213.6],[455.5,-208],[457.8,-205.5],[447.7,-196.3],[445.2,-198.9]],34.6,6],[[[1130,-116.6],[1134.2,-85.6],[1155,-88.4],[1150.8,-119.5]],22.1,4],[[[1167.7,-270.6],[1172.9,-224.4],[1159.8,-222.9],[1161.3,-209.7],[1188.7,-212.9],[1182.1,-272.2]],22.1,0],[[[-235.7,-672],[-244.3,-684.2],[-200.9,-715],[-220.3,-742.6],[-202.4,-755.3],[-174.3,-715.6]],22.1,5],[[[-443.1,-1312.5],[-423.7,-1270],[-404.9,-1278.7],[-424.3,-1321.2]],53.5,1],[[[3535.5,-906.1],[3536.5,-890.6],[3574.2,-893.3],[3573.1,-908.8]],30,6],[[[-19.8,-709.5],[-.3,-702.2],[12.6,-728.9],[3.1,-735.1],[7.7,-746.5],[-1.3,-751.3],[-4.3,-743.4],[-8.6,-745.1]],53.5,2],[[[3481,-942.4],[3481.5,-927.6],[3528.1,-929.5],[3527.6,-944.3]],30,1],[[[3925.6,-1101.3],[3937.3,-1093.8],[3961.1,-1130.6],[3943.5,-1142],[3935.4,-1129.3],[3941.3,-1125.5]],34.6,0],[[[-204.7,-260.8],[-196.8,-250.9],[-169,-273.2],[-176.9,-283.1]],22.1,1],[[[3752,-978.3],[3766.1,-968.8],[3770,-974.5],[3764.2,-978.4],[3788.5,-1014.6],[3795.4,-1009.9],[3802.7,-1020.8],[3798.8,-1023.5],[3828.5,-1067.6],[3801.8,-1085.5],[3793.7,-1073.6],[3809.1,-1063.3],[3778,-1018.4],[3769.6,-1005]],15.8,3],[[[3241.6,-1237.5],[3247.8,-1195.8],[3269.7,-1199.1],[3265.3,-1228.6],[3305.4,-1234.7],[3303.5,-1247]],34.6,2],[[[2234.5,-772.9],[2245.8,-768.9],[2258.5,-805.1],[2202.2,-824.6],[2197.6,-811.3],[2242.4,-795.7]],34.6,5],[[[821.7,-502.8],[837.5,-503.3],[836.3,-544.2],[820.5,-543.7]],53.5,0],[[[-400.2,-677.4],[-410.7,-699.1],[-414,-697.5],[-420.8,-711.6],[-402.9,-720.2],[-385.7,-684.4]],22.1,5],[[[1434.7,-527],[1444.1,-514],[1440.5,-491.1],[1454.3,-489.8],[1467.1,-493.6],[1480.2,-502.1],[1490.1,-515.3],[1494.5,-530.7],[1470.6,-533.5],[1461.2,-546.7]],22.1,2],[[[1327.4,-528.3],[1271.1,-553.6],[1287.2,-589.3],[1343.5,-564]],22.1,5],[[[-538.1,-863.2],[-517.1,-815.2],[-498.9,-823.2],[-520,-871.3]],15.8,1],[[[2926.8,-663.9],[2980.4,-676.3],[2975.2,-699.1],[2921.6,-686.6]],15.8,0],[[[3532.7,-1499.7],[3518.9,-1481.9],[3540.8,-1464.8],[3554.6,-1482.6]],78.8,2],[[[1337.2,-238.4],[1339.2,-223.7],[1355.4,-226],[1353.4,-240.6]],53.5,5],[[[2083.4,-574.1],[2086.2,-561.3],[2124.9,-571.9],[2120.5,-592.2],[2113.7,-627],[2112.9,-630.7],[2074.6,-624.6],[2081.3,-580.3],[2109.3,-585.9],[2109.5,-580.7]],15.8,3],[[[540.6,-20.7],[525.9,-28.9],[534,-43.4],[548.7,-35.2]],34.6,2],[[[205.3,-241.5],[238.5,-230.9],[243.1,-245.3],[210,-256]],34.6,5],[[[807.2,-275.4],[843.7,-276.6],[842.3,-316.9],[825,-332.8],[788.9,-327.5],[790.1,-313.7],[803.5,-315]],15.8,1],[[[126.9,-31.3],[158.5,-24.4],[159.8,-30.3],[163.6,-29.4],[166.4,-41.9],[161.5,-43],[162.5,-47.1],[135.2,-53.2],[134.4,-49.5],[131.1,-50.2]],15.8,6],[[[2149.2,-627.1],[2155.1,-602.4],[2169.1,-605.4],[2163.6,-627.2],[2168.6,-632.6],[2183.3,-623.1],[2191.2,-635.6],[2175.7,-644.5],[2173.2,-645.8],[2163.2,-634.9]],34.6,5],[[[4177.1,-1061.2],[4169.5,-1059.1],[4170,-1057.1],[4165.4,-1055.8],[4176,-1017.7],[4211.3,-1027.7],[4200.1,-1067.7]],15.8,4],[[[2726.8,-797.3],[2733.4,-785],[2749.1,-793.5],[2743.1,-804.6],[2751.5,-809.1],[2745.3,-820.7],[2754.1,-825.5],[2748,-836.7],[2733.7,-829],[2739.1,-819],[2728.5,-813.2],[2734.8,-801.7]],34.6,6],[[[2226.7,-847.5],[2292.4,-828.2],[2297.3,-844.8],[2231.7,-864.1]],34.6,1],[[[1231.6,-92.6],[1235.2,-61.4],[1263.2,-64.8],[1259.6,-96]],15.8,6],[[[1097.9,-140.8],[1116.2,-141.6],[1115.4,-161.6],[1097.1,-160.8]],34.6,0],[[[2964,-1037.5],[2979.2,-1037.2],[2980.2,-1076.1],[2965.1,-1076.4]],53.5,0],[[[3819.9,-1209.8],[3902.8,-1213.1],[3902.4,-1223.8],[3819.5,-1220.5]],34.6,4],[[[3643.6,-1019.6],[3644.1,-1004.8],[3690.8,-1006.7],[3690.2,-1021.5]],30,4],[[[1459.4,-372.1],[1495.2,-380.5],[1495.1,-387.2],[1461,-399.5],[1455.4,-388.2]],34.6,6],[[[2285.8,-713.1],[2304.8,-696.2],[2315.5,-708.2],[2296.4,-725.1]],53.5,4],[[[1377.3,-202.3],[1381,-188.8],[1407.4,-196],[1403.8,-209.5]],34.6,4],[[[3414.1,-1505.2],[3448.6,-1483.4],[3457.1,-1496.8],[3422.6,-1518.6]],78.8,5],[[[2564,-649.6],[2566.2,-636.9],[2600.5,-642.9],[2598.3,-655.7]],34.6,4],[[[1866.7,-708],[1879.5,-705.4],[1885.4,-733.9],[1857.3,-739.7],[1854.3,-725.3],[1869.6,-722.1]],53.5,5],[[[1488.3,-122.9],[1499.9,-118.6],[1510.5,-147.1],[1505,-149.1],[1509.9,-162],[1497.7,-166.5],[1492,-151.4],[1498.1,-149.2]],22.1,5],[[[3482,-974.2],[3482.5,-959.4],[3529.1,-961.3],[3528.6,-976.1]],30,4],[[[2375.4,-508.6],[2381.2,-500.9],[2389.1,-506.8],[2393.3,-501.3],[2402.9,-508.6],[2398.5,-514.4],[2405.9,-520],[2400.3,-527.4]],34.6,3],[[[2333.7,-940.8],[2359.4,-931.3],[2364.5,-945.2],[2338.7,-954.6]],78.8,5],[[[2438.3,-634.2],[2455.8,-629.9],[2470.9,-690.5],[2453.4,-694.8]],22.1,4],[[[3267.2,-916.6],[3287,-913.7],[3295.1,-968.9],[3277.2,-971.5],[3275.5,-959.8],[3263.3,-961.5],[3261.3,-948.3],[3271.7,-946.8]],22.1,6],[[[2352.9,-1290.8],[2354.7,-1282.1],[2362.8,-1283.8],[2369.2,-1253],[2387,-1256.8],[2378.9,-1296.2]],78.8,4],[[[2647.8,-655.1],[2655.7,-605],[2671,-607.5],[2663.1,-657.6]],22.1,6],[[[1108.6,-305.1],[1110.5,-288.6],[1144.3,-292.6],[1142.4,-309.1]],34.6,2],[[[517.6,-319.7],[529.4,-307.5],[558.9,-336.1],[547.2,-348.2]],34.6,0],[[[2025.4,-1202.5],[2058.5,-1193.6],[2087.4,-1210.3],[2091,-1219.1],[2083.1,-1222.4],[2054.9,-1206.9],[2028.5,-1214]],78.8,1],[[[233.5,-78.4],[249,-71.7],[255.7,-87],[240.2,-93.7]],34.6,2],[[[960.6,-603],[975.1,-598.8],[982.3,-624],[967.9,-628.1]],78.8,3],[[[-320.2,-512.8],[-344.4,-552.9],[-328.1,-562.7],[-304,-522.6]],15.8,6],[[[-994,-2355.3],[-998.9,-2368],[-943.4,-2389.7],[-938.5,-2377]],34.6,6],[[[1494.1,-173.3],[1504.3,-169.4],[1509.1,-182.2],[1505.5,-183.6],[1510.7,-197.4],[1500.2,-201.3],[1494.6,-186.4],[1498.5,-185]],34.6,3],[[[-958.8,-2260.1],[-963.8,-2272.8],[-908.3,-2294.5],[-903.4,-2281.8]],34.6,1],[[[1833.2,-692.1],[1846,-690.6],[1851.1,-735.3],[1838.3,-736.7]],53.5,6],[[[1711,-719.8],[1724.1,-716.3],[1737.2,-764.7],[1724.1,-768.2]],53.5,0],[[[2318.8,-640.6],[2328.8,-631.7],[2359,-666.1],[2348.9,-674.9]],34.6,6],[[[1788.9,-252.1],[1793.5,-234.7],[1808.4,-238.6],[1803.9,-256]],34.6,0],[[[3493.8,-844.3],[3522.8,-845.7],[3522.2,-861],[3493.1,-859.6]],30,0],[[[3645.2,-1048.5],[3645.8,-1033.6],[3692.4,-1035.5],[3691.9,-1050.4]],30,3],[[[1966.6,-582.7],[1974.6,-576.3],[1997.2,-604.4],[1989.2,-610.8]],53.5,5],[[[4058.8,-1313.3],[4084.1,-1294.7],[4102.3,-1319.4],[4076.9,-1338]],34.6,1],[[[2393.6,-585.8],[2396.7,-579],[2404.1,-574.6],[2412.6,-576.5],[2419.3,-588.5],[2417.2,-595],[2408.8,-599.2],[2400.4,-598]],34.6,1],[[[3008,-857.8],[3019.9,-854.7],[3032.1,-901.1],[3020.2,-904.2]],34.6,5],[[[3998.1,-884.8],[4000.7,-871.6],[4028.9,-877.4],[4033.5,-854.4],[4046.5,-857.1],[4041.6,-881.3],[4027.9,-890.9]],15.8,6],[[[143.9,-376.2],[155.1,-366.6],[159.8,-372.2],[173.3,-360.6],[183.2,-372.2],[169.3,-384],[172.4,-387.7],[161.6,-396.9]],34.6,6],[[[3479.8,-1003.2],[3480.4,-988.3],[3527,-990.2],[3526.5,-1005.1]],30,6],[[[-293,-901.1],[-289.5,-894.4],[-258.4,-914.1],[-284.9,-965],[-290.2,-966.5],[-310.7,-930.4],[-302.4,-916.4]],22.1,6],[[[1562.2,-202],[1577.8,-159.3],[1591.8,-164.5],[1584.7,-183.9],[1581.8,-182.8],[1578.4,-191.8],[1574.6,-193.4],[1570.4,-205]],22.1,5],[[[2541.2,-647.6],[2550,-645.4],[2562.7,-696.1],[2553.9,-698.3]],34.6,4],[[[-366.5,-827.1],[-359,-815.6],[-349.1,-822],[-350.8,-824.5],[-250.4,-888.8],[-255.8,-897.5]],22.1,2],[[[2879.6,-1299.6],[2892.3,-1292.9],[2904.6,-1315.9],[2891.9,-1322.6]],100.8,6],[[[1804.3,-384.5],[1805.6,-371.2],[1837.1,-374.5],[1835.8,-387.7]],34.6,3],[[[1926.5,-536],[1929.6,-517.5],[1947.1,-520.5],[1948.4,-512.8],[1957.6,-514.4],[1953.2,-540.6]],34.6,5],[[[1299.7,-956.4],[1326.3,-937.2],[1338.2,-953.7],[1322,-965.4],[1341.4,-992.3],[1345.4,-989.4],[1351.4,-997.7],[1331.9,-1011.8],[1326,-1003.7],[1331.2,-1e3]],53.5,6],[[[4505.2,-1208],[4508.9,-1185.8],[4520.8,-1187.9],[4517.1,-1210.1]],53.5,1],[[[1226,-37.4],[1227.7,-19],[1267.5,-22.9],[1266.2,-37.6],[1238.6,-34.9],[1238.2,-38.6]],15.8,0],[[[787.9,-642.8],[812.1,-619.2],[812.1,-562.9],[837.5,-563],[837.5,-628.7],[829.3,-636.8],[805,-660.4]],22.1,1],[[[1167.5,-44.6],[1198.5,-47],[1196.9,-69.6],[1165.8,-67.2]],15.8,0],[[[-420.5,-918.8],[-441.4,-953.6],[-425.5,-963.3],[-415.9,-948.2],[-397.9,-960.3],[-386.7,-941.4],[-393.2,-937.1]],22.1,6],[[[1558.4,-703.9],[1565,-699.1],[1591.8,-736.6],[1585.2,-741.4]],78.8,5],[[[2295.8,-664.6],[2305.8,-655.8],[2336,-690.1],[2325.9,-699]],34.6,3],[[[1030,-1485.2],[1117.8,-1426],[1130.2,-1444.7],[1155,-1482.2],[1158.2,-1496.8],[1156.1,-1511.8],[1151.4,-1521.5],[1139.2,-1534.3],[1126.2,-1541.9],[1111.9,-1550.1],[1086.6,-1564.7],[1045.6,-1587.5],[1019.8,-1552],[1058.1,-1524.9]],22.1,5],[[[202.3,-967.6],[214.7,-957.4],[244.7,-993.5],[232.3,-1003.8]],78.8,1],[[[398.3,-584.1],[380.6,-591],[389.5,-614.9],[360.7,-625.6],[366.2,-640.3],[412.9,-622.9]],34.6,2],[[[2711,-655.1],[2719.7,-611.2],[2734.5,-614.2],[2725.7,-658.1]],22.1,3],[[[3834,-1095],[3843.1,-1088.2],[3872.6,-1127.7],[3863.6,-1134.4]],34.6,6],[[[243.5,-431.6],[271.6,-419.6],[290.8,-454.3],[323,-431.4],[307.8,-405.2],[323,-396.4],[337.6,-436.5],[288.5,-473],[281.7,-464],[268.5,-472.5]],15.8,5],[[[3651,-1079.7],[3651.6,-1064.8],[3698.2,-1066.7],[3697.7,-1081.6]],30,0],[[[527.2,-1284.5],[575.6,-1345.7],[550.2,-1365.6],[501.6,-1304.5]],53.5,1],[[[4209.7,-916.9],[4249.3,-886.2],[4258,-897.4],[4221.1,-925.9],[4236.1,-945.4],[4271.9,-917.7],[4280,-928.1],[4241.6,-957.7],[4235.2,-949.4],[4228.8,-954.4],[4209.9,-929.9],[4216.1,-925.1]],9.4,1],[[[-4,-332.2],[14.1,-316.6],[21.4,-325.1],[30.2,-317.5],[50.2,-340.7],[40.6,-348.9],[46.2,-355.5],[28.9,-370.4]],15.8,3],[[[889.1,-386.6],[890.2,-372.2],[980.3,-379.7],[979.1,-394.1]],22.1,6],[[[4527.8,-1211.8],[4531.5,-1189.6],[4543.4,-1191.6],[4539.7,-1213.8]],53.5,4],[[[-499,-976.8],[-518.6,-1022],[-498.5,-1031.7],[-476.7,-986.4]],19.5,0],[[[-516,-1266],[-496.6,-1223.5],[-477.8,-1232.2],[-497.2,-1274.7]],34.6,5],[[[2897.4,-959.7],[2936.5,-951.1],[2940.5,-969.1],[2901.4,-977.7]],34.6,2],[[[3480.5,-1032.3],[3481.1,-1017.5],[3527.7,-1019.4],[3527.1,-1034.2]],30,3],[[[-980.8,-2060.8],[-984.2,-2071],[-928.6,-2089.6],[-925.2,-2079.4]],22.1,4],[[[559.5,-88.2],[542.6,-87.2],[541.7,-103.8],[558.5,-104.8]],34.6,3],[[[1556.9,-597.3],[1570.4,-596.8],[1570.6,-603.8],[1574,-602.7],[1575.8,-622.9],[1572,-623.6],[1580.4,-668.3],[1566.2,-672.2],[1559.4,-644.8],[1568.3,-642.6],[1564.1,-622.5],[1559.4,-623]],34.6,5],[[[-219.9,-633.5],[-200.4,-596.8],[-157.4,-619.8],[-164.3,-632.8],[-192.8,-617.6],[-205.4,-641.3]],22.1,4],[[[1757.1,-304.6],[1772.9,-299.8],[1788.4,-349.7],[1796.6,-347.2],[1799.8,-357.4],[1775.7,-364.8]],15.8,4],[[[56.5,-235.1],[82.5,-214.4],[104.4,-241.9],[78.4,-262.6]],15.8,6],[[[405.8,-555.2],[441.7,-541.7],[457.2,-582.8],[440.9,-588.9],[431,-562.6],[411.4,-569.9]],34.6,1],[[[1504.1,-84.2],[1510.2,-69.6],[1533.3,-79.3],[1529.3,-88.8],[1523.2,-86.2],[1521.1,-91.3]],22.1,3],[[[1349.4,-1006.8],[1363.1,-1001.4],[1381.5,-1047.5],[1367.8,-1053]],78.8,6],[[[3353.9,-1052.6],[3361.5,-1043.2],[3404.2,-1077.5],[3396.6,-1087]],34.6,2],[[[1142.1,-352],[1146.9,-314],[1173.5,-317.5],[1168.7,-355.5]],22.1,1],[[[3579.5,-1253.5],[3583.9,-1236.1],[3598.2,-1239.8],[3593.9,-1257.2]],78.8,6],[[[2715.2,-1593.6],[2726,-1591],[2740.8,-1649.7],[2729.9,-1652.4]],100.8,4],[[[1638.5,-230.7],[1650.3,-194.3],[1662.8,-198.4],[1651,-234.7]],22.1,1],[[[730.2,3.2],[701.6,5],[700.3,-16.4],[728.9,-18.1]],15.8,5],[[[-908.6,-1855.7],[-912.2,-1865.8],[-859.8,-1885.1],[-856.1,-1875]],22.1,4],[[[1125.3,-161.4],[1136.2,-161.4],[1136.1,-188.3],[1135.3,-190.6],[1134.2,-191.8],[1133,-192.9],[1131.8,-193.6],[1130.1,-193.5],[1129,-192.7],[1127.8,-191.6],[1126.3,-190.2],[1125.8,-188.6],[1125.8,-187.5]],34.6,1],[[[-1027.3,-2263.9],[-1032.1,-2276.7],[-979.9,-2296.3],[-975.2,-2283.5]],22.1,5],[[[3546.8,-1068],[3547.4,-1053.2],[3594,-1055.1],[3593.5,-1069.9]],30,6],[[[-580.7,-1155],[-561.4,-1112.5],[-542.5,-1121.1],[-561.9,-1163.6]],22.1,1],[[[2671.7,-621.4],[2674.5,-604.9],[2712.8,-611.6],[2710.5,-625.4],[2694.8,-622.6],[2694.3,-625.4]],22.1,3],[[[301.8,-123.2],[314.9,-112.5],[325.5,-125.4],[312.4,-136.1]],34.6,4],[[[1882.2,-798.3],[1898.8,-794.8],[1913.4,-863],[1896.9,-866.5]],34.6,4],[[[1776.6,-367],[1793.5,-362.6],[1798.9,-383.3],[1782,-387.7]],34.6,6],[[[1255,-119.7],[1252.1,-137.6],[1268.1,-140.2],[1268.6,-137],[1282.2,-139.3],[1284.6,-124.6],[1271,-122.4]],22.1,2],[[[1240.1,-1128.5],[1296.6,-1126.8],[1299.6,-1141.9],[1251.7,-1149.1],[1254.3,-1177.3],[1241.5,-1179.2],[1231.6,-1140],[1240.7,-1136.1]],53.5,2],[[[3832,-1179.7],[3869.2,-1146.3],[3877.2,-1155.2],[3840.1,-1188.7]],34.6,6],[[[258.3,-132.4],[271.2,-121.6],[282,-134.3],[269.1,-145.2]],34.6,2],[[[3857.4,-1186.9],[3881.1,-1187.6],[3880.7,-1201.7],[3857,-1201]],53.5,4],[[[2155.6,-598.1],[2170.5,-541.1],[2185.4,-545.1],[2170.5,-602.1]],22.1,3],[[[3891.9,-1050],[3905.1,-1041.5],[3934.8,-1087.6],[3921.6,-1096.1]],22.1,3],[[[2708.5,-884],[2719.4,-864.7],[2727.4,-869.2],[2734.7,-856.2],[2749.9,-864.8],[2742.1,-878.8],[2733.4,-873.9],[2723,-892.2]],34.6,0],[[[1112.5,-478.3],[1120.6,-476.3],[1119.5,-469.7],[1135.4,-466.5],[1136.1,-455.5],[1173.1,-459.8],[1174.7,-499.2],[1118.7,-507.9]],15.8,0],[[[1380.7,-94.8],[1385,-58.3],[1401.7,-60.4],[1397.5,-96.8]],15.8,3],[[[10.9,-416.8],[26.6,-392.9],[40.8,-378.1],[66.3,-359.9],[96.5,-402],[84.6,-410.4],[64.3,-381.8],[50.5,-391.8],[37,-403.7],[24.3,-424.7]],15.8,5],[[[2386.5,-353],[2389.3,-343.4],[2418.9,-352.2],[2416.1,-361.9]],22.1,0],[[[3583.8,-1095.7],[3584.3,-1080.9],[3631,-1082.8],[3630.4,-1097.6]],30,5],[[[1504.1,-524.8],[1503.4,-517.7],[1505.4,-514.4],[1507,-508.3],[1540,-505.1],[1545.7,-542],[1507.9,-547.5]],22.1,5],[[[2246.5,-1132.8],[2247.1,-1118.9],[2276.9,-1120.3],[2277.8,-1097.8],[2289.9,-1098.4],[2288.3,-1134.7]],53.5,1],[[[1835.9,-269.1],[1842.6,-250.5],[1858.2,-256.1],[1856.2,-261.9],[1864.5,-264.9],[1859.9,-277.7]],22.1,3],[[[3445.7,-785.8],[3446.9,-765.3],[3486,-767.7],[3485.3,-778.9],[3473.3,-787.4]],15.8,5],[[[3479.5,-1064.2],[3480,-1049.3],[3526.6,-1051.2],[3526.1,-1066.1]],30,5],[[[1423.4,-1218.8],[1438,-1214.2],[1448.5,-1247.7],[1453.5,-1246.2],[1455.1,-1251.1],[1464.6,-1248.1],[1467.9,-1258.8],[1438.8,-1267.8]],78.8,6],[[[3419.4,-1922.5],[3434.6,-1909.2],[3470.2,-1949.7],[3455,-1963]],78.8,0],[[[196.2,-632.6],[220.8,-626],[269.2,-646.5],[301.6,-687.2],[281.5,-703.2],[250.9,-664.6],[241,-667.3],[244.4,-680],[211.3,-688.8]],15.8,5],[[[2756.3,-713.2],[2771.9,-711.9],[2774,-735.8],[2758.4,-737.2]],34.6,3],[[[4070.8,-1142.2],[4087.6,-1129.1],[4115.9,-1165.4],[4099,-1178.5]],22.1,0],[[[3712.6,-1003.5],[3721.9,-1002.6],[3724.8,-1033.2],[3769.6,-1005],[3778,-1018.4],[3728.9,-1049.3],[3717.1,-1050.4]],15.8,5],[[[880.1,-545.4],[896,-546.6],[896.3,-533.8],[941.7,-535.3],[941.5,-556.6],[914.3,-556],[914.1,-597],[899.9,-597],[898.1,-560.2],[880,-560.1]],22.1,6],[[[1325.8,-93.6],[1332.4,-49],[1345.6,-50.9],[1339,-95.6]],15.8,5],[[[2419.8,-363.3],[2422.6,-353.4],[2468,-366.6],[2465.2,-376.6]],15.8,3],[[[3524.1,-1518.4],[3568.2,-1515.1],[3584.9,-1514.2],[3628.8,-1535.1],[3641.2,-1543.9],[3639.3,-1557.3],[3589.5,-1550.5],[3551.6,-1549.9],[3535.8,-1542.3]],22.1,2],[[[108.6,-164],[141.7,-153.3],[146.4,-167.8],[113.2,-178.4]],22.1,0],[[[1930.1,-468.4],[1933.9,-447.4],[1952,-450.7],[1948.2,-471.8]],34.6,4],[[[-257.9,-963.1],[-267.4,-973.5],[-205.1,-1030.9],[-195.6,-1020.5]],34.6,1],[[[1436.5,-894.2],[1483.4,-877.1],[1489.4,-893.8],[1442.5,-910.8]],53.5,6],[[[1276.8,-234.2],[1282.7,-204.1],[1302.9,-208.1],[1297,-238.2]],22.1,5],[[[3234.9,-747.4],[3236.9,-736.8],[3223.6,-735],[3222,-740.8],[3213.5,-746.9],[3184.8,-742.6],[3181.4,-757.7],[3213.1,-763.2]],15.8,4],[[[1204.6,-278.6],[1210.2,-285.6],[1223.8,-290.2],[1227.7,-272.8],[1223.3,-270.7],[1227.4,-250],[1208.9,-245.2]],22.1,3],[[[3058.7,-1829.3],[3071.6,-1826.9],[3077.3,-1857.5],[3090,-1855.2],[3099.3,-1861.2],[3101.2,-1876.4],[3110.5,-1875.3],[3115,-1911.1],[3129.1,-1909.4],[3130.5,-1921.2],[3090.6,-1926.1],[3089.8,-1919.8],[3102.1,-1918.3],[3108.2,-1910.7],[3102,-1878.1],[3079.5,-1882.3],[3078.6,-1877.6],[3059.8,-1881.1],[3059.2,-1877.8],[3052,-1879.1],[3050.3,-1870.1],[3065.7,-1867.3]],53.5,5],[[[2169.9,-1106.5],[2171.2,-1090.4],[2200.1,-1092.8],[2198.8,-1108.9]],78.8,0],[[[2211.4,-548.9],[2218.5,-537.8],[2267.1,-569.4],[2259.9,-580.5]],22.1,2],[[[1650.6,-242.3],[1654.6,-227.4],[1682.5,-234.9],[1681.5,-238.8],[1711.8,-247],[1708.9,-258]],15.8,1],[[[3203.4,-1912.7],[3221.5,-1909.2],[3229.8,-1951.8],[3211.7,-1955.3]],100.8,5],[[[747.9,-387.8],[770.8,-389.9],[770.8,-385.1],[772.2,-363.1],[757.6,-362.2],[753.5,-364.5],[749.1,-368.9]],34.6,5],[[[3534.6,-1093.9],[3535.2,-1079.1],[3581.8,-1081],[3581.3,-1095.8]],30,3],[[[-274,-987.4],[-295.6,-1026.7],[-263.4,-1054],[-237.7,-1024.2],[-235,-1026.9],[-229.4,-1020.5],[-256.5,-996.7],[-259.2,-1000.1]],22.1,5],[[[1170.5,-1449.4],[1223.1,-1429.5],[1247.7,-1420.2],[1264.1,-1480.5],[1207,-1507.2]],34.6,5],[[[806.4,-1109.5],[828.6,-1091.7],[861.3,-1132.3],[839.1,-1150.1]],53.5,5],[[[1313.6,-235],[1315.4,-221.2],[1337.9,-224.3],[1336.1,-238.1]],34.6,4],[[[2134.5,-436.2],[2152.5,-425.3],[2159.4,-436.6],[2141.4,-447.5]],34.6,2],[[[1426.3,-219.7],[1430.8,-203.5],[1462.3,-212.3],[1457.8,-228.5]],22.1,0],[[[11.9,-559.4],[22.5,-550.9],[58.4,-595.8],[47.8,-604.3]],34.6,1],[[[3478.6,-1090.5],[3479.1,-1075.7],[3525.8,-1077.6],[3525.2,-1092.4]],30,1],[[[1801.2,-482.1],[1827.3,-458.9],[1844,-477.8],[1817.9,-501]],22.1,4],[[[3586,-851.4],[3589.3,-837.5],[3641,-849.9],[3637.7,-863.7]],15.8,1],[[[1071.7,-155.8],[1074.6,-141.9],[1093.4,-143.6],[1092.4,-171.3],[1077.3,-168.7],[1075.9,-161.1]],22.1,0],[[[2711.5,-754.9],[2717.9,-742],[2730.7,-748.5],[2738.5,-732.9],[2753,-740.2],[2744.8,-756.6],[2733.5,-750.9],[2727.7,-762.7],[2739.2,-768.5],[2732.6,-781.8],[2717.7,-774.3],[2724.2,-761.3]],22.1,0],[[[1146.1,-311.7],[1148.2,-289.6],[1165.3,-291.3],[1166.2,-281.9],[1178.5,-283.1],[1175.6,-314.6]],22.1,0],[[[128.6,-749.3],[139.8,-742.4],[166.9,-786.6],[155.6,-793.4]],53.5,2],[[[11,-739.4],[37.1,-727.1],[23.5,-698.5],[35.7,-692.7],[55.9,-735],[17.6,-753.2]],34.6,1],[[[1460.9,-272],[1449.4,-268.6],[1456.6,-244],[1468,-247.4]],34.6,5],[[[2328.2,-552.9],[2339.4,-543.2],[2369,-577.5],[2357.9,-587.1]],22.1,2],[[[347.5,-268.8],[398,-258.9],[401,-274.1],[350.6,-283.9]],22.1,0],[[[868.8,-716.8],[897.6,-707.9],[910.1,-747.9],[881.3,-756.8]],34.6,6],[[[1714.8,-260.4],[1719.1,-246.9],[1712.1,-244.7],[1716.1,-231.9],[1748.7,-242.4],[1742.1,-263.4],[1723.8,-257.5],[1722.2,-262.7]],15.8,0],[[[432.6,-144],[421.2,-156.5],[441.1,-174.6],[444.3,-171.2],[447.5,-174.1],[455.8,-165],[449.7,-159.4],[452,-156.9],[441.9,-147.7],[439.5,-150.3]],22.1,6],[[[3665,-1107.3],[3666.1,-1093.3],[3708.3,-1096.7],[3707.2,-1110.7]],30,2],[[[3937.3,-980.1],[3946.2,-974.6],[3960.8,-997.8],[3951.8,-1003.4]],34.6,5],[[[-318,-1267.7],[-316,-1263.2],[-325.9,-1258.6],[-317.3,-1239.8],[-314.4,-1241.2],[-307.6,-1226.3],[-293.4,-1232.8],[-300.3,-1248],[-303.5,-1246.6],[-309.1,-1258.7],[-296.6,-1264.5],[-301.5,-1275.3]],53.5,0],[[[2389.8,-1587.1],[2405.5,-1583.6],[2414.6,-1622.9],[2398.9,-1626.4]],100.8,5],[[[2252.4,-760.6],[2297.2,-746.9],[2302,-764],[2264,-773.3],[2268.2,-787.7],[2293.7,-781],[2296.8,-792.7],[2270.5,-799.7],[2269,-794.2],[2262.2,-796]],22.1,0],[[[1952.4,-442.2],[1953.6,-431.3],[1982.7,-434.6],[1981.5,-445.5]],34.6,5],[[[3837.5,-1030.2],[3829.6,-1016.9],[3847.8,-1006.1],[3855.7,-1019.4]],34.6,6],[[[1717,-636.6],[1730.6,-634.6],[1734.6,-662.2],[1721,-664.1]],53.5,6],[[[3412.1,-1151.6],[3417.3,-1125.1],[3429.5,-1127.5],[3424.3,-1154]],53.5,1],[[[3153.6,-1068.7],[3156.2,-1033.4],[3211.5,-1038.1],[3209.1,-1074]],15.8,3],[[[3940.6,-1020.5],[3953.2,-1012.3],[3977,-1048.9],[3964.4,-1057]],22.1,0],[[[-179.3,-229.4],[-193,-247.7],[-177.9,-259],[-164.1,-240.8]],15.8,0],[[[2748.8,-669.4],[2751.9,-654.3],[2769,-657.8],[2765.9,-673]],34.6,5],[[[1299.5,-49.6],[1301.9,-26.9],[1322.4,-29.2],[1319.9,-51.9]],15.8,1],[[[2889.2,-915.6],[2906.2,-911.9],[2911.1,-934.3],[2905.5,-935.5],[2908.1,-947.3],[2896.7,-949.7]],34.6,4],[[[208.7,-9],[224.7,-3.4],[230.2,-19.1],[214.3,-24.7]],22.1,0],[[[1208.5,-601.5],[1240.6,-587.3],[1245.7,-598.8],[1213.6,-613]],53.5,5],[[[3309.9,-1902.7],[3321.6,-1892.3],[3318.4,-1888.6],[3328.5,-1879.6],[3345.9,-1899.2],[3329.9,-1913.4],[3325.7,-1908.8],[3319.9,-1913.9]],100.8,4],[[[1152.1,-192.1],[1174.2,-192.3],[1175,-175.6],[1186.8,-176.3],[1185.5,-200.5],[1152,-203.3]],22.1,1],[[[-1029.2,-2716.4],[-1047.9,-2762.9],[-1012.2,-2777.4],[-993.5,-2730.9]],22.1,2],[[[1590.4,-771.7],[1601,-766],[1623.9,-807.8],[1613.3,-813.5]],53.5,3],[[[2184.6,-911.2],[2196.5,-917.5],[2203.7,-903.6],[2213.8,-908.9],[2218.7,-899.5],[2196.7,-888]],53.5,3],[[[1288.7,-523.3],[1275.1,-475.7],[1287.6,-472.2],[1301.1,-519.9]],34.6,1],[[[2084.1,-666.4],[2090.3,-642.5],[2087.7,-641.8],[2090,-632.9],[2106.7,-637.3],[2098.1,-670.1]],34.6,4],[[[318.4,11.2],[304.1,2.1],[313.1,-11.9],[327.3,-2.9]],22.1,4],[[[1895.5,-1011.2],[1909.8,-1007.6],[1917,-1035.5],[1902.8,-1039.2]],78.8,4],[[[2536.6,-760.8],[2566.5,-751.2],[2570.9,-764.5],[2541,-774.2]],34.6,4],[[[1968.1,-392.9],[1966.3,-411.7],[2004,-415.5],[2006.8,-387.2],[1991,-385.6],[1990.1,-395.1]],15.8,2],[[[2704.2,-715.7],[2753.1,-711.5],[2754.3,-724.9],[2705.4,-729.1]],22.1,5],[[[1234.1,-967.7],[1245.4,-959.2],[1268.4,-989.9],[1257.2,-998.4]],78.8,2],[[[3241.3,-1460.2],[3253.2,-1456.4],[3257.8,-1470.9],[3262.4,-1469.5],[3270,-1493.3],[3264.2,-1495.2],[3268.5,-1508.9],[3257.8,-1512.3]],53.5,5],[[[4042.7,-1205.3],[4060.7,-1202.6],[4083,-1194.4],[4090.2,-1190.9],[4105.8,-1209.2],[4096,-1218.3],[4080.4,-1227.5],[4066.6,-1229.8],[4049.9,-1230],[4039.5,-1226.7]],15.8,5],[[[2767.2,-755.5],[2773.9,-743.3],[2789.6,-751.8],[2783.6,-762.8],[2792,-767.4],[2785.8,-779],[2794.5,-783.7],[2788.5,-795],[2774.2,-787.2],[2779.6,-777.2],[2769,-771.4],[2775.2,-759.9]],22.1,0],[[[2689.5,-652.5],[2692.6,-637.3],[2709.7,-640.9],[2706.6,-656]],34.6,1],[[[1769.1,-250.6],[1780.4,-223.1],[1791.9,-227.8],[1780.6,-255.4]],22.1,4],[[[3551.7,-1298.4],[3554.7,-1283.8],[3567.5,-1286.4],[3571.5,-1267.1],[3590.4,-1271],[3584.1,-1301.8],[3566.3,-1298.1],[3565.7,-1301.4]],34.6,5],[[[1328.3,-266.4],[1318.2,-264.6],[1312.7,-296.2],[1322.8,-298]],34.6,4],[[[319.1,-633.3],[324.2,-624],[342.6,-616.8],[351.9,-620.4],[358.3,-637.3],[353.7,-645],[335.7,-651.7],[324.9,-649.1]],34.6,0],[[[3763.6,-903.6],[3767.4,-892.8],[3826.6,-913.8],[3822.8,-924.6]],15.8,5],[[[-235.6,-341.3],[-227.4,-333.6],[-195.1,-368],[-203.2,-375.7]],15.8,0],[[[1688.9,-875.5],[1699.2,-870.8],[1708.3,-891.1],[1706.9,-891.8],[1710.4,-899.7],[1699.3,-904.6],[1695.2,-895.5],[1697.4,-894.5]],78.8,2],[[[3995.4,-1052.3],[4008,-1044.2],[4031.8,-1080.7],[4019.2,-1088.9]],22.1,3],[[[-180.3,-669.7],[-173.7,-656.3],[-139.1,-673.3],[-128.5,-651.7],[-161.9,-635.2],[-154.8,-620.7],[-104.5,-645.5],[-110.2,-657],[-117.4,-653.4],[-130,-679],[-125.2,-681.4],[-131.3,-693.9]],15.8,5],[[[160.3,-72.3],[173.6,-66.1],[190.2,-101.5],[176.9,-107.6]],15.8,3],[[[2294.9,-959.7],[2310.7,-954.7],[2316.4,-972.7],[2325.8,-969.8],[2332.1,-989.7],[2325.6,-991.8],[2326.9,-995.9],[2308.3,-1001.8]],34.6,1],[[[3792.4,-1387.5],[3779.6,-1398.4],[3746.9,-1359.8],[3759.7,-1348.9]],34.6,2],[[[1309.9,-410.9],[1331.7,-403.8],[1346.5,-448.8],[1334.3,-452.8],[1328.2,-455.1],[1319.8,-429.9],[1316.6,-431]],22.1,6],[[[1767.5,-994.5],[1803.9,-982.3],[1805.4,-986.8],[1818.3,-982.5],[1816.3,-976.5],[1857,-962.8],[1872.8,-1009.6],[1782.7,-1039.8]],15.8,4],[[[1304.6,-462.2],[1324.1,-455.4],[1342.6,-507.2],[1323.1,-514.1]],22.1,1],[[[2459.6,-1052],[2512.5,-1011.5],[2520.9,-1022.4],[2468,-1062.9]],34.6,5],[[[668.2,-349.6],[652.1,-357.4],[658.2,-371.2],[656.8,-376.3],[644.2,-382.3],[651.9,-400.1],[674.7,-389.3],[678.8,-372.4]],22.1,1],[[[-43.1,-626.2],[-39.9,-611.1],[4.3,-620.7],[1,-635.9]],34.6,6],[[[-1002.3,-2114.9],[-1005.9,-2124.7],[-969.4,-2138.2],[-965.8,-2128.4]],22.1,3],[[[1718,-885],[1735.3,-879],[1732.6,-871.3],[1760.7,-861.5],[1775.7,-904.1],[1769.6,-906.2],[1771.8,-912.5],[1732.4,-926.2]],22.1,2],[[[2364.4,-601.6],[2375.6,-592],[2405.2,-626.2],[2394.1,-635.9]],22.1,2],[[[1182.5,-958.1],[1204,-952.6],[1202.9,-947.6],[1231.6,-932],[1242.8,-954.8],[1218.5,-967.6],[1227.4,-1005.6],[1235.5,-1003.4],[1239.2,-1017.3],[1254.2,-1012.6],[1257.7,-1028.1],[1220,-1036.6],[1214.2,-1018.8],[1200.6,-1021.9]],22.1,0],[[[2348.3,-690.8],[2358.6,-682],[2367.1,-689.9],[2374.8,-699.9],[2383.1,-714],[2390,-736],[2374.8,-741],[2371.9,-731.5],[2368.3,-719.5],[2362.8,-707.6]],22.1,3],[[[2995.4,-845.1],[3001.5,-829],[3020.3,-836.2],[3014.2,-852.3]],34.6,0],[[[3788.4,-1217.5],[3789.7,-1202.9],[3808.8,-1204.6],[3807.5,-1219.2]],53.5,5],[[[3740.8,-1960.5],[3760.5,-1902.4],[3781,-1909.5],[3761.3,-1967.6]],53.5,3],[[[991.7,-1512.3],[1030,-1485.2],[1058.1,-1524.9],[1019.8,-1552]],53.5,5],[[[473.7,8.3],[460.5,-2.1],[470.8,-15.2],[484,-4.8],[480.5,-.3]],22.1,6],[[[1324.7,-242.6],[1323,-257.5],[1360,-261.7],[1361.7,-246.8]],22.1,0],[[[4179.6,-795.7],[4183.7,-777],[4199.9,-780.6],[4195.8,-799.4]],15.8,4],[[[2747,-881.1],[2752.8,-870.3],[2766,-877.4],[2770.8,-868.4],[2785.6,-876.4],[2779,-888.9],[2769.3,-883.7],[2765.4,-891]],34.6,1],[[[865.3,-705.4],[903.9,-693.7],[919.8,-745.2],[910.1,-747.9],[881.3,-756.8],[868.8,-716.8]],22.1,1],[[[216.1,-29.8],[232,-24.2],[237.5,-39.9],[221.6,-45.5]],22.1,5],[[[2577.6,-625.3],[2583.4,-597.5],[2599.6,-600.9],[2593.8,-628.7]],22.1,4],[[[1423.8,-379.1],[1428,-363.2],[1457.2,-371.2],[1452.8,-387.2],[1446.1,-385.4],[1448,-378.4],[1433.4,-374.4],[1431.5,-381.3]],34.6,0],[[[349.8,-193.8],[361.4,-181.6],[380.9,-200.2],[377.7,-203.6],[380.8,-206.6],[372.3,-215.5],[366.3,-209.8],[364,-212.3],[354.1,-202.8],[356.6,-200.2]],22.1,1],[[[274.1,-25.5],[285.8,-13.3],[297.7,-25],[286,-37.1]],22.1,4],[[[1646.2,-1060.8],[1642.3,-1053.4],[1647.3,-1040.2],[1699.7,-1013],[1714.1,-1040.4],[1697.3,-1049.2],[1705.8,-1065.5],[1679.3,-1079.3],[1681,-1082.4],[1658.6,-1094.1],[1642.2,-1062.9]],22.1,1],[[[2440.8,-710.7],[2453.3,-707],[2465.7,-748.1],[2436.4,-756.9],[2431.8,-741.6],[2448.7,-736.5]],22.1,4],[[[4404.3,-1223.3],[4435.6,-1205.4],[4441.3,-1215.4],[4410,-1233.2]],34.6,6],[[[2965.7,-920.9],[2952.5,-870.3],[2968.1,-866.3],[2981.3,-916.9]],22.1,0],[[[3967.1,-830.6],[3969.8,-816.3],[3987.9,-819.8],[3985.2,-834.1]],22.1,2],[[[1374.1,-221.5],[1399.6,-221.2],[1399.8,-240.8],[1374.4,-241]],22.1,1],[[[472.6,-155.7],[484.7,-143.1],[504.8,-162.4],[492.7,-175]],22.1,5],[[[1981.2,-476.9],[1983.6,-450.5],[1994.9,-451.5],[1992.5,-478]],34.6,5],[[[1130.2,-1444.7],[1121,-1451],[1108.9,-1462.1],[1100.7,-1475.5],[1095.6,-1489.6],[1094.2,-1507.9],[1098.4,-1525.4],[1100.3,-1529.9],[1114.1,-1521.8],[1126.2,-1541.9],[1139.2,-1534.3],[1151.4,-1521.5],[1156.1,-1511.8],[1158.2,-1496.8],[1155,-1482.2]],34.6,0],[[[2500.2,-784.4],[2524.2,-777.2],[2528.7,-792],[2520.9,-794.3],[2529.8,-823.9],[2513.7,-828.7]],22.1,3],[[[1021.2,-197.1],[1028.3,-152.8],[1044.8,-155.6],[1037.8,-199.8]],15.8,3],[[[3669,-1204.7],[3671.6,-1190.4],[3690.4,-1193.8],[3687.8,-1208.2]],53.5,6],[[[2611.3,-583.1],[2616.3,-558.7],[2631.3,-561.8],[2626.2,-586.2]],22.1,6],[[[4031.1,-1137.9],[4060.8,-1114.6],[4072.3,-1129.3],[4054.2,-1143.5],[4075.7,-1170.9],[4064,-1180]],15.8,5],[[[1149.5,-597.2],[1164.2,-593.6],[1171,-621.2],[1180.6,-618.8],[1183.9,-632.2],[1159.7,-638.2]],34.6,4],[[[2798.3,-1729.9],[2883.5,-1708.5],[2887.2,-1723.4],[2802,-1744.8]],53.5,1],[[[1089.2,-1223.3],[1100.8,-1214.1],[1123,-1242.1],[1111.4,-1251.3]],100.8,0],[[[2887.7,-990.9],[2938.3,-977.9],[2943.5,-997.8],[2892.8,-1010.8]],22.1,6],[[[3246.5,-568.9],[3220,-562],[3217.1,-573.3],[3243.7,-580.1]],15.8,5],[[[-524.9,-1143.5],[-482.5,-1163.5],[-491.2,-1182.2],[-533.6,-1162.3]],22.1,1],[[[1545.1,-159.6],[1552.1,-133.5],[1574.6,-139.7],[1572.3,-148.4],[1565.6,-146.5],[1560.9,-163.9]],15.8,6],[[[2014.5,-488.4],[2017.7,-455.2],[2034.4,-456.8],[2031.2,-490.1]],22.1,1],[[[1350.2,-263.9],[1355.8,-295.3],[1354.1,-326.2],[1369.3,-327],[1371,-294.1],[1365.4,-262.3]],15.8,1],[[[2564.5,-906],[2594,-885.6],[2602.5,-897.9],[2573,-918.2]],34.6,1],[[[1458.9,-474],[1476.4,-467.8],[1470.1,-450.4],[1504.1,-438.2],[1515.5,-469.7],[1464,-488.1]],15.8,3],[[[438.2,-14.8],[423.7,-23.4],[432.2,-37.7],[446.7,-29.1]],22.1,0],[[[3949.5,-1082.6],[3962.1,-1074.4],[3985.9,-1111],[3973.3,-1119.1]],22.1,4],[[[2278.1,-1481.6],[2293.1,-1481.9],[2292.6,-1513.7],[2277.6,-1513.4]],100.8,3],[[[1209.9,-217],[1250.1,-221.8],[1247.8,-241.9],[1207.6,-237]],15.8,2],[[[3161,-662.5],[3164.6,-639.7],[3187.2,-643.3],[3185.8,-652],[3180.3,-651.1],[3178.1,-665.2]],15.8,0],[[[2693.7,-898.1],[2703.4,-889.6],[2729.7,-919.5],[2712.9,-934.3],[2723.3,-946.1],[2713.6,-954.6],[2718.6,-960.3],[2712.8,-965.4],[2669.5,-916.3],[2679.3,-907.7],[2699.7,-930.9],[2705.1,-926.1],[2698,-918],[2705.5,-911.4]],15.8,1],[[[4221.8,-1009.4],[4223.9,-998.3],[4259.9,-1005.2],[4257.7,-1016.9],[4248,-1015],[4248.6,-1011.8],[4246.9,-1011.5],[4246.4,-1014.4],[4237.7,-1012.7],[4238.7,-1007.6],[4236.2,-1007.1],[4235.3,-1012]],22.1,4],[[[3621.1,-890.3],[3623.4,-869.8],[3642.1,-871.9],[3639.8,-892.5]],22.1,3],[[[2075.3,-1063.5],[2084.5,-1035.3],[2103.6,-1041.6],[2094.5,-1069.8]],53.5,6],[[[2605.4,-977.2],[2615.4,-969.2],[2631.3,-989.1],[2621.3,-997.1]],53.5,3],[[[3900,-1422.4],[3902.9,-1408.7],[3917.3,-1411.8],[3930.3,-1350],[3935.5,-1351.1],[3936.4,-1346.8],[3945.9,-1348.9],[3929,-1428.6]],22.1,3],[[[965.2,-521.6],[1009.7,-512.6],[1018.7,-556.6],[974.2,-565.6]],15.8,5],[[[914.1,-433.3],[931,-427.4],[927.2,-416.7],[938.8,-412.6],[943.8,-426.7],[940.3,-427.9],[943.2,-435.9],[918.2,-444.7]],34.6,5],[[[1915.3,-678.7],[1931.2,-673.7],[1936.9,-691.9],[1926.7,-695.1],[1930.8,-708.2],[1914.5,-713.3],[1910.2,-699.8],[1920.8,-696.5]],34.6,6],[[[4417.7,-1262.2],[4436.9,-1238.5],[4447.3,-1247],[4428.1,-1270.7]],34.6,1],[[[224.7,-58.1],[240.2,-51.4],[246.8,-66.7],[231.4,-73.4]],22.1,6],[[[1036.5,-536.1],[1052.6,-532.1],[1062,-569],[1046,-573.1]],34.6,0],[[[2489.5,-918],[2522.4,-896],[2530.5,-908],[2497.5,-930]],34.6,5],[[[-549,-1239.8],[-529.6,-1197.3],[-510.7,-1205.9],[-530.1,-1248.4]],22.1,3],[[[-366.6,-1231.8],[-362.1,-1221.6],[-348.3,-1227.6],[-349.8,-1231.1],[-341,-1235],[-345.7,-1245.6],[-354.3,-1241.9],[-352.6,-1238]],78.8,0],[[[563.4,-230.5],[574.9,-218.5],[615.9,-257.8],[604.3,-269.8]],15.8,4],[[[562.8,-300.6],[574.5,-288.4],[604,-317],[592.3,-329.1]],22.1,3],[[[2966,-1628.5],[2986.6,-1656.2],[2977.4,-1663.1],[2956.7,-1635.4]],100.8,3],[[[3378.4,-1244.8],[3380.7,-1233.8],[3387.3,-1235.3],[3389.8,-1223.8],[3398.5,-1225.7],[3401.9,-1209.9],[3414,-1212.5],[3411,-1226.4],[3440.7,-1232.9],[3444.5,-1215],[3459.2,-1218.2],[3453.9,-1242.9],[3412.6,-1233.9],[3411.6,-1238.6],[3403.5,-1236.8],[3402,-1244.1],[3393.9,-1242.3],[3392.7,-1247.9]],22.1,0],[[[2606.1,-610.2],[2611.2,-585.8],[2626.1,-589],[2621.1,-613.4]],22.1,3],[[[2801.2,-1951.7],[2816.9,-1948.8],[2819.4,-1962],[2829.8,-1960],[2827.4,-1947.4],[2845.2,-1944.1],[2846.8,-1952.8],[2854.4,-1951.4],[2853.1,-1944.4],[2867.3,-1941.7],[2876.9,-1991.7],[2872,-1992.6],[2874.7,-2006.5],[2878,-2005.9],[2888,-2056.3],[2874.4,-2058.9],[2873,-2052],[2860.8,-2054.4],[2861.4,-2057.5],[2845.6,-2060.6],[2842.7,-2055.2],[2832.9,-2057],[2834.5,-2065.7],[2821.1,-2068.2],[2815.6,-2039],[2821.7,-2037.8],[2810.4,-1977.9],[2806.3,-1978.7]],22.1,4],[[[2999.2,-980.5],[2999.4,-970.5],[3004,-970.7],[3004.3,-959.8],[3022.6,-960.4],[3022,-981.3]],34.6,6],[[[297.7,-1480.6],[317.4,-1464.9],[339.1,-1492.3],[378.3,-1461.2],[345.1,-1419.5],[379,-1392.6],[456.9,-1490.7],[364.2,-1564.3]],15.8,4],[[[2577,-1266],[2592.9,-1267.2],[2592.5,-1272.6],[2606.3,-1273.6],[2605.2,-1289.6],[2588.1,-1288.3],[2587.9,-1292.1],[2575.3,-1291.2]],53.5,5],[[[1845.3,-784.5],[1857.5,-783.7],[1859.5,-815],[1847.4,-815.7]],53.5,6],[[[1918.6,-630.4],[1924.2,-660.2],[1908.9,-663.1],[1903.2,-633.3]],34.6,0],[[[2315,-1568.8],[2330.1,-1541.5],[2343.5,-1548.9],[2328.3,-1576.3]],100.8,1],[[[1607.6,-274.8],[1614.2,-253.8],[1631.3,-259.3],[1624.7,-280.2]],22.1,6],[[[895.5,-13.7],[897,4.8],[938.8,.9],[937.3,-17.3]],9.4,2],[[[3529,-1567.1],[3539.4,-1559.7],[3555.5,-1582.5],[3545.2,-1589.9]],78.8,0],[[[3612.1,-905.4],[3609.9,-921],[3584.2,-917.3],[3586.3,-901.7]],22.1,4],[[[2239.3,-500.3],[2242.5,-486.6],[2271.2,-493.4],[2267.9,-507.1]],22.1,0],[[[307.9,-59.7],[324,-54.9],[328.8,-70.9],[312.7,-75.7]],22.1,1],[[[484.5,-44.6],[501.4,-45.1],[500.9,-61.8],[484,-61.2]],22.1,6],[[[178.6,-730.4],[191,-720.4],[176.8,-702.8],[188.4,-693.4],[213.4,-724.4],[189.4,-743.7]],34.6,0],[[[2635.4,-975.4],[2615.1,-945.6],[2627.4,-937.3],[2647.7,-967]],34.6,5],[[[550.8,-42.2],[534.7,-47.2],[539.7,-63.1],[555.8,-58.1]],22.1,1],[[[3745.9,-1114],[3785.9,-1091.2],[3793.1,-1103.7],[3753.1,-1126.6]],22.1,4],[[[-969.6,-2033.4],[-972.9,-2043.6],[-917.3,-2062.1],[-914,-2051.9]],15.8,6],[[[2043.6,-850.1],[2071,-842.4],[2074.4,-854.5],[2047,-862.1]],53.5,2],[[[-919.9,-1886],[-923.6,-1896.1],[-871.2,-1915.4],[-867.5,-1905.3]],15.8,1],[[[2132.4,-1109],[2146.7,-1083.9],[2157.2,-1089.9],[2146.5,-1108.8],[2152.5,-1118.9],[2196.3,-1118],[2196.6,-1130.5],[2147.4,-1131.5]],34.6,1],[[[4143.1,-1352.1],[4146.3,-1339.6],[4167,-1345],[4163.8,-1357.5]],53.5,6],[[[3084.1,-657.1],[3041.8,-642.2],[3036.8,-664.4],[3076.6,-679.1]],9.4,5],[[[2209.1,-498.3],[2212.3,-484.5],[2240.9,-491.3],[2237.7,-505.1]],22.1,4],[[[1287,-145.7],[1290.5,-127.2],[1306.6,-130.2],[1303.2,-148.8]],22.1,5],[[[1877.3,-634],[1883,-663.8],[1867.6,-666.7],[1861.9,-636.9]],34.6,3],[[[2168.5,-793.1],[2175,-791.3],[2170.2,-774.5],[2182.1,-771.2],[2191.3,-803.5],[2172.9,-808.7]],34.6,0],[[[175.7,-419.9],[187.9,-409.5],[204.3,-428.7],[196.9,-435],[208.1,-448.2],[195.2,-459.2],[181.5,-443.1],[178.9,-432.8],[180.6,-428.8],[182.2,-427.5]],22.1,1],[[[3033.7,-2093.5],[3079.4,-2060.2],[3108.9,-2100.7],[3064.4,-2133.1],[3056.3,-2122],[3093.3,-2095.1],[3081.3,-2078.5],[3043,-2106.3]],53.5,0],[[[-33.8,-234.9],[-22.2,-226.7],[-6.3,-250.2],[-8.7,-257.3],[-22.7,-269.6],[-31.3,-258.3],[-22.1,-251]],15.8,2],[[[3617.1,-923.2],[3629.8,-914],[3645.1,-935.1],[3632.4,-944.3]],22.1,2],[[[54.5,-550.4],[68.9,-538.5],[78.2,-549.7],[72.9,-554],[88.8,-573.1],[81.8,-578.8],[108.7,-611.1],[99.2,-619],[71.9,-586.1],[79.2,-580.1]],22.1,4],[[[2380.5,-958.1],[2386.4,-953.9],[2392.8,-962.9],[2411.8,-949.2],[2416.9,-956.2],[2392,-974.1]],53.5,2],[[[1243.8,-607.5],[1253.4,-602.9],[1262.9,-622.8],[1280.3,-614.6],[1284.6,-623.6],[1247.2,-641.3],[1242.9,-632.2],[1253.2,-627.3]],34.6,1],[[[206.7,-187.1],[233.3,-181.4],[238.6,-205.5],[212,-211.2]],15.8,4],[[[1760.6,-271.4],[1767.6,-254.4],[1781.3,-259.7],[1783.2,-254.5],[1796.6,-257.3],[1793.7,-269.5],[1802.9,-271.4],[1801.6,-281.6],[1790.1,-279.7],[1787.7,-289.3],[1775.8,-286.2],[1773.9,-291.5],[1755.5,-284.8]],9.4,6],[[[3252.6,-1591.5],[3256.6,-1585.3],[3262.9,-1579.4],[3291.9,-1573.9],[3295.1,-1590.9],[3303,-1589.4],[3305.5,-1602.8],[3311.4,-1601.7],[3321.9,-1656.6],[3300.6,-1660.6],[3299.3,-1654],[3289.5,-1655.9],[3281.1,-1611.9],[3293.4,-1609.6],[3291.7,-1600.8],[3268.9,-1605.1],[3261.6,-1602.9],[3253.5,-1597.2]],22.1,6],[[[154.3,-201.6],[180.9,-195.9],[186.2,-219.9],[159.5,-225.7]],15.8,5],[[[2587.1,-579.9],[2591.2,-561.9],[2608,-565.8],[2603.9,-583.8]],22.1,1],[[[30.4,-768.1],[82.8,-743.8],[88.8,-756.6],[36.4,-781]],34.6,2],[[[-452.2,-1468.8],[-460.1,-1478.5],[-477.9,-1464.1],[-470,-1454.4]],78.8,6],[[[-43.3,-911.6],[-28.9,-895.3],[-2.1,-918.9],[-4.1,-921.1],[5.7,-929.7],[-9.2,-946.5],[-17.8,-938.9],[-15.4,-936.2]],34.6,6],[[[2291.8,-562.2],[2302.7,-552.5],[2323.5,-576.2],[2312.6,-585.9]],22.1,4],[[[3026,-1076.3],[3039.1,-1077.1],[3038.2,-1092.6],[3046.5,-1093.2],[3045.6,-1107.7],[3024.2,-1106.3]],34.6,2],[[[556.9,-65],[540.1,-67.1],[542.3,-83.6],[559,-81.5]],22.1,0],[[[2864.1,-1005.8],[2881.4,-1002.3],[2884.2,-1015.9],[2866.9,-1019.4]],53.5,1],[[[-432.7,-1227.8],[-410.6,-1206.6],[-404.7,-1212.8],[-418.8,-1226.2],[-392.6,-1253.5],[-400.6,-1261.3]],34.6,0],[[[-50.3,-707.6],[-32.7,-705.2],[-27.2,-744.9],[-39.4,-746.6],[-41,-735.1],[-46.4,-735.9]],34.6,4],[[[117.3,-664.6],[120,-655],[169.2,-637.8],[177,-659.8],[122.4,-678.9]],22.1,3],[[[1575.1,-373.8],[1602.7,-363.6],[1608.9,-380.2],[1581.3,-390.4]],22.1,6],[[[-478,-1164.7],[-433.9,-1184],[-442.1,-1203],[-486.2,-1183.8]],22.1,2],[[[2309.3,-724.1],[2319.6,-715.3],[2328,-723.1],[2335.8,-733.1],[2344.1,-747.3],[2352.2,-778],[2326.1,-785.9],[2320.8,-768],[2332.8,-764.7],[2329.3,-752.8],[2323.7,-740.8]],15.8,5],[[[247.7,-494.4],[242.6,-486.2],[250.7,-481.1],[242,-467.1],[233.8,-472.2],[228.7,-464],[215.1,-472.5],[220.3,-480.7],[211.6,-486],[220.4,-500.1],[229,-494.7],[234.2,-502.9]],22.1,2],[[[3966.2,-1141.2],[4043.8,-1092.7],[4049.2,-1101.3],[3971.5,-1149.8]],15.8,6],[[[1445.2,-336.3],[1454.7,-303.4],[1471.2,-308.2],[1467.5,-321.1],[1477.5,-324],[1471.7,-343.9]],15.8,0],[[[2842.7,-1669.5],[2856.1,-1665.1],[2868.3,-1702.7],[2854.9,-1707]],78.8,5],[[[3132.5,-836.2],[3134.8,-825.5],[3144.1,-827.5],[3145.7,-820.2],[3156.7,-822.6],[3154.9,-831],[3163.5,-832.9],[3165.3,-824.7],[3176,-827],[3174.4,-834.7],[3184,-836.8],[3181.7,-847.1]],15.8,6],[[[3461.9,-1897.3],[3475.9,-1885.2],[3499.4,-1912.3],[3487.9,-1922.2],[3475.4,-1907.8],[3472.9,-1910]],78.8,5],[[[4274.2,-1321],[4288.5,-1315],[4299.5,-1340.9],[4285.2,-1346.9]],34.6,1],[[[2490,-903.4],[2511.2,-889.3],[2516.5,-897.2],[2495.3,-911.4]],53.5,5],[[[2096.7,-623.6],[2103.6,-588.8],[2120.5,-592.2],[2113.7,-627]],22.1,3],[[[3845.9,-1271.3],[3858.8,-1271.6],[3858.4,-1290.2],[3845.5,-1289.9]],53.5,0],[[[1219.5,-616.7],[1230.6,-611.8],[1241.1,-635.8],[1230,-640.7]],53.5,4],[[[3829.4,-1604.4],[3835.8,-1611.4],[3831.9,-1615],[3838.8,-1622.7],[3831.8,-1629.1],[3825.1,-1621.8],[3821.1,-1625.5],[3814.4,-1618.2]],78.8,3]]};var Ye=Kn.north[0][0],jm=Kn.north[1][0]-Ye,dn=Kn.north.at(-1)[0];function $h(i,t){let e=(ee.clamp(t,Ye,dn-.001)-Ye)/jm,n=Math.floor(e);return ee.lerp(i[n][1],i[n+1][1],e-n)}var je=i=>$h(Kn.north,i),An=i=>$h(Kn.south,i),re=i=>je(i)-50-21*Math.exp(-Math.pow(i/220,2)),Gt=9.32,xn=i=>re(i)-40-23*Math.exp(-Math.pow(i/185,2));function Qn(i,t,e,n,s,r=8){let o=[],a=[],l=[],c=Math.ceil((n-e)/r);for(let u=0;u<=c;u++){let f=e+(n-e)*u/c,[d,g]=s(f);if(o.push(f,d[0],d[1],f,g[0],g[1]),a.push(f/3.5,0,f/3.5,Math.hypot(d[0]-g[0],d[1]-g[1])/3.5),u){let x=u*2;l.push(x-2,x-1,x,x-1,x+1,x)}}let h=new ue;return h.setAttribute("position",new Wt(o,3)),h.setAttribute("uv",new Wt(a,2)),h.setIndex(l),h.computeVertexNormals(),ge(i,h,t)}function Mo(i,t){let e=t-An(i),s=(152*Math.exp(-Math.pow((i-1840)/620,2))+111*Math.exp(-Math.pow((i-2780)/490,2))+50*Math.exp(-Math.pow((i-800)/420,2)))*Math.exp(-Math.pow((e-325)/228,2))*Math.min(1,Math.max(0,e)/110),r=Math.min(1,Math.max(0,e)/800)*(86+26*Math.sin(i*.005+t*.0019)+15*Math.cos(i*.014-t*.006)),o=Math.min(1,Math.max(0,e)/130)*(5*Math.sin(i*.046+t*.019)+3*Math.sin(t*.051));return-.4+s+r+o}function t2(i,t){let e=Te(i,"\u78E8\u57FA\u5C71\u53CA\u6C5F\u5357\u5761\u5730"),n=new ze(1,1,190,62),s=n.attributes.position,r=new Float32Array(s.count*3);for(let f=0;f<s.count;f++){let d=-1750+(s.getX(f)+.5)*6810,g=An(d)+2+(.5-s.getY(f))*2200,x=Mo(d,g);s.setXYZ(f,d,x,g);let m=.7+.18*Math.sin(d*.021+g*.062)+.09*Math.cos(d*.031-g*.12);r.set([m*.84,m,m*.93],f*3)}n.setAttribute("color",new Re(r,3)),n.computeVertexNormals();let o=new Fi({color:"#314840",vertexColors:!0,side:he});o.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 hillside;`).replace("#include <begin_vertex>",`#include <begin_vertex>
hillside=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 hillside;`).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        vec2 p=hillside.xz;
        float hillGlow=exp(-dot((p-vec2(1760.,980.))/vec2(248.,154.),(p-vec2(1760.,980.))/vec2(248.,154.)));
        float second=exp(-dot((p-vec2(1985.,895.))/vec2(201.,110.),(p-vec2(1985.,895.))/vec2(201.,110.)));
        float ripple=pow(.61+.39*sin(p.x*.032+p.y*.021+sin(p.y*.046)),3.0);
        float seams=.61+.39*sin(p.y*.137+p.x*.151);
        totalEmissiveRadiance+=hillGlow*ripple*seams*vec3(.017,.050,.044)
          +second*(.44+.56*ripple)*vec3(.009,.025,.044);
      `)},ge(e,n,o),Qn(e,t("\u6C5F\u5357\u6D45\u6EE9","#464640",{surface:"rock",side:he}),Ye,dn,f=>[[-.48,An(f)-2],[Math.max(1.15,Mo(f,An(f)+28)),An(f)+28]],16);let a=[],l=Jn(217);for(let f=0;f<120;f++){let d=1e3+l()*1940,g=An(d)+36+l()*490;Math.sin(d*.012+g*.07)<-.1||a.push({pos:[d,Mo(d,g)+.2,g],scale:[.48,.39,.48],color:new kt(f%6===0?"#c6ad84":f%3===0?"#5e9c97":"#285661").multiplyScalar(.85+l()*2.3)})}ke(e,new un(1,6,4),new Zn({color:"#ffffff"}),a);let c=new ue,h=[],u=[];for(let f=0;f<=130;f++){let d=-8200+f*155,g=118+43*Math.sin(d*.0017+.38)+24*Math.sin(d*.0041+2.1)+15*Math.cos(d*.0083),x=-2800-.16*d+250*Math.sin(d*.00132+.7);if(h.push(d,0,x+400,d,g,x,d,0,x-620),f){let m=f*3;u.push(m-3,m,m-2,m-2,m,m+1,m-2,m+1,m-1,m-1,m+1,m+2)}}c.setAttribute("position",new Wt(h,3)),c.setIndex(u),c.computeVertexNormals(),ge(e,c,t("\u57CE\u533A\u80CC\u540E\u7684\u8FDC\u5C71","#364451",{side:he}))}function e2(i){let t=Jn(73),e=[],n=[],s=[],r=["#223a26","#354427","#435030","#27382f","#53604a","#515437","#314236"];function o(u,f,d,g,x){let m=g*(.88+t()*.32),p=(t()-.5)*.76;s.push({pos:[u,d+m*.33,f],scale:[m*.032,m*.66,m*.03],rotation:[p*.17,0,p*.24]});for(let y=0;y<(g>5?20:12);y++){let v=t()*Math.PI*2,_=t()*m*.34,b=m*(.108+t()*.12),T=new kt(r[Math.floor(t()*r.length)]);if(x&&T.lerp(new kt("#8c844b"),t()*.24),e.push({pos:[u+Math.cos(v)*_,d+m*.65+t()*m*.37,f+Math.sin(v)*_],scale:[b*(.85+t()*.4),b*(.9+t()*.48),b*(.88+t()*.4)],rotation:[t(),v,t()],color:T}),Math.abs(u)<265||u>2300&&u<2780){let w=new kt("#c6c3a8").lerp(T,.28);for(let R of[v,v+Math.PI*.49])n.push({pos:[u+Math.cos(v)*_,d+m*.73+y%6*m*.054,f+Math.sin(v)*_],scale:[b*3.2,b*2.75,1],rotation:[(t()-.5)*.87,R,(t()-.5)*.61],color:w})}}}for(let u=Ye+25;u<dn-30;u+=6.2+11*t()){let f=re(u)-12-t()*18;(u<-33||u>26)&&o(u,f,Gt-.08,4.1+t()*6.2,u>-75&&u<75),t()>.2&&(u<-30||u>48)&&o(u+3.4,re(u)-36-t()*12,Gt,3.5+t()*7.2,t()>.8),t()>.45&&o(u,re(u)+11+t()*24,4.2,2.7+t()*4.7,!1)}for(let u=0;u<1250;u++){let f=-1310+t()*6180,d=An(f)+22+t()*1050;o(f,d,Mo(f,d)-.6,3.2+t()*6.4,u%8===0)}let a=new eo(1,1),l=a.attributes.position;for(let u=0;u<l.count;u++){let f=l.getX(u),d=l.getY(u),g=l.getZ(u),x=1+.32*Math.sin(f*9.1+g*10.5+d*20.5)*Math.cos(g*17+d*5);l.setXYZ(u,f*x,d*x,g*x)}let c=a.getAttribute("normal");for(let u=0;u<l.count;u++){let f=l.getX(u),d=l.getY(u),g=l.getZ(u),x=Math.hypot(f,d,g);c.setXYZ(u,f/x,d/x,g/x)}ke(i,a,new Fi({color:"#ffffff"}),e);let h=ki(256,256,(u,f,d)=>{let g=Jn(89);for(let x=0;x<670;x++){let m=g()*Math.PI*2,p=Math.pow(g(),.55),y=f*.5+Math.cos(m)*p*(f*.47),v=d*.5+Math.sin(m)*p*(d*.45),_=2+g()*8,b=1+g()*4.2,T=["#374e30","#51683b","#5d7242","#293e2d","#6a7650","#4d623c","#87906b"];u.fillStyle=T[x%T.length],u.beginPath(),u.ellipse(y,v,_,b,g()*Math.PI,0,Math.PI*2),u.fill()}});ke(i,new ze(1,1),new Fi({color:"#ffffff",map:h,alphaTest:.44,side:he}),n),ke(i,new qe(.46,1,1,7),new Fi({color:"#423731"}),s)}function n2(i){let t=Jn(931+i*983),e=512,n=768,s=64,r=48,o=["#404b55","#595147","#3d4750","#4a5354","#4d545e","#5c554c","#364450"][i],a=document.createElement("canvas"),l=document.createElement("canvas");a.width=l.width=e,a.height=l.height=n;let c=a.getContext("2d"),h=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,e,n),h.fillStyle="#000",h.fillRect(0,0,e,n);for(let f=0;f<17500;f++)c.fillStyle=f%2?"rgba(190,180,171,.073)":"rgba(14,21,27,.078)",c.fillRect(t()*e,t()*n,.65+t()*2.7,1+t()*5.1);for(let f=0;f<16;f++){let d=f*r;c.fillStyle="rgba(13,21,32,.64)",c.fillRect(0,d+38,e,3.8),c.fillStyle="rgba(214,210,204,.20)",c.fillRect(0,d+41.8,e,2.1);for(let g=0;g<8;g++){let x=g*s,m=t()<.33+i*.03,p=["#ffc680","#eac7a2","#ffd9a9","#a9c9d6","#ffac65","#ffffe2","#95b4d0"][Math.floor(t()*7)],y=i===6||i===3;c.fillStyle="rgba(133,145,154,.23)",c.fillRect(x+1,d,2.5,r),c.fillStyle="rgba(12,18,31,.31)",c.fillRect(x+4,d,.9,r),c.fillStyle="#252b36",c.fillRect(x+8,d+3,y?50:49,34),c.fillStyle=m?"#89755b":["#172534","#2c3641","#263444"][g%3],c.fillRect(x+12,d+7,y?44:38,26),m&&(h.fillStyle=p,h.globalAlpha=.28+t()*.72,h.fillRect(x+12,d+7,y?44:38,26),h.globalAlpha=1,h.fillStyle=i%2?"#8b7158":"#746352",h.fillRect(x+13+(t()>.5?25:0),d+7,10+t()*8,25),h.fillStyle="#1c2329",h.fillRect(x+28,d+7,2,28),h.fillRect(x+10,d+28,48,1.5)),c.fillStyle="rgba(9,17,27,.76)",c.fillRect(x+27,d+6,2,30),c.fillRect(x+11,d+26,44,1.5),i%3!==0&&(c.fillStyle="rgba(180,178,168,.27)",c.fillRect(x+7,d+36,50,2.8),c.fillStyle="rgba(12,20,30,.45)",c.fillRect(x+5,d+28,2,11),c.fillRect(x+55,d+28,1.5,11))}}function u(f){let d=new pi(f);return d.colorSpace=Fe,d.wrapS=d.wrapT=Un,d.anisotropy=8,d}return new Tn({map:u(a),emissiveMap:u(l),emissive:"#e5d6c9",emissiveIntensity:.86,color:"#dedbe0",roughness:.79,side:he})}function Zh(i,t,e,n,s,r,o){let a=[],l=[],c=[],h=o*.169;for(let g=0;g<n.length;g++){let[x,m]=n[g],[p,y]=n[(g+1)%n.length],v=a.length/3,_=h+Math.hypot(p-x,y-m)/(o===6?24:32);a.push(x,r,m,p,r,y,p,r+s,y,x,r+s,m),l.push(h,.04,_,.04,_,.04+s/51.2,h,.04+s/51.2),c.push(v,v+1,v+2,v,v+2,v+3),h=_}let u=new ue;u.setAttribute("position",new Wt(a,3)),u.setAttribute("uv",new Wt(l,2)),u.setIndex(c),u.computeVertexNormals(),ge(i,u,t);let f=new hn(n.map(([g,x])=>new rt(g,-x))),d=new xs(f);d.rotateX(-Math.PI/2),ge(i,d,e,0,r+s,0)}function i2(i,t){let e=Te(i,"\u6CBF\u6C5F\u5927\u9053\u4E0E\u5C42\u53E0\u8857\u533A"),n=Array.from({length:7},(c,h)=>n2(h)),s=t("\u57CE\u5E02\u5C4B\u9762","#363843",{side:he}),r=["#ffc17b","#a8d3f7","#d4a774"].map(c=>t(c,c,{emissive:c,emissiveIntensity:1.35})),o=Jn(30),a=[];for(let[c,h,u]of Kn.buildings){let f=c.reduce((x,m)=>x+m[0],0)/c.length,d=c.reduce((x,m)=>x+m[1],0)/c.length;if(f>-70&&f<155&&d>-158&&d<-52&&h>38)continue;let g=Gt+.016*Math.max(0,je(f)-d-210);if(Zh(e,n[u],s,c,h,g,u),h>33&&o()>.54&&(a.push({pos:[f,g+h+1.12,d],scale:[4+o()*6,1.9,4+o()*7]}),o()>.38))for(let x=0;x<c.length;x++){let[m,p]=c[x],[y,v]=c[(x+1)%c.length];Math.hypot(m-y,p-v)>7&&ve(e,r[u%3],[m,g+h+.02,p],[y,g+h+.02,v],.17,.24)}}let l=[[-146,-144,34,30,88,4],[-99,-119,29,24,116,0],[-58,-142,34,27,97,4],[28,-106,33,27,93,6],[77,-126,30,29,122,1],[133,-117,35,26,99,5],[169,-116,24,23,74,2],[221,-84,32,26,85,0],[296,-106,28,27,111,4],[358,-97,27,31,104,2],[420,-119,33,25,81,1]];for(let[c,h,u,f,d,g]of l){let x=-.22+.46*o(),m=Math.cos(x),p=Math.sin(x),y=(_,b)=>[c+_*m+b*p,h-_*p+b*m],v=[y(-u/2,-f/2),y(u/2,-f/2),y(u/2,f/2),y(-u/2,f/2)];if(Zh(e,n[g],s,v,d,Gt,g),g===6){let _=t("\u73BB\u7483\u5E55\u5899\u7AD6\u5411\u5A92\u4F53\u706F","#6da4d1",{emissive:"#3782c6",emissiveIntensity:1.22});for(let b=0;b<=18;b++){let T=b/18,[w,R]=y((T-.5)*u,f/2+.12),S=Gt+d-3.4+6.8*Math.pow((T-.5)*2,2);ve(e,_,[w,Gt+6,R],[w+(T-.5)*1,S,R],.115,.17)}At(e,s,c,Gt+d+.42,h,10,.9,15);continue}for(let _=0;_<4;_++){let b=v[_],T=v[(_+1)%4];if(ve(e,r[g%3],[b[0],Gt+d+.2,b[1]],[T[0],Gt+d+.2,T[1]],.31,.49),g===4||g===1)for(let w=1;w<3;w++){let R=Gt+d-w*3.4;ve(e,r[g%3],[b[0],R,b[1]],[T[0],R,T[1]],.13,.2)}}At(e,s,c,Gt+d+1.3,h,u*.62,2.6,f*.42).rotation.y=x}ke(e,new Pe,s,a),vi(e)}function s2(i,t){let e=Te(i,"\u6EE8\u6C5F\u516C\u56ED\u9632\u6D2A\u5CB8\u7EBF\u548C\u6CBF\u6C5F\u5927\u9053"),n=t("\u6C5F\u5CB8\u62A4\u5761\u77F3","#766759",{surface:"revetment",side:he}),s=t("\u5B63\u8282\u6027\u9732\u6EE9","#6b6559",{surface:"rock",side:he}),r=t("\u6C5F\u6EE9\u6B65\u9053\u82B1\u5C97\u5CA9","#9e9280",{surface:"tile",side:he}),o=t("\u6EE8\u6C5F\u5E7F\u573A","#938775",{surface:"tile",side:he}),a=t("\u6CBF\u6C5F\u516C\u56ED\u5730\u88AB","#303b2c",{surface:"rock",side:he}),l=t("\u6CBF\u6C5F\u5927\u9053\u6CA5\u9752","#292f37",{surface:"rock",side:he}),c=t("\u680F\u6746\u94C1\u4EF6","#494845",{metalness:.25}),h=t("\u6CBF\u6C5F\u6276\u624B\u6696\u5149","#a28669",{emissive:"#ad6933",emissiveIntensity:.38}),u=t("\u6EE8\u6C5F\u8DEF\u706F","#fff1cf",{emissive:"#ffb76f",emissiveIntensity:3.4}),f=t("\u6B65\u9053\u4FA7\u5149","#edb777",{emissive:"#ff8f35",emissiveIntensity:1.4});Qn(e,s,Ye,dn,b=>[[-.7,je(b)+1],[1.6,je(b)-7]]),Qn(e,r,Ye,dn,b=>[[1.6,je(b)-7],[1.64,je(b)-12.4]]),Qn(e,n,Ye,dn,b=>[[1.64,je(b)-12.4],[Gt-.13,re(b)+5]]),Qn(e,o,Ye,dn,b=>[[Gt-.13,re(b)+5],[Gt-.12,re(b)-7]]),Qn(e,a,Ye,dn,b=>[[Gt-.13,re(b)-7],[Gt-.16,xn(b)+13]]),Qn(e,l,Ye,dn,b=>[[Gt-.17,xn(b)+12.9],[Gt-.16,xn(b)-13.2]]),Qn(e,o,Ye,dn,b=>[[Gt-.13,xn(b)-13],[Gt-.14,xn(b)-18]]),Qn(e,a,Ye,dn,b=>[[Gt-.16,xn(b)-18],[Gt-.37,-3900]],20);let d=[],g=[],x=[],m=[],p=ki(96,96,(b,T,w)=>{let R=b.createRadialGradient(T/2,w/2,0,T/2,w/2,T/2);R.addColorStop(0,"rgba(255,194,115,.85)"),R.addColorStop(.26,"rgba(246,157,72,.46)"),R.addColorStop(.7,"rgba(231,112,39,.11)"),R.addColorStop(1,"rgba(225,101,23,0)"),b.fillStyle=R,b.fillRect(0,0,T,w)}),y=new Zn({map:p,transparent:!0,opacity:.34,depthWrite:!1,blending:hs,side:he}),v=new ze(1,1),_=[];for(let b=Ye+9;b<dn-10;b+=4){let T=re(b)+4.25;m.push({pos:[b,Gt+.44,T],scale:[.1,1.08,.1]}),Math.round((b-Ye-9)/4)%2===0&&(ve(e,h,[b,Gt+.97,T],[b+8,Gt+.97,re(b+8)+4.25],.055,.07),ve(e,c,[b,Gt+.27,T],[b+8,Gt+.27,re(b+8)+4.25],.04,.06))}for(let b=Ye+15;b<dn-15;b+=23.5){let T=re(b)-3.9;d.push({pos:[b,Gt+2.22,T],scale:[.095,4.4,.095]}),g.push({pos:[b,Gt+4.45,T-.16],scale:[.19,.12,.58]}),b>-170&&b<290&&(At(e,c,b,Gt+.16,T,.3,.56,.3),ve(e,c,[b,Gt+3.94,T],[b,Gt+4.45,T-.43],.064));let w=xn(b)+.27,R=xn(b+6)+.27;ve(e,h,[b,Gt-.121,w],[b+6,Gt-.121,R],.065,.076);let S=re(b)+4.88;x.push({pos:[b,Gt-.06,S],scale:[1.1,.075,.063]}),_.push({pos:[b,Gt+.015,T+1.4],scale:[9.2,8.2,1],rotation:[-Math.PI/2,0,0]})}ke(e,new qe(.72,1,1,8),c,d),ke(e,new Pe,c,m),ke(e,new Pe,u,g),ke(e,new Pe,f,x),ke(e,v,y,_);for(let b of[-32,-23,-14,-4,6,15,24]){let T=re(b)+5.55,w=re(b+4)+5.55;ve(e,f,[b,Gt-.045,T],[b+4,Gt-.045,w],.08,.13)}for(let b of[-75,-31,35,80,173,2330,2380,2460,2580]){let T=re(b)+.55,w=-Math.atan((re(b+1)-re(b-1))/2);for(let R of[-.38,-.14,.12])At(e,t("\u6B65\u9053\u6728\u6905","#644733",{surface:"wood"}),b,Gt+.43,T+R,2.25,.09,.17).rotation.y=w;for(let R of[-.77,.77])At(e,c,b+R,Gt+.21,T,.093,.44,.59).rotation.y=w;At(e,t("\u6B65\u9053\u6728\u6905","#644733",{surface:"wood"}),b,Gt+.71,T-.45,2.25,.16,.1).rotation.y=w}for(let b of[-132,68,2454,2653])for(let T=0;T<17;T++){let w=re(b)+5+T*1.5;At(e,o,b,Gt-.18-T*.391-.165,w,9.3,.37,1.55)}vi(e)}function Jh(i,t){t2(i,t),s2(i,t),i2(i,t),e2(i)}function Kh(i,t,{x:e=0,y:n,z:s,width:r,depth:o,rise:a,lift:l,style:c="pavilion",ribs:h=!0}){let u=c==="pavilion",f=i.mat(`\u5C4B\u74E6 ${c}`,u?"#716052":"#514a42",{side:he,surface:"tile",roughness:.71,normal:.49,emissive:"#a85123",emissiveIntensity:.22}),d=i.mat(`\u6A90\u53E3 ${c}`,u?"#a3854f":"#534a3f",{surface:"wood",roughness:.76,metalness:u?.19:0,emissive:u?"#df832f":"#000000",emissiveIntensity:u?.83:0}),g=i.mat(`\u6EF4\u6C34\u74E6 ${c}`,u?"#7c755f":"#504e45",{surface:"tile",normal:.33}),x=i.mat(`\u693D\u6728 ${c}`,u?"#79432b":"#4e4033",{surface:"wood",normal:.61,emissive:"#bf5d21",emissiveIntensity:.48}),m=i.mat("\u6A90\u53E3\u4E0B\u6CBF\u7167\u660E","#dfac6a",{emissive:"#ff9e40",emissiveIntensity:2.08}),p=r/2,y=o/2;function v(_,b,T){let w=b*2-1,R=n+a*Math.pow(T,1.48)+l*Math.pow(Math.abs(w)*(1-T),6);return _<2?[e+w*p*(1-T*.39),R,s+(_?-1:1)*y*(1-T)]:[e+(_===2?1:-1)*p*(1-T*.39),R,s+w*y*(1-T)]}for(let _=0;_<4;_++){Yh(t,f,42,15,(w,R)=>v(_,w,R),{texture:(w,R,S)=>[R*(_<2?r:o)/2.9,S*(_<2?o:r)/5.8]});let b=Array.from({length:17},(w,R)=>v(_,R/16,0));if(Dn(t,d,b,r*.008),u){let w=b.map(([R,S,M])=>[R,S-.13,M]);Dn(t,m,w,r*.0032)}if(!h)continue;let T=Math.round((_<2?r:o)/(u?.275:.38));for(let w=0;w<=T;w++){let R=Array.from({length:5},(ot,vt)=>{let[G,yt,Dt]=v(_,w/T,vt/4);return[G,yt+.025*(r/14),Dt]}),S=r*(u?.003:.0035);Dn(t,g,R,S,5);let[M,U,H]=v(_,w/T,0),N=R[0],z=R[1],K=N[0]-z[0],X=N[2]-z[2],et=Math.hypot(K,X);ve(t,x,[M+K/et*.13,U-.09,H+X/et*.13],[z[0],z[1]-.23,z[2]],S*1.25),Qe(t,g,M+K/et*.048,U-.007,H+X/et*.048,S*1.24,S,.104,8).quaternion.setFromUnitVectors(new L(0,1,0),new L(K,0,X).normalize())}}if(ve(t,d,[e-p*.63,n+a,s],[e+p*.63,n+a,s],r*.025),u)for(let _ of[-1,1]){Dn(t,d,[[e+_*p*.51,n+a,s],[e+_*p*.64,n+a+l*.32,s],[e+_*p*.66,n+a+l*.72,s]],r*.013);for(let b of[0,1]){let[T,w,R]=v(b,_>0?1:0,0),S=b?1:-1;Dn(t,d,[[T-_*.54,w-.43,R],[T,w+.04,R],[T+_*.31,w+.46,R+S*.13],[T+_*.43,w+.92,R+S*.25]],r*.009),Dn(t,d,[[T-_*.76,w-.28,R+S*.73],[T-_*.13,w+.39,R+S*.53],[T+_*.12,w+.86,R+S*.44]],r*.006)}}}function Qh(i,t,e,n,s,r,o,a=!1){let l=document.createElement("canvas");l.width=1024,l.height=128;let c=l.getContext("2d");c.fillStyle=a?"#623e31":"#2c4448",c.fillRect(0,0,1024,128),c.strokeStyle="#c69858",c.lineWidth=3,c.strokeRect(5,9,1014,110),c.strokeRect(11,16,1002,96);for(let d=0;d<12;d++){c.save(),c.translate(44+d*85,62),c.strokeStyle=["#b39865","#897e5f","#aa985e"][d%3],c.beginPath(),c.moveTo(-36,33),c.bezierCurveTo(-18,33,-27,-33,0,-33),c.bezierCurveTo(27,-33,18,33,36,33),c.lineTo(-36,33),c.stroke();for(let g=-1;g<=1;g++)c.beginPath(),c.ellipse(g*16,-g*g*-16+12,13,9,g*.55,0,Math.PI*2),c.stroke();c.restore()}let h=new pi(l);h.colorSpace=Fe,h.anisotropy=8;let u=new Tn({map:h,roughness:.57,emissiveMap:h,emissive:"#e4c49e",emissiveIntensity:.12});u.name="\u6881\u678B\u9752\u91D1\u5F69\u753B";let f=ge(t,new ze(r,o),u,e,n,s);f.castShadow=!1}function bo(i,t,e,n,s,r=1,o=1){let a=i.mat("\u6597\u62F1\u84DD\u7EFF\u6F06","#315261",{surface:"wood",roughness:.72}),l=i.mat("\u6597\u62F1\u6D45\u91D1\u8FB9","#c0a36c",{surface:"metal",normal:.16,emissive:"#f0a447",emissiveIntensity:.46}),c=i.mat("\u6597\u62F1\u5E95\u5C42\u6731\u6F06","#6c3329",{surface:"wood"});At(t,c,e,n,s,.35*o,.2*o,.51*o);for(let h=0;h<3;h++){let u=n+(.16+h*.19)*o,f=s+r*h*.14*o,d=(.39+h*.23)*o;At(t,a,e,u,f,d,.16*o,(.52+.18*h)*o),At(t,l,e,u+.075*o,f+r*.27*o,d,.024*o,.065*o);for(let g of[-1,1])At(t,a,e+g*d*.42,u+.085*o,f,.13*o,.2*o,.42*o)}}function r2(i,t,e,n,s,r,o){let a=i.mat("\u767D\u77F3\u680F\u677F","#b1aa95",{surface:"concrete",meters:1.97,normal:.49}),l=i.mat("\u767D\u77F3\u680F\u677F\u51F8\u7EBF","#a49d89",{surface:"concrete",normal:.28}),c=(n-e)/o;for(let h=0;h<o;h++){let u=e+c*(h+.5);At(t,a,u,r+.31,s,c*.9,.54,.27);for(let f of[-1,1]){let d=Array.from({length:13},(g,x)=>{let m=x/12;return[u+(m-.5)*c*.77,r+.32+f*(.08*Math.cos(m*Xh*2)+.065),s+.155]});Dn(t,l,d,.023,4)}}}function o2(i,t,e,n,s,r,o,a){for(let l=0;l<a;l++){let c=(a-l)*n/a;At(i,t,e,c*.5,s+(l+.5)*o/a,r,c,o/a+.035)}}function a2(i,t,e,n,s,r){let o=i.mat("\u6731\u7EA2\u706F\u7B3C","#a83721",{emissive:"#a92b15",emissiveIntensity:.37,roughness:.74}),a=i.mat("\u706F\u7B3C\u94DC\u7B8D","#c08d48",{metalness:.32});qh(t,o,e,n,s,r,r*1.07,r),Qe(t,a,e,n+r,s,r*.38,r*.38,.07,10),Qe(t,a,e,n-r,s,r*.37,r*.3,.13,10),ve(t,a,[e,n+r,s],[e,n+r*1.84,s],.023)}function tu(i,t){let e={mat:t},n=Te(i,"\u9752\u77F3\u987B\u5F25\u5EA7\u4E0E\u6C49\u767D\u7389\u680F"),s=t("\u987B\u5F25\u5EA7\u9752\u77F3","#a6a094",{surface:"concrete",meters:1.98,normal:.53}),r=t("\u9752\u77F3\u6D6E\u96D5","#b8ad9b",{surface:"concrete",meters:1.43,normal:.64});At(n,s,0,1.42,-6.7,28.4,2.84,20.8),At(n,r,0,2.46,-6.7,29.6,.38,21.7),At(n,s,0,3.01,-6.7,30.5,.38,22.1),o2(n,s,0,3.11,4.15,7.2,6.5,16);let o=At(n,r,0,1.65,7.43,1.45,.21,7.34);o.rotation.x=.441;let a=t("\u987B\u5F25\u5EA7\u6D6E\u96D5\u5377\u4E91","#a39a8b",{surface:"concrete",roughness:.83});for(let y=0;y<28;y++){let v=(y-13.5)*1.014;if(Math.abs(v)<4.1)continue;let _=Array.from({length:13},(b,T)=>{let w=T/12*Math.PI*2.22,R=.055+.16*T/12;return[v+R*Math.cos(w),2.23+R*Math.sin(w)*.45,4.174]});Dn(n,a,_,.033,5)}for(let y of[-1,1]){jh(e,n,y*4,4,y*14.7,4,3.2,.87,"stone",7),r2(e,n,y*4,y*14.7,4.15,3.2,7),jh(e,n,y*14.72,4,y*14.72,-17.3,3.2,.87,"stone",12),ve(n,r,[y*3.65,3.93,4.2],[y*3.65,.56,10.6],.24);for(let v=0;v<8;v++)At(n,s,y*3.65,3.42-v*.4,4.2+v*.83,.25,.62,.26)}let l=Te(i,"\u9547\u6C5F\u9601\u56DB\u5C42\u6A90\u4E0E\u76D8\u9F99\u67F1"),c=t("\u6731\u6F06\u67F1","#93442c",{surface:"wood",repeat:[1,3],roughness:.57,normal:.31,emissive:"#a54b25",emissiveIntensity:.33}),h=t("\u67F1\u4E0A\u76D8\u9F99\u6D6E\u96D5","#9e633e",{surface:"wood",normal:.41,emissive:"#9f562d",emissiveIntensity:.27}),u=t("\u6DF1\u8272\u683C\u6247","#4b332b",{surface:"wood",meters:[1.42,2.7],normal:.55}),f=t("\u6A90\u4E0B\u7070\u767D\u7C89\u5899","#c9b49a",{surface:"concrete",meters:2.8,normal:.29}),d=t("\u8D70\u91D1\u5F69\u7ED8","#b49057",{roughness:.45,emissive:"#af6b23",emissiveIntensity:.23}),g=t("\u9752\u7EFF\u8272\u989D\u678B","#365959",{surface:"wood",normal:.44}),x=t("\u683C\u7A97\u5185\u6696\u5149","#b17c53",{emissive:"#e3974a",emissiveIntensity:1.12}),m=t("\u683C\u6247\u95E8\u69DB\u4E0E\u6D6E\u96D5","#674539",{surface:"wood",meters:2.5,normal:.53});for(let[y,v]of[[3.2,19.1,13.2,5.3],[8.8,16.7,11.7,4.65],[13.65,13.4,9.5,3.95],[17.75,10.9,7.6,3.8]].entries()){let[_,b,T,w]=v,R=-6.7,S=_+w,M=Te(l,`\u7B2C ${y+1} \u5C42\u95E8\u7A97\u53CA\u6597\u62F1`);At(M,u,0,_+w*.48,R,b*.73,w*.96,T*.74);for(let H of[-1,1]){let N=R+H*T/2;for(let z=0;z<=4;z++){let K=(z/4-.5)*b;Qe(M,c,K,_+w/2,N,.25,.3,w,12);let X=Array.from({length:20},(ot,vt)=>{let G=vt*.81;return[K+Math.cos(G)*.278,_+.31+vt/19*(w-.65),N+Math.sin(G)*.278]});if(Dn(M,h,X,.05,4),At(M,f,K,_+.11,N,.7,.21,.71),bo(e,M,K,S-.98,N+H*.19,H,y?.85:1.02),z>3)continue;let et=K+b*.125,q=b*.25;At(M,f,et,_+w*.43,N-H*.59,q,w*.82,.23),At(M,u,et,_+w*.42,N-H*.42,q*.78,w*.72,.18),At(M,z%3!==1||y===1?x:u,et,_+w*.53,N-H*.3,q*.69,w*.42,.05);for(let ot=-3;ot<=3;ot++)At(M,u,et+ot*q*.091,_+w*.53,N-H*.215,.1,w*.44,.13);for(let ot of[.28,.41,.62,.78])At(M,m,et,_+w*ot,N-H*.15,q*.76,.11,.13);for(let ot=0;ot<4;ot++){let vt=et+(ot-1.5)*q*.155;At(M,m,vt,_+w*.244,N-H*.151,q*.136,w*.052,.16)}bo(e,M,et,S-.95,N+H*.18,H,y?.7:.82)}At(M,c,0,S-.57,N,b+.83,.62,.52),At(M,g,0,S-.49,N+H*.277,b+.65,.31,.042),H===1&&Qh(e,M,0,S-.85,N+.3,b*.95,.38,y%2===0);for(let z=0;z<29;z++){let K=(z/28-.5)*b,X=At(M,d,K,S-.48,N+H*.306,.15,.15,.044);X.rotation.z=Math.PI/4}if(y<2)for(let z=0;z<4;z++)a2(e,M,(z/3-.5)*b*.82,S-1.39,N+H*.13,y?.35:.43)}for(let H of[-1,1]){let N=H*b*.5;for(let z of[-.25,0,.25])Qe(M,c,N,_+w*.5,R+T*z,.23,.29,w,12);for(let z=0;z<4;z++){let K=R+(z-1.5)*T*.25,X=N-H*.34,et=T*.25;At(M,u,X,_+w*.46,K,.18,w*.83,et*.93),At(M,(y+z)%5===2?u:x,X+H*.11,_+w*.54,K,.07,w*.41,et*.82);for(let q=-2;q<=2;q++)At(M,u,X+H*.16,_+w*.54,K+q*et*.15,.11,w*.45,.074);for(let q of[.31,.48,.65,.76])At(M,m,X+H*.17,_+w*q,K,.11,.09,et*.85)}At(M,g,N,S-.53,R,.37,.41,T+.4)}let U=Te(l,`\u7B2C ${y+1} \u5C42\u6B47\u5C71\u74E6\u9876`);Kh(e,U,{y:S,z:R,width:b+(y?3.9:5.2),depth:T+4.8,rise:y===3?3.64:1.42,lift:1.37-y*.068})}At(l,c,0,16.09,-1.44,2.62,3.06,.21),Ks(l,"\u93AE\u6C5F\u95A3",0,16.09,-1.315,2.25,2.78,{vertical:!0,serif:!0,backing:"#3d2721",glow:.18});let p=Te(i,"\u9547\u6C5F\u9601\u524D\u724C\u697C \xB7 \u6B63\u989D\u548C\u6A90\u4E0B\u6597\u62F1");for(let y of[-7.75,-4.47,4.47,7.75])Qe(p,c,y,2.82,16.15,.268,.338,5.61,18),Qe(p,s,y,.135,16.15,.41,.445,.27,16),bo(e,p,y,5.47,16.25,1,1.04);At(p,c,0,5.68,16.12,16.9,.43,.49);for(let y of[-1,1])At(p,g,y*6.12,4.96,16.23,3.25,.68,.35),Qh(e,p,y*6.12,4.96,16.423,3.14,.55);At(p,d,0,5.114,16.27,8.89,1.43,.27),Ks(p,"\u93AE\u6C5F\u95A3",0,5.114,16.421,8.54,1.22,{ink:"#e5bd71",backing:"#413a32",serif:!0,glow:.19});for(let y of[-6.73,-3.13,-1.64,0,1.64,3.13,6.73])bo(e,p,y,5.87,16.47,1,.96);Kh(e,p,{y:6.26,z:16.16,width:18.24,depth:4.75,rise:1.3,lift:.69})}function jh(i,t,e,n,s,r,o,a,l,c){let h=i.mat("\u6C49\u767D\u7389\u680F\u6746","#c1b7a1",{roughness:.86});for(let u=0;u<=c;u++){let f=u/c,d=ee.lerp(e,s,f),g=ee.lerp(n,r,f);At(t,h,d,o+a*.5,g,.25,a,.27),At(t,h,d,o+a,g,.34,.13,.35)}ve(t,h,[e,o+a*.67,n],[s,o+a*.67,r],.14)}function So(i,t,e){let n=ee.lerp(je(i),An(i),e),s=ee.lerp(je(i+3),An(i+3),e),r=ee.lerp(je(i-3),An(i-3),e),o=Math.atan2(s-r,6);return{x:i,z:n,angle:o,y:.22+Math.sin(t*1.27)*.13}}function eu(i,t){let e=Te(i,"\u6EE8\u6C5F\u591C\u6E38\u8239"),n=t("\u6E38\u8F6E\u767D\u8272\u8237\u677F","#bdc7c8",{roughness:.49,metalness:.18}),s=t("\u6E38\u8F6E\u4E0B\u90E8\u8239\u58F3","#172e40",{roughness:.53,metalness:.25}),r=t("\u6E38\u8F6E\u8239\u8237\u9632\u649E\u6761","#14212a",{roughness:.79}),o=t("\u6E38\u8F6E\u7532\u677F\u6728\u8272","#655343",{surface:"wood",roughness:.68}),a=t("\u7532\u677F\u62A4\u680F","#a5b4b6",{metalness:.44,roughness:.54}),l=t("\u6DF1\u8272\u9A7E\u9A76\u8231\u7A97","#233947",{metalness:.35,roughness:.25}),c=t("\u6696\u8272\u8231\u7A97","#d49c5b",{emissive:"#f0a45c",emissiveIntensity:1.85}),h=t("\u6697\u8272\u8231\u7A97","#323e4d",{roughness:.42}),u=t("\u6E38\u8F6E\u7532\u677F\u6696\u5149","#ffc890",{emissive:"#ffad57",emissiveIntensity:3.1}),f=t("\u6E38\u8F6E\u6C34\u7EBF\u84DD\u8272\u53CD\u5149","#7daed8",{emissive:"#5299dd",emissiveIntensity:2}),d=t("\u6E2F\u8237\u706F","#d4403c",{emissive:"#ff2c27",emissiveIntensity:4.3}),g=t("\u53F3\u8237\u706F","#408f6e",{emissive:"#42f586",emissiveIntensity:3}),x=t("\u6551\u751F\u5708\u6A59\u7EA2\u7EC7\u5E26","#a73e2b",{roughness:.75}),m=[[-25,2.9],[-22,4.8],[-15,5.5],[-6,5.75],[7,5.76],[15,5.25],[20,4.12],[24.2,2.64],[27,.16]];function p(y,v,_,b,T){let w=new hn(m.map(([S,M])=>new rt(S*y,M*v)).concat(m.slice().reverse().map(([S,M])=>new rt(S*y,-M*v)))),R=new gi(w,{depth:b,steps:1,bevelEnabled:!0,bevelSegments:2,bevelSize:.23,bevelThickness:.18});R.rotateX(-Math.PI/2),ge(e,R,T,0,_,0)}p(.984,.92,-.62,2.53,s),p(1,1,1.69,1.8,n),p(.94,.95,3.39,.24,o);for(let y of[-1,1]){let v=m.map(([_,b])=>[_,3.78,y*b]);for(let _=1;_<v.length;_++){let b=v[_-1],T=v[_];ve(e,r,[b[0],2.45,b[2]],[T[0],2.45,T[2]],.13,.17),ve(e,a,[b[0],4.54,b[2]],[T[0],4.54,T[2]],.061),ve(e,f,[b[0],1.59,b[2]*1.006],[T[0],1.59,T[2]*1.006],.064,.1);let w=Math.ceil(Math.hypot(T[0]-b[0],T[2]-b[2])/1.6);for(let R=0;R<w;R++){let S=R/w;At(e,a,ee.lerp(b[0],T[0],S),4.15,ee.lerp(b[2],T[2],S),.044,.82,.052)}}for(let _ of[-21,-9,7,21])ge(e,new no(.38,.115,8,20),x,_,4.23,y*(_>17?3.9:5.62))}for(let y=0;y<3;y++){let v=4.44+y*2.23,_=y<2?4.39:3.62,b=y<2?32.7:23,T=-2.3-y*.43;At(e,n,T,v+1.12,0,b+.22,.19,_*2+.84),At(e,o,T,v-.89,0,b+1.65,.18,_*2+.96),At(e,n,T,v,0,b,2.22,_*2-.13),At(e,l,T,v+.12,0,b+.08,1.27,_*2+.055);for(let w of[-1,1]){At(e,u,T,v+1.035,w*(_+.43),b+.4,.062,.079);let R=y<2?15:11;for(let S=0;S<R;S++){let M=T+((S+.5)/R-.5)*b;At(e,(S+2*y)%6===2?h:c,M,v+.1,w*(_+.025),b/R-.29,1.18,.08),At(e,n,M+b/R*.5,v+.1,w*(_+.1),.114,1.42,.085),S%3===1&&y<2&&At(e,a,M,v-.27,w*(_+.103),b/R-.36,.038,.05)}}for(let w of[-1,1])for(let R=-2;R<=2;R++)At(e,w===1&&y===2?l:c,T+w*(b*.501),v+.15,R*_*.38,.067,1.15,_*.32)}At(e,n,-7.3,10.74,0,11,.26,6.22),At(e,l,7.2,10.35,0,3.55,1.2,5.43),At(e,n,7.2,10.98,0,4.1,.19,6.12),At(e,d,12.7,8.48,4.73,.22,.25,.3),At(e,g,12.7,8.48,-4.73,.22,.25,.3),Qe(e,a,9,12.53,0,.056,.078,2.6,7),ve(e,a,[9.02,12.9,-1.6],[9.02,12.9,1.6],.063),At(e,u,9.02,13.85,0,.19,.2,.21);for(let y of[-1,1]){let v=Ks(e,"\u957F\u6C5F\u591C\u6E38",-6.5,9.92,y*3.68,8.1,.84,{glow:.9,backing:"#29404f"});v.rotation.y=y===1?0:Math.PI}for(let y=0;y<4;y++){let v=-14.4+y*2.76;for(let _ of[-2.33,2.33])Qe(e,o,v,10.88,_,.42,.4,.115,10),Qe(e,a,v,10.55,_,.055,.057,.64,8)}return vi(e),e}function l2(i){return ki(512,512,(t,e,n)=>{let s=Jn(93+i.length*180);t.fillStyle=i==="wood"?"#9b8c79":"#92918b",t.fillRect(0,0,e,n);for(let r=0;r<27100;r++)t.fillStyle=r%3?"rgba(225,208,194,.055)":"rgba(22,27,29,.105)",t.fillRect(s()*e,s()*n,i==="wood"?6+s()*36:.6+s()*4,.5+s()*2.4);if(i==="tile"||i==="revetment")for(let r=0;r<n;r+=102.4)for(let o=-128;o<e;o+=128){let a=Math.round(r/102.4)%2*64;t.fillStyle=s()>.5?"rgba(198,192,173,.13)":"rgba(48,45,45,.10)",t.fillRect(o+a+1,r+1,125,99.7),t.strokeStyle="rgba(35,37,40,.45)",t.strokeRect(o+a,r,127,101.3),t.fillStyle="rgba(234,230,216,.37)",t.fillRect(o+a+2,r+1,124,1),i==="revetment"&&(t.fillStyle="rgba(27,30,26,.22)",t.fillRect(o+a,r+4,3,92))}if(i==="rock")for(let r=0;r<260;r++){let o=s()*e,a=s()*n,l=3+s()*27,c=t.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,r%3?"rgba(182,181,166,.24)":"rgba(31,34,30,.27)"),c.addColorStop(1,"rgba(129,129,119,0)"),t.fillStyle=c,t.fillRect(o-l,a-l,l*2,l*2)}})}function c2(){let i=new Map,t=new Map;return function(n,s,r={}){if(i.has(n))return i.get(n);let{surface:o,repeat:a,meters:l,normal:c,...h}=r;if(o&&!t.has(o)){let d=l2(o);d.wrapS=d.wrapT=Un,t.set(o,d)}let u=o?t.get(o):void 0;u&&a&&(u=u.clone(),u.repeat.set(...a),u.needsUpdate=!0);let f=new Tn({color:s,roughness:.8,...u?{map:u,bumpMap:u,bumpScale:o==="wood"?.025:.038}:{},...h});return f.name=n,i.set(n,f),f}}function h2(i,t){let e=Te(i,"\u5937\u9675\u957F\u6C5F\u5927\u6865"),[n,s]=Kn.bridge;e.position.set(n[0],0,n[1]),e.rotation.y=s;let l=Vh({group:e,DECK:24,rnd:u=>{let f=Math.sin(u*127.1+19.71)*43758.5453;return f-Math.floor(f)},font:(u,f)=>`${f} ${u}px "Microsoft YaHei",sans-serif`,glow:[],noInk:[],emissives:[],nightVisible:[],mesh:(u,f,d,g,x)=>ge(e,u,f,d,g,x),box:(u,f,d,g,x,m,p)=>At(e,p,g,x,m,u,f,d),cyl:(u,f,d,g,x,m,p,y)=>Qe(e,p,g,x,m,u,f,d,y),plane:(u,f,d,g,x,m,p=0)=>{let y=ge(e,new ze(u,f),m,d,g,x);return y.rotation.y=p,y},beam:(u,f,d,g,x)=>ve(e,x,u,f,d,g),prismX:(u,f,d,g)=>{let x=new hn(d.map(([p,y])=>new rt(-p,y))),m=new gi(x,{depth:f-u,bevelEnabled:!1,curveSegments:1});return m.rotateY(Math.PI/2),ge(e,m,g,u)},texture:ki,material:(u,f={})=>t(u+JSON.stringify(f),u,f),customMaterial:u=>new Tn({...u,roughness:.87}),emitting:(u,f)=>t(`bridge lamp ${u} ${f}`,u,{emissive:u,emissiveIntensity:f*1.1}),instance:(u,f,d)=>ke(e,u,f,d)});l.towerMaterial.color.set("#a4b1bd"),l.towerMaterial.emissive.set("#6a8d9c"),l.towerMaterial.emissiveIntensity=.43,l.cableMaterial.color.set("#8aadb8"),l.cableMaterial.emissive.set("#79b6d2"),l.cableMaterial.emissiveIntensity=.79;let c=t("\u6865\u9762\u7EA2\u8272\u6CDB\u5149","#d14139",{emissive:"#ff3727",emissiveIntensity:1.46}),h=t("\u6865\u58A9\u84DD\u7EFF\u8FD1\u6C34\u5149","#619cb4",{emissive:"#39a6d1",emissiveIntensity:.82});for(let u of[-1,1]){for(let f=-462;f<462;f+=34){let d=Math.min(34,462-f);At(e,c,f+d/2,22.96,u*10.61,d-.14,.28,.19)}for(let f of[-348,0,348])At(e,h,f,3.6,u*5.77,9.6,6.7,.26)}return vi(e),{bridge:e,info:l}}function nu(i,t,e,n){let s=Jn(216),r=[],o=[],a=[],l=[],c=["#b9bdbe","#333f4d","#776f62","#a79281","#434a58","#684240","#989290"];for(let d=0;d<e;d++){let g=d/e,x=(d%14===0?2.55:1.83)+s()*.19,m=d%14===0?10.7:4.26+s()*.75,p=d%14===0?2.9:1.27+s()*.34;r.push({pos:[0,0,0],scale:[m,p*.64,x],color:new kt(c[d%7]),t:g,width:x,length:m,height:p}),o.push({pos:[0,0,0],scale:[m*(p>2?.85:.58),p*.43,x*.91]}),a.push({pos:[0,0,0],scale:[.046,.12,x*.82]}),l.push({pos:[0,0,0],scale:[.048,.14,x*.81]})}let h=new Pe,u=[ke(i,h,t("\u8857\u9053\u8F66\u8EAB","#fff",{roughness:.53,metalness:.2}),r),ke(i,h,t("\u8857\u9053\u8F66\u7A97","#2c4252",{roughness:.39}),o),ke(i,h,t("\u8F66\u5934\u706F","#fff3d9",{emissive:"#ffd6a7",emissiveIntensity:2.4}),a),ke(i,h,t("\u8F66\u5C3E\u706F","#c62924",{emissive:"#ff3025",emissiveIntensity:2}),l)];u.forEach(d=>{d.frustumCulled=!1,d.instanceMatrix.setUsage(Th)});let f=new Ie;return d=>{for(let g=0;g<e;g++){let x=r[g],m=g%4,[p,y,v,_]=n(x.t,d,m,g);f.rotation.y=_;for(let b=0;b<u.length;b++){let T=b===2?x.length*.503:b===3?-x.length*.503:0,w=b===0?x.height*.4:b===1?x.height*.81:x.height*.43;f.position.set(p+T*Math.cos(_),y+w,v-T*Math.sin(_)),f.scale.set(...[r,o,a,l][b][g].scale),f.updateMatrix(),u[b].setMatrixAt(g,f.matrix)}}for(let g of u)g.instanceMatrix.needsUpdate=!0}}function u2(i,t){let e=["#5f4c43","#5e6369","#8b6f5c","#384b51","#858681","#394252","#815047"],n=t("\u6563\u6B65\u884C\u4EBA\u957F\u88E4","#373a43"),s=t("\u6563\u6B65\u884C\u4EBA\u9762\u8272","#a9826d"),r=[];for(let o=0;o<30;o++){let a=Te(i,"\u6EE8\u6C5F\u884C\u4EBA"),l=t(e[o%e.length],e[o%e.length]),c=.86+o%13*.014;a.scale.setScalar(c),At(a,l,0,1.16,0,.28,.53,.42),ge(a,new un(.13,8,6),s,.015,1.55,0),ge(a,new un(.118,8,5),n,-.02,1.61,0);let h=[],u=[];for(let d of[-1,1]){let g=Te(a,"");g.position.set(0,.83,d*.11),At(g,n,0,-.27,0,.133,.58,.149),At(g,n,.036,-.62,0,.2,.11,.143),h.push(g);let x=Te(a,"");x.position.set(0,1.38,d*.245),At(x,l,0,-.145,0,.13,.32,.13),At(x,s,0,-.36,0,.094,.15,.108),u.push(x)}let f=o<18?-106+o*17.7:2422+(o-18)*13.5;r.push({person:a,origin:f,legs:h,arms:u,direction:o%2?1:-1,phase:o*9.71})}return o=>{for(let{person:a,origin:l,legs:c,arms:h,direction:u,phase:f}of r){let d=l+Math.sin(o*.061+f)*20*u,g=Math.cos(o*.061+f)*u>=0?1:-1;a.position.set(d,Gt+.064+Math.abs(Math.sin(o*4.75+f))*.051,re(d)+Math.sin(f)*1.28-.3),a.rotation.y=-Math.atan2(re(d+1)-re(d-1),2)+(g<0?Math.PI:0);let x=Math.sin(o*5.1+f)*.36;for(let m=0;m<2;m++)c[m].rotation.z=m===0?x:-x,h[m].rotation.z=m===0?-x*.73:x*.73}}}function iu(i){let t=c2(),e=new ro("#a6c5ff","#514638",1.2),n=new lo("#a7bedc",1.77);n.position.set(-120,125,110),i.add(e,n);let s=Te(i,"\u5B9C\u660C\u5317\u5CB8\u4E0E\u70B9\u519B\u5C71\u4F53");Jh(s,t);let r=Te(i,"\u9547\u6C5F\u9601");r.position.set(-3,Gt,7),r.rotation.y=Math.PI-.48,tu(r,t),vi(r);let o=[[-13,16,19,214],[-8,14,-4,130],[13,17,12,240],[10,25,24,195],[-1,26,-8,182]];for(let[m,p,y,v]of o){let _=new ao("#ffb275",v,35,2);_.position.set(m,p,y),i.add(_)}let{bridge:a,info:l}=h2(i,t),c=Te(a,"\u8FC7\u6865\u8F66\u6D41"),h=nu(c,t,46,(m,p,y)=>{let v=y<2?-1:1,_=ee.euclideanModulo(m*1640+v*p*15.8,1640)-820;return[_,l.deckHeightAt(_),v*(3.44+y%2*3.63),v<0?Math.PI:0]}),u=nu(i,t,86,(m,p,y,v)=>{let _=y<2?-1:1,b=ee.euclideanModulo(m*5980+_*p*(8.8+v%9*.33),5980)-1270;return[b,Gt-.08,xn(b)+_*(3.1+y%2*4),-Math.atan2(xn(b+2)-xn(b-2),4)+(_<0?Math.PI:0)]}),f=u2(i,t),d=eu(i,t),g=Te(i,"\u822A\u9053\u6D6E\u6807");for(let m of[425,1048,2370,2530,3150]){let p=je(m)+85;Qe(g,t("\u6D6E\u6807\u7EA2\u8272\u6F06","#6e2824"),m,.39,p,.34,.51,.82,8),At(g,t("\u822A\u6807\u706F","#c23e2e",{emissive:"#ff6038",emissiveIntensity:3}),m,.92,p,.13,.21,.13)}function x({time:m,boatX:p,channel:y,dusk:v},_){let b=So(p,m,y);d.position.set(b.x,b.y,b.z),d.rotation.set(.016*Math.sin(m*.74),-b.angle,.008*Math.sin(m*1.14)),_.driver.boat.value.set(b.x,b.z,Math.cos(b.angle),Math.sin(b.angle)),h(m),u(m),f(m),e.intensity=1.16+v*.65,n.intensity=1.55+v*.68}return{update:x,boat:d,info:l}}var nn=[{title:"\u9547\u6C5F\u9601",sub:"\u4ECE\u6C5F\u9762\u770B\u56DB\u5C42\u98DE\u6A90\u548C\u6CBF\u6C5F\u706F\u706B\u3002",mark:0,boatX:-72,channel:.046},{title:"\u6EE8\u6C5F\u6B65\u9053",sub:"\u987A\u7740\u77F3\u680F\u5F80\u524D\u8D70\uFF0C\u542C\u6C5F\u6C34\u62CD\u5CB8\u3002",mark:.24,boatX:96,channel:.155},{title:"\u957F\u6C5F\u591C\u822A",sub:"\u4E0A\u8239\uFF0C\u987A\u7740\u6C34\u7EB9\u770B\u5411\u70B9\u519B\u4E00\u4FA7\u7684\u78E8\u57FA\u5C71\u3002",mark:.51,boatX:1628,channel:.37},{title:"\u5937\u9675\u957F\u6C5F\u5927\u6865",sub:"\u4E09\u5EA7\u5012 Y \u5F62\u6865\u5854\uFF0C\u628A\u57CE\u5E02\u4E24\u5CB8\u8FDE\u5728\u4E00\u8D77\u3002",mark:.78,boatX:2638,channel:.5}],ru=ee.lerp,Zl=ee.clamp;var su=(i,t,e)=>i.map((n,s)=>ru(n,t[s],e)),ql=i=>i*i*(3-2*i),Se=(i,t,e=48)=>({eye:i,target:t,fov:e});function Yl(i,t,e){return Se(su(i.eye,t.eye,e),su(i.target,t.target,e),ru(i.fov,t.fov,e))}function Nn(i){return Math.max(0,nn.findLastIndex(t=>i>=t.mark-1e-6))}var Qs=[[Se([-54,22.8,169],[-13,21.5,4],43),Se([-37,23.8,164],[-5,22,4],43)],[Se([42,11.08,re(42)-1],[-4,19,-1],59),Se([36,11.1,re(36)-1],[-4,19,-1],58)],[Se([1470,28,302],[1651,23,397],53),Se([1541,32,316],[1821,22,432],53)],[Se([2110,81,195],[2745,42,44],51),Se([2250,68,166],[2758,44,51],53)]];function $l(i){let t=Nn(i),e=nn[t],n=nn[t+1]?.mark??1,s=ql(Zl((i-e.mark)/(n-e.mark),0,1));if(t===3&&i>=.86){let a=i<.945?.86:.945,l=i<.945?.945:1,c=i<.945?Ss.crossing:Ss.closing;return{...Yl(c.a,c.b,ql((i-a)/(l-a))),index:t}}let[r,o]=Qs[t];return{...Yl(r,o,s),index:t}}function Jl(i,t){let e=nn[Nn(i)],n=e.mark,s=nn[nn.indexOf(e)+1]?.mark??1,r=Zl((i-n)/(s-n),0,1),o=i>=.945?Ss.closing:i>=.86?Ss.crossing:null;return{time:t,boatX:o?o.boatX+24*r:e.boatX+r*[54,87,202,120][nn.indexOf(e)]+.62*(t%100),channel:o?.channel??e.channel}}function ou(i,t,e,n=0){let s=So(i,t,e),r=Math.cos(s.angle),o=Math.sin(s.angle),a=[i+r*9,s.y+10.6,s.z+o*9],l=s.angle+n-.53;return Se(a,[a[0]+Math.cos(l)*110,a[1]+3.2,a[2]+Math.sin(l)*110],62)}function au(i,t=0){let e=re(i)-1.8,s=Math.atan2(re(i+1)-re(i-1),2)+t-.2;return Se([i,Gt+1.71,e],[i+Math.cos(s)*37,Gt+3.3,e+Math.sin(s)*37],62)}function lu(i){let t=$l(i),[e,n,s]=t.eye;return Se([e-60,n+82,s+72],[t.target[0],t.target[1]-14,t.target[2]],51)}var Ss={opening:{progress:.043,a:Qs[0][0],b:Qs[0][1],boatX:-72,channel:.046},pavilion:{progress:.11,a:Se([40,22,83],[-6,24,7],49),b:Se([31,20,69],[-5,24,5],48),boatX:71,channel:.1},shore:{progress:.29,a:Se([46,11.04,re(46)-3.1],[-5,17,-1],62),b:Se([35,11.4,re(35)-2.6],[-4,18,-1],62),boatX:117,channel:.13},wake:{progress:.59,a:Se([1428,23,302],[1543,14,396],51),b:Se([1473,25,307],[1563,13,392],52),boatX:1530,channel:.388,speed:5},bridge:{progress:.81,a:Qs[3][0],b:Qs[3][1],boatX:2567,channel:.54,speed:5.4},crossing:{progress:.88,a:Se([2714,12,278],[2754,30,111],66),b:Se([2845,13,254],[2932,27,15],64),boatX:2765,channel:.58,speed:4.4},closing:{progress:.972,a:Se([2220,159,423],[2690,32,-20],52),b:Se([2242,181,457],[2696,27,-21],54),boatX:2852,channel:.54,speed:4.1}};function cu(i,t,e){return{...Yl(i.a,i.b,ql(t)),progress:i.progress,time:e,boatX:i.boatX+(i.speed??2.4)*e,channel:i.channel}}function Kl(i,t,e=-1170,n=4330){let s=Zl(i+t,e,n);return Number.isFinite(je(s))?s:i}var jt=i=>document.getElementById(i),Fn=jt("view"),Ql=jt("stage"),Eo=new URLSearchParams(location.search).has("film"),hu=[...document.querySelectorAll("[data-stop]")],uu=[...document.querySelectorAll("[data-mode]")],jl=ee.clamp,ut={progress:0,mode:"route",playing:!1,time:0,dusk:0,yaw:0,pitch:0,walkX:-47,boatX:11};function f2(){let i=new qr;i.fog=new Xr("#3b4b64",36e-5);let t=new Oe(45,1,.18,12e3),e=new Wr({canvas:Fn,powerPreference:"high-performance",alpha:!1,antialias:!1});e.toneMapping=$s,e.toneMappingExposure=1.19;let n=new Ce(1,1,{type:Ke,depthBuffer:!0});n.samples=4;let s=new xo(e,n),r=new yo(i,t),o=new bs(new rt(1,1),.48,.51,.71);s.addPass(r),s.addPass(o),s.addPass(new vo);let a=kh(i),l=Hh(i,e),c=iu(i),h=new L,u=new L,f=new cn(0,0,0,"YXZ"),d=matchMedia("(prefers-reduced-motion: reduce)").matches,g=matchMedia("(pointer:coarse)"),x=new Set,m,p=!1,y=performance.now(),v=null,_;function b(){let G=Ql.clientWidth,yt=Ql.clientHeight,Dt=Eo?1:Math.min(1.45,window.devicePixelRatio||1,1800/G,1300/yt);e.setPixelRatio(Dt),e.setSize(G,yt,!1),s.setPixelRatio(Dt),s.setSize(G,yt),l.resize(G*Dt,yt*Dt,g.matches?.52:.66),t.aspect=G/yt,t.updateProjectionMatrix()}function T(G,{yaw:yt=0,pitch:Dt=0,distortion:J=1,wake:lt=1}={}){m=G,t.position.set(...G.eye),t.aspect<.84&&(t.position.z+=1.1),h.set(...G.target).sub(t.position).normalize(),f.set(jl(Math.asin(h.y)+Dt,-1.32,1.32),Math.atan2(-h.x,-h.z)+yt,0,"YXZ"),t.rotation.copy(f),t.fov=G.fov+(t.aspect<.84?8:0),t.updateProjectionMatrix(),t.updateMatrixWorld();let Et=G.dusk??ut.dusk;i.fog.color.set("#34435d").lerp(new kt("#62657c"),Et),a.value=Et,l.driver.clock.value=G.time,l.driver.dusk.value=Et,l.driver.distortion.value=J,l.driver.wake.value=lt,c.update({...G,dusk:Et},l),l.reflect(t),s.render()}function w(){let G=Jl(ut.progress,ut.time);return ut.mode==="walk"?{...G,...au(ut.walkX)}:ut.mode==="aerial"?{...G,...lu(ut.progress)}:ut.mode==="boat"?{...G,...ou(ut.boatX,ut.time,G.channel),boatX:ut.boatX}:{...G,...$l(ut.progress)}}function R(){let G=Nn(ut.progress),yt=nn[G];jt("place").textContent=yt.title,jt("place-note").textContent=yt.sub,jt("hint").textContent=ut.mode==="walk"?"W / S \u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5934":ut.mode==="boat"?"\u968F\u8239\u524D\u8FDB \xB7 \u62D6\u52A8\u770B\u4E24\u5CB8":"\u62D6\u52A8\u753B\u9762\u8F6C\u5934 \xB7 \u65B9\u5411\u952E\u5207\u6362\u673A\u4F4D",jt("progress").value=Math.round(ut.progress*1e3),jt("progress").setAttribute("aria-valuetext",yt.title),jt("play").setAttribute("aria-pressed",String(ut.playing)),jt("play").innerHTML=ut.playing?'<span aria-hidden="true">\u2161</span> \u6682\u505C\u591C\u6E38':'<span aria-hidden="true">\u25B7</span> \u81EA\u52A8\u591C\u6E38',Ql.dataset.mode=ut.mode,jt("movement").hidden=ut.mode!=="walk",hu.forEach((Dt,J)=>{G===J?Dt.setAttribute("aria-current","location"):Dt.removeAttribute("aria-current")}),uu.forEach(Dt=>Dt.setAttribute("aria-pressed",String(Dt.dataset.mode===ut.mode))),document.body.classList.toggle("film-hide-title",ut.mode!=="route"||ut.progress>.15)}function S(G){ut.progress=nn[G].mark,ut.mode="route",ut.playing=!1,ut.yaw=ut.pitch=0,R()}function M(G){if(ut.mode===G)ut.mode="route";else{let yt=Nn(ut.progress);ut.mode=G,G==="walk"&&(ut.walkX=[41,34,1501,2548][yt],ut.yaw=yt===0||yt===1?Math.PI+.26:yt===3?-.81:0),G==="boat"&&(ut.boatX=Jl(ut.progress,ut.time).boatX)}ut.playing=!1,ut.pitch=0,(G!=="walk"||ut.mode==="route")&&(ut.yaw=0),R()}function U(G){let yt=Math.min(.05,(G-y)/1e3);if(y=G,!document.hidden&&!document.querySelector("dialog[open]")){if(ut.time+=yt,ut.playing){let J=Nn(ut.progress);ut.progress=Math.min(1,ut.progress+yt/64),ut.progress===1?(ut.playing=!1,R()):J!==Nn(ut.progress)?(ut.yaw=ut.pitch=0,R()):jt("progress").value=Math.round(ut.progress*1e3)}if(ut.mode==="boat"){let J=ut.boatX+6.1*yt;J>4210?ut.boatX=nn[Nn(ut.progress)].boatX:ut.boatX=J}if(ut.mode==="walk"){let J=Number(x.has("forward"))-Number(x.has("back"));ut.walkX=Kl(ut.walkX,J*yt*4.6)}let Dt=Number(x.has("right"))-Number(x.has("left"));ut.yaw-=Dt*yt*1.24,T(w(),ut)}requestAnimationFrame(U)}function H(){ut.progress>=1&&(ut.progress=0),ut.mode="route",ut.playing=!ut.playing,ut.yaw=ut.pitch=0,R()}function N(G){clearTimeout(_),jt("toast").textContent=G,jt("toast").hidden=!1,_=setTimeout(()=>jt("toast").hidden=!0,2100)}async function z(){let G=jt("sound").getAttribute("aria-pressed")==="true";try{X||(X=d2()),G?await X.suspend():await X.resume(),jt("sound").setAttribute("aria-pressed",String(!G)),jt("sound").textContent=G?"\u58F0\u97F3 \u5173":"\u58F0\u97F3 \u5F00"}catch{N("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u73AF\u5883\u58F0")}}function K(){try{T(Eo?m:w(),ut);let G=document.createElement("a");G.download=`\u5B9C\u660C\u591C\u822A-${nn[Nn(ut.progress)].title}.png`,G.href=Fn.toDataURL("image/png"),G.click(),N("\u5DF2\u4FDD\u5B58\u5F53\u524D\u673A\u4F4D")}catch{N("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u753B\u9762")}}jt("play").addEventListener("click",H),jt("progress").addEventListener("input",G=>{ut.progress=Number(G.target.value)/1e3,ut.mode="route",ut.playing=!1,ut.yaw=ut.pitch=0,R()}),hu.forEach(G=>G.addEventListener("click",()=>S(Number(G.dataset.stop)))),uu.forEach(G=>G.addEventListener("click",()=>M(G.dataset.mode))),jt("lights").addEventListener("click",()=>{ut.dusk=ut.dusk?0:1,jt("lights").textContent=ut.dusk?"\u9EC4\u660F":"\u591C\u666F",jt("lights").setAttribute("aria-pressed",String(!!ut.dusk))});let X;jt("sound").addEventListener("click",z),jt("photo").addEventListener("click",K),jt("sources").addEventListener("click",()=>jt("source-dialog").showModal());let et=jt("film-player"),q=jt("film-dialog");jt("watch")?.addEventListener("click",()=>{et.getAttribute("src")||(et.src="../video-series/ep78-yichang-river-night.mp4"),q.showModal(),et.play().catch(()=>{})}),et?.addEventListener("error",()=>jt("film-status").hidden=!1),q?.addEventListener("close",()=>et.pause()),Fn.addEventListener("pointerdown",G=>{G.button!==0||v||(v={id:G.pointerId,x:G.clientX,y:G.clientY},Fn.setPointerCapture(v.id))}),Fn.addEventListener("pointermove",G=>{!v||v.id!==G.pointerId||(ut.yaw+=(G.clientX-v.x)*.0044,ut.pitch=jl(ut.pitch+(G.clientY-v.y)*.0037,-1.14,1.14),v.x=G.clientX,v.y=G.clientY)}),Fn.addEventListener("lostpointercapture",()=>v=null);for(let[G,yt]of[["back","back"],["forward","forward"]]){let Dt=jt(G);Dt.addEventListener("pointerdown",J=>{Dt.setPointerCapture(J.pointerId),x.add(yt)}),Dt.addEventListener("lostpointercapture",()=>x.delete(yt)),Dt.addEventListener("click",J=>{J.detail===0&&(ut.walkX=Kl(ut.walkX,yt==="forward"?2.5:-2.5))})}let ot={w:"forward",s:"back",a:"left",d:"right"};addEventListener("keydown",G=>{let yt=document.activeElement.tagName;if(!(document.querySelector("dialog[open]")||G.altKey||G.ctrlKey||G.metaKey||yt==="INPUT"))if(G.code==="Space"){if(yt==="BUTTON"||yt==="A")return;G.preventDefault(),G.repeat||H()}else if(G.key==="ArrowLeft"||G.key==="ArrowRight"){if(G.repeat)return;G.preventDefault();let Dt=G.key==="ArrowLeft"?-1:1;S((Nn(ut.progress)+Dt+nn.length)%nn.length)}else ot[G.key.toLowerCase()]?x.add(ot[G.key.toLowerCase()]):/^[1-4]$/.test(G.key)&&S(Number(G.key)-1)}),addEventListener("keyup",G=>x.delete(ot[G.key.toLowerCase()])),addEventListener("blur",()=>x.clear()),addEventListener("resize",()=>{b(),Eo&&p&&T(m)}),Fn.addEventListener("webglcontextlost",G=>{G.preventDefault(),jt("loadStatus").textContent="\u4E09\u7EF4\u6E32\u67D3\u5DF2\u6682\u505C\u3002\u53EF\u5237\u65B0\u9875\u9762\u6062\u590D\u573A\u666F\u3002",jt("loading").hidden=!1}),Fn.addEventListener("webglcontextrestored",()=>{b(),T(m),jt("loading").hidden=!0}),b();let vt=w();T(vt),R(),p=!0,jt("loading").hidden=!0,document.body.dataset.ready="true",Eo||requestAnimationFrame(U),window.riverNight={film(G,yt=0,Dt=0,{hud:J=!1,dusk:lt=0,distortion:Et=1,wake:ft=1,walk:Nt=!1}={}){let Ht=cu(Ss[G],jl(yt,0,1),Dt);ut.progress=Ht.progress,ut.mode=Nt?"walk":"route",(!J||G!=="opening")&&(ut.playing=!1),document.body.classList.toggle("film-clean",!J),R(),T({...Ht,dusk:lt},{distortion:Et,wake:ft})},frame(){return{ready:p,progress:ut.progress,mode:ut.mode,camera:t.position.toArray(),direction:t.getWorldDirection(u).toArray(),boat:c.boat.position.toArray(),size:[Fn.width,Fn.height],bridge:{towers:c.info.towerLocations,span:c.info.mainSpan},reduced:d}}}}function d2(){let i=new AudioContext,t=6,e=i.sampleRate*t,n=i.createBuffer(2,e,i.sampleRate);for(let a=0;a<2;a++){let l=n.getChannelData(a),c=0,h=31+a*431;for(let u=0;u<e;u++){h=Math.imul(1664525,h)+1013904223>>>0,c=.96*c+.04*(h/2147483648-1);let f=u/i.sampleRate;l[u]=(.44+.18*Math.sin(f*Math.PI)+.17*Math.cos(f*4*Math.PI/3+a))*c}}let s=i.createBufferSource(),r=i.createBiquadFilter(),o=i.createGain();return s.buffer=n,s.loop=!0,r.type="lowpass",r.frequency.value=610,o.gain.value=.38,s.connect(r).connect(o).connect(i.destination),s.start(),i}requestAnimationFrame(()=>{try{f2()}catch(i){console.error(i),jt("loadStatus").textContent="\u65E0\u6CD5\u542F\u52A8\u4E09\u7EF4\u573A\u666F\u3002\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\uFF0C\u5E76\u68C0\u67E5\u786C\u4EF6\u52A0\u901F\u3002"}});})();
