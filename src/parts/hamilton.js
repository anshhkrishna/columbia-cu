// The Van Amringe Quadrangle: the Hamilton statue's pedestal, the Van Amringe Memorial, the gravel plots, benches, hedges and lamps.
// Hamilton Hall is in hamilton-hall.js; Hartley, Wallach and John Jay are in hamilton-dorms.js.
import {THREE,add,box,cyl,lathe,prism,solid,inst,range,M4,lines as txt,decal as dec,lamps,put,far,gran,brick,bronze,iron,dark,globe,hedgeM,stone,plain,addSolid} from '../kit.js';
import {joint,hedge,leafy,L,PI,flush,shrub,gravel} from './hamilton-kit.js';
// the four halls are built by hand: the survey outlines lose Hartley's and Wallach's courts and John Jay's low dining wing
export const drop=[/^(Hamilton|Hartley|Wallach|John Jay) Hall$/];
export const slabs=[
 // the floor of the Van Amringe Memorial (its four round steps are drawn in build; the `look` slabs only carry your feet up them)
 {x0:94.1,x1:97.7,z0:90.7,z1:94.3,y0:L+.5},
 ...[[4.3,.13],[3.9,.26],[3.5,.39],[3.1,.52]].flatMap(([r,h])=>[[.93,.38],[.7,.7],[.38,.93]].map(([a,b])=>({x0:95.9-r*a,x1:95.9+r*a,z0:92.5-r*b,z1:92.5+r*b,y0:L+h,look:1})))];
export const places=[['Van Amringe Memorial',95.9,92.5,11,'Ten granite columns and a bust of John Howard Van Amringe, dean of Columbia College until 1910. Dedicated at Commencement 1918.'],
 ['Van Am Quad',96,70,16,'The quadrangle between Hamilton, Hartley, Wallach and John Jay. Its two lawns were laid with gravel and picnic tables in 2011.']];
export const stops=[['Van Am Quad',96.5,110,0]];
export const trees=[[93,58.5,13,0],[100,57.5,14,1],[101,64,12,0],[94.4,68.5,14,3],[100,73,13,1],[101.2,79.5,12,0],[94,80.5,13,3],[100.6,105.6,12,1],[93.2,112.5,11,0],[100,117.5,12,3],[93.6,125.5,12,1],[100.8,128.5,11,0]];
export function paint(g,{R,Gs,Br,Cn}){
 // the two plots of the quad: sand-coloured gravel inside a planted edge
 for(const[a,b]of[[54.6,85.6],[102.6,128.6]]){R(Gs,90.4,a,103.2,b);R(Cn,91.4,a+1,102.2,b-1)}
 // openings in the lawn hedges
 R(Br,59,59.5,61.2,61.6);R(Br,63.1,87.8,65.1,91);R(Br,72.6,93.6,75.1,95.8);
 // the brick terrace west of John Jay with its kerbed lawn, the shrub bed north of it, the bed under the lounge windows
 R(Br,64,112.7,89.6,131.6);R(Cn,68.4,116.2,83.8,126.8);R(Gs,68.75,116.55,83.45,126.45);R(Gs,60,109.2,88.2,112.5);R(Gs,66.3,133,87.9,139.6);
 // beds under the wings of Hartley and Wallach
 for(const[a,b]of[[47.6,58.8],[77,89.1],[97.8,109.2],[127.4,135.2]])R(Gs,105.9,a,108.8,b)}
// a palmette of the memorial's cresting, and the pale stone of its benches
const palm=()=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape([[-.08,0],[-.15,.07],[-.13,.17],[-.08,.2],[0,.31],[.08,.2],[.13,.17],[.15,.07],[.08,0]].map(p=>new THREE.Vector2(...p))),{depth:.06,bevelEnabled:false});g.translate(0,0,-.03);return g},lawnst=stone(5,'#b5ab98',{scale:.3,k:.4,bump:.25,flood:.1});
export default function build(){
 const gr=stone(5,'#a39c90',{scale:.3,k:.5,bump:.35,flood:.1}),marb=plain('#16241e',.22,.1,'hammarb'),teal=plain('#3a595b',.6,0,'hamteal');teal.side=THREE.DoubleSide;
 // ---- pedestal of the Hamilton statue at the head of the forecourt steps (the bronze figure is cast in life.js, feet at y .2)
 {const L=-1.7,x=95.5,z=46.9;box(1.75,.9,1.75,gran,x,L-.6,z);box(1.4,.22,1.4,gran,x,L+.3,z);box(1.12,.12,1.12,gran,x,L+.52,z);box(.98,.96,.98,gran,x,L+.64,z);box(1.08,.07,1.08,gran,x,L+1.6,z);box(1.24,.12,1.24,gran,x,L+1.67,z);box(1.1,.05,1.1,gran,x,L+1.79,z);box(.92,.07,.92,bronze,x,L+1.83,z);
  far(80,()=>{for(const s of[-1,1]){for(const[w,h,dx,y]of[[.72,.03,0,L+.75],[.72,.03,0,L+1.46],[.03,.74,.36,L+.75],[.03,.74,-.36,L+.75]]){box(w,h,.03,gran,x+dx,y,z+s*.495);box(.03,h,w,gran,x+s*.495,y,z+dx)}}});txt(['HAMILTON'],.62,.12,x,L+1.14,z+.505,0,250);solid(x-.85,x+.85,z-.85,z+.85,L-1,L+4)}
 // ---- Van Amringe Memorial (1918): ten plain granite columns under a low shingled dome, the dean's bust on dark green marble
 {const x=95.9,z=92.5,y=L,yc=y+.52,ye=yc+4.2,V=a=>a.map(q=>new THREE.Vector2(...q));
  lathe([[.001,0],[4.3,0],[4.3,.13],[3.9,.13],[3.9,.26],[3.5,.26],[3.5,.39],[3.1,.39],[3.1,.52],[.001,.52]],gr,x,y,z,72);
  // a shadow line where each round step meets the one below
  far(120,()=>[4.3,3.9,3.5,3.1].forEach((r,i)=>add(new THREE.CylinderGeometry(r+.006,r+.006,.022,72,1,true),joint,x,y+.13*i+.012,z)));
  const C=range(0,9,10).map(i=>{const a=(i+.5)*PI/5;return[x+2.3*Math.sin(a),yc,z+2.3*Math.cos(a)]});
  inst(new THREE.LatheGeometry(V([[.3,0],[.3,.08],[.26,.1],[.29,.16],[.24,.2],[.235,.3],[.23,1.4],[.2,3.82],[.2,3.88],[.225,3.9],[.225,3.95],[.2,3.97],[.2,4.02],[.28,4.09],[.28,4.1],[.001,4.1]]),20),gr,C);inst(new THREE.BoxGeometry(.6,.1,.6),gr,C.map((c,i)=>[c[0],yc+4.15,c[2],(i+.5)*PI/5]));C.forEach(c=>solid(c[0]-.24,c[0]+.24,c[2]-.24,c[2]+.24,y,y+4));
  // entablature (the frieze carries the dedication), dentils, cresting of palmettes and lion heads, dome and finial
  lathe([[2,0],[2.62,0],[2.62,.22],[2.66,.24],[2.66,.34],[2.6,.36],[2.6,.84],[2.66,.88],[2.66,1.02],[2.9,1.06],[2.98,1.2],[2.98,1.28],[2.5,1.34],[2,1.34]],gr,x,ye,z,72);
  const dome=[];for(let k=0;k<=9;k++){const t=k/9*1.4,r=2.5*Math.cos(t)+.12,h=1.34+1.75*Math.sin(t)/Math.sin(1.4);dome.push([r+.05,h],[r+.05,h+.05])}dome.push([.42,3.14],[.3,3.21],[.2,3.21],[.24,3.33],[.12,3.43],[.001,3.45]);lathe(dome,gr,x,ye,z,48);
  add(new THREE.SphereGeometry(2.14,40,12,0,PI*2,0,1.3),teal,x,ye-.62,z);add(new THREE.SphereGeometry(.26,16,8,0,PI*2,PI/2,PI/2),globe,x,ye+.95,z);cyl(.02,.02,.5,iron,x,ye+.95,z,6);
  // overlapping round-ended stone shingles, ten courses
  far(150,()=>{for(let k=0;k<10;k++){const t=(k+.35)/10*1.36,r=2.5*Math.cos(t)+.18,h=1.36+1.78*Math.sin(t)/Math.sin(1.4),t2=t+.14,sl=Math.atan2(2.5*(Math.cos(t)-Math.cos(t2)),1.78*(Math.sin(t2)-Math.sin(t))),n=Math.max(8,Math.round(34*Math.cos(t))),w=PI*2*r/n;inst(new THREE.CylinderGeometry(w*.49,w*.49,.05,7,1).rotateX(PI/2).scale(1,.36/w*1.05,1).rotateX(-sl),gr,Array.from({length:n},(_,i)=>{const a=(i+(k%2)/2)/n*PI*2;return[x+r*Math.sin(a),ye+h+.08,z+r*Math.cos(a),a]}))}});
  far(150,()=>{const D=[],A=[],H=[];for(let i=0;i<96;i++){const a=i/96*PI*2;D.push([x+2.7*Math.sin(a),ye+.95,z+2.7*Math.cos(a),a])}for(let i=0;i<60;i++){const a=i/60*PI*2;(i%2?H:A).push([x+2.93*Math.sin(a),ye+1.28,z+2.93*Math.cos(a),a])}
   inst(new THREE.BoxGeometry(.1,.13,.12),gr,D);inst(palm(),gr,A);inst(new THREE.SphereGeometry(.085,8,6).scale(1.15,1,.8).translate(0,.1,0),gr,H);lathe([[2.86,1.28],[2.9,1.28],[2.9,1.46],[2.86,1.48]],gr,x,ye,z,60)});
  far(110,()=>{const c=document.createElement('canvas');c.width=4096;c.height=64;const q=c.getContext('2d'),t='HONORED·AND·BELOVED·BY·GENERATIONS·OF·COLUMBIA·STUDENTS·HIS·LIFE·AND·INFLUENCE·WILL·BE·EXAMPLE·AND·INSPIRATION·TO·THOSE·WHO·COME·AFTER···';q.font="600 44px Georgia,'Times New Roman',serif";q.textAlign='center';q.textBaseline='middle';[...t].forEach((ch,i)=>{const X=(i+.5)*4096/[...t].length;q.fillStyle='#fff7';q.fillText(ch,X+1.5,35);q.fillStyle='#1a1510';q.fillText(ch,X,33)});
   const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const m=new THREE.Mesh(new THREE.CylinderGeometry(2.612,2.612,.46,96,1,true),new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:1,opacity:.9,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,ye+.6,z);m.rotation.y=3.49;put(m)});
  // the bust, looking north to Hamilton Hall, and the words set in the floor round it
  {const ph=1.52,bz=yc+ph;box(.66,.1,.66,marb,x,yc,z);box(.56,.08,.56,marb,x,yc+.1,z);cyl(.25,.25,ph-.26,marb,x,yc+.18,z,8,{ry:PI/8});box(.52,.08,.52,marb,x,bz-.08,z);solid(x-.35,x+.35,z-.35,z+.35,y,y+3);
   // the dean in his gown: socle, chest cut off square below, shoulders, lapels, tie; a bald domed head with moustache and side whiskers
   const S=(r,X,Y,Z,sx,sy,sz,o={})=>add(new THREE.SphereGeometry(r,16,12),bronze,x+X,bz+Y,z-Z,{s:[sx,sy,sz],...o});
   lathe([[.001,0],[.19,0],[.2,.03],[.17,.06],[.12,.1],[.115,.15],[.15,.19],[.15,.21],[.001,.21]],bronze,x,bz,z,24);
   add(new THREE.CylinderGeometry(.345,.27,.3,24),bronze,x,bz+.36,z,{s:[1,1,.62]});S(.33,0,.5,0,1.02,.52,.62);for(const s of[-1,1]){S(.13,s*.225,.475,-.01,1.05,.95,1.05);add(new THREE.CylinderGeometry(.035,.05,.36,8),bronze,x+s*.075,bz+.45,z-.19,{rz:s*.42,s:[1.5,1,.6]})}
   box(.055,.2,.03,bronze,x,bz+.46,z-.21);cyl(.085,.11,.16,bronze,x,bz+.6,z,16);S(.125,0,.86,0,.93,1.2,1.08);S(.1,0,.79,.045,.95,.95,.85);S(.03,0,.85,.135,.8,1.5,1);for(const s of[-1,1]){S(.035,s*.05,.805,.128,1.6,.75,.8,{rz:-s*.35});S(.05,s*.088,.755,.085,.75,1.5,.9);S(.03,s*.122,.86,-.005,.45,1.25,.9);S(.02,s*.045,.9,.115,1.5,.5,.6)}}
  far(60,()=>dec((q,W)=>{q.translate(W/2,W/2);q.fillStyle='#2a2520';q.textAlign='center';q.textBaseline='middle';const ringT=(t,r,px)=>{q.font=`600 ${px}px Georgia,serif`;const n=t.length;[...t].forEach((ch,i)=>{const a=(i+.5)/n*PI*2;q.save();q.rotate(a);q.fillText(ch,0,-r);q.restore()})};ringT('JOHN·HOWARD·VAN·AMRINGE···BELOVED·DEAN·OF·COLUMBIA·COLLEGE···',430,40);ringT('THE·LIGHT·HE·LEAVES·BEHIND·HIM·SHINES·UPON·THE·PATHS·OF·MEN···',350,40)},1024,1024,3.6,3.6,x,yc+.015,z,0,{rx:-PI/2}));
  // the two inscribed stone benches that face the memorial from the north and the south
  const pf=[[.36,0],[.36,.33],[.42,.35],[.42,.44],[.12,.45],[-.06,.54],[-.2,.94],[-.2,1.04],[-.28,1.12],[-.38,1.1],[-.42,1],[-.38,.88],[-.32,.7],[-.32,0]],pe=pf.map(([a,b],i)=>[a+(a>0?.05:-.03),b+(b>.5?.05:b>.3?.07:0)]);
  const sb=(bx,bz,ry,len)=>{const p=M4(bx,bz,ry);prism(pf,len-.4,lawnst,...p(0,y,0),{ry:ry-PI/2});for(const s of[-1,1])prism(pe,.2,lawnst,...p(s*(len/2-.1),y,0),{ry:ry-PI/2});const a=p(-len/2,0,-.42),b=p(len/2,0,.42);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-1,y+1.1)};
  sb(x,86.4,0,4.2);sb(96.3,100.4,PI,4.8);
  // the Class of 1952 marker on the lawn to the south-west, and the Lenape plaque on its stone
  box(.6,.34,.42,gr,83,y,96.2,{ry:.5});box(.44,.02,.3,bronze,83,y+.34,96.2,{ry:.5});cyl(.5,.62,.62,gran,85.3,y,111,7);box(.52,.02,.38,bronze,85.3,y+.62,111,{rx:.0})}
 // ---- the plots: clipped hedges on their long sides, picnic tables on the gravel, stone benches in the south plot
 for(const[a,b]of[[54.6,85.6],[102.6,128.6]])box(10.8,.03,b-a-2,gravel,96.8,L,(a+b)/2,{noShadow:true});
 {const tb=(x,z,ry)=>{const p=M4(x,z,ry);box(1.8,.05,.78,iron,...p(0,L+.72,0),{ry});for(const s of[-1,1]){box(1.8,.045,.29,iron,...p(0,L+.43,s*.68),{ry});for(const e of[-.66,.66]){box(.06,.72,.06,iron,...p(e,L,s*.22),{ry,rx:s*.3});box(.05,.05,1.5,iron,...p(e,L+.38,0),{ry})}}solid(x-.9,x+.9,z-.9,z+.9,L-1,L+.6)};
  for(const[x,z,r]of[[94,62,0],[99.5,67.5,PI/2],[95,74.5,0],[99.3,81.5,0],[94.5,108,PI/2],[99.6,112.5,0],[95.5,123.5,0]])tb(x,z,r);
  for(const[x,z0,z1]of[[91.9,63.8,66.4],[91.9,73.4,76],[101.3,63.8,66.4],[101.3,73.4,76],[91.9,108.8,111.4],[100.9,109.2,111.8],[91.9,118.4,121],[100.9,118.4,121]]){box(.5,.42,z1-z0-.5,gr,x,L,(z0+z1)/2);box(.6,.12,z1-z0,gr,x,L+.42,(z0+z1)/2);solid(x-.3,x+.3,z0,z1,L-1,L+.55)}
  for(const[a,b]of[[54.6,85.6],[102.6,128.6]])for(const x of[90.45,102.55]){const m=(a+b)/2;hedge(x,a+.1,x+.6,m-1.6,.7);hedge(x,m+1.6,x+.6,b-.1,.7)}
  // the thick clipped hedges right round Hamilton Lawn and the smaller lawn south of it, with their brick openings (aerial photo)
  for(const[a,b,c,d]of[[59.4,44.9,82,45.8],[59.4,44.9,60.3,59.5],[59.4,61.6,60.3,89.1],[59.4,88.2,63.1,89.1],[65.1,88.2,81.2,89.1],[83.3,50.4,84.2,86],[59.4,94.2,72.6,95.1],[75.1,94.2,84.4,95.1],[59.4,94.2,60.3,109],[83.5,94.2,84.4,109],[59.4,108.1,84.4,109]])hedge(a,b,c,d,.95);
  box(4.55,.95,.9,hedgeM,82.4,L,87.15,{ry:.795});leafy(82.4,87.15,4.5,.9,.95,.795);addSolid([[80.8,88.4],[83.6,85.6],[84.2,86.2],[81.4,89]],L-1,L+.95);
  // the two stone blocks where the lawn meets Hamilton's forecourt
  for(const x of[82.6,85.2]){box(1,.55,.7,gr,x,L,x<84?46.3:45.4);solid(x-.5,x+.5,x<84?45.95:45.05,x<84?46.65:45.75,L-1,L+.6)}
  
  // hedges and shrubs under the wings of the two dormitories, the shrub bed and the bed under John Jay's lounge windows
  for(const[a,b]of[[47.6,58.8],[77,89.1],[97.8,109.2],[127.4,135.2]]){hedge(105.95,a,106.55,b,.9);for(let q=a+1.6;q<b-1;q+=3.1)shrub(107.7,L,q,.8)}
  for(const[x,z,r]of[[63,110.8,.9],[67,110.6,.7],[70,110.9,1],[72.6,110.7,.9],[78,110.9,.7],[83,110.6,.8],[69,136.6,1],[73.5,137,1.1],[78,136.4,.9],[82.5,137,1.1],[86,136.4,.9],[85.7,48.6,1.3]])shrub(x,L,z,r,x===72.6||x===78);
  // the planted bed behind the memorial's north bench
  for(const[x,z,r]of[[93.4,84.6,.55],[94.6,84.2,.7],[96,84.5,.6],[97.3,84.1,.72],[98.6,84.6,.55]])shrub(x,L,z,r,x===96);
  hedge(66.3,133,87.9,133.6,.8);
  // the kerb round the terrace lawn and the four stone benches along its south side
  for(const[a,b,c,d]of[[68.4,116.2,83.8,116.5],[68.4,126.5,83.8,126.8],[68.4,116.2,68.7,126.8],[83.5,116.2,83.8,126.8]])box(c-a,.16,d-b,gran,(a+c)/2,L,(b+d)/2);
  for(const x of[69.8,73.9,78,82.4]){box(2.3,.1,.5,gr,x,L+.4,130.3);for(const s of[-1,1])box(.3,.4,.42,gr,x+s*.8,L,130.3);solid(x-1.15,x+1.15,130.05,130.55,L-1,L+.5)}}
 // ---- campus lamps along the walks of the quad
 lamps([[87.9,52],[105,52],[88.9,60],[88.9,74],[105.2,60],[105.2,74],[90.6,88.6],[101.4,88.6],[90.6,97.2],[101.4,97.2],[88.9,108],[88.9,122],[105.2,108],[105.2,122],[89.2,133.4],[103.7,133.4],[76,113.6],[76,129]]);
 flush()}
