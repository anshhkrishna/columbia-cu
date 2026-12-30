import {canopyMotion,lawnColor} from './vegetation.js';
// Materials: brick, stone, glass windows and so on, plus values shared by all shaders
// (time of day, snow, sun direction) in U.
import * as THREE from 'three';
export const U={uNight:{value:0},uSnow:{value:0},tD:{value:null},tN:{value:null},uMean:{value:[]},uTime:{value:0},uBare:{value:0},uSun:{value:new THREE.Vector3(0,1,0)}};
const L=['red_brick','limestone','tan','concrete','paver','granite','asphalt','grass'];export const LAYER=Object.fromEntries(L.map((n,i)=>[n,i]));
export async function loadArrays(aniso,onp,lite=false){const S=lite?512:1024,n=8,mk=()=>new Uint8Array(S*S*4*n),D=mk(),N=mk();U.uMean.value=(await(await fetch('a/means.json')).json()).map(m=>new THREE.Vector3(...m));
 const ld=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});let k=0;
 await Promise.all(Array.from({length:n},(_,i)=>i).flatMap(i=>[['d',D],['n',N]].map(async([p,A])=>{const im=await ld(`a/${lite?"lite/":""}${p}${i}.webp`);g.drawImage(im,0,0,S,S);A.set(g.getImageData(0,0,S,S).data,i*S*S*4);onp?.(++k/16)})));
 const T=(A,srgb)=>{const t=new THREE.DataArrayTexture(A,S,S,n);t.format=THREE.RGBAFormat;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=aniso;t.needsUpdate=true;return t};U.tD.value=T(D,1);U.tN.value=T(N,0)}
const COMMON=`${lawnColor}
uniform highp sampler2DArray tD,tN;uniform vec3 uMean[8];uniform float uNight,uSnow,uBare;uniform vec3 uSun;varying vec3 vWP;varying vec3 vWNm;
vec3 gAlb,gN;float gR;vec3 gE=vec3(0.);
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 alb(int l,vec2 uv,float k){vec3 c=texture(tD,vec3(uv,float(l))).rgb;return mix(vec3(1.),c/uMean[l],k);}
vec4 nrm(int l,vec2 uv,float k){vec3 t=texture(tN,vec3(uv,float(l))).rgb;vec2 q=(t.xy*2.-1.)*k;return vec4(q,sqrt(max(.05,1.-dot(q,q))),t.z);}
`;
// build a Standard material whose albedo / world normal / roughness come from `body`
export function pmat(key,{params={},vDecl='',vMain='',deform='',decl='',body='',emis='',uniforms={}}={}){const m=new THREE.MeshStandardMaterial({roughness:.9,metalness:0,...params});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,uniforms);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vWNm;uniform float uTime;'+vDecl)
   .replace('#include <begin_vertex>', '#include <begin_vertex>\n'+deform)
   .replace('#include <project_vertex>',`#include <project_vertex>
   {vec4 wq=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
   #endif
   vWP=(modelMatrix*wq).xyz;// Three already corrected transformedNormal for non-uniform instance and model scales.
   vWNm=normalize(transformedNormal * mat3(viewMatrix));}`+vMain);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+COMMON+decl)
   .replace('#include <color_fragment>','#include <color_fragment>\n{vec3 Nw=normalize(vWNm);if(!gl_FrontFacing)Nw=-Nw;gN=Nw;gAlb=diffuseColor.rgb;gR=roughness;'+body+'float sn=uSnow*smoothstep(.5,.8,gN.y)*smoothstep(.1,.5,uSnow*1.2+vn(vWP.xz*1.7)*.4-.2);gAlb=mix(gAlb,vec3(.82,.85,.9),sn);gR=mix(gR,.85,sn);diffuseColor.rgb=gAlb;}')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;')
   .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=gE;'+emis)};
 m.customProgramCacheKey=()=>key;return m}
// box-mapped scanned stone for hand-built parts
export const stone=(layer,tint,{scale=.35,k=.8,bump=.7,rough=.9,flood=0,metal=0,kind=''}={})=>{const c=new THREE.Color(tint);return pmat('st'+[layer,scale,k,bump,rough,flood,kind].join(),{params:{color:c,metalness:metal},body:`
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 uv*=${scale.toFixed(3)};gAlb*=alb(${layer},uv,${k.toFixed(2)});vec4 n=nrm(${layer},uv,${bump.toFixed(2)});gN=normalize(Nw*n.z+T*n.x+B*n.y);gR=mix(.6,1.,n.w)*${rough.toFixed(2)};
 float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;gAlb*=.82+.3*st;${kind==='bronze'?'gAlb=mix(gAlb*.8,vec3(.10,.17,.135),smoothstep(.3,.8,vn(vWP.xy*3.+vWP.z*2.))*.75);gR=.55;':''}`,emis:flood?`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*${flood.toFixed(3)};`:''})};
export const plain=(tint,rough=.8,metal=0,key='')=>pmat('pl'+rough+metal+key,{params:{color:tint,roughness:rough,metalness:metal}});
export const ground=(mask,key)=>pmat(key,{uniforms:{tM:{value:mask}},vDecl:'varying vec2 vU;',vMain:'vU=uv;',decl:'uniform sampler2D tM;varying vec2 vU;',body:`
 vec3 m=texture2D(tM,vU).rgb;float white=min(m.r,min(m.g,m.b));
 // up close the mask is stretched over many pixels; cutting it at the halfway point keeps lawn and path edges sharp
 {vec2 ts=vec2(textureSize(tM,0));float tp=max(fwidth(vU.x)*ts.x,fwidth(vU.y)*ts.y);vec3 c=(m-white)/max(1.-white,.001);float a=clamp(tp*.75,.03,.5);c=mix(smoothstep(.5-a,.5+a,c),c,smoothstep(.35,.9,tp));m=c*(1.-white)+white;}
 float asp=max(0.,min(m.r,m.g)-white);float gr=max(0.,m.r-asp-white),pv=max(0.,m.g-asp-white),gn=max(0.,m.b-white);
 // Low Plaza's brick and granite rings, drawn exactly instead of read from the mask (same numbers as paint() in ground.js)
 {vec2 l=vWP.xz-vec2(-12.2,-36.);vec2 ci=floor(l/vec2(8.95,9.2));if(ci.x>-.5&&ci.x<4.5&&ci.y>-.5&&ci.y<1.5&&gr+asp+white<.05){vec2 q=l-ci*vec2(8.95,9.2);float d=min(min(q.x,8.2-q.x),min(q.y,8.4-q.y));float aw=max(fwidth(l.x)+fwidth(l.y),.004)*.7;float b=smoothstep(-aw,aw,d)-smoothstep(-aw,aw,d-1.)+smoothstep(-aw,aw,d-1.7)-smoothstep(-aw,aw,d-2.5)+smoothstep(-aw,aw,d-3.1);pv=b;gn=1.-b;}}
 float ct=max(0.,1.-white-asp-gr-pv-gn);
 vec2 p=vWP.xz;float big=vn(p*.07),mid=vn(p*.45),fine=vn(p*2.1);
 vec4 n5=nrm(5,p*.28,.6),n6=nrm(6,p*.45,.8),n4=nrm(4,p*.55,.8),n7=nrm(7,p*.5,1.),n3=nrm(5,p*.33,.5);
 vec2 jq=abs(fract(p/1.52)-.5)*1.52;float jw=max(fwidth(p.x),.008);float joint=smoothstep(.76-.02-jw,.76-.005,max(jq.x,jq.y))*smoothstep(.25,.03,jw);
 vec3 cG=turf(big,mid)*mix(alb(7,p*.5,.75),alb(7,p*.13+.3,.6),.35);
 vec3 cP=vec3(.185,.078,.062)*alb(4,p*.55,.9)*(.75+.35*mid+.15*fine)*(1.-.25*smoothstep(.6,.95,big));
 vec3 cN=vec3(.40,.365,.32)*alb(5,p*.28,.75)*(.8+.25*mid+.1*big);
 {float inC=step(-118.,p.x)*step(p.x,135.);float band=max(step(2.6,p.y)*step(p.y,10.),max(step(-4.2,p.y)*step(p.y,21.2)*step(.5,gn),step(24.,p.y)*step(p.y,97.)));float hx=inC*band*step(abs(p.x-9.5),200.);if(hx*gn>.02){vec2 r=vec2(1.,1.732),u=p/.32;vec2 a=mod(u,r)-.5*r,b=mod(u-.5*r,r)-.5*r;vec2 gv=dot(a,a)<dot(b,b)?a:b;vec2 id=u-gv;vec2 ag=abs(gv);float ed=.5-max(dot(ag,normalize(vec2(1.,1.732))),ag.x);float fw2=fwidth(u.x);float jt=smoothstep(.06+fw2,.02,ed)*smoothstep(.6,.2,fw2);cN=mix(cN,vec3(.115,.118,.122)*(.75+.5*h21(floor(id*2.+.5)))*(.8+.35*mid)*(1.-.45*jt),hx);}}
 vec3 cA=vec3(.062,.063,.066)*alb(6,p*.45,.8)*(.8+.5*big*mid+.2*fine);
 vec3 cC=vec3(.33,.315,.29)*alb(3,p*.2,.5)*(.8+.22*mid+.1*big)*(1.-.35*joint)*(1.-.1*smoothstep(.6,.9,vn(p*3.3)));
 {float pz=step(-86.,p.x)*step(p.x,-27.5)*step(-277.,p.y)*step(p.y,-222.);cC=mix(cC,cC*vec3(.62,.55,.48),pz);} // Pupin Plaza's pavers are a brown-grey
 gAlb=(cG*gr+cP*pv+cN*gn+cA*asp+cC*ct+vec3(.6)*white*(.75+.25*fine));float ws=gr+pv+gn+asp+ct+white;gAlb/=max(ws,.3);
 vec2 nn=n7.xy*gr+n4.xy*pv+n5.xy*gn+n6.xy*asp+n3.xy*ct*.5;float w2=smoothstep(.6,.95,abs(Nw.y));nn*=w2;gN=normalize(Nw+vec3(nn.x,0.,nn.y)*.9);gR=.95*gr+(.72+.2*n4.w)*pv+(.62+.25*n5.w)*gn+(.75+.2*n6.w)*asp+.88*ct+.8*white;gR=clamp(gR,.4,1.);
 if(abs(Nw.y)<.5)gAlb=vec3(.4,.365,.32)*(.8+.2*mid);`});
// walls with true parallax reveals, sash bars, blinds and lit interiors
export const facade=()=>pmat('facade',{params:{vertexColors:true},vDecl:'attribute vec4 aW,aF;attribute vec3 aK;attribute vec3 aT;varying vec4 vW,vF;varying vec3 vK;varying vec3 vT;',vMain:'vF=aF;vW=aW;vK=aK;vT=aT;',
 decl:`varying vec4 vW,vF;varying vec3 vK;varying vec3 vT;float archIn(vec2 p,vec2 h,float ar){float r=length(vec2(p.x,max(0.,p.y-(h.y-h.x))));return ar>.5?max(abs(p.x)-h.x,max(-h.y-p.y,(p.y>h.y-h.x?r-h.x:-1.))):max(abs(p.x)-h.x,abs(p.y)-h.y);}float bxs(vec2 p,vec2 h,vec2 fw){vec2 d=smoothstep(h+fw,h-fw,abs(p));return d.x*d.y;}`,
 body:`float kd=vK.x;vec2 w=vW.xy;vec3 T=normalize(vT),B=normalize(cross(Nw,T));if(B.y<0.)B=-B;
 float big=vn(w*.08+vK.y),str=vn(vec2(w.x*1.3+vK.y,w.y*.07));
 if(kd<-.5){ // roofs
  if(kd<-1.5){float sx=abs(fract(w.x/.62)-.5)*.62;float fx=fwidth(w.x);float sm=smoothstep(.05+fx,.01,abs(sx-.0));float lod=smoothstep(.4,.1,fx);float pat=vn(w*vec2(.9,.25)+vK.y);gAlb=(gAlb.r+gAlb.g+gAlb.b>2.5?mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat):gAlb*mix(.82,1.15,pat))*(.8+.3*vn(w*.2));gAlb*=1.-.35*sm*lod;gN=normalize(Nw+T*(fract(w.x/.62)-.5>0.?1.:-1.)*sm*.5*lod);gR=.62;}
  else{gAlb*=alb(3,w*.2,.55)*(.88+.2*big)*(1.-.14*smoothstep(.3,.9,vn(w*.5)));gR=.95;}
 }else{
 vec2 bay=kd<.5?vec2(2.9,3.2):kd<1.5?vec2(3.7,4.25):kd<2.5?vec2(1.6,3.8):kd<3.5?vec2(4.6,6.2):vec2(3.1,3.9);
 vec2 hw=kd<.5?vec2(.55,.86):kd<1.5?vec2(.66,1.22):kd<2.5?vec2(.72,1.5):kd<3.5?vec2(.8,2.1):vec2(.75,1.1);
 if(vF.x>.1){bay=vF.yx;hw=vec2(bay.x*.21,vF.x*.30);if(kd>1.5&&kd<2.5)hw=vec2(bay.x*.44,vF.x*.40);if(kd>2.5&&kd<3.5)hw=vec2(min(.85,bay.x*.2),vF.x*.33);}
 float n=max(1.,floor(vW.z/bay.x));float bw=vW.z/n;float v0=kd>.5&&kd<1.5?.75:kd>2.5?.9:.2;vec2 pp=vec2(w.x/bw,(w.y-v0)/bay.y);vec2 id=floor(pp);vec2 q=(fract(pp)-.5)*vec2(bw,bay.y);
 float fl=mod(vF.w,2.),aro=floor(vF.w/2.)-1.;float ar=step(abs(id.y-aro),.1);if(ar>.5)hw=vec2(min(bay.x*.27,hw.x*1.35),vF.x*.42);if(fl>.5&&id.y<.5)hw=vec2(0.);vec2 fw=max(fwidth(w),vec2(.004));float px=max(fw.x/hw.x,fw.y/hw.y);float lod=smoothstep(.9,.35,px);
 float ok=step(bay.x*.62,vW.z)*step(0.,id.y)*step((id.y+1.)*bay.y+v0,vW.w-.5);if(kd<.5){float nn=h21(vec2(vK.y,7.));hw.x*=.8+.5*nn;}
 int ly=kd<.5?(vK.z<.5?0:2):kd<1.5?0:kd<2.5?3:1;float sc=kd<.5||kd>0.5&&kd<1.5?.42:kd<2.5?.2:.28;
 vec3 base=gAlb*alb(ly,w*sc,kd<1.5?.75:.7);vec4 nt=nrm(ly,w*sc,.75);float rgh=mix(.7,1.,nt.w);
 vec3 lime=vec3(.50,.455,.375)*alb(1,w*.28,.6);vec4 nl=nrm(1,w*.28,.8);float isL=0.;
 if(kd>.5&&kd<1.5){float bs=vF.z>0.?vF.z:5.;isL=step(w.y,bs);isL=max(isL,step(vW.w-1.5,w.y));float band=step(abs(w.y-bs-.2),.28);isL=max(isL,band);vec2 sr=abs(q)-hw;float surr=step(archIn(q,hw+vec2(.26,.3),ar),0.)*ok*step(.01,hw.x);isL=max(isL,surr);
   float key=step(abs(q.x),.24+.1*(q.y-hw.y))*step(hw.y,q.y)*step(q.y,hw.y+.62)*ok;isL=max(isL,key);
   if(w.y<bs){float jy=abs(fract(w.y/.62)-.5)*.62,jx=abs(fract(w.x/1.24+floor(w.y/.62)*.5)-.5)*1.24;float g1=smoothstep(.285-fw.y,.30,jy);float g2=smoothstep(.595-fw.x,.61,jx);lime*=1.-.5*max(g1,g2)*lod;}
   float qu=min(w.x,vW.z-w.x);float quo=step(qu,mix(.45,.8,step(.5,fract(w.y/1.3))))*step(6.,vW.z);isL=max(isL,quo);}
 if(kd<.5){float sill=step(abs(q.x),hw.x+.12)*step(abs(q.y+hw.y+.09),.09)*ok;float lin=step(abs(q.x),hw.x+.1)*step(abs(q.y-hw.y-.13),.13)*ok;isL=max(isL,max(sill,lin)*.85);isL=max(isL,step(w.y,vK.y>45.?4.:.9)*.9);isL=max(isL,step(vW.w-.55,w.y));}
 base=mix(base,lime,isL);nt=mix(nt,nl,isL);
 gAlb=base*(.72+.22*big+.28*str);gAlb*=mix(.62,1.,smoothstep(0.,1.6,w.y));gN=normalize(Nw*nt.z+T*nt.x+B*nt.y);gR=rgh*.95;
 gAlb*=1.-.35*ok*step(abs(q.x),hw.x+.1)*smoothstep(-hw.y-1.6,-hw.y,q.y)*step(q.y,-hw.y)*.6;
 // ivy: climbs the brick halls from the ground, thicker on some buildings than others, and turns red in patches in autumn
 if(kd>.5&&kd<1.5){float am=smoothstep(.25,.8,h21(vec2(vK.y,3.)));float f=vn(w*.2+vK.y)*.55+vn(w*.8+vK.y*2.)*.3+vn(w*2.9)*.15;float hg=vW.w*(.18+.42*am);float lf=vn(w*7.)*.5+vn(w*19.)*.5;float iv=am*smoothstep(0.,.025,f+(lf-.5)*.2-.4-.42*w.y/hg);iv*=mix(.8,smoothstep(.2,.27,lf+.14),lod);
  vec3 ic=mix(mix(vec3(.03,.06,.022),vec3(.085,.14,.045),lf),mix(vec3(.16,.03,.025),vec3(.3,.085,.035),lf),smoothstep(.6,.64,vn(w*.3+vK.y*5.)+(lf-.5)*.3));ic*=.6+.8*vn(w*36.)*lod+.4*(1.-lod);if(uBare>.5){ic=vec3(.11,.085,.065);iv*=.5*step(.5,lf);}
  gAlb=mix(gAlb,ic,iv);gR=mix(gR,.7,iv);gN=normalize(gN+(T*(vn(w*17.)-.5)+B*(vn(w*17.+9.)-.5))*.8*iv*lod);}
 float sdw=archIn(q,hw,ar);float win=smoothstep(fw.x,-fw.x,sdw)*ok*step(.01,hw.x);
 float cover=ok*4.*hw.x*hw.y/(bw*bay.y);
 vec3 Vd=normalize(vWP-cameraPosition);vec3 vt=vec3(dot(Vd,T),dot(Vd,B),dot(Vd,Nw));float dz=max(-vt.z,.06);
 float shop=0.;if(fl>.5&&w.y>0.&&w.y<vF.x&&vW.z>3.){float sb=vW.z/max(1.,floor(vW.z/5.2));float si=floor(w.x/sb);vec2 sq=vec2(fract(w.x/sb)*sb-sb*.5,w.y);float hs=h21(vec2(si,vK.y));float sh=vF.x;vec3 sc3=.5+.5*cos(6.28*(hs+vec3(0.,.33,.67)));sc3=mix(vec3(.05),sc3*.35,step(.35,hs));float sgn=step(sh*.76,sq.y)*step(sq.y,sh*.95)*step(abs(sq.x),sb*.46);float gls=step(.45,sq.y)*step(sq.y,sh*.73)*step(abs(sq.x),sb*.45);float mu=max(step(abs(abs(sq.x)-sb*.15),.04),step(abs(sq.y-sh*.58),.03));float door=step(abs(sq.x-sb*.28),.55)*step(sq.y,sh*.6);gls=max(gls,door*step(.1,sq.y));float let=step(.5,fract(sq.x*2.6+hs*9.))*step(.3,h21(vec2(floor(sq.x*2.6+hs*9.),hs)))*step(abs(sq.y-sh*.855),sh*.05)*step(abs(sq.x),sb*.32);gAlb=mix(gAlb,sc3,sgn);gAlb=mix(gAlb,vec3(.75),let*sgn*lod);vec3 inn=mix(vec3(.07,.06,.05),vec3(.22,.17,.12),vn(sq*vec2(1.6,2.3)+hs*7.));gAlb=mix(gAlb,mix(inn,vec3(.05),mu),gls);gR=mix(gR,.07,gls*(1.-mu));gE+=vec3(1.,.8,.55)*gls*(1.-mu)*(.04+uNight*.9)*(.4+.8*vn(sq*1.3+hs*5.))+sc3*sgn*uNight*1.2;shop=1.;}
 vec3 cw=gAlb;vec3 nw=gN;float rw=gR;vec3 ew=vec3(0.);
 float dep=kd>1.5&&kd<2.5?.12:.26;vec2 q2=q+vt.xy/dz*dep;
 bool rev=archIn(q2,hw,ar)>0.;
 float r1=h21(id+vK.y),r2=h21(id*1.7+vK.y+3.);
 if(rev){vec3 rn=abs(q2.x)-hw.x>abs(q2.y)-hw.y?-T*sign(q2.x):-B*sign(q2.y);cw=mix(base,lime,.5)*.62;nw=dot(Nw,uSun)<.05?Nw:rn;rw=.9;}
 else{vec2 e=hw-abs(q2);float fr=.07;if(ar>.5)e=vec2(-archIn(q2,hw,ar),1.);float mk=kd>1.5&&kd<2.5?0.:1.;float bar=max(step(e.x,fr),step(e.y,fr));bar=max(bar,step(abs(q2.y),.05));
  vec2 g=kd<.5?vec2(1.,1.):vec2(3.,3.);vec2 gq=fract((q2/hw*.5+.5)*vec2(g.x,g.y*2.))-.5;vec2 gs=2.*hw/vec2(g.x,g.y*2.);float mun=mk*max(step((.5-abs(gq.x))*gs.x,.018),step((.5-abs(gq.y))*gs.y,.018))*step(.1,px<.06?1.:0.);if(kd<.5)mun*=0.;bar=max(bar,mun);
  if(bar>.5){cw=kd>1.5&&kd<2.5?vec3(.10,.105,.11):(h21(vec2(vK.y,2.))>.45?vec3(.42,.41,.37):vec3(.05,.07,.06));rw=.5;nw=Nw;}
  else{float rd=2.6;vec2 q3=q2+vt.xy/dz*rd;vec3 room=mix(vec3(.05,.045,.04),vec3(.13,.11,.09),r1)*(1.-.5*smoothstep(0.,3.,length(q3)*.5));float bl=hw.y*(1.-2.*r2*step(.35,r1));float blind=step(bl,q2.y)*step(.35,r1);room=mix(room,vec3(.33,.31,.27)*(.85+.15*sin(q2.y*90.)*lod),blind*.85);
   cw=room*.8;rw=.04;nw=normalize(Nw+T*(r1-.5)*.025+B*(r2-.5)*.025);float lit=step(kd<.5?.55:.5,h21(id*2.3+vK.y+1.));vec3 lc=mix(vec3(1.,.66,.32),vec3(1.,.86,.66),r2);ew=lc*lit*uNight*(.5+.9*blind+.5*r1)*1.1;}}
 vec3 avgc=mix(gAlb,vec3(.055,.06,.065),cover*.8);
 gAlb=mix(mix(gAlb,vec3(.055,.06,.065),cover*.75),mix(gAlb,cw,win),lod);gN=normalize(mix(gN,nw,win*lod));gR=mix(mix(gR,.35,cover*.5),mix(gR,rw,win),lod);if(shop<.5)gE=mix(vec3(1.,.72,.4)*cover*.22*uNight,ew*win,lod);
 }`});
export const leafMat=(map,key)=>pmat('leaf'+key,{
 params:{map,alphaTest:.42,side:THREE.DoubleSide,roughness:.8},
 vDecl:'varying vec3 vIC; varying float vCrown;',
 deform:canopyMotion(key==='hedge'),
 vMain:`
   vIC=instanceColor;
   vCrown=${key==='hedge'?'0.55':'smoothstep(.22,1.,position.y)'};
 `,
 decl:'varying vec3 vIC; varying float vCrown;',
 body:`
   float lm=dot(texture2D(map,vMapUv).rgb,vec3(.35,.5,.15));
   float patchLight=vn(vWP.xy*.9+vWP.z);
   vec3 tint=mix(vec3(.73,.81,.76),vec3(1.24,1.14,.85),vCrown);
   gAlb=vIC*tint*(.42+lm*2.)*(.82+.36*patchLight);
   gN=normalize(vWNm);
   gR=.8;
 `,
 emis:`{
   float facingSun=max(0.,dot(normalize(vWP-cameraPosition),uSun));
   float transmitted=pow(facingSun,4.)*(.25+.75*vCrown);
   totalEmissiveRadiance+=diffuseColor.rgb*(.065+vec3(.55,.46,.22)*transmitted)
     *(1.-uNight)*(1.-uSnow);
 }`
});
