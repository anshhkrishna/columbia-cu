// Kent Hall and Philosophy Hall (McKim, Mead & White, 1910-11), the court between them and the Thinker's plinth.
// Both halls are rebuilt by hand in place of the survey blocks: plans and heights follow the city survey (Kent 62.6 x 16.7 m with
// its portico on the NORTH side, Philosophy 17.5 x 45.6 m with its arched door on the WEST side), the elevations follow photographs:
// pink granite base, dark red brick, banded limestone piers between the bays, a limestone belt over the second storey,
// flat-arch bands, a modillion cornice with a copper cresting and a low hipped copper roof.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,balus,decal,rail,lamps,hedge,far,lime,gran,smooth,step,glass,copper,bronze,iron,dark,globe,stone,plain,pmat,addSolid,groundAt} from '../kit.js';
export const drop=[/^Kent Hall$/,/^Philosophy Hall$/];
const L=4.3,PI=Math.PI,F1=240,F2=320,F3=440;   // how far off small, middling and large detail is still drawn
// ---- materials
const bk=stone(0,'#653529',{scale:.42,k:.9,bump:.8}),ls=stone(1,'#b9ab90',{flood:.1,k:.5,bump:.35}),lsS=stone(3,'#c0b399',{k:.45,bump:.2,flood:.13}),
 pink=stone(5,'#b39a8b',{scale:.2,k:.5,bump:.3,flood:.07}),grey=stone(5,'#9a9893',{scale:.16,k:.4,bump:.3}),
 sashM=plain('#cfc9b8',.7,0,'kpsash'),shadeM=plain('#d9cfb2',.95,0,'kpshade'),jm=plain('#7b7260',.95,0,'kpjoint'),brass=plain('#b08d3c',.35,.8,'kpbrass'),
 oak=stone(3,'#b58a52',{scale:.9,k:.6}),red=stone(3,'#6a2317',{scale:.9,k:.6}),
 // limestone piers cut with a channel at every course
 bandM=pmat('kpband',{params:{color:new THREE.Color('#b9ab90')},body:`
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;float hh=1.;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);hh=0.;}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 float cy=(uv.y-4.3)/.47,rw=floor(cy),fy=fract(cy);float jn=(1.-smoothstep(.02,.11,min(fy,1.-fy)))*hh;float tone=.95+.1*vn(vec2(rw*7.3,floor(uv.x*.25)));
 vec2 u2=uv*.35;gAlb*=alb(1,u2,.5)*mix(1.,tone,hh);vec4 n=nrm(1,u2,.35);gN=normalize(Nw*n.z+T*n.x+B*n.y+vec3(0.,(fy<.5?-1.:1.)*jn*.7,0.));gR=mix(.6,1.,n.w)*.9;
 float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;gAlb*=(.84+.26*st)*(1.-.5*jn);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*.1;`}),
 // standing-seam copper, gone green
 cu=pmat('kpseam',{params:{color:new THREE.Color('#84ad9b'),roughness:.6},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u);float f=abs(fract(u/.6)-.5)*.6;float sm=smoothstep(.3-.05-fx,.3-.012,f);float lod=smoothstep(.4,.1,fx);
 float pat=vn(vec2(u*.9,vWP.y*.6)+3.);gAlb*=mix(.82,1.14,pat)*(.86+.24*vn(vWP.xz*.2));gAlb*=1.-.33*sm*lod;gR=.62;`});
const U1=new THREE.BoxGeometry(1,1,1);
// incised lettering, cut out of its plane so no ghost rectangle shows
const carve=(t,w,h,x,y,z,ry,px)=>{const e=decal((g,W,H)=>{g.font=`500 ${Math.min(px,H*.82)}px Georgia,'Times New Roman',serif`;g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing=(px*.12)+'px'}catch{}g.fillStyle='#3a3228';g.fillText(t,W/2,H/2,W-20)},2048,Math.max(32,Math.round(2048*h/w)),w,h,x,y,z,ry,{far:F2});e.material.transparent=false;e.material.alphaTest=.45;return e};
// a four-sided point, 1 x 1 at the wall and 1 deep: the faceted blocks round Kent's doors
const PYR=(()=>{const g=new THREE.BufferGeometry(),c=[[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]],t=[[-.22,-.22,1],[.22,-.22,1],[.22,.22,1],[-.22,.22,1]],P=[];for(let i=0;i<4;i++){const j=(i+1)%4;P.push(...c[i],...c[j],...t[j],...c[i],...t[j],...t[i])}P.push(...t[0],...t[1],...t[2],...t[0],...t[2],...t[3]);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g})();
// the leaf of the copper cresting
const PALM=(()=>{const s=new THREE.Shape([[-.26,0],[-.26,.1],[-.3,.26],[-.15,.3],[0,.52],[.15,.3],[.3,.26],[.26,.1],[.26,0]].map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});g.translate(0,0,-.025);return g})();
const arcPts=(r,a0,a1,n,cx=0,cy=0)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
// a flat plate with one hole, standing in its own x-y plane, d thick
const plate=(pts,hole,d,m,x,y,z,o)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));if(hole)s.holes.push(new THREE.Path(hole.map(p=>new THREE.Vector2(...p))));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return add(g,m,x,y,z,o)};
// low hipped roof over a rectangle, eaves at y, ridge `rise` higher
const hip=(x0,x1,z0,z1,y,rise,m)=>{const P=[],wx=x1-x0,wz=z1-z0,A=[x0,y,z0],B=[x1,y,z0],C=[x1,y,z1],D=[x0,y,z1];let R1,R2,F;
 if(wx>=wz){const r=wz/2;R1=[x0+r,y+rise,z0+r];R2=[x1-r,y+rise,z0+r];F=[[A,B,R2],[A,R2,R1],[D,C,R2],[D,R2,R1],[A,D,R1],[B,C,R2]]}else{const r=wx/2;R1=[x0+r,y+rise,z0+r];R2=[x0+r,y+rise,z1-r];F=[[A,D,R2],[A,R2,R1],[B,C,R2],[B,R2,R1],[A,B,R1],[D,C,R2]]}
 for(const[a,b,c]of F){const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);P.push(...a,...(ny>0?b:c),...(ny>0?c:b))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return add(g,m,0,0,0)};

// ---- one hall: a rectangle x0..x1, z0..z1 of wall faces, H high above the terrace. dy lifts every storey (Philosophy's floors sit half a metre higher).
// The inside is one dark glass block; brick piers, limestone bands and trim are stacked in front of it so every window has a real reveal.
function hall({x0,x1,z0,z1,H,dy=0,top,seed=1}){
 const cx=(x0+x1)/2,cz=(z0+z1)/2,wx=x1-x0,wz=z1-z0,FR=[],SH=[],AR=[],IR=[];
 const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const rb=(e,ya,yb,m)=>box(wx+2*e,yb-ya,wz+2*e,m,cx,L+ya,cz);
 // storey lines above the terrace
 const B0=1.1+dy,S1=7.2+dy,S2=7.75+dy,V0=11.2+dy,V1=12.3+dy,S3=12.85+dy,S3b=17.4+dy,S4=17.8+dy,FZ=H-1.4,CP=1.7,SW=1.05;
 rb(-.3,-7,H,glass);addSolid([[x0-.4,z0-.4],[x1+.4,z0-.4],[x1+.4,z1+.4],[x0-.4,z1+.4]],L-8,L+H+4);
 const face=(fx,fz,ry,len,bays,fo={})=>{
  const p=M4(fx,fz,ry),b=(w,h,d,m,u,y,wo,e)=>box(w,h,d,m,...p(u,L+y,wo),e?{ry,...e}:{ry}),pl=(w,h,pr,m,u,y)=>b(w,h,pr+.3,m,u,y,(pr-.3)/2),h2=len/2;
  const free=len-2*CP,tw=bays.reduce((s,q)=>s+(q.w||0),0),nf=bays.filter(q=>!q.w).length,dw=nf?(free-tw)/nf:0;let u0=-h2+CP;const C=bays.map(q=>{const w=q.w||dw,c={...q,w,e0:u0,u:u0+w/2+(q.du||0)};u0+=w;return c});
  // a band the length of the face, pr proud of the brick, broken at gaps [[u0,u1],...]
  const band=(ya,yb,pr,m,gaps=[])=>{let a=-h2-pr;for(const[g0,g1]of[...gaps,[h2+pr,0]]){if(g0>a+.01)pl(g0-a,yb-ya,pr,m,(a+g0)/2,ya);a=g1}};
  // one storey of wall from ya to yb with openings O=[{u,hw,y0,y1,arch}]: piers between them, aprons below, heads above (cut to a half-round where arch is set)
  const row=(ya,yb,O,m=bk,e0=-h2+CP,e1=h2-CP)=>{let a=e0;for(const q of O.slice().sort((s,t)=>s.u-t.u)){if(q.u-q.hw>a+.01)b(q.u-q.hw-a,yb-ya,.3,m,(a+q.u-q.hw)/2,ya,-.15);a=q.u+q.hw;if(q.y0>ya+.01)b(2*q.hw,q.y0-ya,.3,m,q.u,ya,-.15);
    if(q.arch)prism([[-q.hw,0],[-q.hw,yb-q.y1],[q.hw,yb-q.y1],...arcPts(q.hw,0,PI,16)],.3,m,...p(q.u,L+q.y1,-.15),{ry});else if(yb>q.y1+.01)b(2*q.hw,yb-q.y1,.3,m,q.u,q.y1,-.15)}
   if(e1>a+.01)b(e1-a,yb-ya,.3,m,(a+e1)/2,ya,-.15)};
  // painted sash in an opening, and a blind half the time
  const sash=(u,hw,y0,y1,k=1)=>{const h=y1-y0;for(const s of[-1,1])FR.push([...p(u+s*(hw-.04),L+y0+h/2,-.24),ry,.08,h,.07]);FR.push([...p(u,L+y1-.05,-.24),ry,2*hw,.1,.07],[...p(u,L+y0+.05,-.24),ry,2*hw,.1,.07]);if(k)FR.push([...p(u,L+y0+h*.5,-.23),ry,2*hw,.07,.07]);
   if(k&&rnd()<.62){const sh=h*(.14+.42*rnd());SH.push([...p(u,L+y1-.1-sh/2,-.27),ry,2*hw-.16,sh,.02])}};
  // the fanned joints and keystone of a flat arch in a band ya..yb
  const flat=(u,hw,ya,yb)=>far(F1,()=>{const h=yb-ya;for(let k=-4;k<=4;k++){if(!k)continue;b(.026,h/Math.cos(k*.13)-.04,.016,jm,u+k*(hw+.5)/4.4,ya+.02,fo.vp??.058,{rz:-k*.13})}pl(.3,h+.06,.1,ls,u,ya-.03)});
  const O1=[],O2=[],O3=[],O4=[],ys=B0+.45,yp=B0+3.9;
  for(const c of C){const u=c.u,t=c.s1||'tab';
   // ground storey: a round-headed window, a small window under a tablet, a tablet alone, or whatever the caller cuts
   if(typeof t==='object'){O1.push({u,...t})}
   else if(t==='arch'||t==='pall'){const hw=c.aw||.85;O1.push({u,hw,y0:ys,y1:yp,arch:1});
    if(t==='pall')for(const s of[-1,1]){O1.push({u:u+s*(hw+.78),hw:.3,y0:ys,y1:yp-.5});far(F1,()=>sash(u+s*(hw+.78),.3,ys,yp-.5,0))}
    far(F3,()=>{pl(2*hw+(t==='pall'?3:.9),.18,.16,ls,u,ys-.18);for(const s of[-1,1])b(.32,yp-ys,.12,ls,u+s*(hw+.16),ys,.06);
     prism([...arcPts(hw+.34,0,PI,18),...arcPts(hw,PI,0,18)],.12,ls,...p(u,L+yp,.06),{ry});for(const s of[-1,1])b(.44,.2,.18,ls,u+s*(hw+.18),yp-.1,.09);
     prism([[-.15,0],[.15,0],[.25,.8],[-.25,.8]],.22,ls,...p(u,L+yp+hw-.06,.11),{ry});b(.56,.1,.28,ls,u,yp+hw+.74,.14)});
    far(F1,()=>{for(const s of[-1,1])FR.push([...p(u+s*(hw-.04),L+(ys+yp)/2,-.24),ry,.08,yp-ys,.07]);FR.push([...p(u,L+(ys+yp+hw)/2,-.24),ry,.08,yp+hw-ys,.07],[...p(u,L+yp,-.24),ry,2*hw,.09,.07],[...p(u,L+ys+.05,-.24),ry,2*hw,.1,.07]);AR.push([...p(u,L+yp,-.24),ry,hw-.04,hw-.04,1]);
     for(const a of[PI/4,PI*3/4])bar(p(u,L+yp,-.24),p(u+Math.cos(a)*hw,L+yp+Math.sin(a)*hw,-.24),.025,sashM,4)})}
   else if(t!=='none'){if(t==='tab'){O1.push({u,hw:.6,y0:ys,y1:yp-.7});far(F1,()=>sash(u,.6,ys,yp-.7));far(F3,()=>{pl(1.7,.16,.14,ls,u,ys-.16);pl(1.6,.26,.07,ls,u,yp-.7)})}
    far(F3,()=>{const ty=S1-1.9;pl(1.7,1.0,.05,ls,u,ty);for(const[w,h,du,dv]of[[1.86,.1,0,-.1],[1.86,.1,0,1],[.1,1.2,-.88,-.1],[.1,1.2,.88,-.1]])b(w,h,.1,ls,u+du,ty+dv,.07);b(.5,.14,.12,ls,u,ty+1.1,.08)})}
   // second storey: plain sashes under the flat-arch band
   if(c.s2!=='none'){const U=c.pair?[u-.78,u+.78]:[u],hw=c.pair?.6:c.ww||.75;for(const v of U){O2.push({u:v,hw,y0:S2,y1:V0});far(F1,()=>sash(v,hw,S2,V0))}flat(u,c.pair?1.4:hw,V0,V1)}
   // third storey: eared limestone architraves on a bracketed sill
   {const U=c.pair?[u-.78,u+.78]:[u],hw=c.pair?.6:c.ww||.72,y0=S3+.85,y1=S3b-.35,W=c.pair?1.56+2*hw:2*hw;for(const v of U){O3.push({u:v,hw,y0,y1});far(F1,()=>sash(v,hw,y0,y1))}
    far(F3,()=>{for(const s of[-1,1])b(.26,y1-y0,.1,ls,u+s*(W/2+.13),y0,.05);if(c.pair)pl(.36,y1-y0,.06,ls,u,y0);b(W+.92,.32,.12,ls,u,y1,.06);b(W+.52,.3,.1,ls,u,y1-.3,.05);b(W+1.1,.1,.2,ls,u,y1+.32,.1);b(W+.8,.18,.2,ls,u,y0-.18,.1);for(const s of[-1,1])b(.16,.3,.14,ls,u+s*(W/2+.1),y0-.48,.07);b(.3,.4,.15,ls,u,y1-.02,.075)})}
   // attic storey
   {const U=c.pair?[u-.78,u+.78]:[u],hw=c.pair?.6:c.ww||.72;for(const v of U){O4.push({u:v,hw,y0:S4,y1:FZ});far(F1,()=>sash(v,hw,S4,FZ))}flat(u,c.pair?1.4:hw,FZ,H-.8)}}
  row(B0,S1,O1);row(S2,V0,O2);row(S3,S3b,O3);row(S4,FZ,O4);
  band(-7,B0-.25,.12,pink,fo.gb);band(B0-.25,B0,.17,ls,fo.gb);band(S1,S2,.06,ls,fo.g1);band(S2-.09,S2,.13,ls,fo.g1);band(V0,V1,.05,ls);
  band(V1,V1+.2,.12,ls);band(V1+.2,V1+.4,.27,ls);band(V1+.4,S3,.4,ls);band(S3b,S4,.06,ls);band(S4-.08,S4,.13,ls);
  // banded piers at the corners and between the bays, in two tiers
  for(const s of[-1,1]){const u=s*(h2-CP/2+.07);pl(CP+.14,V1-B0,.14,bandM,u,B0);pl(CP+.14,FZ-S3,.14,bandM,u,S3)}
  for(let i=1;i<C.length;i++){const u=C[i].e0;if(!(C[i].ns&&C[i-1].ns)&&!(fo.nl&&(C[i].ns||C[i-1].ns)))pl(SW,V1-B0,.1,bandM,u,B0);pl(SW,FZ-S3,.1,bandM,u,S3)}
  return{p,b,pl,row,band,sash,C,ry}};
 const N=(bays,o)=>face(cx,z0,PI,wx,bays,o),S=(bays,o)=>face(cx,z1,0,wx,bays,o),E=(bays,o)=>face(x1,cz,PI/2,wz,bays,o),W=(bays,o)=>face(x0,cz,-PI/2,wz,bays,o);
 // ---- frieze, modillion cornice, copper gutter with its cresting, hipped roof
 const roof=()=>{rb(.05,FZ,H-.8,ls);rb(.16,H-.8,H-.66,ls);rb(.2,H-.66,H-.46,ls);rb(.82,H-.34,H-.16,ls);rb(.95,H-.16,H,ls);rb(.36,H-.46,H-.34,ls);
  const ring=(e,sp,f)=>{for(const[ax,az,bx,bz,ry]of[[x0-e,z0-e,x1+e,z0-e,PI],[x1+e,z0-e,x1+e,z1+e,PI/2],[x1+e,z1+e,x0-e,z1+e,0],[x0-e,z1+e,x0-e,z0-e,-PI/2]]){const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/sp));for(let k=0;k<n;k++){const t=(k+.5)/n;f(ax+(bx-ax)*t,az+(bz-az)*t,ry)}}};
  far(F2,()=>{const D=[];ring(.27,.3,(x,z,ry)=>D.push([x,L+H-.56,z,ry,.16,.18,.16]));inst(U1,ls,D)});
  far(F3,()=>{const D=[];ring(.58,.8,(x,z,ry)=>D.push([x,L+H-.44,z,ry,.26,.2,.5]));inst(U1,ls,D)});
  rb(.98,H,H+.1,copper);for(const[w,d,x,z]of[[wx+2.04,.07,cx,z0-.99],[wx+2.04,.07,cx,z1+.99],[.07,wz+2.04,x0-.99,cz],[.07,wz+2.04,x1+.99,cz]])box(w,.42,d,copper,x,L+H+.08,z);
  far(F3,()=>{const D=[];ring(.99,.62,(x,z,ry)=>D.push([x,L+H+.5,z,ry]));inst(PALM,copper,D)});
  hip(x0-.9,x1+.9,z0-.9,z1+.9,L+H+.3,top-(L+H+.3),cu)};
 const finish=()=>{far(F1,()=>{inst(U1,sashM,FR);inst(U1,shadeM,SH);if(AR.length)inst(new THREE.TorusGeometry(1,.035,4,16,PI),sashM,AR);if(IR.length)inst(U1,iron,IR)})};
 return{N,S,E,W,roof,finish,rb,IR,lv:{B0,S1,S2,V0,V1,S3,S3b,S4,FZ}}}

// an iron fan grille: spokes and rings in a half-round of radius r, in the frame f
const fan=(f,u,y,r,n,wo)=>{for(let i=0;i<=n;i++){const a=i/n*PI;bar(f.p(u+Math.cos(a)*r*.22,L+y+Math.sin(a)*r*.22,wo),f.p(u+Math.cos(a)*r,L+y+Math.sin(a)*r,wo),.02,iron,5)}for(const k of[.22,.62,1])add(new THREE.TorusGeometry(r*k,.025,5,28,PI),iron,...f.p(u,L+y,wo),{ry:f.ry});
 for(let i=0;i<n;i++){const a=(i+.5)/n*PI;add(new THREE.TorusGeometry(r*.1,.014,4,12),iron,...f.p(u+Math.cos(a)*r*.81,L+y+Math.sin(a)*r*.81,wo),{ry:f.ry})}};
// a stone chimney stack through the roof
const stack=(x,z,y,h,w=1.5)=>{box(w,h,w,bk,x,y,z);box(w+.24,.22,w+.24,ls,x,y+h,z);box(w+.06,.16,w+.06,ls,x,y+h+.22,z);box(w-.5,.1,w-.5,dark,x,y+h+.34,z)};

export const slabs=[
 // Kent: the portico floor four risers above the brick, and its steps
 {x0:88.7,x1:104.3,z0:-29.4,z1:-25.5,y0:4.9},{x0:90,x1:103,z0:-30.45,z1:-29.4,y0:4.375,y1:4.825,ax:'z',steps:3},
 // Philosophy: the stoop at the west door
 {x0:108.7,x1:110.3,z0:-60.4,z1:-53.6,y0:4.9},{x0:107.65,x1:108.7,z0:-60.4,z1:-53.6,y0:4.375,y1:4.825,ax:'x',steps:3}];

export function paint(g,{R,Gs,Br,Gn,Cn}){
 // the brick court between the halls, the lawn panels and the pale walks through them (2024 aerial photo)
 R(Br,61,-36.4,128,-25.5);R(Br,103,-56,110.3,-34.8);R(Gs,64.6,-52.5,93.9,-37.7);R(Gs,82.5,-37.7,86.8,-36.3);R(Gs,97.1,-52.5,102.4,-36.3);
 R(Cn,61.5,-55,103,-53.5);R(Cn,94.1,-53.5,96.9,-38.8);R(Gn,86.8,-38.8,98,-36.2);R(Gs,85.3,-78,102.9,-55.2);
 R(Gn,88.7,-30.5,104.3,-25.5);R(Gn,107.6,-60.4,110.3,-53.6)}

export default function build(){
 // ================= Kent Hall =================
 {const K=hall({x0:65.2,x1:127.8,z0:-25.5,z1:-8.8,H:21.3,top:29.8,seed:5}),A={s1:'arch'},T={s1:'tab'},v=K.lv,F=.6;
  const six=[T,A,T,A,T,A],door={w:4.8,ns:1,du:-.25,s1:{hw:.95,y0:F,y1:4.9}};
  // north front: six bays, the portico's three, six bays
  const f=K.N([...six,{...door,du:.25},{w:5.2,ns:1,s1:{hw:1.3,y0:F,y1:5.4,arch:1}},door,...six.slice().reverse()],{gb:[[-5.7,-3.8],[-1.3,1.3],[3.8,5.7]],nl:1});
  const fs=K.S([T,A,T,A,T,A,T,A,A,T,A,T,A,T,A,T]),tb={s1:'tabonly'},end=[tb,{s1:'pall',aw:1.05},tb],fe=K.E(end),fw=K.W(end);
  K.roof();
  // the College Walk side comes down a full storey lower: a granite basement with a ledge at the terrace line
  {const O=fs.C.map(c=>({u:c.u,hw:.7,y0:-4.4,y1:-2}));fs.row(-7,-1.5,O,pink);fs.band(-.32,0,.34,pink);fs.band(-.5,-.32,.22,pink);far(F1,()=>{for(const q of O)fs.sash(q.u,q.hw,q.y0,q.y1,0)})}
  // the east window of the Starr reading room: stained glass (Justice, 1913) behind the middle arch
  {const hw=1.05,y0=v.B0+.45,y1=v.B0+3.9+hw;decal((g,W,H)=>{g.fillStyle='#16242e';g.fillRect(0,0,W,H);const C=['#1f4257','#2a5a66','#5a4220','#80652c','#3f2a44','#1f3a32','#662c20','#8f7f58'];
    for(let j=0;j<22;j++)for(let i=0;i<10;i++){g.fillStyle=C[(i*7+j*3+((i*j)%5))%8];g.globalAlpha=.55+.4*((i*13+j*7)%5)/5;g.fillRect(i*W/10+2,j*H/22+2,W/10-4,H/22-4)}g.globalAlpha=1;
    // the standing figure in the middle light, under a round canopy
    g.fillStyle='#d8c58a';g.beginPath();g.ellipse(W/2,H*.3,W*.07,H*.035,0,0,7);g.fill();g.fillStyle='#b9c7c9';g.beginPath();g.moveTo(W*.5,H*.33);g.lineTo(W*.62,H*.86);g.lineTo(W*.38,H*.86);g.closePath();g.fill();g.fillStyle='#8a3a2a';g.fillRect(W*.34,H*.86,W*.32,H*.05);
    g.strokeStyle='#caa64a';g.lineWidth=5;g.beginPath();g.arc(W/2,H*.3,W*.2,PI,0);g.stroke();g.strokeStyle='#0c0f10';g.lineWidth=7;for(const x of[.33,.67]){g.beginPath();g.moveTo(W*x,0);g.lineTo(W*x,H);g.stroke()}g.lineWidth=4;for(let j=1;j<8;j++){g.beginPath();g.moveTo(0,H*j/8);g.lineTo(W,H*j/8);g.stroke()}},256,512,2*hw,y1-y0,...fe.p(0,L+(y0+y1)/2,-.21),fe.ry,{opaque:true,emissive:'#ffd9a0',glow:.3,far:F3})}
  // ---- the portico: four Ionic columns on pedestals, the frieze cut KENT, three doorways behind
  {const{p,b,ry}=f,X=[-6.9,-2.6,2.6,6.9],wc=3.1,cb=F+1.33,ch=8.45,ct=cb+ch,sol=(u0,u1,w0,w1,y0,y1)=>{const a=p(u0,0,w0),c=p(u1,0,w1);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2]),L+y0,L+y1)};
   for(const u of X){b(1.5,.24,1.5,ls,u,F,wc);b(1.3,.93,1.3,lsS,u,F+.24,wc);b(1.48,.16,1.48,ls,u,F+1.17,wc);sol(u-.75,u+.75,wc-.75,wc+.75,-1,cb)}
   cols(X.map(u=>{const q=p(u,0,wc);return[q[0],q[2]]}),.48,ch,lsS,L+cb);
   // cheek blocks of pink granite at the ends of the steps
   for(const s of[-1,1]){b(1.3,.9,2.2,pink,s*7.15,0,4.6);b(1.42,.12,2.32,pink,s*7.15,.9,4.6);sol(s*7.15-.7,s*7.15+.7,3.5,5.75,-1,1.1)}
   // antae on the wall behind the outer columns
   for(const s of[-1,1]){b(1.16,.3,.26,ls,s*6.9,F,.13);b(1,ct-F-.6,.18,lsS,s*6.9,F+.3,.09);b(1.12,.3,.26,ls,s*6.9,ct-.3,.13)}
   // entablature: architrave, frieze, dentils, cornice; the flat roof lands on the belt course of the wall
   b(14.9,.62,1.04,lsS,0,ct,wc);b(15.02,.1,1.14,ls,0,ct+.52,wc);b(14.86,.62,1,lsS,0,ct+.62,wc);for(const s of[-1,1]){b(1.04,.62,wc-.5,lsS,s*6.9,ct,(wc-.5)/2);b(1,.62,wc-.5,lsS,s*6.9,ct+.62,(wc-.5)/2)}
   b(13,.1,wc-.5,lsS,0,ct+.56,(wc-.5)/2);b(15.2,.16,wc+.72,ls,0,ct+1.24,(wc+.6)/2);b(16,.2,wc+1.1,ls,0,ct+1.52,(wc+1)/2);b(16.3,.14,wc+1.26,ls,0,ct+1.72,(wc+1.16)/2);b(16.1,.1,wc+1.1,cu,0,ct+1.86,(wc+1)/2);
   far(F2,()=>{const D=[];for(let u=-7.5;u<=7.5;u+=.3)D.push([...p(u,L+ct+1.46,wc+.6),ry,.16,.16,.14]);for(let w=.2;w<wc+.5;w+=.3)for(const s of[-1,1])D.push([...p(s*7.5,L+ct+1.46,w),ry,.14,.16,.16]);inst(U1,ls,D);
    // the scrolled consoles either side of the name, and the rosettes along the frieze
    for(const s of[-1,1]){b(.3,.56,.12,ls,s*2.75,ct+.65,wc+.56);add(new THREE.CylinderGeometry(.16,.16,.34,12).rotateZ(PI/2),ls,...p(s*2.75,L+ct+1.12,wc+.6),{ry});add(new THREE.CylinderGeometry(.11,.11,.34,12).rotateZ(PI/2),ls,...p(s*2.75,L+ct+.72,wc+.6),{ry})}
    const Rz=[];for(const u of[-6.6,-5.7,-4.8,-3.9,3.9,4.8,5.7,6.6])Rz.push([...p(u,L+ct+.93,wc+.51),ry]);inst(new THREE.CylinderGeometry(.14,.14,.04,14).rotateX(PI/2),ls,Rz)});
   carve('K  E  N  T',4.6,.5,...p(0,L+ct+.93,wc+.512),ry,170);
   // ---- middle doorway: faceted limestone, an arch with an iron fan, red doors, the motto over it
   plate([[-2.5,F],[2.5,F],[2.5,7.2],[-2.5,7.2]],[[-1.3,F],[-1.3,5.4],...arcPts(1.3,PI,0,20,0,5.4),[1.3,F]],.07,ls,...p(0,L,.035),{ry});
   const D=[];for(let k=0;k<10;k++){const y=F+k*.48;for(const s of[-1,1]){const w=k%2?.62:.9;D.push([...p(s*(1.36+w/2),L+y+.24,.07),ry,w,.46,.13])}}
   for(let k=0;k<4;k++)for(const s of[-1,1])D.push([...p(s*(1.36+.31+(k%2?.14:0)),L+5.4+.24,.07),ry,.62,.46,.13]);
   far(F2,()=>{for(let k=0;k<9;k++){if(k===4)continue;const a=(k+.5)/9*PI;add(PYR,ls,...p(Math.cos(a)*1.86,L+5.4+Math.sin(a)*1.86,.07),{ry,rz:a-PI/2,s:[.5+.14*(k%2),1.0,.13]})}
    prism([[-.26,0],[.26,0],[.42,1.25],[-.42,1.25]],.26,ls,...p(0,L+5.4+1.24,.13),{ry});b(.9,.12,.34,ls,0,7.86+.0,.17);add(new THREE.SphereGeometry(.2,10,8),ls,...p(0,L+8.06,.2),{s:[1.5,.8,.6]})});
   carve('IVS · EST · ARS · BONI · ET · AEQVI',4.3,.4,...p(0,L+7.48,.066),ry,118);
   const doors=(u,hw,dh,top,m)=>{for(const s of[-1,1]){b(hw-.02,dh,.07,m,u+s*hw/2,F,-.2);b(hw*.62,dh*.42,.03,glass,u+s*hw/2,F+dh*.46,-.155);b(hw-.1,.26,.02,brass,u+s*hw/2,F+.03,-.16);b(.05,.22,.05,brass,u+s*.07,F+1.05,-.14);b(.1,top-F,.12,m,u+s*(hw+.05),F,-.2)}b(2*hw+.2,.12,.12,m,u,F+dh,-.2);
    // iron lattice in the light over the doors
    for(let x=-hw+.3;x<hw;x+=.3)K.IR.push([...p(u+x,L+(F+dh+.12+top)/2,-.16),ry,.025,top-F-dh-.12,.025]);for(let y=F+dh+.42;y<top;y+=.3)K.IR.push([...p(u,L+y,-.16),ry,2*hw,.025,.025])};
   doors(0,.9,2.9,5.4,red);b(2.6,.14,.12,iron,0,5.33,-.14);far(F1,()=>{fan(f,0,5.47,1.26,10,-.14);for(const s of[-1,1])b(.34,4.75,.05,iron,s*1.12,F,-.18)});
   // the chandelier of the vestibule, seen through the glass
   far(F1,()=>{for(let i=0;i<7;i++){const a=i/7*6.283;add(new THREE.SphereGeometry(.075,8,6),globe,...p(Math.cos(a)*.34,L+4.35+Math.sin(a)*.12,-.26))}});
   // ---- side doorways: flat-headed, in the same faceted blocks, with a blank tablet above
   for(const s of[-1,1]){const u=s*4.75;plate([[-1.62,F],[1.62,F],[1.62,5.9],[-1.62,5.9]],[[-.95,F],[-.95,4.9],[.95,4.9],[.95,F]],.07,ls,...p(u,L,.035),{ry});
    for(let k=0;k<9;k++)for(const q of[-1,1])D.push([...p(u+q*(1.0+.31),L+F+k*.48+.24,.07),ry,.6,.46,.13]);for(let k=-3;k<=3;k++)D.push([...p(u+k*.46,L+5.4,.07),ry,.44,.9,.13]);
    doors(u,.8,2.7,4.9,red);far(F1,()=>{for(const q of[-1,1])b(.12,4.3,.05,iron,u+q*.89,F,-.12)});
    far(F2,()=>{b(2.5,.8,.06,ls,u,6.12,.03);for(const[w,h,du,dv]of[[2.66,.09,0,-.09],[2.66,.09,0,.8],[.09,.98,-1.29,-.09],[.09,.98,1.29,-.09]])b(w,h,.1,ls,u+du,6.12+dv,.05);b(.44,.14,.12,ls,u,6.92,.06)})}
   far(F2,()=>inst(PYR,ls,D));
   // the open iron gates folded back against the piers of the middle door
   far(F1,()=>{for(const s of[-1,1]){const a=[s*1.34,.06],c=[s*1.5,.74],at=t=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t];for(const t of[0,.5,1]){const q=at(t);bar(p(q[0],L+F+.05,q[1]),p(q[0],L+F+4.7,q[1]),.022,iron,5)}
     for(let k=0;k<=6;k++){const y=F+.1+k*.765;bar(p(...[a[0],L+y,a[1]]),p(c[0],L+y,c[1]),.016,iron,4);if(k<6){bar(p(a[0],L+y,a[1]),p(c[0],L+y+.765,c[1]),.01,iron,4);bar(p(c[0],L+y,c[1]),p(a[0],L+y+.765,a[1]),.01,iron,4);const q=at(.5);add(new THREE.TorusGeometry(.12,.012,4,12),iron,...p(q[0],L+y+.38,q[1]),{ry:ry+s*1.34})}}}});
   // the book return and its rail on the granite platform east of the steps
   far(F1,()=>{const wh=plain('#d9dad6',.5,.2,'kpbin');b(.72,1.05,.66,wh,-7.15,1.12,4.5);b(.76,.06,.7,wh,-7.15,2.17,4.5);b(.5,.07,.02,dark,-7.15,1.85,4.84);for(const q of[-.3,.3])for(const r of[-.26,.26])b(.05,.12,.05,iron,-7.15+q,1.02,4.5+r);
    for(const[u0,w0,u1,w1]of[[-7.76,3.55,-7.76,5.66],[-7.76,5.66,-6.54,5.66]]){for(const h of[.5,1])bar(p(u0,L+1.02+h,w0),p(u1,L+1.02+h,w1),.02,iron,5);for(const t of[0,.5,1])bar(p(u0+(u1-u0)*t,L+1.02,w0+(w1-w0)*t),p(u0+(u1-u0)*t,L+2.02,w0+(w1-w0)*t),.02,iron,5)}});
   // floor block under the three thresholds, where the base course is cut
   b(11.6,F+1.5,.3,step,0,-1.5,-.15)}
  K.finish();
  // chimney stacks and the plant on the roof (aerial photo)
  for(const x of[80.6,112])for(const z of[-21.6,-12.8])stack(x,z,27,3.6);for(const x of[78,83])box(3.6,1.1,1.8,plain('#b5a98e',.9,0,'kpplant'),x,28.3,-15.6);
  far(F2,()=>{for(const x of[73,84.3,91.3,95.8,100.2,107,113,118.3])box(1.2,.3,1,copper,x,26.5,-24.2,{rx:-.42})});
 }
 // ================= Philosophy Hall =================
 {const Ph=hall({x0:110.3,x1:127.8,z0:-80.4,z1:-34.8,H:21.8,dy:.5,top:30.3,seed:11}),A={s1:'arch'},T={s1:'tab'},v=Ph.lv,F=.6,ud=.6;
  // west front: four bays, the great doorway on the axis of the Thinker, four bays
  const wn={w:4.55},wsb={w:4.25},f=Ph.W([{...wn,...A},{...wn,...T},{...wn,...A},{...wn,...T,ns:1},{w:7,ns:1,s1:{hw:1.65,y0:F,y1:v.S1},s2:'none',ww:.9},{...wsb,...T,ns:1},{...wsb,...A},{...wsb,...T},{...wsb,...A}],{gb:[[ud-1.65,ud+1.65]],g1:[[ud-1.65,ud+1.65]]});
  const pr=q=>({...q,pair:1});Ph.E([A,T,A,T,A,T,A,T,A].map(pr));const tb={s1:'tabonly'},end=[tb,{s1:'pall',aw:1.05},tb];Ph.N(end);Ph.S(end);Ph.roof();
  {const{p,b,pl,ry}=f,u=ud,sp=v.S2,r=1.65;
   // the arch itself rises through the second storey: cut it out of that row by hand
   f.row(v.S2,v.V0,[{u,hw:r,y0:v.S2,y1:v.S2,arch:1}],bk,u-3.5,u+3.5);
   // carved limestone frame with rosettes, a cartouche keystone, and two paterae in the brick
   for(const s of[-1,1]){b(.78,sp-1.5,.16,lsS,u+s*(r+.39),1.5,.08);b(.86,1.5-F,.2,pink,u+s*(r+.41),F,.1)}
   prism([...arcPts(r+.78,0,PI,28),...arcPts(r,PI,0,28)],.16,lsS,...p(u,L+sp,.08),{ry});
   prism([[-.3,0],[.3,0],[.44,1.15],[-.44,1.15]],.34,ls,...p(u,L+sp+r+.5,.17),{ry});b(.7,.14,.42,ls,u,sp+r+1.65,.21);add(new THREE.SphereGeometry(.24,10,8),ls,...p(u,L+sp+r+1.05,.36),{s:[1,1.5,.5]});
   far(F2,()=>{const Rz=[];for(let y=2.1;y<sp;y+=.86)for(const s of[-1,1])Rz.push([...p(u+s*(r+.39),L+y,.165),ry]);for(let k=1;k<8;k++){const a=k/8*PI;Rz.push([...p(u+Math.cos(a)*(r+.39),L+sp+Math.sin(a)*(r+.39),.165),ry])}inst(new THREE.CylinderGeometry(.17,.2,.03,14).rotateX(PI/2),ls,Rz);
    for(const s of[-1,1]){add(new THREE.CylinderGeometry(.52,.56,.08,28).rotateX(PI/2),ls,...p(u+s*2.72,L+sp+2.05,.04),{ry});add(new THREE.TorusGeometry(.36,.05,6,24),ls,...p(u+s*2.72,L+sp+2.05,.08),{ry})}});
   // giant plain pilasters either side of the bay, on the pink granite base
   for(const s of[-1,1]){const x=u+s*3.5;pl(1.3,.34,.3,ls,x,v.B0);pl(1.1,v.V1-v.B0-.34,.2,lsS,x,v.B0+.34);pl(1.24,.5,.28,ls,x,v.V1-.5)}
   // iron and glass: side grilles, a transom band, two tall lights, the fan; oak doors below
   const g=-.2;for(const s of[-1,1]){b(.5,sp-F,.06,iron,u+s*(r-.25),F,g);b(.08,sp-F,.1,iron,u+s*(r-.54),F,g)}b(2*r,.3,.12,iron,u,sp-.3,g);b(2.2,.34,.1,iron,u,F+3.75,g);b(.16,sp-.3-F-4.09,.1,iron,u,F+4.09,g);
   far(F1,()=>{fan(f,u,sp+.02,r-.06,12,g);for(const s of[-1,1])for(let k=-2;k<=2;k++)b(.02,sp-F-1.6,.03,dark,u+s*(r-.25)+k*.07,F+1.2,g+.05)});
   for(const s of[-1,1]){b(1.03,2.65,.07,oak,u+s*.53,F,g);b(.62,1.0,.03,glass,u+s*.53,F+1.25,g+.045);b(.95,.26,.02,brass,u+s*.53,F+.03,g+.04);b(.05,.3,.05,brass,u+s*.1,F+1.0,g+.06)}b(2.2,.1,.1,oak,u,F+2.65,g);
   carve('PHILOSOPHY',2.5,.26,...p(u+4.45,L+1.86,.176),ry,150);
   b(3.3,F+1.5,.3,step,u,-1.5,-.15);
   // the stoop: granite cheeks and a bronze rail up the middle
   const sol=(u0,u1,w0,w1,y0,y1)=>{const a=p(u0,0,w0),c=p(u1,0,w1);solid(Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2]),L+y0,L+y1)};
   for(const s of[-1,1]){b(.6,F+.48,2.75,pink,u+s*3.7,0,1.375);b(.7,.1,2.85,pink,u+s*3.7,F+.48,1.4);sol(u+s*3.7-.35,u+s*3.7+.35,0,2.85,-1,F+.6)}
   far(F1,()=>{tube([p(u,L+F+.95,.5),p(u,L+F+.95,1.5),p(u,L+.95,2.75)],.022,bronze,6);for(const[w,y]of[[.55,F],[1.5,F],[2.72,0]])bar(p(u,L+y,w),p(u,L+y+.95,w),.02,bronze,6)})}
  Ph.finish();for(const z of[-69.3,-50.1])stack(119,z,27.6,3.4);
 }
 // ================= the court =================
 // the Thinker's plinth: grey granite, a little under six feet (the bronze itself is placed in life.js)
 {const x=106.5,z=-57;box(1.9,.22,1.9,grey,x,L,z);box(1.62,.14,1.62,grey,x,L+.22,z);box(1.46,.98,1.46,grey,x,L+.36,z);box(1.6,.11,1.6,grey,x,L+1.34,z);solid(x-.95,x+.95,z-.95,z+.95,3,8)}
 // the north edge of Kent's brick terrace: two short balustrades by the walk, the hedge west of them
 for(const[a,b]of[[82.9,86.4],[98.4,101.9]]){balus(a,-36.45,b,-36.45,L,lsS);for(const x of[a-.38,b+.38]){box(.76,1.06,.76,lsS,x,L,-36.45);box(.9,.12,.9,ls,x,L+1.06,-36.45);solid(x-.4,x+.4,-36.85,-36.05,L-1,L+1.2)}}
 hedge(64.8,-37.55,82.1,-36.55,.95);
 lamps([[85.7,-39.9],[99.1,-39.9]]);
 // black steel picnic tables on the brick, as on the terrace today
 far(F2,()=>{for(const[x,z]of[[71.5,-34.6],[77.5,-34.6]]){cyl(.62,.62,.04,iron,x,L+.74,z,20);cyl(.05,.05,.74,iron,x,L,z,8);cyl(.3,.34,.03,iron,x,L,z,12);for(let k=0;k<4;k++){const a=k*PI/2+PI/4,bx=x+Math.cos(a)*1.02,bz=z+Math.sin(a)*1.02;box(.95,.04,.3,iron,bx,L+.44,bz,{ry:-a+PI/2});bar([x+Math.cos(a)*.3,L+.2,z+Math.sin(a)*.3],[bx,L+.44,bz],.025,iron,5);bar([bx,L+.44,bz],[bx,L,bz],.025,iron,5)}solid(x-.6,x+.6,z-.6,z+.6,L-1,L+.8)}});
 // the court ends at a drop to Amsterdam Avenue: an iron rail closes it
 rail(127.75,-34.7,127.75,-25.6,L,{h:1.1});
}
