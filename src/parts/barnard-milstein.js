// The Milstein Center for Teaching and Learning, Barnard College (SOM, 2018), on the site of Lehman Hall.
// A five-storey base stepping up from Lehman Lawn in planted terraces, an eleven-storey tower against Altschul Hall,
// all in a rainscreen of bronze-patinated zinc. Plan from the 2024 orthophoto; heights from photographs (4.6 m a floor).
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,lines,sign,decal,rail,fence,lamps,bench,hedge,put,far,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt} from '../kit.js';

const GL=-1.1,F=4.6;                       // campus level along the lawn walk; floor to floor
const XE=-189.3,XW=-214.2,ZN=-199.5,ZT=-178.4,TXW=-211.3,ZS=-128.7;   // east (lawn) face, west (Claremont) face, tower north and south faces, tower west face, south end
const FAR=340;                             // small detail stays drawn to this distance
const EN=[-164.4,-159.6];                  // the entrance recess on the lawn side (z range)

export const drop=[/Milstein/];
// the ground under the lawn front and the nook by Barnard Hall is at campus level
export const level=[[-190,-200,-190,-125,GL],[-195,-135,-190,-125,GL]];
export const places=[['The Milstein Center',-191,-162,36,'Barnard\'s library and teaching centre, by SOM, opened in 2018 where Lehman Hall stood. Zinc-clad, with planted terraces stepping up from the lawn and an eleven-storey tower.']];
export const stops=[['Milstein Center',-184,-162,1.57]];
export function paint(g,{R,Gn,Cn}){R(Cn,-220,-203,XW,-124);R(Gn,XE-2.6,EN[0],-190,EN[1])}

// ---- materials
// patinated zinc rainscreen: 40 cm courses of panels in random lengths, each a slightly different bronze; the three courses over each window head slope like shingles
const mkZinc=(key,slope)=>pmat(key,{params:{color:'#ffffff',roughness:.6,metalness:.4},body:`
 vec3 a=abs(Nw);float u=a.x>a.z?vWP.z:vWP.x;float cy=vWP.y/.4,row=floor(cy),fy=fract(cy);
 float m=u+h21(vec2(row,3.))*5.,i=floor(m),fx=fract(m);
 float bl=step(.52,h21(vec2(i,row))),br=step(.52,h21(vec2(i+1.,row)));
 float id=i;if(bl<.5){id-=1.;if(h21(vec2(id,row))<.52){id-=1.;if(h21(vec2(id,row))<.52)id-=1.;}}
 float t=h21(vec2(id*1.37+.5,row*2.11)),t2=h21(vec2(id*.71,row*5.3+2.)),sl=${slope}*(1.-step(.6,a.y));
 vec3 c=mix(vec3(.225,.142,.076),vec3(.298,.203,.1),t);c=mix(c,vec3(.225,.172,.112),step(.72,t2)*.7);
 c*=.9+.14*vn(vec2(u*1.5,vWP.y*5.))+.1*vn(vec2(u*26.,vWP.y*.8));
 float wy=fwidth(vWP.y)+fwidth(u),fade=clamp(.04/wy,0.,1.);
 float jv=min(mix(9.,fx,bl),mix(9.,1.-fx,br)),jh=fy*.4;
 float j=min(mix(.72,1.,smoothstep(.0,.008+wy,jv)),mix(.3,1.,smoothstep(.0,.02+wy,jh)));
 if(a.y>.6){j=1.;c=vec3(.26,.185,.1);}
 gAlb=c*mix(.93,j*(1.+.1*smoothstep(.75,1.,fy)),fade)*mix(1.,.84+.3*fy,sl);gN=normalize(Nw+vec3(0.,(mix(.16,.5,sl)*(fy-.5)*fade+.22*sl)*(1.-a.y),0.));gR=.42+.2*t2;`}),zinc=mkZinc('mlzinc','0.'),zincS=mkZinc('mlzincs','1.');
// glazing: rooms light up by bay and floor at night
const mkGlass=(key,col,rough,metal,lit)=>pmat(key,{params:{color:col,roughness:rough,metalness:metal},body:`vec3 a=abs(Nw);float u=a.x>a.z?vWP.z:vWP.x;vec2 cl=vec2(floor(u/4.2),floor((vWP.y+1.2)/4.6));float on=step(.3,h21(cl+.5))*(.55+.45*h21(cl+2.3));
 gE=mix(vec3(1.,.64,.32),vec3(1.,.8,.55),h21(cl+7.))*uNight*${lit}*(.2+.8*on)*(.75+.25*vn(vec2(u*.9,vWP.y*.7)));`});
const gl=mkGlass('mlgl','#10181a',.1,0,'.13'),glB=mkGlass('mlglb','#6f8698',.04,.9,'.07'),glG=mkGlass('mlglg','#25312d',.1,0,'.16');
const shade=pmat('mlshade',{params:{color:'#b9bbb2',roughness:.9},body:'gE=vec3(1.,.8,.55)*uNight*.1;'});
const fin=stone(3,'#3a2d22',{k:.3,bump:.1,rough:.45,metal:.55}),cope=plain('#d5d2c8',.75,0,'mlcope'),memb=plain('#cfc8b6',.9,0,'mlmemb'),membD=plain('#5c5d5e',.9,0,'mlmembd'),white=plain('#e6e4dc',.6,0,'mlwhite'),steel=plain('#9a9c9c',.35,.7,'mlsteel');
const sedG=stone(7,'#637a35',{scale:.5,k:.9,bump:1}),sedB=stone(7,'#66573a',{scale:.5,k:.9,bump:1}),sedD=stone(7,'#596238',{scale:.5,k:.9,bump:1}),louv=pmat('mllouv',{params:{color:'#6b655c',roughness:.55,metalness:.5},body:'gAlb*=.55+.45*smoothstep(.2,.5,fract(vWP.y*5.));'});
const railG=plain('#a9c4c2',.08,.1,'mlrail');railG.transparent=true;railG.opacity=.2;railG.depthWrite=false;
const kerb=stone(5,'#a09f9a',{scale:.3,k:.45,bump:.3}),base=stone(5,'#8d8a84',{scale:.2,k:.5,bump:.35});
const finR=stone(3,'#4d2c20',{k:.3,bump:.1,rough:.45,metal:.5});
const capG=plain('#8d8a82',.55,.4,'mlcap');
const finW=plain('#b4bdb5',.5,0,'mlfinw'),pav=stone(3,'#cbc8be',{scale:.5,k:.5,bump:.3}),umb=plain('#3b3f3c',.85,0,'mlumb');
const spot=pmat('mlspot',{params:{color:'#e9e4d6',roughness:.4},body:'gE=vec3(1.,.82,.55)*uNight*2.;'});

export default function build(){
 const G=Math.round(terrain(XE+.05,-162)*20)/20,Y=k=>G+k*F,R=.3;
 let sd=7;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 // a slab on the wall plane (ax 'x' or 'z' at c, facing n) from ua..ub along it, ya..yb up, between outward offsets d0..d1
 const S=(ax,c,n,ua,ub,ya,yb,m,d0,d1,o)=>{const t=d1-d0,cc=c+n*(d0+d1)/2;if(ub-ua<.02||yb-ya<.02)return;ax==='x'?box(t,yb-ya,ub-ua,m,cc,ya,(ua+ub)/2,o):box(ub-ua,yb-ya,t,m,(ua+ub)/2,ya,cc,o)};
 // glazing kinds: m glass, bay width, ins how far the glass sits behind the face, fw/fd mullion width and depth, fm mullion material, sh share of bays with a blind down
 const K={gf:{m:glG,bay:1.52,ins:.26,fw:.1,fd:.34,fm:finR,sh:.94,sd:[.54,.6],sw:.2},rib:{m:gl,bay:1.52,ins:.28,fw:.05,fd:.06,fm:fin,sh:.3,sd:[.3,.7]},rib2:{m:gl,bay:1.52,ins:.2,fw:.05,fd:.08,fm:fin,sh:.25,sd:[.25,.6]},
  tall:{m:gl,bay:1.3,ins:.3,fw:.07,fd:.22,fm:fin,sh:.9,sd:[.5,.58],sw:.14},cw:{m:glB,bay:1.52,ins:.08,fw:.04,fd:.05,fm:steel,sh:.12,sd:[.2,.5]},ter:{m:glG,bay:1.14,ins:.24,fw:.05,fd:.28,fm:finW,sh:.12,sd:[.3,.6]}};
 const glz=(ax,c,n,ua,ub,ya,yb,k)=>{S(ax,c,n,ua,ub,ya,yb,k.m,-R-.12,-k.ins);
  far(FAR,()=>{const nb=Math.max(1,Math.round((ub-ua)/k.bay)),bw=(ub-ua)/nb;for(let i=0;i<=nb;i++){const u=ua+i*bw;S(ax,c,n,u-k.fw/2,u+k.fw/2,ya,yb,k.fm,-k.ins,-k.ins+k.fd)}
   S(ax,c,n,ua,ub,ya,ya+.07,k.fm,-k.ins,-k.ins+.05);S(ax,c,n,ua,ub,yb-.07,yb,k.fm,-k.ins,-k.ins+.05);
   for(let i=0;i<nb;i++){if(rnd()>k.sh)continue;const u=ua+i*bw,dr=(k.sd[0]+rnd()*(k.sd[1]-k.sd[0]))*(yb-ya);S(ax,c,n,u+k.fw/2+(k.sw??.03),u+bw-k.fw/2-(k.sw??.03),yb-.07-dr,yb-.07,shade,-k.ins,-k.ins+.025,{noShadow:1})}})};
 // a zinc wall with window rows: rows=[[ya,yb,[[ua,ub,kind],...]],...] (kind null leaves a gap open). o.cope: material of a coping on top
 const W=(ax,c,n,u0,u1,y0,y1,rows=[],o={})=>{let y=y0,hd=0;const Z=(ya,yb)=>{const m=hd?Math.min(yb,(Math.floor(ya/.4+.01)+3)*.4):ya;if(hd)S(ax,c,n,u0,u1,ya,m,zincS,-R,0);S(ax,c,n,u0,u1,m,yb,zinc,-R,0)};for(const[ya,yb,segs]of rows.slice().sort((p,q)=>p[0]-q[0])){Z(y,ya);hd=1;let u=u0;for(const[ua,ub,kd]of segs.slice().sort((p,q)=>p[0]-q[0])){S(ax,c,n,u,ua,ya,yb,zinc,-R,0);if(kd)glz(ax,c,n,ua,ub,ya,yb,K[kd]);u=ub}S(ax,c,n,u,u1,ya,yb,zinc,-R,0);y=yb}
  Z(y,y1);if(o.cope)S(ax,c,n,u0-(o.e0??0),u1+(o.e1??0),y1,y1+(o.ch??.2),o.cope,-R-.12,.07)};
 const roof=(x0,x1,z0,z1,y,m,h=.3)=>box(x1-x0,h,z1-z0,m,(x0+x1)/2,y-h,(z0+z1)/2);
 const ribs=(k0,k1,ua,ub,kd='rib2',a=1.0,b=3.3)=>{const r=[];for(let k=k0;k<=k1;k++)r.push([Y(k)+a,Y(k)+b,[[ua,ub,kd]]]);return r};

 // ---- the tower: eleven storeys, ribbon windows, the tall fifth-floor glazing wrapping its corners
 const TY=Y(11)+1.1;
 W('x',XE,1,ZN,ZT,G+.35,TY,[[G+.35,G+3.45,[[-196.4,ZT,'gf']]],[G+5.4,G+6.25,[[-196.4,-179,'rib']]],[G+9.6,G+13.05,[[-196.2,-179.4,'tall']]],[G+14.8,G+15.8,[[ZN,-179.4,'rib']]],[G+18.5,G+22.4,[[ZN,ZT,'cw']]],...ribs(5,10,ZN+.6,ZT-.6)]);
 W('z',ZT,1,TXW,XE,Y(1),TY,[[G+18.5,G+22.4,[[-194.2,XE,'cw']]],...ribs(5,10,TXW+.6,XE-.6)]);
 W('z',ZN,-1,TXW,XE,G-2,TY,[[G+14.8,G+15.8,[[-191.2,XE,'rib']]],[G+18.5,G+22.4,[[-191.2,XE,'cw']]],...ribs(5,10,-191.2,XE-.6)]);
 W('x',TXW,-1,ZN,ZT,Y(4),TY,ribs(4,10,ZN+.6,ZT-.6));
 for(const[ax,c,n,a,b]of[['x',XE,1,ZN,ZT],['z',ZT,1,TXW,XE],['z',ZN,-1,TXW,XE],['x',TXW,-1,ZN,ZT]])S(ax,c,n,a,b,TY,TY+.08,capG,-R-.1,.05);
 roof(TXW+.3,-205.4,ZN+.3,ZT-.3,Y(11)+.1,membD);roof(-205.4,XE-.3,ZN+.3,ZT-.3,Y(11)+.1,memb);
 // ---- the cantilevered lounge near the top of the tower, looking south over the terraces
 {const a=-196.8,b=-189.6,z=-173.8,y0=Y(9)-.5,y1=Y(10)+.6,r=[[Y(9)+.2,Y(10)-.45,[[a+.25,b-.25,'cw']]]];
  W('z',z,1,a,b,y0,y1,r);W('x',b,1,ZT,z,y0,y1,[[Y(9)+.2,Y(10)-.45,[[ZT+.1,z-.25,'cw']]]]);W('x',a,-1,ZT,z,y0,y1,[[Y(9)+.2,Y(10)-.45,[[ZT+.1,z-.25,'cw']]]]);
  box(b-a,.3,z-ZT,zinc,(a+b)/2,y0,(ZT+z)/2);roof(a+.3,b-.3,ZT,z-.3,y1-.35,white);for(const[ax,c,n,p,q]of[['z',z,1,a,b],['x',b,1,ZT,z],['x',a,-1,ZT,z]])S(ax,c,n,p,q,y1,y1+.07,capG,-R-.1,.05)}

 // ---- Claremont Avenue: a four-storey street wall over a granite lower level, the fifth floor and the tower set back behind it
 {const yb=G-.4;W('x',XW,-1,ZN,ZS,yb,Y(4)+.9,ribs(0,3,ZN+1.2,ZS-1.2,'rib2',1.0,3.0),{cope:capG,ch:.07});S('x',XW,-1,ZN,ZS,-8,yb,base,-R,.06);S('x',XW,-1,ZN,ZS,yb-.25,yb,kerb,-R,.1);
  W('z',ZN,-1,XW,TXW,yb,Y(4)+.9);S('z',ZN,-1,XW,TXW,-8,yb,base,-R,.06);
  W('x',-210.5,-1,ZT,-157.5,Y(4),Y(5)+.6,ribs(4,4,ZT+.6,-158.1),{cope:capG,ch:.07});W('z',-157.5,1,-210.5,-205.8,Y(4),Y(5)+.6,ribs(4,4,-210,-206.3),{cope:capG,ch:.07});
  W('z',ZS,1,XW,-205.8,yb,Y(4)+.9,[],{cope:capG,ch:.07});S('z',ZS,1,XW,-205.8,-8,yb,base,-R,.06);W('z',ZS,1,-205.8,-197.4,G-2,Y(2)+.6,[],{cope:capG,ch:.07});
  roof(XW+.3,-210.5,ZN+.3,-157.5,Y(4)+.15,sedB);roof(XW+.3,-206.1,-157.5,ZS-.3,Y(4)+.15,sedD);roof(-210.2,-206.1,ZT,-157.8,Y(5)+.15,sedB)}

 // ---- the base, stepping up from the lawn: glazed ground floor, then three set-back storeys each opening on a terrace
 // lawn front (ground floor) with the entrance recess left open
 W('x',XE,1,ZT,-136.5,G+.35,Y(1)+.5,[[G+.35,G+3.45,[[ZT,EN[0],'gf'],[EN[0],EN[1],null],[EN[1],-136.9,'gf']]]],{cope,e1:.07});
 W('z',-136.5,1,-197.4,XE,G+.35,Y(1)+.5,[[G+.35,G+3.45,[[-197,XE-.0,'gf']]]],{cope,e1:.07});
 for(const[a,b]of[[ZN,EN[0]],[EN[1],-136.5]])S('x',XE,1,a,b,G-2,G+.35,kerb,-R,.05);S('z',-136.5,1,-197.4,XE,G-2,G+.35,kerb,-R,.05);
 W('x',-193.8,1,ZT,-140.5,Y(1),Y(2)+.45,[[Y(1)+.3,Y(1)+3.95,[[ZT+.3,-140.9,'ter']]]],{cope});W('z',-140.5,1,-197.4,-193.8,Y(1),Y(2)+.45,[[Y(1)+.3,Y(1)+3.95,[[-197,-194.2,'ter']]]],{cope});
 W('x',-197.4,1,ZT,-141,Y(2),Y(3)+.45,[[Y(2)+.3,Y(2)+3.95,[[ZT+.3,-141.4,'ter']]]],{cope});W('z',-141,1,-205.8,-197.4,Y(2),Y(3)+.45,[[Y(2)+.3,Y(2)+3.95,[[-205.3,-197.8,'ter']]]],{cope});
 W('x',-198.3,1,ZT,-160.3,Y(3),Y(4)+.6,[[Y(3)+.4,Y(3)+3.6,[[ZT+.4,-160.8,'tall']]]],{cope:capG,ch:.07});W('z',-160.3,1,-205.8,-198.3,Y(3),Y(4)+.6,[[Y(3)+.3,Y(3)+3.75,[[-205.3,-198.8,'ter']]]],{cope:capG,ch:.07});
 W('x',-205.8,1,ZT,-157.5,Y(4),Y(5)+.6,ribs(4,4,ZT+.6,-158.1),{cope:capG,ch:.07});
 W('x',-205.8,1,-157.5,-141,Y(3),Y(4)+.9,[[Y(3)+.3,Y(3)+3.75,[[-157,-141.5,'ter']]]],{cope:capG,ch:.07});W('x',-205.8,1,-141,ZS,Y(2),Y(4)+.9,ribs(2,3,-140.4,ZS-.8),{cope:capG,ch:.07});
 W('x',-197.4,1,-141,-136.5,Y(1),Y(2)+.6,[],{cope:capG,ch:.07});W('x',-197.4,1,-136.5,ZS,G+.35,Y(2)+.6,[[G+.9,G+3.3,[[-135.8,ZS-.8,'rib2']]],[Y(1)+1,Y(1)+3.3,[[-135.8,ZS-.8,'rib2']]]],{cope:capG,ch:.07});S('x',-197.4,1,-136.5,ZS,G-2,G+.35,kerb,-R,.05);
 // terrace floors: sedum, a pale paved strip along the outer edge, the door landings
 {const y1=Y(1)+.12,y2=Y(2)+.12,y3=Y(3)+.12;
  roof(-193.8,XE-R,ZT,-136.5-R,y1,sedG);roof(-197.4,-193.8,-140.5,-136.5-R,y1,sedG);box(.9,.05,-136.9-ZT,pav,-190.45,y1,(ZT-136.9)/2);box(7.2,.05,.8,pav,-193.6,y1,-137.3);box(2.8,.05,1.7,pav,-192.3,y1,-144.85);
  roof(-197.4,-193.8-R,ZT,-140.5-R,y2,sedB);box(.9,.05,-141-ZT,pav,-194.6,y2,(ZT-141)/2);box(2.3,.05,1.8,pav,-196.2,y2,-146.1);
  roof(-205.8,-197.4-R,-160.3,-141-R,y3,sedB);roof(-198.3,-197.4-R,ZT,-160.3,y3,sedB);box(5,.06,15.6,pav,-201.8,y3,-150.8);
  roof(-205.8,-198.3-R,ZT,-160.3-R,Y(4)+.15,sedG);roof(-205.8,-197.4-R,-141,ZS-R,Y(2)+.15,sedG)}
 // ---- the entrance: a recess in the glazed front, doors at the back, the name in metal letters on the zinc over the opening
 {const x=XE-2.4,zc=(EN[0]+EN[1])/2,h=3.45;S('z',EN[0],1,x,XE,G,G+h,zinc,-.3,0);S('z',EN[1],-1,x,XE,G,G+h,zinc,-.3,0);box(2.46,.22,EN[1]-EN[0]+.12,cope,XE-1.17,G+h,zc);box(1.5,.02,3.4,dark,XE-1.3,G+.03,zc);box(2.5,.3,EN[1]-EN[0],gran,XE-1.2,G-.27,zc);
  S('x',x,1,EN[0],EN[1],G,G+h,glG,-.12,0);
  far(FAR,()=>{for(let i=0;i<=6;i++)S('x',x,1,EN[0]+i*.8-.04,EN[0]+i*.8+.04,G,G+h,fin,0,.08);S('x',x,1,EN[0],EN[1],G+2.4,G+2.5,fin,0,.08);S('x',x,1,EN[0],EN[1],G,G+.1,fin,0,.06);
   for(const q of[-1.25,-.35,.35,1.25])cyl(.02,.02,1.1,steel,x+.14,G+.6,zc+q,8);for(const q of[-1.6,0,1.6])cyl(.09,.09,.03,spot,XE-1.2,G+h-.03,zc+q,12)});
  decal((g,w,hh)=>{g.font='500 '+hh*.62+'px Helvetica,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing=(hh*.16)+'px'}catch{}g.fillStyle='#1b1410';g.fillText('THE MILSTEIN CENTER',w/2+2,hh*.53+3);g.fillStyle='#e4e2da';g.fillText('THE MILSTEIN CENTER',w/2,hh*.53)},1024,80,4.2,.33,XE+.03,G+h+.42,zc,Math.PI/2,{far:FAR})}
 // ---- frameless glass guards round every terrace, standing just inside the coping
 const guard=(ax,c,ua,ub,y,h=1.1)=>{S(ax,c,1,ua,ub,y,y+.1,steel,-.03,.03);S(ax,c,1,ua,ub,y+.1,y+h,railG,-.008,.008,{noShadow:1});S(ax,c,1,ua,ub,y+h,y+h+.035,steel,-.025,.025);far(FAR,()=>{for(let u=ua;u<=ub+.01;u+=1.5)S(ax,c,1,u-.012,u+.012,y+.1,y+h,steel,-.014,.014)})};
 guard('x',XE-.5,ZT,-137,Y(1)+.12);guard('z',-137,-197.2,XE-.5,Y(1)+.12);guard('x',-194.3,ZT,-141,Y(2)+.12);guard('z',-141,-197.2,-194.3,Y(2)+.12);
 guard('x',-197.9,ZT,-141.5,Y(3)+.12);guard('z',-141.5,-205.6,-197.9,Y(3)+.12);guard('x',-198.8,ZT,-160.8,Y(4)+.15);guard('z',-160.8,-205.6,-198.8,Y(4)+.15);
 // doors from each set-back storey onto its terrace
 far(FAR,()=>{const door=(ax,c,u,y)=>{for(const q of[-.92,0,.92])S(ax,c,1,u+q-.035,u+q+.035,y,y+2.35,steel,-.24,-.12);S(ax,c,1,u-.95,u+.95,y+2.3,y+2.38,steel,-.24,-.12);S(ax,c,1,u-.95,u+.95,y,y+.12,steel,-.24,-.12);for(const q of[-.12,.12])S(ax,c,1,u+q-.015,u+q+.015,y+.85,y+1.35,steel,-.12,-.07)};
  door('x',-193.8,-144.85,Y(1)+.3);door('x',-197.4,-146.1,Y(2)+.3);door('z',-160.3,-202,Y(3)+.3);door('x',-205.8,-149.5,Y(3)+.3)});
 // ---- terrace furniture: long white benches on the two lower terraces; tables, umbrellas and planters on the paved third-floor terrace
 {const seat=(x,z,y,len)=>{box(.55,.07,len,white,x,y+.4,z);for(const q of[-.38,.38])box(.5,.4,.07,white,x,y,z+q*len)};
  for(const z of[-166,-151])seat(-192.3,z,Y(1)+.12,2.6);for(const z of[-168.8,-154.6])seat(-196.1,z,Y(2)+.12,3.2);
  const y=Y(3)+.18;for(const[x,z]of[[-201.7,-154],[-203,-149.2],[-201.5,-145.4]]){cyl(.5,.5,.04,white,x,y+.72,z,20);cyl(.04,.04,.72,steel,x,y,z,8);cyl(.28,.3,.03,steel,x,y,z,12);cyl(.025,.025,2.4,steel,x,y,z,6);add(new THREE.ConeGeometry(1.35,.45,8),umb,x,y+2.4,z);
   far(FAR,()=>{for(let k=0;k<4;k++){const a=k*Math.PI/2+.5,cx=x+Math.cos(a)*.85,cz=z+Math.sin(a)*.85;box(.42,.04,.42,white,cx,y+.44,cz,{ry:-a});box(.42,.4,.04,white,cx+Math.cos(a)*.2,y+.46,cz+Math.sin(a)*.2,{ry:-a+Math.PI/2});for(const[p,q]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])cyl(.012,.012,.44,steel,cx+p,y,cz+q,5)}})}
  for(const z of[-158,-143.6]){box(4.4,.55,.7,fin,-201.8,y-.06,z);box(4.2,.5,.5,hedgeM,-201.8,y+.45,z)}}
 // ---- tower roof: louvred plant screen round the cooling towers, the white lift and stair bulkhead, the window-washing rig
 {const y=Y(11)+.1,x0=-205.2,x1=-196.8,z0=ZN+.5,z1=-187.5,h=4.6;for(const z of[z0,z1])box(x1-x0,h,.16,louv,(x0+x1)/2,y,z);for(const x of[x0,x1])box(.16,h,z1-z0,louv,x,y,(z0+z1)/2);box(x1-x0,.05,z1-z0,membD,(x0+x1)/2,y,(z0+z1)/2);
  far(FAR,()=>{for(const z of[-192.3,-189.3]){box(3,3.1,2.7,alu,-199.3,y,z);cyl(1.2,1.2,.55,alu,-199.3,y+3.1,z,24);cyl(1.08,1.08,.04,dark,-199.3,y+3.62,z,24);for(const a of[0,Math.PI/2])box(2.1,.05,.14,alu,-199.3,y+3.64,z,{ry:a+.4})}
   box(2.2,2.4,5.6,alu,-203.4,y,-194.6);box(1.6,1.8,2.2,louv,-203.5,y,-189.6);for(const q of[0,.5,1])bar([-201.6,y+.5+q,z0+.6],[-201.6,y+.5+q,z1-.4],.11,steel,8);box(3.2,2.2,2.4,alu,-199.2,y,-196.6)});
  box(6.6,3.8,8,white,-202.1,y,-182.9);box(6.9,.12,8.3,cope,-202.1,y+3.8,-182.9);far(FAR,()=>{box(2.5,1.2,1.9,alu,-201.9,y+3.9,-179.9);box(.95,2.1,.06,steel,-198.78,y,-181.5)});
  // building maintenance unit and its davit sockets along the east parapet
  far(FAR,()=>{box(1.9,1.2,1.3,alu,-194.6,y,-193.4);cyl(.5,.5,.3,steel,-194.6,y+1.2,-193.4,14);bar([-194.6,y+1.4,-193.4],[-191.6,y+3.6,-190.6],.09,alu,8);bar([-194.6,y+1.4,-193.4],[-196,y+2,-194.8],.12,alu,8);
   for(const z of[-190,-187.2,-183.6,-181])cyl(.11,.14,.5,steel,XE-1,y,z,8);for(const[x,z]of[[-210.4,-182.6],[-209.6,-181.9],[-210.2,-181.2]])box(.5,.7,.5,alu,x,y,z);tube([[-194,y+.12,-187.2],[-190.9,y+.12,-187.2],[-190.9,y+.12,-181.2],[-194,y+.12,-181.2],[-194,y+.12,-187.2]],.05,steel,6)})}
 // ---- small things on the lawn front: security camera at the tower corner, card reader and door button by the entrance
 far(FAR,()=>{box(.12,.12,.3,white,XE+.2,G+4.5,ZN+1.4);cyl(.05,.05,.14,white,XE+.2,G+4.36,ZN+1.4,8);box(.03,.14,.09,steel,XE-2.38,G+1.1,EN[1]-.25);cyl(.05,.05,.95,steel,XE-.25,G,EN[1]+.35,8);box(.14,.14,.05,steel,XE-.25,G+.95,EN[1]+.35)});
 // ---- collision: the whole footprint, less the entrance recess
 addSolid([[XW,ZN],[XE,ZN],[XE,EN[0]],[XE-2.4,EN[0]],[XE-2.4,EN[1]],[XE,EN[1]],[XE,-136.5],[-197.4,-136.5],[-197.4,ZS],[XW,ZS]],-9,Y(5));
}
