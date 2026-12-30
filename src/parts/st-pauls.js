// St. Paul's Chapel, Buell Hall and the ground between them: terraces, stairs, the sunken walk round the apse, paving, lawns, hedges, gates.
// The two buildings are in st-pauls-chapel.js and st-pauls-buell.js; shared pieces in st-pauls-kit.js.
import {THREE,add,box,cyl,bar,inst,far,solid,addSolid,fence,rail,lime,gran,smooth,iron,copper,slabs as SL,concrete} from '../kit.js';
import {PI,bk,black,arc,board,hedge,shrub,leaves} from './st-pauls-kit.js';import {chapel,CX,CZ,G,FL,LC} from './st-pauls-chapel.js';import {buell} from './st-pauls-buell.js';
export const drop=[/^Saint Paul's Chapel/,/^Buell Hall/];
const ST=-.8; // the Amsterdam Avenue sidewalk at the gate
// The upper campus is one big slab at 4.3 m. East of the chapel the real ground drops about 3 m, so that slab is cut in three round the hole.
{const i=SL.findIndex(s=>s.x0===-108&&s.x1===128&&s.z0===-222&&s.z1===-56);if(i>=0){const s=SL[i];SL.splice(i,1,{...s,z1:-112.4},{...s,z0:-86.1},{...s,x1:104.5,z0:-112.4,z1:-86.1})}}
const xz=(x0,x1,z0,z1,y0,o={})=>({x0,x1,z0,z1,y0,...o});
export const slabs=[
 // north stair, in two flights
 xz(104.5,108,-112.4,-108.4,G),xz(108,111,-112.4,-108.4,G,{y1:3,ax:'x',steps:8}),xz(111,113.4,-112.4,-108.4,3),xz(113.4,116.2,-112.4,-108.4,3,{y1:LC,ax:'x',steps:9}),
 // south stair
 xz(104.5,108.1,-89.8,-86.1,G,{y1:2.9,ax:'x',steps:9}),xz(108.1,111.4,-89.8,-86.1,2.9),xz(111.4,114.9,-89.8,-86.1,2.9,{y1:LC,ax:'x',steps:9}),
 // the walk round the apse, the garden beds, and the steps down to the Amsterdam Avenue gate
 xz(104.5,121.5,-112.4,-86.1,LC),xz(121.5,127.3,-112.4,-99.3,LC),xz(121.5,127.3,-95.8,-86.1,LC),xz(121.5,126.9,-99.3,-95.8,LC,{y1:ST,ax:'x',steps:17}),xz(126.9,128,-99.3,-95.8,ST),
 // the porch floor, its five steps, and the ramp along the north side
 xz(74.95,80.7,CZ-5.55,CZ+5.55,FL),xz(73.2,74.95,CZ-4.3,CZ+5.6,G,{y1:FL,ax:'x',steps:5}),xz(72.2,74.95,CZ-5.7,CZ-4.3,FL),xz(72.2,73.6,CZ-14.2,CZ-5.7,G,{y1:FL})];
export const level=[[120,-110,125,-85,ST-.05,'max']];
export const places=[['The apse of St. Paul\'s',119,-98,9,'John La Farge made the three windows here. They show Saint Paul preaching to the Athenians.']];
export const stops=[["St. Paul's Chapel",60,-97.5,-PI/2]];
const NB=[[118.6,-112.2],[127.1,-112.2],[127.1,-99.6],[121.3,-99.6],[120.2,-102],[118.9,-103.4],[117.2,-104.2],[117.2,-105.6],[118.3,-107]],SB=[[121.3,-95.5],[127.1,-95.5],[127.1,-86.3],[117.6,-86.3],[119,-89],[120.4,-92.3]];
export function paint(g,{R,poly,line,Gs,Br,Gn,Cn}){const P=(L,c)=>{poly(L);g.fillStyle=c;g.fill()};
 // brick forecourt between the two lawns, with granite edges
 R(Br,53,-114,71,-84.4);R(Br,64.9,-109,104.5,-90.3);R(Br,69,-114,105,-105);R(Cn,55,-113.9,70,-112.2);R(Cn,67.1,-112.4,69.9,-107.5);
 for(const[a,b]of[[-111.6,-102],[-94.9,-84.4]]){R(Gn,53,a-.2,65,b);R(Gs,53,a,64.8,b)}R(Gs,64.8,-111.6,67,-107.2);R(Gs,64.8,-90.7,67.3,-84.4);
 // concrete walk along the south side and up to the south gate
 R(Gs,55,-81.6,104,-54.9);R(Cn,53,-84.4,128,-81.6);R(Cn,67.4,-90.3,69.4,-84);R(Gs,69.4,-90.3,85,-84.4);R(Cn,85,-90.3,90.4,-84);R(Cn,90,-86,104.5,-84);R(Gs,104.5,-86,128,-84.6);
 // round Buell Hall: beds at the foot of the walls, the walk to the porch, the walk to the east door
 R(Br,55,-55.1,64.3,-53.9);R(Cn,66.9,-82,69.4,-75.4);R(Cn,79.6,-60.9,85.2,-59.4);R(Cn,83.6,-60.9,85.2,-54.8);R(Cn,64.3,-55,95.6,-54.8);R(Br,104,-81.6,110,-55);
 // stairs, sunken walk and beds
 R(Gn,104.5,-112.4,116.2,-108.4);R(Gn,104.5,-89.8,114.9,-86.1);R(Cn,104.5,-108.4,128,-89.8);R(Cn,114.9,-91,122,-86.1);R(Cn,116.2,-112.4,120,-104);P(NB,Gs);P(SB,Gs);R(Gn,121.5,-99.3,128,-95.8);
 R(Gn,73.2,-103.3,81,-91.8);R(Cn,72.2,-103.3,73.2,-101.8);R(Cn,72.2,-111.8,73.6,-103.2);R(Cn,75,CZ-5.5,81,CZ+5.5)}
// iron arch over a garden path, as in the photographs: on each side a picketed cage on a stone block, a sloping shoulder and a thin latticed post
// running up into a narrow openwork bow; over it a ring between scrolls. Leaves folded back. Faces +z when ry=0
const gate=(cx,cz,ry,w,y,o={})=>{const B=board(cx,cz,ry),h=2.3,H=w/2;const T=(L,r=.014)=>{for(let i=0;i<L.length-1;i++)bar(B.p(L[i][0],L[i][1]+y,L[i][2]||0),B.p(L[i+1][0],L[i+1][1]+y,L[i+1][2]||0),r,black,5)},spi=(x,yy,r,a,d,n=16)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return[x+Math.cos(a+d*t*7.5)*r*(1-t*.8),yy+Math.sin(a+d*t*7.5)*r*(1-t*.8)]});
 for(const s of[-1,1]){const x=s*H,q=.21;B.b(.58,.5,.58,concrete,x,y-.05,0);
  for(const v of[.5,.98,1.46]){for(const z of[-q,q])B.b(q*2+.05,.035,.035,black,x,y+v,z);for(const u of[-q,q])B.b(.035,.035,q*2,black,x+u,y+v,0)}for(const u of[-q,q])for(const z of[-q,q])B.b(.045,1.05,.045,black,x+u,y+.45,z);
  far(90,()=>{for(let i=1;i<5;i++){const u=-q+i*q*.4;for(const z of[-q,q]){B.b(.018,.98,.018,black,x+u,y+.5,z);B.b(.018,.98,.018,black,x+z,y+.5,u)}}});
  // shoulder and post, narrowing as they rise
  const R=v=>v<1.75?q-(v-1.48)/.27*.085:.125-(v-1.75)/(h-1.75)*.045;for(const a of[-1,1])for(const b of[-1,1]){T([[x+a*q,1.48,b*q],[x+a*R(1.75),1.75,b*R(1.75)]],.017);T([[x+a*R(1.75),1.75,b*R(1.75)],[x+a*R(h),h+.35,b*R(h)]],.017)}
  far(90,()=>{for(let i=0;i<5;i++){const a=1.75+i*.17,b=a+.17,p=R(Math.min(a,h)),t=R(Math.min(b,h));for(const z of[-1,1]){T([[x-p,a,z*p],[x+t,b,z*t]],.009);T([[x+p,a,z*p],[x-t,b,z*t]],.009);T([[x+z*p,a,-p],[x+z*t,b,t]],.009)}}T(spi(x-s*.24,2.52,.13,PI/2,s),.011);T(spi(x-s*.3,1.62,.1,-PI/2,-s),.011)});
  T([[x,h+.3],[x,h+.78]],.014);add(new THREE.ConeGeometry(.035,.18,6),black,...B.p(x,y+h+.85,0));const a=B.p(x-.29,0,-.29),b=B.p(x+.29,0,.29);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-1,y+3)}
 // the bow: two flat arcs a hand apart, scrolls and rings between
 const bow=(k,r)=>Array.from({length:25},(_,i)=>{const t=i/24*2-1,e=Math.pow(Math.abs(t),3);return[t*(H+k),h+.3+(r+k)*(1-e)]});for(const v of[-.08,.08]){T(bow(-.08,.72).map(p=>[...p,v]),.015);T(bow(.08,.72).map(p=>[...p,v]),.015)}far(90,()=>{const c=bow(0,.72),g=new THREE.TorusGeometry(.062,.009,5,10);for(let i=1;i<c.length-1;i++)for(const v of[-.08,.08])B.g(g,black,c[i][0],y+c[i][1],v)});
 const t=h+1.1;B.g(new THREE.TorusGeometry(.15,.028,6,18),black,0,y+t+.3,0);for(const s of[-1,1]){T(spi(s*.4,t+.27,.22,s>0?PI:0,s),.016);T(spi(s*.78,t+.1,.15,s>0?PI:0,s),.013);T([[s*1.02,t-.05],[s*.72,t+.3],[s*.36,t+.52],[s*.1,t+.48]],.014);T([[s*.08,t],[s*.14,t+.2]],.014)}T([[0,t+.46],[0,t+.72]],.016);
 // leaves stand open
 if(o.leaf!==false)for(const s of[-1,1]){const q=B.p(s*(H-.28),0,-.1),L=board(q[0],q[2],ry+s*1.45),W=H-.35;for(let i=0;i<=8;i++)L.b(.02,1.05+.35*(i/8)**2,.02,black,-s*W*i/8,y+.12,0);for(const v of[.18,.95])L.b(W,.035,.035,black,-s*W/2,y+v,0)}};
export default function build(){
 chapel();buell();
 // ---- edges of the sunken walk: iron rails on the high sides, stone kerbs, retaining walls
 const O={open:false};for(const[a,b,c,d,y]of[[108,-112.25,127.2,-112.25,G],[104.7,-108.4,104.7,-106.9,G],[104.7,-108.55,108,-108.55,G],[104.7,-86.0,127.2,-86.0,G]])rail(a,b,c,d,y,O);
 const slope=(xa,ya,xb,yb,z,s=1)=>{for(const h of[.5,1])bar([xa,ya+h,z],[xb,yb+h,z],.026,black);const n=Math.round(Math.abs(xb-xa)/1.1);for(let i=0;i<=n;i++){const t=i/n,x=xa+(xb-xa)*t,y=ya+(yb-ya)*t;bar([x,y-.05,z],[x,y+1,z],.022,black)}if(s)solid(Math.min(xa,xb),Math.max(xa,xb),z-.08,z+.08,Math.min(ya,yb)-1,Math.max(ya,yb)+.9)};
 for(const z of[-112,-108.55]){slope(108,G,111,3,z);slope(111,3,113.4,3,z);slope(113.4,3,116.2,LC,z)}slope(104.6,G,108.1,2.9,-86.35);slope(108.1,2.9,111.4,2.9,-86.35);slope(111.4,2.9,114.9,LC,-86.35);
 for(const z of[-99.1,-96])slope(121.6,LC,126.8,ST,z);slope(121.6,LC,126.8,ST,-97.55);
 // beds: kerb and clipped hedge along the walk
 const edge=(L)=>{for(let i=0;i<L.length-1;i++){const[a,b]=L[i],[c,d]=L[i+1],l=Math.hypot(c-a,d-b),ry=Math.atan2(-(d-b),c-a);box(l+.1,.2,.18,gran,(a+c)/2,LC-.05,(b+d)/2,{ry});const n=Math.round(l/.62);for(let k=0;k<n;k++){const t=(k+.5)/n,nx=-(d-b)/l,nz=(c-a)/l,s=.5;shrub(a+(c-a)*t-nx*s,b+(d-b)*t-nz*s,.48,LC)}}};
 edge([...NB.slice(3),NB[0]].map(p=>p));edge([SB[3],SB[4],SB[5],SB[0]]);
 for(const[x,z,r]of[[124.5,-109.5,.9],[125.6,-105.5,1],[125.3,-102,.8],[125,-92.5,.95],[124.8,-89,1.05],[122.6,-88,.8]])shrub(x,z,r,LC);
 // ---- the Amsterdam Avenue gate: brick piers with limestone caps, iron railings over the garden wall
 for(const z of[-100.1,-95]){box(1.25,5.3,1.25,bk,127.35,ST-.3,z);box(1.42,.7,1.42,lime,127.35,ST-.3,z);box(1.5,.22,1.5,lime,127.35,ST+4.7,z);box(1.66,.2,1.66,lime,127.35,ST+4.92,z);add(new THREE.ConeGeometry(1.05,.5,4).rotateY(PI/4),lime,127.35,ST+5.37,z);add(new THREE.SphereGeometry(.24,14,10),lime,127.35,ST+5.75,z);solid(126.7,128,z-.65,z+.65,ST-2,ST+5)}
 gate(127.35,-97.55,PI/2,2.9,ST,{leaf:true});for(const[a,b]of[[-112.2,-100.8],[-94.3,-86.2]]){box(.55,.35,b-a,lime,127.35,LC-.02,(a+b)/2);fence([[127.35,a],[127.35,b]],{y:LC+.3,h:1.5,gap:.15})}
 // ---- forecourt: hedges, low iron fences, the two arched gates, the ramp rails, a notice board
 const y=G;for(const[a,b]of[[-111.6,-102],[-94.9,-85.2]]){const n=a<-100;hedge(55,n?a:b-.9,n?66.9:67.1,n?a+.9:b,.85,y);if(!n)hedge(66.3,-90.6,67.2,b-.9,.85,y);else hedge(66.1,-110.7,67,-107.3,.85,y)}
 for(const z of[-102.1,-94.8]){box(9.8,.14,.2,gran,59.9,y-.06,z)}
 hedge(69.7,-90.1,75.4,-89.3,.9,y);hedge(69.7,-85.5,84.8,-84.7,.8,y);hedge(69.7,-89.3,70.5,-85.5,.8,y);hedge(84,-88.6,84.8,-85.5,.8,y);for(const[x,z,r]of[[73,-87.4,.7],[75.6,-87,.85],[78.4,-87.6,.9],[81.2,-86.9,1.05],[82.6,-88,.8],[79.8,-86.6,.6],[87,-89.2,.55]])shrub(x,z,r,y);
 gate(68.4,-90.4,0,2.3,y);gate(68.5,-107.6,0,2.6,y);fence([[70,-90.45],[75.7,-90.45]],{h:1.05,y});fence([[70.1,-107.5],[75.8,-107.5]],{h:1.05,y});hedge(70,-108.6,75.6,-107.8,.85,y);for(const[x,z]of[[77.5,-108.4],[80,-108],[83,-108.3],[86,-108.2]])shrub(x,z,.7,y);
 // handrails on the ramp (north) and at its head
 {const zs=CZ-14.2,ze=CZ-5.7,xs=[72.28,73.52];for(const x of xs){for(const h of[.5,.95])bar([x,G+h,zs],[x,FL+h,ze],.026,black);for(let i=0;i<=7;i++){const t=i/7,z=zs+(ze-zs)*t,yy=G+.75*t;bar([x,yy-.05,z],[x,yy+.95,z],.024,black)}solid(x-.06,x+.06,zs,ze,G-1,FL+.9)}for(const h of[.5,.95])bar([72.28,FL+h,ze],[72.28,FL+h,CZ-4.3],.026,black);for(const z of[ze,CZ-5,CZ-4.3])bar([72.28,FL,z],[72.28,FL+.95,z],.024,black);solid(72.2,72.36,ze,CZ-4.3,G-1,FL+.9)}
 {const B=board(71.6,-108.6,-PI/2);B.b(.9,1.25,.12,black,0,y+.75,0);for(const q of[-1,1])B.b(.06,2.05,.06,black,q*.42,y,0);B.b(.74,1.05,.02,smooth,0,y+.85,.065);solid(71.4,71.8,-109.1,-108.1,y-1,y+2)}
 // ---- Buell Hall's planting, and the railed walk to its side door
 for(const[x,z,r]of[[60.5,-54.9,.5],[62.6,-55,.55],[74,-54.6,.75],[76.3,-54.7,.7],[73,-55,.5],[55.9,-61.5,.6],[55.8,-64,.7],[55.9,-66.8,.6],[57.8,-57.6,.8],[57.6,-70,.85],[58,-71.8,.6],[61,-73.6,.7],[63.2,-73.8,.6],[73.2,-73.8,.7],[75.8,-73.6,.75],[78.6,-70.2,.9],[78.4,-71.8,.6],[81,-66,.8],[81,-63.4,.7],[80.8,-68,.6],[81.4,-57.3,.9],[82.4,-56,.75],[80.6,-55.7,.6]])shrub(x,z,r,y);
 hedge(85.9,-56,96,-55.2,.75,y);hedge(56,-76.6,65.6,-75.9,.75,y);hedge(70.6,-76.6,78,-75.9,.75,y);
 for(const[a,b,c,d]of[[80.2,-61,85.3,-61],[85.3,-61,85.3,-55.8],[80.2,-59.3,83.5,-59.3],[83.5,-59.3,83.5,-55.8]])rail(a,b,c,d,y,{h:.95});
 leaves()}
