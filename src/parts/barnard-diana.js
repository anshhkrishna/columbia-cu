// The Diana Center, Barnard College (Weiss/Manfredi, 2010): the long glass wedge on Broadway north of Lehman Lawn.
// Wide at the north, a point at the lawn. A skin of terracotta-coloured glass panels on a 5 ft module; a diagonal of
// double-height clear rooms climbing the Broadway front; a glazed stair climbing the campus side to the studio that
// cantilevers off the south-west corner; a planted roof terrace along Broadway; lawn panels in the court by Altschul.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,lines,sign,decal,rail,fence,lamps,bench,hedge,put,far,lime,gran,smooth,step,glass,dkb,iron,dark,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,terrain,groundAt} from '../kit.js';

// ---- levels (y of each floor; L1 is the lawn and the Broadway door) and the surveyed outline
const F0=-1.1,G=4.2,H=3.75,MOD=1.524,F=[F0,F0+G,F0+G+H,F0+G+2*H,F0+G+3*H,F0+G+4*H],PT=F[5]+1.45,UT=23.6;
const NE=[-153.9,-238.3],SE=[-154.8,-178.5],SW=[-166.8,-178.7],NW=[-174.7,-238.2];
const wx=z=>SW[0]+(z-SW[1])*(NW[0]-SW[0])/(NW[1]-SW[1]),ex=z=>SE[0]+(z-SE[1])*(NE[0]-SE[0])/(NE[1]-SE[1]);
// the sixth-floor volume: the west part of the plan, north of z -193
const U1=[-160.3,-238.27],U2=[-163.4,-197.7],U3=[-163.4,-193.1],U4=[wx(-193.1),-193.1];

// the part is light (a few thousand triangles), so its small detail stays drawn from well away
const FAR=340;
export const drop=[/Diana Center/];
// Ground. Lehman Lawn and the brick walk run on at the upper level (UL) as far as z -194; there planted terraces and a stair
// drop to the court between the Diana and Altschul's podium (CL), which falls gently on toward Milbank.
const UL=F0,CL=-4.3,TZ=-194,WKX=-183.2,SX0=-186.6;
export const level=[[-190,-190,-165,-180,UL],[-190,-180,-155,-180,UL],[-190,-220,-170,-195,CL],[-190,-225,-170,-225,-4.4],[-190,-230,-170,-230,-4.55],[-190,-235,-170,-235,-4.75],[-190,-240,-170,-240,-4.95]];
// four planted terraces stepping down north from the lawn: [z north, z south, y]
const TER=[0,1,2,3].map(i=>[TZ-3*(i+1),TZ-3*i,UL-.64*(i+1)]);
// the four lawn panels in the court (tilted planes, high side south): x0,x1,z0,z1,y north,y south
const LAWN=[[-182.8,-172.9,-212.4,-206.8,-4.15,-3.85],[-182.8,-174,-220.8,-214.7,-4.15,-3.85],[-182.9,-174.2,-229.6,-223.4,-4.3,-3.95],[-182.9,-175,-237.2,-231.5,-4.6,-4.2]];
export const slabs=[{x0:-190,x1:-166.4,z0:TZ,z1:-190,y0:UL},                                   // the upper level carried to its edge
 {x0:SX0,x1:WKX,z0:TZ-9,z1:TZ,y0:CL,y1:UL,ax:'z',steps:20},                                    // the stair down to the court, on the line of the brick walk
 ...TER.map(([z0,z1,y0])=>({x0:WKX,x1:-168,z0,z1,y0})),
 ...LAWN.map(([x0,x1,z0,z1,y0,y1])=>({x0,x1,z0,z1,y0,y1,ax:'z'}))];
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 R(Cn,-186.9,-244,-166,TZ);                                            // the court and the stair: concrete
 R(Br,-187,TZ,-181.6,-178);R(Gs,-181.6,TZ,-170.6,-178);R(Cn,-170.6,TZ,-166,-178);   // brick walk, the lawn's north tip, the cafe terrace along the Diana
 g.strokeStyle=Gn;g.lineWidth=.14;line([[-181.6,-178],[-181.6,TZ+.07],[-170.6,TZ+.07],[-170.6,-178]]);g.stroke();
 for(const[z0,z1]of TER)R(Gs,WKX+.3,z0+.3,-166,z1);
 for(const[x0,x1,z0,z1]of LAWN)R(Gs,x0+.3,z0+.45,x1-.3,z1-.3);
}
export const places=[['The Diana Center',-164,-208,36,'Weiss/Manfredi, 2010. Its skin is 1,154 panels of clear and terracotta-coloured glass; a stair of double-height rooms climbs behind the Broadway front.']];
export const stops=[['Diana Center',-181,-184,-1.2]];

// ---- materials
const GL=`const float dF0=${F0.toFixed(3)},dF1=${F[1].toFixed(3)},dH=${H.toFixed(3)},dM=${MOD.toFixed(4)};
void dBand(float y,out float yb,out float hb,out float bi){if(y>=dF1){bi=floor((y-dF1)/dH);yb=dF1+bi*dH;hb=dH;bi+=1.;}else if(y>=dF0){yb=dF0;hb=dF1-dF0;bi=0.;}else{bi=floor((dF0-y)/dH);yb=dF0-(bi+1.)*dH;hb=dH;bi=-1.-bi;}}`;
// the glass skin: every floor is a row of tall panels over a row of short ones, on a 5 ft module split 2+3 or 3'9"+1'3".
// Most are shadow boxes (terracotta frit over a red pan); some are etched glass graded from clear to terracotta, with a hopper below.
// kn, kw = share of the narrow and of the wide panels that are glass
const skinM=(kn,kw,sd)=>pmat('dianaSkin',{params:{color:'#ffffff',roughness:.4},uniforms:{uK:{value:new THREE.Vector4(kn,0,sd,kw)}},decl:'uniform vec4 uK;'+GL,body:`
 if(abs(Nw.y)>.5){gAlb=vec3(.27,.08,.045);gR=.5;}else{
 vec3 Nh=normalize(vec3(Nw.x,0.,Nw.z));vec3 Tn=vec3(-Nh.z,0.,Nh.x);float u=dot(vWP,Tn),y=vWP.y;float yb,hb,bi;dBand(y,yb,hb,bi);float v=y-yb;
 float mi=floor(u/dM),fu=u-mi*dM;float hs=h21(vec2(mi,bi*7.3+uK.z));float sp=hs<.3?.6096:hs<.6?.9144:hs<.8?1.143:.381;
 float sd=step(sp,fu);float pw=mix(sp,dM-sp,sd),px=fu-sp*sd;float ph=h21(vec2(mi*2.+sd+.5,bi*13.1+uK.z+3.)),ph2=h21(vec2(mi*2.+sd+9.5,bi*5.7+1.));
 float fw=max(fwidth(u),.002),fy=max(fwidth(y),.002);
 float gl=step(ph,(pw<.7?uK.x:uK.w)*(abs(bi)<.5?1.6:1.));float sill=step(v,.82);float fb=step(hb-.15,v);
 vec3 tc=mix(vec3(.295,.10,.062),vec3(.43,.136,.074),ph2)*(.9+.2*vn(vec2(u*.13,y*.09)));
 float t=px/pw;if(ph2>.5)t=1.-t;float fr=smoothstep(.45,1.,t)*.9+smoothstep(.1,0.,t)*.5;
 float fl=mix(fr,step(fract(u/.024),fr*.92+.04),smoothstep(.014,.004,fw));vec3 gc=mix(vec3(.30,.37,.41),tc*1.15,fl);vec3 col=mix(tc,gc,gl);float rg=mix(.38,.14,gl*(1.-fr));
 if(gl>.5&&sill>.5){float fd=min(min(px,pw-px),min(v,.82-v));col=mix(vec3(.05,.036,.03),vec3(.035,.045,.055),smoothstep(.045,.045+fw,fd));rg=.08;}
 col=mix(col,vec3(.26,.075,.042),fb);rg=mix(rg,.45,fb);
 float lod=smoothstep(.45,.08,fw);float dj=min(px,pw-px);float jl=(1.-smoothstep(.012,.012+fw,dj))*(1.-fb);
 float dh=min(abs(v-.82),min(v,abs(v-(hb-.15))));float jh=1.-smoothstep(.014,.014+fy,dh);
 gAlb=mix(col,vec3(.045,.03,.026),max(jl,jh)*lod);gR=rg;gN=normalize(Nw+Tn*(ph-.5)*.02+vec3(0.,(ph2-.5)*.014,0.));
 float lit=step(.4,h21(vec2(floor(u/(dM*3.)),bi*3.+uK.z)));
 gE=uNight*(gl*(1.-fb)*(1.-max(jl,jh))*lit*mix(vec3(1.,.8,.52)*.9,vec3(1.,.42,.14)*.5,fr)*(sill>.5?.6:1.)+tc*vec3(1.,.55,.3)*.07*(.5+.5*lit));}`});
// clear glazing with a room behind it worked out per pixel: floor, ceiling with strip lights, back wall, round columns, pendants;
// a = [floor y, ceiling y, room depth, seed]; b = [u0,y0,u1,y1] makes it a stair flight whose floor follows that line
const clrM=(a,b=[0,0,0,0])=>pmat('dianaClear',{params:{color:'#ffffff',roughness:.06,side:THREE.DoubleSide},uniforms:{uA:{value:new THREE.Vector4(...a)},uB:{value:new THREE.Vector4(...b)}},decl:'uniform vec4 uA,uB;'+GL,body:`
 if(abs(Nw.y)>.5){float jz=abs(fract(vWP.z/dM)-.5)*dM;gAlb=vec3(.60,.60,.58)*(1.-.4*(1.-smoothstep(.008,.008+fwidth(vWP.z),jz))*step(Nw.y,0.));gR=.55;}else{
 vec3 Nh=normalize(vec3(Nw.x,0.,Nw.z));vec3 Tn=vec3(-Nh.z,0.,Nh.x);float u=dot(vWP,Tn),y=vWP.y;float yl=uA.x,yh=uA.y;bool st=abs(uB.z-uB.x)>.1;
 if(st){float k=clamp((u-uB.x)/(uB.z-uB.x),0.,1.);yl=mix(uB.y,uB.w,k);yh=yl+uA.y-uA.x;}
 if(y<yl||y>yh){gAlb=vec3(.64,.64,.62);gR=.5;}else{
  vec3 Vd=normalize(vWP-cameraPosition);float vd=max(-dot(Vd,Nh),.06);
  float tB=uA.z/vd,tH=Vd.y>0.?(yh-y)/max(Vd.y,1e-4):(yl-y)/min(Vd.y,-1e-4),t=min(tB,tH);
  vec3 P=vWP+Vd*t;float pu=dot(P,Tn),pd=dot(vWP-P,Nh);vec3 ic;
  if(tH<tB){if(Vd.y>0.){float s1=abs(fract(pd/2.2+.5)-.5)*2.2,s2=abs(fract(pu/2.4)-.5)*2.4;float L=step(s1,.07)*step(s2,.75);ic=vec3(.60,.59,.56)+L*vec3(2.4,2.1,1.5);}
   else ic=vec3(.36,.32,.28)*(.82+.18*step(.5,fract(pu/1.22)))*(.6+.4*smoothstep(0.,3.,pd));}
  else{float hy=P.y-yl,rh=yh-yl;float hh=h21(vec2(floor(pu/4.572),uA.w));ic=st?vec3(.70,.69,.66):hh>.7?vec3(.60,.21,.09):hh>.28?vec3(.72,.71,.68):vec3(.48,.45,.40);
   if(rh>6.){float m=hy-rh*.5;if(m>-.32&&m<0.)ic=vec3(.82,.81,.78);else if(m>=0.&&m<1.05)ic=mix(ic,vec3(.5,.58,.58),.45);else if(m>=1.05)ic*=.78;}
   ic*=.7+.3*smoothstep(0.,2.2,hy);}
  if(st){float ts=uA.z*.55/vd;if(ts<t){vec3 Ps=vWP+Vd*ts;float su=dot(Ps,Tn);float k=clamp((su-uB.x)/(uB.z-uB.x),0.,1.);float d=Ps.y-mix(uB.y,uB.w,k);
    if(d>-.26&&d<.03)ic=vec3(.84,.83,.80);else if(d>=.03&&d<1.02&&(fract(su/.11)<.2||d>.96))ic=mix(ic,vec3(.86),.85);}}
  else{float tc=1.15/vd;if(tc<t){vec3 Pc=vWP+Vd*tc;float cu=abs(fract(dot(Pc,Tn)/6.096+.31)-.5)*6.096;if(cu<.24&&Pc.y>yl&&Pc.y<yh){ic=vec3(.70,.69,.66)*(.5+.5*sqrt(1.-cu*cu/.0576));t=tc;}}}
  {float tp=min(2.6,uA.z*.5)/vd;if(tp<t){vec3 Pp=vWP+Vd*tp;float cu=abs(fract(dot(Pp,Tn)/1.524+.5)-.5)*1.524;float py=Pp.y-(yh-1.45);if(Pp.y<yh&&Pp.y>yl){if(cu<.055&&py>0.&&py<.36)ic=vec3(3.2,2.7,1.8);else if(cu<.006&&py>=.36)ic=vec3(.12);}}}
  float fw=max(fwidth(u),.002),fy=max(fwidth(y),.002);float mu=abs(fract(u/dM+.5)-.5)*dM;float dh;
  if(st){float v=y-yl;dh=min(abs(v-1.1),min(v,yh-y));}else{float yb,hb,bi;dBand(y,yb,hb,bi);float v=y-yb;dh=min(min(v,hb-v),abs(v-.82));dh=min(dh,min(y-yl,yh-y));}
  float mul=max(1.-smoothstep(.028,.028+fw,mu),1.-smoothstep(.028,.028+fy,dh))*smoothstep(.6,.15,fw);
  gAlb=mix(vec3(.018,.026,.03)+ic*.045,vec3(.055,.04,.034),mul);gR=mix(.05,.42,mul);gE=(1.-mul)*ic*mix(vec3(.16),vec3(.36,.31,.24),uNight);}}`});
const skin=skinM(.4,.07,7),skinS=skinM(.8,.42,23),skinU=skinM(.5,.2,41);
const alum=plain('#bfc0bc',.5,.25,'dalum'),bronzeM=plain('#3b2a22',.45,.55,'dmull'),copperT=plain('#7c3a26',.5,.1,'dcop'),
 roofM=stone(3,'#b4b4ae',{k:.5,bump:.3}),paver=stone(3,'#c2beb2',{scale:.5,k:.55,bump:.4}),sedum=stone(7,'#6b5a3a',{scale:1.1,k:.9,bump:1.2}),turf=stone(7,'#56682f',{scale:.8,k:.85,bump:1}),
 bandM=plain('#84493a',.45,.1,'dband'),base=stone(5,'#3f3f40',{scale:.3,k:.5,bump:.3,rough:.6}),chairM=plain('#5c6b5e',.5,.5,'dchair'),steelM=plain('#9a9c9c',.35,.8,'dsteel'),brass=plain('#b08d3a',.3,.8,'dbrass');

const area=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
// push an outline outward by d (inward if negative)
const grow=(r,d)=>{const sg=area(r)>0?1:-1,n=r.length;return r.map((p,i)=>{const a=r[(i+n-1)%n],b=r[(i+1)%n],e1=[p[0]-a[0],p[1]-a[1]],e2=[b[0]-p[0],b[1]-p[1]],l1=Math.hypot(...e1),l2=Math.hypot(...e2),n1=[e1[1]/l1*sg,-e1[0]/l1*sg],n2=[e2[1]/l2*sg,-e2[0]/l2*sg],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+(n1[0]+n2[0])*k,p[1]+(n1[1]+n2[1])*k]})};
// a level slab over an outline [[x,z],...], h thick, its underside at y
const flat=(pts,y,h,m,o={})=>prism(pts.map(p=>[p[0],-p[1]]),h,m,0,y+h/2,0,{rx:-Math.PI/2,...o});
// a six-sided solid from four bottom and four top corners (sloped stair enclosures)
const hexa=(b,t,m)=>{const c=[0,0,0];for(const p of[...b,...t])for(let i=0;i<3;i++)c[i]+=p[i]/8;const P=[],q=(...f)=>{for(const i of[0,1,2,0,2,3])P.push(f[i][0]-c[0],f[i][1]-c[1],f[i][2]-c[2])};
 q(b[0],b[1],t[1],t[0]);q(b[1],b[2],t[2],t[1]);q(b[2],b[3],t[3],t[2]);q(b[3],b[0],t[0],t[3]);q(t[0],t[1],t[2],t[3]);q(b[3],b[2],b[1],b[0]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return add(g,m,...c)};
// a wall line a->b seen from outside (c is any point inside the building). P(s,o,y) = s metres along, o metres out. U(s) is the skin's panel coordinate there.
const frame=(a,b,c=[-163.6,-212])=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L;let nx=uz,nz=-ux;if(nx*((a[0]+b[0])/2-c[0])+nz*((a[1]+b[1])/2-c[1])<0){nx=-nx;nz=-nz}
 const u0=-nz*a[0]+nx*a[1],sg=-nz*ux+nx*uz;return{a,b,L,ux,uz,nx,nz,ry:Math.atan2(-dz,dx),P:(s,o=0,y=0)=>[a[0]+ux*s+nx*o,y,a[1]+uz*s+nz*o],U:s=>u0+sg*s,snap:s=>(Math.round((u0+sg*s)/MOD)*MOD-u0)/sg}};
// a thin wall on a frame from s0 to s1, y0 to y1, in material m, with rectangles cut out and filled with other materials: cuts = [[s0,s1,y0,y1,material],...]
const wall=(f,y0,y1,cuts=[],m=skin,s0=0,s1=f.L,th=.16)=>{const pc=(a,b,ya,yb,mm)=>{if(b-a<.02||yb-ya<.02)return;const[x,,z]=f.P((a+b)/2,-th/2);box(b-a,yb-ya,th,mm,x,ya,z,{ry:f.ry})};
 const S=[s0,s1,...cuts.flatMap(c=>[c[0],c[1]])].filter(v=>v>=s0&&v<=s1).sort((p,q)=>p-q);
 for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1];if(b-a<.02)continue;const sm=(a+b)/2;let y=y0;for(const c of cuts.filter(c=>c[0]<=sm&&c[1]>=sm).sort((p,q)=>p[2]-q[2])){const ca=Math.max(c[2],y),cb=Math.min(c[3],y1);if(cb<=ca)continue;pc(a,b,y,ca,m);pc(a,b,ca,cb,c[4]);y=cb}pc(a,b,y,y1,m)}};

export default function build(){
 const gy=(f,s,o=.5)=>{const p=f.P(s,o);return terrain(p[0],p[2])};
 // bronze caps on the mullions of a glazed rectangle (verticals on the module, transoms at each floor line and sill line)
 const caps=(f,a,b,ya,yb)=>far(FAR,()=>{const o={ry:f.ry};for(let s=a+MOD;s<b-.1;s+=MOD){const[x,,z]=f.P(s,.035);box(.055,yb-ya,.07,bronzeM,x,ya,z,o)}const[x,,z]=f.P((a+b)/2,.03);for(const y of F)for(const q of[0,.82]){const yy=y+q;if(yy>ya+.3&&yy<yb-.3)box(b-a,.055,.06,bronzeM,x,yy-.027,z,o)}});
 // the floor lines of the skin stand a finger proud, and a dark coping caps each wall
 const bands=(f,s0,s1,top,lv=[1,2,3,4,5])=>far(FAR,()=>{const o={ry:f.ry},[x,,z]=f.P((s0+s1)/2,.012);for(const i of lv)if(F[i]<top-.3)box(s1-s0,.15,.03,bandM,x,F[i]-.15,z,o);const[cx,,cz]=f.P((s0+s1)/2,-.08);box(s1-s0+.04,.05,.22,bronzeM,cx,top,cz,o)});
 // one glazed door leaf on a wall frame: copper-coloured stiles and rails, a steel pull, dark glass
 const door=(f,s,y,h=2.45,w=1)=>{const p=(ds,o,yy)=>f.P(s+ds,o,yy),o={ry:f.ry};box(w,.1,.16,copperT,...p(0,.05,y+h-.1),o);box(w,.24,.16,copperT,...p(0,.05,y),o);for(const q of[-w/2+.06,w/2-.06])box(.12,h,.16,copperT,...p(q,.05,y),o);box(w-.2,h-.3,.05,glass,...p(0,.05,y+.22),o);box(.03,.55,.06,steelM,...p(w/2-.2,.17,y+.85),o);box(w+.1,.07,.2,copperT,...p(0,.06,y+h),o)};
 const E=frame(SE,NE),S=frame(SW,SE),W=frame(SW,NW),N=frame(NE,NW),sU=(SW[1]-U4[1])/-W.uz,nU=(NE[0]-U1[0])/-N.ux;
 // ---- Broadway front: four double-height rooms (cafe, dining room, reading room, gallery), each a floor higher and a bay further north
 {const DS=E.snap(2.6),A=[[1,13.6,0],[12.1,27.4,1],[25.9,41.2,2],[39.7,55.6,3]].map(([a,b,k],i)=>[E.snap(a),E.snap(b),F[k]-(k?0:.7),F[k+2],clrM([F[k]-(k?0:.7),F[k+2],7.5,11+i*7])]);
  wall(E,-7,PT,A);for(const[a,b,ya,yb]of A)caps(E,a,b,ya,yb);bands(E,0,E.L,PT);
  far(FAR,()=>{for(const[a,b,ya,yb]of A){ // bronze frame round each room and the floor edge crossing it
   for(const[s,y,w,h]of[[(a+b)/2,ya-.09,b-a+.18,.18],[(a+b)/2,yb-.09,b-a+.18,.18]]){const[x,,z]=E.P(s,.05);box(w,h,.14,bronzeM,x,y,z,{ry:E.ry})}
   for(const s of[a,b]){const[x,,z]=E.P(s,.05);box(.18,yb-ya,.14,bronzeM,x,ya,z,{ry:E.ry})}
   const[x,,z]=E.P((a+b)/2,.04);box(b-a,.2,.1,copperT,x,yb-H-.2,z,{ry:E.ry})}});
  // street door into the cafe: a pair of glass leaves in a bronze frame, its sill on the pavement
  far(FAR,()=>{const s=DS+MOD/2,g=gy(E,s,.6),h=F0+2.5-g;door(E,s-.5,g,h);door(E,s+.5,g,h);const[x,,z]=E.P(s,.12);box(2.2,.05,.4,steelM,x,g-.02,z,{ry:E.ry})});
  // dark granite base following the pavement down the hill
  for(let s=DS+MOD+.12;s<E.L;s+=3){const b=Math.min(E.L,s+3),[x,,z]=E.P((s+b)/2,.03),top=Math.max(gy(E,s),gy(E,b))+.22;box(b-s,top+7,.1,base,x,-7,z,{ry:E.ry})}
  {const b=DS-.12,[x,,z]=E.P(b/2,.03);box(b,gy(E,0)+.22+7,.1,base,x,-7,z,{ry:E.ry})}
 }
 // ---- south end on the lawn: the cafe's tall glazing and two doors, windows above
 {const a=S.snap(4.5),b=S.L-.25,c=clrM([F0,F[2],9,5]);wall(S,-7,PT,[[a,b,F0,F[2],c]],skinS);caps(S,a,b,F0,F[2]);bands(S,0,S.L,PT);
  far(FAR,()=>{for(const s of[a,b]){const[x,,z]=S.P(s,.05);box(.16,F[2]-F0,.14,bronzeM,x,F0,z,{ry:S.ry})}const[x,,z]=S.P((a+b)/2,.05);box(b-a,.16,.14,bronzeM,x,F[2]-.08,z,{ry:S.ry});box(b-a,.2,.1,copperT,x,F[1]-.2,z+.04,{ry:S.ry});
   for(const d of[6.3,7.45])door(S,S.snap(d)+MOD/2-.26,F0)});
 }
 // ---- campus side: lobby glazing at lawn level, then the wall of the sixth floor above the low roof
 {const a=W.snap(1.6),b=W.snap(13.6),c=clrM([F0,F[1],8,9]);wall(W,-7,PT,[[a,b,F0,F[1],c]],skin,0,sU);wall(W,-7,UT,[],skin,sU,W.L);caps(W,a,b,F0,F[1]);bands(W,0,sU,PT);bands(W,sU,W.L,UT);
  far(FAR,()=>{door(W,W.snap(10.6)+MOD/2,F0)});
 }
 wall(N,-7,PT,[],skin,0,nU);wall(N,-7,UT,[],skin,nU,N.L);bands(N,0,nU,PT);bands(N,nU,N.L,UT);
 // sixth floor: its east wall is the glazed pavilion that opens on the roof garden
 {const c=[-167,-215],A=frame(U1,U2,c),B=frame(U2,U3,c),C=frame(U3,U4,c),g=clrM([F[5],F[5]+3.6,6,31]);
  wall(A,F[5]-.3,UT,[[A.snap(2.5),A.snap(37.5),F[5],F[5]+3.6,g]],skinU);wall(B,F[5]-.3,UT,[],skinU);wall(C,F[5]-.3,UT,[[C.snap(1),C.snap(4.4),F[5],F[5]+3.6,g]],skinU);for(const q of[A,B,C])bands(q,0,q.L,UT,[]);caps(A,A.snap(2.5),A.snap(37.5),F[5],F[5]+3.6)}
 addSolid([NE,SE,SW,NW],-9,UT);

 // ---- roofs. The high roof: grey membrane, skylights, hatches and fans where the aerial photo shows them
 {const Ur=[NW,U1,U2,U3,U4];flat(grow(Ur,-.15),UT-.95,.2,roofM);
  far(FAR,()=>{for(const[x,z]of[[-168.9,-231.3],[-166.6,-228.4],[-166.1,-214.3],[-166.1,-208.4]]){box(1.7,1.5,1.7,alum,x,UT-.75,z);box(1.9,.1,1.9,alum,x,UT+.75,z)}
   for(const z of[-224,-218.6]){box(2.6,.45,4.5,alum,-169.7,UT-.75,z);box(2.3,.06,4.2,glass,-169.7,UT-.3,z)}
   for(const[x,z]of[[-168.4,-236.5],[-161.9,-237.3],[-169.4,-211.8],[-165.2,-194.6]])box(1.1,.35,1.1,copperT,x,UT-.75,z);
   for(const[x,z]of[[-167.6,-234.6],[-166.9,-234.1],[-167.2,-233.4],[-165.2,-204.2],[-164.6,-203.6],[-165.6,-203.3]])cyl(.16,.16,.7,alum,x,UT-.75,z,10)});
  // the low roof: a paved walk beside the pavilion, sedum beds along Broadway, a lawn at the south end
  const T=[U1,NE,SE,SW,U4,U3,U2],y=F[5];flat(grow(T,-.15),y-.3,.3,paver);
  const bed=[[-158.7,-236.8],[ex(-236.8)-.65,-236.8],[ex(-201.6)-.65,-201.6],[-161.4,-201.6]],lawn=[[-160.5,-200.7],[ex(-200.7)-.65,-200.7],[ex(-179.6)-.65,-179.6],[-162.3,-179.6]];
  flat(bed,y,.16,sedum);flat(lawn,y,.12,turf);
  far(FAR,()=>{for(const r of[bed,lawn]){const n=r.length;for(let i=0;i<n;i++){const a=r[i],b=r[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);box(l+.1,.24,.1,alum,(a[0]+b[0])/2,y,(a[1]+b[1])/2,{ry:Math.atan2(-(b[1]-a[1]),b[0]-a[0])})}}
   for(const z of[-223.4,-220.3,-217.1])box(4.6,.2,.6,paver,-157.2,y,z);
   // low mounds of sedum and tufts of grass in the beds
   const L=[],T2=[];let k=3;const rnd=()=>(k=(k*16807)%2147483647)/2147483647;for(let i=0;i<420;i++){const z=-236.4+rnd()*34.4,x0=-158.5+(z+236.8)*(-2.7/35.2)+.3,x1=ex(z)-1,q=[x0+rnd()*(x1-x0),y+.13,z,rnd()*3];if(i%3)L.push([...q,.5+rnd()*.9,.25+rnd()*.35,.5+rnd()*.9]);else T2.push([...q,.5+rnd()*.5,.5+rnd()*.7,.5+rnd()*.5])}
   inst(new THREE.SphereGeometry(.34,7,5),stone(7,'#5d5f34',{scale:1.4,k:.9,bump:1.2}),L);inst(new THREE.ConeGeometry(.2,.5,5).translate(0,.25,0),stone(7,'#7d7a48',{scale:1.6,k:.9,bump:1.2}),T2);
  });
 }

 // ---- the glazed stair on the campus side: it leaves the studio that hangs off the south-west corner and comes down northward, flight, landing, flight
 {const O=2.6,HG=3.4,uw=s=>W.U(s);
  // studio: one glass room, 3 m proud of the west wall and wrapping the corner over the cafe doors
  const sp=[W.P(9.2,0),W.P(9.2,3),[W.P(-1.3,3)[0],0,-177.3],[-162.2,0,-177.3],[-162.2,0,S.P(4.6,0)[2]],[SW[0],0,SW[1]]].map(p=>[p[0],p[2]]);
  flat(sp,F[3]-.32,4.75,clrM([F[3],F[3]+4.15,6,3]));
  far(FAR,()=>{flat(grow(sp,.06),F[3]+4.15,.3,alum);flat(grow(sp,.06),F[3]-.34,.3,alum)});
  const piece=(s0,s1,y0,y1,sd)=>{const fl=Math.abs(y1-y0)>.1,m=clrM(fl?[0,HG,O+.4,sd]:[y0,y0+HG,O+.4,sd],fl?[uw(s0),y0,uw(s1),y1]:undefined);
   const b=[W.P(s0,-.05,y0-.3),W.P(s0,O,y0-.3),W.P(s1,O,y1-.3),W.P(s1,-.05,y1-.3)],t=[W.P(s0,-.05,y0+HG+.25),W.P(s0,O,y0+HG+.25),W.P(s1,O,y1+HG+.25),W.P(s1,-.05,y1+HG+.25)];hexa(b,t,m)};
  piece(9.2,19.2,F[3],F[2],1);piece(19.2,24.2,F[2],F[2],2);piece(24.2,34.2,F[2],F[1],3);piece(34.2,39.2,F[1],F[1],4);piece(39.2,50.7,F[1],F[0],5);piece(50.7,56.5,F[0],F[0],6);
 }

 // ---- the court between the Diana and Altschul
 // concrete kerbs round the lawn panels, a seat wall on the low (north) side
 for(const[x0,x1,z0,z1,y0,y1]of LAWN){const rx=-Math.atan2(y1-y0,z1-z0),len=Math.hypot(z1-z0,y1-y0),ym=(y0+y1)/2;
  for(const x of[x0+.15,x1-.15])box(.3,.9,len,concrete,x,ym-.86,(z0+z1)/2,{rx});box(x1-x0,.9,.3,concrete,(x0+x1)/2,y1-.86,z1-.15);box(x1-x0+.1,1.05,.45,concrete,(x0+x1)/2,y0-.8,z0+.12);solid(x0,x1,z0-.1,z0+.35,y0-1,y0+.25)}
 // the planted terraces: a concrete retaining wall on the north edge of each
 {for(const[z0,z1,y]of[[TZ,TZ,UL],...TER]){const xe=wx(z0)+.05;box(xe-WKX,1.2,.3,concrete,(WKX+xe)/2,y-1.15,z0+.15)}
  // cheek walls and handrails of the stair
  const run=9;for(const x of[SX0-.15,WKX+.15])prism([[0,-7],[0,UL+.25],[run,CL+.25],[run,-7]],.3,concrete,x,0,TZ,{ry:Math.PI/2});
  solid(SX0-.3,SX0,TZ-run,TZ,-7,UL+.3);solid(WKX,WKX+.3,TZ-run,TZ,-7,UL+.3);
  far(FAR,()=>{for(const x of[SX0+.12,(SX0+WKX)/2,WKX-.12]){bar([x,UL+.92,TZ+.3],[x,CL+.92,TZ-run-.3],.022,steelM);for(let i=0;i<=5;i++){const t=i/5;cyl(.02,.02,.92,steelM,x,UL+(CL-UL)*t,TZ-run*t,6)}}});
  rail(WKX+.4,TZ+.12,wx(TZ)-.1,TZ+.12,UL,{m:steelM});}
 // slim light columns by the lawn's west edge, short bollard lights through the court
 {const P=[[-181.4,-183.4],[-181.4,-192.6]];for(const[x,z]of P){const y=groundAt(x,z).h;cyl(.055,.07,3.3,iron,x,y,z,10);cyl(.062,.062,.5,globe,x,y+3.3,z,10);cyl(.07,.07,.04,iron,x,y+3.8,z,10);solid(x-.1,x+.1,z-.1,z+.1,y-1,y+3.8)}
  const B=[];for(const[,, z0,z1]of LAWN)B.push([-183.5,z1+.9],[-183.5,z0+1.6]);B.push([-183.5,-204.6],[-178,-241],[-186.2,-241]);
  far(FAR,()=>{for(const[x,z]of B){const y=groundAt(x,z).h;cyl(.075,.075,.82,iron,x,y,z,10);cyl(.07,.07,.12,globe,x,y+.82,z,10);cyl(.08,.08,.04,iron,x,y+.94,z,10)}});
  for(const[x,z]of B)solid(x-.1,x+.1,z-.1,z+.1,-6,groundAt(x,z).h+.95)}
 // the cafe terrace along the west wall: bistro tables and folding chairs
 far(FAR,()=>{const chair=(x,z,ry)=>{const p=M4(x,z,ry),y=F0;for(const[a,b]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])box(.022,b<0?.84:.45,.022,chairM,...p(a,y,b),{ry});for(let i=0;i<4;i++)box(.4,.018,.075,chairM,...p(0,y+.44,-.15+i*.1),{ry});for(const h of[.62,.74])box(.4,.07,.016,chairM,...p(0,y+h,-.19),{ry})};
  for(const[x,z,r]of[[-169.4,-180.6,.3],[-169.2,-183.9,1.2],[-169.7,-187,-.4]]){cyl(.36,.36,.025,steelM,x,F0+.71,z,20);cyl(.025,.025,.7,steelM,x,F0+.01,z,8);cyl(.22,.24,.02,steelM,x,F0,z,12);
   for(const a of[r,r+2.1,r+4.2])chair(x+Math.sin(a)*.62,z+Math.cos(a)*.62,a+Math.PI)}});
 // nameplates by the lawn door and the Broadway door
 far(FAR,()=>{const pl=(g,w,h)=>{g.fillStyle='#e9e8e4';g.fillRect(0,0,w,h);g.fillStyle='#2a2422';g.textAlign='center';g.font='600 46px Helvetica,Arial,sans-serif';g.fillText('THE DIANA CENTER',w/2,h*.45);g.font='30px Helvetica,Arial,sans-serif';g.fillText('BARNARD COLLEGE',w/2,h*.78)};
  {const[x,y,z]=S.P(3.9,.02,F0+1.35);decal(pl,512,256,.56,.28,x,y,z,0,{opaque:true})}
  {const[x,y,z]=E.P(E.snap(2.6)-.55,.02,F0+1.35);decal(pl,512,256,.56,.28,x,y,z,Math.PI/2,{opaque:true})}});
}
