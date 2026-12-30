// Alfred Lerner Hall (Bernard Tschumi with Gruzen Samton, 1999) and the 115th Street gate beside it. Carman is in lerner-pulitzer-carman.js.
// Lerner is two brick wings (Broadway and campus) with the glass "Hub" of ramps hung between them, facing north.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,lines,sign,decal,rail,fence,lamps,bench,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,brick,glass,dkb,copper,bronze,iron,dark,alu,concrete,hedgeM,stone,plain,pmat,addSolid,terrain,groundAt} from '../kit.js';
import {PI,ltr,pl,courses,wg,cop,steel,lit,jnt,face,wall,pane,jt,flush} from './lerner-pulitzer-kit.js';
const G=-2.3,XW0=-107.4,XW1=-88.6,XE0=-59,XE1=-43.8,ZN=98.5,ZS=144.3,RB=[.2,.098,.074],LS=[.47,.44,.38],ROOF=[.42,.41,.39];
export const drop=[/^Alfred Lerner/];
export const trees=[[-42.5,116.6,6,1]];
// the steps up from the Broadway pavement through the 115th Street gate
export const slabs=[{x0:-110,x1:-108,z0:91.9,z1:95.9,y0:-3.4,y1:G,ax:'x',steps:7}];
export function paint(g,{R,Gn,Cn,As,Br}){
 R(Cn,-60,95.4,-41,98.5);R(Cn,-43.8,98.5,-41,113.4);          // pale pavers round the campus entrance
 R(Cn,-54,98.5,-43.8,109);      // porch floor
 R(As,-88.5,97.8,-59.1,98.9);R(Cn,-88.6,98.9,-59,104.6);       // the dry moat before the glass, and the Hub floor
 R(Cn,-108,91.4,-105.6,96.4);                                  // gate threshold
 R(Cn,-44.4,147.4,-41,157);                                    // Carman's door apron
}
export const places=[['115th Street gate',-106,94,9,'The side gate between Furnald and Lerner, on the line of West 115th Street.']];
export default function build(){
 const lst=stone(1,'#c9c1ae',{k:.35,bump:.25,flood:.06}),lgr=stone(5,'#9c8d7d',{scale:.22,k:.5,bump:.3}),rbk=stone(0,'#744a40',{scale:.42,k:.6}),joint=pl('#5d574c',.9,0),
  // clear wall glass, the lit inside of the Hub, the glass ramp floors, glass block, and the copper roofs (same greens as the survey roofs)
  gl=new THREE.MeshStandardMaterial({color:'#3f9f86',transparent:true,opacity:.26,roughness:.03,metalness:.1,depthWrite:false,envMapIntensity:1.6,name:'lernglass'}),
  rgl=pmat('lernramp',{params:{color:'#a9cfc4',roughness:.2,transparent:true,opacity:.8},body:'gE=vec3(.85,.95,.88)*(uNight*.26+.05*(1.-uNight));'}),
  gblk=pmat('lerngblk',{params:{color:'#c3d2c8',roughness:.2},body:'vec2 q=abs(fract(vWP.xy/.2)-.5);float j=smoothstep(.40,.47,max(q.x,q.y));gAlb=mix(vec3(.50,.60,.55),vec3(.74,.75,.72),j);gR=mix(.12,.6,j);gE=vec3(1.,.9,.7)*uNight*.5*(1.-j);'}),
  // what the open floors behind the ramps look like through the glass: lounges, pale ceilings, rows of lights
  hub=pmat('lernhub',{params:{color:'#ffffff',roughness:.9},body:'float a=vWP.x+vWP.z,k=vWP.y<1.9?0.:1.+floor((vWP.y-1.9)/4.),s=vWP.y<1.9?(vWP.y+2.3)/4.2:fract((vWP.y-1.9)/4.);float ce=smoothstep(.70,.74,s),c=vn(vec2(floor(a*.36),k*5.+3.));gAlb=mix(mix(vec3(.13,.12,.10),mix(vec3(.27,.20,.09),vec3(.22,.24,.25),step(.62,c)),step(.42,c)),vec3(.44,.43,.40),ce);gAlb*=1.-.6*step(abs(fract(a*.36)-.02),.02)*(1.-ce);float dl=step(.80,s)*step(s,.83)*step(.72,fract(a*.5));gE=gAlb*(.42*(1.-uNight)+vec3(1.,.8,.55)*.7*uNight)+vec3(1.,.86,.62)*dl*(.5+.8*uNight);'}),
  metal=pl('#93a5b1',.42,.35),
  ban=[pl('#7fb2dc',.8,0),pl('#e8e4da',.8,0),pl('#b23a32',.8,0),pl('#2c4a7a',.8,0)];
 const quad=(a,b,c,d,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();return add(g,m,0,0,0)};
 // a ring of four boxes round a rectangle, standing e proud of it
 const band=(x0,x1,z0,z1,y,h,e,m)=>{box(x1-x0+2*e,h,e,m,(x0+x1)/2,y,z0-e/2);box(x1-x0+2*e,h,e,m,(x0+x1)/2,y,z1+e/2);box(e,h,z1-z0,m,x0-e/2,y,(z0+z1)/2);box(e,h,z1-z0,m,x1+e/2,y,(z0+z1)/2)};
 const bk={kind:0,color:RB,seed:11};

 // ---- Broadway wing: brick over a granite base, copper roof
 {const o={...bk,L:-4.1,H:28.8,fh:4,bay:2.63};fring([[XW0,ZN],[XW1,ZN],[XW1,138],[XW0,138]],-9,20.4,o);
  // the attic storey is limestone with a row of slot windows; the end toward campus has a grey metal strip between limestone margins
  for(const[f,W]of[[face(XW0,ZN,-PI/2),39.5],[face(XW1,138,PI/2),39.5],[face(XW1,ZN,PI),18.8],[face(XW0,138,0),18.8]]){const n=Math.round(W/2.63),H=[];for(let i=0;i<n;i++)H.push({u:W*(i+.5)/n,y:21.5,w:.78,h:1.9});if(f.ry===PI)H.splice(0,2);wall(f,0,W,20.4,24.1,H,lst,.3,.03);for(const h of H){pane(f,h.u,h.y,h.w,h.h,.2);far(220,()=>f.b(.05,h.h,.06,alu,h.u,h.y,-.17))}f.b(W+.2,.18,.2,lst,W/2,20.3,.02);for(const y of[21.4,23.5])jt(f,W/2,y,W,.02,.045)}
  {const f=face(XW1,ZN,PI);f.b(.9,22.5,.2,lst,.45,-2,-.05);f.b(.9,22.5,.2,lst,4.35,-2,-.05);f.b(3,26,.2,metal,2.4,-2,-.03);for(let y=0;y<24;y+=1.45)jt(f,2.4,y,3,.03,.08);for(const u of[1.65,2.4,3.15])jt(f,u,-.1,.02,24,.08);f.b(.9,22.5,.2,lst,18.35,-2,-.05)}
  band(XW0,XW1,ZN,138,24.05,.4,.18,lst);band(XW0,XW1,ZN,138,24.45,.3,.42,lst);band(XW0,XW1,ZN,138,24.75,.16,.5,cop);
  const a=[XW0-.5,-90.7,ZN-.5,137.6],t=[-102.2,-91.3,102.7,137.1],e=24.9,T=28.4;froof([[-91,ZN],[XW1+.4,ZN],[XW1+.4,138.4],[-91,138.4]],24.93,{color:ROOF});froof([[XW0,137],[XW1,137],[XW1,138.4],[XW0,138.4]],24.92,{color:ROOF});
  quad([a[0],e,a[3]],[a[0],e,a[2]],[t[0],T,t[2]],[t[0],T,t[3]],cop);quad([a[0],e,a[2]],[a[1],e,a[2]],[t[1],T,t[2]],[t[0],T,t[2]],cop);quad([a[1],e,a[2]],[a[1],e,a[3]],[t[1],T,t[3]],[t[1],T,t[2]],cop);quad([a[1],e,a[3]],[a[0],e,a[3]],[t[0],T,t[3]],[t[1],T,t[3]],cop);
  froof([[t[0],t[2]],[t[1],t[2]],[t[1],t[3]],[t[0],t[3]]],T,{color:ROOF});band(t[0]+.3,t[1]-.3,t[2]+.3,t[3]-.3,T,.4,.3,cop);
  far(400,()=>{for(const[p,q,r,s]of[[-101.4,104,-92,104],[-92,104,-92,136],[-92,136,-101.4,136],[-101.4,136,-101.4,104]])rail(p,q,r,s,T,{open:1,m:steel});box(1.3,.7,1.3,alu,-100.2,T,110.6);for(const z of[113.5,119,127])cyl(.22,.22,.7,alu,-97,T,z,10)});
  // granite street storey, standing just in front of the campus platform: glass between piers, the street doors and their canopy
  const f=face(-108.12,ZN,-PI/2),W=ZS-ZN,pv=u=>terrain(-109.5,ZN+u),b=3.29,H=[],y1=-.95;
  for(let i=0;i<13;i++){const u=b*(i+.5)+1.3;if(i===5||i===6)continue;const y=pv(u)+.6;H.push({u,y,w:2.5,h:y1-y})}{const u=b*6+1.3;H.push({u,y:pv(u)+.04,w:5.9,h:y1-pv(u)-.04,door:1})}
  wall(f,0,W,-9,0,H,lgr,.09);box(.9,.16,W+.1,lgr,-107.72,-.06,(ZN+ZS)/2);box(.7,2.3,.1,lgr,-107.8,G,ZN);box(18.8,2.25,.3,lgr,(XW0+XW1)/2,G-.05,ZN-.05);box(19,.2,.4,lgr,(XW0+XW1)/2,-.1,ZN-.05);courses(f,0,W,-5.4,-.05,.9,1.645,H,.01);
  for(const h of H){pane(f,h.u,h.y,h.w,h.h,.075);const n=h.door?6:2;far(180,()=>{for(let i=0;i<=n;i++)f.b(.07,h.h,.1,alu,h.u-h.w/2+h.w*i/n,h.y,-.02);f.b(h.w,.07,.1,alu,h.u,h.y+h.h-.07,-.02);f.b(h.w,.07,.1,alu,h.u,h.door?h.y+2.2:h.y,-.02);if(!h.door)f.b(h.w+.2,.1,.16,lgr,h.u,h.y-.1,.04);else for(const q of[-1.1,-.86,.86,1.1])f.b(.03,.5,.05,steel,h.u+q,h.y+.9,.05)})}
  {const u=b*6+1.3;f.b(6.8,.14,1.5,steel,u,-.86,.75);for(const q of[-3.1,3.1])bar(f.p(u+q,.45,.72),f.p(u+q,-.75,1.4),.025,steel);}}

 // ---- the Hub: a glass wall hung in front of six ramps that climb half a floor at a time between the two wings
 {const x0=XW1,x1=XE0,W=x1-x0,cx=(x0+x1)/2,zc=98.9,top=13.8,xE=-60.6,xW=-87,E=[G,1.9,5.9,9.9],Wl=[-.1,3.9,7.9];
  box(W,top-G,.3,hub,cx,G,104.75);box(.3,top-G,5.7,hub,x0+.15,G,101.75);box(.3,top-G,5.7,hub,x1-.15,G,101.75);box(W,.06,5.7,concrete,cx,G,101.75);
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
  // raking trusses that carry the roof strip, a V every other pane, seen through the top of the wall
  for(let i=0;i<=20;i++){const x=x0+W*i/20;bar([x,13.55,99.1],[x,11.75,101.7],.045,steel,6);if(i<20){const k=i%2?1:0;bar([x+W*k/20,13.4,99.2],[x+W*(1-k)/20,11.9,101.6],.035,steel,5)}}box(W,.16,.16,steel,cx,11.7,101.7);
  // the roof behind, with its field of square skylights
  froof([[x0,101.8],[x1,101.8],[x1,113.4],[x0,113.4]],top,{color:ROOF});{const L=[];for(let i=0;i<8;i++)for(let j=0;j<4;j++)L.push([x0+2.6+i*3.45,top+.3,103.5+j*2.6]);inst(new THREE.BoxGeometry(1.5,.6,1.5),alu,L);inst(new THREE.CylinderGeometry(0,.93,.4,4).rotateY(Math.PI/4),gblk,L.map(p=>[p[0],p[1]+.52,p[2]]))}
  // rail along the moat
  rail(x0+.3,97.75,x1-.3,97.75,G,{h:1.05});
  addSolid([[x0,98.75],[x1,98.75],[x1,ZS],[x0,ZS]],G-1,top)}

 // ---- the middle of the building: the set-back top storey, the service court behind, the low link on Broadway
 {const P18=[[-88.6,113.4],[-59,113.4],[-59,107.4],[-50.4,107.4],[-50.4,137.7],[-59,137.7],[-59,132],[-88.6,132]];
  for(let i=0;i<P18.length;i++){const a=P18[i],b=P18[(i+1)%P18.length],W=Math.hypot(b[0]-a[0],b[1]-a[1]),f=face(b[0],b[1],Math.atan2(b[1]-a[1],-(b[0]-a[0])));f.b(W,4.2,.2,metal,W/2,13.75,-.1);f.b(W+.1,.14,.3,alu,W/2,17.95,-.08);for(let u=1.45;u<W-.2;u+=1.45)jt(f,u,13.8,.025,4.1,.01);jt(f,W/2,15.9,W,.02,.01);
   if(W>9)for(const t of W>25?[.2,.75]:[.28,.62]){f.b(1.7,1.5,.08,pl('#5f6a72',.6,.3),W*t,15.4,.02);far(150,()=>{for(let k=0;k<7;k++)f.b(1.7,.03,.05,alu,W*t,15.5+k*.2,.07)})}}froof(P18,18,{color:ROOF});
  fwall([-59,132],[-88.6,132],3,13.8,{...bk,L:1.9,fh:4,bay:3.7});fwall([-59,137.7],[-59,132],3,13.8,{...bk,L:1.9,fh:4,bay:3.1});fwall([-59,ZS],[-59,137.7],3,14.3,{...bk,L:1.9,fh:4,bay:3.3});
  froof([[-88.6,132],[-59,132],[-59,ZS],[-88.6,ZS]],3,{color:[.2,.195,.185]});for(const[x,z,w,d]of[[-84,140,3,2],[-78.5,140,2.4,2],[-71,140.2,4,2.2],[-64.5,138,2.2,3]])box(w,1.5,d,alu,x,3,z);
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
  ltr(['ALFRED LERNER HALL'],4.9,.42,-48.3,1.48,ZN-.03,Math.PI,150,{color:'#3d2f20',shade:'#fff4'});ltr(['ALFRED LERNER HALL'],4.6,.4,x1+.03,1.48,102.3,Math.PI/2,150,{color:'#3d2f20',shade:'#fff4'});
  box(8.7,.1,6.8,concrete,-48.2,1.04,102.1);box(1.7,.1,4.2,concrete,-44.9,1.04,107.2);
  // doors: aluminium storefronts set back under the lintel on both faces
  box(7.3,3.35,.08,wg,-48.95,G,100.3);box(.08,3.35,4.2,wg,-45.3,G,102.4);box(7.5,.5,.3,lst,-48.95,1.1-.05,100.45);
  far(180,()=>{for(const x of range(-52.55,-45.35,9))box(.07,3.35,.14,alu,x,G,100.25);for(const y of[G+.02,G+2.35,1.0])box(7.3,.07,.14,alu,-48.95,y,100.25);for(const z of range(100.35,104.45,5))box(.14,3.35,.07,alu,-45.25,G,z);for(const y of[G+.02,G+2.35,1.0])box(.14,.07,4.2,alu,-45.25,y,102.4)});
  far(60,()=>{for(const x of[-50.55,-50.05,-48.75,-48.25,-46.95,-46.45])box(.03,.5,.05,steel,x,G+.85,100.17);for(const z of[101.2,101.6,103.2,103.6])box(.05,.5,.03,steel,-45.17,G+.85,z)});
  // back wall of the east porch with the auditorium's name
  box(.35,3.4,3.9,lst,-45.5,G,107.05);box(.4,.9,3.9,lgr,-45.49,G,107.05);ltr(['ROONE ARLEDGE','AUDITORIUM AND CINEMA'],2.7,.5,-45.3,G+2.15,107.05,Math.PI/2,150,{color:'#3d2f20',shade:'#fff4'});
  // the recess above: terrace, curtain wall, the glass drum, the brick drum at the corner, one concrete column
  box(8.3,.3,2.1,concrete,-48.45,T0-.3,100.03);box(2.05,.3,14,concrete,-45.3,T0-.3,106.03);
  box(6.3,T1-T0,.1,wg,-49.45,T0,101.05);box(.1,T1-T0,12.3,wg,-46.3,T0,107.15);box(2.5,T1-T0,.4,rbk,-45.05,T0,113.2);
  far(220,()=>{for(const x of range(-52.6,-46.3,5))box(.08,T1-T0,.16,alu,x,T0,100.98);for(let k=0;k<=5;k++)box(6.3,.08,.16,alu,-49.45,T0+k*1.585,100.98);for(const z of range(101,113,9))box(.16,T1-T0,.08,alu,-46.23,T0,z);for(let k=0;k<=5;k++)box(.16,.08,12,alu,-46.23,T0+k*1.585,107)});
  cyl(2.2,2.2,T1-T0,wg,-46.3,T0,106.3,32);far(220,()=>{for(let k=0;k<=5;k++)cyl(2.25,2.25,.08,alu,-46.3,T0+k*1.585,106.3,32);for(let i=-3;i<=3;i++){const a=i*.42;cyl(.04,.04,T1-T0,alu,-46.3+2.25*Math.cos(a),T0,106.3+2.25*Math.sin(a),6)}});
  cyl(1.05,1.05,T1-T0,rbk,-44.9,T0,99.6,32);cyl(1.1,1.1,.22,rbk,-44.9,T0,99.6,32);cyl(.5,.5,T1-T0,concrete,-44.75,T0,110.7,20);
  rail(-52.5,98.75,-46.05,98.75,T0,{h:1.05,m:steel,open:1});rail(-44.05,100.75,-44.05,112.9,T0,{h:1.05,m:steel,open:1});
  far(120,()=>{for(const h of[.2,.34,.62,.76,.9]){box(6.45,.02,.02,steel,-49.28,T0+h,98.75);box(.02,.02,12.15,steel,-44.05,T0+h,106.83)}});
  // top storey over the recess, and its soffit
  box(8.77,.4,2.6,lst,-48.2,T1,99.83);box(2.57,.4,14.6,lst,-45.12,T1,105.83);
  {const N=face(x1,ZN,PI),E=face(x1,ZS,PI/2),WE=ZS-ZN,HN=[1.5,3.95,6.4].map(u=>({u,y:11.25,w:1,h:2})),HE=[];for(let i=0;i<16;i++)HE.push({u:WE-1.5-i*2.86,y:11.25,w:1.05,h:2});
   wall(N,0,8.8,T1,14.3,HN,lst,.35);wall(E,0,WE,T1,14.3,HE,lst,.35);for(const[f,H,W]of[[N,HN,8.8],[E,HE,WE]]){for(const h of H){pane(f,h.u,h.y,h.w,h.h,.22);far(200,()=>{f.b(.06,h.h,.07,alu,h.u-h.w/2+.03,h.y,-.18);f.b(.06,h.h,.07,alu,h.u+h.w/2-.03,h.y,-.18);f.b(h.w,.06,.07,alu,h.u,h.y+h.h-.06,-.18);f.b(h.w+.1,.05,.12,alu,h.u,h.y-.03,.02)})}f.b(W+.1,.2,.16,lst,W/2,14.12,.02);for(let y=T1+.6;y<14;y+=.52)for(const[a,b]of H.reduce((q,h)=>y>h.y&&y<h.y+h.h?[...q.slice(0,-1),[q[q.length-1][0],h.u-h.w/2],[h.u+h.w/2,W]]:q,[[0,W]]).filter(q=>q[1]-q[0]>.05))jt(f,(a+b)/2,y,b-a,.016)}}
  // east wall south of the recess: limestone ground floor with a granite plinth, two storeys of brick, the limestone top
  {const f=face(x1,ZS,PI/2),W=ZS-109.1,H=[];for(let i=0;i<9;i++)H.push({u:W-2.9-i*3.72,y:-1.4,w:1.5,h:2.9});wall(f,0,W,G-1,T0,H,lst,.4);for(const h of H){pane(f,h.u,h.y,h.w,h.h,.24);far(180,()=>{for(const q of[-1,1])f.b(.07,h.h,.08,alu,h.u+q*(h.w/2-.03),h.y,-.2);f.b(h.w,.07,.08,alu,h.u,h.y,-.2);f.b(h.w,.07,.08,alu,h.u,h.y+h.h-.07,-.2)})}for(let i=0;i<=9;i++)jt(f,W-1.04-i*3.72,G+.85,.02,3.3);for(const y of[.25])for(let i=0;i<=9;i++)jt(f,W-1.04-i*3.72,y,2.1,.02)}box(.14,.85,35.2,lgr,x1+.03,G,126.7);box(.2,.22,30.9,lst,x1+.06,T0-.22,128.85);
  fwall([x1,113.4],[x1,ZS],T0,T1,{...bk,L:T0,fh:4,bay:2.86,H:8.75});fwall([x1,ZS],[-49.9,ZS],G-1,14.3,{...bk,L:G,fh:4,bay:3});
  froof([[x0,ZN],[x1,ZN],[x1,ZS],[x0,ZS],[x0,137.7],[-50.4,137.7],[-50.4,107.4],[x0,107.4]],13.8,{color:ROOF});
  addSolid([[x0,ZN],[-52.6,ZN],[-52.6,100.3],[-45.3,100.3],[-45.3,105.4],[x1,105.4],[x1,ZS],[x0,ZS]],G-1,14.3);
  // the planted bed with a small tree, against the ground-floor windows south of the porch
  {const a=-43.68,b=-41.5,c=114,d=119.4;for(const[w,q,x,z]of[[b-a,.22,(a+b)/2,c],[b-a,.22,(a+b)/2,d],[.22,d-c,b,(c+d)/2]])box(w,.75,q,lgr,x,G-.4,z);box(b-a,.6,d-c,dark,(a+b)/2,G-.34,(c+d)/2);
   const g=new THREE.IcosahedronGeometry(.34,2),q=g.attributes.position;for(let i=0;i<q.count;i++){const k=1+.16*Math.sin(q.getX(i)*23+q.getZ(i)*17)*Math.sin(q.getY(i)*21);q.setXYZ(i,q.getX(i)*k,q.getY(i)*k,q.getZ(i)*k)}g.computeVertexNormals();const L=[],F=[];let s=3;const rn=()=>(s=s*16807%2147483647)/2147483647;
   for(let i=0;i<34;i++){const x=a+.35+rn()*(b-a-.7),z=c+.35+rn()*(d-c-.7);if(Math.hypot(x+42.5,z-116.6)<.3)continue;L.push([x,G+.42,z,rn()*6,.8+rn()*.5,.7+rn()*.5,.8+rn()*.5]);for(let j=0;j<16;j++){const t=rn()*6.28,r=rn()*.32;F.push([x+r*Math.cos(t),G+.68+rn()*.12-r*.3,z+r*Math.sin(t)])}}
   inst(g,hedgeM,L);far(45,()=>inst(new THREE.IcosahedronGeometry(.035,0),pl('#8f6bb0',.8,0),F));solid(a,b+.1,c-.1,116.1,G-1,G+.6);solid(a,b+.1,117.1,d+.1,G-1,G+.6)}
  // litter bins by the doors
  for(const x of[-53.4,-54.25,-55.1]){cyl(.3,.26,.92,iron,x,G,97.75,14);cyl(.32,.32,.05,iron,x,G+.92,97.75,14);solid(x-.3,x+.3,97.45,98.05,G-1,G+1)}}

 // ---- bicycle racks against the Broadway wing, on the walk in from the gate
 far(200,()=>{for(let i=0;i<11;i++){const x=-104.5+i*1.25;tube([[x,G,97.95],[x,G+.82,97.95],[x,G+.86,97.6],[x,G+.82,97.2],[x,G,97.2]],.024,steel,6)}
  const tyre=pl('#16171a',.8,0);for(const[x,c]of[[-104.2,'#b9302b'],[-101.7,'#2a5d8c'],[-99.3,'#1c1c1c'],[-95.5,'#d8d2c4'],[-94.2,'#2f6b3a']]){const m=pl(c,.5,.3);for(const z of[97.05,98.07])add(new THREE.TorusGeometry(.33,.022,6,20),tyre,x+.07,G+.35,z,{ry:Math.PI/2});
   for(const[a,b]of[[[97.05,.35],[97.42,.82]],[[97.42,.82],[97.95,.78]],[[97.95,.78],[98.07,.35]],[[97.42,.82],[97.6,.33]],[[97.6,.33],[97.95,.78]],[[97.6,.33],[97.05,.35]],[[97.95,.78],[97.98,.98]],[[97.42,.82],[97.38,.93]]])bar([x+.07,G+a[1],a[0]],[x+.07,G+b[1],b[0]],.016,m,5);box(.08,.04,.24,tyre,x+.07,G+.92,97.36);box(.42,.025,.03,tyre,x+.07,G+.97,97.98)}});
 solid(-105,-91.5,97,98.1,G-1,G+.9);

 // ---- the 115th Street gate: granite piers, iron fence, two leaves standing open
 {const x=-107.6;for(const z of[91.3,96.5]){box(1,3.3,1,gran,x,G-.6,z);box(1.2,.24,1.2,gran,x,G+2.7,z);box(1.24,.5,1.24,gran,x,G-.6,z);add(new THREE.CylinderGeometry(0,.72,.5,4).rotateY(Math.PI/4),gran,x,G+3.19,z);solid(x-.5,x+.5,z-.5,z+.5,G-2,G+3)}
  fence([[x,89.4],[x,90.8]],{h:2.3,y:G,base:.5});fence([[x,97],[x,98.4]],{h:2.3,y:G,base:.5});fence([[x+.15,91.85],[x+2.3,91.85]],{h:2.3,y:G+.08});fence([[x+.15,95.95],[x+2.3,95.95]],{h:2.3,y:G+.08})}

 flush();
}
