// Low Plaza and the Steps: paving, the two fountains, Alma Mater's plinth, cheek walls and urns, lawns, chains, flagpoles.
// Positions are measured from the 2024 orthophoto. The library itself is in low.js.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,balus,lines,lamps,far,gran,smooth,step,copper,bronze,iron,dark,water,globe,hedgeM,stone,plain,addSolid,groundAt,slabs as SL,put} from '../kit.js';
import {CX,B,T0,base,trim,carve,rail,lump,yewM as yew,tufts,flushTufts} from './low.js';
// ground.js corrections, made before the ground is built. The old upper flight (top at 6.4) is replaced by the one below; the lawns beside the Steps
// are nearly level and end at a retaining wall about as high as a person, instead of a bank running up to the terrace (2006 and 2014 photographs)
for(const[x,z]of[[-7,-67],[-10,-77]]){const i=SL.findIndex(s=>s.x0===x&&s.z0===z&&s.y0===6.4);if(i>=0)SL.splice(i,1)}
const LAWN=2;for(const x of[-44,33]){const l=SL.find(s=>s.x0===x&&s.z0===-48&&s.y0===4.1);if(l)l.y0=LAWN}
const PL=.4,FX=[-14,32],FZ=-27;   // plaza level; the fountains (their water is animated in life.js at these two spots)
// the flight from the terrace to the portico (24 risers, 12 ft) and the portico floor
export const slabs=[{x0:-4,x1:24,z0:-66.5,z1:-57.5,y0:B,y1:T0,ax:'z',steps:24},{x0:-6.5,x1:26.5,z0:-72.6,z1:-66.5,y0:B},
 // the terrace reaches the ends of the lower flight, where the flagpoles stand
 {x0:-44,x1:-41,z0:-18,z1:-6,y0:T0},{x0:58,x1:61,z0:-18,z1:-6,y0:T0}];
export const stops=[['Low Library portico',10,-63,0],['Low Steps',10,-40,0]];
// lawn panels on the plaza (x0,z0,x1,z1), each ringed with posts and chains
const PAN=[];for(const[a,b]of[[-30.75,-23.2],[-21.7,-14],[33,40.7],[42.2,49.75]])for(const[c,d]of[[-36.4,-29.3],[-25.2,-18.5]])PAN.push([a,c,b,d]);
const nearF=(x,z,r)=>FX.some(f=>Math.hypot(x-f,z-FZ)<r);
export function paint(g,{R,poly,Gs,Br,Gn,w}){
 const disc=(c,x,z,r,a=0,b=7)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,z);g.arc(x,z,r,a,b);g.closePath();g.fill()};
 // west of the library: garden lawns, the north-south brick walk, a lawn against the west arm
 R(Br,-44,-112,-20.6,-64);R(Gs,-44,-111.6,-35.2,-85.3);R(Gs,-44,-81.9,-34.6,-64);R(Gs,-28.3,-112,-20.8,-77.5);
 // the cross walk in front of the library, with the surveyed lawns either side of the upper flight
 R(Br,-44,-64,61,-48.9);g.save();g.beginPath();g.rect(-44,-80,105,22.5);g.clip();for(const a of w.areas){if(a.park||a.k!=='g')continue;const Z=a.r.map(p=>p[1]),X=a.r.map(p=>p[0]);if(Math.min(...Z)<-57.5&&Math.max(...Z)>-80&&Math.min(...X)<61&&Math.max(...X)>-44&&Math.max(...Z)<-50){poly(a.r);g.fillStyle=Gs;g.fill()}}g.restore();R(Gn,-13,-54,33,-36.9);
 R(Gn,-6.4,-72.7,26.4,-57.5);
 // lawns below the terrace wall, the cheek walls
 for(const[a,b]of[[-44,-14.5],[34.5,61]]){R(Gn,a,-49,b,-47.9);R(Gs,a,-48,b,-37)}R(Gn,-14.5,-54.4,-13,-36.4);R(Gn,33,-54.4,34.5,-36.4);
 // the plaza: granite, with ten squares of brick and granite bands
 R(Gn,-44,-36.9,61,-18);
for(const x of FX)for(const[c,r]of[[Br,4.8],[Gn,3.6]])disc(c,x,FZ,r);
 // each square: brick, granite, brick, granite; the four beside the fountains have a corner cut off along the fountain's circle
 for(let i=0;i<5;i++)for(const[a,b]of[[-36.4,-27.9],[-26.4,-18.2]]){const c=9.3+(i-2)*9.17;for(const[k,d]of[[Br,0],[Gn,1.15],[Br,2],[Gn,2.72]]){g.save();g.beginPath();g.rect(-44,-60,105,60);for(const x of FX){g.moveTo(x+4.5+d,FZ);g.arc(x,FZ,4.5+d,0,7)}g.clip('evenodd');R(k,c-3.85+d,a+d,c+3.85-d,b-d);g.restore()}}
 // lawn panels, and the brick-granite-brick walk on the fountains' axis
 for(const q of PAN)R(Gs,...q);for(const[a,b]of[[-30.75,-14],[33,49.75]]){R(Br,a,-29.3,b,-27.9);R(Br,a,-26.4,b,-25.2)}
 // the big lawn runs round behind the panels and down to the stair, with a quarter-round corner; a bed below the stair
 for(const[a,b,s]of[[-44,-32.2,1],[51,61,-1]]){R(Gs,a,-37,b,-30.4);R(Gs,a,-23.6,b,-18.2);disc(Gs,s>0?b:a,-37,2.2)}
 for(const x of FX){g.save();g.beginPath();x<0?g.rect(x-6,FZ-6,6.5,12):g.rect(x-.5,FZ-6,6.5,12);g.clip();disc(Gn,x,FZ,5.1);disc(Br,x,FZ,4.8);g.restore();disc(Gn,x,FZ,3.6);R(Gn,x-6,FZ-.9,x+6,FZ+.8)}
 // round stone pads on the long axis of the library, east and west, and the strip along the foot of its walls
 disc(Gn,46.5,-98,2.1);disc(Gn,-27,-98,2.1);R(Gn,39.3,-114,41,-80.5);R(Gn,-21,-114,-19.3,-80.5);
 // terrace corners by the flagpoles
 R(Br,-44,-18,-41,-6);R(Br,58,-18,61,-6);
}
const fgran=stone(5,'#b09c82',{scale:.16,k:.4,bump:.3,flood:.14}),rust=stone(5,'#93775a',{scale:.16,k:.4,bump:.3,flood:.14}),pond=plain('#4b4636',.12,0,'gl'),pole=plain('#d2d4d1',.3,.8,'alu'),gold=plain('#b08d3a',.3,.8,'alu'),vgreen=stone(3,'#6f9d8e',{k:.5,bump:.2,rough:.65});
// a wall whose top follows a profile [[z,y],...], w thick, centred on x; and the same along x
const zwall=(pts,w,m,x)=>prism(pts.map(p=>[-(p[0]-pts[0][0]),p[1]]),w,m,x,0,pts[0][0],{ry:Math.PI/2}),xwall=(pts,w,m,z)=>prism(pts.map(p=>[p[0]-pts[0][0],p[1]]),w,m,pts[0][0],0,z);
export default function build(){
 // ---- Alma Mater's plinth (the figure is cast in life.js): granite steps and die, dark marble cap
 {const x=10,z=-46,y=2.3;box(4.5,.3,4.4,gran,x,y,z);box(4.1,.3,4,gran,x,y+.3,z);box(3.35,1.32,3.2,gran,x,y+.6,z);box(3.42,.05,3.27,trim,x,y+1.92,z);
  // the block under the chair: dark red and green marble with white veins
  const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');let q=7;const rn=()=>(q=q*16807%2147483647)/2147483647;g.fillStyle='#332d29';g.fillRect(0,0,512,96);for(let i=0;i<90;i++){g.fillStyle=['#432e2b','#2b322e','#4b3d38','#231f1d'][i%4]+'aa';g.beginPath();g.ellipse(rn()*512,rn()*96,8+rn()*34,4+rn()*14,rn()*3,0,7);g.fill()}
  for(let i=0;i<34;i++){g.strokeStyle=i%4?'#cfd3c855':'#e6e6dccc';g.lineWidth=.6+rn()*1.6;let a=rn()*512,b=rn()*96;g.beginPath();g.moveTo(a,b);for(let k=0;k<7;k++){a+=(rn()-.35)*40;b+=(rn()-.5)*26;g.lineTo(a,b)}g.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(new THREE.BoxGeometry(3,.55,2.9),new THREE.MeshStandardMaterial({map:t,roughness:.35}));m.position.set(x,y+2.225,z);m.castShadow=m.receiveShadow=true;put(m);
  carve(['ALMA MATER'],2.6,.42,x,y+1.2,z+1.625,0,250);solid(x-2.2,x+2.2,z-2.2,z+2.2,y-2,y+6)}
 // ---- the fountains: a low round basin with a bullnose rim, a stout baluster, a wide shallow bowl and a pine-cone finial, in pink granite
 for(const x of FX){const y=PL;lathe([[2.8,0],[2.8,.1],[2.7,.14],[2.7,.4],[2.76,.44],[2.78,.56],[2.7,.66],[2.5,.69],[2.36,.62],[2.3,.5],[2.3,.2],[.001,.2]],fgran,x,y,FZ,72);cyl(2.31,2.31,.03,pond,x,y+.36,FZ,56);
  // a baluster on a round foot, a wide gadrooned bowl stained with rust, a drum and a domed finial with the jet
  lathe([[.8,.2],[.82,.34],[.7,.42],[.56,.5],[.5,.62],[.46,1.1],[.5,1.4],[.62,1.5],[.62,1.56]],fgran,x,y,FZ,40);
  lathe([[.55,1.54],[1,1.62],[1.42,1.78],[1.72,1.95],[1.8,2],[1.82,2.1],[1.74,2.13],[1.6,2.05],[1,1.98],[.3,1.97]],rust,x,y,FZ,56);
  lathe([[.3,1.95],[.3,2.24],[.38,2.27],[.41,2.38],[.37,2.52],[.24,2.64],[.09,2.7],[.001,2.71]],rust,x,y,FZ,28);cyl(1.62,1.62,.02,pond,x,y+2.05,FZ,48);solid(x-3.02,x+3.02,FZ-3.02,FZ+3.02,-1,2);
  far(80,()=>{const L=[];for(let k=0;k<56;k++){const a=k/56*6.2832;L.push([x+Math.sin(a)*1.77,y+2.04,FZ+Math.cos(a)*1.77,a])}inst(new THREE.SphereGeometry(.09,8,6).scale(.8,.75,1),rust,L)});
  far(70,()=>{box(.5,.22,.03,bronze,x+(x<0?-1:1)*.6,y+.16,FZ+2.67,{ry:(x<0?-1:1)*.22});for(const[a,b]of[[3.3,2.6],[-3.3,-2.6]])box(.8,.02,.6,dark,x+a,y+.012,FZ+b)});
  // litter bins beside each fountain
  far(260,()=>{for(const z0 of[-35.6,-20.8])for(let k=0;k<3;k++){const bx=x<0?-13.3:32.3,bz=z0+k*.78;cyl(.3,.27,.95,dark,bx,y,bz,14);cyl(.33,.33,.06,iron,bx,y+.95,bz,14);cyl(.2,.2,.02,dark,bx,y+1.005,bz,12);solid(bx-.3,bx+.3,bz-.3,bz+.3,y-.5,y+1);far(50,()=>{for(let q=0;q<16;q++){const a=q/16*6.2832;bar([bx+Math.sin(a)*.285,y+.08,bz+Math.cos(a)*.285],[bx+Math.sin(a)*.315,y+.9,bz+Math.cos(a)*.315],.013,iron,4)}})}})}
 // ---- posts and chains round the lawn panels
 far(110,()=>{const P=[];for(const[x0,z0,x1,z1]of PAN){const C=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];for(let e=0;e<4;e++){const a=C[e],b=C[(e+1)%4],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.1);let prev=null;for(let i=0;i<=n;i++){const p=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];const ok=!nearF(p[0],p[1],5);if(ok&&i<n)P.push([p[0],PL,p[1]]);
     if(ok&&prev){bar([prev[0],PL+.78,prev[1]],[(prev[0]*2+p[0])/3,PL+.6,(prev[1]*2+p[1])/3],.012,iron,4);bar([(prev[0]*2+p[0])/3,PL+.6,(prev[1]*2+p[1])/3],[(prev[0]+p[0]*2)/3,PL+.6,(prev[1]+p[1]*2)/3],.012,iron,4);bar([(prev[0]+p[0]*2)/3,PL+.6,(prev[1]+p[1]*2)/3],[p[0],PL+.78,p[1]],.012,iron,4)}prev=ok?p:null}}}
  inst(new THREE.CylinderGeometry(.03,.035,.84,8).translate(0,.42,0),iron,P);inst(new THREE.SphereGeometry(.045,8,6).translate(0,.86,0),iron,P)});
 // ---- the Steps: sloping cheek walls ending in a low block, urns on pedestals at the top, a rail along each edge, yews
 for(const s of[-1,1]){const x=CX+s*23.75,pr=[[-54.3,.2],[-54.3,4.95],[-49.4,4.95],[-38.8,1.45],[-38.8,1.2],[-36.5,1.2],[-36.5,.2]];zwall(pr,1.5,base,x);zwall([[-54.36,4.95],[-49.4,4.95],[-38.76,1.45],[-38.76,1.58],[-49.37,5.08],[-54.36,5.08]],1.66,trim,x);box(1.66,.14,2.4,trim,x,1.2,-37.65);solid(x-.75,x+.75,-54.3,-36.5,0,6);
  // pedestal and urn where the cheek wall meets the terrace wall: a tall fluted body, a wide lip hung with garlands, bronze figures for handles
  const z=-49.3;box(1.9,.3,1.9,trim,x,4.95,z);box(1.55,.95,1.55,base,x,5.25,z);box(1.8,.18,1.8,trim,x,6.2,z);
  lathe([[.5,0],[.5,.12],[.36,.18],[.2,.3],[.18,.42],[.28,.5],[.52,.6],[.6,.74],[.61,1.24],[.66,1.34],[.86,1.5],[1,1.58],[1.02,1.66],[.94,1.68],[.78,1.6],[.001,1.5]],trim,x,6.38,z,32);
  far(140,()=>{const L=[];for(let k=0;k<22;k++){const a=k/22*6.2832;L.push([x+Math.sin(a)*.6,6.38+.86,z+Math.cos(a)*.6])}inst(new THREE.CylinderGeometry(.055,.045,.42,6),trim,L);for(let k=0;k<8;k++){const a=k*.7854;add(new THREE.TorusGeometry(.2,.04,5,10,Math.PI).rotateZ(Math.PI),rust,x+Math.sin(a)*.72,7.9,z+Math.cos(a)*.72,{ry:a})}
   for(const q of[-1,1]){cyl(.05,.1,.5,copper,x+q*.72,7.1,z,8);sphere(.1,copper,x+q*.76,7.68,z);bar([x+q*.72,7.5,z],[x+q*.62,7.75,z],.035,copper,5);bar([x+q*.66,7.05,z],[x+q*.8,7.2,z],.05,copper,5)}});
  // the round yew at the foot of the wall
  {const gy=groundAt(x+s*2.7,-46.2).h;add(lump[s<0?0:1],yew,x+s*2.7,gy+1.35,-46.2,{s:[1.2,1.4,1.2]});tufts('#46562a',x+s*2.7,gy+1.35,-46.2,1.45,1.6,1.45,1500);solid(x+s*2.7-1.1,x+s*2.7+1.1,-47.3,-45.1,0,5)}
  // rails: one each side of the Steps on both flights
  const rx=x-s*1.45;far(260,()=>{for(const[z0,y0,z1,y1]of[[-37.3,.4,-42.9,2.3],[-49.1,2.3,-53.9,4.3]]){tube([[rx,y0+.95,z0+.3],[rx,y0+.95,z0],[rx,y1+.95,z1],[rx,y1+.95,z1-.3]],.03,rail,6);for(const t of[0,.5,1])cyl(.024,.024,.95,rail,rx,y0+(y1-y0)*t,z0+(z1-z0)*t,6)}});
  // the terrace wall above the lawn: big granite blocks, a moulded string at terrace level, a solid parapet with one open bay of balusters
  const xe=s<0?-44:61,xa=x+s*.75,xm=(a,b,h,d,m,y,z)=>box(Math.abs(b-a),h,d,m,(a+b)/2,y,z),b0=CX+s*33.8,b1=CX+s*39.4,ZW=-48.35;
  xm(xa,xe,T0-PL+.3,.5,base,PL-.3,-48.13);xm(xa,xe,.2,.7,trim,T0-.12,-48.13);xm(xa,xe,.24,.62,trim,LAWN-.1,-48.1);
  for(const[a,b]of[[xa,b0],[b1,xe]]){xm(a,b,.82,.55,base,T0+.08,ZW);xm(a,b,.08,.66,trim,T0+.08,ZW)}xm(xa,xe,.16,.85,trim,T0+.9,ZW);
  {const L=[];for(let q=.25;q<Math.abs(b1-b0);q+=.42)L.push([b0+s*q,T0+.1,ZW]);inst(new THREE.LatheGeometry([[.07,0],[.1,.06],[.07,.14],[.14,.32],[.1,.52],[.07,.64],[.1,.8]].map(p=>new THREE.Vector2(...p)),10),smooth,L)}
  solid(Math.min(xa,xe),Math.max(xa,xe),-48.7,-47.8,0,T0+1.1);
  far(110,()=>{for(let q=xa+s*2.4;Math.abs(q-xa)<Math.abs(xe-xa)-.5;q+=s*2.4)if((q-b0)*s<0||(q-b1)*s>0)box(.025,.8,.02,dark,q,T0+.1,ZW+.277)});
  // granite bench on the lawn above the panels
  const bxm=CX+s*32.2-.4,by=groundAt(bxm,-39.1).h;box(4.3,.16,.95,gran,bxm,by+.36,-39.1);for(const q of[-1.5,1.5])box(.42,.5,.75,gran,bxm+q,by-.12,-39.1);solid(bxm-2.1,bxm+2.1,-39.55,-38.65,0,by+.5)}
 flushTufts();
 // ---- lower flight to College Walk: three rails, cheek pedestals at each end, the two flagpoles on bronze bases
 far(260,()=>{for(const x of[-23.8,8.6,41]){tube([[x,PL+.95,-18.4],[x,PL+.95,-18],[x,-1.1+.95,-9.5],[x,-1.1+.95,-9.2]],.03,rail,6);for(const t of[0,.5,1])cyl(.024,.024,.95,rail,x,PL-1.5*t,-18+8.5*t,6)}});
 for(const[x,sg]of[[-39.5,-1],[56.5,1]]){const e=sg<0?-41:58;   // e: the end of the steps
  box(1.7,3.3,1.7,base,x,-1.2,-15);box(1.9,.2,1.9,trim,x,2.1,-15);{const c=(e+x-sg*.75)/2,wd=Math.abs(x-e)+.75;box(wd,1.9,1.5,base,c,-1.6,-10.3);box(wd+.2,.18,1.7,trim,c,.3,-10.3);box(wd-.4,2,4.7,base,c,-1.6,-12.6);solid(c-wd/2,c+wd/2,-14.2,-9.5,-2,.5)}
  box(Math.abs(x-e)+.2,3,1.7,base,(x+e)/2,-1.2,-15);solid(Math.min(x,e)-.85,Math.max(x,e)+.85,-15.85,-14.15,-2,2.3);
  lathe([[.62,0],[.64,.1],[.5,.2],[.4,.5],[.46,.62],[.52,.8],[.36,.98],[.2,1.1],[.17,1.5],[.23,1.58],[.15,1.7],[.11,2.1]],copper,x,2.3,-15,20);for(let k=0;k<4;k++)box(.16,.34,.3,copper,x+Math.sin(k*1.571+.785)*.6,2.3,-15+Math.cos(k*1.571+.785)*.6,{ry:k*1.571+.785});
  cyl(.06,.11,17.2,pole,x,2.3,-15,12);sphere(.18,gold,x,19.62,-15);
  // terrace parapet round the corner block
  const xo=sg<0?-44:61;const par=(x0,z0,x1,z1)=>{const w=Math.abs(x1-x0),d=Math.abs(z1-z0),X=(x0+x1)/2,Z=(z0+z1)/2;box(w+.55,.82,d+.55,base,X,T0+.05,Z);box(w+.85,.16,d+.85,trim,X,T0+.87,Z);solid(Math.min(x0,x1)-.3,Math.max(x0,x1)+.3,Math.min(z0,z1)-.3,Math.max(z0,z1)+.3,T0-3,T0+1.05)};
  const xi=xo+(sg<0?.42:-.42);par(xi,-23.2,xi,-18.6);par(xi,-18.25,e,-18.25);par(e,-17.8,e,-6.4);par(xi,-48,xi,-30.8)}
 // ---- the side stairs up to the terrace: granite cheek walls and green iron rails
 for(const[x0,x1]of[[-44,-36],[61,53]])for(const z of[-30.25,-23.75]){xwall([[x0,PL-.2],[x0,T0+.5],[x1,PL+.55],[x1,PL-.2]],.5,base,z);solid(Math.min(x0,x1),Math.max(x0,x1),z-.25,z+.25,0,T0+.4);
  far(200,()=>{bar([x0,T0+1.35,z],[x1,PL+1.4,z],.028,vgreen,6);bar([x0,T0+.95,z],[x1,PL+1,z],.018,vgreen,5);for(let k=0;k<=8;k++){const t=k/8;cyl(.02,.02,.9,vgreen,x0+(x1-x0)*t,T0+.5+(PL+.55-T0-.5)*t,z,6)}});far(70,()=>{const L=[];for(let k=1;k<56;k++){const t=k/56;L.push([x0+(x1-x0)*t,T0+.93+(PL+.05-T0)*t,z])}inst(new THREE.CylinderGeometry(.009,.009,.82,4),vgreen,L)})}
 // ---- lamps: at the head of the Steps; green iron standards with one globe at the feet of the side stairs
 lamps([[-17.4,-52.4],[37.4,-52.4]]);
 for(const x of[-35.4,52.4])for(const z of[-30.9,-23.1]){lathe([[.001,0],[.3,0],[.3,.12],[.2,.22],[.22,.5],[.13,.62],[.1,.9],[.075,1.1],[.06,2.9],[.1,2.95],[.07,3.02],[.16,3.14],[.001,3.15]],vgreen,x,PL,z,16);sphere(.27,globe,x,PL+3.38,z);cyl(.05,.11,.12,vgreen,x,PL+3.62,z,10);cyl(.015,.05,.34,vgreen,x,PL+3.74,z,8);solid(x-.2,x+.2,z-.2,z+.2,0,4)}
}
