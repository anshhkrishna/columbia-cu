// Barnard Quad: Brooks Hall (Charles Rich, 1907) on 116th Street, Hewitt Hall (McKim, Mead & White, 1925) on Claremont Avenue,
// and the Arthur Ross Courtyard they enclose. Measured from the 2024 aerial photo and the survey outlines.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,lines,decal,rail,fence,lamps,bench,hedge,far,fwall,fring,froof,lime,gran,smooth,step,brick,glass,dkb,copper,iron,dark,wood,wood2,globe,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,inside,terrain,groundAt} from '../kit.js';
import {parts} from './index.js';

// ---- the numbers everything hangs on
const CT=.3,F1=.9;                                   // courtyard paving, first-floor (terrace) level
const HX0=-214.6,HX1=-201.3,HZ0=-68.1,HZ1=-8.3;      // Hewitt: west wall, east (court) wall, north end, south end on 116th
const BX0=-201.3,BX1=-168.7,BZ0=-22,BZ1=-8.9,BC=-185; // Brooks: Hewitt junction, party wall to Reid, court wall, 116th wall, centre line
const HC=-39.7;                                      // centre line of Hewitt's court front (z)
const EV=24.25,RG=27.3;                              // eave and ridge of the copper roofs
const HF=3.2,hF=k=>F1+HF*(k-1);                      // Hewitt storeys 1..7
const bF=[0,F1,4.9,8.2,11.5,14.8,18.1,21.4];         // Brooks floor levels 1..7 (the 7th is the attic storey above the main cornice)
const cH=[.2,.076,.055],cB=[.185,.078,.058],cS=[.27,.118,.08]; // brick: Hewitt, Brooks (darker Harvard brick), Sulzberger
// the part of the survey block called "Brooks Hall" that is really Reid Hall and its link (east of Brooks)
const REID=[[-168.7,-22.1],[-165.1,-22.1],[-165.2,-37.8],[-154,-37.8],[-153.7,-8.7],[-165,-8.7],[-165,-9.1],[-168.7,-9.1]];

export const drop=[/^Brooks Hall/,/^Hewitt/,[-207,-40]];
// the courtyard is one level; the survey terrain smears the drop to Claremont Avenue across it
export const level=[[-206,-61,-164,-19,CT]];
export const slabs=[
 {x0:-201.3,x1:-199.1,z0:-57.4,z1:-25.6,y0:F1},                       // Hewitt terrace
 {x0:-201.3,x1:-165.2,z0:-25.6,z1:-18.3,y0:F1},                         // Brooks terrace and porch floor
 {x0:-199.1,x1:-197.9,z0:HC-2.6,z1:HC+2.6,y0:F1,y1:CT,ax:'x',steps:4}, // steps down from Hewitt's door
 {x0:BC-2.6,x1:BC+2.6,z0:-26.8,z1:-25.6,y0:CT,y1:F1,ax:'z',steps:4},  // steps up to Brooks' porch
];
export const places=[
 ['Brooks Hall',-185,-16,22,'Barnard\'s first dormitory, by Charles Rich, 1907. Its columned porch faces the courtyard, its back is to 116th Street.'],
 ['Hewitt Hall',-208,-40,22,'McKim, Mead & White, 1925. Red Harvard brick under a copper roof, along Claremont Avenue.'],
 ['Arthur Ross Courtyard',-184,-41,17,'The lawn and brick court inside the Barnard Quad.'],
];
export const stops=[['Barnard Quad',-176,-46,2.2]];
export const trees=[[-196.3,-50.6,11,1],[-193.2,-48.2,9.5,0],[-196.2,-44,8.5,1],[-194.5,-31,10,0],[-175.2,-31.5,9,1],[-173.5,-49.5,10,0]];

// ---- the ground
export function paint(g,{R,Gs,Br,Gn,Cn}){
 R(Gn,-201.3,-57.4,-165.2,-21.9);
 // north band: brick panels between stone bars, under the low wing
 for(let x=-200.9;x<-169;x+=4)if(Math.abs(x+1.45+179.3)>1.9)R(Br,x,-57,Math.min(x+2.9,-168),-54.4);
 // brick groves in the north corners, the big brick square on the axis
 R(Br,-201.3,-52.8,-191.2,-46);R(Br,-178.8,-52.8,-168,-46);
 R(Br,-189.2,-52,-180.8,-47);
 // lawn either side of the brick walk that runs to Brooks' porch
 R(Gs,-196.4,-45.8,-173.6,-28.6);R(Gn,-188,-45.8,-182,-28.6);R(Br,-187.4,-43,-182.6,-28.6);
 // stone bars set in the grass (the ladder walks)
 for(let x=-192;x<-187.9;x+=1)R(Gn,x,-45.6,x+.62,-44.3);for(let x=-181.7;x<-177.8;x+=1)R(Gn,x,-45.6,x+.62,-44.3);
 for(let z=-43.6;z<-39.8;z+=1){R(Gn,-191.7,z,-190,z+.62);R(Gn,-180,z,-178.3,z+.62)}
 for(let z=-38.6;z<-30;z+=1.15){R(Gn,-193.2,z,-192.3,z+.6);R(Gn,-177.7,z,-176.8,z+.6)}
 // 116th Street and Claremont Avenue: planted areas behind the railings
 R(Gs,-201.2,-8.85,-168.8,-7.5);R(Gs,-216.1,-67.5,-214.65,-9);
}

// ---- small helpers
// Small detail is hidden beyond NEAR metres. It is this far because the model is also looked at from across the courtyard and the avenue,
// and the whole part is only a few tens of thousands of triangles.
const NEAR=300;
const V3=(a)=>new THREE.Vector3(...a);
// a flat face from 3D corner points (convex), facing the side `up` points to
const face=(P,m,up=[0,1,0],o)=>{const c=[0,0,0];P.forEach(p=>{c[0]+=p[0]/P.length;c[1]+=p[1]/P.length;c[2]+=p[2]/P.length});const n=V3(P[1]).sub(V3(P[0])).cross(V3(P[2]).sub(V3(P[0])));const fl=n.dot(V3(up))<0,v=[];
 for(let i=1;i<P.length-1;i++)for(const q of fl?[P[0],P[i+1],P[i]]:[P[0],P[i],P[i+1]])v.push(q[0]-c[0],q[1]-c[1],q[2]-c[2]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return add(g,m,c[0],c[1],c[2],o)};
// standing seams on a roof face: P[0]->P[1] is the eave, ribs run up the slope every `sp` metres
const seams=(P,m,sp=.62)=>{const e=V3(P[1]).sub(V3(P[0]));e.y=0;e.normalize();const S=P.map(p=>(p[0]-P[0][0])*e.x+(p[2]-P[0][2])*e.z),s0=Math.min(...S),s1=Math.max(...S);
 for(let s=s0+sp/2;s<s1;s+=sp){const H=[];for(let i=0;i<P.length;i++){const j=(i+1)%P.length;if((S[i]-s)*(S[j]-s)<0){const t=(s-S[i])/(S[j]-S[i]);H.push([P[i][0]+(P[j][0]-P[i][0])*t,P[i][1]+(P[j][1]-P[i][1])*t+.03,P[i][2]+(P[j][2]-P[i][2])*t])}}if(H.length===2&&V3(H[0]).distanceTo(V3(H[1]))>.4)bar(H[0],H[1],.028,m,4)}};
const roofFace=(P,m)=>{face(P,m);far(NEAR,()=>seams(P,m))};
// a moulding along a wall line a->b (listed so the wall faces the same way fwall would draw it): h high, d proud of the wall
const run=(a,b,y,h,d,m,ext=0,o={})=>{const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;const q=d/2+(o.off||0);return box(len+2*ext,h,d,m,(a[0]+b[0])/2+nx*q,y,(a[1]+b[1])/2+nz*q,{ry:Math.atan2(-dz,dx),...o})};
// points along a wall line, pushed out by `off`
const along=(a,b,sp,off,y,e0=0)=>{const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len,n=Math.max(1,Math.round((len-2*e0)/sp)),ry=Math.atan2(-dz,dx),L=[];for(let i=0;i<=n;i++){const t=(e0+(len-2*e0)*i/n)/len;L.push([a[0]+dx*t+nx*off,y,a[1]+dz*t+nz*off,ry])}return L};
// a local frame: design facing +z at the origin, stand it at (cx,cz) turned by ry
const frame=(cx,cz,ry)=>{const p=M4(cx,cz,ry);return{p,ry,b:(w,h,d,m,x,y,z,o={})=>box(w,h,d,m,...p(x,y,z),{ry,...o}),c:(r0,r1,h,m,x,y,z,s=16)=>cyl(r0,r1,h,m,...p(x,y,z),s)}};

const limeD=stone(1,'#a59a84',{flood:.1,k:.5,bump:.5}),tileR=stone(4,'#7e3d27',{scale:.3,k:.6,bump:.7}),blindM=plain('#b4b2a8',.9),oak=stone(3,'#4d3421',{scale:.9,k:.6}),
 glassL=pmat('lglassBQ',{params:{color:'#27323a',roughness:.08,metalness:.2},body:'gE=mix(vec3(1.,.62,.3),vec3(1.,.8,.55),vn(vWP.xy*.4))*uNight*.7*(.35+.8*vn(floor(vWP.xz*.5)+floor(vWP.y*.35)));'}),bistroG=plain('#1f3328',.5,.3),bronzeP=plain('#4a3b22',.45,.6),
 // the Sulzberger wing's materials, the same recipes barnard-sulzberger.js uses
 sbS=stone(0,'#7c5a49',{scale:.42}),sbD=stone(0,'#5a4a43',{scale:.42}),sbL=stone(0,'#5a3329',{scale:.42}),sCast=stone(1,'#c4baa4',{k:.45,bump:.3,flood:.05}),sLead=stone(3,'#5c6b68',{k:.5,bump:.2,rough:.5,metal:.3}),copD=stone(3,'#5f8576',{k:.5,bump:.2,rough:.7}),frameG=plain('#2c3a33',.6,.1),white=plain('#d9d6cc',.7),alu0=plain('#b9a36a',.35,.8),teak=stone(3,'#8d7a5c',{scale:.9,k:.6}),potM=stone(3,'#a9573a',{k:.6,bump:.3}),leafM=stone(7,'#3f5a26',{scale:.7,k:.9,bump:1.2});

// classical cornice along a list of wall lines: bed mould, modillion blocks, corona, cymatium. k scales it; top comes out at y+1.0k
const cornice=(W,y,k,m,o={})=>{const mod=[];for(const[a,b]of W){run(a,b,y,.3*k,.14*k,m,.14*k);run(a,b,y+.3*k,.2*k,.3*k,m,.3*k);run(a,b,y+.62*k,.2*k,.78*k,m,.78*k);run(a,b,y+.82*k,.18*k,.9*k,m,.9*k);if(!o.plain)mod.push(...along(a,b,.62*k,.52*k,y+.5*k,.2))}
 if(mod.length)far(o.far||NEAR,()=>inst(new THREE.BoxGeometry(.2*k,.22*k,.44*k),m,mod))};


// roof dormer: front face at (x,z) looking along ry, sill at y. o:{w,h,ph pediment height,dep,hip (pyramid roof instead of a pediment),n panes}
const dormer=(x,z,ry,y,o={})=>{const f=frame(x,z,ry),w=o.w||2,h=o.h||1.7,ph=o.ph||.7,dep=o.dep||4.2,n=o.n||2;
 f.b(w,h,dep,copper,0,y,-dep/2);f.b(w+.3,.16,dep+.2,copD,0,y+h,-dep/2+.1);
 if(o.hip)add(new THREE.CylinderGeometry(0,.7071,1,4,1).rotateY(Math.PI/4),copper,...f.p(0,y+h+.16+ph/2,-dep/2+.1),{ry,s:[w+.3,ph,dep+.2]});
 else{prism([[-w/2-.2,0],[w/2+.2,0],[0,ph]],dep+.2,copper,...f.p(0,y+h+.16,-dep/2+.1),{ry});far(NEAR,()=>{prism([[-w/2+.12,.1],[w/2-.12,.1],[0,ph-.12]],.06,copD,...f.p(0,y+h+.16,.2),{ry})})}
 const pw=(w-.36-(n-1)*.14)/n;for(let i=0;i<n;i++){const px=-w/2+.18+pw/2+i*(pw+.14);f.b(pw,h-.42,.08,glassL,px,y+.24,.02);far(NEAR,()=>{f.b(pw+.04,.05,.1,frameG,px,y+.24+(h-.42)/2,.03)})}
 far(NEAR,()=>{f.b(w+.1,.14,.16,copD,0,y+.06,.06)})};
// brick chimney stack with a limestone cap, standing from y0 to y1
const chimney=(x,z,w,d,y0,y1,m=brick)=>{box(w,y1-y0,d,m,x,y0,z);box(w+.24,.22,d+.24,lime,x,y1-.5,z);box(w+.12,.28,d+.12,lime,x,y1,z);box(w-.3,.06,d-.3,dark,x,y1+.28,z)};
// a lantern on an iron post (Hewitt's door) or on a wall bracket
const lantern=(x,y,z,post=2.3)=>{if(post){cyl(.045,.06,post,iron,x,y,z,8);cyl(.11,.14,.12,iron,x,y,z,10)}const t=y+post;box(.3,.05,.3,iron,x,t,z);box(.24,.4,.24,globe,x,t+.05,z);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])box(.03,.4,.03,iron,x+a*.125,t+.05,z+b*.125);add(new THREE.ConeGeometry(.24,.2,4).rotateY(Math.PI/4),iron,x,t+.55,z);cyl(.02,.02,.1,iron,x,t+.65,z,6)};
// a window made by hand where the wall shader has none: glass, a blind part-way down, dark sashes, limestone sill and lintel. Local frame f, centre x, sill y.
const win=(f,x,y,w,h,z,o={})=>{f.b(w,h,.08,glassL,x,y,z-.02);const bl=o.blind??(.22+.4*Math.abs(Math.sin(x*12.9+y*78.2)));if(bl>.01)f.b(w-.1,h*bl,.02,blindM,x,y+h*(1-bl)-.04,z+.025,{noShadow:1});if(!o.bare){f.b(w+.36,.16,.12,lime,x,y-.16,z+.02);f.b(w+.3,.26,.1,lime,x,y+h,z)}if(o.sill)f.b(w+.22,.11,.1,sCast,x,y-.11,z+.03);
 far(NEAR,()=>{f.b(w,.06,.05,frameG,x,y+h*.5,z+.035);for(const s of[-1,1])f.b(.06,h,.05,frameG,x+s*(w/2-.03),y,z+.035);f.b(w,.06,.05,frameG,x,y,z+.035);f.b(w,.06,.05,frameG,x,y+h-.06,z+.035);if(o.v)for(let i=1;i<=o.v;i++)f.b(.05,h,.05,frameG,x-w/2+w*i/(o.v+1),y,z+.035)})};
// iron balcony or area railing along a polyline [[x,z],...] at height y: two rails and square pickets
const irail=(pts,y,h=1,sp=.125)=>{const P=[];for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],len=Math.hypot(c-a,d-b),ry=Math.atan2(-(d-b),c-a),n=Math.max(1,Math.round(len/sp));for(const[q,t]of[[.06,.04],[h-.05,.06]])box(len+.05,t,.05,iron,(a+c)/2,y+q,(b+d)/2,{ry});for(let i=0;i<=n;i++)P.push([a+(c-a)*i/n,y+h/2,b+(d-b)*i/n,ry]);cyl(.03,.03,h+.08,iron,a,y,b,6);if(k===pts.length-2)cyl(.03,.03,h+.08,iron,c,y,d,6)}inst(new THREE.BoxGeometry(.024,h,.024),iron,P)};
// the corners of a local-frame rectangle as [x,z] points, for railings round three sides of a balcony
const U=(f,x0,x1,z0,z1)=>[[x0,z0],[x0,z1],[x1,z1],[x1,z0]].map(p=>{const q=f.p(p[0],0,p[1]);return[q[0],q[2]]});

export default function build(){
 const others=parts.find(p=>p.name==='barnard-sulzberger'),theyDrop=!!others&&(others.m.drop||[]).some(d=>d instanceof RegExp?d.test('Brooks Hall'):inside(d[0],d[1],REID));

 // ================= HEWITT HALL =================
 {const S=61,SW=7; // facade seeds: the street sides (seed > 45) get a one-storey limestone base
  const hw=(a,b,o={})=>fwall(a,b,-9,EV,{kind:0,color:cH,L:o.low?1.05-2*HF:1.05,H:EV-(o.low?1.05-2*HF:1.05),fh:HF,bay:o.bay||2.35,seed:o.low?S:SW});
  // court (east) front: six bays, the limestone centre, six bays, and the bay in the notch beside Brooks
  hw([HX1,-57.4],[HX1,HC-3.2]);hw([HX1,HC-3.2],[HX1,HC+3.2],{bay:99});hw([HX1,HC+3.2],[HX1,-22.1]);hw([HX1,-22.1],[HX1,-18.4]);
  // Claremont (west) front, south to north, with the 7.5 m centre under the big roof dormer
  hw([HX0,HZ1],[HX0,-34.6],{low:1});hw([HX0,-34.6],[HX0,-42.1],{low:1,bay:2.4});hw([HX0,-42.1],[HX0,HZ0],{low:1});
  hw([HX1,HZ1],[HX0,HZ1],{low:1,bay:2.6});hw([HX0,HZ0],[HX1,HZ0],{low:1,bay:2.6}); // 116th Street end, north end
  addSolid([[HX0,HZ0],[HX1,HZ0],[HX1,HZ1],[HX0,HZ1]],-12,EV);
  // belt courses and the main cornice, all four sides
  const RW=[[[HX1,-57.4],[HX1,-18.4]],[[HX0,HZ1],[HX0,HZ0]],[[HX1,HZ1],[HX0,HZ1]],[[HX0,HZ0],[HX1,HZ0]]];
  for(const[a,b]of RW){run(a,b,hF(3)-.12,.42,.14,lime,.14);run(a,b,hF(3)+.3,.1,.2,lime,.2);run(a,b,hF(7)-.12,.3,.12,lime,.12);run(a,b,hF(7)+.18,.14,.26,lime,.26)}
  cornice(RW,EV-.95,1,lime);
  // hipped copper roof with standing seams; the south hip runs into Brooks' roof
  const xr=(HX0+HX1)/2,rn=(HX1-HX0)/2,o=.6,e=EV+.08,x0=HX0-o,x1=HX1+o,z0=HZ0-o,z1=HZ1+o,za=z0+rn+o,zb=z1-rn-o;
  roofFace([[x1,e,z1],[x1,e,z0],[xr,RG,za],[xr,RG,zb]],copper);roofFace([[x0,e,z0],[x0,e,z1],[xr,RG,zb],[xr,RG,za]],copper);roofFace([[x1,e,z0],[x0,e,z0],[xr,RG,za]],copper);roofFace([[x0,e,z1],[x1,e,z1],[xr,RG,zb]],copper);
  bar([xr,RG+.05,za],[xr,RG+.05,zb],.09,copD,6);for(const[a,b]of[[x1,z0],[x0,z0]])bar([a,e+.05,b],[xr,RG+.05,za],.07,copD,6);for(const[a,b]of[[x1,z1],[x0,z1]])bar([a,e+.05,b],[xr,RG+.05,zb],.07,copD,6);
 }

 // ================= BROOKS HALL =================
 {const sd=23,P0=BC-14.6,P1=BC-8.6,P2=BC+8.6,P3=BC+14.6,PZ=BZ0-.6,NZ=-18.4;
  // three stacked strips: basement + tall first floor, floors 2-6, attic storey above the cornice
  const bw=(a,b,o={})=>{const y0=o.y0??-9,q={kind:1,color:cB,seed:sd,bay:o.bay||2.5,H:999};fwall(a,b,y0,bF[2],{...q,L:-3.975,fh:4.15,base:o.blind?.01:5.3,bay:o.g??q.bay});fwall(a,b,bF[2],bF[7],{...q,L:.95,fh:3.3,base:.01});fwall(a,b,bF[7],EV,{...q,L:17.65,fh:3,base:.01})};
  // court (north) front, west to east: notch, pavilion, two bays, blank centre for the frontispiece, two bays, pavilion, notch
  bw([BX0,NZ],[P0,NZ],{bay:99});bw([P0,NZ],[P0,PZ],{bay:99});bw([P0,PZ],[P1,PZ],{bay:3});bw([P1,PZ],[P1,BZ0],{bay:99});
  bw([P1,BZ0],[BC-3.1,BZ0],{bay:2.7});bw([BC-3.1,BZ0],[BC,BZ0],{bay:99});bw([BC,BZ0],[BC+3.1,BZ0],{bay:99});bw([BC+3.1,BZ0],[P2,BZ0],{bay:2.7});
  bw([P2,BZ0],[P2,PZ],{bay:99});bw([P2,PZ],[P3,PZ],{bay:3});bw([P3,PZ],[P3,NZ],{bay:99});bw([P3,NZ],[BX1,NZ],{bay:99});
  // party wall to Reid, then 116th Street east to west: thirteen bays, the end pairs treated as pavilions
  bw([BX1,NZ],[BX1,BZ1],{bay:99});
  {const n=13,w=(BX1-BX0)/n,cut=[0,2,4,6,7,9,11,13];for(let i=0;i<cut.length-1;i++)bw([BX1-cut[i]*w,BZ1],[BX1-cut[i+1]*w,BZ1],{bay:w*.98})}
  addSolid([[BX0,NZ],[P0,NZ],[P0,PZ],[P1,PZ],[P1,BZ0],[P2,BZ0],[P2,PZ],[P3,PZ],[P3,NZ],[BX1,NZ],[BX1,BZ1],[BX0,BZ1]],-12,EV);
  const NW=[[[BX0,NZ],[P0,NZ]],[[P0,PZ],[P1,PZ]],[[P1,BZ0],[P2,BZ0]],[[P2,PZ],[P3,PZ]],[[P3,NZ],[BX1,NZ]]],SWL=[[[BX1,BZ1],[BX0,BZ1]]],RET=[[[P0,NZ],[P0,PZ]],[[P1,PZ],[P1,BZ0]],[[P2,BZ0],[P2,PZ]],[[P3,PZ],[P3,NZ]]];
  // belt course over the first floor, bracketed main cornice under the attic storey, eaves cornice
  for(const[a,b]of[...NW,...SWL,...RET]){run(a,b,bF[2]-.2,.4,.16,lime,.16);run(a,b,bF[3]-.12,.22,.1,lime,.1)}
  cornice([...NW,...SWL,...RET],bF[7]-.75,1.15,lime);cornice([...NW,...SWL,...RET],EV-.7,.75,lime,{plain:1});for(const x of[(BX0+P0)/2,(P3+BX1)/2])box(P0-BX0,.3,4.4,lime,x,EV-.25,(NZ+PZ)/2);
  // hipped copper roof; its west end runs into Hewitt's
  const o=.6,e=EV+.08,zr=(BZ0+BZ1)/2,rn=(BZ1-BZ0)/2+o,zn=PZ-o,zs=BZ1+o,xe=BX1+o,xw=(HX0+HX1)/2;
  roofFace([[BX0,e,BZ0-o],[xe,e,BZ0-o],[xe-rn,RG,zr],[xw,RG,zr]],copper);roofFace([[xe,e,zs],[BX0,e,zs],[xw,RG,zr],[xe-rn,RG,zr]],copper);roofFace([[xe,e,BZ0-o],[xe,e,zs],[xe-rn,RG,zr]],copper);
  bar([xw,RG+.05,zr],[xe-rn,RG+.05,zr],.09,copD,6);for(const z of[BZ0-o,zs])bar([xe,e+.05,z],[xe-rn,RG+.05,zr],.07,copD,6);
  // the pavilions carry their own small hips out over the eave
  for(const[a,b]of[[P0,P1],[P2,P3]]){const xc=(a+b)/2,hw2=(b-a)/2+o,t=(RG-e)/rn,h=hw2*t,L=[a-o,e,zn],R=[b+o,e,zn],Fp=[xc,e+h,zn+hw2],Bp=[xc,e+h,BZ0-o+hw2];roofFace([L,R,Fp],copper);roofFace([[a-o,e,BZ0-o],L,Fp,Bp],copper);roofFace([R,[b+o,e,BZ0-o],Bp,Fp],copper)}
 }

 // ================= west end of Sulzberger's low wing (it sits inside the Hewitt survey outline) =================
 // Same floors, brick, stone courses, lead fascia and window rhythm as barnard-sulzberger.js builds east of x = -190.2, so the two halves read as one wall.
 {const FH=2.95,F=n=>.7+FH*(n-1),zn=-68.3,zs=-57.4,x0=HX1,x1=-190.2,xm=(x0+x1)/2,len=x1-x0,T=.34;
  for(const[z,o]of[[zn,-1],[zs,1]]){const zc=z-o*T/2,b=(y,h,d,m,e=0)=>box(len+e,h,d,m,xm,y,z+o*d/2);
   box(len,F(8)-.35+9,T,sbS,xm,-9,zc);box(len,24.6-F(8)+.35,T,sbD,xm,F(8)-.35,zc);
   b(F(3)-.45,.45,.06,sCast);b(F(3)+.76,.13,.05,sCast);b(F(8)-.35,1.2,.07,sCast);b(F(8)+.72,.14,.14,sCast);b(24.05,.85,.1,sLead);b(24.84,.08,.17,sLead);
   far(NEAR,()=>{for(let n=4;n<=7;n++)b(F(n)-.04,.075,.012,sbL);for(let x=x1-.3;x>x0;x-=.6)box(.025,.78,.025,sLead,x,24.07,z+o*.11)})}
  box(T,24.6+9,zs-zn,sbS,x1-T/2,-9,(zn+zs)/2);froof([[x0,zn],[x1,zn],[x1,zs],[x0,zs]],24.3,{color:[.3,.29,.27]});addSolid([[x0,zn],[x1,zn],[x1,zs],[x0,zs]],-12,24.6);
  // court side: wide pairs on every floor, glazed doors beside Hewitt; north side: four-light windows
  const fs=frame(xm,zs,0),fn=frame(xm,zn,Math.PI),sq=[];
  for(const x of[-192.35,-196.7])for(let n=x<-195?2:1;n<=8;n++)win(fs,x-xm,F(n)+.95,1.85,1.6,.03,{bare:1,v:1,sill:1});
  for(let n=2;n<=8;n++)win(fs,-199.75-xm,F(n)+.95,1.2,1.6,.03,{bare:1,v:1,sill:1});
  fs.b(2.5,2.5,.08,glassL,-196.7-xm,F(1),.02);fs.b(2.74,.16,.14,sCast,-196.7-xm,F(1)+2.5,.07);far(NEAR,()=>{for(const q of[-1.25,-.42,.42,1.25])fs.b(.06,2.5,.06,frameG,-196.7-xm+q,F(1),.05);fs.b(2.5,.06,.06,frameG,-196.7-xm,F(1)+2.05,.05);fs.b(2.5,.1,.06,frameG,-196.7-xm,F(1),.05)});
  fs.b(len,.75,.05,sCast,0,.3,.025);fs.b(2.6,F(1)-CT,1,step,-196.7-xm,CT,.5);
  for(const x of[-191.76,-194.87,-197.99])for(let n=1;n<=8;n++)win(fn,xm-x,F(n)+.9,1.2,1.6,.03,{bare:1,v:1,sill:1});
  for(let n=4;n<=7;n++){for(const x of[-194.5,-198.6])sq.push([x,F(n),zs+.02]);for(const x of[-190.25,-193.3,-196.4,-199.5])sq.push([x,F(n),zn-.02])}far(NEAR,()=>inst(new THREE.BoxGeometry(.16,.16,.03),sCast,sq))}

 // ================= Reid Hall block, only if nobody else rebuilds the dropped survey outline =================
 if(!theyDrop){const q={kind:0,color:[.25,.105,.072],seed:9,L:-1,H:28.2,fh:3.3,bay:3.1};fring(REID,-9,27.2,q);froof(REID,26.8,{color:[.42,.41,.39]})}

 // ================= roofscape: dormers, chimneys, gutters, cresting =================
 {const xr=(HX0+HX1)/2,dy=EV+.3,HW=[[[HX1,-57.4],[HX1,-22]],[[HX0,HZ1],[HX0,HZ0]],[[HX1,HZ1],[HX0,HZ1]],[[HX0,HZ0],[HX1,HZ0]]];
  // Hewitt: nine pedimented dormers to the court (the middle one wider), twelve to Claremont, one north, two on the 116th Street hip
  for(const d of[0,4.1,-4.1,8,-8,11.9,-11.9,16.2,-16.2])dormer(HX1-.2,HC+d,Math.PI/2,dy,d?{}:{w:2.8,ph:.95,n:3});
  for(const z of[-64.5,-61,-55.5,-52,-48.7,-45.4,-31.2,-28,-24.6,-21,-17,-13])dormer(HX0+.2,z,-Math.PI/2,dy);
  dormer(xr,HZ0+.2,Math.PI,dy,{w:2.4});for(const d of[-1.95,1.95])dormer(xr+d,HZ1-.2,0,dy,{w:1.6,h:1.5,hip:1,ph:.8,n:1});
  // the wide centre dormer on Claremont: a copper-clad attic wall with four windows under its own low hip
  {const z0=-42.1,z1=-34.6,zc=(z0+z1)/2,yt=EV+2.1,xf=HX0+.2,f=frame(xf,zc,-Math.PI/2),t=(RG-EV-.08)/((HX1-HX0)/2+.6),xm=HX0-.6+(yt-EV-.08)/t;
   box(.3,yt-EV,z1-z0,copper,xf+.15,EV,zc);for(const z of[z0+.1,z1-.1])box(xm-xf,yt-EV,.2,copper,(xf+xm)/2,EV,z);box(.5,.2,z1-z0+.6,copD,xf,yt-.1,zc);
   const A=[xf-.3,yt,z0-.3],B=[xm,yt,z0-.3],C=[xr,RG,zc],D=[xf+4.05,RG,zc],A2=[xf-.3,yt,z1+.3],B2=[xm,yt,z1+.3];roofFace([A,B,C,D],copper);roofFace([B2,A2,D,C],copper);roofFace([A2,A,D],copper);
   for(const x of[-2.7,-.9,.9,2.7]){f.b(1.2,1.35,.08,glassL,x,EV+.45,.02);far(NEAR,()=>{f.b(1.3,.06,.1,frameG,x,EV+1.1,.03);f.b(.06,1.35,.1,frameG,x,EV+.45,.03)})}far(NEAR,()=>f.b(7.5,.14,.14,copD,0,EV+.25,.05))}
  // copper gutter and anthemion cresting round Hewitt's eaves
  const cr=[];for(const[a,b]of HW){run(a,b,EV-.02,.16,.2,copD,.85,{off:.72});cr.push(...along(a,b,.36,.82,EV+.3))}far(NEAR,()=>inst(new THREE.ConeGeometry(.085,.36,4),copD,cr));
  chimney(-206.4,-19,2.2,2.2,25.6,29.5);chimney(-205.5,-67.3,1.5,1.2,24.4,28.3);
  // Brooks: seven small hip-roofed dormers to 116th Street, two to the court
  for(const d of[0,3.15,-3.15,8.9,-8.9,13.4,-13.4])dormer(BC+d,BZ1-.2,0,dy,{w:1.5,h:1.45,hip:1,ph:.75,n:1});
  for(const d of[-6.1,6.1])dormer(BC+d,BZ0+.2,Math.PI,dy,{w:1.5,h:1.45,hip:1,ph:.75,n:1});
  // chimneys: the tall pair over the middle of the court front, one at each pavilion, a pale vent shaft on the north slope
  for(const s of[-1,1]){chimney(BC+s*2.4,BZ0+.75,1.1,1.5,EV-.3,EV+5.2);chimney(BC+s*14,BZ0+1.6,1.3,1.3,EV,EV+4.4)}
  chimney(-190.7,-19.2,1.4,1.4,25.3,27.7,lime);
  for(const[a,b]of[[[BX1,BZ1],[BX0,BZ1]],[[BX0,BZ0],[BX1,BZ0]]])run(a,b,EV-.02,.16,.2,copD,0,{off:.56});
 }

 // ================= Hewitt's court entrance =================
 {const f=frame(HX1,HC,Math.PI/2),y3=hF(3),y6=hF(6),ft=y3-.78; // +x is north here, +z is out into the court
  // two-storey limestone porch: rusticated piers, two Tuscan columns on pedestals, entablature, balcony
  f.b(7.2,y3-F1,.3,lime,0,F1,.15);
  for(const s of[-1,1]){f.b(1.15,ft-F1,.5,lime,s*3.05,F1,.25);far(NEAR,()=>{for(let y=F1+.6;y<ft-.3;y+=.62)f.b(1.19,.05,.54,limeD,s*3.05,y,.25)});
   f.b(.95,1.05,.95,lime,s*2.3,F1,1);f.b(1.07,.12,1.07,lime,s*2.3,F1+1.05,1);f.c(.43,.43,.15,smooth,s*2.3,F1+1.17,1,24);f.c(.3,.36,ft-F1-1.62,smooth,s*2.3,F1+1.32,1,24);f.c(.41,.31,.16,smooth,s*2.3,ft-.3,1,24);f.b(.86,.14,.86,smooth,s*2.3,ft-.14,1);
   const q=f.p(s*2.3,0,1);solid(q[0]-.5,q[0]+.5,q[2]-.5,q[2]+.5,0,ft)}
  f.b(6.2,.3,1.5,lime,0,ft,.75);f.b(6.2,.3,1.44,smooth,0,ft+.3,.72);f.b(6.5,.1,1.66,lime,0,ft+.6,.83);f.b(6.9,.16,1.9,lime,0,ft+.7,.95);
  far(NEAR,()=>{const D=[];for(let x=-3;x<=3;x+=.3)D.push(f.p(x,ft+.5,1.56).concat(f.ry));for(let z=.2;z<1.5;z+=.3)for(const s of[-1,1])D.push(f.p(s*3.16,ft+.5,z).concat(f.ry));inst(new THREE.BoxGeometry(.14,.12,.14),lime,D)});
  far(NEAR,()=>irail(U(f,-3.3,3.3,.08,1.8),ft+.86));
  f.b(6,.06,1.4,white,0,ft-.06,.72);far(NEAR,()=>{f.b(.34,.46,.03,bronzeP,-3.05,F1+1.5,.515)});
  for(const z of[-57.05,-22.3]){cyl(.06,.06,EV-1-F1,copD,HX1+.1,F1,z,8);far(NEAR,()=>{for(let y=F1+2;y<EV-1;y+=3.2)box(.2,.06,.2,copD,HX1+.1,y,z);box(.26,.3,.26,copD,HX1+.13,EV-1.2,z)})}
  // arched doorway with black doors and a fanlight
  f.b(2.3,2.75,.1,frameG,0,F1,.32);f.b(.04,2.7,.03,dark,0,F1,.375);for(const s of[-1,1]){f.b(.34,2.75,.3,lime,s*1.32,F1,.42);far(NEAR,()=>{for(let i=0;i<3;i++)for(const q of[.36,.78])f.b(.34,.4,.03,glassL,s*q,F1+1.05+i*.48,.375);f.b(.8,.62,.025,dark,s*.57,F1+.22,.372);f.b(.05,.3,.06,alu0,s*.12,F1+1.05,.4)})}
  {const sh=new THREE.Shape();sh.absarc(0,0,1.13,0,Math.PI,false);add(new THREE.ShapeGeometry(sh,20),glass,...f.p(0,F1+2.78,.36),{ry:f.ry});add(new THREE.TorusGeometry(1.3,.17,8,24,Math.PI),lime,...f.p(0,F1+2.78,.42),{ry:f.ry});f.b(2.3,.1,.14,dark,0,F1+2.72,.38);f.b(.36,.56,.3,lime,0,F1+3.86,.47);
   far(NEAR,()=>{for(let i=1;i<6;i++){const a=i*Math.PI/6;bar(f.p(0,F1+2.8,.39),f.p(Math.cos(a)*1.12,F1+2.8+Math.sin(a)*1.12,.39),.018,dark,4)}})}
  for(const s of[-1,1])win(f,s*.62,hF(2)+1.15,1,1.3,.33,{bare:1});
  // limestone bay through the third, fourth and fifth floors, with the name and a lozenge in the spandrels
  f.b(4.7,y6-y3,.22,lime,0,y3,.11);for(const s of[-1,1]){f.b(.5,y6-y3,.08,lime,s*2.1,y3,.26);far(NEAR,()=>{for(let y=y3+.5;y<y6-.3;y+=1.24)f.b(.54,.05,.1,limeD,s*2.1,y,.26)})}
  for(const k of[3,4,5])for(const s of[-1,1])win(f,s*.75,hF(k)+1,1.1,1.9,.25,{bare:1});
  f.b(3.1,.78,.05,smooth,0,hF(5)-.04,.245);decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font=`${H*.62}px Georgia,'Times New Roman',serif`;try{g.letterSpacing=H*.2+'px'}catch{}g.fillStyle='#fff7';g.fillText('HEWITT',W/2+H*.1+2,H*.54+2);g.fillStyle='#2a221a';g.fillText('HEWITT',W/2+H*.1,H*.54)},1024,200,2.6,.51,...f.p(0,hF(5)+.35,.285),f.ry,{far:NEAR});
  add(new THREE.CylinderGeometry(.42,.42,.07,4).rotateX(Math.PI/2),limeD,...f.p(0,hF(4)+.35,.25),{ry:f.ry});add(new THREE.CylinderGeometry(.27,.27,.07,4).rotateX(Math.PI/2),lime,...f.p(0,hF(4)+.35,.27),{ry:f.ry});
  // balcony on consoles at the sixth floor, and the windows above it
  f.b(5,.2,1,lime,0,y6-.2,.5);for(const s of[-1,1])f.b(.32,.55,.75,lime,s*1.9,y6-.75,.37);
  far(NEAR,()=>irail(U(f,-2.4,2.4,.08,.92),y6));
  for(const k of[6,7])for(const s of[-1,1])win(f,s*.75,hF(k)+1,1.1,1.9,.03);
  // the two small iron balconies on the sixth floor, one bay in from each end
  for(const s of[-1,1]){const x=s*14.02;f.b(2.3,.16,.8,lime,x,y6+.72,.4);for(const q of[-.85,.85])f.b(.22,.4,.6,lime,x+q,y6+.32,.3);far(NEAR,()=>irail(U(f,x-1.1,x+1.1,.06,.74),y6+.88,.9))}
  // lanterns on posts and clipped box in terracotta pots either side of the door
  for(const s of[-1,1]){const l=f.p(s*4.05,0,1.45);far(NEAR,()=>lantern(l[0],F1,l[2],2.35));const q=f.p(s*1.55,0,1.75);lathe([[.001,0],[.2,0],[.24,.1],[.34,.52],[.36,.56],[.3,.56],[.001,.5]],potM,q[0],F1,q[2],14);sphere(.36,leafM,q[0],F1+.86,q[2])}
 }

 // ================= Brooks' court front: the porch, the door, the frontispiece =================
 {const f=frame(BC,BZ0,Math.PI),ct=4.4,r=.27,cz=3.1; // +x is west here, +z is out into the court
  // six smooth Ionic columns: a pair each side of the door and one at each end
  for(const x of[-8,-3,-2,2,3,8]){f.b(.82,.14,.82,lime,x,F1,cz);f.c(r*1.25,r*1.36,.14,smooth,x,F1+.14,cz,20);f.c(r*.84,r,ct-F1-.6,smooth,x,F1+.28,cz,20);f.c(r*1.06,r*.86,.12,smooth,x,ct-.32,cz,20);f.b(r*2.9,.2,r*2.4,smooth,x,ct-.2,cz);
   for(const s of[-1,1])add(new THREE.CylinderGeometry(.125,.125,r*2.5,12).rotateX(Math.PI/2),smooth,...f.p(x+s*r*1.32,ct-.24,cz),{ry:f.ry});const q=f.p(x,0,cz);solid(q[0]-.3,q[0]+.3,q[2]-.3,q[2]+.3,0,ct)}
  // entablature, its returns to the wall, plaster ceiling
  f.b(17.3,.3,.6,lime,0,ct,cz);f.b(17.3,.3,.54,smooth,0,ct+.3,cz);f.b(17.9,.22,1.1,lime,0,ct+.6,cz+.05);for(const s of[-1,1]){f.b(.6,.6,cz,lime,s*8.35,ct,cz/2);f.b(1.1,.22,cz+.4,lime,s*8.4,ct+.6,cz/2+.2)}
  f.b(16.6,.06,cz,white,0,ct+.3,cz/2);
  far(NEAR,()=>{const D=[];for(let x=-8.5;x<=8.5;x+=.34)D.push(f.p(x,ct+.5,cz+.36).concat(f.ry));inst(new THREE.BoxGeometry(.16,.12,.16),lime,D)});
  // lean-to roof of red tile behind the cornice, with the balustraded balcony over the door
  {const y0=ct+.82,y1=bF[2]+.68,A=f.p(-8.9,y0,cz+.5),B=f.p(8.9,y0,cz+.5),C=f.p(8.9,y1,0),D=f.p(-8.9,y1,0);face([A,B,C,D],tileR);face([B,C,f.p(8.9,y0,0)],tileR,[-1,0,0]);face([A,D,f.p(-8.9,y0,0)],tileR,[1,0,0]);
   far(NEAR,()=>{for(let x=-8.75;x<8.8;x+=.32){if(Math.abs(x)<3.6)continue;bar(f.p(x,y0+.04,cz+.5),f.p(x,y1+.04,0),.06,tileR,5)}});
   f.b(7.1,y1-y0+.1,cz+.2,lime,0,y0,cz/2+.1);for(const s of[-1,1])f.b(.75,1.15,.6,lime,s*3.2,y0+.5,cz+.1);const a=f.p(-2.85,0,cz+.1),b=f.p(2.85,0,cz+.1);far(NEAR,()=>balus(a[0],a[2],b[0],b[2],y0+.55,smooth))}
  // arched entrance: oak doors, fanlight with iron bars, blocked limestone surround, wall lanterns
  f.b(2.4,2.5,.12,oak,0,F1,.06);f.b(.04,2.5,.03,dark,0,F1,.125);for(const s of[-1,1]){f.b(.5,2.5,.22,lime,s*1.45,F1,.11);far(NEAR,()=>{f.b(.8,1.2,.04,glassL,s*.6,F1+1.05,.13);f.b(.84,.66,.03,dark,s*.6,F1+.22,.127);for(const q of[-.2,.2])f.b(.03,1.2,.03,dark,s*.6+q,F1+1.05,.155);for(let y=F1+.3;y<F1+2.4;y+=.62)f.b(.56,.05,.26,limeD,s*1.45,y,.11);f.b(.04,.28,.06,dkb,s*.12,F1+1,.15)});const l=f.p(s*2.45,F1+2.1,.3);far(NEAR,()=>{lantern(l[0],l[1],l[2],0);box(.05,.05,.3,iron,l[0],l[1]+.2,l[2]+.15)})}
  {const sh=new THREE.Shape();sh.absarc(0,0,1.2,0,Math.PI,false);add(new THREE.ShapeGeometry(sh,20),glass,...f.p(0,F1+2.52,.1),{ry:f.ry});add(new THREE.TorusGeometry(1.42,.22,8,24,Math.PI),lime,...f.p(0,F1+2.52,.12),{ry:f.ry});f.b(2.4,.1,.16,oak,0,F1+2.46,.1);f.b(.42,.62,.34,lime,0,F1+3.62,.17);
   far(NEAR,()=>{for(let i=1;i<8;i++){const a=i*Math.PI/8;bar(f.p(0,F1+2.56,.13),f.p(Math.cos(a)*1.18,F1+2.56+Math.sin(a)*1.18,.13),.018,dark,4)}add(new THREE.TorusGeometry(.6,.018,5,16,Math.PI),dark,...f.p(0,F1+2.56,.13),{ry:f.ry})})}
  // frontispiece over the porch: balcony doors, then two storeys of three-part windows between pilasters under a pediment
  {const y2=bF[2],y3=bF[3],y4=bF[4],yt=y4+2.95;f.b(4.8,yt-y2,.18,lime,0,y2,.09);
   for(const[x,w]of[[0,1.3],[-1.4,.8],[1.4,.8]]){win(f,x,y2+.75,w,2.3,.2,{bare:1,v:w>1?1:0});for(const y of[y3,y4])win(f,x,y+.77,w>1?1.4:.7,1.98,.2,{bare:1,v:w>1?1:0})}
   for(const s of[-1,1]){f.b(.46,yt-y3,.14,lime,s*2.17,y3,.25);f.b(.56,.2,.2,lime,s*2.17,y3,.27);f.b(.56,.22,.2,lime,s*2.17,yt-.22,.27)}
   f.b(3.5,.7,.05,smooth,0,y4-.2,.2);f.b(4.8,.2,.26,lime,0,y3-.1,.13);
   f.b(5,.5,.34,lime,0,yt,.17);f.b(5.3,.14,.5,lime,0,yt+.5,.25);pedi(5.3,1.05,.42,lime,...f.p(0,yt+.64,.21),f.ry);far(NEAR,()=>pedi(4.3,.72,.05,limeD,...f.p(0,yt+.72,.44),f.ry));
   for(const s of[-1,1]){win(f,s*.85,bF[5]+1.2,1.05,1.5,.03);win(f,s*.85,bF[6]+.77,1.05,1.98,.03);win(f,s*.85,22,1.05,1.8,.03)}}
  // cheek blocks beside the porch steps
  for(const s of[-1,1]){f.b(.5,F1-CT+.25,1.3,lime,s*2.85,CT,cz+1.15);const q=f.p(s*2.85,0,cz+1.15);solid(q[0]-.25,q[0]+.25,q[2]-.65,q[2]+.65,0,F1+.3)}
 }

 // ================= the terraces: limestone balustrade along both halls, piers at the steps =================
 {const bx=-199.3,bz=-25.8,pier=(x,z)=>{box(.62,1.1,.62,lime,x,F1,z);box(.74,.12,.74,lime,x,F1+1.1,z);solid(x-.3,x+.3,z-.3,z+.3,0,F1+1.2)};
  balus(bx,-57.1,bx,HC-3.15,F1);balus(bx,HC+3.15,bx,bz+.3,F1);balus(bx-.3,bz,BC-8.6,bz,F1);balus(BC-7.6,bz+.7,BC-3.45,bz+.7,F1);balus(BC+3.45,bz+.7,BC+7.6,bz+.7,F1);balus(BC+8.6,bz,-165.5,bz,F1);
  for(const[x,z]of[[bx,HC-2.9],[bx,HC+2.9],[bx,bz],[BC-8.6,bz],[BC+8.6,bz]])pier(x,z);
  // terracotta urn on each step pier of Hewitt
  for(const s of[-1,1]){lathe([[.001,0],[.16,0],[.1,.08],[.26,.3],[.3,.42],[.22,.5],[.001,.5]],potM,bx,F1+1.22,HC+s*2.9,14);sphere(.27,leafM,bx,F1+1.85,HC+s*2.9)}
 }

 // ================= the courtyard: benches, clipped box, cafe tables, planters =================
 {const G=CT;
  // teak benches under the terraces, facing the lawn
  for(const x of[-196.6,-192.4,-177.6,-173.4])bench(x,-27,Math.PI,{m:teak,y:G});for(const z of[-52.6,-47.4,-32.6,-28.9])bench(-198.3,z,Math.PI/2,{m:teak,y:G});
  // low yew hedge behind the Brooks benches, box balls by Hewitt's steps and between its benches
  hedge(-198.6,-26.5,BC-3.4,-26,.7,G);hedge(BC+3.4,-26.5,-168.4,-26,.7,G);
  for(const[z,r]of[[HC-3.9,.5],[HC-5,.42],[HC+3.9,.5],[HC+5,.42],[-50,.46],[-55.2,.55],[-56.4,.4],[-30.8,.45],[-45,.38]]){sphere(r,leafM,-198.5,G+r*.8,z,{s:[1,.9,1]});solid(-198.5-r*.7,-198.5+r*.7,z-r*.7,z+r*.7,G-1,G+r*1.6)}
  // dark green cafe tables and chairs on the brick
  const TL=[],CH=[],set=(x,z,a0,n=3)=>{TL.push([x,G,z]);for(let i=0;i<n;i++){const a=a0+i*6.283/n;CH.push([x+Math.sin(a)*.62,G,z+Math.cos(a)*.62,a+Math.PI])}solid(x-.35,x+.35,z-.35,z+.35,G-1,G+.75)};
  for(const[x,z,a,n]of[[-198.2,-50.4,.4,2],[-194.6,-51.6,1.2,3],[-199,-47.4,2,2],[-187.2,-50.6,.3,4],[-183,-48.4,1,3],[-176.2,-50.2,.8,3],[-171.6,-48,2.2,2],[-174,-51.6,0,2]])set(x,z,a,n);
  far(NEAR,()=>{const tg=new THREE.LatheGeometry([[.001,0],[.2,0],[.2,.02],[.025,.05],[.025,.7],[.34,.7],[.34,.725],[.001,.725]].map(p=>new THREE.Vector2(...p)),14);inst(tg,bistroG,TL);
   const cg=new THREE.BoxGeometry(.38,.03,.38).translate(0,.45,0),bk=new THREE.BoxGeometry(.38,.36,.025).translate(0,.68,-.19),lg=new THREE.BoxGeometry(.025,.45,.025);inst(cg,bistroG,CH);inst(bk,bistroG,CH);
   const LG=[];for(const c of CH)for(const[a,b]of[[-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]]){const cs=Math.cos(c[3]),sn=Math.sin(c[3]);LG.push([c[0]+a*cs+b*sn,G+.225,c[2]-a*sn+b*cs])}inst(lg,bistroG,LG)});
  // four standard bays in round white planters on the east side, two big square planters by the brick square
  for(const z of[-43.4,-40.5,-37.6,-34.7]){const x=-171.4;cyl(.56,.44,.72,white,x,G,z,18);cyl(.5,.5,.04,dark,x,G+.7,z,14);cyl(.035,.045,1.3,wood,x,G+.72,z,6);sphere(.62,leafM,x,G+2.4,z,{s:[1,.92,1]});solid(x-.5,x+.5,z-.5,z+.5,G-1,G+2)}
  for(const x of[-190.1,-179.9]){box(1,.8,1,white,x,G,-52.4);box(.9,.05,.9,dark,x,G+.78,-52.4);sphere(.55,leafM,x,G+1.2,-52.4,{s:[1,.8,1]});solid(x-.5,x+.5,-52.9,-51.9,G-1,G+1.6)}
 }

 // ================= 116th Street and Claremont Avenue: area railings on a granite kerb, the street door, quoins =================
 {const fz=-7.2,fx=-216.3,seg=(a,b,n)=>range(0,1,n+1).map(t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]),o={h:1.45,base:.45,gap:.14};
  far(320,()=>{fence(seg([-168.8,fz],[BC+1.7,fz],3),o);fence([...seg([BC-1.7,fz],[fx,fz],6),...seg([fx,fz],[fx,HZ0],12).slice(1)],o);fence([[BC+1.7,fz],[BC+1.7,BZ1]],o);fence([[BC-1.7,fz],[BC-1.7,BZ1]],o)});
  // Brooks' door on 116th Street: a plain limestone frame at pavement level, panelled doors, a transom
  {const g=groundAt(BC,fz).h,f=frame(BC,BZ1,0);f.b(2.7,4.1,.22,lime,0,g,.11);f.b(3,.24,.4,lime,0,g+3.3,.2);f.b(3.2,.12,.5,lime,0,g+3.54,.25);f.b(1.8,2.3,.08,oak,0,g+.16,.2);f.b(1.8,.7,.06,glassL,0,g+2.52,.2);f.b(.04,2.3,.03,dark,0,g+.16,.245);
   far(NEAR,()=>{for(const s of[-1,1]){for(const y of[.4,1.4])f.b(.6,.7,.02,dark,s*.45,g+y,.245);f.b(.04,.25,.06,alu0,s*.1,g+1.15,.26)}f.b(1.8,.06,.05,dark,0,g+2.46,.24);f.b(.05,.7,.05,dark,0,g+2.52,.24)});
   f.b(2.6,.16,1.3,step,0,g,.65);for(const s of[-1,1])far(NEAR,()=>{const l=f.p(s*1.75,g+2.5,.25);lantern(l[0],l[1],l[2],0)})}
  // limestone quoins at the corner and at the edges of the end pavilions
  {const w=(BX1-BX0)/13,Q=[],Q2=[];for(const[x,one]of[[BX1,1],[BX1-2*w,0],[BX0+2*w,0]])for(let y=1.9,i=0;y<bF[7]-1.2;y+=.66,i++)(i%2?Q:Q2).push([x-(one?(i%2?.42:.28):0),y,BZ1+.03]);far(NEAR,()=>{inst(new THREE.BoxGeometry(.84,.6,.08),lime,Q);inst(new THREE.BoxGeometry(.56,.6,.08),lime,Q2)});
   const R=[];for(let y=1.9,i=0;y<bF[7]-1.2;y+=.66,i++)R.push([BX1+.03,y,BZ1-(i%2?.42:.28),0,1,1,i%2?1:.667]);far(NEAR,()=>inst(new THREE.BoxGeometry(.08,.6,.84),lime,R))}
 }

}
