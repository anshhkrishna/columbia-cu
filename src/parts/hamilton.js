// Hamilton Hall and the Van Amringe Quadrangle: the hall with its Ionic frontispiece, the Hamilton statue's pedestal,
// the Van Amringe Memorial, the gravel plots, benches, hedges and lamps. Hartley, Wallach and John Jay are in hamilton-dorms.js.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,entab,lines,decal,rail,lamps,hedge,put,far,fwall,froof,lime,gran,smooth,brick,glass,bronze,iron,dark,wood,wood2,globe,hedgeM,stone,plain,addSolid} from '../kit.js';
import {L,PI,LC,HB,cu,cuD,joint,sash,course,run,hip,dormers,eaves,lantern,flush,keep,txt,dec,DEV} from './hamilton-kit.js';
// the four halls are built by hand: the survey outlines lose Hartley's and Wallach's courts and John Jay's low dining wing
export const drop=[/^(Hamilton|Hartley|Wallach|John Jay) Hall$/];
export const slabs=[
 // Hamilton's door landing, its four steps and the ramp along the wall to the east
 {x0:87.6,x1:104.4,z0:38.6,z1:41.6,y0:L+.75},{x0:87.6,x1:104.4,z0:41.6,z1:42.8,y0:L+.675,y1:L+.075,ax:'z',steps:4},{x0:104.4,x1:112.4,z0:39.2,z1:40.9,y0:L+.75,y1:L,ax:'x'},
 // the floor of the Van Amringe Memorial (its three round steps are drawn in build)
 {x0:94.1,x1:97.7,z0:90.7,z1:94.3,y0:L+.47}];
export const places=[['Van Amringe Memorial',95.9,92.5,11,'Ten granite columns and a bust of John Howard Van Amringe, dean of Columbia College until 1910. Dedicated at Commencement 1918.'],
 ['Van Am Quad',96,70,16,'The quadrangle between Hamilton, Hartley, Wallach and John Jay. Its two lawns were laid with gravel and picnic tables in 2011.']];
export const stops=[['Van Am Quad',96.5,110,0]];
export const trees=[[93,58.5,13,0],[100,57.5,14,1],[101,64,12,0],[93.6,68.5,14,3],[100,73,13,1],[101.2,79.5,12,0],[94,80.5,13,3],[100.6,105.6,12,1],[93.2,112.5,11,0],[100,117.5,12,3],[93.6,125.5,12,1],[100.8,128.5,11,0]];
export function paint(g,{R,Gs,Br,Cn}){
 // Hamilton: the areaway along the south wall, the door landing and steps, the ramp
 R(Cn,65.2,39.1,121.4,40.2);R(Cn,87.6,39.1,104.4,42.8);R(Cn,104.4,39.1,112.4,40.9);
 // the two plots of the quad: sand-coloured gravel inside a planted edge
 for(const[a,b]of[[54.6,85.6],[102.6,131.4]]){R(Gs,90.4,a,103.2,b);R(Cn,91.4,a+1,102.2,b-1)}
 // the brick terrace west of John Jay with its kerbed lawn, the shrub bed north of it, the bed under the lounge windows
 R(Br,64,112.7,89.6,131.6);R(Cn,68.4,116.2,83.8,126.8);R(Gs,68.75,116.55,83.45,126.45);R(Gs,60,109.2,88.2,112.5);R(Gs,66.3,133,87.9,139.6);
 // beds under the wings of Hartley and Wallach
 for(const[a,b]of[[47.6,58.8],[77,89.1],[97.8,109.2],[127.4,135.2]])R(Gs,105.9,a,108.8,b)}
export default function build(){
 const gr=stone(5,'#a39c90',{scale:.3,k:.5,bump:.35,flood:.1}),marb=plain('#16241e',.22,.1,'hammarb'),teal=plain('#1c3a3c',.6,0,'hamteal');teal.side=THREE.DoubleSide;
 // ---- Hamilton Hall (1907): a tall limestone ground floor, four storeys of brick with limestone trim, a copper hipped roof
 {const E=25.4,T=29.8,B=5.6,x0=65.2,x1=127.8,z0=22.8,z1=39.1,R=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],cx=96,xa=88.3,xb=103.7,fh=4.575;
  const lo={kind:3,color:LC,seed:11,fh:6.6,bay:3.7,n:1},up={kind:1,color:HB,seed:4,fh,bay:3.7,base:.76,n:4};
  // the south wall stops either side of the frontispiece and carries on above it
  for(const[a,b]of[[[x0,z0],[x1,z0]],[[x1,z0],[x1,z1]],[[x1,z1],[105.2,z1]],[[86.8,z1],[x0,z1]],[[x0,z1],[x0,z0]]]){run(a,b,L-6,B,lo,L+.5);run(a,b,B,E,up)}
  run([105.2,z1],[86.8,z1],18.5,E,{...up,bay:6},B);addSolid(R,L-7,T);
  course(R,B-.3,.5,.2,smooth);course(R,B+3*fh-.2,.4,.22);eaves(R,E);const p=hip(x0,x1,z0,z1,E,T-E);
  // the big studio skylights of the top floor, as the aerial photo shows them, and two chimneys
  dormers(x0+14,z0,x1-14,z0,4,E,p,2.6,2);dormers(x1-14,z1,x0+14,z1,4,E,p,2.6,2);dormers(x0+5,z0,x0+11,z0,1,E,p,1.2);dormers(x1-11,z0,x1-5,z0,1,E,p,1.2);dormers(x0+11,z1,x0+5,z1,1,E,p,1.2);dormers(x1-5,z1,x1-11,z1,1,E,p,1.2);
  for(const x of[x0+9,x1-9]){box(1.7,4.4,1.3,brick,x,E+2.2,z0+6.2);box(1.95,.25,1.55,lime,x,E+6.6,z0+6.2)}
  // -- the frontispiece. Ground storey: rusticated piers between three doorways, lanterns, the three seals above
  const Y0=L+.75,zf=z1+.4,zb=z1-1;
  for(const s of[-1,1])box(1.5,18.5-L+1,.5,lime,cx+s*8.45,L-1,z1-.05);
  for(const[a,b]of[[xa,90.25],[92.55,94.85],[97.15,99.45],[101.75,xb]])box(b-a,B-L+1,1.3,lime,(a+b)/2,L-1,zf-.65);
  box(xb-xa,B-Y0-4.6,1.3,lime,cx,Y0+4.6,zf-.65);box(xb-xa+.5,.3,1.65,smooth,cx,B-.3,zf-.62);box(xb-xa+.2,.5,.12,smooth,cx,L,zf);
  far(140,()=>{for(let y=L+1.05;y<B-.6;y+=.58)for(const[a,b]of y>Y0+4.6?[[xa,xb]]:[[xa,90.25],[92.55,94.85],[97.15,99.45],[101.75,xb]])box(b-a,.035,.02,joint,(a+b)/2,y,zf);
   // the seals of King's College, of 1784 and of Columbia over the doors: round, an oval cartouche in the middle
   for(const d of[-4.6,0,4.6]){const x=cx+d,y=Y0+5.72,o=d?1:1.25;box(1.5*o,1.5,.07,smooth,x,y-.75,zf+.02);add(new THREE.CylinderGeometry(.6,.6,.1,28).rotateX(PI/2),lime,x,y,zf+.08,{s:[d?1:.82,o,1]});add(new THREE.TorusGeometry(.56,.06,8,28),smooth,x,y,zf+.13,{s:[d?1:.82,o,1]});add(new THREE.SphereGeometry(.3,14,10),smooth,x,y,zf+.08,{s:[d?1:.8,o,.3]});if(!d)for(const s of[-1,1])add(new THREE.SphereGeometry(.2,10,8),smooth,x+s*.62,y-.1,zf+.06,{s:[.5,1.9,.4]})}});
  for(const d of[-4.6,0,4.6]){const x=cx+d,zd=zf-.8;box(2.3,4.6,.1,dark,x,Y0,zd-.2);box(2.3,.14,.2,wood2,x,Y0+3,zd);box(2.3,.12,.2,wood2,x,Y0+4.48,zd);box(.08,3,.22,wood2,x,Y0,zd);box(2.1,1.3,.04,glass,x,Y0+3.16,zd);
   for(const s of[-1,1]){box(.1,4.6,.2,wood2,x+s*1.1,Y0,zd);box(1.02,2.96,.08,wood2,x+s*.54,Y0+.02,zd);box(.76,2.1,.04,glass,x+s*.54,Y0+.7,zd+.04)}
   far(120,()=>{for(const s of[-1,1]){for(const q of[-.127,.127])box(.03,2.1,.03,wood2,x+s*.54+q,Y0+.7,zd+.06);for(let k=1;k<5;k++)box(.76,.03,.03,wood2,x+s*.54,Y0+.7+k*.42,zd+.06);box(.9,.2,.02,bronze,x+s*.54,Y0+.06,zd+.05);box(.03,.3,.05,bronze,x+s*.1,Y0+1.15,zd+.08)}
    for(const q of[-.52,0,.52])box(.035,1.3,.03,wood2,x+q,Y0+3.16,zd+.05);box(2.1,.035,.03,wood2,x,Y0+3.8,zd+.05)})}
  for(const q of[-6.72,-2.3,2.3,6.72])lantern(cx+q,Y0+2.9,zf,0);
  txt(['HAMILTON'],.95,.13,cx-6.72,Y0+1.72,zf+.02,0,300,{color:'#2a2a26',font:'Arial,Helvetica,sans-serif',weight:'600'});
  // column storeys: back wall of the recess with three tiers of windows in each bay, four Ionic columns, entablature
  box(xb-xa,10.4,.3,lime,cx,B,zb);for(const s of[-1,1])box(.3,10.4,1.3,lime,cx+s*7.55,B,z1-.5);
  cols([-6.9,-2.3,2.3,6.9].map(d=>[cx+d,z1-.25]),.62,10.4,lime,B);
  for(const d of[-4.6,0,4.6]){const x=cx+d,zw=zb+.16;for(const[y,h]of[[B+.5,1.85],[B+3.1,2.9],[B+7.3,2.7]]){box(2.25,h,.04,glass,x,y,zw);box(2.55,.16,.1,smooth,x,y-.16,zw+.02);box(2.55,.14,.1,smooth,x,y+h,zw+.02);for(const s of[-1,0,1])box(s?.14:.1,h,.09,s?smooth:sash,x+s*1.2,y,zw+.02);box(2.25,.06,.06,sash,x,y+h*(h>2.8?.36:.5),zw+.03)}
   box(2.5,.6,.06,smooth,x,B+2.42,zw);box(2.5,.95,.06,brick,x,B+6.16,zw);box(.42,.42,.04,smooth,x,B+6.43,zw+.04,{rz:PI/4});
   // the little iron balcony in front of the middle window
   far(120,()=>{for(const yy of[B+3.1,B+3.5,B+3.9])box(2.3,.035,.035,iron,x,yy,zw+.22);for(let k=0;k<=14;k++)box(.02,.8,.02,iron,x-1.15+k*2.3/14,B+3.1,zw+.22);for(const s of[-1,1])box(.035,.035,.2,iron,x+s*1.15,B+3.9,zw+.12)})}
  const ye=entab(xa-.1,xb+.1,zb+.2,zf-.05,B+10.4,.85,lime);box(xb-xa+.6,.3,1.5,lime,cx,ye,zf-.75);
  txt(['HAMILTON'],4.4,.6,cx,B+10.4+1.31,zf-.022,0,190);
  far(120,()=>{for(const s of[-1,1]){add(new THREE.SphereGeometry(.26,12,10),smooth,cx+s*2.75,B+10.4+1.3,zf-.02,{s:[.8,1.15,.6]});add(new THREE.CylinderGeometry(.3,.3,.1,16).rotateX(PI/2),smooth,cx+s*7.0,B+10.4+1.3,zf-.02);add(new THREE.SphereGeometry(.12,10,8),smooth,cx+s*7.0,B+10.4+1.3,zf+.03)}
   // the diamond panels on the plain piers either side
   for(const s of[-1,1])for(const y of[B+2.4,B+8.2]){box(.62,.62,.05,smooth,cx+s*8.45,y,z1+.2,{rz:PI/4});box(.3,.3,.04,lime,cx+s*8.45,y+.16,z1+.22,{rz:PI/4})}});
  // -- the stoop: cheek block, ramp rails, bins and the two clipped box balls by the middle door
  box(.5,1.05,3.3,gran,87.35,L,41.15);box(.62,.12,3.42,gran,87.35,L+1.05,41.15);solid(87.1,87.6,39.5,42.8,L-1,L+1.2);
  far(160,()=>{for(const k of[.5,.95]){bar([104.45,Y0+k,40.95],[112.4,L+k,40.95],.022,iron);bar([104.45,Y0+k,40.95],[104.45,Y0+k,41.6],.022,iron)}for(let i=0;i<=6;i++){const t=i/6;cyl(.02,.02,.97,iron,104.45+7.95*t,Y0-.75*t,40.95,6)}cyl(.02,.02,.97,iron,104.45,Y0,41.6,6);
   for(const s of[-1,1]){cyl(.27,.23,.82,iron,cx+s*2.3,Y0,zf+.5,14);cyl(.29,.29,.04,iron,cx+s*2.3,Y0+.82,zf+.5,14);cyl(.23,.18,.4,gran,cx+s*1.62,Y0,zf+.45,12);sphere(.36,hedgeM,cx+s*1.62,Y0+.68,zf+.45)}});
  solid(104.4,112.4,40.85,41.05,L-1,L+1.8);
  // -- the low link to Hartley on Amsterdam Avenue
  {const lk={kind:4,color:LC,seed:13,fh:3,bay:3.2,n:2};run([121.4,47],[121.4,z1],L-1,4,lk,L+.2);run([x1,z1],[x1,47],L-6,4,lk,L+.2);froof([[121.4,z1],[x1,z1],[x1,47],[121.4,47]],3.7,{color:[.3,.3,.29]});box(.5,.4,7.9,lime,121.35,3.6,43.05);box(.5,.4,7.9,lime,x1+.05,3.6,43.05);addSolid([[121.4,z1],[x1,z1],[x1,47],[121.4,47]],L-7,4)}}
 // ---- pedestal of the Hamilton statue (the bronze figure is cast in life.js, feet at y -0.4)
 {const x=96,z=49.5;box(1.75,.3,1.75,gran,x,L,z);box(1.4,.22,1.4,gran,x,L+.3,z);box(1.02,1.06,1.02,gran,x,L+.52,z);box(1.22,.15,1.22,gran,x,L+1.58,z);box(1.06,.17,1.06,gran,x,L+1.73,z);txt(['HAMILTON'],.84,.15,x,L+1.12,z+.515,0,250);solid(x-.85,x+.85,z-.85,z+.85,L-1,L+4)}
 // ---- Van Amringe Memorial (1918): ten plain granite columns under a low shingled dome, the dean's bust on dark green marble
 {const x=95.9,z=92.5,y=L,yc=y+.49,ye=yc+3.4,V=a=>a.map(q=>new THREE.Vector2(...q));
  lathe([[.001,0],[3.8,0],[3.8,.16],[3.4,.16],[3.4,.33],[3,.33],[3,.49],[.001,.49]],gr,x,y,z,72);
  const C=range(0,9,10).map(i=>{const a=(i+.5)*PI/5;return[x+2.3*Math.sin(a),yc,z+2.3*Math.cos(a)]});
  inst(new THREE.LatheGeometry(V([[.3,0],[.3,.08],[.26,.1],[.29,.16],[.24,.2],[.235,.3],[.2,3.04],[.2,3.1],[.23,3.12],[.23,3.17],[.2,3.19],[.27,3.29],[.3,3.3],[.3,3.4],[.001,3.4]]),20),gr,C);C.forEach(c=>solid(c[0]-.24,c[0]+.24,c[2]-.24,c[2]+.24,y,y+4));
  // entablature (the frieze carries the dedication), dentils, cresting of palmettes and lion heads, dome and finial
  lathe([[2,0],[2.62,0],[2.62,.22],[2.66,.24],[2.66,.34],[2.6,.36],[2.6,.84],[2.66,.88],[2.66,1.02],[2.9,1.06],[2.98,1.2],[2.98,1.28],[2.5,1.34],[2,1.34]],gr,x,ye,z,72);
  const dome=[];for(let k=0;k<=9;k++){const t=k/9*1.4,r=2.5*Math.cos(t)+.12,h=1.34+1.28*Math.sin(t)/Math.sin(1.4);dome.push([r+.05,h],[r+.05,h+.05])}dome.push([.42,2.67],[.3,2.74],[.2,2.74],[.24,2.86],[.12,2.96],[.001,2.98]);lathe(dome,gr,x,ye,z,48);
  add(new THREE.SphereGeometry(2.05,32,10,0,PI*2,0,1.25),teal,x,ye-.62,z);cyl(.2,.2,.05,globe,x,ye+1.36,z,16);
  far(150,()=>{const D=[],A=[],H=[];for(let i=0;i<72;i++){const a=i/72*PI*2;D.push([x+2.7*Math.sin(a),ye+.95,z+2.7*Math.cos(a),a])}for(let i=0;i<30;i++){const a=i/30*PI*2;(i%3?A:H).push([x+2.93*Math.sin(a),ye+1.28,z+2.93*Math.cos(a),a])}
   inst(new THREE.BoxGeometry(.11,.13,.12),gr,D);inst(new THREE.ConeGeometry(.17,.36,5).scale(1,1,.4).translate(0,.18,0),gr,A);inst(new THREE.SphereGeometry(.13,8,6).translate(0,.1,0),gr,H)});
  far(110,()=>{const c=document.createElement('canvas');c.width=4096;c.height=64;const q=c.getContext('2d'),t='HONORED·AND·BELOVED·BY·GENERATIONS·OF·COLUMBIA·STUDENTS·HIS·LIFE·AND·INFLUENCE·WILL·BE·EXAMPLE·AND·INSPIRATION·TO·THOSE·WHO·COME·AFTER···';q.font="600 44px Georgia,'Times New Roman',serif";q.textAlign='center';q.textBaseline='middle';[...t].forEach((ch,i)=>{const X=(i+.5)*4096/[...t].length;q.fillStyle='#fff7';q.fillText(ch,X+1.5,35);q.fillStyle='#1a1510';q.fillText(ch,X,33)});
   const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const m=new THREE.Mesh(new THREE.CylinderGeometry(2.612,2.612,.46,96,1,true),new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:1,opacity:.9,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,ye+.6,z);m.rotation.y=3.49;put(m)});
  // the bust, looking north to Hamilton Hall, and the words set in the floor round it
  box(.66,.1,.66,marb,x,yc,z);box(.54,.1,.54,marb,x,yc+.1,z);box(.44,1.12,.44,marb,x,yc+.2,z);box(.54,.1,.54,marb,x,yc+1.32,z);solid(x-.35,x+.35,z-.35,z+.35,y,y+3);
  add(new THREE.SphereGeometry(.3,16,12),bronze,x,yc+1.56,z,{s:[1,.62,.62]});cyl(.075,.1,.16,bronze,x,yc+1.7,z,12);add(new THREE.SphereGeometry(.125,16,14),bronze,x,yc+1.96,z-.01,{s:[.92,1.12,1.05]});add(new THREE.SphereGeometry(.1,12,10),bronze,x,yc+1.86,z-.08,{s:[.95,1,.8]});box(.2,.07,.22,bronze,x,yc+1.42,z);
  far(60,()=>dec((q,W)=>{q.translate(W/2,W/2);q.fillStyle='#2a2520';q.textAlign='center';q.textBaseline='middle';const ringT=(t,r,px)=>{q.font=`600 ${px}px Georgia,serif`;const n=t.length;[...t].forEach((ch,i)=>{const a=(i+.5)/n*PI*2;q.save();q.rotate(a);q.fillText(ch,0,-r);q.restore()})};ringT('JOHN·HOWARD·VAN·AMRINGE···BELOVED·DEAN·OF·COLUMBIA·COLLEGE···',430,40);ringT('THE·LIGHT·HE·LEAVES·BEHIND·HIM·SHINES·UPON·THE·PATHS·OF·MEN···',350,40)},1024,1024,3.6,3.6,x,yc+.012,z,0,{rx:-PI/2}));
  // the two inscribed stone benches that face the memorial from the north and the south
  const sb=(bx,bz,ry,len)=>{const p=M4(bx,bz,ry);box(len-.5,.42,.42,gr,...p(0,y,.05),{ry});box(len,.13,.62,gr,...p(0,y+.42,.08),{ry});box(len,1.08,.2,gr,...p(0,y,-.3),{ry});box(len+.1,.1,.28,gr,...p(0,y+1.08,-.3),{ry});for(const s of[-1,1]){box(.24,.78,.78,gr,...p(s*(len/2+.02),y,0),{ry});add(new THREE.CylinderGeometry(.2,.2,.24,14).rotateZ(PI/2),gr,...p(s*(len/2+.02),y+.78,.2),{ry})}const a=p(-len/2-.15,0,-.42),b=p(len/2+.15,0,.42);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-1,y+1.1)};
  sb(x,85.9,0,3.4);sb(96.3,100.4,PI,4.8);
  // the Class of 1952 marker on the lawn to the south-west, and the Lenape plaque on its stone
  box(.6,.34,.42,gr,83,y,96.2,{ry:.5});box(.44,.02,.3,bronze,83,y+.34,96.2,{ry:.5});cyl(.5,.62,.62,gran,85.3,y,111,7);box(.52,.02,.38,bronze,85.3,y+.62,111,{rx:.0})}
 // ---- the plots: clipped hedges on their long sides, picnic tables on the gravel, stone benches in the south plot
 {const tb=(x,z,ry)=>{const p=M4(x,z,ry);box(1.8,.05,.74,wood,...p(0,L+.72,0),{ry});for(const s of[-1,1]){box(1.8,.045,.27,wood,...p(0,L+.43,s*.68),{ry});for(const e of[-.66,.66]){box(.06,.72,.06,iron,...p(e,L,s*.22),{ry,rx:s*.3});box(.05,.05,1.5,iron,...p(e,L+.38,0),{ry})}}solid(x-.9,x+.9,z-.9,z+.9,L-1,L+.6)};
  for(const[x,z,r]of[[94,62,0],[99.5,67.5,PI/2],[95,74.5,0],[99.3,81.5,0],[94.5,108,PI/2],[99.6,112.5,0],[95.5,123.5,0]])tb(x,z,r);
  for(const[x,z0,z1]of[[91.6,118.4,121],[100.6,118.4,121]]){box(.5,.42,z1-z0-.5,gr,x,L,(z0+z1)/2);box(.6,.12,z1-z0,gr,x,L+.42,(z0+z1)/2);solid(x-.3,x+.3,z0,z1,L-1,L+.55)}
  for(const[a,b]of[[54.6,85.6],[102.6,131.4]])for(const x of[90.45,102.55]){const m=(a+b)/2;hedge(x,a+.1,x+.6,m-1.6,.7);hedge(x,m+1.6,x+.6,b-.1,.7)}
  hedge(91.4,54.7,102.2,55.3,.7);hedge(91.4,130.7,102.2,131.3,.7);
  // hedges and shrubs under the wings of the two dormitories, the shrub bed and the bed under John Jay's lounge windows
  for(const[a,b]of[[47.6,58.8],[77,89.1],[97.8,109.2],[127.4,135.2]]){hedge(105.95,a,106.55,b,.9);for(let q=a+1.6;q<b-1;q+=3.1)sphere(.75,hedgeM,107.7,L+.55,q,{s:[1,.85,1]})}
  for(const[x,z,r]of[[63,110.8,.9],[67,110.6,.7],[70,110.9,1],[72.6,110.7,.9],[78,110.9,.7],[83,110.6,.8],[69,136.6,1],[73.5,137,1.1],[78,136.4,.9],[82.5,137,1.1],[86,136.4,.9],[86.6,49,1.5]])sphere(r,hedgeM,x,L+r*.7,z,{s:[1,.85,1]});
  hedge(66.3,133,87.9,133.6,.8);
  // the kerb round the terrace lawn and the four stone benches along its south side
  for(const[a,b,c,d]of[[68.4,116.2,83.8,116.5],[68.4,126.5,83.8,126.8],[68.4,116.2,68.7,126.8],[83.5,116.2,83.8,126.8]])box(c-a,.16,d-b,gran,(a+c)/2,L,(b+d)/2);
  for(const x of[69.8,73.9,78,82.4]){box(2.3,.1,.5,gr,x,L+.4,130.3);for(const s of[-1,1])box(.3,.4,.42,gr,x+s*.8,L,130.3);solid(x-1.15,x+1.15,130.05,130.55,L-1,L+.5)}}
 // ---- campus lamps along the walks of the quad
 lamps([[89,47.6],[104.4,47.6],[88.9,60],[88.9,74],[105.2,60],[105.2,74],[90.6,88.6],[101.4,88.6],[90.6,97.2],[101.4,97.2],[88.9,108],[88.9,122],[105.2,108],[105.2,122],[89.2,133.4],[103.7,133.4],[76,113.6],[76,129]]);
 if(DEV){const sd=[1,2,3,6,8,12,14,17,21,22,23,27,31,33,37,41,4,9,13,19,26,29,35,39];sd.forEach((k,i)=>{const x=66+(i%8)*7.5,y=(i/8|0)*15;run([x,100],[x+7.4,100],y+50,y+64,{kind:1,color:HB,seed:k,fh:4.575,bay:3.7,base:.76,n:3})})}
 flush()}
