// Pupin Physics Laboratories, the plaza above Dodge and the Northwest Corner Building.
import {THREE,add,box,cyl,lathe,prism,tube,bar,solid,inst,range,M4,lines,decal,rail,far,addSolid,lime,gran,smooth,step,brick,dkb,copper,iron,dark,wood,globe,alu,glass,fence,concrete,bluestone,hedgeM,LAMPS,stone,plain,pmat,slabs as deck,groundAt,PLANTERS} from '../kit.js';
export const drop=[[-54,-285],/^Northwest Corner/,[-51,-232]];
export default function build(){
 pupin();vestibule();northwest();link();
 plaza();gym();yard();kiosk();coffee();broadway();
}
const P=Math.PI,L=4.3,red=stone(0,'#66493f',{scale:.45,k:.67,bump:.46}),ash=stone(1,'#c7bca9',{k:.48,bump:.32,flood:.08}),patina=stone(3,'#6a9389',{rough:.55,k:.45,bump:.25,metal:.16}),reveal=plain('#302723'),sash=plain('#434345',.5,.4),umber=plain('#4b4038',.55,.3),white=plain('#c9c8ba'),blind=plain('#c1c1b9'),sill=plain('#bfb6a7',.5,.4),rib=plain('#a59c90',.5,.4);
// copper roofs in standing seam (the shader Havemeyer's roofs compile), its darker seams, and the bright verdigris of the gutters
const seam=pmat('hmseam',{params:{color:'#8bb9a6',roughness:.62},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u),f=abs(fract(u/.6)-.5)*.6,sm=smoothstep(.25-fx,.288,f),lod=smoothstep(.4,.1,fx);
 gAlb*=mix(.8,1.12,vn(vec2(u*.9,vWP.y*.6)+3.))*(.86+.24*vn(vWP.xz*.2));gAlb*=1.-.33*sm*lod;gR=.62;`}),rust=stone(3,'#45665d',{rough:.65,k:.4,bump:.2}),verd=stone(3,'#74b79c',{rough:.65,k:.5,bump:.25});
const pane=pmat('pupinPane',{params:{color:'#243340',roughness:.16,metalness:.15},body:`
 vec2 uv=vec2(abs(Nw.x)>.6?vWP.z:vWP.x,vWP.y);
 float bay=uv.x<-200.?(uv.x+286.8)/3.5:uv.x<-66.9?(uv.x+73.75)/2.993:uv.x<-39.?(uv.x+52.95)/2.90625:(uv.x+32.1)/3.027;
 float row=uv.y<25.71?floor((uv.y-4.39)/3.54):uv.y<29.?6.:uv.y<32.?7.:8.;
 float seed=h21(vec2(floor(bay+.53)+floor(vWP.z/10.)*7.,row+6.));
 float sky=smoothstep(.08,.73,normalize(vWP-cameraPosition).y);
 gAlb*=.7+.8*vn(uv*.43);gE=vec3(.055,.092,.15)*sky*(1.-uNight);
 gE+=mix(vec3(1.,.62,.34),vec3(.82,.89,1.),seed*.6)*uNight*(.032+.39*smoothstep(.51,.64,seed))*(.52+.48*vn(uv*.85));
 if(uv.y<7.4 && vWP.z>-277. && vWP.z<-222.)gE=mix(gE,vec3(.26,.194,.131)*(.62+.6*vn(uv*.87)),uNight*.71);`});
const block=(a,b,c,d,y,h,m)=>box(b-a,h,d-c,m,(a+b)/2,y,(c+d)/2);
const frame=(x,z,r=0)=>{const p=M4(x,z,r);return (w,h,d,m,u,y,v)=>box(w,h,d,m,...p(u,y,v),{ry:r})};
const dims=(g,m,l,d)=>far(d,()=>inst(g,m,l));
// The three masses share the same sill lines. The survey puts the east end at x = -25.2.
function pupin(){
 const wings=[[-80.6,-66.9,-277.3],[-66.9,-39,-280.2],[-39,-25.2,-277.3]],N=-296.4;
 for(const [a,b,z] of wings){
  block(a,b,N,z,-10.4,46.7,red);solid(a,b,N,z,-10.4,36.3);
  for(const [y,h,d,m] of [[-10.4,3.45,.15,gran],[-6.95,3.95,.1,lime],[-3,.3,.2,ash],[4.27,.24,.17,gran],[7.94,.24,.14,ash],[25.22,.19,.12,lime],[25.41,.3,.26,ash],[25.71,.12,.39,smooth],[32.06,.26,.16,ash],[35.43,.24,.14,ash],[35.67,.16,.28,smooth],[35.83,.26,.6,lime],[36.09,.17,.74,patina],[36.26,.3,.61,verd]])block(a-(a===-80.6?d:0),b+(b===-25.2?d:0),N-d,z+d,y,h,m);
  const n=Math.floor((b-a)/.31);
  dims(new THREE.BoxGeometry(.13,.19,.28),ash,range(a+.15,b-.15,n).map(x=>[x,35.72,z+.34]),210);
  for(const x of [a+1,b-1]){box(.79,.49,.24,copper,x,36.27,z+.64);add(new THREE.TorusGeometry(.174,.06,6,14),patina,x,36.5,z+.77)}
  for(const s of [-1,1])if(a===-66.9){const x=s<0?a:b;
   block(x-.13,x+.13,z,-277.34,L,31.2,ash);
   block(x-.19,x+.19,z,-277.31,35.61,.62,lime);
  }
 }
 roof();
 const bars=[],trims=[],blinds=[],units=[],grilles=[],louvers=[],courses=[];
 function face(cx,cz,r,w,n,span,back=false,center=false){
  const b=frame(cx,cz,r),p=M4(cx,cz,r),bay=span/(n-1),arr=(l,u,y,v,W,H,D)=>l.push([...p(u,y+H/2,v),r,W,H,D]);
  for(const s of [-1,1]){const x=s*(w/2-.56);
   if(back){b(1.12,7.05,.11,ash,x,-2.7,.056);for(let i=0;i<11;i++)arr(courses,x,-2.2+i*.61,.12,1.11,.023,.02)}
   b(1.12,31,.11,ash,x,L,.056);b(1.03,2.65,.09,lime,x,32.56,.14);b(.81,2.35,.05,ash,x,32.7,.2);
   for(let i=0;i<45;i++)arr(courses,x,4.6+i*.61,.12,1.11,.023,.02);
  }
  const win=(x,y,h,k,ac,shade,w=1.55)=>{
   b(w+.14,h+.1,.07,reveal,x,y-.05,.048);b(w,h,.06,pane,x,y,.088);
   arr(trims,x,y-.14,.155,w+.24,.14,.32);
   if(k)arr(trims,x,y+h+.045,.1,w+.28,.23,.2);
   for(const s of [-1,1])arr(bars,x+s*(w/2-.03),y,.13,.064,h,.063);
   for(const f of [0,.48,.97])arr(bars,x,y+h*f,.135,w,.075,.06);
   if(shade>.4){const t=.31+(shade-.4)*1.1;arr(blinds,x,y+h*(1-t),.14,w-.12,h*t,.018)}
   if(ac){arr(units,x,y+h-.7,.34,.79,.51,.58);arr(grilles,x,y+h-.635,.64,.65,.38,.042);
    for(let i=0;i<5;i++)arr(louvers,x,y+h-.59+i*.065,.67,.62,.018,.034)}
  };
  const arcade=(x,o,j)=>{
   // Paired upper windows under a brick arch with a limestone keystone
   win(x,o+25.98,1.94,0,!o&&j%3!==1,.2,1.72);win(x,o+29.22,1.52,0,false,.6,1.72);
   b(1.78,1.19,.13,ash,x,o+27.98,.07);b(1.53,.78,.07,lime,x,o+28.18,.17);b(1.39,.63,.07,ash,x,o+28.25,.22);
   const arc=(R,t)=>[Math.cos(t)*R,Math.sin(t)*R],Q=range(0,P,21);
   prism(Q.map(t=>arc(.89,t)),.08,pane,...p(x,o+30.74,.057),{ry:r});
   prism([...Q.map(t=>arc(1.1,t)),...Q.slice().reverse().map(t=>arc(.89,t))],.16,brick,...p(x,o+30.74,.11),{ry:r});
   prism([[-.106,0],[.106,0],[.17,.44],[-.17,.44]],.23,ash,...p(x,o+31.55,.13),{ry:r});
   for(const s of [-1,1]){b(.21,4.93,.18,brick,x+s*.995,o+25.81,.09);b(.33,.15,.24,ash,x+s*.995,o+30.62,.13)}
  };
  for(let j=0;j<n;j++){
   const x=j*bay-span/2;
   // The 120th Street side drops to a stone basement, with a second arcade in the brick above it
   if(back)arcade(x,-28.55,j);
   for(let i=back?-3:0;i<=5;i++){
    if(i===-1||i===-2)continue;
    if(center&&!back&&!i&&j>=3&&j<=7)continue;
    const q=Math.abs(Math.sin(cx+j*42.17+i*10.21)*831.7)%1;
    win(x,5.01+i*3.54,2.35,i<5,i>0&&i<5&&q>.22,(q*2.73+j*.25)%1);
   }
   arcade(x,0,j);
   win(x,32.4,2.57,0,j%3===0,.16);
  }
 }
 for(const [a,b,z] of wings){
  const n=a===-66.9?9:4,span=b-a-(n===9?4.65:4.72);
  face((a+b)/2,z,0,b-a,n,span,false,n===9);face((a+b)/2,N,P,b-a,n,span,true);
 }
 face(-80.6,-286.85,-P/2,19.1,5,14,true);face(-25.2,-286.85,P/2,19.1,5,14,true);
 const unit=new THREE.BoxGeometry(1,1,1);
 for(const [m,l,d] of [[sash,bars,175],[sill,trims,290],[blind,blinds,235],[white,units,260],[iron,grilles,180],[mull,louvers,80],[sash,courses,130]])dims(unit,m,l,d);
 // The setback observatory floor
 block(-61,-45.5,N,-280.5,36,5.68,red);
 for(const [y,h,d,m] of [[40.51,.18,.2,lime],[40.69,.26,.42,copper],[41.68,.09,.09,patina]])block(-61-d,-45.5+d,N-d,-280.5+d,y,h,m);
 block(-60.6,-45.9,N+.5,-281.2,41.77,.03,deckM);
 // brick parapet above the copper cornice, with piers and a stone coping
 for(const [a,b,c,d] of [[-60.95,-45.55,-280.85,-280.55],[-60.95,-45.55,N+.05,N+.35],[-60.95,-60.65,N+.35,-280.85],[-45.85,-45.55,N+.35,-280.85]]){block(a,b,c,d,41.77,.82,red);block(a-.04,b+.04,c-.04,d+.04,42.59,.09,lime)}
 for(const f of [.02,.2,.39,.58,.77,.98]){const x=-60.95+15.4*f;block(x-.24,x+.24,-280.85,-280.5,41.77,.94,red);block(x-.28,x+.28,-280.89,-280.46,42.71,.09,lime)}
 for(const x of range(-59,-47.5,5)){box(1.31,2.16,.1,pane,x,37.49,-280.43);box(1.55,.13,.29,lime,x,37.36,-280.4);box(1.32,.08,.11,sash,x,38.56,-280.35)}
 for(const x of range(-59,-47.5,5))box(1.3,2,.1,pane,x,37.5,N-.08);
 block(-60.9,-57.6,-287.9,-281.1,41.74,2.04,red);block(-61.1,-57.4,-288,-281,43.78,.2,copper);
 for(const x of [-48.1,-46.6])for(const z of [-294.4,-291.5]){
  box(1.45,1.45,2.68,concrete,x,41.77,z);
  for(const s of [-1,1])cyl(.48,.48,.09,iron,x,43.22,z+s*.63,14)
 }
 box(1.7,.98,.09,white,-59.26,42.43,-281);box(1.44,.79,.1,pane,-59.26,42.5,-280.92);
 bridge();
 dome(-53.3,-285.05,3.82,45.07,patina);dome(-47.2,-282.95,1.51,42.9,white);
}
// Hipped roof in standing-seam copper: a cross hip on each wing and a ridge between them, with gabled dormers on every slope.
// Positions are read from the 2024 aerial photo.
const tri=(m,...F)=>{const v=[];for(const f of F)for(let i=2;i<f.length;i++)v.push(...f[0],...f[i-1],...f[i]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();add(g,m,0,0,0)};
const EV=36.55,SL=.66,skirt=stone(3,'#7f938c',{rough:.6,k:.55,bump:.25,metal:.2});
function roof(){
 const N=-296.9,S=-276.7;
 for(const [a,b] of [[-81.2,-66.3],[-39.6,-24.6]]){
  const k=(b-a)/2,m=a+k,Y=EV+k*SL,A=[a,EV,N],B=[b,EV,N],C=[b,EV,S],D=[a,EV,S],E=[m,Y,N+k],F=[m,Y,S-k];
  tri(seam,[B,A,E],[D,C,F],[A,D,F,E],[C,B,E,F]);
  for(const [p,q] of [[A,E],[B,E],[C,F],[D,F],[E,F]])bar(p,q,.085,rust);
 }
 const z0=N,z1=-279.6,r=4.72,y=EV-.03,c=(z0+z1)/2;
 for(const [a,b] of [[-73.75,-60.9],[-45.6,-32.1]]){
  const q=c-1.08,t=c+1.08,Y=y+r;
  tri(seam,[[b,y,z0],[a,y,z0],[a,Y,q],[b,Y,q]],[[a,y,z1],[b,y,z1],[b,Y,t],[a,Y,t]]);
  tri(rust,[[a,Y,t],[b,Y,t],[b,Y,q],[a,Y,q]]);
 }
 // dormers: x, z of the front, and the way it faces
 for(const [x,z,ry] of [[-73.7,-278.6,0],[-64.9,-281.5,0],[-41.6,-281.5,0],[-32.1,-278.6,0],[-79.3,-290.4,-P/2],[-79.3,-283.6,-P/2],[-26.5,-290.8,P/2],[-26.5,-284.3,P/2],[-72.2,-295,P],[-64,-295,P],[-39.9,-295,P],[-31,-295,P]]){
  const p=M4(x,z,ry),y=EV+.95,q=(u,h,v)=>p(u,y+h,v),k=1.24;
  tri(seam,[q(-k-.2,1.48,.22),q(0,2.1,-1.05),q(0,2.1,-3),q(-k-.2,1.48,-2.05)].reverse(),[q(k+.2,1.48,.22),q(0,2.1,-1.05),q(0,2.1,-3),q(k+.2,1.48,-2.05)],[q(-k-.2,1.48,.22),q(k+.2,1.48,.22),q(0,2.1,-1.05)]);
  tri(umber,[q(-k,0,0),q(k,0,0),q(k,1.5,0),q(-k,1.5,0)],[q(-k,0,0),q(-k,1.5,0),q(-k,1.5,-2.2)],[q(k,0,0),q(k,1.5,-2.2),q(k,1.5,0)]);
  for(const s of [-1,1])box(.86,.94,.06,pane,...p(s*.52,y+.38,.03),{ry});
  box(2.5,.1,.14,umber,...p(0,y+.24,.05),{ry});box(2.84,.1,.3,umber,...p(0,y+1.39,.08),{ry});box(.12,1.1,.1,umber,...p(0,y+.3,.05),{ry});
 }
 // chimneys
 for(const [x,z,w,d,h] of [[-78,-293.6,1.5,1.2,6.4],[-68.1,-293.4,1.1,1.1,5.4],[-37,-293.4,1.1,1.1,5.4],[-78.4,-281.6,.9,.9,4]]){
  box(w,h,d,red,x,EV,z);box(w+.16,.22,d+.16,ash,x,EV+h,z);box(w-.35,.3,d-.35,rust,x,EV+h+.2,z)}
 // palmette cresting on the gutter, taller at the corners
 const L=[],leaf=new THREE.ExtrudeGeometry(new THREE.Shape([[-.16,0],[.16,0],[.2,.13],[.11,.24],[0,.33],[-.11,.24],[-.2,.13]].map(q=>new THREE.Vector2(...q))),{depth:.05,bevelEnabled:false});
 const run=(a,b,c,d,ry)=>{const n=Math.round(Math.hypot(c-a,d-b)/.46);for(let i=0;i<=n;i++){const e=i<1||i>n-1?2.1:1;L.push([a+(c-a)*i/n,36.55,b+(d-b)*i/n,ry,e,e,1.4])}};
 run(-81.17,-276.72,-66.4,-276.72,0);run(-66.3,-279.6,-39.6,-279.6,0);run(-39.5,-276.72,-24.62,-276.72,0);
 run(-81.17,-296.97,-61.8,-296.97,P);run(-44.7,-296.97,-24.62,-296.97,P);
 run(-81.2,-296.9,-81.2,-276.75,-P/2);run(-24.6,-296.9,-24.6,-276.75,P/2);run(-66.35,-279.5,-66.35,-276.8,P/2);run(-39.55,-279.5,-39.55,-276.8,-P/2);
 dims(leaf,verd,L,320);
}
// The glazed bridge to Schapiro CEPSR, carried on a shallow steel arch
function bridge(){
 const a=-25.2,b=-20.1,c=-286.4,d=-283.7;
 block(a,b,c,d,26.35,.4,concrete);block(a,b,c-.12,d+.12,29.45,.35,concrete);
 for(const z of [c,d]){block(a,b,z-.04,z+.04,26.75,2.7,clear);
  for(const x of range(a+.05,b-.05,6))box(.08,2.7,.12,mull,x,26.75,z);
  box(b-a,.08,.12,mull,(a+b)/2,28.1,z);
  const A=range(0,1,9).map(t=>[a+(b-a)*t,24.7+1.3*Math.sin(P*t),z]);
  for(let i=1;i<9;i++)bar(A[i-1],A[i],.08,concrete);
  for(let i=1;i<8;i++)bar(A[i],[A[i][0],26.4,z],.045,concrete);
 }
}
function dome(x,z,r,y,m){
 cyl(r*.95,r*.95,y-41.67,red,x,41.67,z,48);
 cyl(r*1.03,r*1.045,r*.24,m===white?m:skirt,x,y-.24*r,z,48);
 lathe(range(0,P/2,21).map(t=>[r*Math.cos(t),r*Math.sin(t)]),m,x,y,z,64);
 far(310,()=>{for(let i=0;i<28;i++){const a=i*P/14;
  add(new THREE.TorusGeometry(r*1.006,.007*r,5,25,P/2),m===white?rib:rust,x,y,z,{ry:a})}
  const g=new THREE.CylinderGeometry(r*1.075,r*1.075,r*.43,34,1,true,0,P).rotateZ(P/2);
  add(g,m,x,y,z,{ry:-.54});
  for(const a of [-1,1]){
   const v=M4(x,z,-.54);
   add(new THREE.TorusGeometry(r*1.065,r*.021,6,36,P).rotateY(P/2),patina,...v(a*r*.21,y,0),{ry:-.54});
  }
 });
}

// Bronze-framed glazed entrance with a clear central passage and glazed return to the east.
const brass=plain('#ab9064',.38,.52),mull=plain('#c6cacf',.5,.4),tin=plain('#696466',.53,.28),tar=plain('#4a4543',.5,.35),door=plain('#5d4d3d',.45,.4);
function doors(x,z,r,y,w=2.2,m=mull,open=false,leaf=pane){
 const b=frame(x,z,r);
 for(const s of [-1,1]){
  const u=w*s/4;
  b(.1,2.69,.17,m,s*w/2,y,0);
  if(open)continue;
  b(w/2-.12,2.55,leaf===pane?.08:.03,leaf,u,y+.08,0);
  for(const h of [0,.96,2.55])b(w/2,h?.1:.24,.14,m,u,y+h,.024);
  b(.056,2.6,.135,m,s*.03,y,.036);
  far(75,()=>{b(.037,.72,.04,alu,s*.18,y+.82,.19);for(const h of [.86,1.48])b(.037,.037,.12,alu,s*.18,y+h,.14)})
 }
 b(w+.14,.14,.18,m,0,y+2.64,0);
}
function vestibule(){
 const z=-273.52,c=-53.1;
 for(const v of [-278.9,-276.9,-274.9])box(1.42,.06,.1,globe,c,7.217,v);
 solid(-55.11,-54.76,-275.3,-274.75,L,7.28);
 box(.32,2.97,.5,ash,-54.94,L,-275);
 for(const [x0,x1,d] of [[-57.5,-48.6,z],[-48.6,-42.1,-275.52]]){
  block(x0,x1,-280.22,d,7.27,.71,tar);block(x0,x1,-280.24,d,7.98,.1,alu);
  block(x0,x1,-280.17,d,8.08,.09,concrete);
  for(const x of range(x0+.8,x1-.8,4))box(.08,.055,2.18,globe,x,7.218,d-1.45);
 }
 block(-57.47,-42.17,-280.17,-280,L,3,red);block(-57.47,-42.17,-280,-279.97,L,.3,ash);
 doors(c,-279.82,0,L,2.15,door);
 for(const x of [-56.3,-49.9,-46.67,-43.74]){
  box(2.13,2.42,.07,pane,x,L+.34,-279.87);
  box(2.14,.09,.12,tar,x,L+1.43,-279.83);
  box(2.14,.12,.31,step,x,L+.22,-279.73);
 }
 for(const x of [-57.2,-51.1,-48.65,-42.32])box(.17,2.95,1.56,tar,x,L,-278.96);
 for(const x of [-55.09,-51.1,-48.61,-42.18])box(.078,.7,.12,sash,x,7.28,(x<-48.62?z:-275.52)+.019);
 for(const [a,b,d,n] of [[-57.44,-55.13,z,1],[-51.07,-48.64,z,1],[-48.61,-42.15,-275.52,4]]){
  box(b-a,2.94,.07,clear,(a+b)/2,L,d);solid(a,b,-280,d,L-1,7.98);
  for(const x of range(a,b,n+1))box(.088,3,.14,tar,x,L,d+.05);
  for(const h of [0,.99,2.9])box(b-a,.092,.14,tar,(a+b)/2,L+h,d+.05);
 }
 for(const [x,d] of [[-57.46,z],[-48.62,z],[-42.14,-275.52]]){
  block(x-.05,x+.05,-280.2,d,L,2.98,clear);
  for(const v of range(-280.1,d,4))box(.17,3,.1,tar,x,L,v);
 }
 for(const s of [-1,1]){
  doors(c+s*1.48,z-.24,0,L,1.04,door);solid(c+s*1.48-.52,c+s*1.48+.52,z-.32,z-.2,L,7.27);
  box(.16,3,6.13,ash,c+s*2.06,L,-276.95);
 }
 doors(c,z-.24,0,L,1.9,door,true);
 box(4.04,.39,.36,tar,c,6.89,z-.18);box(4,.32,.06,reveal,c,6.91,z+.025);
 lines(['PUPIN PHYSICS LABORATORIES'],3.77,.26,c,7.07,z+.081,0,104,{color:'#b4aca0',shade:'#0007'});
 block(-55.05,-51.15,-280,z,4.301,.038,step);
 block(-54.16,-51.99,-275.85,z-.1,4.34,.019,sash);
 far(80,()=>{
  for(const u of range(-54.1,-52.05,33))box(.025,.013,2.16,tar,u,4.359,-274.74);
  for(const s of [-1,1]){
   box(.15,.29,.07,sash,c+2.065*s,5.27,z+.081);
   box(.093,.092,.024,alu,c+2.065*s,5.43,z+.127);
  }
 });
 // Registered National Historic Landmark tablet, transcribed from the lobby photograph
 const px=-54.73;
 box(.66,.59,.067,brass,px,5.54,-279.93);box(.61,.54,.055,dkb,px,5.565,-279.88);
 decal((g,W,H)=>{g.textAlign='center';g.fillStyle='#c6ae82';let y=55;
  for(const [t,k] of [['PUPIN PHYSICS LABORATORIES',42],['COLUMBIA UNIVERSITY',42],['HAS BEEN DESIGNATED A',28],['REGISTERED NATIONAL',43],['HISTORIC LANDMARK',43],['UNDER THE PROVISIONS OF THE',27],['HISTORIC SITES ACT OF AUGUST 21, 1935',27],['THIS SITE POSSESSES EXCEPTIONAL VALUE',27],['IN COMMEMORATING OR ILLUSTRATING',27],['THE HISTORY OF THE UNITED STATES',27],['U.S. DEPARTMENT OF THE INTERIOR',32],['NATIONAL PARK SERVICE',27],['1966',44]]){
   g.font='bold '+k+'px Georgia,serif';g.fillText(t,W/2,y,W-60);y+=k*1.48}
 },780,680,.59,.52,px,5.84,-279.829);
 far(75,()=>{for(const dx of [-.27,.27])for(const h of [5.6,6.07])box(.018,.018,.018,brass,px+dx,h,-279.835)});
}

// Moneo's 9 by 3 bay frame. The panel map is read off the photographs, storey by storey: ten rows on Broadway and 120th Street,
// nine above the plaza. - louvres with a window strip, / d white fins with the brace showing, p q grey fins,
// o D r the same fins over glass, G curtain wall, S the reading room's window below.
const TOP=63.3,H=5.98,FP=H/32,B0=TOP-10*H,B=TOP-9*H;
const screen=pmat('nwcFins',{params:{color:'#9d9c99',metalness:.12,roughness:.5},body:`
 float v=(vWP.y-${B0.toFixed(2)})/${FP.toFixed(6)},fw=fwidth(v);float a=fract(v);
 float l=mix(.72,.42+.62*smoothstep(.14,.94,a),1.-smoothstep(.16,.46,fw));
 gAlb*=l;gN=normalize(Nw+vec3(0.,.24*(a-.5)*(1.-smoothstep(.14,.36,fw)),0.));
 // after dark the lit rooms show warm between the upper blades
 float bay=floor(Nw.x<-.6?(vWP.z+295.43)/6.32:Nw.x>.6?(vWP.z+296.15)/6.4:Nw.z<0.?(vWP.x+107.63)/6.36:(vWP.x+108.35)/6.6),st=floor(v/32.);
 float lit=step(.47,h21(vec2(bay+floor(Nw.x*3.)*11.,st+3.)))*step(.45,fract(v/32.));
 gE=vec3(.012,.013,.015)*uNight+vec3(1.,.6,.26)*uNight*lit*(.09+.55*mix(smoothstep(.45,.1,a),.35,smoothstep(.3,.9,fw)))*(.6+.6*vn(vWP.xz*.6+vWP.y*.2));`});
// diagonal extrusions: the lean of the fins is carried in the roughness (above .5 they climb to the right)
const leanBody=`
 float u=abs(Nw.x)>.6?-sign(Nw.x)*vWP.z:sign(Nw.z)*vWP.x,s=roughness>.5?1.:-1.;
 float v=(vWP.y-s*u*.94)/.285,fw=fwidth(v),a=fract(v);
 // each extrusion: a lit upper lip, a rounded face and the dark gap under it
 float near=1.-smoothstep(.15,.45,fw),lip=smoothstep(.86,.92,a),gap=1.-smoothstep(.02,.02+max(.2,fw),a);
 gAlb*=mix(.84,(.72+.24*a+.22*lip)*(1.-.62*gap),near);gR=.55;
 vec3 up=vec3(0.,1.,0.);gN=normalize(Nw+up*(.55*(a-.45)*near));
 gE=vec3(.012,.013,.015)*uNight;`,lean=(c,r)=>pmat('nwcLean',{params:{color:c,metalness:.15,roughness:r},body:leanBody});
const frost='#d3d6d8',ashen='#9b9a97',LEAN={'/':[1,lean(frost,.6)],d:[-1,lean(frost,.4)],p:[1,lean(ashen,.6)],q:[-1,lean(ashen,.4)]};
const frameW=plain('#dfe2e3',.5,.1),finW=plain('#e2e4e5',.5,.15),finG=plain('#a5a4a1',.5,.12);
const curtain=pmat('nwcGlass',{params:{color:'#416173',roughness:.1,metalness:.2},body:`
 vec2 uv=vec2(abs(Nw.x)>.6?-vWP.z:vWP.x,vWP.y);vec3 V=normalize(vWP-cameraPosition);
 vec2 q=(uv-vec2(238.55,${B.toFixed(2)}))/vec2(1.6,${(H/2).toFixed(2)}),a=fract(q);float j=h21(floor(q)),k=h21(floor(q*vec2(.25,1.)));
 float top=smoothstep(.16,.75,normalize(vWP-cameraPosition).y);
 float shade=step(.62,j)*step(1.-(j-.55)*2.4,a.y);
 vec3 base=mix(vec3(.045,.085,.098),vec3(.12,.225,.25),top);
 // the white floor edge and hung ceiling behind the head of each pane, columns, blinds and what stands on the benches
 base=mix(base,vec3(.21,.31,.31),smoothstep(.86,.88,a.y)*.75+smoothstep(.78,.86,a.y)*.2);
 base=mix(base,vec3(.24,.32,.32),step(.8,h21(vec2(floor(q.x),3.)))*step(.62,a.x)*step(a.x,.86)*.7);
 base*=1.25;
 // seen through the plaza glass, a metre behind it: white columns and the long diagonals of the truss
 float plaza=step(-88.4,vWP.x)*step(.6,Nw.x);
 vec2 g=(uv+1.1*vec2(-V.z,V.y)/max(.3,abs(V.x))-vec2(238.55,${B.toFixed(2)}))/vec2(6.4,${H.toFixed(2)}),c=floor(g),f=fract(g);
 float dn=step(abs(c.x+c.y-2.),.1)+step(max(c.x,c.y),.1)*step(-.1,min(c.x,c.y))+step(abs(c.x)+abs(c.y-4.),.1),up=step(abs(c.x-4.)+abs(c.y-1.),.1);
 float aw=fwidth(g.x)+fwidth(g.y),truss=dn*(1.-smoothstep(.055,.055+aw,abs(f.x+f.y-1.)))+up*(1.-smoothstep(.055,.055+aw,abs(f.x-f.y)));
 truss=max(truss,1.-smoothstep(.03,.03+aw,abs(f.x-.5)))*plaza*(1.-smoothstep(.035,.11,aw));
 base=mix(base,vec3(.42,.50,.49),clamp(truss,0.,1.)*.85);
 gAlb=mix(base,vec3(.36,.50,.49),shade*mix(.6,.5,truss))*(.72+.35*j+.3*vn(uv*.18));
 float desk=step(a.y,.1+.18*h21(floor(uv*vec2(2.4,0.))+floor(q.y)))*step(.35,k);gAlb=mix(gAlb,vec3(.10,.13,.135),desk*.6);
 float light=step(.45,k)*.34+.035+.14*j;light*=1.-desk*.6;
 gE=vec3(.035,.075,.1)*(.35+top)*(1.-uNight)+uNight*mix(vec3(1.,.74,.48),vec3(.75,.88,1.),j*.6)*light*(.44+.6*a.y);
 gE+=vec3(.9,.86,.7)*step(.8,a.y)*step(a.y,.83)*step(.2,a.x)*step(a.x,.75)*(.05+uNight*.5)*step(.41,k);
 // the reading room on Broadway: a clear strip at the sill, a band of frosted green, then tall glass on a white ceiling set with lights
 if(Nw.x<-.6&&vWP.y<9.2&&vWP.z>-276.96&&vWP.z<-244.9){
  float y=vWP.y-.46,band=step(1.17,y)*step(y,3.7),up=step(3.7,y),t=(8.6-y)/max(.12,V.y);
  vec2 k=fract(vec2(vWP.z+V.z*t,vWP.x+V.x*t)/vec2(1.9,1.5)),kw=fwidth(vec2(vWP.z+V.z*t,vWP.x+V.x*t))/vec2(1.9,1.5);
  float dot=(1.-smoothstep(.13,.17+kw.x,abs(k.x-.5)))*(1.-smoothstep(.1,.14+kw.y,abs(k.y-.5)))*(1.-smoothstep(.25,.8,max(kw.x,kw.y)));
  gAlb=mix(mix(vec3(.05,.07,.065),vec3(.10,.16,.148),band),vec3(.16,.20,.20),up)*(.85+.3*vn(uv*.3));
  gE=vec3(.02,.035,.045)*(1.-uNight)+up*vec3(1.,.95,.85)*dot*(.12+.9*uNight)+uNight*(up*vec3(.62,.55,.46)*.62+band*vec3(.09,.125,.10)*(.7+.6*vn(uv*.35))+(1.-up-band)*vec3(.34,.25,.14)*(.35+.9*vn(vec2(uv.x*1.3,uv.y*2.))));}`});
const silver=plain('#b8c0c6',.5,.4),shadow=plain('#505d69',.55,.23),pearl=stone(5,'#a49b99',{k:.35,bump:.16});
const W=-108.35,E=-88.55,N=-296.15,S=-238.55,M0=.72;
function northwest(){
 block(W+.02,E-.02,N+.02,S-.02,B,TOP-B,shadow);
 const diag={},fins=[],strips=[],ribs=[];
 // rows read upwards from storey j0; m0 and m1 are the white corner posts at each end
 const side=(x,z,r,n,m0,m1,j0,rows)=>{
  const p=M4(x,z,r),b=frame(x,z,r),len=n===3?19.8:57.6,w=(len-m0-m1)/n,east=r===P/2;
  rows.forEach((row,jj)=>{for(let i=0;i<n;i++){
   const j=j0+jj,y=B0+j*H,t=row[i],G=t==='G';
   if(t==='S')continue;
   if(G){
    // glass runs out to the corner; the plaza bay stands proud of the frame
    const bay=east&&i<5,a=m0+i*w-(i?0:m0),e=m0+(i+1)*w+(i===n-1?m1:0),u=(a+e)/2,W1=e-a,project=bay?.86:.12,k=bay?4:3;
    b(W1,H,project,curtain,u,y,project/2);
    for(let q=0;q<=(row[i+1]!=='G'?k:k-1);q++)ribs.push([...p(a+q*W1/k,y+H/2,project+.05),r,.052,H,.12]);
    for(const f of bay?[0,.5]:[0,1/6,2/6,3/6,4/6,5/6])ribs.push([...p(u,y+H*f,project+.06),r,W1,.055,.12]);
    if(jj===rows.length-1||rows[jj+1][i]!=='G')b(W1,.2,project+.12,frameW,u,y+H-.2,project/2);
    if(!jj||rows[jj-1][i]!=='G')b(W1+.1,.42,project+.14,frameW,u,y-.3,project/2);
    continue;
   }
   const u=m0+(i+.5)*w;
   b(w,H,.16,frameW,u,y,.08);
   if(t==='-'){
    b(w-.4,1.16,.06,pane,u,y+1.85,.17);
    for(const k of [-1,0,1])strips.push([...p(u+k*(w-.4)/4,y+2.43,.21),r,.064,1.12,.07]);
    for(const [k0,k1] of [[1,10],[16,31]]){const a=k0*FP,h=(k1-k0)*FP;
     b(w-.4,h,.3,screen,u,y+a,.31);
     for(let v=0;v<=h+.01;v+=FP)fins.push([...p(u,y+a+v,.48),r,w-.36,.03,.12]);
    }
    b(w-.36,.08,.42,finG,u,y+2.93,.34);
    continue;
   }
   const open={o:'/',D:'d',r:'q'}[t],k=open||t,[s,back]=LEAN[k],pale=k==='/'||k==='d',o=pale?.05:.3;
   b(w-.4,H-.36,o,open?curtain:back,u,y+.18,.16+o/2);
   if(open)for(const q of [-1,0,1])strips.push([...p(u+q*(w-.4)/4,y+H/2,.2+o),r,.05,H-.4,.05]);
   const angle=Math.atan2(H-.4,w-.42)*s;
   box(Math.hypot(H-.4,w-.42)-.12,pale?.32:.12,.18,pale?frameW:finG,...p(u,y+H/2,.2+o),{ry:r,rz:angle});
   if(open)(diag[k]||=[]).push([...p(u,y+H/2,.16+o),r,(w-.42)/6.02,1,1]);
  }});
 };
 side(W,N,-P/2,9,M0,0,0,['/q/SSSSS/','//oqrrr//','/--qq-/-/','---q-q-//','----q--//','-/-q-----','----q--//','q--q-q--/','GG/q----/','GG-q-----']);
 side(E,N,P,3,0,M0,0,['ddp','-dp','--p','d--','-d-','d--','-d-','-p-','GGG','GGG']);
 side(E,S,P/2,9,0,0,1,['dDDoo/d--','GGGGG/d--','GGGGG/d--','GGGGG/-d-','GGGGG--d-','GGGGG--d-','GGGGG-q--','GGGGG--GG','-----/qGG']);
 side(W,S,0,3,0,0,1,['d/-','---','--d','d--','---','-/-','---','--d','---']);
 // the white post on the Broadway corner, jointed at every storey, and the frame's foot and head
 block(W-.16,W+M0,N-.16,N+M0,B0,8*H,frameW);
 far(200,()=>{for(let j=1;j<8;j++)block(W-.17,W+M0,N-.17,N+M0,B0+j*H-.02,.035,shadow)});
 block(W-.2,E+.1,N-.2,N+.1,B0-.1,.42,frameW);block(W-.2,W+.1,N,-276.9,B0-.1,.42,frameW);block(W-.2,W+.1,-245,S,B0-.1,.42,frameW);
 block(W-.2,W+.1,-277.2,-244.5,B-.36,.5,frameW);block(E-.1,E+.2,N,S,B-.3,.44,frameW);
 // Profile of the extrusions clipped against a rectangular panel, with a gap over the brace.
 for(const s of [1,-1]){
  const geo=new THREE.BufferGeometry(),pos=[],ix=[];
  for(let i=-20;i<=20;i++)if(i){
   const v=i/21,lo=Math.max(0,-v),hi=Math.min(1,1-v),k=pos.length/3;
   for(const [u,t] of [[lo,0],[hi,0],[hi,.05],[lo,.05]])for(const d of [0,.17])pos.push((u-.5)*6.02,((u+v-.5)*5.56+t-.02)*s,d);
   for(const [a,b,c,d] of [[1,3,5,7],[0,2,3,1],[7,5,4,6]])for(const q of s>0?[a,b,c,a,c,d]:[a,d,c,a,c,b])ix.push(k+q)
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals();
  for(const [k,m] of s>0?[['/',finW],['p',finG]]:[['d',finW],['q',finG]])if(diag[k])dims(geo,m,diag[k],150);
 }
 const g=new THREE.BoxGeometry(1,1,1);
 dims(g,finG,fins,40);dims(g,frameW,strips.concat(ribs),500);
 // Skybridges to both adjoining departments
 for(const [a,b,c,d,y,h] of [[-99,-92.8,S,-230.74,15,4.45],[-99,-92.8,S,-230.74,28,4.05]]){
  block(a,b,c,d,y,h,curtain);
  for(const t of [y-.05,y+h-.4])block(a-.06,b+.06,c-.06,d+.06,t,.46,silver);
  for(const x of range(a,b,6))for(const z of [c-.08,d+.08])box(.09,h,.15,mull,x,y,z);
  for(const z of range(c,d,6))for(const x of [a-.08,b+.08])box(.15,h,.09,mull,x,y,z);
 }
 block(W-.18,E+.18,N-.17,S+.15,63.3,.28,silver);
 lobby();plant();
}

// The glazed link to Pupin over the outside stair: a deep lower block with a terrace on it and a slimmer one behind.
// The courses are read off the plaza photograph, bottom to top: m frosted mint glass, g clear.
const frosted=plain('#92aea6',.26,.08);
function link(){
 for(const [c,d,y,h,rows] of [[-290.9,-278.7,10.2,10.9,'gggmmmmmm'],[-290.9,-284.3,21.3,10.1,'mggmggmmm']]){
  const k=h/rows.length;
  [...rows].forEach((q,i)=>block(E,-80.6,c,d,y+i*k,k,q==='m'?frosted:curtain));
  for(const z of [c-.04,d+.04]){
   for(const x of [E+.05,E+2.7,E+5.35,-80.66])box(.07,h,.12,mull,x,y,z);
   for(let i=1;i<rows.length;i++)box(7.95,.055,.1,mull,(E-80.6)/2,y+i*k-.03,z);
  }
  block(E,-80.6,c-.14,d+.14,y-.62,.64,frameW);block(E,-80.6,c-.12,d+.12,y+h-.02,.22,frameW);
 }
 rail(E+.1,-278.85,-80.7,-278.85,21.3,{h:1.05,m:silver,open:true});
 for(const x of [-86.75,-82.6])for(const z of [-288.7,-281.6])box(.72,.05,.21,globe,x,9.54,z);
}

// Open the local corner of the continuous campus deck for the two routes up from 120th.
// Keep the north edge and every surface beyond the cut at the original height.
const slab=(x0,x1,z0,z1,y0,y1=y0,steps=0)=>({x0,x1,z0,z1,y0,y1,steps,ax:'z'});
const campus=deck.find(s=>s.x0===-108&&s.x1===128&&s.z0===-296&&s.z1===-235.5);
const flights=[[-296,-290.7,-8.2,-4.65,21],[-290.7,-289.2,-4.65,-4.65,0],[-289.2,-282.9,-4.65,-.32,25],[-282.9,-281.4,-.32,-.32,0],[-281.4,-274.45,-.32,4.3,27]];
const inside=[[-296,-292,-7.92,-7.92,0],[-292,-286.5,-7.92,-4.52,20],[-286.5,-280,-4.52,-4.52,0],[-280,-272.6,-4.52,-.1,26],[-272.6,-270.8,-.1,-.1,0],[-270.8,-263,-.1,4.3,26]];
export const slabs=PLANTERS.map(([a,c,b,d])=>slab(a+.53,b-.53,c+.53,d-.53,4.655));
if(campus){
 const end=campus.z1;
 campus.x0=-80.3; // inside Pupin's west wall, or the slab's own side would show through the brick
 slabs.push(slab(-108,E,-263,end,L),slab(E,-80.3,-274.45,end,L),slab(-80.6,-80.3,-277.2,-274.45,L));
 for(const f of flights)slabs.push(slab(E,-80.6,...f));
 for(const f of inside)slabs.push(slab(-108,E,...f));
}
const clear=pmat('nwcClear',{params:{color:'#3d5a5f',transparent:true,opacity:.34,depthWrite:false,roughness:.14,metalness:.36},body:'gE=vec3(.008,.02,.024)*(1.-uNight);'});
const mint=stone(5,'#c0c1ba',{bump:.12,k:.22,flood:.17}),soffit=stone(3,'#d3cfc1',{bump:.08,k:.21,flood:.38});
function hand(x,a,b,y,Y,m=mull){
 const n=Math.ceil((b-a)/1.64);
 for(let i=0;i<=n;i++)cyl(.032,.032,1.13,m,x,y+(Y-y)*i/n-.12,a+(b-a)*i/n,8);
 for(const h of [.5,1])bar([x,y+h,a],[x,Y+h,b],.036,m,8);
}
function lobby(){
 const face=(x,z,r,w,y,h,n,rows,mat=clear)=>{
  const b=frame(x,z,r);
  b(w,h,.052,mat,w/2,y,0);
  for(let i=0;i<=n;i++)b(.08,h,.16,mull,i*w/n,y,.024);
  for(const t of rows)b(w,.083,.15,mull,w/2,y+t,.043);
 };
 // Corner glass box floating over the recessed entry. Clear panes let the stairs show.
 block(W,E,N,-292,-5.04,.52,soffit);
 block(W,W+.37,-292,-289.65,-8.48,3.98,pearl);
 block(-108,-106,-294,-292,-8.51,3.63,pearl);solid(-108,-106,-294,-292,-8.6,-5);
 block(W+.31,E,-296,-292,-4.52,.37,mint);
 block(-97.64,E,-263,-254.86,L,.03,mint);
 block(W,E,N,S,9.14,.26,soffit);
 block(W,E,N-.04,-295.8,-5.03,.86,silver);
 block(W-.06,W+.33,N,-289.65,-5.03,.86,silver);
 face(E,N,P,19.8,-4.18,7.6,9,[.03,2.9,4.1,5.3,6.45,7.5]);
 // a ceiling at the foot of the louvres, and the wall that closes it off above the inner stair
 block(W+.1,E,N+.1,-281,3.4,.3,soffit);block(W+.1,E,-281.2,-281,3.4,6,soffit);
 // Keep the corner counter visible from the sidewalk
 block(W+.2,E-.22,N+.3,-295.35,-3.27,.05,white);
 for(const x of range(W+.6,E-.6,10))box(.05,.9,.4,mull,x,-4.17,-295.6);
 for(const x of range(-106.7,-90.3,11)){
  box(.39,.07,.46,wood,x,-3.63,-294.11);
  cyl(.047,.047,.55,sash,x,-4.15,-294.11,8);
  cyl(.2,.21,.08,sash,x,-4.17,-294.11,10);
 }
 rail(-107.55,-292.1,-88.94,-292.1,-4.15,{open:true,m:mull});
 for(const x of range(-106.2,-90.7,8)){
  cyl(.018,.018,2.6,sash,x,.8,-294.94,6);cyl(.15,.27,.23,globe,x,.6,-294.94,10)
 }
 face(W,N,-P/2,6.5,-4.16,7.58,3,[.03,2.9,4.1,5.3,6.45,7.5]);
 // A setback of just over two metres leaves the sidewalk open on both sides
 block(-106,-105.78,-294,-291.95,-8.42,3.45,pearl);solid(-106,-105.78,-294,-291.95,-9,-4.9);
 for(const [a,b] of [[-105.92,-104],[-99.4,E]]){
  face(b,-294,P,b-a,-7.94,2.93,Math.ceil((b-a)/1.52),[0,2.65],clear);solid(a,b,-294.1,-293.9,-8.6,-5.04);
 }
 doors(-102.9,-294,P,-7.92,2.18,mull,true);doors(-100.6,-294,P,-7.92,2.24,mull,false,clear);
 solid(-101.68,-99.4,-294.1,-293.9,-8.6,-5.04);
 for(const x of range(-107.4,-89.4,11))for(const z of [-295.73,-294.66])cyl(.088,.088,.046,globe,x,-5.08,z,10);
 // Broadway's granite base and the long glazed reading room
 for(const [a,b] of [[-289.65,-276.95],[-244.95,S]]){block(W,W+.62,a,b,-9,B+9,pearl);solid(W,W+.62,a,b,-10,B)}
 far(110,()=>{
  for(const [a,b] of [[-289.65,-276.95],[-244.95,S]]){
   for(let i=0;i<26;i++){
    const q=i*.84,at=Math.min(q,b-a),bt=Math.max(0,q-13.5*.68);
    if(at<=bt)continue;
    bar([W-.018,3.4-(q-at)/.68,a+at],[W-.018,3.4-(q-bt)/.68,a+bt],.017,bluestone,5);
   }
  }
 });
 block(W,W+.6,-276.95,-244.95,-9,9.46,pearl);solid(W,W+.6,-276.95,-244.95,-10,B);
 face(W,-276.95,-P/2,32,.46,8.68,20,[0,1.15,2.43,3.68,4.93,6.18,7.43],curtain);
 for(const z of [-281.9,-241.78]){box(.1,1.9,1.7,mull,W-.03,.75,z);box(.1,1.72,1.52,pane,W-.06,.84,z)}
 block(W,E,S-.34,S,-8,17.25,pearl);solid(W,E,S-.34,S,-9,B);
 block(E-.28,E+.048,N,-277,-9,18.24,mint);solid(E-.28,E,N,-277,-10,9);
 block(E-.34,E,-244.95,S,-7,16.23,pearl);solid(E-.34,E,-244.95,S,-9,B);
 // East lobby doors and vision panels
 for(const [a,b] of [[-244.95,-258.8],[-263.4,-277]]){
  face(E,a,P/2,a-b,L,4.84,8,[.05,1,2.73],clear);solid(E-.08,E+.08,b,a,-8,9);
 }
 doors(E,-259.94,P/2,L,2.26,mull,false,clear);doors(E,-262.25,P/2,L,2.28,mull,true);
 solid(E-.1,E+.1,-261.1,-258.8,4,8);
 face(E,-258.8,P/2,4.6,7.06,2.09,3,[.06]);
 block(E-.23,E-.09,-277,-263,-6,10.27,mint);
 face(E+.1,-277,P/2,14,L,4.86,9,[.05,2.73],pane);
 solid(E-.23,E,-277,-263,-6,4.27);
 // Atrium and gym span
 block(-107.81,-97.66,-278.75,-239.05,-7,16.1,mint);
 solid(-107.81,-97.66,-278.75,-239.05,-9,B);
 block(-97.66,-89,-251,-239.04,4.3,4.82,soffit);solid(-97.66,-89,-251,-239.04,4,B);
 for(let i=1;i<5;i++){
  const a=-244.95-i*6.4,b=a-6.4;
  box(7.96,.38,.37,mull,-97.48,6.56,(a+b)/2,{ry:P/2,rz:(i%2?1:-1)*.634});
  box(.28,4.84,.25,mull,-97.45,4.3,b);
 }
 // Service leaf in the south pier and the sliding door bank to its north
 block(E-.03,E+.07,-241.24,-239.41,L,2.43,tin);
 block(E+.07,E+.11,-241.12,-239.53,L,2.32,silver);
 box(.09,.42,.03,iron,E+.14,L+.82,-240.91);
 far(125,()=>{for(const sign of [-1])for(let i=1;i<18;i++){
  const u=i*.77,v=Math.min(6.32,u),t=Math.max(0,u-4.79);
  if(v<=t)continue;
  const p=q=>[E+.023,L+u-q,sign<0?S-.04-q:-244.91+q];
  bar(p(v),p(t),.014,bluestone,5);
 }});
 for(const z of [-267,-273.4])doors(E+.16,z,P/2,L,2.1,mull,false,clear);
 block(-97.64,E,-254.86,-251,L,.031,mint);
 // Reading ledge and stools behind the plaza glass
 block(-89.58,-88.75,-254.2,-251.1,5.14,.075,white);
 for(const z of [-253.84,-252.82,-251.8]){
  box(.5,.06,.48,wood,-89.82,4.82,z);cyl(.06,.06,.52,sash,-89.82,4.31,z,8);
  cyl(.22,.22,.05,sash,-89.82,4.32,z,10);box(.06,.84,.06,silver,-89.15,4.31,z);
 }
 solid(-90.16,-88.76,-254.18,-251.13,L,5.18);
 // Overlaid stair treads follow the same heights as groundAt's ramps
 for(const [run,x0,x1,mat] of [[flights,E,-80.6,step],[inside,-108,E,mint]]){
  for(const [a,b,y,Y,n] of run){
   const dz=(b-a)/(n||1);
   for(let i=0;i<(n||1);i++){
    const h=y+(Y-y)*(i+.5)/(n||1);
    block(x0+.02,x1-.02,a+dz*i-.014,a+dz*(i+1)-.014,h-.19,.215,mat);
   }
   const xs=run===flights?[E+.33,-84.65,-80.94]:a<-287?[-105.3,-100.65,-96.5]:[-97.2,-92.96,-89.3];
   if(n||run===flights||a===-272.6)for(const x of xs)hand(x,a,b,y,Y);
  }
 }
 for(const x of range(-106.1,-89.8,7))for(const z of range(-293.5,-256,11))box(1.28,.065,.18,globe,x,z<-281?3.32:9.09,z);
}
// The roof as the 2024 aerial photo shows it: a white rim round a dark plant well, the lift house, fans, a long duct beside a
// rank of louvre blades, and the chillers at the south end.
function plant(){
 const y=63.58,fan=(x,z,r,h)=>{cyl(r,r*1.12,h,silver,x,y,z,20);cyl(r*.86,r*.86,.05,iron,x,y+h,z,18);for(let i=0;i<4;i++)box(r*1.8,.04,.09,shadow,x,y+h+.05,z,{ry:i*P/4})};
 block(-106.6,-92.9,-293.8,-240.1,y,.05,shadow);
 for(const [a,b,c,d] of [[-106.8,-106.6,-294,-239.9],[-92.9,-92.7,-294,-239.9],[-106.6,-92.9,-294,-293.8],[-106.6,-92.9,-240.1,-239.9]])block(a,b,c,d,y,1.05,frameW);
 block(-105.7,-93.3,-283.4,-275.7,y,3.34,concrete);block(-105.85,-93.15,-283.55,-275.55,y+3.34,.16,frameW);box(1.4,1,1.2,silver,-95,y+3.5,-282);
 for(const x of [-103.2,-99.3,-95.4])fan(x,-290.5,1.05,1.3);
 for(const x of range(-104.6,-94.3,9))box(.75,1.5,1.5,silver,x,y,-286.4);
 for(const z of [-269.7,-266.1,-262.6,-259.1,-255.7])fan(-103.9,z,1,1.5);
 block(-101.9,-98.9,-271.7,-253,y,1.7,frameW);block(-93.95,-93.05,-271.7,-253,y,1.9,silver);
 for(const z of range(-271,-253.8,18))box(4,1.55,.32,frameW,-96.6,y+.1,z);
 for(const [x,z,w,d,n,k] of [[-102.6,-248.6,2.6,4.8,2,4],[-98.3,-248.6,2.2,4.8,2,4],[-102.6,-242.9,2.6,4.8,2,4]]){
  box(w,1.9,d,silver,x,y,z);
  for(let i=0;i<n;i++)for(let j=0;j<k;j++)cyl(.42,.42,.12,iron,x+(i-.5)*w*.48,y+1.9,z+(j-1.5)*d/4,14);
 }
 box(4.3,2.2,3,frameW,-97.6,y,-242.7);
 for(const z of [N+1,S-1])rail(W+.6,z,E-.6,z,y,{m:silver,open:true});
 for(const x of [W+.6,E-.6])rail(x,N+1,x,S-1,y,{m:silver,open:true});
}

// Plaza paving, raised brick beds and pale coping. The shared campus furniture
// supplies the benches, four eastern trees and the two smaller trees by Pupin.
const leafy=plain('#1f5a41',.8),deckM=stone(4,'#9c8f7d',{scale:.4,k:.6,bump:.2});
const pave=pmat('pupinPavers',{params:{color:'#6c5d53'},body:`
 vec2 u=vWP.xz*vec2(5.25,2.62);u.y+=.5*mod(floor(u.x),2.);
 vec2 fw=max(fwidth(vWP.xz)*vec2(5.25,2.62),vec2(.002));
 vec2 d=abs(fract(u+.5)-.5);vec2 edge=(1.-smoothstep(vec2(.004),fw*.76+vec2(.034,.017),d))*(1.-smoothstep(vec2(.14),vec2(.66),fw));
 float joint=max(edge.x,edge.y);
 gAlb*=alb(4,vWP.xz*.56,.42)*(.89+.2*h21(floor(u)))*(.78+.32*vn(vWP.xz*.44))*(1.-.45*joint);
 gR=.87;`}),clinker=stone(0,'#443330',{k:.88,scale:.52}),turf=stone(7,'#50602f',{scale:.5,k:.84,bump:1.1});
export const trees=[[-71,-261.6,8,1],[-70.5,-241.65,6,1],[-61.8,-241.6,6,1]];
export function paint(g,{R,Cn,Gn,Br,Gs}){
 R(Cn,-88.55,-277,-27.5,-235.5);R(Cn,-66.9,-280.2,-39,-277);R(Cn,-56,-235.5,-35,-225.5);
 R(Gn,-88.55,-277,-85.35,-241.8);R(Br,-58.1,-274,-48.2,-270.6);
 R(Gn,-88.55,-296,-80.6,-274.5);R(Gn,-108,-296,-88.55,-251);
 for(const [a,c,b,d] of PLANTERS)R(Gs,a+.4,c+.4,b-.4,d-.4)
}
function plaza(){
 block(-85.35,-80.6,-274.4,-235.5,L,.026,pave);block(-80.6,-27.5,-276.95,-235.5,L,.026,pave);block(-66.7,-57.5,-280.05,-276.95,L,.026,pave);block(-42.1,-39.2,-280.05,-276.95,L,.026,pave);
 block(-56,-35.1,-235.5,-225.5,L,.026,pave);
 block(-58.1,-48.2,-273.5,-270.6,L+.027,.026,clinker);
 for(const [a,c,b,d] of PLANTERS){
  const l=groundAt(a,c).h;
  block(a,b,c,d,l,.326,clinker);block(a+.4,b-.4,c+.4,d-.4,l+.326,.052,turf);
  solid(a,b,c,d,l-.4,l+.41);
  for(const s of [-1,1]){
   const seat=(x,z,r,len)=>{
    const n=Math.ceil(len/1.54),p=M4(x,z,r);
    for(let i=0;i<n;i++)box(len/n-.012,.108,.535,step,...p((i+.5)*len/n-len/2,l+.326,0),{ry:r});
   };
   seat((a+b)/2,s<0?c+.255:d-.255,0,b-a);
   seat(s<0?a+.255:b-.255,(c+d)/2,P/2,d-c-1.04);
   if(b-a>12&&d-c>12){box((b-a)*.56,.108,.6,step,(a+b)/2,l+.327,s<0?c+.8:d-.8);box(.6,.108,(d-c)*.56,step,s<0?a+.8:b-.8,l+.327,(c+d)/2)}
  }
 }
 // Rectangular post lights cast the long thin shadows south of the two main lawns.
 for(const x of [-71.9,-61.2,-46.65,-36.35]){
  const z=-249.64,y=groundAt(x,z).h;
  box(.15,4.5,.15,umber,x,y,z);box(.3,.05,.3,umber,x,y,z);
  box(.62,.3,.46,umber,x-.42,y+4.02,z);box(.5,.03,.36,globe,x-.42,y+3.995,z);solid(x-.08,x+.08,z-.08,z+.08,y,7.6);LAMPS.push([x-.42,z,y,4]);
 }
 racks();
 // Areaway with a grille beside the entrance pavilion, and a green cafe umbrella outside the coffee bar
 for(const [a,b,c,d] of [[-65.4,-62.2,-276.3,-276],[-65.4,-62.2,-278.3,-278],[-65.4,-65.1,-278,-276.3],[-62.5,-62.2,-278,-276.3]])block(a,b,c,d,L,.5,step);
 block(-65.1,-62.5,-278,-276.3,L+.02,.12,dark);solid(-65.4,-62.2,-278.3,-276,L-.4,L+.5);
 far(90,()=>{for(const x of range(-64.95,-62.65,15))box(.03,.05,1.7,iron,x,L+.4,-277.15)});
 {const x=-86.9,z=-270.6,g=L+.02;cyl(.025,.025,2.5,sash,x,g,z,8);cyl(.28,.3,.08,sash,x,g,z,14);cyl(.42,.42,.035,silver,x,g+.72,z,18);
  add(new THREE.ConeGeometry(1.35,.5,8),leafy,x,g+2.42,z);cyl(1.24,1.25,.16,leafy,x,g+2.03,z,8);solid(x-.3,x+.3,z-.3,z+.3,L-.4,L+.8);
  for(const a of [.5,2.6,4.7]){const u=x+.8*Math.sin(a),v=z+.8*Math.cos(a);box(.4,.04,.4,silver,u,g+.44,v,{ry:a});box(.4,.4,.03,silver,u+.2*Math.sin(a),g+.48,v+.2*Math.cos(a),{ry:a});for(const c of [-1,1])for(const d of [-1,1])cyl(.012,.012,.44,silver,u+c*.15,g,v+d*.15,5)}}
 // South-west corner: the low plant room at the edge of the plant yard, behind a black fence on a pale kerb. A gap by the
 // Northwest Corner Building's service door leads round to Chandler.
 block(-86.8,-75.2,-238.4,-235.85,L,2.5,concrete);block(-86.95,-75.05,-238.55,-235.7,L+2.5,.14,ash);solid(-86.8,-75.2,-238.4,-235.7,L-.4,L+2.6);
 cyl(.3,.3,.7,tin,-84.3,L+2.64,-237.1,14);cyl(.4,.4,.08,tin,-84.3,L+3.34,-237.1,14);
 box(1.3,.14,1.9,tin,-76.4,L+2.64,-237.1);
 for(const [a,b,c,d] of [[-86.8,-241.2,-79,-241.2],[-79,-241.2,-74.3,-239]]){
  const n=Math.hypot(c-a,d-b),ry=Math.atan2(b-d,c-a),X=(a+c)/2,Z=(b+d)/2;
  box(n,.5,.3,ash,X,L,Z,{ry});box(n,1.75,.05,iron,X,L+.55,Z,{ry});rail(a,b,c,d,L+.5,{h:1.95,m:iron});
 }
 far(110,()=>{for(const x of [-75.3,-57.9,-50.2,-32.45])for(const z of [-262,-252.4])bin(x,z)});
}
function bin(x,z){
 const y=groundAt(x,z).h+.026;
 cyl(.3,.255,.8,iron,x,y,z,16);cyl(.335,.32,.11,sash,x,y+.79,z,16);cyl(.21,.21,.035,dark,x,y+.902,z,16);
 for(let i=0;i<14;i++){const a=i*P/7;box(.041,.71,.037,sash,x+.284*Math.sin(a),y+.08,z+.284*Math.cos(a),{ry:a})}
 solid(x-.25,x+.25,z-.25,z+.25,y-.4,y+.9)
}
const maroon=plain('#2b1517',.6);
// The Dodge gym entrance at the north end of the sunken lane beside Havemeyer (uris.js cuts the lane and its stair): a pale
// concrete portal standing above the plaza, a dark maroon band, and glazed doors set back in the shade. From a photograph.
const murals=plain('#66768a',.85);
function gym(){
 const a=-43.35,b=-40.25,k=-217.8,f=-216.6,e=-197.3,y=1.74,c=(a+b)/2,T=L+1.5;
 block(a-.55,b+.55,k-.15,f,L+.02,T-L-.02,concrete);block(a-.6,b+.6,k-.2,f+.05,T,.07,step);solid(a-.55,b+.55,k-.15,f,4.2,T+.1);
 for(const [q,r] of [[a,a+.26],[b-.26,b]]){block(q,r,k,f+.01,y,L-y+.1,concrete);solid(q,r,k,f,y-1,L)}
 block(a+.14,b-.14,f-.02,f+.07,L+.07,.62,maroon);
 lines(['MARCELLUS HARTLEY DODGE','PHYSICAL FITNESS CENTER'],2.95,.5,c,L+1.1,f+.012,0,100,{weight:600,shade:'#0000'});
 block(a+.26,b-.26,k,k+.05,y,L-y+.02,glass);doors(c,k+.17,0,y,1.72,sash,false,glass);
 for(const s of [-1,1])for(const h of [0,.96,2.4])box(.44,h?.09:.2,.12,sash,c+s*1.08,y+h,k+.12);
 box(.22,.3,.02,white,c+.42,y+1.45,k+.27);for(const s of [-.7,.7])cyl(.12,.12,.03,globe,c+s,L-.012,f-.5,12);
 solid(a,b,k-.15,k+.3,y-1,L);
 // fluted concrete on both sides: a tall parapet towards Uris, a lower white one under Havemeyer's windows
 const rods=[];
 for(const [x,d,h] of [[b,1,1.3],[a,-1,.95]]){
  const q=x-d*.06,z0=Math.min(q,x+d*.38),z1=Math.max(q,x+d*.38);
  block(Math.min(x,q),Math.max(x,q),f,e-.1,y,L-y,concrete);block(Math.min(x-d*.06,x+d*.38),Math.max(x-d*.06,x+d*.38),f,e,L,h,concrete);block(z0-.03,z1+.03,f,e+.03,L+h,.09,step);
  solid(z0,z1,f,e,y-1,L+h+.1);
  if(d>0)for(let z=f+.1;z<e;z+=.15)rods.push([q-.02,(y+L+h)/2,z,P/2]);
 }
 dims(new THREE.BoxGeometry(.06,L+1.3-y,.05),rib,rods,105);
 for(const z of [-213.4,-208.2,-203]){box(.34,.24,.46,tin,b-.24,L+.05,z);box(.24,.03,.34,globe,b-.25,L+.03,z)}
 for(const [z0,z1] of [[-215.9,-214],[-212.7,-205.2]])block(b-.13,b-.1,z0,z1,y+.75,1.55,murals);
 LAMPS.push([c,-215.4,y,2.4]);
}
// The plant yard over the gym's machine rooms, south of the plaza (2024 aerial photo): a curved concrete wall, a long
// ribbed-metal plant house set on the diagonal, pipework beside it, and an iron fence towards the lift. Nobody walks in.
const ribbed=plain('#8ba19d',.5,.4);
function yard(){
 const W=[[-75,-235.9],[-74.3,-232.4],[-72.6,-229.6],[-70.6,-227.1],[-68.7,-225.3],[-67.2,-224.4],[-65.6,-224]],h=2.3,rods=[];
 for(let i=0;i<W.length-1;i++){const [a,b]=W[i],[c,d]=W[i+1],n=Math.hypot(c-a,d-b),ry=Math.atan2(b-d,c-a),p=M4((a+c)/2,(b+d)/2,ry);
  box(n,h,.7,concrete,...p(0,L,0),{ry});box(n,.1,.82,step,...p(0,L+h,0),{ry});for(let u=.1-n/2;u<n/2;u+=.16)rods.push([...p(u,L+h/2,-.37),ry],[...p(u,L+h/2,.37),ry]);
  cyl(.35,.35,h,concrete,c,L,d,16);cyl(.41,.41,.1,step,c,L+h,d,16)}
 dims(new THREE.BoxGeometry(.055,h-.04,.06),rib,rods,105);
 // the long low housing against the plaza, louvred on its north face
 block(-71.6,-58.5,-236.4,-234.3,L,1.45,concrete);block(-71.7,-58.4,-236.5,-234.2,L+1.45,.12,step);block(-75.2,-71.6,-236.35,-235.95,L,1.45,concrete);block(-75.2,-71.6,-236.42,-235.88,L+1.45,.12,step);
 for(const x of [-69.2,-65.05,-60.9]){block(x-1.4,x+1.4,-236.43,-236.4,L+.35,.8,shadow);far(110,()=>{for(let i=0;i<9;i++)box(2.76,.03,.09,tin,x,L+.38+i*.088,-236.45,{rx:.5})})}
 // plant house: r turns its long side to the diagonal
 const r=-.863,p=M4(-66.6,-229.2,r),b=(w,H,d,m,u,y,v,o)=>box(w,H,d,m,...p(u,L+y,v),{ry:r,...o});
 b(8.9,2.5,2.8,tin,0,0,0);prism([[-1.7,2.5],[1.7,2.5],[1.7,2.62],[0,3.05],[-1.7,2.62]],9.4,ribbed,...p(0,L,0),{ry:r+P/2});
 far(150,()=>{for(let i=0;i<=20;i++)for(const s of [-1,1]){const u=(i/20-.5)*9.3;bar(p(u,L+3.07,0),p(u,L+2.64,s*1.7),.028,ribbed,4)}
  for(const s of [-1,1])for(const u of [-3,-1,1,3]){b(1.6,1.5,.05,shadow,u,.6,s*1.41);for(let i=0;i<10;i++)b(1.56,.03,.08,silver,u,.65+i*.145,s*1.45)}});
 // pipes on a steel frame, and two chilled-water pumps
 for(const v of [-2.9,-3.5,-4.1]){bar(p(-3.6,L+2.35,v),p(.9,L+2.35,v),.13,silver,10);bar(p(.9,L+2.4,v),p(.9,L+.3,v),.13,silver,10)}
 for(const u of [-3.6,-1.4,.6]){for(const v of [-2.6,-4.4])bar(p(u,L,v),p(u,L+2.2,v),.05,tin,6);bar(p(u,L+2.18,-2.6),p(u,L+2.18,-4.4),.05,tin,6)}
 for(const u of [-2.6,-.5]){b(1.5,.2,1.3,step,u,0,-3.5);b(1,.85,.8,tin,u,.2,-3.5);cyl(.3,.3,.35,silver,...p(u,L+1.05,-3.5),14)}
 {const f=new THREE.Shape([[-58.4,-222.9],[-65.6,-222.9],...W.slice().reverse(),[-58.4,-235.9]].map(([x,z])=>new THREE.Vector2(x,-z)));add(new THREE.ShapeGeometry(f).rotateX(-P/2),concrete,0,L+.015,0)}
 const F=[[-58.4,-234.3],[-58.4,-222.9],[-65.6,-222.9],[-65.6,-224]];
 for(let i=0;i<3;i++){const [a,c]=F[i],[d,e]=F[i+1];block(Math.min(a,d)-.12,Math.max(a,d)+.12,Math.min(c,e)-.12,Math.max(c,e)+.12,L,.22,ash)}
 fence(F,{y:L+.2,h:2.1});
 addSolid([[-75.2,-236.5],[-58.2,-236.5],[-58.2,-222.75],[-65.8,-222.75],[-67.4,-224.1],[-69,-225],[-70.9,-226.9],[-72.9,-229.4],[-74.7,-232.3]],L-1,L+2.5);
 // the white tank behind Havemeyer
 cyl(1.3,1.3,2.3,white,-81.6,L,-226.8,28);cyl(.25,1.3,.35,white,-81.6,L+2.3,-226.8,28);cyl(1.42,1.42,.12,ash,-81.6,L,-226.8,28);solid(-82.7,-80.5,-227.9,-225.7,L-.5,L+2.5);
}
// The lift kiosk: pale block below, a dark metal canopy reaching out over the door on the east, a taller brick box above.
// Beside it is the triangular bed the aerial photo shows.
function kiosk(){
 const x0=-52.6,x1=-49.2,z0=-234.3,z1=-229.9,c=(z0+z1)/2;
 block(x0,x1,z0,z1,L,2.95,concrete);solid(x0,x1,z0,z1,L-.4,9.62);
 far(120,()=>{for(let i=1;i<9;i++)block(x0-.006,x1+.006,z0-.006,z1+.006,L+i*.33,.014,rib)});
 block(x0-.12,-47.7,z0-1.2,z1+.45,L+2.95,.26,tar);block(x0-.08,-47.74,z0-1.16,z1+.41,L+3.21,.05,concrete);
 block(x0,x1-.1,z0,z1,L+3.21,1.75,red);block(x0-.07,x1-.03,z0-.07,z1+.07,L+4.96,.16,tar);
 const b=frame(x1,c,P/2),p=M4(x1,c,P/2);
 b(1.86,2.45,.1,sash,0,L,.03);for(const s of [-1,1])b(.79,2.25,.06,silver,s*.41,L+.03,.09);
 b(.15,.31,.05,dkb,1.15,L+1,.03);b(.054,.054,.03,globe,1.15,L+1.16,.07);
 b(.41,.14,.05,iron,0,L+2.5,.06);b(1.7,.03,.4,bluestone,0,L+.027,.26);
 for(const z of [c-1.2,c+1.2])box(.5,.03,.2,globe,-48.3,L+2.93,z);
 const bed=[[-52.4,-229.3],[-48.5,-229.3],[-44.4,-225.2],[-44.4,-222.4],[-47.2,-222.4]],mid=[-47.6,-225.6];
 const flat=(q,y,h,m)=>{const sh=new THREE.Shape(q.map(([x,z])=>new THREE.Vector2(x,-z)));add(new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}).rotateX(-P/2),m,0,y,0)};
 flat(bed,L,.2,step);flat(bed.map(([x,z])=>[x+(mid[0]-x)*.1,z+(mid[1]-z)*.1]),L+.2,.03,turf);
 for(const [x,z,r] of [[-50,-228.2,.6],[-48.6,-227.6,.75],[-47.5,-226.2,.8],[-46.4,-225.1,.65],[-46.2,-223.8,.6]])add(new THREE.IcosahedronGeometry(r,2),hedgeM,x,L+.42,z,{s:[1,.72,1]});
 addSolid(bed,L-.4,L+.7);
}
// Bicycle hoops by Pupin's wall, west of the pavilion, and the three bins outside the lobby glass
const hoop=(x,z,ry,y)=>{const p=M4(x,z,ry);for(const s of [-1,1])bar(p(s*.28,y,0),p(s*.28,y+.62,0),.025,iron,8);add(new THREE.TorusGeometry(.28,.025,8,14,P),iron,x,y+.62,z,{ry});solid(x-.12,x+.12,z-.12,z+.12,y-.4,y+.9)};
function racks(){
 far(130,()=>{for(const x of [-61,-59.7,-58.4])hoop(x,-278.4,P/2,L+.026);
  for(const z of [-255.2,-256.05,-256.9]){box(.62,.86,.62,iron,-87.6,L+.03,z);box(.66,.12,.66,sash,-87.6,L+.89,z);box(.3,.03,.3,dark,-87.6,L+1.01,z)}});
 solid(-87.95,-87.25,-257.25,-254.85,L-.4,L+1);
}
// Street furniture against the building: the pale service door and roll shutter in the Broadway base, standpipes, hoops,
// and the small lamps on Pupin's basement by the outside stair
function broadway(){
 const g=z=>groundAt(-109.2,z).h,y=g(-281.6);
 block(W-.05,W,-282.4,-280.8,y,2.4,tin);block(W-.08,W-.05,-282.25,-280.95,y,2.25,silver);box(.05,.12,.04,iron,W-.1,y+1,-281.1);
 {const q=g(-266);block(W-.05,W,-269.1,-262.9,q,3.5,tin);far(150,()=>{for(let i=0;i<16;i++)block(W-.075,W-.05,-268.95,-263.05,q+.08+i*.21,.19,shadow)})}
 far(120,()=>{for(const z of [-283.9,-283.1]){const q=g(z);cyl(.07,.07,.75,scarlet,W-.55,q,z,12);cyl(.11,.11,.14,scarlet,W-.55,q+.72,z,12);for(const s of [-1,1])bar([W-.55,q+.62,z],[W-.78,q+.62,z+s*.12],.05,scarlet,8)}
  for(const z of [-278.4,-277.2,-276])hoop(W-.85,z,0,g(z));
  for(const x of [-79.3,-76.1,-72.9]){box(.26,.16,.2,tin,x,-6.4,-296.56);box(.2,.03,.14,globe,x,-6.43,-296.57)}});
}
const scarlet=plain('#a3201a',.45,.1);
// Joe Coffee on the intermediate landing, with seating at the street windows
function coffee(){
 block(-97.5,-90,-282.4,-280.3,-4.493,1.003,wood);
 block(-97.6,-89.9,-282.55,-280.24,-3.49,.092,white);solid(-97.6,-89.9,-282.55,-280.24,-4.6,-3.39);
 far(65,()=>{
  for(const x of range(-97.23,-90.14,42))box(.044,.87,.044,brass,x,-4.42,-282.42);
  for(const x of [-96.55,-93.94,-90.88]){
   cyl(.15,.12,.35,sash,x,-3.395,-281.29,10);cyl(.22,.14,.33,clear,x,-3.04,-281.29,12);
   cyl(.224,.224,.04,iron,x,-2.71,-281.29,12);
   for(let i=0;i<6;i++)cyl(.064,.053,.119,white,x,-3.4+i*.045,-282.21,10);
  }
  for(const x of [-95.4,-92.4])for(const u of [-.31,0,.31]){
    cyl(.056,.056,.095,alu,x+u,-3.23,-281.94,8);
    bar([x+u,-3.185,-281.9],[x+u,-3.185,-282.08],.018,iron);
  }
 });
 for(const x of [-95.4,-92.4]){box(1.06,.52,.59,silver,x,-3.38,-281.57);box(.92,.25,.1,iron,x,-3.29,-281.88)}
 box(2.6,.73,.15,sash,-93.5,-1.6,-280.48);
 for(const x of [-94.67,-92.33])cyl(.016,.016,10,iron,x,-.87,-280.48,5);
 lines(['JOE COFFEE'],2.35,.54,-93.5,-1.24,-280.58,P,173,{font:'Arial',weight:'bold',color:'#eeeae0',shade:'#0005'});
 far(110,()=>{for(const x of [-106.2,-103.6,-99.4,-94.7,-91.8]){
  const z=-284.5;solid(x-.46,x+.46,z-1,z+1,-4.6,-3.71);
  cyl(.48,.48,.068,wood,x,-3.74,z,16);cyl(.055,.055,.76,sash,x,-4.49,z,8);cyl(.28,.3,.05,sash,x,-4.49,z,12);
  for(const q of [-1,1]){
   box(.47,.052,.45,wood,x,-4.05,z+q*.73);box(.46,.44,.045,wood,x,-4.04,z+q*.95);
   for(const j of [-1,1])box(.04,.45,.41,sash,x+j*.19,-4.48,z+q*.73);
  }
 }});
}
