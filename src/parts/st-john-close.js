// The Close of St. John the Divine: the old orphan asylum (Ithiel Town, 1842), the Peace Fountain, the gardens, the school's play yard, the drive and fence,
// and the two Enclave towers of 2015 along 113th Street.
import {THREE,add,box,cyl,bar,tube,sphere,lathe,solid,addSolid,inst,range,far,fence,bench,hedge,terrain,groundAt,rail,froof,fblock,cols,stone,plain,glass,brick,gran,iron,dark,wood,concrete,bluestone,hedgeM,bronze,lamps,M4,dkb} from '../kit.js';
import {verd,ash,pale,band,carve,soot,schist,face,solidG,og,ring,shrine,spire,saint,ball} from './st-john-kit.js';
const PI=Math.PI;
export const drop=[/^Town Building/,/^Enclave/,[303.7,379.3]];
export const places=[['Peace Fountain',174,408,15,'Greg Wyatt, 1985. The Archangel Michael embraces a giraffe after beating Satan; under them a smiling Sun and Moon ride on a crab.'],['Ithiel Town Building',280,388,12,'Older than the cathedral by fifty years: the Leake & Watts orphan asylum, finished in 1842.'],['Biblical Garden',320,376,10,'Every plant here is named in the Bible.']];
export const stops=[['Peace Fountain',160,398,.8],['Cathedral Close',240,389,1.57]];
export const trees=[[194,370.6,9,1],[201,370.6,10,1],[208.5,370.8,9,1],[216,370.8,10,1],[223.5,371,9,1],[231,371.2,10,1],[238,366,9,2],[243,370,10,2],[330.8,366.6,7,1],[309,384,5,1],[196,394,12,1],[222,396,15,0]];
const PF=[174.1,411.4];
export function paint(g,{R,line,poly,Gs,Br,Gn,As,Cn}){
 R(Gs,176,345,262,373);R(Gs,157,362,190,374);                                   // slopes south of the nave
 R(Gs,191,355.4,222,369.5);R(Cn,222,355.4,232,369.5);                           // play yard: artificial turf, then paving
 g.strokeStyle=As;g.lineCap='butt';g.lineWidth=8.4;line([[151,376.5],[190,379],[249,386.5],[306,389]]);g.stroke();g.strokeStyle=Cn;g.lineWidth=2;line([[158,382.6],[190,384.8],[246,391.4]]);g.stroke();
 R(As,290.4,357,304.6,392);R(As,244,383,312,391);R(Cn,304.6,385.6,334,388);
 R(Gs,305.4,366.4,333.4,385);g.strokeStyle=Gn;g.lineWidth=1.3;g.beginPath();g.arc(320.6,376,4.7,0,7);g.stroke();line([[312,376],[329.4,376]]);g.stroke();line([[320.6,366.8],[320.6,385.6]]);g.stroke();line([[306,366],[311.6,375.8]]);g.stroke();
 g.fillStyle=Br;g.beginPath();g.arc(...PF,12.6,0,7);g.fill();g.fillStyle=Gs;g.beginPath();g.arc(...PF,7.3,0,7);g.fill();g.strokeStyle=Br;g.lineWidth=3.4;line([[158,404.6],[165,405.4]]);g.stroke()}
// ---- Ithiel Town Building: brick over a granite basement, a wooden Ionic temple front at each end
const redB=stone(0,'#7b4a3c',{scale:.42}),graniteB=stone(1,'#8e8b84',{scale:.26,k:.7,bump:.5}),wht=stone(3,'#c9c5ba',{k:.35,bump:.1}),roofW=stone(3,'#d6d6d2',{k:.3,bump:.1}),solar=plain('#14181f',.25,.2),sash=plain('#d9d6cc',.6);
const win12=(F,x,y,w,h)=>{F.b(w+.3,.22,.3,wht,x,y-.22,.1);F.b(w+.3,.3,.2,wht,x,y+h,.08);F.b(w,h,.06,glass,x,y,.03);far(140,()=>{for(const s of[-1,1])F.b(.09,h,.12,sash,x+s*(w/2-.04),y,.06);for(let i=1;i<4;i++)F.b(.035,h,.09,sash,x-w/2+w*i/4,y,.06);for(let i=0;i<=6;i++)F.b(w,i===3?.08:.04,.1,sash,x,y+h*i/6-.03,.06)})};
function town(){const x0=270.6,x1=290,z0=358.2,z1=386,L=-7.2,B=-2.9,H=8.6,xm=(x0+x1)/2;
 box(x1-x0-.6,H-B,z1-z0-8.4,redB,xm,B,(z0+z1)/2);box(x1-x0,B-L+2,z1-z0-6,graniteB,xm,L-2,(z0+z1)/2);box(x1-x0+.4,.35,z1-z0-5.8,wht,xm,B-.2,(z0+z1)/2);
 for(const[z,ry,filled]of[[z1,0,0],[z0,PI,1]]){const F=face(xm,z,ry);F.b(19.6,B-L+2,4.4,graniteB,0,L-2,-2.1);F.b(19.9,.4,4.6,wht,0,B-.25,-2);
  for(let i=0;i<6;i++){const p=F.p(-8.6+i*3.44,0,-1.1);lathe([[.92,0],[.92,.25],[.8,.35],[.72,.5],[.72,1],[.62,9.2],[.7,9.3],[.72,9.5]],wht,p[0],B+.15,p[2],14);box(1.75,.28,1.6,wht,p[0],B+9.75,p[2]);for(const s of[-1,1])for(const e of[-1,1])far(260,()=>add(new THREE.CylinderGeometry(.36,.36,.3,10).rotateX(PI/2),wht,p[0]+s*.72,B+9.5,p[2]+e*.62));if(filled)F.b(1.8,H-B-1,.3,redB,-8.6+i*3.44+1.72,B,-1.2)}
  if(!filled){for(let i=0;i<5;i++){const x=-6.88+i*3.44;if(i===2){F.b(2,4.2,.15,wood,x,B+.2,-4.05);F.b(2.5,.4,.4,wht,x,B+4.4,-4)}else win12({...F,b:(w,h,d,m,x,y,z,o)=>F.b(w,h,d,m,x,y,z-4.15,o)},x,B+.9,1.5,3.3);win12({...F,b:(w,h,d,m,x,y,z,o)=>F.b(w,h,d,m,x,y,z-4.15,o)},x,B+6.2,1.5,2.8)}
   // the double flight that replaced the first steps
   const n=14;for(const s of[-1,1])for(let i=0;i<n;i++)F.b(.34,(B-L)*(1-i/n)+1,1.7,graniteB,s*(1.7+i*.34),L-1,1.1);F.b(3.1,B-L+1,2,graniteB,0,L-1,1.05);far(200,()=>{for(const s of[-1,1]){const a=F.p(s*1.6,B+1,1.95),b=F.p(s*6.5,L+1,1.95);bar(a,b,.03,iron);for(let i=0;i<=n;i+=2){const y=B+(L-B)*i/n;cyl(.02,.02,1,iron,...F.p(s*(1.6+i*.34),y,1.95),5)}}const a=F.p(-1.6,B+1,1.95),b=F.p(1.6,B+1,1.95);bar(a,b,.03,iron)})}
  F.g(solidG([[-10,0],[10,0],[0,3]],.3),wht,0,H+1.95,-.75);for(const s of[-1,1])F.g(new THREE.BoxGeometry(10.8,.45,1.4).rotateZ(-s*.291),wht,s*5.05,H+3.6,-.3)}
 box(x1-x0,1.1,z1-z0,wht,xm,H-1+.35-.3,(z0+z1)/2);box(x1-x0-.3,.9,z1-z0-.3,wht,xm,H+.7,(z0+z1)/2);box(x1-x0+1.1,.42,z1-z0+1.1,wht,xm,H+1.55,(z0+z1)/2);
 for(const s of[-1,1]){const w=10.45;add(new THREE.BoxGeometry(w,.16,z1-z0+.4),roofW,xm+s*5,H+3.5,(z0+z1)/2,{rz:-s*.291});}
 {const L2=[];for(let i=0;i<5;i++)for(let j=0;j<15;j++)if(!(i>2&&j>3&&j<8))L2.push([i,j]);for(const[i,j]of L2)add(new THREE.BoxGeometry(1.55,.06,1.6),solar,xm+1.2+i*1.62,H+4.85-i*.485,z0+1.6+j*1.72,{rz:-.291})}
 for(const[F,b]of[[face(x1-.3,(z0+z1)/2,PI/2),1],[face(x0+.3,(z0+z1)/2,-PI/2),0]]){for(let i=0;i<5;i++){const x=-7.6+i*3.8;win12(F,x,B+.9,1.5,3.3);win12(F,x,B+6.2,1.5,2.8);F.b(1.3,1.7,.1,glass,x,L+1,.32);far(120,()=>{for(let q=-.5;q<=.5;q+=.17)F.b(.025,1.7,.05,iron,x+q,L+1,.4)})}}
 solid(x0,x1,z0,z1,-20,13);
 // what is left of the west wing: basement and one storey, a white cornice, solar panels
 const P=[[249.6,361.6],[259.9,361.6],[260.4,352.4],[261.8,352.4],[261.4,366.7],[270.6,366.7],[270.6,376.9],[259.6,376.9],[259.6,382.2],[249.6,382.2]],hW=3.4;
 for(const[a,b,c,d]of[[249.6,361.6,259.7,382.2],[259.6,366.7,270.8,376.9],[260.3,352.4,261.7,367]]){const w=c-a,q=d-b,X=(a+c)/2,Z=(b+d)/2;box(w-.3,hW+3,q-.3,redB,X,-3,Z);box(w,6.2,q,graniteB,X,-9.2,Z);box(w+.1,.35,q+.1,wht,X,-3.1,Z);box(w,.9,q,wht,X,hW-.7,Z);box(w+.7,.35,q+.7,wht,X,hW+.2,Z);box(w-.3,.5,q-.3,wht,X,hW+.5,Z)}addSolid(P,-20,4.6);
 for(const[F,n,w]of[[face(254.65,382.05,0),3,10],[face(249.75,371.9,-PI/2),5,20],[face(265.2,376.75,0),3,10.6]])for(let i=0;i<n;i++){const x=(-.5+(i+.5)/n)*w;win12(F,x,-2.2,1.5,3.4);if(n===3&&i===1&&w===10){F.b(1.7,2.7,.12,wood,x,-7,.2);F.b(2,.35,.3,wht,x,-4.3,.2)}else{F.b(1.4,1.7,.08,glass,x,-6.2,.17);far(120,()=>{for(let q=-.5;q<=.5;q+=.17)F.b(.025,1.7,.05,iron,x+q,-6.2,.25)})}}
 {const Q=[];for(let i=0;i<5;i++)for(let j=0;j<11;j++)if(j%4!==3)Q.push([251.4+i*1.65,4.35,363+j*1.7]);for(let i=0;i<5;i++)for(let j=0;j<4;j++)Q.push([261.6+i*1.65,4.35,369+j*1.8]);inst(new THREE.BoxGeometry(1.5,.08,1.55).rotateX(.09),solar,Q)}
 box(6.6,3.8,7.4,ash,303.6,-7.4,379.3);box(6.9,.25,7.7,roofW,303.6,-3.6,379.3);solid(300.3,306.9,375.6,383,-12,-3)}

// ---- Enclave: precast grids whose uprights lean one way, then the other
const pre=stone(3,'#a9a69f',{scale:.2,k:.35,bump:.15}),dg=glass,unlit=plain('#0d1116',.12),eroof=stone(3,'#8e8c86',{k:.5});
function enclave(){const y0=-9,T=40.6,L=-4.8,fh=(T-.9-L)/15;const run=(ax,a,b,c,s)=>{ // a wall along x (ax 0) or z (ax 1) from a to b at c, facing s
   const n=Math.max(1,Math.round((b-a)/4)),ry=ax?PI/2*s:s>0?0:PI,F=ax?face(c,(a+b)/2,ry):face((a+b)/2,c,ry),W=b-a;for(let k=0;k<5;k++)for(let i=0;i<=n;i++){const x=-W/2+i*W/n;F.b(.62,fh*3+.02,.85,pre,x,L+k*fh*3,.4,{rz:(i===0||i===n?0:((i+k)%2?.045:-.045))})}
   for(let k=0;k<15;k++)for(let i=0;i<n;i++)if((i*7+k*11+(i*k*5)%13+Math.abs(c|0)*3)%9<5)F.fl([[-W/2/n,0],[W/2/n,0],[W/2/n,fh],[-W/2/n,fh]],unlit,-W/2+(i+.5)*W/n,L+k*fh,.02); // rooms with the lights off
   for(let k=0;k<=15;k++)F.b(W+.6,k?.62:.9,.6,pre,0,L+k*fh-.35,.28);for(let i=0;i<n;i++)F.b(.7,1.2,1.1,pre,-W/2+(i+.5)*W/n,T-.2,-.1);far(260,()=>{for(let k=0;k<15;k++)for(let i=0;i<n;i++)F.fl([[-.05,0],[.05,0],[.05,fh],[-.05,fh]],dark,-W/2+(i+(k%2?.36:.64))*W/n,L+k*fh,.06)})};
 for(const[x0,z0,x1,z1]of[[175.4,265.8,267.4,275.7],[178.5,275.7,260.3,282.5],[182.2,282.5,253.7,285.2],[288.6,265.9,319.6,282.5],[302.4,282.5,319.6,285.3]]){box(x1-x0,T-.4-y0,z1-z0,dg,(x0+x1)/2,y0,(z0+z1)/2);box(x1-x0+.5,L-.4+16,z1-z0+.5,pre,(x0+x1)/2,-16,(z0+z1)/2);box(x1-x0,.4,z1-z0,eroof,(x0+x1)/2,T-.4,(z0+z1)/2);solid(x0,x1,z0,z1,y0-6,T)}
 run(0,175.4,267.4,265.8,-1);run(0,182.2,253.7,285.2,1);run(0,253.7,260.3,282.5,1);run(0,260.3,267.4,275.7,1);run(1,265.8,275.7,267.4,1);run(1,275.7,282.5,260.3,1);run(1,265.8,275.7,175.4,-1);run(1,275.7,282.5,178.5,-1);run(1,282.5,285.2,182.2,-1);run(0,175.4,178.5,275.7,1);run(0,178.5,182.2,282.5,1);
 run(0,288.6,319.6,265.9,-1);run(0,302.4,319.6,285.3,1);run(0,288.6,302.4,282.5,1);run(1,265.9,282.5,288.6,-1);run(1,265.9,285.3,319.6,1);
 for(const[x,z,w,h,d]of[[242,274,12,3.6,9],[196,272.5,7,2.6,5.5],[213,271,9,2,5],[227,272,6,2.4,6],[306.5,277.6,6.5,3.4,6.5],[296.5,272,5,2.2,4]])box(w,h,d,eroof,x,T,z)}

// small bronze animals after children's drawings: elephant, penguin, lion, tortoise
const beast=(i,x,y,z,ry,b)=>{const p=M4(x,z,ry),B=(r,u,v,w,s)=>ball(r,b,...p(u,y+v,w),{ry,s}),L=(P,r)=>tube(P.map(q=>p(q[0],y+q[1],q[2])),r,b,5);box(.8,.08,.42,b,...p(0,y,0),{ry});switch(i%4){
 case 0:B(.21,0,.42,0,[1.35,1,.9]);B(.15,.32,.5,0,[1,1.1,1]);for(const s of[-1,1]){B(.13,.24,.5,s*.15,[.9,1.2,.25]);for(const u of[-.17,.17])L([[u,.06,s*.1],[u,.36,s*.1]],.055)}L([[.42,.5,0],[.52,.36,0],[.5,.2,0]],.04);break;
 case 1:B(.17,0,.32,0,[.95,1.5,1]);B(.1,.02,.64,0,[1.1,1,1]);L([[.1,.64,0],[.2,.61,0]],.025);for(const s of[-1,1])B(.09,-.01,.36,s*.17,[.6,1.8,.35]);break;
 case 2:B(.17,-.02,.36,0,[1.6,.9,.85]);B(.19,.25,.48,0,[.7,1,1]);B(.11,.34,.48,0,[1,1,.9]);for(const s of[-1,1])for(const u of[-.2,.18])L([[u,.06,s*.09],[u,.32,s*.09]],.04);L([[-.27,.4,0],[-.4,.3,0],[-.42,.16,0]],.025);break;
 default:B(.26,0,.17,0,[1.15,.62,.95]);B(.08,.35,.2,0,[1.3,1,1]);for(const s of[-1,1])for(const u of[-.2,.2])B(.07,u,.11,s*.2,[1.2,.6,1])}};
// ---- Peace Fountain: 40 feet of green bronze on a double-helix foot
function peace(){const[X,Z]=PF,y=terrain(X,Z),v=verd,S=(r,a,b,c,s,o={})=>ball(r,v,X+a,y+b,Z+c,{s,...o});
 lathe([[7.5,-.6],[7.5,.55],[7.1,.6],[7.1,.2]],gran,X,y,Z,48);lathe([[4.2,-.6],[4.2,.75],[3.8,.8],[3.8,.3],[0,.3]],gran,X,y,Z,36);
 for(let k=0;k<3;k++){const P=[];for(let i=0;i<=16;i++){const t=i/16,a=t*PI*1.6+k*2*PI/3;P.push([X+Math.cos(a)*(1.25-.45*Math.sin(t*PI)),y+.2+t*4,Z+Math.sin(a)*(1.25-.45*Math.sin(t*PI))])}tube(P,.36,v,7)}
 // crab: shell with a spiked rim, claws, legs
 S(3.1,0,4.55,0,[1,.26,.92]);S(2.7,0,4.9,0,[1,.22,.9]);far(200,()=>{for(let i=0;i<26;i++){const a=i*PI/13;add(new THREE.ConeGeometry(.14,.62,5),v,X+Math.cos(a)*2.95,y+4.95,Z+Math.sin(a)*2.72,{rz:-Math.cos(a)*.7,rx:Math.sin(a)*.7})}});
 for(const s of[-1,1]){tube([[X-2.4,y+4.4,Z+s*1.4],[X-3.6,y+4,Z+s*2.1],[X-4.3,y+3.3,Z+s*1.3]],.27,v,7);S(.6,-4.5,2.9,s*.95,[.7,1.15,.6]);add(new THREE.ConeGeometry(.24,1.1,6),v,X-4.75,y+2.2,Z+s*.75,{rx:PI});for(let i=0;i<4;i++)tube([[X-1.2+i*1.1,y+4.4,Z+s*2.4],[X-1.4+i*1.3,y+4.5,Z+s*3.5],[X-1.5+i*1.45,y+3.5,Z+s*4]],.13,v,5)}
 // Moon to the south-west, Sun to the north-east, faces on both
 for(const[a,r]of[[PI*.78,1.45],[-PI*.22,1.3]]){const x=Math.cos(a)*1.25,z=Math.sin(a)*1.25,ry=Math.atan2(Math.cos(a),Math.sin(a));S(r,x,6.3,z,[1,1,.5],{ry});const p=M4(X+x,Z+z,ry);far(120,()=>{for(const s of[-1,1])add(new THREE.SphereGeometry(.16,8,6),v,...p(s*.45,y+6.55,.62));add(new THREE.SphereGeometry(.2,8,6),v,...p(0,y+6.25,.75),{ry,s:[.8,1.5,1]});add(new THREE.TorusGeometry(.5,.09,5,12,PI*.8),v,...p(0,y+6.05,.6),{ry,rz:PI*1.1})});if(r<1.4)for(let i=0;i<14;i++){const t=i*PI/7;add(new THREE.ConeGeometry(.17,.7,5).rotateZ(-PI/2).translate(1.55,0,0).rotateZ(t),v,X+x,y+6.3,Z+z,{ry})}}
 S(1.5,.2,6.6,.1,[1,1.15,1]);for(let k=0;k<4;k++){const P=[];for(let i=0;i<=10;i++){const t=i/10,a=t*PI*1.5+k*PI/2;P.push([X+Math.cos(a)*(1.8-1.2*t),y+5.4+t*3.1,Z+Math.sin(a)*(1.8-1.2*t)])}tube(P,.2,v,6)}
 // giraffes: seven of the nine leaning in, one in Michael's arms
 for(const[a,r,h]of[[.4,1.7,2.6],[1.3,1.9,2.2],[2.2,1.6,2.9],[3.4,1.8,2.3],[4.2,1.6,2.7],[5,1.9,2.1],[5.8,1.7,2.5]]){const c=Math.cos(a),s=Math.sin(a);S(.34,c*r,6.7,s*r,[1.5,.9,.8],{ry:-a});tube([[X+c*(r+.3),y+6.8,Z+s*(r+.3)],[X+c*(r+.35),y+6.8+h*.5,Z+s*(r+.35)],[X+c*(r-.15),y+6.8+h*.9,Z+s*(r-.15)]],.12,v,6);S(.17,c*(r-.3),6.85+h*.9,s*(r-.3),[1.7,.8,.8],{ry:-a});for(const e of[-.2,.25])bar([X+c*r+e,y+6.6,Z+s*r+e],[X+c*(r+.15)+e,y+5.4,Z+s*(r+.15)+e],.06,v,5)}
 // the Archangel: hips, torso, head, arms, sword, two raised wings of long feathers; he faces west
 S(.62,0,8.9,0,[1,1.25,.85]);S(.72,-.15,10.1,0,[.8,1.3,1]);S(.3,-.35,11.45,0,[1,1.2,.95]);cyl(.16,.2,.4,v,X-.28,y+11,Z,8);for(const s of[-1,1]){tube([[X,y+8.6,Z+s*.35],[X-.5+s*.4,y+7.7,Z+s*.7],[X+.3,y+6.9,Z+s*.9]],.27,v,7);tube([[X-.15,y+10.7,Z+s*.7],[X-.7,y+9.9,Z+s*1],[X-1.2,y+9.4,Z+s*.3]],.19,v,7);
  const w=[[X+.2,y+10.7,Z+s*.4],[X+.7,y+11.9,Z+s*1.5],[X+1,y+12,Z+s*2.7],[X+1.2,y+11.4,Z+s*3.6]];tube(w,.2,v,7);for(let i=0;i<13;i++){const t=i/12,z=Z+s*(.6+t*3),yt=y+11+Math.sin(Math.min(1,t*1.5)*PI/2)*.9-Math.max(0,t-.6)*1.3,l=2.3-Math.abs(t-.45)*.9;add(new THREE.BoxGeometry(.07,l,.36),v,X+.45+t*.75,yt-l*.48,z+s*(.1+t*.25),{rx:-s*(.12+t*.5)})}for(let i=0;i<9;i++){const t=i/8;add(new THREE.BoxGeometry(.09,1,.4),v,X+.35+t*.72,y+10.95+Math.sin(Math.min(1,t*1.5)*PI/2)*.65-Math.max(0,t-.6)*1.2,Z+s*(.6+t*2.8),{rx:-s*(.1+t*.4)})}}
 bar([X-1.2,y+9.4,Z+.2],[X-1.9,y+6.9,Z-.7],.06,v);S(.3,-3.2,3.6,0,[1,1.2,1]);tube([[X-2.9,y+4.4,Z],[X-3.2,y+4,Z],[X-3.2,y+3.7,Z]],.12,v,6);
 addSolid(Array.from({length:12},(_,i)=>[X+7.5*Math.cos(i*PI/6),Z+7.5*Math.sin(i*PI/6)]),y-2,y+1.3);
 // low wall on the north side with the Children's Sculpture Garden: little bronze beasts on it
 for(let i=0;i<22;i++){const a=PI*1.14+i*PI*.72/21;const x=X+13.1*Math.cos(a),z=Z+13.1*Math.sin(a),h=terrain(x,z);box(1.5,.95,.5,schist,x,h-.35,z,{ry:-a-PI/2});box(1.55,.1,.62,bluestone,x,h+.6,z,{ry:-a-PI/2});if(i%2===0)far(140,()=>beast(i/2|0,x,h+.7,z,-a+PI/2,i%4?bronze:v))}
 {const R=[];for(let i=0;i<=16;i++){const a=PI*1.14+i*PI*.72/16;R.push([X+13.1*Math.cos(a),Z+13.1*Math.sin(a)])}for(let i=0;i<16;i++){const[a,b]=[R[i],R[i+1]];addSolid([[a[0],a[1]],[b[0],b[1]],[b[0]*.985+X*.015,b[1]*.985+Z*.015],[a[0]*.985+X*.015,a[1]*.985+Z*.015]],-14,-9.6)}}
 for(const a of[.5,1.3,2.1])bench(X+10.8*Math.cos(a),Z+10.8*Math.sin(a),-a-PI/2);
 // clipped yews and beds round the ring
 for(let i=0;i<16;i++){const a=PI*1.1+i*PI*.8/15,x=X+15*Math.cos(a),z=Z+15*Math.sin(a);ball(.62+(i%3)*.14,hedgeM,x,terrain(x,z)+.15,z,{s:[1.15,.85,1.15]})}for(let i=0;i<18;i++){const a=i*PI/9;ball(.5+(i%3)*.12,hedgeM,X+5.7*Math.cos(a),y+.25,Z+5.7*Math.sin(a))}}

// ---- the outdoor pulpit on the lawn: an open Gothic spire inside a small railing (1916)
function pulpit(){const x=214.2,z=408,y=terrain(x,z)-.1,m=ash;for(let i=0;i<4;i++)cyl(2.7-i*.4,2.7-i*.4,.28,gran,x,y+i*.28,z,8);for(let i=0;i<4;i++){const F=face(x,z,i*PI/2);F.b(.32,4,.32,m,1,y+1.1,1);F.ex(ring([[-1,2.4],[-1,3.9],[0,5.6],[1,3.9],[1,2.4]],og(1.5,2.4,1,0,5).slice(1,-1)),.22,m,0,y+1.1,.9);F.b(1.7,.95,.16,m,0,y+1.1,1);shrine(F,1.1,y+4.4,1.1,.55,1.1,2.4,band)}box(2.2,.3,2.2,m,x,y+5.1,z);box(1.1,2.2,1.1,m,x,y+5.4,z);spire(x,y+7.4,z,1.3,4.6,band);
 solid(x-2.6,x+2.6,z-2.6,z+2.6,y-1,y+5);const P=Array.from({length:13},(_,i)=>[x+4*Math.cos(i*PI/6),z+4*Math.sin(i*PI/6)].map((v,k)=>k?Math.min(v,411.9):v));far(200,()=>fence(P,{h:1,gap:.2,finial:false}))}

// ---- play yard south of the nave, the planted bank, the fence and gate on Amsterdam, the drive's furniture
function yard(){const w=(a,b,c,d,h=1.1)=>{const n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/5));for(let i=0;i<n;i++){const x=a+(c-a)*(i+.5)/n,z=b+(d-b)*(i+.5)/n,l=Math.hypot(c-a,d-b)/n;box(l+.05,h+.9,.5,schist,x,terrain(x,z)-.9,z,{ry:Math.atan2(-(d-b),c-a)});box(l+.05,.12,.62,bluestone,x,terrain(x,z)+h,z,{ry:Math.atan2(-(d-b),c-a)})}};
 w(190,372.6,228.6,372.6,.5);w(233,372.6,247,372.6,.5);far(260,()=>{fence([[190,372.6],[204,372.6],[218,372.6],[228.6,372.6]],{h:1.5,gap:.18,base:.55,kerb:schist,finial:false});fence([[190,372.6],[190,364.5]],{h:1.5,gap:.18,finial:false});fence([[233,372.6],[247,372.6]],{h:1.5,gap:.18,base:.55,kerb:schist,finial:false})});
 for(const x of[228.9,232.8]){const y=terrain(x,372.6);box(.8,2.6,.8,schist,x,y-.4,372.6);box(1,.2,1,pale,x,y+2.2,372.6)}
 // court markings, a slide and climbing frame
 far(200,()=>{const y=(x,z)=>terrain(x,z)+.04,wl=plain('#e8e8e2',.9),ln=(a,b,c,d)=>{const n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/2.5));for(let i=0;i<n;i++){const p=[a+(c-a)*i/n,b+(d-b)*i/n],q=[a+(c-a)*(i+1)/n,b+(d-b)*(i+1)/n];bar([p[0],y(...p),p[1]],[q[0],y(...q),q[1]],.045,wl,4)}};for(const[a,b,c,d]of[[194.6,355.4,199.7,355.4],[199.7,355.4,199.7,360.4],[199.7,360.4,194.6,360.4],[194.6,360.4,194.6,355.4],[197.1,355.4,197.1,360.4],[194.6,357.9,199.7,357.9]])ln(a,b,c,d);for(let i=0;i<20;i++){const a=i*PI/10,b=a+PI/10;ln(202.8+2.4*Math.cos(a),357.9+2.4*Math.sin(a),202.8+2.4*Math.cos(b),357.9+2.4*Math.sin(b))}
  const g=terrain(224,357)-0,rd=plain('#b13a24',.5),bl=plain('#2b6f9c',.5);for(const[x,z]of[[222.5,356],[225,356],[222.5,358],[225,358]])cyl(.06,.06,2.6,bl,x,g,z,8);box(2.5,.1,2,rd,223.75,g+1.4,357);add(new THREE.BoxGeometry(3,.08,.7),rd,226.5,g+.75,357,{rz:-.48});add(new THREE.ConeGeometry(2,1,4).rotateY(PI/4),rd,223.75,g+3.1,357)});
 // iron fence on a low granite kerb along the sidewalk, gate posts at the drive and at the garden steps
 for(const L of[[[157.6,361.4],[157.6,372]],[[157.6,381.6],[157.6,391],[157.6,402]]])fence(L,{h:1.5,base:.35,gap:.17,finial:false});
 for(const[z,h]of[[372.2,2.7],[381.4,2.7],[402.2,2.2],[407.2,2.2]]){const y=terrain(157.6,z);box(.95,h+.6,.95,ash,157.6,y-.6,z);box(1.2,.25,1.2,pale,157.6,y+h,z);add(new THREE.ConeGeometry(.75,.6,4).rotateY(PI/4),pale,157.6,y+h+.55,z);solid(157.1,158.1,z-.5,z+.5,y-1,y+h)}
 hedge(158.4,361.6,159.6,371.6,1);hedge(158.4,382,159.6,401.5,1.1);for(let i=0;i<26;i++){const x=163+((i*37)%24),z=362.5+((i*23)%9),s=.5+((i*13)%7)*.1;ball(s,hedgeM,x,terrain(x,z)+s*.3,z)}
 lamps([[186,384.6],[212,388],[238,391.4],[310,387.2],[268,391.8]]);bench(202,391.5,PI);bench(230,393.8,PI)}
// ---- Biblical Garden: a wheel of paths, beds and clipped hedges
function garden(){const cx=320.6,cz=376,y=terrain(cx,cz);hedge(305.6,366.4,306.5,383.6,1.3);hedge(333,367.4,333.8,384.6,1.3);hedge(308.5,384.2,319.4,385,1);hedge(321.8,384.2,332.6,385,1);
 far(260,()=>{const fl=[stone(7,'#6b4a5e',{k:.9}),stone(7,'#8a7a3c',{k:.9}),stone(7,'#5a7045',{k:.9})];for(let i=0;i<8;i++){const a=(i+.5)*PI/4;for(const r of[2.6,6.9,8.6]){const x=cx+r*Math.cos(a+(r>8?.2:0)),z=cz+r*Math.sin(a+(r>8?.2:0));if(z>382.6||z<367.8)continue;ball(r<3?.7:1.05,fl[(i+(r|0))%3],x,terrain(x,z)+.05,z,{s:[1,.5,1]})}}for(let i=0;i<24;i++){const a=i*PI/12;if(i%6===0)continue;for(const r of[4,5.4])ball(.28,hedgeM,cx+r*Math.cos(a),y+.12,cz+r*Math.sin(a))}});
 lathe([[.001,0],[.9,0],[.9,.35],[.3,.45],[.22,1],[.85,1.2],[.9,1.35],[.8,1.35],[.3,1.15],[.001,1.12]],pale,cx,y,cz,20);solid(cx-.8,cx+.8,cz-.8,cz+.8,y-1,y+1.3);bench(314,376+3.4,.9);bench(327.4,372.4,-2.2);
 // stone wall where the garden stops above the school's lower yard
 }
export default function build(){town();enclave();peace();pulpit();yard();garden()}
