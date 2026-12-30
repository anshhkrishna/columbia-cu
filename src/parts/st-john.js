// The Cathedral Church of St. John the Divine, west part: the front on Amsterdam Avenue with its steps, both towers, the nave.
// The masonry mass is the survey's own shape with its generic windows turned off (photo, below); everything carved, glazed or roofed is added here.
// The crossing, choir and chapels are in st-john-east.js, the Close in st-john-close.js.
import {THREE,add,box,cyl,bar,tube,sphere,solid,inst,range,far,put,decal,lines,terrain,iron,dark,step,globe} from '../kit.js';
import {ash,pale,carve,soot,band,fresh,recess,hollow,lead,leadN,seam,bronzeD,teak,rise,og,solidG,ring,circle,face,win,spire,saint,figure,shrine,gallery,leaves,course,parapet,bud} from './st-john-kit.js';
const PI=Math.PI,T=-4.6;                                   // T: the floor at the doors
// bays 900 m wide: no windows from the shader. The Cathedral School is dark schist with limestone trim.
export const photo=[[/^Cathedral of Saint John the Divine/,3,[.405,.36,.275],1,0,-1,900],[/^The Cathedral School/,4,[.15,.145,.13],4,0,-1,3.4]];
// the ground of the Close. The survey terrain falls into the cellars here, so it is set from the wall feet of the surveyed buildings.
const lerp=(P,x)=>{let i=0;while(i<P.length-2&&P[i+1][0]<x)i++;const[a,p]=P[i],[b,q]=P[i+1];return p+(q-p)*Math.max(0,Math.min(1,(x-a)/(b-a)))};
export const level=(()=>{const L=[],S=(x,z,y)=>L.push([x,z,x,z,+y.toFixed(2)]);
 for(let z=345;z<=385;z+=5){const y=lerp([[345,-9.9],[365,-10.2],[385,-10.4]],z);L.push([150,z,155,z,y]);S(160,z,y+.1)}
 const s=[[165,-9.9],[175,-9.3],[200,-8.6],[230,-7.8],[250,-7.2],[305,-7.2],[325,-8.2],[340,-9.6],[345,-10.5]],foot=[[165,-10.8],[200,-11.3],[230,-12.3],[260,-14.6],[290,-17.3],[345,-17.7]];
 for(let x=165;x<=345;x+=5)for(let z=x<175?345:x<255?325:315;z<=405;z+=5){const g=lerp(s,x),k=Math.max(0,Math.min(1,(z-392)/20));S(x,z,g+(lerp(foot,x)-g)*k)}
 for(let x=255;x<=345;x+=5)for(let z=285;z<=310;z+=5)S(x,z,lerp([[255,-6.2],[290,-7.4],[320,-9],[345,-12]],x));
 for(let x=165;x<=185;x+=5)for(let z=400;z<=410;z+=5)S(x,z,-9.75);for(let z=400;z<=410;z+=5)S(160,z,-10.5); // the fountain's plaza stands five steps above the avenue
 return L})();
// the broad flight up from the avenue, and the platform before the doors
export const slabs=[{x0:159.8,x1:168.6,z0:303.4,z1:360.8,y0:-10.2,y1:T,ax:'x',steps:33},{x0:168.6,x1:176,z0:303.4,z1:360.8,y0:T},{x0:159.8,x1:163.6,z0:403.1,z1:407.2,y0:-10.44,y1:-9.7,ax:'x',steps:5},{x0:163.6,x1:165.4,z0:403.1,z1:407.2,y0:-9.7}];
export const places=[['The west front of St. John the Divine',168,332,26,'Five portals and a rose window forty feet across. The bronze doors in the middle were cast in Paris by the Barbedienne foundry.'],['The nave of St. John the Divine',225,332,34,'601 feet from the front doors to the last chapel. The roof ridge is 177 feet up.']];
export const stops=[['Cathedral steps',156,326,-1.57]];
export function paint(g,{R,Cn,Gn,As}){R(Cn,151.5,296,160.5,372);R(Gn,159.8,303.4,176,360.8);R(As,176,285.5,264,300.5);R(Cn,160,262,176,301)}

// ---- one portal: a block of wall between two piers with a splayed arch cut through it, orders stepping in, doors at the back
// c = middle, w = opening at the front, hs = straight part, k = arch, out = outline of the wall [[x,y]...] from bottom left over the top, zf front plane, zb wall behind, ei = how far the orders close in
function portal(F,c,w,hs,k,out,zf,zb,ei,n,fig=0){F.ex(ring(out,og(w,hs,k)),zf-zb,ash,c,T,zb);F.ex(ring(og(w,hs,k,.34),og(w,hs,k)),.22,band,c,T,zf);
 leavesOn(F,c,og(w,hs,k,.17).slice(1,-1),zf+.24,.42);
 const s=ei/n,dz=(zf-zb-.7)/n;for(let i=0;i<n;i++){const z1=zf-.15-i*dz;F.ex(ring(og(w,hs,k,-i*s+.02),og(w,hs,k,-(i+1)*s)),z1-zb,i%2?carve:pale,c,T,zb);if(i%2)leavesOn(F,c,og(w,hs,k,-(i+.5)*s).slice(1,-1),z1+.02,.3,carve);
  // shaft with a capital in each step of the splay
  for(const q of[-1,1]){const p=F.p(c+q*(w/2-(i+.4)*s),T,z1+.1),y0=i<fig?5.5:0;cyl(.13,.13,hs-y0,pale,p[0],T+y0,p[2],7);if(y0){cyl(.15,.17,1.75,pale,p[0],T,p[2],7);cyl(.19,.19,.12,carve,p[0],T+1.45,p[2],8)}cyl(.24,.13,.35,carve,p[0],T+hs-.3,p[2],7)}}
 // moulded plinth of the splay
 for(const q of[-1,1])for(let i=0;i<n;i++)F.b(s+.25,1.5,.5,pale,c+q*(w/2-(i+.5)*s),T,zf-.35-i*dz)}
const reliefG=new THREE.LatheGeometry([[.12,0],[.15,.7],[.05,.83],[.08,.93],[.001,1.05]].map(p=>new THREE.Vector2(...p)),5);
const leavesOn=(F,c,P,z,s,m=soot)=>far(180,()=>{const L=[];for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[d,e]=P[i],l=Math.hypot(d-a,e-b),n=Math.max(1,Math.round(l/s));for(let j=0;j<n;j++)L.push([...F.p(c+a+(d-a)*j/n,T+b+(e-b)*j/n,z),F.ry,s*.3,s*.3,.12])}inst(bud,m,L)});
// steep gable over a portal: crockets up the slopes, coping, medallion
function gable(F,c,hw,y0,y1,z,d){for(const s of[-1,1]){const l=Math.hypot(hw,y1-y0),a=Math.atan2(y1-y0,hw);F.g(new THREE.BoxGeometry(l+.3,.42,d+.3).rotateZ(-s*a),band,c+s*hw/2,(y0+y1)/2+.12,z+d/2);
  far(260,()=>{const n=Math.round(l/.95);for(let i=1;i<n;i++){const t=i/n;F.g(new THREE.OctahedronGeometry(1,0),soot,c+s*hw*(1-t),y0+(y1-y0)*t+.42,z+d*.8,{s:[.24,.34,.24]})}})}}
const petal=(F,x,y,z,r0,r1,w,a,t,m)=>{const h=r1-r0,q=ring(og(w,h*.32,1.15,0,5),og(w,h*.32,1.15,-t,5));const sc=h/(h*.32+rise(w,1.15)),g=solidG(q.map(p=>[p[0],p[1]*sc+r0]),.16);g.rotateZ(a);F.g(g,m,x,y,z)};
// ---- upper stage of a tower: tall blind lancets, slits, string course. so = the south tower's richer version
function towerStage(F,z,c,so,m=ash){for(const s of[-1,1]){const x=c+s*1.95,h=13.1;F.ex(ring(og(2.7,h-rise(2.7),1,.28),og(2.7,h-rise(2.7))),.34,m,x,21.3,z);F.fl(og(2.7,h-rise(2.7)),recess,x,21.3,z+.05);
   if(so){for(const q of[-.68,.68])F.ex(ring(og(1.2,8.6,1,0,4),og(1.2,8.6,1,-.12,4)),.22,pale,x+q,21.3,z+.05);F.g(new THREE.TorusGeometry(.62,.1,4,14),pale,x,32.3,z+.2)}
   win(F,x,so?25.4:26.6,.62,so?2.6:4.6,{type:1,e:.16,d:.3,z:z+.03});
   if(so)for(const q of[-.5,.5])win(F,x+q,36.6,.72,2.6,{type:1,e:.14,d:.25,z});else F.b(.42,2.2,.1,hollow,x,37.1,z+.04)}
  course(F,c-4.4,c+4.4,35.6,z,.3);far(400,()=>{for(const s of[-4,4])F.b(.28,14,.3,pale,c+s,21.3,z+.15)})}
const dbl=(F,x,y,w,h,z)=>{for(const s of[-1,1])F.ex(ring(og(w/2-.1,h-rise(w/2-.1),1,.05,4),og(w/2-.1,h-rise(w/2-.1),1,-.12,4)),.2,pale,x+s*w/4,y,z)};
const cloth=(g,W,H)=>{g.fillStyle='#b22234';for(let i=0;i<13;i++){g.fillStyle=i%2?'#f2efe8':'#a3202f';g.fillRect(0,H*i/13,W,H/13+1)}g.fillStyle='#27305e';g.fillRect(0,0,W*.4,H*7/13)},
 episc=(g,W,H)=>{g.fillStyle='#f2efe8';g.fillRect(0,0,W,H);g.fillStyle='#b3202f';g.fillRect(0,H*.4,W,H*.2);g.fillRect(W*.44,0,W*.12,H);g.fillStyle='#4a78a8';g.fillRect(0,0,W*.44,H*.4)};

function westFront(){const F=face(175.4,332.3,-PI/2),U=p=>(p-523)/13.8,Y=p=>T+(836-p)*.0816; // U, Y: read off a square-on photograph
 // --- piers: [middle, width, height of the lower block, z of the wall behind]
 const P=[[-26.2,2.7,.1],[-15.1,2.6,.1],[-8,2.4,0],[8,2.4,0],[15.1,2.6,.3],[26.2,2.7,.9]];
 for(const[u,w,zb]of P){const hi=Y(604),ce=Math.abs(u)<9,k=u>10?1.7:0;F.b(w,hi-T+3,3.3+k,ash,u,T-3,1.65+k/2);F.b(w+.35,.7,3.5+k,band,u,T-.1,1.7+k/2);F.b(w+.4,.38,3.6+k,soot,u,Y(768),1.75+k/2);F.b(w+.25,.3,3.5+k,band,u,Y(796),1.7+k/2);leaves(F,u-w/2,u+w/2,Y(790),3.4+k,.3);F.b(w+.3,.35,3.5+k,band,u,Y(668),1.7+k/2);
  F.b(w+.4,.45,3.7+k,soot,u,hi-.1,1.7+k/2);leaves(F,u-w/2,u+w/2,hi-.25,3.45+k);if(k)F.g(new THREE.BoxGeometry(w+.2,.4,2.4).rotateX(.7),band,u,21.9,2.6);
  shrine(F,u,hi+.3,2.25+k,1.7,4.1,7.4,soot,u<-10);
  F.b(w-.3,Y(262)-hi,1.7,ash,u,hi,.85);for(const y of[Y(505),Y(340)])F.b(w-.05,.3,1.9,band,u,y,.88);F.b(w+.25,.75,2.1,soot,u,Y(266),.95);leaves(F,u-w/2,u+w/2,Y(274),1.9);
  // small canopied niche high on the two middle piers
  if(ce){shrine(F,u,Y(385),2.05,1.15,2.7,3.6,band)}
  const a=F.p(u-w/2,0,0),b=F.p(u+w/2,0,3.3+k);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),T-3,hi)}
 // --- middle portal
 {const w=12.6,k=.85,hs=8.0,top=hs+rise(w,k),hw=6.8,yb=Y(668)-T,ya=Y(518)-T;portal(F,0,w,hs,k,[[-hw,0],[-hw,yb],[-6.6,yb],[0,ya],[6.6,yb],[hw,yb],[hw,0]],3.05,.2,2.1,6,5);gable(F,0,6.9,T+yb,T+ya,2.7,.5);
  const iw=w-4.2,ih=og(w,hs,k,-2.1);F.ex(ih,.3,pale,0,T,.1);
  // gable medallion with the arms of the See of New York between two shields; the crucifix on top
  {const y=Y(571);F.g(new THREE.TorusGeometry(1.05,.16,6,24),band,0,y,3.2);F.g(new THREE.CylinderGeometry(1,1,.12,24).rotateX(PI/2),recess,0,y,3.08);for(let i=0;i<8;i++){const a=i*PI/4;F.g(new THREE.TorusGeometry(.26,.06,4,8),pale,Math.cos(a)*.66,y+Math.sin(a)*.66,3.16)}F.b(.6,.8,.14,carve,0,y-.4,3.16);for(const s of[-1,1])F.ex([[-.4,.95],[.4,.95],[.4,.3],[0,-.2],[-.4,.3]],.16,carve,s*2.05,y-2.2,3.05);
   const t=Y(518);F.b(1,.9,.9,soot,0,t-.2,2.9);F.b(.7,.5,.7,pale,0,t+.6,2.9);F.b(.34,4.6,.3,pale,0,t+1,2.9);F.b(2,.34,.3,pale,0,t+4.1,2.9);saint(...F.p(0,t+2.1,3.15),2.1,pale,F.ry);F.b(1.5,.16,.14,pale,0,t+3.85,3.12)}
  // tympanum: the Lesser Rose behind the Majestas, sub-arches over each pair of doors, carved lunettes, frieze
  const ry=Y(690);F.g(new THREE.CircleGeometry(2.1,28),hollow,0,ry,.44);F.g(new THREE.TorusGeometry(2.15,.2,6,28),carve,0,ry,.55);for(let i=0;i<7;i++){const a=PI/2+i*2*PI/7;F.g(new THREE.TorusGeometry(.6,.1,5,14),pale,Math.cos(a)*1.38,ry+Math.sin(a)*1.38,.55)}F.g(new THREE.TorusGeometry(.62,.1,5,14),pale,0,ry,.55);saint(...F.p(0,ry-.9,.75),1.8,pale,F.ry);
  far(200,()=>{for(const s of[-1,1])for(const[x,y,q]of[[3,1.4,1.2],[2.7,-.5,1]])saint(...F.p(s*x,ry+y-1,.45),q,pale,F.ry)});
  for(const s of[-1,1]){const x=s*2.05,dh=5.6,dw=3.5,ah=rise(dw,.8);F.ex(ring(og(dw,dh+.75,.8,.3),og(dw,dh+.75,.8)),.75,carve,x,T,.4);F.fl(og(dw,dh+.75,.8),recess,x,T,.43);F.b(dw,.75,.3,pale,x,T+dh,.55);far(120,()=>{for(let i=0;i<9;i++)saint(...F.p(x-1.5+i*.375,T+dh+.03,.75),.66,pale,F.ry)});
   far(160,()=>{saint(...F.p(x,T+dh+.8,.55),1.7,pale,F.ry);for(const q of[-.8,.8])saint(...F.p(x+q,T+dh+.8,.52),1.15,pale,F.ry);for(let i=0;i<7;i++){const a=PI*(i+.5)/7;F.g(new THREE.TorusGeometry(.2,.07,4,8),carve,x+Math.cos(a)*1.55,T+dh+.8+Math.sin(a)*1.75,1.05)}});
   // bronze doors, 6 by 18 feet each: foliated frame and relief panels
   for(const q of[-1,1]){const u=x+q*.84;F.b(1.64,dh-.1,.16,bronzeD,u,T+.05,.52);far(140,()=>{for(const e of[-.76,0,.76])F.b(.12,dh-.2,.1,bronzeD,u+e,T+.1,.63);const L=[];for(let r=0;r<=7;r++)F.b(1.6,.11,.1,bronzeD,u,T+.12+r*.74,.63);for(let r=0;r<7;r++)for(const e of[-.38,.38]){for(const d of[-.15,.02,.16])L.push([...F.p(u+e+d,T+.24+r*.74,.61),F.ry+d*2,.42+((r*3+d*20|0)%3)*.05,.42+((r*5+e*8+d*30|0)%3)*.06,.3])}inst(reliefG,bronzeD,L)})}}
  F.b(.62,6.3,.7,pale,0,T,.75);F.b(.95,1.5,1,pale,0,T,.8);F.b(.8,.35,.9,carve,0,T+2.9,.85);figure(...F.p(0,T+3.25,1.2),2.3,pale,F.ry,1);F.b(.8,.5,.8,carve,0,T+5.7,.95);
  // the Portal of Paradise: tall figures down each jamb
  for(const s of[-1,1])for(let i=0;i<5;i++){const x=s*(6.05-i*.36),z=2.75-i*.42,p=F.p(x,T+2.35,z);cyl(.27,.15,.6,carve,p[0],T+1.75,p[2],8);figure(...p,2.72,pale,F.ry+s*-.55,i+(s>0?5:0));far(120,()=>{cyl(.1,.27,.4,carve,p[0],T+5.2,p[2],6)});
   // smaller figures climb the arch above the capitals
   far(120,()=>{for(const[dx,h]of[[.02,8.45],[.42,10]])saint(...F.p(s*(6.05-i*.36-dx),T+h,z+.12),1.25,pale,F.ry)})}}
 // --- the narrow bays either side of it: a low portal under a pierced parapet, flag on a corbel
 for(const s of[-1,1]){const c=s*11.55,w=4.4,k=.72,hs=7.1;portal(F,c,w,hs,k,[[-2.45,0],[-2.45,Y(655)-T],[2.45,Y(655)-T],[2.45,0]],2.6,.2,.95,3);F.ex(og(w,hs,k,-.95),.25,pale,c,T,.1);F.b(2.3,5,.14,teak,c,T+.05,.45);F.b(2.9,.45,.35,pale,c,T+5.05,.55);far(140,()=>{F.b(.06,5,.06,dark,c,T,.55);for(const y of[.9,2.4,3.9])for(const q of[-1,1]){F.b(.95,.09,.05,iron,c+q*.58,T+y,.54);F.b(.3,.3,.05,iron,c+q*.8,T+y-.1,.535)}for(const q of[-.7,0,.7])saint(...F.p(c+q,T+5.55,.5),1.3,pale,F.ry)});
  F.b(5,.5,2.9,band,c,Y(655)-.1,1.45);leaves(F,c-2.4,c+2.4,Y(655)-.2,2.9);parapet(F,c-2.4,c+2.4,Y(652),2.6,1.25);
  far(260,()=>{for(const q of[-1.3,1.3])F.g(new THREE.TorusGeometry(.32,.05,4,12),pale,c+q,Y(673),2.62)});
  const fy=Y(655);F.b(.55,1,.9,carve,c,fy-.5,2.9);{const a=F.p(c,fy+.4,3),b=F.p(c,fy+2.6,5);bar(a,b,.045,dark);far(260,()=>decal(s<0?cloth:episc,190,100,1.9,1.05,...F.p(c-.0,fy+1.35,4.95),0,{double:1,far:260}))}
  // gallery, the two-light grisaille window in its deep arch, a little star window on top
  gallery(F,c-2.35,c+2.35,Y(605),4.6,.1,2);course(F,c-2.4,c+2.4,Y(540),.1,.5);
  win(F,c,Y(527),3.1,Y(384)-Y(527),{k:.95,d:.5,e:.25,z:.1});{const h=Y(360)-Y(527);F.ex(ring([[-2.4,0],[-2.4,h+1.2],[2.4,h+1.2],[2.4,0]],og(4.1,h-rise(4.1,.95),.95)),1,ash,c,Y(527),.05);F.ex(ring(og(4.1,h-rise(4.1,.95),.95,.26),og(4.1,h-rise(4.1,.95),.95)),.2,band,c,Y(527),1.05);far(400,()=>{for(const q of[-1,1])for(const e of[1.95,1.7]){const p=F.p(c+q*e,0,e>1.8?.85:.6);cyl(.12,.12,h-3.6,pale,p[0],Y(527),p[2],7)}})}
  star(F,c,Y(319),.62,.12,1);F.b(4.8,Y(282)-Y(342),.7,ash,c,Y(342),.4);star(F,c,Y(319),.95,.76,1);course(F,c-2.4,c+2.4,Y(346),.6,.3)}
 // --- the great rose in its pointed arch
 {const y=Y(436),R=5.75;F.g(new THREE.CircleGeometry(R,48),lead,0,y,.42);F.ex(circle(R+.75,44),.36,ash,0,y,.04,[]);F.g(new THREE.TorusGeometry(R+.32,.34,8,56),pale,0,y,.55);F.g(new THREE.TorusGeometry(R+.75,.16,6,56),carve,0,y,.5);leavesRound(F,y,R+.55);
  F.g(new THREE.TorusGeometry(1,.2,6,24),pale,0,y,.52);F.g(new THREE.TorusGeometry(.5,.12,5,16),pale,0,y,.5);
  far(700,()=>{for(let i=0;i<12;i++){petal(F,0,y,.44,1.05,3.7,1.5,i*PI/6,.13,pale);petal(F,0,y,.44,1.9,R-.05,2.35,(i+.5)*PI/6,.15,pale)}for(let i=0;i<24;i++){const a=(i+.5)*PI/12;F.g(new THREE.TorusGeometry(.5,.09,4,12),pale,Math.cos(a)*(R-.62),y+Math.sin(a)*(R-.62),.5)}});
  const w=12.4,y0=Y(544),yt=Y(306)-y0,hs=yt-rise(w,.8);F.ex(ring([[-6.85,0],[-6.85,Y(282)-y0],[6.85,Y(282)-y0],[6.85,0]],og(w,hs,.8)),1.35,ash,0,y0,.02);F.ex(ring(og(w,hs,.8,.3),og(w,hs,.8)),.24,band,0,y0,1.37);F.ex(ring(og(w,hs,.8),og(w,hs,.8,-.45)),.95,pale,0,y0,.02);
  far(300,()=>{for(const s of[-1,1]){const q=ring(og(w,hs,.8,.3),og(w,hs,.8));star(F,s*4.75,Y(316),1.05,1.42)}});leavesTop(F,og(w,hs,.8,.15).slice(1,-1),y0,1.64)}
 gallery(F,-6.7,6.7,Y(605),4.6,.1,6);course(F,-6.8,6.8,Y(540),.1,.5);F.b(13.4,.5,2.8,band,0,Y(609),1.4);
 // --- tower bays: gabled portals with two doors, gallery, lancets
 for(const s of[-1,1]){const c=s*20.65,zb=s>0?.9:.1,dz=s>0?1:0,w=8.6,k=.8,hs=7.6,hw=4.35,yb=Y(668)-T,ya=Y(583)-T;portal(F,c,w,hs,k,[[-hw,0],[-hw,yb],[0,ya],[hw,yb],[hw,0]],2.9+dz,zb,1.5,4);gable(F,c,4.5,T+yb,T+ya,2.5+dz,.5);F.ex(og(w,hs,k,-1.5),.25,pale,c,T,zb);
  star(F,c,Y(628),.7,2.93+dz);{const t=Y(583);F.b(.8,.9,.8,soot,c,t-.1,2.7+dz);saint(...F.p(c,t+.8,2.7+dz),2.2,s<0?soot:pale,F.ry)}
  const ry=Y(706);F.g(new THREE.CircleGeometry(1.35,20),hollow,c,ry,zb+.28);F.g(new THREE.TorusGeometry(1.4,.17,5,22),carve,c,ry,zb+.36);for(let i=0;i<6;i++){const a=i*PI/3;F.g(new THREE.TorusGeometry(.4,.07,4,10),pale,c+Math.cos(a)*.85,ry+Math.sin(a)*.85,zb+.36)}
  for(const q of[-1,1]){const x=c+q*1.35;F.ex(ring(og(2.2,5.3,.8,.22),og(2.2,5.3,.8)),.5,carve,x,T,zb+.2);F.fl(og(2.2,5.3,.8),recess,x,T,zb+.27);F.b(2,4.7,.14,teak,x,T+.05,zb+.36);F.b(2.2,.5,.25,pale,x,T+4.75,zb+.4);far(140,()=>{F.b(.06,4.7,.05,dark,x,T,zb+.46);for(const y of[.8,2.2,3.6])for(const e of[-.5,.5])F.b(.8,.09,.05,iron,x+e,T+y,zb+.45);saint(...F.p(x,T+5.3,zb+.4),1.3,pale,F.ry)});
   // figures carved on the north; the south portal still has its uncut blocks
   for(let i=0;i<3;i++){const p=F.p(c+q*(4.05-i*.4),T+2.2,2.55+dz-i*.45);if(s<0)figure(...p,2.4,pale,F.ry-q*.6,i);else F.b(.5,2,.45,pale,c+q*(4.05-i*.4),T+2.5,2.5+dz-i*.45);F.b(.42,.6,.42,carve,c+q*(4.05-i*.4),T+1.6,2.5+dz-i*.45)}}
  F.b(.5,5.6,.5,pale,c,T,zb+.5);F.b(.75,1.4,.75,pale,c,T,zb+.55);figure(...F.p(c,T+2.6,zb+.95),1.9,pale,F.ry,2);
  F.b(9.4,.5,2.7+dz-zb,band,c,Y(609),(2.7+dz+zb)/2);gallery(F,c-4.6,c+4.6,Y(605),4.6,zb,5);course(F,c-4.6,c+4.6,Y(540),zb,.5);towerStage(F,zb,c,s>0)}
 // --- cornice along the top, and the stepped gable of the nave behind it
 for(const[a,b,z]of[[-24.9,-16.4,.1],[-13.8,13.8,1],[16.4,24.9,.9]]){F.b(b-a,1.2,.7,ash,(a+b)/2,Y(282),z);course(F,a,b,Y(274),z,.55,soot)}
 {const G=face(177.45,332.4,-PI/2),y0=40.8,st=[[-9.6,0],[-9.6,2.1]];for(let i=0;i<5;i++){const x=-9.6+i*.95,y=2.1+i*.95;st.push([x+.0,y],[x+.95,y+.0],[x+.95,y+.95])}st.push([-4.85,7]);for(let i=0;i<0;i++);const pr=[[-9.7,0],[-9.7,1.6]];for(let i=0;i<8;i++){const x=-9.7+i*.72,y=1.6+i*.78;pr.push([x+.72,y],[x+.72,y+.78])}pr.push([-3.9,8.0],[0,11.6]);const full=[...pr,...pr.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];G.ex(full,.75,ash,0,y0,.05);
  for(const x of[-1.35,1.35])win(G,x,y0+2.3,.6,2.2,{type:1,e:.15,d:.25,z:.8});G.b(11,.25,.3,band,0,y0+5.4,.9);star(G,0,y0+9.2,.8,.82)}}
const leavesRound=(F,y,r)=>far(260,()=>{const L=[];for(let i=0;i<72;i++){const a=i*PI/36;L.push([...F.p(Math.cos(a)*r,y+Math.sin(a)*r,.62),F.ry,.15,.15,.12])}inst(bud,soot,L)});
const leavesTop=(F,P,y,z)=>far(260,()=>{const L=[];for(let i=2;i<P.length-1;i++){const[a,b]=P[i-1],[d,e]=P[i],n=Math.round(Math.hypot(d-a,e-b)/.5);for(let j=0;j<n;j++)L.push([...F.p(a+(d-a)*j/n,y+b+(e-b)*j/n,z),F.ry,.16,.16,.12])}inst(bud,soot,L)});
// six-pointed star carved in a roundel; lit = glazed
const star=(F,x,y,r,z,lit)=>{F.g(new THREE.CircleGeometry(r*.62,12),lit?lead:hollow,x,y,z+.05);const P=[];for(let i=0;i<12;i++){const a=PI/2+i*PI/6,q=i%2?r*.72:r*1.15;P.push([Math.cos(a)*q,Math.sin(a)*q])}F.ex(P,.16,carve,x,y,z,[circle(r*.5,12)]);};

// ---- the other sides of the towers, and the stage above the cornice that only the south tower has
function towers(){for(const[F,z,so]of[[face(183.4,362.15,0),0,1],[face(183.0,304.35,PI),0,0]]){const c=0; // outward faces, south and north
  course(F,-4.4,4.4,14.6,z,.45);gallery(F,-4.3,4.3,14.9,4.4,z,4);course(F,-4.4,4.4,19.7,z,.45);towerStage(F,z,c,so);win(F,0,-.5,5.2,12.4,{k:.9,z,d:.6});course(F,-4.4,4.4,40.4,z,.5,soot);F.b(9.4,1,.5,soot,0,T-.6,z+.25);
  for(const s of[-1,1]){F.b(2.4,20,2.6,ash,s*5.6,T-6,z+1.3);F.b(2.6,.4,2.9,soot,s*5.6,14,z+1.4);shrine(F,s*5.6,14.4,z+1.5,1.6,3.9,7,soot,1);F.b(2.7,.35,2.9,soot,s*5.6,T+5.4,z+1.35);F.b(2.7,.5,2.8,soot,s*5.6,40.7,z+.6)}
  const a=F.p(-6.8,0,0),b=F.p(6.8,0,2.6);solid(a[0]<b[0]?a[0]:b[0],a[0]<b[0]?b[0]:a[0],Math.min(a[2],b[2]),Math.max(a[2],b[2]),-14,14)}
 // east faces, above the nave aisles
 for(const[z,so]of[[353.2,1],[311.5,0]]){const F=face(189.6,z,PI/2);course(F,-3.6,3.6,35.6,.05,.3);course(F,-4,4,40.4,.05,.45,soot);for(const s of[-1,1])win(F,s*1.7,26.6,.7,4.4,{type:1,e:.2,d:.3,z:.05})}
 // south tower above the cornice: twin belfry openings under gables, then the stumps where work stopped in 1992
 for(const[F,w]of[[face(175.3,352.9,-PI/2),7.4],[face(182.6,360.85,0),5.8],[face(189.15,352.9,PI/2),7.4],[face(182.4,347.65,PI),4.4]]){const q=w/4,oy=42.6;for(const s of[-1,1]){const x=s*q,ow=w*.3;F.fl(og(ow,3.1),hollow,x,oy,.06);F.ex(ring(og(ow,3.1,1,.22),og(ow,3.1)),.45,fresh,x,oy,0);dbl(F,x,oy,ow,4.2,.06);F.b(ow+.4,.7,.35,fresh,x,oy-.75,.18);
    const gw=ow*.62;F.ex(ring([[-gw,0],[0,3.4],[gw,0]],[[-gw+.3,0],[0,2.4],[gw-.3,0]]),.4,fresh,x,oy+3.4,.05);F.g(new THREE.TorusGeometry(ow*.2,.08,4,10),fresh,x,oy+4.7,.25)}
   for(const x of[-w/2,0,w/2])F.b(.34,7.6,.45,fresh,x,oy-.6,.2);F.b(w+.6,.3,.5,fresh,0,oy+6.9,.22);course(F,-w/2,w/2,oy+7.4,0,.5,fresh)}
 // clustered shafts of the unbuilt stage, standing on the tower top
 for(const[x,z]of[[177,352.9],[182.4,348.9],[182.4,357.2],[187.8,352.9]])for(const[a,b]of[[0,0],[.55,.2],[-.55,.2],[.2,-.5],[-.2,.5]])box(.42,3.6+a*.6,.42,fresh,x+a,53.4,z+b);
 for(const[x,z]of[[177,347.6],[177,358.6],[187.8,347.4],[187.6,358.6]]){for(let i=0;i<5;i++)box(.4,4.6-i*.25,.4,fresh,x+(182.4-x)*(.16+i*.07),53.4,z+(353-z)*.12);for(const[a,b]of[[.9,.1],[.1,.9]])box(.5,4.9,.5,fresh,x+Math.sign(182.4-x)*a*1.6,53.4,z+Math.sign(353-z)*b*1.6)}
 // a grey access roof on the north tower
 box(9.4,.12,9.6,stoneRoof,183,41.02,311.4);box(2.2,2,2.2,ash,185.4,41,314.4)}
const stoneRoof=seam;

// ---- the nave: eight narrow bays a side in four pairs. Chapel windows below, clerestory above, flying buttresses with spires between
function nave(){const zC=(s,x)=>s>0?354.61-(x-190)*.0112:310.21-(x-190)*.0115,zK=(s,x)=>s>0?348.63-(x-192)*.009:317.46-(x-192)*.009;
 const E=[[189.8,196.4],[197.8,204],[208,214.7],[216.1,222.4],[226.3,232.9],[234.2,240.7],[244.6,251.2]],major=[205.9,224.4,242.5],minor=[197.1,215.4,233.5,252];
 for(const s of[1,-1]){const ry=s>0?0:PI,R=face(220,s>0?341.7:323.35,ry),lx=x=>s>0?x-220:220-x;
  E.forEach(([a,b],i)=>{const C=face(220,zC(s,(a+b)/2)+s*.075,ry),K=face(220,zK(s,(a+b)/2)+s*.075,ry),c=lx((a+b)/2),w=b-a,x0=c-w/2,x1=c+w/2;
   if(!(s>0&&i===0))win(C,c,i===6?-1.5:.2,w*.66,i===6?12:10.6,{k:.85,d:.7,e:.32});
   else win(C,c,.2,w*.55,10.6,{k:.85,d:.7,e:.3});
   course(C,x0,x1,13.1,0,.4);parapet(C,x0,x1,13.75,.05,1.2);C.b(w,.5,.4,soot,c,-4.8,.2);far(300,()=>{C.fl(og(1.5,1.2,.8),hollow,c,-7.6,.04);C.ex(ring(og(1.5,1.2,.8,.2),og(1.5,1.2,.8)),.25,pale,c,-7.6,0)});
   win(K,c,17.2,w*.72,17.6,{k:.85,d:.7,e:.36});course(K,x0,x1,35.5,0,.35);
   R.b(w,.4,.6,soot,c,41.3,.2);parapet(R,x0,x1,41.7,.3,1.3,band);
   // gabled dormer behind the parapet
   {const zz=s>0?339.6:325.4,yy=43.4;add(solidG([[-.75,0],[.75,0],[.75,1],[0,2.1],[-.75,1]],1.8),leadN,(a+b)/2,yy,s>0?zz:zz-1.8+0,{});}});
  // buttress fronts: set-offs, gabled caps, spires
  for(const x of[...major.map(v=>[v,3.7,1]),...minor.map(v=>[v,1.25,0])]){const[c,w,M]=x,u=lx(c),C=face(220,zC(s,c),ry),K=face(220,zK(s,c),ry);for(const[y,d]of[[5.6,.3],[13.3,.35],[22.5,.2]])C.b(w+.2,.32,d+.6,band,u,y,-.2);C.b(w+.25,1.4,.5,soot,u,-5,.1);
   for(const q of M?[-1.5,1.5]:[0]){const cw=M?.85:1.25;C.g(solidG([[-cw/2-.12,0],[cw/2+.12,0],[0,1.9]],4.2),band,u+q,32.4,-3.9);far(300,()=>spire(...C.p(u+q,34.2,-.1),.35,.9));
    const g=1.9;K.g(solidG([[-cw/2-.12,0],[cw/2+.12,0],[0,1.7]],5),band,u+q,38.9,-4.7);
    // carved gablet and niche on the face of each buttress
    far(300,()=>{C.ex(ring([[-.42,0],[0,1.5],[.42,0]],[[-.25,0],[0,.9],[.25,0]]),.16,soot,u+q,29.8,.02)})}
   if(M){const p=K.p(u,0,-1);const Q=[p[0],p[2]];box(1.6,1.4,1.6,ash,Q[0],44.4,Q[1]);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])spire(Q[0]+a*.85,43.5,Q[1]+b*.85,.6,3.4);for(let i=0;i<4;i++){const F=face(Q[0],Q[1],i*PI/2);F.fl(og(.7,2.6),hollow,0,40.2,1.55);F.ex(ring([[-.7,0],[0,1.7],[.7,0]],[[-.4,0],[0,1],[.4,0]]),.2,soot,0,43.9,1.4)}spire(Q[0],45.8,Q[1],1.5,8)}
   else{const p=K.p(u,0,.6);box(1,1.7,1,ash,p[0],38.6,p[2]);spire(p[0],40.3,p[2],.95,5.2)}}}
 // roof: pale standing-seam copper over the survey's planes
 for(const[z0,s]of[[341.95,1],[323.15,-1]]){const zr=332.4,dy=9.9,dz=Math.abs(z0-zr),a=Math.atan2(dy,dz),l=Math.hypot(dy,dz);add(new THREE.BoxGeometry(83.4,.12,l),leadN,219.2,41.6+dy/2+.13,(z0+zr)/2,{rx:s*a});
  far(500,()=>{const L=[];for(let x=178;x<=260.8;x+=.92)L.push(x);const g=new THREE.BoxGeometry(.07,.1,l-.1).rotateX(s*a);inst(g,seam,L.map(x=>[x,41.6+dy/2+.24,(z0+zr)/2]))})}
 box(83.4,.3,.5,seam,219.2,51.5,332.4)}

// ---- rails on the steps, lamps by the doors, the notice boards
function steps(){const R=[307,316.6,323.6,341,348,357.4];far(220,()=>{for(const z of R){const y=x=>T+(x-168.6)*(10.2+T)/8.8;const x0=(()=>{let x=167.6;while(x>160.4&&y(x)>terrain(x,z)+.1)x-=.4;return x})();if(167.8-x0<1)continue;for(const s of[-.32,.32]){tube([[x0-.3,y(x0)+.92,z+s],[x0,y(x0)+1,z+s],[168.4,y(168.4)+1,z+s],[168.8,T+1,z+s]],.028,dkRail,6);for(let x=x0;x<168.7;x+=1.7)cyl(.03,.03,1,vPost,x,y(x),z+s,6)}}});
 far(200,()=>{for(const z of[317.2,347.4]){box(.1,1.5,1.1,dark,171.98,T+1.6,z);lines(['CATHEDRAL','CHURCH OF','SAINT JOHN','THE DIVINE'],1,1.35,171.92,T+2.35,z,-PI/2,260,{color:'#efe9da',shade:'#0000'})}})}
const dkRail=iron,vPost=bronzeD;
export default function build(){westFront();towers();nave();steps()}
