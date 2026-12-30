// The Schapiro Center for Engineering and Physical Science Research (CEPSR), from photographs: a limestone block eleven bays wide with an
// arcade at the foot and a loggia at the top, under a green standing-seam hip roof that hides the plant; lower wings with brick panels
// either side, and a steel bridge from each wing to its neighbour.
import {THREE,add,box,cyl,bar,solid,range,rail,far,copper,iron,dark,globe,alu,addSolid,lines} from '../kit.js';
import {L,A,P,S,F,sig,pw,win,block,many,hand,brk,lime,conc,white,tin,grey,roofM,paleRoof,flat,dimG,litG,seam,fan} from './mudd-kit.js';
export const CX=10.15;const HW=20.45,Z0=-292.2,Z1=-257.8,G=3.718,E=37.9,FL=[9.05,13.05,17.05,21.05,25.05],WT=36;
const pale=lime;
function front(f,north){const H=[],bay=i=>(i-5)*G;
 for(let i=0;i<11;i++){const u=bay(i),end=i===0||i===10;
  for(const y of FL)if(end){H.push([u-.65,y+.75,1.3,1.35]);win(f,u,y+.75,1.3,1.35,{d:.22,rev:pale,fr:dark,bl:false})}
   else{H.push([u-.62,y+.3,1.24,2.75]);win(f,u,y+.3,1.24,2.75,{d:.2,rev:pale,fr:white,head:[1.05,white],mull:1,sill:pale})}
  if(end){H.push([u-.75,30.9,1.5,3.1]);f.b(1.5,3.1,.08,dark,u,30.9,-.25);far(400,()=>{for(let k=1;k<5;k++)f.b(.08,3.1,.1,white,u-.75+k*.3,30.9,-.12);for(let k=1;k<9;k++)f.b(1.5,.08,.1,white,u,30.9+k*.345,-.12)})}
  else{H.push([u-1.25,30.3,2.5,4.5]);win(f,u,30.3,2.5,4.5,{d:2.2,rev:pale,fr:white,rail:.55,mull:1,bl:false});
   // crossed white railing
   far(400,()=>{f.b(2.5,.07,.07,white,u,31.3,-.3);f.b(2.5,.07,.07,white,u,30.42,-.3);f.b(.07,.95,.07,white,u,30.4,-.3);for(const s of S)for(const k of S){const a=f.p(u+s*.62-.6,k<0?30.45:31.3,-.3),b=f.p(u+s*.62+.6,k<0?31.3:30.45,-.3);bar(a,b,.03,white,4)}})}}
 if(!north){pw(f,-HW,HW,8.2,E,H,pale);
  // arcade: ten piers, wide end walls, a thin projecting lintel; lobby glass 3.2 m back
  for(let i=1;i<=10;i++){const u=(i-5.5)*G;f.b(1.05,3.95,1.1,pale,u,L,-.55);const q=f.p(u,0,-.55);solid(q[0]-.55,q[0]+.55,q[2]-.55,q[2]+.55,L-1,8.2)}
  // the corner bays are open too: a slot in the front and another round the side
  for(const s of S){for(const[u,w]of[[HW-.62,1.24],[HW-2.83,.68]]){f.b(w,3.95,1.1,pale,s*u,L,-.55);const q=f.p(s*u,0,-.55);solid(q[0]-w/2,q[0]+w/2,q[2]-.55,q[2]+.55,L-1,8.2)}
   f.b(1.3,.62,1.1,pale,s*(HW-1.85),7.63,-.55);f.b(.5,3.95,.75,pale,s*(HW-.25),L,-2.84);f.b(.5,.62,1.4,pale,s*(HW-.25),7.63,-1.8);const q=f.p(s*(HW-.25),0,-2.84);solid(q[0]-.25,q[0]+.25,q[2]-.38,q[2]+.38,L-1,8.2)}
  f.b(G*9+1.3,.42,1.7,pale,0,8.1,.0);f.b(HW*2-.1,.16,3.2,white,0,8.12,-1.65);
  f.b(G*9,3.9,.12,litG,0,L,-3.2);for(const s of S)f.b(3.7,3.9,.2,pale,s*(HW-1.86),L,-3.2);for(const u of range(-G*4.5,G*4.5,28))f.b(.08,3.9,.18,tin,u,L,-3.14);for(const y of[A+.02,A+2.4])f.b(G*9,.1,.18,tin,0,y,-3.14);for(let i=1;i<=10;i++)f.b(.9,3.9,.3,pale,(i-5.5)*G,L,-3.1);
  f.b(2.9,2.5,.2,tin,0,A,-3.08);for(const s of S)f.b(1.25,2.3,.24,dimG,s*.68,A+.08,-3.06);f.b(2.2,.42,.1,white,0,A+2.6,-3);sig(['SCHAPIRO CENTER'],2.1,.3,...f.p(0,A+2.81,-2.93),f.ry,180);
  for(let i=1;i<10;i+=2)f.b(.9,.05,.25,globe,bay(i),8.04,-1.5);far(60,()=>{for(const s of S)f.b(.03,.6,.06,alu,s*.12,A+.9,-2.9)});
 }else{
  // the street side: the same bays, a plain storey over the stairs, and the 120th Street door
  for(let i=0;i<11;i++){const u=bay(i);H.push([u-.62,L+.9,1.24,2.2]);win(f,u,L+.9,1.24,2.2,{d:.2,rev:pale,fr:white,mull:1,sill:pale})}
  pw(f,-HW,HW,-9,E,H,pale);f.b(HW*2+.2,.4,.3,pale,0,8.3,.05);
  const y=-7.12;f.b(9.6,4.5,.3,pale,0,y,.1);f.b(8.2,3.6,.1,litG,0,y,.26);for(const u of range(-4.1,4.1,7))f.b(.11,3.6,.2,tin,u,y,.34);f.b(8.2,.12,.2,tin,0,y+2.4,.34);f.b(9.8,.3,2.2,pale,0,y+4.3,1);for(const u of[-2.7,0,2.7])f.b(.9,.05,.25,globe,u,y+4.24,1);
  sig(['SCHAPIRO CENTER'],4.4,.5,...f.p(0,y+4.02,.33),f.ry,170);far(60,()=>{for(const u of[-.9,-.4,.4,.9])f.b(.03,.6,.06,alu,u,y+.8,.46)})}
 // courses and cornice
 f.b(HW*2+.1,.22,.16,pale,0,29.75,.04);f.b(HW*2+.2,.35,.35,pale,0,35.3,.05)}
function side(s){const f=F(CX+s*HW,(Z0+Z1)/2,s*P/2),w=Z1-Z0,H=[],c=(z)=>s>0?-(z-(Z0+Z1)/2):z-(Z0+Z1)/2;
 for(const z of[-259.9,-290])for(const y of FL){const u=c(z);H.push([u-.65,y+.75,1.3,1.35]);win(f,u,y+.75,1.3,1.35,{d:.22,rev:pale,fr:dark,bl:false})}
 for(const z of[-259.9,-290]){H.push([c(z)-.75,30.9,1.5,3.1]);win(f,c(z),30.9,1.5,3.1,{d:1.2,rev:pale,fr:white,bl:false})}
 H.push([c(-259.67)-.62,A-.02,1.24,7.63-A+.02]);pw(f,-w/2,w/2,-9,E,H,pale);f.b(w+.2,.35,.35,pale,0,35.3,.05);wing(s)}
// a wing. Distances are measured from the middle of the building, so both sides share the plan
function wing(s){const X=d=>CX+s*d,bl=(a,b,c,d,y,h,m)=>block(Math.min(X(a),X(b)),Math.max(X(a),X(b)),c,d,y,h,m);
 // tower next to the south front: limestone frame, brick panels, a column of dark windows against the main block
 bl(HW,26.1,-268.7,-262,-6,WT+6,pale);bl(HW-.1,26.3,-268.9,-261.8,WT-.35,.5,white);
 {const f=F(X(23.3),-262,0),m=s;f.b(2.55,18,.12,brk,m*1.15,11.4,0);f.b(2.55,4.4,.12,brk,m*1.15,30.3,0);f.b(1.25,23.4,.06,dark,-m*1.35,11.4,.02);FL.forEach((y,i)=>f.b(1.15,1.75,.05,(i*2+(s>0))%3?dimG:litG,-m*1.35,y+2.6,.06));for(const y of FL)f.b(1.15,.9,.05,grey,-m*1.35,y+4.75-.35,.06);
  flat(f,m*.9,L+.9,1.9,2.2);f.b(1.5,1.1,.08,white,m*.9,L+4.4,.02);far(250,()=>{for(let k=0;k<6;k++)f.b(1.4,.05,.12,tin,m*.9,L+4.5+k*.17,.05)})}
 {const f=F(X(26.1),-265.35,s*P/2);f.b(5.2,18,.12,brk,0,11.4,0);f.b(5.2,4.4,.12,brk,0,30.3,0);flat(f,0,L+.9,1.9,2.2);f.b(1.9,1.1,.08,white,0,L+4.4,.02)}
 // the bay in the middle: limestone, four small windows a floor, with a dark corner light at each end
 {const zc=-275.4,w=11.2,f=F(X(27.25),zc,s*P/2),H=[];bl(HW,27.05,-281,-268.7,-6,WT+6-.6,pale);for(const y of[4.9,...FL,29.05])for(const u of[-2.4,-.8,.8,2.4]){H.push([u-.38,y+.75,.76,1.4]);win(f,u,y+.75,.76,1.4,{d:.2,rev:pale,fr:dark,bl:false})}
  pw(f,-w/2,w/2,-7,WT-.5,H,pale);bl(HW,27.35,-281.1,-269.7,WT-.55,.45,white);for(const k of S)for(const y of FL)f.b(.75,1.35,.5,dimG,k*(w/2+.25),y+.75,-.4,{ry:f.ry+k*.7})
  ;for(const k of S)f.b(.25,WT+6.4,.22,pale,k*(w/2-.02),-7,-.1)}
 // north end, brick again; the bridge leaves from here
 bl(HW,26.05,-287.7,-281,-9,WT+9,pale);bl(HW-.1,26.2,-287.9,-280.9,WT-.35,.5,white);{const f=F(X(26.05),-284.35,s*P/2);f.b(5.3,14,.1,brk,0,11.4,0);f.b(5.3,4.4,.1,brk,0,30.6,0)}{const f=F(X(23.3),-287.7,P);f.b(4.4,18,.1,brk,0,11.4,0);f.b(4.4,4.4,.1,brk,0,30.3,0);flat(f,0,L+1,1.6,2)}
 bl(HW+.4,25.7,-287.3,-281.3,WT+.1,.05,paleRoof);bl(22.2,24.4,-267.6,-262.8,WT,1.7,grey);bl(22.6,24,-266.8,-263.4,WT+1.7,.12,white);
 for(const[a,b,c,d]of[[HW,26.1,-268.7,-262],[HW,27.25,-281,-268.7],[HW,26.05,-287.7,-281]])solid(Math.min(X(a),X(b)),Math.max(X(a),X(b)),c,d,-10,WT);
 // the bridge: glazed box in a white steel frame on a bowed lower chord
 const x0=X(26),x1=s<0?-25.25:46.15,a=Math.min(x0,x1),b=Math.max(x0,x1),n=7,X2=range(a,b,n),y=25.9,h=3.9;block(a,b,-286.35,-283.65,y,.28,grey);block(a,b,-286.3,-283.7,y+h,.1,dimG);for(const z of[-286.35,-285,-283.65])block(a,b,z-.06,z+.06,y+h,.2,white);
 for(const z of[-286.4,-283.6]){block(a,b,z-.04,z+.04,y+.3,h-.3,dimG);for(const x of X2)box(.14,h,.16,white,x,y,z);for(const k of[0,1.15,2.5,h-.1])block(a,b,z-.08,z+.08,y+k,.13,white);for(let i=0;i<n;i++){const t=i/(n-1),q=y-.25-1.25*4*t*(1-t);if(i<n-1){const u=(i+1)/(n-1),r=y-.25-1.25*4*u*(1-u);bar([X2[i],q,z],[X2[i+1],r,z],.08,grey);bar([X2[i],i%2?q:y,z],[X2[i+1],i%2?y:r,z],.045,grey)}bar([X2[i],q,z],[X2[i],y,z],.05,grey)}}
 for(const x of X2){box(.1,.1,2.8,white,x,y+h+.1,-285);bar([x,y-.2,-286.4],[x,y-.2,-283.6],.05,grey)}for(const x of[a+2,b-2])box(.9,.05,.2,globe,x,y+h-.1,-285)}
// standing-seam hips round an open well full of machinery
function roof(){const y=38.35,t=46.8,o=[CX-HW-.75,CX+HW+.75,Z0-.75,Z1+.75],i=[CX-14.6,CX+13.6,-286.7,-265.1];
 block(o[0]+.25,o[1]-.25,o[2]+.25,o[3]-.25,E-.05,.25,white);block(o[0],o[1],o[2],o[3],E+.2,.35,copper);
 const q=v=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v.flat(),3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();add(g,seam,0,0,0)},A=[[o[0],y,o[3]],[o[1],y,o[3]],[o[1],y,o[2]],[o[0],y,o[2]]],B=[[i[0],t,i[3]],[i[1],t,i[3]],[i[1],t,i[2]],[i[0],t,i[2]]];
 for(let k=0;k<4;k++){const m=(k+1)%4;q([A[k],A[m],B[m],B[k]]);bar(A[k],B[k],.1,copper,6)}
 block(i[0]-.2,i[1]+.2,i[3]-.12,i[3]+.2,t-.15,.3,copper);block(i[0]-.2,i[1]+.2,i[2]-.2,i[2]+.12,t-.15,.3,copper);block(i[0]-.2,i[0]+.12,i[2],i[3],t-.15,.3,copper);block(i[1]-.12,i[1]+.2,i[2],i[3],t-.15,.3,copper);
 for(const z of[i[2]+.1,i[3]-.1])block(i[0],i[1],z-.08,z+.08,y,t-y,grey);for(const x of[i[0]+.1,i[1]-.1])block(x-.08,x+.08,i[2],i[3],y,t-y,grey);block(i[0],i[1],i[2],i[3],y,.2,roofM);
 // dark grilles let into the east and west slopes
 for(const s of S){const a=s<0?0:1,k=.55,x=o[a]+(i[a]-o[a])*k,yy=y+(t-y)*k,sl=Math.atan2(t-y,Math.abs(i[a]-o[a]));box(2.1,.12,10.2,dark,x+s*.06,yy+.02,-276,{rz:-s*sl})}
 const by=y+.2;block(2,13.6,-285.2,-277.5,by,8,grey);block(1.9,13.7,-285.3,-277.4,by+8,.2,paleRoof);cyl(1.2,1.2,9,white,12,by,-279.8,20);cyl(1,1,.1,dark,12,by+8.98,-279.8,20);cyl(1.4,1.4,1,white,5.6,by+2.6,-274.4,20);cyl(.5,.5,3.4,alu,5.6,by,-274.4,14);
 for(const[a,b,c,d,n]of[[-4.4,-.1,-281.7,-270,2],[18.1,22.3,-281.8,-270,2],[.2,8.5,-271,-266.6,2],[9.4,18,-271,-266.6,2]]){block(a,b,c,d,by,4.6,grey);const lz=d-c>b-a;for(let k=0;k<n;k++)fan(lz?(a+b)/2:a+(b-a)*(k+.5)/n,by+4.6,lz?c+(d-c)*(k+.5)/n:(c+d)/2,1.75,grey);far(400,()=>{for(const x of[a,b])for(const z of[c,d])box(.16,5.2,.16,brown,x,by,z)})}
 cyl(.16,.16,4,alu,10.5,t,-266,8)}
const brown=grey;
export function cepsr(){front(F(CX,Z1,0));front(F(CX,Z0,P),1);side(-1);side(1);roof();
 solid(CX-HW,CX+HW,Z0,Z1-3.2,-10,44);solid(CX-HW,CX+HW,Z1-3.2,Z1,8.2,44)}
