// The south-west of the upper campus. This file: Earl Hall (McKim, Mead & White, 1902), the lawns and walks between the halls, and the
// granite wall along Broadway with the doors of Miller Theatre. Dodge and Lewisohn are in dodge-earl-dodge.js and dodge-earl-lewisohn.js,
// shared tools in dodge-earl-kit.js. Plans and heights follow the city survey and the 2024 orthophoto, the rest follows photographs.
import {THREE,add,box,cyl,sphere,lathe,tube,bar,solid,inst,balus,fence,lamps,far,slabs as CORE,gran,step,smooth,copper,bronze,iron,dark,globe,alu,stone,plain,addSolid,terrain,groundAt,decal} from '../kit.js';
import {glass,paper,sashM,PI,F1,F2,F3,bk,ls,lsS,pink,grey,jm,brass,blk,cu,domeM,U1,DISC,PALM,SHELL,arcPts,plate,ext,letters,HB,hall,torch} from './dodge-earl-kit.js';
export const drop=[/^Earl Hall$/];
const G=4.3,FL=6.9,CZ=-97.75,CX=-76.2,XE=-58,XW=-89.3,XS=-108;   // FL: Earl's main floor. XS: the campus wall on Broadway
// The way in from Broadway at 117th Street rises through a gap in the wall. It can only be built if ground.js leaves the strip
// x -108..-95.2, z -112.5..-84.5 out of its upper-campus slab; until then the wall simply runs on.
const CUT=!CORE.some(s=>s.x0<=-100&&s.x1>=-100&&s.z0<=-99&&s.z1>=-99&&s.y0>4);
export const slabs=[{x0:-58.4,x1:-54.6,z0:CZ-6.2,z1:CZ+6.2,y0:FL},{x0:-54.6,x1:-49,z0:CZ-4.5,z1:CZ+4.5,y0:FL,y1:G,ax:'x',steps:17},
 ...(CUT?[{x0:XS,x1:-95.2,z0:-112.5,z1:-101.2,y0:1,y1:G,ax:'x'},{x0:XS,x1:-95.2,z0:-97.7,z1:-84.5,y0:1,y1:G,ax:'x'},{x0:XS,x1:-105.2,z0:-101.2,z1:-97.7,y0:-.4},{x0:-105.2,x1:-95.2,z0:-101.2,z1:-97.7,y0:-.4,y1:G,ax:'x',steps:28}]:[])];
export const places=[['Lewisohn Hall',-98,-58,26,'Arnold Brunner, 1905. It was built for the School of Mines; the School of General Studies is here now.'],['Miller Theatre',-111,-17,10,'The theatre under Dodge Hall. The door is on Broadway, just north of 116th Street.']];
export const stops=[['Earl Hall',-44.6,-97.7,1.57],['Dodge and Lewisohn court',-60,-54,2.2]];
export function paint(g,{R,poly,Gs,Br,Gn,Cn}){
 // lawns, beds and walks measured from the 2024 orthophoto
 R(Br,XS,-114,-44,-37);
 R(Gs,-89.8,-82.2,-78.3,-62.3);R(Gs,-89.8,-55,-78,-37.4);R(Gs,-75.9,-82,-45.4,-54.9);R(Gs,-75.9,-52.6,-45.4,-36.7);
 // concrete walks round Earl, and the one along the north edge
 R(Cn,-76.7,-84.8,-45.4,-82);R(Cn,-48.7,-114,-46.7,-82);R(Gs,-46.7,-111.7,-45.4,-85.2);R(Cn,-74,-114,-46.9,-112);R(Cn,-67.7,-91.4,-65.7,-84.6);R(Cn,-69.6,-91.2,-67.6,-89.2);R(Cn,-95.2,-105.6,-91,-90);
 R(Gs,-86.2,-89.2,-67.7,-84.8);R(Gs,-65.7,-91.4,-48.7,-84.8);R(Gs,-65.4,-111.8,-48.6,-104);R(Gs,-86,-111.6,-66.5,-106.5);R(Gn,-58.5,-104,-48.6,-91.5);
 // west of Earl, down to the Broadway wall
 R(Gs,XS,-112.5,-95.2,-101.4);R(Gs,XS,-97.5,-95.2,-84.5);R(Gn,XS,-101.4,-95.2,-97.5);
 // brick in front of Lewisohn's door, in granite bands, with a granite square in the middle
 R(Br,-89.7,-62.3,-77.8,-55);for(const x of[-83.9,-78.1])R(Gn,x,-62.3,x+.26,-55);R(Gn,-89.7,-62.3,-77.8,-62.05);R(Gn,-89.7,-55.25,-77.8,-55);R(Gn,-81.5,-59.4,-80.2,-57.6);
 R(Gn,-45.4,-55,-45.1,-36);R(Gn,-49,-36.9,-47.2,-36.2)}
export default function build(){earl();grounds();street()}

// ================= Earl Hall =================
function earl(){
 const K=hall(9),{face,LS,JV,DK}=K,HX=9,HZ=8.95,C=2.6;
 // cross-shaped plan: a body with cut corners and a short wing at each end; e metres outside the wall line
 const body=e=>{const k=C-.586*e;return[[-HX-e+k,-HZ-e],[HX+e-k,-HZ-e],[HX+e,-HZ-e+k],[HX+e,HZ+e-k],[HX+e-k,HZ+e],[-HX-e+k,HZ+e],[-HX-e,HZ+e-k],[-HX-e,-HZ-e+k]].map(p=>[CX+p[0],CZ+p[1]])};
 const wing=(e,ya,yb,m)=>{box(XE+2*e/2-CX,yb-ya,13.7+2*e,m,(XE+e+CX)/2,ya,CZ);box(CX-XW+e,yb-ya,13.7+2*e,m,(XW-e+CX)/2,ya,CZ)};
 const rb=(e,ya,yb,m)=>{ext(body(e),ya,yb,m);wing(e,ya,yb,m)};
 rb(-.32,G-1,18.2,glass);addSolid(body(0),G-2,26);solid(XW,CX,CZ-6.85,CZ+6.85,G-2,20);solid(CX,XE,CZ-6.85,CZ+6.85,G-2,20);
 // ---- fronts. F1 windows, blank tablets, F2 windows, all in sunk bays between flat brick piers
 const Y1=[7.75,10.75],Y2=[12.95,15.65];
 const front=(f,h2,B,o={})=>{const O=B.map(q=>({u:q.u,hw:q.hw||.64,y0:Y1[0],y1:Y1[1]})),P=B.filter(q=>!q.blind).map(q=>({u:q.u,hw:q.hw||.64,y0:Y2[0],y1:Y2[1]}));
  f.row(-h2,h2,7.1,11.8,[...O,...(o.door||[])]);f.row(-h2,h2,11.8,16.35,P);
  for(const q of B){const W=q.hw||.64;f.sash(q.u,W,...Y1);f.pl(2*W+.7,.46,.05,ls,q.u,Y1[1]);f.pl(2*W+.5,.16,.14,ls,q.u,Y1[0]-.16);f.pl(1.16,.66,.05,ls,q.u,11.62);if(!q.blind){f.sash(q.u,W,...Y2);f.pl(2*W+.6,.26,.12,ls,q.u,Y2[0]-.26)}else{f.pl(1.5,.22,.05,ls,q.u,12.7);f.pl(1.5,.22,.05,ls,q.u,15.6)}}
  for(const[u,w]of o.piers||[]){f.pl(w,16.35-7.1,.16,bk,u,7.1);f.pl(w-.3,16.35-7.1,.24,bk,u,7.1)}
  // granite basement with small dark windows
  f.row(-h2,h2,G-1,6.75,o.base||[],grey);for(const q of o.base||[]){for(let k=-2;k<=2;k++)f.I(DK,.03,q.y1-q.y0,.03,q.u+k*q.hw*.4,q.y0,-.1)}
  for(const y of[5.1,5.9]){let c=-h2;for(const q of[...(o.base||[])].sort((i,j)=>i.u-j.u)){f.I(JV,q.u-q.hw-c,.014,.02,(c+q.u-q.hw)/2,y,-.003);c=q.u+q.hw}f.I(JV,h2-c,.014,.02,(c+h2)/2,y,-.003)}};
 const bw=(u,hw=.42)=>({u,hw,y0:5,y1:6.2});
 for(const s of[-1,1]){const ry=s>0?0:PI;                       // s=1 the south side
  front(face((XE+CX+HX)/2,CZ+s*6.85,ry),(XE-CX-HX)/2,[{u:-2.1},{u:2.1}],{piers:[[-4.05,1],[0,1.2],[4.05,1]],base:[bw(-2.1),bw(2.1)]});
  front(face((XW+CX-HX)/2,CZ+s*6.85,ry),(CX-HX-XW)/2,[{u:0}],{piers:[[-1.65,.7],[1.65,.7]],base:[bw(0)]});
  front(face(CX,CZ+s*HZ,ry),HX-C,[{u:-3.9},{u:0},{u:3.9}],{piers:[[-5.85,1],[-1.95,1.2],[1.95,1.2],[5.85,1]],base:[bw(-3.9),bw(0),bw(3.9)]});
  for(const e of[-1,1])front(face(CX+e*(HX-C/2),CZ+s*(HZ-C/2),s>0?e*PI/4:PI-e*PI/4),C*.7071,[{u:0,blind:1}],{piers:[[-1.56,.5],[1.56,.5]],base:[bw(0)]});}
 // the west end, closed; the east end behind the columns
 const fw=face(XW,CZ,-PI/2),fe=face(XE,CZ,PI/2);
 front(fw,6.85,[{u:-4},{u:0},{u:4}],{piers:[[-6.2,1.2],[-2,1.2],[2,1.2],[6.2,1.2]],base:[bw(-4),bw(0),bw(4)]});
 front(fe,6.85,[{u:-3.47},{u:3.47}],{piers:[[-6.2,1.3],[-1.74,.7],[1.74,.7],[-5.1,.5],[5.1,.5],[6.2,1.3]],door:[{u:0,hw:1.05,y0:7.1,y1:11.1}]});
 {const f=fe,{p,b,ry}=f;f.row(-.7,.7,Y2[0],Y2[1],[]);f.pl(1.5,3,.06,glass,0,12.95);for(const s of[-1,1])f.pl(.1,2.75,.1,sashM,s*.68,12.95);f.pl(1.4,.1,.1,sashM,0,15.6);f.pl(1.4,.08,.11,sashM,0,14.3);
  // door case, crest and the inscription over it
  for(const s of[-1,1]){f.pl(.36,10.75-FL,.2,lsS,s*1.2,FL);f.pl(.14,10.75-FL+.3,.28,ls,s*1.42,FL)}f.pl(2.96,.34,.2,lsS,0,10.72);f.pl(3.1,.14,.34,ls,0,11.06);f.pl(2.86,.34,.1,lsS,0,11.2);f.pl(2.86,1.16,.14,lsS,0,11.54);f.pl(3.04,.26,.26,ls,0,12.7);
  letters(['ERECTED FOR THE STUDENTS','THAT RELIGION AND LEARNING','MAY GO HAND IN HAND AND','CHARACTER GROW WITH KNOWLEDGE'],2.62,1.02,...p(0,12.12,.16),ry,60,{color:'#4c4234',sp:.05});
  far(F1,()=>{inst(PALM,ls,[[...p(0,11.2,.14),ry,.75,.7,1.4]]);for(const s of[-1,1])for(const[u,r]of[[.34,.1],[.62,.08],[.95,.1]])add(new THREE.TorusGeometry(r,.024,4,14),ls,...p(s*u,11.33,.14),{ry})});
  const w=-.14;for(const s of[-1,1])b(.09,3.75,.12,blk,s*.98,FL,w);b(2,.09,.12,blk,0,10.6,w);b(2,.09,.12,blk,0,9.5,w);b(1.8,.95,.03,paper,0,9.6,w);for(const s of[-1,1]){for(const d of[-.42,.42])b(.09,2.5,.07,blk,s*.48+d,FL+.05,w);b(.9,.28,.07,blk,s*.48,FL+.02,w);b(.05,.5,.07,brass,s*.1,FL+.95,w+.09)}b(2.1,.24,.4,step,0,FL-.02,-.05)}
 // the re-entrant corners between the wings and the cut corners of the body
 for(const s of[-1,1])for(const e of[-1,1]){box(.66,9.7,.42,bk,CX+e*(HX-.2),6.7,CZ+s*6.62);box(.66,3.6,.42,grey,CX+e*(HX-.2),G-1,CZ+s*6.62)}
 // ---- water table, architrave, brick frieze, cornice round everything
 rb(.1,6.75,7.0,grey);rb(.05,7,7.12,ls);
 rb(.1,16.35,16.95,ls);rb(.18,16.95,17.15,ls);rb(.04,17.15,18.02,bk);rb(.14,18,18.12,ls);rb(.5,18.12,18.3,ls);rb(.62,18.3,18.44,ls);rb(.66,18.44,18.52,copper);
 far(F2,()=>{for(const s of[-1,1]){const D=[];for(let x=XW;x<XE;x+=.62)if(Math.abs(x-CX)>HX)D.push([x,18.06,CZ+s*7.12,0,.36,.12,.3]);for(let x=CX-HX+C;x<CX+HX-C;x+=.62)D.push([x,18.06,CZ+s*9.22,0,.36,.12,.3]);inst(U1,ls,D)}});
 // low gables on the north and south faces, standing-seam roofs on the wings
 for(const s of[-1,1]){plate([[-7,0],[7,0],[0,1.9]],.7,ls,CX,18.5,CZ+s*(HZ+.15));plate([[-5.6,.24],[5.6,.24],[0,1.5]],.74,bk,CX,18.5,CZ+s*(HZ+.16))}
 for(const[a,e]of[[XE+.5,CX+HX-1.4],[XW-.5,CX-HX+1.4]])plate([[-7.35,0],[7.35,0],[0,2.45]],Math.abs(a-e),cu,(a+e)/2,18.5,CZ,{ry:PI/2});
 plate([[-7.4,0],[7.4,0],[0,2.7]],.3,ls,XW-.4,18.5,CZ,{ry:PI/2});plate([[-6.1,.24],[6.1,.24],[0,2.3]],.36,bk,XW-.42,18.5,CZ,{ry:PI/2});
 box(2.4,1,1.7,cu,-63.9,20,CZ-.9);box(1.7,.05,1.2,dark,-63.9,21,CZ-.9);
 // ---- the attic block, drum, saucer dome and lantern
 ext(body(-.55),18.4,22.45,bk);for(const[e,ya,yb,m]of[[-.5,18.5,18.95,ls],[-.48,20.35,20.5,ls],[-.45,22.2,22.45,ls],[-.3,22.45,22.6,ls],[.05,22.6,22.85,ls],[.2,22.85,23.0,ls],[.24,23,23.1,copper]])ext(body(e),ya,yb,m);
 const D=(r0,r1,ya,yb,m,s=80)=>add(new THREE.CylinderGeometry(r1,r0,yb-ya,s),m,CX,(ya+yb)/2,CZ),DR=7.55;
 D(8.1,8.1,23,23.3,ls);D(7.8,7.8,23.3,23.6,ls);D(DR,DR,23.6,25.75,bk);D(7.8,7.8,25.75,26.05,ls);D(7.72,7.72,26.05,26.3,ls);D(8.05,8.35,26.3,26.55,ls);D(8.42,8.42,26.55,26.72,ls);D(8.46,8.46,26.72,26.8,copper);
 {const oc=[],ro=[],pi=[],di=[],n=24;for(let i=0;i<n;i++){const a=(i+.5)/n*2*PI,ry=PI/2-a,at=r=>[CX+Math.cos(a)*r,24.7,CZ+Math.sin(a)*r];if(i%2)oc.push([...at(DR+.03),ry]),di.push([...at(DR+.02),ry,.46,.46,.1]);else ro.push([...at(DR+.03),ry,.66,.66,.12]);const c=i/n*2*PI;pi.push([CX+Math.cos(c)*(DR+.03),24.68,CZ+Math.sin(c)*(DR+.03),PI/2-c,.44,2.15,.16])}
  inst(U1,bk,pi);far(F3,()=>{inst(new THREE.TorusGeometry(.62,.15,6,26),ls,oc);inst(DISC,dark,di);inst(DISC,ls,ro)})}
 for(let i=0;i<4;i++)D(8.0-i*.33,7.95-i*.33,26.78+i*.27,27.06+i*.27,domeM);                            // stepped rings at the foot of the dome
 {const R=7.95,y0=31.75-R,P=[];for(let i=0;i<=22;i++){const a=i/22*1.09;P.push([Math.sin(1.09-a)*R,y0+Math.cos(1.09-a)*R])}lathe(P,domeM,CX,0,CZ,72);
  far(F3,()=>{for(const a of[.32,.62,.88])add(new THREE.TorusGeometry(Math.sin(a)*R+.01,.05,4,64).rotateX(PI/2),domeM,CX,y0+Math.cos(a)*R,CZ);for(let i=0;i<12;i++){const c=i/12*2*PI,L=[];for(let k=0;k<=6;k++){const a=.2+k*.144;L.push([CX+Math.cos(c)*Math.sin(a)*R,y0+Math.cos(a)*R+.015,CZ+Math.sin(c)*Math.sin(a)*R])}tube(L,.045,domeM,4)}})}
 lathe([[1.75,31.1],[1.75,31.65],[1.5,31.8],[1.5,32.15],[1.2,32.25],[1.12,32.4],[1.12,34.75],[1.3,34.85],[1.3,35.05],[1.62,35.2],[1.62,35.38],[1.2,35.5],[.95,35.9],[.55,36.25],[.3,36.4],[.24,36.55],[.36,36.62],[.3,36.75],[.14,36.85],[.14,36.98],[.3,37.1],[.34,37.25],[.27,37.42],[.0,37.52]],copper,CX,0,CZ,32);
 {const L=[],V=[];for(let i=0;i<8;i++){const a=(i+.5)/8*2*PI;V.push([CX+Math.cos(a)*1.1,33.6,CZ+Math.sin(a)*1.1,PI/2-a,.42,1.8,.12]);const c=i/8*2*PI;L.push([CX+Math.cos(c)*1.16,33.55,CZ+Math.sin(c)*1.16,PI/2-c,.26,2.3,.24])}inst(U1,dark,V);inst(U1,copper,L)}
 // ---- the portico: four plain-fluted columns with broad caps, blank triglyph blocks, brick tympanum, palmettes at the three corners
 {const r=.57,H=16.2-FL,X=-56.75,Zs=[-5.2,-1.73,1.73,5.2].map(z=>CZ+z),bx=(w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z);
  const sh=(()=>{const seg=80,rows=8,P=[],I=[];for(let j=0;j<=rows;j++){const t=j/rows,q=r*(1-.16*Math.pow(t,1.5));for(let i=0;i<=seg;i++){const a=i/seg*2*PI,k=q*(1-.05*Math.abs(Math.sin(a*10)));P.push(Math.cos(a)*k,t*(H-.62),Math.sin(a)*k)}}for(let j=0;j<rows;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i;I.push(a,a+seg+1,a+1,a+1,a+seg+1,a+seg+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})();
  inst(sh,lsS,Zs.map(z=>[X,FL,z]));inst(new THREE.LatheGeometry([[.48,0],[.5,.05],[.48,.09],[.52,.14],[.68,.3],[.7,.36],[.001,.36]].map(p=>new THREE.Vector2(...p)),36),lsS,Zs.map(z=>[X,16.2-.62,z]));inst(U1,lsS,Zs.map(z=>[X,16.2-.13,z,0,1.46,.26,1.46]));
  Zs.forEach(z=>solid(X-r,X+r,z-r,z+r,FL-1,17));
  bx(1.5,.95,11.65,lsS,X-.15,16.2,CZ);bx(1.62,.12,11.8,ls,X-.15,17.1,CZ);bx(1.46,.85,11.62,lsS,X-.15,17.2,CZ);for(const s of[-1,1])bx(1.2,1.8,.9,lsS,-57.8,16.2,CZ+s*5.35);bx(1.4,.1,10.6,lsS,-57.6,16.75,CZ);
  bx(2.3,.14,12.3,ls,X-.35,18.02,CZ);bx(2.7,.2,12.9,ls,X-.3,18.14,CZ);bx(2.9,.12,13.1,ls,X-.3,18.34,CZ);
  far(F2,()=>{const T=[],Q=[];for(let i=0;i<9;i++){const z=CZ-5.2+i*1.3;if(i===4)continue;for(const d of[-.17,0,.17])T.push([X+.62,17.62,z+d,0,.05,.78,.12]);for(let k=0;k<6;k++)Q.push([X+.68,17.03,z-.25+k*.1,0,.05,.1,.06])}inst(U1,ls,T);inst(U1,ls,Q)});
  letters(['EARL HALL'],2.5,.5,X+.592,17.62,CZ,PI/2,150,{color:'#5d5040',sp:.12});
  // pediment: brick field, raking cornice, blocking behind
  const w=6.55,h=2.55;plate([[-w,0],[w,0],[0,h]],1.6,bk,X-.4,18.46,CZ,{ry:PI/2});for(const s of[-1,1]){const a=Math.atan2(h,w),L=Math.hypot(w,h)+.1;for(const[th,dp,o]of[[.3,2.4,.02],[.13,2.7,.3]])add(U1,ls,X-.32,18.46+h/2+o+.1,CZ+s*w/2,{s:[dp,th,L],rx:s*a});add(U1,cu,X-.55,18.46+h/2+.51,CZ+s*w/2,{s:[2.4,.06,L],rx:s*a})}
  plate([[-w-.1,0],[w+.1,0],[0,h+.1]],2.6,cu,X-2.4,18.4,CZ,{ry:PI/2});
  const crest=(z,y,s)=>{inst(SHELL,ls,[[X+.6,y-.06,z,PI/2,1.9*s,2.0*s,3]]);for(const q of[-1,1])add(new THREE.TorusGeometry(.2*s,.075*s,6,14),ls,X+.6,y+.2*s,z+q*.52*s,{ry:PI/2});box(.4,.22,1.5*s,ls,X+.6,y-.12,z)};crest(CZ,18.46+h+.42,1.05);for(const s of[-1,1])crest(CZ+s*(w-.35),18.7,.55)}
 // ---- the granite stair: stepped cheek blocks, two five-globe standards, four bronze rails
 for(const s of[-1,1]){const z=CZ+s*5.35;for(const[x0,x1,y]of[[-58,-54.1,FL],[-54.1,-51.4,5.95],[-51.4,-48.7,4.95]]){box(x1-x0,y-G+.6,1.7,grey,(x0+x1)/2,G-.6,z);box(x1-x0+.1,.16,1.84,grey,(x0+x1)/2,y-.02,z);solid(x0,x1,z-.86,z+.86,G-1,y+.12)}
  {const x=-55.1,y=FL+.14;box(1.1,.2,1.1,grey,x,y,z);lathe([[.5,0],[.5,.12],[.36,.22],[.3,.3],[.36,.42],[.38,.62],[.27,.85],[.2,.95],[.33,1.02],[.33,1.1],[.19,1.16],[.17,1.3],[.15,2.4],[.24,2.48],[.24,2.58],[.1,2.66],[.08,2.95],[.001,2.96]],dkIron,x,y+.2,z,16);
   for(const[a,b]of[[.3,0],[-.3,0],[0,.3],[0,-.3]]){sphere(.15,globe,x+a,y+3.08,z+b);bar([x,y+2.85,z],[x+a,y+2.92,z+b],.03,dkIron,5)}sphere(.17,globe,x,y+3.36,z);solid(x-.4,x+.4,z-.4,z+.4,y-1,y+3.4)}}
 far(F1,()=>{for(const z of[-4.2,-1.45,1.45,4.2].map(q=>CZ+q)){bar([-55.1,FL+.9,z],[-54.6,FL+.9,z],.022,railM,6);bar([-54.6,FL+.9,z],[-49,G+.9,z],.022,railM,6);for(let i=0;i<=4;i++){const x=-54.6+i*1.4,y=FL+(G-FL)*i/4;bar([x,y,z],[x,y+.9,z],.018,railM,6)}bar([-55.1,FL,z],[-55.1,FL+.9,z],.018,railM,6)}});
 K.finish();
 // the pair of Japanese stone lanterns in the beds either side of the stair
 const hex=(P,x,y,z)=>{const g=new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(...p)),6).toNonIndexed();g.computeVertexNormals();return add(g,stoneL,x,y,z)};
 for(const s of[-1,1]){const x=-54.4,z=CZ+s*8.2;hex([[.62,0],[.62,.16],[.46,.24],[.3,.34],[.27,.74],[.36,.86],[.58,.98],[.62,1.2],[.001,1.2]],x,G,z);
  hex([[.4,0],[.4,.82],[.001,.82]],x,G+1.2,z);for(let i=0;i<6;i++){const a=(i+.5)*PI/3,n=[Math.sin(a),Math.cos(a)];box(.24,.52,.03,i%2?dark:stoneL,x+n[0]*.35,G+1.34,z+n[1]*.35,{ry:a});const c=i*PI/3;add(new THREE.TorusGeometry(.1,.06,6,12),stoneL,x+Math.sin(c)*.76,G+2.2,z+Math.cos(c)*.76,{ry:c+PI/2})}   // curled corners on the roof
  hex([[.001,2.0],[.6,2.0],[.84,2.08],[.86,2.18],[.62,2.3],[.36,2.48],[.24,2.52],[.001,2.52]],x,G,z);lathe([[.2,2.5],[.3,2.56],[.3,2.62],[.2,2.68],[.27,2.76],[.27,2.88],[.16,3.0],[.05,3.2],[.001,3.21]],stoneL,x,G,z,12);solid(x-.5,x+.5,z-.5,z+.5,G-1,G+3)}}
const railM=plain('#4a4238',.5,.4);
const dkIron=stone(3,'#23282a',{k:.4,bump:.15,rough:.42,metal:.5}),stoneL=stone(5,'#aaa89c',{scale:.3,k:.5,bump:.3});

// ================= lawns, hedges, planting =================
const HL=[];
function grounds(){
 let sd=3;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const hg=(x0,z0,x1,z1,h=.8)=>{add(HB(x1-x0,h,z1-z0,x0),yew,(x0+x1)/2,G+h/2-.02,(z0+z1)/2);solid(x0,x1,z0,z1,G-1,G+h);HL.push([x0,z0,x1,z1,h])};
 // clipped hedges just inside the lawn edges, open where the photo shows a way through
 for(const[a,b,c,d,h]of[[-75.8,-81.9,-74.7,-55.2],[-75.8,-52.4,-74.7,-37],[-73.8,-81.9,-46.6,-80.8],[-73.8,-37.8,-46.6,-36.8],[-46.6,-52.4,-45.5,-37],[-46.6,-81.9,-45.5,-68],[-87.6,-63.6,-79.4,-62.5,.65],[-87.6,-54.8,-79.4,-53.7,.65],[-79.5,-82,-78.5,-63.7],[-79.5,-53.5,-78.5,-38.4],
  [-65.4,-86,-49.9,-85],[-49.9,-91.2,-48.9,-85],[-65.2,-111.6,-49.8,-110.6],[-49.7,-111.6,-48.7,-104.6]])hg(a,b,c,d,h||.8);
 // shrubs in the beds round Earl and along the hall fronts: squashed, lumpy balls
 const SG=[0,1,2].map(k=>{const g=new THREE.SphereGeometry(1,14,9),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+.07*Math.sin(x*4+k*2)*Math.sin(y*5+k)+.05*Math.sin(z*5+x*3+k)+.03*Math.sin(x*11+z*9+y*10);p.setXYZ(i,x*n,Math.max(-.35,y*n),z*n)}g.computeVertexNormals();return g}),B=[[],[],[]],bush=(x,z,r,h)=>B[Math.floor(rnd()*3)].push([x,groundAt(x,z).h+h*.33,z,rnd()*6,r,h*.72,r*(.85+rnd()*.3)]);
 for(const s of[-1,1]){const z=q=>CZ+s*q;for(const[x,q,r,h]of[[-52.6,7.6,1.3,1.3],[-50.8,7.7,.95,1.0],[-57.3,8.2,.9,1.2],[-59.6,8.6,1.2,1.6],[-62.3,8.5,1.1,1.3],[-64.4,8.4,.9,1.5]])bush(x,z(q),r,h);
  for(let x=-84;x<-68;x+=2.3)bush(x+rnd()*.6,z(10.1),.75+rnd()*.3,1+rnd()*.5)}
 for(let z=-78.6;z<-38;z+=2.1)if(Math.abs(z+58.1)>4.4)bush(-88.75+rnd()*.3,z,.62+rnd()*.3,.8+rnd()*.6);
 for(let x=-88;x<-81.5;x+=1.7)bush(x,-38.3,.7,.9);for(const x of[-71,-68.6,-66,-60.5,-58])bush(x,-38.6,.75,.9);
 B.forEach((L,k)=>L.length&&inst(SG[k],shrub[k%2],L));
 leaves(B.flat())
 // campus lamps: either side of Dodge's steps, at the corners of the lawns, by the walk to Earl's basement door
 lamps([[-81.7,-36.3],[-70.4,-36.3],[-78.3,-64],[-78.3,-52.8],[-66.7,-82.4],[-47.1,-82.3],[-94.6,-102],[-90.6,-83.4]]);
 // bicycles at the racks on the brick south-west of Earl
 far(150,()=>{const W=[],T=[],wg=new THREE.TorusGeometry(.33,.022,5,18);for(let i=0;i<7;i++){const z=-91.4+i*1.1;for(const d of[-.35,.35])bar([-89+d,G,z],[-89+d,G+.82,z],.024,alu,6);bar([-89.35,G+.82,z],[-88.65,G+.82,z],.024,alu,6);if(i%3===1)continue;const q=z+.22,m=bikeM[i%3],x=-89+(rnd()-.5)*.3;for(const d of[-.52,.52])W.push([x+d,G+.34,q]);
   const P=(a,b)=>[x+a,G+b,q];for(const[a,b]of[[P(-.52,.34),P(-.14,.8)],[P(-.52,.34),P(0,.3)],[P(0,.3),P(-.16,.92)],[P(0,.3),P(.36,.82)],[P(-.14,.8),P(.36,.82)],[P(.52,.34),P(.34,.98)]])bar(a,b,.018,m,5);box(.24,.05,.12,dark,x-.16,G+.92,q);bar([x+.34,G+.98,q-.24],[x+.34,G+.98,q+.24],.014,dark,5)}inst(wg,dark,W)});solid(-89.9,-88.1,-91.7,-84.5,G-1,G+.7);
 // wire-basket bins
 far(200,()=>{for(const[x,z]of[[-79,-61.4],[-46.3,-54.2],[-68.6,-33.9]]){const y=groundAt(x,z).h;lathe([[.001,0],[.25,0],[.28,.06],[.28,.8],[.31,.85],[.26,.92],[.001,.96]],dkIron,x,y,z,14);solid(x-.28,x+.28,z-.28,z+.28,y-1,y+1)}});
 // black steel tables on Dodge's terrace, as in the photograph
 far(F2,()=>{for(const[x,z]of[[-66,-32.2],[-61,-32.6],[-56,-32],[-92.5,-32.4],[-97,-31.8]]){const y=groundAt(x,z).h;cyl(.55,.55,.04,iron,x,y+.74,z,18);cyl(.045,.045,.74,iron,x,y,z,8);cyl(.28,.3,.03,iron,x,y,z,12);for(let k=0;k<4;k++){const a=k*PI/2+PI/4,bx=x+Math.cos(a)*.95,bz=z+Math.sin(a)*.95;box(.85,.04,.28,iron,bx,y+.44,bz,{ry:-a+PI/2});bar([x+Math.cos(a)*.26,y+.2,z+Math.sin(a)*.26],[bx,y+.44,bz],.022,iron,5);bar([bx,y+.44,bz],[bx,y,bz],.022,iron,5)}solid(x-.55,x+.55,z-.55,z+.55,y-1,y+.8)}})}
// loose leaf sprays over the hedges and shrubs, so their outline is ragged close to; dropped beyond 60 m
function leaves(B){let sd=77;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,spr=k=>{const P=[];for(let i=0;i<5;i++){const a=i/5*6.28+k,t=.25+.5*((i*3+k)%5)/5,L=.1+.03*(i%3),d=[Math.cos(a)*Math.cos(t),Math.sin(t),Math.sin(a)*Math.cos(t)],s=[-Math.sin(a)*.03,0,Math.cos(a)*.03],m=d.map(v=>v*L*.55),e=d.map(v=>v*L);P.push(0,0,0,m[0]+s[0],m[1],m[2]+s[2],e[0],e[1]-.015,e[2],0,0,0,e[0],e[1]-.02,e[2],m[0]-s[0],m[1],m[2]-s[2])}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((v,i)=>i%3===1?.9:P[i]*4),3));return g},S=[spr(0),spr(2)];
 far(65,()=>{for(const[x0,z0,x1,z1,h]of HL){const w=x1-x0,d=z1-z0,n=Math.round((w*d+Math.max(w,d)*2*h)*7),L=[];for(let i=0;i<n;i++){const top=rnd()<.5,long=w>d,s=rnd()<.5?0:1,y=top?h-.05:.12+rnd()*(h-.2),e=.04;L.push([top||long?x0+rnd()*w:s?x1-e:x0+e,G+y,top||!long?z0+rnd()*d:s?z1-e:z0+e,rnd()*6.3,.8+rnd()*.6,.7+rnd()*.8,.8+rnd()*.6])}inst(S[HL.length%2],yew,L)}
  const L=[[],[]];B.forEach(([x,y,z,,r,h,rz],i)=>{const n=Math.round(38*r);for(let k=0;k<n;k++){const a=rnd()*6.3,t=rnd()*1.5,c=Math.cos(t)*.97;L[i%2].push([x+Math.cos(a)*c*r,y+Math.sin(t)*h*.97,z+Math.sin(a)*c*rz,rnd()*6.3,1+rnd()*.8,1+rnd()*.8,1+rnd()*.8])}});L.forEach((q,i)=>q.length&&inst(S[i],shrub[i],q))})}
const yew=stone(7,'#3f4e24',{scale:.9,k:.9,bump:1.2}),shrub=[stone(7,'#46552a',{scale:.9,k:.9,bump:1.2}),stone(7,'#59682c',{scale:.9,k:.9,bump:1.2})],bikeM=[plain('#1e2a3c',.5,.4),plain('#5a1c1c',.5,.4),plain('#2c3a2e',.5,.4)];

// ================= the wall along Broadway =================
function street(){
 const f=hall(3).face(-108.55,-60,-PI/2),{p,b,ry}=f,u=z=>z+60,JV=[],IR=[],T0=.52;   // u runs south
 const y0=-3.2,yT=3.45,yg=z=>terrain(-109.6,z);
 // granite ashlar: a skin half a metre thick, so the doors and windows have real depth. O: openings in z
 const wall=(za,zb,O)=>{f.row(u(za),u(zb),y0,yT,O.map(q=>({u:u(q.z),hw:q.hw,y0:q.y0,y1:q.y1,arch:q.arch})),pink,T0);const len=zb-za;
  for(let y=-1.2,r=0;y<yT;y+=.86,r++){let a=za;for(const q of O.filter(q=>y>q.y0&&y<q.y1+(q.arch?q.hw:0)).sort((s,t)=>s.z-t.z)){f.I(JV,q.z-q.hw-a,.022,.02,u((a+q.z-q.hw)/2),y,.0);a=q.z+q.hw}f.I(JV,zb-a,.022,.02,u((a+zb)/2),y,.0);
   for(let z=za+(r%2?1:2);z<zb-.3;z+=2)if(!O.some(q=>Math.abs(z-q.z)<q.hw+.1&&y+.86>q.y0&&y<q.y1+(q.arch?q.hw:0)))f.I(JV,.022,.84,.02,u(z),y+.01,.0)}};
 const grille=q=>{b(2*q.hw,q.y1-q.y0,.03,glass,u(q.z),q.y0,-.45);b(2*q.hw+.02,.12,T0,pink,u(q.z),q.y0-.1,-T0/2+.02);for(let k=-4;k<=4;k++)f.I(IR,.028,q.y1-q.y0,.028,u(q.z)+k*q.hw/4.5,q.y0,-.07);for(let y=q.y0+.2;y<q.y1;y+=.24)f.I(IR,2*q.hw,.028,.028,u(q.z),y,-.07)};
 const door=(q,name)=>{const g=yg(q.z),h=q.y1;b(2*q.hw,h+q.hw-g,.04,glass,u(q.z),g,-.46);for(const s of[-1,0,1])b(.12,2.6,.1,blk,u(q.z)+s*(q.hw-.06),g,-.38);b(2*q.hw,.12,.1,blk,u(q.z),g+2.55,-.38);for(const s of[-1,1]){b(q.hw-.1,.32,.07,blk,u(q.z)+s*q.hw/2,g,-.38);b(q.hw-.1,.1,.07,blk,u(q.z)+s*q.hw/2,g+1.05,-.38);b(.05,.4,.08,brass,u(q.z)+s*.1,g+.95,-.32)}
  b(2*q.hw+.1,.16,.6,step,u(q.z),g-.1,-.2);f.ring(u(q.z),q.y1,q.hw,q.hw+.05,.03,pink,1);if(name){b(2*q.hw,.42,.1,blk,u(q.z),g+2.72,-.16);letters([name],1.75,.26,...p(u(q.z),g+2.93,-.1),ry,120,{color:'#d8c48a',weight:600,far:140})}};
 // Dodge: a grilled window, the Miller Theatre door, a second window. Between the halls: two arched doors. Lewisohn: a row of small windows
 const D1={z:-17.2,hw:.98,y0:-3.2,y1:1.55,arch:1},wd=(z,hw=.72,a=.55,c=2.65)=>({z,hw,y0:a,y1:c}),WD=[wd(-13.75,.85,.3)],LK=[{z:-29.4,hw:.95,y0:-3.2,y1:1.6,arch:1},{z:-33,hw:.95,y0:-3.2,y1:1.6,arch:1}],WL=[-39.2,-43.1,-48.3,-52.2,-58.1,-64,-67.9,-73.1,-77].map(z=>wd(z,.6,.95,2.65));
 wall(-25.9,-8.55,[D1,...WD]);wall(-36,-25.9,LK);wall(-80.6,-36,WL);[...WD,...WL].forEach(grille);door(D1,'MILLER THEATRE');LK.forEach(q=>door(q));
 // the wall north of Lewisohn: plain, with an iron fence on it. Where the ground is cut down for the 117th Street entrance it is a low retaining wall
 const top=CUT?1.15:G+.05,gap=CUT?[[-114,-101.5],[-97.4,-80.6]]:[[-114,-80.6]];for(const[a,c]of gap){b(c-a,top-y0,.5,pink,u((a+c)/2),y0,-.27);b(c-a,.2,.66,ls,u((a+c)/2),top,-.27);for(let y=-.34;y<top-.2;y+=.86)f.I(JV,c-a,.022,.02,u((a+c)/2),y,-.02);fence([[-108.3,a],[-108.3,c]],{y:top+.2,h:CUT?1.9:1.35})}
 if(CUT)for(const z of[-101.75,-97.15]){box(.9,4,.9,pink,-108.3,-1.2,z);box(1.1,.24,1.1,ls,-108.3,2.8,z);sphere(.34,ls,-108.3,3.36,z);solid(-108.8,-107.8,z-.5,z+.5,-2,4);far(F1,()=>{const s=z<-99?1:-1;bar([-105.2,.5,z+s*.7],[-95.2,G+.9,z+s*.7],.022,iron,6);for(let i=0;i<=8;i++){const x=-105.2+i*1.25,y=-.4+4.7*i/8;bar([x,y,z+s*.7],[x,y+.9,z+s*.7],.018,iron,5)}})}
 solid(-108.6,-108,-114,CUT?-101.5:-80,-3,G+1.5);solid(-108.6,-108,CUT?-97.4:-80.5,-8.55,-3,G);
 // roll moulding and weathered ledge under both halls; plain coping and a balustrade across the gap between them
 for(const[a,c]of[[-80.6,-36],[-25.9,-8.55]]){const m=u((a+c)/2);add(new THREE.CylinderGeometry(.24,.24,c-a+.2,14).rotateZ(PI/2),ls,...p(m,3.72,-.06),{ry});b(c-a,.86,.5,ls,m,3.44,-.27);b(c-a,.9,.75,ls,m,4.2,-.75);b(c-a,.12,1,ls,m,4.24,-.55)}
 b(10.1,.85,.54,ls,u(-30.95),3.45,-.27);b(10.1,.16,.72,ls,u(-30.95),4.3,-.3);for(const z of[-35.6,-30.95,-26.3]){box(.6,1.75,.6,lsS,-108.1,4.4,z);box(.76,.14,.76,ls,-108.1,6.1,z)}for(const[a,c]of[[-35.3,-31.25],[-30.65,-26.6]]){b(c-a,.62,.4,ls,u((a+c)/2),4.4,.02-.45);balus(-108.1,a,-108.1,c,5,lsS)}
 // torches, poster cases, the name of the school in bronze letters, the theatre's blue banner
 for(const z of[-19.15,-15.25,-34.85,-31.2,-27.55])torch(-108.55,1.1,z,ry,globe);
 const frameK=(z,w,h,y)=>{b(w,h,.14,blk,u(z),y,.07);for(const q of[-1,1])b(.07,h,.09,blk,u(z)+q*(w/2-.035),y,.17);for(const q of[0,h-.07])b(w,.07,.09,blk,u(z),y+q,.17)},yb=yg(-9)+.75;
 // one picture for all four cases: the theatre's name over plain season sheets
 const art=(g,W,H,n)=>{const w=W/n;for(let k=0;k<n;k++){const x=k*w;g.fillStyle=['#1d3f78','#173057','#24528f'][k%3];g.fillRect(x,0,w,H);g.fillStyle='#e9ecef';g.fillRect(x,0,w,H*.11);g.fillStyle='#1d3f78';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${H*.055}px Helvetica,Arial,sans-serif`;g.fillText('MILLER THEATRE',x+w/2,H*.058,w*.86);
   g.fillStyle='#e9ecef';g.textAlign='left';g.font=`700 ${H*.1}px Helvetica,Arial,sans-serif`;['MILLER','THEATRE'].forEach((t,i)=>g.fillText(t,x+w*.1,H*(.68+i*.1),w*.8));g.font=`500 ${H*.034}px Helvetica,Arial,sans-serif`;['SCHOOL OF THE ARTS','COLUMBIA UNIVERSITY'].forEach((t,i)=>g.fillText(t,x+w*.1,H*(.86+i*.045),w*.8));
   g.fillStyle=['#6d8fc0','#b98a3e','#8fa9c9'][k%3];g.fillRect(x+w*.1,H*.2,w*.8,H*.36)}};
 for(const z of[-12,-10.8,-9.6])frameK(z,1.15,2,yb);decal((g,W,H)=>art(g,W,H,3),1024,576,3.55,1.9,...p(u(-10.8),yb+1,.148),ry,{opaque:1,far:160,rough:.6});
 {const y=yg(-22)+1.15;frameK(-22.6,2.3,1.5,y);decal((g,W,H)=>art(g,W,H,2),1024,640,2.2,1.4,...p(u(-22.6),y+.75,.148),ry,{opaque:1,far:160,rough:.6})}
 letters(['COLUMBIA UNIVERSITY','SCHOOL OF THE ARTS · MILLER THEATRE'],3.7,.62,...p(u(-10.8),yb+2.42,.02),ry,62,{color:'#2a2018',weight:600,sp:.1});
 {const z=-13.9,y=2.75;for(const h of[0,2.75])bar([-108.5,y+h,z],[-109.55,y+h,z],.025,iron,6);box(.86,2.7,.03,poster,-109.05,y+.03,z);for(const s of[-1,1])far(130,()=>{const e=letters(['MILLER THEATRE','COLUMBIA UNIVERSITY'],2.5,.62,-109.05,y+1.38,z+s*.024,s>0?0:PI,150,{color:'#f3f6f9',weight:700,font:'Helvetica,Arial,sans-serif',sp:.04});e.rotation.set(0,s>0?0:PI,-PI/2,'YXZ')})}
 far(F1,()=>{inst(U1,jm,JV);inst(U1,iron,IR)})}
const poster=plain('#1f4f8f',.7,0,'kpsash');
