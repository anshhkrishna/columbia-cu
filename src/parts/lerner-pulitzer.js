// The Broadway side of South Field, north half: Pulitzer Hall (McKim, Mead & White, 1912) with its two colonnades and the
// Jefferson terrace, the glass-roofed link to Furnald (Stabile Student Center), Furnald Hall (1913) rebuilt with its
// east court, and the paved court with the small lawn between Furnald and the Furnald Lawn.
// Lerner and Carman are in lerner-pulitzer-lerner.js.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,terrain,groundAt} from '../kit.js';
const G=-2.3,T=-1.1,SX=-76.95,NX=-76.44,B=3.1,JEFF=[-77,49.5]; // South Field, the Pulitzer terrace, the two colonnade centres, top of Pulitzer's base, the statue (cast in life.js)
export const drop=[/^Furnald/];
export const slabs=[
 {x0:-88.3,x1:-46.6,z0:38.9,z1:46.6,y0:T},                                   // terrace before Pulitzer's doors
 {x0:SX-8.6,x1:SX+8.6,z0:38.9,z1:42.3,y0:-.8},{x0:SX-8.6,x1:SX+8.6,z0:42.3,z1:42.65,y0:-.95}, // two risers to the doors
 {x0:SX+8.6,x1:-62.4,z0:38.9,z1:42.3,y0:-.8,y1:T,ax:'x'},                     // the ramp along the wall
 {x0:-83.9,x1:-67.8,z0:46.6,z1:51.6,y0:T,y1:G,ax:'z',steps:8},                // the broad steps with Jefferson in them
 {x0:-46.6,x1:-44.4,z0:39.3,z1:46.6,y0:T,y1:G,ax:'x',steps:8},                // steps down to the walk at the east end
 {x0:-89.2,x1:-85.5,z0:66.8,z1:71,y0:-1.25},{x0:-89.2,x1:-85.5,z0:64.3,z1:66.8,y0:G,y1:-1.25,ax:'z',steps:7}]; // Furnald's stoop
export function paint(g,{R,poly,Gs,Br,Gn,Cn}){
 R(Br,-88.5,38.9,-44.3,52);R(Cn,-85.6,38.9,-62.3,43.7);R(Cn,-84.1,46.45,-67.6,51.75);R(Cn,-46.75,39.2,-44.3,46.7); // terrace: granite landing, brick band, stone steps
 R(Cn,-62.75,38.9,-62.3,46.6);R(Cn,-62.5,46.3,-46.6,46.6);R(Cn,-88.5,38.9,-85.6,47.8);                              // kerbs, and the grey paving at the student centre door
 R(Gs,-67.5,46.9,-62.7,51.3);R(Gs,-88.2,46.9,-84.3,51.3);                                                         // shrub beds at the ends of the steps
 // the small lawn before Furnald: granite kerb with cut corners
 R(Br,-82.4,53.4,-70.4,87.6);const ch=(a,b,c,d,k)=>[[a+k,b],[c-k,b],[c,b+k],[c,d-k],[c-k,d],[a+k,d],[a,d-k],[a,b+k]];
 poly(ch(-81.8,55.7,-72.2,83.6,1));g.fillStyle=Cn;g.fill();poly(ch(-81.4,56.1,-72.6,83.2,.85));g.fillStyle=Gs;g.fill();
 R(Cn,-89.3,64.2,-85.4,71.1)}
export const places=[['Thomas Jefferson',-77,50,9,'William Ordway Partridge, 1914. He faces Hamilton across South Field.'],['Furnald Hall',-92,68,18,'Residence hall, 1913. Its door is in the court on the east side.'],['Stabile Student Center',-90,43,8,'The glass-roofed link between Pulitzer and Furnald, 2008.']];
export const stops=[['Journalism',-76,56,0]];
const inset=(r,d)=>{const n=r.length,o=[];for(let i=0;i<n;i++){const a=r[(i+n-1)%n],b=r[i],c=r[(i+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1,n1=[-u[1]/lu,u[0]/lu],n2=[-v[1]/lv,v[0]/lv];let k=Math.max(.35,1+n1[0]*n2[0]+n1[1]*n2[1]);o.push([b[0]+(n1[0]+n2[0])*d/k,b[1]+(n1[1]+n2[1])*d/k])}return o};
export default function build(){
 const groove=plain('#6d6455',.95,0,'pgroove'),oak=stone(3,'#7d5230',{scale:.9,k:.6,rough:.6}),brickP=stone(0,'#75554d',{scale:.42,k:.75}),cream=plain('#d9d2bf',.7,0,'pcream'),
  cop=pmat('lerncop',{params:{color:'#ffffff',roughness:.62,side:THREE.DoubleSide},body:'float pat=vn(vWP.xz*vec2(.9,.25)+vWP.y*.3);gAlb=mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat)*(.8+.3*vn(vWP.xz*.2));float s=abs(fract((abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x)/.62)-.5);gAlb*=1.-.35*smoothstep(.06,.01,s);gR=.62;'}),
  gl=new THREE.MeshStandardMaterial({color:'#b9d6cf',transparent:true,opacity:.3,roughness:.04,metalness:.15,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:1.5,name:'stabglass'}),
  lit=pmat('lernlit',{params:{color:'#bdb6a6',roughness:.9},body:'gE=vec3(1.,.86,.62)*uNight*(.5+.35*vn(vWP.xy*.35));'}),steel=plain('#8f969a',.45,.6,'lsteel'),leaf=stone(7,'#3f5426',{scale:.9,k:.9,bump:1.2});
 const quad=(a,b,c,d,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();return add(g,m,0,0,0)};
 const arch=(r,seg=24)=>{const s=new THREE.Shape();s.absarc(0,0,r,0,Math.PI);return new THREE.ShapeGeometry(s,seg)};
 // bronze wall lantern on a scrolled bracket; d = which way the wall faces along z
 const lantern=(x,y,z)=>{const Z=z+.36;tube([[x,y-.55,z],[x,y-.5,z+.26],[x,y-.3,Z],[x,y-.12,Z]],.024,dkb,5);add(new THREE.TorusGeometry(.07,.018,5,12),dkb,x,y-.42,z+.12,{ry:Math.PI/2});add(new THREE.CylinderGeometry(.13,.04,.12,6),dkb,x,y-.06,Z);cyl(.15,.12,.42,globe,x,y,Z,6);far(90,()=>{for(let i=0;i<6;i++){const a=i/6*6.283+.52;bar([x+.16*Math.cos(a),y+.42,Z+.16*Math.sin(a)],[x+.125*Math.cos(a),y,Z+.125*Math.sin(a)],.012,dkb,4)}cyl(.012,.012,.14,dkb,x,y+.58,Z,5);sphere(.035,dkb,x,y+.74,Z)});add(new THREE.CylinderGeometry(.04,.19,.16,6),dkb,x,y+.5,Z)};

 // ---- Pulitzer, south front: four giant Ionic columns before a rusticated limestone wall, three doors in the base below
 {const cx=SX,hw=7.96,zw=38.9,zf=40.8,S=-.8,X=[-6.45,-2.15,2.15,6.45].map(v=>cx+v),bays=[-4.3,0,4.3].map(v=>cx+v);
  box(2*hw,B-G+2,1.3,lime,cx,G-2,zw+.65);box(2*hw+.3,.35,2.06,lime,cx,B-.35,zw+1.03);box(2*hw+.5,.12,2.16,lime,cx,B-.47,zw+1.08);
  // front skin of the base with the three doorways cut out of it
  const D=[[bays[0],1.15],[bays[1],1.0],[bays[2],.95]],top=1.95;let xa=cx-hw;for(const[x,w]of D){box(x-w-xa,B-.35-G,.6,lime,(xa+x-w)/2,G,zw+1.6);box(2*w,B-.35-top,.6,lime,x,top,zw+1.6);xa=x+w}box(cx+hw-xa,B-.35-G,.6,lime,(xa+cx+hw)/2,G,zw+1.6);
  far(170,()=>{for(let y=S+.46;y<B-.4;y+=.46){let a=cx-hw;for(const[x,w]of D){if(y<top+.1)box(x-w-.22-a,.03,.03,groove,(a+x-w-.22)/2,y,zf+.005);a=y<top+.1?x+w+.22:a}box(cx+hw-a,.03,.03,groove,(a+cx+hw)/2,y,zf+.005)}});
  // centre door: oak leaves and transom, hood on consoles with PULITZER in its frieze and a broken pediment
  for(const[x,w]of D.slice(1)){box(2*w,top-S,.1,oak,x,S,zw+1.38);for(const s of[-.5,.5])box(w*.62,1.45,.05,glass,x+s*w,S+.55,zw+1.44);for(let i=0;i<4;i++)box(w*.36,.48,.05,glass,x+(i-1.5)*w*.47,S+2.2,zw+1.44);box(2*w,.09,.14,oak,x,S+2.06,zw+1.42);far(60,()=>{for(const s of[-.09,.09])cyl(.018,.018,.34,bronze,x+s,S+1,zw+1.5,6)});
   for(const s of[-1,1])box(.22,top-S+.22,.12,lime,x+s*(w+.11),S,zf+.06);box(2*w+.44,.22,.12,lime,x,top,zf+.06)}
  {const x=cx;box(2.3,.34,.1,lime,x,top+.22,zf+.05);lines(['PULITZER'],1.5,.22,x,top+.39,zf+.11,0,300);box(3,.14,.42,lime,x,top+.56,zf+.2);for(const s of[-1,1]){box(.17,.52,.26,lime,x+s*1.32,top+.04,zf+.12);prism([[0,0],[s*1.2,0],[s*1.2,.14],[s*.25,.42],[0,.42]].map(p=>[p[0]+s*.28,p[1]]),.3,lime,x,top+.7,zf+.3)}add(new THREE.SphereGeometry(.26,14,10),lime,x,top+.98,zf+.36,{s:[1,1.3,.5]})}
  {const x=bays[2];box(2.5,.12,.3,lime,x,top+.22,zf+.14)}
  // west doorway: dark bronze grille doors
  {const x=bays[0],w=1.15;box(2*w,top-S,.08,dkb,x,S,zw+1.38);for(const s of[-1,1])box(.22,top-S+.22,.12,lime,x+s*(w+.11),S,zf+.06);box(2*w+.44,.22,.12,lime,x,top,zf+.06);box(2.7,.12,.3,lime,x,top+.22,zf+.14);
   far(80,()=>{for(let i=0;i<=14;i++)box(.025,top-S,.03,bronze,x-w+.08+i*(2*w-.16)/14,S,zw+1.44);for(let k=0;k<5;k++)box(2*w,.04,.04,bronze,x,S+.3+k*.62,zw+1.44);box(.06,top-S,.05,bronze,x,S,zw+1.45)})}
  // lanterns between the doors, and the two bronze-letter blocks either side of the centre door
  for(const x of X)lantern(x,.75,zf);
  lines(['FOUNDED BY','JOSEPH PULITZER','1912'],1.05,.56,X[1]-.05,-.1,zf+.03,0,300,{color:'#3b2c1d',shade:'#fff5',weight:600});lines(['GRADUATE','SCHOOL OF','JOURNALISM'],1.05,.56,X[2]+.05,-.1,zf+.03,0,300,{color:'#3b2c1d',shade:'#fff5',weight:600});
  // clipped box balls in black planters by the centre door
  for(const s of[-1,1]){box(.56,.5,.56,dkb,cx+s*1.75,S,zf+.5);sphere(.36,leaf,cx+s*1.75,S+.8,zf+.5);solid(cx+s*1.75-.3,cx+s*1.75+.3,zf+.2,zf+.8,S-1,S+1)}
  // the wall behind the columns: channelled stone, round-headed windows with wreaths over them, a pair of windows above each
  box(2*hw,14.6-B,.6,lime,cx,B,zw+.3);const zq=zw+.6;
  far(200,()=>{for(let y=B+.46;y<12.2;y+=.46)box(2*hw,.03,.03,groove,cx,y,zq+.005)});
  for(const x of bays){box(2.3,2.15,.06,glass,x,B+.95,zq+.03);add(arch(1.15),glass,x,B+3.4,zq+.06);box(2.5,.3,.16,lime,x,B+3.1,zq+.05);box(2.7,.2,.34,lime,x,B+.77,zq+.1);
   add(new THREE.TorusGeometry(1.3,.15,6,28,Math.PI),lime,x,B+3.4,zq+.03);box(.34,.5,.24,lime,x,B+4.55,zq+.08);
   far(170,()=>{box(.09,3.6,.1,cream,x,B+.95,zq+.07);box(2.3,.07,.1,cream,x,B+2.05,zq+.07);for(const s of[-1,1])box(.07,2.15,.1,cream,x+s*1.12,B+.95,zq+.07);add(new THREE.TorusGeometry(1.12,.04,5,24,Math.PI),cream,x,B+3.4,zq+.08);
    add(new THREE.TorusGeometry(.3,.075,6,16),lime,x,B+5.55,zq+.04);cyl(.2,.2,.08,lime,x,B+5.55-.04,zq+.04,14,{rx:Math.PI/2});for(const s of[-1,1])box(.34,.1,.08,lime,x+s*.5,B+5.3,zq+.04,{rz:s*.5})});
   for(const s of[-.62,.62]){box(.95,1.75,.06,glass,x+s,B+6.6,zq+.03);far(170,()=>{box(.07,1.75,.1,cream,x+s,B+6.6,zq+.06);box(.95,.06,.1,cream,x+s,B+7.5,zq+.06)})}box(2.5,.14,.22,lime,x,B+6.46,zq+.08);box(2.5,.2,.14,lime,x,B+8.35,zq+.05)}
  cols(X.map(v=>[v,zw+1.3]),.5,9.2,lime,B);for(const x of X)box(1.5,.16,1.5,lime,x,B-.02,zw+1.3);
  const et=entab(cx-7.5,cx+7.5,zw,zw+1.82,B+9.2,.77,lime);
  lines(['JOURNALISM'],3.2,.44,cx,B+9.2+1.54*.77,zw+1.86,0,260);for(const x of X){add(new THREE.TorusGeometry(.2,.05,6,16),lime,x,B+9.2+1.54*.77,zw+1.85);cyl(.12,.12,.05,lime,x,B+9.2+1.54*.77-.025,zw+1.85,12,{rx:Math.PI/2})}
  solid(cx-hw,cx+hw,zw-.2,zf,G-1,B+11)}

 // ---- Pulitzer, north front on College Walk: six engaged columns before the brick wall, on the limestone base
 {const cx=NX,hw=11.76,zw=22.8,zf=22.5,X=range(cx-10.5,cx+10.5,6),bays=range(cx-8.4,cx+8.4,5);
  box(2*hw,14.6-B,.3,brickP,cx,B,zw-.15);box(2*hw,B+6,.42,lime,cx,-6,zw-.21);box(2*hw+.2,.3,.62,lime,cx,B-.3,zw-.27);
  for(const x of bays){box(1.25,2.3,.06,dark,x,-.2,zw-.44);far(120,()=>{for(let i=-2;i<=2;i++)box(.03,2.3,.03,iron,x+i*.25,-.2,zw-.48);for(const y of[.4,1.4])box(1.25,.03,.03,iron,x,y,zw-.48)});
   box(2.1,2.3,.06,glass,x,B+.95,zf-.04);add(arch(1.05),glass,x,B+3.25,zf-.07,{ry:Math.PI});add(new THREE.TorusGeometry(1.2,.16,6,28,Math.PI),lime,x,B+3.25,zf-.03);for(const s of[-1,1])box(.3,2.3,.14,lime,x+s*1.2,B+.95,zf-.05);box(2.7,.2,.3,lime,x,B+.77,zf-.1);box(.32,.5,.22,lime,x,B+4.3,zf-.08);
   far(170,()=>{box(.09,3.3,.1,cream,x,B+.95,zf-.08);box(2.1,.07,.1,cream,x,B+2.2,zf-.08)});
   box(1.5,2.2,.06,glass,x,B+6.3,zf-.04);for(const s of[-1,1])box(.2,2.5,.1,lime,x+s*.85,B+6.15,zf-.04);box(1.9,.2,.18,lime,x,B+6.1,zf-.07);box(2,.22,.22,lime,x,B+8.5,zf-.08);far(170,()=>{box(.07,2.2,.1,cream,x,B+6.3,zf-.07);box(1.5,.06,.1,cream,x,B+7.4,zf-.07)})}
  cols(X.map(v=>[v,zf-.12]),.48,9.2,lime,B,{plain:1});for(const x of X)box(1.4,.16,1.1,lime,x,B-.02,zf-.1);
  entab(cx-11.1,cx+11.1,zf-.5,zw,B+9.2,.77,lime)}
 // string course round the rest of Pulitzer at the level of the two entablatures
 {const sc=(x0,x1,z0,z1)=>{const ax=x1-x0>z1-z0;box(ax?x1-x0:.2,.6,ax?.2:z1-z0,lime,(x0+x1)/2,13.2,(z0+z1)/2);box(ax?x1-x0+.3:.5,.26,ax?.5:z1-z0+.3,lime,(x0+x1)/2,13.8,(z0+z1)/2)};
  sc(-107.8,SX-7.96,38.9,39.05);sc(SX+7.96,-45.1,38.9,39.05);sc(-107.8,NX-11.76,22.65,22.8);sc(NX+11.76,-45.1,22.65,22.8);sc(-45.1,-44.95,22.8,38.9);sc(-107.95,-107.8,22.8,38.9)}

 // ---- Jefferson's pedestal in the middle of the steps (the bronze itself is cast in life.js)
 {const[x,z]=JEFF,gy=-2;box(2,.45,2,gran,x,gy-.4,z);box(1.7,.2,1.7,gran,x,gy+.05,z);box(1.36,.92,1.36,gran,x,gy+.25,z);box(1.5,.1,1.5,gran,x,gy+1.17,z);box(1.66,.2,1.66,gran,x,gy+1.27,z);box(1.5,.13,1.5,gran,x,gy+1.47,z);
  lines(['JEFFERSON'],1.1,.2,x,gy+.95,z+.69,0,330);solid(x-1,x+1,z-1,z+1,G-1,1.6)}

 // ---- terrace edges: shrub beds at both ends of the steps, the long stone seat wall east of them, benches against the wall
 {for(const[x0,x1,sx,sz,r]of[[-67.6,-62.6,-64.9,48.7,1.75],[-88.3,-84.2,-86.2,49.2,1.55]]){box(x1-x0,T-G+1,.35,gran,(x0+x1)/2,G-1,51.45);box(.35,T-G+1,4.9,gran,x1-.17,G-1,49.05);box(.35,T-G+1,4.9,gran,x0+.17,G-1,49.05);box(x1-x0-.6,T-G+.9,4.6,leaf,(x0+x1)/2,G-1,49.05);box(x1-x0+.1,.1,.45,bluestone,(x0+x1)/2,T,51.45);
   sphere(r,leaf,sx,T+r*.72,sz,{s:[1,.92,1]});solid(x0,x1,46.7,51.6,G-1,T+2)}
  for(const[a,b]of[[-62.3,-57.4],[-56.9,-51.4],[-50.9,-44.6]]){box(b-a,T-G+1.45,2.3,gran,(a+b)/2,G-1,47.8);box(b-a+.08,.09,2.38,bluestone,(a+b)/2,T+.45,47.8);solid(a,b,46.65,48.95,G-1,T+.5)}box(17.7,T-G+1,2.2,gran,-53.45,G-1,47.8);
  for(const x of[-61.2,-57.4,-53.9,-49.9])bench(x,39.6,0,{y:T});
  // handrails on the broad steps and at the east steps
  for(const x of[-83.6,-68.1])rail(x,46.7,x,51.5,(T+G)/2-.1,{open:1,h:1.1});
  // ramp rail along the wall
  rail(-68.3,42.35,-62.5,42.35,-.95,{open:1,h:1})}

 // ---- the link between Pulitzer and Furnald (Stabile Student Center): a limestone wall and door on Broadway, a glass roof, a glass front on the terrace
 {const x0=-107.2,x1=-88.6,z0=38.9,z1=47.8,zc=(z0+z1)/2,gy=terrain(-108.5,43.4);
  box(.5,B+8,z1-z0,lime,x0+.25,-8,zc);box(.7,.3,z1-z0,lime,x0+.2,B-.3,zc);box(.6,.5,z1-z0,lime,x0+.22,gy-.1,zc);
  box(.12,2.5,1.5,wood,x0-.04,gy,zc);add(arch(.75),wood,x0-.1,gy+2.5,zc,{ry:-Math.PI/2});add(new THREE.TorusGeometry(.92,.16,6,24,Math.PI),lime,x0-.05,gy+2.5,zc,{ry:Math.PI/2});for(const s of[-1,1])box(.2,2.5,.32,lime,x0-.05,gy,zc+s*.92);box(.22,.42,.3,lime,x0-.08,gy+3.3,zc);box(.3,.16,2.4,step,x0-.2,gy-.05,zc);
  far(150,()=>{for(let y=gy+.6;y<B-.4;y+=.46)box(.03,.03,z1-z0,groove,x0-.005,y,zc)});
  // glass roof on steel, falling to the middle gutter
  const yr=3.3;for(const s of[-1,1])box(x1-x0-.6,.07,(z1-z0)/2,glass,(x0+x1)/2+.3,yr+.3,zc+s*(z1-z0)/4,{rx:s*.07});far(200,()=>{for(let i=0;i<=12;i++)box(.07,.14,z1-z0,steel,x0+.6+i*(x1-x0-.6)/12,yr+.38,zc);box(x1-x0-.6,.18,.12,steel,(x0+x1)/2+.3,yr+.2,zc)});
  // terrace front: one storey of clear glass in a steel frame under a thin flat roof that sails out over the door
  box(.3,yr-T,z1-z0-.6,lit,x1-2.2,T,zc);box(.06,yr-T,z1-z0-.7,gl,x1,T,zc,{noShadow:true});box(.5,yr+.3-G+1,.4,lime,x1-.2,G-1,z0+.2);box(.5,yr+.3-G+1,.4,lime,x1-.2,G-1,z1-.2);box(2.3,.22,z1-z0-.5,steel,x1+.35,yr,zc);
  far(180,()=>{for(const z of range(z0+.4,z1-.4,7))box(.1,yr-T,.07,steel,x1+.02,T,z);for(const y of[T+.03,T+2.4])box(.1,.07,z1-z0-.8,steel,x1+.02,y,zc)});for(const s of[-1,1])box(.05,2.4,.05,steel,x1+.04,T,zc+s*.95);
  addSolid([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],G-2,3.9)}

 // ---- Furnald Hall: a U of brick on a limestone base round a court that opens east, under a copper mansard
 {const U=[[-107.1,47.8],[-88,47.8],[-88,59.5],[-95,59.5],[-95,77.7],[-88,77.7],[-88,89.3],[-107.1,89.3]],eave=24.7,top=29.3;
  const r=fring(U,-9,eave,{kind:1,color:[.235,.08,.062],L:G,H:eave-G,fh:2.82,bay:3.2,base:6.4,seed:23});
  const o1=inset(r,-1.1),q=inset(r,4.2),n=r.length,D=[];
  for(let i=0;i<n;i++){const j=(i+1)%n,a=r[i],b=r[j],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len;
   quad([o1[i][0],eave+.75,o1[i][1]],[o1[j][0],eave+.75,o1[j][1]],[q[j][0],top+.6,q[j][1]],[q[i][0],top+.6,q[i][1]],cop);
   // stepped limestone cornice
   for(const[d,y0,y1]of[[.35,eave-.9,eave-.35],[.7,eave-.35,eave+.1],[1.15,eave+.1,eave+.78]]){const ax=Math.abs(ux)>.5;box(ax?len+2*d:d,y1-y0,ax?d:len+2*d,lime,(a[0]+b[0])/2+uz*d/2,y0,(a[1]+b[1])/2-ux*d/2)}
   // copper dormers
   if(len>11){const nm=Math.max(1,Math.floor((len-9)/4.1));for(let m=0;m<nm;m++){const t=(len-(nm-1)*4.1)/2+m*4.1;D.push([a[0]+ux*t-uz*1.5,eave+1.2,a[1]+uz*t+ux*1.5,Math.atan2(uz,-ux)])}}}
  froof(q,top+.6,{color:[.34,.42,.38]});
  inst(new THREE.BoxGeometry(1.7,2.3,2.4),cop,D.map(e=>[e[0],e[1]+1,e[2],e[3]]));inst(new THREE.BoxGeometry(1.1,1.6,.1).translate(0,0,1.2),plain('#15181a',.12,0,'gl'),D.map(e=>[e[0],e[1]+1,e[2],e[3]]));inst(new THREE.CylinderGeometry(0,1.35,.8,4,1).rotateY(Math.PI/4),cop,D.map(e=>[e[0],e[1]+2.5,e[2],e[3],1,1,1.3]));
  // the one-storey limestone lobby that fills the back of the court, and the door in it
  const zx=-89.2,zd=68.6,S=-1.25;fwall([zx,59.5],[zx,77.7],G-1,4.3,{kind:4,color:[.47,.43,.36],L:S,fh:4.3,bay:3.64,H:6.4});froof([[-95,59.5],[zx,59.5],[zx,77.7],[-95,77.7]],4,{color:[.36,.33,.28]});
  box(.3,.3,18.2,lime,zx+.1,4,68.6);box(.4,.16,18.4,lime,zx+.12,4.3,68.6);box(.25,.9,18.2,lime,zx+.08,G,68.6);
  box(.3,3.9,3,lime,zx+.1,S,zd);box(.5,.22,3.5,lime,zx+.2,S+3.9,zd);box(.6,.14,3.8,lime,zx+.25,S+4.12,zd);box(.12,2.9,1.9,oak,zx+.28,S,zd);for(const s of[-.48,.48])box(.05,1.5,.62,glass,zx+.35,S+.75,zd+s);box(.05,.6,1.7,glass,zx+.35,S+2.45,zd);box(.14,.08,1.9,oak,zx+.3,S+2.35,zd);
  for(const s of[-1,1]){box(.36,3.2,.36,lime,zx+.3,S,zd+s*1.2);box(.44,.14,.44,lime,zx+.3,S+3.2,zd+s*1.2)}
  // stoop: iron rails on the open sides
  rail(-85.55,66.9,-85.55,70.95,S,{h:1});rail(-89,70.95,-85.55,70.95,S,{h:1});rail(-85.55,64.4,-85.55,66.8,(G+S)/2-.05,{h:1.05,open:1});
  addSolid([[-95,59.5],[zx,59.5],[zx,77.7],[-95,77.7]],G-1,4.3)}

 // ---- the court before Furnald: café tables, benches along the lawn hedge, two lamps
 far(220,()=>{const tm=plain('#23282a',.5,.5,'ptable'),ch=plain('#c9cdca',.5,.4,'pchair'),TB=[[-83.2,62.6],[-71.3,58.8],[-71.3,66.8],[-71.3,72.4],[-83.2,77.6],[-71.3,79.3]],C=[];
  inst(new THREE.CylinderGeometry(.46,.46,.03,20),tm,TB.map(p=>[p[0],G+.73,p[1]]));inst(new THREE.CylinderGeometry(.03,.03,.72,8),tm,TB.map(p=>[p[0],G+.36,p[1]]));inst(new THREE.CylinderGeometry(.25,.27,.03,14),tm,TB.map(p=>[p[0],G+.015,p[1]]));
  TB.forEach((p,i)=>{for(let k=0;k<3;k++){const a=i*1.3+k*2.1;C.push([p[0]+Math.cos(a)*.82,G,p[1]+Math.sin(a)*.82,Math.PI/2-a])}});
  const cg=new THREE.BoxGeometry(.42,.03,.42).translate(0,.45,0),bg=new THREE.BoxGeometry(.42,.42,.025).translate(0,.68,.2),lg=new THREE.BoxGeometry(.4,.45,.4).translate(0,.225,0);
  inst(cg,ch,C);inst(bg,ch,C);const legs=[];for(const c of C)for(const[a,b]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]]){const co=Math.cos(c[3]),si=Math.sin(c[3]);legs.push([c[0]+a*co+b*si,G+.225,c[2]-a*si+b*co])}inst(new THREE.CylinderGeometry(.012,.012,.45,5),ch,legs)});
 for(const[x,z]of[[-83.2,62.6],[-71.3,58.8],[-71.3,66.8],[-71.3,72.4],[-83.2,77.6],[-71.3,79.3]])solid(x-.5,x+.5,z-.5,z+.5,G-1,G+.8);
 {const tk=stone(3,'#8a8578',{scale:.9,k:.6});for(const z of[54.8,61,73.5,78.6])bench(-67.4,z,-Math.PI/2,{m:tk})}
 lamps([[-66.6,64.8],[-66.6,69.9]]);
}
