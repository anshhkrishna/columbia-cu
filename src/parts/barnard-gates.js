// Barnard's Broadway edge from 116th to 120th Street: the main gate at 117th Street on the axis of Barnard Hall
// (the Geer Memorial Gate of 1921, by Polhemus & Coffin: openwork iron piers, a lintel of cut-out gilt letters, a scrolled overthrow with
// the bear shield and a gilded crown; its scrolls are in barnard-gates-iron.js), the iron fence between ball-topped granite piers with the hedge behind it,
// the 119th Street gate between the Diana Center and Milbank, the guard booth, and the pavement in front: kerb, tree pits, lamp banners,
// the 116th Street subway stairs and the bus shelter by Milbank.
// Positions are measured from the 2024 orthophoto (the stone piers show in it as pale caps about 8 m apart); the gate follows photographs from 2015 and the 1980s,
// the subway stairs photographs of their twins across Broadway.
import {THREE,add,box,cyl,sphere,bar,tube,solid,inst,decal,put,far,iron,dark,globe,concrete,hedgeM,stone,plain,pmat,addSolid,groundAt,prism,lathe} from '../kit.js';
import {lampPole} from './broadway-kit.js';import {overthrow,pierPanel,pierFinial,cresting,frieze} from './barnard-gates-iron.js';

// ---- the numbers everything hangs on
const FX=-154.7,KX=-146.6;                 // fence line (campus edge of the pavement); outer face of the kerb (the street lamps stand on it)
const ZC=-98.2;                            // axis of the main gate = axis of Barnard Hall
const HO=2.3,PW=.56,SW=1.84,OW=1.2;         // half the clear opening; main pier; side screen; stone pier
const ZS=-65.35,ZD=-178.45;                // the fence runs from Sulzberger's corner to the Diana's corner
const X9=-154.3,Z9=[-247.45,-244.3,-240.5,-238.35];   // 119th Street gate: Milbank's wall, the two posts, the Diana's wall
const PIERS=[-69.4,-77.3,-85.2,-111.4,-119.3,-127.2,-135.4,-143.8,-152.2,-160.7,-169.3];   // stone piers in the fence (orthophoto)
const KB=.28,FH=2.45;                      // granite kerb and the ironwork above it
const PITS=[-293.2,-284,-274.6,-263.4,-253.5,-236.3,-224.3,-210.2,-199.9,-192.7,-184.5,-175.8,-145.2,-126.7,-117.2,-106.1,-70.8,-60.2];   // street trees (survey)
const SUB=[[-34.9,-28.9,1],[-20.9,-14.9,-1]],SX0=-150.1,SX1=-148;   // subway stairs: z north, z south, +1 = entered from the north end
const LAMPZ=[-291,-261,-205,-141,-111,-81,-51,-21];        // the street lamps between the crossings on this side, which carry the banners
const gy=(x,z)=>groundAt(x,z).h;

export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 // the planted strip behind the fence, the brick court carried out to the gate line, a granite threshold between the piers
 R(Gs,-157,-172.6,FX-.35,-103.5);R(Gs,-157,-93.9,FX-.35,ZS+.05);
 R(Br,-157,-103.5,FX+.16,-93.9);R(Gn,FX-.42,ZC-HO-.05,FX+.3,ZC+HO+.05);
 // brick between the Diana and Milbank at the 119th Street gate, with its threshold
 R(Br,-158,Z9[0],X9+.1,Z9[3]);R(Gn,X9-.25,Z9[1],X9+.25,Z9[2]);
 // the surveyed roadway wanders up to a metre onto the pavement here: carry the concrete out to the true kerb line,
 // then the granite kerb, and the tree pits against it
 R(Cn,FX+.13,ZD,-149.7,-103.5);R(Cn,FX+.13,-93.9,-149.7,ZS);
 R(Cn,-149.8,-301.5,KX-.3,-1.6);R(Gn,KX-.3,-301.5,KX,-1.6);
 for(const z of PITS)R(Gn,-148.86,z-.9,-147.06,z+.9);
 // subway stairwells
 for(const[a,b]of SUB)R(Gn,SX0-.2,a-.2,SX1+.2,b+.2);
}
export const places=[
 ['Barnard main gate',-155.6,ZC,8,'The Geer Memorial Gate of 1921, wrought iron, on the axis of Barnard Hall. The lintel reads BARNARD COLLEGE OF COLUMBIA UNIVERSITY in gilt letters; the scrollwork above carries the college shield with its bear, FOUNDED A.D. 1889, and a gilded crown.'],
 ['119th Street gate',-155.4,-242.4,6,'Barnard\'s side gate from Broadway, between the Diana Center and the south wing of Milbank Hall.'],
 ['116th Street station',-148.7,-24.4,8,'Stairs down to the 1 train at 116th Street–Columbia University. The station opened with New York\'s first subway line on 27 October 1904.'],
];
export const stops=[['Barnard 119th Street gate',-149.5,-242.4,1.57]];


// ---- materials
const gran=stone(5,'#8f8f8b',{scale:.3,k:.5,bump:.3}),bglass=pmat('bgbg',{params:{color:'#33464d',roughness:.08,metalness:.35},body:'gE=vec3(1.,.78,.5)*uNight*.05*(.6+.8*vn(vWP.xy*1.3));'}),
  gold=plain('#d8a92e',.5,.4),bth=plain('#17201d',.5,.4),mta=plain('#17352b',.5,.4),lens=globe,
  rim=stone(3,'#5b5e5e',{k:.6,bump:.5}),steel=plain('#8f9698',.5,.4),limeP=stone(5,'#b9a48f',{scale:.3,k:.5,bump:.3}),rockP=stone(5,'#ab967f',{scale:.3,k:.7,bump:.9}),sky=plain('#a3cfe8',.5,.4),bthW=plain('#c9d2d4',.5,.4),
  pane=pmat('bgpane',{params:{color:'#b9d0d2',roughness:.1,transparent:true,opacity:.22,depthWrite:false}}),globeS=pmat('bggs',{params:{color:'#e9e4d6',roughness:.35},body:'gE=vec3(1.,.86,.62)*uNight*1.3;'}),
  gglobe=pmat('bggl',{params:{color:'#1f7a4c',roughness:.3},body:'gE=vec3(.1,.8,.32)*uNight*1.1;'}),soil=stone(7,'#3f3526',{scale:.9,k:.9,bump:1.2});
export default function build(){

 const PK=new THREE.BoxGeometry(.017,1,.017),SPR=new THREE.ConeGeometry(.022,.13,4),PO=new THREE.BoxGeometry(.06,1,.06),BALL=new THREE.SphereGeometry(.05,8,6),RING=new THREE.TorusGeometry(.055,.009,4,10);
 const pk=[],spr=[],po=[],ball=[],ring=[];       // pickets, spear tips, posts, post balls, rings: gathered, then drawn as five instanced meshes

 // ================= fence: square pickets with spear tips between two rails, posts with ball caps, on a granite kerb that follows the ground =================
 const run=(x,za,zb,H=FH)=>{const n=Math.max(1,Math.round((zb-za)/2.42));let lo=1e9,hi=-1e9;
  for(let i=0;i<n;i++){const z0=za+(zb-za)*i/n,z1=za+(zb-za)*(i+1)/n,y0=gy(x,z0),y1=gy(x,z1),len=z1-z0,m=Math.max(2,Math.round(len/.125));lo=Math.min(lo,y0,y1);hi=Math.max(hi,y0,y1);
   box(.3,KB+.5,Math.hypot(len,y1-y0)+.02,gran,x,(y0+y1)/2-.5,(z0+z1)/2,{rx:-Math.atan2(y1-y0,len)});
   for(const q of[.13,H-.2])bar([x,y0+KB+q,z0],[x,y1+KB+q,z1],.021,iron,4);
   for(let j=1;j<m;j++){const t=j/m,z=z0+len*t,y=y0+(y1-y0)*t+KB;pk.push([x,y+H/2,z,0,1,H,1]);spr.push([x,y+H+.06,z])}
   for(const[z,y]of i<n-1?[[z0,y0]]:[[z0,y0],[z1,y1]]){po.push([x,y+KB+(H+.1)/2,z,0,1,H+.1,1]);ball.push([x,y+KB+H+.14,z])}}
  solid(x-.14,x+.14,za,zb,lo-1,hi+KB+H)};
 // a dressed granite pier of the fence: plinth, coursed shaft, moulded cap, and a stone ball on top (2022 photograph)
 const pierS=(x,z,w,h)=>{const y=gy(x,z);box(w+.16,.62,w+.16,limeP,x,y-.3,z);box(w+.08,.07,w+.08,limeP,x,y+.32,z);const n=Math.round((h-.75)/.42),ch=(h-.75)/n;
  box(w-.024,h-.3,w-.024,limeP,x,y+.1,z,{noShadow:true});cyl(.13,.19,.1,limeP,x,y+h-.02,z,16);sphere(.25,limeP,x,y+h+.3,z);for(let i=0;i<n;i++)box(w,ch-.026,w,limeP,x,y+.39+i*ch,z);
  const k=w/.72;box(w+.06,.06,w+.06,limeP,x,y+h-.36,z);box(w+.16*k,.07*k,w+.16*k,limeP,x,y+h-.3,z);box(w+.26*k,.13,w+.26*k,limeP,x,y+h-.3+.07*k,z);
  add(new THREE.CylinderGeometry(.05,(w+.22*k)/Math.SQRT2,.17*k,4,1).rotateY(Math.PI/4).toNonIndexed(),limeP,x,y+h-.17+.155*k,z);solid(x-w/2-.06,x+w/2+.06,z-w/2-.06,z+w/2+.06,y-1,y+h)};
 // the two great piers of the main gate: rock-faced courses, a carved shield on the street and court faces, a heavy cap swept up to a pineapple,
 // and a low scrolled buttress on the fence side (2022 photograph). out: +1 the south pier, -1 the north
 const pierG=(x,z,w,h,out)=>{const y=gy(x,z),n=9,b0=.42,ch=(h-.55-b0)/n,sh=y+b0+4*ch;box(w+.14,b0+.4,w+.14,rockP,x,y-.4,z);box(w-.06,h-.5,w-.06,limeP,x,y+.1,z,{noShadow:true});
  for(let i=0;i<n;i++){const yy=y+b0+i*ch,hh=ch-.03,J=i>3&&i<7?[-.5,-.31,.31,.5]:i%2?[-.5,-.2,.2,.5]:[-.5,0,.5];for(let k=0;k<J.length-1;k++){const mid=J.length===4&&k===1&&i>3&&i<7;if(!mid)box(w,hh,(J[k+1]-J[k])*w-.025,rockP,x,yy,z+(J[k]+J[k+1])/2*w)}}
  for(const s of[-1,1]){box(.07,3*ch-.03,.6*w,limeP,x+s*(w/2-.045),sh,z);box(.03,.05,.52*w,limeP,x+s*(w/2),sh+.08,z);
   const S=k=>[[-.2,.98],[-.13,.93],[0,.97],[.13,.93],[.2,.98],[.22,.74],[.15,.42],[.11,.24],[-.11,.24],[-.15,.42],[-.22,.74]].map(([u,v])=>[u*k*w,(.6+(v-.6)*k)*3*ch]);prism(S(1),.05,limeP,x+s*(w/2),sh,z,{ry:Math.PI/2});prism(S(.8),.08,limeP,x+s*(w/2),sh,z,{ry:Math.PI/2})}
  const c=y+h-.55;box(w+.1,.08,w+.1,limeP,x,c,z);box(w+.02,.14,w+.02,limeP,x,c+.08,z);box(w+.18,.09,w+.18,limeP,x,c+.22,z);box(w+.32,.12,w+.32,limeP,x,c+.31,z);box(w+.42,.12,w+.42,limeP,x,c+.43,z);
  const q=Math.SQRT2/2,T=[[0,0],[w*q+.05,0],[w*q-.02,.07],[w*q*.62,.17],[w*q*.4,.36],[.24,.6],[.23,.68],[0,.68]];lathe(T,limeP,x,y+h,z,4);
  cyl(.2,.17,.07,limeP,x,y+h+.68,z,16);cyl(.17,.2,.06,limeP,x,y+h+.75,z,16);sphere(.23,limeP,x,y+h+1.05,z,{s:[1,1.35,1]});
  far(90,()=>{const L=[];for(let j=0;j<8;j++){const v=-.8+j*.23,r=Math.sqrt(1-v*v);for(let i=0;i<10;i++){const a=(i+(j%2)/2)*Math.PI/5;L.push([x+Math.cos(a)*r*.225,y+h+1.05+v*.31,z+Math.sin(a)*r*.225,-a,1,1,1])}}inst(new THREE.OctahedronGeometry(.055),limeP,L)});
  // buttress: a short pier with its own cap and a scroll leaning on the big one
  const bz=z+out*(w/2+.17),bh=3.1;box(w*.7,b0+.4,.36,rockP,x,y-.4,bz);for(let i=0;i<6;i++)box(w*.62,(bh-b0)/6-.03,.32,rockP,x,y+b0+i*(bh-b0)/6,bz);box(w*.58,bh,.3,limeP,x,y,bz,{noShadow:true});box(w*.72,.14,.44,limeP,x,y+bh,bz);
  prism([[0,0],[.36,0],[.36,.1],[.2,.2],[.12,.42],[.1,.66],[0,.72]].map(([u,v])=>[out*(u-.18),v]),w*.5,limeP,x,y+bh+.14,bz,{ry:-Math.PI/2});add(new THREE.CylinderGeometry(.12,.12,w*.56,14).rotateZ(Math.PI/2),limeP,x,y+bh+.27,bz+out*.05);
  solid(x-w/2-.07,x+w/2+.07,Math.min(z-out*w/2,bz+out*.18),Math.max(z-out*w/2,bz+out*.18),y-1,y+h)};
 const PWS=.72;for(const[a,b]of[[ZD,ZC-HO-PW-SW-OW-.32],[ZC+HO+PW+SW+OW+.32,ZS]]){let z=a;for(const p of PIERS.filter(p=>p>a&&p<b).sort((p,q)=>p-q)){run(FX,z,p-PWS/2);pierS(FX,p,PWS,3.05);z=p+PWS/2}run(FX,z,b)}

 // ================= the main gate =================
 const G0=gy(FX,ZC);
 {const PH=4.1,CO=.3;   // underside of the lintel; height of the open band that holds the letters
  // cornice profile (x toward the street), used along the lintel and the side screens
  const corn=(len,z)=>prism([[-.07,0],[.07,0],[.09,.03],[.09,.05],[.16,.16],[.19,.17],[.19,.21],[-.19,.21],[-.19,.17],[-.16,.16],[-.09,.05],[-.09,.03]],len,iron,FX,G0+PH+CO,z);
  const top=G0+PH+CO+.21;
  // openwork main piers: four corner bars, bands, a scrolled panel on every face, a flared cap, a leafy finial
  const ph=PH-.55,pg=pierPanel(PW-.12,ph),PL=[],FL=[];
  for(const s of[-1,1]){const zc=ZC+s*(HO+PW/2),e=PW/2-.03;for(const a of[-e,e])for(const b of[-e,e])box(.06,PH+CO+.3,.06,iron,FX+a,G0-.3,zc+b);
   box(PW+.1,.2,PW+.1,iron,FX,G0-.02,zc);box(PW+.05,.05,PW+.05,iron,FX,G0+.18,zc);for(const y of[.46,PH-.02])box(PW+.03,.05,PW+.03,iron,FX,G0+y,zc);
   for(let i=0;i<4;i++){const a=i*Math.PI/2;PL.push([FX+Math.sin(a)*(PW/2-.03),G0+.5,zc+Math.cos(a)*(PW/2-.03),a])}
   box(PW+.03,.04,PW+.03,iron,FX,G0+PH+CO-.03,zc);add(new THREE.CylinderGeometry((PW+.26)/Math.SQRT2,(PW+.04)/Math.SQRT2,.17,4,1).rotateY(Math.PI/4).toNonIndexed(),iron,FX,top-.125,zc);box(PW+.32,.05,PW+.32,iron,FX,top-.04,zc);
   for(const a of[0,Math.PI/3,-Math.PI/3])FL.push([FX,top,zc,a]);
   solid(FX-PW/2,FX+PW/2,zc-PW/2,zc+PW/2,G0-1,G0+PH);pierG(FX,ZC+s*(HO+PW+SW+OW/2),OW,5.1,s);
   // the lantern on its post just inside the fence
   const lz=ZC+s*7.35,lx=FX-.45,ly=gy(lx,lz);cyl(.045,.06,2.95,iron,lx,ly,lz,10);cyl(.15,.06,.12,iron,lx,ly+2.95,lz,6);cyl(.2,.13,.42,globeS,lx,ly+3.07,lz,6);cyl(.05,.25,.16,iron,lx,ly+3.49,lz,6);sphere(.04,iron,lx,ly+3.69,lz);far(90,()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.sin(a),k=Math.cos(a);bar([lx+c*.13,ly+3.07,lz+k*.13],[lx+c*.2,ly+3.49,lz+k*.2],.012,iron,4)}})}
  far(230,()=>{inst(pg,iron,PL);inst(pierFinial(),iron,FL)});
  // lintel: a bar, cut-out gilt letters with daylight behind them, and the cornice over
  corn(2*HO,ZC);box(.13,.075,2*HO,iron,FX,G0+PH,ZC);
  const L=2*HO-.06;decal((g,W,H)=>{const s='BARNARD COLLEGE OF COLUMBIA UNIVERSITY',px=H*1.3;g.font=`500 ${px}px "Trajan Pro",Optima,Palatino,Georgia,serif`;g.textBaseline='alphabetic';const m=g.measureText(s),cap=g.measureText('E').actualBoundingBoxAscent;g.setTransform((W-16)/m.width,0,0,(H-8)/cap,8,H-4);g.lineWidth=px*.02;g.strokeStyle=g.fillStyle='#e8bd4a';g.fillText(s,0,0);g.strokeText(s,0,0)},2048,96,L,L*96/2048,FX+.05,G0+PH+.075+L*48/2048,ZC,Math.PI/2,{rough:.35,far:260,double:true});
  // overthrow, with the shield, the date, the motto and the crown
  add(overthrow(),iron,FX,top,ZC,{ry:Math.PI/2});
  {const ry=Math.PI/2,hs=[[-.335,1.24],[-.17,1.222],[0,1.215],[.17,1.222],[.335,1.24],[.285,1.1],[.262,.92],[.255,.735],[.13,.68],[0,.605],[-.13,.68],[-.255,.735],[-.262,.92],[-.285,1.1]],sc=k=>hs.map(([u,v])=>[u*k,.94+(v-.94)*k]);
   prism(hs,.1,rim,FX,top,ZC,{ry});prism(sc(.9),.125,iron,FX,top,ZC,{ry});prism(sc(.8),.14,sky,FX,top,ZC,{ry});
   const bear=[[548,628],[590,630],[612,650],[632,700],[637,780],[630,850],[605,870],[598,922],[545,928],[540,912],[562,900],[553,850],[546,872],[525,880],[480,865],[478,850],[508,845],[503,800],[525,788],[545,797],[552,745],[530,742],[500,740],[497,716],[515,710],[495,700],[503,680],[535,678],[556,690],[565,672],[538,660],[534,638]].map(([x,y])=>[(x-575)*.00125,.61+(1005-y)*.00137]);
   far(200,()=>{prism(bear,.18,rim,FX,top,ZC,{ry});sphere(.045,rim,FX+.085,top+.93,ZC-.035,{s:[.5,1.9,1]});sphere(.03,rim,FX+.09,top+1.1,ZC-.012,{s:[.6,.8,1.2]});
    box(.07,.1,.42,iron,FX,top+.485,ZC);for(const s of[-1,1])box(.09,.14,.06,iron,FX,top+.475,ZC+s*.22);
    decal((g,W,H)=>{g.fillStyle='#d9b24c';g.textAlign='center';g.textBaseline='middle';g.font='600 52px Optima,Palatino,Georgia,serif';g.fillText('FOUNDED A.D. 1889',W/2,H*.54,W-12)},512,80,.4,.0625,FX+.045,top+.535,ZC,ry,{rough:.4});
    // the ribbon under the crown carries the motto shared with Columbia
    const word=(s,W,px)=>[(g,w,h)=>{g.fillStyle='#d9b24c';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${px}px Optima,Palatino,Georgia,serif`;g.fillText(s,w/2,h*.54,w-10)},W,96];
    for(const[k,s]of[[-1,'LVMEN'],[0,'TVO VIDEBIMVS'],[1,'IN LVMINE']]){const w=k?.19:.27,a=ry+k*.35,zz=ZC+k*.222,x=FX+(k?.055:.09),yy=top+1.94+(k?.028:0);box(w,.085,.024,iron,x,yy,zz,{ry:a});decal(...word(s,k?230:330,k?62:56),w-.01,(w-.01)*96/(k?230:330),x+Math.sin(a)*.0135,yy+.0425,zz+Math.cos(a)*.0135,a,{rough:.4})}
    for(const s of[-1,1])tube([[FX+.03,top+1.95,ZC+s*.3],[FX+.02,top+2.0,ZC+s*.345],[FX+.01,top+2.07,ZC+s*.325],[FX+.01,top+2.1,ZC+s*.35]],.014,iron,6)});
   // crown: circlet, eight fleurons, four arches, orb and cross
   const y=top+2.03;lathe([[.115,0],[.135,0],[.14,.02],[.13,.03],[.135,.075],[.142,.09],[.12,.09],[.115,0]],gold,FX,y,ZC,28);
   for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);sphere(.022,gold,FX+c*.15,y+.13,ZC+s*.15,{s:[1,1.5,1]});if(i%2===0)tube([[FX+c*.14,y+.09,ZC+s*.14],[FX+c*.19,y+.17,ZC+s*.19],[FX+c*.13,y+.235,ZC+s*.13],[FX,y+.21,ZC]],.016,gold,6)}
   sphere(.042,gold,FX,y+.25,ZC);box(.028,.13,.035,gold,FX,y+.28,ZC);box(.028,.035,.12,gold,FX,y+.33,ZC)}
  // side screens: cornice and scroll friezes, pickets on the kerb, cresting above
  const fr=frieze(SW,.24,6),FZ=[];
  for(const s of[-1,1]){const zc=ZC+s*(HO+PW+SW/2),za=zc-SW/2,n=Math.round(SW/.125);corn(SW,zc);box(.3,KB+.5,SW,gran,FX,G0-.5,zc);
   add(cresting(SW),iron,FX,top,zc,{ry:s*-Math.PI/2});
   for(const y of[KB+.08,KB+.36,PH-.02,PH-.1])box(.05,.05,SW,iron,FX,G0+y,zc);FZ.push([FX,G0+PH+.045,zc,Math.PI/2],[FX,G0+KB+.125,zc,Math.PI/2]);
   for(let j=1;j<n;j++)pk.push([FX,G0+KB+.36+(PH-KB-.4)/2,za+SW*j/n,0,1.2,PH-KB-.4,1.2]);solid(FX-.14,FX+.14,za,za+SW,G0-1,G0+PH)}
  far(120,()=>inst(fr,iron,FZ));
  // the two leaves, standing open into the court: stiles, four rails, pickets, dog bars with spear tips, a band of rings
  const leaf=(x0,hz,sg,Lw,Lh,y,ang=1.43)=>{const dx=-Math.sin(ang),dz=sg*Math.cos(ang),ry=Math.atan2(-dz,dx),P=t=>[x0+dx*t,hz+dz*t],bx=(w,h,d,t,yy)=>{const[px,pz]=P(t);box(w,h,d,iron,px,y+yy,pz,{ry})};
   bx(.065,Lh,.065,.035,.05);bx(.065,Lh,.065,Lw-.035,.05);for(const yy of[.1,1.2,1.48,Lh-.02])bx(Lw-.06,.05,.045,Lw/2,yy);
   const n=Math.round((Lw-.07)/.12);for(let k=0;k<n;k++){const t=.035+(Lw-.07)*k/n,h=(Lw-.07)/n/2;if(k){const[px,pz]=P(t);pk.push([px,y+.1+(Lh-.1)/2,pz,ry,1,Lh-.1,1])}
    const[qx,qz]=P(t+h);pk.push([qx,y+.5,qz,ry,1,.8,1]);spr.push([qx,y+.96,qz]);ring.push([qx,y+1.365,qz,ry])}
   const[ex,ez]=P(Lw);addSolid([[x0+.06,hz],[ex+.06,ez],[ex-.06,ez],[x0-.06,hz]],y-1,y+Lh);
   // hinge straps and the drop bolt
   for(const yy of[.3,Lh-.4])bx(.12,.08,.09,.02,yy);bx(.03,.9,.03,Lw-.1,.02);bx(.16,.24,.07,Lw-.1,1.22)};
  leaf(FX-.12,ZC-HO+.02,1,HO-.03,3.7,G0);leaf(FX-.12,ZC+HO-.02,-1,HO-.03,3.7,G0);
  // the floodlight on the north pier, and the granite spur stones at the foot of the piers
  far(200,()=>{const z=ZC-HO-.12;box(.1,.2,.26,dark,FX+.36,top+.12,z,{rz:-.35});box(.02,.15,.2,lens,FX+.415,top+.13,z,{rz:-.35});box(.05,.16,.05,dark,FX+.24,top,z);
   for(const s of[-1,1])cyl(.1,.16,.45,gran,FX+.02,G0,ZC+s*(HO-.06),10)});
 }

 // ================= the guard booth, on the pavement in front of the north side screen (its dark roof shows in the orthophoto) =================
 {const cx=-153.76,cz=-101.92,y=Math.max(gy(cx-.7,cz-.7),gy(cx+.7,cz-.7),gy(cx+.7,cz+.7)),w=1.36;
  box(w+.14,.5,w+.14,concrete,cx,y-.44,cz);box(w-.04,.98,w-.04,bth,cx,y+.06,cz);box(w-.14,1.12,w-.14,bglass,cx,y+1.02,cz);
  for(const a of[-1,1])for(const b of[-1,1])box(.1,2.2,.1,bth,cx+a*(w/2-.05),y+.06,cz+b*(w/2-.05));
  box(w,.08,w,bth,cx,y+.98,cz);box(w,.24,w,bth,cx,y+2.1,cz);box(w+.16,.05,w+.16,bth,cx,y+2.3,cz);box(w+.34,.08,w+.34,bth,cx,y+2.35,cz);
  add(new THREE.CylinderGeometry(.09,(w+.28)/Math.SQRT2,.5,4,1).rotateY(Math.PI/4).toNonIndexed(),bth,cx,y+2.68,cz);sphere(.07,bth,cx,y+2.98,cz);
  far(120,()=>{for(let i=0;i<4;i++){const a=i*Math.PI/2,c=Math.cos(a),s=Math.sin(a),p=(u,o)=>[cx+u*c+o*s,cz-u*s+o*c],b=(W,H,u,Y,o=w/2-.05)=>{const q=p(u,o);box(W,H,.05,bth,q[0],y+Y,q[1],{ry:a})};
    for(const u of[-.2,.2])b(.03,1.08,u,1.04);for(const Y of[1.38,1.74])b(w-.18,.03,0,Y);
    for(const u of i===2?[0]:[-.3,.3]){const W=i===2?.8:.46;b(W,.04,u,.2,w/2-.015);b(W,.04,u,.86,w/2-.015);b(.04,.7,u-W/2+.02,.2,w/2-.015);b(.04,.7,u+W/2-.02,.2,w/2-.015)}}
   box(.05,.14,.03,gold,cx+.32,y+1,cz-w/2-.02)});
  solid(cx-w/2,cx+w/2,cz-w/2,cz+w/2,y-1,y+2.4)}

 // ================= 119th Street gate: square posts, a short length of fence to each wall, two leaves open into the walk =================
 {const y1=gy(X9,Z9[1]),y2=gy(X9,Z9[2]);run(X9,Z9[0],Z9[1]-.08);run(X9,Z9[2]+.08,Z9[3]);
  for(const[z,y]of[[Z9[1],y1],[Z9[2],y2]]){box(.16,3.15,.16,iron,X9,y-.2,z);box(.24,.06,.24,iron,X9,y+2.95,z);box(.22,.1,.22,iron,X9,y,z);sphere(.11,iron,X9,y+3.11,z);solid(X9-.1,X9+.1,z-.1,z+.1,y-1,y+3)}
  const Lw=(Z9[2]-Z9[1])/2-.1;
  // (the leaf builder lives in the main-gate block's scope, so a plainer one here: frame, pickets, spear tips)
  const leaf=(hz,sg,y)=>{const ang=1.46,dx=-Math.sin(ang),dz=sg*Math.cos(ang),ry=Math.atan2(-dz,dx),P=t=>[X9-.1+dx*t,hz+dz*t],Lh=2.6,bx=(w,h,d,t,yy)=>{const[px,pz]=P(t);box(w,h,d,iron,px,y+yy,pz,{ry})};
   bx(.055,Lh,.055,.03,.06);bx(.055,Lh,.055,Lw-.03,.06);for(const yy of[.12,1.1,Lh-.16])bx(Lw-.05,.045,.04,Lw/2,yy);
   const n=Math.round((Lw-.06)/.125);for(let k=1;k<n;k++){const[px,pz]=P(.03+(Lw-.06)*k/n);pk.push([px,y+.12+(Lh+.02)/2,pz,ry,1,Lh+.02,1]);spr.push([px,y+Lh+.2,pz])}
   const[ex,ez]=P(Lw);addSolid([[X9-.04,hz],[ex+.06,ez],[ex-.06,ez],[X9-.16,hz]],y-1,y+Lh)};
  leaf(Z9[1]+.1,1,y1);leaf(Z9[2]-.1,-1,y2)}

 // ================= everything gathered above, drawn as instanced meshes =================
 far(230,()=>{inst(PK,iron,pk);inst(PO,iron,po)});far(150,()=>{inst(SPR,iron,spr);inst(BALL,iron,ball)});far(70,()=>inst(RING,iron,ring));

 // ================= the hedge behind the fence, clipped square, with a rough top =================
 {const T=[],HX0=FX-1.3,HX1=FX-.38,hs=(z0,z1,h)=>{const n=Math.max(1,Math.round((z1-z0)/5));for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n,y=Math.min(gy(HX0,a),gy(HX0,b),gy(HX1,a),gy(HX1,b)),top=Math.max(gy(HX1,a),gy(HX1,b))+h;box(HX1-HX0,top-y+.3,b-a+.02,hedgeM,(HX0+HX1)/2,y-.3,(a+b)/2);
    for(let z=a+.2;z<b;z+=.42){const k=Math.sin(z*12.9898)*43758.5453,r=k-Math.floor(k);T.push([(HX0+HX1)/2+(r-.5)*.2,top-.06,z,r*6,.5+r*.12,.16+r*.1,.34])}}
   solid(HX0,HX1,z0,z1,gy(HX0,(z0+z1)/2)-1.5,gy(HX0,(z0+z1)/2)+h)};
  hs(-172.3,-124.3,1.5);hs(-123.9,-104.3,1.35);hs(-92.3,ZS+.6,1.35);
  far(200,()=>inst(new THREE.SphereGeometry(1,7,5),hedgeM,T));
  // mulch at the foot of the hedge on the pavement side is hidden by the kerb; a strip of soil shows in each tree pit
  far(120,()=>{for(const z of PITS)box(1.6,.05,1.6,soil,-147.96,gy(-147.96,z)-.015,z,{noShadow:true,rx:-Math.atan2(gy(-147.96,z+.8)-gy(-147.96,z-.8),1.6)})})}

 // ================= Barnard banners on the Broadway street lamps =================
 {const c=document.createElement('canvas');c.width=160;c.height=448;const g=c.getContext('2d');g.fillStyle='#0f4fa8';g.fillRect(0,0,160,448);g.fillStyle='#f4f3ee';g.fillRect(34,26,92,92);g.fillStyle='#0f4fa8';g.font='700 84px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B',80,76);
  g.save();g.translate(80,286);g.rotate(-Math.PI/2);g.fillStyle='#f4f3ee';g.font='600 58px Georgia,serif';g.fillText('BARNARD',0,4,290);g.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const bm=new THREE.MeshStandardMaterial({map:t,roughness:.9}),pg=new THREE.PlaneGeometry(.5,1.4);
  for(const z of LAMPZ)lampPole(-147.2,z,1);far(260,()=>{for(const z of LAMPZ){const x=-147.2,y=gy(x,z)+1.7;for(const ry of[0,Math.PI])add(pg,bm,x-.36,y+2.62,z+(ry?-.004:.004),{ry});for(const yy of[1.9,3.34])bar([x,y+yy,z],[x-.62,y+yy,z],.011,iron,5)}})}

 // ================= 116th Street subway stairs: dark green railings with spiked rails on a kerb, half-green globes, the station sign at the closed end =================
 {const W=SX1-SX0,xc=(SX0+SX1)/2,SL=SUB[0][1]-SUB[0][0];
  // the well is a flat pane whose shader follows the eye down into it: treads, risers, white-tiled walls, the dark passage at the foot
  const well=pmat('bgwell',{vDecl:'attribute vec2 aS;varying vec2 vS;',vMain:'vS=aS;',decl:'varying vec2 vS;',body:`
   {vec3 d=normalize(vWP-cameraPosition);d=vec3(d.x,min(d.y,-.004),d.z*vS.y);vec3 p=vec3(vWP.x-(${SX0.toFixed(2)}),0.,vS.x);float b=1e3;vec3 c=vec3(.05);const float W=${W.toFixed(2)},L=${SL.toFixed(2)};
   float t=(d.x>0.?W-p.x:-p.x)/(abs(d.x)<1e-4?1e-4:d.x);vec3 q=p+d*t;b=t;vec2 k=abs(fract(vec2(q.z/.15,q.y/.075))-.5);float gr=mix(smoothstep(.44,.5,max(k.x,k.y)),.15,clamp(t*.12,0.,1.));c=q.y>-.3?vec3(.2):vec3(.62,.62,.58)*(1.-.35*gr);
   if(d.z>0.){t=(L-p.z)/d.z;q=p+d*t;if(t<b){b=t;c=q.y>-1.05?vec3(.05,.07,.06):vec3(.05);if(q.y<-1.05&&q.y>-1.2)c=vec3(.6);}}else{t=-p.z/d.z;q=p+d*t;if(t<b){b=t;c=vec3(.2);}}
   for(int i=0;i<19;i++){float f=float(i),y=-.17*(f+1.);t=y/d.y;q=p+d*t;if(t<b&&q.z>=f*.29&&q.z<(f+1.)*.29+(i==18?1.:0.)){b=t;float e=fract(q.z/.29);c=vec3(.36,.35,.33)*(.85+.3*vn(q.xz*9.));if(e>.8)c=i==0?vec3(.55,.42,.05):vec3(.17);}
    if(d.z<0.){t=(f*.29-p.z)/d.z;q=p+d*t;if(t>0.&&t<b&&q.y<y+.17&&q.y>y){b=t;c=vec3(.22);}}}
   q=p+d*b;float dk=exp(q.y*.62);gAlb=c*(.12+.88*dk);gN=vec3(0.,1.,0.);gR=.95;gE=c*vec3(1.,.93,.8)*(.05*(1.-dk)+uNight*(.05+.22*(1.-dk)));}`});
  const gc=document.createElement('canvas');gc.width=512;gc.height=232;{const g=gc.getContext('2d');g.fillStyle='#111214';g.fillRect(0,0,512,232);g.fillStyle='#e8e8e8';g.fillRect(0,8,512,3);g.textBaseline='alphabetic';g.font='700 52px Helvetica,Arial,sans-serif';g.fillText('116 Street',18,66);g.font='700 32px Helvetica,Arial,sans-serif';g.fillText('Columbia University',18,106);g.fillText('Station',18,142);g.fillStyle='#ee352e';g.beginPath();g.arc(48,188,30,0,7);g.fill();g.fillStyle='#fff';g.font='700 42px Helvetica,Arial,sans-serif';g.textAlign='center';g.fillText('1',47,203)}
  const gt=new THREE.CanvasTexture(gc);gt.colorSpace=THREE.SRGBColorSpace;gt.anisotropy=8;const signM=new THREE.MeshStandardMaterial({map:gt,roughness:.6});
  const R=[],SP=[],RP=new THREE.BoxGeometry(.022,1,.022),X0=SX0-.1,X1=SX1+.1;
  for(const[zn,zs,dir]of SUB){const zh=dir>0?zn:zs,zt=dir>0?zs:zn,yh=gy(xc,zh),yt=gy(xc,zt);
   {const y=(x,z)=>gy(x,z)+.03,g=new THREE.BufferGeometry(),N=12,P=[],S=[],I=[];for(let i=0;i<=N;i++)for(const x of[SX0,SX1]){const z=zh+(zt-zh)*i/N;P.push(x,y(x,z),z);S.push(SL*i/N,dir)}for(let i=0;i<N;i++){const a=i*2;dir>0?I.push(a,a+2,a+1,a+1,a+2,a+3):I.push(a,a+1,a+2,a+1,a+3,a+2)}
    g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(S,2));g.setIndex(I);g.computeVertexNormals();const e=new THREE.Mesh(g,well);e.receiveShadow=true;put(e)}
   const side=(a,b,n,end)=>{const dx=b[0]-a[0],dz=b[1]-a[1],Ln=Math.hypot(dx,dz),ya=gy(...a),yb=gy(...b),ry=Math.atan2(-dz,dx),P=t=>[a[0]+dx*t,ya+(yb-ya)*t,a[1]+dz*t],mid=P(.5),rz=Math.atan2(yb-ya,Ln),beam=(h,w,yy)=>box(Ln,h,w,mta,mid[0],mid[1]+yy,mid[2],{ry,rz});
    box(Ln+.22,.62,.24,rim,mid[0],mid[1]-.42,mid[2],{ry,rz});beam(.07,.07,.3);beam(.09,.13,1.17);beam(.05,.05,1.05);
    for(let j=0;j<=n;j++){const q=P(j/n);box(.12,1.24,.12,mta,q[0],q[1]+.06,q[2],{ry});box(.17,.12,.17,mta,q[0],q[1]+.2,q[2],{ry})}
    const m=Math.round(Ln/.125);for(let j=1;j<m;j++){const q=P(j/m);if(!end)R.push([q[0],q[1]+.7,q[2],ry,1,.74,1]);SP.push([q[0],q[1]+1.295,q[2]])}
    solid(Math.min(a[0],b[0])-.12,Math.max(a[0],b[0])+.12,Math.min(a[1],b[1])-.12,Math.max(a[1],b[1])+.12,mid[1]-1,mid[1]+1.3)};
   side([X0,zh],[X0,zt],4);side([X1,zh],[X1,zt],4);side([X0,zt],[X1,zt],1,1);solid(SX0,SX1,Math.min(zh+dir*.5,zt),Math.max(zh+dir*.5,zt),Math.min(yh,yt)-1,Math.max(yh,yt)+1);
   // lamp posts at the head: square pedestal, round shaft, capital, a globe green above and white below
   for(const x of[X0,X1]){const y=gy(x,zh);box(.3,.24,.3,rim,x,y-.04,zh);box(.2,1.16,.2,mta,x,y+.16,zh);box(.26,.07,.26,mta,x,y+1.3,zh);cyl(.065,.085,1.15,mta,x,y+1.36,zh,14);cyl(.11,.065,.12,mta,x,y+2.48,zh,14);cyl(.06,.08,.1,mta,x,y+2.6,zh,12);
    add(new THREE.SphereGeometry(.21,18,8,0,Math.PI*2,Math.PI/2,Math.PI/2),globeS,x,y+2.88,zh);add(new THREE.SphereGeometry(.21,18,8,0,Math.PI*2,0,Math.PI/2),gglobe,x,y+2.9,zh);cyl(.222,.222,.03,steel,x,y+2.875,zh,20);
    // the bright handrail turning down into the stair
    const u=x===X0?.16:-.16;far(90,()=>tube([[x+u*.3,y+.98,zh+dir*.12],[x+u,y+.98,zh+dir*.12],[x+u,y+.98,zh+dir*.45],[x+u,y+.05,zh+dir*1.9]],.022,steel,8))}
   // the station sign fills the railing at the closed end, read from the stair and from the pavement behind
   {const w=1.62,h=w*232/512,sp=new THREE.PlaneGeometry(w,h);box(W+.08,.86,.05,mta,xc,yt+.31,zt);for(const s of[-1,1])add(sp,signM,xc,yt+.37+h/2,zt+s*.031,{ry:s>0?0:Math.PI})}}
  far(220,()=>inst(RP,mta,R));far(60,()=>inst(new THREE.ConeGeometry(.022,.09,4),mta,SP))}

 // ================= the bus shelter in front of Milbank: steel frame, glass back and roof, bench, a lit panel at the end =================
 {const x0=-149.15,x1=-147.75,z0=-271,z1=-266.8,y=gy(-148.4,-268.9),Y=(x,z)=>gy(x,z),xm=(x0+x1)/2,zm=(z0+z1)/2,rf=y+2.55;
  for(const z of[z0+.1,zm,z1-.1])box(.08,rf-Y(x0,z)+.2,.08,steel,x0+.06,Y(x0,z)-.2,z);for(const z of[z0+.1,z1-.1])box(.08,rf-Y(x1,z)+.2,.08,steel,x1-.3,Y(x1,z)-.2,z);
  box(x1-x0+.1,.07,.1,steel,xm,rf,z0+.05);box(x1-x0+.1,.07,.1,steel,xm,rf,z1-.05);box(.1,.1,z1-z0,steel,x0+.05,rf,zm);box(.1,.1,z1-z0,steel,x1,rf,zm);
  box(x1-x0,.025,z1-z0-.1,pane,xm,rf+.04,zm,{noShadow:true});for(const z of[(z0+zm)/2,(z1+zm)/2])box(.02,1.95,(z1-z0)/2-.2,pane,x0+.06,y+.42,z,{noShadow:true});box(.03,.05,z1-z0-.2,steel,x0+.06,y+.38,zm);
  box(1.0,1.95,.14,bth,xm-.12,y+.35,z0+.12);for(const s of[-1,1])box(.86,1.75,.01,bthW,xm-.12,y+.45,z0+.12+s*.073);
  box(.36,.05,1.9,steel,x0+.42,y+.46,zm+.5);for(const z of[zm-.3,zm+1.3])box(.05,.55,.3,steel,x0+.42,y-.08,z);
  solid(x0,x0+.14,z0,z1,y-1,rf);solid(x0,x1-.25,z0,z0+.22,y-1,rf);solid(x0+.2,x0+.62,zm-.45,zm+1.45,y-1,y+.5)}
}
