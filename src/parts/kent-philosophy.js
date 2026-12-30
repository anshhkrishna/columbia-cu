// Kent Hall and Philosophy Hall (McKim, Mead & White, 1910-11), the court between them and the Thinker's plinth.
// Both halls are rebuilt by hand in place of the survey blocks: plans and heights follow the city survey (Kent 62.6 x 16.7 m with
// its portico on the NORTH side, Philosophy 17.5 x 45.6 m with its arched door on the WEST side), the elevations follow photographs:
// pink granite base, dark red brick, a limestone belt over the second storey, a modillion cornice with a copper cresting and a low
// hipped copper roof. Kent has banded limestone piers and flat-arch bands, its middle set back a little on both long sides, the
// portico in the north recess and an engaged Ionic colonnade in the south one. Philosophy has smooth pilasters and paired windows.
// Kent's brick terrace stands four steps above the lawn.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,balus,decal,rail,lamps,hedge,far,lime,gran,smooth,step,glass,copper,bronze,iron,dark,globe,stone,plain,pmat,addSolid,groundAt} from '../kit.js';
const THINKER=[95.7,-58.8];   // same spot as the bronze in life.js, on the lawn (2024 aerial photo)
export const drop=[/^Kent Hall$/,/^Philosophy Hall$/];
const L=4.3,LK=4.9,PZ=6.43,PI=Math.PI,F1=240,F2=320,F3=440;   // how far off small, middling and large detail is still drawn
// ---- materials (stone options match the kit's own, so only the tint differs and no new shader program is compiled)
const bk=stone(0,'#7c5a4e',{scale:.42,k:.75,bump:.7,flood:.13}),ls=stone(1,'#b9ab90',{flood:.12,k:.5,bump:.4}),lsS=stone(3,'#c0b399',{k:.5,bump:.2,flood:.14}),
 pink=stone(5,'#b09788',{scale:.16,k:.4,bump:.3,flood:.14}),grey=stone(5,'#9a9893',{scale:.16,k:.4,bump:.3,flood:.14}),
 weath=stone(3,'#7d766a',{k:.5,bump:.2,rough:.65}),yel=plain('#d9a91c'),blue=pmat('kpblue',{params:{color:'#3f6fe0',roughness:.3},body:'gE=vec3(.08,.22,1.)*(.12+uNight*2.4);'}),
 sashM=plain('#bdb7a6'),shadeM=plain('#c9bfa4'),jm=plain('#7b7260'),bin=plain('#d9dad6'),plant=plain('#b5a98e'),brass=plain('#b08d3c',.35,.8,'alu'),
 oak=stone(3,'#a07c4e',{scale:.9,k:.6}),red=stone(3,'#6b2f23',{scale:.9,k:.6}),
 // limestone piers cut with a channel at every course
 bandM=pmat('kpband',{params:{color:new THREE.Color('#b9ab90')},body:`
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;float hh=1.;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);hh=0.;}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 float cy=(uv.y-4.3)/.47,rw=floor(cy),fy=fract(cy);float jn=(1.-smoothstep(.02,.11,min(fy,1.-fy)))*hh;float tone=.95+.1*vn(vec2(rw*7.3,floor(uv.x*.25)));
 vec2 u2=uv*.35;gAlb*=alb(1,u2,.5)*mix(1.,tone,hh);vec4 n=nrm(1,u2,.35);gN=normalize(Nw*n.z+T*n.x+B*n.y+vec3(0.,(fy<.5?-1.:1.)*jn*.7,0.));gR=mix(.6,1.,n.w)*.9;
 float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;gAlb*=(.84+.26*st)*(1.-.5*jn);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*.1;`}),
 // standing-seam copper, gone green
 cu=pmat('kpseam',{params:{color:new THREE.Color('#84ad9b'),roughness:.6},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u);float f=abs(fract(u/.6)-.5)*.6;float sm=smoothstep(.3-.05-fx,.3-.012,f);float lod=smoothstep(.4,.1,fx);
 float pat=vn(vec2(u*.9,vWP.y*.6)+3.);gAlb*=mix(.82,1.14,pat)*(.86+.24*vn(vWP.xz*.2));gAlb*=1.-.33*sm*lod;gR=.62;`}),
 // window glass: by day it mirrors a soft sky, every pane tilted a little. At night the wall of glass stays dark and
 // the rooms that are lit are drawn window by window (lit), with their blinds glowing (shadeL)
 GL=n=>`
 vec3 V=normalize(cameraPosition-vWP),q=Nw;q.xz+=(vec2(vn(vec2(vWP.x+vWP.z,vWP.y)*.55),vn(vec2(vWP.x-vWP.z,vWP.y)*.6+9.))-.5)*.16;q.y+=(vn(vec2(vWP.x+vWP.z,vWP.y)*.5+4.)-.5)*.22;vec3 r=reflect(-V,normalize(q));
 float fr=.2+.8*pow(1.-clamp(dot(V,Nw),0.,1.),3.);vec3 sk=mix(vec3(.17,.165,.15),mix(vec3(.50,.55,.60),vec3(.20,.33,.52),smoothstep(.1,.8,r.y)),smoothstep(-.22,.16,r.y+.1*(vn(r.xz*5.)-.5)));
 gE=sk*fr*.62*(1.-uNight)+${n};gR=mix(gR,.45,uNight);`,
 pane=pmat('kppane',{params:{color:'#11161a',roughness:.12},body:GL('vec3(.012,.014,.02)*uNight')}),
 lit=pmat('kplit',{params:{color:'#11161a',roughness:.12},body:GL('mix(vec3(1.,.5,.2),vec3(1.,.72,.42),vn(vWP.xz*.21+vWP.y*.13))*uNight*(.16+.34*vn(vWP.xz*1.3+vWP.y*.9))')}),
 shadeL=pmat('kpshl',{params:{color:'#c9bfa4'},body:'gE=vec3(1.,.6,.3)*uNight*.3;'});
const cuK=cu.clone();cuK.onBeforeCompile=cu.onBeforeCompile;cuK.customProgramCacheKey=cu.customProgramCacheKey;cuK.color=new THREE.Color('#a3b5aa');
const U1=new THREE.BoxGeometry(1,1,1),HALF=new THREE.CircleGeometry(1,20,0,PI);
// incised lettering, cut out of its plane so no ghost rectangle shows
const carve=(t,w,h,x,y,z,ry,px)=>{const e=decal((g,W,H)=>{g.font=`500 ${Math.min(px,H*.82)}px Georgia,'Times New Roman',serif`;g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing=(px*.12)+'px'}catch{}g.fillStyle='#3a3228';g.fillText(t,W/2,H/2,W-20)},2048,Math.max(32,Math.round(2048*h/w)),w,h,x,y,z,ry,{far:F2});e.material.transparent=false;e.material.alphaTest=.45;return e};
// a four-sided point, 1 x 1 at the wall and 1 deep: the faceted blocks round Kent's doors
const PYR=(()=>{const g=new THREE.BufferGeometry(),c=[[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]],t=[[-.22,-.22,1],[.22,-.22,1],[.22,.22,1],[-.22,.22,1]],P=[];for(let i=0;i<4;i++){const j=(i+1)%4;P.push(...c[i],...c[j],...t[j],...c[i],...t[j],...t[i])}P.push(...t[0],...t[1],...t[2],...t[0],...t[2],...t[3]);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g})();
// the leaf of the copper cresting
const PALM=(()=>{const s=new THREE.Shape([[-.26,0],[-.26,.1],[-.3,.26],[-.15,.3],[0,.52],[.15,.3],[.3,.26],[.26,.1],[.26,0]].map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});g.translate(0,0,-.025);return g})();
// a carved roundel, a baluster of the window parapets, and the brick of the flat arches
const VOL=new THREE.CylinderGeometry(.15,.15,.2,14).rotateX(PI/2),ROS=new THREE.CylinderGeometry(.1,.13,.05,12).rotateX(PI/2),BAL=new THREE.LatheGeometry([[.06,0],[.08,.06],[.05,.12],[.1,.27],[.05,.46],[.08,.55],[.08,.6]].map(p=>new THREE.Vector2(...p)),8),URN=new THREE.LatheGeometry([[.001,0],[.1,.01],[.07,.05],[.04,.1],[.1,.17],[.145,.26],[.15,.34],[.12,.37],[.16,.41],[.001,.42]].map(p=>new THREE.Vector2(...p)),12),brk=stone(0,'#93695b',{scale:.42,k:.75,bump:.7,flood:.13});
const arcPts=(r,a0,a1,n,cx=0,cy=0)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
// a flat plate with one hole, standing in its own x-y plane, d thick
const plate=(pts,hole,d,m,x,y,z,o)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));if(hole)s.holes.push(new THREE.Path(hole.map(p=>new THREE.Vector2(...p))));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return add(g,m,x,y,z,o)};
// low hipped roof over a rectangle, eaves at y, ridge `rise` higher
const hip=(x0,x1,z0,z1,y,rise,m)=>{const P=[],wx=x1-x0,wz=z1-z0,A=[x0,y,z0],B=[x1,y,z0],C=[x1,y,z1],D=[x0,y,z1];let R1,R2,F;
 if(wx>=wz){const r=wz/2;R1=[x0+r,y+rise,z0+r];R2=[x1-r,y+rise,z0+r];F=[[A,B,R2],[A,R2,R1],[D,C,R2],[D,R2,R1],[A,D,R1],[B,C,R2]]}else{const r=wx/2;R1=[x0+r,y+rise,z0+r];R2=[x0+r,y+rise,z1-r];F=[[A,D,R2],[A,R2,R1],[B,C,R2],[B,R2,R1],[A,B,R1],[D,C,R2]]}
 for(const[a,b,c]of F){const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);P.push(...a,...(ny>0?b:c),...(ny>0?c:b))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return add(g,m,0,0,0)};

// ---- one hall: a rectangle x0..x1, z0..z1 of wall faces, H high above the terrace. dy lifts every storey (Philosophy's floors sit half a metre higher).
// The inside is one dark glass block; brick piers, limestone bands and trim are stacked in front of it so every window has a real reveal.
// st 'K' is Kent's dress, 'P' Philosophy's. rec={a,b,j}: between x=a and x=b the long walls stand j further back.
function hall({x0,x1,z0,z1,H,L=4.3,dy=0,top,seed=1,st='K',rec,copr=cu}){const seed0=seed;const P=st==='P';
 const cx=(x0+x1)/2,cz=(z0+z1)/2,wx=x1-x0,wz=z1-z0,FR=[],SH=[],SL=[],LT=[],LA=[],AR=[],IR=[],HD=[];let room=0;const on=y=>{const h=Math.sin((room*7.31+Math.round(y/4.7)*3.17+seed0)*12.9898)*43758.5453;return h-Math.floor(h)<.4};
 const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const rb=(e,ya,yb,m)=>box(wx+2*e,yb-ya,wz+2*e,m,cx,L+ya,cz);
 // storey lines above the terrace
 const B0=1.1+dy,S1=7.2+dy,S2=7.75+dy,V0=11.2+dy,V1=12.3+dy,S3=12.85+dy,S3b=17.4+dy,S4=17.8+dy,FZ=H-1.4,CP=1.7,SW=1.05;
 // the same, following the set-back middle
 const rbj=(e,ya,yb,m)=>{if(!rec)return rb(e,ya,yb,m);const{a,b,j}=rec;box(a-x0+e,yb-ya,wz+2*e,m,(x0-e+a)/2,L+ya,cz);box(x1-b+e,yb-ya,wz+2*e,m,(x1+e+b)/2,L+ya,cz);box(b-a,yb-ya,wz+2*e-2*j,m,(a+b)/2,L+ya,cz)};
 rbj(-.3,-7,H-.7,pane);addSolid([[x0-.4,z0-.4],[x1+.4,z0-.4],[x1+.4,z1+.4],[x0-.4,z1+.4]],L-8,L+H+4);
 const face=(fx,fz,ry,len,bays,fo={})=>{
  const p=M4(fx,fz,ry),b=(w,h,d,m,u,y,wo,e)=>box(w,h,d,m,...p(u,L+y,wo),e?{ry,...e}:{ry}),pl=(w,h,pr,m,u,y)=>b(w,h,pr+.3,m,u,y,(pr-.3)/2),h2=len/2,cp=fo.cp??CP;
  const free=len-2*cp,tw=bays.reduce((s,q)=>s+(q.w||0),0),nf=bays.filter(q=>!q.w).length,dw=nf?(free-tw)/nf:0;let u0=-h2+cp;const C=bays.map(q=>{const w=q.w||dw,c={...q,w,e0:u0,u:u0+w/2+(q.du||0)};u0+=w;return c});
  // a band the length of the face, pr proud of the brick, broken at gaps [[u0,u1],...]
  const band=(ya,yb,pr,m,gaps=[])=>{let a=-h2-pr;for(const[g0,g1]of[...gaps,[h2+pr,0]]){if(g0>a+.01)pl(g0-a,yb-ya,pr,m,(a+g0)/2,ya);a=g1}};
  // one storey of wall from ya to yb with openings O=[{u,hw,y0,y1,arch}]: piers between them, aprons below, heads above (cut to a half-round where arch is set)
  const row=(ya,yb,O,m=bk,e0=-h2+cp,e1=h2-cp)=>{let a=e0;for(const q of O.slice().sort((s,t)=>s.u-t.u)){if(q.u-q.hw>a+.01)b(q.u-q.hw-a,yb-ya,.3,m,(a+q.u-q.hw)/2,ya,-.15);a=q.u+q.hw;if(q.y0>ya+.01)b(2*q.hw,q.y0-ya,.3,m,q.u,ya,-.15);
    if(q.arch)prism([[-q.hw,0],[-q.hw,yb-q.y1],[q.hw,yb-q.y1],...arcPts(q.hw,0,PI,16)],.3,m,...p(q.u,L+q.y1,-.15),{ry});else if(yb>q.y1+.01)b(2*q.hw,yb-q.y1,.3,m,q.u,q.y1,-.15)}
   if(e1>a+.01)b(e1-a,yb-ya,.3,m,(a+e1)/2,ya,-.15)};
  const w3=c=>Math.min(c.w,7.6);
  // painted sash in an opening, and a blind half the time
  const sash=(u,hw,y0,y1,k=1)=>{const h=y1-y0,l=on(y0);if(l)LT.push([...p(u,L+y0+h/2,-.288),ry,2*hw-.06,h-.06,.01]);for(const s of[-1,1])FR.push([...p(u+s*(hw-.04),L+y0+h/2,-.24),ry,.08,h,.07]);FR.push([...p(u,L+y1-.05,-.24),ry,2*hw,.1,.07],[...p(u,L+y0+.05,-.24),ry,2*hw,.1,.07]);if(k)FR.push([...p(u,L+y0+h*.5,-.23),ry,2*hw,.07,.07]);
   if(k&&rnd()<.62){const sh=h*(.14+.42*rnd());(l?SL:SH).push([...p(u,L+y1-.1-sh/2,-.27),ry,2*hw-.16,sh,.02])}};
  // the fanned joints and keystone of a flat arch in a band ya..yb
  const flat=(u,w,ya,yb)=>far(F1,()=>{const h=yb-ya,e=w/2-SW/2-.12,n=Math.max(2,Math.round(e/.42));for(let k=-n;k<=n;k++){if(!k)continue;const a=.5*k/n;b(.026,(h-.06)/Math.cos(a),.016,jm,u+k*(e-h*.22)/n,ya+.03,.058,{rz:-a})}b(.026,.016,.016,jm,u,ya,.05);pl(.34,h-.04,.11,ls,u,ya+.02);b(.2,h*.5,.05,lsS,u,ya+h*.3,.13)});
  const tablet=u=>far(F3,()=>{const ty=S1-1.9;pl(1.7,1.0,.05,ls,u,ty);for(const[w,h,du,dv]of[[1.86,.1,0,-.1],[1.86,.1,0,1],[.1,1.2,-.88,-.1],[.1,1.2,.88,-.1]])b(w,h,.1,ls,u+du,ty+dv,.07);b(.5,.14,.12,ls,u,ty+1.1,.08)});
  // brick set out in a chequer round a tablet
  const diaper=(u,ya,yb,e)=>far(F1,()=>{const D=[];let j=0;for(let y=ya;y<=yb;y+=.135,j++)for(let i=0,x=-e;x<=e+.01;x+=.13,i++)if((i+j)%2&&(Math.abs(x)>e-.4||y<ya+.33||y>yb-.33))D.push([...p(u+x,L+y,.0),ry,.11,.065,.06]);inst(U1,brk,D)});
  const O1=[],O2=[],O3=[],O4=[],ys=B0+.45,yp=B0+3.9;
  for(const c of C){const u=c.u,t=c.s1||'tab';room=Math.round(p(u,0,0)[0]*.9+p(u,0,0)[2]*1.7);
   // ground storey: a round-headed window, a small window under a tablet, a tablet alone, or whatever the caller cuts
   if(typeof t==='object'){O1.push({u,...t})}
   else if(t==='single'){O1.push({u,hw:.66,y0:ys-.35,y1:yp-.15});far(F1,()=>sash(u,.66,ys-.35,yp-.15));if(c.tab)tablet(u)}
   else if(t==='pairE'){for(const s of[-1,1]){O1.push({u:u+s*.8,hw:.56,y0:B0+.12,y1:yp+1.8});pl(1.14,yp+.55-B0-1.2,0,bk,u+s*.8,B0+1.2);far(F1,()=>{sash(u+s*.8,.56,B0+.12,B0+1.2,0);sash(u+s*.8,.56,yp+.55,yp+1.8)})}far(F2,()=>{for(const[w,h,du,dv]of[[3.3,.09,0,1.55],[3.3,.09,0,yp-B0-.4],[.09,yp-B0-1.86,-1.6,1.55],[.09,yp-B0-1.86,1.6,1.55]])b(w,h,.07,brk,u+du,B0+dv,.0)})}
   else if(t==='pair2'){for(const s of[-1,1]){O1.push({u:u+s*.8,hw:.56,y0:ys-.35,y1:yp+1.8});pl(1.14,yp+.55-ys-2.25,0,bk,u+s*.8,ys+2.25);pl(1.4,.13,.1,ls,u+s*.8,yp+.42);far(F1,()=>{sash(u+s*.8,.56,ys-.35,ys+2.25);sash(u+s*.8,.56,yp+.55,yp+1.8)});far(F2,()=>pl(1.3,.36,.03,brk,u+s*.8,ys+2.25))}}
   else if(t==='arch'||t==='pall'){const hw=c.aw||.85,fr=P?.5:.34,sl=t==='pall'?.45:.3,so=hw+.4+sl;O1.push({u,hw,y0:ys,y1:yp,arch:1});
    if(t==='pall')for(const s of[-1,1]){O1.push({u:u+s*so,hw:sl,y0:ys,y1:yp-.25});far(F1,()=>sash(u+s*so,sl,ys,yp-.25));far(F3,()=>pl(2*sl+.3,.42,.13,ls,u+s*(so+.06),yp-.25))}
    far(F3,()=>{pl(2*hw+(t==='pall'?2.9:P?1.24:.9),.18,.16,ls,u,ys-.18);if(P&&fo.bal){pl(2.6,B0-.72+7,.17,pink,u,-7);for(let k=-3;k<=3;k++)add(BAL,ls,...p(u+k*.36,L+B0-.72,.05),{ry});pl(2.9,.16,.24,ls,u,B0-.12)}for(const s of[-1,1])b(fr-.02,yp-ys,.12,ls,u+s*(hw+fr/2-.01),ys,.06);
     prism([...arcPts(hw+fr,0,PI,18),...arcPts(hw,PI,0,18)],.12,ls,...p(u,L+yp,.06),{ry});for(const s of[-1,1])b(fr+.1,.2,.18,ls,u+s*(hw+fr/2+.01),yp-.1,.09);
     prism([[-.15,0],[.15,0],[.25,.8],[-.25,.8]],.22,ls,...p(u,L+yp+hw-.06,.11),{ry});b(.56,.1,.28,ls,u,yp+hw+.74,.14)});
    // Kent's end windows stand in a ring of faceted blocks; Philosophy's arches carry a chain of small roundels
    if(!P&&!fo.eng)far(F2,()=>{const D=[],q=Math.floor((yp-ys)/.5);for(let k=0;k<q;k++)for(const s of[-1,1])D.push([...p(u+s*(hw+.19),L+ys+(k+.5)*(yp-ys)/q,.12),ry,.36,(yp-ys)/q-.04,.13]);inst(PYR,ls,D);for(let k=0;k<11;k++){if(k===5)continue;const a=(k+.5)/11*PI;add(PYR,ls,...p(u+Math.cos(a)*(hw+.18),L+yp+Math.sin(a)*(hw+.18),.12),{ry,rz:a-PI/2,s:[.36,.36,.13]})}});
    if(P)far(F1,()=>{const D=[];for(let y=ys+.35;y<yp;y+=.62)for(const s of[-1,1])D.push([...p(u+s*(hw+fr/2),L+y,.13),ry]);for(let k=1;k<9;k++){if(k%9===4)continue;const a=k/9*PI;D.push([...p(u+Math.cos(a)*(hw+fr/2),L+yp+Math.sin(a)*(hw+fr/2),.13),ry])}inst(ROS,ls,D)});
    far(F1,()=>{if(on(ys)&&!(!P&&t==='pall'&&ry===PI/2)){LT.push([...p(u,L+(ys+yp)/2,-.288),ry,2*hw-.06,yp-ys,.01]);LA.push([...p(u,L+yp,-.283),ry,hw,hw,1])}for(const s of[-1,1])FR.push([...p(u+s*(hw-.04),L+(ys+yp)/2,-.24),ry,.08,yp-ys,.07]);FR.push([...p(u,L+(ys+yp+hw)/2,-.24),ry,.08,yp+hw-ys,.07],[...p(u,L+yp,-.24),ry,2*hw,.09,.07],[...p(u,L+ys+.05,-.24),ry,2*hw,.1,.07]);AR.push([...p(u,L+yp,-.24),ry,hw-.04,hw-.04,1]);
     for(const a of[PI/4,PI*3/4])bar(p(u,L+yp,-.24),p(u+Math.cos(a)*hw,L+yp+Math.sin(a)*hw,-.24),.025,sashM,4)})}
   else if(t!=='none'){if(t==='tabonly')far(F1,()=>{const D=[],e=Math.min(c.w,4)/2-SW/2-.35,y0=ys+.2,y1=S1-2.35;for(let y=y0;y<=y1;y+=.27)for(const q of[e,e-.24])for(const s of[-1,1])D.push([...p(u+s*q,L+y,.0),ry,.11,.065,.05]);for(let x=-e+.24;x<e-.2;x+=.24)for(const y of[y0,y0+.27,y1-.27,y1])D.push([...p(u+x,L+y,.0),ry,.11,.065,.05]);inst(U1,brk,D)});if(t==='tab'){O1.push({u,hw:.6,y0:ys,y1:yp-.7});far(F1,()=>sash(u,.6,ys,yp-.7));far(F3,()=>{pl(1.7,.16,.14,ls,u,ys-.16);for(const s of[-1,1])for(let k=0;k<7;k++)b(k%2?.3:.44,(yp-.7-ys)/7-.03,.09,ls,u+s*(.6+(k%2?.15:.22)),ys+k*(yp-.7-ys)/7,.045);for(let k=-3;k<=3;k++)prism([[-.13,0],[.13,0],[.16,.6],[-.16,.6]],k?.18:.28,ls,...p(u+k*.285,L+yp-.7,.03),{ry,rz:-k*.07})});if(c.w>3.2)diaper(u,yp+.34,S1-.14,1.2)}
    tablet(u)}
   // second storey: plain sashes under the flat-arch band
   if(c.s2==='arch')O2.push({u,hw:3.5,y0:S2,y1:V0});else if(c.s2!=='none'){const U=c.pair?[u-.78,u+.78]:[u],hw=c.pair?.6:c.ww||.75;for(const v of U){O2.push({u:v,hw,y0:S2,y1:V0});far(F1,()=>sash(v,hw,S2,V0))}if(!P&&!fo.eng)flat(u,w3(c),V0,V1);
    if(P&&c.pair&&t==='arch')far(F3,()=>{for(const s of[-1,1]){b(.36,V0-S2,.12,ls,u+s*(.78+hw+.18),S2,.06);b(.1,V0-S2,.18,lsS,u+s*(.78+hw+.31),S2,.09)}b(1.6-2*hw,V0-S2,.32,ls,u,S2,-.1);b(.1,V0-S2,.12,lsS,u,S2,.1)})}
   // third storey: eared limestone architraves on a bracketed sill
   {const U=c.pair?[u-.78,u+.78]:[u],hw=c.pair?.6:c.ww||.72,y0=S3+.6,y1=S3b-.45,hood=t==='arch'||t==='pall'?!c.pair:0,W=c.pair?1.56+2*hw:2*hw;for(const v of U){O3.push({u:v,hw,y0,y1});far(F1,()=>sash(v,hw,y0,y1))}
    if(!P||t==='arch'||c.s2==='arch')far(F3,()=>{for(const s of[-1,1])b(.3,y1-y0,.1,ls,u+s*(W/2+.15),y0,.05);if(c.pair)b(1.6-2*hw,y1-y0,.36,ls,u,y0,-.1);b(W+.76,.34,.12,ls,u,y1,.06);b(W+.7,.14,.16,ls,u,y0-.14,.08);if(!P)b(.32,.34,.17,ls,u,y1+.06,.085);if(hood){b(W+.9,.12,.2,ls,u,y1+.34,.1);b(W+1.3,.13,.42,ls,u,y1+.46,.21)}})}
   // attic storey
   {const U=c.pair?[u-.78,u+.78]:[u],hw=c.pair?.6:c.ww||.72;for(const v of U){O4.push({u:v,hw,y0:S4,y1:FZ});far(F1,()=>sash(v,hw,S4,FZ))}if(!P)flat(u,w3(c),FZ,H-.8)}}
  row(B0,S1,O1);row(S2,V0,O2);row(S3,S3b,O3);row(S4,FZ,O4);
  const gb=[...(fo.gb||[]),...(fo.bal?C.filter(c=>c.s1==='arch').map(c=>[c.u-1.3,c.u+1.3]):[])].sort((a,b)=>a[0]-b[0]);const bt=P?.55:.25;band(-7,B0-bt,.12,pink,gb);band(B0-bt,B0-.1,P?.15:.17,ls,gb);band(B0-.1,B0,.19,ls,gb);band(S1,S2,.06,ls,fo.g1);band(S2-.09,S2,.13,ls,fo.g1);if(P){band(V0,V0+.24,.1,ls);row(V0+.24,V1,[]);band(yp-.02,yp+.26,.05,ls,C.filter(c=>c.s1==='arch'||c.s1==='pall'||typeof c.s1==='object').map(c=>{const w=typeof c.s1==='object'?1.7:(c.aw||.85)+.3+(c.s1==='pall'?1.3:0);return[c.u-w,c.u+w]}))}else band(V0,V1,.05,ls);
  band(V1,V1+.2,.12,ls);band(V1+.2,V1+.4,.27,ls);band(V1+.4,S3,.4,ls);band(S3b,S4,.06,ls);band(S4-.08,S4,.13,ls);
  // banded piers at the corners and between the bays, in two tiers
  if(cp)for(const s of[-1,1]){const u=s*(h2-CP/2+.07);pl(CP+.14,V1-B0,.14,bandM,u,B0);pl(CP+.14,FZ-S3,.14,bandM,u,S3)}
  for(let i=1;i<C.length;i++){const u=C[i].e0;if(C[i].l==='p'){pl(1.0,V0-.4-B0,.17,lsS,u,B0);pl(1.16,.34,.25,ls,u,B0);pl(1.12,.42,.25,ls,u,V0-.42);pl(1.0,FZ-S3,.14,lsS,u,S3);pl(1.02,V1-V0-.24,.09,lsS,u,V0+.24);
    far(F2,()=>{add(ROS,ls,...p(u,L+(V0+.24+V1)/2,.1),{ry,s:[2.6,2.6,1]});add(ROS,ls,...p(u,L+(V0+.24+V1)/2,.14),{ry,s:[1.1,1.1,1]});
     // the little capital: two scrolls and a leaf, and the sunk panel down the shaft
     for(const s of[-1,1]){add(VOL,ls,...p(u+s*.47,L+V0-.24,.2),{ry});for(const[ya,yb,d]of[[B0+.6,V0-.62,.17],[S3+.2,FZ-.2,.14]])b(.09,yb-ya,.03,ls,u+s*.37,ya,d-.004)}add(PALM,ls,...p(u,L+V0-.42,.27),{ry,s:[.7,.6,1]})});continue}
   if(!fo.eng&&!(C[i].ns&&C[i-1].ns)&&!(fo.nl&&(C[i].ns||C[i-1].ns)))pl(SW,V1-B0,.1,bandM,u,B0);pl(SW,FZ-S3,.1,bandM,u,S3)}
  return{L,p,b,pl,row,band,sash,C,ry}};
 const N=(bays,o)=>face(cx,z0,PI,wx,bays,o),S=(bays,o)=>face(cx,z1,0,wx,bays,o),
  // a stretch of the north or south wall from x=a to x=b, set back by j
  Ns=(a,b,j,bays,o)=>face((a+b)/2,z0+j,PI,b-a,bays,o),Ss=(a,b,j,bays,o)=>face((a+b)/2,z1-j,0,b-a,bays,o),E=(bays,o)=>face(x1,cz,PI/2,wz,bays,o),W=(bays,o)=>face(x0,cz,-PI/2,wz,bays,o);
 // ---- frieze, modillion cornice, copper gutter with its cresting, hipped roof
 const roof=()=>{rbj(P?0:.05,FZ,H-(P?1.05:.8),P?bk:ls);if(P)rb(.05,H-1.05,H-.8,ls);rb(.16,H-.8,H-.66,ls);rb(.2,H-.66,H-.46,ls);rb(.82,H-.34,H-.16,ls);rb(.95,H-.16,H,ls);rb(.36,H-.46,H-.34,ls);
  const ring=(e,sp,f)=>{for(const[ax,az,bx,bz,ry]of[[x0-e,z0-e,x1+e,z0-e,PI],[x1+e,z0-e,x1+e,z1+e,PI/2],[x1+e,z1+e,x0-e,z1+e,0],[x0-e,z1+e,x0-e,z0-e,-PI/2]]){const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/sp));for(let k=0;k<n;k++){const t=(k+.5)/n;f(ax+(bx-ax)*t,az+(bz-az)*t,ry)}}};
  far(F2,()=>{const D=[];ring(.27,.3,(x,z,ry)=>D.push([x,L+H-.56,z,ry,.16,.18,.16]));inst(U1,ls,D)});
  far(F3,()=>{const D=[];ring(.58,.8,(x,z,ry)=>D.push([x,L+H-.44,z,ry,.26,.2,.5]));inst(U1,ls,D)});
  rb(.98,H,H+.1,cu);for(const[w,d,x,z]of[[wx+2.04,.07,cx,z0-.99],[wx+2.04,.07,cx,z1+.99],[.07,wz+2.04,x0-.99,cz],[.07,wz+2.04,x1+.99,cz]])box(w,.42,d,cu,x,L+H+.08,z);
  if(P)far(F3,()=>{const D=[];ring(.99,.62,(x,z,ry)=>D.push([x,L+H+.5,z,ry]));inst(PALM,cu,D)});
  // Kent's gutter is a deep band of panels and rosettes with small leaves along the top
  else{for(const[w,d,x,z]of[[wx+2.04,.05,cx,z0-.98],[wx+2.04,.05,cx,z1+.98],[.05,wz+2.04,x0-.98,cz],[.05,wz+2.04,x1+.98,cz]])box(w,.45,d,cu,x,L+H+.5,z);
   far(F2,()=>{const D=[],R=[],T=[];ring(1.02,1.24,(x,z,ry)=>{D.push([x,L+H+.52,z,ry,.09,.84,.05]);T.push([x,L+H+.93,z,ry,.62,.62,1])});ring(1.02,.62,(x,z,ry)=>R.push([x,L+H+.5,z,ry]));inst(U1,cu,D);inst(ROS,cu,R);inst(PALM,cu,T)})}
  hip(x0-.9,x1+.9,z0-.9,z1+.9,L+H+.3,top-(L+H+.3),copr)};
 const finish=()=>{far(F1,()=>{inst(U1,sashM,FR);inst(U1,shadeM,SH);if(LT.length)inst(U1,lit,LT);if(SL.length)inst(U1,shadeL,SL);if(LA.length)inst(HALF,lit,LA);if(AR.length)inst(new THREE.TorusGeometry(1,.035,4,16,PI),sashM,AR);if(IR.length)inst(U1,iron,IR)})};
 return{L,N,S,Ns,Ss,E,W,roof,finish,rb,IR,lv:{B0,S1,S2,V0,V1,S3,S3b,S4,FZ}}}

// an iron fan grille: spokes and rings in a half-round of radius r, in the frame f
const fan=(f,u,y,r,n,wo)=>{const L=f.L;for(let i=0;i<=n;i++){const a=i/n*PI;bar(f.p(u+Math.cos(a)*r*.22,L+y+Math.sin(a)*r*.22,wo),f.p(u+Math.cos(a)*r,L+y+Math.sin(a)*r,wo),.02,iron,5)}for(const k of[.22,.62,1])add(new THREE.TorusGeometry(r*k,.025,5,28,PI),iron,...f.p(u,L+y,wo),{ry:f.ry});
 for(let i=0;i<n;i++){const a=(i+.5)/n*PI;add(new THREE.TorusGeometry(r*.1,.014,4,12),iron,...f.p(u+Math.cos(a)*r*.81,L+y+Math.sin(a)*r*.81,wo),{ry:f.ry})}};
// a stone chimney stack through the roof
const stack=(x,z,y,h,w=1.5)=>{box(w,h,w,bk,x,y,z);box(w+.24,.22,w+.24,ls,x,y+h,z);box(w+.06,.16,w+.06,ls,x,y+h+.22,z);box(w-.5,.1,w-.5,dark,x,y+h+.34,z)};

export const slabs=[
 // Kent's brick terrace, eased down to the walk at its west end, and the four steps from the lawn
 {x0:67,x1:127.9,z0:-36.4,z1:-25.2,y0:LK},{x0:61,x1:67,z0:-36.4,z1:-25.2,y0:L,y1:LK,ax:'x'},{x0:87.8,x1:106.2,z0:-37.65,z1:-36.4,y0:L+.075,y1:LK-.075,ax:'z',steps:3},
 // the portico floor four risers above the brick, the steps along its west two thirds, the platform at the east end and the ramp up to it
 {x0:88.7,x1:104.3,z0:-29.4,z1:-25.2,y0:LK+.6},{x0:88.7,x1:99.6,z0:-30.45,z1:-29.4,y0:LK+.075,y1:LK+.525,ax:'z',steps:3},{x0:99.6,x1:104.3,z0:-30.45,z1:-29.4,y0:LK+.6},{x0:104.3,x1:110.2,z0:-30.45,z1:-28.95,y0:LK+.6,y1:LK,ax:'x'},
 // the flight between the halls that climbs toward the Revson bridge, and its landing
 {x0:122.9,x1:126.3,z0:-33.1,z1:-30.2,y0:LK+.085,y1:LK+1.445,ax:'x',steps:8},{x0:126.3,x1:127.9,z0:-33.1,z1:-30.2,y0:PZ},
 // the ramp along the north side of Philosophy up to the plaza, drawn below
 {x0:107.5,x1:127,z0:-85.4,z1:-82.7,y0:L,y1:PZ,ax:'x',look:1},
 // Philosophy: the stoop at the west door
 {x0:108.7,x1:110.3,z0:-61,z1:-54.2,y0:4.9},{x0:107.65,x1:108.7,z0:-61,z1:-54.2,y0:4.375,y1:4.825,ax:'x',steps:3}];

export function paint(g,{R,Gs,Br,Gn,Cn}){
 // brick court with a granite grid, the lawns and the pale walks between them (2024 aerial photo)
 R(Br,61,-36.4,128,-25.2);R(Gs,64.9,-53.4,95.4,-37.2);R(Gs,97.9,-53.4,103.9,-37.7);R(Gs,82.2,-78,103.9,-55.3);
 R(Br,61,-53.4,64.9,-36.4);R(Cn,61,-55.2,103.9,-53.4);R(Cn,95.5,-53.4,97.8,-37.6);R(Cn,94.2,-47,98.8,-44.2);
 R(Br,103.9,-78,107.6,-37.6);R(Gn,107.6,-78,110.4,-36.4);R(Gn,87.6,-39.4,107.6,-36.3);R(Gn,103.9,-78,104.2,-37.6);
 for(const x of[82.4,110.9])R(Gn,x,-36.4,x+1.1,-25.2);for(const x of[88.9,94.1,99.3,104.4])R(Gn,x,-36.4,x+.4,-31.2);R(Gn,61,-36.8,128,-36.2);R(Gn,87.4,-31.6,105,-25.2);R(Gn,104.3,-30.5,110.3,-28.9);R(Gn,122.7,-33.4,127.9,-29.9);
 R(Gn,107.6,-61,110.4,-54.2)}

export default function build(){
 // ================= Kent Hall =================
 {const L=LK,X0=83.3,X1=109.8,J=.25,K=hall({L,x0:65.2,x1:127.8,z0:-25.5,z1:-8.8,H:21.1,top:30,seed:5,rec:{a:X0,b:X1,j:J},copr:cuK}),lampAt=[],A={s1:'arch'},T={s1:'tab'},v=K.lv,F=.6;
  const door={w:3.9,ns:1,s1:{hw:.95,y0:F,y1:4.9}},pav=[T,{...A,ww:.8},T],pb={...A,pair:1};
  // north front: three-bay pavilions either side of a set-back middle with paired windows and the portico
  for(const q of[K.Ns(65.2,X0,0,pav),K.Ns(X1,127.8,0,pav)])for(const u of[-2.45,2.45])lampAt.push([q,u,4.55]);
  const f=K.Ns(X0,X1,J,[pb,door,{w:4.15,ns:1,s1:{hw:1.3,y0:F,y1:5.4,arch:1}},door,pb],{cp:0,gb:[[-4.975,-3.075],[-1.3,1.3],[3.075,4.975]],nl:1});
  // small bracket lamps on the piers of the court front (photograph)
  const wall=(q,u,y)=>{q.b(.2,.3,.2,iron,u,y,.24);q.b(.15,.2,.03,globe,u,y+.03,.345)};
  // the ends: a wide middle bay with the great window, blank brick with a tablet either side
  const tb={s1:'tabonly',w:3.1},end=[tb,{s1:'pall',aw:1.15,ww:.85},tb],fe=K.E(end),fw=K.W(end);
  // College Walk front: the same pavilions, and between them eight engaged Ionic columns under a full entablature
  K.Ss(65.2,X0,0,pav);K.Ss(X1,127.8,0,pav);
  {const n=7,g=K.Ss(X0,X1,J,Array(n).fill({...A,aw:.95}),{cp:0,eng:1}),wd=X1-X0,ct=v.V0-.35,U=Array.from({length:n+1},(_,i)=>-wd/2+.55+(wd-1.1)*i/n);
   for(const u of U){g.b(1.15,v.B0+.02,.9,pink,u,0,.2);g.b(1.1,.24,1.0,ls,u,v.B0,.2)}
   cols(U.map(u=>{const q=g.p(u,0,.22);return[q[0],q[2]]}),.46,ct-v.B0-.24,lsS,L+v.B0+.24,{plain:1});
   for(const[y,h,pr]of[[0,.3,.6],[.3,.32,.66],[.62,.08,.74],[.7,.62,.62],[1.32,.12,.72],[1.62,.18,1.2],[1.8,.12,1.3],[1.92,.08,1.36]])g.pl(wd,h,pr,ls,0,ct+y);g.pl(wd,.2,.8,ls,0,ct+1.44);
   far(F2,()=>{const D=[];for(let u=-wd/2+.15;u<wd/2;u+=.3)D.push([...g.p(u,L+ct+1.5,.88),0,.16,.17,.14]);inst(U1,ls,D)})}
  far(F2,()=>lampAt.forEach(a=>wall(...a)));K.roof();
  // the east window of the Starr reading room: stained glass (Justice, 1913) behind the middle arch
  {const hw=1.05,y0=v.B0+.45,y1=v.B0+3.9+hw;decal((g,W,H)=>{g.fillStyle='#0f171b';g.fillRect(0,0,W,H);const C=['#22343c','#2b4147','#3b3322','#4a4126','#2c2635','#24352f','#45281f','#565039'];
    for(let j=0;j<44;j++)for(let i=0;i<20;i++){g.fillStyle=C[(i*7+j*3+((i*j)%5))%8];g.globalAlpha=.45+.35*((i*13+j*7)%5)/5;g.fillRect(i*W/20+1,j*H/44+1,W/20-2,H/44-2)}g.globalAlpha=.8;
    // the standing robed figure of Justice in the middle light, under a round canopy
    g.fillStyle='#8d7f5e';g.beginPath();g.ellipse(W/2,H*.335,W*.05,H*.028,0,0,7);g.fill();g.fillStyle='#66767a';g.beginPath();g.moveTo(W*.46,H*.37);g.quadraticCurveTo(W*.37,H*.42,W*.39,H*.6);g.quadraticCurveTo(W*.36,H*.75,W*.37,H*.87);g.lineTo(W*.63,H*.87);g.quadraticCurveTo(W*.62,H*.7,W*.6,H*.58);g.quadraticCurveTo(W*.63,H*.42,W*.54,H*.37);g.closePath();g.fill();
    g.strokeStyle='#3d484b';g.lineWidth=2;for(const x of[.43,.48,.53,.57]){g.beginPath();g.moveTo(W*x,H*.45);g.quadraticCurveTo(W*(x-.02),H*.65,W*x,H*.87);g.stroke()}g.globalAlpha=1;
    g.strokeStyle='#7d6a38';g.lineWidth=4;g.beginPath();g.arc(W/2,H*.33,W*.17,PI,0);g.stroke();g.strokeStyle='#0a0d0e';g.lineWidth=7;for(const x of[.33,.67]){g.beginPath();g.moveTo(W*x,0);g.lineTo(W*x,H);g.stroke()}g.lineWidth=4;for(let j=1;j<8;j++){g.beginPath();g.moveTo(0,H*j/8);g.lineTo(W,H*j/8);g.stroke()}},256,512,2*hw,y1-y0,...fe.p(0,L+(y0+y1)/2,-.21),fe.ry,{opaque:true,emissive:'#ffd9a0',glow:.9,far:F3})}
  // ---- the portico: four Ionic columns on pedestals, the frieze cut KENT, three doorways behind
  {const{p,b,ry}=f,X=[-5.9,-2.15,2.15,5.9],wc=3.1,cb=F+1.33,ch=8.45,ct=cb+ch,sol=(u0,u1,w0,w1,y0,y1)=>{const a=p(u0,0,w0),c=p(u1,0,w1);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2]),L+y0,L+y1)};
   for(const u of X){b(1.72,.24,1.72,ls,u,F,wc);b(1.56,.93,1.56,lsS,u,F+.24,wc);b(1.7,.16,1.7,ls,u,F+1.17,wc);sol(u-.85,u+.85,wc-.85,wc+.85,-1,cb)}
   cols(X.map(u=>{const q=p(u,0,wc);return[q[0],q[2]]}),.58,ch,lsS,L+cb);
   // the eyes of the scrolls
   far(F2,()=>{const D=[];for(const u of X)for(const s of[-1,1])D.push([...p(u+s*.55,L+ct-.325,wc+.62),ry]);inst(ROS,ls,D)});
   // antae on the wall behind the outer columns
   for(const s of[-1,1]){b(1.36,.4,.28,ls,s*5.95,F,.14);b(1.16,ct-F-.7,.2,lsS,s*5.95,F+.4,.1);b(1.3,.3,.28,ls,s*5.95,ct-.3,.14)}
   // entablature: architrave, frieze, dentils, cornice; the flat roof lands on the belt course of the wall
   b(12.94,.62,1.1,lsS,0,ct,wc);b(13.06,.1,1.2,ls,0,ct+.52,wc);b(12.9,.62,1.06,lsS,0,ct+.62,wc);for(const s of[-1,1]){b(1.1,.62,wc-.5,lsS,s*5.92,ct,(wc-.5)/2);b(1.06,.62,wc-.5,lsS,s*5.92,ct+.62,(wc-.5)/2)}
   b(11,.1,wc-.5,lsS,0,ct+.56,(wc-.5)/2);b(13.24,.16,wc+.72,ls,0,ct+1.24,(wc+.6)/2);b(14.05,.2,wc+1.1,ls,0,ct+1.52,(wc+1)/2);b(14.35,.14,wc+1.26,weath,0,ct+1.72,(wc+1.16)/2);b(14.15,.1,wc+1.1,weath,0,ct+1.86,(wc+1)/2);
   // beams across the ceiling from each inner column to the wall
   for(const u of[-2.15,2.15])b(.9,.16,wc-.5,ls,u,ct+.42,(wc-.5)/2);
   far(F2,()=>{const D=[];for(let u=-6.45;u<=6.46;u+=.3)D.push([...p(u,L+ct+1.46,wc+.6),ry,.16,.16,.14]);for(let w=.2;w<wc+.5;w+=.3)for(const s of[-1,1])D.push([...p(s*6.52,L+ct+1.46,w),ry,.14,.16,.16]);inst(U1,ls,D);
    // the scrolled consoles either side of the name, and the rosettes along the frieze
    for(const s of[-1,1]){b(.3,.56,.12,ls,s*2.15,ct+.65,wc+.56);add(new THREE.CylinderGeometry(.16,.16,.34,12).rotateZ(PI/2),ls,...p(s*2.15,L+ct+1.12,wc+.6),{ry});add(new THREE.CylinderGeometry(.11,.11,.34,12).rotateZ(PI/2),ls,...p(s*2.15,L+ct+.72,wc+.6),{ry})}
    const Rz=[];for(const u of[-6.1,-5.9,-5.7,-1.85,1.85,5.7,5.9,6.1])Rz.push([...p(u,L+ct+.93,wc+.55),ry]);for(let u=-6.3;u<=6.31;u+=.42)Rz.push([...p(u,L+ct+1.33,wc+.66),ry,.8,.8,1]);inst(new THREE.CylinderGeometry(.14,.14,.04,14).rotateX(PI/2),ls,Rz)});
   carve('K  E  N  T',3.4,.46,...p(0,L+ct+.93,wc+.555),ry,240);
   // ---- middle doorway: faceted limestone, an arch with an iron fan, red doors, the motto over it
   plate([[-2.3,F],[2.3,F],[2.3,7.2],[-2.3,7.2]],[[-1.3,F],[-1.3,5.4],...arcPts(1.3,PI,0,20,0,5.4),[1.3,F]],.07,ls,...p(0,L,.035),{ry});
   const D=[];for(let k=0;k<10;k++){const y=F+k*.48;for(const s of[-1,1]){const w=k%2?.62:.9;D.push([...p(s*(1.36+w/2),L+y+.24,.07),ry,w,.46,.13])}}
   for(let k=0;k<4;k++)for(const s of[-1,1])D.push([...p(s*(1.36+.31+(k%2?.14:0)),L+5.4+.24,.07),ry,.62,.46,.13]);
   far(F2,()=>{for(let k=0;k<9;k++){if(k===4)continue;const a=(k+.5)/9*PI;add(PYR,ls,...p(Math.cos(a)*1.61,L+5.4+Math.sin(a)*1.61,.07),{ry,rz:a-PI/2,s:[.5+.06*(k%2),.54,.13]})}
    prism([[-.26,0],[.26,0],[.36,.56],[-.36,.56]],.26,ls,...p(0,L+5.4+1.2,.13),{ry});b(.84,.1,.34,ls,0,7.14,.17);add(new THREE.SphereGeometry(.13,10,8),ls,...p(0,L+7.28,.2),{s:[1.7,.7,.6]})});
   carve('IVS·EST·ARS·BONI·ET·AEQVI',3.05,.26,...p(0,L+7.5,.075),ry,150);
   const doors=(u,hw,dh,top,m)=>{for(const s of[-1,1]){b(hw-.02,dh,.07,m,u+s*hw/2,F,-.2);b(hw*.62,dh*.42,.03,pane,u+s*hw/2,F+dh*.46,-.155);b(hw-.1,.26,.02,brass,u+s*hw/2,F+.03,-.16);b(.05,.22,.05,brass,u+s*.07,F+1.05,-.14);b(.1,top-F,.12,m,u+s*(hw+.05),F,-.2)}b(2*hw+.2,.12,.12,m,u,F+dh,-.2);
    // iron lattice in the light over the doors
    for(let x=-hw+.3;x<hw;x+=.3)K.IR.push([...p(u+x,L+(F+dh+.12+top)/2,-.16),ry,.025,top-F-dh-.12,.025]);for(let y=F+dh+.42;y<top;y+=.3)K.IR.push([...p(u,L+y,-.16),ry,2*hw,.025,.025])};
   doors(0,.9,2.9,5.4,red);b(2.6,.14,.12,iron,0,5.33,-.14);far(F1,()=>{fan(f,0,5.47,1.26,10,-.14);for(const s of[-1,1])b(.34,4.75,.05,iron,s*1.12,F,-.18)});
   // the chandelier of the vestibule, seen through the glass
   far(F1,()=>{for(let i=0;i<7;i++){const a=i/7*6.283;add(new THREE.SphereGeometry(.075,8,6),globe,...p(Math.cos(a)*.34,L+4.35+Math.sin(a)*.12,-.26))}});
   // ---- side doorways: flat-headed, in the same faceted blocks, with a blank tablet above
   for(const s of[-1,1]){const u=s*4.025;plate([[-1.6,F],[1.6,F],[1.6,5.9],[-1.6,5.9]],[[-.95,F],[-.95,4.9],[.95,4.9],[.95,F]],.07,ls,...p(u,L,.035),{ry});
    for(let k=0;k<9;k++)for(const q of[-1,1])D.push([...p(u+q*(1.0+.31),L+F+k*.48+.24,.07),ry,.6,.46,.13]);for(let k=-3;k<=3;k++)D.push([...p(u+k*.46,L+5.4,.07),ry,.44,.9,.13]);
    doors(u,.8,2.7,4.9,red);far(F1,()=>{for(const q of[-1,1])b(.12,4.3,.05,iron,u+q*.89,F,-.12)});
    far(F2,()=>{b(2.5,.8,.06,ls,u,6.12,.03);for(const[w,h,du,dv]of[[2.66,.09,0,-.09],[2.66,.09,0,.8],[.09,.98,-1.29,-.09],[.09,.98,1.29,-.09]])b(w,h,.1,ls,u+du,6.12+dv,.05);b(.44,.14,.12,ls,u,6.92,.06);const D=[];let j=0;for(let y=6.02;y<7.16;y+=.135,j++)for(let i=0,x=-1.62;x<=1.63;x+=.13,i++)if((i+j)%2&&(Math.abs(x)>1.36))D.push([...p(u+x,L+y,0),ry,.11,.065,.06]);inst(U1,brk,D)})}
   far(F2,()=>inst(PYR,ls,D));
   // the iron gates of all three doors stand open: tall leaves of panels with a ring in a diamond, a lighter band at mid height
   far(F1,()=>{const J=[];const leaf=(u0,w0,u1,w1,h,n)=>{const at=(t,y)=>p(u0+(u1-u0)*t,L+F+y,w0+(w1-w0)*t),g=ry+Math.atan2(-(w1-w0),u1-u0);for(const t of[0,1])bar(at(t,.05),at(t,h),.03,iron,6);for(const t of[.18,.82])bar(at(t,.08),at(t,h-.05),.013,iron,4);
     for(let k=0;k<=n;k++)bar(at(0,.08+k*(h-.13)/n),at(1,.08+k*(h-.13)/n),k%n?.018:.03,iron,5);for(let k=0;k<n;k++){const a=.08+k*(h-.13)/n,c=a+(h-.13)/n,m=(a+c)/2,q=(c-a)*.24;for(const[t0,y0,t1,y1]of[[.18,a+q,.5,a],[.82,a+q,.5,a],[.18,c-q,.5,c],[.82,c-q,.5,c]])bar(at(t0,y0),at(t1,y1),.013,iron,4);J.push([...at(.5,m),g],[...at(.5,m),g,1.55,1.55,1]);bar(at(.18,m),at(.36,m),.012,iron,4);bar(at(.64,m),at(.82,m),.012,iron,4)}};
    for(const s of[-1,1]){leaf(s*1.32,.12,s*1.5,.98,4.75,6);for(const c of[-4.025,4.025])leaf(c+s*.98,.12,c+s*1.12,.86,4.2,5)}inst(new THREE.TorusGeometry(.1,.014,5,14),iron,J)});
   // ---- the platform at the east end: a granite face, a picket rail down the ramp, the book return, the emergency telephone under its blue lamp
   b(4.7,F+.12,.1,pink,-5.4,0,5.24);b(.1,F+.12,1.0,pink,-3.05,0,4.72);
   prism([[7.75,-.05],[13.65,-.05],[13.65,.12],[7.75,F+.12]],.1,pink,...p(0,L,5.24),{ry:0});
   {const pick=(u0,w0,y0,u1,w1,y1)=>{for(const h of[.14,1.0])bar(p(u0,L+y0+h,w0),p(u1,L+y1+h,w1),.022,iron,6);const len=Math.hypot(u1-u0,w1-w0),n=Math.round(len/.13);for(let k=0;k<=n;k++){const t=k/n,big=k%12===0||k===n;K.IR.push([...p(u0+(u1-u0)*t,L+y0+(y1-y0)*t+.56,w0+(w1-w0)*t),0,big?.045:.018,big?1.08:.86,big?.045:.018])}};
    pick(-3.05,5.2,F+.05,-7.75,5.2,F+.05);pick(-7.75,5.2,F+.05,-13.65,5.2,.05);pick(-3.05,4.05,F+.05,-3.05,5.2,F+.05);pick(-7.8,3.7,F,-13.65,3.7,0);sol(-7.8,-3.0,5.15,5.3,-1,1.7);sol(-13.65,-7.75,5.15,5.3,-1,1.6);sol(-3.1,-3.0,4.0,5.3,-1,1.7);sol(-13.65,-7.8,3.66,3.74,-1,1.6)}
   far(F1,()=>{const u=-4.5,w=4.62;b(1.0,1.12,.8,bin,u,F+.1,w);prism([[-.4,0],[.4,0],[.4,.16],[-.4,.3]],1.0,bin,...p(u,L+F+1.22,w),{ry:ry+PI/2});b(.62,.07,.02,dark,u,F+.98,w+.41);for(const q of[-.4,.4])for(const r of[-.3,.3])b(.06,.1,.06,iron,u+q,F,w+r);sol(u-.5,u+.5,w-.4,w+.4,0,F+1.4);
    decal((g,W,H)=>{g.fillStyle='#2b5aa0';g.font='700 40px Helvetica,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BOOK RETURN',W/2,H/2)},320,64,.74,.15,...p(u,L+F+.78,w+.415),ry,{far:F1});
    const q=-5.6;b(.09,2.5,.09,bin,q,F,4.75);b(.34,.42,.24,yel,q+.04,F+.55,4.78);b(.62,.04,.44,dark,q,F+2.52,4.75,{rx:-.35});add(new THREE.SphereGeometry(.085,12,8),blue,...p(q+.16,L+F+1.5,4.8));b(.2,.05,.05,bin,q+.08,F+1.4,4.78)});
   // the flood lamp over the middle door
   b(.5,.36,.3,iron,0,5.42,.3);b(.4,.26,.04,globe,0,5.45,.47);
   // floor block under the three thresholds, where the base course is cut
   b(11.6,F+1.5,.3,step,0,-1.5,-.15)}
  K.finish();
  // the grilled basement windows over Amsterdam Avenue, in the granite below the terrace line
  for(const z of[-22.6,-17.15,-11.7]){box(.1,2.7,2.3,smooth,128.03,.75,z);box(.06,2.2,1.7,pane,128.07,1,z);box(.2,.16,2.5,ls,128.08,.7,z);far(F1,()=>{const D=[];for(let k=-5;k<=5;k++)D.push([128.13,2.1,z+k*.15,0,.025,2.2,.025]);for(const y of[1.5,2.7])D.push([128.13,y,z,0,.025,.03,1.7]);inst(U1,iron,D)})}
  box(.24,.3,17,ls,128.06,4.0,-17.15);
  // chimney stacks and the plant on the roof (aerial photo)
  for(const x of[80.6,112])for(const z of[-21.6,-12.8])stack(x,z,27,3.6);for(const x of[78,83])box(3.6,1.1,1.8,plant,x,28.3,-15.6);
  far(F2,()=>{for(const x of[73,84.3,91.3,95.8,100.2,107,113,118.3])box(1.2,.3,1,copper,x,26.5,-24.2,{rx:-.42})});
 }
 // ================= Philosophy Hall =================
 {const Ph=hall({x0:110.3,x1:127.8,z0:-80.4,z1:-34.8,H:21.8,dy:.5,top:30.3,seed:11,st:'P'}),v=Ph.lv,F=.6,ud=0;
  // west front: four bays, the great doorway on the axis of the Thinker, four bays
  // every long front reads single, arch, single | pair, centre, pair | single, arch, single: quoins at the bars, smooth pilasters between
  const si={s1:'single',w:3.5},ar={s1:'arch',aw:1.22,pair:1,l:'p'},pa={s1:'pair2',pair:1,w:5.4},pb={...pa,s1:'pairE'},side=[si,ar,{...si,l:'p'}];
  const f=Ph.W([...side,{...pa,l:'q'},{w:7,l:'p',ns:1,pair:1,s1:{hw:1.65,y0:F,y1:v.S1},s2:'arch'},{...pa,l:'p'},{...si,l:'q'},ar,{...si,l:'p'}],{bal:1,gb:[[ud-1.65,ud+1.65]],g1:[[ud-1.65,ud+1.65]]});
  Ph.E([...side,{...pb,l:'q'},{...ar,w:7},{...pb,l:'p'},{...si,l:'q'},ar,{...si,l:'p'}]);
  const en=[{...si,w:3.9,tab:1},{...ar,w:6.3},{...si,w:3.9,tab:1,l:'p'}];Ph.N(en);Ph.S(en);Ph.roof();
  {const{p,b,pl,ry}=f,u=ud,sp=v.S2,r=1.65;
   // a lamp behind the great window at night
   b(2.1,v.S2-F-4.4,.01,lit,u,F+4.1,-.29);add(HALF,lit,...p(u,L+v.S2,-.283),{ry,s:[r,r,1]});b(2.1,1.0,.01,lit,u,F+2.7,-.29);
   // the arch itself rises through the second storey: cut it out of that row by hand
   f.row(v.S2,v.V0,[{u,hw:r,y0:v.S2,y1:v.S2,arch:1}],bk,u-3.5,u+3.5);
   // carved limestone frame with rosettes, a cartouche keystone, and two paterae in the brick
   for(const s of[-1,1]){b(.78,sp-1.5,.16,lsS,u+s*(r+.39),1.5,.08);b(.86,1.5-F,.2,pink,u+s*(r+.41),F,.1)}
   prism([...arcPts(r+.78,0,PI,28),...arcPts(r,PI,0,28)],.16,lsS,...p(u,L+sp,.08),{ry});
   prism([[-.3,0],[.3,0],[.44,1.15],[-.44,1.15]],.34,ls,...p(u,L+sp+r+.5,.17),{ry});b(.7,.14,.42,ls,u,sp+r+1.65,.21);add(new THREE.SphereGeometry(.24,10,8),ls,...p(u,L+sp+r+1.05,.36),{s:[1,1.5,.5]});
   far(F2,()=>{const Rz=[];for(let y=2.1;y<sp;y+=.86)for(const s of[-1,1])Rz.push([...p(u+s*(r+.39),L+y,.165),ry]);for(let k=1;k<8;k++){const a=k/8*PI;Rz.push([...p(u+Math.cos(a)*(r+.39),L+sp+Math.sin(a)*(r+.39),.165),ry])}inst(new THREE.CylinderGeometry(.17,.2,.03,14).rotateX(PI/2),ls,Rz);{const D=[];for(let y=2.34;y<sp-.4;y+=.86)for(const s of[-1,1])D.push([...p(u+s*(r+.39),L+y,.17),ry,1,1,.45]);inst(URN,ls,D)}
    for(const s of[-1,1]){add(new THREE.CylinderGeometry(.52,.56,.08,28).rotateX(PI/2),ls,...p(u+s*2.4,L+sp+2.2,.04),{ry});add(new THREE.TorusGeometry(.36,.05,6,24),ls,...p(u+s*2.4,L+sp+2.2,.08),{ry})}});
   // raised borders along the edges of the frame, and the scrolls on the iron bands
   far(F2,()=>{for(const s of[-1,1])for(const e of[.07,.71])b(.05,sp-1.62,.04,ls,u+s*(r+e),1.62,.175);for(const e of[.07,.71])add(new THREE.TorusGeometry(r+e,.028,5,40,PI),ls,...p(u,L+sp,.165),{ry})});
   far(F1,()=>{const D=[];for(let k=-7;k<=7;k++)D.push([...p(u+k*.21,L+sp-.15,-.13),ry]);for(let k=-5;k<=5;k++)D.push([...p(u+k*.2,L+F+3.92,-.14),ry]);inst(new THREE.TorusGeometry(.075,.014,5,14),iron,D);
    // slim openwork strips either side of each tall light, and the crest in the middle of the lower band
    for(const x of[-1.0,-.17,.17,1.0]){b(.02,sp-4.75,.03,iron,u+x,F+4.09,-.14);for(let y=F+4.4;y<sp-.4;y+=.42)add(new THREE.TorusGeometry(.05,.011,4,10),iron,...p(u+x-Math.sign(x)*.06,L+y,-.14),{ry})}add(PALM,iron,...p(u,L+F+4.05,-.12),{ry,s:[.8,.8,1]});
    for(const s of[-1,1])for(const[x,y,w,h]of[[.53,.42,.7,.62]])for(const[bw,bh,du,dv]of[[w,.03,0,0],[w,.03,0,h],[.03,h,-w/2,0],[.03,h,w/2,0]])b(bw,bh,.025,oak,u+s*x+du,F+y+dv,-.155)});
   // iron and glass: side grilles, a transom band, two tall lights, the fan; oak doors below
   const g=-.2;for(const s of[-1,1]){b(.5,1.25,.06,iron,u+s*(r-.25),F,g);b(.5,.3,.08,iron,u+s*(r-.25),sp-.62,g);b(.5,.1,.08,iron,u+s*(r-.25),F+3.75,g);b(.05,sp-F,.08,iron,u+s*(r-.03),F,g);b(.08,sp-F,.1,iron,u+s*(r-.54),F,g)}b(2*r,.3,.12,iron,u,sp-.3,g);b(2.2,.34,.1,iron,u,F+3.75,g);b(.16,sp-.3-F-4.09,.1,iron,u,F+4.09,g);
   far(F1,()=>{fan(f,u,sp+.02,r-.06,12,g);for(const s of[-1,1])for(let k=-2;k<=2;k++)b(.026,sp-F-1.5,.03,iron,u+s*(r-.25)+k*.07,F+1.2,g+.05)});
   for(const s of[-1,1]){b(1.03,2.65,.07,oak,u+s*.53,F,g);b(.62,1.0,.03,pane,u+s*.53,F+1.25,g+.045);b(.95,.26,.02,brass,u+s*.53,F+.03,g+.04);b(.05,.3,.05,brass,u+s*.1,F+1.0,g+.06)}b(2.2,.1,.1,oak,u,F+2.65,g);
   carve('PHILOSOPHY',2.5,.26,...p(u+3.78,L+1.32,.157),ry,150);
   far(F2,()=>{for(const q of[-3.05,3.05]){b(.2,.3,.2,iron,u+q,4.9,.27);b(.15,.2,.03,globe,u+q,4.93,.375)}});
   b(3.3,F+1.5,.3,step,u,-1.5,-.15);
   box(1.62,.03,6.8,step,109.5,L+F,-57.6);for(let i=0;i<3;i++)box(.36,.03,6.8,step,107.83+i*.35,L+.15*(i+1),-57.6);
   // the stoop: granite cheeks and a bronze rail up the middle
   const sol=(u0,u1,w0,w1,y0,y1)=>{const a=p(u0,0,w0),c=p(u1,0,w1);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2]),L+y0,L+y1)};
   for(const s of[-1,1]){b(.6,F+.48,2.75,pink,u+s*3.7,0,1.375);b(.7,.1,2.85,pink,u+s*3.7,F+.48,1.4);sol(u+s*3.7-.35,u+s*3.7+.35,0,2.85,-1,F+.6)}
   far(F1,()=>{tube([p(u,L+F+.95,.5),p(u,L+F+.95,1.5),p(u,L+.95,2.75)],.022,bronze,6);for(const[w,y]of[[.55,F],[1.5,F],[2.72,0]])bar(p(u,L+y,w),p(u,L+y+.95,w),.02,bronze,6)})}
  Ph.finish();for(const z of[-69.3,-50.1])stack(119,z,27.6,3.4);
 }
 // ================= the court =================
 // the Thinker's plinth: grey granite, a little under six feet (the bronze itself is placed in life.js)
 {const[x,z]=THINKER;box(1.9,.22,1.9,grey,x,L,z);box(1.62,.14,1.62,grey,x,L+.22,z);box(1.46,.98,1.46,grey,x,L+.36,z);box(1.6,.11,1.6,grey,x,L+1.34,z);solid(x-.95,x+.95,z-.95,z+.95,3,8)}
 // the north edge of Kent's brick terrace: two short balustrades by the walk, the hedge west of them
 for(const[a,b]of[[82.9,86.6],[107.3,109.8]]){box(b-a,.42,.5,lsS,(a+b)/2,L,-36.5);balus(a,-36.5,b,-36.5,L+.4,lsS);for(const x of[a-.38,b+.38]){box(.76,1.42,.76,lsS,x,L,-36.5);box(.92,.12,.92,ls,x,L+1.42,-36.5);box(.7,.1,.7,ls,x,L+1.54,-36.5);solid(x-.4,x+.4,-36.9,-36.1,L-1,L+1.6)}}
 // sloped cheeks at the ends of the lawn steps
 for(const x of[87.55,106.45])prism([[0,-.3],[1.6,-.3],[1.6,.1],[0,.66]],.42,lsS,x,L,-36.4,{ry:PI/2});
 // clipped hedges round the lawn and along the walk, and its ring of lamps (aerial photo)
 hedge(64.9,-37.6,82.1,-36.6,1.3,L);hedge(64.9,-53.3,65.7,-38.4,.8,L);hedge(66.6,-53.3,94,-52.5,.8,L);
 lamps([[66.4,-51.9],[79.4,-51.8],[94.7,-51.8],[94.5,-41.5],[79.3,-38.9],[66.5,-38.9]]);
 // black steel picnic tables on the brick, as on the terrace today
 far(F2,()=>{const L=LK;for(const[x,z]of[[68.6,-34.4],[74.2,-34.4],[80,-34.4],[85.6,-34.4]]){cyl(.62,.62,.04,iron,x,L+.74,z,20);cyl(.05,.05,.74,iron,x,L,z,8);cyl(.3,.34,.03,iron,x,L,z,12);for(let k=0;k<4;k++){const a=k*PI/2+PI/4,bx=x+Math.cos(a)*1.02,bz=z+Math.sin(a)*1.02;box(.95,.04,.3,iron,bx,L+.44,bz,{ry:-a+PI/2});bar([x+Math.cos(a)*.3,L+.2,z+Math.sin(a)*.3],[bx,L+.44,bz],.025,iron,5);bar([bx,L+.44,bz],[bx,L,bz],.025,iron,5)}solid(x-.6,x+.6,z-.6,z+.6,L-1,L+.8)}});
 // the court ends at a drop to Amsterdam Avenue: an iron rail closes it
 rail(127.75,-34.7,127.75,-33.5,LK,{h:1.1});rail(127.75,-29.8,127.75,-25.6,LK,{h:1.1});
 // the flight up between the halls: sloped limestone cheeks with an iron rail on each, one more rail up the middle
 for(const z of[-33.32,-29.98]){prism([[122.5,-.6],[127.9,-.6],[127.9,1.93],[126.3,1.93],[122.9,.55],[122.5,.55]],.4,lsS,0,LK,z);prism([[122.4,.55],[122.95,.55],[126.32,1.93],[127.95,1.93],[127.95,2.05],[126.28,2.05],[122.9,.67],[122.4,.67]],.5,ls,0,LK,z);addSolid([[122.5,z-.2],[127.9,z-.2],[127.9,z+.2],[122.5,z+.2]],LK-1,LK+2.6)}
 for(const z of[-33.32,-31.65,-29.98]){const m=z===-31.65,a=m?.075:.67,c=m?1.53:2.05,h=m?.95:.6;bar([122.9,LK+a+h,z],[126.3,LK+c+h,z],.025,iron,6);bar([126.3,LK+c+h,z],[127.85,LK+c+h,z],.025,iron,6);if(!m)bar([122.9,LK+a+h*.5,z],[126.3,LK+c+h*.5,z],.016,iron,5);for(let k=0;k<=3;k++){const x=122.9+k*3.4/3,y=LK+a+(c-a)*k/3;bar([x,y,z],[x,y+h,z],.02,iron,5)}}
 // the concrete ramp round the north end of Philosophy, with a kerb and an iron rail on each side, and the rails that close the ground beside it
 prism([[107.5,-.4],[127.9,-.4],[127.9,PZ-L],[127,PZ-L],[107.5,.01]],2.7,smooth,0,L,-84.05);
 for(const z of[-85.27,-82.83]){prism([[107.9,0],[127.9,1.8],[127.9,PZ-L+.16],[127,PZ-L+.16],[107.9,.2]],.26,lsS,0,L,z);
  const y=x=>L+Math.min(1,(x-107.5)/19.5)*(PZ-L)+.12;for(const h of[.5,.95]){bar([108,y(108)+h,z],[127,y(127)+h,z],.025,iron,6);bar([127,y(127)+h,z],[127.95,y(127)+h,z],.025,iron,6)}for(let k=0;k<=12;k++){const x=108+k*19/12;bar([x,y(x),z],[x,y(x)+.95,z],.022,iron,5)}
  addSolid([[108,z-.14],[128,z-.14],[128,z+.14],[108,z+.14]],L-1,PZ+1)}
 rail(127.75,-82.7,127.75,-80.5,L,{h:1.1});rail(127.75,-86,127.75,-85.45,L,{h:1.1});
 // slatted litter bins on the brick
 far(F2,()=>{const D=[];for(const[x,z]of[[87.9,-35.6],[107.0,-35.6],[121.6,-29.2]]){cyl(.27,.24,.78,dark,x,LK+.04,z,16);for(const[r,y]of[[.33,.86],[.31,.06],[.32,.46]])add(new THREE.TorusGeometry(r,.025,6,24).rotateX(PI/2),iron,x,LK+y,z);for(let k=0;k<20;k++){const a=k/20*6.283;D.push([x+Math.cos(a)*.31,LK+.46,z+Math.sin(a)*.31,-a,.02,.84,.05])}solid(x-.33,x+.33,z-.33,z+.33,LK-1,LK+.9)}inst(U1,iron,D)});
}
