// The Broadway side of South Field, north half: Pulitzer Hall's two colonnades and the Jefferson terrace, the glass-roofed link
// to Furnald (Stabile Student Center), Furnald's lobby and stoop, and the paved court with the small lawn before it.
// The two buildings themselves are in lerner-pulitzer-halls.js; Lerner and Carman are in lerner-pulitzer-lerner.js.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,terrain,groundAt} from '../kit.js';
import {PI,ltr,pl,wg,cop,brk,cream,tan,pane,groove,steel,lit,face,wall,courses,jt,flush,joinG} from './lerner-pulitzer-kit.js';
const G=-2.3,T=-1.1,SX=-76.95,NX=-76.44,B=3.1,P=4.2,JEFF=[-77,49.5]; // South Field, the Pulitzer terrace, the two colonnade centres, top of Pulitzer's base, the statue (cast in life.js)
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
export default function build(){
 const oak=stone(3,'#7d5230',{scale:.9,k:.6,rough:.6}),cloth=pmat('lerncloth',{params:{color:'#5d5345',roughness:.55,metalness:.35,side:THREE.DoubleSide},body:'float a7=atan(vWP.x+77.,vWP.z-49.5);float fo=sin(a7*17.+vWP.y*1.6);gN=normalize(Nw+vec3(cos(a7),0.,-sin(a7))*fo*.28*smoothstep(1.1,.2,vWP.y));gAlb=mix(gAlb*.55,vec3(.05,.046,.036),smoothstep(.3,.8,vn(vWP.xy*3.+vWP.z*2.))*.7);gR=.55;'}),leaf=stone(7,'#3f5426',{scale:.9,k:.9,bump:1.2}),
  gl=new THREE.MeshStandardMaterial({color:'#b9d6cf',transparent:true,opacity:.2,roughness:.04,metalness:.1,depthWrite:false,envMapIntensity:1.5,name:'stabglass'});
 const yew=(x,y,z,r)=>{const g=new THREE.SphereGeometry(1,40,28),q=g.attributes.position,S=[];for(let i=0;i<q.count;i++){const a=q.getX(i),b=q.getY(i),c=q.getZ(i),k=1+.045*Math.sin(a*7+b*4)*Math.sin(c*6+1)+.03*Math.sin(b*11+c*9)*Math.cos(a*12);q.setXYZ(i,a*k,b*k*.92,c*k)}g.computeVertexNormals();add(g,leaf,x,y,z,{s:[r,r,r]});
  let s=9;const rn=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<1800;i++){const t=rn()*6.283,u=rn()*1.75-.75,w=Math.sqrt(Math.max(0,1-u*u)),e=.98+rn()*.06;S.push([x+w*Math.cos(t)*r*e,y+u*r*.92*e,z+w*Math.sin(t)*r*e,rn()*6.28,.7+rn(),.7+rn(),1])}far(70,()=>inst(new THREE.IcosahedronGeometry(.034,0),leaf,S))};
 const arch=(r,seg=24)=>{const s=new THREE.Shape();s.absarc(0,0,r,0,Math.PI);return new THREE.ShapeGeometry(s,seg)};
 // bronze wall lantern on a scrolled bracket; d = which way the wall faces along z
 // iron cresset: a flaring basket of bars ending in spikes, smoked glass inside, on a tapered bracket
 const lantern=(x,y,z)=>{const Z=z+.36,R=(t)=>.1+.12*t;y-=.2;cyl(.19,.08,.95,glass,x,y,Z,10,{noShadow:true});cyl(.045,.02,.4,dkb,x,y-.42,Z,8);sphere(.05,dkb,x,y-.45,Z);cyl(.13,.05,.1,dkb,x,y-.08,Z,10);for(const h of[-.3,.02])box(.07,.09,.4,dkb,x,y+h-.04,z+.18);box(.2,.7,.05,dkb,x,y-.46,z+.02);
  for(const[h,t]of[[.02,.07],[.5,.5],[.93,1]])add(new THREE.TorusGeometry(R(t)+.01,.02,5,16),dkb,x,y+h,Z,{rx:PI/2});
  for(let i=0;i<12;i++){const a=i/12*6.283,c=Math.cos(a),s=Math.sin(a),tp=i%2?1.42:1.22,rt=i%2?.27:.25;bar([x+.1*c,y,Z+.1*s],[x+.225*c,y+.95,Z+.225*s],.012,dkb,4);bar([x+.225*c,y+.95,Z+.225*s],[x+rt*c,y+tp,Z+rt*s],.009,dkb,4)}};

 // ---- Pulitzer, south front: four giant Ionic columns on a tall rusticated base with three doors; behind them channelled stone and great arched windows
 {const cx=SX,hw=7.75,zw=38.9,zf=40.8,S=-.8,X=[-6.45,-2.15,2.15,6.45].map(v=>cx+v),bays=[-4.3,0,4.3].map(v=>cx+v),top=2.75,f=face(cx,zf,0);
  const D=[[-4.3,1.15],[0,1],[4.3,1]],DH=D.map(([u,w])=>({u,y:S-1.5,w:2*w,h:top-S+1.5,t:.3}));
  // base front with the three doorways cut out of it, two plain sides, coursed blocks
  wall(f,-hw,hw,S-1.5,P-.12,DH,lime,.5);for(const s of[-1,1])box(.5,P-.12-G+2,1.7,lime,cx+s*(hw-.25),G-2,zf-.85);box(2*hw+.2,.24,2.1,lime,cx,P-.12,zf-1.0);box(2*hw+.14,.42,.14,lime,cx,S,zf+.02);
  courses(f,-hw+.05,hw-.05,S+.42,P-.15,.5,1.3,[...DH,{u:0,y:top,w:2.6,h:1.1}],.012);courses(face(cx+hw,zf,PI/2),0,1.7,S+.42,P-.15,.5,1.3);courses(face(cx-hw,zf-1.7,-PI/2),0,1.7,S+.42,P-.15,.5,1.3);
  // oak doors under three-light transoms, in eared architraves
  for(const[u,w]of D){const x=cx+u;for(const s of[-1,1])box(.3,top-S+.3,.14,lime,x+s*(w+.15),S,zf+.05);box(2*w+.6,.3,.14,lime,x,top,zf+.05);box(2*w,.14,.5,step,x,S-.02,zf-.25);
   if(u<0){box(2*w,top-S,.08,dkb,x,S,zf-.36);far(80,()=>{const gm=pl('#4a4540',.45,.5),n=8,p=2*w/n,L=[],K=[];for(let i=0;i<n;i++)for(let k=0;k*p<top-S-p;k++){(k%3===2?K:L).push([x-w+p*(i+.5),S+p*(k+.6),zf-.3])}inst(joinG([new THREE.TorusGeometry(p*.36,.013,4,14),new THREE.TorusGeometry(p*.15,.013,4,10),new THREE.BoxGeometry(p,.014,.02).rotateZ(PI/4),new THREE.BoxGeometry(p,.014,.02).rotateZ(-PI/4)]),gm,L);inst(joinG([new THREE.TorusGeometry(p*.42,.022,4,8),new THREE.SphereGeometry(p*.2,8,6).scale(1,1,.4)]),gm,K);for(const u of[-w+.03,0,w-.03])box(.06,top-S,.06,gm,x+u,S,zf-.31);for(const h of[0,1.4,top-S-.08])box(2*w,.08,.06,gm,x,S+h,zf-.31)});continue}
   box(2*w,top-S,.08,oak,x,S,zf-.36);for(const s of[-.5,.5]){box(w*.66,1.45,.04,wg,x+s*w,S+.72,zf-.31);for(const y of[2.62,3.12])box(w*.8,.42,.04,wg,x+s*w,S+y-.08,zf-.31);far(110,()=>{box(w*.62,.34,.03,wood2,x+s*w,S+.2,zf-.31);for(const q of[-1,1])box(.05,2.3,.05,oak,x+s*w+q*w*.38,S+.1,zf-.3)})}box(2*w,.14,.14,oak,x,S+2.36,zf-.32);box(.05,2.36,.05,groove,x,S,zf-.31);box(2*w,.05,.06,oak,x,S+3.0,zf-.3);
   far(70,()=>{for(const s of[-.1,.1])cyl(.02,.02,.42,bronze,x+s,S+1,zf-.26,6);box(.34,.2,.01,cream,x-.5,S+1.4,zf-.285)})}
  // hood of the centre door: PULITZER in its frieze, consoles, scrolls and an oval cartouche
  {const x=cx;box(2.62,.42,.16,lime,x,top+.28,zf+.06);ltr(['PULITZER'],1.7,.26,x,top+.49,zf+.15,0,300,{color:'#6b5c45'});box(2.9,.1,.36,lime,x,top+.7,zf+.17);box(3.2,.14,.62,lime,x,top+.8,zf+.3);box(3.34,.07,.7,lime,x,top+.94,zf+.33);far(160,()=>{for(let i=-9;i<=9;i++)box(.08,.09,.08,lime,x+i*.145,top+.62,zf+.2)});
   for(const s of[-1,1]){prism([[0,0],[.2,.1],[.34,.62],[0,.72]],.2,lime,x+s*1.4,top,zf+.12,{ry:-PI/2});prism([[0,0],[1.2,0],[1.1,.1],[.55,.2],[.28,.42],[0,.42]].map(p=>[s*(p[0]+.24),p[1]]),.22,lime,x,top+1.01,zf+.3);far(160,()=>add(new THREE.TorusGeometry(.13,.05,6,14),lime,x+s*.5,top+1.2,zf+.42))}
   add(new THREE.SphereGeometry(.34,16,12),lime,x,top+1.42,zf+.34,{s:[.85,1.25,.45]});add(new THREE.TorusGeometry(.3,.05,6,20),lime,x,top+1.42,zf+.44,{s:[.85,1.25,1]})}
  // lanterns, and the two blocks of bronze letters either side of the centre door
  for(const x of X)lantern(x,1.95,zf);
  ltr(['FOUNDED BY','JOSEPH PULITZER','1912'],1.05,.56,X[1]-.05,.78,zf+.03,0,300,{color:'#3b2c1d',shade:'#fff5',weight:600});ltr(['GRADUATE','SCHOOL OF','JOURNALISM'],1.05,.56,X[2]+.05,.78,zf+.03,0,300,{color:'#3b2c1d',shade:'#fff5',weight:600});
  // clipped box balls in planters by the doors
  for(const u of[-1.9,1.9,5.9]){box(.56,.5,.56,dkb,cx+u,S,zf+.5);sphere(.36,leaf,cx+u,S+.8,zf+.5);solid(cx+u-.3,cx+u+.3,zf+.2,zf+.8,S-1,S+1)}
  // the stone wall behind the columns
  const q=face(cx,zw+.6,0),A=8.25,r=1.15,H=[];for(const u of[-4.3,0,4.3]){H.push({u,y:P+.3,w:2*r,h:A-P-.3,arch:1,t:.04});for(const s of[-.66,.66])H.push({u:u+s,y:11.1,w:1,h:1.95})}
  wall(q,-7,7,P,13.4,H,lime,.5);courses(q,-6.95,6.95,P+.1,13.3,.46,9,H.map(h=>h.arch?{...h,t:.75}:h),.012);
  far(110,()=>{for(const u of[-4.3,0,4.3])for(let i=1;i<14;i++){const a=i/14*PI,c=Math.cos(a),s=Math.sin(a);add(new THREE.BoxGeometry(.7,.025,.02),groove,...q.p(u+c*(r+.4),A+s*(r+.4),.012),{rz:a})}});
  for(const u of[-4.3,0,4.3]){q.b(2*r,A-P-.3,.05,wg,u,P+.3,-.36);q.g(arch(r),wg,u,A,-.335);q.b(2*r,.5,.2,lime,u,6.1,-.24);q.b(2*r,.1,.3,lime,u,6.6,-.22);
   far(220,()=>{q.b(.16,A-P-.3+r,.12,tan,u,P+.3,-.28);for(const s of[-1,1]){q.b(.1,A-P-.3,.12,tan,u+s*(r-.05),P+.3,-.28);q.b(r,.06,.1,tan,u+s*r/2,7.55,-.28)}q.g(new THREE.TorusGeometry(r-.04,.06,5,24,PI),tan,u,A,-.28)});
   // wreath and shield over each arch, sill course, the pair of windows above
   q.g(new THREE.SphereGeometry(.3,14,10),lime,u,10.05,.02,{s:[.9,1.2,.35]});far(170,()=>{for(const s of[-1,1])for(let i=0;i<6;i++){const a=-1.25+i*.48;q.g(new THREE.SphereGeometry(.12,7,5),lime,u+s*(.5*Math.cos(a)),10.05+.56*Math.sin(a),.03,{s:[.8,1.3,.6],rz:s*a})}});
   q.b(3.1,.32,.12,lime,u,10.72,.03);for(const s of[-.66,.66]){q.b(1,1.95,.05,wg,u+s,11.1,-.3);far(200,()=>{q.b(1,.06,.1,tan,u+s,12.05,-.25);for(const v of[-.47,.47])q.b(.07,1.95,.1,tan,u+s+v,11.1,-.25);q.b(1,.07,.1,tan,u+s,12.98,-.25)})}}
  cols(X.map(v=>[v,zw+1.3]),.52,9.2,lime,P+.1);for(const x of X)box(1.52,.16,1.52,lime,x,P,zw+1.3);
  const Y=13.38,k=.8;entab(cx-7.15,cx+7.15,zw,zw+1.85,Y,k,lime);
  ltr(['JOURNALISM'],3.6,.5,cx,Y+1.54*k,zw+1.89,0,280,{color:'#6a604f'});for(const u of[-6.45,-2.3,2.3,6.45]){add(new THREE.TorusGeometry(.2,.05,6,16),lime,cx+u,Y+1.54*k,zw+1.88);cyl(.12,.12,.05,lime,cx+u,Y+1.54*k-.025,zw+1.88,12,{rx:PI/2})}
  solid(cx-hw,cx+hw,zw-.2,zf,G-1,B+11)}

 // ---- Pulitzer, north front on College Walk: six engaged columns standing on the ledge between the great windows
 {const cx=NX,zw=23.6,X=range(cx-10.75,cx+10.75,6);cols(X.map(v=>[v,zw-.32]),.5,9.1,lime,P+.1,{plain:1});for(const x of X)box(1.45,.36,1.2,lime,x,P-.26,zw-.35);entab(cx-11.45,cx+11.45,zw-.85,zw+.3,13.3,.8,lime)}

 // ---- Jefferson's pedestal in the middle of the steps (the bronze itself is cast in life.js)
 {const[x,z]=JEFF,gy=-2;for(const[w,h,y]of[[1.56,.45,-.4],[1.4,.12,.05],[1.22,.1,.17],[1,.98,.27],[1.08,.07,1.2],[1.2,.07,1.27],[1.36,.12,1.34],[1.24,.08,1.46]])box(w,h,w,smooth,x,gy+y,z);box(.98,.07,.98,dkb,x,gy+1.54,z);
  ltr(['JEFFERSON'],.84,.16,x,gy+.95,z+.515,0,330);solid(x-.75,x+.75,z-.75,z+.75,G-1,1.6);
  // his frock coat, collar and the cloak that falls from his left shoulder, modelled round the cast figure
  const L=(pts,ph,pl,o={})=>add(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),30,ph,pl),cloth,x,-.4,z,{s:[1,1.12,.78],...o});
  L([[.36,.5],[.33,.72],[.27,.98],[.235,1.1],[.25,1.22],[.275,1.34],[.25,1.45],[.15,1.53]],.42,PI*2-.84);L([[.12,1.5],[.125,1.6],[.105,1.6]],.5,PI*2-1);
  L([[.52,.02],[.47,.35],[.5,.6],[.42,.95],[.4,1.2],[.34,1.42],[.2,1.52]],1.25,1.9);for(const q of[-1,1])box(.05,.5,.03,cloth,x+q*.13,.78,z+.215,{rz:q*.16});
  far(60,()=>{for(let i=0;i<5;i++)sphere(.014,cloth,x+.05,.72+i*.1,z+.2);sphere(.05,cloth,x,1.24,z+.14)})}

 // ---- terrace edges: shrub beds at both ends of the steps, the long stone seat wall east of them, benches against the wall
 {for(const[x0,x1,sx,sz,r]of[[-67.6,-62.6,-64.9,48.7,1.75],[-88.3,-84.2,-86.2,49.2,1.55]]){box(x1-x0,T-G+1,.35,gran,(x0+x1)/2,G-1,51.45);box(.35,T-G+1,4.9,gran,x1-.17,G-1,49.05);box(.35,T-G+1,4.9,gran,x0+.17,G-1,49.05);box(x1-x0-.6,T-G+.9,4.6,leaf,(x0+x1)/2,G-1,49.05);box(x1-x0+.1,.1,.45,bluestone,(x0+x1)/2,T,51.45);
   yew(sx,T+r*.72,sz,r);solid(x0,x1,46.7,51.6,G-1,T+2)}
  for(const[a,b]of[[-62.3,-57.4],[-56.9,-51.4],[-50.9,-44.6]]){box(b-a,T-G+1.45,2.3,gran,(a+b)/2,G-1,47.8);box(b-a+.08,.09,2.38,bluestone,(a+b)/2,T+.45,47.8);solid(a,b,46.65,48.95,G-1,T+.5)}box(17.7,T-G+1,2.2,gran,-53.45,G-1,47.8);
  for(const x of[-61.2,-57.4,-53.9,-49.9])bench(x,39.6,0,{y:T});
  // handrails on the broad steps and at the east steps
  for(const x of[-83.6,-68.1])rail(x,46.7,x,51.5,(T+G)/2-.1,{open:1,h:1.1});
  // ramp rail along the wall
  rail(-68.3,42.35,-62.5,42.35,-.95,{open:1,h:1})}

 // ---- the link between Pulitzer and Furnald (Stabile Student Center): a limestone wall and door on Broadway, a glass roof, a glass front on the terrace
 {const x0=-107.2,x1=-88.6,z0=38.9,z1=47.8,zc=(z0+z1)/2,gy=terrain(-108.5,43.4);
  {const X=-108.12,dw=pl('#46301f',.6,0),dw2=pl('#372517',.6,0);box(.9,P+8,z1-z0,gran,X+.45,-8,zc);box(1,.14,z1-z0,lime,X+.42,B-.42,zc);add(new THREE.CylinderGeometry(.23,.23,z1-z0,12).rotateX(PI/2),lime,X,B-.05,zc);box(1,.14,z1-z0,lime,X+.44,P-.14,zc);
   box(.06,2.7,1.5,dw,X-.01,gy,zc);add(arch(.75),wg,X-.05,gy+2.7,zc,{ry:-PI/2});add(new THREE.TorusGeometry(.95,.17,6,24,PI),lime,X-.02,gy+2.7,zc,{ry:PI/2});for(const s of[-1,1])box(.24,2.7,.34,lime,X-.02,gy,zc+s*.95);box(.3,.45,.32,lime,X-.06,gy+3.5,zc);box(.12,.12,1.6,dw,X-.03,gy+2.62,zc);box(.5,.14,2.6,step,X-.2,gy-.06,zc);
   far(120,()=>{for(const s of[-.37,.37])for(let k=0;k<4;k++)box(.04,.5,.5,dw2,X-.03,gy+.15+k*.62,zc+s);sphere(.04,bronze,X-.08,gy+1.1,zc+.08)});
   courses(face(X,z0,-PI/2),.45,z1-z0,-3.92,B-.45,.62,1.75,[{u:zc-z0,y:gy,w:2.2,h:3.9}],.01)}
  // glass roof on steel, falling to the middle gutter
  const yr=3.3;for(const s of[-1,1])box(x1-x0-.6,.07,(z1-z0)/2,glass,(x0+x1)/2+.3,yr+.3,zc+s*(z1-z0)/4,{rx:s*.07});far(200,()=>{for(let i=0;i<=12;i++)box(.07,.14,z1-z0,steel,x0+.6+i*(x1-x0-.6)/12,yr+.38,zc);box(x1-x0-.6,.18,.12,steel,(x0+x1)/2+.3,yr+.2,zc)});
  // terrace front: one storey of clear glass in a steel frame under a thin flat roof that sails out over the door
  box(.3,yr-T,z1-z0-.6,lit,x1-7.6,T,zc);box(7.5,.04,z1-z0-.3,oak,x1-3.8,T-.01,zc);box(7.5,.1,z1-z0-.3,cream,x1-3.8,yr-.02,zc);
  // inside: the café counter, tables, and lamps hung over them
  box(.7,1.05,4.4,wood2,x1-6.6,T,zc-1);box(.85,.05,4.6,concrete,x1-6.6,T+1.05,zc-1);far(120,()=>{for(const[x,z]of[[-90.4,41],[-90.6,45.4],[-92.9,42.8],[-93,46.2]]){cyl(.42,.42,.03,cream,x,T+.73,z,16);cyl(.03,.03,.72,steel,x,T,z,6);cyl(.22,.24,.03,steel,x,T,z,12);sphere(.14,globe,x,2.2,z);cyl(.008,.008,1,dkb,x,2.3,z,4);for(const s of[-1,1]){box(.4,.04,.4,oak,x,T+.45,z+s*.72);box(.36,.45,.36,dkb,x,T,z+s*.72);box(.4,.4,.03,oak,x,T+.5,z+s*.9)}}});box(.06,yr-T,z1-z0-.7,gl,x1,T,zc,{noShadow:true});box(.5,yr+.3-G+1,.4,lime,x1-.2,G-1,z0+.2);box(.5,yr+.3-G+1,.4,lime,x1-.2,G-1,z1-.2);box(2.3,.22,z1-z0-.5,steel,x1+.35,yr,zc);
  far(180,()=>{for(const z of range(z0+.4,z1-.4,7))box(.1,yr-T,.07,steel,x1+.02,T,z);for(const y of[T+.03,T+2.4])box(.1,.07,z1-z0-.8,steel,x1+.02,y,zc)});for(const s of[-1,1])box(.05,2.4,.05,steel,x1+.04,T,zc+s*.95);
  addSolid([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],G-2,3.9)}

 // ---- Furnald's court side
 {  // the one-storey limestone lobby that fills the back of the court, and the door in it
  const zx=-89.2,zd=68.6,S=-1.25;const lf=face(zx,77.7,PI/2),LH=[1.85,5.35,12.85,16.35].map(u=>({u,y:.1,w:1.5,h:2.5}));wall(lf,0,18.2,G-1,4.3,LH,lime,.35);courses(lf,0,18.2,G+.9,3.95,.62,1.55,[...LH,{u:9.1,y:S,w:3.1,h:5}],.012);
  for(const h of LH){pane(lf,h.u,h.y,h.w,h.h,.24);lf.b(1.9,.16,.4,lime,h.u,h.y-.16,.02);lf.b(1.9,.26,.16,lime,h.u,h.y+h.h,.0);far(200,()=>{for(let i=0;i<=4;i++)lf.b(i%4?.035:.08,h.h,.07,dkb,h.u-.72+i*.36,h.y,-.2);for(const y of[.03,.62,1.24,1.86,2.44])lf.b(1.5,y===1.24?.07:.035,.07,dkb,h.u,h.y+y,-.2)})}
  froof([[-95,59.5],[zx,59.5],[zx,77.7],[-95,77.7]],4,{color:[.36,.33,.28]});
  box(.3,.3,18.2,lime,zx+.1,4,68.6);box(.4,.16,18.4,lime,zx+.12,4.3,68.6);box(.25,.9,18.2,lime,zx+.08,G,68.6);
  box(.3,3.9,3,lime,zx+.1,S,zd);box(.5,.22,3.5,lime,zx+.2,S+3.9,zd);box(.6,.14,3.8,lime,zx+.25,S+4.12,zd);box(.12,2.9,1.9,oak,zx+.28,S,zd);for(const s of[-.48,.48])box(.05,1.5,.62,wg,zx+.35,S+.75,zd+s);box(.05,.6,1.7,wg,zx+.35,S+2.45,zd);box(.14,.08,1.9,oak,zx+.3,S+2.35,zd);far(80,()=>{for(const s of[-.1,.1])cyl(.018,.018,.4,bronze,zx+.42,S+1,zd+s,6);box(.04,2.3,.04,groove,zx+.345,S,zd)});
  for(const s of[-1,1]){box(.36,3.2,.36,lime,zx+.3,S,zd+s*1.2);box(.44,.14,.44,lime,zx+.3,S+3.2,zd+s*1.2)}
  // stoop: iron rails on the open sides
  rail(-85.55,66.9,-85.55,70.95,S,{h:1});rail(-89,70.95,-85.55,70.95,S,{h:1});rail(-85.55,64.4,-85.55,66.8,(G+S)/2-.05,{h:1.05,open:1});
  addSolid([[-95,59.5],[zx,59.5],[zx,77.7],[-95,77.7]],G-1,4.3)}

 // ---- the court before Furnald: café tables, benches along the lawn hedge, two lamps
 far(220,()=>{const tm=pl('#23282a',.5,.5),ch=pl('#c9cdca',.5,.4),TB=[[-86.4,43.6,T],[-86.2,45.7,T],[-83.2,62.6],[-71.3,58.8],[-71.3,66.8],[-71.3,72.4],[-83.2,77.6],[-71.3,79.3]],C=[];
  inst(new THREE.CylinderGeometry(.46,.46,.03,20),tm,TB.map(p=>[p[0],(p[2]??G)+.73,p[1]]));inst(new THREE.CylinderGeometry(.03,.03,.72,8),tm,TB.map(p=>[p[0],(p[2]??G)+.36,p[1]]));inst(new THREE.CylinderGeometry(.25,.27,.03,14),tm,TB.map(p=>[p[0],(p[2]??G)+.015,p[1]]));
  TB.forEach((p,i)=>{for(let k=0;k<3;k++){const a=i*1.3+k*2.1;C.push([p[0]+Math.cos(a)*.82,p[2]??G,p[1]+Math.sin(a)*.82,Math.PI/2-a])}});
  const cg=new THREE.BoxGeometry(.42,.03,.42).translate(0,.45,0),bg=new THREE.BoxGeometry(.42,.42,.025).translate(0,.68,.2),lg=new THREE.BoxGeometry(.4,.45,.4).translate(0,.225,0);
  inst(cg,ch,C);inst(bg,ch,C);const legs=[];for(const c of C)for(const[a,b]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]]){const co=Math.cos(c[3]),si=Math.sin(c[3]);legs.push([c[0]+a*co+b*si,c[1]+.225,c[2]-a*si+b*co])}inst(new THREE.CylinderGeometry(.012,.012,.45,5),ch,legs)});
 for(const[x,z]of[[-83.2,62.6],[-71.3,58.8],[-71.3,66.8],[-71.3,72.4],[-83.2,77.6],[-71.3,79.3]])solid(x-.5,x+.5,z-.5,z+.5,G-1,G+.8);
 {const tk=stone(3,'#8a8578',{scale:.9,k:.6});for(const z of[54.8,61,73.5,78.6])bench(-67.4,z,-Math.PI/2,{m:tk})}
 lamps([[-66.6,64.8],[-66.6,69.9]]);
 flush();
}
