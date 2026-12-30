// The Diana Center, Barnard College (Weiss/Manfredi, 2010): the long glass wedge on Broadway north of Lehman Lawn.
// Checked against the architects' facade diagrams and photographs of all four sides, and the 2024 orthophoto.
// Skin: every 5 ft module on every floor is one terracotta glass panel and one window whose frit lines thin out sideways.
// Broadway: a diagonal of double-height clear rooms climbing north from the cafe. Campus side: three glass volumes hang off
// the wall and carry the stair up: lobby (1st-2nd floor), studio at the lawn corner (3rd-4th), gallery at the north (4th-5th).
// Between the Diana and Altschul's terrace four sloping lawns with concrete seat walls step down to the Milbank court.
import {THREE,box,cyl,prism,solid,inst,M4,decal,far,glass,iron,globe,concrete,hedgeM,stone,plain,pmat,add,addSolid,terrain,groundAt} from '../kit.js';

// ---- levels (y of each floor; F0 is the lawn and the cafe) and the surveyed outline. PT, UT: tops of the low and the high roof
const F0=-1.1,G=4.2,H=3.75,F=[F0,F0+G,F0+G+H,F0+G+2*H,F0+G+3*H,F0+G+4*H],PT=F[5]+1.45,UT=23.6;
const NE=[-153.9,-238.3],SE=[-154.8,-178.5],SW=[-166.8,-178.7],NW=[-174.7,-238.2];
const wx=z=>SW[0]+(z-SW[1])*(NW[0]-SW[0])/(NW[1]-SW[1]),ex=z=>SE[0]+(z-SE[1])*(NE[0]-SE[0])/(NE[1]-SE[1]);
// the sixth-floor volume: the west part of the plan, north of z -193
const U1=[-160.3,-238.27],U2=[-163.4,-197.7],U3=[-163.4,-193.1],U4=[wx(-193.1),-193.1];

// the part is light, so its small detail stays drawn from well away
const FAR=150,TH=.16;   // TH: the cafe terrace stands a low step above the lawn (its slab is built in barnard-lawn.js)
export const drop=[/Diana Center/];
// ---- ground. The plaza in front of the lobby is level with the lawn (UL). North of it the path along Altschul's wall (PX to LX)
// ramps gently and takes five steps down at each seat wall; the lawns lie in the same planes.
const UL=F0,PX=-186.6,LX=-183.2,PZ=-206.8,SR=.7,SD=1.3;
// each run: [z north, z south, y north, y south]
const RUN=[];{let z=PZ,y=UL;for(const zn of[-212.6,-220.9,-229.7,-237.4]){RUN.push([zn,z,y-.25,y]);z=zn-SD;y-=.25+SR}}
const FOOT=RUN[3][2]-SR;
export const level=[[-190,-190,-165,-180,UL],[-185,-195,-165,-195,UL],[-185,-200,-170,-200,-1.5],[-185,-205,-170,-205,-1.6],[-185,-210,-170,-210,-2.2],[-185,-215,-170,-215,-3],[-185,-220,-170,-220,-3.2],[-185,-225,-170,-225,-4],[-185,-230,-170,-230,-4.4],[-190,-235,-170,-235,-4.95],[-190,-240,-155,-240,FOOT-.02]];
const up=(i,z)=>{const[a,b,p,q]=RUN[i];return p+(q-p)*(z-a)/(b-a)};
export const slabs=[{x0:PX,x1:-168.6,z0:PZ,z1:-195,y0:UL},
 ...RUN.flatMap(([z0,z1,y0,y1],i)=>[{x0:PX,x1:LX,z0,z1,y0,y1,ax:'z'},{x0:PX,x1:LX,z0:z0-SD,z1:z0,y0:y0-SR,y1:y0,ax:'z',steps:5},
  {x0:LX,x1:wx(z0)+1.5,z0,z1:i?RUN[i-1][0]:z1,y0,y1:i?up(i,RUN[i-1][0]):y1,ax:'z'}])];
// the surveyed lawn outlines: south edge, east edge north and south
const LAWN=[[-206.9,-172.9,-172.8],[-214.8,-174,-173.9],[-223.5,-174.4,-174.1],[-231.6,-175.2,-174.9]];
export function paint(g,{R,poly,line,Gs,Br,Gn,Cn}){
 R(Cn,PX,-239.5,-166,-195);R(Br,PX,-244,-154.6,-238.7);
 g.fillStyle=Gn;for(const[z0,z1]of RUN){poly([[wx(z0)-1.3,z0],[-168,z0],[-168,z1],[wx(z1)-1.3,z1]]);g.fill()}   // gravel strip at the foot of the wall
 RUN.forEach(([z0],i)=>{const[zs,xn,xs]=LAWN[i];poly([[-182.8,z0+.45],[xn,z0+.45],[xs,zs],[-182.8,zs]]);g.fillStyle=Gs;g.fill()});
 R(Br,PX-.4,-195,-181.6,-178);R(Gs,-181.6,-195,-168,-178);                     // brick walk and the lawn's north tip
 poly([[-168.3,-178],[-170.9,-195],[-166,-195],[-166,-178]]);g.fillStyle=Cn;g.fill();   // the cafe terrace runs on along the wall to the lobby
}
export const places=[['The Diana Center',-164,-208,36,'Weiss/Manfredi, 2010. Its skin is 1,154 panels of clear and terracotta-coloured glass; a stair of double-height rooms climbs behind the Broadway front.']];
export const stops=[['Diana Center',-181,-184,-1.2]];

// ---- materials
const GL=`const float dF0=${F0.toFixed(3)},dF1=${F[1].toFixed(3)},dF5=${F[5].toFixed(3)},dH=${H.toFixed(3)};
void dBand(float y,out float yb,out float hb,out float bi){if(y>=dF1){bi=floor((y-dF1)/dH);yb=dF1+bi*dH;hb=dH;bi+=1.;}else if(y>=dF0){yb=dF0;hb=dF1-dF0;bi=0.;}else{bi=floor((dF0-y)/dH);yb=dF0-(bi+1.)*dH;hb=dH;bi=-1.-bi;}}
// frit: lines 24 mm apart, thick at one edge of the pane and thinning to nothing (t 0..1 across); averaged out from afar
float dFrit(float x,float t,float fw){float a=clamp(1.-t*1.45,0.,1.)*.86;return mix(a,step(fract(x/.03),a),smoothstep(.016,.006,fw));}`;
// the glass skin. w: 0 Broadway, 1 south, 2 west, 3 north; f its frame; md its module; b1 = from this s on, everything above the fifth floor is blank
const skinM=(w,f,md,b1=1e4)=>pmat('dianaSkin',{params:{color:'#ffffff',roughness:.4},uniforms:{uK:{value:new THREE.Vector4(w,f.u0,f.sg,md)},uL:{value:b1}},decl:'uniform vec4 uK;uniform float uL;'+GL,body:`
 if(abs(Nw.y)>.5){gAlb=vec3(.33,.11,.05);gR=.5;}else{
 vec3 Nh=normalize(vec3(Nw.x,0.,Nw.z));vec3 Tn=vec3(-Nh.z,0.,Nh.x);float s=(dot(vWP,Tn)-uK.y)*uK.z,y=vWP.y,dM=uK.w;float yb,hb,bi;dBand(y,yb,hb,bi);float v=y-yb;
 float mi=floor(s/dM),fu=s-mi*dM;float r1=h21(vec2(mi+uK.x*37.,bi*7.3+3.)),rr=h21(vec2(bi*3.7+1.,uK.x+2.)),W=uK.x;
 float g=1.,ws=.5;                                   // is there a window in this module, and its share of the width
 if(W<.5){ws=.42+.2*smoothstep(-.6,.6,sin(s*.07+bi*2.1));}
 else if(W<1.5){g=bi>1.5?step(.5,abs(mi))*step(.5,abs(mi-2.)):step(.5,mi)*step(mi,2.5);ws=bi>2.5&&bi<3.5?.66:.38;}
 else if(W<2.5){g=bi<.5&&s<20.?step(.5,mi):step(r1,.5);ws=.3+.12*step(.6,r1/.5);}
 else{float wide=step(mi,1.5)*step(.5,bi+.0);g=max(wide,mod(bi,2.)<.5?step(.5,13.-mi):mod(mi,2.));ws=mix(.36+.16*step(.6,r1),.94,wide);}
 float blank=step(uL,s)*step(dF5,y);if(blank>.5)g=0.;
 float sp=g>.5?dM*(1.-ws):(r1>.45&&blank<.5?dM*.5:dM);float side=step(.5,rr);if(side>.5)sp=dM-sp;if(g<.5&&sp<.01)sp=dM;
 float sd=step(sp,fu),pw=mix(sp,dM-sp,sd),px=fu-sp*sd;float gl=g*(side>.5?1.-sd:sd);
 float ph=h21(vec2(mi*2.+sd+.5,bi*13.1+W)),ph2=h21(vec2(mi*2.+sd+9.5,bi*5.7+1.));
 float fw=max(fwidth(s),.002),fy=max(fwidth(y),.002);
 vec3 tc=mix(vec3(.375,.122,.058),vec3(.445,.15,.072),ph2)*(.93+.14*vn(vec2(s*.13,y*.09)));
 float sill=step(v,.82),fb=step(hb-.26,v);float j1=.82,j2=hb-.26;if(blank>.5){fb=0.;sill=0.;j1=1.3;j2=4.;v=y-dF5;}
 float t=side>.5?1.-px/pw:px/pw;float fr=dFrit(px,t,fw);
 vec3 Vd=normalize(vWP-cameraPosition);
 float strip=step(hb-.8,v)*step(v,hb-.5);float room=h21(vec2(floor(s/(dM*3.)),bi*3.+W));
 vec3 in0=mix(vec3(.055,.065,.07),vec3(.15,.17,.175),room)*(.7+.5*vn(vec2(s*.9,y*.6)))+strip*vec3(.3,.31,.3);
 vec3 gc=mix(in0,tc*.95,fr);vec3 col=mix(tc,gc,gl);float rg=mix(.33,mix(.07,.3,fr),gl);
 float fd=min(min(px,pw-px),min(v,.82-v));float hop=gl*sill*(1.-smoothstep(.055,.055+fw,fd));   // the hopper's black frame
 col=mix(col,vec3(.03,.024,.023),hop);rg=mix(rg,.4,hop);
 col=mix(col,vec3(.235,.092,.07),fb);rg=mix(rg,.42,fb);
 float lod=smoothstep(.5,.1,fw);float dj=min(px,pw-px);float jl=(1.-smoothstep(.016,.016+fw,dj))*(1.-fb);
 float dh=min(abs(v-j1),min(abs(v),abs(v-j2)));float jh=1.-smoothstep(.016,.016+fy,dh);float J=max(jl,jh);
 gAlb=mix(col,vec3(.045,.028,.024),J*lod);gR=rg;gN=normalize(Nw+Tn*(ph-.5)*.012+vec3(0.,(ph2-.5)*.01,0.));
 float lit=step(.28,room);
 gE=uNight*(gl*(1.-fb)*(1.-max(J,hop))*(lit*.85+.06)*mix(vec3(1.,.74,.42)*(.26+.42*smoothstep(0.,hb,v)),vec3(.95,.38,.12)*.24,fr)+tc*.012);}`});
// clear glazing with a room behind it worked out per pixel: floor, ceiling with strip lights, back wall, round columns, pendants.
// a = [floor y, ceiling y, room depth, seed]; u0, md: where the mullions fall; frit: 1 = orange frit lines over the left of each pane;
// red: 1 = red and orange carpet. p, q make a stair: the floor is at q[0] until p[0], q[1] between p[1] and p[2], q[2] from p[3] on
const clrM=(a,u0,md,{frit=0,red=0,p=[0,0,0,0],q=[0,0,0]}={})=>pmat('dianaClear',{params:{color:'#ffffff',roughness:.05,side:THREE.DoubleSide},uniforms:{uA:{value:new THREE.Vector4(...a)},uC:{value:new THREE.Vector4(u0,md,frit,red)},uP:{value:new THREE.Vector4(...p)},uQ:{value:new THREE.Vector3(...q)}},decl:'uniform vec4 uA,uC,uP;uniform vec3 uQ;'+GL+`
 float dProf(float u){float d=sign(uP.w-uP.x);float k1=clamp((u-uP.x)/(uP.y-uP.x),0.,1.),k2=clamp((u-uP.z)/(uP.w-uP.z),0.,1.);return uQ.x+(uQ.y-uQ.x)*k1+(uQ.z-uQ.y)*k2;}`,body:`
 if(abs(Nw.y)>.5){gAlb=vec3(.60,.60,.58);gR=.55;}else{
 vec3 Nh=normalize(vec3(Nw.x,0.,Nw.z));vec3 Tn=vec3(-Nh.z,0.,Nh.x);float u=dot(vWP,Tn),y=vWP.y,dM=uC.y;float yh=uA.y,yl=uA.x;bool st=abs(uP.w-uP.x)>.1;
 vec3 Vd=normalize(vWP-cameraPosition);float vd=max(-dot(Vd,Nh),.06);
 if(st)yl=min(dProf(u),dProf(u+dot(Vd,Tn)/vd*1.3));
 float tB=uA.z/vd,tH=Vd.y>0.?(yh-y)/max(Vd.y,1e-4):(yl-y)/min(Vd.y,-1e-4),t=max(min(tB,tH),0.);
 vec3 P=vWP+Vd*t;float pu=dot(P,Tn),pd=dot(vWP-P,Nh);vec3 ic;float rh=yh-yl;
 if(tH<tB){if(Vd.y>0.){float s1=abs(fract(pd/2.2+.5)-.5)*2.2,s2=abs(fract(pu/2.4)-.5)*2.4;float L=step(s1,.07)*step(s2,.75);ic=vec3(.62,.61,.58)+L*vec3(2.,1.8,1.4);}
  else ic=mix(vec3(.38,.36,.33)*(.86+.14*step(.5,fract(pu/1.22))),mix(vec3(.55,.05,.03),vec3(.62,.17,.03),step(.5,fract(pu*.31+pd*.45+.3*sin(pd*2.)))),uC.w)*(.65+.35*smoothstep(0.,3.,pd));}
 else{float hy=P.y-yl;float hh=h21(vec2(floor(pu/4.572),uA.w));ic=st?vec3(.70,.69,.66):hh>.75?vec3(.52,.47,.41):vec3(.70,.69,.65);
  if(!st&&rh>6.){float m=hy-rh*.5;if(m>-.32&&m<0.)ic=vec3(.82,.81,.78);else if(m>=0.&&m<1.05)ic=mix(ic,vec3(.5,.58,.58),.45);else if(m>=1.05)ic*=.78;}
  if(uC.w>.5&&hy<.95&&h21(vec2(floor(pu/.8),uA.w+2.))>.45)ic=vec3(.50,.035,.03);
  ic*=.7+.3*smoothstep(0.,2.2,hy);}
 // the stair: white stringer and pickets a little way in, and the balustrade of the floor above where the room is double height
 if(st){float ts=1.3/vd;if(ts<t+.6/vd){vec3 Ps=vWP+Vd*ts;float su=dot(Ps,Tn);float f0=dProf(su),d=Ps.y-f0;float sl=abs(dProf(su+.2)-f0);
   if(sl>.02){if(d>-.3&&d<.04)ic=vec3(.42,.41,.39);else if(d>.86&&d<.93)ic=vec3(.85);}
   float up=uQ.x+uQ.z>0.?max(uQ.x,uQ.z):0.;if(f0<up-.3){float e=Ps.y-up;if(e>-.4&&e<.02)ic=vec3(.80,.79,.76);else if(e>=.02&&e<1.05&&(fract(su/.12)<.22||e>.98))ic=mix(ic,vec3(.86),.85);}}}
 else{float tc=1.15/vd;if(tc<t){vec3 Pc=vWP+Vd*tc;float cu=abs(fract((dot(Pc,Tn)-uC.x)/(dM*4.)+.37)-.5)*abs(dM)*4.;if(cu<.24&&Pc.y>yl&&Pc.y<yh){ic=vec3(.70,.69,.66)*(.5+.5*sqrt(max(0.,1.-cu*cu/.0576)));t=tc;}}}
 {float tp=min(2.6,uA.z*.5)/vd;if(tp<t){vec3 Pp=vWP+Vd*tp;float cu=abs(fract((dot(Pp,Tn)-uC.x)/(dM*2.)+.5)-.5)*abs(dM)*2.;float py=Pp.y-(yh-1.7);if(Pp.y<yh&&Pp.y>yl){if(cu<.06&&py>0.&&py<.7)ic=vec3(2.6,2.2,1.5);else if(cu<.006&&py>=.7)ic=vec3(.12);}}}
 float fw=max(fwidth(u),.002),fy=max(fwidth(y),.002);float mf=fract((u-uC.x)/dM);dM=abs(dM);float mu=min(mf,1.-mf)*dM;
 float yb,hb,bi;dBand(y,yb,hb,bi);float v=y-yb;float dh=min(min(v,hb-v),abs(v-.82));dh=min(dh,min(abs(y-uA.x),yh-y));
 float mul=max(1.-smoothstep(.026,.026+fw,mu),1.-smoothstep(.026,.026+fy,dh))*smoothstep(.6,.15,fw);
 float fr=uC.z*dFrit(mf*dM,mf*1.35,fw)*(1.-mul);
 vec3 tc2=vec3(.42,.14,.066);
 gAlb=mix(mix(vec3(.016,.024,.026)+ic*.045,tc2,fr),vec3(.062,.05,.045),mul);gR=mix(mix(.045,.3,fr),.42,mul);
 gE=(1.-mul)*mix(ic*mix(vec3(.13,.145,.14),vec3(.36,.275,.165),uNight),tc2*uNight*.22,fr);}`});
// one finish for all painted metal and the kit's own stone settings, so that these share compiled shaders
const metal=c=>plain(c,.5,.12,'diana'),stoneC=c=>stone(3,c,{k:.6,bump:.5}),green=c=>stone(7,c,{scale:.9,k:.9,bump:1.2});
const alum=metal('#c4c5c1'),bronzeM=metal('#4b3f39'),copperT=metal('#8a4a34'),soffM=metal('#6d5a50'),bandM=metal('#83574c'),chairM=metal('#2b2d2f'),steelM=metal('#9a9c9c'),
 roofM=stoneC('#b4b4ae'),paver=stoneC('#c2beb2'),sedum=green('#6b5a3a'),turf=green('#56682f'),base=stone(5,'#4a3a36',{scale:.3,k:.5,bump:.3}),
 railG=pmat('dianaRail',{params:{color:'#bcd2cf',roughness:.05,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}}),sedA=green('#5d5f34'),sedB=green('#7d7a48');

// door glass: the same room shader with no mullions of its own
const doorG=clrM([F0,F[1],6,5],-500,1000);

const area=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
// push an outline outward by d (inward if negative)
const grow=(r,d)=>{const sg=area(r)>0?1:-1,n=r.length;return r.map((p,i)=>{const a=r[(i+n-1)%n],b=r[(i+1)%n],e1=[p[0]-a[0],p[1]-a[1]],e2=[b[0]-p[0],b[1]-p[1]],l1=Math.hypot(...e1),l2=Math.hypot(...e2),n1=[e1[1]/l1*sg,-e1[0]/l1*sg],n2=[e2[1]/l2*sg,-e2[0]/l2*sg],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+(n1[0]+n2[0])*k,p[1]+(n1[1]+n2[1])*k]})};
// a level slab over an outline [[x,z],...], h thick, its underside at y
const flat=(pts,y,h,m,o={})=>prism(pts.map(p=>[p[0],-p[1]]),h,m,0,y+h/2,0,{rx:-Math.PI/2,...o});
// one flat polygon from 3D points listed round its edge, facing the way of `out`
const face=(P,out,m,o)=>{const c=[0,1,2].map(i=>P.reduce((a,p)=>a+p[i],0)/P.length),A=new THREE.Vector3(...P[0]),n=new THREE.Vector3(...P[1]).sub(A).cross(new THREE.Vector3(...P[2]).sub(A));const Q=n.x*out[0]+n.y*out[1]+n.z*out[2]<0?P.slice().reverse():P,V=[];
 for(let i=1;i<Q.length-1;i++)for(const p of[Q[0],Q[i],Q[i+1]])V.push(p[0]-c[0],p[1]-c[1],p[2]-c[2]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.computeVertexNormals();return add(g,m,c[0],c[1],c[2],o)};
// a straight sloped strip of metal along the outer line from (a, y0) to (b, y1), h high, standing t proud of it
const strip=(a,b,y0,y1,h,m,t=.05,w=.1)=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),n=[-dz/L,dx/L],sl=Math.atan2(y1-y0,L),k=n[0]>0?-1:1;const e=box(1,1,1,m,0,0,0);e.scale.set(Math.hypot(L,y1-y0)+.02,h*Math.cos(sl),w);e.position.set((a[0]+b[0])/2+n[0]*k*(t-w/2),(y0+y1)/2+h/2,(a[1]+b[1])/2+n[1]*k*(t-w/2));e.rotation.set(0,Math.atan2(-dz,dx),sl,'YXZ')};

// a wall line a->b seen from outside (c is any point inside the building). P(s,o,y) = s metres along, o metres out. u0,sg turn s into the shader's coordinate u = u0+sg*s.
const frame=(a,b,c=[-163.6,-212])=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L;let nx=uz,nz=-ux;if(nx*((a[0]+b[0])/2-c[0])+nz*((a[1]+b[1])/2-c[1])<0){nx=-nx;nz=-nz}
 const u0=-nz*a[0]+nx*a[1],sg=-nz*ux+nx*uz;return{a,b,L,ux,uz,nx,nz,ry:Math.atan2(-dz,dx),P:(s,o=0,y=0)=>[a[0]+ux*s+nx*o,y,a[1]+uz*s+nz*o],u0,sg}};
// a thin wall on a frame from s0 to s1, y0 to y1, in material m, with rectangles cut out and filled with other materials: cuts = [[s0,s1,y0,y1,material],...]
const wall=(f,y0,y1,cuts=[],m,s0=0,s1=f.L,th=.16)=>{const pc=(a,b,ya,yb,mm)=>{if(b-a<.02||yb-ya<.02)return;const[x,,z]=f.P((a+b)/2,-th/2);box(b-a,yb-ya,th,mm,x,ya,z,{ry:f.ry})};
 const S=[s0,s1,...cuts.flatMap(c=>[c[0],c[1]])].filter(v=>v>=s0&&v<=s1).sort((p,q)=>p-q);
 for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1];if(b-a<.02)continue;const sm=(a+b)/2;let y=y0;for(const c of cuts.filter(c=>c[0]<=sm&&c[1]>=sm).sort((p,q)=>p[2]-q[2])){const ca=Math.max(c[2],y),cb=Math.min(c[3],y1);if(cb<=ca)continue;pc(a,b,y,ca,m);pc(a,b,ca,cb,c[4]);y=cb}pc(a,b,y,y1,m)}};

export default function build(){
 const gy=(f,s,o=.5)=>{const p=f.P(s,o);return terrain(p[0],p[2])};
 // bronze caps on the mullions of a glazed rectangle (verticals on the module, transoms at each floor line and sill line)
 const caps=(f,md,a,b,ya,yb)=>far(FAR,()=>{const o={ry:f.ry};for(let s=a+md;s<b-.1;s+=md){const[x,,z]=f.P(s,.035);box(.055,yb-ya,.07,bronzeM,x,ya,z,o)}const[x,,z]=f.P((a+b)/2,.03);for(const y of F)for(const q of[0,.82]){const yy=y+q;if(yy>ya+.3&&yy<yb-.3)box(b-a,.055,.06,bronzeM,x,yy-.027,z,o)}});
 // the mauve metal bands at the floor lines stand a finger proud (not across the clear rooms: gaps), and a dark coping caps each wall
 const bands=(f,s0,s1,top,lv=[0,1,2,3,4,5],gaps=[])=>far(FAR,()=>{const o={ry:f.ry};for(const i of lv)if(F[i]<top-.3){let a=s0;const put=(p,q)=>{if(q-p<.05)return;const[x,,z]=f.P((p+q)/2,.012);box(q-p,.26,.03,bandM,x,F[i]-.26,z,o)};for(const[p,q,ya,yb]of gaps)if(ya<F[i]-.3&&yb>F[i]+.3){put(a,p);a=q}put(a,s1)}const[cx,,cz]=f.P((s0+s1)/2,-.08);box(s1-s0+.04,.05,.22,bronzeM,cx,top,cz,o)});
 // one glazed door leaf on a wall frame: painted stiles and rails, a steel pull, dark glass
 const door=(f,s,y,h=2.45,w=1,m=copperT)=>{const p=(ds,o,yy)=>f.P(s+ds,o,yy),o={ry:f.ry};box(w,.1,.16,m,...p(0,.05,y+h-.1),o);box(w,.24,.16,m,...p(0,.05,y),o);for(const q of[-w/2+.06,w/2-.06])box(.12,h,.16,m,...p(q,.05,y),o);box(w-.2,h-.3,.05,doorG,...p(0,.05,y+.22),o);box(.03,.55,.06,steelM,...p(w/2-.2,.17,y+.85),o);box(w+.1,.07,.2,m,...p(0,.06,y+h),o)};
 const E=frame(SE,NE),S=frame(SW,SE),W=frame(SW,NW),N=frame(NE,NW),sU=(SW[1]-U4[1])/-W.uz,nU=(NE[0]-U1[0])/-N.ux;
 const me=E.L/39,ms=S.L/8,mw=W.L/39,mn=N.L/14,skE=skinM(0,E,me),skS=skinM(1,S,ms),skW=skinM(2,W,mw,sU),skN=skinM(3,N,mn,nU);
 // ---- Broadway front: the clear rooms by module count from the lawn end: cafe, dining room, reading room, gallery
 {const A=[[0,8,F0-.7,F[2]],[8,11,F[1],F[2]],[11,18,F[1],F[3]],[18,25,F[2],F[4]],[25,30,F[3],PT-.02]].map(([a,b,ya,yb],i)=>[a*me,b*me,ya,yb,clrM([ya,yb,7.5,11+i*7],E.u0,E.sg*me,{frit:1,red:i<4?1:0})]);
  wall(E,-7,PT,A,skE);for(const[a,b,ya,yb]of A)caps(E,me,a,b,ya,yb);bands(E,0,E.L,PT,undefined,A);
  // dark metal base following the pavement down the hill
  {const T=[];for(let s=0;s<=E.L+.01;s+=E.L/24)T.push([s,Math.max(gy(E,s),gy(E,s,.1))+.18]);const[x,,z]=E.P(0,.03);prism([[E.L,-7],[0,-7],...T],.1,base,x,0,z,{ry:E.ry})}}
 // ---- south end on the lawn: the cafe's tall glazing wraps the corner, with four copper-coloured doors onto the terrace
 {const a=3*ms,b=S.L-.02,A=[[a,b,F0,F[2],clrM([F0,F[2],9,5],S.u0,S.sg*ms,{frit:1,red:1})]];wall(S,-7,PT,A,skS);caps(S,ms,a,b,F0,F[2]);bands(S,0,S.L,PT,[1,2,3,4,5],A);
  far(FAR,()=>{for(let i=4;i<8;i++)door(S,(i+.5)*ms,F0+TH,2.45,1.15);
   const[x,y,z]=S.P(2.28*ms,.03,F0+1.45);decal((g,w,h)=>{g.fillStyle='#e9e8e4';g.fillRect(0,0,w,h);g.fillStyle='#2a2422';g.textAlign='center';g.font='600 46px Helvetica,Arial,sans-serif';g.fillText('THE DIANA CENTER',w/2,h*.45);g.font='30px Helvetica,Arial,sans-serif';g.fillText('BARNARD COLLEGE',w/2,h*.78)},512,256,.56,.28,x,y,z,0,{opaque:true})});
  const[cx,,cz]=[SE[0],0,SE[1]];box(.14,PT+7,.14,bronzeM,cx,-7,cz)}
 // ---- campus side and north end. The north end has its own door at the level of the Milbank court
 wall(W,-7,PT,[],skW,0,sU);wall(W,-7,UT,[],skW,sU,W.L);bands(W,0,sU,PT);bands(W,sU,W.L,UT);far(FAR,()=>door(W,12.3,F0+TH,2.5,1));
 wall(N,-7,PT,[],skN,0,nU);wall(N,-7,UT,[],skN,nU,N.L);bands(N,0,nU,PT);bands(N,nU,N.L,UT);
 far(FAR,()=>{const y=gy(N,2.4,.6);for(const q of[-.52,.52])door(N,2.4+q,y,2.4,1,bronzeM);const[x,,z]=N.P(N.L/2,.03);box(N.L,.5,.08,base,x,FOOT-.25,z,{ry:N.ry})});
 // sixth floor: its east wall is the glazed pavilion that opens on the roof garden
 {const c=[-167,-215],A=frame(U1,U2,c),B=frame(U2,U3,c),C=frame(U3,U4,c),g=f=>clrM([F[5],F[5]+3.6,6,31],f.u0,f.sg*1.524),K=f=>skinM(2,f,1.524,-1);
  wall(A,F[5]-.3,UT,[[1.524,1.524*25,F[5],F[5]+3.6,g(A)]],K(A));wall(B,F[5]-.3,UT,[],K(B));wall(C,F[5]-.3,UT,[],K(C));for(const q of[A,B,C])bands(q,0,q.L,UT,[]);caps(A,1.524,1.524,1.524*25,F[5],F[5]+3.6)}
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
   inst(new THREE.SphereGeometry(.34,7,5),sedA,L);inst(new THREE.ConeGeometry(.2,.5,5).translate(0,.25,0),sedB,T2);
  });  // glass guard rail round the lawn terrace, a planting strip inside the campus parapet, three round planters by the pavilion, low path lights
  far(FAR,()=>{const gl=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;box(l,2.1,.02,railG,mx,y,mz,{ry,noShadow:true});box(l,.04,.05,steelM,mx,y+2.1,mz,{ry})};
   const zs=-179.3,e=z=>ex(z)-.45;gl([wx(zs)+.9,zs],[e(zs),zs]);gl([e(zs),zs],[e(-201),-201]);
   const w=[[wx(-192.6)+.25,-192.6],[wx(-192.6)+1.25,-192.6],[wx(-179.8)+1.25,-179.8],[wx(-179.8)+.25,-179.8]];flat(w,y,.4,sedum);const T3=[];for(let i=0;i<46;i++){const z=-192.3+i*.27;T3.push([wx(z)+.5+(i%3)*.25,y+.38,z,i,1.1,1.2,1.1])}inst(new THREE.SphereGeometry(.22,7,5),sedA,T3);
   for(const x of[-166.5,-165.3,-164.2]){cyl(.4,.32,.6,base,x,y,-192.5,16);cyl(.3,.36,.35,sedA,x,y+.58,-192.5,10)}
   for(const[x,z]of[[-160.8,-198.4],[-161.4,-194],[-161.75,-189.7],[-162.2,-184.7]]){cyl(.045,.045,.5,iron,x,y,z,8);cyl(.045,.045,.08,globe,x,y+.5,z,8)}});
 }

 // ---- the three glass volumes on the campus side. Each has one straight outer line a (north) to b (south), a level roof at `top`, and a floor
 // that follows prof = [[z,y],...]: white metal edges top and bottom, brown metal soffit, glass between
 {const at=(a,b,z)=>[a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]),z];
  const vol=(a,b,prof,top,seed)=>{const f=frame(a,b),dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),n=Math.round(L/1.524),md=L/n,uz=z=>f.u0+f.sg*(z-a[1])/(b[1]-a[1])*L,out=[f.nx,0,f.nz];
   const ys=prof.map(p=>p[1]),stairP=prof.length>4,m=clrM([Math.min(...ys),top,4,seed],f.u0,f.sg*md,stairP?{p:[1,2,3,4].map(i=>uz(prof[i][0])),q:[ys[0],ys[2],ys[5]]}:{});
   for(let i=0;i<prof.length-1;i++){const[z0,y0]=prof[i],[z1,y1]=prof[i+1],p=at(a,b,z0),q=at(a,b,z1);
    face([[p[0],y0,z0],[q[0],y1,z1],[q[0],top,z1],[p[0],top,z0]],out,m);
    strip(p,q,y0-.32,y1-.32,.32,alum);
    face([[p[0],y0-.3,z0],[q[0],y1-.3,z1],[wx(z1)+.1,y1-.3,z1],[wx(z0)+.1,y0-.3,z0]],[0,-1,0],soffM);
    far(FAR,()=>{const k=Math.max(1,Math.round(Math.abs(z1-z0)/1.524));for(let j=1;j<=k;j++){const t=j/k,z=z0+(z1-z0)*t,xo=at(a,b,z)[0]+.02,xi=wx(z),y=y0+(y1-y0)*t-.33;if(xi-xo>.3)box(xi-xo,.02,.025,bronzeM,(xi+xo)/2,y,z)}})}
   strip(a,b,top,top,.3,alum);
   flat([a,b,[wx(b[1])+.1,b[1]],[wx(a[1])+.1,a[1]]],top+.02,.2,roofM);
   far(FAR,()=>{for(let i=0;i<=n;i++){const s=i*md,[x,,z]=f.P(s,.03);let yb=ys[0];for(let j=0;j<prof.length-1;j++)if(z>=prof[j][0]-.01&&z<=prof[j+1][0]+.01)yb=ys[j]+(ys[j+1]-ys[j])*Math.min(1,Math.max(0,(z-prof[j][0])/(prof[j+1][0]-prof[j][0])));box(.05,top-yb,.07,bronzeM,x,yb,z,{ry:f.ry})}});
   return m};
  // an end wall across the volume at z, from x0 to x1, facing dir (+1 south); its mullions divide it in n
  const endw=(x0,x1,z,y,top,dir,n,seed)=>{const md=(x1-x0)/n,u0=dir>0?-x0:x0;face([[x0,y,z],[x1,y,z],[x1,top,z],[x0,top,z]],[0,0,dir],clrM([y,top,6,seed],u0,md));for(const[yy,h]of[[y-.32,.32],[top,.3]])box(x1-x0+.05,h,.1,alum,(x0+x1)/2,yy,z+dir*.0);
   far(FAR,()=>{for(let i=0;i<=n;i++)box(.05,top-y,.07,bronzeM,x0+i*md,y,z+dir*.03)})};
  const mid=(i)=>(F[i]+F[i+1])/2,R=.35;
  // the gallery, fourth to fifth floor, at the north end
  const a1=[-177.8,-235.8],j=[-170.65,-203.5];
  vol(a1,j,[[-235.8,F[4]],[-223.3,F[4]],[-219.5,mid(3)],[-217.7,mid(3)],[-213.7,F[3]],[-203.5,F[3]]],F[5]+R,1);endw(a1[0],wx(a1[1])+.05,a1[1],F[4],F[5]+R,-1,2,21);
  far(FAR,()=>{const p=at(a1,j,-212.5);strip(p,j,F[4]-.12,F[4]-.12,.24,alum)});
  // dark louvres in the wall just above its roof
  far(FAR,()=>{const o={ry:W.ry},s0=(SW[1]+203.5)/-W.uz,s1=(SW[1]+235.6)/-W.uz,[x,,z]=W.P((s0+s1)/2,.02);box(s1-s0,.95,.05,iron,x,F[5]+R+.3,z,o);for(let i=0;i<7;i++){const[p,,q]=W.P((s0+s1)/2,.05);box(s1-s0,.03,.06,bronzeM,p,F[5]+R+.36+i*.13,q,{ry:W.ry})}});
  // the studio, hung round the lawn corner at the fourth floor, with the stair down to the third behind it
  const b1=[-170.65,-176.35],ex1=-163.1,top=F[4]+R;
  vol(j,b1,[[-203.5,F[2]],[-196,F[2]],[-191.8,mid(2)],[-190,mid(2)],[-185.8,F[3]],[-176.35,F[3]]],top,3);endw(j[0],wx(j[1])+.05,j[1],F[2],F[3]-.3,-1,1,22);
  far(FAR,()=>strip([b1[0],-203.5],[b1[0],-195.4],F[3]-.12,F[3]-.12,.24,alum));
  endw(b1[0],ex1,b1[1],F[3],top,1,6,5);
  {const zs=-178.62,zm=(b1[1]+zs)/2,d=b1[1]-zs;face([[ex1,F[3],b1[1]],[ex1,F[3],zs],[ex1,top,zs],[ex1,top,b1[1]]],[1,0,0],clrM([F[3],top,6,8],-zs,1.13));for(const[y,h]of[[F[3]-.32,.32],[top,.3]])box(.1,h,d,alum,ex1,y,zm);
   const L=[b1,[ex1,b1[1]],[ex1,zs],[wx(zs)+.1,zs]];flat(L,top+.02,.2,roofM);flat(L,F[3]-.3,.02,soffM);far(FAR,()=>{box(.07,top-F[3],.05,bronzeM,ex1+.03,F[3],zm);for(let i=1;i<5;i++)box(.025,.02,d,bronzeM,b1[0]+(ex1-b1[0])*i/5,F[3]-.315,zm);box(ex1-b1[0],.02,.025,bronzeM,(ex1+b1[0])/2,F[3]-.315,zs+.1)})}
  // the lobby, from the plaza up to the second floor
  const c0=[-172.6,-219.4],c1=[-172.6,-198.1],ct=F[2]+R;
  vol(c0,c1,[[-219.4,F[1]],[-213.3,F[1]],[-210.6,mid(0)],[-209.4,mid(0)],[-206.4,F[0]+.02],[-198.1,F[0]+.02]],ct,4);endw(c0[0],wx(c0[1])+.05,c0[1],F[1],ct,-1,1,23);
  endw(c1[0],wx(c1[1])+.05,c1[1],F0+.02,ct,1,2,6);
  far(FAR,()=>{strip([c0[0],-206.3],c1,F[1]-.12,F[1]-.12,.24,alum);box(3.3,.24,.1,alum,(c1[0]+wx(c1[1]))/2,F[1]-.12,c1[1]+.03);
   const f=frame(c1,[c1[0],-206.4]);for(let i=0;i<4;i++)door(f,.95+i*1.18,F0+.02,2.5,1.1,alum)});
  addSolid([[c0[0]-.05,c1[1]+.05],[wx(c1[1])+.2,c1[1]+.05],[wx(-210)+.2,-210],[c0[0]-.05,-210]],-5,ct)}

 // ---- the stepped lawns: a concrete seat wall on the low (north) edge of each, kerbs along the path, one bollard light on each lawn
 for(const[z0,z1,y0,y1]of RUN){const xe=wx(z0)-.02,len=Math.hypot(z1-z0,y1-y0);box(xe-LX,1.6,.45,concrete,(LX+xe)/2,y0+.12-1.6,z0+.22);solid(LX,xe,z0,z0+.45,y0-2,y0+.12);
  box(.35,.05,len,concrete,-183,(y0+y1)/2-.02,(z0+z1)/2,{rx:-Math.atan2(y1-y0,z1-z0)});
  for(const x of[LX-.1])prism([[0,-1],[0,0],[SD,-SR],[SD,-SR-1]],.2,concrete,x,y0+.12,z0,{ry:Math.PI/2})}
 for(let i=0;i<4;i++){const x=-182.3,z=RUN[i][0]+1.4,y=groundAt(x,z).h;cyl(.075,.075,.95,iron,x,y,z,10);cyl(.066,.066,.2,globe,x,y+.95,z,10);cyl(.08,.08,.04,iron,x,y+1.15,z,10);solid(x-.1,x+.1,z-.1,z+.1,y-1,y+1.2)}
 // slim light columns: the row along the lawn's west edge goes on north (placed from their shadows)
 for(const[x,z]of[[-181.4,-181],[-181.4,-195.6]]){const y=groundAt(x,z).h;cyl(.055,.07,3.3,iron,x,y,z,10);cyl(.062,.062,.5,globe,x,y+3.3,z,10);cyl(.07,.07,.04,iron,x,y+3.8,z,10);solid(x-.1,x+.1,z-.1,z+.1,y-1,y+3.8)}
 // the cafe terrace along the west wall: bistro tables and folding chairs
 far(FAR,()=>{const chair=(x,z,ry)=>{const p=M4(x,z,ry),y=F0+TH;for(const[a,b]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])box(.022,b<0?.84:.45,.022,chairM,...p(a,y,b),{ry});for(let i=0;i<4;i++)box(.4,.018,.075,chairM,...p(0,y+.44,-.15+i*.1),{ry});for(const h of[.62,.74])box(.4,.07,.016,chairM,...p(0,y+h,-.19),{ry})};
  for(const[x,z,r]of[[-168,-180.9,.3],[-168.4,-183.9,1.2],[-168.9,-187.1,-.4]]){cyl(.36,.36,.025,steelM,x,F0+TH+.71,z,20);cyl(.025,.025,.7,steelM,x,F0+TH+.01,z,8);cyl(.22,.24,.02,steelM,x,F0+TH,z,12);
   for(const a of[r,r+2.1,r+4.2])chair(x+Math.sin(a)*.62,z+Math.cos(a)*.62,a+Math.PI)}});
}
