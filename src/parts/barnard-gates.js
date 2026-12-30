// Barnard's Broadway edge from 116th to 120th Street: the main gate at 117th Street on the axis of Barnard Hall
// (wrought iron: openwork piers, a lintel lettered in gold, a scrolled overthrow with the bear shield and a crown),
// the tall iron fence on its granite kerb with the hedge behind it, the 119th Street gate between the Diana Center
// and Milbank, the two guard booths, and the pavement in front: kerb, tree pits, lamp banners, the 116th Street subway stairs.
// Positions are measured from the 2024 orthophoto; the gate follows photographs taken from Broadway in 2015 and the 1980s.
import {THREE,add,box,cyl,sphere,bar,solid,inst,decal,put,far,glass,iron,dark,globe,concrete,hedgeM,stone,plain,pmat,addSolid,groundAt} from '../kit.js';

// ---- the numbers everything hangs on
const FX=-154.7,KX=-146.6;                 // fence line (campus edge of the pavement); outer face of the kerb (the street lamps stand on it)
const ZC=-98.2;                            // axis of the main gate = axis of Barnard Hall
const HO=2.3,PW=.56,SW=1.9,OW=.4;          // half the clear opening; main pier; side screen; outer pier
const ZS=-65.35,ZD=-178.45;                // the fence runs from Sulzberger's corner to the Diana's corner
const X9=-154.3,Z9=[-247.45,-244.3,-240.5,-238.35];   // 119th Street gate: Milbank's wall, the two posts, the Diana's wall
const KB=.28,FH=2.45;                      // granite kerb and the ironwork above it
const PITS=[-293.2,-284,-274.6,-263.4,-253.5,-236.3,-224.3,-210.2,-199.9,-192.7,-184.5,-175.8,-145.2,-126.7,-117.2,-106.1,-70.8,-60.2];   // street trees (survey)
const SUB=[[-34.3,-28.6,1],[-20,-14.3,-1]],SX0=-149.3,SX1=-147.6;   // subway stairs: z north, z south, +1 = entered from the north end
const LAMPZ=[-291,-261,-231,-201,-171,-141,-111,-81,-51,-21];        // the street lamps on this side (main.js), which carry the banners
const PX0=-148.7;                          // inner edge of the tree pits
const gy=(x,z)=>groundAt(x,z).h;

export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 // the planted strip behind the fence, the brick court carried out to the gate line, a granite threshold between the piers
 R(Gs,-157,-172.6,FX-.35,-103.5);R(Gs,-157,-93.9,FX-.35,ZS+.05);
 R(Br,-157,-103.5,FX+.16,-93.9);R(Gn,FX-.42,ZC-HO-.05,FX+.3,ZC+HO+.05);
 // brick between the Diana and Milbank at the 119th Street gate, with its threshold
 R(Br,-158,Z9[0],X9+.1,Z9[3]);R(Gn,X9-.25,Z9[1],X9+.25,Z9[2]);
 // the surveyed roadway wanders up to a metre onto the pavement here: carry the concrete out to the true kerb line,
 // then the granite kerb, and the tree pits against it
 R(Cn,-149.8,-301.5,KX-.3,-1.6);R(Gn,KX-.3,-301.5,KX,-1.6);
 for(const z of PITS){R(Gn,PX0-.12,z-1.52,KX-.3,z+1.52);R(Gs,PX0,z-1.4,KX-.36,z+1.4)}
 // subway stairwells
 for(const[a,b]of SUB)R(Gn,SX0-.2,a-.2,SX1+.2,b+.2);
}
export const places=[
 ['Barnard main gate',-155.6,ZC,8,'Wrought-iron gates on Broadway at 117th Street, on the axis of Barnard Hall. The lintel reads BARNARD COLLEGE OF COLUMBIA UNIVERSITY in gilt letters; the scrollwork above carries the college shield with its bear, FOUNDED A.D. 1889, and a gilded crown.'],
 ['119th Street gate',-155.4,-242.4,6,'Barnard\'s side gate from Broadway, between the Diana Center and the south wing of Milbank Hall.'],
 ['116th Street station',-148.7,-24.4,8,'Stairs down to the 1 train at 116th Street–Columbia University. The station opened with New York\'s first subway line on 27 October 1904.'],
];
export const stops=[['Barnard 119th Street gate',-149.5,-242.4,1.57]];

// ---- drawing wrought iron: spirals joined into C and S scrolls (all in metres on a canvas scaled so y is up)
const sp=(cx,cy,r,a0,d,turns)=>{const P=[],n=Math.ceil(turns*26);for(let i=0;i<=n;i++){const t=i/n,a=a0+d*t*turns*6.283,q=r*(1-.84*t);P.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}return P};
// volutes centred on A and B joined by a bar. C-scroll (both curl to the same side, s=±1 picks it) or S-scroll (opposite sides)
const scroll=(g,A,B,r1,r2,s=1,S=false,t1=1.35,t2=1.35,bulge=.28)=>{const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy*s,ny=ux*s,an=Math.atan2(ny,nx),k=S?-1:1;
 const PA=sp(A[0],A[1],r1,an,s,t1).reverse(),PB=sp(B[0],B[1],r2,S?an+Math.PI:an,S?s:-s,t2),a=PA[PA.length-1],b=PB[0],m=L*.36,bu=L*bulge;
 g.beginPath();PA.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.bezierCurveTo(a[0]+ux*m+nx*bu,a[1]+uy*m+ny*bu,b[0]-ux*m+nx*bu*k,b[1]-uy*m+ny*bu*k,b[0],b[1]);PB.forEach(p=>g.lineTo(p[0],p[1]));g.stroke();
 for(const p of[PA[0],PB[PB.length-1]]){g.beginPath();g.arc(p[0],p[1],g.lineWidth*.95,0,7);g.fill()}};
// a spike with a leaf-shaped tip
const spike=(g,x,y0,y1,w=.05)=>{g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke();g.beginPath();g.moveTo(x,y1+w*3.2);g.quadraticCurveTo(x+w*1.5,y1+w*.9,x,y1-w*.6);g.quadraticCurveTo(x-w*1.5,y1+w*.9,x,y1+w*3.2);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(x,y1-w*1.2);g.quadraticCurveTo(x+s*w*2.1,y1-w*1.2,x+s*w*2.2,y1+w*.5);g.stroke()}};
// a canvas of cut-out ironwork as a material: W by H pixels standing for w by h metres, origin at the bottom middle
const cut=(W,w,h,draw,o={})=>{const c=document.createElement('canvas');c.width=W;c.height=Math.round(W*h/w);const g=c.getContext('2d'),k=W/w;g.translate(W/2,c.height);g.scale(k,-k);g.lineCap='round';g.lineJoin='round';g.strokeStyle=g.fillStyle='#0d100f';draw(g);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.1,side:THREE.DoubleSide,roughness:.55,metalness:.2,...o})};
const mirror=(g,f)=>{f(g);g.save();g.scale(-1,1);f(g);g.restore()};
const IRONC='#0d100f',GOLD='#d9b24c';

export default function build(){
 const gran=stone(5,'#8f8f8b',{scale:.3,k:.5,bump:.35}),bglass=pmat('bgbg',{params:{color:'#33464d',roughness:.08,metalness:.35},body:'gE=vec3(1.,.78,.5)*uNight*.05*(.6+.8*vn(vWP.xy*1.3));'}),
  gold=plain('#c9a233',.38,.8,'bggold'),bth=plain('#27362f',.5,.25,'bgbooth'),bthR=plain('#cfd0cb',.6,.1,'bgroof'),mta=plain('#1d4a34',.5,.3,'bgmta'),lens=globe,
  gglobe=pmat('bggl',{params:{color:'#3fae62',roughness:.35},body:'gE=vec3(.18,1.,.42)*uNight*2.2;'}),soil=stone(7,'#3f3526',{scale:.8,k:.7,bump:.8});
 const PK=new THREE.BoxGeometry(.017,1,.017),SPR=new THREE.ConeGeometry(.022,.13,4),PO=new THREE.BoxGeometry(.06,1,.06),BALL=new THREE.SphereGeometry(.05,8,6),RING=new THREE.TorusGeometry(.055,.009,4,12);
 const pk=[],spr=[],po=[],ball=[],ring=[];       // pickets, spear tips, posts, post balls, rings: gathered, then drawn as five instanced meshes

 // ================= the ironwork drawn once and used on several panels =================
 // openwork pier panel: a stem of alternating C-scrolls in a frame (.44 x 3.3 m)
 const panelM=cut(128,.44,3.3,g=>{g.lineWidth=.022;g.strokeRect(-.2,.02,.4,3.26);g.lineWidth=.02;
  for(let i=0;i<8;i++){const y=.08+i*.4,s=i%2?1:-1;scroll(g,[s*.05,y+.03],[-s*.045,y+.33],.07,.105,s,true,1.3,1.3,.2);scroll(g,[-s*.1,y+.06],[-s*.13,y+.2],.035,.05,-s,false,1.1,1.1,.3)}});
 // cresting over the side screens (1.9 x .95 m)
 const crestM=cut(512,SW,.95,g=>{g.lineWidth=.03;g.beginPath();g.moveTo(-.95,.02);g.lineTo(.95,.02);g.stroke();spike(g,0,.02,.74,.045);
  mirror(g,g=>{g.lineWidth=.028;scroll(g,[.14,.14],[.3,.5],.09,.15,-1);scroll(g,[.52,.12],[.74,.32],.08,.12,-1);scroll(g,[.36,.16],[.5,.3],.05,.06,1,true);g.lineWidth=.022;spike(g,.62,.4,.56,.03);scroll(g,[.84,.1],[.9,.2],.04,.045,-1,false,1,1)})});
 // the overthrow (6.2 x 2.25 m): scrolls rising from the piers to the shield, FOUNDED A.D. 1889 under it, a cone finial and the crown on top
 const OH=2.42,leafy=(g,x,y,a,l=.2)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,l*.3,l,0);g.quadraticCurveTo(l*.45,-l*.3,0,0);g.fill();g.restore()};
 const overM=cut(2048,6.2,OH,g=>{
  // a running frieze of small scrolls between two bars, directly on the lintel
  g.lineWidth=.03;for(const y of[.02,.19]){g.beginPath();g.moveTo(-3.06,y);g.lineTo(3.06,y);g.stroke()}
  g.lineWidth=.024;for(let i=-8;i<8;i++){const x=.15+i*.3;scroll(g,[x-.075,.105],[x+.075,.105],.05,.05,i%2?1:-1,true,1.15,1.15,.3)}
  g.translate(0,.17);
  const half=g=>{g.lineWidth=.046;
   // the great sweep from the crown down to the pier
   g.beginPath();g.moveTo(.1,1.72);g.bezierCurveTo(.62,1.74,.78,1.12,1.3,1.02);g.bezierCurveTo(1.82,.93,1.86,.56,2.36,.5);g.stroke();
   scroll(g,[.34,.3],[.52,1.26],.12,.19,-1,false,1.4,1.5,.34);          // frames the shield
   scroll(g,[.5,1.56],[.2,1.5],.1,.06,-1,false,1.3,1);                  // over its shoulder
   g.lineWidth=.04;scroll(g,[.74,.2],[.98,.74],.13,.2,-1);scroll(g,[1.38,.18],[1.72,.62],.13,.19,-1);scroll(g,[2.06,.14],[2.3,.34],.09,.12,-1);
   scroll(g,[.72,1.42],[.98,1.14],.07,.1,1,false,1.2,1.3);scroll(g,[1.5,.98],[1.78,.8],.06,.08,1,false,1.2,1.2);
   g.lineWidth=.032;scroll(g,[.62,.56],[.84,1.0],.07,.1,1,true);scroll(g,[1.08,.3],[1.3,.72],.08,.1,1,true);scroll(g,[1.76,.24],[1.98,.5],.06,.08,1,true);
   scroll(g,[.58,.12],[1.06,.12],.06,.06,1);scroll(g,[1.22,.1],[1.56,.1],.05,.05,-1,true);scroll(g,[.14,.2],[.3,.52],.05,.06,1,true,1.1,1.1);
   spike(g,1.2,.03,1.36,.055);spike(g,1.9,.03,.96,.046);spike(g,.66,1.3,1.62,.04);
   for(const[x,y,a,l]of[[.4,1.7,-.55,.24],[.86,1.22,-.2,.22],[1.34,1.02,-.5,.24],[1.86,.66,-.25,.2],[.98,.74,1.9,.18],[1.72,.62,1.9,.16],[.52,1.26,2.2,.2],[2.3,.34,1.8,.14],[1.2,.5,.6,.16],[1.2,.5,2.5,.16],[1.9,.4,.6,.13],[1.9,.4,2.5,.13]])leafy(g,x,y,a,l);
   // on the pier: a tall finial between two scrolls
   g.lineWidth=.034;spike(g,2.58,.03,1.0,.052);scroll(g,[2.42,.14],[2.47,.5],.07,.09,-1);scroll(g,[2.74,.14],[2.69,.5],.07,.09,1);scroll(g,[2.86,.1],[2.96,.26],.05,.06,1,false,1,1);leafy(g,2.58,.3,.5,.16);leafy(g,2.58,.3,2.64,.16)};
  mirror(g,half);
  g.lineWidth=.045;g.beginPath();g.moveTo(0,.02);g.lineTo(0,.56);g.moveTo(0,1.42);g.lineTo(0,1.8);g.stroke();
  // shield: pale blue, a bear rampant in silver
  const sh=()=>{g.beginPath();g.moveTo(-.29,1.4);g.lineTo(.29,1.4);g.lineTo(.29,1.02);g.quadraticCurveTo(.27,.8,0,.7);g.quadraticCurveTo(-.27,.8,-.29,1.02);g.closePath()};
  sh();g.fillStyle='#9cc4de';g.fill();g.lineWidth=.035;g.stroke();g.lineWidth=.012;g.strokeStyle='#e9eef0';g.save();g.translate(0,.02);g.scale(.88,.88);g.translate(0,.14);sh();g.stroke();g.restore();
  g.fillStyle='#eef1f2';const el=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
  el(.0,1.0,.085,.15,.12);el(-.03,1.17,.062,.058);el(-.085,1.2,.032,.022,.5);el(-.02,1.235,.016,.022);el(.02,1.228,.016,.022);   // body, head, muzzle, ears
  el(-.09,1.08,.022,.075,-1);el(-.1,1.0,.02,.07,-1.25);el(.05,.84,.03,.07,.1);el(-.05,.85,.03,.065,-.35);                       // forelegs raised, hind legs
  // the date plate
  g.fillStyle=IRONC;g.fillRect(-.33,.57,.66,.1);g.save();g.translate(0,.6);g.scale(1,-1);g.fillStyle=GOLD;g.font='700 .066px Georgia,serif';g.textAlign='center';g.fillText('FOUNDED A.D. 1889',0,.012,.6);g.restore();
  // cone finial, then the crown: band, five points with pearls, arches, orb and cross
  g.fillStyle=IRONC;g.beginPath();g.ellipse(0,1.56,.05,.085,0,0,7);g.fill();
  g.fillStyle=g.strokeStyle=GOLD;g.fillRect(-.19,1.82,.38,.07);g.beginPath();g.moveTo(-.19,1.89);for(const[x,y]of[[-.21,2.02],[-.12,1.94],[-.085,2.04],[0,1.95],[.085,2.04],[.12,1.94],[.21,2.02],[.19,1.89]])g.lineTo(x,y);g.closePath();g.fill();
  for(const x of[-.21,-.085,.085,.21]){g.beginPath();g.arc(x,x*x>.02?2.04:2.06,.024,0,7);g.fill()}
  g.lineWidth=.022;for(const s of[-1,1]){g.beginPath();g.moveTo(s*.2,2.03);g.quadraticCurveTo(s*.17,2.15,0,2.14);g.stroke()}g.beginPath();g.arc(0,2.15,.035,0,7);g.fill();g.fillRect(-.012,2.16,.024,.085);g.fillRect(-.04,2.2,.08,.022);
  g.fillStyle=g.strokeStyle=IRONC;g.fillRect(-.26,1.76,.52,.06);
 },{roughness:.5});
 const plane=(m,w,h,x,y,z,ry)=>add(new THREE.PlaneGeometry(w,h),m,x,y,z,{ry});

 // ================= fence: square pickets with spear tips between two rails, posts with ball caps, on a granite kerb that follows the ground =================
 const run=(x,za,zb,H=FH)=>{const n=Math.max(1,Math.round((zb-za)/2.42));let lo=1e9,hi=-1e9;
  for(let i=0;i<n;i++){const z0=za+(zb-za)*i/n,z1=za+(zb-za)*(i+1)/n,y0=gy(x,z0),y1=gy(x,z1),len=z1-z0,m=Math.max(2,Math.round(len/.125));lo=Math.min(lo,y0,y1);hi=Math.max(hi,y0,y1);
   box(.3,KB+.5,Math.hypot(len,y1-y0)+.02,gran,x,(y0+y1)/2-.5,(z0+z1)/2,{rx:-Math.atan2(y1-y0,len)});
   for(const q of[.13,H-.2])bar([x,y0+KB+q,z0],[x,y1+KB+q,z1],.021,iron,4);
   for(let j=1;j<m;j++){const t=j/m,z=z0+len*t,y=y0+(y1-y0)*t+KB;pk.push([x,y+H/2,z,0,1,H,1]);spr.push([x,y+H+.06,z])}
   for(const[z,y]of i<n-1?[[z0,y0]]:[[z0,y0],[z1,y1]]){po.push([x,y+KB+(H+.1)/2,z,0,1,H+.1,1]);ball.push([x,y+KB+H+.14,z])}}
  solid(x-.14,x+.14,za,zb,lo-1,hi+KB+H)};
 run(FX,ZD,ZC-HO-PW-SW-OW);run(FX,ZC+HO+PW+SW+OW,ZS);

 // ================= the main gate =================
 const G0=gy(FX,ZC);
 {const PH=4.2;   // height of the piers = underside of the lintel
  // an openwork pier: four corner bars, bands, a scrolled panel on every face
  const pier=(zc,w,h,ball)=>{const e=w/2-.03;for(const a of[-e,e])for(const b of[-e,e])box(.06,h+.3,.06,iron,FX+a,G0-.3,zc+b);
   box(w+.1,.16,w+.1,iron,FX,G0-.02,zc);for(const y of[.42,h-.44])box(w+.04,.05,w+.04,iron,FX,G0+y,zc);box(w+.12,.07,w+.12,iron,FX,G0+h-.07,zc);
   const pw=w-.12,ph=h-.94;for(const s of[-1,1]){plane(panelM,pw,ph,FX+s*(w/2-.02),G0+.48+ph/2,zc,Math.PI/2);plane(panelM,pw,ph,FX,G0+.48+ph/2,zc+s*(w/2-.02),0)}
   if(ball){box(w*.7,.1,w*.7,iron,FX,G0+h,zc);sphere(.13,iron,FX,G0+h+.21,zc)}
   solid(FX-w/2,FX+w/2,zc-w/2,zc+w/2,G0-1,G0+h)};
  for(const s of[-1,1]){pier(ZC+s*(HO+PW/2),PW,PH);pier(ZC+s*(HO+PW+SW+OW/2),OW,PH,true)}
  // lintel: a deep band between mouldings, lettered in gold on the Broadway face
  const LL=2*(HO+PW)+.1;box(.2,.36,LL,iron,FX,G0+PH,ZC);for(const y of[0,.36])box(.3,.05,LL+.1,iron,FX,G0+PH+y-.025,ZC);
  decal((g,W,H)=>{const parts=[['B',1],['ARNARD ',.74],['C',1],['OLLEGE ',.74],['OF ',.6],['C',1],['OLUMBIA ',.74],['U',1],['NIVERSITY',.74]],px=H*.86,f=k=>`600 ${px*k}px Georgia,'Times New Roman',serif`;
   let tw=0;for(const[t,k]of parts){g.font=f(k);tw+=g.measureText(t).width}const sc=Math.min(1,(W-24)/tw);let x=(W-tw*sc)/2;g.textBaseline='alphabetic';
   for(const[t,k]of parts){g.font=f(k);const w=g.measureText(t).width*sc;g.fillStyle='#4a3508';g.fillText(t,x+2,H*.84+2,w);g.fillStyle='#e6c25a';g.fillText(t,x,H*.84,w);x+=w}},2048,128,2*HO+.16,.29,FX+.105,G0+PH+.18,ZC,Math.PI/2,{rough:.4,far:260});
  // overthrow, and the cresting over each side screen
  {const e=new THREE.Mesh(new THREE.PlaneGeometry(6.2,OH),overM);e.position.set(FX,G0+PH+.385+OH/2,ZC);e.rotation.y=Math.PI/2;e.castShadow=true;put(e)}
  for(const s of[-1,1]){const zc=ZC+s*(HO+PW+SW/2);plane(crestM,SW,.95,FX,G0+PH+.02+.475,zc,Math.PI/2);
   // side screen: tall pickets on the kerb, a band of rings under the top rail
   const za=zc-SW/2,n=Math.round(SW/.125);box(.3,KB+.5,SW,gran,FX,G0-.5,zc);for(const y of[KB+.13,PH-.46,PH-.3,PH-.03])box(.045,.05,SW,iron,FX,G0+y,zc);
   for(let j=1;j<n;j++){const z=za+SW*j/n;pk.push([FX,G0+KB+(PH-KB)/2,z,0,1,PH-KB,1])}
   for(let j=0;j<12;j++)ring.push([FX,G0+PH-.165,za+SW*(j+.5)/12,Math.PI/2,1.05,1.05,1]);
   solid(FX-.14,FX+.14,za,za+SW,G0-1,G0+PH)}
  // the two leaves, standing open into the court: stiles, four rails, pickets, dog bars with spear tips, a band of rings
  const leaf=(x0,hz,sg,Lw,Lh,y,ang=1.43)=>{const dx=-Math.sin(ang),dz=sg*Math.cos(ang),ry=Math.atan2(-dz,dx),P=t=>[x0+dx*t,hz+dz*t],bx=(w,h,d,t,yy)=>{const[px,pz]=P(t);box(w,h,d,iron,px,y+yy,pz,{ry})};
   bx(.065,Lh,.065,.035,.05);bx(.065,Lh,.065,Lw-.035,.05);for(const yy of[.1,1.2,1.48,Lh-.02])bx(Lw-.06,.05,.045,Lw/2,yy);
   const n=Math.round((Lw-.07)/.12);for(let k=0;k<n;k++){const t=.035+(Lw-.07)*k/n,h=(Lw-.07)/n/2;if(k){const[px,pz]=P(t);pk.push([px,y+.1+(Lh-.1)/2,pz,ry,1,Lh-.1,1])}
    const[qx,qz]=P(t+h);pk.push([qx,y+.5,qz,ry,1,.8,1]);spr.push([qx,y+.96,qz]);ring.push([qx,y+1.365,qz,ry])}
   const[ex,ez]=P(Lw);addSolid([[x0+.06,hz],[ex+.06,ez],[ex-.06,ez],[x0-.06,hz]],y-1,y+Lh);
   // hinge straps and the drop bolt
   for(const yy of[.3,Lh-.4])bx(.12,.08,.09,.02,yy);bx(.03,.9,.03,Lw-.1,.02);bx(.16,.24,.07,Lw-.1,1.22)};
  leaf(FX-.12,ZC-HO+.02,1,HO-.03,3.75,G0);leaf(FX-.12,ZC+HO-.02,-1,HO-.03,3.75,G0);
  // the floodlight on the north pier, and the granite spur stones at the foot of the piers
  far(200,()=>{const z=ZC-HO-PW/2;box(.1,.2,.26,dark,FX+.36,G0+PH+.5,z,{rz:-.35});box(.02,.15,.2,lens,FX+.415,G0+PH+.5,z,{rz:-.35});box(.05,.34,.05,dark,FX+.3,G0+PH+.36,z);
   for(const s of[-1,1])cyl(.1,.16,.45,gran,FX+.02,G0,ZC+s*(HO-.06),10)});
 }

 // ================= the guard booths (main gate: just inside, north of the drive; 119th Street: against Milbank's wall) =================
 const booth=(cx,cz,ds)=>{const y=Math.max(gy(cx-.7,cz-.75),gy(cx+.7,cz+.75),gy(cx,cz)),w=1.42,d=1.5;
  box(w+.16,.5,d+.16,concrete,cx,y-.44,cz);box(w,.96,d,bth,cx,y+.06,cz);box(w-.08,1.12,d-.08,bglass,cx,y+1.02,cz);
  for(const a of[-1,1])for(const b of[-1,1])box(.075,1.12,.075,bth,cx+a*(w/2-.037),y+1.02,cz+b*(d/2-.037));
  for(const a of[-1,1]){box(.05,1.12,.05,bth,cx+a*(w/2-.025),y+1.02,cz);box(.05,1.12,.05,bth,cx,y+1.02,cz-ds*(d/2-.025))}
  box(w,.2,d,bth,cx,y+2.14,cz);box(w+.4,.07,d+.4,bthR,cx,y+2.34,cz);box(w+.3,.05,d+.3,bth,cx,y+2.3,cz);
  far(160,()=>{box(.78,2.02,.05,bth,cx,y+.06,cz+ds*(d/2+.012));box(.56,.95,.03,bglass,cx,y+1.02,cz+ds*(d/2+.03));box(.03,.14,.05,gold,cx+.3,y+1,cz+ds*(d/2+.05));
   box(.5,.3,.3,bthR,cx-.3,y+2.41,cz);box(.3,.22,.02,lens,cx,y+2.02,cz+ds*(d/2+.02))});
  solid(cx-w/2,cx+w/2,cz-d/2,cz+d/2,y-1,y+2.4)};
 booth(-156.25,-102.6,1);

 // ================= 119th Street gate: square posts, a short length of fence to each wall, two leaves open into the walk =================
 {const y1=gy(X9,Z9[1]),y2=gy(X9,Z9[2]);run(X9,Z9[0],Z9[1]-.08);run(X9,Z9[2]+.08,Z9[3]);
  for(const[z,y]of[[Z9[1],y1],[Z9[2],y2]]){box(.16,3.15,.16,iron,X9,y-.2,z);box(.24,.06,.24,iron,X9,y+2.95,z);box(.22,.1,.22,iron,X9,y,z);sphere(.11,iron,X9,y+3.11,z);solid(X9-.1,X9+.1,z-.1,z+.1,y-1,y+3)}
  const Lw=(Z9[2]-Z9[1])/2-.1;
  // (the leaf builder lives in the main-gate block's scope, so a plainer one here: frame, pickets, spear tips)
  const leaf=(hz,sg,y)=>{const ang=1.46,dx=-Math.sin(ang),dz=sg*Math.cos(ang),ry=Math.atan2(-dz,dx),P=t=>[X9-.1+dx*t,hz+dz*t],Lh=2.6,bx=(w,h,d,t,yy)=>{const[px,pz]=P(t);box(w,h,d,iron,px,y+yy,pz,{ry})};
   bx(.055,Lh,.055,.03,.06);bx(.055,Lh,.055,Lw-.03,.06);for(const yy of[.12,1.1,Lh-.16])bx(Lw-.05,.045,.04,Lw/2,yy);
   const n=Math.round((Lw-.06)/.125);for(let k=1;k<n;k++){const[px,pz]=P(.03+(Lw-.06)*k/n);pk.push([px,y+.12+(Lh+.02)/2,pz,ry,1,Lh+.02,1]);spr.push([px,y+Lh+.2,pz])}
   const[ex,ez]=P(Lw);addSolid([[X9-.04,hz],[ex+.06,ez],[ex-.06,ez],[X9-.16,hz]],y-1,y+Lh)};
  leaf(Z9[1]+.1,1,y1);leaf(Z9[2]-.1,-1,y2);
  booth(-156.1,-246.4,1)}

 // ================= everything gathered above, drawn as instanced meshes =================
 far(420,()=>{inst(PK,iron,pk);inst(PO,iron,po)});far(150,()=>{inst(SPR,iron,spr);inst(BALL,iron,ball)});far(70,()=>inst(RING,iron,ring));

 // ================= the hedge behind the fence, clipped square, with a rough top =================
 {const T=[],HX0=FX-1.3,HX1=FX-.38,hs=(z0,z1,h)=>{const n=Math.max(1,Math.round((z1-z0)/5));for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n,y=Math.min(gy(HX0,a),gy(HX0,b),gy(HX1,a),gy(HX1,b)),top=Math.max(gy(HX1,a),gy(HX1,b))+h;box(HX1-HX0,top-y+.3,b-a+.02,hedgeM,(HX0+HX1)/2,y-.3,(a+b)/2);
    for(let z=a+.2;z<b;z+=.42){const k=Math.sin(z*12.9898)*43758.5453,r=k-Math.floor(k);T.push([(HX0+HX1)/2+(r-.5)*.2,top-.06,z,r*6,.5+r*.12,.16+r*.1,.34])}}
   solid(HX0,HX1,z0,z1,gy(HX0,(z0+z1)/2)-1.5,gy(HX0,(z0+z1)/2)+h)};
  hs(-172.3,-124.3,1.5);hs(-123.9,-104.3,1.35);hs(-92.3,ZS+.6,1.35);
  far(200,()=>inst(new THREE.SphereGeometry(1,7,5),hedgeM,T));
  // mulch at the foot of the hedge on the pavement side is hidden by the kerb; a strip of soil shows in each tree pit
  far(120,()=>{for(const z of PITS)box(KX-.4-PX0,.05,2.76,soil,(PX0+KX-.4)/2,gy(-147.8,z)-.015,z,{noShadow:true})})}

 // ================= Barnard banners on the Broadway street lamps (the posts themselves are drawn in main.js) =================
 {const c=document.createElement('canvas');c.width=160;c.height=448;const g=c.getContext('2d');g.fillStyle='#0f4fa8';g.fillRect(0,0,160,448);g.fillStyle='#f4f3ee';g.fillRect(34,26,92,92);g.fillStyle='#0f4fa8';g.font='700 84px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B',80,76);
  g.save();g.translate(80,290);g.rotate(-Math.PI/2);g.fillStyle='#f4f3ee';g.font='600 62px Georgia,serif';try{g.letterSpacing='8px'}catch{}g.fillText('BARNARD',0,4);g.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const bm=new THREE.MeshStandardMaterial({map:t,roughness:.9}),pg=new THREE.PlaneGeometry(.5,1.4);
  far(260,()=>{for(const z of LAMPZ){const x=-146.8,y=gy(x,z);for(const ry of[0,Math.PI])add(pg,bm,x-.36,y+2.62,z+(ry?-.004:.004),{ry});for(const yy of[1.9,3.34])bar([x,y+yy,z],[x-.62,y+yy,z],.011,iron,5)}})}

 // ================= 116th Street subway stairs: green railings on a granite kerb, a pair of green globes at the head of each =================
 {const sc=document.createElement('canvas');sc.width=128;sc.height=448;{const g=sc.getContext('2d'),n=17;g.fillStyle='#000';g.fillRect(0,0,128,448);
   for(let i=0;i<n;i++){const k=Math.pow(1-i/n,2.2),v=Math.round(26+150*k),y=30+i*(418/n);g.fillStyle=`rgb(${v},${v},${Math.round(v*.96)})`;g.fillRect(12,y,104,418/n-5);g.fillStyle=`rgb(${Math.round(v*.45)},${Math.round(v*.45)},${Math.round(v*.43)})`;g.fillRect(12,y+418/n-5,104,5);g.fillStyle=`rgba(230,200,60,${.55*k})`;g.fillRect(12,y,104,2)}
   g.fillStyle='#b9b6ad';g.fillRect(0,0,128,30);const gr=g.createLinearGradient(0,30,0,448);gr.addColorStop(0,'#c9c7bd');gr.addColorStop(.6,'#3a3a37');gr.addColorStop(1,'#050505');g.fillStyle=gr;g.fillRect(0,30,12,418);g.fillRect(116,30,12,418)}
  const st=new THREE.CanvasTexture(sc);st.colorSpace=THREE.SRGBColorSpace;st.anisotropy=8;const stairM=new THREE.MeshStandardMaterial({map:st,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2});
  const gc=document.createElement('canvas');gc.width=512;gc.height=128;{const g=gc.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,512,128);g.fillStyle='#fff';g.fillRect(0,0,512,7);g.font='700 38px Helvetica,Arial,sans-serif';g.textBaseline='middle';g.fillText('116 Street Station',18,46);g.font='400 30px Helvetica,Arial,sans-serif';g.fillText('Columbia University',18,94);g.fillStyle='#ee352e';g.beginPath();g.arc(452,66,40,0,7);g.fill();g.fillStyle='#fff';g.font='700 56px Helvetica,Arial,sans-serif';g.textAlign='center';g.fillText('1',452,69)}
  const gt=new THREE.CanvasTexture(gc);gt.colorSpace=THREE.SRGBColorSpace;gt.anisotropy=8;const signM=new THREE.MeshStandardMaterial({map:gt,roughness:.6});
  const R=[],RP=new THREE.BoxGeometry(.016,1,.016);
  for(const[zn,zs,dir]of SUB){const xc=(SX0+SX1)/2,w=SX1-SX0,len=zs-zn,yn=gy(xc,zn),ys=gy(xc,zs),ym=(yn+ys)/2,zh=dir>0?zn:zs,zt=dir>0?zs:zn,yh=dir>0?yn:ys,yt=dir>0?ys:yn;
   const e=new THREE.Mesh(new THREE.PlaneGeometry(w,len),stairM);e.position.set(xc,ym+.035,(zn+zs)/2);e.rotation.set(-Math.PI/2+Math.atan2(yn-ys,len),0,dir>0?0:Math.PI);e.receiveShadow=true;put(e);
   // kerb and railing down both sides and across the foot
   const side=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ya=gy(a[0],a[1]),yb=gy(b[0],b[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,my=(ya+yb)/2;
    box(L+.2,.5,.2,gran,mx,my-.32,mz,{ry});for(const q of[.3,1.2])bar([a[0],ya+q,a[1]],[b[0],yb+q,b[1]],.024,mta,6);
    const n=Math.round(L/.13);for(let j=0;j<=n;j++){const t=j/n;R.push([a[0]+(b[0]-a[0])*t,ya+(yb-ya)*t+.18+.52,a[1]+(b[1]-a[1])*t,0,j%10?1:2.6,1.04,j%10?1:2.6])}
    solid(Math.min(a[0],b[0])-.1,Math.max(a[0],b[0])+.1,Math.min(a[1],b[1])-.1,Math.max(a[1],b[1])+.1,my-1,my+1.25)};
   side([SX0-.1,zh],[SX0-.1,zt]);side([SX1+.1,zh],[SX1+.1,zt]);side([SX0-.1,zt+dir*.1],[SX1+.1,zt+dir*.1]);
   solid(SX0,SX1,Math.min(zh+dir*.5,zt),Math.max(zh+dir*.5,zt),ym-1,ym+1);
   // globes on posts at the head of the stair, and the station name on the railing at its foot and along the pavement side
   for(const x of[SX0-.1,SX1+.1]){cyl(.045,.06,2.75,mta,x,yh,zh,10);cyl(.07,.045,.1,mta,x,yh+2.75,zh,10);sphere(.17,gglobe,x,yh+3,zh);cyl(.08,.1,.14,mta,x,yh,zh,10)}
   far(200,()=>{const sp=new THREE.PlaneGeometry(1.5,.375);add(sp,signM,xc,yt+1.52,zt+dir*.135,{ry:dir>0?0:Math.PI});add(sp,signM,xc,yt+1.52,zt+dir*.065,{ry:dir>0?Math.PI:0});box(1.56,.43,.05,dark,xc,yt+1.305,zt+dir*.1);
    add(sp,signM,SX0-.135,ym+1.52,(zn+zs)/2,{ry:-Math.PI/2});box(.05,.43,1.56,dark,SX0-.1,ym+1.305,(zn+zs)/2)})}
  far(220,()=>inst(RP,mta,R))}
}
