// Revson Plaza's bronzes, modelled as blended volumes: every limb is a tapered capsule, neighbours melt into each other,
// and the skin is pulled off the resulting solid. Positions from the 2024 ortho, forms from photographs.
import {THREE,add,box,cyl,lathe,solid,gran,step,dkb,stone,plain} from '../kit.js';
const B=6.46,W=-Math.PI/2;
const verd=stone(3,'#7d8379',{k:.9,bump:.9,rough:.62,metal:.05,flood:.06}),moss=stone(3,'#7f8871',{k:.45,bump:.35,rough:.5,metal:.15,flood:.04}),
 black=stone(3,'#4c5450',{k:.5,bump:.7,rough:.55,metal:.2,flood:.05}),polished=plain('#3a2c1f',.24,.72);
// L: [ax,ay,az,ra, bx,by,bz,rb, k?] capsules. A negative ra carves. h grid step, K blend width, ro surface lump height.
function blob(L,h,K,ro=0){
 let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(const q of L)if(q[3]>0)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q[i]-q[3],q[4+i]-q[7]);hi[i]=Math.max(hi[i],q[i]+q[3],q[4+i]+q[7])}
 lo=lo.map(v=>v-3*h);const n=hi.map((v,i)=>Math.ceil((v+3*h-lo[i])/h)+1),[X,Y,Z]=n,F=new Float32Array(X*Y*Z).fill(3),at=(i,j,k)=>(k*Y+j)*X+i;
 for(const q of L){const cut=q[3]<0,ra=Math.abs(q[3]),rb=Math.abs(q[7]),kk=q[8]||K,m=Math.max(ra,rb)+kk+2*h,d=[q[4]-q[0],q[5]-q[1],q[6]-q[2]],dd=d[0]**2+d[1]**2+d[2]**2||1e-9,
   r=[0,1,2].map(i=>[Math.max(0,Math.floor((Math.min(q[i],q[4+i])-m-lo[i])/h)),Math.min(n[i]-1,Math.ceil((Math.max(q[i],q[4+i])+m-lo[i])/h))]);
  for(let k=r[2][0];k<=r[2][1];k++)for(let j=r[1][0];j<=r[1][1];j++)for(let i=r[0][0];i<=r[0][1];i++){
   const x=lo[0]+i*h-q[0],y=lo[1]+j*h-q[1],z=lo[2]+k*h-q[2],t=Math.max(0,Math.min(1,(x*d[0]+y*d[1]+z*d[2])/dd)),D=Math.hypot(x-t*d[0],y-t*d[1],z-t*d[2])-(ra+(rb-ra)*t),c=at(i,j,k),f=F[c],e=Math.max(kk-Math.abs(cut?f+D:f-D),0)/kk;
   F[c]=cut?Math.max(f,-D)+e*e*kk/4:Math.min(f,D)-e*e*kk/4}}
 if(ro)for(let k=0,c=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++,c++)if(Math.abs(F[c])<1){const x=i*h,y=j*h,z=k*h;F[c]+=ro*(Math.sin(x*7.1+y*4.3)*Math.sin(y*6.7-z*5.1)+.6*Math.sin(z*11.3+x*9.1)*Math.sin(y*12.7+x*3.3))}
 const V=[],I=[],id=new Int32Array(X*Y*Z).fill(-1),C=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],G=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const v=C.map(c=>F[at(i+c[0],j+c[1],k+c[2])]);let s=0,p=[0,0,0];
  for(const[a,b]of G)if(v[a]<0!==v[b]<0){const t=v[a]/(v[a]-v[b]);s++;for(let e=0;e<3;e++)p[e]+=C[a][e]+(C[b][e]-C[a][e])*t}
  if(s){id[at(i,j,k)]=V.length/3;V.push(lo[0]+(i+p[0]/s)*h,lo[1]+(j+p[1]/s)*h,lo[2]+(k+p[2]/s)*h)}}
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const s=F[at(i,j,k)]<0;
  for(const[a,b,c]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){
   if(s===F[at(i+a[0],j+a[1],k+a[2])]<0)continue;const q=(u,v)=>id[at(i-u*b[0]-v*c[0],j-u*b[1]-v*c[1],k-u*b[2]-v*c[2])],A=q(1,1),D=q(0,1),E=q(0,0),H=q(1,0);
   s?I.push(A,D,E,A,E,H):I.push(A,E,D,A,H,E)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();return g}
// a limb through points [x,y,z,r]
const limb=(...P)=>P.slice(1).map((p,i)=>[...P[i],...p]);

// Lipchitz's modelling: every heavy form is a cluster of blunt swellings with hard creases between them
const knots=L=>{const R=[];L.forEach((q,i)=>{R.push(q);const l=Math.hypot(q[4]-q[0],q[5]-q[1],q[6]-q[2]);if(q[3]<.25||l<.3)return;const n=q[3]>.55?5:3;
 for(let k=0;k<n;k++){const t=(k+.5)/n,r=q[3]+(q[7]-q[3])*t,a=k*2.4+i*1.7,u=[Math.sin(a*1.3)*.5,Math.cos(a),Math.sin(a)*(i%2?1:-1)],m=Math.hypot(...u),c=[0,1,2].map(e=>q[e]+(q[4+e]-q[e])*t+u[e]/m*r*.8),d=[0,1,2].map(e=>(q[4+e]-q[e])/l*r*.42);
  R.push([c[0]-d[0],c[1]-d[1],c[2]-d[2],r*.5,c[0]+d[0],c[1]+d[1],c[2]+d[2],r*.32,.012])}});return R};

// Lipchitz, Bellerophon Taming Pegasus, 1964-77. The horse is thrown on its back over the man who has the rope round it. +x is south, +z faces the plaza.
function pegasus(){
 lathe([[0,0],[.66,0],[.62,.5],[.74,3.2],[1.34,3.42],[1.38,3.56],[1.3,3.66],[0,3.66]],verd,164.8,10.8,-34.05,28);
 const L=[
 // man: planted legs, bent back, head thrown up against the rope
 ...limb([-.62,.12,.35,.2],[-.6,.35,.1,.24],[-.48,1.05,.32,.3],[-.05,1.95,.05,.44]),...limb([.72,.14,.3,.2],[.7,.36,.02,.22],[.95,1.1,.42,.3],[.15,1.9,0,.42]),
 ...limb([0,1.95,.02,.5],[.2,2.5,.3,.52],[.42,3,.6,.44],[.6,3.2,.98,.31]),[.62,3.18,1.12,.27,.7,3.02,1.3,.17],
 ...limb([-.35,2.65,.6,.3],[-.75,2.15,.85,.23],[-.05,1.95,1.05,.19],[.62,1.95,1,.2]),...limb([.8,2.9,.55,.28],[1.4,2.75,.8,.22],[1.2,2.05,1.02,.18],[.75,1.85,1.05,.19]),
 // barrel, chest and rump
 ...limb([-2.5,4.15,0,.62],[-1.7,4.5,0,.88],[-.7,4.62,0,.84],[.35,4.35,0,.78],[1.15,3.6,0,.72],[1.6,2.75,.05,.6],[1.55,2.05,.15,.42]),
 [-1.15,3.15,.55,.52,-1.5,3.6,.35,.45],[-.95,2.95,.85,.36,-.5,3.35,.7,.34],
 // forelegs and hind legs, each ending in a heavy hoof
 ...limb([-2.1,4.2,.5,.48],[-2.75,3.72,.72,.34],[-3.15,3.35,.72,.27],[-3.55,3.2,.7,.29],[-4.2,2.92,.66,.36]),
 ...limb([-2.1,4.1,-.5,.46],[-2.6,3.55,-.55,.33],[-3.2,3.75,-.6,.27],[-3.85,3.7,-.6,.34]),
 ...limb([1.6,2.9,.5,.46],[2.25,2.95,.66,.35],[2.75,3.2,.62,.3],[3.2,2.55,.6,.22],[3.55,2.35,.6,.26],[4.3,2.12,.55,.17]),
 ...limb([1.6,2.2,.35,.42],[2.3,1.95,.5,.31],[3,1.95,.5,.29],[3.35,1.4,.5,.21],[3.62,1.15,.5,.27],[4.25,1.02,.5,.18]),
 ...limb([1.5,3.3,-.4,.36],[2,3.35,-.5,.26],[2.35,3.9,-.5,.09]),...limb([1.3,3.7,-.2,.3],[1.85,3.75,-.3,.19],[2.1,4.1,-.3,.06]),
 // tail streaming off the rump
 ...limb([-1.5,4.8,-.1,.36],[-2.15,5.2,-.1,.26],[-2.65,5.45,-.1,.2],[-2.72,5.85,-.1,.07]),...limb([-1.6,5,.2,.28],[-2.2,5.5,.25,.2],[-2.3,6.2,.25,.06]),
 // neck and head straight up
 ...limb([.35,4.6,0,.55],[.62,5.3,0,.44],[.82,5.9,.05,.42],[.8,6.45,.05,.3],[.68,6.95,.05,.14]),...limb([.85,5.95,.1,.38],[1.2,5.62,.15,.28],[1.3,5.35,.18,.22]),
 // mane, thrown back in clumps
 ...limb([.25,5.2,0,.34],[-.15,5.6,0,.26],[-.62,5.72,0,.2],[-.75,6.02,0,.07]),...limb([.4,5.6,.1,.3],[-.1,6,.1,.23],[-.45,6.3,.1,.07]),...limb([.6,5.9,-.1,.3],[.15,6.4,-.1,.21],[.05,6.85,-.1,.07]),...limb([.7,6.2,.1,.28],[.38,6.75,.1,.17],[.35,7.15,.1,.06]),
 // hooves, flared and cut off flat; the eagle-like locks at the crown; toes gripping the base
 [-4.2,2.92,.66,.36,-4.62,2.7,.62,.3],[-3.85,3.7,-.6,.34,-4.25,3.6,-.6,.27],[4.3,2.12,.55,.17,4.62,2,.5,.24],[4.25,1.02,.5,.18,4.55,.86,.48,.25],
 ...limb([.5,6.3,-.12,.22],[.2,6.95,-.15,.17],[.42,7.5,-.15,.05]),...limb([.75,6.7,.15,.2],[.62,7.2,.15,.15],[.8,7.62,.12,.04]),...limb([.1,5.35,.25,.24],[-.45,5.45,.32,.17],[-.7,5.75,.3,.05]),
 ...limb([1.35,3.95,.35,.3],[1.95,4.1,.42,.18],[2.25,4.42,.4,.05]),...limb([1.5,3.45,.45,.28],[2.1,3.6,.5,.18],[2.45,3.86,.5,.05]),...limb([1.7,3.05,.5,.26],[2.15,3.05,.62,.18],[2.5,3.25,.62,.05]),
 ];
 // the rope, coiled round the chest
 for(let i=0;i<5;i++){const y=4.15-i*.42,x=.75+i*.17;L.push(...limb([x-.52,y+.12,.62,.13],[x,y-.02,.88,.15],[x+.55,y-.12,.6,.13]).map(q=>[...q,.05]))}
 // wings: long feathers in fans
 for(let i=0;i<6;i++){const u=i*.2;L.push(...limb([-.95+u*.1,3.1,.75-.02*i,.24],[-1.5+u*.45,2.35,.98-.05*i,.2],[-2.12+u*1.05,1.42-.1*Math.sin(i),.95-.08*i,.12]).map(q=>[...q,.05]))}
 for(let i=0;i<4;i++)L.push([1.05,1.45,.75,.24,1.35-.04*i,.32+i*.3,.85,.19,.05]);
 add(blob(knots(L),.09,.04,.02),verd,164.8,14.44,-34.05,{ry:W})}

// Moore, Three Way Piece: Points, 1967. Three blunt points above, three standing on their tips below.
function moore(){
 const x=149.4,z=-80,L=[
 [-.3,1.05,0,.52,.45,1,-.05,.56],[-.4,1.1,.12,.5,-1.05,1.2,.34,.26],[-1.05,1.2,.34,.26,-1.16,.98,.3,.13],[-.35,1.25,-.05,.46,-.56,1.86,-.12,.07],[.35,1.15,0,.5,.74,1.62,.12,.3],[.6,.9,-.1,.52,1.06,.9,-.2,.32],
 [-.3,.85,.05,.58,-.5,.02,.14,.07],[.5,.8,.02,.6,.68,.02,.14,.08],[.1,.85,-.4,.55,.12,.02,-.7,.08],[.12,1.05,-.45,.46,.2,1.45,-1.02,.16],[.1,.0,.62,-.3,.1,.12,-.1,-.2],[.05,1.62,.62,-.36,.12,1.7,.1,-.14]];
 lathe([[0,0],[1.12,0],[1.16,.03],[1.16,.93],[1.1,1],[0,1]],step,x,B,z,48);solid(x-1.05,x+1.05,z-1.05,z+1.05,B,B+2.8);
 add(blob(L,.06,.2),moss,x,B+.98,z,{ry:.75})}

// Bakalar, Life Force, 1988: a polished ring with a deep dished eye on one stalk. It stands on the lawn itself.
function lifeForce(){
 const x=142.1,z=-44.9;
 lathe([[.2,0],[.2,.02],[.085,.06],[.075,.7],[.085,1.25],[.16,1.52]],polished,x,B+.12,z,20);
 add(new THREE.TorusGeometry(.34,.25,20,48),polished,x,B+2.13,z,{s:[1,1,1.5]});solid(x-.25,x+.25,z-.25,z+.25,B,B+2.5)}

// Verkade, Tightrope Walker, 1979: one man standing on another's shoulders, in memory of Bill Donovan.
function tightrope(){
 const x=131.15,z=-79,man=(o,legs,arms,lean)=>{const p=(a,b,c,r)=>[o[0]+a+lean*b,o[1]+b,o[2]+c,r],L=[
  ...limb(p(0,.9,0,.125),p(0,1.08,.01,.105),p(0,1.32,.02,.135),p(0,1.46,0,.12)),[...p(-.16,1.46,0,.075),...p(.16,1.46,0,.075)],...limb(p(0,1.5,0,.055),p(0,1.64,.01,.05)),[...p(0,1.71,.02,.1),...p(0,1.79,0,.095)],[...p(0,1.72,.1,.03),...p(0,1.75,.09,.035)]];
  legs.forEach(([f,k],i)=>{const s=i?1:-1;L.push(...limb(p(s*.075,.9,0,.1),p(k[0],k[1],k[2],.07),p(f[0]*.6+k[0]*.4,f[1]*.6+k[1]*.4,f[2]*.6+k[2]*.4-.02,.06),p(f[0],f[1]+.05,f[2],.04)),[...p(f[0],f[1]+.04,f[2]-.04,.042),...p(f[0],f[1]+.025,f[2]+.17,.03)])});
  arms.forEach(([e,h],i)=>{const s=i?1:-1;L.push(...limb(p(s*.18,1.45,0,.07),p(e[0],e[1],e[2],.048),p(h[0],h[1],h[2],.034),p(h[0]*1.12,h[1]-.01,h[2],.03)))});return L};
 const L=[...man([0,0,0],[[[-.12,0,.3],[-.1,.48,.22]],[[.14,0,-.34],[.12,.48,-.06]]],[[[-.42,1.22,.02],[-.72,1.02,.08]],[[.44,1.26,.04],[.74,1.04,.1]]],.02),
  ...man([.03,1.52,0],[[[-.13,0,-.02],[-.13,.47,.06]],[[.15,0,0],[.12,.47,.05]]],[[[-.47,1.5,0],[-.78,1.36,.02]],[[.42,1.62,0],[.6,1.9,.02]]],-.02)];
 cyl(.4,.72,1.15,step,x,B,z,4,{ry:Math.PI/4});box(.62,.06,.62,dkb,x,B+1.15,z);solid(x-.5,x+.5,z-.5,z+.5,B,B+1.3);
 add(blob(L,.042,.05,.008),black,x,B+1.2,z,{ry:.9,s:[1.12,1.12,1.12]})}
export default function build(){pegasus();moore();lifeForce();tightrope()}
