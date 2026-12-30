// West 120th to 122nd. The survey has two superimposed models of Union, and loses
// most of the pitched roofs of Teachers College. Coordinates here are wall lines.
import {THREE,box,add,prism,cyl,bar,solid,inst,M4,far,stone,pmat,plain,iron,globe,wood,copper,concrete,step,groundAt,lines,bench,fblock} from '../kit.js';
const P=Math.PI,E=P/2,W=-E,N=P,S=[-1,1],G=(x,z)=>groundAt(x,z).h;
export const drop=[[-161,-336],/^Knox Hall$/,/^Claremont Hall$/,/^(Zankel|Russell|Horace Mann|Thompson|Whittier|Macy)$/,[93.7,-336]];
export const photo=[[/^Thorndike$/,2,[.32,.295,.26],13,1,-1,2.2],[/^Grace Dodge$/,5,[.225,.09,.06],8,1,2,3.1]];
export const places=[['Teachers College',14.6,-331,26,'The entrance at 525 West 120th Street leads into Main Hall, also called Zankel Hall.'],['Russell Hall',35.6,-327,15,'The tower beside the Gottesman Libraries.'],['Union Theological Seminary',-155,-397.6,25,'The Broadway gate opens onto the quadrangle opposite James Tower.'],['Brown Memorial Tower',-161,-335,24,'The southeast corner of Union Theological Seminary.']];
export const stops=[['Teachers College',14.6,-318.4,0],['Union Seminary',-139,-398,1.57]];
export const level=[[9,-333,21,-323,-6.35],[-201,-416,-165,-342,-7.8],[-166,-401,-155,-394,-9.3]];
export function paint(g,{R,Gs,Gn,Cn}){
 R(Gn,-201,-408,-167,-341);R(Gs,-197,-394,-172,-363);
 R(Gs,-196,-358,-186,-346);R(Gs,-182,-358,-172,-346);
 g.strokeStyle=Gn;g.lineWidth=2.1;g.beginPath();g.arc(-184.5,-392,6.7,0,P*2);g.stroke();
 R(Cn,-201,-399.5,-154,-395.5);
 R(Gs,-212,-328.96,-157,-327);R(Gs,-155.51,-391,-153.15,-341);R(Gs,-155.34,-463,-153.14,-403.5);
 R(Gn,-43.95,-344,-36.6,-327.15);R(Gn,31,-370,97,-350);
 R(Gs,18.6,-332.68,29.85,-326.26);R(Gs,-11.8,-327.12,6.7,-326.13);
 R(Gs,42,-328.86,78.77,-326.78);
}
// Coursed dark schist, pale dressings and the pink sandstone at Teachers College.
const schist=pmat('tcSchist',{params:{color:'#797571'},body:`
 vec2 uv=vec2(abs(Nw.z)>.5?vWP.x:vWP.z,vWP.y);
 float row=floor(uv.y*4.6),off=h21(vec2(row,8.));
 vec2 block=uv*vec2(1.55+off*.7,4.6)+vec2(off,0.);
 vec2 edge=(.5-abs(fract(block)-.5))/vec2(1.9,4.6);
 float fw=max(.004,fwidth(uv.y)*.54);
 float mortar=1.-smoothstep(.001,.006+fw,min(edge.x,edge.y));
 gAlb*=alb(5,uv*.51,.85)*(.46+.74*h21(floor(block)))*(.74+.44*vn(uv*.35));
 gAlb=mix(gAlb,vec3(.42,.39,.35),mortar*.4*clamp(.065/fw,0.,1.));
 gE=gAlb*vec3(.15,.13,.11)*uNight;`}),
 trim=stone(1,'#c4b79f',{k:.42,flood:.15}),sand=stone(1,'#a87962',{k:.55,flood:.12}),
 red=stone(0,'#804939',{scale:.42,flood:.09}),slate=stone(4,'#55575b',{scale:.54,k:.33}),
 lead=stone(3,'#939899',{k:.37}),shade=plain('#312b28'),oak=stone(3,'#b77b46',{k:.5}),
 leaded=pmat('tcLeaded',{params:{color:'#26303a',roughness:.23},body:`
 vec2 uv=vec2(vWP.x+vWP.z,vWP.y);float r=vn(floor(uv*vec2(.9,.28)));
 vec2 q=abs(fract(uv*vec2(3.,2.))-.5);
 float k=smoothstep(.44,.49,max(q.x,q.y))*(1.-smoothstep(.05,.15,fwidth(uv.y)));
 gAlb*=(.46+1.3*r+.32*vn(uv*4.))*(1.-k*.74);
 gE=vec3(.68,.42,.19)*uNight*(.07+.72*smoothstep(.42,.82,r))*(1.-k*.85);`});
// Individual sashes. Instance coordinates keep transoms, blinds and lit rooms
// aligned with each opening, even on the sloping streets.
const sash=pmat('tcSash',{params:{color:'#25303b'},vDecl:'varying vec3 vPane;',decl:'varying vec3 vPane;',
 vMain:'vPane=vec3(uv,dot(instanceMatrix[3].xyz,vec3(1.27,4.62,2.39)));',body:`
 vec2 t=vPane.xy;float a=h21(vec2(vPane.z,.48)),b=h21(vec2(vPane.z,5.1));
 vec2 e=min(t,1.-t);
 float frame=1.-smoothstep(.0,.012,min(min(e.x-.044,e.y-.028),abs(t.y-.59)-.017));
 float blind=smoothstep(.96-a*a*.61,.98-a*a*.61,t.y)*step(.63,b);
 gAlb=mix(gAlb*(.5+b),vec3(.24,.188,.142)*(.7+.13*sin(t.y*145.)),blind);
 gAlb*=.39+.61*smoothstep(.015,.107,min(e.x,1.-t.y));
 gAlb+=vec3(.019,.024,.029)*(.45+vn(vWP.xy*.22+vWP.z*.15))*(1.-blind);
 gAlb=mix(gAlb,vec3(.137,.109,.08),frame);gR=.14+.5*max(blind,frame);
 gE=vec3(1.,.68,.36)*uNight*(.018+step(.59,a)*(.24+b*.8)*(.61+.42*t.y))*(1.-frame)*(1.-.62*blind);`});
const panels=[],mould=new Map(),pickets=[];
function repeat(m,w,h,d,x,y,z,r=0){
 if(!mould.has(m))mould.set(m,[]);
 mould.get(m).push([x,y+h/2,z,r,w,h,d]);
}
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
function mass(a,b,c,d,y,h,m){
 box(b-a,h-y,d-c,m,(a+b)/2,y,(c+d)/2);solid(a,b,c,d,y,h)
}
// Front coordinates are metres along the wall and outwards from the masonry.
function face(X,Z,ry=0){
 const p=M4(X,Z,ry),b=(w,h,d,m,x,y,z)=>box(w,h,d,m,...p(x,y,z),{ry}),
 t=(w,h,d,m,x,y,z)=>repeat(m,w,h,d,...p(x,y,z),ry),
 shape=(pts,d,m,x,y,z)=>prism(pts,d,m,...p(x,y,z),{ry}),
 pane=(x,y,w,h,z=.045)=>panels.push([...p(x,y+h/2,z),ry,w,h,1]);
 function win(x,y,w,h,n=2,m=trim,z=0){
  b(w+.26,h+.26,.13,m,x,y-.13,z+.058);
  for(let j=0;j<n;j++)pane(x+w*((j+.5)/n-.5),y,w/n-.07,h,z+.149);
  t(w+.4,.115,.32,m,x,y-.15,z+.15);
 }
 // Two elliptical arcs meeting at the apex. Nested archivolts use the same spring line.
 function curve(r,h,point=.32,k=7){
  const a=Math.acos(point/(1+point)),pts=[];
  for(const s of S)for(let i=+(s>0);i<=k;i++){
   const q=a*(s<0?i/k:1-i/k);pts.push([s*r*((1+point)*Math.cos(q)-point),h*Math.sin(q)/Math.sin(a)])}
  return pts
 }
 function hood(x,y,r,h,w,m,z,point=.32,k=7,d=.13){
  shape([...curve(r+w,h+w,point,k),...curve(r,h,point,k).reverse()],d,m,x,y,z)
 }
 function gothic(x,y,w,h,rise,n,m=trim,z=0,point=.32){
  const r=w/2,Y=y+h,dx=w/n;
  shape([[-r,-h],...curve(r,rise,point),[r,-h]],0,leaded,x,Y,z+.042);
  for(const s of S)b(.18,h,.25,m,x+s*(r+.09),y,z+.106);
  b(w+.63,.19,.42,m,x,y-.19,z+.185);
  hood(x,Y,r,rise,.18,m,z+.11,point,7,.22);
  {
   for(let j=1;j<n;j++){
    const u=j*dx-r,H=rise*Math.sqrt(Math.max(0,1-((Math.abs(u/r)+point)/(1+point))**2))/Math.sqrt(1-(point/(1+point))**2);
    b(.145,h+H,.21,m,x+u,y,z+.13)}
   for(let j=0;j<n;j++)hood(x+dx*(j+.5)-r,Y-.38,dx/2-.075,Math.min(.65,rise*.55),.075,m,z+.16,.46,4,0);
   t(w,.09,.16,m,x,y+h*.61,z+.11);
  }
 }
 return {ry,p,b,t,shape,pane,win,hood,gothic,curve}
}
// Roof ridge along local x. Hip length zero gives a full triangular end.
function roof(x,z,w,d,y,h,ry=0,m=slate,hip=0){
 const a=w/2,b=d/2,k=a-hip,V=[],p=M4(x,z,ry);
 for(const s of S){
  V.push(-a,0,b*s,a,0,b*s,k,h,0,-a,0,b*s,k,h,0,-k,h,0,a*s,0,-b,a*s,0,b,k*s,h,0);
  box(w,.18,.27,m,...p(0,y-.13,s*b),{ry})
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));
 const A=g.attributes.position.array;
 for(let i=0;i<A.length;i+=9){
  const u=new THREE.Vector3().fromArray(A,i),v=new THREE.Vector3().fromArray(A,i+3),q=new THREE.Vector3().fromArray(A,i+6);
  if(v.clone().sub(u).cross(q.clone().sub(u)).dot(u.clone().add(new THREE.Vector3(0,1,0)))<0){q.toArray(A,i+3);v.toArray(A,i+6)}
 }
 add(g,m,x,y,z,{ry});box(2*k,.16,.21,m,x,y+h-.09,z,{ry})
}
function spire(x,z,y,h,r,m=trim){
 const cap=(a,b,H,Y)=>cyl(a,b,H,m,x,y+Y,z,4,{ry:P/4});
 cap(r*.84,r,h*.44,0);cap(r*1.02,r*1.15,h*.06,h*.44);cap(.022,r*.94,h*.5,h*.5);
 far(240,()=>{for(const j of [.58,.72,.86])cap(r*(1-j)*1.8,r*(1-j)*2.1,.13,j*h)})
}
// Brown Memorial Tower. The pairs of high lights begin just above the battlement.
function brown(){
 const x=-161.9,z=-335.35;
 mass(x-5.87,x+5.87,z-5.87,z+5.87,-13,39,schist);
 for(let i=0;i<4;i++){
  const r=i*E,{b,win,gothic,t}=face(x+5.87*Math.sin(r),z+5.87*Math.cos(r),r);
  for(const [y,h,d] of [[-6.2,.34,.36],[9.4,.17,.27],[16.55,.34,.4],[17.05,.15,.51],[37.73,.25,.42],[38.1,.14,.38]])b(10.4,h,d,trim,0,y,d/2);
  if(i<2){
   gothic(0,-5.8,5.48,8.65,2.5,4);
   const f=face(x+5.87*Math.sin(r),z+5.87*Math.cos(r),r);
   for(const d of [.22,.43,.62]){
    f.hood(0,2.85,2.74+d,2.5+d,.14,trim,d*.58);
    for(const s of S)b(.14,8.68,.2+d*.59,trim,s*(2.81+d),-5.83,.04+d*.3)
   }
   if(i)door(f,0,G(-155.67,z),2.44,trim,.2)
  }
  for(const s of S){
   win(s*2,11.1,1.48,1.6);win(s*2,14.5,1.48,1.66);
   b(1.73,1.84,.127,trim,s*2,12.68,.06);
   gothic(s*2,17.3,3.24,16.5,2.26,3);
   for(const Y of [19.4,24.65,27.5,30.48])b(3.3,.16,.21,trim,s*2,Y,.16);
   for(const Y of [7.15,11.05])win(3.3*s,Y,.67,1.31,1);
  }
  win(0,7.1,2.37,1.53,3);win(0,11,1.5,1.48);
  for(let j=-4;j<=4;j++){
   b(.6,.65,.6,trim,j,38.99,-.015);
   t(.68,.088,.68,trim,j,39.62,-.015)
  }
  for(const u of [-3.97,0,3.97]){
   b(.26,18.94,.45,trim,u,17.23,.17);spire(x+6.1*Math.sin(r)+u*Math.cos(r),z+6.1*Math.cos(r)-u*Math.sin(r),36.17,1.6,.27)
  }
  far(160,()=>{for(let j=-4;j<=4;j++)t(.57,.15,.46,trim,j,16.39,.2)})
 }
 for(const s of S)for(const q of S){
  const a=x+s*5.41,c=z+q*5.41;
  box(1.57,52.4,1.57,trim,a,-12,c);
  for(const k of [0,1])for(const [y,Y,d] of [[-12,9.9,1.86],[9.9,17.4,1.52],[17.4,23.2,1.16],[23.2,29.6,.96],[29.6,34.9,.72]]){
   const X=a+(k?0:s)*(.45+d*.5),Z=c+(k?q:0)*(.45+d*.5);
   box(k?1.12:d,Y-y,k?d:1.12,trim,X,y,Z);box(k?1.32:d+.17,.19,k?d+.17:1.32,trim,X,Y-.19,Z);
   if(Y===34.9||Y===17.4)spire(X,Z,Y,1.65,.4)
  }
  spire(a,c,40.4,4.83,.91);
  for(const dx of S)for(const dz of S)spire(a+.56*dx,c+.56*dz,40.3,4.13,.32)
 }
}
// Union perimeter. Keep the passage on the axis of 121st open.
function union(){
 brown();
 for(const [a,b,c,d,H,r] of [[-213,-167.77,-342.1,-328.9,9.1,0],[-168.4,-155.5,-393.3,-341.22,9.6,E],[-168.4,-155.3,-452,-402,9.6,E],[-213,-155.3,-465.3,-452,9.6,0],[-213,-199.7,-390.2,-342.1,7.6,E]]){
  mass(a,b,c,d,-15,H,schist);
  roof((a+b)/2,(c+d)/2,(r?d-c:b-a)+.1,(r?b-a:d-c)+.2,H,15-H,r,lead,r?0:5);
 }
 for(const [a,b] of [[-402,-399.7],[-395.6,-393.3]])mass(-168.4,-155.4,a,b,-14,13.5,schist);
 mass(-168.4,-155.4,-399.7,-395.6,-3.8,13.5,schist);
 roof(-161.9,-397.65,8.9,13.18,13.5,3.6);
 mass(-215.3,-198.5,-405.5,-390.2,-14,33,schist);
 for(const [x,z] of [[-162,-354],[-162,-380.8],[-162,-414],[-162,-441],[-184,-335.4]]){
  box(3.1,4.9,1.63,schist,x,13.45,z);box(3.4,.23,1.96,trim,x,18.22,z);
  for(let i=-2;i<=2;i++)box(.4,1.27,1.6,trim,x+i*.56,17.13,z)
 }
 // South range, grouped mullioned windows and alternating dormer gables.
 const f=face(-190.385,-328.9);
 for(let i=-4;i<=4;i++){
  const x=i*4.95;
  for(const Y of [-5.4,-1.35,2.62])f.win(x,Y,3.26,3.13,3);
  if(i%2===0)f.shape([[-2.44,0],[0,3.02],[2.44,0]],2,schist,x,9.08,-.94);
  f.win(x,7.03,2.13,1.6);
 }
 for(const y of [-5.9,-1.75,6.42,6.68])f.b(45.2,.16,.38,trim,0,y,.17);
 for(let i=0;i<10;i++){
  const u=(i-4.5)*4.95;
  f.b(.49,9,.42,schist,u,-2.55,.17);f.b(.67,.29,.6,trim,u,6.08,.24)
 }
 // Library and chapel fronts on Broadway.
 for(const [a,b,X,n] of [[-393.3,-341.22,-155.5,10],[-452,-402,-155.3,10]]){
  const f=face(X,(a+b)/2,E),d=(b-a)/n;
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*d;
   if(a>-400){f.win(x,-7.7,3.6,2.9,3);f.win(x,-3.77,3.6,3.55,3);f.gothic(x,1.32,3.62,4.3,1.41,4)}
   else{f.win(x,-9.91,3.12,2.19,3);f.gothic(x,-5.76,3.45,10.97,1.6,4)}
   if(j){
    const u=x-d/2;
    f.b(.55,20.1,.79,trim,u,-11,.37);
    for(const y of [-4,.57,7.5])f.b(.74,.23,1.02,trim,u,y,.45);
    const [X,,Z]=f.p(u,0,.45);spire(X,Z,9.1,1.93,.38)
   }
   f.b(2.67,1.86,2.5,lead,x,9.63,-1.86);f.win(x,9.85,2.04,1.26,2,lead,-.61)
  }
  f.b(b-a,.23,.42,trim,0,7.93,.19);f.b(b-a,.29,.4,trim,0,9.26,.18)
 }
 // Claremont Hall rises in steps above the retained base.
 for(const [a,b,c,d,y,h] of [[-214.3,-181.7,-445.1,-407.5,-12,17],[-212.6,-183,-444,-409,17,99],[-211,-184,-443,-410,99,124],[-207,-186,-440,-413,124,132]]){
  fblock(rect(a,b,c,d),y,h,{kind:4,color:[.126,.117,.108],bay:2.87,fh:3.34,arch:h===124?6:-1});
  box(b-a+.46,.42,d-c+.46,trim,(a+b)/2,h-.32,(c+d)/2)
 }
 box(13.2,7,22.4,concrete,-196,131.5,-426.6)
}
export default function build(){
 panels.length=pickets.length=0;mould.clear();
 union();court();mainHall();russell();westHalls();whittier();north();finishUnion();details();
 inst(new THREE.PlaneGeometry(),sash,panels);
 // Independent culling for each district. Open-ended bars need only four faces.
 const post=new THREE.BoxGeometry();post.setIndex([0,1,4,5].flatMap(i=>Array.from(post.index.array.slice(6*i,6*i+6))));
 const batch=(geo,m,L)=>{for(let i=-3;i<=1;i++){
  const v=L.filter(p=>Math.floor(p[0]/80)===i);if(v.length)inst(geo,m,v)
 }};
 far(90,()=>batch(post,iron,pickets));
 far(175,()=>{const unit=new THREE.BoxGeometry();for(const [m,L] of mould)batch(unit,m,L)})
}

// Recessed double doors with a fanlight and several orders of arches.
function door(f,x,y,w,m,z=0,pt=.42){
 const r=w/2,Y=y+2.72;
 f.shape([[-r,-2.72],...f.curve(r,1.06,pt),[r,-2.72]],0,leaded,x,Y,z+.055);
 for(let i=0;i<3;i++){
  const a=r+i*.16;
  f.hood(x,Y,a,1.06+i*.16,.155,m,z+.17+i*.11,pt,9,.25);
  for(const s of S){
   f.b(.16,2.72,.29+i*.11,m,x+s*(a+.08),y,z+.134+i*.055);
   f.b(.22,.14,.34+i*.11,m,x+s*(a+.08),Y-.12,z+.16+i*.055)
  }
 }
 for(const s of S){
  f.b(r-.035,2.65,.08,wood,x+s*r*.5,y,z+.12);
  for(const j of [.27,.73]){
   f.b(r*.36,1.51,.034,leaded,x+s*r*j,y+.86,z+.18);
   f.b(r*.36,.49,.04,oak,x+s*r*j,y+.17,z+.18)
  }
  f.t(.05,.46,.09,trim,x+s*.14,y+1,z+.24)
 }
 f.b(w,.12,.17,wood,x,y+2.62,z+.13)
}
// Low railings following the grade. Keep a clear path past each entrance.
function railing(x,z,X,Z,h=1.05){
 const l=Math.hypot(X-x,Z-z),ry=Math.atan2(z-Z,X-x),n=Math.ceil(l/2),m=Math.ceil(l/.165);
 for(let i=0;i<n;i++){
  const a=x+(X-x)*i/n,b=z+(Z-z)*i/n,c=a+(X-x)/n,d=b+(Z-z)/n,A=G(a,b),B=G(c,d);
  for(const y of [.17,h-.09,h-.23])box(Math.hypot(l/n,A-B),.046,.056,iron,(a+c)/2,(A+B)/2+y,(b+d)/2,{ry,rz:Math.atan2(B-A,l/n)});
  repeat(iron,.075,h+.08,.075,a,A,b);
 }
 for(let i=0;i<=m;i++){
  const a=x+(X-x)*i/m,b=z+(Z-z)*i/m;
  pickets.push([a,G(a,b)+h/2,b,ry,.031,h,.031])
 }
 solid(Math.min(x,X)-.06,Math.max(x,X)+.06,Math.min(z,Z)-.06,Math.max(z,Z)+.06,-19,Math.max(G(x,z),G(X,Z))+h)
}
export const trees=[[-194,-366,10,1],[-174,-366,8,2],[-194,-390,9,0],[-175,-390,11,1],[-193,-349,7,2],[-175,-350,7,0]];
function court(){
 // James Tower, straddling the centre line of the quadrangle.
 const x=-206.9,z=-397.85;
 for(let i=0;i<4;i++){
  const r=i*E,d=i%2?8.4:7.65,f=face(x+d*Math.sin(r),z+d*Math.cos(r),r);
  for(const s of S){
   f.gothic(s*1.99,16.68,3.1,11.54,1.72,2);
   for(const j of [0,.29])f.hood(s*1.99,28.22,1.76+j,1.93+j,.15,trim,.24+j*.36);
   f.b(3.12,.18,.3,trim,s*1.99,20,.17);
   f.gothic(s*1.02,7.87,.9,1.65,.52,1);
   for(const [y,Y,q] of [[-11,5,1.52],[5,15.95,1.24],[15.95,26,1],[26,31,.81],[31,35.4,.62]]){
    f.b(q,Y-y,q,trim,s*5.52,y,.33);f.b(q+.17,.22,q+.22,trim,s*5.52,Y-.22,.33)
   }
   const [a,,b]=f.p(5.52*s,0,.33);
   spire(a,b,35.4,3.6,.53)
  }
  for(const y of [11,15.96,31.62,32.66])f.b(11.4,.24,.55,trim,0,y,.23);
  for(let j=-3;j<=3;j++){
   f.b(.82,.84,.74,trim,j*1.51,33,-.12);
   f.gothic(j*1.25,12.12,.88,2.16,.45,1);
   f.b(.9,.16,.64,trim,j*1.25,14.89,.23)
  }
  if(i%2){
   const Y=i===1?-7.8:G(-215.4,z);
   door(f,0,Y,3.28,trim);
   for(const s of S){
    f.b(.44,4.87,.51,trim,s*2.44,Y,.23);
    f.b(.8,.62,.57,trim,s*2.44,Y+.05,.26);
    f.win(s*4.11,Y+3.1,.68,1.42,1)
   }
   for(const y of [Y+4.49,Y+4.96])f.b(5.84,.24,.69,trim,0,y,.31);
   for(let j=-4;j<=4;j++)f.t(.28,.32,.64,trim,j*.57,Y+5.19,.27)
  }
 }
 // West, north, and courtyard elevations.
 for(const [X,Z,r,len,n,y,h] of [[-184.1,-465.3,N,57.6,13,-2.6,3],[-184.1,-452,0,57.6,13,-2.6,3],[-213,-458.65,W,13.3,3,-2.6,3],[-155.3,-458.65,E,13.3,3,-10.9,5],[-183.6,-342.1,N,31,7,-6,4],[-168.4,-367.7,W,51,11,-6.9,4],[-168.4,-427,W,50,10,-7,4],[-213,-342,W,26,6,-6.1,4]]){
  const f=face(X,Z,r),pitch=len/n;
  for(let i=0;i<n;i++){
   const u=(i+.5-n/2)*pitch;
   if(r===N&&X===-183.6&&i===3){
    f.b(5.27,12.93,1.61,schist,0,-4,.73);
    f.b(5.59,.29,1.87,trim,0,8.85,.77);
    for(const Y of [.98,5.06])f.win(0,Y,3.23,2.48,3,trim,1.57);
    gable(f,0,9.11,5.48,3.49,schist,trim,4,1.58);
    door(f,0,-3.94,2.58,trim,1.58);
    solid(-186.3,-180.91,-343.61,-342.1,-6,9)
   }else for(let j=0;j<h;j++)f.win(u,y+j*(9-y)/h,pitch*.61,Math.min(2.27,(9-y)/h-.84),i%3?2:3);
   if(i%2===0){f.b(2.28,1.66,2.7,lead,u,9.64,-2);f.win(u,9.76,1.87,1.24,2,lead,-.65)}
  }
  for(const Y of [y-.46,5.43,9.22])f.b(len,.18,.32,trim,0,Y,.15)
 }
 // The chapel between James and the 120th Street range.
 for(const [X,r,start,n] of [[-213,W,-390.2,7],[-199.7,E,-390.2,8]]){
  const f=face(X,start+2.43*n,r);
  for(let i=0;i<n;i++){
   const u=(i+.5-n/2)*4.86;
   f.gothic(u,-3.64,3.21,8.09,1.46,4);
   const a=u+2.43;
   f.b(.61,17.6,.74,trim,a,-10,.32);f.b(.81,.21,1,trim,a,.18,.45);
   const [A,,B]=f.p(a,0,.42);spire(A,B,7.6,2.27,.47)
  }
  f.b(4.86*n,.34,.54,trim,0,6.62,.22);
  for(let i=0;i<n*4;i++)f.b(.6,.58,.48,trim,(i+.5-2*n)*1.215,7.58,.22)
 }
 // Both sides of the gatehouse. A real opening below the arch leads to the lawn.
 for(const r of [E,W]){
  const X=r===E?-155.4:-168.4,f=face(X,-397.65,r);
  f.shape([...f.curve(2.05,1.49),[2.05,1.64],[-2.05,1.64]],.65,schist,0,-5.31,-.3);
  for(const a of [0,.22,.45]){
   f.hood(0,-5.31,2.05+a,1.49+a,.21,trim,.14+a*.5,.32,9,.31);
   for(const s of S)f.b(.22,5.05,.25+a*.5,trim,s*(2.15+a),-10.36,.11+a*.25)
  }
  for(const s of S){
   const [a,,b]=f.p(s*4.42,0,0);
   cyl(1.03,1.03,26.94,schist,a,-10,b,8);
   for(const y of [-4,1,8.52,16.84])cyl(1.16,1.16,.26,trim,a,y,b,8);
   for(let j=0;j<4;j++)box(.62,.51,.62,trim,a+.67*Math.cos(j*E),17.1,b+.67*Math.sin(j*E));
   f.b(.23,1.02,.28,globe,s*2.97,-6.73,.42);
   for(const y of [-6.84,-5.71])f.b(.39,.12,.68,iron,s*2.97,y,.26)
  }
  f.win(0,-2.29,4.89,2.83,4);f.gothic(0,1.71,4.8,4.76,1.63,4);f.win(0,9.64,3.56,2.41,3);
  for(const y of [-2.96,1,8.56,13.22])f.b(7.2,.23,.46,trim,0,y,.19)
 }
 for(const a of [-165,-159]){
  cyl(.042,.042,.73,iron,a,-4.54,-397.65,6);cyl(.19,.19,.47,globe,a,-5,-397.65,8);
  for(const z of [-399.56,-395.74])box(.55,5.78,.27,trim,a,-9.61,z)
 }
 // Cloister walk under the southern terrace.
 mass(-199.7,-168.4,-361,-342.1,-12,-4.19,schist);
 const f=face(-184.05,-361,N);
 for(let j=-4;j<=4;j++){
  const u=j*3.36;
  if(Math.abs(j)>1)f.gothic(u,-7.64,2.63,1.76,.97,2)
 }
 box(31.76,.25,19.2,step,-184.05,-4.19,-351.5);
 terrace();
 for(const s of S){
  const a=-184.05+s*9.17;
  box(13,.73,.45,schist,a,-3.94,-360.85);box(13.2,.14,.62,trim,a,-3.21,-360.85);
  bench(-184+s*13,-380,s>0?W:E)
 }
 railing(-153.2,-391,-153.2,-341);railing(-153.2,-403.3,-153.2,-464);
 railing(-212,-326.9,-157,-326.9);
}
export const slabs=[
 {x0:-111.62,x1:-108.82,z0:-359.64,z1:-355.26,y0:-11.06,y1:-9.8,ax:'x',steps:8},
 {x0:-108.82,x1:-107.85,z0:-359.64,z1:-355.26,y0:-9.8},
 {x0:90.09,x1:92.45,z0:-327.25,z1:-324.61,y0:-7.29,y1:-8.42,steps:7},
 {x0:95.02,x1:97.4,z0:-327.25,z1:-324.61,y0:-7.29,y1:-8.6,steps:8},
 {x0:90,x1:97.49,z0:-330.32,z1:-327.25,y0:-7.29},
 {x0:11.39,x1:17.81,z0:-332,z1:-330.47,y0:-4.65},{x0:11.39,x1:17.81,z0:-330.47,z1:-326.97,y0:-4.65,y1:-6.35,steps:10},{x0:-186.8,x1:-181.3,z0:-368.2,z1:-361,y0:-7.8,y1:-3.94,steps:22},{x0:-199.7,x1:-168.4,z0:-361,z1:-342.1,y0:-3.94,look:true}];


// Main and Zankel. Return wings enclose the courtyard behind the three gables.
const earth=stone(1,'#815c4b',{k:.56,flood:.08}),cream=stone(1,'#c6ac91',{k:.41,flood:.12}),
 grey=stone(3,'#737377',{k:.62}),gold=plain('#c59751',.37,.65),blue=plain('#183460');
function wing(a,b,c,d,y,h,n=5,k=0){
 fblock(rect(a,b,c,d),-21,h,{kind:k,L:y,bay:2.87,fh:(h-y-.45)/n,base:3.78,color:[.233,.079,.053],parapet:.24})
}
function gable(f,x,y,w,h,m=red,coping=earth,d=2,z=.06){
 f.shape([[-w/2,0],[0,h],[w/2,0]],d,m,x,y,z-d/2);
 for(const s of S){
  const a=f.p(x+s*(w/2+.045),y,z),b=f.p(x,y+h+.09,z);
  bar(a,b,.135,coping,5)
 }
}
function lantern(x,z,y,r=1.23,m=copper){
 const c=(r1,r2,h,a,B)=>cyl(r*r1,r*r2,r*h,B,x,y+r*a,z,8,{ry:P/8});
 c(1,1,1.81,-1.45,grey);c(1.07,1.12,.21,.34,m);c(.94,.94,1.68,.54,shade);
 for(let j=0;j<8;j++){
  const f=face(x,z,j*P/4);
  f.b(.124,1.65,.16,m,.38*r,y+.55*r,.893*r);
  f.hood(0,y+1.73*r,.31*r,.36*r,.09,m,.928*r,.35,4);
  for(let k=0;k<6;k++)f.t(.62*r,.039,.107,m,0,y+(.67+k*.188)*r,.904*r)
 }
 c(1.19,1.08,.18,2.16,m);c(.045,1.17,1.79,2.34,grey);c(.02,.055,.37,4.13,m)
}
function mainHall(){
 wing(-39.2,-21.2,-366.3,-341.35,-9,17.93);wing(-21.2,10.8,-352.6,-342.7,-7,17.73);
 wing(15.6,30.5,-372.7,-343.9,-8,12.78);
 roof(23.05,-358.3,28.9,15.1,12.78,5.64,E,grey,3.6);
 for(const [a,b,z,X,n] of [[-36.5,-12.6,-333.16,-24.55,6],[6.53,30.77,-333.57,18.65,6]]){
  const L=b-a;
  mass(a,b,-344,z,-12,12.65,red);
  roof(X,z-5.24,L+.18,10.6,12.65,5.66,0,grey);
  const f=face(X,z),dx=L/n;
  f.b(L,11.4,.21,sand,0,-12,.09);
  for(const Y of [-4.86,-1.22,-.57,3.49,7.52,9.23,12.44])f.b(L+.13,Y===-.57?.33:.172,Y===-.57?.65:.32,earth,0,Y,.16);
  for(let j=0;j<n;j++){
   const u=(j+.5-n/2)*dx;
   if(a<0||Math.abs(X+u-14.6)>3)f.win(u,-4.02,1.58,2.64,1,earth,.2);
   for(const Y of [.51,4.75])f.win(u,Y,1.51,2.3,1,earth);
   if(!j||j===n-1){
    gable(f,u,12.56,4,3.3,red,earth,3.28);
    f.win(u,9.73,2.71,2.66,3,earth,.09);f.win(u,12.62,.82,1.54,1,earth,.09)
   }else f.win(u,9.93,1.53,1.82,j%3===0?2:1,earth);
  }
  lantern(X,z-5.24,18.18,1.05)
 }
 mass(-12.6,6.53,-343,-327.26,-11,12.64,red);
 const f=face(-3.035,-327.26);
 roof(-3.035,-335.03,19.25,15.7,12.64,5.82,0,grey);
 lantern(-3.035,-335.03,18.39,1.27);
 f.b(19.16,10.28,.29,sand,0,-11,.12);
 for(const Y of [-5.12,-1.12,-.63,3.13,4,8.89,9.24,12.43])f.b(19.36,.21,Y===-.63?.76:.39,earth,0,Y,.13);
 for(const x of [-6.27,0,6.27]){
  f.win(x,-4.71,3.79,3.13,3,earth,.29);
  f.win(x,.22,3.82,2.75,3,earth);
  f.gothic(x,4.61,4.36,1.92,1.9,3,earth);
  f.win(x,9.94,2.14,1.74,2,earth);
  f.b(3.7,2.8,4.17,red,x,12.62,-1.91);
  gable(f,x,15.42,3.71,1.86,red,earth,4.17,.18);
  f.win(x,12.89,2.78,2.32,2,earth,.18);
  for(const Y of [-2.56,2.21,5.96,14.21])f.t(Y>10?2.8:3.84,.13,.12,earth,x,Y,Y<0?.48:.33);
  for(const Y of [3.34,4.21])f.b(4.37,.126,.18,sand,x,Y,.083)
 }
 for(const [x,r] of [[-12.6,W],[6.53,E]]){
  const end=face(x,-335.03,r);
  gable(end,0,12.63,15.57,6,red,earth,.41,.19);
  end.win(0,13.42,1.92,2.05,2,earth,.21);
  for(const y of [-4.53,.21,4.59,9.86])end.win(r===E?-5.3:5.3,y,2.44,2.43,2,earth)
 }
 // Oriel on the southeast corner of the projecting front.
 for(const [x,z,r,l] of [[7.3,-328.21,.698,2.43],[8.08,-330.4,E,2.42],[7.3,-332.6,2.45,2.43]]){
  const q=face(x,z,r);
  q.b(l,16.31,1.36,red,0,-7.44,-.67);
  for(const y of [-4.65,.19,4.64])q.win(0,y,1.33,2.56,1,earth,.03);
  for(const y of [-1,-.6,3.58,8.74])q.b(l+.2,.23,.46,earth,0,y,.1)
 }
 entrance()
}
// 525 West 120th. Recessed six-by-six lights, pendant lamp and banded jambs.
function entrance(){
 const x=14.6,z=-332,y=-4.65,f=face(x,z),Y=y+2.63;
 solid(10.93,18.27,-333.57,-331.93,-7,1.3);f.b(7.34,7.4,1.68,sand,0,y-1.66,-.76);
 f.b(7.84,.24,1.98,earth,0,y+5.71,-.67);
 f.b(7.48,.15,1.86,sand,0,y+5.97,-.65);
 f.b(2.54,2.65,.19,oak,0,y,.21);
 f.shape([...f.curve(1.16,1.01)],0,leaded,0,Y,.33);
 for(const s of S){
  f.b(.044,2.52,.055,wood,s*.026,y+.04,.323);
  f.b(.044,.73,.109,gold,s*.117,y+.84,.402);
  for(let i=0;i<3;i++)for(let j=0;j<6;j++){
   const u=s*(.275+i*.315),v=y+.29+j*.359;
   f.b(.254,.296,.028,shade,u,v,.323);f.b(.202,.244,.027,leaded,u,v+.026,.345)
  }
  for(let i=0;i<4;i++)f.b(.074,.89-i*.116,.14,oak,s*(i+.5)*.275,Y,.37);
  for(let j=0;j<5;j++){
   const a=1.35+j*.302,d=.29+j*.15;
   cyl(.156,.16,2.52,sand,x+s*a,y,z+d,10);
   for(const [h,r] of [[.04,.187],[.65,.184],[2.43,.196],[2.56,.219]])cyl(r,r,.119,sand,x+s*a,y+h,z+d,10);
   f.b(.32,2.61,d,sand,s*a,y,d*.5);
  }
  const u=3.035*s;
  f.b(.84,4.85,1.15,sand,u,y,.53);
  f.b(.58,.48,.075,shade,u,y+1.52,1.13);
  lines(s>0?['525']:['TEACHERS','COLLEGE'],.54,.34,...f.p(u,y+1.76,1.19),0,s>0?510:240,{color:'#efe2c7',shade:'#0000'});
  for(let j=0;j<3;j++)f.b(.08,2.08,.16,earth,u+j*.2-.2,Y+.02,1.12);
  f.b(1.03,.15,1.53,sand,u,Y,.56)
 }
 for(let i=0;i<11;i++){
  const a=i*.146;
  f.hood(0,Y,1.151+a,1+a*.86,.156,i%2?sand:earth,.369+a*.548,.59,12,.191)
 }
 f.b(6.98,.55,1.13,sand,0,y+5.03,.46);
 for(let j=-7;j<=7;j++)f.b(.216,.45,.21,earth,j*.444,y+5.09,1.098);
 pendant(x,y+3.74,z+.95);
 for(const s of S){
  const a=x+s*3.35;
  box(.4,2.42,1.72,sand,a,-6.36,-331.32);
  prism([[-1.77,0],[1.77,0],[1.77,2.35],[-1.77,.62]],.4,sand,a,-6.36,-328.72,{ry:E});
  const Z=-326.99;
  box(.66,.92,.73,sand,a,-6.35,Z);box(.77,.14,.81,earth,a,-5.45,Z);
  cyl(.056,.108,3.04,iron,a,-5.32,Z,9);
  add(new THREE.SphereGeometry(.297,12,8),globe,a,-2.04,Z);cyl(.315,.315,.035,iron,a,-2.06,Z,16);
  box(.53,.44,.08,blue,a,-6.17,Z+.39);
  lines(['Teachers','College'],.486,.34,a,-5.94,Z+.46,0,412,{color:'#ffffff',shade:'#0000'})
 }
 for(const X of [x-3.08,x,x+3.08]){
  for(let j=0;j<=10;j++)repeat(iron,.043,1.01,.043,X,y-j*.166,-330.44+j*.339);
  bar([X,y+1,-330.44],[X,-5.31,-327.05],.046,iron);
  bar([X,y+1,-330.44],[X,y+1,-331.36],.046,iron);
  box(.056,1,.056,iron,X,y,-331.36)
 }
 railing(-12.5,-325.9,10.8,-325.9);railing(18.48,-326,30,-326)
}
function pendant(x,y,z){
 cyl(.026,.026,.76,copper,x,y+.2,z,6);cyl(.189,.212,.49,globe,x,y-.3,z,8);
 cyl(.045,.258,.144,copper,x,y+.18,z,8);cyl(.23,.126,.108,copper,x,y-.39,z,8);
 for(const s of S)for(const q of S)box(.023,.53,.023,copper,x+s*.136,y-.32,z+q*.136)
}
function russell(){
 // The library wing has five tall recessed arches and a row of smaller lights above.
 wing(40.55,89.87,-349.8,-332.21,-8.5,21.8,6);
 wing(40.56,89.87,-332.21,-329.18,-8.5,16.85,5);
 wing(30.77,40.69,-350.7,-338.7,-7,24.54,7);
 const f=face(60.12,-328.89),L=39.02;
 f.b(L,31.94,.41,red,0,-15,-.18);
 f.b(L,13.67,.56,earth,0,-15,-.22);
 for(let j=-2;j<=2;j++){
  const u=j*7.67;
  f.gothic(u,.14,5.53,8.77,3.75,4,sand,.04,.61);
  f.win(u,13.81,5.47,2.54,4,sand,.06);
  f.win(u,-4.65,4.2,2.56,3,sand,.09);
  for(const s of S){
   f.b(.48,18.62,.77,red,u+s*3.16,-5.26,.29);
   f.b(.43,6.45,.76,sand,u+s*3.16,10.33,.31);
   f.b(.62,.38,.82,cream,u+s*3.16,16.67,.31);
   for(const h of [10.11,12.91,13.56])f.b(.51,.17,.85,cream,u+s*3.16,h,.32)
  }
  for(const y of [3.46,7,9.12])f.b(5.54,.24,.34,sand,u,y,.22);
  if(j%2===0){gable(f,u,16.92,6.14,3.72,red,cream,2.41,.3);f.win(u,17.23,1.52,1.88,2,sand,.34)}
 }
 for(const y of [-1.44,-.21,13.17,16.64])f.b(L,.23,.78,sand,0,y,.18);
 roof(65.33,-332.21,48.72,6.35,16.91,5.01,0,slate);
 const a=face(84.39,-328.29);
 a.b(10.91,32.11,1.11,red,0,-15,-.53);
 for(const u of [-2.36,2.98])for(const y of [-5.43,-1.33,2.88,7.12,11.21,14.22])a.win(u,y,3.3,2.53,3,sand,.07);
 gable(a,-2.36,16.97,6.56,4.3,red,cream,3.13);a.win(-2.36,17.31,2.38,2.07,2,sand,.09);
 // The tall tower's three corner turrets stop below the filigree lantern on the fourth.
 const X=35.66,Z=-333.32;
 mass(X-4.9,X+4.9,Z-5.55,Z+5.55,-12,32.19,red);
 for(let j=0;j<4;j++){
  const r=j*E,d=j%2?4.9:5.55,q=face(X+d*Math.sin(r),Z+d*Math.cos(r),r);
  for(const y of [3.16,7.49,12.12,16.49,19,29.84,32])q.b(8.52,.21,.41,sand,0,y,.15);
  for(let k=-3;k<=3;k++)q.b(.163,17.64,.41,k%2?red:sand,k*.947,.79,.23);
  for(const u of [-1.89,0,1.89]){
   q.gothic(u,19.49,1.56,8.32,1.28,2,cream);
   for(const y of j?[12.5,16.69]:[.72,3.62,7.94,12.5,16.69]){
    const h=y===16.69?2.03:y===.72?2.07:3.48;
    q.win(u,y,1.44,h,2,earth);q.b(.118,h+.14,.27,sand,u,y,.13)
   }
  }
  for(let k=-3;k<=3;k++){q.b(.62,.59,.69,cream,k,32.18,-.17);q.b(.12,2.15,.32,sand,k,30,.16)}
 }
 for(const s of S)for(const t of S){
  const x=X+4.48*s,z=Z+5.09*t,k=s===1&&t===1;
  cyl(1.39,1.39,45.19,red,x,-12,z,8,{ry:P/8});
  for(const y of [4.05,12.04,19.07,25.34,30.76,33.12])cyl(1.47,1.43,.18,cream,x,y,z,8,{ry:P/8});
  for(let i=0;i<8;i++){
   const q=face(x,z,i*P/4);
   if(i%2===0)for(const y of [5.74,13.48,26.56])q.win(0,y,.37,1.66,1,cream,1.29);
   q.b(.48,.6,.32,cream,0,33.24,1.15)
  }
  if(k){
   cyl(1.31,1.31,4.63,cream,x,33.25,z,8,{ry:P/8});
   for(let i=0;i<8;i++){
    const q=face(x,z,i*P/4);q.gothic(0,34.07,.6,2.27,.62,1,cream,1.221);
    for(const d of S)bar(q.p(d*.29,34.28,1.42),q.p(-d*.29,36.32,1.42),.05,cream,4);
    const [u,,v]=q.p(.5,0,1.22);spire(u,v,36.63,1.87,.17,cream)
   }
   cyl(.31,1.39,1.79,cream,x,37.85,z,8);spire(x,z,39.58,.74,.27,cream)
  }
 }
 const q=face(X,-327.77);
 q.b(6.87,6.88,.33,sand,0,-6.87,.13);door(q,0,-6.4,3.6,sand,.35,.88);
 for(const s of S){q.b(.32,4.14,.76,sand,s*2.64,-6.45,.44);q.b(.85,.26,1.04,earth,s*2.64,-2.37,.47)};
 q.b(5.58,.87,.53,sand,0,-1.48,.37);lines(['Russell Hall'],4.57,.78,X,-1.04,-327.09,0,253);
 railing(41.45,-326.68,79,-326.68)
}


// Horace Mann and Thompson. The dark diaper brickwork occupies the attic only.
const diaper=pmat('tcDiaper',{params:{color:'#864a37'},body:`
 vec2 p=vec2(vWP.x+vWP.z,vWP.y);
 vec2 a=floor(p*vec2(5.,7.));
 float pat=min(mod(a.x+a.y,10.),mod(a.x-a.y,10.));
 gAlb*=alb(0,p*.42,.83)*mix(.49,1.,step(.1,pat));
 gE=gAlb*uNight*.086;`});
function westHalls(){
 wing(-90.92,-77.3,-387.87,-375.46,-12.1,13.2);
 wing(-90.92,-74.87,-368.91,-346.33,-11.4,12);
 mass(-107.8,-90.92,-387.85,-327.05,-15,12.16,red);
 mass(-90.92,-78.01,-340.2,-327.05,-13,12.16,red);
 roof(-103.3,-357.45,60.84,9.17,12.16,5.67,E,slate);
 roof(-93.7,-381.64,32.7,12.41,13.2,4.8,0,slate,5);
 roof(-92.9,-333.57,29.67,13.14,12.16,5.35,0,slate);
 roof(-87.63,-358.1,25.8,15.2,12.01,5.43,0,slate,6.2);
 box(8,4.99,35.24,red,-94.91,12.16,-357.85);
 box(8.2,.19,35.39,concrete,-94.91,17.15,-357.85);
 const a=face(-107.8,-357.45,W);
 a.b(60.76,10,.36,sand,0,-14.7,.17);
 for(const h of [-9.34,-5.02,-4.52,4.22,4.64,11.9])a.b(60.96,.24,.61,earth,0,h,.22);
 a.b(60.78,7.25,.16,diaper,0,4.8,.06);
 for(let j=-4;j<=4;j++){
  const x=j*6.64;
  for(const y of [-3.85,.32,5.51])a.win(x,y,4.31,3.07,3,earth,.16);
  if(j)a.win(x,-8.88,3.54,3.05,2,earth,.35);
  if(j%2===0){
   gable(a,x,12.08,6.55,j?2.92:6.16,diaper,earth,4.73,.2);
   a.win(x,9.62,3.8,2.07,3,earth,.23);
   if(!j){a.win(x,12.16,3.38,2.48,3,sand,.25);a.win(x,14.97,1.23,1.29,1,earth,.23)}
  }else a.win(x,9.78,2.87,1.78,3,earth,.18);
  for(const s of S)a.b(.24,7.38,.44,earth,x+2.82*s,4.66,.16)
 }
 door(a,0,-9.8,3.12,earth,.44,0);
 a.b(6.44,.42,1.14,earth,0,-4.92,.71);
 a.b(5.95,.69,.86,sand,0,-5.62,.62);
 // Stone piers and coping around the railings beside the areaway.
 for(const s of S){
  for(let i=0;i<=7;i++){
   const z=-357.45+s*(3.05+i*3.83),y=G(-109.8,z);
   box(.48,1.12,.48,sand,-109.8,y,z);box(.59,.16,.59,earth,-109.8,y+1.11,z);
   box(.51,.08,.51,sand,-109.8,y+1.27,z)
  }
  for(const i of [1,2,3,4]){
   const u=i*6.64*s;
   for(const y of [-3.79,5.6]){
    a.b(.74,.57,.46,grey,u,y,.52);
    for(let j=0;j<5;j++)a.t(.68,.044,.075,shade,u,y+.09+j*.085,.755)
   }
  }
 }
 a.b(1.33,.89,.62,earth,0,17.82,.26);
 a.b(1.46,.14,.76,sand,0,18.69,.26);
 for(const j of [-1,1])railing(-109.8,-357.45+j*3,-109.8,-357.45+j*29.97);
 const f=face(-92.9,-327.05);
 f.b(29.78,9.5,.35,sand,0,-14,.17);
 f.b(29.77,7.43,.19,diaper,0,4.7,.08);
 for(const h of [-9.36,-4.74,4.28,4.6,11.94])f.b(29.85,.22,.64,earth,0,h,.19);
 for(let j=-2;j<=2;j++){
  const u=j*5.71;
  if(j===-2){
   for(const y of [-8.58,-3.77,.32,5.32])for(const s of S)f.win(u+s*1.49,y,1.13,2.8,1,earth,y<-4?.36:.19);
   f.win(u,9.27,3.21,2.14,3,earth,.21);
   gable(f,u,12.08,6.64,4.16,diaper,earth,4.22,.22);
   f.b(1.23,.85,.43,earth,u,15.7,.23);
   f.b(1.42,.12,.62,sand,u,16.51,.23);continue
  }
  for(const y of [-8.58,-3.77,.32,5.32,9.24])f.win(u,y,3.65,y>9?2.19:2.78,3,earth,y<-4?.36:.19);
  if(j%2===0){gable(f,u,12.09,6,4.14,diaper,earth,4.2,.19);f.win(u,12.48,2,1.86,2,earth,.2)}
 }
 // Northern end and the little side courts.
 for(const [X,Z,r,n,dx] of [[-92.55,-387.85,N,6,5],[-90.92,-372.2,E,1,5],[-90.92,-343.25,E,1,5]]){
  const q=face(X,Z,r);
  for(let j=0;j<n;j++)for(let y=-9.7;y<10;y+=4.24)q.win((j+.5-n/2)*dx,y,dx*.63,2.7,3,earth)
 }
 // Octagonal ventilating towers and green louvred dormers.
 for(const [x,z,r,y] of [[-101.67,-358.24,2.06,16.6],[-51.56,-333.67,1.67,16.37]]){
  cyl(r,r,4.58,red,x,y-.82,z,8,{ry:P/8});
  cyl(r*1.09,r*1.09,.23,earth,x,y+1.66,z,8);
  for(let i=0;i<8;i++){
   const q=face(x,z,i*P/4);
   q.b(r*.62,2.11,.12,shade,0,y+1.89,r*.927);
   for(let j=0;j<9;j++)q.t(r*.65,.061,.18,grey,0,y+1.96+j*.22,r*.94)
  }
  cyl(r*1.12,r*1.12,.31,copper,x,y+3.87,z,8);cyl(.38,r*1.13,.98,lead,x,y+4.16,z,8)
 }
 for(let j=-3;j<=3;j++)if(j){
  a.b(2.96,1.43,2.4,copper,7.01*j,12.12,-1.65);
  a.win(7.01*j,12.29,2.52,1.05,3,copper,-.44)
 }
 // Thompson Hall, with a sandstone portal below the diaper-patterned attic.
 wing(-77.96,-44.09,-350.34,-333.39,-10,16.59,6);
 mass(-78,-44,-333.4,-327.13,-14,12.18,red);
 roof(-61,-330.29,34.24,6.45,12.18,4.52,0,slate);
 const t=face(-61,-327.13);
 t.b(34,10,.27,sand,0,-14,.118);
 t.b(34,7.9,.17,diaper,0,4.24,.073);
 for(const y of [-8.87,-4.27,3.58,4.11,8.21,11.91])t.b(34,.24,.62,earth,0,y,.17);
 for(let j=-5;j<=5;j++){
  const x=3.02*j;
  if(j)t.win(x,-8.36,1.64,3.39,1,earth,.26);
  for(const y of [-3.48,.51,5.09])t.win(x,y,j%3?1.48:2.31,y>4?2.1:2.78,j%3?1:2,earth,y>4?.17:0);
  t.win(x,9.11,1.1,1.81,1,earth,.18);
  if(j%4===0){gable(t,x,12.11,6.43,4.54,diaper,earth,3.74,.18);t.win(x,12.43,1.86,2.27,2,earth,.21)}
 }
 const Y=G(-61,-326.38);
 door(t,0,Y,2.27,earth,.39,0);
 for(const s of S){
  cyl(.236,.31,4.05,earth,-61+s*1.97,Y,-326.32,10);
  for(const h of [.1,3.78])box(.74,.33,.73,sand,-61+s*1.97,Y+h,-326.32)
 }
 t.b(4.51,.79,1.08,earth,0,Y+4,.54);t.b(5.04,.21,1.35,sand,0,Y+4.74,.67);
 lines(['FREDERICK FERRIS THOMPSON','MEMORIAL'],3.34,.62,-61,Y+4.41,-326.02,0,155);
 for(const s of S)railing(-61+s*2.68,-325.74,-61+s*16.74,-325.74);
 const side=face(-44,-330.27,E);gable(side,0,12,6.58,4.9,diaper,earth,2);
 for(const y of [-6.88,-3.55,.48,5.26,9.08,12.3])side.win(0,y,2.68,2.39,2,earth)
}


// Whittier. Four slate-roofed fingers with narrow courts open to Amsterdam.
function whittier(){
 const X=112.85;
 wing(108.68,117.74,-378.63,-336.85,-10,24.23,9);
 roof(113.21,-357.7,42.2,9.36,24.23,4.83,E);
 lantern(113.21,-357.53,28.75,1.04);
 function front(f,w,n,base,corner=false){
  f.b(w,44.1,.34,red,0,-20,-.1);
  f.b(w,13.57,.45,trim,0,-20,-.06);
  f.b(w,11.86,.36,cream,0,12.24,-.06);
  for(const y of [-6.67,-6.27,11.89,12.21,16,19.96,23.86])f.b(w+.14,.22,.58,earth,0,y,.17);
  for(let j=0;j<n;j++){
   const u=(j+.5-n*.5)*w/n;
   if(j%2===0||n===3)f.gothic(u,base+.12,1.88,-7.65-base,.84,2,trim,.17,0);
   for(let i=0;i<5;i++)f.win(u,-5.2+i*3.58,1.12,2.12,1,cream,.09);
   for(let i=0;i<3;i++)f.win(u,13.13+i*3.89,1.62,2.37,i===2?2:1,trim,.14);
   for(let i=0;i<5;i++)f.t(1.52,.19,.28,trim,u,-3.09+i*3.58,.183)
  }
  for(const s of S){
   const u=s*(w/2-.58);
   f.b(.48,18.33,.3,cream,u,-6.01,.14);
   for(let j=0;j<24;j++)f.t(.76,.31,.32,cream,u,-5.87+j*.74,.162);
   if(corner&&s===-1)continue;
   const [x,,z]=f.p(u,0,0);
   cyl(.75,.05,1.22,cream,x,10.91,z,8);
   cyl(.74,.74,12.02,trim,x,12.12,z,8);
   for(const h of [12,16,20,24])cyl(.84,.86,.19,earth,x,h,z,8);
   cyl(.33,.82,1.29,lead,x,24.19,z,8)
  }
  gable(f,0,24.08,Math.min(8.78,w-.62),5.62,red,cream,4,.18);
  f.win(0,24.53,1.3,2.49,1,cream,.19);
  f.b(1.26,.67,.54,sand,0,29.14,.09)
 }
 for(const [a,b] of [[-336.93,-327.08],[-354.03,-344.46],[-371.02,-361.52],[-388.42,-378.61]]){
  const z=(a+b)/2;
  wing(97.54,128.13,a,b,-10.98,24.08,9,1);
  roof(X,z,30.62,b-a+.25,24.08,5.28);
  front(face(128.32,z,E),b-a,3,G(128.6,z),b===-327.08);
  gable(face(97.53,z,W),0,24.06,b-a,5.31,red,cream,.43);
  for(const x of [101.36,106.44,119.16,124.22])for(const r of [0,N]){
   const f=face(x,r?a:b,r);
   f.b(1.91,1.98,2.76,red,0,24.1,-1.48);
   gable(f,0,26.07,2,1.06,red,cream,2.77,-.08);
   f.win(0,24.37,1.34,1.41,2,cream,-.08)
  }
 }
 front(face(X,-326.89),30.62,9,-10.34);
 const north=face(X,-388.43,N);gable(north,0,24.08,7.09,5.3,red,cream,4);
 // The little columned link by Russell, with two flights flanking a balustrade.
 wing(89.91,97.53,-352.7,-330.3,-9.6,-3,2);
 const f=face(93.74,-327.27);
 for(const s of S)door(face(93.74,-330.26),s*2.49,-7.29,1.73,trim,0,0);
 for(const u of [-3.62,-1.23,1.23,3.62]){
  f.b(.56,.34,.61,trim,u,-7.29,0);
  cyl(.156,.22,3.03,trim,u+93.74,-6.95,-327.27,12);
  f.b(.61,.29,.59,trim,u,-4.16,0)
 }
 for(const u of [-2.44,0,2.44]){
  f.hood(u,-4.73,.94,.83,.26,trim,0,0,8,.49);
  f.shape([...f.curve(1.16,1.02,0),[1.16,1.08],[-1.16,1.08]],.38,trim,u,-4.73,-.04)
 }
 f.b(7.7,.42,3.82,trim,0,-3.7,-1.38);f.b(7.84,.19,3.99,trim,0,-3.28,-1.38);
 f.b(7.61,.11,.31,trim,0,-2.44,0);
 for(let j=-17;j<=17;j++)f.t(.086,.69,.096,trim,j*.21,-3.1,0);
 gable(f,0,-3.23,4.25,1.99,trim,trim,1,.69);
 f.b(2.51,2.29,.46,trim,0,-9.5,0);f.b(2.47,.11,.41,trim,0,-6.52,0);
 for(let j=-5;j<=5;j++)f.t(.082,.71,.11,trim,j*.206,-7.23,0)
}
// Macy Manual Arts and Grace Dodge on 121st Street. Retain Grace Dodge's surveyed central bay.
function north(){
 wing(-29.61,7.11,-387.91,-366.49,-10,13.16,5);
 wing(-36.38,-21.2,-371.97,-366.29,-11,15.6,6);
 wing(7.11,15.59,-376.46,-366.49,-10,13.15,5);
 roof(-11.25,-382.04,36.76,11.89,13.16,5.18,0,grey);
 roof(-6.26,-370.25,43.79,7.9,13.15,4.98,0,slate,3.88);
 const f=face(-11.25,-388.08,N);
 f.b(36.74,30.09,.28,red,0,-17,-.11);f.b(36.74,12.9,.43,sand,0,-17,-.12);
 for(const y of [-8.63,-4.27,-3.79,1.16,6.82,12.81])f.b(36.92,.21,.61,earth,0,y,.22);
 for(let j=-3;j<=3;j++){
  const x=j*5.17;
  f.win(x,-7.73,2.79,2.62,2,earth,.11);
  f.win(x,-2.74,3.51,3.13,3,earth,.05);
  f.gothic(x,2.47,3.74,1.89,1.6,3,earth,.05,.01);
  f.win(x,8.05,3.41,3.42,3,earth,.04);
  if(j%2===0){gable(f,x,13.14,4.41,3.99,red,earth,4.52);f.win(x,13.42,2.14,1.92,2,earth,.08)}
 }
 f.b(16.03,.82,.63,earth,0,-4.29,.31);
 lines(['MACY MANUAL ARTS BUILDING'],10.32,.66,-11.25,-3.86,-388.75,N,99);
 const q=face(55.51,-388.34,N);
 roof(55.55,-384.85,73.82,6.76,20.37,4.51,0,slate,3.55);
 roof(55.44,-374.28,73.74,6.61,20.37,4.46,0,slate,3.48);
 for(let j=-6;j<=6;j++){
  const x=5.19*j;
  q.b(2.26,2.34,2.72,copper,x,20.39,-1.54);
  q.win(x,20.65,1.83,1.77,2,copper,-.17);
  gable(q,x,22.72,2.33,1.04,copper,copper,2.77,-.15)
 }
 for(const y of [18.99,20.18])q.b(73.91,.19,.55,earth,0,y,.09);
 for(const s of S){
  cyl(.89,.89,5.83,red,60+s*5,19.85,-370,8);
  cyl(.03,1.21,2.91,slate,60+s*5,25.68,-370,8)
 }
}


// Sandstone screens in the tower heads, stone parapets and the arcaded walk.
function finishUnion(){
 const rings=[],rosettes=[];
 for(let i=0;i<4;i++){
  const r=i*E;
  for(const [X,Z,d,y] of [[-161.9,-335.35,5.87,33.8],[-206.9,-397.85,i%2?8.4:7.65,28.22]]){
   const f=face(X+d*Math.sin(r),Z+d*Math.cos(r),r),isBrown=X>-200;
   for(const s of S){
    const u=s*2;
    if(isBrown)f.hood(u,y,1.89,2.53,.11,trim,.24,.32,9);
    for(let k=-1;k<=1;k++){
     rings.push([...f.p(u+k*.8,y+(k?.68:1.34),.22),r]);
     for(const j of S)bar(f.p(u+k*.8+j*.33,y+.17,.22),f.p(u+k*.8,y+(k?.91:1.65),.22),.044,trim,4)
    }
    for(let j=0;j<3;j++){
     const v=s*(.82+j*1.52),h=isBrown?38.35:32.82;
     f.b(1.52,.71,.33,trim,v,h-.65,.135);
     for(const t of S)f.b(.079,.91,.38,cream,v+t*.49,h-.78,.16);
     rosettes.push([...f.p(v,h-.9,.25),r])
    }
   }
  }
 }
 far(220,()=>{
  inst(new THREE.TorusGeometry(.276,.055,4,10),trim,rings);
  inst(new THREE.TorusGeometry(.16,.072,4,8),trim,rosettes)
 });
 // Gate vault and transverse ribs.
 box(12.7,.21,4.12,concrete,-161.9,-3.98,-397.65);
 for(const x of [-158.63,-161.9,-165.17]){
  const f=face(x,-397.65,E);
  f.hood(0,-5.45,1.91,1.46,.19,trim,0,.32,8,.28);
  for(const s of S)f.b(.22,4.16,.33,trim,s*1.95,-9.61,0)
 }
 for(const z of [-399.65,-395.65])box(12.94,.26,.31,trim,-161.9,-5.53,z);
 for(const x of [-161.9,-206.9])box(x>-200?10.7:15.9,.14,x>-200?10.7:14.6,grey,x,x>-200?38.99:32.98,x>-200?-335.35:-397.85);
 // The low gabled frontage north of James on Claremont.
 mass(-215.05,-214.29,-445,-405.5,-10,7.23,schist);
 roof(-211.43,-425.25,39.55,7.44,7.2,4.72,E,slate);
 const f=face(-215.05,-425.25,W);
 for(let j=-4;j<=4;j++){
  f.gothic(4.3*j,-.86,2.67,4.73,1.81,3);
  for(const y of [-1.31,6.94])f.b(4.31,.23,.51,trim,4.3*j,y,.13);
  if(j%3===0)gable(f,4.3*j,7.18,5.32,3.22,schist,trim,2.96)
 }
 // Pale vertical piers and setback crown of Claremont Hall.
 for(const [x,z,r,w,n] of [[-198,-407.5,0,32.6,11],[-181.7,-426.3,E,37.6,13]]){
  const q=face(x,z,r);
  for(let i=0;i<=n;i++)q.b(.24,23.8,.45,concrete,(i/n-.5)*w,-7.35,.14);
  for(const y of [-7.61,-3.78,15.93])q.b(w,.34,.58,concrete,0,y,.17)
 }
 for(let j=0;j<4;j++){
  const r=j*E;
  for(const [y,h,d,w] of [[17,82,j%2?14.8:17.5,j%2?35:29.6],[99,25,j%2?13.5:16.5,j%2?33:27]]){
   const q=face((y>90?-197.5:-197.8)+d*Math.sin(r),-426.5+d*Math.cos(r),r),n=Math.round(w/2.87);
   for(let i=0;i<=n;i++){
    const x=w*(i/n-.5);
    q.b(i===0||i===n?.4:.18,h,.44,concrete,x,y,.11);
    if(y>90&&i<n)q.hood(x+w/n/2,y+h-3,w/n/2-.08,1.94,.17,trim,.26)
   }
  }
 }
 // West-facing gable of the 120th Street range.
 const west=face(-213,-335.49,W);
 gable(west,0,9.11,12.15,5.98,schist,trim,5.92);
 west.win(0,9.84,2.39,1.81);
 for(const [X,Z,r,n] of [[-199.7,-346.48,E,2],[-213,-356.25,W,1]]){
  const q=face(X,Z,r);
  for(let i=0;i<n;i++)for(const y of [-2.7,.74,4.44])q.win((i-(n-1)/2)*3.65,y,2.44,2.12,2)
 }
 for(const [a,b,z] of [[-211.6,-157.7,-327.72],[19.15,29.3,-327.08],[42.3,78.7,-327.62]])plant(a,b,z);
 for(let j=0;j<21;j++)shrub(-154.05,-343-j*2.21,.64,.65+j%3*.15)
}
const leaves=stone(7,'#374823',{scale:.77,k:.82});
function shrub(x,z,w,h){
 const y=G(x,z);
 add(new THREE.IcosahedronGeometry(1,0),leaves,x,y+h*.44,z,{s:[w,h*.75,w*.82]})
}
function plant(a,b,z){
 far(150,()=>{for(let j=0;j<b-a;j++){
  shrub(a+j,z+.12*Math.cos(j*5.6),.69+.18*Math.cos(j),.59+.22*Math.sin(j*.71))
 }})
}
function details(){
 // Dark coursing, upper window sash ventilators and eaves brackets along 120th.
 for(const [a,b,z] of [[-36.5,-12.62,-333.16],[-12.6,6.53,-327.26],[6.53,30.71,-333.57]]){
  for(const y of [3.76,8.64,9.49,12.14])box(b-a,.13,.12,earth,(a+b)/2,y,z+.047);
  for(let j=0;j<b-a-.24;j+=.61)repeat(earth,.19,.24,.47,a+j+.13,-.88,z+.2)
 }
 for(const [x,z,y] of [[-22.54,-333.16,.57],[-18.58,-333.16,4.76],[-26.54,-333.16,.52],[20.68,-333.57,4.81],[24.69,-333.57,.57],[-6.24,-327.26,.23],[6.42,-327.26,4.57]]){
  box(.71,.48,.48,grey,x,y+.06,z+.36);
  for(let i=0;i<5;i++)repeat(shade,.62,.036,.064,x,y+.16+i*.069,z+.603)
 }
 // Lamps at the foot of the main stair. Small foliate bosses on the hood.
 const A=[];
 for(const s of S){
  const x=14.6+s*3.35;
  cyl(.12,.19,.49,iron,x,-5.34,-326.99,8);
  for(const y of [-5.28,-4.85,-2.31])cyl(.151,.174,.1,iron,x,y,-326.99,8);
  for(let j=0;j<5;j++)A.push([14.6+s*(1.35+j*.302),-2.168,-331.58+j*.15])
 }
 const f=face(14.6,-332);
 for(const [x,y] of f.curve(2.41,2.05,.59,8))A.push([14.6+x,-2.02+y,-330.795]);
 far(85,()=>inst(new THREE.IcosahedronGeometry(.094,0),sand,A));
 // Rooftop cooling plant on the library and the broad vent at the western end.
 box(12.48,3.08,6.71,grey,65.28,21.57,-340.51);
 for(const x of [61.4,65.28,69.16]){
  cyl(1.82,1.82,.41,concrete,x,24.6,-340.51,14);
  cyl(1.6,1.6,.08,shade,x,25,-340.51,14);
  for(let i=0;i<4;i++)box(.09,.12,3.49,grey,x,25.08,-340.51,{ry:i*P/4})
 }
 for(const [x,z,w,d,y] of [[82.82,-339.03,8.78,7.11,21.63],[-29.25,-357.32,11.9,4.91,17.67]]){
  box(w,3.32,d,grey,x,y,z);box(w+.25,.17,d+.25,concrete,x,y+3.27,z);
  for(let i=0;i<14;i++)repeat(shade,w-.43,.09,.11,x,y+.56+i*.18,z+d*.5)
 }
}


// Raised south terrace at Union. Two beds flank the axial walk.
const grass=stone(7,'#6a7936',{k:.86,scale:.53});
function terrace(){
 for(const s of S){
  const x=-184.05+s*7.79;
  box(10.6,.069,11.45,grass,x,-3.965,-351.88);
  for(const j of S){
   box(.18,.12,11.83,trim,x+j*5.37,-3.97,-351.88);
   box(10.81,.12,.18,trim,x,-3.97,-351.88+j*5.81)
  }
  const a=-184.05+s*2.57;
  bar([a,-6.8,-368.2],[a,-2.94,-361],.044,iron);
  for(let i=0;i<=11;i++)repeat(iron,.042,1.05,.042,a,-7.84+i*3.86/11,-368.2+7.2*i/11);
  solid(x-6.34,x+6.34,-361.1,-360.56,-5,-3.07)
 }
}


