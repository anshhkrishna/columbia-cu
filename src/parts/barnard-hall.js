// Barnard Hall (Arnold W. Brunner with Buchman & Fox, 1916-17; "Students Hall" until 1926) rebuilt by hand from photographs,
// and the brick forecourt between its steps and the Broadway gate, with the Spirit of the Greek Games.
// The survey block is dropped: every wall here is brick pieces round real window openings, with the limestone trim on top.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SL,terrain,groundAt,PLANTERS} from '../kit.js';
import {openBox,capital,palmette,shrub,ball,torchBearer} from './barnard-hall-kit.js';

// ---- the numbers everything hangs on (read off the 2024 orthophoto and photographs from Broadway)
const ZC=-98.2,XE=-175.6,XW=-213.8,XM=-192.6;      // axis of the front; east wall; west wall; back of the front range
const ZN=-121.8,ZS=-74.6,ZN2=-113.5,ZS2=-81.7;     // ends of the front range; north and south walls of the block behind it
const G=-.2,T=.5,D=150;                             // forecourt level; wall thickness; how far off the fine detail is still drawn
// storey lines: b first floor (top of the steps), sp spring of the arcade, s2/s3 second and third floors, belt, attic, main entablature, cornice top
const Y={b:.76,sp:4.8,s2:7,s3:11,b0:16.28,b1:17.4,e:20.95,t:23.45,r:22.4,rl:20.6};

export const drop=[/^Barnard Hall/];
// the forecourt is level from the gate to the steps and falls gently to the lawn north of it
export const level=[[-176,-112.5,-164,-87.5,G],[-176,-117.5,-159,-112.6,-.45,'max'],[-176,-122.5,-159,-117.6,-.8,'max'],[-176,-87.4,-169,-82.5,-.3,'max'],[-176,-82.4,-169,-74,-.5,'max']];
// the stoop under the columns and the six granite steps down to the brick
export const slabs=[{x0:XE,x1:-172.85,z0:ZC-9.6,z1:ZC+9.6,y0:Y.b},{x0:-172.85,x1:-171.1,z0:ZC-9.6,z1:ZC+9.6,y0:Y.b,y1:G,ax:'x',steps:6}];
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 // planted ground first, then the brick as the 2024 orthophoto has it: the path along the front, the court on the gate's axis with its
 // north arm, the car bay south of it, and the spur to the statue. No kerbs: brick runs straight up to the grass
 R(Gs,XE,-124,-157,-72);
 R(Br,-172.3,-124,-169.7,-88);R(Br,-172.3,-103.4,-157,-93.9);R(Br,-172.3,-108.4,-165.1,-103.4);R(Br,-173,-93.9,-165.2,-88.5);R(Br,-173,-88.6,-168.2,-85.6);R(Br,-173,-85.7,-170.7,-72);R(Br,-169.8,-117,-165.2,-116);
 // the paved corner in front of Sulzberger, cut off from the planting by a low wall on the diagonal
 poly([[-170.7,-84.6],[-169.6,-83.6],[-161.4,-75.1],[-161.4,-72],[-170.7,-72]]);g.fillStyle=Cn;g.fill();R(Cn,XE,-74.5,-172.9,-72);
 // the stoop and steps, and three granite diamonds let into the brick at their foot
 R(Gn,XE,ZC-9.6,-171.1,ZC+9.6);
 g.fillStyle=Gn;for(const z of[ZC-4.85,ZC,ZC+4.85]){poly([[-170.95,z],[-170.55,z-.42],[-170.15,z],[-170.55,z+.42]]);g.fill()}
}
export const places=[['Barnard Hall',-186,ZC,26,'Arnold W. Brunner, 1917. Called Students Hall until 1926; its four limestone columns face the Broadway gate.'],['Spirit of the Greek Games',-164.3,-116.4,6,'Chester Beach\'s bronze torch-bearer, given by the Class of 1905 for the 25th Greek Games. The games were held each spring from 1903 to 1967.']];
export const stops=[['Barnard Hall',-164,ZC,1.57]];
export const trees=[[-160.4,-112.6,15,0],[-160.8,-119.6,16,1],[-159.6,-106.4,12,0],[-159.4,-90.6,15,0],[-161.6,-84.2,13,1],[-159.8,-78.6,16,0]];

// ---- materials (made once)
const bk=stone(0,'#80574a',{scale:.42,k:.55,flood:.05}),bkd=stone(0,'#694539',{scale:.42,k:.55,flood:.05}),ls=stone(1,'#c4bba6',{k:.5,bump:.35,flood:.1}),
 frm=plain('#1b1a18',.6,.3,'bhfr'),oak=stone(3,'#8f6236',{scale:.9,k:.6}),roofM=plain('#b6b3aa',.95,0,'bhroof'),roofD=plain('#77746d',.95,0,'bhroof'),ahu=plain('#8d9194',.7,.3,'bhahu'),
 terra=plain('#b57a5c',.95,0,'bhroof'),marble=stone(3,'#e9e5dc',{k:.3,bump:.1,rough:.5}),gold=plain('#b08d3a',.3,.8,'gold'),
 lit=pmat('bhlit',{params:{color:'#1c1a16',roughness:.1},body:'gE=vec3(1.,.72,.42)*uNight*.36;'}),roofB=plain('#6e5f55',.95,0,'bhroof'),acW=plain('#cfccc2',.7,0,'bhahu'),
 // window glass: sky-grey by day so the dark sashes read against it; at night some rooms are lit (wg1) and the rest dark (wg0)
 WG=n=>pmat('bhwin'+n,{params:{color:'#55595a',roughness:.07,metalness:.12},body:`gAlb*=mix(.7,1.12,vn(vWP.xy*.33+vWP.z*.21));gE=mix(vec3(1.,.6,.28),vec3(1.,.78,.5),vn(vWP.xy*.4))*uNight*${n?'.3':'.01'};`}),wg0=WG(0),wg1=WG(1),
 verd=stone(3,'#8aa388',{k:.5,bump:.2,rough:.6}),shade=plain('#d6cfbd',.95,0,'bhroof'),
 paper=plain('#efeee8',.95,0,'bhroof'),signG=plain('#1d2b27',.6,.3,'bhfr'),slate=plain('#4a4d50',.6,.3,'bhfr'),petal=[plain('#efe9ea',.95,0,'bhroof'),plain('#d98aa0',.95,0,'bhroof')],spikeM=plain('#6a3b3a',.95,0,'bhroof'),
 mulch=stone(3,'#3a2a1f',{scale:.8,k:.9,bump:.9}),sealM=stone(3,'#8f887a',{k:.5,bump:.2}),yew=stone(7,'#4a5f2d',{scale:.9,k:.9,bump:1.2}),leafM=stone(7,'#566a30',{scale:.9,k:.9,bump:1.2}),twig=stone(7,'#2f3f1c',{scale:.9,k:.9,bump:1.2}),boxM=stone(7,'#3f5626',{scale:.9,k:.9,bump:1.2}),
 // copper cresting: a running guilloche between beaded edges, one 1.2 m length of it drawn once and repeated
 crestM=(()=>{const W=512,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#8fb8a6';g.fillRect(0,0,W,H);for(let i=0;i<260;i++){g.fillStyle=i%2?'#a9cdbc30':'#6f9c8a30';g.fillRect((i*197)%W,(i*83)%H,9+i%23,30+i%60)}
  const wave=(d,w,col,oy)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let x=-8;x<=W+8;x+=4){const y=H/2+oy+d*56*Math.sin(x/W*Math.PI*4);x<0?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()};
  for(const d of[1,-1]){wave(d,24,'#4f7767',5);wave(d,17,'#bfe0d0',-1);wave(d,5,'#7da895',1)}
  for(const x of[64,192,320,448]){for(const[q,k,o]of[[23,'#4f7767',4],[19,'#b9dccb',0],[8,'#5d8676',1]]){g.fillStyle=k;g.beginPath();g.arc(x,H/2+o,q,0,7);g.fill()}}
  for(const y of[14,H-14]){g.fillStyle='#577f6f';g.fillRect(0,y-11,W,24);for(let x=8;x<W;x+=16){g.fillStyle='#b4d6c6';g.beginPath();g.arc(x,y,6,0,7);g.fill()}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,roughness:.75})})();

export default function build(){
 const FR=[],LB=[],SD=[],HB=[],CR=[]; // instanced unit boxes: window bars, small limestone blocks, window shades, raised brick headers; lengths of cresting
 // a wall frame: local x runs along the wall, y is up, z comes out of the wall; (cx,cz) is where local x=0 meets the wall face
 const frame=(cx,cz,ry)=>{const p=M4(cx,cz,ry);return{p,ry,b:(w,h,d,m,x,y,z,o)=>box(w,h,d,m,...p(x,y,z),{ry,...o}),a:(g,m,x,y,z,o)=>add(g,m,...p(x,y,z),{ry,...o}),i:(L,w,h,d,x,y,z)=>L.push([...p(x,y+h/2,z),ry,w,h,d])}};
 // one storey band of wall from x0 to x1 between ya and yb, left open at ops [{x,w,y0,y1,arch}] (arch: y1 is the spring, a half-round above it)
 const band=(F,x0,x1,ya,yb,ops,m=bk)=>{let c=x0;for(const q of ops.slice().sort((a,b)=>a.x-b.x)){const l=q.x-q.w/2;if(l>c+.01)F.b(l-c,yb-ya,T,m,(l+c)/2,ya,-T/2);if(q.y0>ya+.01)F.b(q.w,q.y0-ya,T,m,q.x,ya,-T/2);
   if(q.arch){const R=q.w/2,pts=[[-R,yb-q.y1],[-R,0]];for(let i=1;i<20;i++){const a=Math.PI*(1-i/20);pts.push([R*Math.cos(a),R*Math.sin(a)])}pts.push([R,0],[R,yb-q.y1]);prism(pts,T,m,...F.p(q.x,q.y1,-T/2),{ry:F.ry})}else if(yb>q.y1+.01)F.b(q.w,yb-q.y1,T,m,q.x,q.y1,-T/2);c=q.x+q.w/2}
  if(x1>c+.01)F.b(x1-c,yb-ya,T,m,(x1+c)/2,ya,-T/2)};
 // half-round ring standing on (x,y): archivolts and brick arches
 const ring=(F,x,y,r0,r1,d,m,z)=>{const pts=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;pts.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=24;i>=0;i--){const a=Math.PI*i/24;pts.push([r0*Math.cos(a),r0*Math.sin(a)])}prism(pts,d,m,...F.p(x,y,z),{ry:F.ry})};
 // dark sash bars round a pane w by (y1-y0): nx lights across, ny up
 const sash=(F,x,w,y0,y1,nx=1,ny=2,z=-.27,t=.075)=>{F.i(FR,t,y1-y0,t,x-w/2+t/2,y0,z);F.i(FR,t,y1-y0,t,x+w/2-t/2,y0,z);F.i(FR,w,t,t,x,y0,z);F.i(FR,w,t,t,x,y1-t,z);for(let k=1;k<nx;k++)F.i(FR,t,y1-y0,t,x-w/2+w*k/nx,y0,z);for(let k=1;k<ny;k++)F.i(FR,w,t*.9,t,x,y0+(y1-y0)*k/ny-t/2,z)};
 const pane=(F,x,w,y0,y1,m)=>{if(!m){const q=F.p(x,y0,0),h=Math.sin(q[0]*12.9898+q[1]*78.233+q[2]*37.719)*43758.5453,f=h-Math.floor(h);m=f>.6?wg1:wg0;const k=f*7.3%1;if(k<.38&&w<1.5)F.i(SD,w-.1,(y1-y0)*(.2+k),.012,x,y1-(y1-y0)*(.2+k)-.03,-.262)}F.b(w,y1-y0,.06,m,x,y0,-.3)};
 // a run of mouldings along a wall face: prof = [[y0,y1,projection],...]; e0/e1 carry each one round an outer corner (1) or stop it short of an inner one (-1); zf is the face they spring from
 const mould=(F,x0,x1,prof,e0,e1,m=ls,zf=0,zin=-T)=>{for(const[ya,yb,pr]of prof){const a=x0-e0*pr,b=x1+e1*pr;F.b(b-a,yb-ya,zf+pr-zin,m,(a+b)/2,ya,(zf+pr+zin)/2)}};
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
  {const dh=3,z=-.3; // oak leaves glazed two by four over a kick panel, in a dark iron frame, a transom of four lights and the bronze band under the fan
   for(const s of[-1,1]){const lw=w/2-.08,cx=x+s*(lw/2+.01);F.b(lw,dh,.07,oak,cx,y0,z+.02);F.b(lw-.3,dh-.66,.02,lit,cx,y0+.46,z+.06);
    far(D,()=>{F.b(.035,dh-.66,.03,oak,cx,y0+.46,z+.075);for(let k=1;k<4;k++)F.b(lw-.3,.035,.03,oak,cx,y0+.46+(dh-.66)*k/4,z+.075);F.b(lw-.36,.2,.02,oak,cx,y0+.14,z+.06);F.b(.07,.34,.012,alu,x+s*.085,y0+1.02,z+.062);F.b(.03,.3,.05,alu,x+s*.085,y0+1.04,z+.09)})}
   F.b(.11,dh,.12,frm,x-w/2+.055,y0,z+.04);F.b(.11,dh,.12,frm,x+w/2-.055,y0,z+.04);F.b(w,.16,.14,frm,x,y0+dh,z+.03);sash(F,x,w-.08,y0+dh+.16,ys-.16,4,1,z+.05);F.b(w,.16,.1,dkb,x,ys-.16,z+.05)}};
 // the wing bays of the first storey: a tall three-light window under a blind brick arch whose limestone tympanum carries a roundel, with a console keystone
 const blind=(F,x)=>{const w=2.2,y0=1.85,y1=4.95,R=1.1,ya=y1+.14;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,3,3,-.27,.07);F.b(w+.6,.2,.42,ls,x,y0-.2,.06);F.b(w+.3,.14,.12,ls,x,y1,.02);
  const hd=[];for(let i=0;i<=24;i++){const a=Math.PI*i/24;hd.push([R*Math.cos(a),R*Math.sin(a)])}prism(hd,.1,ls,...F.p(x,ya,.01),{ry:F.ry});ring(F,x,ya,R,R+.46,.07,bkd,0);
  F.a(new THREE.CylinderGeometry(.3,.3,.06,22).rotateX(Math.PI/2),ls,x,ya+.46,.08);F.a(new THREE.TorusGeometry(.33,.035,6,24),ls,x,ya+.46,.07);
  prism([[-.15,0],[.15,0],[.24,.8],[-.24,.8]],.3,ls,...F.p(x,ya+R-.12,.12),{ry:F.ry});F.b(.56,.09,.38,ls,x,ya+R+.68,.14);F.a(new THREE.CylinderGeometry(.1,.1,.34,12).rotateZ(Math.PI/2),ls,x,ya+R+.55,.28)};
 // second storey: a small window with a stone sill and a gauged brick head (in the portico: a limestone frame with lugged feet under a pediment)
 const win2=(F,x,ped)=>{if(ped){const w=1.34,y0=7.6,y1=9.5;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,1,2);for(const s of[-1,1])F.b(.4,y1-y0+.5,.14,ls,x+s*(w/2+.2),y0-.1,.05);F.b(w+1,.5,.14,ls,x,y1,.05);F.b(w+.8,.14,.3,ls,x,y0-.14,.05);for(const s of[-1,1])F.b(.52,.3,.16,ls,x+s*(w/2+.2),y0-.14,.06);
   const W2=(w+1.3)/2,H2=.62;F.b(w+1.3,.12,.34,ls,x,y1+.5,.1);F.b(w+1.02,.1,.2,ls,x,y1+.4,.07);prism([[-W2+.1,0],[W2-.1,0],[0,H2-.06]],.14,ls,...F.p(x,y1+.62,.03),{ry:F.ry});prism([[-W2,0],[0,H2],[W2,0],[W2-.34,0],[0,H2-.17],[-W2+.34,0]],.32,ls,...F.p(x,y1+.62,.11),{ry:F.ry})}
  else{const w=1.2,y0=7.78,y1=9.52;pane(F,x,w,y0,y1);sash(F,x,w,y0,y1,1,2);F.b(w+.5,.14,.3,ls,x,y0-.14,.03);F.b(w+.46,.36,.05,bkd,x,y1,-.005)}};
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
  const[c0,c1]=o.cx||[e0,e1];
  mould(F,x0,x1,[[Y.e,Y.e+.26,.06],[Y.e+.26,Y.e+.36,.13],[Y.e+.36,Y.e+1.04,.07],[Y.e+1.04,Y.e+1.18,.17],[Y.e+1.18,Y.e+1.5,.22],[Y.e+1.5,Y.e+1.62,.5]],e0,e1);
  mould(F,x0,x1,[[Y.e+1.62,Y.e+2.02,1.02],[Y.e+2.02,Y.e+2.14,1.08],[Y.e+2.14,Y.t,1.16]],e0,e1);
  if(o.cx)for(const x of[x0-T/2,x1+T/2])F.b(T+.04,.84,T+.04,ls,x,Y.e+1.65,-T/2);   // plug the roof side of the inner corners
  blocks(F,x0-e0*.34,x1+e1*.34,Y.e+1.2,.2,.27,.24,.36,.45);
  // copper cresting on the cornice (the guilloche strip) with a palmette every bay
  mould(F,x0,x1,[[Y.t,Y.t+.6,1.12]],c0,c1,copper,0,1.02);mould(F,x0,x1,[[Y.t,Y.t+.05,1.17],[Y.t+.6,Y.t+.66,1.16]],c0,c1,copper,0,.99);
  {const a=x0-c0*1.12,b=x1+c1*1.12,n=Math.max(1,Math.round((b-a)/1.2)),w=(b-a)/n;for(let i=0;i<n;i++)CR.push([...F.p(a+w*(i+.5),Y.t+.325,1.126),F.ry,w,.55,1])}
  // attic: a panel of patterned brick between each pair of windows (projecting headers either side of a soldier-course field), a brick roundel where the gap is wide
  if(p0||p1)far(D,()=>{const bx=[x0+(p0?1.45:0)-.62,...B.map(b=>b.x),x1-(p1?1.45:0)+.62],ya=Y.b1+.5,yb=Y.e-.42;for(let i=0;i<bx.length-1;i++){const l=bx[i]+.625,r=bx[i+1]-.625,g=r-l,x=(l+r)/2;if(g<1.5)continue;
   const field=(cx,w)=>{for(let k=0;k<Math.round((yb-ya)/.3);k++)for(let q=0;q<Math.round(w/.2);q++)F.i(HB,.08,.22,.05,cx-w/2+.1+q*.2,ya+.04+k*.3,.012)},strip=(cx)=>{for(let k=0;k<Math.round((yb-ya)/.2);k++)F.i(HB,.1,.08,.06,cx+(k%2?.06:-.06),ya+k*.2,.014)};
   if(g>4){for(let k=0;k<40;k++){const a=k*Math.PI/20;F.i(HB,.1,.1,.06,x+Math.cos(a)*.86,(ya+yb)/2-.05+Math.sin(a)*.86,.014)}for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)if(u*u+v*v<9.5)F.i(HB,.08,.14,.05,x+u*.2,(ya+yb)/2-.07+v*.2,.012);for(const s of[-1,1]){strip(x+s*(g/2-.3));strip(x+s*(g/2-.55))}}
   else{field(x,Math.min(.8,g-1.1));for(const s of[-1,1])strip(x+s*(g/2-.28))}}});
  const n=Math.max(1,Math.round((len+e0+e1)/4.9)),A=[];for(let i=0;i<n;i++)A.push(F.p(x0-(e0?.5:0)+(len+(e0?.5:0)+(e1?.5:0))*(i+.5)/n,Y.t,1.12));if(o.ant)A.length=0,o.ant.forEach(x=>A.push(F.p(x,Y.t,1.12)));
  ANT.push(...A.map(q=>[...q,F.ry]));
  // corner piers: channelled limestone from the water table to the belt, and again through the attic
  for(const[on,xc]of[[p0,x0+.725],[p1,x1-.725]])if(on){F.b(1.45,Y.b0-Y.b,.1,ls,xc,Y.b,.03);F.b(1.45,Y.e-Y.b1,.1,ls,xc,Y.b1,.03);for(const[ya,yz]of[[Y.b,Y.b0],[Y.b1,Y.e]]){const n=Math.round((yz-ya)/.64),h=(yz-ya)/n;for(let k=0;k<n;k++)F.i(LB,1.5,h-.04,.1,xc,ya+k*h+.02,.11)}}};
 const ANT=[],bush=([core,leaves],m,L)=>{inst(core,twig,L);inst(leaves,m,L).castShadow=false};   // shrubs: dark inside, leaves over it

 // ================= the walls =================
 const E=frame(XE,ZC,Math.PI/2),HL=(ZS-ZN)/2;
 face(E,-HL,HL,[-20.4,-16.8,-13.2,-9.6,{x:-4.9,k:'p'},{x:0,k:'p'},{x:4.9,k:'p'},9.6,13.2,16.8,20.4],{pier:[1,1],ext:[1,1],ant:[-22.05,-17.15,-12.25,-7.35,-2.45,2.45,7.35,12.25,17.15,22.05]});
 const xr=(XM+XE)/2,wr=(XE-XM)/2,zr=(ZN2+ZS2)/2;
 face(frame(xr,ZN,Math.PI),-wr,wr,[-5.4,-1.8,1.8,5.4],{pier:[1,1],ext:[1,1]});                       // north end of the front range, on Lehman Lawn
 face(frame(xr,ZS,0),-wr,wr,[-5.4,-1.8,1.8,5.4],{pier:[1,1],ext:[1,1]});                             // south end, against the Quad
 face(frame(XM,(ZN+ZN2)/2,-Math.PI/2),-(ZN2-ZN)/2,(ZN2-ZN)/2,[-1.6,1.9],{ext:[1,-1],gl:-3.6});         // back of the front range, north of the main block
 face(frame(XM,(ZS+ZS2)/2,-Math.PI/2),-(ZS-ZS2)/2,(ZS-ZS2)/2,[.2],{ext:[-1,1],gl:-4.2});               // and south of it
 const TW=-207.9; // east side of the two stair towers at the west corners
 face(frame((TW+XM)/2,ZN2,Math.PI),-(XM-TW)/2,(XM-TW)/2,[-5.4,-1.8,1.8,5.4],{gl:-4,hi:0,cx:[-1,-1]});            // north wall of the main block (the annex stands against its west half)
 face(frame((TW+XM)/2,ZS2,0),-(XM-TW)/2,(XM-TW)/2,[-5.4,-1.8,1.8,5.4],{gl:-4.7,cx:[-1,-1]});                     // south wall of the main block
 face(frame((XW+TW)/2,ZN2-2.7,Math.PI),-(TW-XW)/2,(TW-XW)/2,[.3],{pier:[0,1],ext:[1,1],hi:1});        // north-west tower, above the annex
 face(frame(TW,ZN2-1.35,Math.PI/2),-1.35,1.35,[],{ext:[-1,1]});
 face(frame((XW+TW)/2,ZS2+2.3,0),-(TW-XW)/2,(TW-XW)/2,[-.3],{pier:[1,0],ext:[1,1],gl:-5});            // south-west tower
 face(frame(TW,ZS2+1.15,Math.PI/2),-1.15,1.15,[],{ext:[1,-1]});
 {const z0=ZN2-2.7,z1=ZS2+2.3,h=(z1-z0)/2;face(frame(XW,(z0+z1)/2,-Math.PI/2),-h,h,[-14.4,-10.8,-7.2,-3.6,0,3.6,7.2,10.8,14.4],{pier:[1,1],ext:[1,1],gl:-5.1})} // Claremont Avenue front
 // window air conditioners where the photographs from Broadway show them
 far(D,()=>{for(const[x,y]of[[-20.4,11.5],[-9.6,11.5],[-16.8,17.47],[13.2,11.5],[20.4,7.78],[-13.2,7.78],[9.6,1.85]]){E.b(.62,.4,.5,acW,x,y+.02,-.02);E.b(.56,.3,.02,roofD,x,y+.07,.24)}});
 {const O=openBox();far(D,()=>{inst(O,frm,FR);inst(O,shade,SD);inst(O,ls,LB)})}
 // patterned brick, the cresting strip and its palmettes
 far(D,()=>{inst(openBox(false),bkd,HB).castShadow=false;inst(new THREE.PlaneGeometry(1,1),crestM,CR).castShadow=false;inst(palmette().scale(1.2,1.12,1),copper,ANT)});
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
   // the abacus with hollow sides; the capital under it comes from barnard-hall-kit.js
   const rt=r*.85;   const ab=[],hw=rt+.4,CQ=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let k=0;k<4;k++){const A=CQ[k],B=CQ[(k+1)%4];for(let i=0;i<8;i++){const t=i/8,c=hw*(1-.13*Math.sin(t*Math.PI));ab.push([(A[0]+(B[0]-A[0])*t)*c,(A[1]+(B[1]-A[1])*t)*c])}}
   prism(ab,.2,ls,wx,ce-.1,wz,{rx:-Math.PI/2});solid(wx-r,wx+r,wz-r,wz+r,y0-1,ce)}
  far(D,()=>inst(capital(r*.85),ls,X.map(x=>F.p(x,ce-1.78,cz))));
  // antae on the wall behind the outer columns, and the sill band under the big windows
  for(const s of[-1,1]){F.b(1.3,ce-y0,.22,ls,s*7.35,y0,.06);F.b(1.46,.34,.3,ls,s*7.35,y0,.08);F.b(1.44,.5,.3,ls,s*7.35,ce-.5,.08)}
  F.b(13.4,.3,.24,ls,0,11.45,.05);
  // entablature: architrave in three fasciae, the frieze carved BARNARD, dentils, modillions, corona and cymatium, returned to the wall at both ends
  const zf=cz+.63,xa=-8,xb=8;mould(F,xa,xb,[[ce,ce+.2,0],[ce+.2,ce+.44,.03],[ce+.44,ce+.58,.1],[ce+.58,ce+1.58,0],[ce+1.58,ce+1.7,.12],[ce+1.7,ce+1.95,.14],[ce+1.95,ce+2.05,.34],[ce+2.05,ce+2.33,.36],[ce+2.33,ce+2.67,.98],[ce+2.67,ce+2.87,1.05],[ce+2.87,ce+3.15,1.13]],1,1,ls,zf,0);
  blocks(F,xa-.28,xb+.28,ce+1.72,.17,.21,.14,.31,zf+.28,1);blocks(F,xa-.86,xb+.86,ce+2.07,.22,.24,.52,.77,zf+.9,1);
  box(3,.05,17.9,roofM,XE+1.6,ce+3.15,ZC);
  decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font='188px Georgia,"Times New Roman",serif';try{g.letterSpacing='96px'}catch{}g.fillStyle='#fff7';g.fillText('·BARNARD·',W/2+51,H*.53+4);g.fillStyle='#463f33';g.fillText('·BARNARD·',W/2+48,H*.53)},2048,256,8.2,1.02,...F.p(0,ce+1.08,zf+.012),F.ry,{far:D});
  // slate-grey tablets on the two middle columns, the iron handrails of the middle bay with their balusters
  far(D,()=>{for(const x of[-2.45,2.45]){const q=F.p(x,y0+2.1,cz+r*.985);box(.5,.66,.05,frm,q[0],q[1],q[2],{ry:F.ry});box(.44,.6,.02,slate,q[0]+.02,q[1]+.03,q[2],{ry:F.ry})}
   for(const x of[-1.75,1.75]){const top=z=>z<2.8?y0+.92:z>4.4?G+.92:y0+.92+(G-y0)*(z-2.8)/1.6,run=(h,rr)=>tube([[2.5,top(2.5)-h],[2.8,top(2.8)-h],[4.4,top(4.4)-h],[4.75,top(4.75)-h]].map(([z,y])=>F.p(x,y,z)),rr,iron,6);run(0,.028);run(.76,.014);
    for(let i=0;i<=8;i++){const z=2.55+i*.26,e=i%8===0;bar(F.p(x,e?(i?G:y0):top(z)-.76,z),F.p(x,top(z),z),e?.024:.011,iron,5)}solid(XE+2.5,XE+4.75,ZC-x-.05,ZC-x+.05,G-.5,y0+1)}
   // big box balls in swagged terracotta on granite blocks set into the steps, and little pots of flowers round a red spike
   const BX=[],SP=[],F1=[],F2=[],GP=[];
   for(const x of X){const[wx,,wz]=F.p(x,0,3.13),yp=y0-.3;box(.86,.3,.86,step,wx,yp,wz);lathe([[.001,0],[.27,0],[.29,.04],[.27,.08],[.33,.2],[.41,.5],[.42,.56],[.4,.6],[.43,.63],[.49,.68],[.5,.76],[.46,.79],[.42,.76],[.001,.7]],terra,wx,yp+.3,wz,28);
    for(let k=0;k<5;k++){const a=k*Math.PI*2/5;add(new THREE.TorusGeometry(.13,.022,5,10,Math.PI).rotateZ(Math.PI).translate(0,.5,.385),terra,wx,yp+.3,wz,{ry:a});add(new THREE.SphereGeometry(.035,7,5).translate(0,.5,.41),terra,wx,yp+.3,wz,{ry:a+Math.PI/5})}
    BX.push([wx,yp+.86,wz,x,1.22,1.16,1.22]);solid(wx-.45,wx+.45,wz-.45,wz+.45,yp-.5,yp+2)}
   for(const x of[-8.5,-3.45,3.45,8.5]){const[wx,,wz]=F.p(x,0,3.62),yp=y0-.32-.16;lathe([[.001,0],[.15,0],[.2,.27],[.235,.28],[.235,.34],[.2,.35],[.001,.32]],terra,wx,yp,wz,18);GP.push([wx,yp+.27,wz,x,.42,.24,.42]);for(let i=0;i<13;i++){const a=i*2.4,q=.05+.015*(i%4)+.011*i;(i%3?F1:F2).push([wx+Math.cos(a)*q,yp+.44+.05*((i*7)%4)/4,wz+Math.sin(a)*q])}for(let i=0;i<14;i++)SP.push([wx,yp+.36,wz,i*2.4,1,1,1]);solid(wx-.2,wx+.2,wz-.2,wz+.2,yp-.5,yp+.6)}
   bush(ball(),boxM,BX);bush(shrub(5,160,.12),leafM,GP);inst(new THREE.IcosahedronGeometry(.042,0),petal[0],F1);inst(new THREE.IcosahedronGeometry(.042,0),petal[1],F2);
   {const g=new THREE.ConeGeometry(.016,.55,4).translate(0,.27,0).rotateX(.42);inst(g,spikeM,SP)}
   // hanging lanterns seen through the transoms
   for(const b of[-4.9,0,4.9])F.b(.13,.24,.04,globe,b,4.08,-.2)});
  // the blue banner hung in the middle bay
  decal((g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2f9fdc');gr.addColorStop(1,'#48aee6');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.font='500 38px "Gill Sans","Helvetica Neue",sans-serif';g.fillText('WELCOME TO',W/2,H*.285);g.font='600 86px Optima,"Gill Sans",sans-serif';try{g.letterSpacing='5px'}catch{}g.fillText('BARNARD',W/2+2,H*.385,W*.92);
    // the gate's overthrow in darker blue: shield in a lantern of scrolls under a crown, spreading to both edges
    g.strokeStyle=g.fillStyle='#1f6fb6';g.lineCap='round';const sp=(cx,cy,r,d,t0,lw=6)=>{for(const m of[-1,1]){g.lineWidth=lw;g.beginPath();for(let k=0;k<=40;k++){const t=k/40,a=t0+d*t*8.4,q=r*(1-.86*t),X=W/2+m*(cx+Math.cos(a)*q),Y=cy+Math.sin(a)*q;k?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.beginPath();g.arc(W/2+m*cx,cy,lw,0,7);g.fill()}};
    for(const[x,y,r,d,a]of[[44,.55,30,1,3],[92,.61,36,-1,0],[36,.66,24,-1,2],[150,.7,40,1,2.4],[96,.74,32,-1,5],[205,.79,38,-1,0],[150,.83,34,1,1],[60,.84,34,1,4],[222,.9,30,1,2],[108,.92,36,-1,0],[180,.95,30,1,4],[34,.95,28,-1,1],[62,.49,16,1,0],[120,.545,18,1,0],[190,.66,20,-1,3],[238,.72,18,1,0]])sp(x,H*y,r,d,a);
    g.lineWidth=7;for(const m of[-1,1]){g.beginPath();g.moveTo(W/2+m*6,H*.47);g.bezierCurveTo(W/2+m*70,H*.52,W/2+m*110,H*.66,W/2+m*250,H*.8);g.stroke();g.beginPath();g.moveTo(W/2+m*50,H*.6);g.lineTo(W/2+m*62,H);g.stroke()}g.fillRect(W/2-250,H*.975,500,10);
    g.beginPath();g.moveTo(W/2-40,H*.655);g.lineTo(W/2+40,H*.655);g.lineTo(W/2+40,H*.74);g.quadraticCurveTo(W/2+36,H*.79,W/2,H*.81);g.quadraticCurveTo(W/2-36,H*.79,W/2-40,H*.74);g.closePath();g.fill();for(const q of[-18,0,18]){g.beginPath();g.arc(W/2+q,H*.462-(q?0:10),7,0,7);g.fill()}g.fillRect(W/2-24,H*.47,48,9)},512,768,1.78,2.66,...F.p(0,6.08,.5),F.ry,{double:true,opaque:true,far:D});
  far(D,()=>{for(const y of[7.42,4.74])bar(F.p(-1.25,y,.5),F.p(1.25,y,.5),.016,alu,6);for(const s of[-1,1])for(const y of[7.42,4.74])bar(F.p(s*1.2,y,.5),F.p(s*1.75,y+.5,1.3),.009,iron,4)});
 }
 // ================= roofs (placed from the orthophoto) =================
 {const yr=Y.r,yl=Y.rl,U2=(x0,x1,z0,z1,h,m=ahu,y=yr)=>box(x1-x0,h,z1-z0,m,(x0+x1)/2,y,(z0+z1)/2);
  // seams across the lower front roof and the gutter behind the east cornice
  far(D,()=>{for(let z=ZN+2.2;z<ZS-1;z+=1.9)box(8.4,.05,.08,roofD,-180.9,yl,z);for(let z=ZN+1.5;z<ZS-1;z+=1.2)box(1,.05,.08,roofD,XE-T-.6,yl+.02,z)});box(.9,.03,ZS-ZN-2,roofD,XE-T-.6,yl,ZC);
  // brick bulkhead with its brown roof, door and vent
  U2(-196.6,-188.5,-104.7,-100,3.7,bk);U2(-196.8,-188.3,-104.9,-99.8,.18,roofB,yr+3.7);box(1,2.1,.08,ahu,-190.2,yr,-99.96);cyl(.22,.22,.9,alu,-194.6,yr+3.88,-102.3,12);far(D,()=>{cyl(.16,.16,1.5,alu,-196,yr+1.1,-87.2,12);lathe([[.17,0],[.3,.12],[.33,.3],[.27,.5],[.1,.6],[.001,.61]],alu,-196,yr+2.6,-87.2,14)});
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
 fblock([[XW+.3,-127.2],[-201.9,-127.2],[-201.9,ZN2-.05],[TW,ZN2-.05],[TW,ZN2-2.75],[XW+.3,ZN2-2.75]],-7,10.1,{L:-5,kind:0,color:[.2,.086,.062],fh:3.7,bay:3.3,seed:5,roof:[.2,.2,.2]});
 // on its roof: a long clerestory with a pale standing-seam cover, two vents north of it and glazed roof lights against the hall
 {const y=9.6;box(9.4,1.5,3.8,ahu,-206.95,y,-122.75);box(9.8,.12,4.1,roofM,-206.95,y+1.5,-122.75);far(D,()=>{for(let x=-211.5;x<-202.2;x+=.45)box(.04,.05,4.1,ahu,x,y+1.62,-122.75);for(const x of[-209.8,-207.7])box(.6,.7,.8,alu,x,y,-125.8);for(const x of[-205.2,-203.4])box(1.6,.14,2.9,glass,x,y,-117.6);box(1.8,.06,.5,alu,-209,y,-120.1)})}

 // ================= forecourt =================
 {// the black wayfinding pylon on the north edge of the court, facing the gate
  {const x=-166,z=-103.25;box(.16,2,.78,frm,x,G,z);decal((g,W,H)=>{g.fillStyle='#161616';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.font='600 34px Georgia,serif';try{g.letterSpacing='4px'}catch{}g.fillText('BARNARD',W/2+2,52);g.fillStyle='#dfe6ea';g.fillRect(24,90,W-48,300);g.fillStyle='#7fa3c4';for(const[a,b,c,d]of[[40,104,70,50],[40,170,60,90],[120,110,64,70],[124,200,60,54],[40,280,150,40],[150,330,60,44]])g.fillRect(a,b,c,d);g.fillStyle='#9fbf8a';g.fillRect(118,262,70,12);g.fillStyle='#c33';g.beginPath();g.arc(205,225,6,0,7);g.fill()},256,512,.7,1.4,x+.085,G+1.22,z,Math.PI/2,{opaque:true,far:D});solid(x-.1,x+.1,z-.4,z+.4,G-.5,G+2)}
  // the college's round seal set in the brick on the gate's axis: a pale stone ring with a B that reads upright as you come in (placed from the 2015 photograph)
 {const cx=-158.2,R=1.52,lay=(P,I)=>{const g=new THREE.BufferGeometry(),q=[];for(const[x,z]of P)q.push(x,groundAt(x,z).h+.014,z);g.setAttribute('position',new THREE.Float32BufferAttribute(q,3));g.setIndex(I);g.computeVertexNormals();add(g,sealM,0,0,0,{noShadow:true})};
  const P=[],I=[],n=64;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P.push([cx+c*(R-.085),ZC+s*(R-.085)],[cx+c*R,ZC+s*R]);if(i<n){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3)}}lay(P,I);
  // the letter, u to the right and v up as seen from the gate (right is north, up is west)
  const s=new THREE.Shape();s.moveTo(-.4,-.65);s.lineTo(.12,-.65);s.bezierCurveTo(.62,-.65,.62,.02,.16,.06);s.bezierCurveTo(.5,.12,.48,.65,.06,.65);s.lineTo(-.4,.65);s.closePath();
  const h=(y0,y1,w)=>{const p=new THREE.Path();p.moveTo(-.14,y0);p.lineTo(-.14,y1);p.lineTo(.02,y1);p.bezierCurveTo(w,y1,w,y0,.02,y0);p.closePath();s.holes.push(p)};h(-.53,-.04,.3);h(.13,.54,.22);
  const g=new THREE.ShapeGeometry(s,10),p=g.attributes.position,Q=[];for(let i=0;i<p.count;i++)Q.push([cx-p.getY(i),ZC-p.getX(i)-.06]);lay(Q,[...g.index.array])}
 // planting. Beds along the fence are mulched, with loose leafy shrubs: tall ones against the ironwork, low ones at the edge; yews stand along the wall
  let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,SH=[[],[],[],[]],put1=(k,x,z,r,h)=>{SH[k].push([x,groundAt(x,z).h-.03,z,rn()*6,r*2,h,r*2*(.85+rn()*.3)])},near=(x,z)=>trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<.7);
  const sheet=rows=>{const P=[],I=[],N=6;for(const[z,a,b]of rows)for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;P.push(x,groundAt(x,z).h+.045,z)}for(let q=0;q<rows.length-1;q++)for(let i=0;i<N;i++){const k=q*(N+1)+i;I.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();add(g,mulch,0,0,0,{noShadow:true})};
  const nE=z=>-162.3+.35*Math.sin(z*.7)+(z>-108.4?-1.6*Math.min(1,(z+108.4)/3):0),sE=z=>z<-88.5?-165.1:z<-83.4?-168.1:-168.9+(z+82.9)*.99;   // inner edges of the two beds
  const zs=(a,b)=>range(a,b,Math.round((b-a)/1.1)+1);sheet(zs(-124,-103.6).map(z=>[z,nE(z),-157]));sheet(zs(-93.7,-75).map(z=>[z,Math.min(sE(z),-158),-157]));
  sheet([[ZN+.3,-175.45,-173.2],[-115,-175.45,-173.2],[ZC-9.9,-175.45,-173.2]]);sheet([[ZC+9.9,-175.45,-173.2],[-80,-175.45,-173.2],[-74.8,-175.45,-173.2]]);
  for(const[a,b,ed]of[[-123,-104.8,nE],[-92.6,-76.2,sE]]){for(let z=a;z<b;z+=1.5+rn()*.6){const x=-158.4-rn()*.7;if(!near(x,z))put1(rn()<.5?0:1,x,z,.85+rn()*.4,1.7+rn()*.8)}for(let z=a+.4;z<b;z+=1.15+rn()*.7){const x=Math.min(ed(z)+.6+rn()*.5,-159);if(!near(x,z))put1(2+(rn()<.4),x,z,.4+rn()*.25,.6+rn()*.4)}}
  for(let i=0;i<60;i++){const z=-92+rn()*13,x=sE(z)+1.4+rn()*(-160.6-sE(z)-1.4);if(x>-160.4||near(x,z)||SH.some(L=>L.some(s=>Math.hypot(s[0]-x,s[2]-z)<1.25)))continue;put1(rn()*3|0,x,z,.6+rn()*.5,.9+rn()*1)}
  for(const[a,b]of[[ZN+.9,ZC-10.6],[ZC+10.6,ZS-.7]])for(let z=a;z<b;z+=.95+rn()*.35)put1(3,-174.35+rn()*.25,z,.55+rn()*.18,.8+rn()*.45);
  // a row of low plants round the north arm of the court
  for(const[x,z]of[[-169.2,-109.1],[-168.3,-109],[-167.4,-109.1],[-166.6,-109],[-165.6,-109],[-164.6,-108],[-164.6,-106.9],[-164.6,-105.8],[-164.6,-104.6]])put1(3,x,z,.4,.6);
  const S1=shrub(11,1350,.062),S2=shrub(23,1350,.062),S3=shrub(37,480,.1),S4=shrub(41,520,.095);bush(S1,leafM,SH[0]);bush(S2,hedgeM,SH[1]);bush(S3,leafM,SH[2]);bush(S4,yew,SH[3]);
  for(const s of SH[0].concat(SH[1])){const q=s[4]*.3;solid(s[0]-q,s[0]+q,s[2]-q,s[2]+q,s[1]-1,s[1]+s[5])}
  // three stepping slabs from the spur to the statue; the low wall on the diagonal and the two pale benches of the south corner
  far(D,()=>{for(const x of[-167.6,-166.8,-166])box(.5,.05,.7,lime,x,groundAt(x,-116.5).h-.01,-116.5)});
  {const a=[-169.3,-83.1],b=[-161.6,-75.3],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,y=groundAt(mx,mz).h;box(L,1.15,.4,gran,mx,y-.7,mz,{ry});box(L+.06,.08,.5,lime,mx,y+.45,mz,{ry});const n=[.17,-.17];addSolid([[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]],[a[0]-n[0],a[1]-n[1]]],y-1,y+.5)}
  for(const[x,z,w,d]of[[-167.3,-77.8,1.9,.62],[-165.2,-74.5,.62,1.9]]){const y=groundAt(x,z).h;box(w,.1,d,lime,x,y+.38,z);for(const s of[-1,1])w>d?box(.2,.38,d-.12,gran,x+s*(w/2-.3),y,z):box(w-.12,.38,.2,gran,x,y,z+s*(d/2-.3));solid(x-w/2,x+w/2,z-d/2,z+d/2,y-.5,y+.48)}
  // two dark green notice stands at the foot of the steps, a sheet of paper on each
  far(D,()=>{for(const z of[ZC-2.7,ZC+2.7]){const x=-170.75;box(.3,.16,.3,signG,x,G,z);box(.08,1.2,.08,signG,x,G+.16,z);box(.05,.5,.56,signG,x+.02,G+1.12,z);box(.012,.24,.3,paper,x+.052,G+1.24,z);solid(x-.15,x+.15,z-.15,z+.15,G-.5,G+1.5)}});
 }
 // ================= The Spirit of the Greek Games (Chester Beach, 1928): a running torch-bearer in green bronze on a white marble block =================
 {const sx=-164.3,sz=-116.4,ry=-Math.PI/2,gy=groundAt(sx,sz).h,S=M4(sx,sz,ry),py=gy+1.14;
  // block: plinth, die, chamfered top, the gilt inscription and medals on the face toward the hall
  box(1.3,.12,1.08,marble,sx,gy,sz,{ry});box(1.16,.96,.94,marble,sx,gy+.12,sz,{ry});box(1.08,.06,.86,marble,sx,gy+1.08,sz,{ry});solid(sx-.6,sx+.6,sz-.65,sz+.65,gy-1,gy+3);
  decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font='600 92px Georgia,serif';try{g.letterSpacing='10px'}catch{}g.fillStyle='#a8842c';g.fillText('BARNARD GREEK GAMES',W/2,H/2,W-20)},1024,128,.9,.1125,...S(0,gy+.93,.476),ry,{far:D});
  far(D,()=>{for(const x of[-.3,0,.3])add(new THREE.CylinderGeometry(.034,.034,.012,16).rotateX(Math.PI/2),gold,...S(x,gy+.8,.474),{ry})});
  far(D,()=>{const g=new THREE.CylinderGeometry(.5,.53,.08,40,1).scale(1,1,.76),P=g.attributes.position;for(let k=0;k<P.count;k++){const x=P.getX(k),z=P.getZ(k),a=Math.atan2(z,x),f=1+.03*Math.sin(a*3+1)+.015*Math.sin(a*7);P.setX(k,x*f);P.setZ(k,z*f)}g.computeVertexNormals();add(g,verd,...S(-.04,py+.04,-.02),{ry});
   add(torchBearer(),verd,...S(0,py+.07,0),{ry})});
 }
}
