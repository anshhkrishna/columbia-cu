// Lewisohn Hall (Arnold W. Brunner, 1905, built as the School of Mines): the School of General Studies.
// Rebuilt in place of the survey block: plan 17.6 x 44.4 m and heights from the city survey, fronts from photographs.
// Dark brick between long limestone quoin strips, eared window frames with keystones, a Greek-key band, a panelled attic with lion
// masks, modillion cornice, copper cresting. The door is in the middle of the court (east) side; an aedicule answers it on Broadway.
import {THREE,add,box,cyl,sphere,lathe,bar,solid,inst,cols,far,step,copper,bronze,iron,dark,globe,lamps,plain,addSolid} from '../kit.js';
import {glass,paper,sashM,PI,F1,F2,F3,bk,ls,lsS,pink,jm,brass,blk,cu,U1,CREST,arcPts,plate,letters,hip,round,hall} from './dodge-earl-kit.js';
export const drop=[/^Lewisohn Hall$/];
const X0=-107.3,X1=-89.7,Z0=-80.3,Z1=-35.9,CX=(X0+X1)/2,CZ=(Z0+Z1)/2,G=4.3;
export const slabs=[{x0:-89.8,x1:-87.4,z0:CZ-1.5,z1:CZ+1.5,y0:4.75},{x0:-87.4,x1:-86.5,z0:CZ-1.5,z1:CZ+1.5,y0:4.75,y1:G,ax:'x',steps:2}];
export default function build(){
 const Z1Z0=Z1-Z0,K=hall(23),{face,LS,JV,PN,DK}=K,rb=(e,ya,yb,m)=>box(X1-X0+2*e,yb-ya,Z1-Z0+2*e,m,CX,ya,CZ);
 rb(-.32,-3,24.4,glass);addSolid([[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1]],-4,30);
 const A0=5.3,F=20.55,F4=21.5,TP=24.2,Y1=[5.75,9.05],Y2=[11.35,14.35],Y3=[16.75,19.35],Y4=[21.8,23.75];
 // eared limestone frame: k 0 plain, 1 keystone, 2 cornice hood
 const frame=(f,u,hw,y0,y1,k)=>{for(const s of[-1,1]){f.pl(.36,y1-y0,.11,ls,u+s*(hw+.18),y0);f.pl(.16,.5,.11,ls,u+s*(hw+.44),y1-.14);f.pl(.14,.34,.11,ls,u+s*(hw+.43),y0)}f.pl(2*hw+.72,.36,.11,ls,u,y1);f.pl(2*hw+.2,.09,.18,ls,u,y1);
  f.pl(2*hw+1.2,.2,.24,ls,u,y0-.2);if(y0<6)f.pl(2*hw+.72,.27,.1,ls,u,A0-.02);far(F2,()=>{for(const s of[-1,1])f.b(.2,.26,.16,ls,u+s*(hw+.3),y0-.46,.08)});
  if(k===1){plate([[-.15,0],[.15,0],[.24,.62],[-.24,.62]],.24,lsS,...f.p(u,y1-.04,.12),{ry:f.ry})}
  if(k===2){f.pl(2*hw+.72,.34,.07,ls,u,y1+.36);f.pl(2*hw+1.05,.12,.26,ls,u,y1+.7);f.pl(2*hw+1.3,.14,.42,ls,u,y1+.82);far(F2,()=>{for(const s of[-1,1])f.b(.2,.5,.26,ls,u+s*(hw+.32),y1+.24,.13)})}};
 // toothed quoin strip: long and short blocks
 const quoin=(f,u,w,ya,yb,edge=0)=>{const n=Math.round((yb-ya)/.43),h=(yb-ya)/n;for(let i=0;i<n;i++){const W=w-(i%2?.44:0),d=edge&&i%2?edge*.22:0;f.I(Q,W,h-.035,.22,u+d,ya+i*h+.0175,.03)}f.pl(w-.46,yb-ya,.1,ls,u+(edge?edge*.22:0),ya)},Q=[];
 const key=(f,u,n=3)=>{for(let k=0;k<n;k++){const x=u+(k-(n-1)/2)*.62;for(const[w,h,a,c]of[[.5,.06,0,.42],[.06,.42,-.22,.03],[.34,.06,.05,.03],[.06,.26,.19,.03],[.2,.06,.1,.23]])f.I(LS,w,h,.05,x+a,20.63+c,.08)}};
 // limestone pier with a lion mask, in the attic
 const lion=(f,u)=>{f.pl(.86,TP-F4,.1,ls,u,F4);far(F2,()=>{f.b(.42,.3,.44,ls,u,TP-.42,.2);f.b(.3,1.1,.16,ls,u,TP-1.7,.14);f.b(.38,.12,.24,ls,u,TP-1.8,.14);add(new THREE.SphereGeometry(.2,10,8),ls,...f.p(u,TP-.72,.3),{ry:f.ry,s:[1,1.15,.9]});add(new THREE.SphereGeometry(.09,8,6),ls,...f.p(u,TP-.78,.48),{ry:f.ry})})};
 const panel=(f,u,w)=>{if(w<.3)return;const y0=F4+.42,h=TP-F4-.72;for(const s of[-1,1])f.pl(.1,h,.07,ls,u+s*(w/2-.05),y0);f.pl(w,.1,.07,ls,u,y0);f.pl(w,.1,.07,ls,u,y0+h-.1)};
 // storeys of ordinary bays: B=[{u, hood}]
 const bays=(f,h2,B,skip=[])=>{const O=[[],[],[],[]];for(const q of B){[[Y1,1],[Y2,q.hood?2:1],[Y3,1]].forEach(([y,k],i)=>{const hw=i===2?.62:.66;O[i].push({u:q.u,hw,y0:y[0],y1:y[1]});f.sash(q.u,hw,y[0],y[1]);frame(f,q.u,hw,y[0],y[1],k)});
    O[3].push({u:q.u,hw:.62,y0:Y4[0],y1:Y4[1]});f.sash(q.u,.62,Y4[0],Y4[1]);for(const s of[-1,1])f.pl(.24,TP-F4,.09,ls,q.u+s*.74,F4)}
  const X=skip;f.row(-h2,h2,A0,10.6,[...O[0],...X.map(x=>x[0]).filter(Boolean)]);
  f.row(-h2,h2,10.6,15.7,[...O[1],...X.map(x=>x[1]).filter(Boolean)]);f.row(-h2,h2,15.7,F,[...O[2],...X.map(x=>x[2]).filter(Boolean)]);f.row(-h2,h2,F4-.02,TP,[...O[3],...X.map(x=>x[3]).filter(Boolean)])};
 // ---- long fronts: 2 bays, strip, 2 bays, strip, centre, strip, 2 bays, strip, 2 bays
 const b=3.88,L1=[18.86,14.98],L2=[9.8,5.92],B=[...L1.map(u=>({u})),...L2.map(u=>({u,hood:1}))].flatMap(q=>[q,{...q,u:-q.u}]);
 for(const[f,E]of[[face(X1,CZ,PI/2),1],[face(X0,CZ,-PI/2),0]]){const h2=22.2;
  const ce=E?[{u:0,hw:1.05,y0:A0,y1:9.6},{u:0,hw:.72,y0:12.5,y1:14.9},{u:0,hw:.68,y0:16.6,y1:19.2}]:[{u:0,hw:.7,y0:6.2,y1:9},{u:0,hw:.8,y0:12,y1:15.7},{u:0,hw:.8,y0:15.7,y1:16.6,arch:1}];
  const at=[-.92,0,.92].map(u=>({u,hw:.36,y0:Y4[0],y1:Y4[1]}));bays(f,h2,B,[[ce[0],ce[1],ce[2],at[0]],[null,null,null,at[1]],[null,null,null,at[2]]]);
  for(const q of at)f.sash(q.u,q.hw,q.y0,q.y1);
  for(const s of[-1,1]){for(const[u,w,e]of[[21.48,1.44,s],[12.4,1.3,0],[3.25,1.3,0]]){quoin(f,s*u,w,A0,F,e?-s:0);key(f,s*u,e?2:2);lion(f,s*(e?21.75:u))}
   panel(f,s*20.4,1.5);panel(f,s*16.92,2);panel(f,s*13.35,.9);panel(f,s*11.35,.9);panel(f,s*7.86,2);panel(f,s*4.45,.8)}
  if(E){                                                       // window with a pediment and cartouche over the porch
   f.sash(0,.72,12.5,14.9);frame(f,0,.72,12.5,14.9,2);f.sash(0,.68,16.6,19.2);for(const s of[-1,1]){f.pl(.4,3.3,.2,lsS,s*1.0,16.2);f.pl(.52,.24,.28,ls,s*1.0,19.4);f.pl(.52,.4,.3,ls,s*1.0,15.9)}f.pl(2.9,.36,.2,ls,0,19.5);f.pl(3.2,.14,.42,ls,0,19.86);
   for(const s of[-1,1])plate([[0,0],[1.6*s,0],[.35*s,.75],[.35*s,.5]],.4,ls,...f.p(0,20,.22),{ry:f.ry});add(new THREE.SphereGeometry(.34,12,10),lsS,...f.p(0,20.35,.3),{ry:f.ry,s:[1,1.2,.45]});
   porch(f)}
  else{                                                        // the Broadway aedicule: a door-height window under a shelf, a tall round-headed window in a pilastered frame above
   f.sash(0,.7,6.2,9);frame(f,0,.7,6.2,9,0);for(const s of[-1,1]){f.pl(.5,3.9,.3,lsS,s*1.45,5.6);f.b(.4,.7,.6,ls,s*1.45,9.5,.3)}f.pl(3.8,.2,.75,ls,0,10.2);f.pl(4,.14,.9,ls,0,10.4);
   f.pl(2.6,1,.08,lsS,0,10.6);f.sash(0,.8,12,15.7);K.AR.push([...f.p(0,15.7,-.2),f.ry,.76,.76,1.4]);f.ring(0,15.7,.8,1.12,.14,lsS,7);for(const s of[-1,1]){f.pl(.32,3.7,.14,lsS,s*.96,12);f.pl(.46,5.1,.26,lsS,s*1.42,11.8);f.pl(.6,.3,.34,ls,s*1.42,16.9);f.pl(.6,.3,.34,ls,s*1.42,11.6)}
   f.pl(3.7,.4,.3,ls,0,17.2);f.pl(4,.16,.55,ls,0,17.6);for(const s of[-1,1])plate([...arcPts(2.1,s>0?.42:PI-.42,s>0?1.15:PI-1.15,8),...arcPts(1.82,s>0?1.15:PI-1.15,s>0?.42:PI-.42,8)],.5,ls,...f.p(0,16.9,.25),{ry:f.ry});
   add(new THREE.SphereGeometry(.5,12,10),lsS,...f.p(0,18.5,.25),{ry:f.ry,s:[1,1.35,.5]});sphere(.2,lsS,...f.p(0,19.3,.25))}}
 // ---- the two ends: four bays
 for(const f of[face(CX,Z0,PI),face(CX,Z1,0)]){const h2=8.8,U=[-5.55,-1.85,1.85,5.55];bays(f,h2,U.map(u=>({u})));for(const s of[-1,1]){quoin(f,s*8.08,1.44,A0,F,-s);key(f,s*8,2);lion(f,s*8.35);panel(f,s*7.05,1.1);panel(f,s*3.7,2)}panel(f,0,2)}
 // ---- base, Greek-key band, cornice with modillions, copper crest and roof
 // the base course stops either side of the door
 for(const[e,ya,yb]of[[.24,3,4.95],[.32,4.95,5.1],[.16,5.1,A0]]){box(X1-X0-.4+e,yb-ya,Z1-Z0+2*e,ls,(X0-e+X1-.4)/2,ya,CZ);for(const s of[-1,1])box(.5+e,yb-ya,Z1Z0/2+e-1.1,ls,X1-.5+(.5+e)/2,ya,CZ+s*(1.1+(Z1Z0/2+e-1.1)/2))}
 rb(.06,F,21.15,ls);rb(.2,21.15,21.28,ls);rb(.34,21.28,21.42,ls);rb(.12,21.42,F4,ls);
 rb(.1,TP,24.4,ls);rb(.2,24.4,24.5,ls);rb(.12,24.5,24.8,ls);rb(.8,24.8,25,ls);rb(.9,25,25.16,ls);rb(.95,25.16,25.3,copper);
 far(F3,()=>{const D=[],P=[];round(X0,X1,Z0,Z1,.42,.78,(x,z,ry)=>D.push([x,24.68,z,ry,.26,.26,.66]));inst(U1,ls,D);round(X0,X1,Z0,Z1,.94,.62,(x,z,ry)=>P.push([x,25.58,z,ry,.92,1.25+.25*(P.length%2),1.6]));inst(CREST,copper,P)});
 for(const s of[0,1])for(const[w,d,x,z]of[[X1-X0+1.96,.08,CX,s?Z1+.94:Z0-.94],[.08,Z1-Z0+1.96,s?X1+.94:X0-.94,CZ]])box(w,.34,d,copper,x,25.28,z);
 far(F3,()=>inst(U1,ls,Q));
 hip(X0-.92,X1+.92,Z0-.92,Z1+.92,25.4,4.4,cu);
 // four brick stacks with stone caps, the skylit gable over the entrance, hatches (aerial photo)
 for(const x of[-102.6,-94.5])for(const z of[-70.4,-46.5]){box(2.7,3.5,1.7,bk,x,26.4,z);box(2.82,.6,1.82,ls,x,29.1,z);box(3.1,.22,2.1,ls,x,29.9,z);for(const a of[-.6,.6])for(const c of[-.38,.38])box(.5,.05,.4,dark,x+a,30.12,z+c)}
 {const x=-92.6,z=CZ;box(3.8,2.2,3,cu,x,26.6,z);plate([[-1.8,0],[1.8,0],[0,1]],4.2,cu,x,28.8,z,{ry:PI/2});box(.08,1.5,2.2,glass,x+1.94,27,z);far(F1,()=>{for(const q of[-1,0,1])box(.1,1.6,.09,copper,x+1.97,26.95,z+q*1.05);box(.1,.09,2.2,copper,x+1.97,27.7,z)})}
 box(1.3,.5,1.3,cu,-101,28.4,-62.6);
 // ================= the porch =================
 function porch(f){const{p,b,ry}=f,W=1.75,H=2.35,cb=5.35,ct=10.05;
  for(const s of[-1,1]){b(1.05,cb-G+.6,1.05,ls,s*H,G-.6,W);b(1.16,.14,1.16,ls,s*H,cb-.14,W);b(1.1,ct-G,.75,lsS,s*H,G,.35);b(.9,cb-G+.3,1.3,ls,s*H,G-.3,.95);const a=p(s*H,0,W),c=p(s*H,0,0);solid(Math.min(a[0],c[0])-.2,Math.max(a[0],c[0])+.5,a[2]-.52,a[2]+.52,G-1,ct)}
  cols([-1,1].map(s=>{const q=p(s*H,0,W);return[q[0],q[2]]}),.36,ct-cb,lsS,cb,{side:1});
  b(5.7,.5,.8,lsS,0,ct,W);b(5.8,.08,.9,ls,0,ct+.46,W);b(5.7,.62,.76,lsS,0,ct+.52,W);for(const s of[-1,1])b(.8,1.14,W,lsS,s*2.45,ct,W/2);b(4.9,.1,W,lsS,0,ct+.5,W/2);
  b(5.9,.14,W+.5,ls,0,ct+1.14,(W+.5)/2);b(6.3,.2,W+.75,ls,0,ct+1.28,(W+.75)/2);b(6.5,.12,W+.86,ls,0,ct+1.48,(W+.86)/2);b(5.9,.34,W+.3,lsS,0,ct+1.6,(W+.3)/2);b(6.2,.08,W+.5,copper,0,ct+1.92,(W+.5)/2);
  far(F2,()=>{const D=[];for(let u=-2.8;u<2.81;u+=.24)D.push([...p(u,ct+1.2,W+.52),ry,.13,.14,.1]);inst(U1,ls,D);for(const s of[-1,1])PN.push([...p(s*2.42,ct+.83,W+.4),ry,.22,.22,.08],[...p(s*2.42,ct+.83,W+.42),ry,.1,.1,.1]);b(3.7,.05,.03,ls,0,ct+.58,W+.385);b(3.7,.05,.03,ls,0,ct+1.05,W+.385)});
  letters(['LEWISOHN'],2.7,.36,...p(0,ct+.83,W+.392),ry,130,{color:'#6d604c',sp:.14});
  for(const s of[-1,1]){b(.62,.6,.62,ls,s*2.5,ct+1.95,W);b(.74,.1,.74,ls,s*2.5,ct+2.55,W);add(new THREE.CylinderGeometry(.14,.2,.18,12),ls,...p(s*2.5,ct+2.73,W));sphere(.3,ls,...p(s*2.5,ct+3.08,W));sphere(.09,ls,...p(s*2.5,ct+3.42,W))}
  // inside: a stone door case with a segmental pediment and shield, a square light over it, dark glazed doors
  for(const s of[-1,1]){f.pl(1.25,ct-4.75,.08,lsS,s*1.7,4.75);f.pl(.34,3.6,.3,ls,s*1.24,4.75);f.pl(.44,.22,.4,ls,s*1.24,8.12)}
  f.pl(3,.16,.44,ls,0,8.34);plate([...arcPts(2.05,.78,PI-.78,16),...arcPts(1.84,PI-.78,.78,16)],.44,ls,...p(0,7.06,.2),{ry});plate([...arcPts(1.86,.78,PI-.78,16)],.14,lsS,...p(0,7.06,.08),{ry});add(new THREE.SphereGeometry(.24,10,8),ls,...p(0,8.72,.2),{ry,s:[1,1.2,.5]});
  f.pl(3.4,.5,.1,lsS,0,ct-.45);f.pl(2.5,.12,.14,ls,0,9.02);for(const s of[-1,1])f.pl(.16,.62,.14,ls,s*1.15,9.1);b(2.2,.5,.06,glass,0,9.12,.09);
  const w=-.1;for(const s of[-1,0,1])b(.12,2.75,.12,blk,s*1,4.75,w);b(2.1,.12,.14,blk,0,7.4,w);b(2.1,.12,.12,blk,0,8.2,w);for(const s of[-1,1]){b(.86,.3,.06,blk,s*.5,4.75,w);b(.86,.08,.06,blk,s*.5,5.8,w);b(.05,.4,.07,brass,s*.1,5.75,w+.08)}b(2.1,.2,.5,step,0,4.6,0);
  far(110,()=>b(1.1,.9,.05,paper,2.35,G+.25,W+.56));
  // two globe lamps on short posts at the foot of the steps
  for(const s of[-1,1]){const q=p(s*2,0,4.4);cyl(.1,.13,.3,iron,q[0],G,q[2],10);cyl(.045,.06,2.3,iron,q[0],G+.3,q[2],8);cyl(.1,.05,.12,iron,q[0],G+2.6,q[2],10);sphere(.2,globe,q[0],G+2.9,q[2]);solid(q[0]-.12,q[0]+.12,q[2]-.12,q[2]+.12,G-1,G+3)}}
 K.finish()}
