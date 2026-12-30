// St. Paul's Chapel, Howells & Stokes, 1907: the whole building, from the 2024 aerial photo, the survey heights and photographs.
import {THREE,add,box,cyl,lathe,bar,sphere,solid,inst,far,addSolid,lines,lime,smooth,step,copper,iron,dark,glass,globe,gran,stone,plain} from '../kit.js';
import {PI,dome,bk,bkD,bkN,gtile,slateT,black,GL,CV,stained,carve,arc,rect,arch,halo,flat,board,mesh,tiles,course,uvTo} from './st-pauls-kit.js';
// centre of the dome; G the campus level, FL the church floor, LC the sunken court round the apse; heights of the band, the cornice top and the upper eaves
export const CX=96.05,CZ=-97.5,G=4.3,FL=5.05,LC=1.5;
// oak, the shadowed soffit, lattice glass, notice paper
const bkP=bk,DIM=stone(3,'#7a6a5a',{k:.5,bump:.2,flood:.14}),OAK=stone(3,'#6f5342',{scale:.9,k:.6,flood:.14}),OAK2=stone(3,'#513d31',{scale:.9,k:.6,flood:.14}),LAT=plain('#a8a48e',.3,0,'hamsash'),PAPER=plain('#d8d4c8',.7,0,'hamsash');
const BD=12.85,CT=14.9,EV=19.75,RG=22.4;
const mir=L=>L.map(([x,z])=>[x,2*CZ-z]);
// the south side's wall line, west to east (the north side is its mirror image)
const LO=[[80.9,-89.5],[87.2,-89.5],[87.2,-88.7],[87.7,-88.2],[90.35,-88.2],[90.35,-85.1],[101.75,-85.1],[101.75,-88.2],[105.1,-88.2],[105.6,-88.7],[105.6,-89.5],[112.5,-89.5],[112.5,-91.7]];
const HI=[[[79.3,CZ+5.6],[87.2,CZ+5.6],[87.2,-88.7],[87.7,-88.2],[90.35,-88.2],[90.35,-85.1]],[[101.75,-85.1],[101.75,-88.2],[105.1,-88.2],[105.6,-88.7],[105.6,CZ+5.6],[112.5,CZ+5.6]]];
// the terracotta frieze: wheels and lozenges in turn along a wall
const frieze=(L,s,y=13.85,skip=.9)=>{for(let i=0;i<L.length-1;i++){const[a,b]=L[i],[c,d]=L[i+1],dx=c-a,dz=d-b,len=Math.hypot(dx,dz);if(len<skip)continue;const nx=-dz/len*s,nz=dx/len*s,ry=Math.atan2(nx,nz),n=Math.max(1,Math.round(len/.95));for(let k=0;k<n;k++){const t=(k+.5)/n,o=.025,w=(k+(n>>1))%2===0;const B=board(a+dx*t+nx*o,b+dz*t+nz*o,ry);B.t(w?CV.wheel:CV.diam,w?.76:.5,w?.76:.5,0,y,0)}}};
const BAL=new THREE.LatheGeometry([[.075,0],[.1,.05],[.06,.12],[.115,.26],[.09,.4],[.06,.48],[.09,.55],[.1,.6]].map(p=>new THREE.Vector2(...p)),8),bal=[];
// parapet balustrade between two points standing on y; posts at both ends
const parapet=(a,b,y,n)=>{const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;box(len,.18,.34,lime,mx,y,mz,{ry});box(len,.2,.4,lime,mx,y+.8,mz,{ry});for(let i=0;i<n;i++){const t=(i+.5)/n;bal.push([a[0]+dx*t,y+.18,a[1]+dz*t])}};
const post=(w,d,h,x,y,z)=>box(w,h,d,lime,x,y,z);
export function chapel(){
 // ---- body: plain brick masses, everything below the main cornice
 const block=(x0,x1,hz,y0,y1,m=bk)=>box(x1-x0,y1-y0,hz*2,m,(x0+x1)/2,y0,CZ);
 block(80.9,87.4,8,G-.4,CT);block(105.2,112.5,8,LC-.4,CT);block(87.7,105.1,9.3,LC-.4,19.2);block(87.2,105.6,8.8,LC-.4,19.2);
 box(11.4,CT-G+.4,22.9,bk,CX,G-.4,CZ);box(11.4,4.9,22.9,bk,CX,CT,CZ);block(79.8,87.4,5.6,CT-.5,19.3);block(105.2,112.2,5.6,CT-.5,19.3);
 for(const s of[1,-1]){const m=s>0?L=>L:mir,L=m(LO);
  // limestone base, two string courses, frieze, cornice
  course(L.slice(0,-1),G-.3,1.1,.13,lime,s);course(L.slice(0,-1),5.02,.12,.2,lime,s);for(const l of[m(LO.slice(0,6)),m(LO.slice(6))]){course(l,BD+.05,.42,.1,lime,s);course(l,BD+.42,.1,.17,lime,s);frieze(l,s);course(l,14.34,.2,.14,lime,s);course(l,14.54,.2,.34,lime,s);course(l,14.74,.2,.5,lime,s)}
  // the basement shows where the ground drops round the apse
  course(L.slice(8),LC-.3,3.5,.14,lime,s);
  for(const H of HI){const h=m(H);course(h,18.55,.14,.08,lime,s);course(h,19.1,.24,.14,lime,s);course(h,19.34,.2,.34,lime,s);course(h,19.54,.22,.5,lime,s)}
  // attic course over the cornice where there is no balustrade
  course(m(LO.slice(2,6)),CT,.55,.12,lime,s);course(m(LO.slice(6,10)),CT,.55,.12,lime,s);
  // aisle roofs and their balustrades
  for(const[a,b]of[[81.2,87],[105.9,112.6]]){const z=CZ+s*8.02;box(b-a,.1,2.4,slateT,(a+b)/2,CT,CZ+s*6.8);const n=3,w=(b-a-.5)/n;for(let i=0;i<=n;i++)post(.5,.46,1.05,a+.25+w*i,CT,z);for(let i=0;i<n;i++)parapet([a+.5+w*i,z],[a+w*(i+1),z],CT,5)}
  {const x=112.45;for(const q of[7.75,6.1])post(.46,.5,1.05,x,CT,CZ+s*q);parapet([x,CZ+s*7.5],[x,CZ+s*6.35],CT,3)}
  // doors in the corners beside the transept, each with a hood and a few steps; vestry lights; rainwater pipes
  for(const x of[89,103.4]){const B=board(x,CZ+s*9.3,s>0?0:PI),lo=x>100;B.b(1.9,3.3,.2,lime,0,G+.1,.1);B.b(1.15,2.45,.1,OAK,0,FL,.17);for(const u of[-.28,.28])for(const v of[.15,.95,1.75])B.b(.4,.6,.05,OAK2,u,FL+v,.22);B.b(2.2,.16,.55,lime,0,7.62,.25);B.s(arc(0,7.75,.86,.35,PI-.35,10),[],.25,lime,.3);B.b(1.9,.36,1,step,0,G-.05,.6);B.b(2.2,.2,1.5,step,0,G-.05,.75)}
  far(160,()=>{for(const[x,z]of[[87.05,8.15],[91.2,12.55],[100.9,12.55]])if(z<9){const Z=CZ+s*z;cyl(.07,.07,10,copper,x-.25,4.6,Z,8);box(.3,.34,.26,copper,x-.25,14,Z)}
   const B=board(109,CZ+s*8,s>0?0:PI);B.g(flat(arch(0,.3,6,7.05)),dark,0,0,.03);B.s(halo(0,7.05,.3,.5),[],.1,bkD,.07);B.b(.9,.14,.2,lime,0,5.88,.08);B.b(.9,1.6,.05,dark,-1.4,2.2,.17);for(let i=0;i<5;i++)B.b(.03,1.6,.03,iron,-1.75+i*.17,2.2,.2)});
  transept(s)}
 roofs();drum();apse();west();
 inst(BAL,lime,bal.splice(0));
 // ---- what you bump into. The porch between the antae stays open
 const Z=(a,b,c,d,y0=0)=>addSolid([[a,CZ-c],[b,CZ-c],[b,CZ+d],[a,CZ+d]],y0,38);Z(80.5,87.4,8,8);Z(87.2,105.6,9.3,9.3);Z(90.35,101.75,12.4,12.4);Z(105.5,112.6,8,8);addSolid(arc(112.6,CZ,5.85,-PI/2,PI/2,14),0,20);for(const s of[-1,1])solid(75.8,80.9,Math.min(CZ+s*5.6,CZ+s*9.1),Math.max(CZ+s*5.6,CZ+s*9.1),0,17);
}
// ---- a transept front: great arch, Palladian window of stained glass, blind marble doorway below, gable above
function transept(s){const B=board(CX,CZ+s*12.4,s>0?0:PI),S=15.05;
 B.s([[-5.7,G-.3],[5.7,G-.3],[5.7,19.5],[0,22.1],[-5.7,19.5]],[arch(0,3.35,5.1,S,30)],.45,bk);
 B.s(rect(-3.4,4.2,3.4,19),[arch(0,2.65,10.5,S,30)],.4,bk,-.45);B.b(5.4,8,.05,dark,0,10.4,-.93);
 B.s(halo(0,S,2.68,3.33,0,PI,36),[],.07,bkD,-.42);B.s(halo(0,S,3.36,4.05,0,PI,36),[],.16,lime,.1);B.s(halo(0,S,3.95,4.12,0,PI,36),[],.1,lime,.18);
 for(const q of[-1,1]){B.b(2.35,.42,.8,lime,q*4.53,BD+.05,-.29);B.b(2.4,.2,.85,lime,q*4.55,14.34,-.25);B.b(2.55,.2,1,lime,q*4.6,14.54,-.15);B.b(2.75,.36,1.15,lime,q*4.62,14.74,-.05);B.t(CV.wheel,.84,.84,q*4.55,13.85,.025);B.b(.95,.13,.2,lime,q*5.25,18.55,0);B.b(2.2,.34,.55,lime,q*5.2,19.42,.12);B.b(2,.2,.35,lime,q*5.2,19.22,.08);
  // raking cornice
  const a=Math.atan2(2.75,6.2);for(const[h,d,o]of[[.24,.4,-.12],[.22,.7,.08],[.16,.95,.26]])B.b(6.9,h,d,lime,q*3.06,21.1+o-h/2,.1+d/2-.25,{rz:-q*a})}
 B.b(.7,.5,.9,lime,0,22.35,.1);
 // window: stone frame, two carved mullions, transoms, archivolt, fan bars
 const z=-.62;B.s(arch(0,2.65,10.5,S,30),[arch(0,2.47,10.68,S,30)],.25,lime,z+.05);B.b(5.8,.24,.75,lime,0,10.32,-.3);for(const q of[-3,-1.35,1.35,3])if(Math.abs(q)<2)B.b(.4,.22,.3,lime,q,10.1,-.32);
 for(const q of[-1,1]){B.b(.4,S-10.6,.24,lime,q*1.36,10.6,z+.02);B.t(CV.vine,.26,S-11.3,q*1.36,(S+11)/2-.05,z+.15);B.b(.5,.3,.34,lime,q*1.36,S-.32,z+.05);B.b(1.1,.24,.28,lime,q*2,S-.12,z+.04);B.b(1.1,.24,.26,lime,q*2,13.75,z+.04)}
 B.s(halo(0,S,1.16,1.56,0,PI,30),[],.24,lime,z+.14);far(170,()=>{for(let i=0;i<13;i++){const a=PI*(i+.5)/13;B.g(new THREE.SphereGeometry(.09,6,5),lime,Math.cos(a)*1.36,S+Math.sin(a)*1.36,z+.16)}});
 B.g(uvTo(flat(arch(0,1.18,10.6,S)),GL.mid),stained,0,0,z-.12);for(const q of[-1,1])B.g(uvTo(flat(rect(q*2.02-.5,10.6,q*2.02+.5,S)),GL.side),stained,0,0,z-.12);B.g(uvTo(flat(halo(0,S,1.4,2.5,0,PI,30)),GL.fan),stained,0,0,z-.11);
 far(140,()=>{for(let i=1;i<7;i++){const a=PI*i/7;B.b(1.02,.05,.06,black,Math.cos(a)*2.02,S+Math.sin(a)*2.02-.025,z-.06,{rz:a})}for(const y of[11.7,12.9,14.1]){B.b(2.3,.05,.05,black,0,y,z-.07);for(const q of[-1,1])B.b(.95,.04,.05,black,q*2,y,z-.07)}for(const q of[-.5,.5])B.b(.05,S-10.6,.05,black,q,10.6,z-.07)});
 // under the window: marble slabs and a blind doorway on consoles
 const m=smooth;B.b(6.7,1,.5,lime,0,4.15,-.3);for(const q of[-1,1]){for(const[y,h]of[[5.75,2.45],[8.65,.55]]){B.b(.85,h,.12,m,q*2.05,y,-.4);far(160,()=>{for(const u of[-.52,.52])for(const v of[0,h-.13])B.b(.13,.13,.06,lime,q*2.05+u,y+v,-.43)})}
  B.b(.2,.62,.4,lime,q*.98,7.62,-.22);B.b(.16,.3,.24,lime,q*.98,7.34,-.26);B.b(.22,.12,.46,lime,q*.98,8.18,-.2);B.b(.17,2.5,.12,lime,q*.98,5.35,-.24)}
 B.b(2.2,2.9,.16,lime,0,5.35,-.36);B.s(rect(-.86,5.62,.86,8.12),[rect(-.66,5.82,.66,7.92)],.09,lime,-.19);B.b(1.34,2.12,.03,m,0,5.81,-.265);
 B.b(2.5,.1,.62,lime,0,8.3,-.2);B.b(2.7,.12,.74,lime,0,8.4,-.18);B.b(2.35,.55,.14,m,0,8.62,-.38);B.g(new THREE.TorusGeometry(.19,.065,8,22),lime,0,8.9,-.27);far(120,()=>{for(const q of[-1,1])for(let i=0;i<4;i++)B.g(new THREE.SphereGeometry(.1-i*.018,8,6),lime,q*(.34+i*.16),8.86-i*.03,-.29,{s:[1,.7,.5]})});B.b(2.1,.12,.56,lime,0,5.5,-.2);for(const q of[-1,1])B.b(.24,.42,.3,lime,q*.8,5.1,-.24);
 // stone bench along the foot, between small balustrades
 B.b(4.6,.42,.5,lime,0,G,.55);for(const q of[-1,1]){B.b(.34,.95,.4,lime,q*2.6,G-.02,.6);B.b(.34,.95,.4,lime,q*4.1,G-.02,.6);B.b(1.2,.14,.3,lime,q*3.35,G,.6);B.b(1.2,.14,.34,lime,q*3.35,G+.78,.6);for(let i=0;i<4;i++){const p=B.p(q*(2.95+i*.27),G+.14,.6);bal.push([...p,0,.9,1.05,.9])}}
 const a=B.p(-4.4,0,-.2),b=B.p(4.4,0,.85);solid(a[0]<b[0]?a[0]:b[0],a[0]<b[0]?b[0]:a[0],Math.min(a[2],b[2]),Math.max(a[2],b[2]),G-1,G+1)}
// ---- green glazed tile on the four arms and the corner blocks
function roofs(){const e=6.25,T=[],zN=CZ-e,zS=CZ+e;for(const[a,b]of[[79.9,88.5],[103.6,112.3]])T.push([[a,EV,zS],[b,EV,zS],[b,RG,CZ],[a,RG,CZ]],[[b,EV,zN],[a,EV,zN],[a,RG,CZ],[b,RG,CZ]]);
 for(const s of[-1,1]){const zf=CZ+s*12.2,zb=CZ+s*7;T.push([[CX-e,EV,zf],[CX-e,EV,zb],[CX,RG,zb],[CX,RG,zf]],[[CX+e,EV,zb],[CX+e,EV,zf],[CX,RG,zf],[CX,RG,zb]]);
  for(const t of[-1,1]){const x=CX+t*9.25,z=CZ+s*9.35,xi=CX+t*5.7,zi=CZ+s*5.6,h=21.4,k=[x,EV,z],o=[xi,h,zi],p=[xi,EV,z],q=[x,EV,zi];T.push([k,p,o,k],[k,q,o,k]);bar(k,o,.13,gtile,6)}}
 tiles(T,gtile);for(const[a,b]of[[79.9,87],[105,112.3]])box(b-a,.2,.34,gtile,(a+b)/2,RG-.02,CZ);for(const s of[-1,1])box(.34,.2,3.4,gtile,CX,RG-.02,CZ+s*10.6);
 // east gable, seen over the apse
 const B=board(112.5,CZ,PI/2);B.s([[-5.6,CT-.2],[5.6,CT-.2],[5.6,19.6],[0,22.1],[-5.6,19.6]],[],.4,bk);gable(B)}
const gable=B=>{const a=Math.atan2(2.75,6.2);for(const q of[-1,1]){for(const[h,d,o]of[[.24,.4,-.12],[.22,.7,.08],[.16,.95,.26]])B.b(6.9,h,d,lime,q*3.06,21.1+o-h/2,.1+d/2-.25,{rz:-q*a});B.b(1.9,.34,.55,lime,q*5.2,19.42,.12);B.b(1.7,.2,.35,lime,q*5.2,19.22,.08);B.b(1.5,.13,.2,lime,q*4.95,18.55,0)}B.b(.7,.5,.9,lime,0,22.35,.1)};
// ---- drum: sixteen sides, an arch and a stained light in each; second tier; dome; lantern
function drum(){const N=16,D=PI*2/N,ring=(R0,R1,h,m,y)=>add(new THREE.CylinderGeometry(R1,R0,h,N,1).rotateY(D/2),m,CX,y+h/2,CZ);
 ring(9.25,9.25,4.6,bk,19.6);ring(9.32,9.32,.3,lime,23.75);ring(9.4,9.15,.35,lime,24.05);ring(8.3,8.3,4,dark,24.4);
 const cap=[],R=8.95,A=R*Math.cos(D/2),hw=R*Math.sin(D/2);
 for(let i=0;i<N;i++){const th=i*D,B=board(CX+Math.cos(th)*A,CZ+Math.sin(th)*A,PI/2-th),b=board(CX+Math.cos(th)*A*1.034,CZ+Math.sin(th)*A*1.034,PI/2-th);
  B.s(rect(-hw,24.3,hw,28.5),[arch(0,.98,24.75,26.75)],.36,bk);B.s(rect(-1.1,24.3,1.1,28),[arch(0,.5,25.15,26.55)],.2,bk,-.34);B.s(halo(0,26.75,.98,1.26),[],.12,bkD,.04);B.b(1.9,.22,.45,lime,0,24.6,-.12);B.b(1.9,.12,.2,bkD,0,25,-.28);
  B.g(uvTo(flat(arch(0,.5,25.15,26.55)),i%2?GL.drum:GL.drum2),stained,0,0,-.5);for(const q of[-1,1])B.b(.34,.2,.42,lime,q*1.13,26.6,-.08);
  // lower drum: stone panels, pierced and blind roundels in turn
  far(320,()=>{b.b(1.75,.85,.12,lime,0,22.35,.02);if(i%2)b.g(new THREE.CircleGeometry(.36,20),dark,0,22.78,.085);else b.g(new THREE.TorusGeometry(.34,.05,6,24),smooth,0,22.78,.085);for(const q of[-1,1])for(const y of[22.25,23.05])b.b(.2,.2,.06,lime,q*1.25,y,.02)});
  // piers at the corners
  {const g=th+D/2,P=board(CX+Math.cos(g)*R,CZ+Math.sin(g)*R,PI/2-g);P.b(.74,3.7,.62,bk,0,24.6,-.1);P.b(.95,.3,.86,lime,0,24.35,-.1);P.b(.84,.2,.74,lime,0,24.65,-.1);P.b(.88,.16,.78,lime,0,27.85,-.1);P.b(1,.16,.9,lime,0,28.01,-.1)}
  // eaves on dark brackets, skirt of tile, second tier with lozenge panels, upper eaves and the dome
  const v=(r,y,k)=>[CX+Math.cos(th+k*D/2)*r,y,CZ+Math.sin(th+k*D/2)*r];
  far(200,()=>{for(let k=0;k<7;k++){const u=(k-3)/7*2*hw*1.02;B.b(.09,.14,.95,iron,u,28.42,.42)}});
  const C=board(CX+Math.cos(th)*7.95*Math.cos(D/2),CZ+Math.sin(th)*7.95*Math.cos(D/2),PI/2-th);far(300,()=>{C.b(1.25,.46,.08,lime,0,29.72,.01);C.t(CV.diam,.4,.34,0,29.95,.065);for(const q of[-1,1])for(const y of[29.7,30.05])C.b(.14,.14,.05,lime,q*.95,y,.01)});C.b(3.1,.14,.24,lime,0,30.36,.02);
  const F=DF;for(let k=0;k<6;k++)bar(v(F[k][0],F[k][1]+.03,1),v(F[k+1][0],F[k+1][1]+.03,1),.16,gtile,6);for(let k=1;k<6;k++)add(new THREE.SphereGeometry(.16,8,6),gtile,...v(F[k][0],F[k][1]+.03,1));bar(v(9.7,28.68,1),v(7.95,29.4,1),.15,gtile,6)}
 ring(9.62,9.62,.1,iron,28.5);ring(8,8,1.7,bk,28.9);ring(8.36,8.36,.12,iron,30.48);dome(CX,CZ,N,[[9.7,28.62],[7.9,29.35]],gtile);dome(CX,CZ,N,DF,gtile);
 // lantern: eight little columns round a lit core, copper cap and cross
 const m=lime;lathe([[1.75,34.15],[1.55,34.4],[1.2,34.6],[1.15,34.8],[1.05,34.95]],m,CX,0,CZ,32);cyl(.7,.7,1.6,LIT,CX,34.9,CZ,16);
 for(let i=0;i<8;i++){const a=i*PI/4,g=a+PI/8,B=board(CX+Math.cos(a)*.96,CZ+Math.sin(a)*.96,PI/2-a),P=board(CX+Math.cos(g)*1.01,CZ+Math.sin(g)*1.01,PI/2-g);B.s(rect(-.41,34.9,.41,36.5),[arch(0,.25,35.08,36.02)],.2,m);B.b(.62,.1,.12,m,0,35,.02);far(200,()=>{B.s(halo(0,36.02,.25,.34),[],.05,m,.04);B.b(.03,1.15,.03,black,0,35.08,-.2);for(const y of[35.35,35.68])B.b(.5,.03,.03,black,0,y,-.2)});P.b(.2,1.6,.14,m,0,34.9,0);P.b(.27,.12,.2,m,0,36.34,0);P.b(.27,.14,.2,m,0,34.9,0)}
 lathe([[.7,36.45],[1.02,36.55],[1.02,36.8],[1.12,36.85],[1.12,36.95],[1.32,37.02],[1.32,37.14],[.7,37.2]],m,CX,0,CZ,32);lathe([[1.2,37.14],[.95,37.36],[.55,37.55],[.24,37.66],[.16,37.72],[.16,37.86],[.02,37.9]],copper,CX,0,CZ,28);cross(CX,37.8,CZ,1,copper,PI/2)}
const LIT=glass,DF=[[8.42,30.58],[7.3,31.35],[5.9,32.4],[4.5,33.2],[3.3,33.85],[2.2,34.28],[1.2,34.5]];
// a cross with flared ends
const cross=(x,y,z,k,m,ry)=>{const B=board(x,z,ry);B.b(.17*k,1.05*k,.15*k,m,0,y,0);B.b(.8*k,.17*k,.15*k,m,0,y+.6*k,0);for(const q of[-1,1])B.b(.12*k,.3*k,.17*k,m,q*.38*k,y+.535*k,0);B.b(.3*k,.12*k,.17*k,m,0,y+.98*k,0);B.b(.34*k,.12*k,.24*k,m,0,y,0)};
// ---- apse: a half round with three La Farge windows, pierced roundels, sunbursts under the eaves, a slate cone
function apse(){const X=112.6,R=5.75,W=36.5*PI/180,hw=.88,da=Math.asin(hw/R);
 // curved wall between two directions (0 = east, plus = south)
 const seg=(r,a0,a1,y0,y1,m,n)=>add(new THREE.CylinderGeometry(r,r,y1-y0,n||Math.max(2,Math.round((a1-a0)*14)),1,true,PI/2-a1,a1-a0),m,X,(y0+y1)/2,CZ),H=PI/2;
 const band=(r0,r1,y,h,m)=>add(new THREE.LatheGeometry([[r0-.3,y],[r1,y],[r1,y+h],[r0-.3,y+h]].map(p=>new THREE.Vector2(...p)),48,0,PI),m,X,0,CZ);
 const E=[-H,-W-da,-W+da,-da,da,W-da,W+da,H],s0=8.35,sp=11.85;
 seg(R,-H,H,4.9,s0,bk,44);for(let i=0;i<8;i+=2)seg(R,E[i],E[i+1],s0,BD+.1,bk);seg(R,-H,H,BD,CT,bk,44);seg(R-.55,-H,H,s0-.2,BD,dark,24);
 seg(R+.14,-H,H,LC-.3,4.95,lime,44);band(R,R+.24,LC-.05,.4,lime);band(R,R+.24,4.9,.2,lime);band(R,R+.1,BD+.05,.42,lime);band(R,R+.17,BD+.42,.1,lime);band(R,R+.16,14.34,.2,lime);band(R,R+.36,14.54,.2,lime);band(R,R+.52,14.74,.2,lime);band(R,R+.12,CT,.6,lime);
 for(let i=0;i<19;i++){const a=(i-9)/18*PI*.98;const B=board(X+Math.cos(a)*(R+.03),CZ+Math.sin(a)*(R+.03),PI/2-a);const w=i%2;B.t(w?CV.wheel:CV.diam,w?.74:.5,w?.74:.5,0,13.85,.015)}
 [W,0,-W].forEach((a,i)=>{const c=R*Math.cos(da),B=board(X+Math.cos(a)*c,CZ+Math.sin(a)*c,PI/2-a);
  B.s([[hw,sp],[hw,BD+.1],[-hw,BD+.1],...arc(0,sp,hw,PI,0,18)],[],.3,bk,.03);B.g(uvTo(flat(arch(0,hw,s0,sp)),GL['a'+i]),stained,0,0,-.28);B.s(halo(0,sp,hw,hw+.33),[],.3,lime,.2);B.s(halo(0,sp,hw+.26,hw+.4),[],.2,lime,.26);B.b(.3,.55,.3,lime,0,sp+.8,.18);
  for(const q of[-1,1]){B.b(.34,sp-s0-.2,.24,bk,q*(hw+.2),s0,.06);B.b(.42,.26,.36,lime,q*(hw+.2),sp-.24,.08);B.b(.44,.2,.3,lime,q*(hw+.2),s0,.08);
   const Q=board(X+Math.cos(a+q*(da+.13))*R,CZ+Math.sin(a+q*(da+.13))*R,PI/2-a-q*(da+.13));Q.b(.42,BD-4.95,.3,bk,0,4.95,0);Q.b(.52,.3,.28,lime,0,12.6,0)}
  B.b(2.6,.24,.5,lime,0,s0-.24,.05);far(150,()=>{for(let k=1;k<5;k++)B.b(hw*2,.05,.05,black,0,s0+(sp-s0)*k/4-.1,-.22);B.b(.05,sp-s0+.6,.05,black,0,s0,-.22)});
  B.t(CV.trac,1.7,1.7,0,6.72,.12);B.g(new THREE.TorusGeometry(.88,.1,8,30),lime,0,6.72,.1);far(200,()=>{for(let k=0;k<44;k++){const g=k*PI/22;B.b(.1,.3,.08,bkD,Math.cos(g)*1.14,6.72+Math.sin(g)*1.14-.15,.05,{rz:g-PI/2})}for(const u of[-1,1])for(const v of[-1,1])B.b(.28,.28,.12,lime,u*1.1,6.72+v*1.12-.14,.02)});
  // pedimented basement windows behind bars
  B.b(1.5,2.1,.2,lime,0,2.2,.16);B.b(.98,1.65,.06,dark,0,2.45,.25);far(110,()=>{for(let k=0;k<7;k++)B.b(.03,1.65,.03,iron,-.42+k*.14,2.45,.3);B.b(.95,.04,.04,iron,0,3.2,.3)});B.b(1.75,.18,.42,lime,0,2.05,.2);B.b(1.75,.14,.4,lime,0,4.28,.2);B.s([[-.95,4.42],[.95,4.42],[0,4.85]],[],.36,lime,.42);for(const q of[-1,1])B.b(.2,.36,.3,lime,q*.62,3.94,.24)});
 // attic, piers, eaves and roof
 const Y=CT+.6;seg(R-.05,-H,H,Y-.1,17.75,bk,44);for(let i=0;i<=12;i++){const a=(i-6)/12*PI*.985,B=board(X+Math.cos(a)*R,CZ+Math.sin(a)*R,PI/2-a);B.b(.42,1.85,.36,bk,0,Y,-.02);B.b(.5,.16,.44,lime,0,Y,-.02);B.b(.52,.16,.46,lime,0,17.3,-.02);if(i<12){const b=(i-5.5)/12*PI*.985;board(X+Math.cos(b)*(R+.0),CZ+Math.sin(b)*(R+.0),PI/2-b).t(CV.sun,.84,.84,0,16.45,.02)}}
 add(new THREE.CylinderGeometry(6.5,6.5,.1,48,1,false,0,PI),iron,X,17.75,CZ);const T=[],n=28;for(let i=0;i<n;i++){const a=(i/n-.5)*PI,b=((i+1)/n-.5)*PI,v=(r,y,g)=>[X+Math.cos(g)*r,y,CZ+Math.sin(g)*r];T.push([v(6.55,17.84,b),v(6.55,17.84,a),v(3.2,19.15,a),v(3.2,19.15,b)],[v(3.2,19.15,b),v(3.2,19.15,a),v(.25,20.2,a),v(.25,20.2,b)])}tiles(T,slateT,.37);
 lathe([[.36,20],[.3,20.2],[.12,20.3],[.2,20.45],[.2,20.6],[.02,20.8]],lime,X+.1,0,CZ,14);
 for(const s of[-1,1])cyl(.08,.08,12.9,copper,112.75,LC,CZ+s*6,8)}
// ---- the west front. Local x runs south, z runs west, out from the wall plane at x 75.9
function west(){const B=board(75.9,CZ,-PI/2),L=smooth;
 for(const q of[-1,1]){const c=q*7.3;
  // antae: brick piers with a sunk panel, and a round-headed niche behind each lamp
  B.s(rect(c-1.75,G-.3,c+1.75,BD+.1),[rect(c-1.12,5,c+1.12,12.25)],.11,bk);B.s(rect(c-1.2,4.9,c+1.2,12.35),[arch(c,.82,5,8.05)],.24,bk,-.1);B.b(3.5,BD-G+.3,4.6,bk,c,G-.3,-2.65);B.b(1.7,4,.02,bkN,c,5,-.33);B.s(halo(c,8.05,.82,1.1),[],.1,bkD,-.06);
  B.b(3.76,.75,.4,L,c,G-.3,-.07);B.b(3.7,.42,.4,L,c,BD+.05,-.1);B.b(3.8,.1,.4,L,c,BD+.42,-.04);B.b(3.5,1,.4,bk,c,13.4,-.2);
  B.t(CV.wheel,.74,.74,c,13.85,.025);for(const u of[-.78,.78])B.t(CV.diam,.48,.48,c+u,13.85,.025);B.t(q<0?CV.px:CV.fish,.5,.92,c-1.46,13.85,.025);B.t(q<0?CV.cross:CV.px,.5,.92,c+1.46,13.85,.025);
  // the piers' outer sides carry two small arched stair lights
  const S=board(78.4,CZ+q*9.05,q>0?0:PI);S.b(5,.42,.24,L,0,BD+.05,0);S.b(5.1,.1,.4,L,0,BD+.42,0);S.b(5,.75,.26,L,0,G-.3,0);far(220,()=>{S.b(3.4,.1,.06,bkD,0,12.2,.02);for(const u of[-1,1])S.b(.1,7,.06,bkD,u*1.7,5.2,.02);for(const y of[6.2,9.4]){S.g(flat(arch(0,.28,y,y+.95)),dark,0,0,.03);S.s(halo(0,y+.95,.28,.5),[],.08,bkD,.06);S.b(.8,.13,.16,L,0,y-.13,.05)}});
  frieze([[76,CZ+q*9.05],[80.9,CZ+q*9.05]],q);
  // a stone tub on the ground beside the south lamp
  if(q>0){const p=B.p(5.62,G,1.2);lathe([[.02,0],[.2,0],[.22,.06],[.19,.1],[.27,.3],[.34,.36],[.34,.44],[.28,.44],[.27,.38],[.02,.38]],L,...p,20);solid(p[0]-.3,p[0]+.3,p[2]-.3,p[2]+.3,G-1,G+.45)}
  // the bronze lamps on limestone plinths
  torch(...B.p(c,0,1.15))}
 // entablature: architrave and inscription set back between the piers, cornice breaking forward over them
 B.b(11.2,.5,1.1,L,0,BD,-.7);B.b(11.2,.08,1.2,L,0,BD+.45,-.68);B.b(11.2,.9,1,L,0,13.42,-.72);
 for(const[y,h,e]of[[14.3,.2,.12],[14.5,.2,.36],[14.7,.22,.6]]){B.b(11.4,h,.9,L,0,y,e-.65);for(const q of[-1,1]){B.b(3.5+2*e,h,.9,L,q*7.3,y,e-.45);const S=board(78.4,CZ+q*9.05,q>0?0:PI);S.b(5.1,h,e+.3,L,0,y,e/2-.15)}}
 lines(['·  PRO  ·  ECCLESIA  ·  DEI  ·'],11.18,.88,...B.p(0,13.87,-.2),-PI/2,118,{color:'#3a3226'});
 // blocking course, balustrade
 B.b(11.4,.6,.7,L,0,CT,-.5);for(const q of[-1,1]){B.b(3.6,.6,.8,L,q*7.3,CT,-.35);const S=board(78.4,CZ+q*9.05,q>0?0:PI);S.b(5,.6,.6,L,0,CT,-.25)}
 const Y=CT+.6,P=(u,w)=>post(.42,w,1.02,76.32,Y,CZ+u);for(const u of[-5.1,-1.95,1.95,5.1])P(u,.75);for(const[a,b]of[[-4.72,-2.33],[-1.57,1.57],[2.33,4.72]])parapet([76.32,CZ+a],[76.32,CZ+b],Y,Math.round((b-a)/.3));
 for(const q of[-1,1]){P(q*6.15,1.35);P(q*8.4,1.3);parapet([76.32,CZ+q*6.8],[76.32,CZ+q*7.8],Y,3);const z=CZ+q*8.83;post(.7,.46,1.02,76.6,Y,z);post(1,.46,1.02,80.4,Y,z);post(.6,.46,1.02,78.4,Y,z);parapet([76.95,z],[78.1,z],Y,4);parapet([78.7,z],[79.9,z],Y,4)}
 box(4.6,.12,17.6,gran,78.5,CT-.1,CZ);
 // columns: plain shafts with a slight swell, moulded bases, small volutes with a carved boss
 const r=.47,h=BD-FL,shaft=[[r*1.32,.2],[r*1.42,.3],[r*1.3,.42],[r*1.12,.47],[r*1.1,.53],[r*1.22,.6],[r*1.12,.68],[r,.74]];for(let i=0;i<=10;i++){const t=i/10;shaft.push([r*(1-.17*Math.pow(t,1.7)),.78+t*(h-1.5)])}shaft.push([r*.93,h-.7],[r*.93,h-.64],[r*.84,h-.62],[r*.86,h-.46],[r*1.08,h-.28],[r*1.08,h-.2]);
 for(const u of[-5.13,-1.82,1.82,5.13]){const p=B.p(u,FL,-.72);lathe(shaft,L,...p,40);B.b(1.34,.22,1.34,L,u,FL,-.72);B.b(1.16,.2,1.16,L,u,BD-.2,-.72);for(const f of[-1,1]){for(const q of[-1,1])B.g(new THREE.CylinderGeometry(.15,.15,.2,14).rotateX(PI/2),L,u+q*.43,BD-.33,-.72+f*.42);B.b(.8,.12,.14,L,u,BD-.36,-.72+f*.42);B.g(new THREE.SphereGeometry(.13,10,8),L,u,BD-.24,-.72+f*.52)}if(Math.abs(u)<4)solid(p[0]-.45,p[0]+.45,p[2]-.45,p[2]+.45,G,BD)}
 // porch: back wall, soffit, ceiling
 B.b(11.2,CT-FL,.4,bkP,0,FL-.1,-4.7);B.b(11.2,.3,4,DIM,0,BD+.1,-2.6);B.b(11.2,.42,.14,L,0,FL,-4.46);for(const q of[-1,1]){const S=board(78.6,CZ+q*5.55,q>0?PI:0);S.b(4.2,.42,.14,L,0,FL,.05);
  S.b(4.6,BD-FL,.06,bkP,0,FL,.0);
  // side doors to the gallery stairs
  S.b(1.9,3.7,.2,L,0,FL,.08);S.b(1.2,2.7,.12,OAK,0,FL+.05,.17);for(const u of[-.29,.29])for(const v of[.25,1.1,1.95])S.b(.42,.6,.05,OAK2,u,FL+v,.24);S.b(2.3,.2,.5,L,0,FL+3.7,.2);S.b(2.1,.16,.36,L,0,FL+3.55,.15)}
 // the great door: vine-carved jambs, consoles, inscription, coffered oak leaves, pierced transom
 const D=board(80.39,CZ,-PI/2);D.b(3.6,4.95,.24,L,0,FL,.02);D.b(2.36,4.4,.1,DIM,0,FL,.1);for(const q of[-1,1]){D.t(CV.vine,.34,4.35,q*1.42,FL+2.45,.16);D.b(.12,4.6,.16,L,q*1.2,FL,.12);D.b(.14,4.95,.16,L,q*1.67,FL,.12);D.b(.62,.42,.42,L,q*1.5,FL,.1);D.b(.26,1.05,.42,L,q*1.98,FL+4.35,.14);D.b(.2,.4,.22,L,q*1.98,FL+3.95,.1);D.b(.34,4.35,.12,L,q*1.98,FL,.0);D.g(new THREE.TorusGeometry(.13,.035,6,20),L,q*1.42,FL+4.67,.18)}
 D.t(CV.vine,.32,2.45,0,FL+4.67,.17,carve,{rz:PI/2});D.b(2.5,.1,.16,L,0,FL+4.42,.12);D.b(4.3,.62,.26,L,0,FL+4.95,.02);lines(['IN · LVMINE · TVO · VIDEBIMVS · LVMEN'],3.68,.6,...D.p(0,FL+5.26,.165),-PI/2,84,{color:'#5d5140'});for(const[y,w,h,d]of[[5.57,4.4,.14,.5],[5.71,4.7,.16,.72],[5.87,5,.2,.95]])D.b(w,h,d,L,0,FL+y,d/2-.1);
 D.b(2.3,3.42,.1,OAK,0,FL+.03,.14);for(let i=0;i<4;i++)for(let j=0;j<6;j++){const u=(i-1.5)*.545,v=FL+.2+j*.545;D.b(.45,.45,.05,OAK2,u,v,.18);D.b(.36,.36,.04,OAK,u,v+.045,.205);D.b(.22,.22,.05,OAK2,u,v+.115,.225)}D.b(.025,3.4,.04,dark,0,FL+.03,.2);D.b(2.36,.16,.2,OAK,0,FL+3.46,.16);D.b(2.05,.66,.04,dark,0,FL+3.7,.14);D.b(1.98,.6,.02,LAT,0,FL+3.73,.155);
 far(60,()=>{for(const q of[-1,1])for(let i=0;i<18;i++)D.b(.022,.78,.03,OAK,-.92+i*.108,FL+3.64,.18,{rz:q*.55});for(const q of[-1,1]){D.g(new THREE.SphereGeometry(.07,8,6),iron,q*.27,FL+1.22,.27);D.g(new THREE.TorusGeometry(.085,.014,6,16),iron,q*.27,FL+1.12,.29)}});
 add(uvTo(new THREE.PlaneGeometry(3.4,2.5),CV.mos).rotateX(-PI/2),carve,...B.p(0,FL+.03,-2.6),{noShadow:true,far:90});
 // notice cases either side of the door
 for(const q of[-1,1]){const N=board(...[79.9,CZ+q*2.75],-PI/2);N.b(.86,1.35,.14,black,0,FL+.42,0);N.b(.96,.1,.2,black,0,FL+1.75,0);N.s([[-.45,FL+1.84],[.45,FL+1.84],[0,FL+2.06]],[],.1,black,.05);for(const u of[-.36,.36])N.b(.1,.45,.34,black,u,FL,0);N.b(.62,.95,.02,PAPER,0,FL+.62,.08);far(35,()=>{for(let i=0;i<7;i++)N.b(i?.4:.24,.022,.012,black,0,FL+1.42-i*.1,.088)});const p=N.p(0,0,0);solid(p[0]-.2,p[0]+.2,p[2]-.45,p[2]+.45,FL-.5,FL+2)}
 // ---- upper gable: the marble roundel in its wreath, stone strips, returns and cross
 const U=board(79.3,CZ,-PI/2);U.s([[-5.6,CT-.4],[5.6,CT-.4],[5.6,19.6],[0,22.1],[-5.6,19.6]],[],.5,bk);gable(U);
 U.t(CV.round,3.3,3.3,0,18.75,.12);U.g(new THREE.CylinderGeometry(1.72,1.72,.1,48).rotateX(PI/2),L,0,18.75,.05);U.g(new THREE.TorusGeometry(1.84,.2,8,48),L,0,18.75,.06);
 far(180,()=>{const g=new THREE.IcosahedronGeometry(.1,1);for(let i=0;i<132;i++){const a=i*PI/66,q=1.84+(i%3-1)*.13;U.g(g,L,Math.cos(a)*q,18.75+Math.sin(a)*q,.06+(i%3===1?.2:.13))}});
 for(const q of[-1,1]){const t=.27,a=[q*3.9,15.4],b=[q*3.9,18.75],c=[q*2.15,19.62];U.b(t,b[1]-a[1]+.1,.12,L,a[0]-q*t/2,a[1],.0);const dx=c[0]-b[0],dy=c[1]-b[1],l=Math.hypot(dx,dy);U.b(l,t,.12,L,(b[0]+c[0])/2-0,(b[1]+c[1])/2-t/2-.1,.0,{rz:Math.atan2(dy,dx)+(q>0?PI:0)});const K=q>0?arc(5.4,18.45,3.35,PI-.36,PI+1.1,14):arc(-5.4,18.45,3.35,.36,-1.1,14),K2=q>0?arc(5.4,18.45,3.08,PI+1.1,PI-.36,14):arc(-5.4,18.45,3.08,-1.1,.36,14);U.s([...K,...K2],[],.12,L,.06);for(const y of[17.9,18.1])U.b(1.5,.1,.14,L,q*4.85,y,.0)}
 B.b(.5,.5,.5,L,0,22.6,-3.25);cross(79.15,23,CZ,1.25,L,-PI/2)}
// a verdigris lamp standard: scrolled foot, banded shaft, a cluster of white globes
function torch(x,_,z){const m=copper;box(2.1,.3,2.7,lime,x-.05,G-.05,z);cyl(.95,1.32,.62,lime,x-.05,G+.25,z,4,{ry:PI/4});const y=G+.87;lathe([[.5,0],[.52,.08],[.44,.14],[.36,.3],[.3,.46],[.22,.62],[.2,.7],[.24,.78],[.17,.84],[.13,1.2],[.18,1.24],[.12,1.3],[.115,1.6],[.17,1.65],[.11,1.7],[.1,1.98],[.16,2.03],[.1,2.08],[.09,2.32],[.18,2.4],[.2,2.48],[.05,2.54]],m,x,y,z,20);
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4,c=Math.cos(a),s=Math.sin(a);{const L=[[.7,.1],[.6,.05],[.53,.14],[.5,.3],[.4,.42],[.29,.52],[.25,.68]];for(let k=0;k<6;k++)bar([x+c*L[k][0],y+L[k][1],z+s*L[k][0]],[x+c*L[k+1][0],y+L[k+1][1],z+s*L[k+1][0]],.065-.006*k,m,8);add(new THREE.TorusGeometry(.085,.04,6,14),m,x+c*.68,y+.13,z+s*.68,{ry:-a});far(70,()=>{for(let k=0;k<4;k++){const g=a+PI/4+(k-1.5)*.2;add(new THREE.SphereGeometry(.1,7,5),m,x+Math.cos(g)*.43,y+.2+.06*(k%2),z+Math.sin(g)*.43,{ry:-g,s:[.45,1.5,.8]});add(new THREE.SphereGeometry(.05,6,5),m,x+Math.cos(g)*.2,y+.74,z+Math.sin(g)*.2)}})}bar([x,y+2.36,z],[x+c*.28,y+2.52,z+s*.28],.03,m);add(new THREE.SphereGeometry(.165,14,10),globe,x+c*.29,y+2.68,z+s*.29)}cyl(.03,.04,.3,m,x,y+2.5,z,8);add(new THREE.SphereGeometry(.165,14,10),globe,x,y+2.95,z);solid(x-1.05,x+1.05,z-1.35,z+1.35,G-1,y+2.5)}
