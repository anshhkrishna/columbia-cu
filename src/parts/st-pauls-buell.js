// Buell Hall (Macy Villa of the Bloomingdale Asylum, 1885; La Maison Francaise): red brick cross with a gable on each arm,
// slate mansards with dormers between, four tall chimneys. Plan from the survey and the 2024 aerial photo; elevations from photographs.
import {THREE,box,cyl,bar,solid,addSolid,inst,far,glass,copper,iron,dark,gran,smooth,globe,stone,plain} from '../kit.js';
import {PI,bbk,bbD,slate,white,black,rect,flat,board,mesh,course} from './st-pauls-kit.js';
const G=4.3,EV=G+8.05,X=68.15,Z=-64.15;
// brownstone sills, light grey membrane on the flat decks, the dark green porch joinery
const SILL=stone(3,'#8a7467',{k:.5,bump:.2,flood:.14}),DECK=stone(3,'#a9a9a6',{k:.6,bump:.5}),PORCH=plain('#46584e',.7,0,'hamsash'),KERB=plain('#6b5348',.7,0,'hamsash');
const M=G+10.7; // top of the mansards
const RX=G+12.35; // ridge of the gables
// a sash window in board B at (x, y above ground), w by h: white frame, meeting rail, glazing bars in the upper sash. pr: a pair side by side
const push=(B,w,h,d,x,y,z,m)=>B.b(w,h,d,m||white,x,G+y,z);
const win=(B,x,y,w,h,o={})=>{const z=o.z??-.13;push(B,w,h,.03,x,y,z-.06,glass);for(const s of[-1,1])push(B,.09,h,.12,x+s*(w/2-.045),y,z);push(B,w,.09,.12,x,y+h-.09,z);push(B,w,.09,.14,x,y,z);const L=o.pr?[-w/4,w/4]:[0],q=o.pr?w/2:w;if(o.pr)push(B,.16,h,.13,x,y,z);
 for(const c of L){push(B,q,.07,.07,x+c,y+h*.5,z-.01);if((x*7+y*3+c*5|0)%3===0)push(B,q-.1,h*(.2+.12*((x*3+y|0)%3)),.012,x+c,y+h*(.8-.12*((x*3+y|0)%3))-.05,z-.035);far(90,()=>{push(B,.03,h*.48,.04,x+c,y+h*.5,z-.01);push(B,q,.03,.04,x+c,y+h*.75,z-.01)})}
 if(o.sill!==false)B.b(w+.3,.16,.34,SILL,x,G+y-.16,0);if(o.head!==false)far(160,()=>{const n=Math.round(w/.13);for(let i=0;i<n;i++){const t=(i+.5)/n-.5;B.b(.095,.42,.05,bbD,x+t*(w+.12),G+y+h+.01,.0,{rz:-t*.5})}});return rect(x-w/2,G+y,x+w/2,G+y+h)};

// one storey-high brick face, w wide, with its openings already placed
const face=(B,w,holes,y1=EV)=>B.s(rect(-w/2,G-.3,w/2,y1),holes,.3,bbk);
export function buell(){
 // cores behind the pierced walls
 for(const[a,b,c,d]of[[59.35,77.2,-72.3,-55.9],[64.9,71.4,-73.7,-54.8],[57.15,79.6,-67.9,-60.4]])box(b-a,EV-G-.1,d-c,dark,(a+b)/2,G,(c+d)/2);
 // belt course and eaves board round the whole outline
 const O=[[59.05,-55.55],[64.6,-55.55],[64.6,-54.45],[71.7,-54.45],[71.7,-55.55],[77.5,-55.55],[77.5,-60.1],[79.9,-60.1],[79.9,-68.2],[77.5,-68.2],[77.5,-72.65],[71.7,-72.65],[71.7,-74.05],[64.6,-74.05],[64.6,-72.65],[59.05,-72.65],[59.05,-68.2],[56.8,-68.2],[56.8,-60.1],[59.05,-60.1],[59.05,-55.55]];
 course(O,G-.3,.75,.06,SILL);course(O,G+4.12,.1,.05,bbD);course(O,G+4.22,.2,.1,bbk);course(O,G+4.42,.12,.16,bbD);course(O,EV-.62,.12,.05,bbD);course(O,EV-.18,.2,.2,white);course(O,EV+.02,.16,.34,white);
 // ---- the four gabled arms. o.bays: window centres; door: which bay is a doorway
 const arm=(cx,cz,ry,w,o)=>{const B=board(cx,cz,ry),H=[];for(const[i,x]of o.x.entries()){const mid=i===1&&o.x.length===3;if(o.door===i){H.push(rect(x-.78,G+.1,x+.78,G+3.35));B.b(1.56,3.25,.06,white,x,G+.1,-.24);B.b(1.3,.62,.04,glass,x,G+2.6,-.2);for(const q of[-1,1]){B.b(.6,2.25,.05,white,x+q*.33,G+.2,-.19);B.b(.4,.95,.03,glass,x+q*.33,G+1.3,-.155);B.b(.4,.6,.03,SILL,x+q*.33,G+.42,-.155)}B.b(1.6,.1,.16,white,x,G+2.45,-.15);B.b(1.9,.22,.7,SILL,x,G-.08,.35)}else H.push(win(B,x,.75,o.w||1.05,2.5));H.push(win(B,x,mid?4.75:5.05,mid?1.02:o.w||1.02,mid?2.7:2.35))}
  face(B,w,H);
  // gable: brick (or slate shingle) with a paired window, projecting verge with a sawtooth bargeboard
  const hw=w/2,rise=RX-EV-.1,g=win(B,0,8.75,1.55,1.75,{pr:1,z:-.1,head:!o.shingle});B.s([[-hw,EV],[hw,EV],[0,EV+rise]],[g],.25,o.shingle?slate:bbk);const a=Math.atan2(rise,hw),l=Math.hypot(rise,hw)+.75;
  if(!o.shingle)B.b(1.7,.14,.06,bbD,0,G+10.7,0);
  for(const q of[-1,1]){const mx=q*(hw/2+.2),my=EV+rise/2-.02;B.b(l,.3,.09,white,mx,my-.12,.4,{rz:-q*a});B.b(l,.07,.6,white,mx,my+.17,.18,{rz:-q*a});far(110,()=>{const n=Math.round(l/.2);for(let i=0;i<n;i++){const t=(i+.5)/n-.5;B.b(.12,.12,.05,white,mx+t*l*Math.cos(a)-q*.0-Math.sin(a)*q*.14,my-q*t*l*Math.sin(a)-.2,.42,{rz:-q*a+PI/4})}})}};
 arm(X,-54.45,0,7.1,{x:[-2.35,0,2.35],door:1});arm(X,-74.05,PI,7.1,{x:[-2.35,0,2.35],door:1});arm(56.8,Z,-PI/2,8.1,{x:[-2.3,2.3],w:1.35});arm(79.9,Z,PI/2,8.1,{x:[-2.3,2.3],w:1.35,shingle:1});
 // short returns where the arms stand proud of the corner blocks
 for(const s of[-1,1]){for(const x of[64.6,71.7]){const z=s>0?-55:-73.35;box(.3,EV-G+.3,s>0?1.1:1.4,bbk,x+(x<X?.15:-.15),G-.3,z)}for(const x of[57.95,78.7])box(s*0+2.4,EV-G+.3,.3,bbk,x,G-.3,Z+s*3.9)}
 // ---- corner blocks: one paired window a floor on each face, then the mansard
 for(const sx of[-1,1])for(const sz of[-1,1]){const x0=sx<0?59.05:71.7,x1=sx<0?64.6:77.5,zf=sz<0?-72.65:-55.55,w=x1-x0,zi=Z+sz*4.05,d=Math.abs(zf-zi),A=board((x0+x1)/2,zf,sz>0?0:PI),C=board(sx<0?59.05:77.5,(zf+zi)/2,sx*PI/2),esc=sx>0&&sz>0;
  face(A,w,[win(A,0,.75,1.75,2.5,{pr:1}),win(A,0,4.95,1.75,2.4,{pr:1})]);
  if(esc){const H=[];for(const y of[.1,4.35]){H.push(rect(-.6,G+y,.6,G+y+2.7));C.b(1.2,2.7,.06,white,0,G+y,-.22);C.b(.9,2.05,.05,dark,0,G+y+.05,-.18);C.b(.62,1.1,.03,glass,0,G+y+.85,-.14);C.b(1.2,.1,.12,white,0,G+y+2.15,-.16)}face(C,d,H)}else face(C,d,[win(C,0,.75,1.05,2.5),win(C,0,5.05,1.02,2.35)]);
  // slate slopes: steep, then a flat grey deck with a copper-edged kerb
  const ox=sx<0?x0-.32:x1+.32,oz=zf+sz*.32,ix=sx<0?60.35:76.2,iz=zf-sz*1.15,e=EV+.17,rx=X+sx*.5,rz=Z+sz*.5;mesh([[[ox,e,oz],[X+sx*3,e,oz],[X+sx*3,M,iz],[ix,M,iz]],[[ox,e,oz],[ox,e,Z+sz*3],[ix,M,Z+sz*3],[ix,M,iz]]],slate);
  box(Math.abs(ix-rx),.14,Math.abs(iz-rz),DECK,(ix+rx)/2,M-.08,(iz+rz)/2);box(Math.abs(ix-rx)-1.5,.2,.16,KERB,(ix+X+sx*2.2)/2,M-.06,iz);box(.16,.2,Math.abs(iz-rz)-1.7,KERB,ix,M-.06,(iz+Z+sz*2.4)/2);bar([ox,e,oz],[ix,M,iz],.05,copper);
  // dormers: a pair of sashes under a flared slate hood
  const dorm=(B,xx,back,o={})=>{B.b(1.9,1.72,1.3,white,xx,G+8.35,back-.62);if(o.door){B.b(.95,1.9,.05,dark,xx,G+8.32,back+.045)}else{win(B,xx,8.52,1.55,1.4,{pr:1,z:back+.08,sill:false,head:false})}for(const q of[-1,1])B.b(.13,1.62,.1,white,xx+q*.88,G+8.4,back+.07);
   const p=(u,y,z)=>B.p(xx+u,G+y,z);mesh([[p(-1.2,10.02,back+.42),p(1.2,10.02,back+.42),p(.95,10.82,back-1),p(-.95,10.82,back-1)],[p(-1.2,10.02,back+.42),p(-1.2,10.02,back-.6),p(-.95,10.82,back-1)],[p(1.2,10.02,back+.42),p(1.2,10.02,back-.6),p(.95,10.82,back-1)]],slate);B.b(2.4,.1,1.1,white,xx,G+9.93,back-.12)};
  dorm(A,0,-.12);if(esc)dorm(C,0,-.12,{door:1})
  // a chimney on each deck: tall brick shaft, corbelled neck, verdigris hood
  {const cx=sx<0?65.1:71.5,cz=sz<0?-69.6:-59.3;box(1,2.4,1.55,bbk,cx,M-.1,cz);box(1.14,.14,1.7,bbD,cx,M+1.75,cz);box(1.22,.16,1.78,bbk,cx,M+1.89,cz);box(1.05,.5,1.6,copper,cx,M+2.25,cz);box(1.2,.08,1.75,copper,cx,M+2.2,cz)}}
 // ---- the crossed gable roofs, verdigris ridges, little triangular vents, and the copper box where they meet
 const e=EV+.17,k=.42;mesh([[[56.4,e-.3,Z+4.05+k],[80.3,e-.3,Z+4.05+k],[80.3,RX,Z],[56.4,RX,Z]],[[56.4,e-.3,Z-4.05-k],[80.3,e-.3,Z-4.05-k],[80.3,RX,Z],[56.4,RX,Z]],[[X+3.55+k,e-.3,-54.05],[X+3.55+k,e-.3,-74.45],[X,RX,-74.45],[X,RX,-54.05]],[[X-3.55-k,e-.3,-54.05],[X-3.55-k,e-.3,-74.45],[X,RX,-74.45],[X,RX,-54.05]]],slate);
 box(23.9,.12,.24,copper,X+.2,RX-.05,Z);box(.24,.12,20.4,copper,X,RX-.05,-64.25);box(2.1,.95,1.7,copper,X,RX-.3,Z);box(2.3,.1,1.9,copper,X,RX+.65,Z);
 far(260,()=>{const sl=(RX-e)/4.4,V=(B,x,out)=>{const y=RX-out*sl;B.s([[x-.32,y],[x+.32,y],[x,y+.62]],[],.7,copper,out+.42);B.s([[x-.2,y+.06],[x+.2,y+.06],[x,y+.44]],[],.04,dark,out+.45)};for(const s of[-1,1]){const B=board(0,Z,s>0?0:PI);for(const x of[59,61.8,64.6,71.9,74.6,77.4])V(B,x*s,1);const C=board(X,0,s*PI/2);for(const z of[-56.2,-58.6,-61,-67.4,-69.8,-72.2])V(C,-z*s,1)}});
 // rainwater pipes in the angles
 for(const[x,z]of[[64.45,-55.4],[71.85,-55.4],[64.45,-72.8],[71.85,-72.8]])cyl(.05,.05,EV-G,smooth,x,G,z+(z>-60?.12:-.12),8);
 // ---- north porch: glazed wooden vestibule with a hipped copper hood
 {const B=board(X,-74.05,PI),d=1.35;B.b(3,.2,2,SILL,0,G-.08,.95);for(const q of[-1,1]){for(const z of[.1,d])B.b(.14,2.95,.14,PORCH,q*1.25,G+.1,z);B.b(.14,2.95,.14,PORCH,q*.62,G+.1,d);B.b(.06,.7,d-.1,PORCH,q*1.25,G+.1,d/2);B.b(.03,1.95,d-.1,glass,q*1.25,G+.85,d/2);B.b(.55,.7,.06,PORCH,q*.93,G+.1,d);B.b(.52,1.95,.03,glass,q*.93,G+.85,d);for(const y of[.8,1.7,2.35]){B.b(.62,.07,.09,PORCH,q*.93,G+y,d);B.b(.09,.07,d,PORCH,q*1.25,G+y,d/2)}}
  B.b(1.24,.09,.1,PORCH,0,G+2.35,d);B.b(1.12,.5,.03,glass,0,G+2.44,d);B.b(.05,.5,.07,PORCH,0,G+2.44,d);B.b(1.1,2.2,.06,PORCH,0,G+.12,d-.02);B.b(.78,1.2,.03,glass,0,G+.95,d+.02);B.b(.05,1.2,.06,PORCH,0,G+.95,d+.02);B.b(.05,.22,.06,copper,.46,G+1.05,d+.05);
  B.b(2.9,.34,d+.3,PORCH,0,G+3.02,d/2);B.b(3.3,.12,d+.65,copper,0,G+3.36,d/2+.08);const p=(x,y,z)=>B.p(x,G+y,z);mesh([[p(-1.65,3.48,d+.4),p(1.65,3.48,d+.4),p(1.1,3.86,.35),p(-1.1,3.86,.35)],[p(-1.65,3.48,d+.4),p(-1.65,3.48,0),p(-1.1,3.86,0),p(-1.1,3.86,.35)],[p(1.65,3.48,d+.4),p(1.65,3.48,0),p(1.1,3.86,0),p(1.1,3.86,.35)],[p(-1.1,3.86,.35),p(1.1,3.86,.35),p(1.1,3.86,0),p(-1.1,3.86,0)]],copper);
  cyl(.07,.1,.2,globe,X,G+2.75,-75.7,8);solid(66.85,69.45,-75.5,-74,G-1,G+3.5)}
 // ---- iron fire escape in the south-east angle
 {const x0=77.55,x1=79.6,F=(y,za,zb)=>{for(let i=0;i<9;i++)box(.09,.035,zb-za,iron,x0+.12+i*.23,y,(za+zb)/2);for(const x of[x0+.05,x1])box(.07,.16,zb-za,iron,x,y-.16,(za+zb)/2);for(const z of[za,zb])box(x1-x0,.16,.07,iron,(x0+x1)/2,y-.16,z)};
  const R=(x,z,u,v,y,y2=y)=>{for(const h of[.5,1.02])bar([x,y+h,z],[u,y2+h,v],.022,iron);const n=Math.max(2,Math.round(Math.hypot(u-x,v-z)/.16));for(let i=0;i<=n;i++){const t=i/n;bar([x+(u-x)*t,y+(y2-y)*t,z+(v-z)*t],[x+(u-x)*t,y+(y2-y)*t+1.02,z+(v-z)*t],.01,iron,4)}};
  const y1=G+4.3,y2=G+8.2;F(y1,-59.9,-56.1);F(y2,-59.9,-57);for(const[x,z]of[[x1,-56.1],[x1,-59.9]])box(.09,y2-G+1,.09,iron,x,G,z);far(150,()=>{R(x1,-59.9,x1,-56.1,y1);R(x0,-56.1,x1,-56.1,y1);R(x1,-59.9,x1,-57,y2);R(x0,-57,x1,-57,y2)});
  for(const[ya,yb,xa]of[[G,y1,78.95],[y1,y2,78.95]]){const n=20,za=ya>G?-56.2:-55.4,zb=ya>G?-59.4:-59.2;for(let i=1;i<n;i++)box(.75,.035,.2,iron,xa,ya+(yb-ya)*i/n,za+(zb-za)*i/n);for(const q of[-.4,.4])bar([xa+q,ya,za],[xa+q,yb,zb],.05,iron);far(150,()=>R(xa-.4,za,xa-.4,zb,ya,yb))}solid(x1-.1,x1+.1,-60,-59.8,G-1,G+4);solid(78.5,79.4,-58.8,-55.5,G-1,G+3)}
 addSolid(O.slice(0,-1),G-5,RX)}
