// College Walk between its gates (the gates themselves are in college-walk-gates.js): West 116th Street, closed to traffic in 1953.
// The carriage way of hexagonal asphalt blocks, the two herringbone brick walks, eight lawn panels inside granite kerbs and
// post-and-chain (the four in front of Low are open grass, the outer four are planted with lindens), three crossings,
// the pink granite benches at the ends of the outer lawns, the granite base of Dodge and Kent along the north walk with its
// grilled windows and the Miller Theatre poster cases, bins, bicycle racks, drain covers, map boards and blue-light phones.
// Lawn and path edges are measured from the 2024 orthophoto. Lamps, trees and wooden benches are placed in main.js.
import {THREE,add,box,cyl,bar,solid,inst,decal,far,smooth,step,glass,globe,iron,alu,stone,plain,pmat,groundAt} from '../kit.js';

// ---- the numbers everything hangs on
const GW=-107,GE=125.5;                                   // the two gate lines
const KW=-116.55,KE=134.98,AP=114.3;                       // kerbs of Broadway and Amsterdam (just outside the street lamps); where the hexagons give way to concrete at the Amsterdam end
const LX=[[-103.4,-39.1],[-32.5,4.6],[14.7,51.2],[57.4,121]],LZ=[[-3.5,3.1],[9.8,16.5]];   // the lawns: four along, two across
const RZ=[3.3,9.6];                                       // the carriage way
const WN=-6,WS=21;                                        // north wall (the granite base of Dodge and Kent) and the South Field edge
const STAIRS=[[-60,-50],[67,77]];                         // the ground file's two flights down from the upper campus, across the north walk
const gy=(x,z)=>groundAt(x,z).h;
const KB=.2,KH=.15;                                       // lawn kerb: width, height above the paving

// ---- materials (options kept equal to the kit's own, so they share its compiled programs)
const G5={scale:.3,k:.5,bump:.3},gran=stone(5,'#a39d92',G5),pg=stone(5,'#bda593',G5),jm=stone(5,'#8a8070',G5),ci=stone(5,'#3b3a37',G5),
 chn=plain('#151a19',.5,.4),bk=plain('#14181a',.5,.4),bin=plain('#1d2320',.5,.4),blu=plain('#142a5c',.8),leafA=plain('#3c5226',.8),leafB=plain('#50682f',.8),
 cy1=plain('#8c1f1b',.5,.4),cy2=plain('#2f5b52',.5,.4),
 lamp=pmat('cwbluelamp',{params:{color:'#5d86ff',roughness:.3},body:'gE=vec3(.25,.45,1.)*(.35+uNight*3.);'});

// the walks run on to the walls of Pulitzer and Hamilton (the ground file puts the South Field steps there)
export const slabs=[{x0:-107.2,x1:-97,z0:21,z1:23.6,y0:-1.73,y1:-1.1,ax:'x'},{x0:-97,x1:-44.6,z0:21,z1:23.6,y0:-1.1},{x0:65.2,x1:127.8,z0:21,z1:22.95,y0:-1.1}];
// the pavements outside both gates meet the Walk without a step: the Amsterdam side is brought to the level of the Walk
// and eased down to the avenue, the Broadway side is lifted to the foot of the ramp
export const level=[[129,-6,136,21,-1.14],[129,-11,136,-9,-.7,'min'],[139,-6,141,-4,-1,'min'],[139,4,141,6,-1.45,'max'],[139,9,141,11,-1.65,'max'],[139,14,141,21,-1.82,'max'],
 [-121,4,-119,11,-2.5,'max'],[-121,14,-119,16,-2.52,'max'],[-121,19,-119,21,-2.55,'max'],[-116,-6,-114,21,-2.23,'max'],[-111,-6,-109,21,-1.92,'max'],
 [-106,19,-104,21,-1.8,'max'],[124,19,126,21,-1.16,'max']]   // the corner by the fence, so the pavement does not fall away at z=21;

export function paint(g,{R,poly,Gs,Br,Gn,As,Wt,Cn}){
 // the avenues' roadways run straight past the gates (the survey's footpath for the Walk is drawn out into them)
 R(As,-127.5,.5,KW,12.4);R(As,KE,.5,147,12.4);R(As,-118.6,-10,KW,22);R(As,KE,-10,136,22);
 // the ends of the four crossings, up to the kerbs
 for(const[a,b]of[[-7.2,-4.1],[16.4,19.4]])for(const x of[-118.2,-117.2])R(Wt,x,a,x+.5,b);R(Wt,135.35,-6.8,135.85,-3.7);R(Wt,135.35,15.6,135.85,18.3);
 // brick pavements of the avenues in front of the gates, and brick from wall to wall inside
 R(Br,KW,-10,GW,22);R(Br,GE,-10,KE,22);R(Br,GW,WN,GE,WS);R(Br,-107.2,WS,-44.6,23.6);R(Br,65.2,WS,127.8,22.95);
 // the carriage way, and the three crossings between the lawns
 R(Gn,GW,RZ[0],AP,RZ[1]);for(let i=0;i<3;i++)R(Gn,LX[i][1],LZ[0][0],LX[i+1][0],LZ[1][1]);
 // concrete driveway aprons, splayed at the kerbs
 g.fillStyle=Cn;poly([[KW,2.1],[KW+1,3.1],[GW,3.1],[GW,9.8],[KW+1,9.8],[KW,10.8]]);g.fill();poly([[KE,1.8],[KE-1,2.8],[126,2.8],[126,RZ[0]],[AP,RZ[0]],[AP,RZ[1]],[126,RZ[1]],[126,9.7],[KE-1,9.7],[KE,10.7]]);g.fill();
 // lawns
 for(const[a,b]of LX)for(const[e,f]of LZ)R(Gs,a,e,b,f);
 // the two flights of the ground file keep their stone
 for(const[a,b]of STAIRS)if(gy((a+b)/2,-2)>-.9)R(Cn,a,WN,b,2);
}

export default function build(){
 const BOX=new THREE.BoxGeometry(1,1,1);
 const decalMap=(draw,here,x,y,z,ry)=>decal((g,W,H)=>{g.here=here;draw(g,W,H)},1024,768,1.22,.92,x,y,z,ry,{opaque:true,rough:.5});
 const onStair=(x,z)=>STAIRS.some(([a,b])=>x>a-.3&&x<b+.3&&z<2.2)&&gy(x,Math.min(z,1.5))>-.95;
 // a kerb or band along x at z, following the ramp at the Broadway end and leaving out the stairs
 const alongX=(x0,x1,z,w,h,m)=>{const cuts=[x0];if(x0<-97&&x1>-97)cuts.push(-97);for(const[a,b]of STAIRS)if(z<2.2&&gy((a+b)/2,-2)>-.9){if(a>x0&&a<x1)cuts.push(a);if(b>x0&&b<x1)cuts.push(b)}cuts.push(x1);cuts.sort((a,b)=>a-b);
  for(let i=0;i<cuts.length-1;i++){const a=cuts[i],b=cuts[i+1],xm=(a+b)/2;if(b-a<.05||onStair(xm,z))continue;const ya=gy(a+.01,5),yb=gy(b-.01,5),len=Math.hypot(b-a,yb-ya);add(BOX,m,xm,(ya+yb)/2+h-.15,z,{s:[len,.3,w],rz:Math.atan2(yb-ya,b-a)})}};
 const alongZ=(x,z0,z1,w,h,m)=>box(w,.3,z1-z0,m,x,gy(x,5)+h-.3,(z0+z1)/2);

 // ---- granite kerbs round the eight lawns; flush granite bands where the brick meets the carriage way and the crossings
 for(const[a,b]of LX)for(const[e,f]of LZ){alongX(a-KB,b+KB,e-KB/2,KB,KH,gran);alongX(a-KB,b+KB,f+KB/2,KB,KH,gran);alongZ(a-KB/2,e,f,KB,KH,gran);alongZ(b+KB/2,e,f,KB,KH,gran)}
 for(let i=0;i<3;i++)for(const z of[LZ[0][0]-KB/2,LZ[1][1]+KB/2])alongX(LX[i][1]+KB,LX[i+1][0]-KB,z,KB,.024,gran);
 for(const z of[RZ[0]-.1,RZ[1]+.1]){alongX(GW+.2,LX[0][0]-KB,z,KB,.024,gran);alongX(LX[3][1]+KB,GE-.2,z,KB,.024,gran)}

 // ---- the avenues' granite kerbs in front of the gates, dropped at the driveways
 for(const[x,d]of[[KW,-1],[KE,1]])for(let a=-10;a<22;a+=2){const b=a+2,h=a>=2&&b<=10?.022:.055,ya=gy(x-d*.3,a),yb=gy(x-d*.3,b);if(Math.max(ya,yb)>1)continue;add(BOX,gran,x+d*.09,(ya+yb)/2+h-.15,(a+b)/2,{s:[.18,.3,Math.hypot(2,yb-ya)],rx:Math.atan2(ya-yb,2)})}

 // ---- post and chain inside the kerbs
 {const PO=[],sp=2.5,H=.74;
  const span=(a,b)=>{const n=5;for(let q=0;q<n;q++){const t0=q/n,t1=(q+1)/n,sg=t=>H-.2*4*t*(1-t);bar([a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0+sg(t0),a[2]+(b[2]-a[2])*t0],[a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1+sg(t1),a[2]+(b[2]-a[2])*t1],.011,chn,3)}};
  const side=(x0,z0,x1,z1)=>{const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/sp));let prev=null;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;if(onStair(x,z)){prev=null;continue}const p=[x,gy(x,5),z];if(i<n)PO.push(p);if(prev)far(130,()=>span(prev,p));prev=p}};
  for(const[a,b]of LX)for(const[e,f]of LZ){const o=.32;side(a+o,e+o,b-o,e+o);side(b-o,e+o,b-o,f-o);side(b-o,f-o,a+o,f-o);side(a+o,f-o,a+o,e+o)}
  far(220,()=>{inst(new THREE.LatheGeometry([[.045,0],[.045,.04],[.028,.07],[.026,.74],[.04,.76],[.046,.83],[.036,.87],[.001,.885]].map(p=>new THREE.Vector2(...p)),7),iron,PO)})}

 // ---- the north wall. Where the ground file's upper terrace ends along the walk, its face stands for the granite base of Dodge and Kent:
 // a plinth, drafted courses, a roll moulding under the first floor, and the grilled windows of the ground storey
 const ST=STAIRS.filter(([a,b])=>gy((a+b)/2,-2)>-.9),
  face=x=>{for(let z=WN;z>-9.6;z-=.1)if(gy(x,z-.06)>3)return z;return -8.6},FW=face(-80),FE=Math.max(face(98),-8.75),wz=x=>x<0?FW:FE;   // the wall stands wherever the terrace ends
 {const JV=[],GB=[];let segs=[[-108,-44],Math.abs(face(63)-FE)<.05?[61,128]:[65.2,127.8]];for(const[a,b]of ST)segs=segs.flatMap(([p,q])=>a>p&&b<q?[[p,a-.02],[b+.02,q]]:[[p,q]]);
  for(const[a,b]of segs){const z=wz(a),len=b-a,xm=(a+b)/2;box(len,2.45,.1,step,xm,-2.6,z+.05);box(len,.07,.14,step,xm,-.15,z+.07);
   add(new THREE.CylinderGeometry(.17,.17,len,12),smooth,xm,3.72,z+.05,{rz:Math.PI/2});box(len,.1,.1,smooth,xm,3.46,z+.05);box(len,.36,.16,smooth,xm,3.94,z+.08);
   far(160,()=>{for(let y=.45;y<3.4;y+=.6)box(len,.012,.02,jm,xm,y,z-.004)});
   for(let r=0;r<6;r++)for(let x=a+(r%2?.8:1.6);x<b-.2;x+=1.6)JV.push([x,.15+r*.6,z-.004]);
   // windows, one to a bay
   for(let x=a+2.4;x<b-1.4;x+=4.25){if(a<-100&&x<-96)continue;box(1.5,1.9,.03,glass,x,.55,z+.012);for(const q of[-1,1])box(.09,1.9,.05,step,x+q*.79,.55,z+.025);box(1.67,.09,.05,step,x,2.45,z+.025);box(1.8,.12,.13,step,x,.43,z+.065);
    far(120,()=>{for(const[h,o]of[[.68,.15],[.95,.17],[1.4,.1],[1.85,.08],[2.3,.08]]){box(1.5,.045,.02,iron,x,h,z+o);for(const q of[-1,1])box(.02,.045,o,iron,x+q*.74,h,z+o/2)}});for(let k=0;k<11;k++)GB.push([x-.7+k*.14,.6,z])}}
  far(120,()=>{inst(new THREE.BoxGeometry(.012,.6,.02),jm,JV);{const c=new THREE.CatmullRomCurve3([[0,0,.12],[0,.12,.175],[0,.4,.185],[0,.75,.11],[0,1.1,.09],[0,1.8,.09]].map(p=>new THREE.Vector3(...p)));inst(new THREE.TubeGeometry(c,7,.017,4,false),iron,GB)}});
  // vents low in the plinth, and a camera on a bracket over the poster cases
  far(110,()=>{const V=[];for(const x of[-92.9,-88.4,-75.4,-67.2,82.4,93.2,104.6]){const z=wz(x)+.1,y=gy(x,-5)+.06;box(1,.34,.03,bk,x,y,z+.01);for(let i=0;i<15;i++)V.push([x-.45+i*.0643,y+.17,z+.028])}inst(new THREE.BoxGeometry(.018,.3,.012),iron,V);
   const x=-97.9,z=wz(x),y=2.75;box(.16,.22,.05,bk,x,y-.05,z+.03);bar([x,y+.06,z+.03],[x,y+.12,z+.5],.022,bk,6);cyl(.09,.09,.1,bk,x,y+.02,z+.52,12);add(new THREE.SphereGeometry(.085,12,8),glass,x,y+.01,z+.52)})}

 // the ends of the terrace towards the two avenues get the same granite face
 for(const[x,d]of[[-108,-1],[128,1]]){const z0=-9.95,z1=wz(x)+.1,len=z1-z0;if(len<1.5)continue;const zm=(z0+z1)/2;box(.1,2.45,len,step,x+d*.05,-2.6,zm);box(.14,.07,len,step,x+d*.07,-.15,zm);add(new THREE.CylinderGeometry(.17,.17,len+.1,12),smooth,x+d*.05,3.72,zm+.05,{rx:Math.PI/2});box(.1,.1,len,smooth,x+d*.05,3.46,zm);box(.16,.36,len+.06,smooth,x+d*.08,3.94,zm+.03);
  far(160,()=>{for(let r=0;r<6;r++){if(r)box(.02,.012,len,jm,x-d*.004,-.15+r*.6,zm);for(let z=z0+(r%2?.8:1.6);z<z1-.2;z+=1.6)box(.02,.6,.012,jm,x-d*.004,-.15+r*.6,z)}})}

 // ---- the lighted cases on the wall: four of Miller Theatre's posters inside the Broadway gate, notice cases further along. One picture holds
 // every face, and the cases glow after dark
 {const cv=document.createElement('canvas');cv.width=2048;cv.height=864;const g=cv.getContext('2d'),W=409.6,H=864,POST=[['COMPOSER','PORTRAITS','#1d2f4d','#d9a441'],['EARLY','MUSIC','#5a1e23','#e8dcc0'],['JAZZ','','#103c39','#f0c05a'],['POP-UP','CONCERTS','#2a2a33','#e2574c']];
  g.textBaseline='middle';POST.forEach(([t1,t2,c1,c2],k)=>{g.save();g.beginPath();g.rect(k*W,0,W,H);g.clip();g.translate(k*W,0);g.fillStyle=c1;g.fillRect(0,0,W,H);g.strokeStyle=c2;g.globalAlpha=.55;for(let i=0;i<9;i++){g.lineWidth=5+i*2.5;g.beginPath();g.arc(W*(.2+.07*k),H*.62,40+i*46,-1.2+k*.5,1.1+k*.5+i*.12);g.stroke()}g.globalAlpha=1;
   g.fillStyle='#fff';g.font='700 40px Helvetica,Arial,sans-serif';g.fillText('MILLER THEATRE',28,70);g.font='18px Helvetica,Arial,sans-serif';g.fillText('AT COLUMBIA UNIVERSITY',30,106);g.fillRect(28,132,W-56,3);
   g.fillStyle=c2;g.font='700 60px Georgia,serif';g.fillText(t1,28,220,W-50);g.fillText(t2,28,292,W-50);g.fillStyle='#fff';g.font='19px Helvetica,Arial,sans-serif';g.fillText('Broadway at 116th Street',28,H-80);g.fillText('millertheatre.com',28,H-50);g.restore()});
  // the notice case: sheets pinned to a pale board
  g.save();g.translate(4*W,0);g.fillStyle='#d8d5ca';g.fillRect(0,0,W,H);[[26,40,170,240,'#f7f5ee'],[214,30,168,220,'#c9dcec'],[30,310,160,210,'#f1e3c4'],[214,280,165,250,'#f7f5ee'],[40,560,320,240,'#f4f2ea']].forEach(([x,y,w,h,c],i)=>{g.fillStyle='#0003';g.fillRect(x+4,y+5,w,h);g.fillStyle=c;g.fillRect(x,y,w,h);g.fillStyle=['#1d3f8c','#22324a','#7a2a24','#2c4a38','#1d3f8c'][i];g.fillRect(x+12,y+14,w-24,30);g.fillStyle='#6a6a68';for(let q=0;q<(h-80)/15;q++)g.fillRect(x+12,y+62+q*15,(w-24)*(.6+.4*Math.abs(Math.sin(q*2.3+i))),4)});g.restore();
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const cm=pmat('cwcase',{params:{map:t,roughness:.3},body:'gE=diffuseColor.rgb*uNight*1.5;'});
  const kase=(x,k,w=1.28)=>{const WZ=wz(x),y=k<4?gy(x,-5)+.3:-.5,h=k<4?2.05:1.65;box(w,h,.2,bk,x,y,WZ+.1);box(w+.08,.05,.28,bk,x,y+h,WZ+.14);for(const q of[-1,1])box(.05,h-.08,.03,alu,x+q*(w/2-.05),y+.04,WZ+.205);for(const q of[.05,h-.09])box(w-.06,.05,.03,alu,x,y+q,WZ+.205);
   const g2=new THREE.PlaneGeometry(w-.16,h-.18),uv=g2.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,(k+uv.getX(i))/5);add(g2,cm,x,y+h/2,WZ+.206,{noShadow:true})};
  for(let k=0;k<4;k++)kase(-104.4+k*1.6,k);for(const x of[-86.5,-73.7,-65.2,86.8,99.5,112.3])kase(x,4,1.15);
  solid(-105.1,-98.9,wz(-100),wz(-100)+.24,-3,1.5)}

 // ---- areaway gratings in granite frames at the foot of the wall
 far(120,()=>{const BR=[];for(const x of[-90.6,-84.4,-78,-69.4,84.7,91,97.4,110.2]){const y=gy(x,-5)+.012,z=wz(x)+.75;box(2.1,.016,1.2,gran,x,y,z);box(1.7,.02,.82,ci,x,y,z);for(let i=0;i<24;i++)BR.push([x-.82+i*.0713,y+.024,z])}inst(new THREE.BoxGeometry(.022,.012,.8),iron,BR)});

 // ---- the ivy bed under the lindens on the two outer lawns north of the carriage way
 // a mat of leaves drawn on one tile, with loose leaves standing out of it nearby
 {const S=512,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');g.fillStyle='#18210f';g.fillRect(0,0,S,S);let sd=5;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<900;i++){const x=rn()*S,y=rn()*S,a=rn()*6.283,r=11+rn()*9,l=.5+.5*(i/900),c=[[62,88,46],[72,98,52],[54,78,42],[80,104,58]][i%4].map(v=>v*l*(.85+rn()*.3)|0);for(const dx of[-S,0,S])for(const dy of[-S,0,S]){const X=x+dx,Y=y+dy;if(X<-24||X>S+24||Y<-24||Y>S+24)continue;g.save();g.translate(X,Y);g.rotate(a);g.fillStyle=`rgb(${c})`;g.beginPath();g.moveTo(-r*.55,0);g.quadraticCurveTo(-r*.5,-r*.85,r*.2,-r*.6);g.quadraticCurveTo(r*.7,-r*.3,r,0);g.quadraticCurveTo(r*.7,r*.3,r*.2,r*.6);g.quadraticCurveTo(-r*.5,r*.85,-r*.55,0);g.fill();g.strokeStyle='#ffffff20';g.lineWidth=1.2;g.beginPath();g.moveTo(-r*.5,0);g.lineTo(r*.85,0);g.stroke();g.restore()}}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;const m=pmat('cwivy',{params:{map:t,roughness:.85},body:'gAlb*=.55+.4*vn(vWP.xz*.6);'}),P=[],U=[],z0=LZ[0][0]+.02,z1=LZ[0][1]-.02;
  for(const[a,b]of[LX[0],LX[3]]){const cut=[a,...(a<-97?[-97]:[]),...ST.flatMap(([p,q])=>p>a&&q<b?[p,q]:[]),b];for(let i=0;i<cut.length-1;i++){const x0=cut[i],x1=cut[i+1];if(onStair((x0+x1)/2,0))continue;const y0=gy(x0+.01,5)+.065,y1=gy(x1-.01,5)+.065;for(const[x,y,z]of[[x0,y0,z0],[x0,y0,z1],[x1,y1,z0],[x1,y1,z0],[x0,y0,z1],[x1,y1,z1]]){P.push(x,y,z);U.push(x/1.7,z/1.7)}}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.computeVertexNormals();add(G,m,0,0,0,{noShadow:true})}
 {const v=[],L=(a,r,h,w)=>{const c=Math.cos(a),q=Math.sin(a),p=(d,s,y)=>[c*d-q*s,y,q*d+c*s],A=p(r*.2,0,h*.6),B=p(r*.62,w,h),C=p(r,0,h*.72),D=p(r*.62,-w,h);v.push(...A,...B,...C,...A,...C,...D)};for(let i=0;i<7;i++)L(i*2.4+.3*(i%2),.11+.04*(i%4),.07+.03*(i%3),.035);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(const[a,b]of[LX[0],LX[3]])for(let x0=a+.3;x0<b-.3;x0+=16){const x1=Math.min(b-.3,x0+16),A=[],B=[];for(let i=0;i<(x1-x0)*5.6*8.5;i++){const x=x0+rn()*(x1-x0),z=LZ[0][0]+.25+rn()*6.1;if(onStair(x,z))continue;const s=.8+rn()*.7;(rn()<.6?A:B).push([x,gy(x,5)-.01,z,rn()*6.28,s,s*(.7+rn()*.6),s])}far(48,()=>{if(A.length)inst(g,leafA,A);if(B.length)inst(g,leafB,B)})}}

 // ---- bicycle racks inside the Broadway railing with bicycles in them; litter bins by the lawn kerbs
 far(170,()=>{const x=-105.55;for(let k=0;k<6;k++){const z=.05+k*.52,y=gy(x,5);bar([x-.32,y-.02,z],[x-.32,y+.82,z],.022,alu,6);bar([x+.32,y+.02,z],[x+.32,y+.82,z],.022,alu,6);bar([x-.34,y+.82,z],[x+.34,y+.82,z],.022,alu,6)}
  far(90,()=>{const W=.335,tyre=[],hub=[],tw=new THREE.TorusGeometry(W,.02,6,26),sp=new THREE.CylinderGeometry(.0025,.0025,W*1.94,3);[[.17,0,0],[.7,1,1],[1.21,0,2],[1.75,1,3],[2.27,0,1]].forEach(([z,f,c],i)=>{const y=gy(x,5)+.03,s=f?-1:1,m=[bk,blu,cy1,cy2][c],P=(a,b,q=0)=>[x+.05*(i%3)+s*a,y+b,z+q],B=(a,b,r=.015,M=m)=>bar(P(...a),P(...b),r,M,6);
    for(const a of[-.52,.52]){add(tw,bk,...P(a,W+.02));for(let k=0;k<7;k++)add(sp,alu,...P(a,W+.02),{rz:k*Math.PI/7});cyl(.02,.02,.07,alu,...P(a,W+.02),6,{rx:Math.PI/2})}
    // frame: seat tube, top and down tubes, stays, fork; then saddle, bars, cranks, chain wheel
    B([-.08,.28],[-.2,.82]);B([-.17,.72],[.36,.78]);B([-.08,.28],[.38,.68],.018);for(const q of[-.045,.045]){B([-.08,.28,q*.6],[-.52,W+.02,q],.009);B([-.17,.72,q*.5],[-.52,W+.02,q],.008);B([.4,.62,q],[.52,W+.02,q],.011)}B([.4,.62],[.34,.94]);
    B([-.2,.82],[-.225,.93],.013,alu);box(.27,.05,.13,bk,...P(-.23,.93));bar(P(.4,.96,-.26),P(.4,.96,.26),.012,bk,6);B([.34,.94],[.4,.96],.012,bk);for(const q of[-1,1])bar(P(.4,.96,q*.26),P(.28,.95,q*.27),.015,bk,6);
    cyl(.09,.09,.008,alu,...P(-.08,.28,.05),14,{rx:Math.PI/2});for(const q of[-1,1]){bar(P(-.08,.28,q*.07),P(-.08+q*.12,.28-q*.12,q*.08),.008,alu,5);box(.09,.02,.08,bk,...P(-.08+q*.12,.27-q*.12,q*.12))}})});solid(x-.75,x+.75,-.1,2.75,-3,-.6)});
 {const BN=[[-78,-4.2],[-22,-4.2],[24,-4.2],[46,-4.2],[92,-4.2],[-64,17.2],[-12,17.2],[34,17.2],[82,17.2],[108,17.2],[123.9,13.1]].filter(p=>!onStair(p[0],p[1]));
  inst(new THREE.LatheGeometry([[.001,0],[.24,0],[.27,.05],[.27,.8],[.305,.84],[.27,.9],[.13,.98],[.001,.99]].map(p=>new THREE.Vector2(...p)),14),bin,BN.map(p=>[p[0],gy(p[0],p[1]),p[1]]));
  far(90,()=>inst(new THREE.CylinderGeometry(.275,.275,.02,14),iron,BN.flatMap(p=>[.25,.45,.65].map(h=>[p[0],gy(p[0],p[1])+h,p[1]]))));for(const p of BN)solid(p[0]-.27,p[0]+.27,p[1]-.27,p[1]+.27,-3,0)}

 // ---- drain grates along the carriage way, manhole covers in it and on the pavements
 far(110,()=>{const G=[],M=[],mg=new THREE.CylinderGeometry(.36,.36,.012,22),gg=new THREE.BoxGeometry(.6,.012,.42);
  const put=(L,g,x,z)=>{const y=gy(x,z)+.018;if(x<-97)add(g,ci,x,y,z,{rz:.0618,noShadow:true});else L.push([x,y,z])};
  for(const x of[-101,-72,-45,-20,25,47,62,85,112]){put(G,gg,x,RZ[0]+.32,0);put(G,gg,x+9,RZ[1]-.32)}
  for(const[x,z]of[[-99,6.9],[-66,5.4],[-36,6.6],[9.7,6.4],[9.9,-.8],[54.3,6.2],[81,7.5],[117,5.6],[-25,-5],[41,18.6],[-83,18.9],[101,-4.9]])put(M,mg,x,z);
  inst(gg,ci,G);inst(mg,ci,M);
  // on the Broadway pavement
  for(const[x,z]of[[-110.9,-1.3],[-111.8,13.6],[-112.6,7.2],[-109.6,18.4]])add(mg,ci,x,gy(x,z)+.02,z,{rz:.0618,noShadow:true});for(const[x,z]of[[129.3,-3.2],[130.6,14.1],[128.6,6.6]])add(mg,ci,x,gy(x,z)+.02,z,{noShadow:true})});

 // ---- blue-light emergency phones and campus map boards, one of each inside each gate
 {
  for(const[x,z,ry]of[[-101.6,-4,-Math.PI/2],[119.6,17.4,Math.PI/2]]){const y=gy(x,z),c=Math.sin(ry);box(.24,2.5,.3,blu,x,y,z);box(.3,.06,.36,blu,x,y+2.5,z);cyl(.07,.07,.2,lamp,x,y+2.56,z,10);box(.02,.36,.2,alu,x+c*.125,y+1.02,z);
   far(70,()=>decal((g,W,H)=>{g.fillStyle='#f2f4f8';g.font='700 54px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';'EMERGENCY'.split('').forEach((t,i)=>g.fillText(t,W/2,(i+.5)*H/9))},72,512,.14,.98,x+c*.124,y+1.96,z,ry));solid(x-.15,x+.15,z-.17,z+.17,y-1,y+2.6)}
  const NAMES=[['Low Library',10,-97],['Butler Library',10,137],['Dodge',-76,-17],['Kent',96,-17],['Pulitzer',-76,31],['Hamilton',96,31],['Lerner',-77,122],['Earl',-74,-98],['Mathematics',-98,-138],['Havemeyer',-76,-196],['Pupin',-50,-284],['Uris',10,-205],['Avery',72,-138],["St. Paul's Chapel",97,-98],['Philosophy',110,-57],['Mudd',85,-284]];
  const map=(g,W,H)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,W,H);g.fillStyle='#1d3f8c';g.fillRect(0,0,W,84);g.fillStyle='#fff';g.font="600 44px Georgia,serif";g.textBaseline='middle';g.fillText('COLUMBIA UNIVERSITY',28,44);g.font="26px Georgia,serif";g.textAlign='right';g.fillText('Morningside Campus',W-28,46);g.textAlign='left';
   // the plan, drawn from this model's own outlines, north up
   const k=1.36,X=x=>34+(x+150)*k,Z=z=>104+(z+305)*k,r=(c,a,b,e,f)=>{g.fillStyle=c;g.fillRect(X(a),Z(b),(e-a)*k,(f-b)*k)};
   r('#d9d4c6',-150,-305,150,172);r('#ece7da',-108,-296,128,163);r('#b8c9a0',-34.5,30,52.4,104);for(const[a,b]of LX)for(const[e,f]of LZ)r('#b8c9a0',a,e,b,f);r('#cfc9ba',-108,RZ[0],128,RZ[1]);
   for(const[a,b,e,f]of[[-107.4,-25.8,-44.7,-8.6],[65.2,-25.5,127.8,-8.9],[-107.2,23.5,-44.6,39.6],[65.2,22.9,127.8,39.1],[-30,112.4,50,163],[-19.3,-113.9,39.3,-82.1],[-4.9,-128.2,24.9,-77.2]])r('#8c3b2c',a,b,e,f);
   g.font="600 15px Arial,sans-serif";g.textAlign='center';NAMES.forEach(([n,x,z],i)=>{g.fillStyle='#1d3f8c';g.beginPath();g.arc(X(x),Z(z),11,0,7);g.fill();g.fillStyle='#fff';g.fillText(i+1,X(x),Z(z)+1)});
   g.textAlign='left';g.fillStyle='#1d2430';g.font="24px Georgia,serif";NAMES.forEach(([n],i)=>g.fillText((i+1)+'   '+n,500+(i>7?262:0),150+(i%8)*44));
   g.fillStyle='#c2372d';g.beginPath();g.arc(X(g.here[0]),Z(g.here[1]),10,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.beginPath();g.arc(512,560,10,0,7);g.fill();g.stroke();g.fillStyle='#1d2430';g.font="600 26px Georgia,serif";g.fillText('You are here',536,561);
   g.font="20px Georgia,serif";g.fillText('College Walk · West 116th Street',500,620);for(const[t,x]of[['BROADWAY',-132],['AMSTERDAM AVENUE',140]]){g.save();g.translate(X(x),Z(60));g.rotate(-Math.PI/2);g.font="15px Arial,sans-serif";g.fillText(t,0,0);g.restore()}};
  // the boards stand along the lawn kerbs, facing the brick walks
  for(const[x,z]of[[-100.4,16.96],[118.6,-3.96]]){const y=gy(x,z);for(const q of[-1,1])box(.07,2.05,.07,bk,x+q*.62,y,z);box(1.32,1.06,.09,bk,x,y+.98,z);box(1.4,.05,.12,bk,x,y+2.04,z);
   far(110,()=>{for(const q of[-1,1])decalMap(map,[x,z],x,y+1.51,z+q*.048,q>0?0:Math.PI)});solid(x-.7,x+.7,z-.1,z+.1,y-1,y+2.1)}}

 // ---- the pink granite benches at the ends of the four outer lawns: a slab on two blocks
 for(const x of[LX[0][0]-.55,LX[0][1]+.5,LX[3][0]-.5,LX[3][1]+.55])for(const z of[-.6,13.15]){const y=gy(x,z);box(.66,.13,2.3,pg,x,y+.33,z);for(const s of[-1,1])box(.5,.33,.36,pg,x,y,z+s*.78);solid(x-.33,x+.33,z-1.15,z+1.15,y-1,y+.5)}
}
