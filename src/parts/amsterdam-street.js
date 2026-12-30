// Street furniture for Amsterdam Avenue: signals on curved mast arms, iron lamps with teardrop lanterns, name plates and parking signs, bus shelters,
// hydrants, baskets, mail boxes, the Citi Bike dock at 119th Street, bicycle racks and tree guards.
// Hydrants, shelters, bus stops, post boxes, baskets, kiosks and racks stand where OpenStreetMap has them; the lamps are spaced from the aerial photo.
import {THREE,box,cyl,add,bar,tube,inst,far,solid,stone,plain,pmat,globe,iron,dark,dkb,alu,concrete,wood,M4,LAMPS} from '../kit.js';
import {KW,KE,ST,XW,Y,atlas,text} from './amsterdam-kit.js';
const PI=Math.PI,E=PI/2,WE=-PI/2;
// street trees inside this part's ground, from the city's census (main.js grows them; this file gives them pits and guards)
export const TREES=[[132.8,271.4],[132.7,237.8],[132.7,231.7],[133,136.7],[133,122],[132.9,113.3],[133,54.8],[132.9,70.1],[132.6,-19.2],[132.6,-11.5],[132.6,-138.3],[132.6,-143.2],[132.6,-176],[132.6,-185],[132.6,-210.8],[132.7,-221],[133.5,-331.4],[133.5,-349.4],[133.5,-366.8],[133.5,-375.6],[133.5,-383.2],[133.5,-416.6],
 [153.4,285.7],[153.4,280.4],[152.9,233.1],[152.7,221.1],[152.7,201.6],[152.7,190.1],[153.1,150.7],[153,138],[152.9,129.2],[152.9,121.5],[152.8,111.6],[154.3,72.7],[152.6,62.9],[152.6,53.3],[152.6,42.7],[152.6,29.2],[153.6,-114.8],[153.7,-125.9],[153.8,-146],[153.3,-202.5],[153.1,-215.6],[153.2,-257.2],[153.1,-279.4],[153.3,-349.5],[153.4,-359.3],[153.4,-367.9],[153.5,-375.8],[153.5,-382],[153.6,-412.5]];

// ---- materials (stone and plain ones are all drawn together)
const steel=plain('#8e9396',.45,.55),galv=plain('#a7abad',.5,.5),yel=plain('#d39a12',.5),black=plain('#17181a',.55,.1),green=plain('#174a33',.55,.1),blue=plain('#1f3f86',.45,.1),citi=plain('#1b57a8',.4,.1),silver=plain('#b9bcbc',.4,.4),orange=plain('#c9601c',.6),rubber=plain('#141414',.85),
 pane=(()=>{const m=plain('#a9c4bd',.1,.1);m.transparent=true;m.opacity=.24;m.depthWrite=false;return m})(),
 lens=pmat('amlens',{params:{roughness:.35},body:'gE=gAlb*(.75+uNight*1.6)*step(.3,max(gAlb.r,gAlb.g));'}),
 [red,amb,grn]=['#ff2a12','#ffb01a','#00d273'].map(c=>{const m=lens.clone();m.onBeforeCompile=lens.onBeforeCompile;m.customProgramCacheKey=lens.customProgramCacheKey;m.color.set(c);return m}),off=['#3a0b08','#35240a','#08301d'].map(c=>plain(c,.3));
const VIS=new THREE.CylinderGeometry(.125,.125,.2,12,1,true,0,PI*1.25).rotateY(-PI*.625+PI/2+PI/2).rotateX(E),DISC=new THREE.CircleGeometry(.1,16),OCT=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,8);

export function street(){
 const S=atlas(2048,{H:1024}),G=atlas(1024,{glow:.75});S.m.alphaTest=.5;
 // ---- printed signs
 const blade=t=>S.cell(300,64,(g,w,h)=>{g.fillStyle='#0d6b45';g.fillRect(0,0,w,h);g.strokeStyle='#e9efe9';g.lineWidth=2.5;g.strokeRect(4,4,w-8,h-8);text(g,t,w/2,h/2+3,44,'#fff',{max:w-26})}),
  cap=t=>t.replace(' ST',' St'),AV=blade('Amsterdam Av'),NAME={},BIG={};for(const s of ST){NAME[s[0]]=blade(cap(s[0]));BIG[s[0]]=S.cell(330,80,(g,w,h)=>{g.fillStyle='#0d6b45';g.fillRect(0,0,w,h);g.strokeStyle='#e9efe9';g.lineWidth=3;g.strokeRect(4,4,w-8,h-8);text(g,cap(s[0]),w/2,h/2+3,58,'#fff',{max:w-40})})}
 const way=d=>S.cell(240,80,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();const X=x=>d>0?x:w-x;g.moveTo(X(228),40);g.lineTo(X(186),8);g.lineTo(X(186),24);g.lineTo(X(12),24);g.lineTo(X(12),56);g.lineTo(X(186),56);g.lineTo(X(186),72);g.closePath();g.fill();text(g,'ONE WAY',w/2-(d*16),42,30,'#111',{max:150})}),WAYR=way(1),WAYL=way(-1),
  plate=(c,L,w=120,h=170)=>S.cell(w,h,(g)=>{g.fillStyle='#f2f1ec';g.fillRect(0,0,w,h);g.strokeStyle=c;g.lineWidth=5;g.strokeRect(5,5,w-10,h-10);L.forEach(([t,y,p,b])=>{if(b){g.fillStyle=c;g.fillRect(8,y-p*.62,w-16,p*1.24)}text(g,t,w/2,y+1,p,b?'#fff':c,{max:w-20})})}),
  NOST=plate('#b3221c',[['NO',36,34,1],['STANDING',76,28,1],['ANYTIME',112,26],['←→',146,30]]),BUSNO=plate('#b3221c',[['NO',36,34,1],['STANDING',76,28,1],['BUS STOP',114,24],['←→',146,30]]),METER=plate('#1c6b3c',[['2 HR',36,38,1],['METERED',82,26],['PARKING',110,26],['9AM–7PM',142,22]]),TURN=S.cell(130,130,(g,w)=>{g.fillStyle='#f4f3ee';g.fillRect(0,0,w,w);g.strokeStyle='#111';g.lineWidth=4;g.strokeRect(5,5,w-10,w-10);text(g,'SPEED',65,26,24,'#111');text(g,'LIMIT',65,50,24,'#111');text(g,'25',65,94,56,'#111')}),
  stop=(t,r)=>S.cell(110,230,(g,w,h)=>{g.fillStyle='#143a7b';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.roundRect(28,12,54,52,8);g.fill();g.fillStyle='#143a7b';g.fillRect(34,20,42,20);g.fillRect(32,46,10,7);g.fillRect(68,46,10,7);g.fillStyle='#fff';g.fillRect(34,64,9,7);g.fillRect(67,64,9,7);text(g,t,w/2,92,17,'#fff',{max:w-10});text(g,'Amsterdam Av',w/2,112,15,'#fff',{max:w-10});r.forEach((q,i)=>{g.fillStyle=i?'#7b3f98':'#2765b8';g.fillRect(8,130+i*46,w-16,38);text(g,q,w/2,151+i*46,28,'#fff',{max:w-24})})}),
  LABEL=S.cell(300,60,(g,w,h)=>{g.fillStyle='#1f3f86';g.fillRect(0,0,w,h);text(g,'UNITED STATES',w/2,18,22,'#fff');text(g,'POSTAL SERVICE',w/2,43,22,'#fff')}),CB=S.cell(200,60,(g,w,h)=>{g.fillStyle='#1b57a8';g.fillRect(0,0,w,h);text(g,'citi bike',w/2,32,38,'#fff',{font:'Arial,Helvetica,sans-serif'})}),
  DNE=S.cell(130,130,(g,w)=>{g.fillStyle='#f4f3ee';g.fillRect(0,0,w,w);g.fillStyle='#c0201c';g.beginPath();g.arc(65,65,59,0,7);g.fill();g.fillStyle='#fff';g.fillRect(18,56,94,18);text(g,'DO NOT',65,38,23,'#fff',{max:80});text(g,'ENTER',65,94,23,'#fff',{max:80})}),
  HOSP=S.cell(240,150,(g,w,h)=>{g.fillStyle='#1d56a5';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(4,4,w-8,90);g.strokeRect(4,98,w-8,48);text(g,'H',36,50,72,'#fff');text(g,'HOSPITAL',148,30,30,'#fff',{max:150});g.fillStyle='#fff';g.beginPath();g.moveTo(108,68);g.lineTo(132,52);g.lineTo(132,63);g.lineTo(186,63);g.lineTo(186,73);g.lineTo(132,73);g.lineTo(132,84);g.fill();text(g,'MOUNT SINAI',w/2,112,19,'#fff',{max:w-20});text(g,'MORNINGSIDE',w/2,133,19,'#fff',{max:w-20})}),
  KIDS=S.cell(130,180,(g,w,h)=>{g.fillStyle='#e6d200';g.beginPath();g.moveTo(65,2);g.lineTo(127,52);g.lineTo(127,126);g.lineTo(3,126);g.lineTo(3,52);g.fill();g.strokeStyle=g.fillStyle='#111';g.lineCap='round';for(const[x,k]of[[46,1],[86,.82]]){const y=118;g.lineWidth=9*k;g.beginPath();g.arc(x,y-72*k,8*k,0,7);g.fill();g.beginPath();g.moveTo(x,y-56*k);g.lineTo(x,y-32*k);g.stroke();g.lineWidth=6*k;for(const s of[-1,1]){g.beginPath();g.moveTo(x,y-32*k);g.lineTo(x+s*12*k,y-4);g.stroke();g.beginPath();g.moveTo(x,y-54*k);g.lineTo(x+s*15*k,y-36*k);g.stroke()}}g.fillStyle='#e6d200';g.fillRect(3,134,124,42);text(g,'SCHOOL',65,156,30,'#111',{max:112})}),
  COMP=S.cell(120,120,(g,w,h)=>{g.fillStyle='#c9601c';g.fillRect(0,0,w,h);text(g,'COMPOST',w/2,44,24,'#fff',{max:w-10});text(g,'NYC',w/2,82,34,'#fff')}),STRIP=t=>S.cell(300,36,(g,w,h)=>{g.fillStyle='#1c4c9c';g.fillRect(0,0,w,h);text(g,t,w/2,h/2+1,21,'#fff',{max:w-16})});
 // ---- lit panels: walking figure, upraised hand, the poster cases of the shelters (left without words) and the kiosk screen
 const WALK=G.cell(120,120,g=>{g.fillStyle='#0b0b0c';g.fillRect(0,0,120,120);g.strokeStyle=g.fillStyle='#f4f6ff';g.lineCap='round';g.beginPath();g.arc(64,24,10,0,7);g.fill();g.lineWidth=15;g.beginPath();g.moveTo(62,46);g.lineTo(58,70);g.stroke();g.lineWidth=9;for(const L of[[[58,72],[74,88],[78,106]],[[56,72],[46,90],[34,104]],[[62,44],[42,54],[38,68]],[[62,44],[78,58],[88,58]]]){g.beginPath();L.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke()}}),
  HAND=G.cell(120,120,g=>{g.fillStyle='#0b0b0c';g.fillRect(0,0,120,120);g.fillStyle=g.strokeStyle='#ff7a1c';g.lineCap='round';g.lineWidth=11;for(const[x,y]of[[40,30],[54,20],[68,22],[82,32]]){g.beginPath();g.moveTo(x,66);g.lineTo(x,y);g.stroke()}g.beginPath();g.moveTo(34,84);g.lineTo(18,62);g.stroke();g.beginPath();g.roundRect(34,58,54,46,16);g.fill()}),
  POST=[G.cell(200,300,(g,w,h)=>{g.fillStyle='#f7f7f4';g.fillRect(0,0,w,h);const F={font:'Helvetica,Arial,sans-serif'};text(g,'WE',56,92,62,'#111',F);text(g,'NYC',w/2,206,86,'#111',{...F,max:172});g.fillStyle='#e4002b';g.beginPath();g.moveTo(144,126);g.bezierCurveTo(88,84,112,46,144,72);g.bezierCurveTo(176,46,200,84,144,126);g.fill()}),
   G.cell(200,300,(g,w,h)=>{const F={font:'Helvetica,Arial,sans-serif',align:'left',max:172};g.fillStyle='#f5c518';g.fillRect(0,0,w,h);[['If You',50],['See',88],['Something,',126],['Say',176],['Something.',214]].forEach(([t,y])=>text(g,t,14,y,35,'#111',F));g.fillStyle='#111';g.fillRect(0,252,w,48);text(g,'MTA',14,277,26,'#fff',F)})],
  LINK=G.cell(200,340,(g,w,h)=>{g.fillStyle='#0e1420';g.fillRect(0,0,w,h);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2d6fb4');q.addColorStop(1,'#122b4a');g.fillStyle=q;g.fillRect(12,12,w-24,h-24);text(g,'LinkNYC',w/2,60,38,'#fff',{max:w-40});text(g,'Free Wi-Fi',w/2,110,28,'#dfe9f4',{max:w-40})});

 // ---- signals. p is a frame at the head (local +z is the way it faces)
 const LIT=[red,amb,grn],SP=[];
 const head=(x,y,z,ry,on)=>{const p=M4(x,z,ry);box(.34,1.06,.2,yel,...p(0,y,0),{ry});for(let i=0;i<3;i++){const c=p(0,y+.88-i*.35,.105);add(DISC,on===i?LIT[i]:off[i],...c,{ry,noShadow:true});SP.push([...p(0,y+.88-i*.35,.2),ry])}cyl(.03,.03,.16,yel,...p(0,y+1.06,0),6);far(90,()=>{for(const h of[.355,.705])box(.35,.012,.21,seam,...p(0,y+h-.006,0),{ry});for(const h of[.18,.53,.88])box(.02,.1,.03,seam,...p(.172,y+h-.05,.05),{ry})})};
 const PED=(x,y,z,ry,go)=>{const p=M4(x,z,ry);box(.44,.46,.24,yel,...p(0,y,.16),{ry});G.panel(go?WALK:HAND,.36,.36,...p(0,y+.23,.285),ry);for(const s of[-1,1])box(.02,.42,.12,yel,...p(s*.21,y+.02,.34),{ry});box(.46,.02,.14,yel,...p(0,y+.45,.34),{ry});box(.05,.05,.2,steel,...p(0,y+.2,.02),{ry})};
 // the walk signals on a corner: sx,sz the corner's side of the crossing; side = there is a side street here to cross
 const peds=(x,z,sx,sz,side)=>{const y=Y(x,z)+2.45;PED(x,y,z,sx<0?E:WE,false);if(side)PED(x,y+.02,z,sz<0?0:PI,true)};
 const plates=(x,z,name,y0=3.9)=>{const y=Y(x,z)+y0;far(170,()=>{for(const s of[1,-1]){S.panel(AV,1.12,.24,x+s*.02+.0,y+.3,z+.62,s*E);if(name)S.panel(NAME[name],1.05,.24,x+.62,y,z+s*.02,s>0?0:PI)}box(.02,.24,1.12,green,x,y+.18,z+.62);if(name)box(1.05,.24,.02,green,x+.62,y-.12,z)})};
 // black iron lamp: flared base, a bracket arm with a scroll under it, a teardrop lantern hung over the road. dir is +1 on the west side (arm toward +x)
 const PL=new THREE.LatheGeometry([[.001,0],[.25,0],[.25,.1],[.19,.18],[.17,.7],[.13,.86],[.15,.92],[.095,1.04],[.085,1.4],[.06,7.5],[.085,7.54],[.085,7.62],[.045,7.68],[.03,7.9],[.05,7.97],[.001,8.12]].map(p=>new THREE.Vector2(...p)),10),
  CAP=new THREE.LatheGeometry([[.001,.76],[.035,.74],[.035,.62],[.07,.56],[.1,.46],[.19,.36],[.21,.3],[.2,.28]].map(p=>new THREE.Vector2(...p)).reverse(),14),GL=new THREE.LatheGeometry([[.001,-.06],[.07,-.04],[.15,.06],[.185,.18],[.185,.3]].map(p=>new THREE.Vector2(...p)),14),CURL=new THREE.TorusGeometry(.17,.02,5,16,5);
 const cob=(x,z,dir)=>{const y=Y(x,z),lx=x+dir*2.15;add(PL,black,x,y,z);tube([[x,y+7.25,z],[x+dir*1.1,y+7.47,z],[lx,y+7.55,z]],.032,black,6);
  far(260,()=>{tube([[x,y+6.35,z],[x+dir*.3,y+6.6,z],[x+dir*.55,y+7.05,z],[x+dir*1.05,y+7.4,z]],.022,black,5);add(CURL,black,x+dir*.27,y+6.98,z,{ry:dir>0?0:PI});cyl(.09,.09,.06,black,x,y+6.32,z,8);cyl(.09,.09,.06,black,x,y+7.22,z,8)});
  add(CAP,black,lx,y+6.78,z);add(GL,globe,lx,y+6.78,z,{noShadow:true});solid(x-.18,x+.18,z-.18,z+.18,y-1,y+4);LAMPS.push([lx,z,y,6.9]);return y};
 // a signal pole: the lamp above, a curved arm over the avenue with the street's name on it, heads at its tip and one on the pole. fz is the way the avenue head faces.
 const mast=(x,z,dir,fz,cross,name,w)=>{const y=cob(x,z,dir),a=5.6,tip=x+dir*a,ry=fz<0?PI:0;tube([[x,y+4.7,z],[x+dir*a*.3,y+5.35,z],[x+dir*a*.65,y+5.8,z],[tip,y+6,z]],.055,black,7);cyl(.105,.105,.35,black,x,y+4.55,z,8);
  head(tip,y+4.73,z,ry,2);head(tip-dir*.42,y+4.73,z,ry+PI,2);if(cross)head(tip-dir*.21,y+4.73,z+(fz<0?.24:-.24),cross,0);box(.95,.07,.07,black,tip-dir*.2,y+5.93,z);head(x+dir*.34,y+3.05,z,ry,2);box(.3,.05,.05,black,x+dir*.18,y+3.9,z);
  if(name)far(260,()=>{const c=x+dir*2.9,h=y+4.98;for(const f of[0,PI])S.panel(BIG[name],1.75,.42,c,h+.21,z+(f?-.02:.02),f);box(1.75,.42,.03,green,c,h,z);for(const o of[-.6,.6])box(.04,.3,.02,black,c+o,h+.4,z)});
  peds(x,z,dir>0?-1:1,fz<0?1:-1,name&&ST.find(s=>s[0]===name)[dir>0?3:4]);plates(x,z,name,4.02);far(90,()=>{box(.3,.62,.22,steel,x,y+1.05,z-.2);for(const h of[1.05,1.6])cyl(.12,.12,.05,steel,x,y+h,z,8)});
  if(w)far(150,()=>{const m=M4(x,z,ry);S.panel(w>0===(fz>0)?WAYR:WAYL,.92,.31,...m(-dir*(fz>0?1:-1)*.5,y+3.45,.11),ry);box(.92,.31,.015,steel,...m(-dir*(fz>0?1:-1)*.5,y+3.29,.095),{ry})})};
 // a plain post with walk signals on the other two corners
 const post=(x,z,sx,sz,side)=>{const y=Y(x,z);cyl(.12,.17,.35,black,x,y,z,8);cyl(.055,.06,3.05,black,x,y+.35,z,8);cyl(.03,.07,.1,black,x,y+3.4,z,8);peds(x,z,sx,sz,side);solid(x-.15,x+.15,z-.15,z+.15,y-1,y+3);far(60,()=>{box(.1,.16,.07,yel,x+(sx<0?.07:-.07),y+1.05,z)})};
 const XWS=133.35,XE=152.35;
 for(const[n,a,b,w,e,t]of ST){const sw=b+1.6,ne=a-1.6,hw=n==='W 116 ST';mast(hw?133.6:XWS,hw?21.9:sw,1,-1,e&&t<=0?E:0,n,t);mast(XE,ne,-1,1,w&&t>=0?WE:0,n,t);post(hw?133.6:XWS,hw?-10.4:ne,-1,-1,w);post(XE,sw,1,1,e)}
 mast(XWS,-95.1,1,-1,0,null,0);mast(XE,-95.3,-1,1,0,null,0);
 {const m=new Map();for(const s of SP){const k=Math.floor(s[2]/64);(m.get(k)||m.set(k,[]).get(k)).push(s)}far(180,()=>{for(const L of m.values()){const v=inst(VIS,visor,L);v.castShadow=false}})}

 // ---- lamps between the corners
 for(const z of[-413,-372,-346,-275.8,-206,-180.4,-124.6,45.4,66,117.6,150.5,214,226,284,297.7])cob(133.2,z,1);
 for(const z of[-418,-378,-354,-338,-286,-268,-205,-181,-137,-111,-23.5,34.8,68.3,116.4,146.6,196,216.5,236.5,276.5,297,315])cob(152.45,z,-1);

 // ---- bus shelters: steel frame, glass back and roof, a bench, and a lit case at the end the bus comes from. dir +1 on the west side
 const shelter=(x,z,dir,i,at)=>{const nm=STRIP('Amsterdam Avenue & '+at);const y=Y(x,z),W=1.35,L=4.1,s=dir>0?-1:1;for(const dz of[-L/2,0,L/2])box(.07,2.5,.09,galv,x+s*W/2,y,z+dz);for(const dz of[-L/2,L/2])box(.07,2.5,.09,galv,x-s*W/2+s*.1,y,z+dz);
  box(W+.35,.09,L+.3,galv,x-s*.05,y+2.5,z);box(W+.2,.03,L+.12,plain0,x-s*.05,y+2.59,z);box(.02,1.75,L-.1,pane,x+s*W/2,y+.45,z,{noShadow:true});for(const h of[.42,2.2])box(.05,.05,L,galv,x+s*W/2,y+h,z);
  const ez=z-dir*(L/2+.02);box(W-.05,1.95,.16,galv,x,y+.35,ez);for(const f of[0,PI])G.panel(POST[i%2],1.14,1.72,x,y+1.33,ez+(f?-.09:.09),f);
  for(const f of[E,WE])S.panel(nm,1.9,.2,x-s*W/2+s*.1+Math.sin(f)*.05,y+1.35,z+dir*L/2,f,{rz:E});box(.09,1.96,.24,citi,x-s*W/2+s*.1,y+.37,z+dir*L/2);
  far(140,()=>{for(let k=0;k<3;k++)box(.11,.035,2,wood,x+s*(.2+k*.14),y+.46,z+dir*.5);for(const o of[-.8,.8])box(.36,.05,.05,galv,x+s*.34,y+.41,z+dir*.5+o);for(const o of[-.8,.8])box(.05,.42,.05,galv,x+s*.34,y,z+dir*.5+o)});
  solid(x+s*W/2-.08,x+s*W/2+.08,z-L/2,z+L/2,y-1,y+2.5);solid(x-W/2,x+W/2,ez-.1,ez+.1,y-1,y+2.5)};
 const busP=(x,z,uv,dir)=>{const y=Y(x,z);cyl(.035,.035,3.5,steel,x,y,z,8);far(150,()=>{for(const f of[0,PI])S.panel(uv,.42,.88,x+dir*.24,y+3.02,z+(f?-.02:.02),f);box(.42,.88,.02,blue,x+dir*.24,y+2.58,z);box(.16,.6,.1,steel,x,y+1.25,z)});solid(x-.05,x+.05,z-.05,z+.05,y-1,y+3)};
 [[131.7,-279.4,1,0,'120 Street'],[131.4,-122.6,1,1,'118 Street'],[131.7,41.2,1,0,'116 Street'],[153.6,-345.1,-1,1,'120 Street'],[153.2,-19.7,-1,0,'116 Street'],[153.3,143.9,-1,1,'114 Street'],[155.6,-210.7,-1,0,'119 Street']].forEach(s=>shelter(...s));
 busP(133.6,-283.6,stop('W 120 St',['M11']),-1);busP(133.6,-126.9,stop('W 118 St',['M11']),-1);busP(133.6,36.6,stop('W 116 St',['M11']),-1);busP(133.6,204.5,stop('W 114 St',['M11']),-1);busP(133.3,-333.7,stop('W 120 St',['M11','M60-SBS']),-1);
 busP(152.3,-341.2,stop('W 120 St',['M11','M60-SBS']),1);busP(152.2,-15.6,stop('W 116 St',['M11']),1);busP(152.2,148.3,stop('W 114 St',['M11']),1);busP(152.3,304,stop('W 112 St',['M11']),1);busP(152.4,-205.4,stop('W 119 St',['M11']),1);

 // ---- parking and speed plates on thin posts
 far(150,()=>{const sg=(x,z,uv,h=.62,w=.44)=>{const y=Y(x,z);cyl(.028,.028,2.9,steel,x,y,z,6);for(const f of[0,PI])S.panel(uv,w,h,x,y+2.5,z+(f?-.034:.034),f);solid(x-.04,x+.04,z-.04,z+.04,y-1,y+2.8)};
  for(const z of[-356,-262,-216,-160+4.5,-104,-33,79,106,157,238,266,312])sg(133.5,z,NOST);for(const z of[-271,-130,33,199])sg(133.5,z,BUSNO);for(const z of[-196,-190,63,75.8,128,145,190,220])sg(133.5,z,METER);
  for(const z of[-331,-292,-250.6+4,-171,-149,-108.7,24,104.4,160,185,265.6])sg(152.2,z,NOST);for(const z of[-337,-12,137,300])sg(152.2,z,BUSNO);for(const z of[-272,-262,-192,-130,-119,45,57,80,124,212,228,290])sg(152.2,z,METER);
  // no way in against the one-way side streets; the hospital sign and the school crossing sign in the block between 113th and 114th
  for(const[,,b,w,e,t]of ST)if(t<0&&e||t>0&&w){const x=t<0?152.65:133.5,z=Math.min(b+6.2,339.5),y=Y(x,z);cyl(.028,.028,2.9,steel,x,y,z,6);box(.76,.76,.012,steel,x,y+2.12,z+.03);S.panel(DNE,.76,.76,x,y+2.5,z-.034,PI);solid(x-.04,x+.04,z-.04,z+.04,y-1,y+2.8)}
  {const x=152.45,z=236.5,y=Y(x,z);box(1.24,.78,.015,steel,x-.02,y+3.36,z-.115);S.panel(HOSP,1.24,.78,x-.02,y+3.75,z-.13,PI);
   const u=133.5,v=263.4,k=Y(u,v);cyl(.028,.028,3.1,steel,u,k,v,6);S.panel(KIDS,.76,1.05,u,k+2.55,v-.05,PI);box(.5,.62,.012,steel,u,k+2.13,v-.035)}
  sg(133.5,-292,TURN,.62,.5);sg(152.2,30,TURN,.62,.5)});

 // ---- hydrants: black barrel, silver bonnet and caps
 far(160,()=>{for(const[x,z,s]of[[132.7,50.8,1],[153,-294.4,-1],[128.75,-49.3,1],[132.9,-252.9,1],[152.5,-250.2,-1],[132.9,302.8,1],[132.9,290,1],[152.7,291.4,-1],[132.7,217.7,1],[152.6,24.5,-1],[152.6,206.2,-1],[132.6,-200.4,1],[132.6,-180.7,1],[132.7,-224.4,1],[152.5,-384.7,-1]]){const y=Y(x,z);
  cyl(.17,.18,.05,black,x,y,z,12);cyl(.105,.12,.5,black,x,y+.05,z,12);cyl(.15,.15,.05,black,x,y+.55,z,12);add(new THREE.SphereGeometry(.125,12,6,0,7,0,E),silver,x,y+.6,z);cyl(.03,.035,.07,silver,x,y+.71,z,5);
  for(const o of[-1,1])add(new THREE.CylinderGeometry(.05,.05,.1,8).rotateX(E),silver,x,y+.43,z+o*.14);add(new THREE.CylinderGeometry(.075,.075,.12,10).rotateZ(E),silver,x+s*.15,y+.38,z);solid(x-.15,x+.15,z-.15,z+.15,y-1,y+.8)}
 // wire baskets
  const ring=new THREE.TorusGeometry(.29,.018,5,18).rotateX(E),B=[];for(const[x,z]of[[152.3,-389.4],[153.6,-408.5],[152.6,-149.4],[153.3,-329.6],[154.2,-300.4],[132.7,-329.8],[133.3,-407.6],[132.9,-296],[152.6,-248.2],[132.6,26.2],[132.6,43.9],[132.7,205.6],[152.7,186.2],[152.7,264],[132.8,160.6]]){const y=Y(x,z);cyl(.235,.22,.8,bag,x,y+.05,z,10);for(const h of[.05,.3,.56,.86])add(ring,green,x,y+h,z);for(let i=0;i<20;i++){const a=i*PI/10;B.push([x+.29*Math.cos(a),y+.46,z+.29*Math.sin(a)])}solid(x-.3,x+.3,z-.3,z+.3,y-1,y+.9)}
  inst(new THREE.BoxGeometry(.014,.84,.014),green,B);
 // two city recycling cans by the law school corner
  for(const[z,m]of[[-11.6,citi],[-12.4,green]]){const x=152.9,y=Y(x,z);cyl(.29,.27,.95,m,x,y,z,16);cyl(.3,.3,.07,silver,x,y+.93,z,16);cyl(.1,.1,.02,dark,x,y+1,z,12);solid(x-.3,x+.3,z-.3,z+.3,y-1,y+1)}
 // mail boxes, compost bin, newspaper box, parking meter, kiosks, police and fire call box, benches
  for(const[x,z,ry]of[[152.9,22.9,WE],[132.2,-333.4,E]]){const y=Y(x,z),p=M4(x,z,ry);for(const a of[-.22,.22])for(const b of[-.2,.2])box(.05,.14,.05,blue,...p(a,y,b),{ry});box(.56,.78,.52,blue,...p(0,y+.14,0),{ry});add(new THREE.CylinderGeometry(.26,.26,.56,16,1,false,0,PI).rotateZ(E),blue,...p(0,y+.92,0),{ry});box(.42,.05,.05,silver,...p(0,y+1.03,.25),{ry});S.panel(LABEL,.5,.1,...p(0,y+.72,.266),ry);solid(x-.3,x+.3,z-.3,z+.3,y-1,y+1.2)}
  {const x=132.9,z=183.9,y=Y(x,z);box(.62,1.15,.62,orange,x,y,z);box(.68,.08,.68,black,x,y+1.15,z);for(const f of[E,WE])S.panel(COMP,.5,.5,x+Math.sin(f)*.32,y+.65,z,f);solid(x-.3,x+.3,z-.3,z+.3,y-1,y+1.2)}
  for(const[x,z,m]of[[152.6,-147.9,blue],[132.8,-334.9,orange]]){const y=Y(x,z);box(.4,.5,.42,m,x,y+.5,z);box(.3,.5,.3,black,x,y,z);box(.02,.34,.32,dark,x+(x>143?-.205:.205),y+.6,z);solid(x-.2,x+.2,z-.2,z+.2,y-1,y+1)}
  {const x=132.7,z=73.1,y=Y(x,z);box(.3,1.55,.3,steel,x,y,z);box(.34,.34,.22,green,x,y+1.55,z);box(.02,.18,.18,globe,x+.155,y+1.2,z)}
  {const x=129.3,z=-34.8,y=Y(x,z);cyl(.05,.05,2.4,steel,x,y,z,8);box(.24,.5,.2,plainR,x,y+1.1,z);cyl(.07,.07,.12,plainR,x,y+2.4,z,8)}
  for(const[x,z]of[[132.8,193.2],[153,225.4]]){const y=Y(x,z);for(let i=0;i<4;i++)box(.1,.03,2,steel,x-.18+i*.12,y+.45,z);for(const o of[-.75,.75])box(.4,.45,.05,steel,x,y,z+o);solid(x-.25,x+.25,z-1,z+1,y-.5,y+.45)}
 // hoops for bicycles, some of them in use
  const hoop=new THREE.TorusGeometry(.4,.026,6,20),H=[[133,209.6],[133,211.5],[152.7,74.9],[152.7,40.3],[152.9,114],[152.9,118.2],[152.9,126.2],[128.8,-46.9],[128.8,-44.9],[152.4,-107],[152.4,-105],[152.4,-103],[152.4,-101],[152.4,-99]];for(const[x,z]of H){const y=Y(x,z);add(hoop,steel,x,y+.46,z,{ry:E});box(.03,.03,.76,steel,x,y+.5,z);cyl(.026,.026,.1,steel,x,y,z,6);solid(x-.05,x+.05,z-.4,z+.4,y-1,y+.86)}
  for(const i of[1,3,5,6,7,9,10,12,13]){const[x,z]=H[i];bike(x+.12,Y(x,z),z,i%2?0:PI,[black,green,plainR,steel][i%4],false)}});
 for(const[x,z]of[[132.8,-386.6],[132.6,-408.6]]){const y=Y(x,z);box(.28,2.85,.88,black,x,y,z);box(.3,.35,.9,steel,x,y,z);for(const f of[E,WE])G.panel(LINK,.78,1.36,x+Math.sin(f)*.15,y+1.95,z,f);solid(x-.2,x+.2,z-.45,z+.45,y-1,y+2.8)}

 // ---- the pushcart with a blue umbrella below 114th Street, where the 2024 aerial photo has it
 {const x=154.35,z=186.3,y=Y(x,z);box(.95,.72,1.8,silver,x,y+.34,z);box(1.05,.05,1.95,steel,x,y+1.06,z);cyl(.022,.022,2.35,steel,x-.1,y+.1,z,8);add(new THREE.CylinderGeometry(.03,1.3,.48,8,1,true),brolly,x-.1,y+2.36,z);solid(x-.5,x+.5,z-.95,z+.95,y-1,y+1.1);
  far(120,()=>{for(const s of[-.6,.6]){for(const o of[-.4,.4])add(new THREE.CylinderGeometry(.21,.21,.07,14).rotateZ(E),rubber,x+o,y+.21,z+s);box(.86,.4,.03,dark,x,y+.55,z+s*1.515)}box(.5,.3,.75,steel,x+.1,y+1.11,z-.5);for(let i=0;i<3;i++)box(.3,.16,.36,[plainR,orange,yel][i],x-.3,y+1.11,z+.05+i*.38);for(let i=0;i<8;i++){const a=i*PI/4;bar([x-.1,y+2.58,z],[x-.1+1.27*Math.sin(a),y+2.12,z+1.27*Math.cos(a)],.008,steel,4)}})}

 // ---- Citi Bike, 29 docks on the east side south of 119th Street: the bikes stand square to the kerb with their wheels in the road
 {const n=29,Z=i=>-228.2+i*.69,x=151.95,D=[],T=[],on=i=>![2,5,9,10,14,17,21,22,26].includes(i);for(let i=0;i<n;i++){const y=Y(x,Z(i));D.push([x,y+.42,Z(i)]);T.push([x,y+.86,Z(i)])}
  for(let i=0;i<n;i++)box(.5,.05,.7,steel,x,Y(x,Z(i))-.01,Z(i));inst(new THREE.BoxGeometry(.3,.8,.17),steel,D);inst(new THREE.BoxGeometry(.32,.1,.19),citi,T);
  far(220,()=>{for(let i=0;i<n;i++)if(on(i))bike(x-1.02,Y(150.9,Z(i)),Z(i),E,citi,true)});
  const z=-207.4,y=Y(x,z);box(.2,2,.5,steel,x,y,z);box(.24,.36,.5,citi,x,y+1.9,z);far(150,()=>{for(const f of[E,WE]){S.panel(CB,.46,.15,x+Math.sin(f)*.125,y+2.1,z,f);box(.02,.5,.36,dark,x+Math.sin(f)*.105,y+1.1,z)}});solid(151.8,152.1,-229,-207,y-1.5,y+.9)}
 // a bicycle standing at x,z; ry turns its front from +z. cb: the shared bike, with mudguards and a basket
 function bike(x,y,z,ry,m,cb){const p=M4(x,z,ry),b=(a,c,r,q=m)=>bar(p(0,y+a[0],a[1]),p(0,y+c[0],c[1]),r,q,5),R=.33,wh=wheel;for(const s of[-.54,.54])add(wh,rubber,...p(0,y+R,s),{ry});const t=cb?.03:.017;
  b([.28,-.05],[.8,-.2],t);b([.28,-.05],[.78,.38],t);if(!cb)b([.74,-.18],[.8,.37],t);b([.28,-.05],[R,-.54],t*.7);b([.72,-.18],[R,-.54],t*.7);b([R,.54],[.98,.34],t*.8);box(.12,.05,.25,black,...p(0,y+.86,-.22),{ry});box(.52,.03,.03,black,...p(0,y+1,.34),{ry});
  if(cb){box(.3,.2,.18,black,...p(0,y+.72,.5),{ry});box(.07,.24,.5,m,...p(0,y+.42,-.54),{ry});box(.1,.1,.3,m,...p(0,y+.28,-.05),{ry})}}

 // ---- guards round the tree pits: low iron hoops on three sides, open to the kerb
 far(100,()=>{const K=[];TREES.forEach(([x,z],i)=>{if(i%4===3)return;const y=Y(x,z),s=x<143?-1:1,a=.62,c=1.17;for(const h of[.2,.5]){box(.022,.022,c*2,iron,x+s*a,y+h,z);for(const o of[-c,c])box(a*2,.022,.022,iron,x,y+h,z+o)}for(let o=-c;o<=c+.01;o+=.195)K.push([x+s*a,y+.27,z+o]);for(let o=-a;o<a;o+=.2)K.push([x+o,y+.27,z-c],[x+o,y+.27,z+c])});inst(new THREE.BoxGeometry(.014,.54,.014),iron,K)});
}
const brolly=plain('#1f63b5',.8);brolly.side=THREE.DoubleSide;
const seam=plain('#7d5a0c',.6);
const visor=(()=>{const m=plain('#b98610',.6);m.side=THREE.DoubleSide;return m})(),plain0=plain('#8fa7a0',.25,.1),bag=plain('#23272a',.7),plainR=plain('#a3231b',.5),wheel=new THREE.TorusGeometry(.31,.022,5,18).rotateY(E);
