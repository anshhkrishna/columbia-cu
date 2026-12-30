// Riverside Church (Allen & Collens with Henry C. Pelton, 1927-30) and McGiffert Hall beside it. Plan and main heights follow the city survey
// (aisle roofs 13.4, ridge 42.9, tower base 43.5); the stages of the tower were measured from photographs. The lookout floor is at 113.2.
import {THREE,dark,add,box,prism,far,put,decal,glass,fence,inst,solid,addSolid,slabs,terrain,groundAt,lines,step,iron,globe,range,hedgeM,bench} from '../kit.js';
import {greyT,grey,F,ls,lsT,lsD,lsA,terne,seam,slate,clay,stained,oak,verd,bz,blackI,schist,bushes,setoff,saint,sph8,octG,cylG,pyrG,robe,ext,openRail,parkLamps} from './riverside-kit.js';
const PI=Math.PI,X=-284,Z=-401.5,W=-PI/2,E=PI/2,LOOK=113.2;
export const drop=[/^Riverside Church$/,[-246,-431]];
const FL=-.7;                                       // floor of the west portal
slabs.push({x0:-292.2,x1:-275.8,z0:-409.7,z1:-393.3,y0:LOOK,y1:LOOK,ax:'z',steps:0,look:1});
for(const[x,z]of[[-297,-380.2],[-298.5,-386.95]])slabs.push({x0:x-3.2,x1:x-.7,z0:z-2.3,z1:z+2.3,y0:-2.4,y1:-1.2,ax:'x',steps:0,look:1});
slabs.push({x0:-300.4,x1:-297.6,z0:-405.4,z1:-397.6,y0:FL,y1:FL,ax:'x',steps:0,look:1},{x0:-303.6,x1:-300.4,z0:-407.4,z1:-395.6,y0:-2.35,y1:FL,ax:'x',steps:0,look:1});
export function paint(g,{R,Gs,Cn}){R(Cn,-306.8,-466,-300,-330);R(Gs,-261.4,-389.8,-240.6,-369.6);R(Cn,-255.6,-390.5,-252.8,-369.6)}
export const places=[['Riverside Church, west portal',-303,-401.5,13,'The main door, modelled on Chartres. Prophets stand in the jambs, and John holds the post between the doors.'],['The cloister passage',-235,-394,11,'The way in from Claremont Avenue. Faith, Hope and Charity stand over the arch.'],['McGiffert Hall',-233,-440,14,'Union Theological Seminary\'s dormitory of 1931, in the same rough grey schist as the seminary across the street.']];
export const stops=[['Riverside Church',-311,-401.5,-PI/2]];

// ---- pieces
const rose=(f,r,x,y,z,m,lobes=10)=>{const q=r*.7,h=[{x:0,y:r,w:r*.72,k:'c'}];for(let i=0;i<lobes;i++){const a=(i+.5)/lobes*PI*2;h.push({x:q*Math.cos(a),y:r+q*Math.sin(a),w:q*2*Math.sin(PI/lobes)*.82,k:'c',n:7})}
 const o=Array.from({length:20},(_,i)=>[r*Math.cos(i/20*PI*2),r+r*Math.sin(i/20*PI*2)]);f.cut(o,h,.3,lsT,x,y-r,z,1);f.g(cylG,stained,x,y,z-.33,[r*.98,.05,r*.98],{rx:PI/2})};
// ---- nave: five bays a side. Aisle window, four-arch gallery, sloping aisle roof, clerestory pair under a rose, buttresses, openwork parapet
const BAY=7.3,EV=26;
const nave=(f,west)=>{const L=5*BAY;
 f.b(L,8,.9,ls,0,-8,-.2);f.b(L+.2,.35,.35,lsT,0,-.1,.2);f.wedge(L,.3,.3,lsT,0,.2,.05);
 for(let i=0;i<5;i++){const x=(i-2)*BAY,G=[-1.95,-.65,.65,1.95].map(v=>({x:v,y:10,w:.98,h:2.3,k:'p'}));
  f.wall(BAY,13.4,[{x:0,y:1.3,w:3.1,h:7.3,k:'p'},...G],ls,x,0,0,.8,stained);f.hood(3.1,7.3,'p',.38,.2,lsT,x,1.3,.16);f.wedge(3.6,.5,.4,lsT,x,.85,0);
  far(320,()=>{for(const v of[-1.3,0,1.3])f.col(x+v,10,.02,.11,1.7);f.hood(3.9,7.8,'p',.12,.3,lsD,x,1.3,.2,0);f.b(5.3,.14,.2,lsT,x,9.72,.08);f.b(.09,7,.1,lsT,x,1.3,-.55);for(const y of[3.4,5.6])f.b(3,.07,.1,lsT,x,y,-.55)});
  f.b(BAY,.4,.5,lsT,x,13,.05);f.wedge(BAY,1.5,2.6,terne,x,13.4,-2.5);
  // clerestory: a round-headed recess holding two lancets and a rose
  const c=-2.6;f.wall(BAY,EV-13.4,[{x:0,y:1.5,w:5.2,h:10.3,k:'r'}],ls,x,13.4,c,.7);f.wall(5.4,10.5,[{x:-1.22,y:.6,w:1.85,h:5.5,k:'p'},{x:1.22,y:.6,w:1.85,h:5.5,k:'p'},{x:0,y:7.8,w:3.2,k:'c'}],ls,x,14.8,c-.65,.3,stained);
  rose(f,1.72,x,22.6,c-.6,lsT);f.hood(5.2,10.3,'r',.3,.18,lsT,x,14.9,c+.14);f.wedge(5.4,.9,.8,lsT,x,14.5,c-.1);
  far(320,()=>{f.hood(5.9,10.65,'r',.14,.3,lsD,x,14.9,c+.2,0);for(const v of[-2.4,0,2.4])f.col(x+v,15,c-.5,.12,4.2);for(let k=0;k<12;k++)f.b(.24,.32,.3,lsT,x+(k-5.5)*.6,EV-.65,c+.1)});
  f.b(BAY,.34,.6,lsT,x,EV-.32,c+.1);openRail(f,BAY,1.45,lsT,x,EV,c+.2,.82)}
 for(let i=0;i<=5;i++){const x=(i-2.5)*BAY,w=1.75;setoff(f,w,x,0,[[-8,3.6,2],[3.6,8.6,1.7],[8.6,12.6,1.35]]);f.b(w+.3,1.2,2.5,lsT,x,-8,1.1);f.gable(w+.1,2.3,1.5,lsT,x,12.7,1.3);f.b(w,2,2.6,ls,x,12.4,-1.2);f.gable(w,1.9,2.6,ls,x,14.4,.1);
  const c=-2.6;setoff(f,1.5,x,c,[[13.4,19.2,1.7],[19.2,23.4,1.25]]);f.b(1.4,3.2,.9,ls,x,23.4,c+.2);f.gable(1.5,1.3,1,lsT,x,24.6,c+.75);f.b(1.5,1.6,.7,lsT,x,EV,c+.25);f.pyr(1.4,.8,lsT,x,EV+1.6,c+.2)}};
// ---- chancel: a lower ring of three window bays and the tall apse of five behind it
const chancel=()=>{const cx=-284.4,cz=-453.4;
 const arc=(R,n,fn)=>{const A=36*PI/180,ap=R*Math.cos(A/2),w=2*R*Math.sin(A/2);for(let i=0;i<n;i++){const a=PI+(i-(n-1)/2)*A;fn(F(cx+ap*Math.sin(a),cz+ap*Math.cos(a),a),w,i)}return{A,R}};
 const vert=(R,n,fn)=>{for(let i=0;i<=n;i++){const a=PI+(i-n/2)*36*PI/180;fn(F(cx+R*Math.sin(a),cz+R*Math.cos(a),a),i)}};
 arc(11.5,3,(f,w)=>{f.wall(w,19,[{x:-1.1,y:10.2,w:1.7,h:5.2,k:'p'},{x:1.1,y:10.2,w:1.7,h:5.2,k:'p'},{x:0,y:16.2,w:1.6,k:'c'},{x:0,y:4.6,w:1.3,h:1.8,k:'r'}],ls,0,-8,0,.6,stained);f.hood(4.3,7.6,'p',.35,.22,lsT,0,2.2,.18);f.b(w,.35,.4,lsT,0,.8,.1);f.wedge(w,.5,.4,lsT,0,1.15,0);far(300,()=>{for(const v of[-2.1,0,2.1])f.col(v,2.2,.08,.13,3.9)});
  f.b(w+.1,.3,.5,lsT,0,10.8,.1);openRail(f,w,1.25,lsT,0,11.1,.15,.8);f.wedge(w*.92,4,2.2,slate,0,11.1,-2.4)});
 vert(11.5,3,(f)=>{setoff(f,1.5,0,-.4,[[-8,1,2.2],[1,7,1.9],[7,11.6,1.5]]);f.gable(1.6,2,2,lsT,0,11.7,1.2)});
 arc(9.7,5,(f,w)=>{f.b(w,19,.6,ls,0,-5,-.9);f.wall(w,EV-13,[{x:-.95,y:2,w:1.35,h:6.6,k:'p'},{x:.95,y:2,w:1.35,h:6.6,k:'p'},{x:0,y:9.4,w:1.35,k:'c',n:10}],ls,0,13,0,.6,stained);f.hood(3.7,9.6,'p',.28,.2,lsT,0,14.8,.16);far(300,()=>{for(const v of[-1.8,0,1.8])f.col(v,14.9,.06,.11,5)});f.b(w+.1,.34,.6,lsT,0,EV-.32,.1);openRail(f,w,1.45,lsT,0,EV,.2)});
 vert(9.7,5,f=>{setoff(f,1.1,0,-.3,[[12,19,1.5],[19,23,1.1]]);f.b(1,5,.8,ls,0,22.6,.2);f.pin(1,5.4,lsT,0,EV+1.2,.1);far(260,()=>{f.fig(0,20.2,1.05,1.5);f.gable(1.1,.9,.5,lsT,0,22,1.3)})});
 // roofs: the nave's long ridge and the folded apse end
 const R=10.1,y0=EV+.2,yr=42.9,rx=-284.55,e=11.7,z1=-411,P=[];const q=(...v)=>P.push(...v);
 const w0=[rx-e,y0,cz],e0=[rx+e,y0,cz],w1=[rx-e,y0,z1],e1=[rx+e,y0,z1],a=[rx,yr,cz],b=[rx,yr,z1];q(w0,w1,b,w0,b,a,e0,a,b,e0,b,e1);
 const vv=[w0];for(let i=0;i<=5;i++){const t=PI+(i-2.5)*36*PI/180;vv.push([cx+R*Math.sin(t),y0,cz+R*Math.cos(t)])}vv.push(e0);vv.sort((u,v)=>u[0]-v[0]);for(let i=0;i<vv.length-1;i++)q(vv[i],a,vv[i+1]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P.flat(),3));g.computeVertexNormals();add(g,terne,0,0,0);
 const sl=Math.hypot(e,yr-y0),an=Math.atan2(yr-y0,e);far(420,()=>{const S=[];for(let z=cz;z<z1-1;z+=.75)S.push(z);for(const s of[-1,1])for(const z of S)add(new THREE.BoxGeometry(sl,.07,.05),seam,rx+s*e/2,(y0+yr)/2+.06,z,{rz:s*-an})});
 box(.35,.35,z1-cz,terne,rx,yr-.1,(cz+z1)/2);
 // the Angel of the Resurrection, trumpet up, on the north end of the ridge
 {const f=F(rx,cz+.3,PI);f.b(1,1.3,1,verd,0,yr-.4,0);f.fig(0,yr+.9,0,2.4,verd);for(const s of[-1,1])f.g(pyrG,verd,s*.45,yr+2.4,-.3,[.8,1.9,.14],{rz:s*-.35});f.b(.07,.07,1.5,verd,.1,yr+3,.6,{rx:-.5})}
 // the two stair turrets with stone lanterns, and the piers under them
 for(const s of[-1,1]){const f=F(cx+s*11.6,-456,PI);f.b(4.2,21,4.2,ls,0,-8,0);f.b(3.8,14,3.8,ls,0,12.5,0);for(const[x,z]of[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]]){f.b(1,27,1,ls,x,-3,z);f.pyr(1.1,2,lsT,x,24,z)}f.b(4.3,.4,4.3,lsT,0,18.6,0);for(const a of[0,1,2,3]){const h=F(cx+s*11.6,-456,a*PI/2);h.hood(.8,3.4,'r',.18,.15,lsT,0,20,2);h.b(.8,3,.06,stained,0,20,1.93)}
  f.g(octG,lsT,0,EV+.2,0,[2.5,.5,2.5]);f.g(octG,ls,0,EV+1.9,0,[1.5,3,1.5]);for(let i=0;i<8;i++){const h=F(cx+s*11.6,-456,i*PI/4);h.b(.7,1.6,.1,blackI,0,EV+1.4,1.45);h.hood(.7,1.7,'r',.2,.25,lsT,0,EV+1.3,1.7);far(260,()=>h.b(1.75,1,.15,lsT,0,EV+.3,2.35))}
  f.g(octG,lsT,0,EV+3.5,0,[2,.35,2]);add(new THREE.ConeGeometry(2.05,3.6,8).rotateY(PI/8),lsD,...f.p(0,EV+5.45,0));f.g(octG,lsT,0,EV+7.6,0,[.16,1,.16])}
 // Woman's Porch at the corner of 122nd Street, and its plainer twin on the east: canopies, pinnacles and gallery over a dark doorway
 for(const s of[-1,1]){const x=cx+s*11.2,f=F(x,-462.6,PI);const w=6.6;f.b(w,19.4,8.2,ls,0,-8,-4.8);f.wall(w,20.2,[s<0?{x:0,y:4.7,w:2.4,h:4.6,k:'r'}:{x:0,y:5.4,w:1.6,h:2.4,k:'r'},{x:-1,y:14.1,w:1.1,h:3.6,k:'p'},{x:1,y:14.1,w:1.1,h:3.6,k:'p'}],ls,0,-8,.3,1,stained);f.b(w+.1,.35,.5,lsT,0,12.1,.1);
  if(s<0){f.b(2.1,3.9,.14,oak,0,-3.3,-.5);scroll(f,2,3.8,0,-1.35,-.4);for(let i=0;i<4;i++)f.hood(2.4+i*.42,4.6+i*.22,'r',.2,.2,i%2?lsD:lsT,0,-3.3,.3+i*.13);{const g0=Math.max(...[-1.5,1.5].flatMap(v=>[.5,1.7].map(d=>{const q=f.p(v,0,d);return terrain(q[0],q[2])})));f.b(3,1.5,1.1,step,0,g0-1.38,.75)}f.gable(3.6,3,.3,lsT,0,1.3,.75);f.fig(0,3.1,.9,1.3)
   far(300,()=>{for(const o of[f,F(x-w/2,-457.9,W)]){const ww=o===f?3.1:3.7;for(const xx of[-ww,ww]){o.b(1.1,9,1.1,ls,xx,-6,.1);o.b(.9,5,.6,ls,xx,3,.05);o.b(1.5,.5,.9,lsT,xx,5.1,.45);o.fig(xx,3.6,.55,1.6);o.pin(.9,7.2,lsT,xx,5.4,.35);for(const d of[-.55,.55])o.pin(.42,5,lsT,xx+d,4.2,.75)}openRail(o,ww*2-1,1,lsT,0,2.6,.5,.5);o.b(ww*2,.2,.6,lsT,0,2.45,.4);for(const v of[-2,0,2])o.pin(.36,4.2,lsT,v,9.4,.5)}
    const q=F(x-w/2,-457.9,W);for(const v of[-1,1])q.hood(1.1,3.6,'p',.22,.2,lsT,v,6.1,.2);for(const v of[-1,1])q.b(1.1,2.8,.05,stained,v,6.1,.03)})}
  else for(const v of[-2.6,2.6]){f.b(1,17,1.1,ls,v,-8,.6);f.gable(1.1,1.4,1.2,lsT,v,9,1.2)}}
 addSolid([[-300.6,-463],[-291,-463],[-287.9,-464.7],[-280.9,-464.7],[-277,-463.6],[-269.6,-463.6],[-269.6,-411],[-300.6,-411]],-10,30)};

// ---- the west portal: five carved orders under a gable, prophets in the jambs, two doors and the figure of John between them
// wrought-iron scrolls over the oak doors: four columns of paired spirals. One picture, shared by every door
let SCR=null;const scroll=(f,w,h,x,y,z)=>{const q=f.p(x,y,z);if(!SCR){SCR=decal((g,W,H)=>{g.strokeStyle='#15110f';g.lineCap='round';const c=W/4,r=H/7;for(let j=0;j<=7;j++){g.lineWidth=7;g.beginPath();g.moveTo(0,j*r);g.lineTo(W,j*r);g.stroke()}
  for(let i=0;i<4;i++)for(let j=0;j<7;j++)for(const s of[-1,1])for(const v of[-1,1]){const cx=(i+.5)*c+s*c*.24,cy=(j+.5)*r+v*r*.23;g.lineWidth=4.5;g.beginPath();for(let k=0;k<=30;k++){const t=k/30,a=v*(PI/2+t*PI*3.1*s*-1),R=c*.21*(1-.8*t);g[k?'lineTo':'moveTo'](cx+Math.cos(a)*R,cy+Math.sin(a)*R)}g.stroke();g.beginPath();g.moveTo((i+.5)*c,cy);g.lineTo((i+.5)*c,(j+.5)*r);g.stroke()}},512,1024,w,h,...q,f.ry,{far:150});return}
 const e=SCR.clone();e.position.set(...q);e.rotation.y=f.ry;e.scale.set(w/2.3,h/4.6,1);far(150,()=>put(e))};
const westPortal=f=>{const y=FL,z=3,N=5;
 f.cut([[-6.7,-1.8],[6.7,-1.8],[6.7,8.4],[0,16.6],[-6.7,8.4]],[{x:0,y:-1.8,w:10.2,h:14.2,k:'p'}],.6,ls,0,y,z);
 // stepped gable coping made of the same outline, thinner and a little proud
 {const t=.38;f.cut([[-7,8.2],[-6.55,8.2],[0,16.1],[6.55,8.2],[7,8.2],[7,8.75],[0,17.1],[-7,8.75]],[],1,lsT,0,y,z+.2)}
 for(const s of[-1,1]){f.b(.6,12.4,3,ls,s*6.4,y-2,z-1.8);f.col(s*6.75,y,z+.18,.2,8.2);far(200,()=>{f.b(.6,.2,.6,lsT,s*6.75,y+8.2,z+.25);f.g(sph8,lsT,s*6.75,y+8.75,z+.3,[.26,.42,.3]);f.g(sph8,lsT,s*6.72,y+9.15,z+.5,[.2,.22,.24]);for(const q of[-1,1])f.g(pyrG,lsT,s*6.75+q*.32,y+9,z+.1,[.3,.9,.12],{rz:q*-.35})})}
 for(let i=0;i<N;i++){const w=9.1-i*.98,h=11.75-i*.62,zz=z-.55-i*.42;f.hood(w,h,'p',.6,.5,i%2?lsT:ls,0,y,zz);
  // carved figures on each order: voussoir figures round the arch, a prophet on a column in each jamb
  far(170,()=>{const n=9,R=w*.86+.28;for(const s of[-1,1]){const tm=Math.acos((R-w/2)/R),sp=h-Math.sqrt(Math.max(0,(w*.86)**2-(w*.86-w/2)**2));for(let k=1;k<n;k++){const t=tm*k/n;f.fig(s*(w/2+.28-R+R*Math.cos(t)),y+sp+R*Math.sin(t)-.3,zz+.12,.62,lsD,{rz:s*t*.8})}
    const px=s*(w/2+.12);f.g(octG,lsT,px,y+.45,zz+.1,[.36,.9,.36]);f.g(cylG,lsT,px,y+3.1,zz+.02,[.15,4.8,.15]);f.g(octG,lsT,px,y+1.95,zz+.2,[.24,.35,.24]);f.g(saint,lsT,px,y+2.15,zz+.26,[2.1,2.75,2.2],{ry:s*-.35});f.g(octG,lsT,px,y+5.5,zz+.12,[.27,.5,.27]);f.b(.62,.16,.6,lsT,px,y+5.75,zz+.1)}})}
 // tympanum: Christ in a mandorla over two carved lintels
 const zt=z-3.1;f.cut([[-2.75,4.7],[2.75,4.7],[2.75,5.6],[2.3,7],[1.4,8.2],[0,9.3],[-1.4,8.2],[-2.3,7],[-2.75,5.6]],[],.3,lsT,0,y,zt+.1);f.b(5.4,.16,.3,lsT,0,y+5.75,zt+.3);f.b(5.4,.16,.3,lsT,0,y+4.65,zt+.3);
 far(150,()=>{for(let i=0;i<14;i++){f.fig(-2.4+i*.37,y+4.8,zt+.2,.85,lsD);if(i>1&&i<12)f.fig(-2.4+i*.37,y+5.9,zt+.2,.8,lsD)}f.g(cylG,lsD,0,y+7.6,zt+.13,[.62,.12,1.05],{rx:PI/2});f.g(saint,lsT,0,y+6.8,zt+.24,[2.1,1.65,1.9]);for(const s of[-1,1]){f.g(sph8,lsT,s*1.35,y+6.3,zt+.22,[.62,.3,.2],{rz:s*.12});f.g(sph8,lsT,s*1.72,y+6.72,zt+.28,[.2,.24,.2]);for(const q of[1,1.75])f.b(.12,.45,.14,lsT,s*q,y+5.9,zt+.26);f.g(pyrG,lsT,s*1.05,y+6.8,zt+.24,[.4,.8,.12],{rz:s*-.9});f.g(sph8,lsT,s*1,y+7.72,zt+.22,[.2,.4,.18],{rz:s*.5});f.g(sph8,lsT,s*.9,y+8.12,zt+.26,[.13,.14,.14]);f.g(pyrG,lsT,s*1.2,y+7.85,zt+.24,[.3,.75,.1],{rz:s*-.5})}for(let i=0;i<=10;i++)f.b(.07,.95,.12,lsT,(i-5)*.52,y+4.78,zt+.34)});
 for(const s of[-1,1]){f.b(2.35,4.65,.12,oak,s*1.35,y,zt-.15);f.b(.03,4.65,.02,blackI,s*1.35,y,zt-.08);f.b(2.35,.05,.03,lsT,s*1.35,y+2.68,zt-.08);far(120,()=>{f.b(.13,.42,.13,globe,s*1.35,y+3.15,zt+.02);f.b(.19,.06,.19,bz,s*1.35,y+3.57,zt+.02);f.b(.19,.05,.19,bz,s*1.35,y+3.1,zt+.02)});scroll(f,2.3,4.6,s*1.35,y+2.33,zt-.055)}
 f.b(.42,4.65,.4,lsT,0,y,zt+.05);f.g(saint,lsT,0,y+1.55,zt+.36,[2,2.3,2]);f.g(octG,lsT,0,y+1.35,zt+.3,[.25,.35,.2]);f.g(octG,lsT,0,y+4.1,zt+.22,[.3,.45,.3]);for(const s of[-1,1])f.wedge(.3,-.5,.35,lsT,s*.32,y+4.65,zt);
 // steps up from the pavement, with a rail down the middle
 for(let i=0;i<9;i++)f.b(12.2-(i>6?1.6:0),.2,.36*(9-i)+.4,greyT,0,-2.38+.187*i,3.05+.18*(9-i));f.b(10.3,.5,3.4,greyT,0,FL-.52,1.5);for(const d of[3.6,6.2])f.b(.06,1,.06,iron,0,d<4?FL-.1:-2.2,d)};
// ---- tower base, up to the arcaded railing at the ridge of the nave
const base=()=>{const T=43.5;box(21.6,T+8,21.6,ls,X,-8,Z);
 for(let a=0;a<4;a++){const ry=W+a*E,f=F(X,Z,ry),z0=11.6;const west=a===0,east=a===2;f.b(22.8,.5,1,lsT,0,T-.5,z0-.3);openRail(f,23.6,1.5,lsT,0,T,z0+.45,.85);
  // corner buttresses, ending in arcaded turrets below the railing
  if(west||east)for(const s of[-1,1]){const x=s*9.7;setoff(f,4.5,x,z0,[[-8,8,3.4],[8,17.5,2.9],[17.5,27,2.4],[27,33.6,1.9]]);f.g(octG,ls,x,35.6,z0-.3,[2.5,4.6,2.5]);f.g(octG,lsT,x,38,z0-.3,[2.75,.5,2.75]);f.g(octG,lsD,x,38.5,z0-.3,[2.2,.6,2.2]);far(320,()=>{for(let i=-2;i<=2;i++){const h=F(f.p(x,0,z0-.3)[0],f.p(x,0,z0-.3)[2],ry+i*PI/4);h.b(.7,1.9,.06,lsA,0,35.2,2.34);h.hood(.7,2,'r',.18,.12,lsT,0,35.2,2.42)}for(const y of[5,14,24])f.b(.35,1.2,.05,blackI,x,y,z0+(y<8?3.42:y<17?2.92:2.42))})}
  // band of blind arches under the railing, then four windows
  for(const s of[-1,1]){f.hood(5,2.6,'r',.3,.25,lsT,s*3.3,40.1,z0+.05,0);f.b(1.4,3.6,.6,ls,s*7.4,39.6,z0)}f.b(1.3,3.6,.7,ls,0,39.6,z0);f.b(15,.35,.8,lsT,0,39.3,z0);
  const wn=(west||east)?14.9:20;if(west||east||a===3)f.wall(wn,5.2,[-4.2,-1.4,1.4,4.2].map(x=>({x,y:.4,w:1.5,h:3.8,k:'r'})),ls,0,34.1,z0+.5,.75,stained);far(320,()=>{if(west||east||a===3)for(const x of[-5.4,-2.8,0,2.8,5.4])f.col(x,34.5,z0+.55,.17,3);for(let i=0;i<18;i++)f.b(.3,.4,.45,lsT,(i-8.5)*.82,33.5,z0+.5)});
  if(west){f.wall(14.9,42,[{x:0,y:24.8,w:9.2,h:16.6,k:'r'}],ls,0,-8,z0+.4,.9);
   f.wall(9.4,17,[{x:-1.6,y:1.5,w:1.1,h:2.7,k:'p'},{x:1.6,y:1.5,w:1.1,h:2.7,k:'p'},{x:0,y:12.3,w:6,k:'c'}],ls,0,16.6,z0-.45,.35,stained);
   // the gallery of seven kings
   for(let i=0;i<7;i++){const x=(i-3)*1.16;f.b(.9,2.6,.06,lsA,x,21.8,z0-.38);f.hood(.86,2.6,'r',.16,.45,lsT,x,21.8,z0+.12,0);f.fig(x,21.9,z0-.12,2,lsT)}far(320,()=>{for(let i=0;i<8;i++)f.col((i-3.5)*1.16,21.8,z0+.05,.09,1.9)});f.b(8.8,.3,.7,lsT,0,21.5,z0-.1);f.b(8.8,.25,.6,lsT,0,24.7,z0-.1);
   rose(f,3.1,0,28.9,z0-.2,lsT);f.hood(6.2,6.2,'r',.3,.2,lsT,0,25.8,z0-.02,0);f.hood(9.2,16.6,'r',.45,.3,lsT,0,16.8,z0+.6);f.b(14.9,.4,.6,lsT,0,15.8,z0+.55);westPortal(F(-297,Z,ry))}
  if(east){f.wall(14.9,42,[{x:0,y:31.6,w:7.4,h:9,k:'r'}],ls,0,-8,z0+.4,.8);f.b(7.4,9,.2,ls,0,23.6,z0-.5);rose(f,2.8,0,27.9,z0-.05,lsT);f.hood(7.4,9,'r',.4,.25,lsT,0,23.6,z0+.6)}}
 addSolid([[-301,-413.5],[-272,-413.5],[-272,-389.5],[-301,-389.5],[-301,-395.4],[-299.4,-395.4],[-299.4,-407.6],[-301,-407.6]],-10,34);addSolid([[-296.5,-413.5],[-272,-413.5],[-272,-389.5],[-296.5,-389.5]],30,45)};
// ---- the tower proper: five stages, each a little smaller, with clasping corner piers
const tower=()=>{
 const stages=[ // y0,y1, half-width of the wall, pier centre, pier width, windows [x,y,w,h], arch kind
  {y0:43.5,y1:59.2,c:9.1,pc:9.7,pw:4.9,win:[-3.05,3.05].map(x=>[x,47,2.3,10.4]),mid:[[0,1.5,1.1]]},
  {y0:59.2,y1:80.8,c:8.8,pc:9.3,pw:4.6,win:[-4.15,-2,2,4.15].flatMap(x=>[[x,60.6,1.2,6.6],[x,68.2,1.2,10.9]]),mid:[[0,1.9,1.2]]},
  {y0:80.8,y1:89.8,c:8.4,pc:8.7,pw:4.1,win:[-3.75,0,3.75].map(x=>[x,82,1.65,6.7]),mid:[[-1.87,.9,.6],[1.87,.9,.6]]},
  {y0:89.8,y1:105,c:7.7,pc:7.7,pw:3.4,win:[-4,-1.35,1.35,4].map(x=>[x,94.6,1.45,9.2]),mid:[[-2.68,.7,.5],[2.68,.7,.5],[0,.7,.5]]}];
 box(15.4,LOOK-44,15.4,lsA,X,43.5,Z);
 stages.forEach((s,n)=>{const H=s.y1-s.y0,w=2*(s.pc-s.pw/2)+.4;
  for(let a=0;a<4;a++){const f=F(X,Z,a*E);f.wall(w,H,s.win.map(q=>({x:q[0],y:q[1]-s.y0,w:q[2],h:q[3],k:'r'})),ls,0,s.y0,s.c,.75,n===3?lsA:stained);
   for(const q of s.win){f.hood(q[2],q[3],'r',.26,.16,lsT,q[0],q[1],s.c+.12);f.hood(q[2]+.75,q[3]+.38,'r',.14,.3,lsD,q[0],q[1],s.c+.22,0);f.wedge(q[2]+.7,.5,.45,lsT,q[0],q[1]-.5,s.c);far(420,()=>{for(const d of[-1,1])f.col(q[0]+d*(q[2]/2+.17),q[1],s.c+.12,.13,q[3]-q[2]*.5);if(n<3){f.b(.07,q[3]*.94,.08,blackI,q[0],q[1],s.c-.68);for(let y=2;y<q[3]-1;y+=2)f.b(q[2],.12,.1,blackI,q[0],q[1]+y,s.c-.68)}else for(let y=.6;y<q[3]-.8;y+=.62)f.b(q[2],.09,.4,verd,q[0],q[1]+y,s.c-.5,{rx:.6})})}
   for(const[x,ww,d]of s.mid){f.b(ww,H-(n===1?5:1.6),d+.4,ls,x,s.y0,s.c+d/2-.2);f.wedge(ww,1.3,d,lsT,x,s.y1-(n===1?5:1.6),s.c)}
   f.b(w,.36,.7,lsT,0,s.y1-.3,s.c+.1);far(420,()=>{const k=Math.floor(w/1.05);for(let i=0;i<k;i++)f.b(.3,.55,.42,lsT,(i-(k-1)/2)*1.05,s.y1-.85,s.c+.18)});
   if(n===2)f.b(w+.2,.3,.5,lsT,0,s.y0+.7,s.c+.05);
   if(n===3){ // gabled aedicule in front of the belfry, blind arches at its foot
    f.cut([[-2.7,0],[2.7,0],[0,10.6]],[{x:0,y:5,w:.85,h:2.3,k:'r'}],.5,lsT,0,89.8,s.c+1.15);f.b(3.6,4.4,.8,ls,0,89.8,s.c+.45);f.b(.85,2.2,.1,blackI,0,94.8,s.c+.6);for(const r of[1.5,2.3,3.1])f.hood(r,r*.5+1.1,'r',.24,.18,r>2&&r<3?lsD:lsT,0,90.1,s.c+1.2+r*.05,0);f.b(1.4,1.3,.1,lsA,0,90,s.c+1.18);f.g(octG,lsT,0,100.6,s.c+.9,[.16,.9,.16]);f.b(.7,.18,.18,lsT,0,100.6,s.c+.9);far(420,()=>{for(let i=0;i<6;i++)if(i!==2&&i!==3)f.hood(.8,2.4,'r',.18,.2,lsT,(i-2.5)*1.65,91,s.c+.15)})}}
  // the four piers: a shaft with a set-off part way up, gablets and a pyramidal cap
  for(const a of[-1,1])for(const b of[-1,1]){const x=X+a*s.pc,z=Z+b*s.pc,f=F(x,z,0),pw=s.pw,my=s.y0+H*(n===1?.62:n===0?.7:.6),top=n===3?s.y1-5.5:s.y1;
   f.b(pw,my-s.y0,pw,ls,0,s.y0,0);f.frus(.88,1.4,.88,lsT,0,my,0);f.g(new THREE.BoxGeometry(1,1,1),ls,0,(my+top)/2,0,[pw*.88,top-my,pw*.88]);f.frus(pw,1.3,.88,lsT,0,my,0);f.b(pw+.2,.3,pw+.2,lsT,0,s.y0+.05,0);
   const nx=stages[n+1];if(nx){const d=.24;f.frus(pw*.98,1.5,.8,lsT,-a*d,top,-b*d)}else{f.frus(pw*.9,2.4,.35,lsT,0,top,0);f.pin(.8,4,lsT,a*.9,top,b*.9)}
   for(const[ry,on]of[[a>0?E:W,1],[b>0?0:PI,1]]){const h=F(x,z,ry),q=pw*.44;h.gable(pw*.8,2.6,.5,lsT,0,top-2.2,q+.32);far(420,()=>{h.b(.42,1.7,.06,blackI,0,s.y0+H*.33,pw/2+.02);if(n===2||n===3){h.hood(.95,4.2,'r',.22,.2,lsT,0,s.y0+1.6,pw/2+.14);h.b(.95,3.8,.06,blackI,0,s.y0+1.6,pw/2+.02);for(const v of[-.7,.7])h.col(v,s.y0+1.6,pw/2+.12,.12,3.4)}h.pin(.4,1.8,lsT,0,top+.4,q+.1)})}
   // canopied statue on the outer angle, and a crouching gargoyle above
   if(n===0||n===1)far(420,()=>{const h=F(x,z,Math.atan2(a,b)),r=pw*.7;for(const v of[-.5,.5])h.col(v,s.y0+2,r+.45,.12,3.6);h.b(1.5,.5,1.1,lsT,0,s.y0+1.6,r+.1);h.fig(0,s.y0+2.1,r+.2,2.6);h.pin(1.3,4.4,lsT,0,s.y0+5.6,r)});
   if(n<3)far(320,()=>{const h=F(x,z,Math.atan2(a,b));h.b(.3,.35,1.3,lsD,0,s.y1-.5,pw*.62+.2,{rx:.15})})}});
 // ---- crown: an octagon of five small arches a side, corner turrets, openwork parapet with gables
 const c=7.75,y0=105,yP=LOOK;box(14.8,yP-.05-y0,14.8,lsA,X,y0,Z);{const q=[[-c,-5],[-5,-c],[5,-c],[c,-5],[c,5],[5,c],[-5,c],[-c,5]].map(p=>[p[0],-p[1]]);const g=ext(q,[],.3);g.rotateX(-PI/2);add(g,lsD,X,yP,Z)}
 for(let a=0;a<4;a++){const f=F(X,Z,a*E);f.wall(10.4,7.6,[-3.7,-1.85,0,1.85,3.7].map(x=>({x,y:1,w:1,h:4.6,k:'r'})),ls,0,y0,c,.6,lsA);far(420,()=>{for(const x of[-4.6,-2.78,-.93,.93,2.78,4.6])f.col(x,y0+1,c+.1,.14,4);for(const x of[-3.7,-1.85,0,1.85,3.7])f.hood(1,4.6,'r',.22,.18,lsT,x,y0+1,c+.14,0)});
  f.b(10.5,.35,.6,lsT,0,yP-.7,c);const pr=(k,x)=>f.wall(4.2,1.75,[-1.6,-.8,0,.8,1.6].map(v=>({x:v,y:.35,w:.48,h:1.05,k:'r'})),lsT,x,yP-.05,c,.35,null,1);pr(0,-2.95);pr(0,2.95);f.b(10.3,.2,.6,lsT,0,yP+1.65,c-.18);
  f.cut([[-1.35,-2.6],[1.35,-2.6],[1.35,.4],[0,5],[-1.35,.4]],[{x:0,y:-1.7,w:.7,h:1.5,k:'r'}],.4,lsT,0,yP,c+.35);f.b(.7,1.4,.05,blackI,0,yP-1.7,c+.05);for(const x of[-2.9,2.9])f.pin(.5,3.2,lsT,x,yP+1.2,c-.1);far(420,()=>f.pin(.3,1.8,lsT,0,yP+4.6,c+.1));
  const p=(x,z)=>{const q=f.p(x,0,z);return[q[0],q[2]]};addSolid([p(-5.6,c-.42),p(5.6,c-.42),p(5.6,c+.3),p(-5.6,c+.3)],yP-6,yP+1.7);
  // corner turret
  const h=F(X,Z,a*E+PI/4),r=9.35;h.g(octG,ls,0,107.5,r,[1.75,17,1.75]);h.b(3.4,yP-y0+1.6,.9,ls,0,y0-1,r-1.25);h.g(octG,lsT,0,116,r,[1.95,.4,1.95]);for(const y of[101,109.6])h.g(octG,lsT,0,y,r,[1.95,.35,1.95]);const q=h.p(0,0,r);for(let i=0;i<8;i++){const t=F(q[0],q[2],i*PI/4);far(420,()=>{t.b(.62,2.6,.06,blackI,0,112.2,1.6);t.hood(.62,2.7,'r',.17,.16,lsT,0,112.2,1.74);t.b(.62,4,.06,lsA,0,103.6,1.6);t.hood(.62,4.2,'r',.17,.16,lsT,0,103.6,1.74)});if(i%2){t.gable(1,1.6,.3,lsT,0,116.2,1.7);t.pin(.34,2.5,lsT,0,116.2,1.45)}}
  add(new THREE.ConeGeometry(1.35,a===0?6.2:5.2,8),lsT,q[0],116.2+(a===0?3.1:2.6),q[2]);far(420,()=>{h.g(octG,lsT,0,116.2+(a===0?5.9:4.9),r,[.32,.3,.32]);h.g(octG,lsT,0,116.2+(a===0?6.4:5.4),r,[.12,.8,.12])});
  addSolid([[q[0]-1.45,q[2]-1.45],[q[0]+1.45,q[2]-1.45],[q[0]+1.45,q[2]+1.45],[q[0]-1.45,q[2]+1.45]],100,yP+4)}
 // the low lead cone in the middle of the lookout, a walk round it, and the aerial
 add(new THREE.ConeGeometry(5,2,24),lsT,X,yP+.4+1,Z);add(new THREE.CylinderGeometry(5.1,5.1,.42,24),ls,X,yP+.2,Z);far(420,()=>{for(let i=0;i<24;i++){const h=F(X,Z,i*PI/12);h.b(.12,.04,5.34,ls,0,yP+1.4,2.5,{rx:Math.atan2(2,5)})}});f0(X,Z,yP);addSolid(Array.from({length:8},(_,i)=>[X+5*Math.cos(i*PI/4),Z+5*Math.sin(i*PI/4)]),yP-1,yP+2.6);
 addSolid([[X-8.6,Z-8.6],[X+8.6,Z-8.6],[X+8.6,Z+8.6],[X-8.6,Z+8.6]],40,yP-.4)};
const f0=(x,z,y)=>{const f=F(x,z);f.g(cylG,blackI,0,y+6.2,0,[.05,8,.05]);far(300,()=>{for(const h of[5.5,7.6,9])f.b(.9,.05,.05,blackI,0,y+h,0)})};
// ---- the eight-sided stair turret between the tower and the chapel: plain stages, then tall paired lancets under a pierced green railing
const stair=()=>{const x=-296.4,z=-387,R=2.6,A=8;const st=(r,y0,y1,m=ls)=>add(octG,m,x,(y0+y1)/2,z,{s:[r,y1-y0,r]});st(R+.05,5,6.2);st(R+.28,6.2,6.6,lsT);st(R,6.6,15.8);st(R+.16,15.8,16.15,lsT);st(R-.3,16.1,22.6);st(R+.05,22.4,22.9,lsT);st(R+.3,22.9,23.4,lsT);
 for(let i=0;i<A;i++){const f=F(x,z,i*PI/4),d=Math.cos(PI/8),s=2*Math.sin(PI/8);if(Math.sin(i*PI/4)>.1)continue;
  f.b(.62,4.4,.06,lsA,0,16.9,(R-.3)*d+.02);f.b(.5,4.1,.06,stained,0,16.9,(R-.3)*d+.04);f.hood(.62,4.5,'r',.2,.2,lsT,0,16.9,(R-.3)*d+.16);far(300,()=>{for(const v of[-1,1])f.col(v*.86,16.3,(R-.3)*d+.08,.11,5.6);for(let k=-1;k<2;k++)f.b(.24,.4,.3,lsT,k*.62,22.1,(R-.1)*d);f.b(.4,1.3,.05,blackI,0,12.4,R*d+.02);f.hood(.4,1.4,'r',.14,.1,lsT,0,12.4,R*d+.08)});
  if(i%2===0){f.b(.7,3,.05,stained,0,8,R*d+.02);f.hood(.7,3.1,'p',.16,.12,lsT,0,8,R*d+.1)}openRail(f,(R+.2)*s,1.15,verd,0,23.4,(R+.2)*d,.5)}
 addSolid(Array.from({length:8},(_,i)=>[x+(R+.3)*Math.cos((i+.5)*PI/4),z+(R+.3)*Math.sin((i+.5)*PI/4)]),5,24)};
// ---- south of the tower: the gabled cross-wall, Christ Chapel and its door on the Drive
const chapel=()=>{
 {const f=F(-284.7,-385,0);f.b(18.6,46.2,4.8,ls,0,-8,-2.4);f.gable(14,5,4.9,ls,0,38.2,0);f.gable(14.8,5.5,.4,lsT,0,38.1,.15);f.b(19,.5,5.2,lsT,0,37.8,-2.4);for(const x of[-2.6,0,2.6]){f.b(1.7,4.8,.08,blackI,x,31,.03);for(let i=0;i<2;i++)f.hood(1.7+i*.5,4.9+i*.25,'p',.26,.2,lsT,x,31,.12+i*.12)}for(const s of[-1,1]){f.b(2.2,44,2,ls,s*8.6,-8,.8);f.pyr(2.3,3,lsT,s*8.6,36,.8)}f.g(cylG,blackI,0,40.2,.14,[.55,.2,.55],{rx:PI/2})}
 // chapel body with a terne gable roof
 box(13.6,32.6,12.6,ls,-284.8,-8,-380);{const r=F(-284.8,-373.7,0);r.gable(14.2,4.6,12.6,terne,0,22,0);r.b(14,.5,.5,lsT,0,24,-6.3);r.b(14.2,.4,12.9,lsT,0,21.8,-6.2)}
 for(const s of[-1,1]){const f=F(-284.8+s*6.8,-380,s*E);for(const z of[-3.6,0,3.6]){f.b(1.7,6.6,.06,stained,z,11.2,.03);f.hood(1.7,6.8,'p',.28,.2,lsT,z,11.2,.15)}for(const z of[-5.6,-1.8,1.8,5.6]){f.b(1,28,1.1,ls,z,-8,.5);f.wedge(1,1.4,1.1,lsT,z,20,.05)}}
 box(5.9,15.4,12.4,ls,-294,-8,-379.6);box(6.2,.4,12.7,lsT,-294,7.2,-379.6);box(9.8,20.2,6.2,ls,-272.6,-8,-386.7);box(10,.4,6.4,lsT,-272.6,12,-386.7);box(11.3,13.6,12.4,ls,-270.8,-8,-379.8);box(11.5,.35,12.6,lsT,-270.8,5.4,-379.8);
 addSolid([[-297.1,-390],[-265,-390],[-265,-373.4],[-297.1,-373.4]],-10,8);
 // two doors: the carved one against the tower, under the stair turret, and a plainer deep arch south of it
 const door=(f,w,fine)=>{const y=-1.2;f.wall(w,9.6,[{x:0,y:2.6,w:4.6,h:6.6,k:'r'}],ls,0,y-2.6,.7,.7);for(let i=0;i<(fine?2:3);i++)f.hood(3.2+i*.7,5.7+i*.42,'r',.32,.3,i%2?lsT:lsD,0,y,.25+i*.2);f.cut([[-1.6,3.55],[1.6,3.55],...Array.from({length:9},(_,i)=>[1.6*Math.cos(i/8*PI),4+1.6*Math.sin(i/8*PI)])],[],.1,lsT,0,y,.12);f.b(2.7,3.5,.1,oak,0,y,.06);f.b(.03,3.5,.02,blackI,0,y,.12);if(fine)scroll(f,2.6,3.45,0,y+1.75,.13);
  far(150,()=>{for(const s of[-1,1])for(const d of[1.72,2.12])f.col(s*d,y,.35+(d-1.7)*.4,.15,3.7);if(!fine)return;
   // the Virgin enthroned between standing and kneeling figures, eight saints on the lintel, the zodiac round the arch
   for(let i=0;i<8;i++)f.fig((i-3.5)*.36,y+3.62,.16,.72);f.b(3,.06,.12,lsT,0,y+4.36,.16);f.g(saint,lsT,0,y+4.4,.2,[1.15,.95,1.15]);for(const s of[-1,1]){f.fig(s*.5,y+4.4,.16,.85);f.fig(s*.95,y+4.4,.16,.6)}
   for(let i=0;i<11;i++){const t=PI*(i+.5)/11;f.fig(1.95*Math.cos(t),y+4.05+1.95*Math.sin(t)-.18,.42,.42,lsT,{rz:(t-PI/2)*.8})}});
  for(let i=0;i<6;i++)f.b(4.6,.2+(i?0:.5),.34*(6-i)+.5,step,0,y-1.2+.2*i-(i?0:.5),.9+.17*(6-i))};
 door(F(-297,-380.2,W),7,0);{const f=F(-297,-380.2,W);for(const s of[-1,1]){setoff(f,1.3,s*4,.2,[[-8,3,1.7],[3,6.6,1.3]]);f.gable(1.4,1.8,1.6,lsT,s*4,6.7,1.2)}}
 {const f=F(-298.5,-386.95,W);door(f,5.1,1);f.b(5.1,13.8,2.5,ls,0,-8,-1.25);f.b(5.2,.3,3.4,lsT,0,5.6,-.75);openRail(f,5,1.15,lsT,0,5.9,.75,.55);f.b(5,1.1,.1,lsD,0,5.9,.4)}
 addSolid([[-299.3,-389.6],[-296,-389.6],[-296,-384.4],[-299.3,-384.4]],-10,7)};
// ---- the cloister passage to Claremont Avenue, with the little turreted gatehouse
const cloister=()=>{const g=-2.75;
 box(12.6,13,14.3,ls,-263.6,-8,-398.05);box(12.8,.4,14.5,lsT,-263.6,4.8,-398.05);{const f=F(-263.6,-405.2,PI);f.gable(12.4,2.6,6,slate,0,5.2,0)}
 box(12.4,9.2,4.6,ls,-251.4,-8,-394.1);prism([[-2.6,0],[2.6,0],[0,1.5]],20,clay,-256.4,1.4,-393.9,{ry:E});
 {const f=F(-256.8,-390.8,0);for(let i=0;i<4;i++){const x=(i-1.5)*4.1+2.1;f.wall(4.1,5.2,[{x:0,y:.7,w:3.1,h:4,k:'p'}],ls,x,g-1,0,.6);f.wall(3.2,4.4,[{x:-1,y:.8,w:.62,h:1.9,k:'r'},{x:0,y:.8,w:.62,h:1.9,k:'r'},{x:1,y:.8,w:.62,h:1.9,k:'r'},{x:0,y:3.35,w:.95,k:'c'}],ls,x,g-.4,-.55,.25,stained);f.hood(3.1,4,'p',.22,.16,lsT,x,g-.3,.12);far(120,()=>{for(const v of[-1.6,1.6])f.col(x+v,g-.3,.1,.1,2.4);f.b(.22,.3,1,lsT,x+2.05,1,.4)})}
  f.b(16.6,.25,.4,lsT,2.1,1.4,-.05);openRail(f,16.4,1.05,lsT,2.1,1.6,0,.5)}
 // gatehouse
 box(5.7,13.6,5.8,ls,-242.35,-8,-393.7);far(160,()=>{for(const[x,z]of[[-245.1,-391],[-239.7,-391],[-239.7,-396.4]])for(let i=0;i<8;i++){const t=F(x,z,i*PI/4);for(const y of[4.75,6]){t.b(.3,.75,.04,blackI,0,y,.66);t.hood(.3,.8,'r',.08,.08,lsT,0,y,.73)}}});const S=F(-242.35,-390.8,0),N=F(-239.5,-393.7,E);
 for(const[f,w]of[[S,5.7],[N,5.8]]){f.b(w,.3,.35,lsT,0,1.9,.1);f.b(w,.35,.4,lsT,0,5.4,.05);for(const x of[-1.05,0,1.05]){f.b(.72,1.9,.06,blackI,x,2.6,.03);f.hood(.72,2.2,'r',.18,.16,lsT,x,2.6,.14)}}
 S.b(1.5,3,.08,oak,-.4,g,.04);S.hood(1.5,3.6,'p',.26,.2,lsT,-.4,g,.18);
 for(const[x,z]of[[-245.1,-391],[-239.7,-391],[-239.7,-396.4]]){add(octG,ls,x,.7,z,{s:[.72,12.6,.72]});add(octG,lsT,x,-2.7,z,{s:[.84,1.5,.84]});add(octG,lsT,x,7,z,{s:[.86,.3,.86]});add(octG,lsT,x,4.4,z,{s:[.82,.2,.82]})}
 N.wall(5,5,[{x:0,y:.6,w:3.3,h:4.1,k:'p'}],ls,0,g-.6,.5,.5);for(let i=0;i<3;i++)N.hood(2.5+i*.36,3.5+i*.26,'p',.2,.22,i%2?lsD:lsT,0,g+.3,.12+i*.17);N.b(2.4,2.5,.1,oak,0,g+.3,.05);N.b(.06,2.5,.05,lsT,0,g+.3,.12);for(let i=0;i<2;i++)N.b(4,.92,1.1-i*.4,step,0,g-.8+i*.17,1.1-i*.2);far(120,()=>{for(let i=-3;i<=3;i++)if(i)N.b(.025,2.5,.02,blackI,i*.32,g+.3,.11);for(const y of[.75,1.9])for(const s of[-1,1])N.b(1,.07,.03,blackI,s*.62,g+y,.12)});
 far(140,()=>{for(const x of[-1,0,1]){N.fig(x,2.35,.22,1.5,lsT);N.hood(.72,1.9,'p',.12,.3,lsT,x,2.3,.36)}
  for(const s of[-1,1]){N.b(.75,1.15,.08,verd,s*2.15,g+1,.54);N.b(.6,.85,.03,blackI,s*2.15,g+1.08,.59)}lines(['The Riverside Church'],1.3,.16,...N.p(2.15,g+2.05,.6),E,120,{color:'#d9cfae',shade:'#0000'})});
 addSolid([[-269.9,-405.2],[-257.4,-405.2],[-257.4,-396.6],[-239.4,-396.6],[-239.4,-390.8],[-269.9,-390.8]],-9,6.5);
 // the garden court inside its railing, with old shrubs against the arches
 const B=[];far(220,()=>fence([[-239.9,-390.2],[-239.9,-370.2]],{h:1.6,gap:.16,base:.5,kerb:schist}));for(const[x,z,r]of[[-259,-388.4,1.2],[-250.6,-388.7,1],[-246.4,-388.5,.9],[-243.6,-386,1.3],[-243,-374,1.2],[-259.6,-372.4,1.4],[-258.8,-380,1.1]]){const y=terrain(x,z);add(SHR,hedgeM,x,y+r*.55,z,{s:[r*1.1,r*.8,r]});B.push([x,y+r*.6,z,r*1.2,r*.9,r*1.1,190])}bushes(B,'#3d5526')};
const SHR=(()=>{const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.14*Math.sin(v.x*7+1)*Math.sin(v.y*6)*Math.sin(v.z*7+2)*2+.06*Math.sin(v.x*17)*Math.sin(v.z*15+v.y*13);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}g.computeVertexNormals();return g})();
// ---- McGiffert Hall: L-shaped seminary dormitory in schist with limestone trim and steep standing-seam roofs with dormers
const mcgiffert=()=>{const S=[],GL=[],MU=[];
 const B=[[-252.4,-424.6,-239,-399.6,14.5,11.2],[-252.4,-436.2,-239,-424.6,26.6,20.4],[-252.3,-451.6,-239,-436.2,17.7,14.4],[-269.2,-464.8,-239,-451.6,17.7,14.4]];
 for(const[x0,z0,x1,z1,t,ev]of B){solid(x0,x1,z0,z1,-10,ev);box(x1-x0,ev+9,z1-z0,schist,(x0+x1)/2,-9,(z0+z1)/2);
  // paired casements in limestone frames
  for(const[f,L]of[[F(x1,(z0+z1)/2,E),z1-z0],[F(x0,(z0+z1)/2,W),z1-z0],...(z0<-460?[[F((x0+x1)/2,z0,PI),x1-x0]]:[]),...(z0<-460?[[F((x0+x1)/2,z1,0),x1-x0]]:[])]){const n=Math.round(L/3.3);for(let j=0;j<Math.floor((ev+2.8)/3.35);j++)for(let i=0;i<n;i++){const u=(i+.5)*L/n-L/2,y=-2.2+j*3.35;if(x1===-239&&f.ry===E&&z0===-436.2&&j===0&&Math.abs(u)<1.5)continue;const q=f.p(u,y+.95,.06);S.push([...q,f.ry]);for(const d of[-.4,.4]){const g=f.p(u+d,y+.95,.1);GL.push([...g,f.ry]);MU.push([...f.p(u+d,y+1.1,.15),f.ry])}}}
  box(x1-x0+.35,.32,z1-z0+.35,lsT,(x0+x1)/2,ev-.1,(z0+z1)/2);box(x1-x0+.2,4.7,z1-z0+.2,lsT,(x0+x1)/2,-7.1,(z0+z1)/2);
  // mansard on the street sides, flat behind
  const h=t-ev,d=ev>18?6.4:2.9;const E1=F(x1,(z0+z1)/2,E);if(ev>18){const g=F(x1,(z0+z1)/2,E);const L=z1-z0;add(ext([[-L/2,0],[L/2,0],[0,h]],[],x1-x0),slate,...g.p(0,ev,0),{ry:E});add(ext([[-L/2-.2,-.1],[-L/2+.6,-.1],[0,h-.5],[L/2-.6,-.1],[L/2+.2,-.1],[0,h+.5]],[],.5),lsT,...g.p(0,ev,.15),{ry:E})}
  else{box(x1-x0-d*1.02,h,z1-z0-d*1.02,slate,(x0+x1)/2-d*.0,ev,(z0+z1)/2);const L=z1-z0;E1.g(new THREE.BoxGeometry(1,1,1),slate,0,ev+.01,-d/2-1,[L,.02,.02]);E1.wedge(L,h,d*.55,slate,0,ev,-d*.55);F(x0,(z0+z1)/2,W).wedge(L,h,d*.55,slate,0,ev,-d*.55);if(z0<-460)F((x0+x1)/2,z0,PI).wedge(x1-x0,h,d*.55,slate,0,ev,-d*.55);
   far(260,()=>{const dm=(f,L)=>{const n=Math.max(2,Math.round(L/4.4));for(let i=0;i<n;i++){const x=(i+.5)*L/n-L/2;f.b(1.7,2,1.7,slate,x,ev+.3,-1);f.b(1.15,1.35,.08,blackI,x,ev+.65,-.12);f.b(.07,1.35,.1,lsT,x,ev+.65,-.1);f.gable(2,.9,1.9,slate,x,ev+2.3,0)}};dm(E1,L);if(z0<-460)dm(F((x0+x1)/2,z0,PI),x1-x0)})}}
 inst(new THREE.BoxGeometry(1.95,2.3,.16),lsT,S);{const pane=new THREE.PlaneGeometry(.68,1.85).translate(0,0,.06),lit=i=>(i>>1)*7919%11<5;inst(pane,glass,GL.filter((_,i)=>lit(i)));inst(pane,dark,GL.filter((_,i)=>!lit(i)))}far(160,()=>inst(new THREE.PlaneGeometry(.68,.05).translate(0,0,.03),blackI,MU));
 // chimney stacks, corner quoins, the Tudor-arched door on Claremont
 for(const[x,z,y]of[[-247,-437,20.5],[-251,-456,17.6],[-262,-459,17.6]]){box(1.3,4,2.4,lsD,x,y-1,z);for(const d of[-.6,.6])box(.6,1,.6,lsT,x,y+3,z+d)}
 far(260,()=>{for(const[x,z,h,b=-3.4]of[[-239,-399.6,11],[-239,-424.6,20,11.8],[-239,-436.2,20,15],[-239,-464.8,14],[-269.2,-464.8,14]])for(let y=b;y<h;y+=.9){const k=Math.round(y/.9)%2,a=k?1.1:.7,c=k?.7:1.1;box(a,.44,c,lsT,x+(x>-250?.05-a/2:a/2-.05),y,z+(z<-460||z===-436.2?c/2-.05:.05-c/2))}});
 const D=F(-239,-430.4,E);D.wall(4.6,4.8,[{x:0,y:.6,w:2.4,h:3.5,k:'p'}],lsT,0,-3.7,.35,.35);{const q=D.p(0,0,.9),g0=terrain(q[0],q[2]);D.b(2.3,3.9,.1,oak,0,-4,.12);D.b(3.2,1.2,1.2,step,0,g0-1.06,.8);scroll(D,2.2,3,0,-1.55,.19)}D.b(4.9,.3,.6,lsT,0,1,.2)};
export default function build(){nave(F(-298.9,-432.1,W),1);nave(F(-269.9,-432.1,E),0);box(20.4,34,42,ls,-284.5,-8,-432);chancel();base();tower();chapel();stair();cloister();mcgiffert();
 parkLamps([[-304.6,-389],[-304.6,-414]])}
