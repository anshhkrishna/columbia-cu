// Barnard Quad: Brooks Hall (Charles Rich, 1907) on 116th Street, Hewitt Hall (McKim, Mead & White, 1925) on Claremont Avenue,
// and the Arthur Ross Courtyard they enclose. Measured from the 2024 aerial photo and the survey outlines.
import {THREE,add,box,cyl,sphere,lathe,prism,bar,solid,inst,range,M4,pedi,balus,lines,decal,fence,far,fwall,fring,froof,lime,smooth,step,brick,glass,dkb,copper,iron,dark,wood,wood2,globe,stone,plain,pmat,addSolid,inside,terrain,groundAt} from '../kit.js';
import {parts} from './index.js';

// ---- the numbers everything hangs on
const CT=.3,F1=.9;                                   // courtyard paving, first-floor (terrace) level
const HX0=-214.6,HX1=-201.3,HZ0=-68.1,HZ1=-8.3;      // Hewitt: west wall, east (court) wall, north end, south end on 116th
const BX0=-201.3,BX1=-168.7,BZ0=-22,BZ1=-8.9,BC=-184; // Brooks: Hewitt junction, party wall to Reid, court wall, 116th wall, centre line
const AC=-184.9,ZC=-40.3,PF=-26,CZ=3.4,NZ=-18.4;     // centre of the lawn and its ladder walks; porch floor edge, porch columns' distance from the wall, back of the notch beside Hewitt
const HC=-39.7;                                      // centre line of Hewitt's court front (z)
const EV=24.25,RG=27.3;                              // eave and ridge of the copper roofs
const HF=3.2,hF=k=>F1+HF*(k-1);                      // storeys 1..7 of both halls
// the part of the survey block called "Brooks Hall" that is really Reid Hall and its link (east of Brooks)
const REID=[[-168.7,-22.1],[-165.1,-22.1],[-165.2,-37.8],[-154,-37.8],[-153.7,-8.7],[-165,-8.7],[-165,-9.1],[-168.7,-9.1]];

export const drop=[/^Brooks Hall/,/^Hewitt/,[-207,-40]];
// the courtyard is one level; the survey terrain smears the drop to Claremont Avenue across it
export const level=[[-206,-61,-164,-19,CT]];
export const slabs=[
 {x0:-201.3,x1:-199.1,z0:-57.4,z1:PF,y0:F1},                           // Hewitt terrace
 {x0:-201.3,x1:-165.2,z0:PF,z1:-18.3,y0:F1},                            // Brooks terrace and porch floor
 {x0:-199.1,x1:-197.5,z0:HC-2.6,z1:HC+2.6,y0:F1,y1:CT,ax:'x',steps:5}, // steps down from Hewitt's door
 {x0:BC-2.6,x1:BC+2.6,z0:PF-1.3,z1:PF,y0:CT,y1:F1,ax:'z',steps:5},     // steps up to Brooks' porch
];
export const places=[
 ['Brooks Hall',-185,-16,22,'Barnard\'s first dormitory, by Charles Rich, 1907. Its columned porch faces the courtyard, its back is to 116th Street.'],
 ['Hewitt Hall',-208,-40,22,'McKim, Mead & White, 1925. Red Harvard brick under a copper roof, along Claremont Avenue.'],
 ['Arthur Ross Courtyard',-184,-41,17,'The lawn and brick court inside the Barnard Quad.'],
];
export const stops=[['Barnard Quad',-176,-46,2.2]];
export const trees=[[-196.3,-50.6,11,1],[-193.2,-48.2,9.5,0],[-196.2,-44,8.5,1],[-194.5,-31,10,0],[-175.2,-31.5,9,1]];

// ---- the ground
export function paint(g,{R,Gs,Br,Gn,Cn}){
 R(Gn,-201.3,-57.4,-165.2,-21.9);
 // north band: brick panels between stone bars, under the low wing (measured on the aerial photo, 3.96 m apart)
 for(let x=-202.3;x<-169;x+=3.96)R(Br,Math.max(x,-201.3),-56.8,Math.min(x+2.88,-168),-54.8);
 // brick groves in the north corners, the big brick square on the axis
 R(Br,-199.5,-53,-191.5,-46.1);R(Br,-178.3,-53,-168,-46.1);R(Br,-189.5,-52.2,2*AC+189.5,-47);
 // the square lawn round a stone-edged brick panel
 R(Gs,-192.5,-46.1,2*AC+192.5,2*ZC+46.1);R(Gn,-187.8,-42.9,2*AC+187.8,2*ZC+42.9);R(Br,-187,-42,2*AC+187,2*ZC+42);
 // the ladder walks: stone bars laid in the grass along all four sides, with a square slab where they meet
 const m=(x0,z0,x1,z1)=>{for(const[a,b]of[[x0,x1],[2*AC-x1,2*AC-x0]])for(const[c,d]of[[z0,z1],[2*ZC-z1,2*ZC-z0]])R(Gn,a,c,b,d)};
 for(const[a,b]of[[-191.4,-190.2],[-190,-188.9],[-188.7,-187.6],[-187.3,-186.2],[-185.9,2*AC+185.9]])m(a,-45.8,b,-45.3);
 for(const[a,b]of[[-192.2,-191.8],[-191.4,-190.2],[-189.9,-189.55],[-189.2,-188.8],[-188.45,-188.1],[-187.7,-187.35],[-187,-186.6],[-186.3,-185.95],[-185.6,2*AC+185.6]])m(a,-44.9,b,-43.7);
 m(-185.9,-43.45,2*AC+185.9,-43.1);for(let z=-43.45;z<ZC;z+=.74)m(-191.4,z,-190.2,z+.44);
 // the brick floor in front of Brooks' steps, and the planted corners either side of it
 R(Br,-188.6,-34,2*AC+188.6,-28.3);R(Gs,-196.8,-33.8,-190.4,-28.9);R(Gs,2*AC+190.4,-33.8,-172.6,-28.9);
 // planting beds at the foot of the terraces
 R(Gs,-199.1,-53,-197.4,HC-3.3);R(Gs,-199.1,HC+3.3,-197.4,-27.6);R(Gs,-199.1,-27.6,BC-3.4,PF);R(Gs,BC+3.4,-27.6,-166,PF);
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

// at night about half the rooms are lit. An instanced pane takes its brightness from its own middle, so one window is one room; the odd merged pane uses a 2.4 m cell
const ROOM='vec3 rp=mix(vWP,vRC.xyz,vRC.w);float rm=h21(floor(rp.xz/(vRC.w>.5?.5:2.4))+floor((rp.y-.9)/3.2)*3.1);float lit=step(.52,rm);vec3 lc=mix(vec3(1.,.56,.24),vec3(1.,.76,.48),fract(rm*7.))*(.45+.6*fract(rm*13.));',
 ROOMV={vDecl:'varying vec4 vRC;',vMain:`
 #ifdef USE_INSTANCING
 vRC=vec4(instanceMatrix[3].xyz,1.);
 #else
 vRC=vec4(0.);
 #endif
 `,decl:'varying vec4 vRC;'};
const limeD=stone(1,'#a59a84',{flood:.12,k:.5,bump:.4}),tileR=stone(4,'#7e3d27',{scale:.3,k:.6,bump:.6}),blindM=plain('#b4b2a8',.9),oak=stone(3,'#4d3421',{scale:.9,k:.6}),
 glassL=pmat('lglassBQ',{...ROOMV,params:{color:'#1d262c',roughness:.08,metalness:.2},body:ROOM+'gE=lc*uNight*(.03+.8*lit);'}),shadeM=pmat('shadeBQ',{...ROOMV,params:{color:'#bebaad',roughness:.9},body:ROOM+'gE=lc*uNight*(.01+.7*lit);'}),brH=stone(0,'#7f5e51',{scale:.42}),brB=stone(0,'#785a4f',{scale:.42}),sashK=plain('#15191a',.5,.1),bistroG=plain('#1f3328',.5,.1),bronzeP=plain('#4a3b22',.5,.4),
 // the Sulzberger wing's materials, the same recipes barnard-sulzberger.js uses
 sbS=stone(0,'#7c5a49',{scale:.42}),sbD=stone(0,'#5a4a43',{scale:.42}),sbL=stone(0,'#5a3329',{scale:.42}),sCast=stone(1,'#c4baa4',{k:.45,bump:.3,flood:.05}),sLead=stone(3,'#5c6b68',{k:.5,bump:.2,rough:.5,metal:.3}),copD=stone(3,'#5f8576',{k:.5,bump:.2,rough:.65}),frameG=plain('#2c3a33',.5,.1),white=plain('#d9d6cc',.7),flowerM=plain('#b3ba8c',.9),leafV=stone(7,'#7d8c62',{scale:.9,k:.9,bump:1.2}),potG=stone(3,'#b5b8ae',{k:.5,bump:.2}),alu0=plain('#b9a36a',.3,.8,'alu'),teak=stone(3,'#8d7a5c',{scale:.9,k:.6}),potM=stone(3,'#a9573a',{k:.5,bump:.2}),leafM=stone(7,'#3f5a26',{scale:.9,k:.9,bump:1.2});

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
const chimney=(x,z,w,d,y0,y1,m=brH)=>{box(w,y1-y0,d,m,x,y0,z);box(w+.24,.22,d+.24,lime,x,y1-.5,z);box(w+.12,.28,d+.12,lime,x,y1,z);box(w-.3,.06,d-.3,dark,x,y1+.28,z)};
// a lantern on an iron post (Hewitt's door) or on a wall bracket
const lantern=(x,y,z,post=2.3)=>{if(post){cyl(.045,.06,post,iron,x,y,z,8);cyl(.11,.14,.12,iron,x,y,z,10)}const t=y+post;box(.3,.05,.3,iron,x,t,z);box(.24,.4,.24,globe,x,t+.05,z);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])box(.03,.4,.03,iron,x+a*.125,t+.05,z+b*.125);add(new THREE.ConeGeometry(.24,.2,4).rotateY(Math.PI/4),iron,x,t+.55,z);cyl(.02,.02,.1,iron,x,t+.65,z,6)};
// a window made by hand where the wall shader has none: glass, a blind part-way down, dark sashes, limestone sill and lintel. Local frame f, centre x, sill y.
const win=(f,x,y,w,h,z,o={})=>{f.b(w,h,.08,glassL,x,y,z-.02);const bl=o.blind??(.22+.4*Math.abs(Math.sin(x*12.9+y*78.2)));if(bl>.01)f.b(w-.1,h*bl,.02,blindM,x,y+h*(1-bl)-.04,z+.025,{noShadow:1});if(!o.bare){f.b(w+.36,.16,.12,lime,x,y-.16,z+.02);f.b(w+.3,.26,.1,lime,x,y+h,z)}if(o.sill)f.b(w+.22,.11,.1,sCast,x,y-.11,z+.03);
 far(NEAR,()=>{f.b(w,.06,.05,frameG,x,y+h*.5,z+.035);for(const s of[-1,1])f.b(.06,h,.05,frameG,x+s*(w/2-.03),y,z+.035);f.b(w,.06,.05,frameG,x,y,z+.035);f.b(w,.06,.05,frameG,x,y+h-.06,z+.035);if(o.v)for(let i=1;i<=o.v;i++)f.b(.05,h,.05,frameG,x-w/2+w*i/(o.v+1),y,z+.035)})};
// ---- brick walls with real window openings. Every pane, shade, sash bar and sill goes into four lists drawn as instances at the end of build().
let WL;
const pane=(f,x,y,w,h,o={})=>{const z=-.12,P=(L,xx,yy,zz,sx,sy,sz)=>{const q=f.p(xx,yy,zz);L.push([q[0],q[1],q[2],f.ry,sx,sy,sz])},q=f.p(x,y,0),n=Math.abs(Math.sin(q[0]*12.9898+q[2]*37.7+y*78.233)*4375.85),r=n%1,r2=n*7%1;
 P(WL.G,x,y+h/2,z-.04,w,h,.04);if(r>.35&&!o.noshade){const s=.2+.72*r2;P(WL.S,x,y+h-h*s/2,z-.01,w-.1,h*s,.02)}
 for(const s of[-1,1])P(WL.F,x+s*(w/2-.035),y+h/2,z+.02,.07,h,.07);for(const[yy,t]of[[y+.035,.07],[y+h-.035,.07],...(o.hb||[.5]).map(k=>[y+h*k,.06])])P(WL.F,x,yy,z+.02,w,t,.065);
 if(o.v)for(let i=1;i<=o.v;i++)P(WL.F,x-w/2+w*i/(o.v+1),y+h/2,z+.02,.06,h,.06);
 P(WL.L,x,y-.06,0,w+.2,.13,.24);
 if(o.lin===2)P(WL.L,x,y+h+.17,-.03,w+.36,.34,.16);
 if(o.lin===1){const k='l'+w;let g=LG.get(k);if(!g){const a=w/2,sh=new THREE.Shape([[-a,0],[a,0],[a+.12,.17],[a+.3,.17],[a+.36,.38],[.27,.38],[.2,.56],[-.2,.56],[-.27,.38],[-a-.36,.38],[-a-.3,.17],[-a-.12,.17]].map(p=>new THREE.Vector2(...p)));g=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false});g.translate(0,0,-.06);LG.set(k,g)}add(g,lime,...f.p(x,y+h,0),{ry:f.ry})}};
const LG=new Map(); // lintel shapes by window width
// a wall from x0 to x1 (local frame, face at z=0) and y0 to y1 with openings H=[{x centre, y sill, w, h, ...}]
const wall=(f,x0,x1,y0,y1,H,m)=>{const Y=[...new Set([y0,y1,...H.flatMap(h=>[h.y,h.y+h.h])].map(v=>+v.toFixed(3)))].filter(v=>v>=y0&&v<=y1).sort((a,b)=>a-b);let A=null,ya=y0;
 const out=yb=>{let x=x0;for(const h of A){const a=h.x-h.w/2;if(a-x>.01)f.b(a-x,yb-ya,.2,m,(a+x)/2,ya,-.1);x=h.x+h.w/2}if(x1-x>.01)f.b(x1-x,yb-ya,.2,m,(x+x1)/2,ya,-.1)};
 for(let i=0;i<Y.length-1;i++){const c=(Y[i]+Y[i+1])/2,B=H.filter(h=>h.y<c&&h.y+h.h>c).sort((a,b)=>a.x-b.x);if(A&&B.length===A.length&&B.every((h,j)=>h===A[j]))continue;if(A)out(Y[i]);A=B;ya=Y[i]}out(y1);H.forEach(h=>pane(f,h.x,h.y,h.w,h.h,h))};
// rows of equal windows: X centres, K storeys. The top storey's windows are shorter.
const rows=(X,K,o={})=>X.flatMap(x=>K.map(k=>({x,y:hF(k)+.95,w:1.12,h:k===7?1.5:1.75,...o})));
// alternating long and short corner stones; s=+1 runs toward +x from x
const quoins=(f,x,s,y0,y1)=>{for(let y=y0,i=0;y<y1-.2;y+=.44,i++){const w=i%2?.62:1;f.b(w,.42,.1,lime,x+s*(w/2-.05),y,0)}};

// iron balcony or area railing along a polyline [[x,z],...] at height y: two rails and square pickets
const irail=(pts,y,h=1,sp=.125)=>{const P=[];for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],len=Math.hypot(c-a,d-b),ry=Math.atan2(-(d-b),c-a),n=Math.max(1,Math.round(len/sp));for(const[q,t]of[[.06,.04],[h-.05,.06]])box(len+.05,t,.05,iron,(a+c)/2,y+q,(b+d)/2,{ry});for(let i=0;i<=n;i++)P.push([a+(c-a)*i/n,y+h/2,b+(d-b)*i/n,ry]);cyl(.03,.03,h+.08,iron,a,y,b,6);if(k===pts.length-2)cyl(.03,.03,h+.08,iron,c,y,d,6)}inst(new THREE.BoxGeometry(.024,h,.024),iron,P)};
// the corners of a local-frame rectangle as [x,z] points, for railings round three sides of a balcony
const U=(f,x0,x1,z0,z1)=>[[x0,z0],[x0,z1],[x1,z1],[x1,z0]].map(p=>{const q=f.p(p[0],0,p[1]);return[q[0],q[2]]});

export default function build(){
 WL={G:[],S:[],F:[],L:[]};
 const others=parts.find(p=>p.name==='barnard-sulzberger'),theyDrop=!!others&&(others.m.drop||[]).some(d=>d instanceof RegExp?d.test('Brooks Hall'):inside(d[0],d[1],REID));

 // ================= HEWITT HALL =================
 {const K=[1,2,3,4,5,6,7],X6=[1,2,3,4,5,6].map(k=>3.2+2.417*(k-.5)),fe=frame(HX1,HC,Math.PI/2),fw=frame(HX0,(HZ0+HZ1)/2,-Math.PI/2),fs=frame((HX0+HX1)/2,HZ1,0),fn=frame((HX0+HX1)/2,HZ0,Math.PI),hl=(HZ1-HZ0)/2,hwd=(HX1-HX0)/2;
  // court (east) front: +x is north. Six bays each side of the limestone centre, one more in the notch beside Brooks
  wall(fe,HC-HZ1-.7,17.7,-9,EV,[...rows([...X6,...X6.map(x=>-x),-19.4],K),...rows([-.75,.75],[6]),...rows([-1.3,1.3],[7])],brH);
  // Claremont (west) front: +x is south; the two ends five bays wide. Below a stone course the street sides stand on a limestone base with basement windows
  const XW=range(-hl+1.5,hl-1.5,25),XE=range(-hwd+1.45,hwd-1.45,5),low=(f,h,X)=>{wall(f,-h,h,-1.75,EV,rows(X,[0,...K]),brH);wall(f,-h-.06,h+.06,-9,-1.75,X.map(x=>({x,y:-3.3,w:1.12,h:1.05,hb:[]})),lime)};
  low(fw,hl,XW);low(fs,hwd,XE);low(fn,hwd,XE);
  addSolid([[HX0,HZ0],[HX1,HZ0],[HX1,HZ1],[HX0,HZ1]],-12,EV);
  // belt courses and the main cornice, all four sides
  const RW=[[[HX1,-57.4],[HX1,-18.4]],[[HX0,HZ1],[HX0,HZ0]],[[HX1,HZ1],[HX0,HZ1]],[[HX0,HZ0],[HX1,HZ0]]];
  for(const[a,b]of RW){run(a,b,hF(3)-.12,.42,.14,lime,.14);run(a,b,hF(3)+.3,.1,.2,lime,.2);run(a,b,hF(7)-.3,.25,.08,lime,.08)}
  cornice(RW,hF(7)-.05,.42,lime);for(const[a,b]of RW.slice(1)){run(a,b,-1.9,.3,.16,lime,.16);run(a,b,-1.6,.12,.24,lime,.24)}
  cornice(RW,EV-.95,1,lime);
  // hipped copper roof with standing seams; the south hip runs into Brooks' roof
  const xr=(HX0+HX1)/2,rn=(HX1-HX0)/2,o=.6,e=EV+.08,x0=HX0-o,x1=HX1+o,z0=HZ0-o,z1=HZ1+o,za=z0+rn+o,zb=z1-rn-o;
  roofFace([[x1,e,z1],[x1,e,z0],[xr,RG,za],[xr,RG,zb]],copper);roofFace([[x0,e,z0],[x0,e,z1],[xr,RG,zb],[xr,RG,za]],copper);roofFace([[x1,e,z0],[x0,e,z0],[xr,RG,za]],copper);roofFace([[x0,e,z1],[x1,e,z1],[xr,RG,zb]],copper);
  bar([xr,RG+.05,za],[xr,RG+.05,zb],.09,copD,6);for(const[a,b]of[[x1,z0],[x0,z0]])bar([a,e+.05,b],[xr,RG+.05,za],.07,copD,6);for(const[a,b]of[[x1,z1],[x0,z1]])bar([a,e+.05,b],[xr,RG+.05,zb],.07,copD,6);
 }

 // ================= BROOKS HALL =================
 {const f=frame(BC,BZ0,Math.PI),E=15.3,y7=hF(7),K=[1,2,3,4,5,6],L1=k=>k<3?2:1,B0=8.1,B1=9.1,B2=11.1,B3=12.1,BP=1.1,W0=BC-E,W1=BC+E; // f: +x is west, +z out into the court
  // court front: an end window, a canted bay, a narrow window and a tall studio window each side of the frontispiece; the attic storey above the main cornice
  const H=[];for(const s of[-1,1]){for(const k of K){H.push({x:s*13.15,y:hF(k)+(k===2?.75:.95),w:1.2,h:k===2?1.15:1.75,lin:L1(k)},{x:s*6.95,y:hF(k)+(k===2?.75:.95),w:1.12,h:k===2?1.15:1.75,lin:L1(k)})}
   H.push({x:s*4.45,y:hF(1)+.95,w:1.7,h:1.9,v:2,hb:[.68],lin:2},{x:s*4.45,y:8.95,w:1.7,h:2.2,v:2,hb:[.35,.68],lin:1},{x:s*4.45,y:12.65,w:1.7,h:2.2,v:2,hb:[.35,.68],lin:1},{x:s*4.45,y:16.2,w:1.7,h:3.05,v:2,hb:[.25,.5,.75]});
   for(const[x,w]of[[13.15,1.25],[10.1,1.25],[6.95,1]])H.push({x:s*x,y:y7+1,w,h:1.4,lin:1});H.push({x:s*4.45,y:y7+1.35,w:1.7,h:1.25,v:2,hb:[]},{x:s*.72,y:y7+1,w:.95,h:1.6,lin:1},{x:s*.72,y:hF(6)+1.55,w:.95,h:1.05,hb:[.5]})}
  wall(f,-E,E,-1,EV,H,brB);for(const s of[-1,1])quoins(f,s*E,-s,F1,EV-1);
  const C=[];for(const s of[-1,1]){const cn=[[B0,0],[B1,BP],[B2,BP],[B3,0]].map(([x,z])=>{const q=f.p(s*x,0,z);return[q[0],q[2]]});if(s>0)cn.reverse();C.push(cn);
   for(let i=0;i<3;i++){const[a,b]=[cn[i],cn[i+1]],len=Math.hypot(b[0]-a[0],b[1]-a[1]),g=frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0])+Math.PI);wall(g,-len/2,len/2,-1,y7+.1,K.map(k=>({x:0,y:hF(k)+(k===2?.75:.95),w:i===1?1.2:.8,h:k===2?1.15:1.75,lin:k<3?0:i===1?1:0,noshade:0})),brB)}
   addSolid(cn,-1,y7);prism(cn.map(p=>[p[0],-p[1]]),.18,copD,0,y7+.3,0,{rx:-Math.PI/2})}
  // the notch beside Hewitt, the party wall to Reid
  {const g=frame((BX0+W0)/2,NZ,Math.PI),n=(W0-BX0)/2;wall(g,-n,n,-1,EV+1.7,[1,2,3,4,5,6,7].map(k=>({x:0,y:hF(k)+.95,w:.95,h:1.5})),brB);const e=frame(W0,(NZ+BZ0)/2,-Math.PI/2);wall(e,-(NZ-BZ0)/2,(NZ-BZ0)/2,-1,EV,[],brB);const r=frame(BX1,(BZ0+BZ1)/2,Math.PI/2);wall(r,-(BZ1-BZ0)/2,(BZ1-BZ0)/2,F1,EV,[],brB);wall(r,-(BZ1-BZ0)/2,(BZ1-BZ0)/2,-9,F1,[],lime)}
  // 116th Street: a five-bay centre standing half a metre forward, three bays to the east and four to the west; +x is east
  {const Z=BZ1+.5,c=frame(BC,Z,0),d=frame(BC,BZ1,0),sg=[...K,7],R=X=>rows(X,sg,{lin:1}).map(h=>h.y>y7?{...h,h:1.45}:h),bs=(q,a,b,X)=>{wall(q,a,b,F1-.05,EV,R(X),brB);wall(q,a,b,-9,F1-.05,X.filter(x=>x).map(x=>({x,y:-1.35,w:1.12,h:1.35,hb:[.5]})),lime);far(NEAR,()=>{for(let y=-4;y<F1-.4;y+=.55)if(y<-1.6||y>.1)q.b(b-a,.035,.012,limeD,(a+b)/2,y,.004)})};
   bs(c,-7,7,[-4.96,-2.48,0,2.48,4.96]);bs(d,7,E,[8.65,10.95,13.25]);bs(d,BX0-BC,-7,[-8.7,-11,-13.3,-15.5]);for(const s of[-1,1]){const r=frame(BC+s*7,(Z+BZ1)/2,s*Math.PI/2);r.b(.5,EV-F1,.2,brB,0,F1,-.1);r.b(.5,F1+9,.2,lime,0,-9,-.1);quoins(c,s*7,-s,F1+.35,EV-1)}quoins(d,E,-1,F1+.35,EV-1);quoins(d,BX0-BC,1,F1+.35,EV-1)}
  addSolid([[BX0,NZ],[W0,NZ],[W0,BZ0],[BX1,BZ0],[BX1,BZ1],[BX0,BZ1]],-12,EV);
  const crt=[[W0,BZ0],...C[1],...C[0],[BX1,BZ0]],str=[[BX1,BZ1],[BC+7,BZ1],[BC+7,BZ1+.5],[BC-7,BZ1+.5],[BC-7,BZ1],[BX0,BZ1]],seg=P=>P.slice(1).map((p,i)=>[P[i],p]),SG=seg(str),NT=[[[BX0,NZ],[W0,NZ]],[[W0,NZ],[W0,BZ0]]];
  // main cornice under the attic storey (it breaks round the bays), belts, frieze and crown
  cornice([...seg(crt),...SG,...NT],y7-.3,.72,lime);for(const[a,b]of[...seg(crt),...SG])run(a,b,y7-.62,.32,.07,lime,.07);
  const top=[[[W0,BZ0],[BX1,BZ0]],...SG,NT[1]];for(const[a,b]of top)run(a,b,EV-1.4,.5,.06,lime,.06);cornice(top,EV-.9,.92,lime);
  for(const[a,b]of SG){run(a,b,F1-.1,.4,.14,lime,.14);run(a,b,hF(2)+.1,.26,.1,lime,.1)}
  // hipped copper roof; its west end runs into Hewitt's
  const o=.6,e=EV+.08,zr=(BZ0+BZ1)/2,rn=(BZ1-BZ0)/2+o,zs=BZ1+o,xe=BX1+o,xw=(HX0+HX1)/2;
  {const t=(RG-e)/rn,yn=e+(NZ-.6-BZ0+o)*t;const Q=[[W0-o,e,BZ0-o],[xe,e,BZ0-o],[xe-rn,RG,zr],[xw,RG,zr],[HX1-1,yn,NZ-.6],[W0-o,yn,NZ-.6]];face([Q[5],...Q.slice(0,5)],copper);far(NEAR,()=>seams(Q,copper));face([[W0-o,e-.1,BZ0-o],[W0-o,e-.1,NZ-.6],[W0-o,yn,NZ-.6]],copD,[-1,0,0]);box(W0-HX1+.2,.25,.7,copD,(HX1+W0)/2,yn-.25,NZ-.3)}
  roofFace([[xe,e,zs],[BX0,e,zs],[xw,RG,zr],[xe-rn,RG,zr]],copper);roofFace([[xe,e,BZ0-o],[xe,e,zs],[xe-rn,RG,zr]],copper);
  bar([xw,RG+.05,zr],[xe-rn,RG+.05,zr],.09,copD,6);for(const z of[BZ0-o,zs])bar([xe,e+.05,z],[xe-rn,RG+.05,zr],.07,copD,6);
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
 {const xr=(HX0+HX1)/2,dy=EV+.3,W0=BC-15.3,HW=[[[HX1,-57.4],[HX1,-22]],[[HX0,HZ1],[HX0,HZ0]],[[HX1,HZ1],[HX0,HZ1]],[[HX0,HZ0],[HX1,HZ0]]];
  // Hewitt: nine pedimented dormers to the court (the middle one wider), twelve to Claremont, one north, two on the 116th Street hip
  for(const d of[0,4,-4,7.6,-7.6,11.1,-11.1,15.1,-15.1,19.2])dormer(HX1-.2,HC+d,Math.PI/2,dy,d&&Math.abs(d)!==15.1?{w:1.6,n:1}:{w:2.7,ph:.95,n:2});
  for(const z of[-64.5,-61,-55.5,-52,-48.7,-45.4,-31.2,-28,-24.6,-21,-17,-13])dormer(HX0+.2,z,-Math.PI/2,dy);
  dormer(xr,HZ0+.2,Math.PI,dy,{w:2.4});for(const d of[-1.95,1.95])dormer(xr+d,HZ1-.2,0,dy,{w:1.6,h:1.5,hip:1,ph:.8,n:1});
  // the wide centre dormer on Claremont: a copper-clad attic wall with four windows under its own low hip
  {const z0=-42.1,z1=-34.6,zc=(z0+z1)/2,yt=EV+2.1,xf=HX0+.2,f=frame(xf,zc,-Math.PI/2),t=(RG-EV-.08)/((HX1-HX0)/2+.6),xm=HX0-.6+(yt-EV-.08)/t;
   box(.3,yt-EV,z1-z0,copper,xf+.15,EV,zc);for(const z of[z0+.1,z1-.1])box(xm-xf,yt-EV,.2,copper,(xf+xm)/2,EV,z);box(.5,.2,z1-z0+.6,copD,xf,yt-.1,zc);
   const A=[xf-.3,yt,z0-.3],B=[xm,yt,z0-.3],C=[xr,RG,zc],D=[xf+4.05,RG,zc],A2=[xf-.3,yt,z1+.3],B2=[xm,yt,z1+.3];roofFace([A,B,C,D],copper);roofFace([B2,A2,D,C],copper);roofFace([A2,A,D],copper);
   for(const x of[-2.7,-.9,.9,2.7]){f.b(1.2,1.35,.08,glassL,x,EV+.45,.02);far(NEAR,()=>{f.b(1.3,.06,.1,frameG,x,EV+1.1,.03);f.b(.06,1.35,.1,frameG,x,EV+.45,.03)})}far(NEAR,()=>f.b(7.5,.14,.14,copD,0,EV+.25,.05))}
  // copper gutter and anthemion cresting round Hewitt's eaves
  const cr=[];for(const[a,b]of HW){run(a,b,EV-.02,.16,.2,copD,.85,{off:.72});cr.push(...along(a,b,.36,.82,EV+.3))}far(NEAR,()=>inst(new THREE.ConeGeometry(.085,.36,4),copD,cr));
  chimney(-205.6,-17.6,2.3,2.3,25.6,29.3);chimney(-205.5,-67.3,1.5,1.2,24.4,28.3);
  // Brooks: seven small hip-roofed dormers to 116th Street, two to the court
  for(const d of[0,3.15,-3.15,8.9,-8.9,13.4,-13.4])dormer(BC+d,BZ1-.2,0,dy,{w:1.5,h:1.45,hip:1,ph:.75,n:1});
  // court side: flat-roofed copper dormers, the brick gable between the two tall chimneys, a chimney at each end, the copper bulkhead on the slope
  {const f=frame(BC,BZ0,Math.PI);for(const d of[-9.8,-4.3,4.6,10.4]){const w=2;f.b(w,1.5,3.6,copD,d,EV+.1,-2);f.b(w+.4,.16,4,copper,d,EV+1.6,-1.9);for(const s of[-1,1]){f.b(.78,.95,.06,glassL,d+s*.44,EV+.5,-.19);far(NEAR,()=>{f.b(.8,.05,.05,sashK,d+s*.44,EV+.95,-.15);for(const q of[-.4,.4])f.b(.05,.95,.05,sashK,d+s*.44+q,EV+.5,-.15)})}}
   f.b(3.2,2.6,2.4,brB,0,EV-.2,-1.35);f.b(3.5,.18,2.7,copD,0,EV+2.4,-1.3);for(const s of[-1,1])win(f,s*.72,EV+.35,.95,1.2,-.13,{sill:1,bare:1});f.b(3,.2,.1,lime,0,EV+1.6,-.12);
   for(const s of[-1,1]){const q=f.p(s*2.4,0,-.85);chimney(q[0],q[2],1.65,1.6,EV-.3,EV+4.4,brB);const e=f.p(s*14.1,0,-1.3);chimney(e[0],e[2],1.25,1.6,EV-.1,EV+4,brB);for(const[x,w]of[[2.4,1.65],[14.1,1.25]])for(const t of[-1,1])far(NEAR,()=>{for(let y=EV+.5,i=0;y<EV+3.6;y+=.4,i++)f.b(i%2?.36:.22,.38,.06,lime,s*x+t*(w/2-(i%2?.17:.1)),y,x>9?-.49:-.04)})}
   f.b(3,1.8,2.6,copD,6.9,EV+.7,-2.6);f.b(2.3,2.4,2.2,copD,6.9,EV+2.5,-2.7);f.b(2.5,.14,2.4,copper,6.9,EV+4.9,-2.7);far(NEAR,()=>{for(let x=-1;x<=1;x+=.33)f.b(.05,2.4,.05,copper,6.9+x,EV+2.5,-1.58)})}
  // cresting along Brooks' eaves, and the plant on the low wing's roof
  {const cr=[...along([W0-.5,BZ0],[BX1,BZ0],.4,.62,EV+.28),...along([BX1,BZ1],[BX0,BZ1],.4,.62,EV+.28)];far(NEAR,()=>inst(new THREE.ConeGeometry(.1,.34,4),copD,cr))}
  for(const x of[-198.9,-194]){box(2.7,1.5,2.5,potG,x,24.5,-61.4);for(const a of[-.62,.62])for(const b of[-.6,.6])cyl(.5,.5,.08,dark,x+a,26,-61.4+b,16);box(3.1,1.1,1.7,sLead,x,24.7,-64);for(const a of[-1.3,1.3])box(.1,.3,1.7,iron,x+a,24.35,-64)}bar([-192.2,24.75,-63.9],[-190.4,24.75,-63.9],.12,potG,8);
  for(const[a,b]of[[[BX1,BZ1],[BX0,BZ1]],[[W0-.6,BZ0],[BX1,BZ0]]])run(a,b,EV-.02,.16,.2,copD,0,{off:.56});
 }

 // ================= Hewitt's court entrance =================
 {const f=frame(HX1,HC,Math.PI/2),y3=hF(3),y6=hF(6),ft=y3-.78; // +x is north here, +z is out into the court
  // two-storey limestone porch: rusticated piers, two Tuscan columns on pedestals, entablature, balcony
  f.b(7.2,y3-F1,.3,lime,0,F1,.15);
  // toothed quoins down both edges of the porch wall and of the bay above
  for(const s of[-1,1]){for(let y=F1;y<y3-.9;y+=.84)f.b(.34,.42,.22,lime,s*3.75,y,.11);for(let y=y3+.5;y<y6-.7;y+=.84)f.b(.3,.42,.14,lime,s*2.48,y,.07)}
  for(const s of[-1,1]){f.b(1.15,ft-F1,.5,lime,s*3.05,F1,.25);far(NEAR,()=>{for(let y=F1+.6;y<ft-.3;y+=.62)f.b(1.19,.05,.54,limeD,s*3.05,y,.25)});
   f.b(.95,1.05,.95,lime,s*2.3,F1,1);f.b(1.07,.12,1.07,lime,s*2.3,F1+1.05,1);f.c(.43,.43,.15,smooth,s*2.3,F1+1.17,1,24);f.c(.3,.36,ft-F1-1.62,smooth,s*2.3,F1+1.32,1,24);f.c(.41,.31,.16,smooth,s*2.3,ft-.3,1,24);f.b(.86,.14,.86,smooth,s*2.3,ft-.14,1);
   const q=f.p(s*2.3,0,1);solid(q[0]-.5,q[0]+.5,q[2]-.5,q[2]+.5,0,ft)}
  f.b(6.2,.3,1.5,lime,0,ft,.75);f.b(6.2,.3,1.44,smooth,0,ft+.3,.72);f.b(6.5,.1,1.66,lime,0,ft+.6,.83);f.b(6.9,.16,1.9,lime,0,ft+.7,.95);
  far(NEAR,()=>{const D=[];for(let x=-3;x<=3;x+=.3)D.push(f.p(x,ft+.5,1.56).concat(f.ry));for(let z=.2;z<1.5;z+=.3)for(const s of[-1,1])D.push(f.p(s*3.16,ft+.5,z).concat(f.ry));inst(new THREE.BoxGeometry(.14,.12,.14),lime,D)});
  far(NEAR,()=>irail(U(f,-3.3,3.3,.08,1.8),ft+.86));
  f.b(6,.06,1.4,white,0,ft-.06,.72);far(NEAR,()=>{f.b(.34,.46,.03,bronzeP,-3.05,F1+1.5,.515)});
  for(const z of[-57.05,-22.3]){cyl(.06,.06,EV-1-F1,copD,HX1+.1,F1,z,8);far(NEAR,()=>{for(let y=F1+2;y<EV-1;y+=3.2)box(.2,.06,.2,copD,HX1+.1,y,z);box(.26,.3,.26,copD,HX1+.13,EV-1.2,z)})}
  // arched doorway with black doors and a fanlight
  f.b(2.3,2.75,.1,sashK,0,F1,.32);f.b(.04,2.7,.03,dark,0,F1,.375);for(const s of[-1,1]){f.b(.34,2.75,.3,lime,s*1.32,F1,.42);far(NEAR,()=>{for(let i=0;i<3;i++)for(const q of[.36,.78])f.b(.34,.4,.03,glassL,s*q,F1+1.05+i*.48,.375);f.b(.8,.62,.025,dark,s*.57,F1+.22,.372);f.b(.05,.3,.06,alu0,s*.12,F1+1.05,.4)})}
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
  // the two small iron balconies on the sixth floor, over the fourth window from the centre
  for(const s of[-1,1]){const x=s*11.66;f.b(2.9,.18,.8,lime,x,y6+.7,.4);for(const q of[-1.1,1.1])f.b(.22,.42,.6,lime,x+q,y6+.28,.3);far(NEAR,()=>irail(U(f,x-1.4,x+1.4,.06,.74),y6+.88,.9))}
  // lanterns on posts and clipped box in terracotta pots either side of the door
  for(const s of[-1,1]){const l=f.p(s*4.05,0,1.45);far(NEAR,()=>lantern(l[0],F1,l[2],2.35));const q=f.p(s*1.55,0,1.75);lathe([[.001,0],[.2,0],[.24,.1],[.34,.52],[.36,.56],[.3,.56],[.001,.5]],potM,q[0],F1,q[2],14);sphere(.36,leafM,q[0],F1+.86,q[2])}
 }

 // ================= Brooks' court front: the porch, the door, the frontispiece =================
 {const f=frame(BC,BZ0,Math.PI),ct=5.95,r=.34,cz=CZ,y1=hF(3)+.62,PW=15.7; // +x is west here, +z is out into the court
  // ten smooth Ionic columns: a pair each side of the door, three more to each side
  for(const x of[-15.3,-11.1,-7,-2.85,-2,2,2.85,7,11.1,15.3]){f.b(.84,.14,.84,lime,x,F1,cz);f.c(r*1.25,r*1.36,.14,smooth,x,F1+.14,cz,20);f.c(r*.84,r,ct-F1-.6,smooth,x,F1+.28,cz,20);f.c(r*1.06,r*.86,.12,smooth,x,ct-.32,cz,20);f.b(r*2.9,.2,r*2.4,smooth,x,ct-.2,cz);
   for(const s of[-1,1])add(new THREE.CylinderGeometry(.125,.125,r*2.5,12).rotateX(Math.PI/2),smooth,...f.p(x+s*r*1.32,ct-.24,cz),{ry:f.ry});far(NEAR,()=>{for(const s of[-1,1])for(const k of[.105,.055])add(new THREE.TorusGeometry(k,.018,5,14),smooth,...f.p(x+s*r*1.32,ct-.24,cz+r*1.25),{ry:f.ry})});const q=f.p(x,0,cz);solid(q[0]-.3,q[0]+.3,q[2]-.3,q[2]+.3,0,ct)}
  // entablature, its returns to the wall, plaster ceiling
  f.b(2*PW,.34,.66,lime,0,ct,cz);f.b(2*PW,.34,.58,smooth,0,ct+.34,cz);f.b(2*PW+.7,.24,1.2,lime,0,ct+.68,cz+.08);for(const s of[-1,1]){f.b(.6,.68,cz,lime,s*(PW-.3),ct,cz/2);f.b(1,.24,cz+.4,lime,s*(PW-.15),ct+.68,cz/2+.2)}
  f.b(2*PW-1,.06,cz,white,0,ct+.34,cz/2);
  far(NEAR,()=>{const D=[];for(let x=-PW+.1;x<=PW;x+=.34)D.push(f.p(x,ct+.56,cz+.38).concat(f.ry));inst(new THREE.BoxGeometry(.17,.12,.17),lime,D)});
  // lean-to roof of red tile behind the cornice, broken by the limestone balcony over the door
  {const y0=ct+.92,X=PW+.2,A=f.p(-X,y0,cz+.55),B=f.p(X,y0,cz+.55),C=f.p(X,y1,0),D=f.p(-X,y1,0);face([A,B,C,D],tileR);face([B,C,f.p(X,y0,0)],tileR,[-1,0,0]);face([A,D,f.p(-X,y0,0)],tileR,[1,0,0]);
   far(NEAR,()=>{for(let x=-X+.12;x<X;x+=.32){if(Math.abs(x)<3.05)continue;bar(f.p(x,y0+.04,cz+.55),f.p(x,y1+.04,0),.07,tileR,5)}});
   f.b(6,y1-y0-.1,cz+.3,lime,0,y0,cz/2+.12);f.b(6,.3,.5,lime,0,y0,cz+.18);for(const s of[-1,1]){f.b(.95,1.25,.5,lime,s*2.52,y0+.3,cz+.18);f.b(.65,.7,.04,limeD,s*2.52,y0+.55,cz+.44);f.b(.3,1.25,cz-.1,lime,s*2.85,y0+.3,cz/2)}f.b(4.1,.16,.42,lime,0,y0+1.24,cz+.18);f.b(6.1,.12,.6,lime,0,y0+1.45,cz+.18);
   far(NEAR,()=>{const L=[];for(let x=-1.85;x<1.9;x+=.3)L.push(f.p(x,y0+.3,cz+.18));inst(new THREE.LatheGeometry([[.06,0],[.1,.06],[.06,.14],[.12,.4],[.07,.75],[.1,.94]].map(p=>new THREE.Vector2(...p)),10),smooth,L)});f.b(4.1,.12,.42,lime,0,y0+1.33,cz+.18)}
  // arched entrance: oak doors, fanlight with iron bars, blocked limestone surround, wall lanterns
  f.b(2.4,2.5,.12,oak,0,F1,.06);f.b(.04,2.5,.03,dark,0,F1,.125);for(const s of[-1,1]){f.b(.5,2.5,.22,lime,s*1.45,F1,.11);far(NEAR,()=>{f.b(.8,1.2,.04,glassL,s*.6,F1+1.05,.13);f.b(.84,.66,.03,dark,s*.6,F1+.22,.127);for(const q of[-.2,.2])f.b(.03,1.2,.03,dark,s*.6+q,F1+1.05,.155);for(let y=F1+.3;y<F1+2.4;y+=.62)f.b(.56,.05,.26,limeD,s*1.45,y,.11);f.b(.04,.28,.06,dkb,s*.12,F1+1,.15)});const l=f.p(s*2.45,F1+2.1,.3);far(NEAR,()=>{lantern(l[0],l[1],l[2],0);box(.05,.05,.3,iron,l[0],l[1]+.2,l[2]+.15)})}
  {const sh=new THREE.Shape();sh.absarc(0,0,1.2,0,Math.PI,false);add(new THREE.ShapeGeometry(sh,20),glass,...f.p(0,F1+2.52,.1),{ry:f.ry});add(new THREE.TorusGeometry(1.42,.22,8,24,Math.PI),lime,...f.p(0,F1+2.52,.12),{ry:f.ry});f.b(2.4,.1,.16,oak,0,F1+2.46,.1);f.b(.42,.62,.34,lime,0,F1+3.62,.17);
   far(NEAR,()=>{for(let i=1;i<8;i++){const a=i*Math.PI/8;bar(f.p(0,F1+2.56,.13),f.p(Math.cos(a)*1.18,F1+2.56+Math.sin(a)*1.18,.13),.018,dark,4)}add(new THREE.TorusGeometry(.6,.018,5,16,Math.PI),dark,...f.p(0,F1+2.56,.13),{ry:f.ry})})}
  // frontispiece over the porch: three storeys of three-part windows between toothed quoins and long consoles, under a pediment
  {const yt=17.05;f.b(4.1,yt-y1+.4,.2,lime,0,y1-.4,.1);for(const s of[-1,1])for(let y=y1;y<yt-.5;y+=.88)f.b(.26,.44,.16,lime,s*2.16,y,.08);
   for(const[y,h]of[[hF(3)+1,1.75],[hF(4)+.95,1.85],[hF(5)+.95,1.75]]){f.b(2.55,h+.14,.05,sashK,0,y-.07,.2);for(const x of[-.84,0,.84]){f.b(.76,h,.05,glassL,x,y,.215);far(NEAR,()=>{f.b(.76,.06,.06,sashK,x,y+h*.62,.23);for(const q of[-.13,.13])f.b(.025,h*.6,.04,sashK,x+q,y,.235);for(const q of[.2,.4])f.b(.76,.025,.04,sashK,x,y+h*q,.235)})}f.b(2.9,.14,.3,lime,0,y-.18,.2)}
   for(const y of[hF(4)+.05,hF(5)+.05]){f.b(2.6,.62,.05,smooth,0,y-.02,.21);far(NEAR,()=>{for(const x of[-.86,0,.86])f.b(.7,.4,.04,limeD,x,y+.1,.225)})}
   for(const s of[-1,1]){f.b(.3,yt-y1,.12,smooth,s*1.6,y1,.24);f.b(.34,1,.34,lime,s*1.72,yt-1.05,.3);f.b(.4,.2,.5,lime,s*1.72,yt-.1,.35)}
   f.b(4.2,.3,.5,lime,0,yt,.25);f.b(4.7,.13,.8,lime,0,yt+.3,.4);pedi(4.7,.98,.7,lime,...f.p(0,yt+.43,.35),f.ry);far(NEAR,()=>pedi(3.5,.62,.04,limeD,...f.p(0,yt+.52,.71),f.ry))}
  // cheek blocks beside the porch steps
  for(const s of[-1,1]){f.b(.5,F1-CT+.25,1.3,lime,s*2.85,CT,cz+1.25);const q=f.p(s*2.85,0,cz+1.25);solid(q[0]-.25,q[0]+.25,q[2]-.65,q[2]+.65,0,F1+.3)}
 }

 // ================= the terraces: limestone balustrade along both halls, piers at the steps =================
 {const bx=-199.3,bz=BZ0-CZ,pier=(x,z)=>{box(.62,1.1,.62,lime,x,F1,z);box(.74,.12,.74,lime,x,F1+1.1,z);solid(x-.3,x+.3,z-.3,z+.3,0,F1+1.2)};
  balus(bx,-57.1,bx,HC-3.15,F1);balus(bx,HC+3.15,bx,bz-.4,F1);for(const s of[-1,1])for(const[a,b]of[[3.3,6.55],[7.45,10.65],[11.55,14.85]])balus(BC+Math.min(s*a,s*b),bz,BC+Math.max(s*a,s*b),bz,F1);balus(BX1+.5,bz,-165.5,bz,F1);
  for(const z of[HC-2.9,HC+2.9]){pier(bx,z);far(NEAR,()=>add(new THREE.CylinderGeometry(.2,.2,.05,4).rotateZ(Math.PI/2),limeD,bx+.31,F1+.62,z))}
  // terracotta urn on each step pier of Hewitt
  for(const s of[-1,1]){lathe([[.001,0],[.16,0],[.1,.08],[.26,.3],[.3,.42],[.22,.5],[.001,.5]],potM,bx,F1+1.22,HC+s*2.9,14);sphere(.27,leafM,bx,F1+1.85,HC+s*2.9)}
 }

 // ================= the courtyard: benches, clipped box, cafe tables, planters =================
 {const G=CT;
  // teak benches under the terraces, facing the lawn
  const seat=(x,z,ry,L=1.75)=>{const b=frame(x,z,ry);for(let i=0;i<5;i++)b.b(L,.03,.085,teak,0,G+.42,-.2+i*.105);b.b(L,.08,.05,teak,0,G+.92,-.31);b.b(L,.06,.05,teak,0,G+.55,-.27);for(const s of[-1,1]){b.b(.07,.96,.07,teak,s*(L/2-.03),G,-.3);b.b(.07,.64,.07,teak,s*(L/2-.03),G,.24);b.b(.08,.04,.62,teak,s*(L/2-.03),G+.64,-.02)}b.b(L,.07,.04,teak,0,G+.34,.24);far(NEAR,()=>{for(let q=-L/2+.13;q<L/2-.08;q+=.115)b.b(.05,.33,.02,teak,q,G+.6,-.29)});const a=b.p(-L/2,0,-.33),c=b.p(L/2,0,.28);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2]),G-.5,G+.6)};
  for(const z of[-51.4,-46.6,-33.6,-30.6])seat(-196.9,z,Math.PI/2);for(const x of[-191.6,-177.2,-174.6])seat(x,-28.2,Math.PI);
  // hydrangeas and box at the foot of the balustrades: leafy mounds with cream-green flower heads
  {const LV=[],FL=[],sp=new THREE.SphereGeometry(1,10,8),put1=(x,z,i)=>{const r=.42+.16*Math.abs(Math.sin(i*7.3));LV.push([x,G+r*.7,z,i,r*1.15,r,r]);if(i%3)for(let k=0;k<17;k++){const a=k*2.4+i,q=.25+.7*((k*.37)%1);FL.push([x+Math.sin(a)*r*q*1.1,G+r*.7+r*Math.sqrt(1-q*q*.8)*.98,z+Math.cos(a)*r*q,0,.075,.05,.075])}};
   let i=0;for(let x=-198.2;x<BC-3.6;x+=.95)put1(x,-26.65,i++);for(let x=BC+3.9;x<-166.2;x+=.95)put1(x,-26.65,i++);for(let z=-52.5;z<HC-5.8;z+=1.05)put1(-198.6,z,i++);for(let z=HC+6;z<-27.4;z+=1.05)put1(-198.6,z,i++);
   inst(sp,leafM,LV);far(NEAR,()=>inst(new THREE.SphereGeometry(1,7,5),flowerM,FL))}
  for(const[z,r]of[[HC-3.9,.5],[HC-5,.42],[HC+3.9,.5],[HC+5,.42],[HC-6.1,.36],[HC+6,.36]]){sphere(r,leafM,-197.8,G+r*.8,z,{s:[1,.9,1]});solid(-197.8-r*.7,-197.8+r*.7,z-r*.7,z+r*.7,G-1,G+r*1.6)}
  // dark green cafe tables and chairs on the brick
  const TL=[],CH=[],set=(x,z,a0,n=3)=>{TL.push([x,G,z]);for(let i=0;i<n;i++){const a=a0+i*6.283/n;CH.push([x+Math.sin(a)*.62,G,z+Math.cos(a)*.62,a+Math.PI])}solid(x-.35,x+.35,z-.35,z+.35,G-1,G+.75)};
  for(const[x,z,a,n]of[[-194.9,-49,.4,2],[-192.8,-51.8,1.2,3],[-193.2,-47.2,2,2],[-187.2,-50.6,.3,4],[-183,-48.4,1,3],[-180.8,-51.2,.8,3]])set(x,z,a,n);
  far(NEAR,()=>{const tg=new THREE.LatheGeometry([[.001,0],[.2,0],[.2,.02],[.025,.05],[.025,.7],[.34,.7],[.34,.725],[.001,.725]].map(p=>new THREE.Vector2(...p)),14);inst(tg,bistroG,TL);
   const cg=new THREE.BoxGeometry(.38,.03,.38).translate(0,.45,0),bk=new THREE.BoxGeometry(.38,.36,.025).translate(0,.68,-.19),lg=new THREE.BoxGeometry(.025,.45,.025);inst(cg,bistroG,CH);inst(bk,bistroG,CH);
   const LG=[];for(const c of CH)for(const[a,b]of[[-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]]){const cs=Math.cos(c[3]),sn=Math.sin(c[3]);LG.push([c[0]+a*cs+b*sn,G+.225,c[2]-a*sn+b*cs])}inst(lg,bistroG,LG)});
  // four clipped standards in pale round pots on the east side, two big square planters by the brick square
  for(const z of[-43.6,-40.4,-37.2,-34]){const x=-173.2;lathe([[.001,0],[.4,0],[.43,.1],[.56,.66],[.62,.68],[.62,.78],[.52,.78],[.001,.72]],potG,x,G,z,20);cyl(.03,.045,1.3,wood,x,G+.72,z,6);sphere(.85,leafV,x,G+2.45,z,{s:[1,.78,1]});for(let i=0;i<5;i++)sphere(.42,leafV,x+Math.sin(i*1.26)*.55,G+2.35+.2*(i%2),z+Math.cos(i*1.26)*.55,{s:[1,.85,1]});solid(x-.5,x+.5,z-.5,z+.5,G-1,G+2)}
  for(const x of[-190.1,-179.9]){box(1,.8,1,white,x,G,-52.4);box(.9,.05,.9,dark,x,G+.78,-52.4);sphere(.55,leafM,x,G+1.2,-52.4,{s:[1,.8,1]});solid(x-.5,x+.5,-52.9,-51.9,G-1,G+1.6)}
 }

 // ================= 116th Street and Claremont Avenue: area railings on a granite kerb, the street door, quoins =================
 {const fz=-7.2,fx=-216.3,seg=(a,b,n)=>range(0,1,n+1).map(t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]),o={h:1.45,base:.45,gap:.14};
  far(320,()=>{fence(seg([-168.8,fz],[BC+1.7,fz],3),o);fence([...seg([BC-1.7,fz],[fx,fz],6),...seg([fx,fz],[fx,HZ0],12).slice(1)],o);fence([[BC+1.7,fz],[BC+1.7,BZ1]],o);fence([[BC-1.7,fz],[BC-1.7,BZ1]],o)});
  // Brooks' door on 116th Street: a plain limestone frame at pavement level, panelled doors, a transom
  {const g=groundAt(BC,fz).h,f=frame(BC,BZ1+.5,0);f.b(2.7,4.1,.22,lime,0,g,.11);f.b(3,.24,.4,lime,0,g+3.3,.2);f.b(3.2,.12,.5,lime,0,g+3.54,.25);f.b(1.8,2.3,.08,oak,0,g+.16,.2);f.b(1.8,.7,.06,glassL,0,g+2.52,.2);f.b(.04,2.3,.03,dark,0,g+.16,.245);
   far(NEAR,()=>{for(const s of[-1,1]){for(const y of[.4,1.4])f.b(.6,.7,.02,dark,s*.45,g+y,.245);f.b(.04,.25,.06,alu0,s*.1,g+1.15,.26)}f.b(1.8,.06,.05,dark,0,g+2.46,.24);f.b(.05,.7,.05,dark,0,g+2.52,.24)});
   f.b(2.6,.16,1.3,step,0,g,.65);for(const s of[-1,1])far(NEAR,()=>{const l=f.p(s*1.75,g+2.5,.25);lantern(l[0],l[1],l[2],0)})}

 }

 // the window pieces gathered by pane()
 {const u=new THREE.BoxGeometry(1,1,1);inst(u,glassL,WL.G);inst(u,shadeM,WL.S);inst(u,lime,WL.L);far(NEAR,()=>inst(u,sashK,WL.F))}
}
