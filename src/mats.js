import {canopyMotion,lawnColor} from './vegetation.js';
// Materials: brick, stone, glass windows and so on, plus values shared by all shaders
// (time of day, snow, sun direction) in U.
import * as THREE from 'three';
export const U={uNight:{value:0},uSnow:{value:0},tD:{value:null},tN:{value:null},uMean:{value:[]},uTime:{value:0},uBare:{value:0},uSun:{value:new THREE.Vector3(0,1,0)}};
// halfs(F): a Float32Array as half floats, the same bits THREE.DataUtils.toHalfFloat gives, a whole array at a time (several times quicker)
const HB=new Uint32Array(512),HS=new Uint32Array(512);for(let i=0;i<256;i++){const e=i-127,[b,s]=e<-27?[0,24]:e<-14?[0x0400>>(-e-14),-e-1]:e<=15?[(e+15)<<10,13]:e<128?[0x7c00,24]:[0x7c00,13];HB[i]=b;HB[i|256]=b|0x8000;HS[i]=HS[i|256]=s}
export function halfs(F){const U=new Uint32Array(F.buffer,F.byteOffset,F.length),H=new Uint16Array(F.length);for(let i=0;i<U.length;i++){const f=U[i],e=f>>>23&511;H[i]=(e&255)<143?HB[e]+((f&0x7fffff)>>HS[e]):THREE.DataUtils.toHalfFloat(F[i])}return H}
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

 // campus brick: narrow bricks on edge in a 45-degree herringbone, the same bond as College Walk's (college-walk-paving.js); it melts into the plain colour before it can shimmer
 vec2 bn=vec2(0.);float bl=0.;{float w=max(fwidth(p.x),fwidth(p.y))/.06;bl=smoothstep(1.1,.3,w)*step(.02,pv);if(bl>0.){vec2 q=vec2(p.x+p.y,p.y-p.x)*.70711/.06,c=floor(q),f=fract(q);float d=mod(c.x-c.y,8.);vec2 id,l,s;
  if(d<3.5){id=vec2(c.x-d,c.y);l=vec2(d+f.x,f.y);s=vec2(4.,1.);}else{float e=7.-d;id=vec2(c.x,c.y-e)+.37;l=vec2(f.x,e+f.y);s=vec2(1.,4.);}id=mod(id,512.);
  vec2 k=min(l,s-l);float ed=min(k.x,k.y),jt=1.-smoothstep(.04,.13+w*.8,ed),h=h21(id),h2=h21(id+7.7);vec3 b=cP*(.74+.52*h);b=mix(b,b*vec3(.78,.82,.95),step(.72,h2));b=mix(b,b*vec3(1.12,1.35,1.3),step(.86,h));
  cP=mix(cP,mix(b,vec3(.05,.042,.036),jt*.85),bl);vec2 e2=k.x<k.y?vec2(l.x<s.x*.5?-1.:1.,0.):vec2(0.,l.y<s.y*.5?-1.:1.);vec2 t=e2*(1.-smoothstep(.05,.24,ed))*.45+(vec2(h,h2)-.5)*.16;bn=vec2(t.x-t.y,t.x+t.y)*.70711*bl;}}
 vec3 cN=vec3(.40,.365,.32)*alb(5,p*.28,.75)*(.8+.25*mid+.1*big);
 {float inC=step(-118.,p.x)*step(p.x,135.);float band=max(step(2.6,p.y)*step(p.y,10.),max(step(-4.2,p.y)*step(p.y,21.2)*step(.5,gn),step(24.,p.y)*step(p.y,97.)));float hx=inC*band*step(abs(p.x-9.5),200.);if(hx*gn>.02){vec2 r=vec2(1.,1.732),u=p/.32;vec2 a=mod(u,r)-.5*r,b=mod(u-.5*r,r)-.5*r;vec2 gv=dot(a,a)<dot(b,b)?a:b;vec2 id=u-gv;vec2 ag=abs(gv);float ed=.5-max(dot(ag,normalize(vec2(1.,1.732))),ag.x);float fw2=fwidth(u.x);float jt=smoothstep(.06+fw2,.02,ed)*smoothstep(.6,.2,fw2);cN=mix(cN,vec3(.115,.118,.122)*(.75+.5*h21(floor(id*2.+.5)))*(.8+.35*mid)*(1.-.45*jt),hx);}}
 vec3 cA=vec3(.062,.063,.066)*alb(6,p*.45,.8)*(.8+.5*big*mid+.2*fine);
 vec3 cC=vec3(.33,.315,.29)*alb(3,p*.2,.5)*(.8+.22*mid+.1*big)*(1.-.35*joint)*(1.-.1*smoothstep(.6,.9,vn(p*3.3)));
 {float pz=step(-86.,p.x)*step(p.x,-27.5)*step(-277.,p.y)*step(p.y,-222.);cC=mix(cC,cC*vec3(.62,.55,.48),pz);} // Pupin Plaza's pavers are a brown-grey
 gAlb=(cG*gr+cP*pv+cN*gn+cA*asp+cC*ct+vec3(.6)*white*(.75+.25*fine));float ws=gr+pv+gn+asp+ct+white;gAlb/=max(ws,.3);
 vec2 nn=n7.xy*gr+(n4.xy*(1.-.6*bl)+bn)*pv+n5.xy*gn+n6.xy*asp+n3.xy*ct*.5;float w2=smoothstep(.6,.95,abs(Nw.y));nn*=w2;gN=normalize(Nw+vec3(nn.x,0.,nn.y)*.9);gR=.95*gr+(.72+.2*n4.w)*pv+(.62+.25*n5.w)*gn+(.75+.2*n6.w)*asp+.88*ct+.8*white;gR=clamp(gR,.4,1.);
 if(abs(Nw.y)<.5)gAlb=vec3(.4,.365,.32)*(.8+.2*mid);`});
// walls with true parallax reveals, sash bars, blinds and lit interiors
export const facade=()=>pmat('facade',{params:{vertexColors:true},vDecl:'attribute vec4 aW,aF;attribute vec3 aK;attribute vec3 aT;varying vec4 vW,vF;varying vec3 vK;varying vec3 vT;',vMain:'vF=aF;vW=aW;vK=aK;vT=aT;',
 decl:`varying vec4 vW,vF;int bits(int v,int d,int n){return (v/d)%n;}varying vec3 vK;varying vec3 vT;float archIn(vec2 p,vec2 h,float ar){float r=length(vec2(p.x,max(0.,p.y-(h.y-h.x))));return ar>.5?max(abs(p.x)-h.x,max(-h.y-p.y,(p.y>h.y-h.x?r-h.x:-1.))):max(abs(p.x)-h.x,abs(p.y)-h.y);}float bxs(vec2 p,vec2 h,vec2 fw){vec2 d=smoothstep(h+fw,h-fw,abs(p));return d.x*d.y;}`,
 body:`float kd=vK.x;vec2 w=vW.xy;vec3 T=normalize(vT),B=normalize(cross(Nw,T));if(B.y<0.)B=-B;
 float big=vn(w*.08+vK.y),str=vn(vec2(w.x*1.3+vK.y,w.y*.07));
 if(kd<-.5){ // roofs
  if(kd<-1.5){float sx=abs(fract(w.x/.62)-.5)*.62;float fx=fwidth(w.x);float sm=smoothstep(.05+fx,.01,abs(sx-.0));float lod=smoothstep(.4,.1,fx);float pat=vn(w*vec2(.9,.25)+vK.y);gAlb=(gAlb.r+gAlb.g+gAlb.b>2.5?mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat):gAlb*mix(.82,1.15,pat))*(.8+.3*vn(w*.2));gAlb*=1.-.35*sm*lod;gN=normalize(Nw+T*(fract(w.x/.62)-.5>0.?1.:-1.)*sm*.5*lod);gR=.62;}
  else{gAlb*=alb(3,w*.2,.55)*(.88+.2*big)*(1.-.14*smoothstep(.3,.9,vn(w*.5)));gR=.95;}
 }else if(kd>4.5){ // CITY5: ordinary Manhattan houses. aF = storey height, bay, first-storey height, style bits; aK.z = front, brick, trim, window pattern (city.js packs both)
 int s=int(vF.w+.5),k=int(vK.z+.5);float W=vW.z,top=vW.w,fh=vF.x,g0=vF.z,front=float(k%2);int mt=bits(k,2,4),trm=bits(k,8,4),pat=k/32,bs=bits(s,2,4),sash=bits(s,32,4),nf=s/512;bool blank=bits(s,8,2)>0;
 float n=max(1.,floor(W/vF.y)),bw=W/n,yy=w.y-g0,g=step(yy,0.);vec2 id=vec2(floor(w.x/bw),g>.5?0.:1.+floor(yy/fh));vec2 q=vec2((fract(w.x/bw)-.5)*bw,g>.5?w.y-g0*.56:(fract(yy/fh)-.5)*fh-.02);
 int m=int(min(min(id.x,n-1.-id.x),5.)+.5),p3=pat;for(int i=0;i<m;i++)p3/=3;int ty=p3%3;if(bw<2.3)ty=0;if(bw<2.8&&ty==2)ty=1;
 vec2 hw=ty==2?vec2(1.12,.84):ty==1?vec2(.44,.84):vec2(front>.5?.5:.44,.84);hw.y=min(hw.y,fh*.29);hw.x=min(hw.x,bw*.4);if(g>.5)hw.y=min(.95,g0*.27);
 float cx=q.x;if(ty==1)q.x-=.56*(q.x<0.?-1.:1.);
 float shopw=float(s%2)*g*step(0.,w.y);float ar=float(bits(s,128,2))*(ty<2?1.:0.)*(1.-step(.5,abs(id.y-float(nf-1))));
 float ok=blank?0.:step(-.5,id.y)*step(id.y,float(nf)-.5)*step(g0+id.y*fh,top-.25+.0*g)*step(1.55,bw)*(1.-shopw);if(g>.5)ok*=step(g0,top-.2);if(front<.5)ok*=step(.14,h21(vec2(id.x,vK.y+7.)));
 vec2 fw=max(fwidth(w),vec2(.004));float px=max(fw.x/hw.x,fw.y/hw.y),lod=smoothstep(.95,.35,px);
 int ly=mt==0?0:mt==2?1:2;vec3 brk=gAlb*alb(ly,w*.42,(mt==3?.35:.75)*mix(1.,.3,smoothstep(.015,.12,fw.y)));vec4 nt=nrm(ly,w*.42,mt==3?.35:.75);
 vec3 lime=(h21(vec2(vK.y,5.))>.35?vec3(.47,.425,.345):vec3(.40,.345,.27))*alb(1,w*.28,.6);if(mt==0&&h21(vec2(vK.y,6.))>.72)lime=vec3(.20,.125,.09)*alb(1,w*.28,.5);vec4 nl=nrm(1,w*.28,.8);
 float byt=bs<1?0.:g0+float(bs-1)*fh,isL=0.,dk=0.,hi=0.;
 if(front>.5){
  if(bs>0){isL=step(w.y,byt);float jy=abs(fract(w.y/.55)-.5)*.55,jx=abs(fract(w.x/1.1+floor(w.y/.55)*.5)-.5)*1.1;float jt=max(smoothstep(.25-fw.y,.265,jy),smoothstep(.53-fw.x,.545,jx)*.8);dk+=.4*jt*lod*isL;}
  else isL=step(w.y,.85);
  // belt courses: over the base, under the top storey
  float bd=step(abs(w.y-byt-.13),.15)*step(.5,byt);float ty2=g0+float(nf-2)*fh;if(bits(s,16,2)>0&&nf>3)bd=max(bd,step(abs(w.y-ty2-.1),.12));isL=max(isL,bd);dk+=.45*smoothstep(-.35,-.02,w.y-byt)*step(w.y,byt-.02)*step(.5,byt);hi+=.12*bd;
  // brick laid in bands on some fronts, corner quoins on others
  float hq=h21(vec2(vK.y,8.));if(hq>.72&&mt<3&&bs<2&&trm>0)dk+=.38*step(.8,fract(w.y/.62))*step(w.y,g0+fh*1.)*(1.-isL)*lod;
  if(hq<.3&&trm>0){float qu=min(w.x,W-w.x);isL=max(isL,step(qu,mix(.36,.62,step(.5,fract(w.y/.84))))*step(7.,W)*step(byt,w.y));}
  // window dressings: sill always; lintel flat, splayed with a keystone, or a full surround under a hood
  vec2 e=abs(q)-hw;float sill=step(e.x,.12)*step(abs(q.y+hw.y+.08),.08);float ln=0.;
  if(trm==0)dk+=.16*step(e.x,.12)*step(0.,e.y)*step(e.y,.24)*step(0.,q.y)*ok;
  else if(trm==1)ln=step(e.x,.13)*step(abs(q.y-hw.y-.15),.15);
  else if(trm==2)ln=max(step(abs(q.x),hw.x+.04+(q.y-hw.y)*.5)*step(abs(q.y-hw.y-.17),.17),step(abs(q.x),.1+.12*(q.y-hw.y))*step(abs(q.y-hw.y-.21),.23));
  else{ln=step(archIn(q,hw+vec2(.17,.18),ar),0.);float hd=step(e.x,.3)*step(abs(q.y-hw.y-.3),.09)*step(.5,h21(vec2(id.y,vK.y))+.3);ln=max(ln,hd);dk+=.4*step(e.x,.28)*step(abs(q.y-hw.y-.16),.05)*lod*ok;}
  isL=max(isL,max(sill,ln)*ok*(1.-shopw));dk+=.45*step(e.x,.12)*smoothstep(-.42,0.,q.y+hw.y+.16)*step(q.y,-hw.y-.16)*ok*lod;
 }else{vec2 e=abs(q)-hw;isL=step(e.x,.08)*step(abs(q.y+hw.y+.06),.06)*ok*.8;
  // sides and backs: patched, painted and weathered common brick
  float pt=smoothstep(.62,.66,vn(floor(w*vec2(.12,.2)+vK.y)+vK.y));brk=mix(brk,brk*vec3(.78,.8,.82),pt*.7);}
 vec3 base=mix(brk,lime,isL);nt=mix(nt,nl,isL);
 float soot=vn(vec2(w.x*1.6+vK.y,w.y*.09))*.6+vn(w*.21+vK.y*3.)*.4;base*=(1.-min(dk,.6))*(1.+hi)*(.72+.42*soot);
 base*=mix(.6,1.,smoothstep(-.2,1.4,w.y))*mix(.74,1.,smoothstep(0.,2.2,top-w.y));base=mix(base,vec3(dot(base,vec3(.33))),.2+.12*(1.-front));
 gAlb=base;gN=normalize(Nw*nt.z+T*nt.x+B*nt.y);gR=mix(.75,1.,nt.w);
 float sdw=archIn(q,hw,ar),win=smoothstep(fw.x,-fw.x,sdw)*ok,cover=ok*4.*hw.x*hw.y*(ty==1?2.:1.)/(bw*(g>.5?g0:fh));
 vec3 Vd=normalize(vWP-cameraPosition);vec3 vt=vec3(dot(Vd,T),dot(Vd,B),dot(Vd,Nw));float dz=max(-vt.z,.06);
 vec3 cw,nw=Nw,ew=vec3(0.);float rw=.5;vec2 wid=id+vec2(ty==1&&cx>0.?.5:0.,0.);float r1=h21(wid+vK.y),r2=h21(wid*1.7+vK.y+3.),r3=h21(wid*3.1+vK.y+5.);
 vec2 q2=q+vt.xy/dz*.17;
 if(archIn(q2,hw,ar)>0.){vec3 rn=abs(q2.x)-hw.x>abs(q2.y)-hw.y?-T*sign(q2.x):-B*sign(q2.y);cw=base*.6;nw=dot(Nw,uSun)<.05?Nw:rn;rw=.9;}
 else{vec2 e=hw-abs(q2);if(ar>.5)e=vec2(-archIn(q2,hw,ar),1.);float up=step(0.,q2.y);float bar=max(max(step(e.x,.055),step(e.y,.06)),step(abs(q2.y),.035));if(ty==2)bar=max(bar,step(abs(abs(q2.x)-.56),.06));
  if(bits(s,256,2)>0&&ty<2)bar=max(bar,up*max(step(abs(abs(q2.x)-hw.x*.34),.012),step(abs(q2.y-hw.y*.5),.012))*step(px,.05));
  vec3 fc=sash==0?vec3(.46,.45,.41):sash==1?vec3(.035,.035,.035):sash==2?vec3(.13,.115,.10):vec3(.055,.085,.065);
  if(bar>.5)cw=fc;
  else{q2+=vt.xy/dz*(up>.5?0.:.05);vec2 q3=q2+vt.xy/dz*2.4;vec3 room=mix(vec3(.035,.033,.03),vec3(.12,.10,.08),r1)*(1.-.5*smoothstep(0.,3.,length(q3)*.5));
   float drop=hw.y*(1.-2.*r2*r2),bl=step(.3,r1)*step(drop,q2.y);vec3 bc=r3<.55?vec3(.42,.40,.35):r3<.8?vec3(.34,.29,.21):vec3(.25,.27,.29);room=mix(room,bc*(.86+.14*sin(q2.y*110.)*lod*step(px,.03)),bl);
   float cur=step(.72,r3)*step(hw.x*(.45+.3*r2),abs(q2.x));room=mix(room,vec3(.36,.33,.29)*(.75+.25*sin(q2.x*45.)*lod),cur*(1.-bl));
   cw=room*.85;rw=.05;nw=normalize(Nw+T*(r1-.5)*.03+B*(r2-.5)*.03);float lit=step(.56,h21(wid*2.3+vK.y+1.));vec3 lc=mix(vec3(1.,.62,.28),vec3(1.,.88,.7),r2);ew=lc*lc*lit*uNight*(.16+.34*bl+.4*r1*r1);}}
 float shg=0.;vec3 she=vec3(0.);
 if(shopw>.5&&W>2.6){ // shop window: glass over a stall riser, a recessed door, shelves and lights inside; the sign and awning are geometry
  float sb=W/max(1.,floor(W/5.4+.35));float si=floor(w.x/sb);vec2 a=vec2((fract(w.x/sb)-.5)*sb,w.y);float hs=h21(vec2(si,vK.y));float hh=g0-1.25;float flip=hs>.5?1.:-1.;
  float inx=step(abs(a.x),sb*.5-.22);float door=step(abs(a.x*flip-sb*.24),.55);float gl=inx*step(a.y,hh)*max(step(.5,a.y),door*step(.06,a.y));
  float mu=max(step(abs(abs(a.x*flip-sb*.24)-.55),.045),max(step(abs(a.y-2.45),.03),step(hh-.07,a.y)));mu=max(mu,step(abs(a.x*flip+sb*.16),.03));mu=max(mu,step(sb*.5-.29,abs(a.x)));mu=max(mu,step(a.y,.58)*(1.-door));mu=max(mu,step(a.y,.3)*door);
  vec3 frc=hs<.35?vec3(.03):hs<.6?vec3(.20,.205,.21):hs<.8?vec3(.09,.05,.03):vec3(.04,.075,.055);
  float rd=min(3.6,min(vt.y>0.?(hh+.3-a.y)*dz/max(vt.y,.001):a.y*dz/max(-vt.y,.001),9.));vec3 h3=vec3(a+vt.xy/dz*rd,rd);float bk=step(3.55,rd);
  // back wall: shelves of goods, or a panelled wall with a counter in front of it and pictures
  float kn=h21(vec2(si+3.,vK.y));vec3 wall=kn<.4?vec3(.17,.14,.11):kn<.7?vec3(.21,.20,.18):vec3(.10,.065,.045);vec2 sh=vec2(h3.x*(5.+6.*kn)+hs*9.,h3.y*3.1+kn);float gh=h21(floor(sh)+si*7.),gh2=h21(floor(sh)*1.7+si+5.);
  vec3 gd=mix(vec3(.30,.27,.21),.5+.5*cos(6.28*(gh+vec3(0.,.12,.3))),.35)*(.3+.9*gh2);vec3 shelf=mix(vec3(.05),gd*.42+wall*.15,step(.12,fract(sh.y))*step(fract(sh.y),.45+.5*gh)*step(.06,fract(sh.x)));
  vec3 room=mix(wall*mix(.7,1.,step(1.05,h3.y)),vec3(.05,.035,.025),step(h3.y,1.05)*step(abs(h3.x+.5),sb*.3));vec2 pc=vec2(fract(h3.x*.8+hs)-.5,h3.y-1.85);room=mix(room,gd*.6,step(abs(pc.x),.27)*step(abs(pc.y),.3)*step(.3,h21(vec2(floor(h3.x*.8+hs),si))));
  vec3 inn=bk>.5?(kn<.45?mix(wall,shelf,step(h3.y,2.2)):room):vt.y>0.?vec3(.15,.145,.13):vec3(.10,.075,.055);
  float lamp=bk<.5&&vt.y>0.?step(.8,fract(h3.x*.6))*step(.55,fract(rd*.8)):0.;inn*=.55+.45*exp(-rd*.12);
  vec3 sc=mix(vec3(dot(base,vec3(.33))*.9),frc,.55+.4*step(.4,hs));gAlb=mix(mix(sc,base,step(.5*sb-.22,abs(a.x))),mix(inn*.34,frc,mu),gl);gR=mix(.75,.06,gl*(1.-mu));gN=mix(gN,Nw,gl*inx);shg=1.;
  she=(inn*3.2+lamp*1.4)*gl*(1.-mu)*vec3(1.,.8,.55)*(.03+uNight*.5);}
 gAlb=mix(mix(gAlb,vec3(.06,.064,.07),cover*.7),mix(gAlb,cw,win),lod);gN=normalize(mix(gN,nw,win*lod));gR=mix(mix(gR,.4,cover*.5),mix(gR,rw,win),lod);gE=shg>.5?she:mix(vec3(1.,.72,.4)*cover*.2*uNight,ew*win,lod);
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
   #ifdef USE_INSTANCING_COLOR
   vIC=instanceColor;
   #else
   vIC=vec3(1.);
   #endif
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
