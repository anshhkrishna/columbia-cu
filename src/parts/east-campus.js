// East of Amsterdam. Survey roof lines, the bridge and the two courts measured against the 2024 ortho.
import {THREE,scene,add,box,cyl,lathe,prism,tube,bar,solid,inst,range,M4,entab,lines,rail,fence,lamps,bench,hedge,far,fblock,lime,gran,smooth,step,brick,glass,dkb,copper,bronze,iron,dark,wood,globe,alu,concrete,hedgeM,bluestone,stone,plain,groundAt,pmat,water} from '../kit.js';
import {solids} from '../city.js';
const P=Math.PI,W=-P/2,E=P/2,B=4.3,C=6.43;
const fin=stone(3,'#d9d4c7',{k:.5,bump:.2,flood:.09}),pink=stone(5,'#9c8074',{scale:.16,k:.4,bump:.3}),slate=plain('#45525c',.37,.32),zinc=plain('#989da0',.48,.52),sea=plain('#81b5b4',.24,.16),shade=plain('#94a6a6',.68),patina=stone(3,'#697774',{rough:.56,metal:.13,bump:.67,kind:'bronze',flood:.1}),clay=stone(0,'#844f3d',{scale:.42}),soil=plain('#3f3329'),leaf=stone(7,'#395124',{scale:.9,k:.9,bump:1.2});
const pane=pmat('east-glass',{params:{color:'#697881',roughness:.14,metalness:.22},body:`
 vec2 q=vec2(vWP.x+vWP.z,vWP.y);
 float a=vn(floor(q*vec2(.72,.26))*4.25);
 gAlb*=.72+.64*a+.48*vn(q*.11)+.22*sin(.18*q.y);
 gE=vec3(1.,.8,.56)*uNight*(.016+.53*smoothstep(.53,.72,a));`});
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],blk=(a,b,c,d,y,t,m)=>box(b-a,t-y,d-c,m,(a+b)/2,y,(c+d)/2),
 face=(x,z,r)=>{const p=M4(x,z,r),b=(u,y,v,w,h,d,m)=>box(w,h,d,m,...p(u,y,v),{ry:r});return{p,b,r}},
 S=(x0,x1,z0,z1,y0,y1=y0,steps=0,ax='z',o={})=>({x0,x1,z0,z1,y0,y1,steps,ax,...o});
export const drop=[[185,-30],/^Jerome Greene Hall$/,/^Casa Italiana$/,/^Faculty House$/,/^President's House$/];
export const slabs=[
 S(128,158.75,-38,-29.2,B,B,0,'z',{bridge:1}),S(158.75,162,-38,-29.2,B),
 S(162,165,-75.2,-29.2,B),S(165,168,-38.9,-29.2,B,5.58,8,'x'),S(168,172,-38.9,-29.2,5.58),
 S(154.12,158.7,-83.33,-75.2,B,C,13,'x'),S(158.7,171.2,-83.33,-75.2,C,C,0,'x',{look:1}),
 S(155,158.55,-29.2,-19.4,B,-.72,30),
 S(171.88,218.65,-75.2,-30.5,C,C,0,'x',{look:1})
];
export const level=[[290,-135,300,-65,-1.32],[290,-60,300,-35,-1.56],[290,-30,300,-5,-1.94],[290,0,300,15,-2.4],[150,-115,165,-90,.33],[130,-90,157,-27,-1.4],[155,-25,165,-15,-.72]];
export function paint(g,{R,Br,Gn,Gs,Cn}){
 R(Gn,218.65,-75.1,267,-8);R(Br,219,-16,229,-4);R(Br,225,-40,242.74,-36);R(Br,229,-69,232,-12);
 for(const [a,b] of[[-56.9,-41],[-34.6,-11]])R(Gs,232,a,242,b);
 R(Gs,258,-41.4,281,-7.8);R(Br,258,-38,276,-35);R(Br,262,-35,276,-33);R(Br,264,-33,266,-10);R(Br,276,-35,278,-10);R(Br,263,-13,278,-10);R(Br,276,-22,282,-19);
 R(Cn,290.5,-135,300,-6);R(Br,128,-84,171.9,-29.2);
 for(const x of[130.2,137.5,147.4,153.8])R(Gn,x,-84,x+.48,-29.2);
 for(const z of[-84,-77,-67,-57,-47,-37.5,-29.8])R(Gn,128,z,161.9,z+.46);
 R(Gs,138.72,-75.85,146.74,-38.12);R(Gn,165,-39,172,-29.2);R(Gn,154.12,-83.33,158.7,-75.2);R(Cn,155,-29.2,158.6,-19.4);
}
function doors(f,x,y,n=2,m=dkb){
 const {b}=f,l=n*1.02;b(x,y,.08,l+.2,2.96,.15,m);b(x,y+2.32,.17,l,.55,.08,pane);
 for(let i=0;i<n;i++){const u=x+(i-(n-1)/2)*1.02;b(u,y+.16,.18,.93,2.07,.08,glass);
 far(80,()=>{b(u,y+1,.24,.96,.08,.06,m);b(u+(i%2?-.34:.34),y+.81,.29,.04,.58,.06,alu)})}
}
// Greene Hall: a curtain wall of narrow lights between deep limestone fins.
function law(){
 const a=171.88,b=201.28,c=-73.13,d=-17.66;
 blk(a,b,c,d,-6,32.96,pane);solid(a,b,c,d,-6,33);
 blk(a-.13,b+.13,c-.13,d+.13,32.96,33.47,fin);
 for(const [x,z,r,w,n] of [[a,-45.395,W,d-c,44],[b,-45.395,E,d-c,44],[186.58,c,P,b-a,24],[186.58,d,0,b-a,24]]){
  const {p,b:q}=face(x,z,r),s=w/n;
  for(let i=0;i<=n;i++){const u=i*s-w/2;q(u,9.36,.51,.19,24.2,1.05,fin);
   if(i%5===0&&!(r===W&&Math.abs(u-11.35)<3.6))q(u,-3,-.01,.61,12.36,.85,slate)}
  for(let j=0;j<6;j++){
   const y=9.4+j*3.93;q(0,y,.035,w,.98,.08,slate);
   far(180,()=>{q(0,y+.96,.08,w,.083,.07,dkb);
    for(let i=0;i<n;i++){const k=Math.sin(i*17.53+j*24.4+r+.7);if(k>.49)q((i+.5)*s-w/2,y+3.9-(k-.48)*4.8,.045,s-.19,(k-.48)*4.8,.05,shade)}
   })
  }
 }
 // Projecting reading room on 116th, mechanical enclosure and return air grilles
 blk(179.05,194,-17.68,-13.85,22.05,26.67,concrete);blk(179.46,193.6,-13.88,-13.8,23,25.85,pane);
 for(const x of range(179.55,193.55,8))box(.085,2.85,.12,dkb,x,23,-13.78);
 rail(179.2,-14.05,193.9,-14.05,26.67,{open:1});
 blk(172.25,200.9,-72.7,-18,33.47,33.53,concrete);blk(178.8,194.2,-67,-23.8,33.53,35.7,slate);
 for(const x of[179,194]){box(.38,3.53,43.25,concrete,x,35.7,-45.4);for(const z of range(-65,-26,14))box(.45,2.75,2.52,slate,x,35.88,z)}
 for(const z of[-66.87,-23.98])box(15.1,3.53,.38,concrete,186.5,35.7,z);
 for(const z of[-62,-55,-48,-39,-31]){box(7,1.8,5,alu,186,35.7,z);for(const x of[184,188])cyl(1.28,1.28,.15,iron,x,37.5,z,16)}
 // Library terrace and west lobby
 blk(158.75,171.88,-75.2,-38.9,-4,4.26,pink);blk(162,171.88,-75.2,-38.9,4.26,4.32,step);
 blk(158.75,171.88,-29.2,-20.46,-5,5.6,pink);solid(158.75,171.88,-29.2,-20.46,-5,5.6);
 blk(168,171.88,-75.2,-38.9,4.3,5.58,gran);solid(168,171.88,-75.2,-38.9,4,5.58);
 blk(201.28,218.65,-75.2,-30.5,-5,C,pink);solid(201.28,218.65,-75.2,-30.5,-5,C);
 blk(171.88,201.28,-75.2,c,-4,C,gran);solid(171.88,201.28,-75.2,c,-4,C);
 blk(201.28,218.65,-30.5,-23.91,-5,14.71,concrete);solid(201.28,218.65,-30.5,-23.91,-5,14.71);
 blk(201.28,218.65,-23.91,-8.22,-5,6.24,pink);solid(201.28,218.65,-23.91,-8.22,-5,6.24);
 for(const z of[-38.9,-34,-29.2]){bar([165,5.23,z],[168,6.51,z],.035,iron);for(const x of[165,168])cyl(.035,.035,.97,iron,x,x===165?B:5.58,z,8)}
 const f=face(a,-34.05,W);doors(f,0,5.58,6,alu);
 for(const z of range(-72,-39.8,15))box(.09,3.85,.24,dkb,a-.09,5.58,z);
 box(8.66,.49,10.4,dkb,167.64,10.35,-34.05);box(8.55,.1,10.25,fin,167.64,10.25,-34.05);
 for(const s of[-1,1])prism([[-5.2,0],[5.2,0],[5.2,.84],[2,.49],[0,.43],[-2,.49],[-5.2,.84]],.14,dkb,163.36+8.45*(s+1)/2,10.35,-34.05,{ry:W});
 for(const x of[164.5,167,169.5])for(const z of range(-38.1,-30,5))cyl(.1,.1,.04,globe,x,10.22,z,8);
 // Street addition. Travertine base, sea-green glass, horizontal brise soleil and lenticular skylight.
 blk(158.76,207.72,-20.46,-8.2,-6,2.47,pink);solid(158.76,207.72,-20.46,-8.2,-6,11.7);
 blk(207.72,216.1,-23.91,-12.7,6.24,11.7,sea);
 for(const [x,z,r,w,n] of [[183.24,-8.2,0,48.96,12],[158.76,-14.33,W,12.26,3],[207.72,-14.33,E,12.26,3]]){
  const {b:q}=face(x,z,r);
  q(0,2.47,-.24,w,7.84,.48,sea);q(0,10.28,-.14,w,1.42,.34,zinc);
  for(let i=0;i<=n;i++){let u=w*(i/n-.5);q(u,2.43,.11,.13,9.3,.36,alu);
   if(i<n)far(120,()=>{for(const y of[-2.25,-.62,1.01])q(u+w/n/2,y,.035,w/n,.035,.035,slate);q(u,yStreet(x),.034,.032,5.6,.035,slate)})}
  for(let j=0;j<7;j++)q(0,3.49+j*1.115,.28,w+.59,.12,.72,zinc)
 }
 function yStreet(x){return x<161?-1:-3.15}
 blk(158.76,207.72,-20.46,-8.2,11.5,11.7,zinc);
 const g=groundAt(185.5,-8).h;box(11,5.6,.32,pane,185.5,g,-8.1);doors(face(185.5,-7.92,0),0,g,6,alu);
 box(11.4,.17,2.65,slate,185.5,g+3.27,-6.8);
 lines(['JEROME L. GREENE HALL'],5,.34,173.3,.25,-8.15,0,98,{color:'#efebe4'});
 const ring=Array.from({length:32},(_,i)=>{let u=i*P/16;return[164.72+3.34*Math.cos(u),-17+6.78*Math.sin(u)]});
 for(let i=0;i<32;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%32],r=Math.atan2(z-Z,X-x),w=Math.hypot(X-x,Z-z);
  box(w+.02,8.19,.14,zinc,(x+X)/2,5.6,(z+Z)/2,{ry:r});box(.07,8.26,.18,alu,x,5.6,z,{ry:r});
  box(w+.04,.16,.25,fin,(x+X)/2,13.78,(z+Z)/2,{ry:r})
 }
 cyl(1,1,.13,sea,164.72,13.68,-17,32,{s:[3.3,1,6.75]});box(.14,.18,13.4,zinc,164.72,13.8,-17);
 for(let i=-5;i<=5;i++)box(6.65*Math.sqrt(1-i*i/36),.1,.08,zinc,164.72,13.81,-17+i*1.11);
}
export default function build(){decks();law();revson();art();sipa();casa();east();wien();houses()}

// Revson: granite edging and seat walls, clipped beds with a row of small trees, metal parapet.
export const trees=range(-73,-40.4,6).map(z=>[156.6,z,6.6,1]);
const lump=new THREE.IcosahedronGeometry(1,1);
function bed(x,z,w,d,y,h=.46){
 box(w,h,d,gran,x,y,z);box(w+.1,.095,d+.1,pink,x,y+h-.08,z);
 box(w-.34,.04,d-.34,soil,x,y+h,z);solid(x-w/2,x+w/2,z-d/2,z+d/2,y-.3,y+h+.23);
 const L=[];for(let i=0;i<Math.floor(w*d*1.3);i++){
  const a=(i*.618034%1-.5)*(w-1),b=(i*.27951%1-.5)*(d-1),v=.45+.12*Math.sin(i*65.1);
  L.push([x+a,y+h+.16,z+b,i,.59,v,.57])
 }if(L.length)far(180,()=>inst(lump,hedgeM,L))
}
function flight(x0,z0,x1,z1,y,t){
 const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/1.7);
 for(let i=0;i<=n;i++)cyl(.035,.035,1,iron,x0+(x1-x0)*i/n,y+(t-y)*i/n,z0+(z1-z0)*i/n,7);
 for(const h of[.48,1])bar([x0,y+h,z0],[x1,t+h,z1],.031,iron)
}
function revson(){
 for(const z of[-83.83,-29.36]){
  const end=z<-40?154.12:154.92;
  box(end-128,.23,.38,gran,(128+end)/2,B,z);rail(128.18,z,end,z,B+.22,{h:.93});
  box(end-128,.09,.1,zinc,(128+end)/2,B+1.17,z);
  box(end-128,.36,.22,concrete,(128+end)/2,B-.52,z);
  far(85,()=>{for(const h of[.37,1.02])box(end-128,.036,.046,iron,(128+end)/2,B+h,z)})}
 for(const x of[155.13,158.43])flight(x,-29.2,x,-19.4,B,-.72);
 for(const z of[-83.15,-79.5,-75.39])flight(154.12,z,158.7,z,B,C);
 for(const x of[138.48,146.98]){box(.49,.27,38.65,step,x,B,-57);box(.56,.085,38.65,pink,x,B+.27,-57)}
 for(const z of[-76.12,-37.88]){box(8.08,.27,.49,step,142.73,B,z);box(8.08,.085,.54,pink,142.73,B+.27,z)}
 bed(156.6,-56.7,4.6,36.7,B);
 for(const z of range(-73,-40.6,6)){
  bench(153.94,z,W,{len:2.86});bench(131.47,z,E);
  far(90,()=>{box(1.24,.08,.68,wood,132.69,B+.75,z);cyl(.06,.09,.75,iron,132.69,B,z,8);bench(133.6,z,W,{len:1.45})})
 }
 for(const x of[138.4,144.1])bench(x,-31.08,P);
 for(const [x,z] of [[160,-39],[161,-39],[162,-39],[152.5,-30],[153.35,-30],[151.65,-30],[151.2,-83],[152.1,-83]]){
  cyl(.34,.3,.86,iron,x,B,z,16);cyl(.36,.34,.08,dkb,x,B+.85,z,16);cyl(.28,.28,.02,dark,x,B+.93,z,16)
 }
 // Stone supports and soffit down at Amsterdam Avenue
 for(const x of[133,152.1])for(const z of range(-82.7,-30.45,8)){
  cyl(.58,.72,4.62,concrete,x,-1.4,z,12);cyl(.93,.58,.56,gran,x,2.76,z,12);solid(x-.6,x+.6,z-.6,z+.6,-2,3.3)}
 for(const x of[133,152.1])box(1.75,.46,54.8,concrete,x,2.85,-56.6);
 for(const z of range(-81,-31,13)){box(18,.18,.44,bluestone,142.5,3.12,z);for(const x of[135,150])box(.26,.065,1.25,globe,x,3.06,z)}
}
// Bronze modelling. Vary the section along each spine to draw knees, fetlocks and ridges.
function cast(p,m,rough=.055){
 return (...A)=>{
 const n=10,N=(A.length-1)*4,curve=new THREE.CatmullRomCurve3(A.map(a=>new THREE.Vector3(...a)),false,'catmullrom',.36);
 const pos=[],idx=[],V=new THREE.Vector3(),norm=new THREE.Vector3(0,0,1);
 for(let i=0;i<=N;i++){
  let j=Math.min(A.length-2,i>>2),f=i/4-j,r=A[j][3]*(1-f)+A[j+1][3]*f;
  const t=curve.getTangent(i/N),c=curve.getPoint(i/N),u=V.crossVectors(norm,t).normalize();norm.crossVectors(t,u).normalize();
  for(let k=0;k<n;k++){const a=2*P*k/n,R=r*(1+rough*Math.sin(i*5.6+k*2.7)),q=c.clone().addScaledVector(u,R*Math.cos(a)).addScaledVector(norm,R*Math.sin(a));
   pos.push(...p(q.x,q.y,q.z));if(i){let b=i*n+k,d=i*n+(k+1)%n;idx.push(b-n,d-n,b,b,d-n,d)}
  }
 }
 for(let k=1;k<n-1;k++)idx.push(0,k+1,k,N*n,N*n+k,N*n+k+1);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(g,m,0,0,0)
 }}
function art(){
 // Lipchitz, Bellerophon Taming Pegasus. The horse twists across the crouching man.
 lathe([[0,0],[.58,0],[.72,3.24],[1.35,3.43],[1.35,3.65],[0,3.65]],patina,164.8,10.84,-34.05,24);
 const p=(x,y,z)=>[164.8-z,14.49+y,-34.05+x],s=cast(p,patina);
 s([-.5,0,0,.26],[-.36,1,0,.44],[-.65,1.59,.1,.53],[-.76,2.39,.05,.48],[.26,3.18,0,.55]);
 s([.9,.1,.1,.2],[.42,.22,.1,.31],[.19,.92,.44,.37],[-.65,1.22,.2,.4]);
 s([-.6,1.72,.35,.29],[.21,1.87,.54,.29],[.72,1.8,.66,.32],[1.21,2.35,.8,.16]);
 s([-2,3.72,0,.47],[-1.21,4.14,0,.89],[-.55,4.46,0,.69],[.86,4.29,.02,.86],[1.49,3.85,0,.63],[1.45,2.67,.44,.51],[.43,2.37,1,.28]);
 for(let i=0;i<2;i++){
  const z=i?-.48:.43,h=i?.53:0;
  s([-1.07,4.4,z,.61],[-1.72,3.72+h,z,.49],[-2.27,3.68+h,z,.36],[-2.89,3.14+h,z,.26],[-3.43,3.1+h,z,.32],[-3.7,2.92+h,z,.37],[-4.15,2.58+h,z,.12]);
  s([1.26,3.94,z,.54],[1.98,2.11+h*1.84,z,.39],[2.68,2.26+h*1.84,z,.31],[3.05,1.57+h*1.84,z,.24],[3.46,1.17+h*1.84,z,.33],[4.12,.97+h*1.84,z,.09]);
  s([-1.04,4.28,z,.36],[-1.67,4.95,z,.32],[-2.32,5.29+h,z,.32],[-2.59,5.67+h,z,.04]);
  s([1.18,2.85,z+.55,.33],[.55,2.84,z+.75,.33],[.29,2.23,z+.7,.25],[.05,2.6,z+.8,.07])
 }
 for(let i=0;i<5;i++){
  const u=i*.28;
  s([.48,4.27,-.43,.54],[.65,5.37,-.31,.48],[u-.25,5.83,-.4,.3],[u*1.4-.76,6.75-.46*Math.abs(i-2),-.34,.12]);
  s([.34,3.6,.48,.37],[-.66,3.07,.75,.52],[-1-u,2.38,.6,.28],[-1.23-u,1.24,.6,.16]);
  s([1.39,2.53+u,.39,.29],[1.93,2.33+u,.44,.23],[2.28,2.58+u,.4,.07]);
  s([1.44,2.52+u,.47,.25],[1.05,2.68+u,.86,.29],[.93,2.68+u,.9,.09])
 }
 // Bakalar: hollow disc on a flared, twisting stalk.
 const x=142.55,z=-44.82;
 add(new THREE.TorusGeometry(.385,.234,14,40),patina,x,B+1.99,z,{s:[1,1,1.34]});
 add(new THREE.TorusGeometry(.61,.018,5,40),bronze,x,B+1.99,z);
 lathe([[.22,0],[.12,.17],[.096,.71],[.11,1.29],[.21,1.5]],patina,x,B,z,18);solid(x-.28,x+.28,z-.28,z+.28,B,B+2.5);
 // Moore: three rounded points, with a high saddle and a folded underside, on a cylindrical plinth
 cyl(1.15,1.15,.88,gran,149.4,B,-80.2,36);solid(148.37,150.43,-81.22,-79.18,B,B+.9);
 const G=new THREE.SphereGeometry(1,48,30),v=G.attributes.position;
 for(let i=0;i<v.count;i++){
  const X=v.getX(i),Y=v.getY(i),Z=v.getZ(i),q=X**3-3*X*Z*Z,r=.91+.4*q+.14*Math.sin(Y*4);
  v.setXYZ(i,r*X,.81*Y+.29*q+.15*Math.sin(X*3+Y*3+Z)-.09*Z,r*Z)}
 G.computeVertexNormals();G.computeBoundingBox();add(G,bronze,149.4,B+.875-G.boundingBox.min.y,-80.2,{ry:.73});
 // Verkade's two acrobats, balancing on the tapered stone pedestal
 cyl(.34,.61,1.62,gran,132.7,B,-78.6,4,{ry:P/4});box(.62,.075,.62,dkb,132.7,B+1.62,-78.6);solid(132.3,133.1,-79,-78.2,B,B+1.7);
 for(const i of[0,1]){
  const t=M4(132.7,-78.6,.68),q=(x,y,z)=>t(x,y+B+1.69+i*1.55,z),a=cast(q,patina,.135);
  a([0,.76,0,.137],[-.03,.87,0,.175],[.02,1.14,0,.122],[.04,1.42,0,.21],[.025,1.59,.036,.081],[.008,1.76,.065,.139],[0,1.87,.08,.05]);
  for(const k of[-1,1]){
   const X=k*(i?.131:.25),H=1.35+i*.34;
   a([k*.1,.86,0,.093],[k*.13,.71,0,.107],[k*.17,.46,k*.073,.065],[X,.3,0,.071],[X,.065,0,.045],[X,.04,.13,.038]);
   a([k*.07,1.42,0,.113],[k*.22,1.46,0,.08],[k*.52,H-.03,.03,.062],[k*.79,H-.18+k*.19,.035,.044],[k*.94,H-.23+k*.18,.065,.025])
  }
 }
}

// These two survey envelopes cross 118th. Keep their roofs and the original northern
// portions of their colliders, breaking out only the accessible podiums on this side.
const court=[[158.7,171.2,-83.33,-75.2],[159.9,171.2,-87.32,-83.33],[171.2,242.63,-125.05,-75.2],[227.6,242.63,-134.9,-125.05]],
 pavers=stone(4,'#885d51',{scale:.55,k:.9,bump:.55}),grass=stone(7,'#5c732e',{scale:.48,k:.9,bump:.72});
slabs.push(...court.slice(1).map(a=>S(...a,C,C,0,'z',{look:1})),
 S(190.36,208.25,-119.84,-117.1,7.11),S(190.36,208.25,-117.1,-115.55,7.11,C,4),
 S(257.32,277,-134.66,-84.31,8.04,8.04,0,'z',{look:1}));
function decks(){
 for(const s of [...solids]){
  const ia=s.y1===55.63&&s.x0>158&&s.x0<159&&s.x1>257&&s.x1<258,
   ec=s.y1===67.41&&s.x1>290&&s.x1<291&&s.x0>256&&s.x0<257;
  if(!ia&&!ec)continue;
  const r=[];
  for(let i=0;i<s.r.length;i++){
   const a=s.r[i],b=s.r[(i+1)%s.r.length];
   if(a[1]<-135)r.push(a);
   if((a[1]<-135)!==(b[1]<-135))r.push([a[0]+(b[0]-a[0])*(-135-a[1])/(b[1]-a[1]),-135])
  }
  s.r=r;
 }
 for(const [a,b,c,d] of court){blk(a,b,c,d,6.37,C,pavers);solid(a,b,c,d,-8,C)}
 solid(158.2,170.34,-135,-121.4,-8,C);solid(170.3,227.6,-135,-125.05,-8,48);
 solid(186.8,190.4,-125.2,-119,-8,52);solid(208.2,211.6,-125.2,-119,-8,52);solid(190.4,208.2,-125.2,-120.4,-8,49);
 solid(242.6,257.3,-135,-80.58,-8,21.3);solid(242.6,257.3,-80.58,-75.2,-8,8.04);solid(257.24,277,-135,-78,-8,8.04);solid(277,290.4,-135,-78,-8,61);
 solid(257.3,264,-84.31,-78,7.9,16.51);solid(269,277,-84.31,-78,7.9,16.51);
 for(const z of[-89.68,-101.3,-112.87,-124.48]){solid(257.25,262.85,z-1.6,z+1.6,7.8,16);solid(270,277,z-1.6,z+1.6,7.8,17.5)}
}
// International Affairs: deep gridded panels stepping forward between the two stair towers.
function sipa(){
 for(const [x,z,r,w,n,mid] of [[178.57,-125.08,0,16.55,10,0],[219.56,-125.04,0,16,10,0],[199.29,-120.53,0,18,12,1],[170.29,-130,W,9.96,6,0],[227.59,-130,E,9.96,6,0]]){
  const {b}=face(x,z,r),h=mid?3.46:3.4;
  b(0,C,.07,w,4,.16,pane);for(let k=0;k<=n;k++)b((k/n-.5)*w,C,.18,.093,4,.2,dkb);b(0,10.43,.41,w,2.06,.85,concrete);b(0,12.49,.09,w,h*10,.24,pane);
  for(let j=0;j<=10;j++)b(0,12.18+h*j,.44,w,j===10?(mid?2.18:1.6):.92,.91,fin);
  for(let i=0;i<=n;i++){const u=(i/n-.5)*w;b(u,11.95,.56,.38,h*10+1.98,1.14,fin);
   if(i<n)far(200,()=>{for(let j=0;j<10;j++){
    const t=(i+.5)*w/n-w/2,y=12.18+j*h;
    b(t,y+.96,.31,w/n-.39,.08,.22,dkb);
    if(Math.sin(i*7.81+j*17.2+x)>.26){const l=.8+.52*Math.cos(i*13.92+j*2.4);b(t,y+h-l,.245,w/n-.39,l,.043,shade)}
   }})
  }
  if(r&&w>7)b(2.58,12.48,.32,3.49,33.71,.31,concrete)
 }
 for(const x of[188.57,209.91]){
  box(3.37,45.4,.31,fin,x,C,-119.02);
  for(const k of[-1,1])box(.22,45.32,.32,slate,x+k*1.36,C,-118.98);
  for(let i=0;i<=11;i++)box(3.29,.034,.04,bluestone,x,C+3.8*i,-118.85);
  for(const k of[-1,1])box(.23,45.4,6.35,concrete,x+k*1.71,C,-122.25)
 }
 box(48.6,7.89,.2,slate,199.29,47.78,-126.96);
 for(const x of range(175.7,222.9,32))box(1.19,7.94,.51,concrete,x,47.78,-126.77);
 doors(face(199.29,-120.36,0),0,7.11,5,alu);
 box(17.72,.29,1.71,concrete,199.29,10.08,-119.57);
 lines(['INTERNATIONAL AFFAIRS BUILDING'],7.65,.4,199.29,10.74,-119.54,0,82);
 for(const x of[190.59,195.86,202.74,208])flight(x,-117.2,x,-115.45,7.11,C);
 for(const x of[181.55,217.1]){bed(x,-121.7,8.3,2.6,C);bench(x,-119.81)}
 lamps([[184,-117],[214,-117],[184,-94],[214,-94],[174,-81],[235,-81],[175,-111],[235,-111]]);
 // Enclosed garden with a small round fountain on axis and a second rectangular lawn
 for(const x of[189.7,208.22]){bed(x,-103.25,1.44,16.15,C,.29);hedge(x-.5,-111,x+.5,-95.62,.99,C)}
 for(const z of[-110.65,-95.92])for(const x of[193.82,204.13]){bed(x,z,6.8,1.4,C,.29);hedge(x-3.4,z-.49,x+3.4,z+.49,.99,C)}
 for(const x of[191.35,206.63])for(const z of[-106.87,-100.04])bench(x,z,x<195?E:W);
 const x=199,z=-103.21;
 cyl(2.35,2.45,.23,step,x,C,z);cyl(1.93,2.05,.36,bluestone,x,C+.22,z);cyl(1.83,1.83,.04,water,x,C+.56,z);
 lathe([[.57,0],[.52,.19],[.32,.28],[.26,.52],[.76,.68],[.76,.8],[0,.79]],bronze,x,C+.58,z,24);solid(x-1.93,x+1.93,z-1.93,z+1.93,C,C+1.4);
 blk(186.7,211.5,-88.1,-81.12,C,C+.14,gran);blk(187,211.2,-87.8,-81.42,C+.14,C+.18,grass);
 for(const z of[-89.45,-90.22])box(24,.17,.65,gran,199,C,z);
 // Schweitzer, Flight
 box(1.32,.46,.6,step,205.5,C+.17,-84.57);
 prism([[-.53,0],[-.42,.03],[.68,1.43],[.32,2.47]],.15,alu,205.5,C+.63,-84.57,{ry:.26});
 solid(204.9,206.1,-84.82,-84.31,C,C+2.9);
 // Eight tables and the grid of small trees visible east of the garden.
 for(const z of range(-108.7,-88.6,4)){
  for(const x of[221.3,228.15]){
   box(1.81,.1,.96,step,x,C+.74,z);box(.56,.74,.52,gran,x,C,z);
   for(const k of[-1,1])bench(x,z+k*.98,k>0?P:0)
  }
 }
 // Law library roof terrace on the east elevation
 for(const z of range(-67.5,-37,6)){bed(209.4,z,4.3,4.15,C);bench(212.11,z,E)}
 for(const z of[-73,-31])rail(201.8,z,218.45,z,C);
 rail(218.42,-72.9,218.42,-31,C);
 rail(218.76,-75.42,237.4,-75.42,C);
}
for(const z of range(-108.7,-88.6,4))for(const x of[217.66,224.56,231.15])trees.push([x,z,5.1,1]);
for(const z of range(-67.5,-37,6))trees.push([209.4,z,5,1]);

// Small limestone balusters and steel casements shared by Casa and the two houses on the drive.
const spindle=new THREE.LatheGeometry([[.073,0],[.073,.12],[.047,.24],[.082,.38],[.049,.55],[.048,.75],[.071,.81],[.071,.86]].map(a=>new THREE.Vector2(...a)),8);
function balcony(f,x,y,w,v=.27,m=fin){
 const {b,p,r}=f;b(x,y,v/2,w+.25,.135,v+.32,m);b(x,y+.97,v,w+.19,.12,.27,m);
 for(const k of[-1,1])b(x+k*w/2,y+.13,v,.19,.85,.25,m);
 far(140,()=>inst(spindle,m,range(x-w/2+.25,x+w/2-.25,Math.max(2,Math.round(w/.28)-1)).map(u=>p(u,y+.13,v))))
}
function sash(f,x,y,w,h,m=dkb,n=4,v=.11){
 const {b}=f;
 b(x,y,v,w,h,.1,m);b(x,y+.08,v+.065,w-.13,h-.16,.065,pane);
 b(x,y+.51*h,v+.11,w,.078,.08,m);
 far(140,()=>{for(let i=1;i<n;i++)b(x+(i/n-.5)*w,y+.06,v+.12,.034,h-.12,.032,m);
  for(let i=1;i<Math.round(h/.42);i++)b(x,y+i*h/Math.round(h/.42),v+.12,w-.12,.027,.033,m)})
}
function arch(f,x,y,r,v,m,fan=true){
 const {p,r:ry}=f,sh=new THREE.Shape();sh.absarc(0,0,r,0,P,false);
 add(new THREE.ShapeGeometry(sh,18),fan?pane:m,...p(x,y,v),{ry});
 add(new THREE.TorusGeometry(r,.068,5,24,P),m,...p(x,y,v+.045),{ry});
 if(fan)far(135,()=>{for(let i=1;i<6;i++)bar(p(x,y,v+.035),p(x+r*Math.cos(i*P/6),y+r*Math.sin(i*P/6),v+.035),.026,m,5);
  add(new THREE.TorusGeometry(r*.57,.026,4,16,P),m,...p(x,y,v+.04),{ry})})
}
function hip(a,b,c,d,y,t,l,m){
 const p=[[a,y,c],[b,y,c],[b,y,d],[a,y,d],[a+l,t,c+l],[b-l,t,c+l],[b-l,t,d-l],[a+l,t,d-l]];
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p.flat(),3));g.setIndex([0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0,4,7,6,4,6,5]);const q=g.toNonIndexed();q.computeVertexNormals();add(q,m,0,0,0)
}
// Casa Italiana, Amsterdam Avenue. Seven axes, two arcades and the five-light rooftop loggia.
function casa(){
 const a=157.9,c=-102.37,f=face(a,c,W),{b,p}=f;
 fblock(rect(a,171.1,-117.42,-87.32),-3.8,24.7,{skip:[3],L:.34,kind:3,fh:4.94,color:[.57,.53,.45],bay:3.45});
 b(0,-3.8,-.13,30.1,28.5,.26,fin);
 for(const [y,h,d,m] of [[.28,.21,.18,gran],[1.49,.14,.19,smooth],[4.38,.24,.2,smooth],[4.63,.21,.34,fin],[4.84,.15,.46,smooth],[5.88,.14,.27,fin],[11.85,.18,.28,smooth],[12.12,.19,.41,fin],[12.31,.11,.49,smooth],[21.91,.16,.25,fin]])b(0,y,d/2,30.18,h,d,m);
 for(let j=0;j<10;j++)b(0,.5+.382*j,.036,30.12,.346,.124,smooth);
 for(const s of[-1,1])for(const u of[10.3,14.56])for(let j=0;j<34;j++)b(s*u,6.04+j*.526,.109,.91,.481,.24,fin);
 entab(157.81,171.2,-117.5,-87.24,23.97,.57,fin);hip(157.25,171.76,-118,-86.74,25.68,28.64,4.67,slate);
 const mods=[],dots=[];for(const u of range(-14.93,14.93,53))mods.push(p(u,25.17,.49));for(const u of range(-14.93,14.93,134))dots.push(p(u,11.99,.284));
 far(160,()=>{inst(new THREE.BoxGeometry(.55,.23,.26),smooth,mods);inst(new THREE.BoxGeometry(.14,.16,.13),fin,dots)});
 for(const k of[-3,-2,-1,0,1,2,3]){
  const side=Math.abs(k)===3,u=k*(side?4.15:3.83);
  if(k){sash(f,u,1.63,1.44,2.39,iron,6,.18);far(90,()=>{for(let i=-4;i<=4;i++)b(u+i*.15,1.64,.34,.03,2.34,.044,zinc);
    for(let j=0;j<16;j++)b(u,1.68+.15*j,.34,1.42,.025,.04,zinc)})}
  if(!side){
   for(const [y,h,r] of [[5.98,3.96,1.02],[13.24,2.56,.91]]){
    balcony(f,u,y-1.07,k===0&&y<7?3.1:2.17,k===0&&y<7?.69:.24);
    sash(f,u,y,2*r,h,dkb,5);arch(f,u,y+h,r,.21,dkb);
    const n=Math.round(h/.47);for(let j=0;j<n;j++)for(const s of[-1,1])b(u+s*(r+.218),y+j*h/n,.16,.385,h/n-.032,.32,fin);
    for(let i=0;i<11;i++){
     const q=(i+.5)*P/11;box(.36,.32,.4,fin,...p(u+(r+.22)*Math.cos(q),y+h+(r+.22)*Math.sin(q)-.16,.15),{ry:W,rz:q})
    }
   }
  }else for(const [y,h] of[[6.16,2.98],[9.76,1.04],[13.52,2.92]]){
   b(u,y-.13,.12,1.86,h+.26,.24,smooth);sash(f,u,y,1.53,h,dkb,4,.23);b(u,y+h,.19,1.99,.17,.28,fin)}
  b(u,18.06,.09,1.69,2.66,.21,smooth);sash(f,u,18.19,1.41,2.4,dkb,4,.2);
  b(u,20.6,.22,1.91,.16,.33,fin);b(u,18,.19,1.85,.13,.3,fin);
  if(!k||side){
   prism([[-1.02,0],[1.02,0],[0,.49]],.33,fin,...p(u,20.77,.27),{ry:W});
   prism([[-.75,.07],[.75,.07],[0,.39]],.07,smooth,...p(u,20.77,.435),{ry:W});
   balcony(f,u,17.86,2.16,.79);for(const s of[-1,1])b(u+s*.89,17.45,.31,.21,.41,.69,smooth)
  }
  sash(f,u,22.36,1.31,1.39,dkb,3);
  if(k>=-2&&k<2){
   b(u+1.91,22.35,.09,1.96,1.39,.22,smooth);
   prism([[0,-.19],[.41,0],[0,.19],[-.41,0]],.08,fin,...p(u+1.91,23.09,.23),{ry:W})
  }
 }
 b(0,.32,.19,2.49,4.03,.19,dkb);
 for(const s of[-1,1]){
  b(s*1.36,.35,.33,.42,4.34,.64,fin);b(s*1.58,.35,.34,.09,4.32,.74,smooth);
  b(s*.53,.38,.32,1,2.99,.09,wood);sash(f,s*.53,1.01,.81,2.16,dkb,2,.36);
  b(s*2.04,3.49,.29,.08,.08,.48,dkb);b(s*2.04,3.37,.55,.33,.94,.34,iron);b(s*2.04,3.5,.57,.31,.64,.36,globe)
 }
 b(0,4.32,.42,3.23,.45,.71,fin);b(0,4.74,.53,3.57,.17,.94,smooth);
 lines(['CASA ITALIANA'],2.86,.37,...p(0,4.548,.8),W,134,{color:'#675c46'});
 add(new THREE.TorusGeometry(.55,.1,6,24),smooth,...p(0,11.7,.48),{ry:W,s:[1,1.36,1]});add(lump,gran,...p(0,11.7,.46),{s:[.21,.67,.48]});
 for(const s of[-1,1])bar(p(s*1.84,8.85,.3),p(s*1.84,13.24,3.58),.039,alu,8);
 b(0,.32,.62,3.55,.13,1.27,step);
 b(0,25.69,-2.79,11.28,4.79,5.58,fin);
 for(const u of[-4.14,-2.07,0,2.07,4.14]){
  sash(f,u,26.74,1.86,1.78,dkb,3);arch(f,u,28.52,.93,.21,dkb);balcony(f,u,25.74,1.94,.21);
  cyl(.137,.15,2.82,fin,...p(u-.99,25.69,.31),10)
 }
 b(0,30.39,-2.75,12,.26,6.8,copper);
 for(const s of[-1,1]){b(s*7.28,25.93,-2.7,1.66,2.59,2,copper);b(s*7.28,27.02,-1.65,1.12,1.18,.15,pane)}
}

// East Campus. Pairs of narrow bedrooms alternate with long apartment windows.
// The podium court sits above the lower plaza, with four pairs of round projecting stair bays.
const red=stone(0,'#785143',{scale:.42,flood:.05}),buff=stone(2,'#c2b29b',{scale:.46}),sill=plain('#adb1aa',.58);
slabs.push(S(237.45,242.63,-75.2,-70.52,C),S(242.63,257.35,-75.16,-70.52,C,-1.24,44,'x'));
level.push([230,-75,265,-70,-1.24]);
function east(){
 const frame=[],lights=[],bars=[],shades=[];
 function light(f,u,y,w,h,n=2,v=.19){
  const {p,r}=f;
  frame.push([...p(u,y+h/2,v),r,w+.16,h+.17,.14]);lights.push([...p(u,y+h/2,v+.09),r,w,h,.04]);
  for(let i=1;i<n;i++)bars.push([...p(u+w*(i/n-.5),y+h/2,v+.14),r,.052,h,.061]);
  if(Math.sin(73.21*u+y*5.67)>.42)shades.push([...p(u,y+h-.21,v+.12),r,w,.41,.027])
 }
 for(const [x,r] of[[277,W],[290.4,E]]){
  const f=face(x,-106.5,r),b=f.b;
  b(0,7.92,.037,56.95,53.57,.24,red);
  for(let j=0;j<18;j++){
   const y=8.94+2.9*j;
   if(j>15)b(0,y-.63,.167,52.8,2.77,.045,buff);
   for(let i=0;i<11;i++){
    const u=(i-5)*4.79,k=i%2===0?1:-1;
    if(j%2){light(f,u-.49*k,y,2.74,1.18,4,.27);light(f,u+1.54*k,y,.53,1.18,1,.27)}
    else for(const s of[-1,1])light(f,u+1.27*s,y,1.07,1.27,2,.27);
    if(j===17)b(u+2.38,y-3.61,.21,.39,5.74,.08,red)
   }
   b(0,y-.54,.17,56.89,.05,.09,pink)
  }
  b(0,61.28,.13,56.98,.28,.49,concrete);
  if(r===E){b(0,-3,.06,56.99,10.92,.22,red);for(let i=-5;i<6;i++)for(let j=0;j<2;j++)light(f,i*4.82,1.46+j*3.12,3.02,1.53,4,.26)}
 }
 const end=face(283.72,-77.95,0);end.b(0,-3,.02,13.43,64.45,.27,red);
 for(let i=0;i<20;i++)light(end,1.79,1.49+i*2.9,8.2,1.63,6,.28);
 end.b(0,61.24,.14,13.44,.32,.45,concrete);
 // Low west block with inset brick panels
 const f=face(242.59,-105.12,W),b=f.b;
 b(-2.94,C,.061,53.8,14.86,.21,buff);b(28.27,12.3,.06,3.1,9,.21,buff);
 for(let i=0;i<12;i++){
  const u=-27.51+4.36*i;
  for(const k of[-1,1])for(let j=0;j<4;j++)light(f,u+.84*k,7.94+j*3.31,1.13,1.57,2,.26);
  if(i%2)b(u+2.22,10.54,.188,1.42,6.21,.051,red)
 }
 for(const h of[7.24,10.33,17.1,20.83])b(-2.94,h,.21,53.8,.12,.105,clay);
 b(26.91,11.74,.24,5.9,2.09,.28,pane);
 for(const y of[14.88,18.15])light(f,26.95,y,5.2,1.53,6,.32);
 cyl(1.88,1.88,17.85,red,242.12,C,-82.69,24);cyl(1.95,1.95,.2,concrete,242.12,24.23,-82.69,24);solid(240.35,242.7,-84.5,-80.86,C,24.3);
 lobby();
 const south=face(249.96,-75.17,0);south.b(0,-3,.02,14.69,24.31,.16,buff);
 for(let i=-2;i<=2;i++)for(let j=0;j<4;j++)light(south,i*2.75,7.94+j*3.31,1.43,1.58);
 for(const z of[-75,-72.83,-70.7])flight(242.63,z,257.35,z,C,-1.24);
 rail(237.52,-75.12,237.52,-70.68,C);rail(237.52,-70.68,242.63,-70.68,C);
 // Townhouse court
 blk(257.32,277,-134.66,-84.31,7.97,8.04,step);
 const courtFace=face(257.32,-109.48,E);courtFace.b(0,8,.07,50.33,13.25,.17,buff);
 for(const z of[-89.68,-101.3,-112.87,-124.48]){
  for(const k of[-1,1]){
   const x=k<0?261.45:271.35,v=k<0?259.29:274.19,w=k<0?4.31:5.71,h=k<0?16.15:17.58;
   box(w,h-8,3.49,red,v,8,z);cyl(1.79,1.79,h-8,red,x,8,z,20);cyl(1.85,1.85,.18,concrete,x,h,z,20);
   const g=face(x-1.795*k,z,-k*E);
   for(const y of[9,11.88,14.58])light(g,0,y,.85,1.19,2,.02);
   for(const s of[-1,1]){
    const side=face(v,z+s*1.75,s===1?0:P);
    for(const y of[9,11.81,14.52])light(side,0,y,2.37,1.15,3,.06);
    doors(face(k<0?257.14:276.82,z+3*s,-k*E),0,8.04,1)
   }
  }
  for(let j=0;j<4;j++)for(const u of[-1.44,1.44])light(courtFace,-z-109.48+u-5.79,9.15+3.08*j,1.54,1.37,2,.25);
  bench(268.62,z,W);
  box(19.5,.028,.06,bluestone,267.2,8.04,z+4.85)
 }
 lamps([[265.11,-86],[265.11,-108],[265.11,-131]]);
 for(const [m,L,d] of [[dkb,frame,370],[pane,lights,400],[alu,bars,160],[shade,shades,210]])far(d,()=>inst(new THREE.BoxGeometry(1,1,1),m,L))
}

// The lobby spans the stair from Wien. Open only the four surveyed wall panels at the
// passage, retaining their upper floors. The low wing and tower continue north of the part.
slabs.push(S(238.26,241.65,-80.46,-75.53,C,8.04,10,'x'),S(241.65,257.3,-80.58,-75.2,8.04,8.04,0,'z',{look:1}),
 S(257.3,269,-78,-75.2,8.04,8.04,0,'z',{look:1}),S(264,269,-84.31,-78,8.04,8.04,0,'z',{look:1}));
function lobby(){
 const panels=[[242.66,242.66,-80.98,-75.2],[257.31,257.32,-77.95,-75.2],[259.21,272.42,-77.96,-77.95],[257.31,277.07,-84.31,-84.3]];
 scene.traverse(o=>{
  const g=o.geometry;if(!g||!g.attributes.aW||g.index||o.name)return;
  const a=g.attributes.position,A=a.array;
  for(let i=0;i<A.length;i+=9){
   if(A[i]<242.6||A[i]>277.1||A[i+2]<-84.4||A[i+2]>-75.1)continue;
   const x0=Math.min(A[i],A[i+3],A[i+6]),x1=Math.max(A[i],A[i+3],A[i+6]),z0=Math.min(A[i+2],A[i+5],A[i+8]),z1=Math.max(A[i+2],A[i+5],A[i+8]);
   if(!panels.some(([a,b,c,d])=>Math.abs(a-x0)+Math.abs(b-x1)+Math.abs(c-z0)+Math.abs(d-z1)<.004))continue;
   for(let j=i+1;j<i+9;j+=3)if(A[j]<11.65)A[j]=11.65;
   a.needsUpdate=true
  }
 });
 blk(241.65,257.26,-80.58,-75.2,C,8.04,step);
 blk(257.26,269,-77.99,-75.2,7.71,8.04,step);
 blk(264,269,-84.31,-77.99,7.9,8.04,step);
 blk(242.2,257.4,-80.68,-75.25,11.59,11.88,fin);
 blk(257.38,269.14,-80,-75.2,11.59,11.88,fin);
 blk(263.93,269.14,-84.38,-80,11.59,11.88,fin);
 blk(242.5,257.35,-80.69,-80.58,8,11.63,clay);
 blk(241.6,269.1,-75.36,-75.18,8,11.65,clay);
 blk(269,269.15,-84.35,-75.2,8,11.65,clay);solid(269,269.15,-78,-75.2,8,11.65);solid(241.65,269,-75.36,-75.18,8,11.65);solid(257.3,264,-78.16,-77.93,8,11.7);
 for(const [a,b] of[[257.3,264],[269,277.08]]){
  blk(a,b,-78.16,-77.94,-3,11.79,clay);blk(a,b,-84.37,-84.24,8,11.75,clay)
 }
 blk(264,269,-78.09,-77.93,-3,8,clay);
 blk(257.16,257.33,-78,-75.2,-3,7.95,buff);
 for(const z of[-80.39,-75.62])flight(238.26,z,241.65,z,C,8.04);
 for(const z of[-80.1,-75.9]){box(.72,3.65,1.42,clay,242.38,8.04,z);solid(242,242.74,z-.71,z+.71,8,11.7)}
 for(const x of[242.22,266.5]){
  const f=x<250?face(x,-78,W):face(x,-84.36,P);
  for(const k of[-1,1]){f.b(k*1.69,8.04,.07,.96,3.55,.12,pane);f.b(k*1.19,8.04,.12,.09,3.55,.16,alu)}
  f.b(0,10.57,.07,2.38,1.05,.1,pane);
  f.b(0,10.55,.14,4.11,.076,.19,alu)
 }
 box(.065,1.09,1.71,dkb,241.95,9.18,-80.05);
 lines(['EAST CAMPUS COMPLEX','EAST CAMPUS RESIDENCE HALL','HEYMAN CENTER FOR THE HUMANITIES'],1.59,.72,241.89,9.77,-80.05,W,102,{color:'#f9f4eb',shade:'#0000'});
 box(4.2,1,1.31,concrete,248,8.04,-79.73);box(4.45,.13,1.47,fin,248,9.04,-79.73);solid(245.84,250.16,-80.4,-78.99,8,9.2);
 for(const x of range(243,267,9))box(1,.05,.35,globe,x,11.54,-76.66);
 for(const z of range(-83,-79,3))box(1,.05,.35,globe,266,11.54,z);
 for(let i=0;i<34;i++)box(19.5,.02,.024,bluestone,267.18,8.04,-84.65-i*1.48);
 for(const x of range(258.6,276,13))box(.022,.02,50.12,bluestone,x,8.04,-109.47);
 for(const z of[-89.68,-101.3,-112.87,-124.48]){
  box(7.36,.31,8.33,fin,260.99,11.56,z-5.79);
  for(const k of[-1,1]){box(.52,3.54,.58,clay,264.34,8.04,z-5.79+k*3.72);solid(264.08,264.6,z-6.08+k*3.72,z-5.5+k*3.72,8,11.7)}
  box(.62,.046,.4,globe,263.84,11.52,z-5.79)
 }
}

// Wien court. From the gate a brick walk rises between the law library and the lawn.
// The arched dining hall wraps around the north end of the garden.
const Y=-1.24,brn=stone(0,'#744737',{scale:.42,flood:.06}),terra=stone(3,'#955c46',{k:.53,bump:.24});
level.push([220,-70,290,-20,Y],[220,-15,260,-15,-2.46],[220,-10,260,0,-4.34],[265,-15,290,-5,-2.32]);
trees.push([227,-49,10,1],[229,-29,9.5,2],[239,-45,8,0],[234,-22,7.9,1],[222.7,-57,8,3],[266,-35,9.3,1],[272,-37,10.2,2]);
function wien(){
 const opts={L:Y,fh:3.37,bay:2.7,kind:0,color:[.183,.076,.058],roof:[.12,.118,.112]};
 fblock(rect(245.67,258,-58.17,-19.41),-6,39.4,{...opts,skip:[3]});
 blk(245.67,245.85,-58.17,-19.41,-5,39.4,brn);
 for(const [a,b] of[[-69.14,-58.17],[-19.41,-7.92]]){
  fblock(rect(241.85,257.98,a,b),-6,29.39,{...opts,skip:[3]});
  blk(241.85,242.02,a,b,-6,29.39,brn);blk(242.15,257.71,a+.27,b-.28,29.38,29.45,terra);
  for(const h of[3.3,9.6,16.13,22.64,27.96,28.4])blk(241.66,258.14,a-.15,b+.15,h,h+(h>27?.25:.13),smooth);
  for(const z of[a+.18,b-.18])balcony(face(249.89,z,z===a?P:0),0,28.84,15.72,.08,smooth)
 }
 for(const [x,z,w,n,r,h] of[[245.67,-38.79,38.76,14,9.37,9],[241.85,-63.65,10.97,4,8.87,6],[241.85,-13.67,11.49,4,-.84,9]]){
  const f=face(x,z,W),{b}=f;
  for(let j=0;j<h;j++){
   const y=r+j*(x>245?3.19:3.28);
   if(j%2===0||j===5)b(0,y,.18,w,.145,.47,fin);
   for(let i=0;i<n;i++){
    const u=w*((i+.5)/n-.5);
    if(j%3===0){
     b(u,y+.39,.054,1.56,2.02,.115,clay);
     arch(f,u,y+2.36,.764,.118,clay,false);b(u,y+2.65,.154,.17,.2,.11,fin)
    }
    b(u,y+.41,.1,1.23,1.95,.22,sill);b(u,y+.51,.246,1.07,1.76,.08,pane);
    far(190,()=>{b(u,y+1.31,.31,1.12,.063,.075,sill);b(u,y+.34,.183,1.4,.11,.43,fin);
     if(Math.sin(i*24.82+j*6.73)>.37)b(u,y+1.84,.304,1.07,.43,.026,shade)})
   }
  }
  balcony(f,0,x>245?38.87:28.88,w-.2,.035,smooth);
  b(0,x>245?38.45:28.48,.17,w+.31,.33,.64,fin)
 }
 blk(245.36,258.25,-58.52,-19.17,38.09,38.37,smooth);
 blk(247.84,255.41,-44.02,-33.5,39.31,41.13,brn);hip(247.55,255.65,-44.24,-33.33,41.1,44.32,3.25,copper);
 blk(242.59,245.67,-58.17,-19.41,-5,9.02,brn);solid(242.59,245.67,-58.17,-19.41,-5,9);
 blk(231.6,241.85,-69.06,-58.08,-4,8.08,brn);solid(231.6,241.85,-69.06,-58.08,-4,8.08);
 const f=face(242.59,-38,W),{b,p}=f;
 for(const [g,w,U] of[[f,38.6,[-17.45,-13.68,-9.91,-6.14,6.14,9.91,13.68,17.45]],[face(237.1,-58.08,0),10.89,[-3.58,0,3.58]],[face(231.59,-63.59,W),10.96,[-3.56,0,3.56]]]){
  for(const u of U){
   sash(g,u,Y+.54,2.51,4.73,dkb,5);arch(g,u,Y+5.27,1.24,.19,dkb);
   for(const k of[-1,1])g.b(u+k*1.42,Y+.28,.13,.22,6.73,.29,smooth)
  }
  g.b(0,5.91,.32,w,.42,.7,fin);g.b(0,6.33,.16,w,1.24,.48,clay);g.b(0,7.57,.23,w+.18,.23,.59,gran);
  balcony(g,0,7.76,w-.27,.27,smooth)
 }
 // Segmental pediment and stone entrance
 b(0,Y,.25,8.79,7.63,.57,smooth);b(0,Y,.65,4.03,4.22,.81,fin);
 b(0,Y,1.07,2.85,3.53,.28,wood);b(0,Y+3.53,1.16,3.82,.31,.31,fin);
 for(const s of[-1,1]){
  b(s*.68,Y+.52,1.23,1.04,2.55,.13,dkb);b(s*.68,Y+.6,1.31,.89,2.34,.052,glass);
  b(s*.14,Y+.88,1.45,.046,.66,.05,alu);sash(f,s*2.75,Y+4.55,1.1,1.52,sill,2,.61);
  b(s*2.19,Y+2.29,.85,.23,.87,.35,iron);b(s*2.19,Y+2.4,1.05,.18,.64,.125,globe)
 }
 sash(f,0,Y+4.39,1.79,1.19,dkb,3,.65);arch(f,0,Y+5.58,.887,.76,dkb);
 lines(['WIEN HALL'],2.66,.32,...p(0,Y+3.684,1.34),W,145);
 const pts=range(-4.78,4.78,25).map(u=>[u,6.37+2.2*(1-(u/4.78)**2)]);
 prism(pts,.73,fin,...p(0,0,.39),{ry:W});tube(pts.map(([u,y])=>p(u,y,.84)),.183,smooth,8);
 add(new THREE.TorusGeometry(.62,.14,6,18),smooth,...p(0,7.01,.85),{ry:W});
 for(const [x,z] of[[240,-41.85],[240,-34.1],[234,-41.85],[234,-34.1],[221.12,-64],[221.12,-18]])bed(x,z,1.48,1.48,groundAt(x,z).h);
 for(const [a,d] of[[-56,-41],[-34,-20.1]]){
  hedge(240.58,a,241.68,d,.72,Y);hedge(232.28,a,233.06,d,.44,Y);
  fence([[231.89,a],[231.89,d]],{h:.4,gap:.21,finial:false,y:Y});bench(230.93,(a+d)/2,W)
 }
 hedge(219.11,-68,220.34,-21,1.82,Y);
 for(const x of[219.58,228.14,241.15]){
  box(.89,3.23,.88,gran,x,-4.4,-8.21);box(1.06,.23,1.07,fin,x,-1.17,-8.21);solid(x-.44,x+.44,-8.64,-7.77,-5,-.94)
 }
 fence([[228.24,-8.21],[241.11,-8.21]],{h:2.25,base:.4,y:-4.34});
 for(const x of[220.2,227.52])fence([[x,-8.19],[x,-11.33]],{h:2.51,gap:.15});
 lamps([[221.9,-13],[221.9,-35],[221.9,-58],[230.23,-54],[230.23,-23]]);
}

// Faculty House and the President's House face the drive. Rusticated plinth, brick
// arches, French windows, limestone balconies and a low attic over the principal rooms.
function houses(){
 const opt={L:Y,kind:0,fh:4.66,bay:3.65,color:[.219,.098,.066]};
 fblock(rect(281,292.78,-32.08,-7.7),-5,16.2,{...opt,skip:[1,2]});
 fblock(rect(274.11,281,-31.7,-25.53),-4,8.92,opt);
 hip(282.55,290.7,-25.4,-15.14,16.15,20.31,3.16,copper);
 for(const z of[-29.4,-11.38]){box(.97,2.36,1.16,brn,286.3,16,z);box(1.21,.24,1.37,smooth,286.3,18.35,z)}
 fblock(rect(267.54,292.77,-69.43,-44.59),-4.6,13.97,{...opt,skip:[1]});
 fblock(rect(266.94,289.72,-67.57,-41.4),13.96,18.73,{...opt,L:13.96,kind:3,fh:3.44,arch:0,solid:false});
 blk(266.94,267.54,-67.57,-41.4,-3,14,clay);blk(267.54,284.13,-44.59,-41.4,-4,14,clay);solid(266.94,284.13,-67.57,-41.4,-4,14);
 blk(266.94,275.25,-56.54,-45.26,18.73,23.97,clay);
 for(const z of[-56.55,-45.25])box(8.71,.29,.42,gran,271.12,23.71,z);
 const bay=face(279.74,-41.38,0);bay.b(0,-3,.03,8.79,21.67,.19,brn);
 cyl(1,1,19.92,clay,279.74,-1.25,-41.39,24,{s:[4.46,1,2]});cyl(1,1,.27,smooth,279.74,18.54,-41.39,24,{s:[4.63,1,2.14]});
 for(const u of[-3.15,-1.63,0,1.63,3.15]){
  const a=Math.asin(u/4.46),f=face(279.74+u,-41.39+2*Math.cos(a),Math.atan(.45*Math.tan(a)));
  for(const y of[.39,5.23,10.26,14.75])sash(f,0,y,1.17,2.53,sill,3)
 }
 for(const [x,z,r,w,y,t,ph,U] of[[292.78,-19.89,E,24.38,-1.94,16.2,true,[-9.32,-4.66,0,4.66,9.32]],[286.89,-7.7,0,11.78,-2.32,16.2,true,[-2.64,2.64]],[292.77,-57.01,E,24.84,-1.56,13.97,false,[-8.02,-2.76,0,2.76,8.02]]]){
  const f=face(x,z,r),{b,p}=f,L=y+5.07;
  b(0,-5,-.12,w,t+5,.24,clay);b(0,-5,.016,w,L+5,.07,smooth);
  for(let i=0;i<14;i++)b(0,y-.39+i*.39,.084,w,.347,.17,fin);
  b(0,L-.23,.19,w+.16,.23,.54,fin);b(0,L-.5,.15,w+.14,.17,.47,smooth);
  b(0,8.97,.08,w,.14,.25,fin);
  const corn=ph?13.72:12.87;
  b(0,corn-.21,.14,w+.09,.23,.32,gran);b(0,corn,.33,w+.63,.26,.79,fin);b(0,corn+.26,.47,w+.96,.21,1.07,smooth);
  far(170,()=>{for(const u of range(-w/2+.17,w/2-.17,Math.round(w/.42)))b(u,corn-.16,.32,.21,.23,.42,smooth)});
  if(ph){b(0,12.04,.1,w,.19,.32,fin);b(0,15.68,.11,w,.17,.32,smooth)}
  for(const u of U){
   if(ph||Math.abs(u)>6||!u){
    if(ph&&r===E&&!u){
     b(0,y,.24,2.64,3.73,.5,smooth);b(0,y,.51,1.95,3.28,.15,wood);
     for(const s of[-1,1]){b(.47*s,y+.31,.62,.78,.97,.09,wood);b(.47*s,y+1.49,.6,.78,1.41,.1,dkb);b(.12*s,y+.89,.7,.04,.49,.04,alu)}
     b(0,y+3.65,.57,3.88,.19,1.21,dkb);
     for(const s of[-1,1])bar(p(1.56*s,y+4.58,.26),p(1.56*s,y+3.82,1.1),.023,iron)
    }else{
     sash(f,u,y+1.47,1.45,2.46,sill,4,.24);
     if(ph)far(95,()=>{for(let i=-3;i<=3;i++)b(u+i*.19,y+1.42,.43,.027,2.59,.045,iron)});
     else for(const s of[-1,1])sash(f,u+s*1.42,y+1.54,.68,2.33,sill,2,.24)
    }
   }
   b(u,L,.057,2.43,4.12,.125,brn);arch(f,u,L+4.12,1.165,.13,brn,false);
   b(u,L+4.55,.19,.26,.29,.11,smooth);
   sash(f,u,L+.67,1.64,3.21,fin,3,.22);
   b(u,L+3.89,.25,1.85,.14,.35,smooth);balcony(f,u,L,1.99,.41,fin);
   sash(f,u,9.45,1.43,2.1,sill,3);
   if(ph){sash(f,u,12.29,1.12,1.21,sill,3);
    if(u<U.at(-1))prism([[-.96,0],[0,.25],[.96,0],[0,-.25]],.075,gran,...p(u+(U.at(-1)-U[0])/(U.length-1)/2,12.97,.09),{ry:r})}
  }
  if(!ph){
   for(const u of[-5.23,5.23]){b(u,L,.13,.82,9.16,.36,brn);b(u,12.16,.22,1.01,.56,.41,fin)}
   balcony(f,0,13.88,w-.17,.09,smooth)
  }
 }
 // Screened garden on West 116th and the Faculty House approach under the connecting wing.
 fence([[258.3,-8.1],[280.95,-8.1]],{base:.57,h:2.11,gap:.15});
 fence([[293.24,-43.91],[293.24,-32.38]],{base:.24,h:2.28});
 for(const [a,b] of[[-68.68,-45.24],[-31.3,-21.76],[-18.11,-8.56]])hedge(293.38,a,294.13,b,.54);
 for(const x of[258.81,262.11,266.06]){box(.78,6.32,22.97,buff,x,-1.26,-53.48);solid(x-.4,x+.4,-64.97,-42,-2,5)}
 blk(258,267.58,-65,-41.46,3.87,4.67,concrete);blk(258,262.91,-60,-42,4.67,8.18,clay);
 // Covered walk between Wien and the residential complex
 blk(231.64,257.3,-75.14,-69.14,3.17,3.78,concrete);
 for(const x of[232.36,238.31,244.34,250.32,256.07]){
  box(.87,4.54,.87,buff,x,Y,-69.7);box(.91,.66,.91,dkb,x,Y,-69.7);solid(x-.46,x+.46,-70.15,-69.24,Y-.5,3.4);
  box(1.21,.06,.37,globe,x,3.11,-72.78)
 }
 box(.06,.94,.84,iron,231.88,.27,-69.69);lines(['FACULTY HOUSE','EAST CAMPUS RESIDENCE','GUEST ROOMS'],.79,.6,231.83,.74,-69.69,W,118,{color:'#faf3e6'});
 const e=face(267.54,-67.39,W);e.b(0,Y,.18,4.05,4.18,.48,smooth);doors(face(267.1,-67.39,W),0,Y,3);
 lines(['FACULTY HOUSE'],3.44,.61,267.08,2.31,-67.39,W,154);
 lamps([[264,-70.6],[295,-75.2],[295,-37],[295,-10.8]]);
 for(const x of[261.5,265.32]){
  cyl(.7,.72,.08,iron,x,Y+.73,-72.95,16);cyl(.068,.092,.73,iron,x,Y,-72.95,8);
  for(let k=0;k<4;k++){const a=k*P/2;cyl(.26,.27,.1,iron,x+Math.cos(a),Y+.42,-72.95+Math.sin(a),10);cyl(.05,.05,.42,iron,x+Math.cos(a),Y,-72.95+Math.sin(a),7)}
 }
}
