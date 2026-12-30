// Low Plaza and the Steps: paving, the two fountains, Alma Mater's plinth, cheek walls and urns, lawns, chains, flagpoles.
// Positions are measured from the 2024 orthophoto. The library itself is in low.js.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,balus,lines,lamps,far,gran,smooth,step,copper,bronze,iron,dark,water,globe,hedgeM,stone,plain,addSolid,groundAt} from '../kit.js';
import {CX,B,T0,base,trim,brass,carve} from './low.js';
const PL=.4,FX=[-14,32],FZ=-27;   // plaza level; the fountains (their water is animated in life.js at these two spots)
// the flight from the terrace to the portico (24 risers, 12 ft) and the portico floor
export const slabs=[{x0:-4,x1:24,z0:-66.5,z1:-57.5,y0:B,y1:T0,ax:'z',steps:24},{x0:-6.5,x1:26.5,z0:-72.6,z1:-66.5,y0:B},
 // the terrace reaches the ends of the lower flight, where the flagpoles stand
 {x0:-44,x1:-41,z0:-18,z1:-6,y0:T0},{x0:58,x1:61,z0:-18,z1:-6,y0:T0}];
export const stops=[['Low Library portico',10,-63,0],['Low Steps',10,-40,0]];
// lawn panels on the plaza (x0,z0,x1,z1), each ringed with posts and chains
const PAN=[];for(const[a,b]of[[-31.3,-23.8],[-22.4,-14.8],[32.8,40.4],[41.8,47.5]])for(const[c,d]of[[-35.6,-29.1],[-24.9,-18.6]])PAN.push([a,c,b,d]);
const nearF=(x,z,r)=>FX.some(f=>Math.hypot(x-f,z-FZ)<r);
export function paint(g,{R,poly,Gs,Br,Gn,w}){
 const disc=(c,x,z,r,a=0,b=7)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,z);g.arc(x,z,r,a,b);g.closePath();g.fill()};
 // west of the library: garden lawns, the north-south brick walk, a lawn against the west arm
 R(Br,-44,-112,-20.6,-64);R(Gs,-44,-111.6,-35.2,-85.3);R(Gs,-44,-81.9,-34.6,-64);R(Gs,-28.3,-112,-20.8,-77.5);
 // the cross walk in front of the library, with the surveyed lawns either side of the upper flight
 R(Br,-44,-64,61,-50.9);g.save();g.beginPath();g.rect(-44,-80,105,22.5);g.clip();for(const a of w.areas){if(a.park||a.k!=='g')continue;const Z=a.r.map(p=>p[1]),X=a.r.map(p=>p[0]);if(Math.min(...Z)<-57.5&&Math.max(...Z)>-80&&Math.min(...X)<61&&Math.max(...X)>-44&&Math.max(...Z)<-50){poly(a.r);g.fillStyle=Gs;g.fill()}}g.restore();R(Gn,-13,-54,33,-36.9);
 R(Gn,-6.4,-72.7,26.4,-57.5);
 // sloping lawns beside the Steps, their balustrade strip and the cheek walls
 for(const[a,b]of[[-44,-14.5],[34.5,61]]){R(Gn,a,-50.9,b,-50.3);R(Gs,a+.4,-50.3,b-.4,-37.3);R(Gn,a,-37.3,b,-36.9)}R(Gn,-14.5,-54.4,-13,-36.4);R(Gn,33,-54.4,34.5,-36.4);
 // the plaza: granite, with ten squares of brick and granite bands
 R(Gn,-44,-36.9,61,-18);
 for(let i=0;i<5;i++)for(const[a,b]of[[-35.5,-27.7],[-26.3,-18.5]]){const c=9+(i-2)*9.175,x0=c-3.825,x1=c+3.825;R(Br,x0,a,x1,b);R(Gn,x0+1,a+1,x1-1,b-1);R(Br,x0+1.93,a+1.93,x1-1.93,b-1.93);R(Gn,x0+2.63,a+2.63,x1-2.63,b-2.63)}
 // lawn panels, the brick-granite-brick walk on the fountains' axis, side beds and the coves of the raised lawns
 for(const[a,b]of[[-31.3,-14.8],[32.8,47.5]]){R(Br,a,-28.9,b,-27.8);R(Br,a,-26.2,b,-25.1)}
 for(const q of PAN)R(Gs,...q);
 R(Gs,-43.5,-36.9,-33,-30.7);R(Gs,-43.4,-23.3,-33.4,-18.7);disc(Gs,-33,-36.9,2.3,0,Math.PI/2);R(Gs,50,-36.9,60.5,-30.7);R(Gs,50.4,-23.3,60.4,-18.7);disc(Gs,50,-36.9,2.3,Math.PI/2,Math.PI);
 for(const x of FX){disc(Gn,x,FZ,5.6);disc(Br,x,FZ,5.05);disc(Gn,x,FZ,4.4)}
 // terrace corners by the flagpoles
 R(Br,-44,-18,-41,-6);R(Br,58,-18,61,-6);
}
const fgran=stone(5,'#b39a80',{scale:.22,k:.45,bump:.3,flood:.1}),yew=stone(7,'#33411f',{scale:.8,k:.9,bump:1.3}),marb=stone(3,'#7d6a60',{k:.9,bump:.2,rough:.4,scale:.8}),pole=plain('#d2d4d1',.35,.6,'pole'),gold=plain('#b08d3a',.3,.8,'gold'),vgreen=stone(3,'#6f9d8e',{k:.5,bump:.2,rough:.6});
// a wall whose top follows a profile [[z,y],...], w thick, centred on x; and the same along x
const zwall=(pts,w,m,x)=>prism(pts.map(p=>[-(p[0]-pts[0][0]),p[1]]),w,m,x,0,pts[0][0],{ry:Math.PI/2}),xwall=(pts,w,m,z)=>prism(pts.map(p=>[p[0]-pts[0][0],p[1]]),w,m,pts[0][0],0,z);
export default function build(){
 // ---- Alma Mater's plinth (the figure is cast in life.js): granite steps and die, dark marble cap
 {const x=10,z=-46,y=2.3;box(5.4,.3,4.8,gran,x,y,z);box(4.6,.3,4.2,gran,x,y+.3,z);box(3.3,.18,3.1,trim,x,y+.6,z);box(3.1,1.17,2.9,gran,x,y+.78,z);box(3.5,.55,3.3,marb,x,y+1.95,z);carve(['ALMA MATER'],2.3,.34,x,y+1.25,z+1.46,0,200);solid(x-2.4,x+2.4,z-2.2,z+2.2,y-2,y+6)}
 // ---- the fountains: a low round basin with a bullnose rim, a stout baluster, a wide shallow bowl and a pine-cone finial, in pink granite
 for(const x of FX){const y=PL;lathe([[3.62,0],[3.62,.1],[3.5,.14],[3.5,.42],[3.44,.54],[3.3,.61],[3.12,.6],[3,.5],[2.96,.3],[2.96,.16],[.001,.16]],fgran,x,y,FZ,72);cyl(2.97,2.97,.03,water,x,y+.5,FZ,56);
  lathe([[.86,.16],[.9,.26],[.74,.36],[.52,.44],[.43,.7],[.5,1.02],[.63,1.26],[.52,1.42],[.44,1.5],[.6,1.58],[1.2,1.72],[1.72,1.9],[1.9,1.98],[1.93,2.04],[1.86,2.07],[1.74,2],[1.2,1.92],[.34,1.9],[.24,2.02],[.2,2.12],[.33,2.22],[.37,2.32],[.3,2.44],[.16,2.52],[.001,2.54]],fgran,x,y,FZ,56);
  cyl(1.75,1.75,.02,water,x,y+2,FZ,48);solid(x-3.5,x+3.5,FZ-3.5,FZ+3.5,-1,2);
  far(70,()=>{box(.5,.02,.24,bronze,x+(x<0?1:-1)*.9,y+.36,FZ+3.52,{rx:-.2});for(const[a,b]of[[4.2,2.2],[-4.1,-2.5]])box(.7,.02,.7,dark,x+a,y+.012,FZ+b)});
  // litter bins beside each fountain
  for(let k=0;k<3;k++){const bx=x+(x<0?-1:1)*5.3,bz=FZ+4.6+k*.8;cyl(.28,.25,.9,dark,bx,y,bz,14);cyl(.3,.3,.05,iron,bx,y+.9,bz,14);solid(bx-.3,bx+.3,bz-.3,bz+.3,y-.5,y+1)}}
 // ---- posts and chains round the lawn panels
 far(110,()=>{const P=[];for(const[x0,z0,x1,z1]of PAN){const C=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];for(let e=0;e<4;e++){const a=C[e],b=C[(e+1)%4],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.1);let prev=null;for(let i=0;i<=n;i++){const p=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];const ok=!nearF(p[0],p[1],5.75);if(ok&&i<n)P.push([p[0],PL,p[1]]);
     if(ok&&prev){bar([prev[0],PL+.78,prev[1]],[(prev[0]*2+p[0])/3,PL+.6,(prev[1]*2+p[1])/3],.012,iron,4);bar([(prev[0]*2+p[0])/3,PL+.6,(prev[1]*2+p[1])/3],[(prev[0]+p[0]*2)/3,PL+.6,(prev[1]+p[1]*2)/3],.012,iron,4);bar([(prev[0]+p[0]*2)/3,PL+.6,(prev[1]+p[1]*2)/3],[p[0],PL+.78,p[1]],.012,iron,4)}prev=ok?p:null}}}
  inst(new THREE.CylinderGeometry(.03,.035,.84,8).translate(0,.42,0),iron,P);inst(new THREE.SphereGeometry(.045,8,6).translate(0,.86,0),iron,P)});
 // ---- the Steps: sloping cheek walls ending in a low block, urns on pedestals at the top, a rail along each edge, yews
 for(const s of[-1,1]){const x=CX+s*23.75,pr=[[-54.3,.2],[-54.3,4.95],[-49.4,4.95],[-38.8,1.45],[-38.8,1.2],[-36.5,1.2],[-36.5,.2]];zwall(pr,1.5,base,x);zwall([[-54.36,4.95],[-49.4,4.95],[-38.76,1.45],[-38.76,1.58],[-49.37,5.08],[-54.36,5.08]],1.66,trim,x);box(1.66,.14,2.4,trim,x,1.2,-37.65);solid(x-.75,x+.75,-54.3,-36.5,0,6);
  // pedestal and urn where the cheek wall meets the balustrade
  const z=-50.6;box(1.8,.3,1.8,trim,x,4.95,z);box(1.5,1.2,1.5,base,x,5.25,z);box(1.76,.2,1.76,trim,x,6.45,z);
  lathe([[.44,0],[.46,.1],[.3,.16],[.17,.26],[.15,.36],[.22,.42],[.2,.48],[.36,.56],[.56,.7],[.68,.9],[.7,1.08],[.64,1.2],[.6,1.26],[.74,1.36],[.8,1.44],[.74,1.47],[.6,1.42],[.001,1.4]],trim,x,6.65,z,28);
  far(120,()=>{add(new THREE.TorusGeometry(.66,.04,5,24).rotateX(Math.PI/2),trim,x,7.86,z);for(let k=0;k<6;k++){const a=k*1.047;add(new THREE.TorusGeometry(.2,.035,5,10,Math.PI).rotateZ(Math.PI),trim,x+Math.sin(a)*.69,7.8,z+Math.cos(a)*.69,{ry:a})}});
  lathe([[.001,0],[1.2,0],[1.65,.5],[1.75,1.2],[1.5,2],[.9,2.6],[.001,2.8]],yew,x+s*2.9,groundAt(x+s*2.9,-48).h-.1,-48,14);solid(x+s*2.9-1.3,x+s*2.9+1.3,-49.3,-46.7,0,7);
  // rails: one each side of the Steps on both flights
  const rx=x-s*1.45;far(260,()=>{for(const[z0,y0,z1,y1]of[[-37.3,.4,-42.9,2.3],[-49.1,2.3,-53.9,4.3]]){tube([[rx,y0+.95,z0+.3],[rx,y0+.95,z0],[rx,y1+.95,z1],[rx,y1+.95,z1-.3]],.03,brass,6);for(const t of[0,.5,1])cyl(.024,.024,.95,brass,rx,y0+(y1-y0)*t,z0+(z1-z0)*t,6)}});
  // balustrade along the top of the lawn, and the granite bench and kerb at its foot
  const xe=s<0?-43.6:60.6;balus(x+s*.9,-50.6,xe,-50.6,T0);box(Math.abs(xe-x)-1,.26,.3,gran,(x+xe)/2+s*.4,PL,-37.1);
  const bxm=CX+s*32.2;box(4,.14,.9,gran,bxm,PL+.36,-36.5);for(const q of[-1.5,1.5])box(.36,.36,.7,gran,bxm+q,PL,-36.5);solid(bxm-2,bxm+2,-36.95,-36.05,0,1)}
 // ---- lower flight to College Walk: three rails, cheek pedestals at each end, the two flagpoles on bronze bases
 far(260,()=>{for(const x of[-23.8,8.6,41]){tube([[x,PL+.95,-18.4],[x,PL+.95,-18],[x,-1.1+.95,-9.5],[x,-1.1+.95,-9.2]],.03,brass,6);for(const t of[0,.5,1])cyl(.024,.024,.95,brass,x,PL-1.5*t,-18+8.5*t,6)}});
 for(const[x,sg]of[[-39.5,-1],[56.5,1]]){const e=sg<0?-41:58;   // e: the end of the steps
  box(1.7,3.3,1.7,base,x,-1.2,-15);box(1.9,.2,1.9,trim,x,2.1,-15);{const c=(e+x-sg*.75)/2,wd=Math.abs(x-e)+.75;box(wd,1.9,1.5,base,c,-1.6,-10.3);box(wd+.2,.18,1.7,trim,c,.3,-10.3);box(wd-.4,2,4.7,base,c,-1.6,-12.6);solid(c-wd/2,c+wd/2,-14.2,-9.5,-2,.5)}
  box(Math.abs(x-e)+.2,3,1.7,base,(x+e)/2,-1.2,-15);solid(Math.min(x,e)-.85,Math.max(x,e)+.85,-15.85,-14.15,-2,2.3);
  lathe([[.62,0],[.64,.1],[.5,.2],[.4,.5],[.46,.62],[.52,.8],[.36,.98],[.2,1.1],[.17,1.5],[.23,1.58],[.15,1.7],[.11,2.1]],copper,x,2.3,-15,20);for(let k=0;k<4;k++)box(.16,.34,.3,copper,x+Math.sin(k*1.571+.785)*.6,2.3,-15+Math.cos(k*1.571+.785)*.6,{ry:k*1.571+.785});
  cyl(.06,.11,17.2,pole,x,2.3,-15,12);sphere(.18,gold,x,19.62,-15);
  // terrace parapet round the corner block
  const xo=sg<0?-44:61;balus(xo,-23.5,xo,-18.3,T0);balus(xo,-18.2,e,-18.2,T0);balus(e,-18,e,-6.2,T0);balus(xo,-37,xo,-30.5,T0);balus(xo,-50.4,xo,-37.2,T0)}
 // ---- the side stairs up to the terrace: granite cheek walls and green iron rails
 for(const[x0,x1]of[[-44,-36],[61,53]])for(const z of[-30.25,-23.75]){xwall([[x0,PL-.2],[x0,T0+.5],[x1,PL+.55],[x1,PL-.2]],.5,base,z);solid(Math.min(x0,x1),Math.max(x0,x1),z-.25,z+.25,0,T0+.4);
  far(200,()=>{bar([x0,T0+1.35,z],[x1,PL+1.4,z],.028,vgreen,6);bar([x0,T0+.95,z],[x1,PL+1,z],.018,vgreen,5);for(let k=0;k<=8;k++){const t=k/8;cyl(.02,.02,.9,vgreen,x0+(x1-x0)*t,T0+.5+(PL+.55-T0-.5)*t,z,6)}})}
 // ---- lamps: at the head of the Steps and at the feet of the side stairs
 lamps([[-17.4,-52.4],[37.4,-52.4],[-34.6,-31.4],[-34.6,-22.6],[51.6,-31.4],[51.6,-22.6]]);
}
