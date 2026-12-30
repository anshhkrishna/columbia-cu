// Shared pieces for the Riverside places: a wall frame you design facing you and stand anywhere, Gothic windows cut through real wall thickness,
// colonettes, gables, pinnacles, small stone figures and a leaded-glass material. Used by riverside.js, riverside-church.js and riverside-park.js.
import {THREE,LAMPS,addSolid,add,box,M4,far,put,stone,plain,pmat,globe,iron,inst,solid,groundAt} from '../kit.js';import {leafMat} from '../mats.js';
const PI=Math.PI;
// ---- materials. Indiana limestone for the church, Maine granite for the tomb, terne roof, schist for McGiffert Hall
const O={k:.5,bump:.3,flood:.13};
export const ls=stone(1,'#bab5a4',{k:.5,bump:.4,flood:.13}),lsT=stone(3,'#c3bcab',O),lsD=stone(3,'#98907f',O),schist=stone(1,'#6f6c66',{scale:.95,k:1,bump:1.2}),lsA=stone(3,'#7d766a',O),
 terne=stone(3,'#a2a7a6',{k:.4,bump:.15,rough:.6}),seam=stone(3,'#878d8d',{k:.4,bump:.15,rough:.6}),slate=stone(3,'#4c5256',{k:.6,bump:.4,rough:.75}),clay=stone(3,'#7a4a38',{k:.6,bump:.4}),
 grey=stone(5,'#b7b3a8',{scale:.16,k:.4,bump:.25,flood:.16}),greyT=stone(3,'#bdb9ae',{k:.45,bump:.2,flood:.16}),greyD=stone(3,'#8c8980',{k:.45,bump:.2,flood:.1}),
 bz=stone(3,'#3c4038',{k:.4,bump:.15,rough:.45,metal:.5}),verd=stone(3,'#5f8f7c',{k:.5,bump:.2,rough:.6}),oak=stone(3,'#5f3c2a',{scale:.9,k:.6}),slat=stone(3,'#6b3d1c',{scale:.9,k:.6}),blackI=plain('#15181a',.5,.4),
// leaded glass: dark by day with a lattice of cames, coloured and dim at night
 stained=pmat('rvglass',{params:{color:'#141a22',roughness:.22},body:`vec2 q=vec2(vWP.x+vWP.z,vWP.y);vec2 a=vec2(q.x+q.y,q.x-q.y)*1.9;vec2 fr=abs(fract(a)-.5);float cm=smoothstep(.40,.47,max(fr.x,fr.y));vec2 id=floor(a);float r=fract(sin(dot(id,vec2(12.9,78.2)))*437.5);
  vec3 tint=mix(vec3(.12,.2,.55),vec3(.6,.1,.08),step(.62,r));tint=mix(tint,vec3(.75,.5,.16),step(.86,r));gAlb=mix(gAlb*(.6+.9*tint),vec3(.055,.055,.06),cm*.8);gR=mix(.18,.7,cm);gE=tint*(1.-cm)*uNight*.55;`});
// ---- outlines of an opening w wide and h high to its top: 'p' pointed, 'r' round, 'q' round-shouldered with a slight point, 'b' flat. Points run up the right side and down the left.
const PT=new Map();
// small arches are made of fewer pieces
const top=(w,h,k,n=w<1.35?2:w<2.7?3:4)=>{const key=[w,h,k,n].join();let L=PT.get(key);if(L)return L;const a=w/2;L=[];if(k==='b')L=[[a,h],[-a,h]];else if(k==='r')for(let i=0;i<=2*n;i++){const t=PI*i/(2*n);L.push([a*Math.cos(t),h-a+a*Math.sin(t)])}
 else{const R=w*(k==='q'?.6:.86),rise=Math.sqrt(R*R-(R-a)*(R-a)),s=h-rise,tm=Math.acos((R-a)/R);for(let i=0;i<=n;i++){const t=tm*i/n;L.push([a-R+R*Math.cos(t),s+R*Math.sin(t)])}for(let i=n-1;i>=0;i--){const t=tm*i/n;L.push([-(a-R+R*Math.cos(t)),s+R*Math.sin(t)])}}PT.set(key,L);return L};
const ring=o=>{if(o.k==='c')return Array.from({length:o.n||14},(_,i)=>{const t=i/(o.n||14)*PI*2;return[o.x+o.w/2*Math.cos(t),o.y+o.w/2*Math.sin(t)]});return[[o.x-o.w/2,o.y],[o.x+o.w/2,o.y],...top(o.w,o.h,o.k,o.n).map(p=>[o.x+p[0],o.y+p[1]])]};
const V2=L=>L.map(p=>new THREE.Vector2(p[0],p[1]));
const cache=(m,k,f)=>{let g=m.get(k);if(!g)m.set(k,g=f());return g},GC=new Map();
// flat outline with holes, extruded back from z=0; nb leaves out the back face, which a wall hides
const ext=(outer,holes,d,nb)=>{const s=new THREE.Shape(V2(outer));for(const h of holes)s.holes.push(new THREE.Path(V2(h)));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:1});g.translate(0,0,-d);if(!nb)return g;const p=g.attributes.position.array,P=[];for(let i=0;i<p.length;i+=9)if(!(p[i+2]<-d+1e-4&&p[i+5]<-d+1e-4&&p[i+8]<-d+1e-4))for(let k=0;k<9;k++)P.push(p[i+k]);const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.computeVertexNormals();return q};
const wedgeG=(()=>{const g=new THREE.BufferGeometry(),A=[-.5,0,0],B=[.5,0,0],C=[.5,1,0],D=[-.5,1,0],E=[-.5,0,1],F=[.5,0,1],T=[E,F,C,E,C,D, A,E,D, F,B,C, B,A,D,B,D,C, A,B,F,A,F,E];g.setAttribute('position',new THREE.Float32BufferAttribute(T.flat(),3));g.computeVertexNormals();return g})();
const shG=new THREE.CylinderGeometry(1,1,1,6,1,true),cylG=new THREE.CylinderGeometry(1,1,1,10),octG=new THREE.CylinderGeometry(1,1,1,8).rotateY(PI/8),pyrG=new THREE.ConeGeometry(Math.SQRT1_2,1,4).rotateY(PI/4),gabG=(()=>{const g=ext([[-.5,0],[.5,0],[0,1]],[],1);return g})();
const robe=new THREE.LatheGeometry(V2([[.18,0],[.15,.48],[.2,.72],[.07,.84],[.09,.92],[.001,1]]),5);
// a column-figure for the portals: a robe in deep folds, shoulders, two forearms holding a book, a head with a halo. 1 unit tall, facing +z
const saint=(()=>{const P=[],ad=(g,m)=>{const q=(g.index?g.toNonIndexed():g).applyMatrix4(m||new THREE.Matrix4());P.push(q.attributes.position.array)},T=(x,y,z,rx=0,rz=0)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,0,rz)).setPosition(x,y,z);
 const b=new THREE.LatheGeometry(V2([[.001,0],[.105,0],[.1,.12],[.088,.4],[.1,.6],[.118,.74],[.105,.81],[.04,.845],[.036,.87]]),16),p=b.attributes.position;for(let i=0;i<p.count;i++){const a=Math.floor(i/9),y=p.getY(i),k=y<.72?(a%2?.8:1.06):1;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k*.86)}ad(b);
 ad(new THREE.SphereGeometry(1,8,6).scale(.047,.066,.052),T(0,.915,.012));ad(new THREE.ConeGeometry(.04,.09,5).rotateX(PI),T(0,.85,.04));ad(new THREE.CylinderGeometry(.092,.092,.018,14).rotateX(PI/2),T(0,.925,-.045));
 for(const s of[-1,1])ad(new THREE.BoxGeometry(.13,.04,.045),T(s*.07,.64,.088,0,s*-.5));ad(new THREE.BoxGeometry(.075,.1,.03),T(0,.665,.115,-.12));ad(new THREE.BoxGeometry(.2,.03,.17),T(0,-.012,0));
 const n=P.reduce((a,v)=>a+v.length,0),A=new Float32Array(n);let o=0;for(const v of P){A.set(v,o);o+=v.length}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A,3));g.computeVertexNormals();return g})();
export {saint};
// stepped buttress: L=[[y0,y1,depth],...] from the ground up, each stage with a sloping stone set-off
export const setoff=(f,w,x,z,L)=>{for(const[y0,y1,d]of L){f.b(w,y1-y0,d+.6,ls,x,y0,z+d/2-.3);f.wedge(w,Math.min(1.3,(y1-y0)*.3),.55,lsT,x,y1,z+d-.55);f.b(w+.12,.16,.12,lsT,x,y1-.05,z+d+.02)}};
// the slatted park bench with iron ends, facing +z at ry=0 (the kit's own bench tips sideways when it is turned)
export const seat=(x,z,ry=0)=>{const y=groundAt(x,z).h,f=F(x,z,ry);for(let i=0;i<4;i++)f.b(1.85,.035,.09,slat,0,y+.43,-.16+i*.115);for(let i=0;i<3;i++)f.b(1.85,.1,.03,slat,0,y+.54+i*.14,-.25-i*.04,{rx:-.26});
 for(const s of[-.8,0,.8]){f.b(.05,.42,.06,iron,s,y,.18);f.b(.05,.48,.06,iron,s,y,-.24,{rx:.08});f.b(.05,.05,.5,iron,s,y+.385,-.02);f.b(.05,.52,.04,iron,s,y+.44,-.31,{rx:-.26});if(s)f.b(.06,.04,.46,iron,s,y+.64,-.04)}f.solid(-.95,.95,-.4,.28,y-.5,y+.5,addSolid)};
const frus=k=>cache(GC,'f'+k,()=>new THREE.CylinderGeometry(Math.SQRT1_2*k,Math.SQRT1_2,1,4).rotateY(PI/4));
export const blob=new THREE.IcosahedronGeometry(1,1);
const sph8=new THREE.SphereGeometry(1,10,7);
export {sph8,octG,cylG,pyrG,robe,ext,top,ring};
// ---- F(cx,cz,ry): a face centred at (cx,cz) looking along ry. x runs to the viewer's right, z toward the viewer, y is up (bottom of each piece).
// pieces tilt in the face's own frame
const own=e=>{e.rotation.order='YXZ';return e};
export const F=(cx,cz,ry=0)=>{const p=M4(cx,cz,ry),f={p,ry,
 b:(w,h,d,m,x,y,z,o={})=>own(box(w,h,d,m,...p(x,y,z),{ry,...o})),
 g:(geo,m,x,y,z,s,o={})=>own(add(geo,m,...p(x,y,z),{...o,ry:ry+(o.ry||0),s})),
 // wall panel w by h with openings cut through depth d, front face at z. o.glass puts a sheet behind it
 wall:(w,h,holes,m,x,y,z,d=.5,gl,open)=>{const key='w'+JSON.stringify([w,h,holes,d,open]);add(cache(GC,key,()=>ext([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],holes.map(ring),d,!open)),m,...p(x,y,z),{ry});
  if(gl)for(const o of holes){const c=o.k==='c',W=o.w+.1,H=c?W:o.h+.1;box(W,H,.05,gl,...p(x+o.x,y+(c?o.y-W/2:o.y-.05),z-d-.02),{ry})}},
 // any upright outline, extruded back from z
 cut:(outer,holes,d,m,x,y,z,nb)=>add(ext(outer,holes.map(ring),d,nb),m,...p(x,y,z),{ry}),
 // moulded surround of an opening: a band t wide standing d proud
 hood:(w,h,k,t,d,m,x,y,z,jamb=1)=>{const g=cache(GC,'h'+[w,h,k,t,d,jamb],()=>{const n=w<1.35?2:w<2.7?3:4,i=top(w,h,k,n),o=top(w+2*t,h+t*(k==='p'?1.12:1),k,n),j=jamb?[[w/2+t,0]]:[],a=jamb?[[-w/2-t,0],[-w/2,0]]:[],e=jamb?[[w/2,0]]:[];return ext([...e,...j,...o,...a,...i.slice().reverse()],[],d,1)});add(g,m,...p(x,y,z),{ry})},
 // a colonette: shaft, base and bell capital
 col:(x,y,z,r,h,m=lsT)=>{f.g(shG,m,x,y+h/2,z,[r,h,r]);if(r>.13)f.b(r*2.9,r*1.2,r*2.9,m,x,y,z);f.b(r*2.8,r*1.5,r*2.8,m,x,y+h-r*1.5,z)},
 // sloping stone set-off: full height h at the wall, nothing at the front
 wedge:(w,h,d,m,x,y,z)=>f.g(wedgeG,m,x,y,z,[w,h,d]),
 gable:(w,h,d,m,x,y,z)=>f.g(gabG,m,x,y,z,[w,h,d]),
 pyr:(w,h,m,x,y,z,o)=>f.g(pyrG,m,x,y+h/2,z,[w,h,w],o),
 frus:(w,h,k,m,x,y,z,o)=>f.g(frus(k),m,x,y+h/2,z,[w,h,w],o),
 // pinnacle: square shaft, gablets, crocketed spire and a finial
 pin:(w,h,m,x,y,z,o={})=>{const sh=h*.34;f.g(unitB,m,x,y+sh/2,z,[w,sh,w],o);f.g(pyrG,m,x,y+sh+h*.31,z,[w*.98,h*.62,w*.98],o);far(260,()=>{f.b(w*.36,h*.05,w*.36,m,x,y+h*.925,z);f.b(w*.18,h*.12,w*.18,m,x,y+h*.95,z);const q=w*.3,yy=y+sh+h*.26;if(w>.7)for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])f.b(w*.17,w*.17,w*.17,m,x+a*q,yy,z+b*q)})},
 // a small carved figure in a robe
 fig:(x,y,z,h,m=lsT,o)=>f.g(robe,m,x,y,z,[h*.78,h,h*.78],o),
 solid:(x0,x1,z0,z1,y0,y1,add)=>add([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(q=>{const a=p(q[0],0,q[1]);return[a[0],a[2]]}),y0,y1)};return f};
const unitB=new THREE.BoxGeometry(1,1,1);
// openwork railing: a row of small pointed arches under a rail, L long and h high, standing on y
export const openRail=(f,L,h,m,x,y,z,sp=.62)=>{const n=Math.max(2,Math.round(L/sp)),s=L/n;f.wall(L,h,Array.from({length:n},(_,i)=>({x:(i+.5)*s-L/2,y:h*.16,w:s*.62,h:h*.6,k:'r',n:2})),m,x,y,z,.24,null,1);f.b(L,h*.13,.42,m,x,y+h*.94,z-.12)};
// New York park lamp: fluted black post with a glowing acorn. L=[[x,z],...]
const lp=new THREE.LatheGeometry(V2([[.001,0],[.23,0],[.23,.1],[.15,.22],[.13,.62],[.08,.72],[.055,1.1],[.045,3.1],[.09,3.16],[.05,3.22],[.13,3.36],[.001,3.36]]),8),lg=new THREE.LatheGeometry(V2([[.001,3.36],[.13,3.36],[.19,3.56],[.17,3.78],[.08,3.95],[.001,3.96]]),8),lc=new THREE.LatheGeometry(V2([[.12,3.93],[.05,4.06],[.015,4.2],[.001,4.21]]),8);
export const parkLamps=L=>{const Q=L.map(p=>[p[0],groundAt(p[0],p[1]).h,p[1]]);inst(lp,iron,Q);inst(lg,globe,Q);inst(lc,iron,Q);for(const q of Q){LAMPS.push([q[0],q[2],q[1],3.7]);solid(q[0]-.18,q[0]+.18,q[2]-.18,q[2]+.18,q[1]-1,q[1]+4)}};
// leaf cards over rounded bushes, so a shrub does not read as a boulder. L=[[x,y,z,rx,ry,rz,count],...]
let leafM=null;export const bushes=(L,tint='#2f4a22',size=.3)=>{L=L.map(b=>[...b.slice(0,6),Math.ceil(b[6]*.34),b[7]]);size*=1.6;if(!leafM){const t=new THREE.TextureLoader().load('a/leaf0.webp');t.colorSpace=THREE.SRGBColorSpace;leafM=leafMat(t,'hedge')}
 let s=17;const rnd=()=>(s=s*16807%2147483647)/2147483647,n=L.reduce((a,b)=>a+b[6],0),o=new THREE.InstancedMesh(new THREE.PlaneGeometry(size,size),leafM,n),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color(),v=new THREE.Vector3(),w=new THREE.Vector3();let k=0;
 for(const[x,y,z,a,b,d,N,flat]of L)for(let i=0;i<N;i++){const t=1-1.7*(i+.5)/N,h=i*2.39996,r=Math.sqrt(1-t*t),j=.94+.2*rnd();if(flat){const u=Math.sqrt(rnd());v.set(x+rnd()*.12,y+Math.sin(h)*u*b,z+Math.cos(h)*u*d);e.set(rnd()*6,PI/2+rnd()*.7-.35,0,'YXZ')}else{v.set(x+Math.cos(h)*r*a*j,y+t*b*j,z+Math.sin(h)*r*d*j);e.set(rnd()*3,rnd()*6,rnd()*3,'XYZ')}o.setMatrixAt(k,m.compose(v,q.setFromEuler(e),w.setScalar(.7+rnd()*.7)));o.setColorAt(k++,c.set(tint).offsetHSL((rnd()-.5)*.03,0,(rnd()-.5)*.05))}
 o.castShadow=o.receiveShadow=true;far(170,()=>put(o))};
