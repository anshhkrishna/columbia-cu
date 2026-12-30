// The Close of St. John the Divine: the old orphan asylum (Ithiel Town, 1842), the Peace Fountain, the gardens, the school's play yard, the drive and fence,
// and the two Enclave towers of 2015 along 113th Street.
import {THREE,add,box,cyl,bar,tube,lathe,solid,addSolid,inst,range,far,fence,bench,hedge,terrain,groundAt,rail,froof,fblock,cols,stone,plain,glass,brick,gran,iron,dark,wood,concrete,bluestone,hedgeM,bronze,lamps,M4,dkb} from '../kit.js';
import {verd,ash,pale,band,carve,soot,schist,face,solidG,og,ring,shrine,spire,saint,ball,limb,shrubs,patina} from './st-john-kit.js';
const PI=Math.PI;
export const drop=[/^Town Building/,/^Enclave/,[303.7,379.3]];
export const places=[['Peace Fountain',174,408,15,'Greg Wyatt, 1985. The Archangel Michael embraces a giraffe after beating Satan; under them a smiling Sun and Moon ride on a crab.'],['Homeless Jesus',161.6,371.5,6,'Timothy Schmalz\'s bronze of a man asleep on a bench. Only the wounded feet say who he is.'],['Ithiel Town Building',280,388,12,'Older than the cathedral by fifty years: the Leake & Watts orphan asylum, finished in 1842.'],['Biblical Garden',320,376,10,'Every plant here is named in the Bible.']];
export const stops=[['Peace Fountain',160,398,.8],['Cathedral Close',240,389,1.57]];
// read off the aerial photograph: big crowns all along the drive and the avenue, a clearing east of the fountain
export const trees=[[194,370.6,8,1],[203,370.6,9,1],[212,370.8,8,1],[221,370.8,9,1],[238,364,11,2],[243,369,11,2],[330.8,366.6,8,1],[181.5,366,10,3],[163.6,364.3,13,1],[169,367.6,12,1],[179.6,369.8,11,3],
 [162.2,388.5,15,0],[168.5,391.5,8,3],[177,388.6,12,1],[187.5,394.5,11,3],[191.5,399.5,10,3],[186.5,408,10,3],[202,389.6,14,1],[212,390.4,14,0],[221,392.5,15,1],[230,395,13,2],[237.5,397.5,15,0],[226,401.5,14,1],[234,405.5,14,3],[242.5,404,13,1],[220.5,407.5,11,2],[247.5,396.5,13,1],
 [257,398,14,0],[263,403.5,13,1],[266,395.6,14,2],[272,399.5,12,3],[279,397,12,3],[283,402,11,1],[306.5,393.6,13,1],[307.5,402,12,2],[312.5,408.5,10,3],[330,397.6,12,1],[333.4,405,12,2],[327,408.6,10,3]];
const PF=[174.1,411.4],corten=stone(3,'#5a3c2c',{scale:.5,k:.7,bump:.3});
export function paint(g,{R,line,poly,Gs,Br,Gn,As,Cn}){
 R(Gs,176,345,262,373);R(Gs,157,362,190,374);                                   // slopes south of the nave
 R(Gs,191,355.4,222,369.5);R(Cn,222,355.4,232,369.5);                           // play yard: artificial turf, then paving
 g.strokeStyle=As;g.lineCap='butt';g.lineWidth=10.6;line([[166,377.6],[175,378],[190,378.8],[222,381],[249,385.4],[270,389.4],[306,389.2],[336,389.6]]);g.stroke();g.lineWidth=6.4;line([[151,374.6],[160,375.2],[170,376.6]]);g.stroke();g.strokeStyle=Cn;g.lineWidth=2;line([[153,380.7],[162,381.9],[170,384],[190,385.6],[222,387.6],[246,391.6]]);g.stroke();
 R(As,290.4,357,304.6,392);R(As,244,383,312,391);R(Cn,311,384.4,334,386);R(As,249,382,262,392);R(Gs,304.6,356,311,384);g.strokeStyle=Cn;g.lineWidth=1.2;line([[300.8,358],[310.8,375.4]]);g.stroke();
 R(Gs,304.4,395,336,410);g.fillStyle=Gs;g.beginPath();g.ellipse(320.4,401,11.4,9.2,0,0,7);g.fill();g.fillStyle=Br;g.beginPath();g.arc(318.4,406.4,3.5,0,7);g.fill();g.strokeStyle=Gn;g.lineWidth=1.1;line([[310.4,394.6],[318.4,406.4],[321,410]]);g.stroke();
 R(Gs,305.4,366.4,333.4,385);g.strokeStyle=Gn;g.lineWidth=1.3;g.beginPath();g.arc(320.6,376,4.7,0,7);g.stroke();line([[312,376],[329.4,376]]);g.stroke();line([[320.6,366.8],[320.6,385.6]]);g.stroke();line([[306,366],[311.6,375.8]]);g.stroke();
 g.fillStyle=Br;g.beginPath();g.arc(...PF,12.6,0,7);g.fill();g.fillStyle=Gs;g.beginPath();g.arc(...PF,7.3,0,7);g.fill();g.strokeStyle=Br;g.lineWidth=3.4;line([[158,404.6],[165,405.4]]);g.stroke()}
// ---- Ithiel Town Building: brick over a granite basement, a wooden Ionic temple front at each end
const redB=stone(0,'#6c4b40',{scale:.42}),graniteB=stone(1,'#8e8b84',{scale:.26,k:.7,bump:.5}),wht=stone(3,'#c9c5ba',{k:.35,bump:.1}),doorD=stone(3,'#33221a',{scale:.9,k:.6}),roofW=stone(3,'#d6d6d2',{k:.3,bump:.1}),solar=plain('#14181f',.25,.2),sash=plain('#d9d6cc',.6);
const win12=(F,x,y,w,h)=>{F.b(w+.3,.22,.3,wht,x,y-.22,.1);F.b(w+.3,.3,.2,wht,x,y+h,.08);F.b(w,h,.06,glass,x,y,.03);far(140,()=>{for(const s of[-1,1])F.b(.09,h,.12,sash,x+s*(w/2-.04),y,.06);for(let i=1;i<4;i++)F.b(.035,h,.09,sash,x-w/2+w*i/4,y,.06);for(let i=0;i<=6;i++)F.b(w,i===3?.08:.04,.1,sash,x,y+h*i/6-.03,.06)})};
function town(){const x0=270.6,x1=290,z0=358.2,z1=386,L=-7.2,B=-2.9,H=8.6,xm=(x0+x1)/2;
 box(x1-x0-.6,H-B,z1-z0-8.4,redB,xm,B,(z0+z1)/2);box(x1-x0,B-L+2,z1-z0-6,graniteB,xm,L-2,(z0+z1)/2);box(x1-x0+.4,.35,z1-z0-5.8,wht,xm,B-.2,(z0+z1)/2);
 for(const[z,ry,filled]of[[z1,0,0],[z0,PI,1]]){const F=face(xm,z,ry);F.b(19.6,B-L+2,4.4,graniteB,0,L-2,-2.1);F.b(19.9,.4,4.6,wht,0,B-.25,-2);
  for(let i=0;i<6;i++){const p=F.p(-8.6+i*3.44,0,-1.1);lathe([[.92,0],[.92,.25],[.8,.35],[.72,.5],[.72,1],[.62,9.2],[.7,9.3],[.72,9.5]],wht,p[0],B+.15,p[2],14);box(1.75,.28,1.6,wht,p[0],B+9.75,p[2]);for(const s of[-1,1])for(const e of[-1,1])far(260,()=>add(new THREE.CylinderGeometry(.36,.36,.3,10).rotateX(PI/2),wht,p[0]+s*.72,B+9.5,p[2]+e*.62));if(filled)F.b(1.8,H-B-1,.3,redB,-8.6+i*3.44+1.72,B,-1.2)}
  if(!filled){for(let i=0;i<5;i++){const x=-6.88+i*3.44;if(i===2){F.b(2,4.2,.15,doorD,x,B+.2,-4.05);F.b(2.5,.4,.4,wht,x,B+4.4,-4)}else win12({...F,b:(w,h,d,m,x,y,z,o)=>F.b(w,h,d,m,x,y,z-4.15,o)},x,B+.9,1.5,3.3);win12({...F,b:(w,h,d,m,x,y,z,o)=>F.b(w,h,d,m,x,y,z-4.15,o)},x,B+6.2,1.5,2.8)}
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
 for(const[F,n,w]of[[face(254.65,382.05,0),3,10],[face(249.75,371.9,-PI/2),5,20],[face(265.2,376.75,0),3,10.6]])for(let i=0;i<n;i++){const x=(-.5+(i+.5)/n)*w;win12(F,x,-2.2,1.5,3.4);if(n===3&&i===1&&w===10){F.b(1.7,2.7,.12,doorD,x,-7,.2);F.b(2,.35,.3,wht,x,-4.3,.2)}else{F.b(1.4,1.7,.08,glass,x,-6.2,.17);far(120,()=>{for(let q=-.5;q<=.5;q+=.17)F.b(.025,1.7,.05,iron,x+q,-6.2,.25)})}}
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
// ---- Peace Fountain (1985): 40 feet of dark bronze. A twisted stem opens into the back of a giant crab; on it a mound of drapery
// with the Moon on the west and the Sun on the east; above, Michael leaning out to the south with one great wing raised to the north
const featherG=(()=>{const g=solidG([[-.5,0],[-.42,-.3],[-.46,-.75],[-.2,-1],[.12,-.97],[.46,-.7],[.5,0]],.09);g.translate(0,0,-.045);g.rotateY(PI/2);return g})();
// a twisted, fluted column of bronze through [y,r,x,z] rings
const twist=(X,Y,Z,R,lobes,amp,turn,m,seg=60,rows=26)=>{const p=[],ix=[],at=t=>{const u=t*(R.length-1),j=Math.min(R.length-2,Math.floor(u)),f=u-j,k=f*f*(3-2*f);return R[j].map((v,i)=>v+(R[j+1][i]-v)*(i?k:f))};
 for(let i=0;i<=rows;i++){const t=i/rows,[y,r,cx,cz]=at(t),A=amp*Math.sin(PI*Math.min(1,t*1.25+.12));for(let j=0;j<=seg;j++){const a=j/seg*2*PI,q=r*(1+A*Math.sin(lobes*(a-turn*t))+A*.3*Math.sin((lobes*2+1)*(a-turn*t*1.4)));p.push(X+cx+Math.cos(a)*q,Y+y,Z+cz+Math.sin(a)*q)}}
 for(let i=0;i<rows;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j;ix.push(a,a+seg+1,a+1,a+1,a+seg+1,a+seg+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return add(g,m,0,0,0)};
function peace(){const[X,Z]=PF,y=terrain(X,Z),v=patina,V=p=>[X+p[0],y+p[1],Z+p[2]],L=(P,R,sg,n)=>limb(P.map(V),R,v,sg,n),S=(r,a,b,c,s,o={})=>ball(r,v,X+a,y+b,Z+c,{s,...o}),rust=corten;
 // the brown ring wall, the planting in it, the foot with its loops of wave and four flames
 lathe([[7.45,-.6],[7.45,.8],[7.3,.8],[7.3,.1]],rust,X,y,Z,56);lathe([[3.7,-.4],[3.7,.22],[3.3,.34],[.001,.36]],v,X,y,Z,40);for(let i=0;i<9;i++){const a=i*2*PI/9;add(new THREE.TorusGeometry(.62,.11,5,16).rotateX(PI/2),v,X+Math.cos(a)*2.85,y+.36,Z+Math.sin(a)*2.85)}
 for(let i=0;i<4;i++){const a=i*PI/2+.5,c=Math.cos(a)*2.9,s=Math.sin(a)*2.9;L([[c,.3,s],[c*1.03,.75,s*1.03],[c*.97,1.25,s]],[.24,.2,.02],6);L([[c+.2,.3,s],[c+.26,.7,s+.1],[c+.18,.95,s]],[.16,.12,.02],5)}
 twist(X,y,Z,[[.3,2.05,0,0],[.9,1.5,0,0],[2,1.22,0,0],[2.9,1.35,0,0],[3.6,2,0,0],[4.15,2.85,0,0],[4.5,3.3,0,0]],3,.17,2.6,v);
 // crab: a wide shell with roped rims, a crown of spikes, folded legs, claws
 lathe([[3.2,4.4],[3.5,4.62],[3.56,4.8],[3.46,4.98],[3.5,5.1],[3.3,5.3],[2.4,5.5],[.001,5.6]],v,X,y,Z,52,{s:[1,1,.94]});for(const[q,r,h]of[[3.54,.09,4.62],[3.5,.08,5]])add(new THREE.TorusGeometry(q,r,6,56).rotateX(PI/2),v,X,y+h,Z,{s:[1,1,.94]});
 for(let i=0;i<24;i++){const a=i*PI/12+.1,c=Math.cos(a),s=Math.sin(a)*.94,k=1+(i%3)*.12;L([[c*3.15,5.2,s*3.15],[c*3.4,5.5*1+.02,s*3.4],[c*3.62,5.45+.5*k,s*3.62]],[.2,.13,.01],6,3)}
 for(const a of[.15,.7,1.25,1.8,4.2,4.75,5.3,5.85]){const P=(r,d,h)=>[Math.cos(a+d)*r,h,Math.sin(a+d)*r*.95];L([P(3.3,-.12,4.55),P(3.95,.02,5.05),P(4.02,.1,5)],[.26,.27,.2],7);L([P(4.02,.1,5),P(3.95,.25,4.45),P(3.72,.36,3.95)],[.2,.17,.05],7)}
 for(const s of[-1,1]){const P=(r,d,h)=>[Math.cos(PI+s*(.62+d))*r,h,Math.sin(PI+s*(.62+d))*r*.95];L([P(3.2,.1,4.6),P(4.1,.05,4.75),P(4.45,-.1,4.55)],[.3,.36,.3],8);L([P(4.4,-.08,4.55),P(4.7,-.24,4.45),P(4.5,-.42,4.35),P(4.05,-.52,4.3)],[.34,.4,.24,.03],8);L([P(4.4,-.1,4.4),P(4.35,-.25,4.12),P(4.05,-.42,4.08)],[.24,.2,.03],7)}
 // Satan's head hangs from a claw by its cord on the south-west side
 {const c=-2.55,s=2.75;L([[c*.9,5.1,s*.9],[c*1.04,4.7,s*1.04],[c*1.03,4.2,s*1.03]],[.05,.05,.05],5);S(.42,c*1.03,3.75,s*1.03,[1,1.25,1]);S(.3,c*1.03+.05,3.25,s*1.03,[1,.9,1]);L([[c*1.03-.1,3.95,s*1.03+.3],[c*1.03-.22,3.75,s*1.03+.52]],[.05,.13],6);L([[c*1.03,3.1,s*1.03],[c*1.05,2.75,s*1.03],[c*1.1,2.4,s*1.06]],[.3,.22,.02],7)}
 // mound of twisted drapery, and the fallen figure sprawled along its south side with one leg flung up
 twist(X,y,Z,[[5.3,2.35,.15,0],[6.1,2,.2,.05],[7,1.5,.28,.15],[7.8,1.12,.32,.28],[8.4,.95,.3,.4],[8.9,.5,.28,.45]],7,.1,1.5,v,84,22);
 for(const[h,r]of[[7.9,1.17],[8.12,1.12],[8.34,1.02]])add(new THREE.TorusGeometry(r,.075,5,30).rotateX(PI/2+.16),v,X+.3,y+h,Z+.32);
 L([[1.9,5.75,1.5],[1,5.85,2.15],[0,5.8,2.35],[-.8,5.65,2.2]],[.36,.52,.5,.3],8);L([[-.7,5.7,2.2],[-1.5,5.75,1.9],[-2.2,5.6,1.9]],[.26,.19,.1],7);L([[1.7,5.8,1.6],[1.35,6.5,2.05],[1.55,7.2,1.7]],[.36,.29,.19],8);L([[1.55,7.2,1.7],[1.85,7.45,1.65]],[.16,.07],6);for(const d of[-.16,0,.16])L([[1.55+d*.4,7.15,1.7+d],[1.75+d,7.55,1.7+d]],[.06,.03],5);L([[1.8,5.7,1.4],[2.5,5.95,.9],[2.7,5.6,.2]],[.33,.25,.14],8);
 // Moon (west, drowsing) and Sun (east, with flames): b(a,u,w) is a point a out from the disc, u along it, w up it
 for(const[C,r,n,sun]of[[[-1.1,6.62,-.45],1.42,[-.9,.28,-.2],0],[[1.35,6.7,-.55],1.08,[.86,.25,-.44],1]]){const N=new THREE.Vector3(...n).normalize(),U=new THREE.Vector3(0,1,0).cross(N).normalize(),W=N.clone().cross(U),b=(a,u,w)=>[0,1,2].map(i=>C[i]+(N.getComponent(i)*a+U.getComponent(i)*u+W.getComponent(i)*w)*r),d=(u,w,h=0)=>b(Math.sqrt(Math.max(0,1-u*u-w*w))+h,u,w);
  S(r,...C,[1,1,1]);L([d(0,.28,0),d(0,.05,.1),d(0,-.1,.16)],[.07*r,.1*r,.13*r],7);for(const s of[-1,1]){L([d(s*.12,.3,.03),d(s*.34,.4,.03),d(s*.56,.26,0)],[.05*r,.07*r,.02*r],6);L([d(s*.18,.16,0),d(s*.34,.12,.04),d(s*.5,.14,0)],[.03*r,.06*r,.02*r],6);S(.2*r,...d(s*.42,-.12,-.09),[1,1,1])}
  L([d(-.3,-.32,0),d(0,-.36,.05),d(.3,-.3,0)],[.02*r,.06*r,.02*r],6);L([d(-.22,-.42,0),d(0,-.46,.04),d(.22,-.42,0)],[.02*r,.06*r,.02*r],6);S(.16*r,...d(0,-.68,-.02),[1,1,1]);
  if(sun)for(let i=0;i<13;i++){const t=i*2*PI/13,c=Math.cos(t),s=Math.sin(t);L([b(.1,c*.92,s*.92),b(.16,c*1.2-s*.12,s*1.2+c*.12),b(.1,c*1.5,s*1.5)],[.15,.12,.01],5,4)}else add(new THREE.TorusGeometry(r*1.0,.08,5,36),v,...V(C)).quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),N)}
 // the giraffe Michael saves: haunches over the Moon, one leg kicking back, neck up against his chest
 L([[-.45,8.75,.1],[-.65,8.95,-.6],[-.8,8.8,-1.3]],[.34,.44,.37],9);L([[-.8,8.75,-1.25],[-1.15,8.2,-1.5],[-1.05,7.75,-1.2],[-1.2,7.45,-1.45]],[.33,.17,.1,.09],7);L([[-.6,8.7,-1.2],[-.75,8.1,-1.75],[-.6,7.6,-1.45],[-.7,7.2,-1.6]],[.3,.16,.1,.08],7);L([[-.8,8.95,-1.3],[-.85,9.3,-1.9],[-.8,9.2,-2.5],[-.8,9.35,-2.75],[-.85,9.7,-2.8]],[.24,.13,.1,.12,.03],7);
 L([[-.5,8.9,0],[-.62,9.7,.5],[-.5,10.35,.95]],[.22,.15,.12],8);L([[-.45,10.4,.9],[-.62,10.42,1.25],[-.72,10.3,1.48]],[.13,.12,.07],7);for(const s of[-1,1])L([[-.45+s*.06,10.45,.92],[-.42+s*.09,10.72,.86]],[.025,.045],5);
 // Michael
 L([[.3,8.5,.4],[.24,9.15,.6],[.1,9.85,.85],[.08,10.4,.98]],[.46,.38,.58,.4],12);S(.34,-.12,9.95,1.2,[1,.75,.55]);S(.34,.42,9.95,1.2,[1,.75,.55]);S(.25,-.42,10.25,.62,[1,1,1]);S(.25,.62,10.25,1.3,[1,1,1]);L([[.05,10.4,1],[-.08,10.85,1.22]],[.17,.15],8);S(.25,-.16,11.02,1.34,[.9,1.2,1]);L([[-.28,11.1,1.52],[-.36,10.98,1.62]],[.03,.065],5);far(140,()=>{for(let i=0;i<26;i++){const a=i*2.39996,t=1-i/26*1.05,h=Math.sqrt(1-t*t);S(.062,-.13+Math.cos(a)*h*.235,11.03+t*.29,1.29+Math.sin(a)*h*.235,[1,1,1])}});
 L([[-.42,10.2,.6],[-.98,9.7,.45],[-.95,9.45,.75],[-.4,9.62,1.35]],[.23,.17,.15,.1],8);L([[.65,10.2,1.32],[.92,9.45,1.6],[.75,8.65,1.98]],[.24,.18,.12],8);S(.15,.74,8.55,2,[1,1.1,1]);
 L([[.72,8.75,1.98],[.86,6.5,2.5]],[.09,.012],4);bar(V([.35,8.32,2.02]),V([1.15,8.4,2.12]),.055,v,6);S(.09,.7,8.85,1.96,[1,1,1]);
 L([[.35,8.6,.35],[.2,8.5,-.5],[.35,8.15,-1.3],[.45,7.4,-1.75]],[.4,.33,.2,.12],8);
 // wings: a heavy arm along the top edge and three ranks of overlapping feathers
 const wing=(o,ry,k)=>{const M=M4(X+o[0],Z+o[2],ry),W=(a,b,c)=>M(a*k,y+o[1]+b*k,c*k),E=[[0,0,.05],[.12,1,-.35],[.16,1.72,-1.05],[.1,1.95,-2.2],[.02,1.8,-3.5]],cu=new THREE.CatmullRomCurve3(E.map(p=>new THREE.Vector3(...p)));limb(E.map(p=>W(...p)),[.36*k,.32*k,.24*k,.13*k,.03*k],v,8,14);
  const row=(n,t0,t1,th0,th1,l0,l1,w,dx)=>{for(let i=0;i<n;i++){const t=i/(n-1),q=cu.getPoint(t0+(t1-t0)*t),e=add(featherG,v,...W(q.x+dx+(i%2)*.025,q.y-.04,q.z),{ry,s:[k*(1+Math.abs(dx)*6),(l0+(l1-l0)*t)*k,w*k]});e.rotation.order='YXZ';e.rotation.x=th0+(th1-th0)*Math.pow(t,.8)}};
  row(17,.1,.97,.22,1.42,2.1,1.75,.36,0);for(const s of[-1,1]){row(15,.08,.9,.3,1.35,1.25,.85,.32,s*.05);row(15,.05,.82,.34,1.25,.72,.42,.3,s*.095)}};
 wing([.1,10.15,.55],-.1,1.12);wing([.6,10.1,1],-PI/2-.62,.62);
 addSolid(Array.from({length:12},(_,i)=>[X+7.5*Math.cos(i*PI/6),Z+7.5*Math.sin(i*PI/6)]),y-2,y+1.3);
 // low wall on the north side with the Children's Sculpture Garden: little bronze beasts on it
 for(let i=0;i<22;i++){const a=PI*1.245+i*PI*.615/21;const x=X+13.1*Math.cos(a),z=Z+13.1*Math.sin(a),h=terrain(x,z);box(1.5,.95,.5,schist,x,h-.35,z,{ry:-a-PI/2});box(1.55,.1,.62,bluestone,x,h+.6,z,{ry:-a-PI/2});if(i%2===0)far(140,()=>beast(i/2|0,x,h+.7,z,-a+PI/2,i%4?bronze:v))}
 {const R=[];for(let i=0;i<=16;i++){const a=PI*1.245+i*PI*.615/16;R.push([X+13.1*Math.cos(a),Z+13.1*Math.sin(a)])}for(let i=0;i<16;i++){const[a,b]=[R[i],R[i+1]];addSolid([[a[0],a[1]],[b[0],b[1]],[b[0]*.985+X*.015,b[1]*.985+Z*.015],[a[0]*.985+X*.015,a[1]*.985+Z*.015]],-14,-8.9)}}
 for(const a of[.5,1.3,2.1])bench(X+10.8*Math.cos(a),Z+10.8*Math.sin(a),-a-PI/2);
 // dark yews behind the wall, low planting inside the ring
 {const Q=[];for(let i=0;i<22;i++){const a=PI*1.26+i*PI*.64/21,r=14.9+(i*7%5)*.45,x=X+r*Math.cos(a),z=Z+r*Math.sin(a);Q.push([x,terrain(x,z),z,1.15+(i*5%4)*.2,i%3?4:2,1.05])}for(let i=0;i<34;i++){const a=i*2.4,r=4.5+(i*7%10)*.24;Q.push([X+r*Math.cos(a),y+.05,Z+r*Math.sin(a),.5+(i%4)*.09,i%5===0?5:i%4,.7])}far(300,()=>shrubs(Q))}}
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
 for(const L of[[[157.6,361.4],[157.6,371.6]],[[157.6,382.4],[157.6,391],[157.6,402]]])fence(L,{h:1.5,base:.35,gap:.17,finial:false});
 for(const[z,h]of[[371.5,2.7],[378.1,2.7],[382.2,2.2],[402.2,2.2],[407.2,2.2]]){const y=terrain(157.6,z);box(.95,h+.6,.95,ash,157.6,y-.6,z);box(1.2,.25,1.2,pale,157.6,y+h,z);add(new THREE.ConeGeometry(.75,.6,4).rotateY(PI/4),pale,157.6,y+h+.55,z);solid(157.1,158.1,z-.5,z+.5,y-1,y+h)}
 hedge(158.4,361.6,159.6,370.8,1);hedge(160,401.9,165,402.8,1.1,-10.4);hedge(160,407.5,165,408.4,1.1,-10.4);hedge(158.4,383,159.6,401.5,1.1);banks();parked();bronzes();
 lamps([[186,384.6],[212,388],[238,391.4],[312,386.6],[268,395.6]]);bench(202,391.5,PI);bench(230,393.8,PI)}
// undergrowth: along the avenue fence, down the bank above the drive, along the drive, under the trees
function banks(){const Q=[],put=(x,z,s,t,h)=>Q.push([x,terrain(x,z),z,s,t,h]),j=(i,k)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
 for(let i=0;i<34;i++)put(161+j(i,1)*28,363+j(i,2)*8.6,.6+j(i,3)*.7,i%5,.7+j(i,4)*.3);                       // the south-west corner under the tower
 for(let i=0;i<30;i++){const x=191+i*1.9;if(x>227&&x<235)continue;put(x,370+j(i,5)*1.4,.55+j(i,6)*.45,i%4===1?5:i%5,.8)}   // bank between play yard and drive
 for(let i=0;i<46;i++){const x=162+j(i,7)*84,z=388.6+(x-162)*.075+j(i,8)*3.4;put(x,z,.6+j(i,9)*.75,(i*3)%5,.8)}  // south side of the drive
 for(let i=0;i<30;i++){const x=220+j(i,10)*66,z=397+j(i,11)*12;if(z>408.8||Math.hypot(x-214,z-408)<6||Math.abs(x-245)<2.4)continue;put(x,z,.6+j(i,12)*.7,(i*2)%5,.75)}
 for(let i=0;i<16;i++)put(161+j(i,13)*3,389+j(i,14)*10,.7+j(i,15)*.6,i%3+1,.9);
 for(let i=0;i<30;i++){const a=PI*(1.02+i/29*.96);put(320.4+11*Math.cos(a),401+8.4*Math.sin(a),.75+j(i,16)*.5,i%6===0?5:(i*2)%5,.85)}   // the round lawn by the school
 far(300,()=>shrubs(Q))}
// ---- cars: the Close's staff park nose-in along the south side of the drive and in the yard behind the Town Building
const prof=(P,w,b)=>{const s=new THREE.Shape();s.moveTo(...P[0]);s.splineThru(P.slice(1).map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:4});g.translate(0,0,-(w-2*b)/2);return g};
const CB=[[prof([[-2.2,.36],[-2.24,.62],[-2.15,.9],[-1.3,.99],[-.6,1.02],[1.5,1.02],[2.05,.95],[2.22,.75],[2.22,.4],[1.95,.3],[-1.95,.28]],1.8,.11),prof([[-1.5,.99],[-.75,1.4],[.35,1.43],[1.25,1]],1.5,.1),prof([[-.74,1.42],[.33,1.45],[.25,1.49],[-.64,1.47]],1.32,.04)],
 [prof([[-2.28,.42],[-2.33,.75],[-2.28,1.08],[-1.3,1.12],[-.6,1.13],[1.35,1.12],[2.05,1.04],[2.28,.85],[2.28,.48],[2,.36],[-2,.34]],1.88,.11),prof([[-2.15,1.1],[-1.85,1.6],[.3,1.66],[1.25,1.12]],1.6,.1),prof([[-1.85,1.63],[.28,1.68],[.2,1.73],[-1.75,1.7]],1.44,.04)]],
 CP=['#c4c7ca','#17191b','#3d4348','#e4e4e1','#5f1814','#22324b','#74787a'].map(c=>plain(c,.3,.25)),tint=plain('#0b0e11',.1),rub=plain('#101010',.85),lit=plain('#d8dadb',.3,.2),tail=plain('#6a1210',.35),hubM=plain('#74787c',.45,.3),wheelG=new THREE.CylinderGeometry(.34,.34,.22,14).rotateX(PI/2),hubG=new THREE.CylinderGeometry(.21,.21,.24,10).rotateX(PI/2);
function car(x,z,ry,i){const S=i%5===1||i%5===3?1:0,c=Math.cos(ry),s=-Math.sin(ry),y=(terrain(x+2*c,z+2*s)+terrain(x-2*c,z-2*s))/2+.03,rz=Math.atan2(terrain(x+2*c,z+2*s)-terrain(x-2*c,z-2*s),4),p=M4(x,z,ry),at=(g,m,u,v,w,q)=>{const e=add(g,m,...p(u*Math.cos(rz)-v*Math.sin(rz),y+u*Math.sin(rz)+v*Math.cos(rz),w),{ry,rz,s:q});e.rotation.order='YXZ'};
 at(CB[S][0],CP[i%7],0,0,0);at(CB[S][1],tint,0,0,0);at(CB[S][2],CP[i%7],0,0,0);for(const u of S?[-1.46,1.46]:[-1.38,1.38])for(const w of[-.82,.82]){at(wheelG,rub,u,.34,w);far(120,()=>at(hubG,hubM,u,.34,w))}
 far(140,()=>{const h=S?.93:.8,f=S?2.33:2.27;for(const w of[-.64,.64]){at(BX,lit,f-.03,h,w,[.06,.14,.36]);at(BX,tail,-f-.01,h+.08,w,[.06,.15,.32]);at(BX,CP[i%7],.75,S?1.2:1.08,w*1.55,[.2,.12,.14])}at(BX,dark,f-.03,h-.28,0,[.06,.2,.9]);at(BX,lit,-f-.01,h-.22,0,[.05,.13,.42])});
 const a=[[-2.25,-.9],[2.25,-.9],[2.25,.9],[-2.25,.9]].map(([u,w])=>{const q=p(u,0,w);return[q[0],q[2]]});addSolid(a,y-1,y+1.5)}
const BX=new THREE.BoxGeometry(1,1,1);
// Homeless Jesus (Timothy Schmalz): a bronze park bench with a figure asleep under a blanket, only the feet showing; and the Bison on the grass
function bronzes(){const v=patina,x=161.6,z=370.4,y=terrain(x,z);for(let i=0;i<4;i++)box(2.2,.05,.1,v,x,y+.43,z-.2+i*.13);for(let i=0;i<3;i++)box(2.2,.1,.04,v,x,y+.58+i*.14,z-.3-i*.04);for(const s of[-1,1]){box(.07,.45,.5,v,x+s*1,y,z);box(.07,.5,.07,v,x+s*1,y+.45,z-.32);box(.07,.05,.5,v,x+s*1,y+.68,z-.02)}
 limb([[x-.88,y+.62,z+.02],[x-.55,y+.68,z],[x-.1,y+.64,z+.02],[x+.3,y+.68,z+.1],[x+.72,y+.58,z]],[.15,.24,.21,.18,.11],v,10);ball(.17,v,x-.86,y+.64,z+.03,{s:[1.1,1,1]});for(const s of[-.06,.07])limb([[x+.7,y+.55,z+s],[x+.86,y+.55,z+s],[x+.9,y+.67,z+s]],[.05,.045,.03],v,6);solid(x-1.1,x+1.1,z-.35,z+.35,y-1,y+.95);
 {const X=174.2,Z=368.9,g=terrain(X,Z),p=M4(X,Z,.25),L=(P,R,k=9)=>limb(P.map(q=>p(q[0],g+.25+q[1],q[2])),R,v,k);box(2.8,.6,1.3,gran,X,g-.35,Z,{ry:.25});L([[-1.15,1.05,0],[-.7,1.1,0],[0,1.15,0],[.5,1.35,0],[.85,1.2,0]],[.28,.42,.47,.58,.42],12);L([[.8,1.2,0],[1.15,.95,0],[1.35,.62,0]],[.4,.33,.15],10);L([[1.2,.75,0],[1.15,.4,0]],[.16,.03],6);for(const s of[-1,1]){L([[1.05,1.2,s*.24],[1.08,1.3,s*.42],[1.1,1.5,s*.4]],[.08,.06,.01],6);L([[.6,.9,s*.26],[.62,.45,s*.24],[.6,0,s*.24]],[.24,.1,.08],7);L([[-.85,.95,s*.24],[-1.02,.5,s*.22],[-.92,0,s*.22]],[.25,.09,.08],7)}L([[-1.35,1.15,0],[-1.5,.85,0],[-1.48,.5,0]],[.05,.03,.05],5);solid(X-1.4,X+1.4,Z-.7,Z+.7,g-1,g+2)}}
function parked(){[[169.4,380.2],[173.8,380.4],[178,380.5],[186,380.8],[189.8,381],[193.4,381.2],[197,381.4],[200.8,381.7],[204.7,382],[208.4,382.3],[212,382.5],[217.4,382.9]].forEach(([x,z],i)=>car(x,z,(i%4===2?1:-1)*PI/2-.12+(i%3)*.03,i*3+1));
 [[244.2,389,-.12],[252.6,392.2,-.1],[259.4,393.4,-.05],[294,392.6,0],[300,392.8,PI]].forEach(([x,z,r],i)=>car(x,z,r,i*2+2));[[295.7,374.4],[298.6,374.8],[299.4,382]].forEach(([x,z],i)=>car(x,z,-PI/2+.04,i*4+3))}
// ---- Biblical Garden: a wheel of paths, beds and clipped hedges
function garden(){const cx=320.6,cz=376,y=terrain(cx,cz);hedge(305.6,366.4,306.5,383.6,1.3);hedge(333,367.4,333.8,384.6,1.3);hedge(308.5,384.2,319.4,385,1);hedge(321.8,384.2,332.6,385,1);
 {const Q=[];for(let i=0;i<96;i++){const a=i*2.39996,r=1.7+Math.sqrt(i/96)*7.6,x=cx+r*Math.cos(a)*1.15,z=cz+r*Math.sin(a);if(z>383.3||z<368||x>332||x<312||Math.abs(x-cx)<1.15||Math.abs(z-cz)<1.15||Math.abs(Math.hypot(x-cx,z-cz)-4.7)<1.15)continue;Q.push([x,terrain(x,z),z,.42+(i*7%6)*.09,i%7===0?5:(i*3)%5,.75+(i%3)*.2])}shrubs(Q)}
 lathe([[.001,0],[.9,0],[.9,.35],[.3,.45],[.22,1],[.85,1.2],[.9,1.35],[.8,1.35],[.3,1.15],[.001,1.12]],pale,cx,y,cz,20);solid(cx-.8,cx+.8,cz-.8,cz+.8,y-1,y+1.3);bench(314,376+3.4,.9);bench(327.4,372.4,-2.2);
 // stone wall where the garden stops above the school's lower yard
 }
export default function build(){town();enclave();peace();pulpit();yard();garden()}
