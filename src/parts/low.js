// Low Memorial Library (McKim, Mead & White, 1897): the building itself. Its plaza, steps and fountains are in low-plaza.js.
// Plan and heights follow the city survey (cornice line, arm roofs 25.5, drum 35.1, dome 45.7); the orders, windows and
// inscriptions follow photographs. The granite base is 12 ft high, so the portico floor is at y = 8.
import {THREE,hedge,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,lines,decal,put,far,gran,smooth,step,dkb,copper,bronze,iron,dark,globe,hedgeM,stone,plain,pmat,addSolid,groundAt,scene} from '../kit.js';import {solids} from '../city.js';import {leafMat} from '../mats.js';
export const CX=10,CZ=-97.4,B=8,CT=18.7,ET=21.8,AT=24.6,RT=25.45,T0=4.3;
// ---- outlines. ring(d): the cross-shaped plan with its four chamfered corners, d metres inside the surveyed cornice line (clockwise from the NW corner of the north arm)
export const ring=(d,zs)=>{const a=17.3-d,b=17.15-d,k=38.5-d*1.4142,rx=29.85-d,rn=30.1-d,rs=zs??29.7-d;return[[-a,-rn],[a,-rn],[a,-(k-a)],[k-b,-b],[rx,-b],[rx,b],[k-b,b],[a,k-a],[a,rs],[-a,rs],[-a,k-a],[-(k-b),b],[-rx,b],[-rx,-b],[-(k-b),-b],[-a,-(k-a)]].map(p=>[CX+p[0],CZ+p[1]])};
// oct(d): the drum. Its four main faces stand forward as shallow pavilions, so each cut corner is stepped back (measured from the orthophoto)
const oct=d=>{const h=17.35-d,q=9.95-d,S=9.95+16.1-d*1.4142,r=S-q;return[[-q,-h],[q,-h],[q,-r],[r,-q],[h,-q],[h,q],[r,q],[q,r],[q,h],[-q,h],[-q,r],[-r,q],[-h,q],[-h,-q],[-r,-q],[-q,-r]].map(p=>[CX+p[0],CZ+p[1]])};
const edges=pts=>pts.map((a,i)=>{const b=pts[(i+1)%pts.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;return{a,b,len,nx,nz,ry:Math.atan2(nx,nz),mx:(a[0]+b[0])/2,mz:(a[1]+b[1])/2}});
// a level slice of any outline between y0 and y1
const ext=(pts,y0,y1,m,o)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-p[1]))),{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);return add(g,m,0,y0,0,o)};
// copies of one geometry spaced along every edge of an outline, turned to face outward
const along=(pts,sp,y,g,m,skip=[])=>{const L=[];edges(pts).forEach((e,i)=>{if(skip.includes(i))return;const n=Math.max(1,Math.round(e.len/sp));for(let k=0;k<n;k++){const t=(k+.5)/n;L.push([e.a[0]+(e.b[0]-e.a[0])*t,y,e.a[1]+(e.b[1]-e.a[1])*t,e.ry])}});return inst(g,m,L)};
// Tints share the shader settings of kit materials wherever they can: a new combination of settings costs a new shader program, a new colour is free.
// ---- materials: Indiana limestone in coursed ashlar, Milford granite base, weathered stone dome
const ashlar=(key,tint,ch,cw,flood)=>pmat('low'+key,{params:{color:new THREE.Color(tint)},body:`
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;float hh=1.;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);hh=0.;}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 float cy=uv.y/${ch.toFixed(3)},rw=floor(cy),fy=fract(cy),cxx=uv.x/${cw.toFixed(3)}+mod(rw,2.)*.5,fx=fract(cxx);
 float jn=max(1.-smoothstep(0.,.035,min(fy,1.-fy)),1.-smoothstep(0.,.014,min(fx,1.-fx)))*hh;float tone=.95+.1*vn(vec2(floor(cxx),rw)*7.3);
 uv*=.35;gAlb*=alb(1,uv,.5)*mix(1.,tone,hh);vec4 n=nrm(1,uv,.4);gN=normalize(Nw*n.z+T*n.x+B*n.y);gR=mix(.6,1.,n.w)*.9;
 float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;gAlb*=(.84+.26*st)*(1.-.2*jn);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*${flood.toFixed(3)};`});
export const wall=ashlar('wall','#b6a88d',.62,1.55,.13),base=ashlar('base','#b3a896',.92,2.3,.1),trim=stone(3,'#bcae93',{k:.5,bump:.2,flood:.14}),colM=stone(3,'#c2b59c',{k:.45,bump:.2,flood:.16}),roofM=stone(3,'#a5a297',{k:.5,bump:.2,rough:.65}),ringM=stone(5,'#8f8a7d',{scale:.3,k:.5,bump:.3}),
 brass=plain('#6d5a36',.5,.4),yew=stone(7,'#33411f',{scale:.9,k:.9,bump:1.2}),bz=stone(3,'#3a3128',{k:.4,bump:.15,rough:.42,metal:.6}),
 domeM=pmat('lowdome',{params:{color:new THREE.Color('#aaa08c')},body:`
 vec2 q=vWP.xz-vec2(${CX.toFixed(2)},${CZ.toFixed(2)});float r=length(q),ph=atan(r,vWP.y-30.36)*15.34/.6,rw=floor(ph),fy=fract(ph);float nn=max(8.,floor(6.283*15.34*sin((rw+.5)*.6/15.34)/.8));float cxx=atan(q.y,q.x)/6.283*nn+mod(rw,2.)*.5,fx=fract(cxx);
 float jn=max(1.-smoothstep(0.,.07,min(fy,1.-fy)),1.-smoothstep(0.,.05,min(fx,1.-fx)));gAlb*=alb(5,vWP.xz*.3,.5)*(.9+.2*vn(vec2(floor(cxx),rw)*3.1))*(1.-.28*jn)*(.78+.34*vn(q*.22));gR=.88;`});
// window glass that picks up a little sky by day and glows at night; lettering that keeps its thin strokes from far off
export const gl=pmat('lowglass',{params:{color:'#1d2023',roughness:.12,metalness:0},body:'gAlb*=.75+.5*vn(vWP.xy*.35+vWP.z*.2);gE=mix(vec3(1.,.62,.3),vec3(1.,.8,.55),vn(vWP.xy*.4))*uNight*.6*(.45+.7*vn(floor(vWP.xz*.5)+floor(vWP.y*.35)));'});
export const carve=(L,w,h,x,y,z,ry,px,o={})=>{const e=lines(L,w,h,x,y,z,ry,px,{color:'#332b22',shade:'#fff0',font:"'Trajan Pro',Optima,Georgia,serif",weight:'700',opacity:.92,...o});e.material.depthWrite=false;return e};
// weathered stone: the tops of cornices are grey, their undersides sooty. Same shader as trim, other tints.
const T3={k:.5,bump:.2,flood:.14},aged=stone(3,'#8d877a',T3),soot=stone(3,'#5f594e',T3),shade=stone(3,'#d0c9b8',T3),blind=stone(3,'#a39d8e',T3),lattice=stone(3,'#a9aca6',T3),blueB=stone(3,'#7d92b8',T3),white=stone(3,'#eeeeea',T3);
const verd=stone(3,'#5d9080',{k:.5,bump:.2,rough:.65});
export const rail=plain('#6c6b5e',.5,.4);
const OLD=[[-5,-77.2],[25,-77.2],[25,-74.5],[33,-74.5],[33,-82],[39.4,-82],[39.4,-114],[33,-114],[33,-121],[25,-121],[25,-128.3],[-5,-128.3],[-5,-121],[-13,-121],[-13,-114],[-19.4,-114],[-19.4,-82],[-13,-82],[-13,-74.5],[-5,-74.5]];
// city.js still draws an older, hand-typed body for Low (its last block) that pokes out at the four cut corners. Fold away just those triangles and its solid.
const clearOld=()=>{const on=(x,z)=>OLD.some(p=>Math.abs(p[0]-x)<.01&&Math.abs(p[1]-z)<.01);scene.traverse(o=>{const g=o.isMesh&&o.geometry;if(!g||!g.attributes.aW||g.index||/:facade$/.test(o.name))return;const a=g.attributes.position,A=a.array;let n=0;
  for(let i=0;i<A.length;i+=9)if(on(A[i],A[i+2])&&on(A[i+3],A[i+5])&&on(A[i+6],A[i+8])){for(let k=0;k<9;k+=3){A[i+k]=10;A[i+k+1]=0;A[i+k+2]=-97}n++}if(n)a.needsUpdate=true});
 for(const s of solids)if(s.r.length===20&&s.r[0][0]===-5&&s.r[0][1]===-77.2)s.y0=s.y1=-99};
const beech=stone(7,'#33251f',{scale:.9,k:.9,bump:1.2});
// three lumpy shrub shapes
const lump=[1,2,3].map(q=>{const g=new THREE.IcosahedronGeometry(1,4),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.13*Math.sin(v.x*5.1+q*3)*Math.sin(v.y*4.7+q)*Math.sin(v.z*5.3+q*2)*2+.07*Math.sin(v.x*13+q)*Math.sin(v.y*11)*Math.sin(v.z*12+q);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}const m=new THREE.BufferGeometry();m.setAttribute('position',p);const n=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();n.set([v.x,v.y,v.z],i*3)}m.setAttribute('normal',new THREE.BufferAttribute(n,3));return m});
// leaf cards over a rounded mass (centre, radii), in the same leaf material as the campus hedges, so a shrub does not read as a boulder
let leafM=null,seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,cards=[];
export const tufts=(col,x,y,z,rx,ry,rz,n)=>{for(let i=0;i<n;i++){const t=1-1.8*(i+.5)/n,a=i*2.39996,q=Math.sqrt(1-t*t),k=.94+.2*rnd();cards.push([x+Math.cos(a)*q*rx*k,y+t*ry*k,z+Math.sin(a)*q*rz*k,col])}};
export const flushTufts=()=>{if(!leafM){const t=new THREE.TextureLoader().load('a/leaf0.webp');t.colorSpace=THREE.SRGBColorSpace;leafM=leafMat(t,'hedge')}
 // one mesh for each side of the axis, hidden when far enough away for the solid core to do
 for(const s of[-1,1]){const C=cards.filter(c=>(c[0]-CX)*s>0),o=new THREE.InstancedMesh(new THREE.PlaneGeometry(.26,.26),leafM,C.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color(),v=new THREE.Vector3(),w=new THREE.Vector3();
  C.forEach((p,i)=>{o.setMatrixAt(i,m.compose(v.set(p[0],p[1],p[2]),q.setFromEuler(e.set(rnd()*3,rnd()*6,rnd()*3)),w.setScalar(.7+rnd()*.7)));o.setColorAt(i,c.set(p[3]).offsetHSL((rnd()-.5)*.03,0,(rnd()-.5)*.05))});o.castShadow=o.receiveShadow=true;far(170,()=>put(o))}cards.length=0};
export {lump,yew as yewM};
export default function build(){
 const W=.75,E=edges(ring(W)),glass=gl;clearOld();
 // ---- body: granite base, limestone walls, the main entablature carried right round, attic storey, crown cornice with its cresting
 ext(ring(W-.42),T0-1,T0+.55,base);ext(ring(W-.3),T0+.55,B-.5,base);ext(ring(W-.38),B-.5,B-.32,trim);ext(ring(W-.22),B-.32,B,base);
 ext(ring(W,24.8),B,CT,wall);for(const s of[-1,1])box(1.65,CT-B,4.16,wall,CX+s*15.725,B,-70.53);   // the south arm stops at the back wall of the portico; its side walls end in antae
 // round the body the order is only a banded architrave, a plain frieze and a slim cornice: the deep cornice belongs to the portico
 ext(ring(W-.03),CT,19.14,trim);ext(ring(W-.09),19.14,19.56,trim);ext(ring(W-.24),19.56,19.7,aged);ext(ring(W-.02),19.7,21.02,wall);
 ext(ring(W-.14),21.02,21.3,trim);ext(ring(W-.36),21.3,21.62,aged);ext(ring(W-.28),21.62,ET,aged);
 ext(ring(W-.06),ET,22.12,trim);ext(ring(W+.08),22.12,AT,wall);ext(ring(W-.06),AT,24.8,trim);ext(ring(W-.34),24.8,25.1,soot);ext(ring(W-.6),25.1,RT,aged);ext(ring(W+.25),25,RT+.02,roofM);
 far(260,()=>along(ring(W-.1),.3,19.4,new THREE.BoxGeometry(.16,.17,.2),trim));
 // cresting: a carved band with a palmette every two metres, scrolls between them, a larger one at each corner
 const pal=(()=>{const s=new THREE.Shape();s.moveTo(-.3,0);s.lineTo(-.3,.1);s.quadraticCurveTo(-.4,.3,-.24,.36);s.quadraticCurveTo(-.3,.56,-.12,.56);s.quadraticCurveTo(-.08,.7,0,.72);s.quadraticCurveTo(.08,.7,.12,.56);s.quadraticCurveTo(.3,.56,.24,.36);s.quadraticCurveTo(.4,.3,.3,.1);s.lineTo(.3,0);const g=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelThickness:.05,bevelSize:.03,bevelSegments:1,curveSegments:4});g.translate(0,0,-.1);return g})();
 const crest=(pts,y,h,skip=[],lim=600)=>{const E2=edges(pts);E2.forEach((e,i)=>{if(skip.includes(i))return;box(e.len,h,.3,aged,e.mx-e.nx*.16,y,e.mz-e.nz*.16,{ry:e.ry});box(e.len,.1,.42,aged,e.mx-e.nx*.12,y+h-.05,e.mz-e.nz*.12,{ry:e.ry})});
  far(lim,()=>{const L=[];E2.forEach((e,i)=>{if(skip.includes(i))return;const n=Math.max(1,Math.round(e.len/2)),c=e.len>4;for(let k=0;k<=n;k++){const end=k===0||k===n,t=k/n;if(end&&!c)continue;L.push([e.a[0]+(e.b[0]-e.a[0])*t-e.nx*.1,y,e.a[1]+(e.b[1]-e.a[1])*t-e.nz*.1,e.ry,end?1.5:1.05,end?1.5:1.2,1.2])}});inst(pal,aged,L)});
  far(160,()=>{const g=new THREE.TorusGeometry(.13,.045,5,12);const L=[];E2.forEach((e,i)=>{if(skip.includes(i))return;const n=Math.max(1,Math.round(e.len/2))*4;for(let k=0;k<n;k++){if(k%4===0||k%4===3)continue;const t=(k+.5)/n;L.push([e.a[0]+(e.b[0]-e.a[0])*t,y+h*.5,e.a[1]+(e.b[1]-e.a[1])*t,e.ry])}});inst(g,aged,L)})};
 crest(ring(W-.5),RT,.42,[8]);for(const s of[-1,1])box(2.2,.42,.3,aged,CX+s*15.9,RT,-68.35);
 addSolid(ring(W-.3,24.8),T0-2,26);for(const s of[-1,1])solid(CX+s*15.8-.75,CX+s*15.8+.75,-73.4,-68.4,T0-2,26);
 // ---- windows. Each face is laid out in its own frame: x along the wall, z outward.
 const frame=(e)=>{const p=M4(e.mx,e.mz,e.ry),ry=e.ry,b=(w,h,d,m,x,y,z)=>box(w,h,d,m,...p(x,y,z),{ry});
  // glass w by h with its sill at y in a moulded stone architrave; k: 1 cornice hood on consoles, 2 pediment as well
  const win=(x,y,w,h,k=0,z=0)=>{b(w,h,.08,glass,x,y,z+.06);for(const s of[-1,1])b(.3,h+.3,.2,trim,x+s*(w/2+.15),y,z+.1);b(w+.6,.3,.2,trim,x,y+h,z+.1);b(w+.84,.2,.32,trim,x,y-.2,z+.16);
   if(k){b(w+.5,.26,.16,trim,x,y+h+.3,.08);b(w+1.2,.2,.5,soot,x,y+h+.56,.25);b(w+1.3,.07,.56,aged,x,y+h+.76,.28);for(const s of[-1,1])b(.2,.62,.34,aged,x+s*(w/2+.42),y+h+.06,.15)}
   if(k>1)prism([[-w/2-.6,0],[w/2+.6,0],[0,.5]],.4,trim,...p(x,y+h+.76,.2),{ry});
   // double-hung sashes: a frame, a heavy meeting rail, and a drawn blind in some
   for(const s of[-1,1])b(.07,h,.08,bz,x+s*(w/2-.035),y,z+.1);b(w,.08,.08,bz,x,y+h-.08,z+.1);b(w,.1,.09,bz,x,y+h*.5-.05,z+.105);b(w,.1,.08,bz,x,y,z+.1);
   const r=Math.abs(Math.sin((e.mx+x*3.1)*12.9+y*7.7+e.mz)*43758.5)%1;if(r<.4)far(300,()=>b(w-.14,h*(r<.08?.86:r<.22?.48:.25),.02,blind,x,y+h*(1-(r<.08?.86:r<.22?.48:.25))-.08,z+.105))};
  // giant pilaster answering the columns of the portico
  const pil=x=>{b(1.5,.24,.4,trim,x,B,.2);b(1.38,.26,.34,trim,x,B+.24,.17);b(1.2,CT-B-1.1,.24,trim,x,B+.5,.12);b(1.28,.12,.3,trim,x,CT-.86,.15);b(1.24,.4,.27,trim,x,CT-.74,.135);b(1.36,.16,.36,trim,x,CT-.34,.18);b(1.46,.18,.42,trim,x,CT-.18,.21);};
  return{p,ry,b,win,pil}};
 // long fronts (1903 view): nine bays between ten flat pilasters, tall windows filling each bay on two floors with a sunk panel between, no hoods
 const bay=(f,x)=>{const w=1.6;f.win(x,9,w,3.6);f.b(w,.7,.06,trim,x,13.35,.03);f.win(x,14.7,w,3.3);f.win(x,22.42,1.35,1.75);f.win(x,5.45,1.35,1.35,0,.3)};
 // everywhere else: a hooded window, a smaller one over it, an attic window, a barred one in the base
 const flank=(f,x,small)=>{f.win(x,8.95,1.35,3.1,1);if(small){f.win(x,14.5,1.2,1.75);f.b(1.9,.14,.14,aged,x,16.62,.12);f.b(1.7,1.1,.06,trim,x,16.95,.03);f.b(1.4,.8,.1,wall,x,17.1,.02)}else f.win(x,14.8,1.35,2.7);f.win(x,22.42,1.25,1.75)};
 E.forEach((e,i)=>{if(i===8)return;const f=frame(e);
  if(i%4===0){const st=(e.len-1.5)/9;for(let k=0;k<9;k++)bay(f,(k-4)*st);for(let k=0;k<10;k++)f.pil((k-4.5)*st)}
  else if(i%2===0){flank(f,0,1);
   // the basement doors: one in the foot of each cut corner, under a bracketed hood, with a worn granite step
   f.b(1.9,2.75,.1,bz,0,T0,.42);for(const s of[-1,1]){f.b(.36,3.05,.3,trim,s*1.13,T0,.45);f.b(.68,1.55,.05,glass,s*.45,T0+.95,.46);f.b(.68,.6,.04,bz,s*.45,T0+.2,.47)}f.b(2.62,.36,.32,trim,0,T0+2.75,.46);f.b(3.1,.2,.66,aged,0,T0+3.1,.62);f.b(.05,2.7,.05,bz,0,T0,.47);f.b(3,.12,1.4,step,0,T0-.02,1);
   far(120,()=>{for(const s of[-1,1]){f.b(.04,.5,.06,brass,s*.12,T0+1,.52);const q=f.p(s*1.75,T0+2.3,.66);sphere(.15,globe,...q);f.b(.05,.05,.36,bz,s*1.75,T0+2.12,.5)}})}
  else{flank(f,0);f.win(0,5.45,1.25,1.35,0,.3);if(i===7||i===9)f.pil((i===7?1:-1)*(e.len/2-.62))}});
 // iron bars over the base windows
 far(110,()=>{const L=[];E.forEach((e,i)=>{if(i===8||i%4===2)return;const p=M4(e.mx,e.mz,e.ry);const X=i%4===0?range(-4,4,9).map(k=>k*(e.len-1.5)/9):[0];for(const x of X)for(let q=-3;q<=3;q++)L.push([...p(x+q*.18,5.45+.675,.47)])});inst(new THREE.CylinderGeometry(.014,.014,1.35,5),iron,L)});
 // ---- the portico: ten fluted Ionic columns 35 ft high between antae, bronze doors, two tiers of windows behind
 {const zb=-72.6,zc=-67.52,X=range(CX-14.15,CX+14.15,10),bx=(w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z);
  box(33.8,B-T0+1,1.5,base,CX,T0-1,-67.25);box(34,.22,6.4,step,CX,B-.2,-69.55);   // stylobate
  cols(X.map(x=>[x,zc]),.64,CT-B,colM,B);
  for(const s of[-1,1]){const f=frame({mx:CX+s*15.725,mz:-68.45,ry:0});f.pil(s*.2);const g=frame({mx:CX+s*14.9,mz:-70.5,ry:-s*Math.PI/2});g.b(1.2,CT-B-.5,.12,trim,0,B+.4,.06)}
  // the portico's own entablature and deep, soot-streaked cornice, standing clear of the body
  {const e=(d,y,h,m)=>box(29.6+2*d,h,5.8+d,m,CX,y,-69.8+d/2);e(0,CT,.36,trim);e(.05,CT+.36,.4,trim);e(.16,19.46,.16,aged);e(.02,19.62,1.1,colM);e(.12,20.72,.12,trim);e(.3,20.84,.24,soot);e(.92,21.08,.34,soot);e(1,21.42,.28,aged);e(.7,21.7,.12,aged);
   far(320,()=>{const D=[],M=[];for(const s of[-1,1])for(let z=-71;z<-67;z+=.8)M.push([CX+s*15.35,20.98,z,Math.PI/2]);for(let x=-15;x<=15.01;x+=.75)M.push([CX+x,20.98,-66.45]);for(let x=-14.8;x<=14.81;x+=.3)D.push([CX+x,20.78,-66.76]);inst(new THREE.BoxGeometry(.34,.22,.62),aged,M);inst(new THREE.BoxGeometry(.17,.16,.16),trim,D);
    const B2=[];for(let x=-14.7;x<=14.7;x+=.24)B2.push([CX+x,19.42,-66.78]);inst(new THREE.BoxGeometry(.13,.09,.1),trim,B2)})}
  // back wall: pilaster strips behind the columns, a storey band, three bays of windows each side of the door
  const f=frame({mx:CX,mz:zb,ry:0});for(const x of X.slice(1,-1)){f.b(1.2,CT-B,.14,wall,x-CX,B,.07);f.b(1.36,.4,.2,trim,x-CX,B,.1);f.b(1.36,.5,.2,trim,x-CX,CT-.5,.1)}f.b(30,.5,.1,trim,0,13.5,.05);
  for(const i of[0,1,2,6,7,8]){const x=(X[i]+X[i+1])/2-CX;f.win(x,8.95,1.35,3.1);f.win(x,14.8,1.35,2.7);f.b(1.5,.5,.06,trim,x,13.98,.03)}
  // the entrance: tall bronze doors in a stone surround, frieze with rosettes, cornice on consoles, bronze-grilled overdoor
  {const z=zb+.06;for(const s of[-1,1]){bx(.46,6.3,.36,trim,CX+s*1.33,B,z+.18);bx(.3,1,.4,trim,CX+s*1.75,14.3,z+.2)}bx(3.12,.7,.36,trim,CX,14.3,z+.18);bx(3.3,.16,.5,trim,CX,15,z+.25);bx(4.1,.26,.76,trim,CX,15.3,z+.38);bx(3.9,.14,.6,trim,CX,15.16,z+.3);
   far(200,()=>{inst(new THREE.BoxGeometry(.11,.14,.12),trim,range(-1.7,1.7,14).map(v=>[CX+v,15.09,z+.56]));for(const v of[-1,0,1])add(new THREE.CylinderGeometry(.14,.14,.06,12).rotateX(Math.PI/2),trim,CX+v*.95,14.65,z+.38)});
   bx(2.2,6.3,.1,bz,CX,B,z+.06);bx(2.2,2.3,.1,dark,CX,15.56,z+.05);                                   // door field and the overdoor opening
   far(160,()=>{for(const s of[-1,1]){bx(.98,2.56,.05,glass,CX+s*.53,B+.1,z+.12);bx(.08,2.7,.07,bz,CX+s*1.04,B,z+.15);bx(.74,1.62,.05,bz,CX+s*.52,B+3.54,z+.13);bx(.6,1.48,.04,glass,CX+s*.52,B+3.61,z+.15);bx(.74,.36,.05,bz,CX+s*.52,B+.1,z+.14);bx(.03,.9,.05,brass,CX+s*.16,B+.8,z+.19)}bx(.1,2.7,.07,bz,CX,B,z+.15);bx(2.2,.12,.08,bz,CX,B+2.66,z+.15);bx(2.2,.5,.07,bz,CX,B+2.78,z+.13);bx(2.2,.14,.08,bz,CX,B+5.3,z+.15);bx(2.2,.1,.07,bz,CX,B,z+.15);
    for(let i=0;i<9;i++)bx(.035,2.3,.04,bz,CX-.96+i*.24,15.56,z+.12);for(let i=1;i<6;i++)bx(2.2,.035,.04,bz,CX,15.56+i*.38,z+.12);
    // scrolled bronze cresting over the cornice
    for(const s of[-1,1]){add(new THREE.TorusGeometry(.2,.045,6,16),bz,CX+s*.55,15.86,z+.62);add(new THREE.TorusGeometry(.13,.04,6,14),bz,CX+s*1.02,15.78,z+.62)}cyl(.05,.09,.5,bz,CX,15.56,z+.62,8);sphere(.09,bz,CX,16.12,z+.62)});
   // bracket lanterns either side of the door, and the bronze tablet on the pier
   for(const s of[-1,1]){const x=(X[s<0?3:5]+X[s<0?4:6])/2;far(260,()=>{bx(.1,.1,.42,bz,x,B+3.3,z+.3);cyl(.03,.03,.4,bz,x,B+3.3,z+.48,6);sphere(.2,globe,x,B+3.86,z+.48);cyl(.09,.12,.1,bz,x,B+3.62,z+.48,10)})}
   far(120,()=>{const x=(X[3]+X[4])/2;bx(.56,.44,.04,bz,x,B+1.3,zb+.16);bx(.64,.52,.03,brass,x,B+1.26,zb+.15)})}
  // stone beams of the portico ceiling, from each column back to its pilaster
  far(160,()=>{for(const x of X)box(.9,.5,4.3,trim,x,CT-.5,-70.4);box(29.6,.5,.4,trim,CX,CT-.5,-72.38);for(let i=0;i<9;i++)for(const z of[-69.3,-71.2]){const x=(X[i]+X[i+1])/2;box(1.7,.06,.12,trim,x,CT-.07,z-.8);box(1.7,.06,.12,trim,x,CT-.07,z+.8);cyl(.3,.36,.1,trim,x,CT-.1,z,12)}});
  // frieze: the name between the two dates, each date between carved wreaths
  carve(['·THE·LIBRARY·OF·COLUMBIA·UNIVERSITY·'],15,.8,CX,20.17,-66.86,0,82);carve(['MDCCLIV'],14,.62,CX-12.55,20.17,-66.86,0,64);carve(['MDCCCXCVII'],14,.62,CX+12.5,20.17,-66.86,0,58);
  far(400,()=>{for(const x of[-14.3,-10.8,10.7,14.3]){add(new THREE.TorusGeometry(.3,.11,7,18),soot,CX+x,20.2,-66.84);for(const s of[-1,1])add(new THREE.SphereGeometry(.09,6,5),soot,CX+x+s*.13,20.53,-66.8)}});
  // attic with the founding inscription in a sunk panel, and the stepped block over it
  box(29.9,.36,4.1,aged,CX,ET,-68.72);box(29.4,3.16,3.9,wall,CX,ET+.36,-68.8);box(29.8,.12,4.1,soot,CX,ET+3.5,-68.72);box(29.9,.5,4.2,aged,CX,ET+3.6,-68.72);box(17.4,.45,3.7,aged,CX,ET+4.1,-68.9);
  for(const s of[-1,1])box(1.25,3.1,.12,wall,CX+s*14.05,ET+.38,-66.8);box(26.8,.1,.07,trim,CX,ET+.46,-66.83);box(26.8,.1,.07,trim,CX,ET+3.36,-66.83);
  carve(["KING'S COLLEGE FOUNDED IN THE PROVINCE OF NEW YORK",'BY ROYAL CHARTER IN THE REIGN OF GEORGE II','PERPETUATED AS COLUMBIA COLLEGE BY THE PEOPLE OF THE STATE OF NEW YORK','WHEN THEY BECAME FREE AND INDEPENDENT — MAINTAINED AND CHERISHED FROM GENERATION TO GENERATION','FOR THE ADVANCEMENT OF THE PUBLIC GOOD AND THE GLORY OF ALMIGHTY GOD'],23.6,2.7,CX,ET+1.92,-66.82,0,40,{color:'#6d6455',opacity:.85});
  // plain blue banners with a white edge and crown hung before the windows, three bays each side of the door (as in 2019)
  {const crown=(()=>{const c=new THREE.Shape();c.moveTo(-.3,0);c.lineTo(.3,0);c.lineTo(.4,.42);c.lineTo(.17,.24);c.lineTo(0,.52);c.lineTo(-.17,.24);c.lineTo(-.4,.42);return new THREE.ShapeGeometry(c)})(),L=[];
   for(const i of[0,1,2,6,7,8]){const x=(X[i]+X[i+1])/2,z=-71.95;box(1.5,9.5,.03,white,x,8.5,z);box(1.38,9.5,.03,blueB,x,8.5,z+.012);L.push([x,16.1,z+.035]);box(1.7,.07,.07,bz,x,18.02,z);for(const s of[-1,1])box(.06,.06,.7,bz,x+s*.7,18.02,z-.3)}inst(crown,white,L);inst(new THREE.BoxGeometry(.6,.07,.01),white,L.map(p=>[p[0],p[1]-.12,p[2]]))}
  // cheek blocks of the upper flight with their bronze candelabra, the twin rail up the middle, and the yews that flank the blocks
  for(const s of[-1,1]){const x=CX+s*15.125;box(2.4,.5,9.15,base,x,T0,-62);box(2.25,B-T0-.72,9,base,x,T0+.5,-62);box(2.45,.22,9.2,trim,x,B-.22,-62);box(1.5,.3,1.5,trim,x,B,-58.7);solid(x-1.2,x+1.2,-66.6,-57.4,T0-1,B+.1);
   const y=B+.3,z=-58.7;box(1.05,.12,1.05,verd,x,y,z);box(.86,.62,.86,verd,x,y+.12,z);box(.98,.1,.98,verd,x,y+.74,z);lathe([[.4,.84],[.42,.92],[.3,1],[.24,1.12],[.32,1.22],[.35,1.4],[.31,1.5],[.22,1.56],[.25,1.66],[.33,1.76],[.3,2],[.24,2.12],[.34,2.22],[.52,2.32],[.56,2.38],[.56,2.44],[.4,2.46],[.001,2.46]],verd,x,y,z,20);
   sphere(.18,globe,x,y+2.98,z);cyl(.04,.05,.36,verd,x,y+2.46,z,8);for(let k=0;k<4;k++){const a=k*Math.PI/2+.785;sphere(.16,globe,x+Math.cos(a)*.36,y+2.66,z+Math.sin(a)*.36);cyl(.03,.04,.1,verd,x+Math.cos(a)*.36,y+2.44,z+Math.sin(a)*.36,6)}
   // the bed beside it: a clipped hedge along the walk, loose yews behind, one dark columnar beech at the corner of the portico, a granite bench
   const bx=x+s*1.35,L=[[1.6,-65.6,1.5,2.5],[3.6,-64.6,1.7,2.1],[1.8,-62.9,1.6,2.2],[4,-62.2,1.5,1.7],[1.7,-60.4,1.5,1.7],[3.8,-59.9,1.3,1.4],[2.2,-67.8,1.6,2.6],[1.7,-73.6,1.4,2.2],[2.4,-71.6,1.5,1.9]];
   L.forEach(([a,z,r,h],k)=>{add(lump[k%3],yew,bx+s*a,T0+h*.42,z,{ry:k*2.1,s:[r*.8,h*.5,r*.8]});tufts('#46562a',bx+s*a,T0+h*.42,z,r,h*.62,r,620)});solid(Math.min(bx,bx+s*4.6),Math.max(bx,bx+s*4.6),-66.4,-58.9,T0-1,T0+2);
   for(const[y,r,h]of[[3.4,.8,2.3],[5.4,.72,2.2],[7.1,.45,1.5]]){add(lump[1],beech,bx+s*1.4,T0+y,-69.4,{ry:y,s:[r*.75,h*.85,r*.75]});tufts('#4a2a26',bx+s*1.4,T0+y,-69.4,r,h,r,760)}cyl(.14,.18,1.4,bz,bx+s*1.4,T0,-69.4,8);solid(bx+s*1.4-.5,bx+s*1.4+.5,-69.9,-68.9,T0-1,T0+7);
   hedge(Math.min(bx+s*.1,bx+s*1.7),-58.7,Math.max(bx+s*.1,bx+s*1.7),-57.9,.7,T0);hedge(Math.min(bx+s*4.5,bx+s*5.5),-58.7,Math.max(bx+s*4.5,bx+s*5.5),-57.9,.7,T0);hedge(Math.min(bx+s*4.9,bx+s*5.5),-66.4,Math.max(bx+s*4.9,bx+s*5.5),-58.7,.7,T0);
   box(2.6,.13,.62,gran,bx+s*3.1,T0+.36,-58.2);for(const q of[-.95,.95])box(.3,.36,.5,gran,bx+s*3.1+q,T0,-58.2);solid(bx+s*3.1-1.3,bx+s*3.1+1.3,-58.5,-57.9,T0-1,T0+.5)}
  far(300,()=>{for(const s of[-.95,.95]){const x=CX+s,P=range(0,1,7).map(t=>[x,T0+.94+(B-T0)*t,-57.7-8.6*t]);tube([[x,T0+.94,-57.4],...P,[x,B+.94,-66.6]],.028,rail,6);P.forEach(q=>cyl(.022,.022,.94,rail,q[0],q[1]-.94,q[2],6))}})}
 flushTufts();
 // ---- the drum: thermal windows on the four main faces, entablature with modillions, cresting
 ext(oct(.95),RT-.4,33.2,wall);ext(oct(.82),RT-.4,26.1,trim);ext(oct(.87),33.2,33.36,trim);ext(oct(.93),33.36,33.95,wall);ext(oct(.8),33.95,34.1,trim);ext(oct(.66),34.1,34.36,trim);ext(oct(.14),34.36,34.68,soot);ext(oct(0),34.68,35,aged);ext(oct(.5),34.9,35.12,roofM);
 far(340,()=>{along(oct(.74),.3,33.78,new THREE.BoxGeometry(.16,.18,.2),trim);along(oct(.36),.8,34.24,new THREE.BoxGeometry(.32,.24,.62),trim)});crest(oct(.22),35,.42,[],700);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,p=M4(CX,CZ,a),ry=a,Z=16.4,y0=26.35,R=5.9;const sh=new THREE.Shape();sh.absarc(0,0,R,0,Math.PI);add(new THREE.ShapeGeometry(sh,48),glass,...p(0,y0,Z+.03),{ry});
  for(const[r,t,z]of[[R+.2,.2,.08],[R+.5,.14,.14],[R+.72,.1,.2]])add(new THREE.TorusGeometry(r,t,6,56,Math.PI),trim,...p(0,y0,Z+z),{ry});add(new THREE.RingGeometry(R,R+.78,56,1,0,Math.PI),trim,...p(0,y0,Z+.06),{ry});
  box(R*2+2.4,.36,.4,trim,...p(0,y0-.36,Z+.16),{ry});for(const q of[-3.7,-1.25,1.25,3.7])box(.3,Math.sqrt(R*R-q*q)-.04,.24,shade,...p(q,y0,Z+.12),{ry});
  box(.78,1.25,.5,trim,...p(0,y0+R+.1,Z+.22),{ry});box(1.1,.26,.6,aged,...p(0,y0+R+1.3,Z+.3),{ry});for(const q of[-.24,0,.24])box(.12,1.1,.08,aged,...p(q,y0+R+.15,Z+.49),{ry});
  // pale metal lattice: a square grid with a diagonal cross in every other light
  far(420,()=>{const g=.82;for(let q=-7;q<=7;q++){const h=Math.sqrt(Math.max(0,R*R-(q*g)**2))-.05;if(h>.1)box(.05,h,.05,lattice,...p(q*g,y0,Z+.07),{ry})}for(let k=1;k<8;k++){const w=2*Math.sqrt(Math.max(0,R*R-(k*g)**2))-.1;if(w>.3)box(w,.05,.05,lattice,...p(0,y0+k*g,Z+.07),{ry})}
   far(240,()=>{const L=[];for(let q=-7;q<7;q++)for(let k=0;k<7;k++){const x=Math.max(Math.abs(q),Math.abs(q+1))*g;if((q+k)%2||x*x+((k+1)*g)**2>R*R)continue;for(const s of[-1,1])bar(p(q*g,y0+(s<0?k:k+1)*g,Z+.07),p((q+1)*g,y0+(s<0?k+1:k)*g,Z+.07),.018,lattice,4)}})})}
 // ---- the dome: a plain band, five stepped rings like the Pantheon's, then the stone saucer; pipe rail round the walkway
 lathe([[15.9,0],[15.9,.35],[15.5,.4],[15.5,2],[15.66,2.06],[15.66,2.3],[15.2,2.4],[14.75,2.4],[14.75,3.2],[13.75,3.2],[13.75,3.8],[13.1,3.8],[13.1,4.4],[12.45,4.4],[12.45,5],[11.85,5],[11.85,5.12]],ringM,CX,35.1,CZ,96);
 lathe([[11.85,5],[11.4,5.82],[10.75,6.78],[9.9,7.55],[8.7,8.3],[7.8,8.9],[6.4,9.45],[5.4,9.86],[4.2,10.2],[3.3,10.38],[2.3,10.5],[.8,10.6],[.001,10.61]],domeM,CX,35.1,CZ,96);
 far(320,()=>{const P=[],n=48;for(let i=0;i<n;i++){const a=i/n*6.2832;P.push([CX+15.75*Math.cos(a),37.4,CZ+15.75*Math.sin(a)])}inst(new THREE.CylinderGeometry(.025,.025,1.1,5).translate(0,.55,0),copper,P);for(const h of[.6,1.1])add(new THREE.TorusGeometry(15.75,.022,4,96).rotateX(Math.PI/2),copper,CX,37.4+h,CZ)});
 cyl(.42,.5,.22,ringM,CX,45.62,CZ,20);
 // the roofs of the arms from the air: glazed skylights on low copper curbs, hipped lanterns on the cut corners, cooling plant on the north arm
 const sky=(x,z,w,d,h=.55)=>{box(w,.4,d,copper,x,RT,z);add(new THREE.ConeGeometry(.7071,h,4,1).rotateY(Math.PI/4),dark,x,RT+.4+h/2,z,{s:[w*.94,1,d*.94]})};
 for(const[x,z,w,d]of[[10.2,-78,1.9,2.8],[10.3,-72,1.7,1.9],[9.6,-71.2+1.9,2.2,1.3],[29.1,-103.2,3,4.2],[29.2,-94.3,3,4.2],[32.4,-112.6,2.2,2.4],[22.8,-122.2,2,2.4],[23.2,-117.9,1.6,2],[-15.4,-99.1,2.2,2.8]])sky(x,z,w,d);
 for(const[x,z]of[[-9.6,-84.6],[29.6,-85]]){box(3.4,.5,3.4,copper,x,RT,z);add(new THREE.ConeGeometry(.7071,1.5,4,1).rotateY(Math.PI/4),dark,x,RT+1.25,z,{s:[3.4,1,3.4]})}
 far(700,()=>{for(const x of[3.2,10]){for(const z of[-126.9,-125.6,-124.3])box(4.4,.22,.22,bz,x,RT+1.1,z);for(const q of[-2,2])for(const z of[-126.9,-124.3])box(.18,1.1,.18,bz,x+q,RT,z)}box(4.6,1.3,1.3,shade,10.3,RT,-122.6);for(let i=0;i<4;i++)cyl(.45,.45,.1,dark,8.7+i*1.07,RT+1.3,-122.6,14);box(4.6,1.4,5.4,aged,10.3,RT,-118.6);box(3.4,1.5,2.6,wall,24.6,RT,-112.6)})
}
