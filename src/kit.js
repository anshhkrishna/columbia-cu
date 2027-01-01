// Toolkit for the hand-built parts in src/parts/. Each part imports what it needs from here.
// Everything made with add/box/cyl/lathe between begin() and end() is merged into a few big meshes
// (one per material and 64 m square), so a part can use thousands of small pieces cheaply.
// See src/parts/README.md for how to write a part.
import * as THREE from 'three';
import {stone,plain,pmat as pmat0,facade} from './mats.js';import {addSolid,inside} from './city.js';import {slabs,terrain,groundAt,PLANTERS} from './ground.js';
export {THREE,stone,plain,addSolid,inside,slabs,terrain,groundAt,PLANTERS};
// pmat as parts see it. Two notes are kept for the batcher: a shader with its own vertex stage or per-instance code must stay
// instanced (keepInst), and one with its own uniforms can never share a mesh with another material (solo).
export const pmat=(key,o={})=>{const m=pmat0(key,o);m.userData.custom=1;if(o.vDecl||o.vMain||/instance/i.test([o.decl,o.body,o.emis].join(' ')))m.userData.keepInst=1;if(o.uniforms&&Object.keys(o.uniforms).length)m.userData.solo=1;return m};

// ---- shared materials (linear tints over scanned stone; reuse these before making new ones)
export const lime=stone(1,'#b5a78e',{flood:.12,k:.5,bump:.4}),gran=stone(5,'#b3a283',{scale:.16,k:.4,bump:.3,flood:.14}),smooth=stone(3,'#b8a88b',{k:.5,bump:.2,flood:.14}),step=stone(5,'#b0a48f',{scale:.3,k:.5,bump:.3}),tile=stone(4,'#8f8d78',{scale:.3,k:.6,bump:.6}),brick=stone(0,'#7d4a3a',{scale:.42}),
 glass=pmat('lglass',{params:{color:'#0b1014',roughness:.07},body:'gE=mix(vec3(1.,.62,.3),vec3(1.,.8,.55),vn(vWP.xy*.4))*uNight*.8*(.45+.7*vn(floor(vWP.xz*.5)+floor(vWP.y*.35)));'}),
 dkb=stone(3,'#2c2722',{k:.4,bump:.15,rough:.42,metal:.5}),copper=stone(3,'#7fa695',{k:.5,bump:.2,rough:.65}),bronze=stone(3,'#4f5f4a',{k:.4,bump:.15,rough:.5,metal:.35,kind:'bronze'}),iron=plain('#101413',.5,.4),dark=plain('#14100c',.5),water=pmat('water',{params:{color:'#2d4a50',roughness:.08}}),
 wood=stone(3,'#5a3018',{scale:.9,k:.6}),wood2=stone(3,'#6b3d1c',{scale:.9,k:.6}),
 globe=pmat('globe',{params:{color:'#e9e4d6',roughness:.35},body:'gE=vec3(1.,.74,.42)*uNight*3.2;'}),alu=plain('#c8ccd0',.3,.8,'alu'),concrete=stone(3,'#a8a297',{k:.6,bump:.5}),hedgeM=stone(7,'#59682c',{scale:.9,k:.9,bump:1.2}),bluestone=stone(5,'#6f7478',{scale:.3,k:.5,bump:.3});

// ---- batching
// Lite mode (phones, small machines): close-up detail, everything that would vanish by 140 m anyway, is never built
let LITE=false;export const setLite=v=>{LITE=!!v};
// setDetail(k): small detail disappears at k times its usual distance (main.js lowers it when the frames stay slow)
let DET=1;export const setDetail=k=>{DET=k};
export let scene=null;let cur=null,curFar=Infinity;const lod=[];export const stats={};
const CELL=64,BIG=256,FOLD=3000;
// the scene root never moves: without this three.js re-multiplies every object's world matrix on every render of every pass
export function begin(s,name){scene=s;if(s.matrixAutoUpdate){s.updateMatrixWorld(true);s.matrixAutoUpdate=false}cur={name,items:[],insts:[],fw:null,n:0,inst:0,loose:0}}
// far(d,fn): everything made inside fn is hidden when the camera is more than d metres away. Use it for small detail.
export function far(d,fn){const p=curFar;curFar=Math.min(p,d);try{return fn()}finally{curFar=p}}
const track=(o,f=curFar)=>{if(f<1e8&&o.geometry){if(o.isInstancedMesh)o.computeBoundingSphere();else if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const b=(o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere).clone();o.updateMatrixWorld();b.applyMatrix4(o.matrixWorld);lod.push({o,c:b.center,r:b.radius,f});if(f<=SH)o.castShadow=false}return o};
// put(o): add any Object3D you built yourself (a text plane, an InstancedMesh, a Group). It is not merged, so use sparingly.
export function put(o){scene.add(o);if(cur)cur.loose++;if(o.isMesh)track(o);return o}
// ---- merging. Draw calls, not triangles, are what the parts cost, so end() makes as few meshes as it can:
// materials that differ only in colour share one mesh (the colour moves into the vertices), whole-building geometry is split
// only into 256 m squares, far() distances are rounded up to a few steps, and small instanced sets are folded in.
const PMSRC=lime.onBeforeCompile.toString(),VC=new Map(),tu=t=>t?t.uuid:0;
const FB=f=>f>1e8?Infinity:f<=40?40:f<=80?80:f<=140?140:f<=220?220:f<=400?400:f<=700?700:f;
// A place may be built after main.js has wrapped every material's shader hook (shade) and changed its cache key. What a material
// was before that is what tells materials apart here, so: obc(m) is the hook it was made with, and its signature is worked out once and kept.
const obc=m=>m.userData.obc0||m.onBeforeCompile;
const sigOf=m=>Array.isArray(m)?m.uuid:m.userData.sig??(m.userData.sig=sig0(m)),sig0=m=>!m.color||m.isShaderMaterial||m.userData.solo?m.uuid:[m.type,m.customProgramCacheKey?m.customProgramCacheKey():'',m.metalness,m.roughness,m.side,m.transparent,m.opacity,m.alphaTest,m.depthWrite,m.depthTest,m.colorWrite,m.blending,m.flatShading,m.wireframe,m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits,m.toneMapped,m.fog,m.visible,m.envMapIntensity,m.emissive?m.emissive.getHex():0,m.emissiveIntensity,tu(m.map),tu(m.normalMap),tu(m.roughnessMap),tu(m.metalnessMap),tu(m.alphaMap),tu(m.emissiveMap),tu(m.aoMap),m.clearcoat,m.transmission,m.ior,m.thickness,m.specularIntensity,m.shininess,m.specular?m.specular.getHex():0,m.userData.keepInst?m.uuid:0].join('|');
const vcOf=(k,m)=>{let c=VC.get(k);if(!c){c=m.clone();c.onBeforeCompile=obc(m);c.customProgramCacheKey=m.userData.key0||m.customProgramCacheKey;c.color.setRGB(1,1,1);c.vertexColors=true;c.userData={...m.userData};delete c.userData.obc0;delete c.userData.key0;delete c.userData.sig;VC.set(k,c)}return c};
const cnt=g=>g.index?g.index.count:g.attributes.position.count;
const raw=(a,n)=>!a.isInterleavedBufferAttribute&&!a.normalized&&a.itemSize===n;   // plain numbers, n to a vertex: safe to read from the array directly
// How far a piece needs to be drawn follows from its size: a 25 cm fitting is under a pixel at 150 m. Every piece (and every
// instanced set) gets the smaller of FK x the distance its author gave in far() and AF x its radius; pieces 2 m and up keep theirs.
// Detail drawn only within SH metres casts no shadow: the far shadow cascades cannot resolve it.
const QS=typeof location==='undefined'?'':location.search,qn=(k,d)=>{const m=QS.match(new RegExp('[?&]'+k+'=([\\d.]+)'));return m?+m[1]:d},AF=qn('af',300),FK=qn('fk',.7),SH=qn('sh',140);
const rad=(g,mx)=>{if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius*mx.getMaxScaleOnAxis()},sized=(f,r)=>Math.min(f*FK,r<2?Math.max(50,r*AF):Infinity);
// One material for every stone() and plain() surface. Submitting a material costs the renderer far more than drawing its
// triangles (several hundred materials took 13 ms a frame), so their settings live in a small table instead: each vertex carries
// a row number, and the row holds colour, texture layer, scale, strength, bump, roughness, night glow, metalness and kind.
const KH=4096,KT=new Float32Array(16*KH),ktex=new THREE.DataTexture(KT,4,KH,THREE.RGBAFormat,THREE.FloatType),KROW=new Map(),UNI=new Map();ktex.minFilter=ktex.magFilter=THREE.NearestFilter;ktex.generateMipmaps=false;ktex.needsUpdate=true;
const krow=(c,S,R)=>{const k=[Math.round(c.r*8190),Math.round(c.g*8190),Math.round(c.b*8190),S,R].join();let i=KROW.get(k);if(i===undefined){if(KROW.size>=KH)return -1;i=KROW.size;KROW.set(k,i);KT.set([c.r,c.g,c.b,S[0],S[1],S[2],S[3],R[0],R[1],R[2],R[3],0],i*16);ktex.needsUpdate=true}return i};
const fam=m=>{if(Array.isArray(m)||!m.isMeshStandardMaterial||m.isMeshPhysicalMaterial||m.userData.custom||m.userData.solo||m.userData.keepInst||m.map||m.normalMap||m.roughnessMap||m.metalnessMap||m.alphaMap||m.emissiveMap||m.aoMap||m.envMap||m.emissive.getHex()||m.transparent||m.alphaTest||m.vertexColors||!obc(m)||obc(m).toString()!==PMSRC)return null;
 const k=String(m.customProgramCacheKey()),a=/^st(\d),([\d.]+),([\d.]+),([\d.]+),([\d.]+),([\d.]+),(bronze)?$/.exec(k),v=[m.side,m.depthWrite,m.depthTest,m.colorWrite,m.flatShading,m.wireframe,m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits,m.visible,m.fog,m.toneMapped,m.blending].join();
 if(a)return{v,S:[+a[1],+a[2],+a[3],+a[4]],R:[+a[5],+a[6],m.metalness,a[7]?1:0]};if(k.startsWith('pl'))return{v,S:[-1,1,0,0],R:[m.roughness,0,m.metalness,0]};return null};
const uniOf=(v,m)=>{let u=UNI.get(v);if(u)return u;u=pmat0('kituni',{params:{color:'#ffffff'},uniforms:{tKit:{value:ktex}},vDecl:'attribute float aI;flat varying float vI;',vMain:'vI=aI;',decl:'uniform highp sampler2D tKit;flat varying float vI;vec4 kB,kC;',body:`
 {int row=int(vI+.5);vec4 kA=texelFetch(tKit,ivec2(0,row),0);kB=texelFetch(tKit,ivec2(1,row),0);kC=texelFetch(tKit,ivec2(2,row),0);gAlb*=kA.rgb;float isS=step(-.5,kA.a);int L=int(max(kA.a,0.)+.5);
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 uv*=kB.x;vec3 al=alb(L,uv,kB.y);vec4 n=nrm(L,uv,kB.z);float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;
 if(isS>.5){gAlb*=al;gN=normalize(Nw*n.z+T*n.x+B*n.y);gR=mix(.6,1.,n.w)*kB.w;gAlb*=.82+.3*st;if(kC.z>.5){gAlb=mix(gAlb*.8,vec3(.10,.17,.135),smoothstep(.3,.8,vn(vWP.xy*3.+vWP.z*2.))*.75);gR=.55;}}else gR=kB.w;}`,emis:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*kC.x;'});
 const ob=u.onBeforeCompile;u.onBeforeCompile=s=>{ob(s);s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','float metalnessFactor=kC.y;')};u.customProgramCacheKey=()=>'kituni2';
 for(const k of['side','depthWrite','depthTest','colorWrite','flatShading','wireframe','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','visible','fog','toneMapped','blending'])u[k]=m[k];u.userData.keepInst=u.userData.solo=1;UNI.set(v,u);return u};
// identical materials made separately (often in different parts) become one object, so the renderer submits them once
const CAN=new Map(),canon=(m,k)=>{if(Array.isArray(m)||!m.color||m.userData.solo||m.userData.keepInst||m.isShaderMaterial)return m;k+='|'+m.color.getHexString()+m.vertexColors;return CAN.get(k)||(CAN.set(k,m),m)};
// a material built in mats.js by anything but stone() and plain() (leaves, for one) may read per-instance data in its shader: leave it instanced
const mustInst=m=>{if(Array.isArray(m)||m.isShaderMaterial||m.userData.keepInst)return true;const src=obc(m)?obc(m).toString():'';return src===PMSRC?!(m.userData.custom||fam(m)):/instance/i.test(src)};
export function end(){const c=cur;cur=null;if(!c)return null;const G=new Map(),S=new Map(),E=[],m4=new THREE.Matrix4(),n3=new THREE.Matrix3(),v=new THREE.Vector3(),col=new THREE.Color();let tris=0,out=0,folded=0,vts=0;
 const sg=m=>{let k=S.get(m);if(k===undefined)S.set(m,k=sigOf(m));return k};
 for(const e of c.items){e.updateMatrix();E.push({g:e.geometry,m:e.material,mx:e.matrix,sh:e.castShadow,f:e.userData.far,x:e.position.x,z:e.position.z,ic:null})}
 for(const o of c.insts){const g=o.geometry,m=o.material;if(o.parent!==scene||!o.visible||o.userData.keep||!o.count||!g.attributes.position||mustInst(m)||cnt(g)/3*o.count>FOLD)continue;
  o.updateMatrix();for(let i=0;i<o.count;i++){const mx=new THREE.Matrix4();o.getMatrixAt(i,mx);mx.premultiply(o.matrix);let ic=null;if(o.instanceColor){ic=new THREE.Color();o.getColorAt(i,ic)}E.push({g,m,mx,sh:o.castShadow,f:o.userData.far??Infinity,x:mx.elements[12],z:mx.elements[14],ic})}
  scene.remove(o);const k=lod.findIndex(l=>l.o===o);if(k>=0)lod.splice(k,1);o.dispose();c.inst--;folded++}
 for(const e of E)e.f=FB(sized(e.f,rad(e.g,e.mx)));
 for(const o of c.insts)if(o.parent===scene&&o.count){o.getMatrixAt(0,m4);const f0=o.userData.far??Infinity,f=FB(sized(f0,rad(o.geometry,m4)));if(f<f0){o.userData.far=f;const l=lod.find(l=>l.o===o);if(l){l.f=f;if(f<=SH)o.castShadow=false}else track(o,f)}}
 if(LITE){let w=0;for(const e of E)if(e.f>140)E[w++]=e;E.length=w;for(const o of c.insts)if(o.parent===scene&&(o.userData.far??Infinity)<=140){scene.remove(o);const k=lod.findIndex(l=>l.o===o);if(k>=0)lod.splice(k,1);c.inst--}}
 const F=new Map(),B=new Map(),fm=m=>{let f=F.get(m);if(f===undefined)F.set(m,f=fam(m));return f};
 for(const e of E){const f=fm(e.m);e.row=-1;if(f){col.copy(e.m.color);if(e.ic)col.multiply(e.ic);e.row=krow(col,f.S,f.R)}
  e.fb=FB(e.f);e.k0=(e.row>=0?'U'+f.v:sg(e.m))+'|'+e.fb+'|'+(e.sh?1:0);let b=B.get(e.k0);if(!b)B.set(e.k0,b=[1e9,1e9]);if(e.x<b[0])b[0]=e.x;if(e.z<b[1])b[1]=e.z}
 // one mesh per material, draw distance and shadow flag, cut into cells only where the place is bigger than a cell: cells start at the place's own corner and grow with the draw distance
 for(const e of E){const b=B.get(e.k0),cs=e.fb<=80?CELL:e.fb<=140?96:e.fb<=220?192:BIG,k=e.k0+'|'+Math.floor((e.x-b[0])/cs)+'|'+Math.floor((e.z-b[1])/cs);(G.get(k)||G.set(k,[]).get(k)).push(e)}
 for(const L of G.values()){let n=0,nv=0,vc=false;const m0=L[0].m,uni=L[0].row>=0;for(const e of L){n+=cnt(e.g);nv+=e.g.attributes.position.count;if(e.m!==m0||e.ic||(e.m.vertexColors&&e.g.attributes.color))vc=true}if(uni||(vc&&!m0.color))vc=false;
  // vertices are shared the way the source shapes share them (indexed), which is a third to a half of the vertex work
  const uvs=!!m0.map,P=new Float32Array(nv*3),N=new Float32Array(nv*3),UV=uvs?new Float32Array(nv*2):null,C=vc?new Float32Array(nv*3):null,I=uni?new Float32Array(nv):null,X=nv>65535?new Uint32Array(n):new Uint16Array(n);let o=0,xi=0;
  for(const e of L){const g=e.g;if(!g.attributes.normal)g.computeVertexNormals();const p=g.attributes.position,nr=g.attributes.normal,uv=g.attributes.uv,gc=C&&e.m.vertexColors?g.attributes.color:null,ix=g.index,q0=ix?ix.count:p.count,base=o;m4.copy(e.mx);n3.getNormalMatrix(m4);const flip=m4.determinant()<0;
   if(C){col.copy(e.m.color);if(e.ic)col.multiply(e.ic)}
   // the same arithmetic as Vector3.applyMatrix4 and applyMatrix3().normalize(), straight on the arrays: this loop touches every vertex on campus
   if(raw(p,3)&&raw(nr,3)){const pa=p.array,na=nr.array,m=m4.elements,k=n3.elements;
    for(let a=0,j=0,t=o*3;a<p.count;a++,j+=3,t+=3){const x=pa[j],y=pa[j+1],z=pa[j+2],w=1/(m[3]*x+m[7]*y+m[11]*z+m[15]),nx=na[j],ny=na[j+1],nz=na[j+2],X1=k[0]*nx+k[3]*ny+k[6]*nz,Y1=k[1]*nx+k[4]*ny+k[7]*nz,Z1=k[2]*nx+k[5]*ny+k[8]*nz,s=1/(Math.sqrt(X1*X1+Y1*Y1+Z1*Z1)||1);
     P[t]=(m[0]*x+m[4]*y+m[8]*z+m[12])*w;P[t+1]=(m[1]*x+m[5]*y+m[9]*z+m[13])*w;P[t+2]=(m[2]*x+m[6]*y+m[10]*z+m[14])*w;N[t]=X1*s;N[t+1]=Y1*s;N[t+2]=Z1*s}}
   else for(let a=0,t=o*3;a<p.count;a++,t+=3){v.fromBufferAttribute(p,a).applyMatrix4(m4);P[t]=v.x;P[t+1]=v.y;P[t+2]=v.z;v.fromBufferAttribute(nr,a).applyMatrix3(n3).normalize();N[t]=v.x;N[t+1]=v.y;N[t+2]=v.z}
   if(UV&&uv){if(raw(uv,2))UV.set(uv.array.subarray(0,p.count*2),o*2);else for(let a=0;a<p.count;a++){UV[(o+a)*2]=uv.getX(a);UV[(o+a)*2+1]=uv.getY(a)}}
   if(I)I.fill(e.row,o,o+p.count);
   if(C){if(gc)for(let a=0,t=o*3;a<p.count;a++,t+=3){C[t]=col.r*gc.getX(a);C[t+1]=col.g*gc.getY(a);C[t+2]=col.b*gc.getZ(a)}else for(let a=0,t=o*3;a<p.count;a++,t+=3){C[t]=col.r;C[t+1]=col.g;C[t+2]=col.b}}
   o+=p.count;const xa=ix&&!ix.isInterleavedBufferAttribute?ix.array:null;
   if(!flip&&xa)for(let i=0;i<q0;i++)X[xi++]=base+xa[i];
   else for(let i=0;i<q0;i++){let q=i;if(flip){const r=i%3;q=r===1?i+1:r===2?i-1:i}X[xi++]=base+(ix?ix.getX(q):q)}}
  const g=new THREE.BufferGeometry();g.setIndex(new THREE.BufferAttribute(X,1));g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));if(UV)g.setAttribute('uv',new THREE.BufferAttribute(UV,2));if(C)g.setAttribute('color',new THREE.BufferAttribute(C,3));if(I)g.setAttribute('aI',new THREE.BufferAttribute(I,1));
  // the box and the sphere three.js would compute (centre of the box, reaching the farthest vertex), without its per-vertex calls
  if(nv){let x0=1/0,y0=1/0,z0=1/0,x1=-1/0,y1=-1/0,z1=-1/0;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
   const cx=(x0+x1)*.5,cy=(y0+y1)*.5,cz=(z0+z1)*.5;let r2=0;for(let i=0;i<P.length;i+=3){const x=P[i]-cx,y=P[i+1]-cy,z=P[i+2]-cz,d=x*x+y*y+z*z;if(d>r2)r2=d}
   g.boundingBox=new THREE.Box3(new THREE.Vector3(x0,y0,z0),new THREE.Vector3(x1,y1,z1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,cy,cz),Math.sqrt(r2))}else{g.computeBoundingSphere();g.computeBoundingBox()}
  const e0=L[0],M=new THREE.Mesh(g,uni?uniOf(fm(m0).v,m0):C?vcOf(sg(m0),m0):canon(m0,sg(m0)));M.castShadow=e0.sh;M.receiveShadow=true;M.name=c.name;M.userData.far=FB(e0.f);M.matrixAutoUpdate=false;scene.add(M);track(M,FB(e0.f));tris+=n/3;vts+=nv;out++}
 for(const o of c.insts)if(o.parent===scene&&!Array.isArray(o.material))o.material=canon(o.material,sg(o.material));
 if(c.fw){const F=c.fw,g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',F.P,3],['normal',F.N,3],['color',F.C,3],['aW',F.W,4],['aK',F.K,3],['aT',F.T,3],['aF',F.F,4]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));const M=new THREE.Mesh(g,fmat());M.castShadow=M.receiveShadow=true;M.name=c.name+':facade';scene.add(M);tris+=F.P.length/9;out++}
 return stats[c.name]={pieces:c.items.length,meshes:out+c.inst+c.loose,folded,tris:Math.round(tris),verts:vts}}
// ---- sculpture. A figure modelled as a solid and skinned costs hundreds of milliseconds, so its maths lives in src/sculpt/
// (no three.js, no page) and runs on worker threads while the rest of the campus is built.
// sculpt(name,[args,...],use): runs SCULPT[name](...args) once per args list, then calls use(results), one {P,N,C,I} each.
// Whatever use() makes joins the place a moment later, under the far() distance in force at the call. geo(r) turns a result into a geometry.
const SW=[],SQ=[],SP=[];let smain=null;
const sHere=j=>(smain||(smain=import('./sculpt/index.js'))).then(m=>j.res(m.SCULPT[j.name](...j.a)),j.rej);
const sNext=w=>{w.job=SQ.shift()||null;if(w.job)w.postMessage({name:w.job.name,a:w.job.a,id:0})};
const sPool=()=>{if(SW.length||typeof Worker==='undefined')return;const n=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-1));
 for(let i=0;i<n;i++){let w;try{w=new Worker(new URL('./sculpt/worker.js',import.meta.url),{type:'module'})}catch{break}
  w.job=null;w.onmessage=e=>{const j=w.job;if(j)e.data.err?sHere(j):j.res(e.data.r);sNext(w)};
  // a thread that will not start or dies: its job, and anything still queued once none are left, is done here instead
  w.onerror=()=>{const j=w.job;w.job=null;SW.splice(SW.indexOf(w),1);w.terminate();if(j)sHere(j);if(!SW.length)for(const q of SQ.splice(0))sHere(q)};SW.push(w)}};
const sRun=(name,a)=>new Promise((res,rej)=>{const j={name,a,res,rej};sPool();if(!SW.length)return sHere(j);SQ.push(j);const w=SW.find(w=>!w.job);if(w)sNext(w)});
// warm(name,[args,...]): start the same work early, as the part's file loads, so it is ready by the time sculpt() asks for it
const SM=new Map(),sKey=(name,a)=>name+JSON.stringify(a);
export function warm(name,list){for(const a of list){const k=sKey(name,a);if(!SM.has(k))SM.set(k,sRun(name,a))}}
export function sculpt(name,list,use){const s=scene,pn=cur?cur.name:name,f=curFar;
 SP.push(Promise.all(list.map(a=>{const k=sKey(name,a),p=SM.get(k);SM.delete(k);return p||sRun(name,a)})).then(R=>{begin(s,pn+'~');try{far(f,()=>use(R))}finally{end()}}).catch(e=>console.error(`sculpture ${name} in ${pn}:`,e)))}
// resolves when every sculpture asked for so far is in the scene
export async function settled(){while(SP.length)await Promise.all(SP.splice(0));for(const w of SW.splice(0))w.terminate()}
export function geo(r){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(r.P,3));g.setAttribute('normal',new THREE.BufferAttribute(r.N,3));if(r.C)g.setAttribute('color',new THREE.BufferAttribute(r.C,3));g.setIndex(new THREE.BufferAttribute(r.I,1));return g}
const cv=new THREE.Vector3();
// called every frame: hides far-off detail
export function update(cam){const p=cam.position;for(const l of lod){if(l.o.userData.hold)continue;const d=cv.copy(l.c).sub(p).length()-l.r;l.o.visible=d<l.f*DET}}   // hold: built, but not shown until its shaders are ready (main.js)

// ---- pieces. y is the BOTTOM of a box or cylinder, not its middle.
// o: {rx,ry,rz, s:[sx,sy,sz], noShadow, far}
export const add=(g,m,x,y,z,o={})=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);e.rotation.set(o.rx||0,o.ry||0,o.rz||0);if(o.s)e.scale.set(...o.s);e.castShadow=!o.noShadow;e.receiveShadow=true;e.userData.far=Math.min(o.far||Infinity,curFar);if(e.userData.far<=70)e.castShadow=false;if(cur)cur.items.push(e);else scene.add(e);return e};
const unit=new THREE.BoxGeometry(1,1,1);
export const box=(w,h,d,m,x,y,z,o={})=>add(unit,m,x,y+h/2,z,{...o,s:[w,h,d]}),cyl=(a,b,h,m,x,y,z,s=32,o)=>add(new THREE.CylinderGeometry(a,b,h,s),m,x,y+h/2,z,o);
export const sphere=(r,m,x,y,z,o)=>add(new THREE.SphereGeometry(r,18,14),m,x,y,z,o);
export const lathe=(pts,m,x,y,z,s=96,o)=>add(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),s),m,x,y,z,o);
// flat shape from [[x,y],...] standing upright in its own x-y plane, extruded by depth d (0 = a flat sheet). Turn it with o.ry.
export const prism=(pts,d,m,x,y,z,o)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));const g=d?new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}):new THREE.ShapeGeometry(s);if(d)g.translate(0,0,-d/2);return add(g,m,x,y,z,o)};
// tube along a 3D polyline (handrails, pipes, arches of wire)
export const tube=(pts,r,m,seg=8,o)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.01),Math.max(2,pts.length*4),r,seg,false),m,0,0,0,o);
// a straight bar between two points
export const bar=(a,b,r,m,seg=6,o={})=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),len=d.length();const e=add(new THREE.CylinderGeometry(r,r,len,seg),m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,o);e.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return e};
// something you bump into: an axis-aligned block, or any outline [[x,z],...]
export const solid=(x0,x1,z0,z1,y0,y1)=>addSolid([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y0,y1);
const M=new THREE.Matrix4();
// many copies of one geometry: L is a list of [x,y,z] (or [x,y,z,ry] or [x,y,z,ry,sx,sy,sz]). One draw call however many.
export const inst=(g,m,L)=>{const o=new THREE.InstancedMesh(g,m,L.length),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3(),p=new THREE.Vector3();L.forEach((l,i)=>{if(l.length>3){q.setFromEuler(e.set(0,l[3]||0,0));o.setMatrixAt(i,M.compose(p.set(l[0],l[1],l[2]),q,s.set(l[4]??1,l[5]??1,l[6]??1)))}else o.setMatrixAt(i,M.makeTranslation(...l))});o.castShadow=o.receiveShadow=true;o.name=cur?.name||'';o.userData.far=curFar;scene.add(o);if(cur){cur.inst++;cur.insts.push(o)}if(L.length)track(o);return o};
export const range=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
// turn local (x,y,z) about (cx,cz) by ry: lets you design a front facing +z and then stand it anywhere
export const M4=(cx,cz,ry)=>{const c=Math.cos(ry),sn=Math.sin(ry);return(x,y,z)=>[cx+x*c+z*sn,y,cz-x*sn+z*c]};

// ---- classical orders
export function shaft(r,h,fl=20){const seg=fl*5,rows=10,p=[],ix=[];for(let j=0;j<=rows;j++){const t=j/rows,rr=r*(1-.15*Math.pow(t,1.6));for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,f=Math.abs(Math.sin(a*fl/2));const q=rr*(1-.075*Math.sqrt(f)*(t>.02&&t<.985?1:0));p.push(Math.cos(a)*q,t*h,Math.sin(a)*q)}}for(let j=0;j<rows;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i;ix.push(a,a+seg+1,a+1,a+1,a+seg+1,a+seg+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
// fluted Ionic columns at L=[[x,z],...], radius r, total height h, standing on y. o.side: volutes face along x instead of z. o.plain: no solids.
export const cols=(L,r,h,m,y,o={})=>{const bh=r*.9,ch=r*1.0;inst(shaft(r,h-bh-ch),m,L.map(p=>[p[0],y+bh,p[1]]));inst(new THREE.BoxGeometry(r*2.7,r*.36,r*2.7),m,L.map(p=>[p[0],y+r*.18,p[1]]));const t=new THREE.TorusGeometry(r*1.06,r*.2,10,32).rotateX(Math.PI/2);inst(t,m,L.map(p=>[p[0],y+r*.54,p[1]]));inst(new THREE.TorusGeometry(r*.98,r*.13,8,32).rotateX(Math.PI/2),m,L.map(p=>[p[0],y+r*.82,p[1]]));
 inst(new THREE.BoxGeometry(r*2.3,r*.24,r*2.3),m,L.map(p=>[p[0],y+h-r*.12,p[1]]));inst(new THREE.CylinderGeometry(r*1.02,r*.86,r*.5,32),m,L.map(p=>[p[0],y+h-r*.5,p[1]]));const vx=o.side?0:1;for(const s of[-1,1])for(const f of[-1,1])inst(new THREE.CylinderGeometry(r*.36,r*.36,r*.34,18).rotateX(o.side?0:Math.PI/2).rotateZ(o.side?Math.PI/2:0),m,L.map(p=>[p[0]+(vx?s*r*.95:f*r*.82),y+h-r*.56,p[1]+(vx?f*r*.82:s*r*.95)]));
 if(!o.plain)L.forEach(p=>solid(p[0]-r,p[0]+r,p[1]-r,p[1]+r,y-1,y+h))};
// triangular pediment, w wide, h high, d deep, base at y
export const pedi=(w,h,d,m,x,y,z,ry=0)=>prism([[-w/2,0],[w/2,0],[0,h]],d,m,x,y,z,{ry});
// stone balustrade from (x0,z0) to (x1,z1), standing on y
export const balus=(x0,z0,x1,z1,y,m=smooth)=>{const len=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(-(z1-z0),x1-x0),L=[];for(let t=.25;t<len;t+=.42)L.push([x0+(x1-x0)*t/len,y+.22,z0+(z1-z0)*t/len]);const g=new THREE.LatheGeometry([[.07,0],[.1,.05],[.06,.12],[.12,.28],[.09,.42],[.06,.5],[.09,.58]].map(p=>new THREE.Vector2(...p)),10);inst(g,m,L);for(const[h,yy,w]of[[.22,0,.4],[.18,.8,.42]])box(len,h,w,m,(x0+x1)/2,y+yy,(z0+z1)/2,{ry});addSolid([[Math.min(x0,x1)-.2,Math.min(z0,z1)-.2],[Math.max(x0,x1)+.2,Math.min(z0,z1)-.2],[Math.max(x0,x1)+.2,Math.max(z0,z1)+.2],[Math.min(x0,x1)-.2,Math.max(z0,z1)+.2]],y-1,y+1)};
// entablature round a rectangle: architrave fasciae, frieze, dentils, projecting cornice. k scales it; returns the top y.
export const entab=(x0,x1,z0,z1,y,k,m)=>{const b=(e,h,yy)=>box(x1-x0+2*e,h,z1-z0+2*e,m,(x0+x1)/2,yy,(z0+z1)/2);b(0,.45*k,y);b(.07*k,.5*k,y+.45*k);b(.16*k,.14*k,y+.95*k);b(.02,.9*k,y+1.09*k);b(.18*k,.16*k,y+1.99*k);b(.6*k,.12*k,y+2.4*k);b(.85*k,.34*k,y+2.5*k);b(1,.16*k,y+2.84*k);const D=[],e=.34*k,s=.42*k;for(let x=x0-e;x<=x1+e;x+=s){D.push([x,y+2.28*k,z0-e],[x,y+2.28*k,z1+e])}for(let z=z0-e;z<=z1+e;z+=s){D.push([x0-e,y+2.28*k,z],[x1+e,y+2.28*k,z])}b(.3*k,.28*k,y+2.14*k);inst(new THREE.BoxGeometry(s*.55,.26*k,s*.55),m,D);return y+3*k};

// ---- lettering. Each call makes its own texture, so keep them few and short.
const textPlane=(c,w,h,x,y,z,ry,op)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:1,opacity:op,polygonOffset:true,polygonOffsetFactor:-2}));e.position.set(x,y,z);e.rotation.y=ry;e.receiveShadow=true;scene.add(e);if(cur)cur.loose++;track(e,Math.min(curFar,Math.max(60,w*14)));return e};
// carved inscription: lines of dark serif capitals on a plane w by h centred at (x,y,z), facing +z when ry=0. px is the letter size out of 2048 across.
export const lines=(L,w,h,x,y,z,ry,px,o={})=>{const c=document.createElement('canvas');c.width=2048;c.height=Math.max(32,Math.round(2048*h/w));const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>{const Y=c.height*(i+.5)/L.length,q=Math.min(px,c.height/L.length*.82);g.font=`${o.weight||''} ${q}px ${o.font||"Georgia,'Times New Roman',serif"}`;try{g.letterSpacing=(q*.12)+'px'}catch{}g.fillStyle=o.shade||'#fff8';g.fillText(t,1026,Y+2.5,2020);g.fillStyle=o.color||'#120d08';g.fillText(t,1024,Y,2020)});return textPlane(c,w,h,x,y,z,ry,o.opacity??.95)};
// a row of words spread evenly along a band (lintel signs)
export const sign=(txt,w,h,x,y,z,ry,px=56)=>{const c=document.createElement('canvas');c.width=2048;c.height=2048*h/w;const g=c.getContext('2d');g.font=`600 ${px}px Georgia,serif`;g.textAlign='center';g.textBaseline='middle';const n=txt.length;txt.forEach((t,i)=>{const X=2048*(i+.5)/n,Y=c.height*.52;g.fillStyle='#fff6';g.fillText(t,X+1.5,Y+2,2000/n);g.fillStyle='#2b241c';g.fillText(t,X,Y,2000/n)});return textPlane(c,w,h,x,y,z,ry,.85)};
// any picture you draw yourself: draw(g,W,H) paints a canvas W by H pixels, shown on a plane w by h metres. o: {opaque, emissive (glows at night), double}
export const decal=(draw,W,H,w,h,x,y,z,ry=0,o={})=>{const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),W,H);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.MeshStandardMaterial({map:t,transparent:!o.opaque,roughness:o.rough??.9,side:o.double?THREE.DoubleSide:THREE.FrontSide,polygonOffset:true,polygonOffsetFactor:-2});if(o.emissive){m.emissiveMap=t;m.emissive=new THREE.Color(o.emissive===true?'#ffffff':o.emissive);m.emissiveIntensity=o.glow??.6}const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);e.position.set(x,y,z);e.rotation.set(o.rx||0,ry,0);e.receiveShadow=true;scene.add(e);if(cur)cur.loose++;track(e,Math.min(curFar,o.far||Math.max(60,Math.max(w,h)*14)));return e};

// ---- building fronts
// giant-order entrance: four columns, three doorways, entablature with the name. Faces +z turned by ry. o:{L ground,w width,h column height,r,m,arch,name,door}
export const portico=(cx,cz,ry,o)=>{const p=M4(cx,cz,ry),b=(w,h,d,m,x,y,z)=>box(w,h,d,m,...p(x,o.L+y,z),{ry});const W=o.w,n=4,X=range(-W/2+1.1,W/2-1.1,n);
 b(W+3,.16,4.6,step,0,0,1.9);b(W+2.4,.16,4,step,0,.16,1.7);b(W+1.8,.16,3.4,step,0,.32,1.5);
 cols(X.map(x=>{const q=p(x,0,1.15);return[q[0],q[2]]}),o.r||.66,o.h,o.m||lime,o.L+.48,{side:Math.abs(Math.sin(ry))>.5});
 b(W,.75,2.4,o.m||lime,0,o.h+.48,.6);b(W,1.15,2.3,o.m||lime,0,o.h+1.23,.6);b(W+.5,.3,2.8,o.m||lime,0,o.h+2.38,.7);b(W+1.2,.42,3.4,o.m||lime,0,o.h+2.68,.8);if(o.name)lines([o.name],W*.62,.85,...p(0,o.L+o.h+1.8,1.78),ry,120);
 for(let i=0;i<n-1;i++){const x=(X[i]+X[i+1])/2,mid=i===1;const sh=new THREE.Shape(),hw=mid?1.5:1.15,hh=o.arch?4.2:3.9;sh.moveTo(-hw,0);sh.lineTo(-hw,hh);if(o.arch||mid)sh.absarc(0,hh,hw,Math.PI,0,true);else sh.lineTo(hw,hh);sh.lineTo(hw,0);const q=p(x,o.L+.5,.2);add(new THREE.ShapeGeometry(sh,24),glass,...q,{ry});if(o.arch||mid){const t=p(x,o.L+.5+hh,.22);add(new THREE.TorusGeometry(hw+.2,.24,8,30,Math.PI),lime,...t,{ry})}for(const s of[-1,1])b(.4,hh,.3,lime,x+s*(hw+.2),.5,.15);b(hw*2,.16,.2,wood2,x,3.1,.28);for(const s of[-.5,.5])b(hw*.78,2.6,.12,o.door||wood2,x+s*hw,.5,.28);b(hw*1.9,2.5,.15,glass,x,o.h-2.6,.18);b(hw*2.2,.3,.35,lime,x,o.h-2.9,.22)}
 const a=p(-W/2,0,-.6),c=p(W/2,0,.3);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2]),o.L-1,o.L+o.h)};
// columned frontispiece over a base (Hamilton). dir=+1 faces +z.
export const front=(cx,z0,dir,o)=>{const L=o.L,w=o.w;box(w,o.base,1.6,lime,cx,L,z0);box(w+.5,.4,1.9,lime,cx,L+o.base-.4,z0);const n=o.n,X=range(cx-w/2+1.4,cx+w/2-1.4,n);cols(X.map(v=>[v,z0+dir*.6]),.62,o.h,lime,L+o.base);entab(cx-w/2,cx+w/2,z0-.9,z0+.9,L+o.base+o.h,.95,lime);lines([o.name],o.nw||5,.8,cx,L+o.base+o.h+1.62,z0+dir*.96,dir>0?0:Math.PI,150);for(let i=0;i<n-1;i++){const v=(X[i]+X[i+1])/2;box(X[1]-X[0]-1.3,o.h,.3,lime,v,L+o.base,z0);for(const yy of[.6,4.4])box(1.9,3,.2,glass,v,L+o.base+yy,z0+dir*.2);box(2.1,4.4,.3,wood,v,L,z0+dir*.75);for(const q of[-.5,.5])box(.7,2.6,.1,glass,v+q,L+1.3,z0+dir*.95)}solid(cx-w/2,cx+w/2,z0-1,z0+1,L-2,L+12)};

// ---- ironwork and site furniture
// plain iron railing with two rails and posts every 1.5 m, standing on y
export const rail=(x0,z0,x1,z1,y,o={})=>{const len=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(-(z1-z0),x1-x0),h=o.h||1.05,m=o.m||iron;for(const k of[.48,1])box(len,.05,.05,m,(x0+x1)/2,y+h*k,(z0+z1)/2,{ry});const n=Math.max(1,Math.round(len/1.5));for(let i=0;i<=n;i++)cyl(.025,.025,h+.03,m,x0+(x1-x0)*i/n,y,z0+(z1-z0)*i/n,8);if(!o.open)addSolid([[Math.min(x0,x1)-.1,Math.min(z0,z1)-.1],[Math.max(x0,x1)+.1,Math.min(z0,z1)-.1],[Math.max(x0,x1)+.1,Math.max(z0,z1)+.1],[Math.min(x0,x1)-.1,Math.max(z0,z1)+.1]],y-.5,y+h)};
// iron picket fence along a polyline [[x,z],...], following the ground. o:{h height 1.8, gap .14, base low stone kerb height, finial, m}
export const fence=(pts,o={})=>{const h=o.h||1.8,gap=o.gap||.14,m=o.m||iron,kb=o.base||0,P=[],F=[];for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],len=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(len/gap)),ry=Math.atan2(-(d-b),c-a);const y0=o.y??groundAt(a,b).h,y1=o.y??groundAt(c,d).h;for(let i=0;i<=n;i++){const t=i/n;P.push([a+(c-a)*t,y0+(y1-y0)*t+kb+h/2,b+(d-b)*t])}const mx=(a+c)/2,mz=(b+d)/2,my=(y0+y1)/2,rz=Math.atan2(y1-y0,len);for(const q of[.12,.86])box(Math.hypot(len,y1-y0),.05,.05,m,mx,my+kb+h*q,mz,{ry,rz});if(kb)box(len+.3,kb+Math.abs(y1-y0),.36,o.kerb||gran,mx,Math.min(y0,y1)-.05,mz,{ry});const nx=-(d-b)/len*.15,nz=(c-a)/len*.15;addSolid([[a+nx,b+nz],[c+nx,d+nz],[c-nx,d-nz],[a-nx,b-nz]],Math.min(y0,y1)-1,Math.max(y0,y1)+kb+h)}
 inst(new THREE.CylinderGeometry(.011,.011,h,5),m,P);if(o.finial!==false)inst(new THREE.ConeGeometry(.03,.16,5),m,P.map(p=>[p[0],p[1]+h/2+.07,p[2]]))};
// the campus lamp: fluted iron post with a white globe that glows at night. y defaults to the ground.
const LP=[[.001,0],[.24,0],[.24,.12],[.17,.2],[.15,.5],[.1,.62],[.075,.8],[.062,2],[.05,3.25],[.1,3.3],[.06,3.36],[.13,3.48],[.15,3.56],[.001,3.57]],LG=[[.001,3.55],[.13,3.56],[.22,3.68],[.235,3.82],[.2,3.97],[.1,4.07],[.001,4.1]],LC=[[.1,4.06],[.12,4.1],[.04,4.18],[.02,4.3],[.001,4.31]];
export const LAMPS=[];   // every lamp's [x,z,y of its foot,height of the light]; main.js lights the ground from this. A part with its own lamp design pushes here itself
export const lamps=(L)=>{const Q=L.map(p=>[p[0],p[2]??groundAt(p[0],p[1]).h,p[1]]);Q.forEach(p=>LAMPS.push([p[0],p[2],p[1],3.83]));const V=a=>a.map(v=>new THREE.Vector2(...v));inst(new THREE.LatheGeometry(V(LP),18),iron,Q);inst(new THREE.LatheGeometry(V(LG),20),globe,Q);inst(new THREE.LatheGeometry(V(LC),12),iron,Q);Q.forEach(p=>solid(p[0]-.2,p[0]+.2,p[2]-.2,p[2]+.2,p[1]-1,p[1]+4))};
// slatted park bench at (x,z) on the ground, its back toward ry+PI (you sit facing +z when ry=0)
export const bench=(x,z,ry=0,o={})=>{const y=o.y??groundAt(x,z).h,p=M4(x,z,ry),m=o.m||wood,L=o.len||1.8;for(let i=0;i<4;i++)box(L,.035,.09,m,...p(0,y+.44,-.16+i*.11),{ry});for(let i=0;i<3;i++)box(L,.09,.03,m,...p(0,y+.56+i*.13,-.27-i*.035),{ry,rx:-.2});for(const s of[-1,1]){box(.05,.44,.42,iron,...p(s*(L/2-.12),y,0),{ry});box(.05,.45,.05,iron,...p(s*(L/2-.12),y+.44,-.27),{ry,rx:-.2});box(.05,.04,.46,iron,...p(s*(L/2-.12),y+.62,0),{ry})}const a=p(-L/2,0,-.3),b=p(L/2,0,.25);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-.5,y+.5)};
// clipped hedge filling a rectangle
export const hedge=(x0,z0,x1,z1,h=.8,y)=>{const Y=y??groundAt((x0+x1)/2,(z0+z1)/2).h;box(x1-x0,h,z1-z0,hedgeM,(x0+x1)/2,Y,(z0+z1)/2);solid(x0,x1,z0,z1,Y-1,Y+h)};

// ---- walls with windows: the same shader the survey buildings use (parallax window reveals, blinds, lit rooms at night, ivy on brick halls)
let FM=null;const fmat=()=>FM||(FM=facade());
const FW=()=>cur.fw||(cur.fw={P:[],N:[],C:[],W:[],K:[],T:[],F:[]});
// kind: 0 plain brick (alt:1 = tan brick), 1 red brick with limestone base, quoins and window surrounds (the McKim halls; ivy grows on it),
//       2 modern concrete with wide glazing, 3 limestone with tall windows, 4 limestone with ordinary windows
// o: {L ground level (windows count up from here), H wall height above L (defaults y1-L), kind, color [r,g,b] LINEAR 0..1 tint, seed, alt,
//     fh floor-to-floor height, bay width of one window bay, base height of the limestone base (kind 1), arch storey index with round-headed windows (-1 none), shop 1 = shopfronts at street level}
export function fwall(a,b,y0,y1,o={}){const F=FW(),dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.05)return;const L=o.L??y0,H=o.H??(y1-L),n=[dz/len,0,-dx/len],t=[dx/len,0,dz/len],c=o.color||[.235,.1,.068],kd=o.kind??1,sd=o.seed??7,al=o.alt||0,cf=[o.fh||0,o.bay||0,o.base||0,(o.shop?1:0)+2*((o.arch??-1)+1)];
 const A=[[a[0],y0,a[1]],[0,y0-L,len,H]],B=[[b[0],y0,b[1]],[len,y0-L,len,H]],C=[[b[0],y1,b[1]],[len,y1-L,len,H]],D=[[a[0],y1,a[1]],[0,y1-L,len,H]];for(const q of[A,D,B,B,D,C]){F.P.push(...q[0]);F.N.push(...n);F.C.push(...c);F.W.push(...q[1]);F.K.push(kd,sd,al);F.T.push(...t);F.F.push(...cf)}}
const ringArea=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
// walls all the way round an outline [[x,z],...] from y0 up to y1, facing outward whichever way the outline is listed. Also makes it solid (o.solid:false to skip).
// o.skip: list of edge indices to leave open (for a face you build by hand). Returns the outline, oriented.
export function fring(pts,y0,y1,o={}){const r=ringArea(pts)<0?pts.slice().reverse():pts;for(let i=0;i<r.length;i++){if(o.skip&&o.skip.includes(i))continue;fwall(r[i],r[(i+1)%r.length],y0,y1,o)}if(o.solid!==false)addSolid(r,y0-1,y1);return r}
// flat roof (or any level surface) over an outline at height y. kind -1 gravel/membrane, -2 standing-seam metal (a near-white colour gives green copper)
export function froof(pts,y,o={}){const F=FW(),r=ringArea(pts)<0?pts:pts.slice().reverse(),c=o.color||[.2,.195,.185],v=r.map(p=>new THREE.Vector2(p[0],p[1]));for(const f of THREE.ShapeUtils.triangulateShape(v,[])){const cr=(v[f[1]].x-v[f[0]].x)*(v[f[2]].y-v[f[0]].y)-(v[f[1]].y-v[f[0]].y)*(v[f[2]].x-v[f[0]].x);for(const i of cr>0?[f[0],f[2],f[1]]:f){F.P.push(r[i][0],y,r[i][1]);F.N.push(0,1,0);F.C.push(...c);F.W.push(r[i][0],r[i][1],0,0);F.K.push(o.kind??-1,o.seed??7,0);F.T.push(1,0,0);F.F.push(0,0,0,0)}}}
// a whole simple building: windowed walls round the outline plus a flat roof with a parapet
export function fblock(pts,y0,y1,o={}){const r=fring(pts,y0,y1,o);froof(r,y1-(o.parapet??.5),{color:o.roof,seed:o.seed});return r}
