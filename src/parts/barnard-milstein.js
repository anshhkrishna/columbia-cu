// The Milstein Center for Teaching and Learning, Barnard College (SOM, 2018), on the site of Lehman Hall.
// A five-storey base stepping up from Lehman Lawn in planted terraces, an eleven-storey tower against Altschul Hall,
// all in a rainscreen of bronze-patinated zinc: flat panels in some places, tilted shingle courses in others.
// Plan from the 2024 orthophoto; fronts and heights from the architects' and the facade maker's photographs.
import {THREE,add,box,cyl,bar,tube,decal,far,dark,alu,stone,plain,pmat,addSolid} from '../kit.js';

const GL=-1.1,F=4.6,RH=F/13,PW=1.507;      // campus level along the lawn walk; floor to floor; one zinc course (13 a floor); one panel or window bay
const XE=-189.3,XW=-214.2,ZN=-199.5,ZT=-178.4,TXW=-211.3,ZS=-128.7;   // east (lawn) face, west (Claremont) face, tower north and south faces, tower west face, south end
const CX0=-205.6,CX1=-197.3,CZ=-177.2,SZ=-180.7;                       // the blank lift and stair core that rises out of the tower, and the tower's lower west strip
const FAR=150;                             // small detail stays drawn to this distance
const EN=[-164.4,-159.6],ED=1.7;           // the entrance recess on the lawn side (z range, depth)

export const drop=[/Milstein/];
// the ground under the lawn front and the nook by Barnard Hall is at campus level
export const level=[[-190,-200,-190,-125,GL],[-195,-135,-190,-125,GL]];
export const places=[['The Milstein Center',-191,-162,36,'Barnard\'s library and teaching centre, by SOM, opened in 2018 where Lehman Hall stood. Zinc-clad, with planted terraces stepping up from the lawn and an eleven-storey tower.']];
export const stops=[['Milstein Center',-184,-162,1.57]];
export function paint(g,{R,Br,Cn}){R(Cn,-220,-203,XW,-124);R(Br,XE-ED,EN[0],-190,EN[1]);R(Br,-197.2,-138.3,XE,-124)}

// ---- materials
// patinated zinc: courses 35 cm high in stacked 1.5 m panels, every panel its own tone of bronze, finely mottled. uS=1 for the shingle courses, whose overhanging lips shade the course below
const mkZinc=s=>pmat('mlzinc',{params:{color:'#ffffff',roughness:.6,metalness:.3},uniforms:{uS:{value:s}},decl:'uniform float uS;float ln(float d,float hw,float px){return clamp((hw+px*.5-d)/px,0.,1.)*min(1.,2.*hw/px);}',body:`
 vec3 a=abs(Nw);float u=(a.x>a.z?vWP.z+178.4:vWP.x+189.3),cy=(vWP.y+1.1)/${RH.toFixed(5)},row=floor(cy),fy=fract(cy),m=u/${PW},i=floor(m),fx=fract(m);
 float t=h21(vec2(i*1.37+.5,row*2.11+3.)),t2=h21(vec2(i*.71+9.,row*5.3+2.)),pz=max(fwidth(vWP.y)+fwidth(u),.0005),fd=clamp(.05/pz,0.,1.);
 vec3 c=mix(vec3(.172,.115,.071),vec3(.236,.16,.096),t);c=mix(c,vec3(.262,.148,.082),step(.88,t2)*.5);c=mix(c,vec3(.165,.13,.108),step(t2,.13)*.6);
 c*=.86+.16*vn(vec2(u*2.1+i*7.,vWP.y*6.))+.16*mix(.5,vn(vec2(u,vWP.y)*38.),fd);
 float dy=min(fy,1.-fy)*${RH.toFixed(5)},dx=min(fx,1.-fx)*${PW};
 float j=(1.-.8*ln(dy,.009,pz)*(1.-uS))*(1.-.7*ln(dx,.006,pz));
 float sh=uS*(1.-a.y);j*=1.-sh*(.88*ln((1.-fy)*${RH.toFixed(5)},.045,pz)+.3*smoothstep(.45,1.,fy));
 if(a.y>.6){j=1.;c=vec3(.15,.115,.085);}
 gAlb=c*j;gR=.44+.22*t2;`}),zinc=mkZinc(0),zincS=mkZinc(1);
// glazing with the rooms behind it worked out in the shader: wood ceiling with light strips, book stacks, white columns every fifth bay, green lounge chairs (uL=1, the library), or white office floors (uL=0).
// uB = height of the window head above the floor, share of bays with a blind down, shortest and longest blind (share of the storey)
const mkGlass=(col,metal,lib,B,gain,rib=0)=>pmat('mlglass',{params:{color:col,roughness:.05,metalness:metal},uniforms:{uL:{value:lib},uB:{value:new THREE.Vector4(...B)},uK:{value:gain},uRb:{value:rib}},decl:'uniform float uL,uK,uRb;uniform vec4 uB;',body:`
 vec3 a=abs(Nw),V=normalize(vWP-cameraPosition);bool sx=a.x>a.z;float u=sx?vWP.z+178.4:vWP.x+189.3,vu=sx?V.z:V.x,vd=max(.03,dot(V,-Nw)),q=(vWP.y+1.1)/${F},fl=floor(q),yy=(q-fl)*${F};
 float D=mix(5.,8.,uL),tc=V.y>0.?(3.95-yy)/max(V.y,1e-4):(yy-.05)/max(-V.y,1e-4),tw=D/vd,tt=min(tc,tw),pc=${(PW*3).toFixed(3)},tp=1e5;
 if(uL<.5){float e=(vu>0.?ceil(u/pc)*pc:floor(u/pc)*pc);tp=abs(e-u)/max(abs(vu),1e-4);tt=min(tt,tp);}tt=clamp(tt,0.,400.);
 float U0=u+vu*tt,H=yy+V.y*tt,dp=vd*tt,cell=floor(U0/pc);vec3 c;
 if(tc<=min(tw,tp)){if(V.y>0.){float sl=smoothstep(.25,.4,abs(fract(dp*4.)-.5)*2.);c=mix(vec3(.7),vec3(.44,.24,.1)*mix(1.,.6+.5*sl,clamp(6./tt,0.,1.)),uL);float st=smoothstep(.09,.05,abs(fract(U0/3.)-.5)*3.)*step(.6,fract(dp/2.6+.1));c=mix(c,vec3(2.2),st);}else c=mix(vec3(.17,.17,.18),vec3(.2,.2,.21),vn(vec2(U0,dp)*3.));}
 else if(tw<=tp){float sh=step(H,2.3)*uL*(1.-uRb);c=mix(vec3(.62),mix(vec3(.5,.3,.13),mix(vec3(.12,.12,.13),mix(vec3(.3,.15,.1),vec3(.34,.33,.28),h21(vec2(floor(U0*14.)+4.,floor(H*2.7)))),h21(vec2(floor(U0*14.),floor(H*2.7)))),step(.12,fract(H*2.7))*step(.06,fract(U0))),sh);}
 else c=vec3(.6);
 c*=.16+.75*exp(-dp*.33);
 float tk=2./vd,cu=u+vu*tk,cyy=yy+V.y*tk,ci=floor(cu/1.7);if(tk<tt&&h21(vec2(ci,fl))>.52){vec2 r=vec2((fract(cu/1.7)-.5)*1.7,cyy);float s=step(max(abs(r.x+.12-.1*r.y),abs(r.y-.72)*.72),.27)*step(length((r-vec2(-.05,.6))*vec2(1.,.8)),.42);s=max(s,step(max(abs(r.x-.1)*.55,abs(r.y-.44)*1.6),.19));s=max(s,step(abs(r.x),.025)*step(r.y,.4)*step(.1,r.y));s=max(s,step(abs(r.x),.28)*step(abs(r.y-.08),.025));vec3 ch=mix(mix(vec3(.05,.05,.06),vec3(.07,.08,.26),step(.6,h21(vec2(ci,fl+3.)))),vec3(.11,.24,.045),uL*step(.3,h21(vec2(ci+5.,fl))));c=mix(c,ch*(.35+.45*r.y),s);}
 float t1=.75/vd,ku=u+vu*t1,kc=abs(fract(ku/${(PW*5).toFixed(3)}+.12)-.5)*${(PW*5).toFixed(3)};if(t1<tt&&uRb<.5)c=mix(c,vec3(.74),step(kc,.27));
 float b=floor(u/${PW}),r1=h21(vec2(b+3.,fl*1.7)),bl=step(r1,uB.y)*mix(uB.z,uB.w,h21(vec2(floor(b/3.),fl+9.)))*uB.x,hd=mix(.34,.05,uRb);
 float sd=step(uB.x-max(bl,hd),yy);c=mix(c,vec3(.6,.62,.58)*(.86+.1*fract(yy*7.)),sd);
 float on=mix(step(.38,h21(vec2(cell+.5,fl))),1.,uL*.8)*(.6+.4*h21(vec2(cell+2.3,fl)));
 gE=clamp(c,0.,3.)*mix(vec3(uK),vec3(1.,.72,.42)*.62*on+.006,uNight);gAlb*=mix(1.,.5,uNight);`});
const glL=mkGlass('#39443f',.45,1,[11*RH,.1,.2,.5],.46),glG=mkGlass('#39443f',.45,1,[10*RH,.24,.25,.6],.46),glR=mkGlass('#46545c',.55,0,[6*RH,.18,.08,.18],.27,1),glC=mkGlass('#73899a',.62,0,[11*RH,.2,.15,.6],.28),glD=mkGlass('#39443f',.45,1,[11*RH,0,.2,.5],.46,1);
// everything else borrows the shader settings of the kit's own materials, so it adds no programs
const bz=(c)=>stone(3,c,{k:.4,bump:.15,rough:.42,metal:.5}),fin=bz('#4a4037'),capB=bz('#6a5a4c'),band=bz('#93877a'),steel=plain('#8f9090',.5,.4),memb=plain('#cfccc2'),membD=plain('#5c5d5e'),white=plain('#dedcd4'),black=plain('#1b1c1e'),slat=plain('#a5a196'),shut=plain('#4c443c',.5,.4);
// sedum mats: mounded, patchy, lime to olive with rusty stems and a little bare soil showing
const sed=[.1,.35,.8].map(v=>pmat('mlsed',{params:{color:'#ffffff',roughness:.95},uniforms:{uV:{value:v}},decl:'uniform float uV;',body:`
 vec2 p=vWP.xz;float pz=fwidth(p.x)+fwidth(p.y),fd=clamp(.12/max(pz,1e-4),0.,1.),b=vn(p*.45),m=vn(p*2.6),f=mix(.5,vn(p*11.)*.6+vn(p*23.)*.4,fd);
 vec3 c=mix(vec3(.125,.15,.028),vec3(.235,.25,.045),f);c=mix(c,vec3(.085,.105,.032),smoothstep(.45,.8,m)*.7);c=mix(c,vec3(.15,.085,.045),smoothstep(.75-uV*.55,1.05-uV*.5,b*.6+m*.4)*.8);c=mix(c,vec3(.07,.05,.035),smoothstep(.72,.8,f*.55+m*.45)*.7);
 gAlb=c*(.62+.6*f);gN=normalize(Nw+vec3(vn(p*9.+3.)-.5,0.,vn(p*9.+17.)-.5)*.9*fd);gR=.95;`}));
const blue=(c)=>stone(5,c,{scale:.3,k:.5,bump:.3}),kerb=blue('#55585c'),base=blue('#85827c'),pav=blue('#d6d3c9');
const railG=plain('#c4d2d0',.08,.1);railG.transparent=true;railG.opacity=.13;railG.depthWrite=false;
const spot=pmat('mlspot',{params:{color:'#e9e4d6',roughness:.4},body:'gE=vec3(1.,.82,.55)*uNight*2.;'});

export default function build(){
 const G=GL,Y=(k,i=0)=>G+k*F+i*RH,R=.3,e=1e-3;
 // a slab on the wall plane (ax 'x' or 'z' at c, facing n) from ua..ub along it, ya..yb up, between outward offsets d0..d1
 const S=(ax,c,n,ua,ub,ya,yb,m,d0,d1,o)=>{const t=d1-d0,cc=c+n*(d0+d1)/2;if(ub-ua<.02||yb-ya<.02)return;ax==='x'?box(t,yb-ya,ub-ua,m,cc,ya,(ua+ub)/2,o):box(ub-ua,yb-ya,t,m,(ua+ub)/2,ya,cc,o)};
 // one shingle course: a thin panel strip leaning out 7 cm at the foot
 const LP=.07,ang=Math.atan(LP/RH),SH=Math.hypot(LP,RH);
 const course=(ax,c,n,ua,ub,y)=>{const cc=c+n*(LP/2-.012),L=ub-ua+(ub-ua>1?.03:0),u=(ua+ub)/2;ax==='x'?box(.026,SH,L,zincS,cc,y+(RH-SH)/2,u,{rz:n*ang}):box(L,SH,.026,zincS,u,y+(RH-SH)/2,cc,{rx:-n*ang})};
 // bays line up with the panel joints: vertical lines at whole multiples of PW from the tower's south-east corner
 const grid=(ax,ua,ub)=>{const o=ax==='x'?ZT:XE,L=[ua];for(let k=Math.ceil((ua-o+.3)/PW);o+k*PW<ub-.3;k++)L.push(o+k*PW);L.push(ub);return L};
 // window kinds: m glass, ins how far it sits behind the face, fw/fd mullion width and depth
 const K={gf:{m:glG,ins:.27,fw:.11,fd:.25},ter:{m:glL,ins:.26,fw:.1,fd:.22},rib:{m:glR,ins:.16,fw:.05,fd:.05},cw:{m:glC,ins:.12,fw:.06,fd:.07}};
 const glz=(ax,c,n,ua,ub,ya,yb,k)=>{S(ax,c,n,ua,ub,ya,yb,k.m,-R-.12,-k.ins,{noShadow:1});
  far(FAR,()=>{for(const u of grid(ax,ua,ub))S(ax,c,n,u-k.fw/2,u+k.fw/2,ya,yb,fin,-k.ins,-k.ins+k.fd);for(const y of[ya,yb-.06])S(ax,c,n,ua,ub,y,y+.06,fin,-k.ins,-k.ins+.06)})};
 // a zinc wall with window rows: rows=[[ya,yb,[[ua,ub,kind],...]],...] (kind null leaves a gap open).
 // o.st: height ranges laid in shingle courses, or true for all; o.cope: metal coping on top
 const W=(ax,c,n,u0,u1,y0,y1,rows=[],o={})=>{const st=o.st===true?[[y0,y1]]:o.st||[];
  const Z=(ua,ub,ya,yb)=>{S(ax,c,n,ua,ub,ya,yb,zinc,-R,0);if(ub-ua<.1)return;for(let i=Math.ceil((ya-G)/RH-e);G+(i+1)*RH<=yb+e;i++){const y=G+i*RH;if(st.some(([p,q])=>y>=p-e&&y+RH<=q+e))course(ax,c,n,ua,ub,y)}};
  let y=y0;for(const[ya,yb,segs]of rows.slice().sort((p,q)=>p[0]-q[0])){Z(u0,u1,y,ya);let u=u0;for(const[ua,ub,kd]of segs.slice().sort((p,q)=>p[0]-q[0])){Z(u,ua,ya,yb);if(kd)glz(ax,c,n,ua,ub,ya,yb,K[kd]);u=ub}Z(u,u1,ya,yb);y=yb}
  Z(u0,u1,y,y1);if(o.cope!==0)S(ax,c,n,u0-(o.e0??0),u1+(o.e1??0),y1,y1+.07,capB,-R-.1,.05)};
 const roof=(x0,x1,z0,z1,y,m,h=.3)=>box(x1-x0,h,z1-z0,m,(x0+x1)/2,y-h,(z0+z1)/2);
 const ribs=(k0,k1,ua,ub,a=3,b=6,kd='rib')=>{const r=[];for(let k=k0;k<=k1;k++)if(k!==8||kd!=='rib')r.push([Y(k,a),Y(k,b),[[ua,ub,kd]]]);return r};

 // ---- the tower: eleven storeys. Ribbon windows, with the fifth and ninth floors glazed full height; shingled except round those two floors
 const TY=Y(11,8),TW=Y(11,3),CY=TY+5.7,B0=Y(7,10),B1=Y(9,1),SX=XE-3*PW;
 const st=[[Y(1,1),Y(3,6)],[Y(5),B0],[B1,TY]];
 W('x',XE,1,ZN,ZT,Y(0,1),TY,[[Y(0,1),Y(0,10),[[ZT-11*PW,ZT,'gf']]],[Y(1,3),Y(1,6),[[ZT-12*PW,ZT-.75,'rib']]],[Y(2,1),Y(2,11),[[ZT-13*PW,ZT-.75,'cw']]],[Y(3,3),Y(3,6),[[ZN,ZT,'rib']]],[Y(4,1),Y(4,11),[[ZN,ZT,'cw']]],...ribs(5,10,ZN+.4,ZT),[Y(8,1),Y(8,11),[[ZN+.9,ZT,'cw']]]],{st});
 W('z',ZT,1,CX1,XE,Y(1),TY,[[Y(3,3),Y(3,6),[[SX,XE,'rib']]],[Y(4,1),Y(4,11),[[SX,XE,'cw']]],...ribs(5,10,SX,XE)],{st});
 W('z',ZN,-1,TXW,XE,G-2,TW,[[Y(3,3),Y(3,6),[[-191.2,XE,'rib']]],[Y(4,1),Y(4,11),[[-191.2,XE,'cw']]]],{cope:0});W('z',ZN,-1,CX1,XE,TW,TY);
 W('x',TXW,-1,ZN,SZ,Y(4),TW,ribs(4,10,ZN+.6,SZ,3,5).concat([[Y(8,3),Y(8,5),[[ZN+.6,SZ,'rib']]]]),{st:true});
 W('z',SZ,1,TXW,CX0,Y(4),TW,ribs(5,10,TXW,TXW+2*PW,3,6).concat([[Y(8,3),Y(8,6),[[TXW,TXW+2*PW,'rib']]]]),{st:true});
 // the core: flat panels, no windows, rising past the roofs either side
 W('z',CZ,1,CX0,CX1,Y(3),CY);W('x',CX0,-1,ZN,CZ,Y(4),CY);W('x',CX1,1,ZN,CZ,Y(1),CY);W('z',ZN,-1,CX0,CX1,TW,CY);
 roof(TXW+.3,CX0,ZN+.3,SZ-.3,TW-.7,membD);roof(CX1,XE-.3,ZN+.3,ZT-.3,TY-1.1,memb);roof(CX0+.3,CX1-.3,-187.6,CZ-.3,CY-.5,white);roof(CX0+.3,CX1-.3,ZN+.3,-187.6,TY-1.1,membD);
 box(CX1-CX0-.6,4.6,.2,zinc,(CX0+CX1)/2,TY-1,-187.7);
 // ---- the faculty lounge on the ninth floor, cantilevered out over the terraces
 {const a=-196.8,b=XE,z=-173.8,r=(p,q)=>[[Y(8,1),Y(8,11),[[p,q,'cw']]]];
  W('z',z,1,a,b,B0,B1,r(a,b));W('x',b,1,ZT,z,B0,B1,r(ZT,z));W('x',a,-1,ZT,z,B0,B1,r(ZT+1.5,z));
  box(b-a-.05,.3,z-ZT-.05,zinc,(a+b)/2,B0-.01,(ZT+z)/2);roof(a+.3,b-.3,ZT,z-.3,B1-.3,white);
  far(FAR,()=>{for(const x of[-195.6,-193.05,-190.5])for(const q of[-177.3,-175])cyl(.09,.09,.03,spot,x,B0-.04,q,10)})}

 // ---- Claremont Avenue: a four-storey wall of shingles over a stone lower level. Thin ribbons that shift from floor to floor on the north, tall glazing on the south;
 // the fifth floor is set back behind a railing and glazed full height, the tower set back behind it
 {const yb=Y(0,-1),a=ZT-14*PW,q=ZT+14*PW,g0=ZT+15*PW,g1=ZT+27*PW;
  W('x',XW,-1,ZN,ZS,yb,Y(4,2),[[Y(0,3),Y(0,5),[[a+PW,q,'rib']]],[Y(1,1),Y(1,4),[[a+PW,ZT-2*PW,'rib'],[g0,g1,'rib']]],[Y(1,5),Y(1,7),[[ZT,q,'rib']]],
   [Y(2,1),Y(2,11),[[g0,g1,'ter']]],[Y(3,1),Y(3,11),[[g0,g1,'ter'],[a+PW,q,null]]]],{st:true});
  for(const[p,s]of[[1,4],[6,11]])W('x',XW,-1,a+PW,q,Y(3,p),Y(3,s),[],{st:true,cope:0});glz('x',XW,-1,a+PW,q,Y(3,4),Y(3,6),K.rib);
  S('x',XW,-1,ZN,ZS,-8,yb,base,-R,.06);S('x',XW,-1,ZN,ZS,yb-.25,yb,kerb,-R,.1);
  W('z',ZN,-1,XW,TXW,yb,Y(4,2));S('z',ZN,-1,XW,TXW,-8,yb,base,-R,.06);
  W('x',-210.5,-1,SZ,-157.5,Y(4),Y(5,2),[[Y(4,1),Y(4,11),[[SZ+.4,-158.3,'ter']]]]);W('z',-157.5,1,-210.5,-205.8,Y(4),Y(5,2));
  W('z',ZS,1,XW,-205.8,yb,Y(4,2));S('z',ZS,1,XW,-205.8,-8,yb,base,-R,.06);W('z',ZS,1,-205.8,-197.4,G-2,Y(2,2));
  roof(XW+.3,-210.5,ZN+.3,-157.5,Y(4)+.15,sed[2]);roof(XW+.3,-206.1,-157.5,ZS-.3,Y(4)+.15,sed[1]);roof(-210.2,-206.1,SZ,-157.8,Y(5)+.15,sed[2])}

 // ---- the base, stepping up from the lawn: glazed ground floor, then three set-back storeys each opening on a terrace. Its south ends are solid zinc
 {const c=1.5,hd=k=>({st:[[Y(k,11),Y(k,13)]]}),gl=(k,a,b)=>[[Y(k,1),Y(k,11),[[a,b,'ter']]]];
  W('x',XE,1,ZT,-136.5,Y(0,1),Y(1,c),[[Y(0,1),Y(0,10),[[ZT,EN[0],'gf'],[EN[0],EN[1],null],[EN[1],-136.7,'gf']]]],{e1:.05});W('z',-136.5,1,-197.4,XE,Y(0,1),Y(1,c));
  for(const[a,b]of[[ZN,EN[0]],[EN[1],-136.5]])S('x',XE,1,a,b,G-2,Y(0,1),kerb,-R,.05);S('z',-136.5,1,-197.4,XE,G-2,Y(0,1),kerb,-R,.05);
  W('x',-193.8,1,ZT,-140.5,Y(1),Y(2,c),gl(1,ZT+.1,-140.7),hd(1));W('z',-140.5,1,-197.4,-193.8,Y(1),Y(2,c),[],{st:[[Y(1),Y(2)]]});
  W('x',-197.4,1,ZT,-141,Y(2),Y(3,c),gl(2,ZT+.1,-141.2),hd(2));W('z',-141,1,-205.8,-197.4,Y(2),Y(3,c));
  W('x',-198.3,1,CZ,-160.3,Y(3),Y(4,c),gl(3,CZ+.1,-160.9),hd(3));W('z',-160.3,1,-205.8,-198.3,Y(3),Y(4,c),[],{st:[[Y(3),Y(4)]]});
  W('x',-205.8,1,CZ,-157.5,Y(4),Y(5,2),gl(4,CZ+.1,-158.3));
  W('x',-205.8,1,-160.3,-141,Y(3),Y(4,2),gl(3,-160.2,-141));W('x',-205.8,1,-141,ZS,Y(2),Y(4,2),[...gl(2,-140.9,ZS-1.2),...gl(3,-141,ZS-1.2)]);
  W('x',-197.4,1,-140.5,ZS,Y(1),Y(2,2),gl(1,-140.4,ZS-1.2),hd(1));W('x',-197.4,1,-136.5,ZS,Y(0,1),Y(1),[[Y(0,1),Y(0,10),[[-136.4,ZS-1.2,'gf']]]],{cope:0});S('x',-197.4,1,-136.5,ZS,G-2,Y(0,1),kerb,-R,.05)}
 // terrace floors: sedum behind a strip of white paving along the edge, with paved landings at the doors
 {const y1=Y(1)+.12,y2=Y(2)+.12,y3=Y(3)+.12,P=(x0,x1,z0,z1,y)=>box(x1-x0,.05,z1-z0,pav,(x0+x1)/2,y,(z0+z1)/2);
  roof(-193.8,XE-R,ZT,-136.5-R,y1,sed[0]);roof(-197.4,-193.8,-140.5,-136.5-R,y1,sed[0]);P(-190.9,XE-R-.1,ZT,-136.9,y1);P(-197.4,-190.9,-137.9,-136.9,y1);P(-193.8,-190.9,-146.4,-144.7,y1);
  roof(-197.4,-193.8-R,ZT,-140.5-R,y2,sed[1]);P(-195.1,-194.2,ZT,-140.9,y2);P(-197.4,-195.1,-147.8,-146,y2);
  roof(-205.8,-197.4-R,-160.3,-141-R,y3,sed[1]);roof(-198.3,-197.4-R,CZ,-160.3,y3,sed[1]);P(-203.8,-199.5,-160.2,-143.9,y3);P(-205.8,-203.8,-160.2,-158.6,y3);P(-198.1,-197.8,-160.3,-141.4,y3);
  roof(-205.8,-198.3-R,CZ,-160.3-R,Y(4)+.15,sed[0]);roof(-205.8,-197.4-R,-141,ZS-R,Y(2)+.15,sed[0]);P(-198.1,-197.8,-141,ZS-.4,Y(2)+.15)}
 // ---- the entrance: bronze-framed doors at the back of a shallow recess, under a plain metal band carrying the name
 {const x=XE-ED,zc=(EN[0]+EN[1])/2,h=Y(0,10)-G,b0=G+2.95;for(const[z,n]of[[EN[0],1],[EN[1],-1]])S('z',z,n,x-.1,XE-.02,G,G+h,zinc,-.3,0);S('x',XE,1,EN[0],EN[1],b0,G+h,band,-.3,.015);box(ED,.12,EN[1]-EN[0],band,XE-ED/2-.15,b0,zc);
  box(1.1,.02,3.4,dark,x+.65,G+.04,zc);box(ED+.1,.3,EN[1]-EN[0],kerb,XE-ED/2,G-.265,zc);S('x',x,1,EN[0],EN[1],G,G+h,glD,-.12,0);
  far(FAR,()=>{for(let i=0;i<=6;i++)S('x',x,1,EN[0]+i*.8-.055,EN[0]+i*.8+.055,G,b0,fin,0,.1);for(const[p,q]of[[2.35,2.5],[.03,.2],[2.86,2.95]])S('x',x,1,EN[0],EN[1],G+p,G+q,fin,0,.085);
   for(const q of[-1.45,-.15,.15,1.45])cyl(.017,.017,1.1,steel,x+.17,G+.6,zc+q,8);for(const q of[-1.6,0,1.6])cyl(.08,.08,.03,spot,XE-.85,b0-.03,zc+q,12)});
  decal((g,w,hh)=>{g.font='600 '+hh*.7+'px Helvetica,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing=(hh*.1)+'px'}catch{}g.fillStyle='#ffffff50';g.fillText('THE MILSTEIN CENTER',w/2+1,hh*.53+2);g.fillStyle='#1d1814';g.fillText('THE MILSTEIN CENTER',w/2,hh*.53)},1024,88,3.1,.27,XE+.03,(b0+G+h)/2,zc,Math.PI/2,{far:FAR})}
 // ---- frameless glass guards with a slim top rail round every terrace, standing just inside the coping
 const guard=(ax,c,ua,ub,y,h=1.25)=>{S(ax,c,1,ua,ub,y,y+h,railG,-.008,.008,{noShadow:1});S(ax,c,1,ua,ub,y+h,y+h+.04,steel,-.025,.025);far(FAR,()=>{for(let u=ua;u<=ub+.01;u+=PW)S(ax,c,1,u-.012,u+.012,y,y+h,steel,-.014,.014)})};
 guard('x',XE-.42,ZT,-136.95,Y(1)+.12);guard('z',-136.95,-197.2,XE-.42,Y(1)+.12);guard('x',-194.2,ZT,-140.95,Y(2)+.12);guard('z',-140.95,-197.7,-194.2,Y(2)+.12);guard('x',-197.8,-140.95,ZS-.4,Y(2)+.15);
 guard('x',-197.8,CZ,-141.4,Y(3)+.12);guard('z',-141.4,-205.6,-197.8,Y(3)+.12);guard('x',-198.7,CZ,-160.7,Y(4)+.15);guard('z',-160.7,-205.6,-198.7,Y(4)+.15);guard('x',XW+.45,ZN+.4,ZS-.4,Y(4)+.15);guard('x',-206.25,-157.3,ZS-.4,Y(4)+.15);
 // bronze-framed doors from each set-back storey onto its terrace, with a closer panel beside them
 far(FAR,()=>{const door=(ax,c,u,y)=>{for(const q of[-.62,.46])S(ax,c,1,u+q-.02,u+q+.18,y,y+2.5,capB,-.2,.02);S(ax,c,1,u-.64,u+.64,y+2.36,y+2.52,capB,-.2,.02);S(ax,c,1,u-.44,u+.46,y,y+.25,capB,-.2,.01);S(ax,c,1,u-.4,u-.36,y+.8,y+1.4,steel,.02,.06)};
  door('x',-193.8,-145.55,Y(1)+.17);door('x',-197.4,-146.9,Y(2)+.17);door('x',-205.8,-159.3,Y(3)+.17)});
 // ---- terrace furniture: long slatted benches on their own patches of paving, black tables and chairs on the third-floor terrace, low bollard lights in the sedum
 {const seat=(x,z,y,len,wd)=>{box(1.5,.05,len+.3,base,x,y,z);for(const s of[-1,1]){const X=x+s*.42;for(let k=0;k<4;k++)box(wd/4-.02,.05,len,slat,X-wd/2+(k+.5)*wd/4,y+.42,z);for(let k=0;k<=3;k++)box(wd-.06,.4,.07,fin,X,y+.03,z-len/2+.25+k*(len-.5)/3)}};
  for(const z of[-164.25,-150])seat(-191.95,z,Y(1)+.12,3.3,.42);for(const z of[-168.7,-153.5])seat(-195.9,z,Y(2)+.12,6,.42);
  const y=Y(3)+.17,chair=(x,z,a)=>{const o={ry:a},c=Math.cos(a),s=Math.sin(a);box(.42,.04,.42,black,x,y+.43,z,o);box(.42,.4,.035,black,x-s*.2,y+.47,z-c*.2,o);for(const[p,q]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])box(.03,.43,.03,black,x+p*c+q*s,y,z-p*s+q*c,o)};
  for(const[x,z]of[[-201.4,-154.6],[-202.4,-149.2]]){box(1,.05,3.2,black,x,y+.7,z);for(const q of[-1.3,1.3])box(.8,.7,.08,black,x,y,z+q);far(FAR,()=>{for(const q of[-1.1,0,1.1])for(const s of[-1,1])chair(x+s*.85,z+q,s>0?-Math.PI/2:Math.PI/2)})}
  far(FAR,()=>{for(const[x,z,a]of[[-201,-145.4,.5],[-202.2,-145.1,-.6],[-200.6,-151,2.2],[-200.5,-158.6,-2],[-202.6,-157.6,.9]])chair(x,z,a);
   for(const[x,k,z0,z1]of[[-191.3,1,-176,-139],[-195.4,2,-176,-143]])for(let z=z0;z<=z1;z+=6.2){cyl(.05,.05,.75,fin,x,Y(k)+.12,z,8);cyl(.052,.052,.05,spot,x,Y(k)+.8,z,8)}})}
 // ---- roof plant in the open well behind the core: two cooling towers, air handlers and pipes under a steel frame; roof hatch; window-washing rig and davit sockets
 far(FAR,()=>{const y=TY-1.1;for(const z of[-192.3,-189.4]){box(3,3.1,2.7,alu,-199.3,y,z);cyl(1.2,1.2,.55,alu,-199.3,y+3.1,z,24);cyl(1.08,1.08,.04,dark,-199.3,y+3.62,z,24);for(const a of[0,Math.PI/2])box(2.1,.05,.14,alu,-199.3,y+3.64,z,{ry:a+.4})}
  box(2.2,2.4,5.6,alu,-203.6,y,-194.6);box(1.6,1.8,2.2,shut,-203.6,y,-189.6);for(const q of[0,.5,1])bar([-201.6,y+.5+q,-198.8],[-201.6,y+.5+q,-188.2],.11,steel,8);box(3.2,2.2,2.4,alu,-199.2,y,-196.8);
  for(const z of[-196.2,-193.2,-190.2])box(CX1-CX0-.6,.2,.12,steel,(CX0+CX1)/2,CY-.35,z);
  box(2.5,1.2,1.9,alu,-201.9,CY-.5,-179.7);box(1.2,.3,1.1,shut,-204.5,CY-.5,-183);
  const r=TY-1.1;box(1.9,1.2,1.3,alu,-194.6,r,-193.4);cyl(.5,.5,.3,steel,-194.6,r+1.2,-193.4,14);bar([-194.6,r+1.4,-193.4],[-191.6,r+3.2,-190.6],.09,alu,8);bar([-194.6,r+1.4,-193.4],[-196,r+2,-194.8],.12,alu,8);
  for(const z of[-190,-187.2,-183.6,-181])cyl(.11,.14,.5,steel,XE-1,r,z,8);for(const[x,z]of[[-210.4,-182.6],[-209.6,-181.9]])box(.5,.7,.5,alu,x,TW-.7,z);tube([[-194,r+.12,-187.2],[-190.9,r+.12,-187.2],[-190.9,r+.12,-181.2],[-194,r+.12,-181.2],[-194,r+.12,-187.2]],.05,steel,6)});
 // ---- small things on the lawn front: security camera at the tower corner, card reader and door button by the entrance
 far(FAR,()=>{box(.12,.12,.3,white,XE+.2,G+4.5,ZN+1.4);cyl(.05,.05,.14,white,XE+.2,G+4.36,ZN+1.4,8);S('z',EN[1],-1,XE-1.2,XE-1.08,G+1.1,G+1.26,black,0,.03);cyl(.05,.05,.95,steel,XE-.35,G,EN[1]-.3,8);box(.05,.14,.14,steel,XE-.29,G+.95,EN[1]-.3)});
 // ---- collision: the whole footprint, less the entrance recess
 addSolid([[XW,ZN],[XE,ZN],[XE,EN[0]],[XE-ED,EN[0]],[XE-ED,EN[1]],[XE,EN[1]],[XE,-136.5],[-197.4,-136.5],[-197.4,ZS],[XW,ZS]],-9,Y(5));
}
