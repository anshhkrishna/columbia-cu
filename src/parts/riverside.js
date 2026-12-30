// General Grant National Memorial (John H. Duncan, 1897): a granite block 27 m square with a Doric porch, a ring of 24 Ionic columns and a stepped
// cone. It stands 8 degrees off the street grid. Around it: the plaza, eagles, flagpoles, the mosaic Rolling Bench and the plane trees.
// The church is in riverside-church.js, Sakura Park in riverside-park.js, shared pieces in riverside-kit.js.
import {THREE,glass,add,box,cyl,inst,lines,decal,put,far,solid,addSolid,slabs,groundAt,terrain,bench,step,iron,dark,globe,range,pmat,stone,hedgeM,scene} from '../kit.js';
import {solids} from '../city.js';
import {seat,setoff,blob,F,grey,greyT,greyD,slate,bz,verd,blackI,octG,cylG,pyrG,robe,ext,parkLamps,bushes} from './riverside-kit.js';
const PI=Math.PI,E=PI/2,CX=-360.9,CZ=-555.5,RY=.139,G=-3.3,FL=G+2.8;
const T=F(CX,CZ,RY),P=(x,z)=>{const q=T.p(x,0,z);return[q[0],q[2]]};

// ---- terrain. The elevation grid puts the edge of the bluff some 40 m too far east here, so the tomb and the west drive stood on a hillside.
// Lift them to the level the building survey gives, out to the drive's west pavement, and let the bank fall away beyond it.
const XW=[[-613.6,-419],[-556.6,-417],[-524.7,-412.8],[-496.5,-408.6],[-474.5,-403.5],[-455.9,-397.1],[-447.5,-393.3],[-422.2,-380.9],[-393.9,-365.2],[-370.2,-350.5],[-347.6,-338.9],[-330,-334.8]];
const at=(L,z)=>{if(z<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(z<=L[i][0]){const[a,p]=L[i-1],[b,q]=L[i];return p+(q-p)*(z-a)/(b-a)}return L[L.length-1][1]};
const cl=(t)=>Math.max(0,Math.min(1,t));
const surf=(x,z)=>{const e=at(XW,z)-2.5;let y=G-1.7*cl((-384-x)/26)-1.5*cl((z+500)/170)-.9*cl((x+334)/14)-2.6*cl((-592-z)/28)**2;if(x<e)y-=(e-x)*.72;return y};
export const level=[];
for(let z=-620;z<=-330;z+=5)for(let x=-420;x<=-320;x+=5)level.push([x-.1,z-.1,x+.1,z+.1,surf(x,z),'max']);
// a true level floor under the tomb and its plaza
for(let z=-585;z<=-505;z+=5)for(let x=-385;x<=-335;x+=5)level.push([x-.1,z-.1,x+.1,z+.1,G]);

// ---- walking surfaces: the porch floor and the broad stairs, cut into narrow strips because the building is turned
const S0=19.6,S1=28.4,SW=8.3;
for(let i=0;i<9;i++){const u0=-SW-1.6+i*2.18,x=P(u0+1.09,0)[0],a=P(u0+1.09,12.5),b=P(u0+1.09,S0),c=P(u0+1.09,S1);const w=1.2;
 const X=v=>[v[0]-w,v[0]+w];const[x0,x1]=X(b);slabs.push({x0,x1,z0:a[1],z1:b[1],y0:FL,y1:FL,ax:'z',steps:0,look:1});slabs.push({x0:X(c)[0]-.4,x1:X(c)[1]+.4,z0:b[1],z1:c[1],y0:FL,y1:G,ax:'z',steps:0,look:1})}

// ---- the allees: plane trees in rows beside the long walks to the south and round the plaza, cherries close to the tomb
const mid=(A,B,t,o)=>{const dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz);return[A[0]+dx*t-dz/l*o,A[1]+dz*t+dx/l*o]};
const W1=[[-341.6,-488.1],[-333.2,-423.3]],W2=[[-352.3,-486.7],[-342.6,-421.5]],W3=[[-362.3,-485.3],[-353.5,-419.8]];
export const trees=[];let sd=5;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
for(const[w,o]of[[W1,-3],[W1,3.6],[W3,-3.6],[W3,3]])for(let i=0;i<7;i++){const p=mid(...w,(i+.5)/7,o);trees.push([p[0],p[1],15.5+rnd()*3,1])}
for(let i=0;i<6;i++){for(const s of[-1,1]){const p=P(s*31.5,-22+i*9.6);trees.push([...p,16+rnd()*3.5,1])}}
for(const[u,v]of[[-21,-20],[-22,-8],[-21,5],[21,-20],[22,-8],[21,5],[-12,-24],[12,-24]])trees.push([...P(u,v),6.5+rnd()*1.5,0]);
for(const[x,z]of[[-384,-590],[-352,-592],[-383,-612],[-350,-612],[-337,-598],[-394,-486],[-386,-478],[-378,-466],[-372,-446]])trees.push([x,z,12+rnd()*6,1]);
const IN=(x,z)=>x>-404&&x<-326&&z<-415;
export function paint(g,{R,poly,line,Gs,Gn,Cn,As,w}){
 // trees the map data only scatters at random (they carry no species) would stand on the plaza and stairs: the rows above replace them
 if(w&&w.trees)w.trees=w.trees.filter(p=>p.length>2||!IN(p[0],p[1]));
 const q=(L,c)=>{poly(L.map(p=>P(...p)));g.fillStyle=c;g.fill()};
 R(Cn,-326.6,-606,-321.4,-512);                                         // the wide flagged pavement on the Drive
 q([[-27,-29],[27,-29],[27,30],[-27,30]],Gs);
 for(const s of[-1,1])q([[s*24.6,-28],[s*28.6,-28],[s*28.6,31],[s*24.6,31]],Cn);q([[-28.6,-28.6],[28.6,-28.6],[28.6,-24.6],[-28.6,-24.6]],Cn);
 q([[-15,-15],[15,-15],[15,15],[-15,15]],Gn);                          // granite paving at the foot of the walls
 q([[-12.5,13],[12.5,13],[12.5,29],[24,29],[24,33],[31,33],[31,60],[-31,60],[-31,33],[-24,33],[-24,29],[-12.5,29]],Gn);
 q([[31,40],[42,40],[42,58],[31,58]],Gn);q([[-31,50],[-46,50],[-46,55],[-31,55]],Gn);
 g.strokeStyle=Cn;g.lineWidth=2.7;for(const L of[W1,W2,W3]){line(L);g.stroke()}}
export const places=[['The Rolling Bench',-388,-552,9,'Seventeen mosaic benches made from 1972 to 1974 by the artist Pedro Silva with hundreds of neighbourhood children.']];
export const stops=[["Grant's Tomb",...P(0,52),PI+RY]];

// the older tomb body in city.js is square to the grid and shows round the edges of this one: fold it away, with its solid
const clearOld=()=>{const on=(x,z)=>(x===-376||x===-347)&&(z===-570.5||z===-541.5);scene.traverse(o=>{const g=o.isMesh&&o.geometry;if(!g||!g.attributes.aW||g.index||/:facade$/.test(o.name))return;const A=g.attributes.position.array;let n=0;
  for(let i=0;i<A.length;i+=9)if(on(A[i],A[i+2])&&on(A[i+3],A[i+5])&&on(A[i+6],A[i+8])){for(let k=0;k<9;k+=3){A[i+k]=CX;A[i+k+1]=G-3;A[i+k+2]=CZ}n++}if(n)g.attributes.position.needsUpdate=true});
 for(const s of solids)if(s.r.length===4&&s.r[0][0]===-376&&s.r[0][1]===-570.5)s.y0=s.y1=-99};

// ---- orders. L is a list of [x,z,ry] in the tomb's own frame
const sph=new THREE.SphereGeometry(1,12,8),sph2=new THREE.SphereGeometry(1,8,6),unit=new THREE.BoxGeometry(1,1,1);
const lath=(pts,s=32)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),s);
// a Doric shaft: twenty shallow flutes meeting in sharp edges, slightly swelling
const flute=(r,h,R=4)=>{const n=20,p=[],ix=[];for(let j=0;j<=R;j++){const t=j/R,q=r*(1-.17*t**1.5);for(let i=0;i<=n*3;i++){const a=i/(n*3)*2*PI,d=i%3?.92:1;p.push(Math.cos(a)*q*d,t*h,Math.sin(a)*q*d)}}const w=n*3+1;for(let j=0;j<R;j++)for(let i=0;i<n*3;i++){const a=j*w+i;ix.push(a,a+w,a+1,a+1,a+w,a+w+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);const u=g.toNonIndexed();u.computeVertexNormals();return u};
const HALF=flute(.6,7.3,1);
const doric=(L,r,h,y)=>{const Q=(yy)=>L.map(p=>{const q=T.p(p[0],0,p[1]);return[q[0],yy,q[2],RY]});const ch=r*.95;inst(flute(r,h-ch),greyT,Q(y));
 inst(lath([[r*.83,0],[r*.86,.04],[r*.84,.08],[r*.9,.12],[r*1.12,r*.34],[r*1.22,r*.46],[r*1.2,r*.52],[.001,r*.52]],20),greyT,Q(y+h-ch));inst(new THREE.BoxGeometry(r*2.6,r*.44,r*2.6),greyT,Q(y+h-r*.22));
 for(const p of L){const q=T.p(p[0],0,p[1]);solid(q[0]-r,q[0]+r,q[2]-r,q[2]+r,y-1,y+h)}};
// triglyphs and wreathed metopes along one face, w wide
const WRG=new Map(),WR=h=>{let g=WRG.get(h);if(!g)WRG.set(h,g=new THREE.TorusGeometry(h*.3,h*.075,3,8));return g};
const frieze=(f,w,h,y,z,n)=>{const s=w/n;far(260,()=>{for(let i=0;i<=n;i++){const x=i*s-w/2;for(const d of[-.26,0,.26])f.b(.17,h,.1,greyT,x+d,y,z+.05);f.b(.95,.12,.16,greyT,x,y+h-.12,z+.06);f.b(.85,.1,.12,greyT,x,y-.16,z+.05);if(i<n){f.g(WR(h),greyD,x+s/2,y+h*.5,z+.04,[1,1,1]);f.g(cylG,greyT,x+s/2,y+h*.5,z+.03,[h*.12,.08,h*.12],{rx:PI/2})}}})};
const eagle=(f,x,y,z,s)=>{const m=greyT;
 f.g(sph2,greyD,x,y+.2,z,[1,.42,.85]);f.g(sph2,greyD,x+.2,y+.45,z-.1,[.72,.36,.6]);
 for(const d of[-.24,.24]){f.g(sph,m,x+d,y+1.02,z-.02,[.21,.42,.26],{rx:-.2});f.g(cylG,m,x+d,y+.66,z+.1,[.06,.3,.06]);for(const t of[-.09,0,.09])f.b(.05,.07,.26,m,x+d+t,y+.5,z+.2)}
 // breast leaning forward, ruffled in rows of feathers, a long neck and a heavy hooked beak
 f.g(sph,m,x,y+1.5,z+.12,[.42,.66,.42],{rx:.5});for(let r=0;r<4;r++)for(let k=-1.5;k<2;k++)f.g(pyrG,m,x+(k+(r%2?.3:0))*.17,y+1.32+r*.19,z+.44+r*.075,[.2,.24,.1],{rx:PI-.3});
 f.g(sph,m,x,y+2,z+.44,[.24,.42,.26],{rx:.55});f.g(sph,m,x,y+2.34,z+.66,[.15,.14,.23]);f.g(pyrG,greyD,x,y+2.31,z+.95,[.15,.3,.15],{rx:PI/2+.25});f.g(pyrG,greyD,x,y+2.21,z+1.05,[.1,.16,.09],{rx:PI});for(const d of[-1,1]){f.b(.05,.05,.16,greyD,x+d*.125,y+2.39,z+.74);f.g(sph2,m,x+d*.38,y+1.98,z-.12,[.15,.5,.17],{rz:d*-.35,rx:-.25})}
 f.g(sph2,m,x,y+.8,z-.5,[.3,.6,.12],{rx:.5});
 // raised wings: three overlapping rows of feathers with a serrated edge, swept up and back
 for(const d of[-1,1])for(const[k,g]of WINGS.entries())f.g(g,k===1?greyD:m,x+d*.3,y+1.75,z-.18+k*.07,[d*1.05,.92,1],{ry:d*.85,rz:d*-.1})};
// wing outlines, right-hand side, root at the origin: tips fan from straight up to nearly level
const WINGS=[[1,13],[.74,11],[.5,9]].map(([k,n])=>{const L=[[0,-.35],[.1,.35],[.35,.95*k+.2],[.6,1.35*k+.25]];for(let i=0;i<n;i++){const t=i/(n-1),a=.42+t*1.5,r=(2.55-1.35*t**.8)*k+.12,b=a+1.5/(n-1)*.5;L.push([.05+Math.sin(a)*r,.1+Math.cos(a)*r]);L.push([.05+Math.sin(b)*r*.9,.1+Math.cos(b)*r*.9])}L.push([.2,-.4]);return ext(L,[],.09)});

const tomb=()=>{const H=13.4;clearOld();
 const ringB=(e,h,m,y)=>T.b(2*(H+e),h,2*(H+e),m,0,G+y,0);
 // base, body, belt course at the porch cornice, upper wall, main cornice, parapet
 T.b(2*H+1.5,3.4,2*H+1.5,grey,0,G-3,0);ringB(.6,2.1,grey,.2);ringB(.78,.32,greyT,2.3);ringB(.68,.2,greyT,2.6);ringB(0,16,grey,2.6);
 // ashlar courses
 for(let v=3.7;v<13;v+=1.12)if(v<10.4||v>11.4)ringB(.03,.045,greyD,v);for(const v of[14.6,15.5])ringB(.03,.045,greyD,v);
 const F4=[0,1,2,3].map(i=>F(CX,CZ,RY+i*E));
 const y=G;ringB(.12,.7,greyT,10.6);ringB(.45,.3,greyT,13.1);ringB(.6,.2,greyT,13.4);ringB(-.15,3,grey,13.6);ringB(.05,.5,greyT,16);ringB(.16,.5,greyT,16.5);ringB(.06,.8,greyT,17);ringB(.55,.3,greyT,17.9);ringB(1,.36,greyT,18.2);ringB(1.12,.16,greyT,18.56);
 ringB(-.7,2.8,grey,18.7);ringB(-.6,.25,greyT,21.5);
 for(const[i,f]of F4.entries()){
  far(260,()=>{const n=36;for(let k=0;k<n;k++){const x=(k+.5)*(2*H+.8)/n-H-.4;f.b(.34,.3,.42,greyT,x,y+17.62,H+.35);if(k%2)f.b(.2,.2,.16,greyD,x,y+18.64,H+1.0)}});
  for(const s of[-1,1]){f.b(3.2,3.1,1.1,grey,s*(H-2.25),y+18.7,H-1.15);f.b(3.4,.25,1.3,greyT,s*(H-2.25),y+21.75,H-1.15);far(260,()=>{f.g(sph,greyD,s*(H-2.25),y+20.6,H-.55,[.4,.55,.12]);for(const d of[-1,1])f.b(.26,2,.16,greyD,s*(H-2.25)+d*.8,y+19.2,H-.56)});
   f.b(3.4,8.1,.36,grey,s*(H-1.7),y+2.7,H+.1)}
  if(i){ // sides and back: Doric pilasters with small grated windows high between them
   const n=6,w=20.4;for(let k=0;k<=n;k++){const x=k*w/n-w/2;f.g(HALF,greyT,x,y+2.8,H+.1,[1,1,1]);f.g(cylG,greyT,x,y+10.05,H+.12,[.76,.24,.76]);f.b(1.62,.3,.95,greyT,x,y+10.17,H+.3)}for(let k=0;k<n;k++){const x=(k+.5)*w/n-w/2;f.b(1.75,2.15,.05,glass,x,y+8.1,H+.03);far(140,()=>{for(const d of[-.88,.88])f.b(.13,2.2,.16,greyT,x+d,y+8.05,H+.07);f.b(.05,2.15,.07,verd,x,y+8.1,H+.05);f.b(1.75,.05,.07,verd,x,y+9.1,H+.05)});f.b(w/n-1.2,.2,.2,greyT,x,y+7.9,H+.08);far(200,()=>{for(let r=0;r<4;r++)f.b(.03,r>2?.75:1.09,.02,greyD,x+(r%2?.5:-.5),y+3.73+r*1.12,H+.03)})}}
  frieze(f,2*H-.4,1.35,y+11.7,H+.04,13);
  }
 // peace panel: two seated women lean on the tablet
 {const f=F4[0],z=H-.65;f.b(4,2.5,.35,greyT,0,y+18.9,z);f.b(3.2,1.9,.06,greyD,0,y+19.2,z+.19);lines(['LET','US HAVE','PEACE'],3,1.75,...f.p(0,y+20.15,z+.25),RY,300,{color:'#2e2a24',weight:'600'});
  for(const s of[-1,1]){f.g(sph2,greyT,s*2.6,y+19.75,z+.28,[.46,.72,.32],{rz:s*.3});f.g(sph2,greyT,s*2.42,y+20.2,z+.28,[.42,.24,.28],{rz:s*.2});f.g(cylG,greyT,s*2.36,y+20.42,z+.3,[.09,.2,.09]);f.g(sph2,greyT,s*2.3,y+20.62,z+.32,[.16,.21,.18]);f.g(sph2,greyD,s*2.36,y+20.68,z+.24,[.19,.2,.18]);f.g(cylG,greyT,s*2.14,y+20.15,z+.42,[.08,.75,.08],{rz:s*-.25});for(let k=0;k<5;k++)f.g(sph2,greyT,s*(2.9+k*.32),y+19.32-k*.05,z+.42,[.12,.42-k*.05,.14],{rz:s*(.7+k*.12)});f.g(sph2,greyT,s*3.1,y+19.25,z+.32,[.75,.35,.34],{rz:s*-.12});f.g(sph2,greyT,s*4.15,y+19.05,z+.3,[.85,.19,.24],{rz:s*-.1});f.g(sph2,greyT,s*2.75,y+20,z+.5,[.5,.12,.13],{rz:s*.5});f.g(sph2,greyD,s*3.6,y+19.1,z+.2,[1.3,.3,.16])}}
 // ---- porch: six columns in front, four behind, triglyph frieze, coffered ceiling, bronze doors
 const cx=[-9.05,-5.55,-1.9,1.9,5.55,9.05],cz=17.9;doric(cx.map(x=>[x,cz]),.77,7.9,FL);doric([-5.55,-1.9,1.9,5.55].map(x=>[x,15.2]),.7,7.9,FL);
 T.b(20.9,3.6,6.4,grey,0,FL-3.6,16.4);const eY=FL+7.9;T.b(20.3,1,1.7,greyT,0,eY,cz);for(const s of[-1,1])T.b(1.7,1,5,greyT,s*9.3,eY,15.6);T.b(20.4,.14,1.8,greyT,0,eY+.96,cz);T.b(20.3,1.35,5.3,greyT,0,eY+1.05,16.1);T.b(20.9,.24,5.9,greyT,0,eY+2.36,16.1);T.b(22,.34,6.6,greyT,0,eY+2.58,16.3);T.b(22.2,.16,6.8,greyT,0,eY+2.9,16.3);T.b(20,.3,5,greyT,0,eY+3,15.8);
 for(const x of cx)T.b(1.7,.62,4.6,greyT,x,eY+3.04,16.1);frieze(F(CX,CZ,RY),19.6,1.05,eY+1.18,cz+.86,10);
 for(const x of cx)T.b(1.3,7.9,.5,greyT,x,FL,H+.2);far(140,()=>{for(let i=-6;i<=6;i++)T.b(.4,.35,3,greyT,i*1.5,eY+.72,15.6);for(let i=-20;i<20;i++)T.b(.28,.16,.4,greyD,i*.52+.26,eY+2.44,cz+1.3)});
 T.b(4.4,6.6,.35,greyT,0,FL,H+.25);T.b(3.1,5.5,.1,dark,0,FL,H+.45);T.b(4.9,.4,.7,greyT,0,FL+6.5,H+.35);for(const s of[-1,1]){T.b(1.3,4.9,.12,bz,s*.72,FL,H+.5);far(90,()=>{for(let j=0;j<5;j++){T.b(.95,.78,.05,blackI,s*.72,FL+.2+j*.94,H+.57);T.g(sph2,bz,s*.72,FL+.6+j*.94,H+.6,[.12,.12,.04])}})}
 // stairs between cheek walls, with an eagle at the foot on either side
 const n=16;for(let i=0;i<n;i++){const z1=S0+(S1-S0)*(i+1)/n,h=FL-(i+1)*2.8/n+2.8/n;T.b(2*SW+.1,h-(G-.6),(S1-S0)/n+.02,i%2?grey:greyT,0,G-.6,z1-(S1-S0)/n/2)}
 for(const s of[-1,1]){T.b(2.1,2.85,4.4,grey,s*9.4,G,19.4);T.b(2.3,.25,4.6,greyT,s*9.4,G+2.75,19.4);T.g(unit,grey,s*9.4,G+.85,24,[2.1,1.9,5.4]);T.g(unit,greyT,s*9.4,G+1.88,24.1,[2.3,.22,5.5]);T.b(3,2.1,3.6,grey,s*10.2,G,28);T.b(3.3,.3,3.9,greyT,s*10.2,G+2.05,28);T.b(3.4,.35,4,greyT,s*10.2,G,28);T.b(2.1,1.05,2.2,greyT,s*10.2,G+2.35,28);T.b(2.35,.2,2.45,greyT,s*10.2,G+3.35,28);far(110,()=>{for(let k=0;k<5;k++)T.g(sph2,greyD,s*10.2+(k-2)*.32,G+3.1,29.11,[.09,.09,.05])});
  eagle(T,s*10.2,G+3.5,28,1);T.solid(s*9.4-1.05,s*9.4+1.05,17,26.5,G-2,FL+.4,addSolid);T.solid(s*10.2-1.6,s*10.2+1.6,26.1,30,G-2,G+5,addSolid);far(80,()=>{T.b(.07,.07,3.6,blackI,s*9.9,FL+1,15.6);for(const z of[14,17.2])T.b(.07,1,.07,blackI,s*9.9,FL,z)})}
 T.solid(-H-.7,H+.7,-H-.7,H+.3,G-3,G+18,addSolid);
 // ---- drum: plain base, 24 smooth Ionic columns, screened windows, palmette cornice, panelled attic, stepped cone
 const D=(pts,m,s=44)=>add(lath(pts,s),m,CX,0,CZ);const b=y+21.7;
 D([[11.35,14],[11.35,17.6],[11.15,17.7],[11.15,20],[11.3,20.1],[11.3,20.55],[8,20.55],[8,29]],grey);
 {const N=24,R=10.3,h=8.1,r=.47,C=[],W=[],A=[];for(let i=0;i<N;i++){const a=RY+(i+.5)/N*2*PI;C.push([CX+R*Math.sin(a),20.55,CZ+R*Math.cos(a),a]);const c=RY+i/N*2*PI;W.push([CX+7.98*Math.sin(c),26.3,CZ+7.98*Math.cos(c),c]);A.push([CX+8.05*Math.sin(a),24.6,CZ+8.05*Math.cos(a),a])}
  inst(lath([[r*1.5,0],[r*1.5,.18],[r*1.36,.32],[r*1.1,.4],[r,.56],[r*.98,3],[r*.85,h-.55],[r*.95,h-.3]],12),greyT,C);inst(new THREE.BoxGeometry(r*2.7,.16,r*2.4),greyT,C.map(c=>[c[0],20.55+h-.08,c[2],c[3]]));
  const vol=new THREE.CylinderGeometry(.25,.25,1.05,8).rotateX(PI/2);for(const s of[-1,1])inst(vol,greyT,C.map(c=>[c[0]+s*.47*Math.cos(c[3]),20.55+h-.36,c[2]-s*.47*Math.sin(c[3]),c[3]]));inst(new THREE.BoxGeometry(1,.3,.85),greyT,C.map(c=>[c[0],20.55+h-.3,c[2],c[3]]));
  inst(new THREE.BoxGeometry(1.45,2.2,.06),dark,W);inst(new THREE.BoxGeometry(.62,8.1,.3),greyT,A);
  far(320,()=>{const bars=new THREE.BoxGeometry(.07,2.2,.1),L=[];for(const w of W)for(const d of[-.48,-.16,.16,.48])L.push([w[0]+d*Math.cos(w[3]),w[1],w[2]-d*Math.sin(w[3]),w[3]]);inst(bars,greyD,L);const hb=new THREE.BoxGeometry(1.45,.07,.1);inst(hb,greyD,W.flatMap(w=>[-.8,-.4,0,.4,.8].map(d=>[w[0]+.02*Math.sin(w[3]),w[1]+d,w[2]+.02*Math.cos(w[3]),w[3]])));inst(new THREE.BoxGeometry(.28,.45,2),greyT,C.map(c=>[CX+9.1*Math.sin(c[3]),28.4,CZ+9.1*Math.cos(c[3]),c[3]]))});
  D([[8,28.65],[9.75,28.65],[9.75,28.6],[10.75,28.6],[10.75,28.95],[10.82,28.95],[10.82,29.3],[10.9,29.35],[10.74,29.45],[10.74,30.3],[10.95,30.4],[11.05,30.6],[11.5,30.65],[11.6,31],[11.7,31.1],[8.6,31.2]],greyT);
  {const L=[],K=[];for(let i=0;i<96;i++){const a=i/96*2*PI;L.push([CX+11.52*Math.sin(a),31.3,CZ+11.52*Math.cos(a),a,1,i%2?1:.7,1]);if(i%2)K.push([CX+11.62*Math.sin(a),30.85,CZ+11.62*Math.cos(a),a])}inst(new THREE.ConeGeometry(.27,.75,6),greyT,L);far(260,()=>inst(new THREE.BoxGeometry(.2,.22,.25),greyD,K))}
  D([[8.75,31.1],[8.75,31.6],[8.55,31.7],[8.55,34.3],[8.75,34.4],[8.95,34.7],[9.05,34.75],[9.05,35.05],[8.6,35.1],[8.6,35.35]],greyT);
  {const L=[];for(let i=0;i<24;i++){const a=RY+(i+.5)/24*2*PI;L.push([CX+8.58*Math.sin(a),33,CZ+8.58*Math.cos(a),a])}inst(new THREE.BoxGeometry(.75,2.5,.26),greyT,L);far(260,()=>inst(new THREE.CylinderGeometry(.13,.16,2.2,8),greyD,L.map(l=>[l[0]+.14*Math.sin(l[3]),l[1],l[2]+.14*Math.cos(l[3]),l[3]])))}
  const cone=[];const K=22;for(let i=0;i<K;i++){const r0=8.5-i*(7.3/K),yy=35.3+i*(8.1/K);cone.push([r0,yy],[r0-.06,yy+8.1/K])}cone.push([1.15,43.4],[1.3,43.5],[1.3,43.75],[1.05,43.85],[1.05,44.4],[.95,44.6],[.001,44.6]);D(cone,greyD,56)}
 // roof behind the parapet, and floor of the paving
 T.b(25.2,.2,25.2,greyD,0,G+20.2,0)};

// ---- the plaza: flagpoles, granite kerbs round the lawns, bollard lights, planting; the Rolling Bench along both walks and the back
// broken tile set in grey cement: irregular chips, coloured in patches the size of a cushion
const mosaic=pmat('rvmosaic',{params:{color:'#ffffff',roughness:.45},decl:`vec2 rvh(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
 vec4 rvv(vec2 p){vec2 b=floor(p),f=p-b,id=vec2(0.);float d1=9.,d2=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 g=vec2(float(i),float(j)),r=g+rvh(b+g)*.9-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=b+g;}else if(d<d2)d2=d;}return vec4(id,sqrt(d1),sqrt(d2));}`,
 body:`vec3 an=abs(Nw);vec2 q=an.y>max(an.x,an.z)?vWP.xz:an.x>an.z?vWP.zy:vWP.xy;vec4 c=rvv(q*15.);vec4 m=rvv(c.xy/15.*1.7+7.);float k=rvh(m.xy+3.).x,ed=step(m.w-m.z,.13);
 vec3 p=k<.2?vec3(.20,.035,.022):k<.36?vec3(.42,.38,.29):k<.48?vec3(.045,.10,.22):k<.6?vec3(.40,.20,.05):k<.72?vec3(.04,.14,.11):k<.84?vec3(.36,.14,.15):vec3(.11,.055,.03);p=mix(p,rvh(m.xy+9.).y>.5?vec3(.02):vec3(.5,.47,.4),ed);
 float r=rvh(c.xy).x;p=mix(p,vec3(.45,.42,.35),step(.93,r));float gr=smoothstep(.05,.13,c.w-c.z);gAlb=mix(vec3(.17,.16,.145),p*(.7+.55*r),gr);gR=mix(.9,.28+.3*r,gr);`});
const rolling=()=>{
 // one bench: a seat and a back that swells into arches and dips, swept along its length and bent like a ribbon
 const make=(A,B,k,side)=>{const n=18,pos=[],ix=[],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,nx=-uz*side,nz=ux*side;
  for(let i=0;i<=n;i++){const t=i/n,s=t*2*PI,e=Math.min(1,Math.sin(t*PI)*5),wob=.3*Math.sin(s*1.5+k),bh=.62+(.42+.22*Math.sin(s+k*1.7)+.2*Math.sin(s*2+k))*e,sh=.42+.05*Math.sin(s*2+k),x=A[0]+dx*t,z=A[1]+dz*t,y=terrain(x,z);
   const pr=[[.42,-.3],[.45,sh-.06],[.4,sh],[-.05,sh],[-.13,sh+.12],[-.2,bh],[-.3,bh+.05],[-.4,bh-.03],[-.44,sh],[-.42,-.3]];for(const[o,h]of pr)pos.push(x+nx*(o+wob),y+h,z+nz*(o+wob));}
  const m=10;for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;if(side>0)ix.push(a,b,a+1,a+1,b,b+1);else ix.push(a,a+1,b,a+1,b+1,b)}
  for(const b of[0,n*m])for(let j=1;j<m-1;j++)((b===0)===(side>0))?ix.push(b,b+j,b+j+1):ix.push(b,b+j+1,b+j);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();add(g,mosaic,0,0,0);
  const w=.75;addSolid([[A[0]+nx*w,A[1]+nz*w],[B[0]+nx*w,B[1]+nz*w],[B[0]-nx*w,B[1]-nz*w],[A[0]-nx*w,A[1]-nz*w]],terrain(...A)-1,terrain(...A)+1.2)};
 let k=0;const row=(a,b,n,side)=>{for(let i=0;i<n;i++){const l=.45/ n;const p=t=>P(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);make(p(i/n+l*.12),p((i+1)/n-l*.12),k++,side)}};
 // the coped wall behind them: the lawns outside lie lower
 for(const d of[-1,1]){T.b(.45,1.5,47.4,grey,d*30.35,G-1.25,1);T.b(.62,.14,47.6,greyT,d*30.35,G+.25,1)}T.b(45.4,1.5,.45,grey,0,G-1.25,-30.35);T.b(45.6,.14,.62,greyT,0,G+.25,-30.35);
 row([-29.4,-22],[-29.4,24],6,-1);row([29.4,-22],[29.4,24],6,1);row([-22,-29.4],[22,-29.4],5,1)};
const plaza=()=>{
 for(const s of[-1,1]){const x=s*23,z=34;T.b(2.2,1.5,2.2,grey,x,G,z);T.b(2.4,.22,2.4,greyT,x,G+1.45,z);T.b(2.6,.3,2.6,greyT,x,G,z);const p=T.p(x,0,z);cyl(.07,.17,17,greyT,p[0],G+1.6,p[2],12);cyl(.3,.4,.3,greyD,p[0],G+1.6,p[2],12);add(sph,bz,p[0],G+18.75,p[2],{s:[.18,.18,.18]});solid(p[0]-1.3,p[0]+1.3,p[2]-1.3,p[2]+1.3,G-1,G+2.5)}
 {const p=T.p(-23,0,34),g=new THREE.PlaneGeometry(3.6,2.1,14,4);const q=g.attributes.position;for(let i=0;i<q.count;i++){const u=(q.getX(i)+1.8)/3.6;q.setZ(i,Math.sin(u*7)*.2*u);q.setY(i,q.getY(i)-u*u*.45)}g.computeVertexNormals();
  const o=decal((c,W,H)=>{for(let i=0;i<13;i++){c.fillStyle=i%2?'#e9e6de':'#a3202c';c.fillRect(0,i*H/13,W,H/13+1)}c.fillStyle='#27315f';c.fillRect(0,0,W*.4,H*7/13);c.fillStyle='#eee';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){c.beginPath();c.arc(W*(.035+.066*k+(r%2?.033:0)),H*(.035+.058*r),W*.011,0,7);c.fill()}},512,300,3.6,2.1,p[0]+1.9,G+17.2,p[2],0,{double:true,far:320});o.geometry=g;o.castShadow=true}
 // kerbs of the lawns beside the plaza
 for(const s of[-1,1]){for(const[a,b,c,d]of[[12.8,29.3,24,29.3],[24.2,29.3,24.2,32.9],[24.2,33,31,33]])T.b(Math.max(.35,Math.abs(c-a)),.42,Math.max(.35,Math.abs(d-b)),greyT,s*(a+c)/2,G-.05,(b+d)/2);T.b(.3,.3,16,greyT,s*12.7,G-.05,21.3)}
 parkLamps([[-20,37],[20,37],[-31,44],[31,44],[-24,10],[24,10],[-24,-14],[24,-14],[-10,-24],[10,-24]].map(p=>P(...p)).concat([[W1,2],[W3,-2]].flatMap(([w,o])=>[.15,.4,.65,.9].map(t=>mid(...w,t,o)))));
 // evergreen beds on the corners of the plaza
 const B=[];for(const[a,b,n]of[[[32,36],[32,39],3],[[33,59],[46,57],8],[[-32,34],[-32,48],8],[[-16,60.5],[-29,60.5],6]])for(let i=0;i<n;i++){const p=P(a[0]+(b[0]-a[0])*i/n+rnd()*.6,a[1]+(b[1]-a[1])*i/n+rnd()*.8),r=.95+rnd()*.35,y=groundAt(...p).h;add(blob,hedgeM,p[0],y+r*.45,p[1],{s:[r,r*.75,r]});B.push([p[0],y+r*.55,p[1],r*1.08,r*.85,r*1.08,170])}bushes(B);
 // slatted benches down the middle walk, the Parks sign on the Drive
 for(const t of[.12,.3,.48,.66,.84])for(const o of[-2.2,2.2]){const p=mid(...W2,t,o),a=Math.atan2(W2[1][0]-W2[0][0],W2[1][1]-W2[0][1]);far(200,()=>seat(p[0],p[1],a+(o<0?E:-E)))}
 {const x=-328,z=-575,y=groundAt(x,z).h;for(const d of[-.55,.55])box(.09,2.6,.09,blackI,x,y,z+d);box(.08,.95,1.5,stoneB,x+.02,y+1.6,z);decal((c,W,H)=>{c.fillStyle='#5a2a22';c.fillRect(0,0,W,H);c.strokeStyle='#e9e2d2';c.lineWidth=6;c.strokeRect(10,10,W-20,H-20);c.fillStyle='#efe8d8';c.font='600 56px Georgia';c.fillText('MANHATTAN SITES',34,86);c.font='600 40px Georgia';['GENERAL','GRANT','NATIONAL MEMORIAL'].forEach((t,i)=>c.fillText(t,34,160+i*56))},600,380,1.5,.95,x+.07,y+2.075,z,E,{opaque:true})}
 // the round garden north of the tomb, inside its ring path
 for(let i=0;i<22;i++){const a=i/22*2*PI,r=5.4+rnd()*.5,x=-368.2+r*Math.cos(a),z=-602.4+r*Math.sin(a),y=groundAt(x,z).h;add(blob,hedgeM,x,y+.25,z,{s:[.75,.5,.75]})}};
const stoneB=slate,parkW=stone(1,'#7a766d',{scale:.9,k:1,bump:1});
// ---- the granite-capped park wall along the west pavement of the Drive, open where the paths and steps go down
const driveWall=()=>{const off=-2.1,pt=z=>[at(XW,z)+off,z],zs=[];for(let z=-524;z<=-331;z+=6)zs.push(z);
 for(let i=0;i<zs.length-1;i++){const a=pt(zs[i]),b=pt(zs[i+1]);if(zs[i]<-440&&zs[i]>-452)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),gy=p=>range(-10,10,5).reduce((s,d)=>s+terrain(pt(p[1]+d)[0]+1.2,p[1]+d)/5,0),ya=gy(a),yb=gy(b),y=(ya+yb)/2,rz=Math.atan2(yb-ya,l),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
  box(l+.06,2.6,.5,parkW,x,y-1.85,z,{ry,rz});box(l+.1,.2,.72,greyT,x,y+.72,z,{ry,rz});const nx=.3;addSolid([[a[0]-nx,a[1]],[a[0]+nx,a[1]],[b[0]+nx,b[1]],[b[0]-nx,b[1]]],y-6,y+1)}};
export default function build(){tomb();rolling();plaza();driveWall()}
