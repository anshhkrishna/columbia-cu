// The Martin Luther King Jr. wing of Riverside Church (1959), south of the tower along the Drive, and the low hall behind it on Claremont Avenue.
// The Drive front is drawn from photographs: a blind arcade with single lancets, six tall arched bays above it, a gabled pavilion at the north end and a
// broad one at the south, each with a canopied figure between two arches. The other sides have no photographs and use the plain window wall.
import {box,far,glass,dark,fring,froof,fwall,addSolid,terrain} from '../kit.js';
import {F,ls,lsT,lsD,stained,blackI,terne,seam,octG,cylG,setoff,ring} from './riverside-kit.js';
const W=-Math.PI/2,LC=[.43,.395,.325],ZC=-350.8;
export const drop=[[-282,-350],[-250,-350]];
export const places=[['Riverside Church, the King wing',-303,-350,14,'Offices, classrooms and a theatre, added to the church in 1959 and later named for Martin Luther King Jr., who preached here against the war in Vietnam on 4 April 1967.']];
// a three-light steel window w by h, its sill at y; arch gives it a round-shouldered head
let wn=0;const win=(f,x,y,z,w,h,arch,n=3)=>{const gl=(++wn*7919)%11<5?glass:dark;if(arch)f.cut(ring({x:0,y:0,w,h,k:'q'}),[],.05,gl,x,y,z);else f.b(w,h,.05,gl,x,y,z-.025);f.b(w+.3,.18,.24,lsT,x,y-.18,z+.06);
 far(200,()=>{for(let i=1;i<n;i++)f.b(.13,h-(arch?.22:0),.12,lsT,x+(i/n-.5)*w,y,z+.03);if(!arch)f.b(w+.24,.12,.14,lsT,x,y+h,z+.03)});
 far(110,()=>{for(let i=0;i<n;i++)f.b(.035,h-(arch?.35:0),.04,blackI,x+((i+.5)/n-.5)*w,y,z+.02);for(let k=1;k<4;k++)f.b(w*(arch&&k===3?.8:1),.035,.04,blackI,x,y+h*k/4,z+.02)})};
const statue=(f,x,y,z)=>{f.g(octG,lsT,x,y-.3,z,[.3,.6,.3]);f.fig(x,y,z,2,lsT);f.pin(.62,3,lsT,x,y+2.25,z)};
// one bay of the upper wall, face at z: a slit, three windows and an arched one in a tall recess, a long window under the parapet
const bay=(f,x,z)=>{const b=z-.5;f.wall(4.6,21.4,[{x:0,y:.7,w:3.3,h:16.6,k:'q'},{x:0,y:18,w:2.9,h:1.6,k:'b'}],ls,x,5.3,z,.5);
 f.b(4.6,21.4,.3,ls,x,5.3,b-.16);f.hood(3.3,16.6,'q',.24,.14,lsT,x,6,z+.02,0);win(f,x,7.5,b,.75,1.7,0,1);win(f,x,10.4,b,2.7,2.25);win(f,x,13.9,b,2.7,2.05);win(f,x,17,b,2.7,1.9);win(f,x,19.9,b,2.7,2.2,1);win(f,x,23.3,b,2.9,1.6,0,4)};
const front=()=>{const f=F(-298.4,ZC,W),B=6,z=-3.9;
 // ---- the arcade on the pavement
 for(let i=0;i<6;i++){const x=-19.4+i*B;f.wall(B,15.7,[{x:0,y:7.3,w:4.6,h:7.3,k:'q'}],ls,x,-10,0,.7);f.wall(5.1,7.6,[{x:0,y:1.9,w:1,h:3.3,k:'p'}],ls,x,-2.8,-.5,.3,stained);f.hood(4.6,7.3,'q',.32,.22,lsT,x,-2.7,.14,0);f.hood(1,3.3,'p',.2,.12,lsT,x,-.9,-.42);f.wedge(1.4,.3,.2,lsT,x,-1.15,-.5)}
 for(let i=0;i<7;i++){const x=-22.2+i*B;setoff(f,1.5,x,0,[[-10,-2.4,1.45],[-2.4,3.1,1.15],[3.1,4.9,.75]]);f.b(1.7,.26,1.05,lsT,x,5.15,.3)}
 f.b(44.8,.3,.2,lsT,0,-2.6,.06);f.b(44.9,.4,1.3,lsT,0,5.6,-.35);box(3.4,15.6,44.8,ls,-295.8,-10,ZC);
 // ---- six window bays
 for(let i=0;i<6;i++){bay(f,-11.7+i*4.6,z);if(i)setoff(f,1.15,-14+i*4.6,z,[[5.3,9.3,1]])}
 f.b(27.8,.22,.4,lsT,-.2,25.6,z);f.b(27.8,.3,.9,lsT,-.2,26.7,z-.2);
 // ---- the gabled pavilion beside the chapel, on its own shouldered base
 {const x=-18.4,p=-1.7,w=7.3;f.b(8.7,21.4,.3,ls,-18.1,5.3,-4.15);f.b(8,3,3.4,ls,x,5.3,-1.75);f.b(8.2,.3,3.5,lsT,x,8.2,-1.7);f.b(w,16,2.4,ls,x,5.3,p-1.62);
  f.wall(w,12.3,[-1.6,1.6].map(u=>({x:u,y:2.5,w:1.9,h:9,k:'q'})),ls,x,8.4,p,.4);f.gable(w,3.7,2.8,ls,x,20.7,p);
  f.cut([[-w/2-.35,-.35],[-w/2-.35,.05],[0,4.15],[w/2+.35,.05],[w/2+.35,-.35],[0,3.72]],[],3.1,lsT,x,20.7,p+.2);
  for(const u of[-1.6,1.6]){f.hood(1.9,9,'q',.2,.16,lsT,x+u,10.9,p+.02,0);win(f,x+u,8.7,p+.03,1.35,1.8,0,2);win(f,x+u,11.8,p-.38,1.35,2.2,0,2);win(f,x+u,15.6,p-.38,1.35,2.6,0,2)}
  f.g(cylG,lsT,x,22,p+.06,[.72,.2,.72],{rx:Math.PI/2});f.g(cylG,glass,x,22,p+.1,[.5,.2,.5],{rx:Math.PI/2});statue(f,x,15.4,p+.35)}
 // ---- the south pavilion at 120th Street
 {const x=18,p=-3.4,w=8.8;f.wall(w,18.6,[{x:-.3,y:9.7,w:1,h:3.3,k:'p'}],ls,x,-10,.02,.4,stained);f.hood(1,3.3,'p',.2,.12,lsT,x-.3,-.3,.1);f.b(w,3.1,3,ls,x,5.5,-1.9);setoff(f,1.7,x+w/2-.9,0,[[-10,-2.4,1.5],[-2.4,4.6,1.2],[4.6,7.4,.8]]);f.b(w+.15,.34,3.4,lsT,x,8.6,-1.85);f.b(w,23,.9,ls,x,5.3,p-.9);
  f.wall(w,20,[-1.75,1.75].flatMap(u=>[{x:u,y:.8,w:2,h:12.4,k:'q'},{x:u,y:15.2,w:1.8,h:1.8,k:'b'}]),ls,x,8.5,p,.45);
  for(const u of[-1.75,1.75]){f.hood(2,12.4,'q',.22,.18,lsT,x+u,9.3,p+.02,0);for(const y of[9.8,12.9,16])win(f,x+u,y,p-.43,1.4,2.1,0,2);win(f,x+u,19,p-.43,1.4,1.9,1,2);win(f,x+u,23.7,p-.43,1.8,1.8,0,2)}
  f.b(w+.1,.22,.3,lsT,x,26.9,p+.05);f.b(w+.2,.34,1.4,lsT,x,28.4,p-.4);f.gable(5.6,2,1,ls,x,28.6,p-1.4);f.g(cylG,blackI,x,29.4,p-1.38,[.45,.12,.45],{rx:Math.PI/2});statue(f,x,16.6,p+.35);setoff(f,1.6,x-w/2+.2,0,[[5.3,7,.6]])}
 // ---- the 120th Street side: a plain base with slits, a blank corner pier, then the same window bays
 {const g=F(-277.2,-328.4,0),q=-.35;g.b(43.3,18.6,1,ls,0,-10,-.5);g.b(43.5,.34,1.3,lsT,0,8.6,-.5);g.b(43.4,.3,.2,lsT,0,-2.6,.05);g.b(43.3,.2,.16,lsT,0,4.4,.03);g.b(9.4,21.4,.6,ls,-13.4,5.3,q-.3);g.b(6,21.4,.6,ls,18.9,5.3,q-.3);
  for(let i=0;i<5;i++)bay(g,-6.2+i*4.6,q);for(const u of[-15.6,-11.6])for(const y of[11,14.4,17.6,20.8,24])win(g,u,y,q+.03,.75,1.6,0,1);for(let i=0;i<7;i++)win(g,-13+i*4.9,5.7,.03,.6,1.7,0,1);g.b(2.3,3.2,.3,lsT,-19.4,-3.9,.06);g.b(1.7,2.9,.1,blackI,-19.4,-3.9,.19);g.b(39.4,.22,.4,lsT,1.9,25.6,q)}
 addSolid([[-299.4,-373.2],[-294,-373.2],[-294,-328.4],[-299.4,-328.4]],-12,8)};
const bodies=()=>{const o={kind:4,color:LC,fh:3.45,bay:3.9,L:-3.4};
 const A=[[-293.6,-373.1],[-293.6,-329.5],[-255.6,-329.5],[-255.6,-339.7],[-273.3,-339.7],[-273.3,-364],[-266.2,-364],[-266.2,-373.1]];
 const r=fring(A,-10,26.9,o);froof(r,26.5,{});
 // stone parapet on every edge of the flat roof
 for(let i=0;i<A.length;i++){const a=A[i],b=A[(i+1)%A.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=Math.abs(b[0]-a[0])>.1;box(dx?l+.3:.5,.32,dx?.5:l+.3,lsT,(a[0]+b[0])/2,26.75,(a[1]+b[1])/2)}
 // lift and plant rooms on the roof
 for(const[x0,x1,z0,z1,t]of[[-278,-259.9,-339.2,-331.2,32.6],[-271.8,-266.7,-336,-329.6,35.5],[-284,-276.6,-372.8,-366.6,35.4],[-276.6,-270,-372.8,-364.4,32.2]]){box(x1-x0,t-26.5,z1-z0,ls,(x0+x1)/2,26.5,(z0+z1)/2);box(x1-x0+.3,.3,z1-z0+.3,lsT,(x0+x1)/2,t,(z0+z1)/2)}
 // the court roof, and the hall on Claremont Avenue under its low gable
 box(17.6,11.8,33.4,ls,-264.6,-10,-356.3);
 const H=[[-255.6,-328.3],[-255.6,-360.7],[-250.2,-360.7],[-250.2,-362.9],[-239.9,-364.3],[-239.9,-328.3]];
 for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);box(l+.2,.35,.7,lsT,(a[0]+b[0])/2,1.6,(a[1]+b[1])/2,{ry:Math.atan2(-(b[1]-a[1]),b[0]-a[0])})}
 box(15.5,12.6,32.4,ls,-247.7,-11,-344.5);box(10.3,12.6,3,ls,-245.1,-11,-361.9);
 {const f=F(-247.7,-329.2,0);f.gable(14.6,1.7,31,terne,0,1.6,0);far(300,()=>{for(let i=0;i<20;i++)f.b(14.8,.01,.05,seam,0,1.6,-i*1.55)})}
 // buttresses down the Claremont wall, which has no windows
 {const f=F(-239.95,-346,Math.PI/2);for(let i=0;i<6;i++)setoff(f,1.2,(i-2.5)*6.6,0,[[-11,-1,.55]]);f.b(35.4,.25,.2,lsT,0,-1.2,.02)}
 addSolid(H,-12,2.6);addSolid([[-273.4,-373],[-255.6,-373],[-255.6,-339.7],[-273.4,-339.7]],-12,2.6)};
export default function build(){front();bodies()}
