// Altschul Hall: Barnard's fourteen-storey science tower (Vincent G. Kling & Associates, 1966-69) and the paved terrace it stands on.
// Built from the survey outline, the 2024 aerial photo (roof plant, terrace edge) and Barnard Archives photographs (1970-85) of the fronts.
// Plan: a banded laboratory block (windows east and west only) between two windowless limestone cores that rise above the roof.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SL,terrain,groundAt,PLANTERS} from '../kit.js';
// tower centre; terrace (second floor, the campus entrance) level; foot of the podium walls; floor-to-floor height; underside of the first banded floor
const cx=-201.4,cz=-216.3,T=-1.1,G0=-6,FH=3.82,B0=4.6,NF=12,RF=52.8,PT=53.4;
// half-sizes from the survey outline, made symmetrical: band face, glass plane, corner pier, re-entrant strip, core side | band end, pier end, core start, core end
const XB=12.95,XG=12.2,XP=11.3,XN=9.6,XC=10.35,ZB=9.5,ZP=10.5,ZN=12.6,ZC=16.9;
// terrace edges (white coping in the aerial photo); north end of the paved corner by the south core, the south face of the tower, and where the
// paving meets the upper campus level beside the Milstein Center (the Diana part's stair to the court comes up to the same line)
const FAR=420;   // small detail stays drawn out to here (the part is light: mullions and joints are instanced)
const TW=-215.3,TE=-186.6,TN=-239.5,TS=-203.7,NZ=cz+ZP,NS=cz+ZC,LS=-194,LX=-189.35;

export const drop=[/Altschul/];
export const slabs=[
 {x0:TW,x1:TE,z0:TN,z1:NZ,y0:T},                                    // the terrace round the tower: second-floor level, which is the campus level south of here
 {x0:TW,x1:cx-XN,z0:NZ,z1:TS,y0:T},                                 // the end of its west strip, against the south core
 {x0:cx+XN,x1:TE,z0:NZ,z1:NS,y0:T},                                 // the paved corner east of the south core
 {x0:LX,x1:TE,z0:NS,z1:LS,y0:T}];                                   // and on past the corner of the Milstein Center to the lawn level
export function paint(g,{R,Gs,Br}){
 R(Br,TW,TN,TE,NS);                                                 // red pavers on the terrace (also laid as geometry in build)
 R(Gs,-217.25,-241.8,TW-.05,-203);                                  // planting strip behind the Claremont Avenue fence
}
export const places=[
 ['Altschul Hall',cx,cz,26,'Barnard\'s science tower: fourteen storeys, 1969, by Vincent G. Kling & Associates. Windows only east and west; the limestone ends are blank. Being rebuilt and extended north as the Roy and Diana Vagelos Science Center.'],
 ['Altschul terrace',-200,-236.5,9,'The paved second-floor terrace of Altschul Hall, a storey above Claremont Avenue and level with Lehman Lawn. The campus door of the tower opens off it.']];
export const stops=[['Altschul Hall',-181,-216,1.57]];

export default function build(){
 // ---- materials: limestone of the cores, the lighter precast of the bands and walls, dark glass with some rooms lit at night
 const st=stone(3,'#b9b0a0',{flood:.06,k:.5,bump:.3}),pc=stone(3,'#c8c2b5',{k:.4,bump:.18,flood:.07}),jt=plain('#8f897d',.9,0,'altjt'),
  gl=pmat('altgl',{params:{color:'#0a0e12',roughness:.08},body:'float fy=(vWP.y-4.6)/3.82,r=vn(floor(vec2(vWP.z*.42+vWP.x*.42,fy))*3.17+.5);gE=mix(vec3(1.,.74,.45),vec3(.75,.88,1.),step(.82,r))*uNight*smoothstep(.47,.56,r)*(.16+.42*r)*(.55+.45*smoothstep(.62,1.,fract(fy)))*(.8+.3*vn(vWP.xz*2.3+vWP.y));'}),
  lob=pmat('altlob',{params:{color:'#0c1114',roughness:.08},body:'gE=vec3(1.,.8,.56)*uNight*(.14+.22*vn(vec2(vWP.z*.8+vWP.x*.8,vWP.y*.5)))*(.6+.4*smoothstep(-1.,4.,vWP.y));'}),
  pav=stone(0,'#80554a',{scale:.5,k:.7,bump:.5}),
  rf=stone(3,'#99948a',{k:.7,bump:.6,scale:.5}),rfd=plain('#2b2b2d',.95,0,'altrf'),galv=plain('#9ea4a6',.55,.55,'altgv'),wht=plain('#d5d6d2',.6,.2,'altwh');
 const H=y=>y-G0;
 // ---- the stone body: corner piers, re-entrant strips, and the two cores which stand five metres above the roof
 box(2*XP,H(RF),2*ZP,st,cx,G0,cz);box(2*XN,H(RF),2*ZN,st,cx,G0,cz);
 for(const[sz,top]of[[-1,57.4],[1,57.7]]){const z=cz+sz*(ZN+ZC)/2,d=ZC-ZN;box(2*XC,H(top),d,st,cx,G0,z);
  // core roof: dark membrane inside a light parapet
  box(2*XC-.6,.05,d-.6,rfd,cx,top,z);for(const s of[-1,1]){box(.3,.4,d,pc,cx+s*(XC-.15),top,z);box(2*XC,.4,.3,pc,cx,top,z+s*(d/2-.15))}}
 solid(cx-XP,cx+XP,cz-ZP,cz+ZP,G0-1,RF);solid(cx-XC,cx+XC,cz-ZC,cz+ZC,G0-1,RF);
 // ---- laboratory floors: a dark glass body, wrapped at every floor by a projecting precast spandrel with a sloping soffit
 box(2*XG,B0+NF*FH+.5-B0,2*(ZB-.75),gl,cx,B0,cz);box(2*XG,RF-(B0+NF*FH+.5),2*(ZB-.75),st,cx,B0+NF*FH+.5,cz);
 const band=(y,h,s=.5,dp=.75)=>{for(const sx of[-1,1]){const sec=[[-dp,s],[0,0],[0,h],[-dp,h]];prism(sec,2*ZB,pc,cx+sx*XB,y,cz,{ry:sx>0?0:Math.PI});
   const sr=[[-.75,s*.75/dp],[0,0],[0,h],[-.75,h]];for(const sz of[-1,1])prism(sr,XB-XP,pc,cx+sx*(XB+XP)/2,y,cz+sz*ZB,{ry:-sz*Math.PI/2})}};
 for(let k=0;k<NF;k++)band(B0+k*FH,2.49);
 far(FAR,()=>{for(const sx of[-1,1])for(let k=0;k<NF;k++)box(.07,.07,2*(ZB-.75),alu,cx+sx*(XG+.04),B0+k*FH+2.49,cz)});
 band(B0+NF*FH,PT-(B0+NF*FH));                  // the taller top band, which is also the roof parapet
 band(B0-.62,.62,.6,XB-XP);                     // deep fascia and soffit over the terrace-level lobby
 // window mullions and the joints between spandrel panels
 far(FAR,()=>{const ML=[],JL=[];for(const sx of[-1,1])for(let k=0;k<NF;k++){const y=B0+k*FH;for(let i=1;i<16;i++)ML.push([cx+sx*(XG+.04),y+2.49+.915,cz-ZB+i*1.1875]);for(let i=1;i<8;i++)JL.push([cx+sx*(XB+.008),y+1.245,cz-ZB+i*2.375])}
  inst(new THREE.BoxGeometry(.06,1.83,.07),alu,ML);inst(new THREE.BoxGeometry(.022,2.49,.022),jt,JL)});
 // ---- re-entrant strips between block and cores: a stack of dark windows and bronze panels, one per floor
 for(const sx of[-1,1])for(const sz of[-1,1]){const x=cx+sx*XN,z=cz+sz*(ZP+ZN)/2;box(.06,B0+NF*FH-T-.4,1.8,dkb,x+sx*.03,T+.2,z);for(let k=-1;k<NF;k++)box(.06,2.5,1.66,gl,x+sx*.07,B0+k*FH+1.9-(k<0?.4:0),z)}
 // ---- main roof: gravel inside the parapets
 box(2*XG,.06,2*(ZB-.75),rf,cx,RF,cz);for(const s of[-1,1]){box(2*XP,.06,ZP-ZB+.75,rf,cx,RF,cz+s*(ZP+ZB-.75)/2);box(2*XN,.06,ZN-ZP,rf,cx,RF,cz+s*(ZN+ZP)/2);
  for(const q of[-1,1]){box(.3,PT-RF,ZP-ZB,pc,cx+q*(XP-.15),RF,cz+s*(ZP+ZB)/2);box(XP-XN,PT-RF,.3,pc,cx+q*(XP+XN)/2,RF,cz+s*(ZP-.15));box(.3,PT-RF,ZN-ZP,pc,cx+q*(XN-.15),RF,cz+s*(ZN+ZP)/2)}}

 // ---- terrace-level lobby (second floor): floor-to-ceiling glass set back behind square piers, under the first band
 for(const sx of[-1,1]){const x=cx+sx*XP;box(.08,B0-T,2*ZB,lob,x+sx*.04,T,cz);box(.12,.3,2*ZB,dkb,x+sx*.1,T,cz);box(.1,.12,2*ZB,dkb,x+sx*.1,T+2.55,cz);
  for(const q of[-9,-4.5,0,4.5,9]){const px=cx+sx*12.35,pz=cz+q;box(.9,B0-.25-T,.9,pc,px,T,pz);solid(px-.45,px+.45,pz-.45,pz+.45,T-1,B0)}}
 far(FAR,()=>{const L=[];for(const sx of[-1,1])for(let i=0;i<=16;i++)L.push([cx+sx*(XP+.1),T+(B0-T)/2,cz-ZB+i*1.1875]);inst(new THREE.BoxGeometry(.07,B0-T,.09),galv,L)});
 // the campus door: a pair of glass leaves in the bay south of the middle pier, with the name over it
 {const x=cx+XP+.12,z=cz+2.375;for(const q of[-1.1875,1.1875])box(.14,2.55,.16,dkb,x,T,z+q);box(.12,2.3,.05,dkb,x,T+.25,z);
  far(FAR,()=>{for(const q of[-.14,.14])cyl(.022,.022,.6,alu,x+.09,T+.85,z+q,8);box(.3,.04,2.3,alu,x+.1,T,z)});
  decal((g,W,Hh)=>{g.font='500 150px Helvetica,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing='22px'}catch{}g.fillStyle='#0009';g.fillText('ALTSCHUL HALL',W/2+3,Hh/2+4);g.fillStyle='#e4e0d4';g.fillText('ALTSCHUL HALL',W/2,Hh/2)},1536,220,2.2,.315,x+.02,T+2.9,z,Math.PI/2,{far:FAR})}
 // ---- red brick pavers over the whole terrace (laid as geometry because the east strip lies under a neighbour's ground paint)
 for(const q of slabs)box(q.x1-q.x0-.02,.025,q.z1-q.z0-.02,pav,(q.x0+q.x1)/2,T,(q.z0+q.z1)/2,{noShadow:true});
 // ---- terrace parapets and the precast facing of the podium below them (white coping in the aerial photo, rounded top in the 1985 photograph)
 const par=(x0,z0,x1,z1,yb=G0)=>{const len=Math.hypot(x1-x0,z1-z0),ax=Math.abs(x1-x0)>Math.abs(z1-z0),w=.36,mx=(x0+x1)/2,mz=(z0+z1)/2;box(ax?len:w,T+1-yb,ax?w:len,pc,mx,yb,mz);
  add(new THREE.CylinderGeometry(w/2,w/2,len,12),pc,mx,T+1,mz,ax?{rz:Math.PI/2}:{rx:Math.PI/2});solid(Math.min(x0,x1)-(ax?0:w/2),Math.max(x0,x1)+(ax?0:w/2),Math.min(z0,z1)-(ax?w/2:0),Math.max(z0,z1)+(ax?w/2:0),T-.6,T+1.18)};
 par(TW-.06,TN+.12,TE+.06,TN+.12);par(TE-.12,TN,TE-.12,LS-.7);par(TW+.12,TN,TW+.12,TS);par(TW,TS-.12,cx-XC,TS-.12);
 far(FAR,()=>{const J=[];for(let x=TW+1.5;x<TE;x+=1.5)J.push([x,(G0+T+1)/2,TN-.065,0]);for(let z=TN+1.5;z<LS-.8;z+=1.5){if(z<TS)J.push([TW-.065,(G0+T+1)/2,z,0]);J.push([TE+.065,(G0+T+1)/2,z,0])}inst(new THREE.BoxGeometry(.022,T+1-G0,.022),jt,J);
  box(TE-TW,.03,.03,jt,(TW+TE)/2,T-.1,TN-.065);box(.03,.03,TS-TN,jt,TW-.065,T-.1,(TN+TS)/2);box(.03,.03,LS-.7-TN,jt,TE+.065,T-.1,(TN+LS-.7)/2)});
 // ---- big limestone panels on the blank cores: floor-line courses and the patchy tone of the stone (2014 photograph)
 {const pan=(n,seed)=>(g,W,Hh)=>{let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pm=Hh/(57.7-T),cw=W/n;let y=Hh;for(let r=0;y>0;r++){const h=(r%2?.9:FH-.9)*pm;y-=h;
    for(let c=0;c<n;c++){const a=rnd(),b=rnd();g.fillStyle=a<.5?`rgba(70,60,44,${(b*.12).toFixed(3)})`:`rgba(255,250,236,${(b*.1).toFixed(3)})`;g.fillRect(c*cw,y,cw,h)}
    g.fillStyle='rgba(58,50,40,.4)';g.fillRect(0,y,W,1.6)}
   g.fillStyle='rgba(58,50,40,.33)';for(let c=1;c<n;c++)g.fillRect(c*cw-.8,0,1.6,Hh)};
  decal(pan(14,7),700,2048,2*XC,57.4-T,cx,(57.4+T)/2,cz-ZC-.03,Math.PI);decal(pan(14,91),700,2048,2*XC,57.7-T,cx,(57.7+T)/2,cz+ZC+.03,0);
  for(const sx of[-1,1])for(const sz of[-1,1]){const top=sz<0?57.4:57.7;decal(pan(3,11+sx+3*sz),160,2048,ZC-ZN,top-T,cx+sx*(XC+.03),(top+T)/2,cz+sz*(ZC+ZN)/2,sx*Math.PI/2)}}
 // ---- roof plant, placed from the 2024 aerial photo
 {const R=RF+.06;
  // cooling tower on steel dunnage at the west side: louvred sides, two 4 m fans on top
  const tx=-208.5,tz=cz;for(const q of[-3.4,0,3.4]){box(8,.3,.25,dkb,tx,R+.7,tz+q);for(const s of[-3.4,3.4])cyl(.12,.12,.7,dkb,tx+s,R,tz+q,8)}
  box(4.4,4.2,8.6,galv,tx,R+1,tz);for(const s of[-1,1]){box(1.6,4.2,8.6,wht,tx+s*3,R+1,tz);far(FAR,()=>{for(let i=0;i<13;i++)box(.05,.16,8.3,galv,tx+s*3.84,R+1.4+i*.28,tz,{rz:s*.7})})}
  box(7.7,.12,8.75,galv,tx,R+5.2,tz);
  for(const q of[-2.2,2.2]){cyl(2.15,2.15,.9,galv,tx,R+5.3,tz+q,30);cyl(2.02,2.02,.04,dark,tx,R+6.17,tz+q,30);cyl(.36,.36,.14,galv,tx,R+6.2,tz+q,12);for(let i=0;i<7;i++){const a=i/7*Math.PI*2+q;box(1.75,.03,.42,wht,tx+Math.cos(a)*1.05,R+6.22,tz+q-Math.sin(a)*1.05,{ry:a})}}
  // two tall laboratory exhaust stacks fed by ducts from a long plenum (their 10 m shadows cross the roof in the photo)
  box(2.85,1.7,7.75,wht,-194.3,R+.5,-217.7);for(const sx of[-1.2,1.2])for(const sz of[-3.5,3.5])cyl(.07,.07,.5,dkb,-194.3+sx,R,-217.7+sz,6);
  for(const z of[-219.2,-213.6]){cyl(.42,.42,11,alu,-197.7,R,z,18);cyl(.48,.48,.14,galv,-197.7,R+11,z,18);cyl(.36,.36,.02,dark,-197.7,R+11.14,z,18);box(1.3,1.5,1.3,galv,-197.7,R,z);box(4,.8,.8,galv,-195.6,R+2.2,z);cyl(.5,.5,.1,galv,-197.7,R+5.5,z,18)}
  far(FAR,()=>{
   // air handlers and fans by the north core, hatches, vents, small units in the shadow of the south core
   box(4.2,1.4,1.1,galv,-197.1,R,-226.7);box(1.6,1.8,2,galv,-193.2,R,-227.3);cyl(.6,.6,.25,dkb,-193.2,R+1.8,-227.3,16);box(3.4,.5,.6,dkb,-197,R,-228.1);
   box(1.5,.35,1.5,dkb,-208.25,R,-227.6);box(1.5,1.2,1.5,galv,-204.1,R,-221.4);box(1,.3,1,dkb,-190.2,R,-219.2);cyl(.4,.4,.8,galv,-195.25,R,-211.7,14);cyl(.35,.35,.5,galv,-212.9,R,-209.4,14);cyl(.5,.42,.16,galv,-212.9,R+.5,-209.4,14);box(1.3,.9,1.3,dkb,-210,R,-211);
   box(.8,1,1.5,galv,-206,R,-206.6);box(2.2,.9,1,galv,-195.4,R,-205.3);cyl(.4,.4,.2,dkb,-195.4,R+.9,-205.3,14);box(1.6,.7,.8,galv,-199.25,R,-208.3);
   // pipes from the north plant to the plenum
   for(const q of[0,.35,.7])tube([[-193.6+q,R+.5,-226.3],[-193.6+q,R+.5,-222.5],[-194+q,R+.5,-221.7]],.07,galv,6);
   // hatch on the north core roof, small box on the south one
   box(3.8,.45,3.2,pc,-202.2,57.4,cz-(ZC+ZN)/2);box(3.3,.05,2.7,rfd,-202.2,57.85,cz-(ZC+ZN)/2);box(1,.6,.8,wht,-204,57.7,cz+(ZC+ZN)/2)})}
 // ---- Claremont Avenue side: iron fence on a low kerb at the back of the sidewalk, shrubs between it and the podium wall, a service door
 {const fx=-217.3;fence([[fx,-241.8],[fx,-203.2]],{h:1.9,base:.3});far(FAR,()=>{const P=[];for(let z=-241.8;z<=-203;z+=4.825)P.push([fx,groundAt(fx,z).h,z]);inst(new THREE.BoxGeometry(.09,2.35,.09),iron,P.map(p=>[p[0],p[1]+1.17,p[2]]));
   let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,S=[];for(let z=-241;z<-203.6;z+=.7+rnd()*1.5){const r=.4+rnd()*.5;S.push([-216.35+rnd()*.45,groundAt(-216.3,z).h+r*.45,z,rnd()*3,r*(.9+rnd()*.5),r*(.7+rnd()*.5),r*(1.1+rnd()*.9)])}inst(new THREE.SphereGeometry(1,10,8),hedgeM,S)});
  const y=groundAt(TW-.3,cz).h;box(.1,2.3,1.9,dkb,TW-.08,y,cz+5);far(FAR,()=>{box(.14,2.42,.1,galv,TW-.1,y,cz+5-1);box(.14,2.42,.1,galv,TW-.1,y,cz+5+1);box(.14,.1,2.1,galv,TW-.1,y+2.32,cz+5);box(.12,2.3,.04,galv,TW-.1,y,cz+5);
   for(const q of[-7,-3,10]){box(.08,1.1,2.4,dkb,TW-.07,y+1.5,cz+q);for(let i=0;i<8;i++)box(.07,.05,2.3,galv,TW-.11,y+1.58+i*.135,cz+q,{rz:-.5})}})}
 // ---- two round planters at the north-east corner of the terrace (aerial photo)
 for(const[x,z]of[[-190.3,-237],[-188.3,-237.7]]){lathe([[.001,0],[.5,0],[.72,.5],[.75,.62],[.66,.62],[.6,.5],[.001,.5]],pc,x,T,z,20);sphere(.62,hedgeM,x,T+.85,z,{s:[1,.8,1]});solid(x-.6,x+.6,z-.6,z+.6,T-1,T+1.2)}
}
