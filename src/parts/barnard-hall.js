// Barnard Hall (Arnold W. Brunner with Buchman & Fox, 1916-17; "Students Hall" until 1926) rebuilt by hand from photographs,
// and the brick forecourt between its steps and the Broadway gate, with the Spirit of the Greek Games.
// The survey block is dropped: every wall here is brick pieces round real window openings, with the limestone trim on top.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SL,terrain,groundAt,PLANTERS} from '../kit.js';

// ---- the numbers everything hangs on (read off the 2024 orthophoto and photographs from Broadway)
const ZC=-98.2,XE=-175.6,XW=-213.8,XM=-192.6;      // axis of the front; east wall; west wall; back of the front range
const ZN=-121.8,ZS=-74.6,ZN2=-113.5,ZS2=-81.7;     // ends of the front range; north and south walls of the block behind it
const G=-.2,T=.5,D=300;                             // forecourt level; wall thickness; how far off the fine detail is still drawn
// storey lines: b first floor (top of the steps), sp spring of the arcade, s2/s3 second and third floors, belt, attic, main entablature, cornice top
const Y={b:.76,sp:4.8,s2:7,s3:11,b0:16.28,b1:17.4,e:20.95,t:23.45,r:22.4,rl:20.6};

export const drop=[/^Barnard Hall/];
// the forecourt is level from the gate to the steps and falls gently to the lawn north of it
export const level=[[-176,-112.5,-164,-87.5,G],[-176,-117.5,-159,-112.6,-.45,'max'],[-176,-122.5,-159,-117.6,-.8,'max'],[-176,-87.4,-169,-82.5,-.3,'max'],[-176,-82.4,-169,-74,-.5,'max']];
// the stoop under the columns and the six granite steps down to the brick
export const slabs=[{x0:XE,x1:-172.85,z0:ZC-9.6,z1:ZC+9.6,y0:Y.b},{x0:-172.85,x1:-171.1,z0:ZC-9.6,z1:ZC+9.6,y0:Y.b,y1:G,ax:'x',steps:6}];
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 // planted ground first, then the brick: the path along the front, the court on the gate's axis, its north-west arm and the car bay
 R(Gs,XE,-124,-157,-74.6);
 R(Br,-172.7,-124,-169.8,-74.6);R(Br,-172.7,-103.5,-157,-93.9);R(Br,-172.7,-108.8,-165,-103.5);R(Br,-172.7,-93.9,-165,-87.3);
 // granite: the stoop and steps, the kerb round the beds
 R(Gn,XE,ZC-9.6,-171.1,ZC+9.6);
 g.strokeStyle=Gn;g.lineWidth=.22;for(const l of[[[-169.7,-124],[-169.7,-108.9],[-164.9,-108.9],[-164.9,-103.6],[-157,-103.6]],[[-157,-93.8],[-164.9,-93.8],[-164.9,-87.2],[-169.7,-87.2],[-169.7,-74.6]],[[-172.8,-124],[-172.8,ZC-9.7]],[[-172.8,ZC+9.7],[-172.8,-74.6]]]){line(l);g.stroke()}
 // the lawn bed the statue stands in is plain grass already; two round covers either side of the axis
 g.fillStyle=Gn;for(const z of[-103.1,-93.6]){g.beginPath();g.arc(-171.05,z,.28,0,7);g.fill()}
}
export const places=[['Barnard Hall',-186,ZC,26,'Arnold W. Brunner, 1917. Called Students Hall until 1926; its four limestone columns face the Broadway gate.'],['Spirit of the Greek Games',-164.3,-116.4,6,'Chester Beach\'s bronze torch-bearer, given by the Class of 1905 for the 25th Greek Games. The games were held each spring from 1903 to 1967.']];
export const stops=[['Barnard Hall',-164,ZC,1.57]];
export const trees=[[-160.4,-112.6,15,0],[-160.8,-119.6,16,1],[-159.6,-106.4,12,0],[-159.4,-90.6,15,0],[-161.6,-84.2,13,1],[-159.8,-78.6,16,0]];

// ---- materials (made once)
const bk=stone(0,'#6b382c',{scale:.42}),bkd=stone(0,'#55291f',{scale:.42}),ls=stone(1,'#c4bba6',{k:.5,bump:.35,flood:.1}),
 frm=plain('#1b1a18',.6,.3,'bhfr'),oak=stone(3,'#94602a',{scale:.9,k:.6}),roofM=plain('#b6b3aa',.95,0,'bhroof'),roofD=plain('#77746d',.9,0,'bhroofd'),ahu=plain('#8d9194',.7,.3,'bhahu'),
 terra=plain('#a65f3e',.9,0,'bhterra'),marble=stone(3,'#e9e5dc',{k:.3,bump:.1,rough:.5}),gold=plain('#b08d3a',.3,.8,'gold'),
 lit=pmat('bhlit',{params:{color:'#1c1a16',roughness:.1},body:'gE=vec3(1.,.72,.42)*uNight*.36;'}),roofB=plain('#6e5f55',.9,0,'bhbrown'),carW=plain('#e9e9e6',.4,.1,'bhcar'),
 // window glass: sky-grey by day so the dark sashes read against it; at night some rooms are lit (wg1) and the rest dark (wg0)
 WG=n=>pmat('bhwin'+n,{params:{color:'#4b5d6e',roughness:.07,metalness:.2},body:`gAlb*=mix(.7,1.12,vn(vWP.xy*.33+vWP.z*.21));gE=mix(vec3(1.,.6,.28),vec3(1.,.78,.5),vn(vWP.xy*.4))*uNight*${n?'.3':'.01'};`}),wg0=WG(0),wg1=WG(1),
 verd=stone(3,'#5d8a73',{k:.5,bump:.2,rough:.6}),shade=plain('#d6cfbd',.9,0,'bhshade');

export default function build(){
 const FR=[],LB=[],SD=[],U=new THREE.BoxGeometry(1,1,1); // instanced unit boxes: window bars, small limestone blocks
 // a wall frame: local x runs along the wall, y is up, z comes out of the wall; (cx,cz) is where local x=0 meets the wall face
 const frame=(cx,cz,ry)=>{const p=M4(cx,cz,ry);return{p,ry,b:(w,h,d,m,x,y,z,o)=>box(w,h,d,m,...p(x,y,z),{ry,...o}),a:(g,m,x,y,z,o)=>add(g,m,...p(x,y,z),{ry,...o}),i:(L,w,h,d,x,y,z)=>L.push([...p(x,y+h/2,z),ry,w,h,d])}};
 // one storey band of wall from x0 to x1 between ya and yb, left open at ops [{x,w,y0,y1,arch}] (arch: y1 is the spring, a half-round above it)
 const band=(F,x0,x1,ya,yb,ops,m=bk)=>{let c=x0;for(const q of ops.slice().sort((a,b)=>a.x-b.x)){const l=q.x-q.w/2;if(l>c+.01)F.b(l-c,yb-ya,T,m,(l+c)/2,ya,-T/2);if(q.y0>ya+.01)F.b(q.w,q.y0-ya,T,m,q.x,ya,-T/2);
   if(q.arch){const R=q.w/2,pts=[[-R,yb-q.y1],[-R,0]];for(let i=1;i<20;i++){const a=Math.PI*(1-i/20);pts.push([R*Math.cos(a),R*Math.sin(a)])}pts.push([R,0],[R,yb-q.y1]);prism(pts,T,m,...F.p(q.x,q.y1,-T/2),{ry:F.ry})}else if(yb>q.y1+.01)F.b(q.w,yb-q.y1,T,m,q.x,q.y1,-T/2);c=q.x+q.w/2}
  if(x1>c+.01)F.b(x1-c,yb-ya,T,m,(x1+c)/2,ya,-T/2)};
 // half-round ring standing on (x,y): archivolts and brick arches
 const ring=(F,x,y,r0,r1,d,m,z)=>{const pts=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;pts.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=24;i>=0;i--){const a=Math.PI*i/24;pts.push([r0*Math.cos(a),r0*Math.sin(a)])}prism(pts,d,m,...F.p(x,y,z),{ry:F.ry})};
 // dark sash bars round a pane w by (y1-y0): nx lights across, ny up
 const sash=(F,x,w,y0,y1,nx=1,ny=2,z=-.27,t=.06)=>{F.i(FR,t,y1-y0,t,x-w/2+t/2,y0,z);F.i(FR,t,y1-y0,t,x+w/2-t/2,y0,z);F.i(FR,w,t,t,x,y0,z);F.i(FR,w,t,t,x,y1-t,z);for(let k=1;k<nx;k++)F.i(FR,t,y1-y0,t,x-w/2+w*k/nx,y0,z);for(let k=1;k<ny;k++)F.i(FR,w,t*.9,t,x,y0+(y1-y0)*k/ny-t/2,z)};
 const pane=(F,x,w,y0,y1,m)=>{if(!m){const q=F.p(x,y0,0),h=Math.sin(q[0]*12.9898+q[1]*78.233+q[2]*37.719)*43758.5453,f=h-Math.floor(h);m=f>.6?wg1:wg0;const k=f*7.3%1;if(k<.38&&w<1.5)F.i(SD,w-.1,(y1-y0)*(.2+k),.012,x,y1-(y1-y0)*(.2+k)-.03,-.262)}F.b(w,y1-y0,.06,m,x,y0,-.3)};
 // a run of mouldings along a wall face: prof = [[y0,y1,projection],...]; e0/e1 carry each one round the corner at that end; zf is the face they spring from
 const mould=(F,x0,x1,prof,e0,e1,m=ls,zf=0,zin=-T)=>{for(const[ya,yb,pr]of prof){const a=x0-(e0?pr:0),b=x1+(e1?pr:0);F.b(b-a,yb-ya,zf+pr-zin,m,(a+b)/2,ya,(zf+pr+zin)/2)}};
 // a row of small blocks (dentils, modillions) under a cornice, optionally returned along both ends back to zin
 const blocks=(F,x0,x1,y,w,h,d,sp,z,ret,zin=0)=>{const n=Math.max(1,Math.round((x1-x0)/sp));for(let i=0;i<=n;i++)F.i(LB,w,h,d,x0+(x1-x0)*i/n,y,z-d/2);if(ret){const m=Math.max(1,Math.round((z-zin)/sp));for(let i=0;i<m;i++)for(const xx of[x0,x1]){const q=F.p(xx+(xx<(x0+x1)/2?d/2:-d/2),y+h/2,zin+(z-zin)*(i+.5)/m);LB.push([...q,F.ry,d,h,w])}}};

 // ---- the arcade of the first storey: a limestone archivolt on imposts with a console keystone. door = one of the three doorways
 const arch=(F,x,w,y0,door)=>{const R=w/2,ys=Y.sp,gm=lit;
  pane(F,x,w,y0,ys,gm);F.a(new THREE.CircleGeometry(R,28,0,Math.PI),gm,x,ys,-.27);
  ring(F,x,ys,R,R+.3,.18,ls,.03);ring(F,x,ys,R+.3,R+.4,.26,ls,.05);
  prism([[-.16,0],[.16,0],[.27,.66],[-.27,.66]],.34,ls,...F.p(x,ys+R-.1,.14),{ry:F.ry});F.b(.62,.1,.4,ls,x,ys+R+.56,.16);F.a(new THREE.CylinderGeometry(.11,.11,.36,12).rotateZ(Math.PI/2),ls,x,ys+R+.42,.3);
  for(const s of[-1,1]){F.b(.56,.22,.3,ls,x+s*(R+.2),ys-.22,.07);F.b(.62,.07,.36,ls,x+s*(R+.2),ys-.02,.09);
   if(door){F.b(.42,ys-.22-y0,.16,ls,x+s*(R+.2),y0,.02);F.b(.5,.34,.22,ls,x+s*(R+.2),y0,.04);far(D,()=>F.b(.2,ys-1.3-y0,.03,ls,x+s*(R+.2),y0+.6,.115))}}
  far(D,()=>{F.a(new THREE.TorusGeometry(R-.05,.05,6,28,Math.PI),frm,x,ys,-.25);F.a(new THREE.TorusGeometry(R*.42,.03,6,16,Math.PI),frm,x,ys,-.25);for(let k=1;k<(door?8:6);k++){const a=Math.PI*k/(door?8:6),r=R*.7;F.b(.035,R*.56,.04,frm,x+Math.cos(a)*r,ys+Math.sin(a)*r-R*.28,-.25,{rz:a-Math.PI/2})}F.i(FR,w,.12,.09,x,ys-.06,-.26)});
  {const dh=3,z=-.3; // oak leaves glazed two by five over a kick panel, a transom of four lights and the bronze band under the fan
   for(const s of[-1,1]){const lw=w/2-.08,cx=x+s*(lw/2+.01);F.b(lw,dh,.07,oak,cx,y0,z+.02);F.b(lw-.32,dh-.9,.02,lit,cx,y0+.66,z+.06);
    far(D,()=>{F.b(.04,dh-.9,.03,oak,cx,y0+.66,z+.075);for(let k=1;k<5;k++)F.b(lw-.32,.04,.03,oak,cx,y0+.66+(dh-.9)*k/5,z+.075);F.b(lw-.36,.34,.02,wood2,cx,y0+.16,z+.06);F.b(.03,.5,.05,gold,x+s*.1,y0+1.15,z+.1)})}
   F.b(.07,dh,.1,oak,x-w/2+.035,y0,z+.03);F.b(.07,dh,.1,oak,x+w/2-.035,y0,z+.03);F.b(w,.16,.14,oak,x,y0+dh,z+.03);sash(F,x,w-.08,y0+dh+.16,ys-.16,4,1,z+.05);F.b(w,.16,.1,dkb,x,ys-.16,z+.05)}};
 // the wing bays of the first storey: a tall three-light window under a blind brick arch whose limestone tympanum carries a roundel, with a console keystone
 const blind=(F,x)=>{const w=2.2,y0=1.85,y1=4.95,R=1.1,ya=y1+.14;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,3,3,-.27,.07);F.b(w+.6,.2,.42,ls,x,y0-.2,.06);F.b(w+.3,.14,.12,ls,x,y1,.02);
  const hd=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;hd.push([R*Math.cos(a),R*Math.sin(a)])}prism(hd,.1,ls,...F.p(x,ya,.01),{ry:F.ry});ring(F,x,ya,R,R+.46,.07,bkd,0);
  F.a(new THREE.CylinderGeometry(.3,.3,.06,22).rotateX(Math.PI/2),ls,x,ya+.46,.08);F.a(new THREE.TorusGeometry(.33,.035,6,24),ls,x,ya+.46,.07);
  prism([[-.15,0],[.15,0],[.24,.8],[-.24,.8]],.3,ls,...F.p(x,ya+R-.12,.12),{ry:F.ry});F.b(.56,.09,.38,ls,x,ya+R+.68,.14);F.a(new THREE.CylinderGeometry(.1,.1,.34,12).rotateZ(Math.PI/2),ls,x,ya+R+.55,.28)};
 // second storey: a small window with a stone sill and a gauged brick head (in the portico: an eared limestone frame under a pediment)
 const win2=(F,x,ped)=>{if(ped){const w=1.34,y0=7.6,y1=9.5;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,1,2);for(const s of[-1,1])F.b(.4,y1-y0+.5,.14,ls,x+s*(w/2+.2),y0-.1,.05);F.b(w+1,.5,.14,ls,x,y1,.05);F.b(w+.8,.14,.3,ls,x,y0-.14,.05);F.b(w+.4,.36,.1,ls,x,y0-.5,.03);
   F.b(w+1.3,.12,.34,ls,x,y1+.5,.1);prism([[-(w+1.3)/2,0],[(w+1.3)/2,0],[0,.62]],.3,ls,...F.p(x,y1+.62,.09),{ry:F.ry});prism([[-(w+.5)/2,0],[(w+.5)/2,0],[0,.36]],.32,bk,...F.p(x,y1+.7,.09),{ry:F.ry})}
  else{const w=1.2,y0=7.78,y1=9.52;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,1,2);F.b(w+.5,.14,.3,ls,x,y0-.14,.03);for(const q of[-1,1])F.b(.13,y1-y0,.07,ls,x+q*(w/2+.065),y0,.005);F.b(w+.26,.13,.07,ls,x,y1,.005);F.b(w+.5,.3,.05,bkd,x,y1+.13,-.005)}};
 // third storey: the tall window under a limestone frieze and cornice (in the portico: a pair of sashes filling the bay)
 const win3=(F,x,big)=>{if(big){const w=2.78,y0=11.75,y1=14.75;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,2,2,-.27,.08);far(D,()=>{for(const s of[-1,1]){F.i(FR,.04,y1-y0,.04,x+s*w/4,y0,-.27);for(const q of[.25,.75])F.i(FR,w/2,.035,.04,x+s*w/4,y0+(y1-y0)*q,-.27)}});F.b(w+.4,.4,.05,bkd,x,y1,-.005)}
  else{const w=1.33,y0=11.5,y1=14.5;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,1,2);F.b(w+.76,.16,.32,ls,x,y0-.16,.04);F.b(w+.86,.52,.12,ls,x,y1,.04);F.b(w+1.06,.12,.26,ls,x,y1+.52,.08);F.b(w+1.2,.14,.36,ls,x,y1+.64,.12);F.b(w+.5,.08,.16,ls,x,y1+.14,.05)}};
 // attic: a window sitting on the belt course with a slim keystone up to the architrave
 const win4=(F,x)=>{const w=1.25,y0=17.47,y1=20.05;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,1,2);F.b(w+.5,.36,.05,bkd,x,y1,-.005);F.b(.26,Y.e-y1,.1,ls,x,y1,.03)};
 // ---- one whole wall. bays: local x of each window bay (a number, or {x,k:'p'} for a portico bay with a doorway). o: pier [left,right] rusticated corner piers,
 //      ext [left,right] carry the mouldings round the corner, gl = pavement level where the basement stands clear of the ground (Claremont side), hi = only the storeys above the annex
 const face=(F,x0,x1,bays,o={})=>{const B=bays.map(b=>typeof b==='number'?{x:b}:b),gl=o.gl,yb=-6.5,xm=(x0+x1)/2,len=x1-x0,[e0,e1]=o.ext||[0,0],[p0,p1]=o.pier||[0,0];
  if(gl===undefined)F.b(len,Y.b-yb,T+.08,ls,xm,yb,-T/2+.04);
  else{F.b(len,gl+1-yb,T+.12,ls,xm,yb,-T/2+.06);const lo=gl+1.7,hi=Math.min(gl+3.5,-.05);band(F,x0,x1,gl+1,Y.b-.5,B.map(b=>({x:b.x,w:1.3,y0:lo,y1:hi})));for(const b of B){pane(F,b.x,1.3,lo,hi);sash(F,b.x,1.3,lo,hi,2,2);F.b(1.64,.14,.3,ls,b.x,lo-.14,.03);F.b(1.8,.36,.05,bkd,b.x,hi,-.005)}F.b(len,.5,T+.08,ls,xm,Y.b-.5,-T/2+.04)}
  mould(F,x0,x1,[[Y.b-.2,Y.b,.14],[Y.b-.34,Y.b-.2,.09]],e0,e1);
  band(F,x0,x1,Y.b,Y.s2,B.map(b=>b.k?{x:b.x,w:2.7,y0:Y.b,y1:Y.sp,arch:1}:{x:b.x,w:2.2,y0:1.85,y1:4.95}));
  band(F,x0,x1,Y.s2,Y.s3,B.map(b=>b.k?{x:b.x,w:1.34,y0:7.6,y1:9.5}:{x:b.x,w:1.2,y0:7.78,y1:9.52}));
  band(F,x0,x1,Y.s3,Y.b0,B.map(b=>b.k?{x:b.x,w:2.78,y0:11.75,y1:14.75}:{x:b.x,w:1.33,y0:11.5,y1:14.5}));
  band(F,x0,x1,Y.b1,Y.e,B.map(b=>({x:b.x,w:1.25,y0:17.47,y1:20.05})));
  for(const b of B){if(!o.hi){b.k?arch(F,b.x,2.7,Y.b,1):blind(F,b.x);win2(F,b.x,!!b.k)}win3(F,b.x,!!b.k);win4(F,b.x)}
  // belt course at the level of the portico frieze, then the main entablature: architrave and frieze, dentils, modillions, corona
  F.b(len,Y.b1-Y.b0,T,ls,xm,Y.b0,-T/2);mould(F,x0,x1,[[Y.b0,Y.b0+.5,.08],[Y.b0+.5,Y.b0+.62,.14],[Y.b0+.62,Y.b0+.9,.2],[Y.b0+.9,Y.b1,.32]],e0,e1);
  mould(F,x0,x1,[[Y.e,Y.e+.42,.06],[Y.e+.42,Y.e+1.1,.1],[Y.e+1.1,Y.e+1.22,.2],[Y.e+1.22,Y.e+1.47,.22],[Y.e+1.47,Y.e+1.57,.42],[Y.e+1.57,Y.e+1.85,.44],[Y.e+1.85,Y.e+2.17,1.02],[Y.e+2.17,Y.e+2.34,1.08],[Y.e+2.34,Y.t,1.16]],e0,e1);
  const a=x0-(e0?.34:0),c=x1+(e1?.34:0);blocks(F,a,c,Y.e+1.24,.16,.22,.14,.3,.36);blocks(F,x0-(e0?.9:0),x1+(e1?.9:0),Y.e+1.59,.2,.24,.52,.74,.96);
  // copper cresting on the cornice with a palmette every bay
  mould(F,x0,x1,[[Y.t,Y.t+.5,1.12]],e0,e1,copper,0,1.02);mould(F,x0,x1,[[Y.t+.5,Y.t+.57,1.15]],e0,e1,copper,0,.99);
  const n=Math.max(1,Math.round((len+(e0?1:0)+(e1?1:0))/4.9)),A=[];for(let i=0;i<n;i++)A.push(F.p(x0-(e0?.5:0)+(len+(e0?.5:0)+(e1?.5:0))*(i+.5)/n,Y.t+.74,1.09));if(o.ant)A.length=0,o.ant.forEach(x=>A.push(F.p(x,Y.t+.74,1.09)));
  ANT.push(...A.map(q=>[...q,F.ry]));
  // corner piers: channelled limestone from the water table to the belt, and again through the attic
  for(const[on,xc]of[[p0,x0+.725],[p1,x1-.725]])if(on){F.b(1.45,Y.b0-Y.b,.1,ls,xc,Y.b,.03);F.b(1.45,Y.e-Y.b1,.1,ls,xc,Y.b1,.03);for(const[ya,yz]of[[Y.b,Y.b0],[Y.b1,Y.e]]){const n=Math.round((yz-ya)/.64),h=(yz-ya)/n;for(let k=0;k<n;k++)F.i(LB,1.5,h-.04,.1,xc,ya+k*h+.02,.11)}}};
 const ANT=[];

 // ================= the walls =================
 const E=frame(XE,ZC,Math.PI/2),HL=(ZS-ZN)/2;
 face(E,-HL,HL,[-20.4,-16.8,-13.2,-9.6,{x:-4.9,k:'p'},{x:0,k:'p'},{x:4.9,k:'p'},9.6,13.2,16.8,20.4],{pier:[1,1],ext:[1,1],ant:[-22.05,-17.15,-12.25,-7.35,-2.45,2.45,7.35,12.25,17.15,22.05]});
 const xr=(XM+XE)/2,wr=(XE-XM)/2,zr=(ZN2+ZS2)/2;
 face(frame(xr,ZN,Math.PI),-wr,wr,[-5.4,-1.8,1.8,5.4],{pier:[1,1],ext:[1,1]});                       // north end of the front range, on Lehman Lawn
 face(frame(xr,ZS,0),-wr,wr,[-5.4,-1.8,1.8,5.4],{pier:[1,1],ext:[1,1]});                             // south end, against the Quad
 face(frame(XM,(ZN+ZN2)/2,-Math.PI/2),-(ZN2-ZN)/2,(ZN2-ZN)/2,[-1.6,1.9],{ext:[1,0],gl:-3.6});         // back of the front range, north of the main block
 face(frame(XM,(ZS+ZS2)/2,-Math.PI/2),-(ZS-ZS2)/2,(ZS-ZS2)/2,[.2],{ext:[0,1],gl:-4.2});               // and south of it
 const TW=-207.9; // east side of the two stair towers at the west corners
 face(frame((TW+XM)/2,ZN2,Math.PI),-(XM-TW)/2,(XM-TW)/2,[-5.4,-1.8,1.8,5.4],{gl:-4,hi:0});            // north wall of the main block (the annex stands against its west half)
 face(frame((TW+XM)/2,ZS2,0),-(XM-TW)/2,(XM-TW)/2,[-5.4,-1.8,1.8,5.4],{gl:-4.7});                     // south wall of the main block
 face(frame((XW+TW)/2,ZN2-2.7,Math.PI),-(TW-XW)/2,(TW-XW)/2,[.3],{pier:[0,1],ext:[1,1],hi:1});        // north-west tower, above the annex
 face(frame(TW,ZN2-1.35,Math.PI/2),-1.35,1.35,[],{ext:[0,1]});
 face(frame((XW+TW)/2,ZS2+2.3,0),-(TW-XW)/2,(TW-XW)/2,[-.3],{pier:[1,0],ext:[1,1],gl:-5});            // south-west tower
 face(frame(TW,ZS2+1.15,Math.PI/2),-1.15,1.15,[],{ext:[1,0]});
 {const z0=ZN2-2.7,z1=ZS2+2.3,h=(z1-z0)/2;face(frame(XW,(z0+z1)/2,-Math.PI/2),-h,h,[-14.4,-10.8,-7.2,-3.6,0,3.6,7.2,10.8,14.4],{pier:[1,1],ext:[1,1],gl:-5.1})} // Claremont Avenue front
 // window air conditioners where the photographs from Broadway show them
 far(D,()=>{for(const[x,y]of[[-20.4,11.5],[-9.6,11.5],[-16.8,17.47],[13.2,11.5],[20.4,7.78],[-13.2,7.78],[9.6,1.85]]){E.b(.62,.4,.5,ahu,x,y+.02,-.02);E.b(.56,.3,.02,roofD,x,y+.07,.24)}});
 far(D,()=>inst(U,frm,FR));far(D,()=>inst(U,shade,SD));far(D,()=>inst(U,ls,LB));
 // palmettes of the copper cresting
 far(D,()=>{inst(new THREE.SphereGeometry(1,10,8).scale(.26,.34,.07),copper,ANT);inst(new THREE.SphereGeometry(1,8,6).scale(.11,.11,.1).translate(0,-.2,.07),copper,ANT);inst(new THREE.BoxGeometry(.5,.16,.14).translate(0,-.3,0),copper,ANT)});
 // the dark inside, the two roof levels (the front range sits 1.8 m lower behind its parapet) and what you bump into
 const OUT=[[XE,ZN],[XE,ZS],[XM,ZS],[XM,ZS2],[TW,ZS2],[TW,ZS2+2.3],[XW,ZS2+2.3],[XW,ZN2-2.7],[TW,ZN2-2.7],[TW,ZN2],[XM,ZN2],[XM,ZN]];addSolid(OUT,-8,Y.t);
 const core=(x0,x1,z0,z1,y,m)=>{box(x1-x0,y+6.4,z1-z0,dark,(x0+x1)/2,-6.5,(z0+z1)/2);box(x1-x0,.1,z1-z0,m,(x0+x1)/2,y-.1,(z0+z1)/2)};
 core(-185.5,XE-T,ZN+T,ZS-T,Y.rl,roofM);core(XM+T,-185.5,ZN+T,ZS-T,Y.r,roofM);core(XW+T,XM+T+.01,ZN2+T,ZS2-T,Y.r,roofM);core(XW+T,TW-T,ZN2-2.7+T,ZN2+T,Y.r,roofM);core(XW+T,TW-T,ZS2-T,ZS2+2.3-T,Y.r,roofM);
 core(XM-T-.01,XM+T+.02,ZN2+T,ZS2-T,Y.r,roofM);box(.3,Y.r-Y.rl+.5,ZS-ZN-1,bk,-185.5,Y.rl,ZC);box(.5,.1,ZS-ZN-1,ls,-185.5,Y.r+.5,ZC);

 // ================= the portico =================
 {const F=E,cz=1.5,r=.74,X=[-7.35,-2.45,2.45,7.35],y0=Y.b,ce=15.23; // column axis out from the wall, lower radius, bays, stoop, top of the capitals
  // plinth, attic base, plain shaft with entasis
  for(const x of X){const[wx,,wz]=F.p(x,0,cz);box(2.12,.3,2.12,ls,wx,y0,wz);
   lathe([[.001,0],[1.38,0],[1.42,.08],[1.42,.16],[1.36,.24],[1.2,.26],[1.14,.36],[1.2,.44],[1.3,.48],[1.3,.56],[1.24,.62],[1.08,.64],[1.02,.72]].map(p=>[p[0]*r,p[1]*r]),ls,wx,y0+.3,wz,48);
   const sb=y0+.3+.72*r,st=ce-1.78,H=st-sb;lathe(range(0,1,14).map(t=>[r*(t<.3?1:1-.15*Math.pow((t-.3)/.7,1.7)),t*H]),ls,wx,sb,wz,48);
   // Corinthian capital: astragal, bell, abacus with hollow sides
   const rt=r*.85;lathe([[rt,0],[rt+.05,.03],[rt+.05,.09],[rt,.12],[rt,.2],[rt+.03,.7],[rt+.1,1.1],[rt+.24,1.4],[rt+.34,1.52],[rt+.36,1.56]],ls,wx,st,wz,40);
   const ab=[],hw=rt+.4,CQ=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let k=0;k<4;k++){const A=CQ[k],B=CQ[(k+1)%4];for(let i=0;i<8;i++){const t=i/8,c=hw*(1-.13*Math.sin(t*Math.PI));ab.push([(A[0]+(B[0]-A[0])*t)*c,(A[1]+(B[1]-A[1])*t)*c])}}
   prism(ab,.2,ls,wx,ce-.1,wz,{rx:-Math.PI/2});solid(wx-r,wx+r,wz-r,wz+r,y0-1,ce)}
  // acanthus in two tiers, corner volutes and the flower on each face, all instanced
  far(D,()=>{const rt=r*.85,st=ce-1.78,C=X.map(x=>F.p(x,st,cz)),L1=[],L2=[],V=[],FL=[];for(const c of C){for(let k=0;k<8;k++){L1.push([...c,k*Math.PI/4]);L2.push([...c,k*Math.PI/4+Math.PI/8])}for(let k=0;k<4;k++){V.push([...c,k*Math.PI/2+Math.PI/4]);FL.push([...c,k*Math.PI/2])}}
   const leaf=(w,h,yc,R,tilt)=>new THREE.SphereGeometry(1,10,8).scale(w,h,.055).rotateX(tilt).translate(0,yc,R),tip=(yc,R)=>new THREE.SphereGeometry(1,8,6).scale(.19,.07,.1).translate(0,yc,R);
   inst(leaf(.27,.36,.42,rt+.05,.2),ls,L1);inst(tip(.75,rt+.17),ls,L1);inst(leaf(.26,.38,.86,rt+.1,.3),ls,L2);inst(tip(1.2,rt+.28),ls,L2);
   // corner volutes on their stalks, the small helices and the flower under each side of the abacus
   inst(new THREE.CylinderGeometry(.21,.21,.13,16).rotateZ(Math.PI/2).translate(0,1.38,rt+.52),ls,V);inst(new THREE.SphereGeometry(.07,8,6).scale(2.2,1,1).translate(0,1.38,rt+.52),ls,V);inst(new THREE.BoxGeometry(.17,.6,.05).rotateX(.62).translate(0,1.12,rt+.3),ls,V);
   for(const q of[-.15,.15])inst(new THREE.CylinderGeometry(.095,.095,.07,12).rotateX(Math.PI/2).translate(q,1.4,rt+.33),ls,FL);inst(new THREE.SphereGeometry(.1,8,6).scale(1.1,1,.6).translate(0,1.68,rt+.34),ls,FL)});
  // antae on the wall behind the outer columns, and the sill band under the big windows
  for(const s of[-1,1]){F.b(1.3,ce-y0,.22,ls,s*7.35,y0,.06);F.b(1.46,.34,.3,ls,s*7.35,y0,.08);F.b(1.44,.5,.3,ls,s*7.35,ce-.5,.08)}
  F.b(13.4,.3,.24,ls,0,11.45,.05);
  // entablature: architrave in three fasciae, the frieze carved BARNARD, dentils, modillions, corona and cymatium, returned to the wall at both ends
  const zf=cz+.63,xa=-8,xb=8;mould(F,xa,xb,[[ce,ce+.2,0],[ce+.2,ce+.44,.03],[ce+.44,ce+.58,.1],[ce+.58,ce+1.58,0],[ce+1.58,ce+1.7,.12],[ce+1.7,ce+1.95,.14],[ce+1.95,ce+2.05,.34],[ce+2.05,ce+2.33,.36],[ce+2.33,ce+2.67,.98],[ce+2.67,ce+2.87,1.05],[ce+2.87,ce+3.15,1.13]],1,1,ls,zf,0);
  blocks(F,xa-.28,xb+.28,ce+1.72,.17,.21,.14,.31,zf+.28,1);blocks(F,xa-.86,xb+.86,ce+2.07,.22,.24,.52,.77,zf+.9,1);
  box(3,.05,17.9,roofM,XE+1.6,ce+3.15,ZC);
  decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font='188px Georgia,"Times New Roman",serif';try{g.letterSpacing='96px'}catch{}g.fillStyle='#fff7';g.fillText('BARNARD',W/2+51,H*.53+4);g.fillStyle='#463f33';g.fillText('BARNARD',W/2+48,H*.53)},2048,256,7.6,.95,...F.p(0,ce+1.08,zf+.012),F.ry,{far:D});
  // bronze tablets on the two middle columns, the iron handrails of the middle bay, clipped box in terracotta pots
  far(D,()=>{for(const x of[-2.45,2.45]){const q=F.p(x,y0+2.1,cz+r*.985);box(.5,.66,.05,dkb,q[0],q[1],q[2],{ry:F.ry});box(.42,.58,.02,frm,q[0]+.02,q[1]+.04,q[2],{ry:F.ry})}
   for(const x of[-1.55,1.55]){const P=[[2.5,y0+.92],[2.8,y0+.92],[4.4,G+.98],[4.7,G+.98]].map(([z,y])=>F.p(x,y,z));tube(P,.025,iron,6);for(const[z,y]of[[2.62,y0],[4.6,G]]){bar(F.p(x,y,z),F.p(x,y+.95,z),.022,iron)}solid(XE+2.5,XE+4.7,ZC-x-.05,ZC-x+.05,G-.5,y0+1)}
   for(const x of X){const[wx,,wz]=F.p(x,0,3.19),yp=y0-.24;lathe([[.001,0],[.2,0],[.22,.04],[.3,.42],[.34,.46],[.34,.52],[.3,.52],[.28,.48],[.001,.48]],terra,wx,yp,wz,20);add(new THREE.SphereGeometry(.42,14,10),hedgeM,wx,yp+.86,wz);solid(wx-.3,wx+.3,wz-.3,wz+.3,yp-.5,yp+1.2)}});
  // the blue banner hung in the middle bay
  decal((g,W,H)=>{g.fillStyle='#2b86c8';g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3a97d8');gr.addColorStop(1,'#2478b8');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.font='600 30px Georgia,serif';try{g.letterSpacing='5px'}catch{}g.fillText('WELCOME TO',W/2,H*.2);g.font='600 74px Georgia,serif';try{g.letterSpacing='6px'}catch{}g.fillText('BARNARD',W/2+3,H*.32);
    g.strokeStyle='#8fc4ea';g.lineCap='round';const sp=(cx,cy,r,d,t0)=>{g.beginPath();for(let k=0;k<=60;k++){const t=k/60,a=t0+d*t*7.2,q=r*(1-.8*t);k?g.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q):g.moveTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}g.stroke()};for(const d of[-1,1]){g.lineWidth=6;sp(W/2+d*74,H*.56,62,d,d>0?Math.PI:0);sp(W/2+d*150,H*.7,54,-d,d>0?0:Math.PI);g.lineWidth=4;sp(W/2+d*52,H*.74,40,-d,d>0?0:Math.PI);sp(W/2+d*120,H*.5,30,d,d>0?Math.PI:0)}g.lineWidth=6;g.beginPath();g.moveTo(W/2-200,H*.86);g.lineTo(W/2+200,H*.86);g.moveTo(W/2,H*.44);g.lineTo(W/2,H*.86);g.stroke();g.beginPath();g.moveTo(W/2-34,H*.6);g.lineTo(W/2+34,H*.6);g.lineTo(W/2+34,H*.66);g.quadraticCurveTo(W/2+30,H*.71,W/2,H*.73);g.quadraticCurveTo(W/2-30,H*.71,W/2-34,H*.66);g.closePath();g.fillStyle='#2b86c8';g.fill();g.stroke()},512,768,2.25,3.3,...F.p(0,6.9,cz-.2),F.ry,{double:true,opaque:true,far:D});
  for(const s of[-1,1])bar(F.p(s*1.12,8.5,cz-.2),F.p(s*1.9,9.3,cz-.1),.008,iron,4);
 }
 // ================= roofs (placed from the orthophoto) =================
 {const yr=Y.r,yl=Y.rl,U2=(x0,x1,z0,z1,h,m=ahu,y=yr)=>box(x1-x0,h,z1-z0,m,(x0+x1)/2,y,(z0+z1)/2);
  // seams across the lower front roof and the gutter behind the east cornice
  far(D,()=>{for(let z=ZN+2.2;z<ZS-1;z+=1.9)box(8.4,.05,.08,roofD,-180.9,yl,z);for(let z=ZN+1.5;z<ZS-1;z+=1.2)box(1,.05,.08,roofD,XE-T-.6,yl+.02,z)});box(.9,.03,ZS-ZN-2,roofD,XE-T-.6,yl,ZC);
  // brick bulkhead with its brown roof, door and vent
  U2(-196.6,-188.5,-104.7,-100,3.7,bk);U2(-196.8,-188.3,-104.9,-99.8,.18,roofB,yr+3.7);box(1,2.1,.08,ahu,-190.2,yr,-99.96);cyl(.22,.22,.9,alu,-194.6,yr+3.88,-102.3,12);
  // louvred plant at both ends of the front range and on the two stair towers
  U2(-192,-187,-121.2,-119.3,1.7,roofD);U2(-192,-186,-119.3,-116.2,2.6);U2(-192,-188.8,-116.2,-114.1,2);U2(-192.6,-186.2,-80.4,-76,2.5);U2(-191.6,-187.4,-79.6,-76.8,.3,roofD,yr+2.5);
  U2(-213.2,-209.9,-116,-114.2,.5,roofD);U2(-213.2,-209.9,-81.5,-79.9,.5,roofD);U2(-209.6,-208.6,-115.8,-114.6,.9);U2(-209.6,-208.6,-81.3,-80.1,.9);
  // three air handlers in a row on the west half, each a dark casing with a lighter top section
  for(const[z0,z1]of[[-101.4,-96.4],[-95.4,-90.2],[-89.75,-86.4]]){U2(-211.1,-202.6,z0,z1,1.9,roofD);U2(-208.3,-203.6,z0+1.2,z1-.9,.8,ahu,yr+1.9);far(D,()=>{for(const x of[-210.2,-209.2])cyl(.3,.3,.5,alu,x,yr+1.9,(z0+z1)/2,10);box(.12,1.2,z1-z0-.6,alu,-202.5,yr+.3,(z0+z1)/2)})}
  // condensers with fans, the dark unit north of the bulkhead, ducts
  for(const[x0,x1,z0,z1]of[[-212.8,-209.7,-105.8,-101.9],[-202.8,-200.1,-105.8,-101.9],[-199.7,-196.3,-111,-108.1],[-196.1,-193.8,-112,-108.3]]){U2(x0,x1,z0,z1,1.3);far(D,()=>{const n=z1-z0>3.2?2:1;for(let k=0;k<n;k++)cyl(.5,.5,.1,dark,(x0+x1)/2,yr+1.3,z0+(z1-z0)*(k+.5)/n,16)})}
  U2(-192.2,-188,-109.1,-106,2.1,roofD);U2(-195.9,-193,-107.7,-106,1.2,roofD);U2(-196.75,-195.3,-89.3,-86,1.1);far(D,()=>{box(.5,.5,6,alu,-199.2,yr+.2,-104.5);box(4.5,.4,.4,alu,-198,yr+.2,-107.4)});
  // skylights
  for(const[x0,x1,z0,z1]of[[-192.4,-187.6,-98.7,-96],[-194,-190.5,-89.3,-84.75],[-188.6,-185.9,-89.5,-87.7],[-187.6,-185.9,-85.8,-83.1]]){U2(x0,x1,z0,z1,.3,roofD);U2(x0+.15,x1-.15,z0+.15,z1-.15,.06,glass,yr+.3)}
 }
 // ================= the annex against the north-west corner (plain brick, 10 m to its roof) =================
 fblock([[XW+.3,-127.2],[-201.9,-127.2],[-201.9,ZN2-.05],[TW,ZN2-.05],[TW,ZN2-2.75],[XW+.3,ZN2-2.75]],-7,10.1,{L:-5,kind:0,color:[.2,.086,.062],fh:3.7,bay:3.3,seed:5,roof:[.52,.52,.5]});

 // ================= forecourt =================
 {// the black wayfinding pylon on the north edge of the court, facing the gate
  {const x=-166,z=-103.25;box(.16,2,.78,frm,x,G,z);decal((g,W,H)=>{g.fillStyle='#161616';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.font='600 34px Georgia,serif';try{g.letterSpacing='4px'}catch{}g.fillText('BARNARD',W/2+2,52);g.fillStyle='#dfe6ea';g.fillRect(24,90,W-48,300);g.fillStyle='#7fa3c4';for(const[a,b,c,d]of[[40,104,70,50],[40,170,60,90],[120,110,64,70],[124,200,60,54],[40,280,150,40],[150,330,60,44]])g.fillRect(a,b,c,d);g.fillStyle='#9fbf8a';g.fillRect(118,262,70,12);g.fillStyle='#c33';g.beginPath();g.arc(205,225,6,0,7);g.fill()},256,512,.7,1.4,x+.085,G+1.22,z,Math.PI/2,{opaque:true,far:D});solid(x-.1,x+.1,z-.4,z+.4,G-.5,G+2)}
  // clipped hedges on the corner of the court by the lawn bed
  hedge(-169.5,-109.55,-165.2,-108.95,.6);hedge(-165.05,-108.95,-164.45,-103.75,.6);
  // yews against the wall either side of the steps, and the shrubbery in the beds along the fence (seeded so it is the same every time)
  let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,SH=[];
  for(const[z0,z1]of[[ZN+.6,ZC-10.2],[ZC+10.2,ZS-.6]])for(let z=z0+.6;z<z1;z+=1.05+rn()*.4){const r=.5+rn()*.25;SH.push([-174.4+rn()*.4,z,r,.8+rn()*.45])}
  for(const[x0,x1,z0,z1,n]of[[-163.2,-157.9,-123.4,-117.8,16],[-162.6,-157.9,-116,-104.4,26],[-164.2,-157.9,-93,-75.4,48],[-168.8,-165.6,-86.4,-75.4,16],[-169.2,-164,-123.4,-118.2,10]])for(let i=0;i<n;i++){const x=x0+rn()*(x1-x0),z=z0+rn()*(z1-z0),r=.35+rn()*.45;SH.push([x,z,r,.5+rn()*.7])}
  inst(new THREE.SphereGeometry(1,9,7),hedgeM,SH.map(([x,z,r,h])=>[x,groundAt(x,z).h+h*.3,z,rn()*6,r,h*.7,r*(.8+rn()*.4)]));
  // two notice stands at the foot of the steps
  far(D,()=>{for(const z of[ZC-2.9,ZC+2.9]){const x=-170.7;cyl(.18,.2,.04,iron,x,G,z,12);cyl(.025,.025,1.15,iron,x,G,z,8);box(.04,.62,.46,iron,x,G+1.05,z)}});
  // a white car in the bay south of the axis, as in the 2024 photograph
 }
 // ================= The Spirit of the Greek Games (Chester Beach, 1928): a running torch-bearer in green bronze on a white marble block =================
 {const sx=-164.3,sz=-116.4,ry=-Math.PI/2,gy=groundAt(sx,sz).h,S=M4(sx,sz,ry),py=gy+1.14,J=(x,y,z)=>S(x,py+y,z),up=new THREE.Vector3(0,1,0);
  const limb=(a,b,r1,r2,seg=10)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),len=d.length(),e=add(new THREE.CylinderGeometry(r2,r1,len,seg),verd,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);e.quaternion.setFromUnitVectors(up,d.normalize());add(new THREE.SphereGeometry(r1,seg,8),verd,...a);add(new THREE.SphereGeometry(r2,seg,8),verd,...b)};
  // block: plinth, die, chamfered top, the gilt inscription and medals on the face toward the hall
  box(1.3,.12,1.08,marble,sx,gy,sz,{ry});box(1.16,.96,.94,marble,sx,gy+.12,sz,{ry});box(1.08,.06,.86,marble,sx,gy+1.08,sz,{ry});solid(sx-.6,sx+.6,sz-.65,sz+.65,gy-1,gy+3);
  decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font='600 92px Georgia,serif';try{g.letterSpacing='10px'}catch{}g.fillStyle='#a8842c';g.fillText('BARNARD GREEK GAMES',W/2,H/2,W-20)},1024,128,.9,.1125,...S(0,gy+.93,.476),ry,{far:D});
  far(D,()=>{for(const x of[-.345,-.115,.115,.345])add(new THREE.CylinderGeometry(.024,.024,.012,14).rotateX(Math.PI/2),gold,...S(x,gy+.8,.474),{ry})});
  far(D,()=>{add(new THREE.CylinderGeometry(.47,.5,.07,26).scale(1,1,.74),verd,...S(.02,py-.035,-.04),{ry});
   const blob=(q,a,b,c)=>add(new THREE.SphereGeometry(1,14,10),verd,...q,{ry,s:[a,b,c]});
   const hipL=J(.1,.9,.03),hipR=J(-.08,.9,-.03),knL=J(.3,.56,.2),knR=J(-.22,.5,-.14),anL=J(.24,.1,.12),anR=J(-.5,.2,-.3),wa=J(.04,1.08,.02),ch=J(.12,1.36,.05),nk=J(.17,1.5,.06),hd=J(.23,1.65,.08),shR=J(-.06,1.47,-.02),elR=J(-.28,1.56,-.1),haR=J(-.36,1.76,-.04),shL=J(.32,1.4,.12),elL=J(.5,1.16,.26),haL=J(.68,1.22,.4);
   // legs in full stride: the left bent forward, the right trailing on its toes
   limb(hipL,knL,.1,.07);limb(knL,J(.28,.36,.13),.068,.062);limb(J(.28,.36,.13),anL,.062,.04);limb(anL,J(.42,.04,.2),.042,.03);limb(hipR,knR,.1,.07);limb(knR,J(-.34,.37,-.24),.068,.06);limb(J(-.34,.37,-.24),anR,.06,.04);limb(anR,J(-.54,.04,-.2),.042,.03);
   // short belted tunic with blown folds, torso leaning into the run
   {const g=new THREE.LatheGeometry([[.001,.56],[.25,.56],[.3,.6],[.27,.78],[.2,.98],[.155,1.1],[.001,1.1]].map(q=>new THREE.Vector2(...q)),28),P=g.attributes.position;for(let k=0;k<P.count;k++){const x=P.getX(k),z=P.getZ(k),y=P.getY(k),a=Math.atan2(z,x),f=1+.11*Math.sin(a*7)*Math.max(0,(1.05-y)/.5);P.setX(k,x*f);P.setZ(k,z*f)}g.computeVertexNormals();add(g,verd,...J(.02,0,0),{ry})}
   limb(wa,ch,.15,.165);blob(J(.13,1.34,.07),.18,.17,.14);limb(shR,shL,.065,.065);add(new THREE.TorusGeometry(.165,.024,6,18).rotateX(Math.PI/2),verd,...J(.04,1.09,.02));add(new THREE.TorusGeometry(.2,.03,6,18,Math.PI*1.1).rotateX(1.1).rotateY(.5),verd,...J(.1,1.3,.04),{ry});
   // head turned along the run, hair gathered behind
   limb(ch,nk,.07,.05);limb(nk,hd,.05,.05);blob(hd,.095,.115,.105);blob(J(.2,1.69,.05),.1,.095,.11);add(new THREE.SphereGeometry(.055,10,8),verd,...J(.13,1.66,-.02));
   // right arm thrown back with the torch, left arm reaching ahead
   limb(shR,elR,.055,.045);limb(elR,haR,.045,.036);limb(J(-.66,1.5,-.25),J(-.16,1.98,.12),.02,.046,8);add(new THREE.SphereGeometry(1,10,8),verd,...J(-.1,2.05,.16),{s:[.06,.11,.06]});limb(shL,elL,.055,.045);limb(elL,haL,.045,.036);blob(haL,.04,.03,.05)});
 }
}
