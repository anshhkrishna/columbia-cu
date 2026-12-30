// Alfred Lerner Hall (Bernard Tschumi with Gruzen Samton, 1999), the 115th Street gate beside it, and Carman Hall (1959).
// Lerner is two brick wings (Broadway and campus) with the glass "Hub" of ramps hung between them, facing north.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,lines,sign,decal,rail,fence,lamps,bench,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,brick,glass,dkb,copper,bronze,iron,dark,alu,concrete,stone,plain,pmat,addSolid,terrain,groundAt} from '../kit.js';
const G=-2.3,XW0=-107.4,XW1=-88.6,XE0=-59,XE1=-43.8,ZN=98.5,ZS=144.3,RB=[.225,.092,.064],LS=[.47,.44,.38],ROOF=[.42,.41,.39];
export const drop=[/^Alfred Lerner/];
// Carman is a plain dark-brick slab, not a McKim hall
export const photo=[[/^Carman Hall/,0,[.19,.085,.062],15,0,-1,3.2]];
// the steps up from the Broadway pavement through the 115th Street gate
export const slabs=[{x0:-110,x1:-108,z0:91.9,z1:95.9,y0:-3.4,y1:G,ax:'x',steps:7}];
export function paint(g,{R,Gn,Cn,As,Br}){
 R(Gn,-60,95.4,-41,98.5);R(Gn,-43.8,98.5,-41,113.4);          // pale pavers round the campus entrance
 R(Cn,-52.6,98.5,-43.8,100.3);R(Cn,-45.3,99.8,-43.8,109);      // porch floor
 R(As,-88.5,97.8,-59.1,98.9);R(Cn,-88.6,98.9,-59,104.6);       // the dry moat before the glass, and the Hub floor
 R(Gn,-108,91.4,-105.6,96.4);                                  // gate threshold
 R(Gn,-44.4,147.4,-41,157);                                    // Carman's door apron
}
export const places=[['Carman Hall',-52,152,16,'First-year residence hall, 1959: thirteen floors of doubles in suites.'],['115th Street gate',-106,94,9,'The side gate between Furnald and Lerner, on the line of West 115th Street.']];
export default function build(){
 const steel=plain('#8f969a',.45,.6,'lsteel'),lst=stone(1,'#c9c1ae',{k:.35,bump:.25,flood:.06}),lgr=stone(5,'#8f8780',{scale:.22,k:.5,bump:.3}),rbk=stone(0,'#8a4a39',{scale:.42}),joint=plain('#5d574c',.9,0,'ljoint'),
  // clear wall glass, the lit inside of the Hub, the glass ramp floors, glass block, and the copper roofs (same greens as the survey roofs)
  gl=new THREE.MeshStandardMaterial({color:'#b9d6cf',transparent:true,opacity:.22,roughness:.03,metalness:.15,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:1.5,name:'lernglass'}),
  lit=pmat('lernlit',{params:{color:'#bdb6a6',roughness:.9},body:'gE=vec3(1.,.86,.62)*uNight*(.5+.35*vn(vWP.xy*.35));'}),
  rgl=pmat('lernramp',{params:{color:'#cfe6de',roughness:.2,transparent:true,opacity:.8},body:'gE=vec3(.75,.95,1.)*uNight*.45;'}),
  gblk=pmat('lerngblk',{params:{color:'#c3d2c8',roughness:.2},body:'vec2 q=abs(fract(vWP.xy/.2)-.5);float j=smoothstep(.40,.47,max(q.x,q.y));gAlb=mix(vec3(.50,.60,.55),vec3(.74,.75,.72),j);gR=mix(.12,.6,j);gE=vec3(1.,.9,.7)*uNight*.5*(1.-j);'}),
  cop=pmat('lerncop',{params:{color:'#ffffff',roughness:.62,side:THREE.DoubleSide},body:'float pat=vn(vWP.xz*vec2(.9,.25)+vWP.y*.3);gAlb=mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat)*(.8+.3*vn(vWP.xz*.2));float s=abs(fract((abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x)/.62)-.5);gAlb*=1.-.35*smoothstep(.06,.01,s);gR=.62;'}),
  ban=[plain('#7fb2dc',.8,0,'lb0'),plain('#e8e4da',.8,0,'lb1'),plain('#b23a32',.8,0,'lb2'),plain('#2c4a7a',.8,0,'lb3')];
 const quad=(a,b,c,d,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();return add(g,m,0,0,0)};
 // a ring of four boxes round a rectangle, standing e proud of it
 const band=(x0,x1,z0,z1,y,h,e,m)=>{box(x1-x0+2*e,h,e,m,(x0+x1)/2,y,z0-e/2);box(x1-x0+2*e,h,e,m,(x0+x1)/2,y,z1+e/2);box(e,h,z1-z0,m,x0-e/2,y,(z0+z1)/2);box(e,h,z1-z0,m,x1+e/2,y,(z0+z1)/2)};
 const bk={kind:0,color:RB,seed:11};

 // ---- Broadway wing: brick over a granite base, copper roof
 {const o={...bk,L:-4.1,H:28.8,fh:4,bay:3.13};fring([[XW0,ZN],[XW1,ZN],[XW1,138],[XW0,138]],-9,24.7,o);
  band(XW0,XW1,ZN,138,24.05,.4,.18,lst);band(XW0,XW1,ZN,138,24.45,.3,.42,lst);band(XW0,XW1,ZN,138,24.75,.16,.5,cop);
  const a=[XW0-.5,XW1+.5,ZN-.5,138.5],t=[-103.2,-90.2,102.7,136.4],e=24.9,T=28.4;
  quad([a[0],e,a[3]],[a[0],e,a[2]],[t[0],T,t[2]],[t[0],T,t[3]],cop);quad([a[0],e,a[2]],[a[1],e,a[2]],[t[1],T,t[2]],[t[0],T,t[2]],cop);quad([a[1],e,a[2]],[a[1],e,a[3]],[t[1],T,t[3]],[t[1],T,t[2]],cop);quad([a[1],e,a[3]],[a[0],e,a[3]],[t[0],T,t[3]],[t[1],T,t[3]],cop);
  froof([[t[0],t[2]],[t[1],t[2]],[t[1],t[3]],[t[0],t[3]]],T,{color:ROOF});band(t[0]+.3,t[1]-.3,t[2]+.3,t[3]-.3,T,.4,.3,cop);
  box(8.2,1.8,21,plain('#8b8f8f',.7,.3,'lpent'),-96.7,T,119.5);for(let i=0;i<5;i++)box(1.6,.9,1.6,alu,-96.7,T+1.8,111.5+i*4);
  // granite base: full storey on Broadway (the pavement falls to the south), a low plinth on the campus sides
  box(.5,8.9,45.8+.3,lgr,XW0-.1,-9,(ZN+ZS)/2);box(.62,.3,45.8+.4,lgr,XW0-.1,-.1,(ZN+ZS)/2);box(18.8,2.25,.3,lgr,(XW0+XW1)/2,G-.05,ZN-.05);box(19,.2,.4,lgr,(XW0+XW1)/2,-.1,ZN-.05);
  // Broadway shopfronts between granite piers, and the street entrance with its canopy
  const pv=z=>terrain(-109,z);
  for(let i=0;i<12;i++){const z=ZN+3.29*(i+.5);if(i===5||i===6)continue;const y0=pv(z)+.7;box(.12,-1-y0,2.45,glass,XW0-.34,y0,z);far(140,()=>{box(.1,.07,2.45,alu,XW0-.4,(y0-1)/2,z);box(.1,-1-y0,.07,alu,XW0-.4,y0,z);box(.16,.12,2.7,lgr,XW0-.36,y0-.12,z)})}
  {const z=ZN+3.29*6,y0=pv(z)+.05;box(.1,-1.15-y0,5.6,glass,XW0-.2,y0,z);box(.5,-1.15-y0,6,dark,XW0+.2,y0,z);for(let k=-2;k<=2;k++)box(.1,-1.15-y0,.08,alu,XW0-.27,y0,z+k*1.4);box(.1,.08,5.6,alu,XW0-.27,y0+2.2,z);
   box(1.9,.14,6.6,steel,XW0-1.05,-1.12,z);for(const s of[-3,3])bar([XW0-.3,.3,z+s],[XW0-1.9,-1.05,z+s],.025,steel);
   lines(['ALFRED LERNER HALL'],5.2,.42,XW0-.37,-.55,z,-Math.PI/2,150,{color:'#2d2a26',shade:'#fff3'})}}

 // ---- the Hub: a glass wall hung in front of six ramps that climb half a floor at a time between the two wings
 {const x0=XW1,x1=XE0,W=x1-x0,cx=(x0+x1)/2,zc=98.9,top=13.8,xE=-60.6,xW=-87,E=[G,1.9,5.9,9.9],Wl=[-.1,3.9,7.9];
  box(W,top-G,.3,lit,cx,G,104.75);box(.3,top-G,5.7,lit,x0+.15,G,101.75);box(.3,top-G,5.7,lit,x1-.15,G,101.75);box(W,.06,5.7,concrete,cx,G,101.75);
  // balcony edges of the floors behind, their columns, and the student banners that hang there
  for(const y of E.slice(1)){box(W-.6,.55,.5,concrete,cx,y-.55,104.38);box(W-.6,.05,.05,steel,cx,y+1.05,104.2);far(200,()=>{for(let i=0;i<9;i++){const x=x0+2.2+i*3.1+(y%1)*4;box(1.5,.9,.04,ban[(i+Math.round(y))%4],x,y-.05,104.1,{noShadow:true})}})}
  for(const x of range(x0+3.7,x1-3.7,4))cyl(.34,.34,top-G,concrete,x,G,104.3,16);
  // the ramps: glass decks on steel stringers and trusses, with rails
  const ramp=(z0,xa,ya,xb,yb)=>{const len=Math.hypot(xb-xa,yb-ya),mx=(xa+xb)/2,my=(ya+yb)/2,rz=Math.atan2(yb-ya,xb-xa),n=12,P=(t,dy,z)=>[xa+(xb-xa)*t,ya+(yb-ya)*t+dy,z];
   box(len,.08,1.7,rgl,mx,my-.04,z0+.9,{rz,noShadow:true});
   for(const z of[z0,z0+1.8]){box(len,.3,.1,steel,mx,my-.34,z,{rz});bar(P(0,-1.25,z),P(1,-1.25,z),.055,steel);bar(P(0,1.05,z),P(1,1.05,z),.03,steel,6);
    for(let i=0;i<n;i++){bar(P(i/n,-.3,z),P((i+.5)/n,-1.25,z),.035,steel,5);bar(P((i+.5)/n,-1.25,z),P((i+1)/n,-.3,z),.035,steel,5)}
    far(170,()=>{for(let i=0;i<=n;i++)bar(P(i/n,0,z),P(i/n,1.05,z),.018,steel,5);for(const h of[.3,.55,.8])bar(P(0,h,z),P(1,h,z),.01,steel,4)})}
   far(170,()=>{for(let i=0;i<=n;i+=2){bar(P(i/n,-.3,z0),P(i/n,-.3,z0+1.8),.03,steel,5);bar(P((i+.5)/n,-1.25,z0),P((i+.5)/n,-1.25,z0+1.8),.03,steel,5)}})};
  for(let k=0;k<3;k++){ramp(100,xE,E[k],xW,Wl[k]);ramp(102.2,xW,Wl[k],xE,E[k+1]);
   box(1.6,.24,4.7,concrete,-59.8,E[k+1]-.24,102.25);box(1.6,.24,4.7,concrete,-87.8,Wl[k]-.24,102.25);
   for(const[x,y]of[[-59.8,E[k+1]],[-87.8,Wl[k]]]){bar([x-.8,y+1.05,99.95],[x+.8,y+1.05,99.95],.03,steel);far(170,()=>{for(const q of[-.8,0,.8])bar([x+q,y,99.95],[x+q,y+1.05,99.95],.018,steel,5)})}}
  // steel: three columns with raking struts, the head beam, hangers from the roof to the ramps
  for(const x of[-81.2,-73.8,-66.4]){cyl(.2,.2,top-G,steel,x,G,99.55,16);for(const s of[-1,1])bar([x,8.6,99.55],[x+s*3.7,13.5,99.55],.09,steel,8);far(200,()=>{for(let k=1;k<8;k++)bar([x,G+.3+k*1.94,99.55],[x,G+.3+k*1.94,98.95],.03,steel,5)})}
  box(W,.45,.3,steel,cx,13.35,99.12);
  far(220,()=>{for(let i=0;i<=6;i++){const x=xE+(xW-xE)*i/6,t=i/6;for(const[z,y]of[[100,E[0]+(Wl[0]-E[0])*t],[101.8,E[0]+(Wl[0]-E[0])*t],[102.2,Wl[0]+(E[1]-Wl[0])*(1-t)],[104,Wl[0]+(E[1]-Wl[0])*(1-t)]])bar([x,y,z],[x,13.6,z],.018,steel,5)}});
  // the wall itself: frameless panes on spider fittings, a granite kerb, the glazed roof strip over the ramps
  box(W,top-G-.3,.04,gl,cx,G+.3,zc,{noShadow:true});box(W,.3,.3,lgr,cx,G,zc);
  far(190,()=>{for(let i=0;i<=20;i++)box(.028,top-G-.3,.05,steel,x0+W*i/20,G+.3,zc-.01,{noShadow:true});for(let k=1;k<8;k++)box(W,.028,.05,steel,cx,G+.3+k*1.94,zc-.01,{noShadow:true})});
  far(90,()=>{const L=[];for(let i=1;i<20;i++)for(let k=1;k<8;k++)L.push([x0+W*i/20,G+.3+k*1.94,zc+.06]);const g=new THREE.BoxGeometry(.3,.035,.035);inst(g,steel,L.map(p=>[...p,0,1,1,1]));inst(new THREE.BoxGeometry(.035,.3,.035),steel,L)});
  box(W,.05,2.9,gl,cx,13.86,100.35,{noShadow:true});for(let i=0;i<=20;i++)box(.07,.22,2.9,steel,x0+W*i/20,13.62,100.35);box(W,.3,.25,steel,cx,13.6,101.72);
  // the roof behind, with its field of square skylights
  froof([[x0,101.8],[x1,101.8],[x1,113.4],[x0,113.4]],top,{color:ROOF});{const L=[];for(let i=0;i<8;i++)for(let j=0;j<3;j++)L.push([x0+2.6+i*3.48,top+.3,104.2+j*3.4]);inst(new THREE.BoxGeometry(1.7,.6,1.7),alu,L);inst(new THREE.CylinderGeometry(0,1.05,.45,4).rotateY(Math.PI/4),gblk,L.map(p=>[p[0],p[1]+.52,p[2]]))}
  // rail along the moat
  rail(x0+.3,97.75,x1-.3,97.75,G,{h:1.05});
  addSolid([[x0,98.75],[x1,98.75],[x1,ZS],[x0,ZS]],G-1,top)}

 // ---- the middle of the building: the set-back top storey, the service court behind, the low link on Broadway
 {const P18=[[-88.6,113.4],[-59,113.4],[-59,107.4],[-50.4,107.4],[-50.4,137.7],[-59,137.7],[-59,125.2],[-88.6,125.2]];
  fring(P18,13.8,18.1,{kind:4,color:[.5,.49,.46],L:13.8,fh:3.6,bay:4.2,H:5,solid:false});froof(P18,17.7,{color:ROOF});
  fwall([-59,125.2],[-88.6,125.2],3,13.8,{...bk,L:1.9,fh:4,bay:3.7});fwall([-59,137.7],[-59,125.2],3,13.8,{...bk,L:1.9,fh:4,bay:3.1});fwall([-59,ZS],[-59,137.7],3,14.3,{...bk,L:1.9,fh:4,bay:3.3});
  froof([[-88.6,125.2],[-59,125.2],[-59,ZS],[-88.6,ZS]],3,{color:[.2,.195,.185]});for(const[x,z,w,d]of[[-84,128,3,2],[-78.5,128,2.4,2],[-71,128.2,4,2.2],[-64.5,131,2.2,3]])box(w,1.5,d,alu,x,3,z);
  fblock([[XW0,138],[XW1,138],[XW1,ZS],[XW0,ZS]],-9,13.8,{...bk,L:-4.1,fh:4,bay:3.13,roof:ROOF})}

 // ---- campus wing: limestone ground floor, a two-storey glass recess wrapping the north-east corner, a limestone top storey
 {const x0=XE0,x1=XE1,T0=1.9,T1=9.9;
  // north front west of the doors: limestone pier, then three tiers of glass block beside the Hub
  box(6.4,16.6,.45,lst,-55.8,G,ZN+.225);box(6.5,.95,.52,lgr,-55.8,G,ZN+.2);box(.4,T1-T0,2.2,lst,-52.8,T0,99.9);
  for(const[y,h]of[[G+.95,3.9],[2.95,4.6],[7.95,4.9]])box(2.8,h,.1,gblk,-57,y,ZN-.03);for(const y of[2.55,7.55])box(2.9,.4,.14,alu,-57,y,ZN-.03);
  far(150,()=>{for(let k=1;k<11;k++)box(3,.025,.03,joint,-54.1,G+.95+k*1.42,ZN-.005);box(.025,15.6,.03,joint,-54.1,G+.95,ZN-.005)});
  // corner pier and the piers of the east porch; the lintel that carries the name on both faces
  for(const[x,z,w,d]of[[-44.45,99.15,1.3,1.3],[-44.45,104.95,1.3,.9],[-44.45,109.1,1.3,.8]]){box(w,3.4,d,lst,x,G,z);box(w+.1,.9,d+.1,lgr,x,G,z);solid(x-w/2,x+w/2,z-d/2,z+d/2,G-1,T0)}
  box(8.8,.85,.5,lst,-48.2,1.05,ZN+.25);box(.5,.85,14.9,lst,x1-.25,1.05,105.95);
  lines(['ALFRED LERNER HALL'],4.9,.42,-48.3,1.48,ZN-.03,Math.PI,150,{color:'#3d2f20',shade:'#fff4'});lines(['ALFRED LERNER HALL'],4.6,.4,x1+.03,1.48,102.3,Math.PI/2,150,{color:'#3d2f20',shade:'#fff4'});
  // doors: aluminium storefronts set back under the lintel on both faces
  box(7.3,3.35,.08,glass,-48.95,G,100.3);box(.08,3.35,4.2,glass,-45.3,G,102.4);box(7.5,.5,.3,lst,-48.95,1.1-.05,100.45);
  far(180,()=>{for(const x of range(-52.55,-45.35,9))box(.07,3.35,.14,alu,x,G,100.25);for(const y of[G+.02,G+2.35,1.0])box(7.3,.07,.14,alu,-48.95,y,100.25);for(const z of range(100.35,104.45,5))box(.14,3.35,.07,alu,-45.25,G,z);for(const y of[G+.02,G+2.35,1.0])box(.14,.07,4.2,alu,-45.25,y,102.4)});
  far(60,()=>{for(const x of[-50.55,-50.05,-48.75,-48.25,-46.95,-46.45])box(.03,.5,.05,steel,x,G+.85,100.17);for(const z of[101.2,101.6,103.2,103.6])box(.05,.5,.03,steel,-45.17,G+.85,z)});
  // back wall of the east porch with the auditorium's name
  box(.35,3.4,3.9,lst,-45.5,G,107.05);lines(['ROONE ARLEDGE','AUDITORIUM AND CINEMA'],2.7,.5,-45.3,G+2.15,107.05,Math.PI/2,150,{color:'#3d2f20',shade:'#fff4'});
  // the recess above: terrace, curtain wall, the glass drum, the brick drum at the corner, one concrete column
  box(8.3,.3,2.1,concrete,-48.45,T0-.3,100.03);box(2.05,.3,14,concrete,-45.3,T0-.3,106.03);
  box(6.3,T1-T0,.1,glass,-49.45,T0,101.05);box(.1,T1-T0,12.3,glass,-46.3,T0,107.15);box(2.5,T1-T0,.4,rbk,-45.05,T0,113.2);
  far(220,()=>{for(const x of range(-52.6,-46.3,5))box(.08,T1-T0,.16,alu,x,T0,100.98);for(let k=0;k<=5;k++)box(6.3,.08,.16,alu,-49.45,T0+k*1.585,100.98);for(const z of range(101,113,9))box(.16,T1-T0,.08,alu,-46.23,T0,z);for(let k=0;k<=5;k++)box(.16,.08,12,alu,-46.23,T0+k*1.585,107)});
  cyl(2.2,2.2,T1-T0,glass,-46.3,T0,106.3,32);far(220,()=>{for(let k=0;k<=5;k++)cyl(2.25,2.25,.08,alu,-46.3,T0+k*1.585,106.3,32);for(let i=-3;i<=3;i++){const a=i*.42;cyl(.04,.04,T1-T0,alu,-46.3+2.25*Math.cos(a),T0,106.3+2.25*Math.sin(a),6)}});
  cyl(1.05,1.05,T1-T0,rbk,-44.9,T0,99.6,32);cyl(1.1,1.1,.22,rbk,-44.9,T0,99.6,32);cyl(.5,.5,T1-T0,concrete,-44.75,T0,110.7,20);
  rail(-52.5,98.75,-46.05,98.75,T0,{h:1.05,m:steel,open:1});rail(-44.05,100.75,-44.05,112.9,T0,{h:1.05,m:steel,open:1});
  far(120,()=>{for(const h of[.2,.34,.62,.76,.9]){box(6.45,.02,.02,steel,-49.28,T0+h,98.75);box(.02,.02,12.15,steel,-44.05,T0+h,106.83)}});
  // top storey over the recess, and its soffit
  box(8.77,.4,2.6,lst,-48.2,T1,99.83);box(2.57,.4,14.6,lst,-45.12,T1,105.83);
  const tp={kind:4,color:LS,L:T1,fh:3.5,H:5};fwall([-52.6,ZN],[x1,ZN],T1,14.3,{...tp,bay:2.9});fwall([x1,ZN],[x1,113.4],T1,14.3,{...tp,bay:2.98});fwall([x1,113.4],[x1,ZS],T1,14.3,{...tp,bay:3.86});
  // east wall south of the recess: limestone ground floor with a granite plinth, two storeys of brick, the limestone top
  box(.4,T0-G,4.3,lst,x1-.2,G,111.25);fwall([x1,113.4],[x1,ZS],G-1,T0,{kind:4,color:LS,L:G,fh:3.6,bay:3.86,H:5.1});box(.14,.85,35.2,lgr,x1+.03,G,126.7);box(.2,.22,30.9,lst,x1+.06,T0-.22,128.85);
  fwall([x1,113.4],[x1,ZS],T0,T1,{...bk,L:T0,fh:4,bay:3.86,H:8.75});fwall([x1,ZS],[-49.9,ZS],G-1,14.3,{...bk,L:G,fh:4,bay:3});
  froof([[x0,ZN],[x1,ZN],[x1,ZS],[x0,ZS],[x0,137.7],[-50.4,137.7],[-50.4,107.4],[x0,107.4]],13.8,{color:ROOF});
  addSolid([[x0,ZN],[-52.6,ZN],[-52.6,100.3],[-45.3,100.3],[-45.3,105.4],[x1,105.4],[x1,ZS],[x0,ZS]],G-1,14.3);
  // litter bins by the doors
  for(const x of[-53.4,-54.25,-55.1]){cyl(.3,.26,.92,iron,x,G,97.75,14);cyl(.32,.32,.05,iron,x,G+.92,97.75,14);solid(x-.3,x+.3,97.45,98.05,G-1,G+1)}}

 // ---- bicycle racks against the Broadway wing, on the walk in from the gate
 far(200,()=>{for(let i=0;i<11;i++){const x=-104.5+i*1.25;tube([[x,G,97.95],[x,G+.82,97.95],[x,G+.86,97.6],[x,G+.82,97.2],[x,G,97.2]],.024,steel,6)}
  const tyre=plain('#16171a',.8,0,'ltyre');for(const[x,c]of[[-104.2,'#b9302b'],[-101.7,'#2a5d8c'],[-99.3,'#1c1c1c'],[-95.5,'#d8d2c4'],[-94.2,'#2f6b3a']]){const m=plain(c,.5,.3,'lbike'+c);for(const z of[97.05,98.07])add(new THREE.TorusGeometry(.33,.022,6,20),tyre,x+.07,G+.35,z,{ry:Math.PI/2});
   for(const[a,b]of[[[97.05,.35],[97.42,.82]],[[97.42,.82],[97.95,.78]],[[97.95,.78],[98.07,.35]],[[97.42,.82],[97.6,.33]],[[97.6,.33],[97.95,.78]],[[97.6,.33],[97.05,.35]],[[97.95,.78],[97.98,.98]],[[97.42,.82],[97.38,.93]]])bar([x+.07,G+a[1],a[0]],[x+.07,G+b[1],b[0]],.016,m,5);box(.08,.04,.24,tyre,x+.07,G+.92,97.36);box(.42,.025,.03,tyre,x+.07,G+.97,97.98)}});
 solid(-105,-91.5,97,98.1,G-1,G+.9);

 // ---- the 115th Street gate: granite piers, iron fence, two leaves standing open
 {const x=-107.6;for(const z of[91.3,96.5]){box(1,3.3,1,gran,x,G-.6,z);box(1.2,.24,1.2,gran,x,G+2.7,z);box(1.24,.5,1.24,gran,x,G-.6,z);add(new THREE.CylinderGeometry(0,.72,.5,4).rotateY(Math.PI/4),gran,x,G+3.19,z);solid(x-.5,x+.5,z-.5,z+.5,G-2,G+3)}
  fence([[x,89.4],[x,90.8]],{h:2.3,y:G,base:.5});fence([[x,97],[x,98.4]],{h:2.3,y:G,base:.5});fence([[x+.15,91.85],[x+2.3,91.85]],{h:2.3,y:G+.08});fence([[x+.15,95.95],[x+2.3,95.95]],{h:2.3,y:G+.08})}

 // ---- Carman Hall: the glazed entrance lobby at its east end
 {const x0=-44.4,x1=-41.3,z0=148.2,z1=156.2,h=3.5,zc=(z0+z1)/2,xc=(x0+x1)/2;
  box(x1-x0+.5,.28,z1-z0+.8,concrete,xc+.25,G+h,zc);box(.14,.62,z1-z0+.8,dkb,x1+.5,G+h-.34,zc);box(.08,h,z1-z0,glass,x1,G,zc);box(x1-x0,h,.08,glass,xc,G,z0);box(x1-x0,h,.08,glass,xc,G,z1);
  far(150,()=>{for(const z of range(z0,z1,9))box(.12,h,.07,alu,x1+.03,G,z);for(const y of[G+.02,G+2.3])box(.12,.07,z1-z0,alu,x1+.03,y,zc);for(const z of[z0-.03,z1+.03]){for(const x of range(x0,x1,4))box(.07,h,.12,alu,x,G,z);box(x1-x0,.07,.12,alu,xc,G+2.3,z)}});
  lines(['CARMAN HALL'],2.8,.3,x1+.58,G+h-.03,zc,Math.PI/2,150,{color:'#e8e6df',shade:'#0000'});solid(x0,x1,z0,z1,G-1,G+h)}
}
