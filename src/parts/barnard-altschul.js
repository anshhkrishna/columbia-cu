// Altschul Hall: Barnard's fourteen-storey science tower (Vincent G. Kling & Associates, 1966-69) and the paved terrace it stands on.
// Built from the survey outline, the 2024 aerial photo (roof plant, terrace edge) and Barnard Archives photographs (1970-85) of the fronts.
// Plan: a banded laboratory block (windows east and west only) between two windowless limestone cores that rise above the roof.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SL,terrain,groundAt,PLANTERS} from '../kit.js';
// Floor heights and counts are measured from the photographs: a tall glazed lobby, ten window strips, then a strip of plant-room louvres.
// tower centre; terrace (second floor, the campus entrance) level; foot of the podium walls; floor-to-floor height; underside of the first banded floor
const cx=-201.4,cz=-216.3,T=-1.1,G0=-6,FH=4.05,B0=4.35,NF=11,RF=52.8,PT=53.4;
// half-sizes from the survey outline, made symmetrical: band face, glass plane, corner pier, re-entrant strip, core side | band end, pier end, core start, core end
const XB=12.95,XG=12.2,XP=11.3,XN=9.6,XC=10.35,ZB=9.5,ZP=10.5,ZN=12.6,ZC=16.9;
// lobby glass plane (recessed behind the end piers), spandrel height, window panes per side
const XL=10.35,SH=2.6,NP=12,PW=2*ZB/NP;
// terrace edges (white coping in the aerial photo); north end of the paved corner by the south core, the south face of the tower, and where the
// paving meets the upper campus level beside the Milstein Center (the Diana part's stair to the court comes up to the same line)
const FAR=420;   // small detail stays drawn out to here (the part is light: mullions are instanced)
const TW=-215.3,TE=-186.6,TN=-239.5,TS=-203.7,NZ=cz+ZP,NS=cz+ZC,LS=-194,LX=-189.35;

export const drop=[/Altschul/];
export const slabs=[
 {x0:TW,x1:TE,z0:TN,z1:NZ,y0:T},                                    // the terrace round the tower: second-floor level, which is the campus level south of here
 {x0:TW,x1:cx-XN,z0:NZ,z1:TS,y0:T},                                 // the end of its west strip, against the south core
 {x0:cx+XN,x1:TE,z0:NZ,z1:NS,y0:T},                                 // the paved corner east of the south core
 {x0:LX,x1:TE,z0:NS,z1:LS,y0:T}];                                   // and on past the corner of the Milstein Center to the lawn level
export function paint(g,{R,Br,Cn}){
 R(Br,TW,TN,TE,NS);                                                 // red pavers on the terrace (also laid as geometry in build)
 R(Cn,TW-.05,TS+.05,cx-XC,NS);R(Cn,-218.2,-243,TW-.05,-200);                                     // the Claremont sidewalk runs right up to the podium wall (aerial photo)
}
export const places=[
 ['Altschul Hall',cx,cz,26,'Barnard\'s science tower: fourteen storeys, 1969, by Vincent G. Kling & Associates. Windows only east and west; the limestone ends are blank. Being rebuilt and extended north as the Roy and Diana Vagelos Science Center.'],
 ['Altschul terrace',-200,-236.5,9,'The paved second-floor terrace of Altschul Hall, a storey above Claremont Avenue and level with Lehman Lawn. The campus door of the tower opens off it.']];
export const stops=[['Altschul Hall',-181,-216,1.57]];

export default function build(){
 // ---- materials: limestone of the cores, lighter precast of the bands, glass with blinds and lit rooms. All but the two glasses share the kit's shader programs.
 const st=stone(3,'#b3aa9a',{k:.6,bump:.5}),pc=stone(3,'#c3bcad',{k:.6,bump:.5}),rf=stone(3,'#b3a994',{k:.6,bump:.5}),pav=stone(0,'#76594d',{scale:.42}),
  jt=plain('#9a9385'),rfd=plain('#3a383c'),flash=plain('#6e3a36'),wht=plain('#d5d6d2'),brz=plain('#40372f',.5,.4),galv=plain('#9ea4a6',.5,.4),
  gl=pmat('altgl',{params:{color:'#0c1013',roughness:.08},body:`float fy=(vWP.y-4.35)/4.05,sd=step(vWP.x,-201.4)*37.,pn=floor((vWP.z+225.8)/1.5833),v=clamp((fract(fy)-.642)/.358,0.,1.);
   float r=h21(vec2(floor(pn*.5)+sd,floor(fy))),b=h21(vec2(pn+sd+3.,floor(fy)+11.)),dr=step(.5,b)*(.15+.8*fract(b*7.3)),bl=smoothstep(1.-dr-.01,1.-dr+.01,v)*step(.01,dr);
   gAlb=mix(gAlb*(1.+1.5*v),vec3(.36,.35,.31)*(.93+.07*step(.5,fract(vWP.y*14.))),bl);gR=mix(.08,.45,bl);
   gE=mix(vec3(1.,.8,.55),vec3(.8,.9,1.),step(.8,r))*uNight*step(.52,r)*(.12+.3*r)*(.6+.4*v)*mix(1.,.55,bl);`}),
  // the lobby glass shows a plain room behind it (floor, ceiling with downlights, pale back wall with columns), worked out from the line of sight
  lob=pmat('altlob',{params:{color:'#12181a',roughness:.08},body:`vec3 d=normalize(vWP-cameraPosition);float tx=6.5/max(abs(d.x),.02),ty=(d.y>0.?4.25-vWP.y:vWP.y+1.1)/max(abs(d.y),.001),t=min(tx,ty);vec3 q=vWP+d*t;
   vec3 c=tx<ty?mix(vec3(.62,.55,.45),vec3(.30,.25,.2),step(abs(fract(q.z/4.75)-.5),.09))*(.6+.4*smoothstep(-1.1,3.,q.y)):d.y<0.?vec3(.26,.2,.16):vec3(.5,.48,.44)+3.*smoothstep(.2,.12,length(fract(q.xz/vec2(2.4,3.1667))-.5)*2.4);
   gAlb*=.4;gE=c*vec3(1.,.86,.66)*(.075+.32*uNight)*(1.-.5*smoothstep(3.,14.,t))*step(.05,abs(Nw.x));`});
 const H=y=>y-G0;
 // ---- the stone body: corner piers, re-entrant strips, and the two cores which stand five metres above the roof
 box(2*XP,RF-B0,2*ZP,st,cx,B0,cz);box(2*XN,H(RF),2*ZN-.02,st,cx,G0,cz);for(const sz of[-1,1])box(2*XP,B0-G0,ZP-ZB,st,cx,G0,cz+sz*(ZP+ZB)/2);
 for(const[sz,top]of[[-1,57.4],[1,57.7]]){const z=cz+sz*(ZN+ZC)/2,d=ZC-ZN;box(2*XC,H(top)-.35,d,st,cx,G0,z);
  // core roof: ribbed dark metal decking inside a light parapet, red flashing along its south edge
  box(2*XC-.6,.05,d-.6,rfd,cx,top-.3,z);box(2*XC-.6,.3,.06,flash,cx,top-.28,z+d/2-.33);{const R=[];for(let x=-XC+.7;x<XC-.4;x+=.45)R.push([cx+x,top-.23,z]);far(FAR,()=>inst(new THREE.BoxGeometry(.05,.05,d-.6),rfd,R))}
  for(const s of[-1,1]){box(.4,.5,d,pc,cx+s*(XC-.2),top-.4,z);box(2*XC,.5,.3,pc,cx,top-.4,z+s*(d/2-.15))}}
 solid(cx-XL,cx+XL,cz-ZC,cz+ZC,G0-1,RF);for(const sz of[-1,1])solid(cx-XP,cx+XP,Math.min(cz+sz*ZB,cz+sz*ZP),Math.max(cz+sz*ZB,cz+sz*ZP),G0-1,RF);solid(cx-XB,cx+XB,cz-ZB,cz+ZB,B0,PT);
 // ---- laboratory floors: a dark glass body, wrapped at every floor by a projecting precast spandrel with a sloping soffit
 box(2*XG,NF*FH+.5,2*(ZB-.75),gl,cx,B0,cz);box(2*XG,RF-(B0+NF*FH+.5),2*(ZB-.75),st,cx,B0+NF*FH+.5,cz);
 const band=(y,h,s=.5,dp=.75)=>{for(const sx of[-1,1]){const sec=[[-dp,s],[0,0],[0,h],[-dp,h]];prism(sec,2*ZB,pc,cx+sx*XB,y,cz,{ry:sx>0?0:Math.PI});
   const sr=[[-.75,s*.75/dp],[0,0],[0,h],[-.75,h]];for(const sz of[-1,1])prism(sr,XB-XP,pc,cx+sx*(XB+XP)/2,y,cz+sz*ZB,{ry:-sz*Math.PI/2})}};
 for(let k=0;k<NF;k++)band(B0+k*FH,SH,k?.42:.01);
 band(B0+NF*FH,PT-(B0+NF*FH),.42);               // the taller top band, which is also the roof parapet
 // a projecting sill along the head of every spandrel, turning the corner
 for(let k=0;k<NF;k++)for(const sx of[-1,1]){const y=B0+k*FH+SH-.13;box(.14,.16,2*ZB+.1,pc,cx+sx*(XB-.02),y,cz);for(const sz of[-1,1])box(XB-XP,.16,.14,pc,cx+sx*(XB+XP)/2,y,cz+sz*(ZB-.02))}
 // bronze frames: twelve panes a side in six pairs, a heavier post between pairs; one pane round each corner
 far(FAR,()=>{const A=[],B=[],R=[],E=[],wh=FH-SH+.42;for(const sx of[-1,1])for(let k=0;k<NF-1;k++){const y=B0+k*FH+SH,x=cx+sx*(XG+.03);for(let i=1;i<NP;i++)(i%2?A:B).push([x,y+wh/2,cz-ZB+i*PW]);R.push([x,y+.06,cz],[x,y+FH-SH+.1,cz]);for(const sz of[-1,1]){B.push([x-sx*.03,y+wh/2,cz+sz*(ZB-.77)]);E.push([cx+sx*(XG+XP)/2,y+.06,cz+sz*(ZB-.73)])}}
  inst(new THREE.BoxGeometry(.08,FH-SH+.42,.07),brz,A);inst(new THREE.BoxGeometry(.16,FH-SH+.42,.2),brz,B);inst(new THREE.BoxGeometry(.1,.1,2*(ZB-.75)),brz,R);inst(new THREE.BoxGeometry(XG-XP,.1,.08),brz,E);
  // the top strip is not glazed: plant-room louvres
  const y=B0+(NF-1)*FH+SH;for(const sx of[-1,1]){box(.06,FH-SH+.4,2*(ZB-.74),dark,cx+sx*(XG+.03),y,cz);for(let i=0;i<9;i++)box(.16,.03,2*(ZB-.8),brz,cx+sx*(XG+.12),y+.1+i*.16,cz,{rz:-sx*.6})}});
 // precast panels: one to a window pane, each a slightly different tone, with rain streaks under the sills (photographs)
 {const TH=PT-B0,face=seed=>(g,W,Hh)=>{let q=seed;const rnd=()=>(q=(q*16807)%2147483647)/2147483647,pm=Hh/TH,pw=W/NP;
   for(let k=0;k<=NF;k++){const h=k<NF?SH-.13:TH-NF*FH,y1=Hh-k*FH*pm,y0=y1-h*pm;for(let i=0;i<NP;i++){const a=rnd(),b=rnd();g.fillStyle=a<.6?`rgba(74,62,46,${(b*.13).toFixed(3)})`:`rgba(255,250,238,${(b*.12).toFixed(3)})`;g.fillRect(i*pw,y0,pw,y1-y0)}
    for(let i=0;i<90;i++){const L=(.2+rnd()*rnd()*1.8)*pm,x=rnd()*W,gr=g.createLinearGradient(0,y0,0,y0+L);gr.addColorStop(0,`rgba(50,44,36,${(.05+rnd()*.12).toFixed(3)})`);gr.addColorStop(1,'rgba(50,44,36,0)');g.fillStyle=gr;g.fillRect(x,y0,2+rnd()*7,Math.min(L,y1-y0))}
    g.fillStyle='rgba(60,52,42,.5)';for(let i=1;i<NP;i++)g.fillRect(i*pw-.7,y0,1.4,y1-y0)}};
  for(const sx of[-1,1])decal(face(sx>0?17:71),1024,2048,2*ZB,TH,cx+sx*(XB+.02),B0+TH/2,cz,sx*Math.PI/2)}
 // joints at every floor on the full-height corner piers
 far(FAR,()=>{const J=[],K=[];for(let k=0;k<=NF;k++)for(const sx of[-1,1])for(const sz of[-1,1]){J.push([cx+sx*XP,B0+k*FH,cz+sz*(ZP+ZB)/2]);K.push([cx+sx*(XP+XN)/2,B0+k*FH,cz+sz*ZP])}inst(new THREE.BoxGeometry(.012,.02,ZP-ZB),jt,J);inst(new THREE.BoxGeometry(XP-XN,.02,.012),jt,K)});
 // ---- re-entrant slots between block and cores: a tall window at every floor with a narrow pale spandrel between
 {const V=[],W=[];for(const sx of[-1,1])for(const sz of[-1,1]){const x=cx+sx*XN,z=cz+sz*(ZP+ZN)/2;box(.06,PT-T-1.2,1.96,gl,x+sx*.03,T+.1,z);
   for(let k=-1;k<=NF;k++)box(.3,k<0?.9:.8,2.04,pc,x+sx*.12,k<0?T:B0+k*FH-.1,z);for(let k=-1;k<NF;k++){const y0=k<0?T+.9:B0+k*FH+.7,y1=B0+(k+1)*FH-.1;V.push([x+sx*.09,(y0+y1)/2,z-.95,0,1,y1-y0,1],[x+sx*.09,(y0+y1)/2,z+.95,0,1,y1-y0,1]);W.push([x+sx*.09,y0+.75,z],[x+sx*.09,y0+.04,z],[x+sx*.09,y1-.04,z])}}
  far(FAR,()=>{inst(new THREE.BoxGeometry(.09,1,.09),brz,V);inst(new THREE.BoxGeometry(.09,.08,1.9),brz,W)})}
 // ---- main roof: gravel inside the parapets
 box(2*XG,.06,2*(ZB-.75),rf,cx,RF,cz);for(const s of[-1,1]){box(2*XP,.06,ZP-ZB+.75,rf,cx,RF,cz+s*(ZP+ZB-.75)/2);box(2*XN,.06,ZN-ZP,rf,cx,RF,cz+s*(ZN+ZP)/2);
  for(const q of[-1,1]){box(.3,PT-RF,ZP-ZB,pc,cx+q*(XP-.15),RF,cz+s*(ZP+ZB)/2);box(XP-XN,PT-RF,.3,pc,cx+q*(XP+XN)/2,RF,cz+s*(ZP-.15));box(.3,PT-RF,ZN-ZP,pc,cx+q*(XN-.15),RF,cz+s*(ZN+ZP)/2)}}

 // ---- terrace-level lobby (second floor): glass set back between the end piers behind close-set deep bronze fins, under a flat soffit (1985 photograph)
 box(2*XL,B0-T,2*ZB,lob,cx,T,cz);box(2*XL,T-G0,2*ZB,pc,cx,G0,cz);box(2*XB-.04,.1,2*ZB-.04,pc,cx,B0-.1,cz);
 for(const sx of[-1,1]){const x=cx+sx*XL;box(.16,.22,2*ZB,brz,x+sx*.08,T,cz);box(.12,.12,2*ZB,brz,x+sx*.06,T+2.5,cz);box(.5,.25,2*ZB,brz,x+sx*.25,B0-.35,cz)}
 {const L=[],D=[];for(const sx of[-1,1]){for(let i=0;i<=NP;i++)L.push([cx+sx*(XL+.25),T+(B0-T)/2,cz-ZB+.06+i*(2*ZB-.12)/NP]);for(let i=0;i<6;i++)D.push([cx+sx*12.1,B0-.11,cz-ZB+PW+i*2*PW])}inst(new THREE.BoxGeometry(.5,B0-T,.11),brz,L);far(FAR,()=>inst(new THREE.CylinderGeometry(.09,.09,.03,14),globe,D))}
 // the campus door: a pair of glass leaves in a bay near the middle, with the name on the transom
 {const x=cx+XL+.1,z=cz+PW/2;box(.1,2.28,.09,brz,x,T+.22,z);for(const q of[-.68,.68])box(.1,2.28,.09,brz,x,T+.22,z+q);box(.1,.3,1.4,brz,x,T+.1,z);far(FAR,()=>{for(const q of[-.12,.12])cyl(.022,.022,.6,alu,x+.09,T+.85,z+q,8);box(.6,.02,1.4,alu,x+.32,T+.024,z)});
  decal((g,W,Hh)=>{g.font='500 104px Helvetica,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing='10px'}catch{}g.fillStyle='#e4e0d4';g.fillText('ALTSCHUL HALL',W/2,Hh/2)},1024,160,1.2,.1875,x+.02,T+2.76,z,Math.PI/2,{far:FAR}).material.alphaTest=.08}
 // ---- red brick pavers over the whole terrace (laid as geometry because the east strip lies under a neighbour's ground paint)
 for(const q of slabs)box(q.x1-q.x0-.02,.025,q.z1-q.z0-.02,pav,(q.x0+q.x1)/2,T,(q.z0+q.z1)/2,{noShadow:true});
 // ---- terrace parapets and the precast facing of the podium below them (white coping in the aerial photo)
 // the wall stops short and a flat coping rides on small blocks, leaving a dark slot (1985 photograph)
 const par=(x0,z0,x1,z1,yb=G0)=>{const len=Math.hypot(x1-x0,z1-z0),ax=Math.abs(x1-x0)>Math.abs(z1-z0),w=.34,mx=(x0+x1)/2,mz=(z0+z1)/2,b=(l,h,d,y)=>box(ax?l:d,h,ax?d:l,pc,mx,y,mz);b(len,T+.72-yb,w,yb);b(len+.1,.2,.52,T+.86);b(len+.02,.04,.42,T+1.06);
  const n=Math.max(1,Math.round(len/1.5)),B=[];for(let i=0;i<=n;i++){const t=(.13+i*(len-.26)/n)/len;B.push([x0+(x1-x0)*t,T+.79,z0+(z1-z0)*t])}inst(new THREE.BoxGeometry(.26,.14,.26),pc,B);
  solid(Math.min(x0,x1)-(ax?0:w/2),Math.max(x0,x1)+(ax?0:w/2),Math.min(z0,z1)-(ax?w/2:0),Math.max(z0,z1)+(ax?w/2:0),T-.6,T+1.1)};
 par(TW-.06,TN+.12,TE+.06,TN+.12);par(TE-.12,TN,TE-.12,LS-.7);par(TW+.12,TN,TW+.12,TS);par(TW,TS-.12,cx-XC,TS-.12);
 far(FAR,()=>{const J=[];for(let x=TW+1.5;x<TE;x+=1.5)J.push([x,(G0+T+.7)/2,TN-.065,0]);for(let z=TN+1.5;z<LS-.8;z+=1.5){if(z<TS)J.push([TW-.065,(G0+T+.7)/2,z,0]);J.push([TE+.065,(G0+T+.7)/2,z,0])}inst(new THREE.BoxGeometry(.026,T+.7-G0,.026),jt,J);
  box(TE-TW,.02,.03,jt,(TW+TE)/2,T-.1,TN-.065);box(.03,.03,TS-TN,jt,TW-.065,T-.1,(TN+TS)/2);box(.03,.03,LS-.7-TN,jt,TE+.065,T-.1,(TN+LS-.7)/2)});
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
  box(4.5,.12,8.75,galv,tx,R+5.2,tz);for(const s of[-1,1])box(1.62,.14,8.75,wht,tx+s*3.03,R+5.2,tz);box(7.7,.03,.06,dkb,tx,R+5.33,tz);
  for(const q of[-2.2,2.2]){cyl(2.15,2.15,.9,galv,tx,R+5.3,tz+q,30);cyl(2.02,2.02,.04,dark,tx,R+6.17,tz+q,30);cyl(.36,.36,.14,galv,tx,R+6.2,tz+q,12);for(let i=0;i<7;i++){const a=i/7*Math.PI*2+q;box(1.75,.03,.42,wht,tx+Math.cos(a)*1.05,R+6.22,tz+q-Math.sin(a)*1.05,{ry:a})}}
  // three laboratory exhaust stacks, each fed by a duct that climbs from the far side of a white plenum and joins it two thirds of the way up (read from their shadows in the photo)
  box(3.1,1.1,8.2,wht,-194.4,R+.4,-217.3);for(const sx of[-1.3,1.3])for(const sz of[-3.7,0,3.7])cyl(.07,.07,.4,dkb,-194.4+sx,R,-217.3+sz,6);
  for(const[x,z,e]of[[-197.5,-213.5,-193.2],[-197.5,-219.1,-193.2],[-199.1,-222.8,-195.6]]){cyl(.3,.34,7.7,galv,x,R,z,18);cyl(.36,.36,.16,dkb,x,R+7.7,z,18);cyl(.4,.4,.12,galv,x,R+5.4,z,18);cyl(.55,.6,.5,galv,x,R,z,18);bar([e,R+(e>-194?1.5:.4),z],[x,R+5.4,z],.25,galv,14);cyl(.34,.34,.5,galv,e,R+(e>-194?1.2:0),z,14)}
  far(FAR,()=>{
   // air handlers and fans by the north core, hatches, vents, small units in the shadow of the south core
   box(4.4,1.4,1.1,wht,-197.1,R,-226.7);box(1.6,1.8,2,galv,-193.2,R,-227.3);cyl(.6,.6,.25,dkb,-193.2,R+1.8,-227.3,16);box(3.4,.5,.6,dkb,-197,R,-228.1);
   box(1.5,.35,1.5,dkb,-208.25,R,-227.6);box(1.5,1.2,1.5,galv,-204.1,R,-221.4);box(1,.3,1,dkb,-190.2,R,-219.2);cyl(.4,.4,.8,galv,-195.25,R,-211.7,14);cyl(.35,.35,.5,galv,-212.9,R,-209.4,14);cyl(.5,.42,.16,galv,-212.9,R+.5,-209.4,14);box(1.3,.9,1.3,dkb,-210,R,-211);
   box(.8,1,1.5,galv,-206,R,-206.6);box(2.2,.9,1,galv,-195.4,R,-205.3);cyl(.4,.4,.2,dkb,-195.4,R+.9,-205.3,14);box(1.6,.7,.8,galv,-199.25,R,-208.3);
   // pipes from the north plant to the plenum
   for(const q of[0,.35,.7])tube([[-193.6+q,R+.5,-226.3],[-193.6+q,R+.5,-222.5],[-194+q,R+.5,-221.7]],.07,galv,6);
   // the open well between two beams in the north core roof, small white box on the south one
   {const z=cz-(ZC+ZN)/2,d=ZC-ZN;for(const x of[-204.3,-201])box(.35,.5,d,pc,x,57,z);box(2.95,.06,d-.6,copper,-202.65,57.16,z);box(2.95,.12,.18,pc,-202.65,57.2,z+.2);box(1,.6,.8,wht,-204,57.45,cz+(ZC+ZN)/2+.6)}})}
 // ---- Claremont Avenue side: a plain precast wall straight off the sidewalk with the garage door (in the gap in the parked cars where the kerb is cut)
 {const z=-212,y=groundAt(TW-.4,z).h;box(.12,3,3.7,plain('#8b8c88',.5,.4),TW-.09,y-.05,z);far(FAR,()=>{for(let i=1;i<12;i++)box(.04,.03,3.6,brz,TW-.155,y+i*.245,z);for(const q of[-1.92,1.92])box(.2,3.1,.14,galv,TW-.12,y-.05,z+q);box(.2,.16,3.98,galv,TW-.12,y+3,z)})}
 // ---- two round planters at the north-east corner of the terrace (aerial photo)
 for(const[x,z]of[[-190.3,-237],[-188.3,-237.7]]){lathe([[.001,0],[.5,0],[.72,.5],[.75,.62],[.66,.62],[.6,.5],[.001,.5]],pc,x,T,z,20);sphere(.62,hedgeM,x,T+.85,z,{s:[1,.8,1]});solid(x-.6,x+.6,z-.6,z+.6,T-1,T+1.2)}
}
