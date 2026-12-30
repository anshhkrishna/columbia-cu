// Uris Hall. The survey includes the round building to the north in this same solid.
// Keep it and the setback roofs, and fit the curtain walls to the outside of the shell.
import {leafMat} from '../mats.js';
import {THREE,add,box,cyl,lathe,bar,rail,solid,slabs as deck,inst,range,M4,lines,LAMPS,globe,far,step,gran,copper,iron,alu,concrete,hedgeM,bluestone,stone,plain,pmat,groundAt} from '../kit.js';

const C=10.1,L=4.3,T=5.74,P=Math.PI,S=[-1,1];
// Coursed cladding, with rain marks under the parapet and set-in sills.
const ash=pmat('urisLime',{params:{color:'#aba598'},body:`
 vec2 uv=vec2(abs(Nw.x)>.5?vWP.z:vWP.x-10.1,vWP.y);
 vec2 p=(uv-vec2(0.,5.74))/vec2(1.445,1.07);
 vec2 fw=max(fwidth(p),vec2(.001)),edge=abs(fract(p+.5)-.5);
 vec2 j=(1.-smoothstep(vec2(.004)-fw*.4,vec2(.004)+fw*.4,edge))*min(vec2(1.),vec2(.026)/fw);
 float r=vn(uv*vec2(8.3,.21))*.6+vn(uv*vec2(2.45,.18))*.4;
 float d=20.56-uv.y,x=abs(uv.x),bay=abs(mod(x-5.6,5.78)-2.89);
 float drip=max(1.-smoothstep(.05,.77+1.9*r,d),.75*step(bay,1.54)*step(7.,x)*(1.-smoothstep(.05,1.4,mod(15.34-uv.y,3.79))));
 drip*=step(-167.3,vWP.z)*step(10.5,uv.y)*step(0.,d);
 gAlb*=alb(1,uv*.34,.36)*(.925+.12*h21(floor(p)))*(.94+.08*vn(uv*.39));
 gAlb*=1.-.27*max(j.x,j.y)-.72*drip*pow(r,1.35);
 gAlb*=mix(vec3(1.),vec3(.9,.92,.93),smoothstep(.45,.8,vn(uv*vec2(.55,.12)+3.)));
 gE=gAlb*uNight*vec3(.10,.081,.057);`});
const reveal=stone(1,'#9f9282',{k:.5,bump:.26,flood:.09}),
 silver=plain('#cdd1cf',.36,.32),blind=plain('#95a19f'),
 base=stone(5,'#716e65',{k:.5,bump:.28}),roof=stone(3,'#454547',{k:.8,bump:.45});
const pane=pmat('urisPane',{params:{color:'#333a3d',roughness:.17},body:`
 vec3 v=normalize(vWP-cameraPosition);float u=abs(Nw.x)>.5?vWP.z:vWP.x;
 float r=h21(floor(abs(Nw.x)>.5?vec2((u+194.16)/1.54,(vWP.y-5.72)/4.13):vec2((u-10.1)/1.445,(vWP.y-18.3)/3.78)));
 float sky=smoothstep(-.09,.57,v.y+.12*vn(vec2(u*.15,vWP.y*.23)));
 float lower=step(-167.15,vWP.z);float trees=vn(vec2(u*.82,vWP.y*.6))+vn(vec2(u*2.,vWP.y*2.))*.4;
 gAlb*=.42+.98*r;gAlb+=sky*vec3(.27,.31,.35)*(.35+.72*r)*(1.-uNight);
 if(lower>.5){
  // Reflected north arm and tree canopy across the lawn
  vec2 q=vWP.xy-vec2(10.,0.)+v.xy*39./max(.18,-v.z);
  float x=abs(q.x),h=q.y;
  float facade=step(x,16.8)*step(h,25.45);
  float cut=step(abs(fract(q.x/3.52)-.5),.23)*step(.28,fract(h/6.2));
  float reflected=mix(.22+.43*trees,.73-.55*cut+.17*cos(q.x*1.78),facade);
  reflected*=.5+.5*smoothstep(4.,9.,h);
  gAlb=vec3(.011,.019,.024)+vec3(.048,.066,.077)*reflected*(1.-uNight);
  if(abs(u-10.1)<2.2)gAlb*=.43;
 }
 if(lower>.5){
  float x=abs(u-10.1);
  r=x<2.2?.87:h21(vec2(sign(u-10.1)*floor(x/3.2),floor((vWP.y-11.2)/3.8)));
 }
 gE=vec3(1.,.77,.48)*uNight*(.03+.48*step(.53,r)*r);
 if(lower>.5&&abs(u-10.1)<2.2){
  vec2 inner=vWP.xy+v.xy*2.6/max(.2,-v.z);
  float light=step(.19,fract(inner.y*.28))*(.46+.3*vn(inner*.7));
  gE*=.27+light;gAlb+=vec3(.019,.012,.006)*light;
 }
 // Filter the narrow ribs and louvres as they shrink below one pixel.
 bool side=abs(Nw.x)>.5;float height=vWP.y;
 vec2 bay=side?vec2((u+194.16)/3.08+.5,(height-5.74)/4.13):vec2((u-10.1)/2.89,(height-18.32)/3.78);
 float rib=bay.x*26.,anti=fwidth(rib);
 vec2 cell=vec2((fract(bay.x)-.5)*9.4,(height-33.44)*2.64);
 vec2 fw=max(fwidth(cell),vec2(.001)),edge=abs(fract(cell+.5)-.5);
 vec2 bars=mix(vec2(.15),1.-smoothstep(vec2(.064)-fw*.5,vec2(.064)+fw*.5,edge),1.-smoothstep(vec2(.45),vec2(1.),fw));
 if(lower<.5){
  if(height>33.43){
   gAlb=mix(vec3(.021,.032,.045),vec3(.7,.74,.74),max(bars.x,bars.y));gE=vec3(0.);gR=.47;
  }else if(fract(bay.y)>.57||side&&bay.y>=3.){
   gAlb=vec3(.117,.105,.098)*(.83+.29*cos(6.283*rib)*(1.-smoothstep(.23,.72,anti)));gR=.57;gE=vec3(0.);
  }
 }`});
const wall=(x,z,a=0)=>{const p=M4(x,z,a);return (w,h,d,m,u,y,v)=>box(w,h,d,m,...p(u,y,v),{ry:a})};
const hash=i=>Math.abs(Math.sin(i*131.73)*43758.54)%1;

// Paired lights, roll shades, fluted spandrels and the tall silver grilles at the crown.
// Each bay of the tower is a shallow prow: two leaves folded out to a central mullion. The side fronts are flat.
function curtain(cx,cz,a,tower){
 const b=wall(cx,cz,a),p=M4(cx,cz,a),n=tower?14:13,w=tower?2.89:3.08,Y=tower?18.32:T,H=tower?40.76:18.36,G=tower?39.62:H,
  fh=tower?3.78:4.13,rows=tower?4:3,W=n*w,fin=tower?.74:.4,q=w-(tower?.43:.5),fold=tower?.36:0,th=Math.atan2(fold,q/2),len=Math.hypot(fold,q/2);
 // leaf(s): a piece lying on the left or right leaf of a bay, d proud of the glass
 const leaf=(u,s,W,h,d,m,y,off)=>box(W,h,d,m,...p(u+s*q/4+Math.sin(s*th)*off,y,.09+fold/2+Math.cos(th)*off),{ry:a+s*th});
 b(W+.55,.28,fin+.13,ash,0,H-.24,fin/2);
 for(let i=0;i<=n;i++)b(tower?.43:.5,H-Y-.22,fin,ash,(i-n/2)*w,Y,fin/2+.04);
 if(tower){
  // open crown: the plant screen shows between the fins above the grilles
  b(W,1.7,.03,blind,0,38.9,.02);far(220,()=>{for(let i=0;i<112;i++)b(.12,1.6,.05,silver,(i-55.5)*W/112,38.95,.05)});
 }else b(W,T-L,.2,base,0,L,.06);
 for(let i=0;i<n;i++){
  const u=(i-(n-1)/2)*w;
  b(.125,G-Y+(tower?.2:-.24),.2,silver,u,Y,.17+fold);
  for(const s of S)b(.075,G-Y-.05,.2,silver,u+s*(q/2-.035),Y,.2);
  for(const s of S){
   leaf(u,s,len,G-Y,.06,pane,Y,0);
   for(let j=0;j<rows;j++){
    const y=Y+j*fh,h=fh*.57,r=hash(i*7.7+j*55+s*7+cx+a);
    if(r>.4&&(tower||j))far(260,()=>leaf(u,s,len-.12,h*(r-.47)*1.85,.02,blind,y+h-h*(r-.47)*1.85,.045));
    for(const t of[0,h*.26,h])if(tower||j||t!==h*.26)leaf(u,s,len,.075,.1,silver,y+t,.05);
   }
   if(tower)leaf(u,s,len,.1,.12,silver,33.36,.05),leaf(u,s,len,.1,.12,silver,G-.05,.05);
  }
  // glazed doors out to the terrace
  if(!tower&&(i===4||i===9))for(const s of S){
   for(const k of S)b(.09,2.3,.12,alu,u+s*(q/4+.03)+k*(q/4-.13),T,.17);
   b(q/2-.2,.24,.12,alu,u+s*(q/4+.03),T,.17);b(.035,.5,.05,iron,u+s*.24,T+.85,.27);
  }
 }
}
function building(){
 for(const s of S){
  const a=s*P/2,x=C+s*24.84;
  curtain(C,s>0?-182.06:-200.22,s>0?0:P,true);
  box(4.6,22.49,19.48,ash,C+s*22.65,18.31,-191.18);
  box(.25,2.52,9.5,ash,x,40.8,-195.51);
  box(.36,.18,19.62,base,x,40.7,-191.18);
  curtain(C+s*34.52,-194.16,a,false);
  const u=C+s*29.17;
  box(10.94,14.15,.56,ash,u,L,-173.5);
  box(11.05,.27,.68,base,u,18.23,-173.5);
  box(11.05,14.1,.52,ash,u,L,-214.65);
  box(.31,14.08,6.7,ash,C+s*24.29,L,-170.4);
 }
}
export default function build(){
 building();entrance();curl();garden();plantRoom();terraces();lion();
}


// South addition. Stone face assembled around open reveals, with the glass set back to the survey wall.
const tread=stone(5,'#b7a091',{scale:.3,k:.5,bump:.3});
const Z=-166.51,A=20.55,green=plain('#6f9a86',.5,.15),shadow=plain('#242524'),dimstone=stone(1,'#5d564b',{k:.5,bump:.26}),riser=stone(5,'#927a6e',{scale:.3,k:.5,bump:.3});
const stair=[
 {x0:-16,x1:36.2,z0:-168,z1:-165.06,y0:T,look:1},
 {x0:-16,x1:36.2,z0:-165.06,z1:-162.36,y0:T,y1:L,steps:9,look:1}
];
function entrance(){
 const b=wall(C,Z);
 const fill=(u,w,lo,hi,m=ash,v=0,d=.79)=>b(w,hi-lo,d,m,u,lo,v-d/2);
 // Lintel, inscription and bronze-green grille running between the small square windows
 fill(0,4.36,9.36,11.36,ash,-.15);
 lines(['U R I S  H A L L'],4.15,.62,C,9.93,Z-.114,0,166,{color:'#645b4e',shade:'#efe2ca'});
 b(4.36,7.94,.09,pane,0,11.36,-.24);
 for(const u of range(-2.16,2.16,11))b(.068,7.85,.21,green,u,11.39,-.091);
 for(const y of[11.42,13.02,13.52,15.05,16.76,17.22,19.05,19.25])b(4.39,.08,.21,copper,0,y,-.094);
 fill(0,4.36,19.3,19.55,base,-.24);
 b(4.36,3.62,.06,pane,0,T,-.48);
 for(const s of S){
  b(.23,.29,.036,silver,s*2.86,T+1.4,.03);
  b(.065,3.61,.08,base,s*2.08,T,-.353);
  b(.12,.22,.077,iron,s*2.29,T+1.18,.045);
 }
 for(const u of range(-2,2,5)){
  b(.112,3.62,.13,silver,u,T,-.404);
  for(const s of S)b(.031,3.62,.08,silver,u+s*.18,T,-.4);
 }
 for(const h of[.08,.84,1.03,2.61,2.77,3.57])b(4.2,h===.08?.16:.072,.14,silver,0,T+h,-.39);
 far(65,()=>{for(const u of[-1,1])for(const s of S){const x=u+s*.1;b(.045,.68,.056,alu,x,T+.68,-.245);for(const y of[.7,1.33])b(.04,.04,.14,alu,x,T+y,-.31)}});
 for(const s of S){
  const pier=(a,e,h=A)=>{const x=s*(a+e)/2;fill(x,e-a,T,T+1.06,base);fill(x,e-a,T+1.06,h)};
  pier(2.18,4.02,19.61);pier(5.24,5.4,19.61);pier(5.4,6.98);
  const u=s*4.63;
  fill(u,1.22,T,9.36,reveal,-.37);
  for(const y of[9.36,12.6,16.37]){
   b(1.24,1.3,.1,green,u,y,-.513);b(1.05,1.15,.07,pane,u,y+.06,-.412);
   fill(u,1.22,y+1.3,y===9.36?12.6:y===12.6?16.37:19.61);
   if(y>10)b(1.84,.102,.104,green,s*3.1,y+.65,.016);
  }
  for(let i=0;i<3;i++){
   const x=s*(8.49+i*5.78);
   pier(Math.abs(x)+1.51,i===2?24.46:Math.abs(x)+4.27);
   fill(x,3.02,10.65,11.54);fill(x,3.02,14.79,15.33);fill(x,3.02,18.58,A);
   for(const y of[11.54,15.33]){
    for(const k of S)b(.49,3.25,.47,reveal,x+k*1.265,y,-.46);
    b(2.04,.52,.47,reveal,x,y,-.46);b(2.04,.58,.47,reveal,x,y+2.67,-.46);
    // Four lights in a second inset
    b(2.04,2.15,.08,green,x,y+.52,-.472);
    for(const j of S)for(const k of S)b(.865,.922,.066,pane,x+j*.475,y+1.6+k*.51-.461,-.433);
    for(const k of S)b(.104,2.18,.27,reveal,x+k*1.064,y+.51,-.336);
    b(2.23,.11,.27,reveal,x,y+.42,-.336);b(2.23,.12,.27,reveal,x,y+2.68,-.336);
   }
   // Tall slit pairs at grade and the deeper end bays
   fill(x,i===2?.55:.67,T,10.65,ash,i===2?-.05:-.32);
   for(const k of S){
    const a=x+k*.91;
    if(i<2){fill(a,1.225,T,9.36,reveal,-.46);b(1.22,1.29,.07,green,a,9.36,-.54);b(1.07,1.17,.05,pane,a,9.42,-.473)}
    else{b(1.27,4.92,.09,dimstone,a,T,-.514);b(1.07,2.63,.1,pane,a,T,-.415);
     for(const j of S)b(.06,2.66,.1,base,a+j*.51,T,-.35);
     for(const h of[0,1,2.56])b(1.07,.082,.11,base,a,T+h,-.35);b(.05,.43,.13,silver,a-k*.32,T+.85,-.316)}
   }
  }
  b(.35,A-18.27,5.4,ash,s*24.285,18.27,-2.75);b(.5,A-18.27,.8,ash,s*5.73,18.27,-.4);
  b(19.12,.1,.86,reveal,s*14.93,A,-.38);
  b(.48,.62,.28,iron,s*15.4,A+.09,-.45);b(.36,.37,.07,blind,s*15.4,A+.23,-.28);
  solid(C+Math.min(24.46*s,2.18*s),C+Math.max(24.46*s,2.18*s),Z-.65,Z,T-.5,A);
 }
 // Broad granite stair with three stainless handrails
 box(52.2,T-L,2.94,step,C,L,-166.53);
 for(let i=0;i<9;i++){
  const h=(T-L)*(9-i)/9,z=-165.06+(i+.5)*2.7/9;
  box(52.2,h-.036,2.7/9,riser,C,L,z);
  box(52.26,.036,.326,tread,C,L+h-.036,z+.013);
 }
 far(160,()=>{for(const x of[C-2.26,C,C+2.26]){
  bar([x,T+.93,-165.19],[x,L+.98,-162.45],.029,alu,8);
  for(const z of[-165.17,-163.84,-162.48])cyl(.024,.024,1.04,alu,x,groundAt(x,z).h-.09,z,8)
 }});
}


// Meadmore, Curl. Sweep four separate faces so that the welded edges stay sharp.
// The second bend rolls out of the first, with straight tangents at both cut ends.
const steel=pmat('urisSteel',{params:{color:'#1b1b1d',roughness:.4,metalness:.1},body:`
 vec3 rr=reflect(normalize(vWP-cameraPosition),Nw);
 float light=smoothstep(-.24,.84,rr.y);
 gE=vec3(.021,.022,.024)*(.16+.84*light)*(.52+.35*uNight);
 gE+=uNight*vec3(.026,.018,.011)*smoothstep(.7,1.,-rr.z);`});
const CX=9.86,CZ=-150.85;
const slab=stone(3,'#cfc9ba',{k:.5,bump:.2});
function curl(){
 const V=(...p)=>new THREE.Vector3(...p),R=[],X=CX,Z=CZ,Y=groundAt(X,Z).h;
 let A=V(-3.12,2.13,1.39),B=V(.58,.54,.60);
 const turn=(p,q,e,f,n=24)=>{
  const curve=new THREE.CubicBezierCurve3(A,V(...p),V(...q),V(...e)),F=V(...f);
  for(let i=R.length?1:0;i<=n;i++){
   const t=i/n,c=curve.getPoint(t),v=curve.getTangent(t),a=B.clone().lerp(F,t*t*(3-2*t));
   a.addScaledVector(v,-v.dot(a)).normalize();
   const b=v.clone().cross(a);
   R.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([j,k])=>c.clone().addScaledVector(a,j*.624).addScaledVector(b,k*.624)));
  }
  A=V(...e);B=F;
 };
 turn([-2.65,1.78,1.25],[-2.18,1.43,1.11],[-1.71,1.08,.97],[.58,.54,.60],2);
 turn([-1.41,.85,.817],[-1.35,.74,.27],[-1.62,.74,-.34],[.94,.23,-.34]);
 turn([-1.9,.74,-.94],[-1.54,1.07,-1.44],[-1.33,1.7,-1.46],[.92,-.32,-.23]);
 turn([-1.12,2.33,-1.48],[-.75,2.83,-1.04],[-.39,2.83,-.36],[.91,.16,-.35]);
 turn([-.03,2.83,.32],[.03,2.26,.7],[ .17,1.72,.61],[.97,.23,.12]);
 turn([.31,1.18,.52],[.98,.65,.16],[1.56,.65,.26],[0,1,0]);
 turn([2.14,.65,.36],[2.4,1,.6],[3.3,1.6,1.1],[-.51,.84,-.2]);
 const pos=[],ix=[],h=R.map(r=>Math.min(...r.map(p=>p.y))),low=Math.min(...h.slice(0,50)),right=Math.min(...h.slice(50));
 for(let i=0;i<R.length;i++)for(const v of R[i])v.y-=THREE.MathUtils.lerp(low,right,THREE.MathUtils.smoothstep(i,48,96));
 const strip=(r,j)=>pos.push(...r[j].toArray(),...r[(j+1)%4].toArray());
 for(let j=0;j<4;j++)for(let i=0;i<R.length;i++){
  const k=pos.length/3;strip(R[i],j);
  if(i)ix.push(k-2,k-1,k,k,k-1,k+1);
 }
 for(const r of[R[0].slice().reverse(),R.at(-1)]){
  const k=pos.length/3;strip(r,0);strip(r,2);ix.push(k,k+1,k+2,k,k+2,k+3);
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
 box(4.9,.145,3.4,slab,9.95,Y,-150.8);add(g,steel,X,Y+.144,Z);
 solid(X-2.5,X+2.6,Z-1.4,Z+1.4,Y,Y+2.9);
}



// Brick crosswalks and the two paved gardens, traced on the 2024 aerial.
const beds=[-11.1,30.45],bed=(x,w=3,h=5.5)=>[[-w+1,-h],[w-1,-h],[w,1-h],[w,h-1],[w-1,h],[1-w,h],[-w,h-1],[-w,1-h]].map(([u,v])=>[x+u,v-149.85]);
export function paint(g,{R,poly,Gs,Br,Gn,Cn}){
 R(Br,-44,-224,53,-130);
 R(Gs,-44,-156.1,-34.7,-141.4);R(Gs,-44,-137.6,-34.7,-130);
 R(Gs,-28.9,-158,-17.5,-141.1);R(Gs,36.65,-158,47.8,-141.1);
 R(Gs,-29,-136.8,-8.54,-130);R(Gs,27.5,-136.8,47.4,-130);
 // the lawn against the back of Low, with a paved strip along its wall
 R(Gs,-8.5,-135.7,27.5,-131.2);R(Gn,-8.5,-131.2,27.5,-130);
 R(Gs,-21.5,-138.5,-8.5,-136.8);R(Gs,27.5,-138.5,40.5,-136.8);
 R(Gn,-17.5,-158,36.65,-141.1);R(Gs,-3.75,-158,23.75,-141.1);
 for(const x of beds){poly(bed(x));g.fillStyle=Gs;g.fill()}
 R(Gn,-16,-168,36.2,-162.36);
 for(const [a,e] of[[-30.1,-14.2],[34.4,49.8]]){
  for(let z=-167.9;z>-221.4;z-=2.9)R(Gn,a,z-.47,e,z);
  for(let x=a;x<e;x+=4.96)R(Gn,x,-221.6,x+.48,-167.9);
 }
 R(Cn,-44,-224,-33.5,-196.5);R(Gn,49.8,-188.5,52.35,-167.8);
}
const leaves=new THREE.TextureLoader().load('a/leaf0.webp');leaves.colorSpace=THREE.SRGBColorSpace;
const leaf=leafMat(leaves,'hedge');
const yew=stone(7,'#344620',{scale:1.4,k:1,bump:1.2}),wine=stone(7,'#603437',{k:1,bump:1.2}),
 clay=stone(3,'#ddcbb1',{k:.32,bump:.2}),mulch=stone(7,'#382820',{k:1,bump:.98});
// Campus lamp with the ribbed acorn lantern that stands here in the photographs
function acorns(list){
 for(const [x,z] of list){
  const y=groundAt(x,z).h,V=[];
  lathe([[.001,0],[.24,0],[.24,.12],[.18,.2],[.16,.52],[.1,.64],[.08,.8],[.064,2],[.052,3.2],[.1,3.25],[.06,3.32],[.12,3.42],[.17,3.5],[.17,3.55],[.001,3.55]],iron,x,y,z,18);
  far(120,()=>{for(let i=0;i<10;i++){const a=i*P/5;bar([x+.158*Math.cos(a),y+.22,z+.158*Math.sin(a)],[x+.068*Math.cos(a),y+1.6,z+.068*Math.sin(a)],.011,iron,5)}});
  const g=new THREE.LatheGeometry([[.001,0],[.13,0],[.2,.13],[.215,.24],[.19,.36],[.13,.45],[.1,.48],[.001,.48]].map(p=>new THREE.Vector2(...p)),48),q=g.attributes.position;
  for(let i=0;i<q.count;i++){const a=Math.atan2(q.getZ(i),q.getX(i)),k=1+.035*Math.cos(a*16);q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*k)}
  g.computeVertexNormals();add(g,globe,x,y+3.55,z);
  lathe([[.115,0],[.12,.03],[.07,.09],[.03,.12],[.035,.17],[.012,.24],[.001,.27]],iron,x,y+4.01,z,14);
  solid(x-.2,x+.2,z-.2,z+.2,y-1,y+4);LAMPS.push([x,z,y,3.8]);
 }
}
// Irregular clipped shrubs with sprays of leaves breaking up the silhouette.
function garden(){
 const bush=new THREE.IcosahedronGeometry(1,1),p=bush.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.13*Math.sin(x*21+y*14+z*16);p.setXYZ(i,x*r,y*r,z*r)}
 const D=[],G=[],M=[],sprays=[],grasses=[];
 const plant=(list,x,y,z,w,h,d,n=39)=>{
  list.push([x,y,z,x*z,w,h,d]);
  for(let i=0;i<n;i++){
   const a=2.4*i+x+z,t=1-1.31*i/n,q=Math.sqrt(1-t*t)*(.98+.16*hash(a));
   sprays.push([x+w*q*Math.cos(a),y+h*t*1.11,z+d*q*Math.sin(a),a,list===D?0x354822:list===G?0x586627:0x5d3036]);
  }
 };
 // Six cream planters of evergreens and dark trailing foliage
 for(const s of S)for(const u of[4.63,8.49,14.27]){
  const x=C+s*u,z=-166.14;
  lathe([[0,0],[.29,0],[.42,.64],[.47,.69],[.47,.76],[.4,.76],[.4,.69],[0,.69]],clay,x,T,z,16);
  for(let j=0;j<9;j++)M.push([x+.36*Math.cos(j*.698),T+.79,z+.36*Math.sin(j*.698),j,.18,.13,.18]);
  plant(D,x,T+1.34,z,.49,.76,.44,98);plant(D,x,T+1.97,z,.35,.62,.34,75);plant(D,x,T+2.35,z,.21,.39,.22,40);
  solid(x-.4,x+.4,z-.38,z+.38,T,T+2.6);
 }
 for(const s of S){
  const x=10+s*13.35;
  for(let i=0;i<18;i++)plant(D,x+.05*Math.sin(i*5),L+.27,-157.5+i*.94,.5+.06*hash(i),.36+.09*hash(i+9),.5,70);
  solid(x-.34,x+.34,-158,-141.1,L,L+.5);
  // Pale stone benches along both sides of each court
  for(const u of[x+s*.82,x+s*13.4])for(const z of[-152.96,-145.92]){
   box(.73,.14,2.62,step,u,L+.34,z);
   for(const q of S)box(.52,.34,.26,gran,u,L,z+q*.91);
   solid(u-.34,u+.34,z-1.3,z+1.3,L,L+.48);
  }
 }
 acorns([[-3.18,-156.88],[23.22,-156.88]]);
 for(const x of beds){
  const r=bed(x);
  r.forEach(([a,b],i)=>{
   const [e,f]=r[(i+1)%r.length],len=Math.hypot(e-a,f-b),o={ry:Math.atan2(b-f,e-a)};
   box(len+.12,.29,.26,base,(a+e)/2,L,(b+f)/2,o);box(len+.13,.085,.36,bluestone,(a+e)/2,L+.29,(b+f)/2,o);
  });
  add(new THREE.ShapeGeometry(new THREE.Shape(r.map(([u,v])=>new THREE.Vector2(u,-v)))),mulch,0,L+.22,0,{rx:-P/2});
  for(let i=0;i<6;i++)for(let j=0;j<11;j++){
   if((j===0||j===10)&&(i===0||i===5))continue;
   const h=hash(j+41*i+x),k=hash(j*7+13*i+x),u=x-2.44+i*.98,v=-154.8+j*.986;
   plant(k<.07?M:D,u+.3*Math.sin(i*21+j),L+.42,v+.26*Math.cos(i*5+j),.56+.2*k,.24+h*.42,.6+.16*h,76);
  }
  solid(x-2.91,x+2.91,-154.54,-145.16,L,L+.82);solid(x-2.05,x+2.05,-155.32,-144.38,L,L+.82);
 }
 // Liriope edging around the plinth
 for(const s of S)for(let i=0;i<58;i++){
  const x=9.95+s*(i<37?2.72-i*.151:2.72),z=-150.8+(i<37?s*1.9:1.75-(i-37)*.175);
  D.push([x,L+.06,z,i,.2,.1,.2]);
  for(let j=0;j<6;j++)grasses.push([x+.2*Math.sin(i*3+j*2),L,z+.2*Math.cos(i*5+j*3),j*1.1+i,.8+.5*hash(i*j),.8+hash(x*j)*.5,.8+.5*hash(i+j)]);
 }
 far(160,()=>{inst(bush,yew,D);inst(bush,hedgeM,G);inst(bush,wine,M)});
 far(68,()=>{
  const o=inst(new THREE.PlaneGeometry(.32,.32),leaf,sprays),m=new THREE.Matrix4(),c=new THREE.Color();
  sprays.forEach(([x,y,z,a,tint],i)=>{
   m.makeRotationFromEuler(new THREE.Euler(hash(i+1)*3,a,hash(z)*3));m.setPosition(x,y,z);o.setMatrixAt(i,m);
   o.setColorAt(i,c.set(tint).offsetHSL(.02*hash(x),0,hash(y)*.058-.014));
  });o.castShadow=false;
  // strappy leaves that arch over, two-sided
  const grass=new THREE.BufferGeometry(),verts=[],ix=[];
  for(let i=0;i<9;i++){
   const a=i*2.4,R=.16+.12*hash(i+3),H=.2+.12*hash(i+1),ca=Math.cos(a),sa=Math.sin(a),k=verts.length/3;
   for(let t=0;t<=3;t++){const q=t/3,o=R*q,y=H*(1.9*q-1.05*q*q),w=.011*(1-q*.85);verts.push(o*ca-w*sa,y,o*sa+w*ca,o*ca+w*sa,y,o*sa-w*ca)}
   for(let t=0;t<3;t++){const b=k+t*2;ix.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+1,b,b+2,b+3,b+1)}
  }
  grass.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));grass.setIndex(ix);
  grass.setAttribute('normal',new THREE.Float32BufferAttribute(verts.map((_,i)=>i%3===1?1:0),3));inst(grass,yew,grasses);
  // Overlapping wire hoops at the brick edge of the lawn
  const hoop=new THREE.CurvePath();hoop.add(new THREE.LineCurve3(new THREE.Vector3(-.14,0,0),new THREE.Vector3(-.14,.21,0)));
  const points=range(P,0,9).map(t=>new THREE.Vector3(.14*Math.cos(t),.21+.14*Math.sin(t),0));
  hoop.add(new THREE.CatmullRomCurve3(points));hoop.add(new THREE.LineCurve3(points.at(-1),new THREE.Vector3(.14,0,0)));
  inst(new THREE.TubeGeometry(hoop,12,.011,4),iron,range(-2.87,22.87,114).map(x=>[x,L,-157.94]));
 });
}


// Gravel wings, dark membrane on the extension and six rooftop cooling fans.
function plantRoom(){
 const z=-195.86;
 // One dark membrane behind the parapet of the south addition, with a low curved rail over the entrance
 box(48.5,.09,14.05,roof,C,18.31,-174.4);
 const arc=range(-1,1,13).map(t=>[C-.85+t*2.75,-169.35-.95*Math.sqrt(1-t*t)]),track=[[2.55,-168.4],[2.55,-169.35],...arc,[15.9,-169.35],[15.9,-168.4]];
 for(let i=1;i<track.length;i++){const [a,b]=track[i-1],[c,d]=track[i];for(const y of[18.9,19.45])bar([a,y,b],[c,y,d],.026,alu,6);cyl(.026,.026,1.1,alu,c,18.38,d,6)}
 box(68.6,.08,13.64,concrete,C,18.31,-207.65);
 // Dark roof with a white kerb behind the tower; the lower link beyond it is planted
 box(41.9,.05,10.6,roof,9.8,18.39,-208.7);
 for(const [w,d,x,v]of[[42.3,.22,9.8,-214.05],[.22,10.9,-11.25,-208.7],[.22,10.9,30.85,-208.7]])box(w,.2,d,reveal,x,18.39,v);
 for(const [x,v]of[[-1.6,-207.4],[-5.1,-205.6],[36,-204.1],[37.1,-194.9],[40.1,-191.6],[37.2,-183.7],[33.6,-178.9],[-23.4,-193.6],[-19.6,-196.8]]){box(.72,.42,.72,base,x,18.38,v);box(.84,.08,.84,silver,x,18.8,v)}
 box(3.1,.35,2.2,shadow,-20.8,18.38,-189.4);box(1.1,1.2,2.2,silver,-17,18.38,-189.6);
 box(3.05,1.9,7.1,blind,32.25,40.9,-195.1);far(200,()=>{for(let i=0;i<9;i++)box(3.1,.04,.06,silver,32.25,42.8,-198.2+i*.78)});
 box(49.45,.11,9.7,roof,C,40.8,-186.14);
 box(49.6,.12,9.56,roof,C,43.32,z+.43);
 box(6.25,2.91,8.03,base,C,43.44,z-.33);
 box(6.38,.14,8.11,roof,C,46.35,z-.33);
 for(const s of S){
  const x=C+s*29.7,u=s<0?-8.745:28.205;
  box(9.48,.09,27.68,concrete,x,18.31,-187.02);
  box(.22,.37,40.74,base,C+s*34.38,18.34,-194);
  box(10.76,.23,.25,base,C+s*29.1,18.4,-214.38);
  box(4.82,2.6,7.02,ash,u,18.4,-177);box(4.94,.17,7.12,base,u,21,-177);
  box(4.38,.06,6.67,roof,u,21.17,-177);box(.9,.36,.98,silver,u,21.23,-177);
  // Oval exhaust stacks and the roof screen along the taller setback
  const a=C+s*22.48;
  for(const [r,h,y,m]of[[1.2,2.92,43.44,silver],[1.32,.18,46.36,concrete],[1,.04,46.54,shadow]])
   cyl(r,r,h,m,a,y,-199.03,24,{s:[1.54,1,1]});
  far(400,()=>{for(let i=0;i<30;i++){const t=i*P/15;box(.13,2.9,.13,alu,a+Math.cos(t)*1.85,43.44,-199.03+Math.sin(t)*1.2,{ry:-t})}});
  box(.28,2.8,11.64,silver,C+s*20.23,43.4,-194.46);
  box(40.8,.28,.24,base,C,46.03,s<0?-200.35:-188.72);
  box(40.8,.24,.24,base,C,43.24,s<0?-200.36:-188.74);
 }
 for(const v of[-200.29,-189.28]){
  box(40.65,.21,.23,base,C,43.35,v);
  for(const x of range(-10,30.2,39))box(.19,2.71,.59,silver,x,43.4,v);
  for(let i=0;i<10;i++){
   const a=C-20.1+i*4.02;
   bar([a,43.43,v],[a+4.02,45.96,v],.085,base);
   bar([a,46.09,v],[a+4.02,46.09,v],.1,base);
  }
 }
 // The south rack projects over the lower deck
 box(40.72,.28,2.7,roof,C,43.11,-189.83);
 for(const x of range(-9.95,30.15,7))box(.23,2.24,.24,base,x,40.9,-189.18);
 for(const x of[-6.44,-.3,3.37,16.82,20.49,26.63]){
  const a=Math.abs(x-C)>15?4.65:3.62;
  box(a,2.25,6.57,base,x,43.44,z+.89);box(a-.13,.17,6.42,blind,x,45.69,z+.89);
  cyl(1.64,1.74,.28,silver,x,45.86,z+.97,24);cyl(1.51,1.51,.05,shadow,x,46.14,z+.97,24);
  far(220,()=>{for(let i=0;i<5;i++){
   const t=i*P*.4;box(1.27,.105,.45,concrete,x+Math.cos(t)*.8,46.19,z+.97-Math.sin(t)*.8,{ry:t+.18,rx:.16})
  }cyl(.33,.39,.21,silver,x,46.17,z+.97,14)});
 }
 // Pyramid skylight, a ribbed one beside it, and a packaged air handler
 {const x=9.25,v=-177.4,y=18.4,h=1.05,k=1.62;box(3.4,.3,3.4,base,x,y-.05,v);
  add(new THREE.ConeGeometry(k*1.414,h,4,1).rotateY(P/4),pane,x,y+.25+h/2,v);
  for(const s of S)for(const t of S)bar([x+s*k,y+.27,v+t*k],[x,y+.29+h,v],.05,silver,6);
  for(const [e,f]of[[1,0],[-1,0],[0,1],[0,-1]])bar([x+e*k,y+.27,v+f*k],[x,y+.29+h,v],.035,silver,6)}
 {const x=16.3,v=-176.3,d=4.04;box(3.25,.46,d,base,x,18.4,v);box(3.07,.08,d-.14,blind,x,18.86,v);
  for(let i=0;i<9;i++)box(3.14,.08,.065,silver,x,18.94,v+(i-4)*(d-.12)/8);for(const s of S)box(.1,.12,d,silver,x+s*1.52,18.9,v)}
 box(1.9,1.35,2.3,blind,20.6,18.55,-179.1);box(1.94,.1,2.34,silver,20.6,19.9,-179.1);cyl(.36,.36,.07,shadow,20.3,20,-178.5,16);cyl(.36,.36,.07,shadow,20.9,20,-179.4,16);
 box(1.2,.75,1.2,silver,20.8,18.4,-175.6);
}


// Register after the other parts have loaded. Keep the campus surface unchanged
// around the small stairwell west of the building, including any other local cuts.
// the survey's plain block against the west terrace wall
export const drop=[[-31.7,-185.7]];
export const places=[["Scholars' Lion",-39.4,-160,6,'Greg Wyatt, bronze, 2004. A gift for the 250th anniversary.']];
const stairwell=[[-216.6,-204.1,1.74,1.74,0],[-204.1,-201.5,1.74,3.1,8],[-201.5,-199.6,3.1,3.1,0],[-199.6,-197.4,3.1,L,7]];
let well=false;
export const slabs=surfaces();
function* surfaces(){
 yield* stair;
 for(const [x0,x1,lo,hi,e,f] of[[-30.1,-14.25,-30.1,-24.05,-24.05,-14.95],[34.45,49.8,44.5,49.8,35.05,44.5]]){
  yield {x0,x1,z0:-173.8,z1:-168,y0:T};
  yield {x0:lo,x1:hi,z0:-221.7,z1:-173.8,y0:T};
  yield {x0:e,x1:f,z0:-221.7,z1:-214.5,y0:T};
 }
 yield {x0:49.8,x1:52.35,z0:-188.5,z1:-170.5,y0:L,y1:T};
 yield {x0:49.8,x1:52.35,z0:-170.5,z1:-168,y0:T};
 const i=deck.findIndex(s=>s.x0< -43.35&&s.x1> -40.25&&s.z0< -216.6&&s.z1> -197.4&&s.y0===L&&s.y1===L);
 if(i<0)return;
 const s=deck[i];
 deck.splice(i,1,{...s,z1:-216.6},{...s,z0:-197.4},{...s,x1:-43.35,z0:-216.6,z1:-197.4},{...s,x0:-40.25,z0:-216.6,z1:-197.4});
 well=true;
 for(const [z0,z1,y0,y1,steps] of stairwell)yield {x0:-43.35,x1:-40.25,z0,z1,y0,y1,steps};
}

function terraces(){
 // Low stone walls with a heavy cap carried on short square blocks
 function parapet(x,z,a,n){
  const b=wall(x,z,a);
  b(n,1.9,.37,ash,0,L,0);b(n,.26,.41,base,0,L,0);
  for(const u of range(.23-n/2,n/2-.23,Math.ceil(n/1.6)+1))b(.39,.39,.38,base,u,L+1.9,0);
  b(n+.02,.18,.5,bluestone,0,L+2.29,0);
  const u=a?.19:n/2,v=a?n/2:.19;solid(x-u,x+u,z-v,z+v,L,L+2.47);
 }
 function hand(x,z0,z1,y0,y1){
  const n=Math.ceil((z1-z0)/1.7);
  for(const y of[.49,1])bar([x,y0+y,z0],[x,y1+y,z1],.028,alu,8);
  for(let j=0;j<=n;j++)cyl(.026,.026,1.12,alu,x,y0+(y1-y0)*j/n-.1,z0+(z1-z0)*j/n,8);
 }
 parapet(-23.07,-167.87,0,14.13);parapet(44.14,-167.87,0,16.05);
 parapet(-29.95,-194.85,P/2,53.7);parapet(49.59,-196.3,P/2,50.8);
 parapet(-22.5,-221.55,0,15);parapet(42.4,-221.55,0,14.6);
 // The tall stone enclosure against the west wall
 box(3.1,3.3,14.2,ash,-31.75,L,-186.7);box(3.14,.42,14.24,base,-31.75,L,-186.7);box(3.3,.16,14.4,bluestone,-31.75,L+3.3,-186.7);
 solid(-33.3,-30.2,-193.8,-179.6,L,L+3.5);
 cafe();
 for(const x of[49.95,52.2])hand(x,-188.5,-170.5,L,T);
 hand(52.2,-170.5,-168,T,T);
 solid(52.15,52.29,-188.5,-168,L,T+1);
 // Pairs of tubular rails along the bicycle racks
 far(115,()=>{
  for(const [x,z,n] of[[-30.91,-174.75,6],[47.05,-167.05,5]]){
   const a=x<0?P/2:0,p=M4(x,z,a);
   for(const v of[-.25,.25])box(n*.7,.056,.05,iron,...p(0,L,v),{ry:a});
   for(const u of range(-.35*(n-1),.35*(n-1),n)){
    for(const s of S)bar(p(u,L,s*.305),p(u,L+.49,s*.305),.026,iron,7);
    const arc=new THREE.TorusGeometry(.305,.026,6,12,P);
    add(arc,iron,...p(u,L+.49,0),{ry:a+P/2});
   }
   const u=a?.33:n*.35,v=a?n*.35:.33;solid(x-u,x+u,z-v,z+v,L,L+.8);
  }
 });
 if(well){
  for(const x of[-43.47,-40.13])rail(x,-216.76,x,-197.34,L);
  rail(-43.47,-216.76,-40.13,-216.76,L);
  for(const x of[-43.15,-40.45])for(const [a,b,y,Y] of stairwell.slice(1))hand(x,a,b,y,Y);
 }
}




// Wire tables and chairs on both terraces, set out as in the 2024 aerial.
function cafe(){
 const T1=[[45.8,-193.7],[48,-194.6],[48,-190],[45.8,-187.6],[48,-186.6],[45.8,-181.6],[48,-180.6],[47.9,-177.3],[45.8,-175.6],[48.2,-173.1],[40.8,-171.9],[38.2,-169.6],[41.6,-169.3],[45.5,-169.3],[48,-169.4],
  [-28.6,-176.7],[-28.6,-171.5],[-26.4,-169.4],[-24,-170.9],[-21.4,-169.4],[-18.7,-171.6]];
 far(130,()=>{
  T1.forEach(([x,z],i)=>{
   cyl(.4,.4,.03,iron,x,T+.71,z,16);cyl(.03,.03,.7,iron,x,T,z,7);cyl(.22,.25,.03,iron,x,T,z,12);
   for(let k=0;k<3;k++){
    const a=i*1.3+k*2.1,p=M4(x,z,a),c=(w,h,d,u,y,v,o={})=>box(w,h,d,chair,...p(u,T+y,v),{ry:a,...o});
    c(.42,.025,.4,0,.44,.68);c(.4,.3,.025,0,.55,.89);
    for(const s of S){c(.025,.44,.025,s*.19,0,.5);c(.025,.86,.025,s*.19,0,.88)}
   }
   solid(x-.38,x+.38,z-.38,z+.38,T,T+.74);
  });
 });
}
const chair=plain('#33475c',.5,.2);


// Greg Wyatt, Scholars' Lion: a striding lion "over nine feet long and six feet high", facing east with its mouth open.
// Modelled as blended rounds measured from photographs, then skinned. Its pedestal is pink-brown granite with cut corners,
// a round-edged cap and a rounded foot.
const plinth=stone(5,'#8a7263',{scale:.12,k:.6,bump:.15,rough:.7});
const bronzes=stone(3,'#55584a',{k:.7,bump:.4,rough:.6,metal:.2,scale:1.4}),tablet=stone(3,'#34332a',{k:.6,bump:.3,rough:.5,metal:.3}),hide=stone(3,'#ffffff',{k:.6,bump:.8,rough:.62,metal:.15,scale:2.2});hide.vertexColors=true;
function lion(){
 const X=-39.4,Z=-160,Y=groundAt(X,Z).h,H=1.15,K=1.14;
 // one course of the pedestal: the cut-corner outline grown by e, from y to y+h, with a rounded edge b
 const course=(e,y,h,b,m=plinth,A=1.62,B=.76,c=.44)=>{
  const a=A+e,d=B+e,k=c+e*.4,r=[[a-k,-d],[a,k-d],[a,d-k],[a-k,d],[k-a,d],[-a,d-k],[-a,k-d],[k-a,-d]];
  const g=new THREE.ExtrudeGeometry(new THREE.Shape(r.map(p=>new THREE.Vector2(...p))),{depth:h-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:6});
  add(g,m,X,y+b,Z,{rx:-P/2});
 };
 course(.1,Y,.13,.06);course(0,Y+.12,H-.3,0);course(.045,Y+H-.21,.05,.02);course(.14,Y+H-.17,.17,.08);
 course(-.1,Y+H-.01,.05,.01,bronzes);course(-.15,Y+H+.03,.1,.02,bronzes);
 // a bronze tablet on the north side; its wording is not legible in the photographs, so it is left plain
 box(.62,.4,.03,bronzes,X,Y+.44,Z-.775);box(.56,.34,.02,tablet,X,Y+.47,Z-.79);
 solid(X-1.62,X+1.62,Z-.8,Z+.8,Y,Y+3);
 // [x,y,z,r, x2,y2,z2,r2]: x forward, y up, z to the side
 const body=[[.2,.9,0,.33,-.6,.98,0,.255],[-.6,.98,0,.25,-.78,.88,0,.27],
  [.27,.72,.17,.19,.35,.34,.18,.112],[.35,.34,.18,.105,.42,.1,.18,.08],[.42,.07,.18,.1,.56,.05,.18,.085],
  [.2,.7,-.17,.18,.17,.36,-.18,.11],[.17,.36,-.18,.1,.17,.1,-.18,.078],[.17,.07,-.18,.095,.31,.05,-.18,.085],
  [-.73,.76,.15,.21,-.63,.45,.17,.13],[-.63,.45,.17,.12,-.74,.3,.17,.08],[-.74,.3,.17,.078,-.67,.08,.17,.075],[-.67,.06,.17,.09,-.52,.05,.17,.08],
  [-.82,.74,-.15,.2,-.86,.5,-.17,.13],[-.86,.5,-.17,.115,-1.02,.33,-.17,.078],[-1.02,.33,-.17,.075,-.95,.08,-.17,.075],[-.95,.06,-.17,.088,-.8,.05,-.17,.08],
  [-.84,1.1,0,.07,-1.0,1.16,0,.052],[-1.0,1.16,0,.052,-1.14,1.07,0,.046],[-1.14,1.07,0,.046,-1.2,.88,0,.042],[-1.2,.88,0,.042,-1.14,.64,0,.042],[-1.14,.64,0,.045,-1.03,.46,-.04,.062]],
 face=[[.7,1.5,0,.24,.87,1.45,0,.2],[.86,1.4,.07,.125,1.1,1.3,.07,.088],[.86,1.4,-.07,.125,1.1,1.3,-.07,.088],[.92,1.5,0,.085,1.16,1.385,0,.05],
  [1.17,1.385,.035,.038,1.205,1.36,.022,.028],[1.17,1.385,-.035,.038,1.205,1.36,-.022,.028],
  [.9,1.585,.18,.055,1.0,1.565,.07,.05],[.9,1.585,-.18,.055,1.0,1.565,-.07,.05],[.78,1.34,.17,.12,.95,1.31,.14,.07],[.78,1.34,-.17,.12,.95,1.31,-.14,.07],
  [.74,1.14,.05,.13,1.07,1.07,.04,.058],[.74,1.14,-.05,.13,1.07,1.07,-.04,.058],[.62,1.62,.27,.1,.58,1.7,.31,.075],[.62,1.62,-.27,.1,.58,1.7,-.31,.075]],
 mane=[[.52,1.36,0,.42,.3,1.3,0,.4],[.5,1.02,0,.38,.36,.82,0,.3],[.74,.94,0,.19,.62,.72,0,.15],[.35,1.36,0,.3,-.05,1.14,0,.19],[1.02,1.02,0,.04,.92,.88,0,.09],[.94,1.0,.1,.05,.84,.84,.12,.1],[.94,1.0,-.1,.05,.84,.84,-.12,.1],
  ...range(0,2*P*11/12,12).map(t=>[.7,1.35+.33*Math.sin(t),.31*Math.cos(t),.13,.42,1.33+.36*Math.sin(t),.33*Math.cos(t),.165])];
 const cone=(x,y,z,c)=>{const dx=c[4]-c[0],dy=c[5]-c[1],dz=c[6]-c[2],t=Math.max(0,Math.min(1,((x-c[0])*dx+(y-c[1])*dy+(z-c[2])*dz)/(dx*dx+dy*dy+dz*dz)));return Math.hypot(x-c[0]-dx*t,y-c[1]-dy*t,z-c[2]-dz*t)-c[3]-(c[7]-c[3])*t};
 const mix=(L,x,y,z,k)=>{let d=9;for(const c of L){const e=cone(x,y,z,c),h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k/4}return d};
 const toes=(x,y,z)=>y<.13&&Math.abs(z)>.05?.01*Math.cos((Math.abs(z)-.175)*75)*Math.min(1,(.13-y)*14):0;
 const sdf=(x,y,z)=>{
  const a=mix(body,x,y,z,.09)+toes(x,y,z)+.006*Math.sin(19*x+3*Math.sin(11*y+4*z))*Math.sin(17*y+5*z)+.007*Math.sin(x*42+y*9)*Math.max(0,1-Math.abs(x+.15)*3),q0=Math.abs(z),mouth=cone(x,y,z*.62,[1.3,1.165,0,.085,.96,1.195,0,.045]),socket=Math.hypot(x-1.03,y-1.49,q0-.13)-.055,
   f=Math.min(Math.max(mix(face,x,y,z,.032),-mouth,-socket,.014-Math.hypot(x-1.232,y-1.355,q0-.03)),Math.hypot(x-.985,y-1.487,q0-.126)-.038);
  let m=mix(mane,x,y,z*.98,.1);
  // locks: ridges that sweep back and down from the face, broken up along their length
  if(Math.abs(m)<.15){const fade=Math.min(1,Math.max(0,f*8+.1)),az=Math.sqrt(z*z+.006),r=Math.hypot(y-1.36,az),q=Math.atan2(y-1.36,az),w=x*6;
   m+=fade*(.034*Math.sin(15*q+w+2.4*Math.sin(7*r+x*5))+.022*Math.sin(26*r-5*q+w+3*Math.sin(4*q+x*9))+.014*Math.sin(37*q-11*r+x*17))}
  const h=Math.max(.07-Math.abs(a-m),0)/.07,d=Math.min(a,m)-h*h*.07/4;return Math.min(d,f)};
 // naive surface nets: one vertex in every cell the surface crosses
 const e=.022,o=[-1.32,-.05,-.57],N=[121,95,53],at=(i,j,k)=>(k*N[1]+j)*N[0]+i,F=new Float32Array(N[0]*N[1]*N[2]),V=new Map(),pos=[],ix=[];
 // measure blocks of five first, and fill in only those the surface can reach
 for(let k=0;k<N[2];k+=5)for(let j=0;j<N[1];j+=5)for(let i=0;i<N[0];i+=5){
  const d=sdf(o[0]+(i+2)*e,o[1]+(j+2)*e,o[2]+(k+2)*e),near=Math.abs(d)<e*4+.1;
  for(let c=k;c<Math.min(k+5,N[2]);c++)for(let b=j;b<Math.min(j+5,N[1]);b++)for(let a=i;a<Math.min(i+5,N[0]);a++)F[at(a,b,c)]=near?sdf(o[0]+a*e,o[1]+b*e,o[2]+c*e):d;
 }
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<N[0]-1;i++){
  let n=0,x=0,y=0,z=0;
  for(let q=0;q<8;q++)for(const ax of[1,2,4])if(!(q&ax)){
   const g=c=>F[at(i+(c&1),j+(c>>1&1),k+(c>>2))],u=g(q),v=g(q|ax);
   if(u<0!==v<0){const t=u/(u-v);n++;x+=(q&1)+(ax===1?t:0);y+=(q>>1&1)+(ax===2?t:0);z+=(q>>2)+(ax===4?t:0)}
  }
  if(n){V.set(at(i,j,k),pos.length/3);pos.push(o[0]+(i+x/n)*e,Math.max(0,o[1]+(j+y/n)*e),o[2]+(k+z/n)*e)}
 }
 const D=[1,N[0],N[0]*N[1]];
 for(let k=1;k<N[2]-1;k++)for(let j=1;j<N[1]-1;j++)for(let i=1;i<N[0]-1;i++){
  const c=at(i,j,k);
  for(let ax=0;ax<3;ax++){
   const u=F[c],v=F[c+D[ax]];if(u<0===v<0)continue;
   const p=D[(ax+1)%3],q=D[(ax+2)%3],A=V.get(c),B=V.get(c-p),E=V.get(c-p-q),G=V.get(c-q);
   if(u<0)ix.push(A,B,E,A,E,G);else ix.push(A,E,B,A,G,E);
  }
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
 // Weathered bronze: pale runs down the parts the rain reaches, near-black in the hollows and under the belly
 const N3=g.attributes.normal,tint=[],near=new Map();
 // how far each vertex stands out from its neighbours tells hollows from ridges
 for(let i=0;i<ix.length;i+=3)for(let k=0;k<3;k++){const a=ix[i+k],b=ix[i+(k+1)%3],o=near.get(a)||[0,0];
  o[0]+=(pos[b*3]-pos[a*3])*N3.getX(a)+(pos[b*3+1]-pos[a*3+1])*N3.getY(a)+(pos[b*3+2]-pos[a*3+2])*N3.getZ(a);o[1]++;near.set(a,o)}
 for(let i=0;i<pos.length/3;i++){
  const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],o=near.get(i)||[0,1],hollow=o[0]/o[1]*150;
  const n=.6*Math.sin(x*17+6*Math.sin(y*7+z*5)+3*Math.sin(x*5+y*13))+.7*Math.sin(z*19+x*9+5*Math.sin(y*8+x*4))+.7*Math.sin(x*67+z*53+y*9)+.5*Math.sin(x*118-z*97);
  const wet=Math.max(0,Math.min(1,.22+N3.getY(i)*.42+n*.16-hollow*.3)),dim=Math.max(.22,Math.min(1.15,.8+N3.getY(i)*.25-hollow*.35));
  const eye=Math.hypot(x-1.02,y-1.487,Math.abs(z)-.128),maw=cone(x,y,z*.62,[1.2,1.165,0,.08,.96,1.195,0,.05]);
  const D=dim*Math.min(1,Math.max(.12,maw*22),eye<.02?.12:1);
  tint.push((.062+.15*wet)*D,(.06+.185*wet)*D,(.04+.145*wet)*D);
 }
 g.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));add(g,hide,X,Y+H+.11,Z,{s:[K,K,K]});
}
