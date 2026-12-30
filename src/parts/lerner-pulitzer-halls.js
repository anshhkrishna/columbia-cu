// Pulitzer Hall and Furnald Hall as whole buildings (McKim, Mead & White, 1912-13): walls with real openings, laid out bay by bay from
// photographs of the Broadway fronts, under low copper hips. The entrances, the Jefferson terrace and the court are in lerner-pulitzer.js.
import {THREE,add,box,cyl,sphere,lathe,inst,far,range,cols,balus,entab,lines,addSolid,solid,lime,gran,iron,dkb,wood,copper,alu} from '../kit.js';
import {PI,ltr,wg as glass,cop,brk,cream,tan,groove,steel,bdark,lit,face,wall,sash,pane,jt,blk,flush,courses,rings,row,poly,joinG,ROSE,DENT,MODI,LOZ,OVAL,PALM} from './lerner-pulitzer-kit.js';
export const drop=[/^Pulitzer/,/^Furnald/];
const G=-2.3,B=3.1,P=4.2,SP=8.4; // South Field; the roll moulding on the base; the ledge the great windows stand on; where their arches spring
// arched limestone surround of the great windows: a frame .6 wide, roundels in it, a rope edge
const SUR=(()=>{const s=new THREE.Shape(),r=1.6,q=.98,h=SP-P;s.moveTo(-r,0);s.lineTo(-q,0);s.lineTo(-q,h);s.absarc(0,h,q,PI,0,true);s.lineTo(q,0);s.lineTo(r,0);s.lineTo(r,h);s.absarc(0,h,r,0,PI,false);s.lineTo(-r,0);const g=new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:false,curveSegments:14});g.translate(0,0,-.26);return g})(),
 ROPE=joinG([new THREE.TorusGeometry(1.57,.055,5,26,PI).translate(0,SP-P,.09),new THREE.CylinderGeometry(.055,.055,SP-P,6).translate(-1.57,(SP-P)/2,.09),new THREE.CylinderGeometry(.055,.055,SP-P,6).translate(1.57,(SP-P)/2,.09)]),
 KNOB=new THREE.CylinderGeometry(.09,.1,.07,10).rotateX(PI/2),MASK=new THREE.SphereGeometry(.2,8,6).scale(.9,1.15,.7),HALF=(()=>{const s=new THREE.Shape();s.absarc(0,0,.98,0,PI);return new THREE.ShapeGeometry(s,14)})(),
 bx=(w,h,d,x,y,z=0)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z),
 // woodwork: tall casements under a radiating fanlight (the ends and north), or paired lights with a heavy panel between two floors (south)
 FAN=joinG([bx(.09,SP-P,.1,-.93,(SP-P)/2),bx(.09,SP-P,.1,.93,(SP-P)/2),bx(.2,SP-P,.14,0,(SP-P)/2),bx(1.96,.12,.14,0,SP-P),bx(1.8,.05,.09,0,1.95),bx(1.96,.08,.12,0,.04),new THREE.TorusGeometry(.94,.05,4,18,PI).translate(0,SP-P,0),new THREE.TorusGeometry(.2,.03,4,10,PI).translate(0,SP-P+.06,0),...[1,2,3,4,5,6].map(i=>bx(.03,.74,.05,0,.57).rotateZ(PI/2-i*PI/7).translate(0,SP-P,0))]),
 DUO=joinG([bx(.09,SP-P,.1,-.93,(SP-P)/2),bx(.09,SP-P,.1,.93,(SP-P)/2),bx(.13,SP-P+.95,.12,0,(SP-P+.95)/2),bx(1.96,.62,.2,0,2.05),bx(2,.1,.3,0,2.38),bx(1.96,.08,.12,0,.04),bx(1.8,.05,.09,0,3.3),new THREE.TorusGeometry(.94,.05,4,18,PI).translate(0,SP-P,0)]);
export default function build(){
 // ================= Pulitzer
 const x0=-106.75,x1=-45.35,zn=23.6,zs=39,bx0=-108.12,bx1=-44.65,bn=22.85,bs=39.35,CN=-76.44,CS=-76.95,BY=4.3;
 const Q=1.56,TOP=21.7,sur=[],rope=[],knob=[],mask=[],half=[],fan=[],duo=[],rose=[];
 // one brick front, W wide between limestone corner piers, with window bays centred at U; o.duo picks the south woodwork; o.gap is a stretch other pieces fill in below the string course
 const front=(f,W,U,o={})=>{const H=[];
  for(const u of U){const mid=o.gap&&u>o.gap[0]&&u<o.gap[1];
   if(!mid){H.push({u,y:P+.01,w:2,h:SP-P-.01,arch:1},{u,y:11.15,w:1.3,h:2.5});
    sur.push([...f.p(u,P,0),f.ry]);rope.push([...f.p(u,P,0),f.ry]);mask.push([...f.p(u,SP+1.3,.12),f.ry]);for(const[a,b]of[[-1.29,1.1],[1.29,1.1],[-1.29,3.2],[1.29,3.2],[-.93,SP-P+.9],[.93,SP-P+.9]])knob.push([...f.p(u+a,P+b,.1),f.ry]);
    pane(f,u,P,1.96,SP-P,.24);half.push([...f.p(u,SP,-.24),f.ry]);(o.duo?duo:fan).push([...f.p(u,P,-.18),f.ry]);
    sash(f,u,11.15,1.3,2.5);blk(f,u,11.0,1.8,.16,.26,.03);far(200,()=>jt(f,u,13.95,1.75,.04,.008))}
   H.push({u,y:15.86,w:1.25,h:2.55},{u,y:19.75,w:1.25,h:1.6});sash(f,u,15.86,1.25,2.55);sash(f,u,19.75,1.25,1.6);
   // the tall fourth-floor windows wear a limestone frame and a hood that is also the sill of the window above
   for(const s of[-1,1]){blk(f,u+s*.8,15.8,.36,2.65,.3,.0);blk(f,u+s*.72,18.75,.22,.5,.2,.16)}blk(f,u,18.4,1.96,.85,.24,.02);blk(f,u,19.25,2.35,.16,.62,.06);blk(f,u,19.41,2.5,.12,.78,.06);blk(f,u,19.53,1.6,.2,.3,.02)}
  wall(f,Q,W-Q,P,TOP,H,brk,.3);
  for(const a of[0,W-Q]){f.b(Q,TOP-P,.4,lime,a+Q/2,P,-.14);courses(f,a+.02,a+Q-.02,P+.2,15,.42,.78,[],.065);courses(f,a+.02,a+Q-.02,15.9,TOP,.42,.78,[],.065)}
  row(f,.4,W-.4,.62,15.27,.13,ROSE,lime,rose);for(const a of U)for(const s of[-1.4,-.7,.7,1.4])rose.push([...f.p(a+s,21.98,.05),f.ry])};
 const fN=face(x1,zn,PI),fS=face(x0,zs,0),fW=face(x0,zn,-PI/2),fE=face(x1,zs,PI/2),WL=x1-x0,DL=zs-zn;
 const UN=range(-6,6,13).map(i=>x1-(CN+i*BY)),US=range(-6,6,13).map(i=>CS+i*BY-x0),UE=[-3.78,0,3.78].map(v=>DL/2+v);
 front(fN,WL,UN);front(fS,WL,US,{duo:1,gap:[CS-x0-7,CS-x0+7]});front(fW,DL,UE);front(fE,DL,UE);
 // brick behind the south colonnade is hidden by its stone wall; close the body and the ends of the string course
 box(WL-.7,TOP-P,DL-.7,bdark,(x0+x1)/2,P,(zn+zs)/2);
 const pr=(a,b,L)=>rings(x0,x1,zn,zs,L);
 pr(0,0,[[14.98,15.08,.12,lime],[15.08,15.46,.06,lime],[15.46,15.6,.22,lime],[15.6,15.8,.42,lime],[TOP,TOP+.14,.1,lime],[TOP+.14,TOP+.52,.04,lime],[TOP+.52,TOP+.8,.16,lime],[TOP+1,TOP+1.3,1.12,lime],[TOP+1.3,TOP+1.48,1.22,lime]]);box(WL+.4,.2,DL+.4,groove,(x0+x1)/2,TOP+.8,(zn+zs)/2);
 // south entablature pilaster strips between the three middle bays above the colonnade
 for(const v of[-6.45,-2.15,2.15,6.45]){const u=CS+v-x0;fS.b(1,TOP-15.8,.3,lime,u,15.8,-.09);courses(fS,u-.48,u+.48,15.9,TOP,.42,.6,[],.065)}
 // the base: big granite-and-limestone blocks, a cellar row on Broadway, tall barred windows, the roll moulding, then the ledge
 {const base=(f,W,U,y0,o={})=>{const H=U.map(u=>({u,y:.05,w:1.28,h:2.35}));if(o.cellar)for(const u of U)H.push({u,y:-2.75,w:1.28,h:1});wall(f,0,W,-9,B-.4,H,o.m||lime,.4);courses(f,0,W,y0,B-.45,.62,1.75,H,.01);
   for(const h of H){const low=h.y<-2;pane(f,h.u,h.y,h.w,h.h,low?.06:.33);far(130,()=>{const n=6;for(let i=1;i<n;i++)f.b(.022,h.h,.022,iron,h.u-h.w/2+h.w*i/n,h.y,low?-.02:-.1);for(let y=h.y+.18;y<h.y+h.h;y+=.3)f.b(h.w,.022,.022,iron,h.u,y,low?-.02:-.1)})}};
  const W=bx1-bx0,D=bs-bn,n=face(bx1,bn,PI),s=face(bx0,bs,0),w=face(bx0,bn,-PI/2),e=face(bx1,bs,PI/2);
  base(n,W,UN.map(u=>u+bx1-x1),-1.6);base(s,W,US.map(u=>u+x0-bx0).filter(u=>Math.abs(u-(CS-bx0))>8&&u>19),-.9);base(w,D,UE.map(u=>u+zn-bn),-3.3,{cellar:1,m:gran});base(e,D,UE.map(u=>u+bs-zs),-1.1);
  rings(bx0,bx1,bn,bs,[[B-.4,B-.3,.08,lime],[B-.05,B+.35,-.08,lime]]);const rl=.24;for(const[a,b,c,d]of[[bx0,bn,bx1,bn],[bx0,bs,bx1,bs],[bx0,bn,bx0,bs],[bx1,bn,bx1,bs]]){const len=Math.hypot(c-a,d-b);const g=new THREE.CylinderGeometry(rl,rl,len+.2,12).rotateZ(PI/2);add(g,lime,(a+c)/2,B-.12,(b+d)/2,{ry:a===c?PI/2:0})}
  rings(x0,x1,zn,zs,[[B+.3,P-.3,.18,lime],[P-.3,P,.1,lime]]);
  // balustrades on the ledge under the north windows
  for(const u of UN)far(260,()=>{const q=[];for(let i=-4;i<=4;i++)q.push([...fN.p(u+i*.3,B+.4,.5),0]);inst(new THREE.LatheGeometry([[.06,0],[.09,.06],[.05,.14],[.1,.3],[.05,.44],[.08,.5]].map(p=>new THREE.Vector2(...p)),8),lime,q);fN.b(3,.12,.26,lime,u,B+.9,.5);fN.b(3,.1,.26,lime,u,B+.33,.5);for(const s of[-1,1])fN.b(.26,.72,.3,lime,u+s*1.5,B+.33,.5)});
  ltr(['PULITZER'],.95,.17,bx0-.03,-.55,bn+.75,-PI/2,300,{color:'#17130f',shade:'#0000',weight:600});
  addSolid([[bx0,bn],[bx1,bn],[bx1,bs],[bx0,bs]],G-4,26)}
 inst(SUR,lime,sur);far(150,()=>{inst(ROPE,lime,rope);inst(KNOB,lime,knob);inst(MASK,lime,mask)});inst(HALF,glass,half);if(fan.length)far(330,()=>inst(FAN,cream,fan));if(duo.length)far(330,()=>inst(DUO,tan,duo));
 // cornice blocks and dentils, copper gutter with its palmettes, lions' heads and corner scrolls
 const crown=(F,T,pj,rs)=>{const d=[],m=[],pl=[];for(const[f,W]of F){row(f,-.1,W+.1,.27,T+.9,.2,0,0,d);row(f,-.6,W+.6,.62,T+.92,.5,0,0,m);row(f,-pj,W+pj,.34,T+1.98,pj+.02,0,0,pl)}far(240,()=>{inst(DENT,lime,d);inst(MODI,lime,m)});far(260,()=>{inst(PALM,copper,pl);if(rs.length)inst(ROSE,lime,rs)})};
 crown([[fN,WL],[fS,WL],[fW,DL],[fE,DL]],TOP,1.24,rose);
 const gut=(f,W,y,o)=>{f.b(W+2*o,.5,.16,cop,W/2,y,o-.08);f.b(W+2*o+.1,.07,.24,copper,W/2,y,o-.08);f.b(W+2*o+.1,.06,.22,copper,W/2,y+.46,o-.08)};
 for(const[f,W]of[[fN,WL],[fS,WL],[fW,DL],[fE,DL]]){gut(f,W,TOP+1.48,1.24);far(260,()=>{for(const a of[-1.2,W+1.2]){f.g(new THREE.TorusGeometry(.26,.1,6,12),copper,a+(a<0?.3:-.3),TOP+2.2,1.2);f.b(1,.5,.12,copper,a+(a<0?.5:-.5),TOP+1.9,1.2)}for(const a of[.4,W-.4,...(W>30?[W*.25,W*.5,W*.75]:[])])f.g(new THREE.SphereGeometry(.26,8,7),copper,a,TOP+1.85,1.3,{s:[1,1.15,.7]})})}
 // low copper hip
 {const e=TOP+1.55,r=28.7,a=x0-1.1,b=x1+1.1,n=zn-1.1,s=zs+1.1,m=(n+s)/2,h=(s-n)/2,l=a+h,q=b-h;poly([[a,e,s],[b,e,s],[q,r,m],[l,r,m]],cop);poly([[b,e,n],[a,e,n],[l,r,m],[q,r,m]],cop);poly([[a,e,n],[a,e,s],[l,r,m]],cop);poly([[b,e,s],[b,e,n],[q,r,m]],cop);
  far(400,()=>{box(q-l,.14,.22,copper,(l+q)/2,r-.05,m)});
  const zs1=z=>r-(Math.abs(z-m))*(r-e)/h;
  // studio dormers: copper hoods on the south slope, dark bronze and glass on the north, a dark stair tower and three skylights
  for(const x of[-99.4,-95.1,-90.9,-86.6,-81.1,-76.7,-72.7,-67.1,-62.9,-58,-53.7]){const z=36.5;box(2.9,2.5,4.4,cop,x,zs1(z)-.4,z-2.2);poly([[x-1.7,zs1(z)+2.1,z+.25],[x+1.7,zs1(z)+2.1,z+.25],[x+.9,zs1(z)+2.6,z-1.1],[x-.9,zs1(z)+2.6,z-1.1]],cop);poly([[x-.9,zs1(z)+2.6,z-1.1],[x+.9,zs1(z)+2.6,z-1.1],[x+1.7,zs1(z)+2.1,z-4.4],[x-1.7,zs1(z)+2.1,z-4.4]],cop);poly([[x+1.7,zs1(z)+2.1,z+.25],[x+1.7,zs1(z)+2.1,z-4.4],[x+.9,zs1(z)+2.6,z-1.1]],cop);poly([[x-1.7,zs1(z)+2.1,z-4.4],[x-1.7,zs1(z)+2.1,z+.25],[x-.9,zs1(z)+2.6,z-1.1]],cop);
   box(2.1,1.5,.08,glass,x,zs1(z)+.35,z+.02);far(200,()=>{box(2.3,.08,.12,copper,x,zs1(z)+.3,z+.05);box(.07,1.5,.1,copper,x,zs1(z)+.35,z+.05)})}
  for(const x of[-99.4,-95.1,-90.9,-81.1,-76.7,-72.7,-62.3,-58,-53.7]){const z=24.9;box(3.1,2.5,4.4,bdark,x,zs1(z)-.4,z+2.2);box(3.3,.1,4.7,cop,x,zs1(z)+2.1,z+2.1);box(2.6,1.6,.08,glass,x,zs1(z)+.3,z-.02);far(200,()=>{for(const s of[-.45,.45])box(.06,1.6,.1,bdark,x+s,zs1(z)+.3,z-.05)})}
  box(4.5,8.6,5.2,bdark,-67.1,24.3,26.6);far(260,()=>{for(let i=0;i<=7;i++)for(const z of[23.98,29.22])box(.05,8.6,.05,groove,-69.35+i*4.5/7,24.3,z);for(let i=0;i<=8;i++)for(const x of[-69.37,-64.83])box(.05,8.6,.05,groove,x,24.3,24+i*.65)});
  for(const z of[28.6,30.6,32.6]){const x=-48.6,y=e+(b-x)*(r-e)/h;box(1.5,.12,.6,bdark,x,y-.02,z,{rz:-.56})}
  box(2.6,1.7,2,cop,-86.2,zs1(25.6)-.2,25.6);for(const s of[-.7,.7])cyl(.22,.22,1,alu,-86.2+s,zs1(25.6)+1.4,25.6,12)}

 // ================= Furnald: nine storeys, pale corner strips, lozenge panels, attic windows in a limestone band, low copper hips round a court
 {const X0=-107.6,X1=-88,XC=-95,Z0=47.8,Z1=89.3,A=59.5,C=77.7,T=22.1;
  const ROWS=[[6.7,1.72],[9.35,1.72],[12.05,1.65],[14.88,1.65],[17.65,1.6]],loz=[],oval=[],ros=[];
  // f: face, W: width, U: window centres, S: corner strips [from,to], o.low: bottom of the wall, o.arch: big arched ground-floor windows, o.base: omit windows below the ledge
  const side=(f,W,U,S,o={})=>{const H=[],L=[];
   for(const[y,h]of ROWS)for(const u of U){H.push({u,y,w:.98,h});sash(f,u,y,.98,h,.14);blk(f,u,y-.1,1.2,.11,.22,.02)}
   for(const u of U){L.push({u,y:4.28,w:.92,h:1.35});sash(f,u,4.28,.92,1.35,.16)}
   for(const u of o.low||[])for(const[y,h]of[[1.7,1.15],[-.9,1.3]]){if(y<(o.min??-9))continue;L.push({u,y,w:.98,h});sash(f,u,y,.98,h,.16);if(y<0)far(110,()=>{for(let i=1;i<6;i++)f.b(.02,h,.02,iron,u-.49+i*.163,y,-.04)})}
   for(const u of o.arch||[]){L.push({u,y:-.6,w:1.7,h:2.35,arch:1,t:.3});pane(f,u,-.6,1.7,3.2,.26);
    f.g(new THREE.TorusGeometry(1.03,.14,5,20,PI),lime,u,1.75,.02);for(const s of[-1,1])f.b(.28,2.35,.14,lime,u+s*1.03,-.6,.02);far(200,()=>{for(const v of[-.42,0,.42])f.b(.09,2.35+(v?.7:.82),.1,bdark,u+v,-.6,-.16);f.b(1.7,.12,.12,bdark,u,1.55,-.16);f.b(1.7,.1,.12,bdark,u,-.6,-.16)});blk(f,u,2.6,.3,.42,.2,.08)}
   wall(f,0,W,-9,6.1,L,lime,.3);if(o.jt!==0)courses(f,0,W,o.y0??-2.3,B-.4,.62,1.6,L,.01);courses(f,0,W,P,6.1,.63,1.9,L,.01);
   wall(f,0,W,6.1,20.1,H,brk,.3);
   for(const[a,b]of S){f.b(b-a,13.8,.36,lime,(a+b)/2,6.3,-.13);courses(f,a+.01,b-.01,6.6,20,.95,5,[],.055)}
   // bands: over the limestone storeys, a sill course, the lozenge frieze, the attic
   f.b(W+.3,.2,.32,lime,W/2,6.08,0);f.b(W+.12,.12,.2,lime,W/2,11.86,0);f.b(W+.12,.12,.2,lime,W/2,13.93,0);f.b(W+.36,.16,.36,lime,W/2,14.72,0);f.b(W+.3,.24,.34,lime,W/2,20.1,0);f.b(W+.5,.18,.5,lime,W/2,20.34,0);
   const V=[...U].sort((a,b)=>a-b),K=V.map(u=>({u,y:20.76,w:.92,h:1.04}));wall(f,0,W,20.52,T,K,lime,.3,.03);for(const u of V)sash(f,u,20.76,.92,1.04,.12);
   for(let i=0;i<=V.length;i++){const a=i?V[i-1]+.5:.35,b=i<V.length?V[i]-.5:W-.35,w=b-a-.2;if(w<.35)continue;blkB(f,(a+b)/2,20.8,Math.min(w,1.5),.98,.03,.035);(w<.8?oval:loz).push([...f.p((a+b)/2,21.29,.065),f.ry])}
   for(let i=0;i<V.length;i++){loz.push([...f.p(V[i],14.4,.02),f.ry+0,1,.62,1]);}
   row(f,.2,W-.2,.27,T+.62,.2,0,0,ros)};
  const bb=[],blkB=(f,u,y,w,h,d,o)=>bb.push([...f.p(u,y,o),f.ry,w,h,d]);
  const W=face(X0,Z0,-PI/2),N=face(X1,Z0,PI),So=face(X0,Z1,0),E1=face(X1,A,PI/2),E2=face(X1,Z1,PI/2),EC=face(XC,C,PI/2),S1=face(XC,A,0),N2=face(X1,C,PI);
  const LW=Z1-Z0,NW=X1-X0,NU=[2.5,4.75,NW/2,NW-4.75,NW-2.5],pav=[1.95,4.55,6.25,8.85],mid=[11.8,14.4,16.15,18.65,20.75],UW=[...pav,...mid,...mid.slice(0,-1).map(v=>LW-v),...pav.map(v=>LW-v)];
  side(W,LW,UW,[[0,.92],[9.95,10.8],[LW-10.8,LW-9.95],[LW-.92,LW]],{low:[...pav,11.8,LW-11.8,...pav.map(v=>LW-v)],arch:[15.6,19.05,22.45,25.9],y0:-3.3});
  side(N,X1-X0,NU,[[0,.92],[NW-.92,NW]],{jt:0});side(So,X1-X0,NU,[[0,.92],[NW-.92,NW]],{low:NU,min:-1,y0:-2.3});
  side(E1,A-Z0,[1.95,4.6,7.1,9.75],[[0,.92],[10.78,11.7]],{low:[4.6,7.1],min:-1});side(E2,Z1-C,[1.95,4.6,7,9.65],[[0,.92],[10.68,11.6]],{low:[1.95,4.6,7,9.65],min:-1});
  side(EC,C-A,[1.6,4.1,5.9,9.1,12.3,14.1,16.6],[],{jt:0});side(S1,X1-XC,[2.2,4.9],[[6.08,7]],{jt:0});side(N2,X1-XC,[2.1,4.8],[[0,.92]],{jt:0});
  if(bb.length)inst(new THREE.BoxGeometry(1,1,1).translate(0,.5,0),brk,bb);far(200,()=>{inst(LOZ,lime,loz);inst(OVAL,lime,oval);inst(DENT,lime,ros)});
  // core, base mouldings
  for(const[a,b,c,d]of[[X0,XC,Z0,Z1],[XC,X1,Z0,A],[XC,X1,C,Z1]]){box(b-a-.7,T+9,d-c-.7,bdark,(a+b)/2,-9,(c+d)/2);rings(a,b,c,d,[[T,T+.2,.12,lime],[T+.2,T+.55,.06,lime],[T+.55,T+.72,.3,lime],[T+.72,T+.86,.62,lime],[T+.86,T+1.12,1,lime],[T+1.12,T+1.28,1.08,lime]])}
  for(const[f,w]of[[W,LW],[So,NW],[E1,A-Z0],[E2,Z1-C]]){f.g(new THREE.CylinderGeometry(.22,.22,w+.3,12).rotateZ(PI/2),lime,w/2,B-.05,.02);f.b(w+.24,.14,.3,lime,w/2,B-.42,0);f.b(w+.24,.12,.3,lime,w/2,P-.12,0)}
  // water table that carries the limestone down to the Broadway pavement in front of the campus platform
  box(.56,2.2,LW+.1,lime,-107.84,-4.4,(Z0+Z1)/2);box(.6,.1,LW+.12,lime,-107.86,-2.25,(Z0+Z1)/2);courses(face(-108.12,Z0,-PI/2),0,LW,-3.75,-2.2,.62,1.6);
  // the long balcony over the middle of the Broadway front
  {const u=LW/2,w=7.3;W.b(w,.24,1.25,lime,u,6.1,.6);for(let i=0;i<4;i++){W.b(.34,.55,.9,lime,u-w/2+.3+i*(w-.6)/3,5.55,.42);W.b(.4,1.02,.34,lime,u-w/2+.2+i*(w-.4)/3,6.34,1.04)}W.b(w,.14,.3,lime,u,7.2,1.04);far(260,()=>{const q=[];for(let v=.6;v<w-.4;v+=.3)q.push(W.p(u-w/2+v,6.34,1.04));inst(new THREE.LatheGeometry([[.07,0],[.1,.08],[.05,.2],[.11,.45],[.05,.72],[.09,.86]].map(p=>new THREE.Vector2(...p)),8),lime,q)})}
  // copper gutter, its palmettes, the hips
  const pl=[],hd=[];for(const[f,w,a,b]of[[W,LW,-1.08,LW+1.08],[N,NW,-1.08,NW+1.08],[So,NW,-1.08,NW+1.08],[E1,A-Z0,-1.08,A-Z0+1.08],[E2,Z1-C,-1.08,Z1-C+1.08],[EC,C-A,1.1,C-A-1.1],[S1,7,1.1,8.08],[N2,7,-1.08,5.9]]){f.b(b-a,.6,.14,cop,(a+b)/2,T+1.28,1.03);f.b(b-a+.08,.07,.24,copper,(a+b)/2,T+1.28,1.03);f.b(b-a+.08,.07,.22,copper,(a+b)/2,T+1.85,1.03);row(f,a,b,.62,T+1.45,1.13,0,0,pl);row(f,a,b,2.4,T+1.98,1.08,0,0,hd)}
  far(260,()=>{inst(PALM,copper,pl);inst(new THREE.SphereGeometry(.17,7,6).scale(1,1.6,.8),copper,hd)});
  {const e=T+1.4,r=28.2,a=X0-1,b=X1+1,c=XC+1,n=Z0-1,s=Z1+1,v1=A+1,v2=C-1,xr=(a+c)/2,za=(n+v1)/2,zb=(v2+s)/2,xe=b-6.5,v=(x,y,z)=>[x,y,z];
   const KA=v(xr,r,za),KB=v(xe,r,za),KC=v(xr,r,zb),KD=v(xe,r,zb),J1=v(c,e,v1),J2=v(c,e,v2);
   poly([v(a,e,n),v(a,e,s),KC,KA],cop);poly([v(b,e,n),v(a,e,n),KA,KB],cop);poly([v(b,e,v1),v(b,e,n),KB],cop);poly([J1,v(b,e,v1),KB,KA],cop);poly([J2,J1,KA,KC],cop);poly([v(b,e,v2),J2,KC,KD],cop);poly([v(b,e,s),v(b,e,v2),KD],cop);poly([v(a,e,s),v(b,e,s),KD,KC],cop);
   // hipped dormers and two roof houses
   const K=(r-e)/6.7,DG=new THREE.CylinderGeometry(1.15,1.35,.55,6).rotateY(PI/6),D=[];
   const dm=(x,z,ry,t)=>{const y=e+t*K;D.push([x,y-.25,z,ry])};for(const z of[52.2,59.5,63.3,67.1,71.1,75.1,82.4])dm(-104.9,z,-PI/2,3.2);for(const x of[-101.8,-98.6,-95.5]){dm(x,49.4,PI,2.6);dm(x,87.6,0,2.7)}for(const z of[60.8,63.6,67.2,71,74.6])dm(-97.2,z,PI/2,3);dm(-94.6,57.9,0,2.6);dm(-94.4,79.2,PI,3.2);
   inst(new THREE.BoxGeometry(1.9,1.5,2.4).translate(0,.45,-.6),cop,D);inst(DG.clone().translate(0,1.4,-.4),cop,D);inst(new THREE.BoxGeometry(1.2,.95,.06).translate(0,.62,.62),glass,D);far(200,()=>inst(joinG([bx(1.32,.08,.08,0,.13,.66),bx(1.32,.08,.08,0,1.1,.66),bx(.08,1,.08,-.62,.62,.66),bx(.08,1,.08,.62,.62,.66),bx(.05,.95,.07,0,.62,.65)]),copper,D));
   for(const z of[55.6,78.4]){box(2.3,3.4,3.6,cop,-98.8,r-3,z);box(1.5,.1,2.8,bdark,-98.8,r+.42,z)}}
  addSolid([[X0,Z0],[X1,Z0],[X1,A],[XC,A],[XC,C],[X1,C],[X1,Z1],[X0,Z1]],-9,24)}
 flush();
}
