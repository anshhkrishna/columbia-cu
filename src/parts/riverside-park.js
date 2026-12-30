// Sakura Park (Olmsted Brothers, 1934): two linden walks joined by a loop at the north, a lawn of cherry trees with a bandstand at its head, the buttressed
// retaining wall above Claremont Avenue, General Butterfield by Gutzon Borglum (1918) and the stone lantern given by Tokyo in 1960.
import {THREE,add,box,cyl,inst,far,fence,bench,hedge,solid,addSolid,slabs,terrain,groundAt,step,iron,gran,hedgeM,lines,stone,range} from '../kit.js';
import {seat,F,grey,greyT,greyD,slate,terne,seam,verd,bz,blackI,octG,cylG,pyrG,ext,parkLamps,bushes,blob} from './riverside-kit.js';
const PI=Math.PI,E=PI/2,BX=-267,BZ=-583.8;
export const drop=[[BX,BZ]];
const lerp=(L,z)=>{if(z<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(z<=L[i][0]){const[a,p]=L[i-1],[b,q]=L[i];return p+(q-p)*(z-a)/(b-a)}return L[L.length-1][1]};
// Claremont's pavement, and the park above it
const ST=[[-620,-10.3],[-610,-9.9],[-600,-9.6],[-590,-9.3],[-580,-8.9],[-570,-8.3],[-560,-7.7],[-550,-7.1],[-540,-6.5],[-530,-5.9],[-520,-5.4],[-510,-5],[-500,-4.7],[-490,-4.4]],PK=[[-620,-6.3],[-600,-5.95],[-580,-5.8],[-560,-5.6],[-540,-5.3],[-520,-4.95],[-500,-4.45],[-490,-4.35]];
export const level=[];for(let z=-615;z<=-495;z+=5)for(const x of[-240,-235])level.push([x-.1,z-.1,x+.1,z+.1,lerp(ST,z)+.02]);
const WX=-239.7,Z0=-613,Z1=-494.6;
for(let z=Z0;z<Z1;z+=10){const b=Math.min(Z1,z+10);slabs.push({x0:-245.3,x1:WX,z0:z,z1:b,y0:lerp(PK,z),y1:lerp(PK,b),ax:'z',steps:0,look:1})}
slabs.push({x0:BX-3.3,x1:BX+3.3,z0:BZ-3.3,z1:BZ+3.3,y0:-4.3,y1:-4.3,ax:'z',steps:0,look:1});
export function paint(g,{R,line,Gs,Cn,Gn}){R(Gs,-300,-624,-240,-490.6);g.strokeStyle=Cn;g.lineWidth=2.8;
 for(const L of[[[-250.5,-499],[-250.2,-584.8],[-250.5,-591.1],[-251.8,-596.5],[-254.1,-600.8],[-256.4,-603.1],[-259.9,-605.3],[-264.5,-607.1],[-269.7,-607.3],[-278.1,-603.7],[-280.6,-601.6],[-283.7,-596.5],[-285,-588.4],[-285,-584.6],[-283.9,-500.6],[-250.7,-501]],[[-300.6,-505.2],[-283.9,-505.2]],[[-300.6,-584.6],[-250.2,-584.8]],[[-279.6,-602.4],[-299.7,-620.2]],[[-255.4,-602.1],[-247.5,-609.4],[-247.5,-624]],[[-284.8,-500.4],[-284.8,-487]],[[-250.6,-500],[-250.6,-487]]]){line(L);g.stroke()}
 g.fillStyle=Cn;g.beginPath();g.arc(BX,BZ,5.6,0,7);g.fill();R(Cn,-254,-505,-245.4,-496.6);R(Cn,-240,-621,-228.8,-486);R(Cn,-306.6,-628,-300.6,-487)}
export const places=[['The Sakura Park bandstand',BX,BZ+3,11,'The Manhattan School of Music across Claremont Avenue has given concerts here.'],['General Daniel Butterfield',-249.5,-501,6,'Bronze by Gutzon Borglum, 1918, the sculptor of Mount Rushmore. The general is credited with the bugle call Taps.'],['The Tokyo lantern',-280.8,-509,5,'A stone lantern given by the city of Tokyo in 1960. Sakura means cherry blossom; the trees came from Japan in 1912.']];
export const stops=[['Sakura Park',-267,-560,PI]];
// lindens in rows along both walks, cherries over the lawn
let sd=9;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
export const trees=[];for(let z=-577;z<=-509;z+=8.5)for(const x of[-287.7,-280.8,-253.6,-247.1])trees.push([x+rnd()*.5,z+rnd()*.8,10+rnd()*2.5,0]);
for(const[x,z]of[[-274,-568],[-261,-565],[-267.5,-556],[-275,-547],[-260,-545],[-268,-536],[-276,-526],[-260.5,-524],[-268,-515],[-292,-520],[-294,-536],[-293,-552],[-294,-568],[-291,-596],[-262,-613],[-274,-613]])trees.push([x,z,5+rnd()*1.6,3]);
const IVY=stone(7,'#4a5a2a',{scale:.9,k:.9,bump:1.2}),wallM=stone(5,'#8f897b',{scale:.3,k:.6,bump:.6});
const sph=new THREE.SphereGeometry(1,14,10),lath=(p,s=12)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),s);

const LV=[],wall=()=>{ // retaining wall: battered granite with a buttress every 8.2 m, ivy hanging over it, the strip of planting behind
 for(let z=Z0;z<Z1-.1;z+=8.2){const b=Math.min(Z1,z+8.2),m=(z+b)/2,L=b-z,lo=lerp(ST,m)-1.6,a=lerp(PK,z),c=lerp(PK,b),hi=(a+c)/2;box(.9,hi+1-lo,L,wallM,WX-.1,lo,m);box(1.15,.24,L+.02,greyT,WX-.1,hi+1,m);
  const h=hi-lo;if(h>2.1){const f=F(WX+.3,b,E);f.b(1.3,h+.3,1.3,wallM,0,lo,.3);f.wedge(1.3,.9,1.25,greyT,0,hi+.1,.05);f.b(1.4,.18,1.45,greyT,0,lo+h*.5,.35)}
  add(new THREE.BoxGeometry(5.4,.8,Math.hypot(L,c-a)),IVY,-242.85,hi-.33,m,{rx:-Math.atan2(c-a,L)});
  // ivy: a ragged curtain of leaves from the coping, thicker in some bays than others
  for(let i=0;i<9;i++){const zz=z+.4+rnd()*(L-.8),d=.25+rnd()*Math.min(1.5,h*.38);LV.push([WX+.4,hi+.95-d,zz,0,d,.5+rnd()*.7,Math.round(46+d*50),1])}
  for(let i=0;i<4;i++){const r=.45+rnd()*.4;const x=-244.4+rnd()*3.4,zz=z+(i+.5)*L/4,yy=lerp(PK,zz);add(blob,hedgeM,x,yy+.25,zz,{s:[r*1.15,r*.75,r*1.15]});LV.push([x,yy+.3,zz,r*1.25,r*.85,r*1.25,60])}}
 addSolid([[WX-.6,Z0],[WX+.4,Z0],[WX+.4,Z1],[WX-.6,Z1]],-13,-3.2);
 // the ends turn the corner
 for(const[z,y]of[[Z0,PK[0][1]],[Z1,PK[7][1]]]){box(6,Math.abs(y+13)+1,.8,wallM,-242.4,-13,z);box(6.1,.24,1,greyT,-242.4,y+1,z)}
 far(200,()=>fence([[-245.6,-611],[-245.6,-507]],{h:1,gap:.32,finial:false}))};
const south=()=>{ // 122nd Street front: two low walls with a hedge between, broken by the steps
 for(const[a,b]of[[-299.6,-286.6],[-283,-252.4],[-248.8,-240]])for(const[z,h]of[[-491.2,.75],[-494.6,.55]]){const y=terrain((a+b)/2,z);box(b-a,h+1.4,.45,wallM,(a+b)/2,y-1.4,z);box(b-a+.16,.16,.6,greyT,(a+b)/2,y+h,z);solid(a,b,z-.25,z+.25,y-2,y+h)}
 for(const[a,b]of[[-299,-287.4],[-282.4,-253]])hedge(a,-494.1,b,-491.7,.95);
 for(const x of[-284.8,-250.6]){for(let i=0;i<3;i++)box(3.3,.16,.42,step,x,terrain(x,-492.9)-.04+.01*i,-492.2-i*.7);for(const s of[-1,1]){const y=terrain(x+s*1.9,-491.2);box(.75,1.35,.75,wallM,x+s*2,y-.2,-491.2);box(.95,.18,.95,greyT,x+s*2,y+1.15,-491.2)}}
 // iron fence on the Drive, open at the three path mouths
 far(240,()=>{for(const[a,b]of[[-622,-619],[-615.6,-586.8],[-582.4,-507.4],[-503,-491.4]])fence([[-300.3,a],[-300.3,(a+b)/2],[-300.3,b]],{h:1.05,gap:.3,base:.22,finial:false})})};
const bandstand=()=>{const f=F(BX,BZ,0),y=-4.95,fl=-4.3,ev=-.35,r=3.25;
 f.g(octG,grey,0,y-.1,0,[4.5,.55,4.5]);f.g(octG,greyT,0,y+.3,0,[4.05,.4,4.05]);f.g(octG,step,0,fl-.12,0,[3.7,.24,3.7]);
 for(let i=0;i<8;i++){const a=(i+.5)*PI/4,x=r*Math.sin(a),z=r*Math.cos(a),q=f.p(x,0,z);f.g(cylG,blackI,x,fl+2,z,[.075,4,.075]);f.g(octG,blackI,x,fl+.18,z,[.16,.36,.16]);f.g(octG,blackI,x,ev-.15,z,[.15,.2,.15]);solid(q[0]-.12,q[0]+.12,q[2]-.12,q[2]+.12,fl-1,ev);
  const h=F(BX,BZ,i*PI/4),w=2*r*Math.sin(PI/8);h.b(w,.22,.12,blackI,0,ev-.2,r*Math.cos(PI/8));far(140,()=>{for(let k=0;k<5;k++)h.b(.03,.4,.03,blackI,(k-2)*.42,ev-.6,r*Math.cos(PI/8));h.b(w,.03,.03,blackI,0,ev-.62,r*Math.cos(PI/8))})}
 const seg=(r0,y0,r1,y1,m)=>add(new THREE.CylinderGeometry(r1,r0,y1-y0,8,1).rotateY(PI/8),m,BX,(y0+y1)/2,BZ);seg(3.95,ev,3.95,ev+.14,blackI);seg(3.98,ev+.12,.72,ev+1.75,slate);
 far(260,()=>{for(let i=0;i<8;i++)for(const d of[-.5,0]){const a=(i+.5+d)*PI/4,k=d?Math.cos(PI/8):1,A=[3.98*k,ev+.16],B=[.72*k,ev+1.79],l=Math.hypot(A[0]-B[0],B[1]-A[1]);const h=F(BX,BZ,a);h.b(.07,.05,l,seam,0,(A[1]+B[1])/2-.03,(A[0]+B[0])/2,{rx:Math.atan2(A[1]-B[1]>0?0:B[1]-A[1],A[0]-B[0])})}});
 // louvred cupola in green paint
 seg(.74,ev+1.7,.74,ev+1.95,verd);seg(.6,ev+1.95,.6,ev+2.85,verd);seg(.85,ev+2.85,.85,ev+2.95,verd);seg(.86,ev+2.95,.08,ev+3.55,slate);add(sph,verd,BX,ev+3.62,BZ,{s:[.11,.14,.11]});add(cylG,blackI,BX,ev+3.9,BZ,{s:[.02,.5,.02]});
 far(140,()=>{for(let i=0;i<8;i++){const h=F(BX,BZ,i*PI/4);for(let k=0;k<5;k++)h.b(.34,.05,.05,blackI,0,ev+2.08+k*.15,.57)}})};
const butterfield=()=>{const x=-246.9,z=-501,y=groundAt(x,z).h,f=F(x,z,-E),m=bz; // arms folded, forage cap, long coat, boots, on a boulder over a granite plinth
 f.b(2.6,.45,2.5,greyT,0,y-.1,0);f.b(1.7,1.9,2,greyT,.35,y+.3,0);f.b(.9,1.35,1.5,greyT,-.85,y+.3,.05);f.b(1.05,.16,1.65,greyT,-.85,y+1.6,.05);f.b(1.9,.2,2.2,greyT,.35,y+2.1,0);f.b(1.4,.3,1.6,greyT,.2,y+2.28,0);
 f.g(sph,greyD,.1,y+2.6,0,[.75,.42,.68]);const b=y+2.9;for(const s of[-1,1]){f.g(cylG,m,.1+s*.15,b+.35,.02*s,[.115,.75,.13]);f.g(sph,m,.1+s*.17,b+.05,.14,[.12,.09,.24])}
 add(lath([[.001,0],[.36,0],[.33,.35],[.27,.75],[.29,1],[.35,1.35],[.27,1.55],[.1,1.62],[.09,1.72],[.001,1.72]],14),m,...f.p(.1,b+.6,0),{s:[.85,1,1]});f.b(.62,.07,.5,bz,.1,b+1.38,0);
 for(const s of[-1,1]){f.g(sph,m,.1+s*.39,b+1.72,.02,[.12,.34,.14],{rz:s*.15});f.g(cylG,m,.1+s*.06,b+1.62+s*.05,.33,[.085,.62,.085],{rz:PI/2+s*.18})}
 f.g(sph,m,.1,b+2.45,.02,[.155,.2,.17]);f.g(sph,m,.1,b+2.32,.13,[.1,.1,.08]);f.g(cylG,m,.1,b+2.62,-.01,[.165,.13,.175],{rx:-.12});f.b(.24,.03,.14,m,.1,b+2.56,.19);
 far(60,()=>lines(['BUTTERFIELD'],1.5,.2,...f.p(.35,y+1.75,1.03),-E,150));solid(x-1.3,x+1.3,z-1.3,z+1.3,y-1,y+5)};
const toro=()=>{const x=-280.8,z=-511.5,y=groundAt(x,z).h,f=F(x,z,.2),m=greyD; // Japanese stone lantern: base, shaft, platform, fire box, broad roof, jewel
 const hx=(r,h,yy,r2=r)=>add(new THREE.CylinderGeometry(r2,r,h,6),m,x,yy+h/2,z,{ry:.2});hx(.75,.25,y-.05);hx(.55,.3,y+.2,.4);hx(.24,1.35,y+.5,.21);hx(.28,.1,y+1.1);hx(.25,.28,y+1.82,.6);hx(.6,.14,y+2.1);hx(.36,.55,y+2.24);hx(.95,.42,y+2.79,.2);add(sph,m,x,y+3.32,z,{s:[.15,.2,.15]});
 far(80,()=>{for(let i=0;i<6;i++){const h=F(x,z,.2+PI/6+i*PI/3);h.b(.22,.32,.03,blackI,0,y+2.35,.315)}});solid(x-.6,x+.6,z-.6,z+.6,y-1,y+3)};
export default function build(){wall();bushes(LV,'#35502a',.34);south();bandstand();butterfield();toro();
 far(220,()=>{for(let z=-572;z<=-512;z+=10){for(const[x,r]of[[-286.8,E],[-281.6,-E],[-252.8,E],[-247.9,-E]])seat(x,z,r)}});
 parkLamps([...[-575,-552,-529,-508].flatMap(z=>[[-282.4,z],[-252.4,z]]),[-279,-606],[-255.5,-605.6],[-272,-589.3],[-298.5,-503],[-298.5,-587]])}
