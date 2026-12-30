// Dodge Hall (McKim, Mead & White, 1924): the School of the Arts and the music department, with Miller Theatre underneath.
// Rebuilt in place of the survey block: plan 62.7 x 17.2 m and heights from the city survey, fronts from photographs.
// A two-storey arcade of limestone arches in dark brick, plain sashes over it, a limestone belt, framed windows that carry the
// sills of the attic windows, dentil cornice, copper gutter and hipped copper roof. Four Ionic columns on the court (north) side.
import {THREE,add,box,cyl,sphere,lathe,tube,bar,solid,inst,range,cols,balus,decal,far,step,smooth,copper,bronze,iron,dark,globe,plain,addSolid,groundAt} from '../kit.js';
import {glass,paper,sashM,PI,F1,F2,F3,bk,ls,lsS,pink,jm,brass,blk,bandM,cuPale as cu,U1,CREST,arcPts,plate,letters,hip,round,hall,torch} from './dodge-earl-kit.js';
export const drop=[/^Dodge Hall$/];
const X0=-107.4,X1=-44.7,Z0=-25.8,Z1=-8.6,CX=(X0+X1)/2,CZ=(Z0+Z1)/2,G=4.3,T=4.94,FL=5.6;   // T the court terrace, FL the portico floor
export const slabs=[
 {x0:-107.9,x1:-89.6,z0:-36,z1:-25.7,y0:T},{x0:-89.6,x1:-52,z0:-35.3,z1:-25.7,y0:T},{x0:-52,x1:-46,z0:-35.3,z1:-25.7,y0:T,y1:G,ax:'x'},   // the terrace, easing down at its east end
 {x0:-80,x1:-72.1,z0:-36.9,z1:-35.3,y0:G,y1:T,ax:'z',steps:4},                                                                          // four steps up from the lawns
 {x0:-84,x1:-68.1,z0:-28.75,z1:-25.7,y0:FL},{x0:-81.8,x1:-70.3,z0:-29.45,z1:-28.75,y0:T,y1:FL,ax:'z',steps:3},                              // portico floor and its steps
 {x0:-91.5,x1:-84,z0:-28.2,z1:-26.5,y0:T,y1:FL,ax:'x'}];                                                                                  // the ramp
export function paint(g,{R,Br,Gn,Cn}){R(Br,-107.9,-36,-44.6,-25.6);R(Gn,-80,-36.95,-72.1,-35.2);R(Gn,-84,-29.5,-68.1,-25.6);R(Cn,-91.5,-28.2,-84,-26.5);
 // granite bands across the brick
 for(const z of[-35.3,-30.4])R(Gn,-107.9,z,-45.3,z+.28);for(const x of[-93,-87.2,-80.2,-72.2,-65,-58])R(Gn,x,-35.3,x+.28,-29.5)}
const brz=plain('#7a5c2c',.35,.8,'kpbrass');
export default function build(){
 const K=hall(5),{face,PN,LS,JV,AC}=K,rb=(e,ya,yb,m)=>box(X1-X0+2*e,yb-ya,Z1-Z0+2*e,m,CX,ya,CZ);
 rb(-.32,-3,24.6,glass);addSolid([[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1]],-4,30);
 const A0=5.6,A1=12.75,SP=10.4,B1=17,C0=17.75,D0=21.35,D1=24.25;
 // ---- the pieces of a bay
 const arch=(f,u,hw,o={})=>{                                   // the tall arch: paired sashes, a carved spandrel panel, a round-headed window
  const y0=o.door?FL:6;f.ring(u,SP,hw,hw+.52,.1);f.ring(u,SP,hw+.52,hw+.66,.17,lsS,1);
  for(const s of[-1,1]){f.pl(.52,SP-A0,.1,ls,u+s*(hw+.26),A0);for(let k=0;k<7;k++)f.I(JV,.52,.022,.02,u+s*(hw+.26),A0+.62*(k+.6),.1)}
  far(F2,()=>{f.b(.3,.6,.2,ls,u,SP+hw+.3,.14);f.b(.46,.12,.26,ls,u,SP+hw+.88,.13)});
  f.b(2*hw,.66,.24,lsS,u,8.3,-.12);f.b(2*hw,.1,.34,ls,u,8.86,-.05);f.I(LS,2*hw-.2,.12,.06,u,8.62,.02);   // the panel between
  f.b(.24,SP+hw-8.96-.1,.2,lsS,u,8.96,-.15);for(const s of[-1,1])f.I(K.FR,.1,SP-8.9,.1,u+s*(hw-.05),8.9,-.17);f.I(K.FR,2*hw,.09,.08,u,9.75,-.2);K.AR.push([...f.p(u,SP,-.17),f.ry,hw-.05,hw-.05,1.4]);
  if(K.rnd()<.45)f.I(AC,.66,.44,.5,u+(K.rnd()<.5?-1:1)*hw*.55,9.8,.03);
  if(!o.door){f.b(.24,2.3,.2,lsS,u,6,-.15);for(const s of[-1,1])f.sash(u+s*(hw/2+.06),hw/2-.07,6,8.3);f.pl(2*hw+1.2,.18,.2,ls,u,5.82);f.b(2*hw,.26,.2,lsS,u,A0,0)}
  plate([...arcPts(hw+.002,0,PI,18),...arcPts(hw-.03,PI,0,18)],.3,lsS,...f.p(u,SP,-.15),{ry:f.ry});for(const s of[-1,1])f.b(.03,SP-A0,.3,lsS,u+s*(hw-.014),A0,-.15);
  return{u,hw,y0,y1:SP,arch:1}};
 const mid=(f,u,pair,one)=>(pair&&!one?[-.62,.62]:[0]).map(d=>{const hw=one?.8:pair?.5:.72;f.sash(u+d,hw,13.35,16);f.I(LS,2*hw+.44,.14,.36,u+d,13.2,.02);return{u:u+d,hw,y0:13.35,y1:16}});
 const framed=(f,u,pair)=>{const hw=pair?.5:.72,W=pair?1.12:.72;for(const s of[-1,1])f.pl(.34,20.95-C0,.1,ls,u+s*(W+.17),C0);f.pl(2*W+.68,.42,.1,ls,u,20.53);f.pl(2*W+.3,.1,.16,ls,u,20.53);if(pair)f.pl(.24,20.6-C0,.06,ls,u,C0);
  f.pl(2*W+1.15,.13,.24,ls,u,20.98);f.pl(2*W+1.4,.12,.38,ls,u,21.11);f.pl(2*W+1.2,.12,.26,ls,u,21.23);
  return(pair?[-.62,.62]:[0]).map(d=>{f.sash(u+d,hw,18.05,20.53);return{u:u+d,hw,y0:18.05,y1:20.53}})};
 const attic=(f,u,pair)=>(pair?[-.62,.62]:[0]).map(d=>{const hw=pair?.5:.7;f.sash(u+d,hw,D0,23.6);return{u:u+d,hw,y0:D0,y1:23.6}});
 const upper=(f,h2,B,N)=>{f.row(-h2,h2,A1,B1,B.flatMap(q=>mid(f,q.u,q.pair,N&&Math.abs(Math.abs(q.u)-4.35)<.1)));f.row(-h2,h2,C0-.05,D0-.05,B.flatMap(q=>framed(f,q.u,q.pair)));f.row(-h2,h2,D0-.05,D1,B.flatMap(q=>attic(f,q.u,q.pair)))};
 const pier=(f,u,w,y0=A0)=>{f.pl(w,B1-y0,.13,bandM,u,y0);f.pl(w,D1-C0,.13,bandM,u,C0)};
 const roundel=(f,u,y,r=.34)=>{PN.push([...f.p(u,y,.02),f.ry,r,r,.1],[...f.p(u,y,.05),f.ry,r*.72,r*.72,.1])};
 // ---- the long fronts: four bays, a banded strip, five bays, a strip, four bays
 const side=[15.8,19.7,23.6,27.5],ctr=[-8.7,-4.35,0,4.35,8.7],B=[...side.map(u=>({u:-u})),...ctr.map(u=>({u,pair:1})),...side.map(u=>({u}))];
 for(const[f,N]of[[face(CX,Z0,PI),1],[face(CX,Z1,0),0]]){const h2=31.35;
  f.row(-h2,h2,3,A0,[]);f.row(-h2,h2,A0,A1,B.map(q=>arch(f,q.u,q.pair?1.1:1,{door:N&&Math.abs(q.u)<5})));upper(f,h2,B,N);
  for(const s of[-1,1]){pier(f,s*30.4,2.04);pier(f,s*13.05,1.3);for(const u of[2.175,6.525]){f.pl(.95,D1-C0,.1,bandM,s*u,C0);if(!N)f.pl(.95,B1-A0,.1,bandM,s*u,A0)}for(const u of[17.75,21.65,25.55])roundel(f,s*u,11.7)}
  for(const u of ctr)for(const s of[-1,1])f.pl(.32,SP-A0+.6,.06,ls,u+s*1.71,A0);   // stone, not brick, between the arch jambs and the pilasters
  for(const u of ctr)for(const s of[-1,1])roundel(f,u+s*1.72,11.95,.26);
  f.band(-12.4,12.4,12.6,12.75,.1);f.band(-12.4,12.4,12.75,12.95,.2);
  if(N){                                                       // giant limestone pilasters behind and beside the columns
   for(const s of[-1,1])for(const[u,w]of[[2.175,1],[6.525,1],[11.43,1.8]]){f.pl(w+.24,.9,.3,ls,s*u,T-.4);f.pl(w,15.3-T-.4,.16,lsS,s*u,T+.5);f.pl(w+.2,.7,.26,ls,s*u,15.4);f.pl(w+.34,.14,.32,ls,s*u,16.06)}
   for(const u of ctr){const one=Math.abs(Math.abs(u)-4.35)<.1;if(one)for(const s of[-1,1]){f.pl(.22,3.05,.1,lsS,u+s*.92,13.15);far(F1,()=>plate([[-.17,0],[0,-.3],[.17,0],[0,.3]],.1,ls,...f.p(u+s*1.4,14.7,.02),{ry:f.ry}))}   // single sash, a stone lozenge either side
    else{f.pl(.24,3.05,.1,lsS,u,13.15);for(const s of[-1,1])f.pl(.24,3.05,.1,lsS,u+s*1.24,13.15)}}
   f.pl(24.9,.85,.12,lsS,0,16.16)}}
 // ---- the two ends: three arched bays
 const E3=[{u:-4.3},{u:0,pair:1},{u:4.3}];
 for(const f of[face(X0,CZ,-PI/2),face(X1,CZ,PI/2)]){const h2=8.6;f.row(-h2,h2,3,A0,[]);f.row(-h2,h2,A0,A1,E3.map(q=>arch(f,q.u,q.pair?1.15:1)));upper(f,h2,E3);for(const s of[-1,1]){pier(f,s*7.65,2.04);roundel(f,s*2.15,11.7,.28)}}
 // ---- base course, belt, cornice, copper gutter, roof
 rb(.18,3,5.3,ls);rb(.26,5.3,5.42,ls);rb(.12,5.42,A0,ls);
 rb(.06,B1,17.25,ls);rb(.14,17.25,17.35,ls);rb(.24,17.35,17.52,ls);rb(.4,17.52,17.68,ls);rb(.16,17.68,C0+.02,ls);
 rb(.06,D1-.02,24.42,ls);rb(.16,24.42,24.52,ls);rb(.24,24.52,24.86,ls);rb(.42,24.86,24.96,ls);rb(.86,24.96,25.3,ls);rb(.95,25.3,25.52,ls);
 far(F2,()=>{const D=[];round(X0,X1,Z0,Z1,.33,.32,(x,z,ry)=>D.push([x,24.7,z,ry,.17,.3,.2]));inst(U1,ls,D);const E=[];round(X0,X1,Z0,Z1,.18,.24,(x,z,ry)=>E.push([x,17.42,z,ry,.11,.13,.18]));inst(U1,ls,E)});
 rb(.98,25.52,25.62,copper);for(const s of[0,1])for(const[w,d,x,z]of[[X1-X0+2.04,.08,CX,s?Z1+1:Z0-1],[.08,Z1-Z0+2.04,s?X1+1:X0-1,CZ]])box(w,.62,d,copper,x,25.6,z);
 far(F2,()=>{const D=[];round(X0,X1,Z0,Z1,1.04,.42,(x,z,ry)=>D.push([x,25.95,z,ry,.09,.66,.06]));inst(U1,copper,D)});
 far(F3,()=>{const D=[];round(X0,X1,Z0,Z1,1.06,9.6,(x,z,ry)=>D.push([x,26,z,ry,1.7,1.5,3]));for(const x of[X0-1,X1+1])for(const z of[Z0-1,Z1+1])for(const r of[0,PI/2])D.push([x,26,z,r,2.4,1.9,3]);inst(CREST,copper,D)});
 hip(X0-.94,X1+.94,Z0-.94,Z1+.94,25.85,4.1,cu);
 // the half-round vents of the roof, two brick stacks and the hatch (aerial photo)
 {const VG=(()=>{const g=new THREE.CylinderGeometry(0,.95,2.6,14,1,false,-PI/2,PI);g.rotateX(-PI/2);return g})(),L=[],v=(x,y,z,ry)=>L.push([x,y,z,ry]);
  for(const x of[-95,-85.6,-76.1,-66.6,-57.1]){v(x,27.35,-23.6,PI);v(x,27.35,-10.8,0)}v(-104.6,27.35,CZ,-PI/2);v(-47.5,27.35,CZ,PI/2);inst(VG,cu,L);
  for(const x of[-81.1,-71.5]){box(1.9,3.7,1.9,bk,x,27.6,-21.8);box(2.1,.2,2.1,ls,x,30.7,-21.8);box(2.15,.24,2.15,ls,x,31.2,-21.8);box(1.4,.06,1.4,dark,x,31.42,-21.8)}box(1.4,1.1,1.4,cu,-74.7,29,-18.4)}
 // ================= the portico =================
 {const f=face(CX,Z0,PI),{p,b,ry}=f,wc=2.05,X=[-6.525,-2.175,2.175,6.525],cb=6.83,ct=16.12,q=(u,w)=>{const a=p(u,0,w);return[a[0],a[2]]},sol=(u0,u1,w0,w1,y0,y1)=>{const a=q(u0,w0),c=q(u1,w1);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[1],c[1]),y0,y1)};
  for(const u of X){b(1.62,.26,1.62,ls,u,FL-.45,wc);b(1.62,.28,1.62,ls,u,FL-.2,wc);b(1.46,.98,1.46,lsS,u,FL+.08,wc);b(1.62,.18,1.62,ls,u,FL+1.05,wc);sol(u-.8,u+.8,wc-.8,wc+.8,0,cb)}
  cols(X.map(u=>q(u,wc)),.56,ct-cb,lsS,cb);
  letters(['DODGE'],.95,.2,...p(-6.525,FL+.78,wc+.745),ry,190,{color:'#171512',weight:700,far:120});
  // entablature, its returns to the wall, the ceiling, cornice and lead flat
  b(14.3,.6,1.1,lsS,0,ct,wc);b(14.44,.1,1.24,ls,0,ct+.5,wc);b(14.3,.5,1.06,lsS,0,ct+.6,wc);for(const s of[-1,1])b(1.1,1.1,wc-.5,lsS,s*6.6,ct,(wc-.5)/2);for(const s of[-1,1])b(.9,.5,wc-.5,lsS,s*2.175,ct,(wc-.5)/2);
  b(12.4,.1,wc-.4,lsS,0,ct+.5,(wc-.4)/2);b(14.7,.12,wc+.8,ls,0,ct+1.1,(wc+.8)/2);b(14.9,.26,wc+.9,ls,0,ct+1.2,(wc+.9)/2);b(16.2,.24,wc+1.6,ls,0,ct+1.46,(wc+1.6)/2);b(16.5,.14,wc+1.75,ls,0,ct+1.7,(wc+1.75)/2);b(16.3,.06,wc+1.65,copper,0,ct+1.84,(wc+1.65)/2);
  far(F2,()=>{const D=[];for(let u=-7.4;u<=7.41;u+=.296)D.push([...p(u,ct+1.33,wc+.98),ry,.16,.24,.16]);for(let w=.3;w<wc+.9;w+=.296)for(const s of[-1,1])D.push([...p(s*7.52,ct+1.33,w),ry,.16,.24,.16]);inst(U1,ls,D)});
  // three doorways: black pairs at the sides, a bronze revolving door in the middle; white globes on iron brackets
  const w=-.16;for(const u of[-4.35,0,4.35]){const h=1.1,m=u?blk:bronze;b(2*h,.14,.24,blk,u,8.16,w);b(2*h,.1,.12,blk,u,7.22,w);for(const s of[-1,0,1])b(.1,2.8,.14,blk,u+s*(h-.05),FL,w);b(2*h+.1,.12,.5,ls,u,FL-.1,.05);
   if(u){for(const s of[-1,1]){for(const d of[-.46,.46])b(.09,1.8,.07,m,u+s*.54+d,FL,w+.03);b(1,.24,.07,m,u+s*.54,FL,w+.03);b(1,.09,.07,m,u+s*.54,FL+.85,w+.03);b(.05,.4,.07,brass,u+s*.1,FL+.9,w+.1)}}
   else{const R=1.35,wc0=-.98,at=a=>[Math.sin(a)*R,wc0+Math.cos(a)*R],pc=(a,wd,h,m,y,dp=.06,rr=0)=>{const q=at(a);b(wd,h,dp,m,q[0]*(1+rr),y,q[1],{ry:ry+a})};   // a shallow drum of bronze posts and curved glass, three wings inside
    for(const s of[-1,1]){for(const a of[.86,.62,.38])pc(s*a,.075,1.86,brz,FL,.1);for(const a of[.74,.5])pc(s*a,.32,1.86,glass,FL,.03)}
    for(let i=-6;i<=6;i++){pc(i*.143,.21,.2,brz,FL+1.84,.12);pc(i*.143,.21,.04,brz,FL,.1)}
    b(.96,1.84,.03,glass,0,FL,.0);cyl(.045,.045,1.86,brz,...p(0,FL,.1),10);for(const s of[-1,1]){b(.42,.09,.05,brz,s*.24,FL,.06,{ry:ry-s*.55});b(.42,.07,.05,brz,s*.24,FL+1.76,.06,{ry:ry-s*.55});b(.05,1.8,.05,brz,s*.43,FL,-.02+.03);b(.36,.04,.04,brass,s*.24,FL+.95,.1,{ry:ry-s*.55})}}
   for(const s of[-1,1])far(F2,()=>{const g=u+s*1.42;b(.06,.24,.26,iron,g,8.42,.24);cyl(.045,.06,.12,iron,...p(g,8.6,.36),8);sphere(.17,globe,...p(g,8.86,.36))})}
  far(110,()=>b(.26,.32,.02,paper,2.175-.2,FL+.55,wc+.75));                                         // the wheelchair notice
  // ramp along the wall west of the steps: granite kerb and black rail
  const zr=-28.15;b(7.6,.3,.22,pink,11.7,T-.12,2.42);far(F1,()=>{const a=[-91.5,T],c=[-83.9,FL],at=t=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t+.05];for(const h of[.12,.95]){const s=at(0),e=at(1);bar([s[0],s[1]+h,zr],[e[0],e[1]+h,zr],.024,iron,6)}for(let i=0;i<=40;i++){const s=at(i/40);box(i%8?.016:.045,.95,i%8?.016:.045,iron,s[0],s[1],zr)}
   for(const s of[-1,1]){const x=CX+s*5.95;bar([x,FL+.9,-28.7],[x,T+.9,-29.7],.022,iron,6);bar([x,FL,-28.7],[x,FL+.9,-28.7],.02,iron,6);bar([x,T,-29.7],[x,T+.9,-29.7],.02,iron,6)}});solid(-91.5,-84,zr-.06,zr+.06,T-1,FL+1)}
 // ================= the terrace edge =================
 {const ze=-35.15,ped=x=>{box(.62,1.12,.62,lsS,x,T-.04,ze);box(.76,.12,.76,ls,x,T+1.06,ze);solid(x-.32,x+.32,ze-.32,ze+.32,T-2,T+1.2)};
  const run=(a,b)=>{const n=Math.max(1,Math.round((b-a)/5.2));for(let i=0;i<=n;i++)ped(a+(b-a)*i/n);for(let i=0;i<n;i++)balus(a+(b-a)*i/n+.3,ze,a+(b-a)*(i+1)/n-.3,ze,T,lsS)};
  run(-89.2,-80.45);run(-71.65,-52.4);box(17.4,1,.2,pink,-61.2,T-.95,-35.36);box(9.3,1,.2,pink,-84.9,T-.95,-35.36);
  for(const s of[-1,1]){const x=CX+s*3.7;box(.42,.2,1.9,pink,CX+s*4.1,G+.45,-36.3,{rx:0});far(F1,()=>{bar([x,T+.92,-35.3],[x,G+.92,-37],.024,iron,6);for(const[z,y]of[[-35.3,T],[-36.15,G+.32],[-37,G]])bar([x,y,z],[x,y+.92,z],.02,iron,6)})}}
 // south side: a balustrade along the top of the granite base, where the ground file still has its terrace
 if(groundAt(-80,-7.2).h>3){const zs=-6.32,ped=x=>{box(.6,1.1,.6,lsS,x,G,zs);box(.74,.12,.74,ls,x,G+1.08,zs);solid(x-.3,x+.3,zs-.3,zs+.3,G-1,G+1.2)},run=(a,b)=>{const n=Math.max(1,Math.round((b-a)/5.6));for(let i=0;i<=n;i++)ped(a+(b-a)*i/n);for(let i=0;i<n;i++)balus(a+(b-a)*i/n+.3,zs,a+(b-a)*(i+1)/n-.3,zs,G,lsS)};
  const st=groundAt(-55,-4).h>-.9;box(8.6,1,2.3,ls,-103.6,G,-7.4);box(8.8,.12,2.4,ls,-103.6,G+1,-7.4);solid(-107.9,-99.3,-8.6,-6.2,G-1,G+1.1);run(-98.9,st?-60.4:-44.5);if(st)run(-49.6,-44.5)}
 K.finish()}
