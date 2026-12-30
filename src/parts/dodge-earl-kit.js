// Shared by the three halls of this corner (dodge-earl*.js): materials and a small set of tools for building a masonry front
// out of brick, limestone and real window reveals. It builds nothing by itself.
// The stone and copper recipes are the same as in kent-philosophy.js on purpose: equal recipes share one shader program.
import {THREE,add,box,inst,M4,decal,stone,plain,pmat,far,iron} from '../kit.js';
export const PI=Math.PI,F1=220,F2=320,F3=440;   // how far off small, middling and large detail is still drawn
export const bk=stone(0,'#694a41',{scale:.42,k:.7,bump:.8,flood:.13}),ls=stone(1,'#b9ab90',{flood:.1,k:.5,bump:.35}),lsS=stone(3,'#c0b399',{k:.45,bump:.2,flood:.13}),
 pink=stone(5,'#b8a68c',{scale:.2,k:.5,bump:.3,flood:.07}),grey=stone(5,'#9a9893',{scale:.16,k:.4,bump:.3}),
 // window glass with a little sky in it by day, lit rooms at night (the recipe of low.js)
 glass=pmat('lowglass',{params:{color:'#2b3338',roughness:.06,metalness:.25},body:'gAlb*=.75+.5*vn(vWP.xy*.35+vWP.z*.2);gE=mix(vec3(1.,.62,.3),vec3(1.,.8,.55),vn(vWP.xy*.4))*uNight*.6*(.45+.7*vn(floor(vWP.xz*.5)+floor(vWP.y*.35)));'}),
 sashM=plain('#cfc9b8',.7,0,'kpsash'),shadeM=plain('#d9cfb2',.95,0,'kpshade'),jm=plain('#6d6355',.95,0,'kpjoint'),brass=plain('#b08d3c',.35,.8,'kpbrass'),blk=plain('#15181a',.5,.4),paper=plain('#e8e6df',.7,0,'kpsash'),acM=plain('#55585a',.7,0,'kpsash'),
 domeM=stone(3,'#b9cdbc',{k:.45,bump:.2}),bandM=pmat('kpband',{params:{color:new THREE.Color('#b9ab90')},body:`
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;float hh=1.;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);hh=0.;}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 float cy=(uv.y-4.3)/.47,rw=floor(cy),fy=fract(cy);float jn=(1.-smoothstep(.02,.11,min(fy,1.-fy)))*hh;float tone=.95+.1*vn(vec2(rw*7.3,floor(uv.x*.25)));
 vec2 u2=uv*.35;gAlb*=alb(1,u2,.5)*mix(1.,tone,hh);vec4 n=nrm(1,u2,.35);gN=normalize(Nw*n.z+T*n.x+B*n.y+vec3(0.,(fy<.5?-1.:1.)*jn*.7,0.));gR=mix(.6,1.,n.w)*.9;
 float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;gAlb*=(.84+.26*st)*(1.-.5*jn);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*.1;`}),
 seam=c=>pmat('kpseam',{params:{color:new THREE.Color(c),roughness:.6},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u);float f=abs(fract(u/.6)-.5)*.6;float sm=smoothstep(.3-.05-fx,.3-.012,f);float lod=smoothstep(.4,.1,fx);
 float pat=vn(vec2(u*.9,vWP.y*.6)+3.);gAlb*=mix(.82,1.14,pat)*(.86+.24*vn(vWP.xz*.2));gAlb*=1.-.33*sm*lod;gR=.62;`}),
 cu=seam('#84ad9b'),cuPale=seam('#b9cfc0');   // Dodge's roof is much paler than Lewisohn's in the aerial photo
export const U1=new THREE.BoxGeometry(1,1,1),DISC=new THREE.CylinderGeometry(1,1,1,20).rotateX(PI/2),HR=new THREE.TorusGeometry(1,.04,4,18,PI);
export const PALM=(()=>{const s=new THREE.Shape([[-.26,0],[-.26,.1],[-.3,.26],[-.15,.3],[0,.52],[.15,.3],[.3,.26],[.26,.1],[.26,0]].map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});g.translate(0,0,-.025);return g})();
// a shell-shaped palmette, the ornament of the roof crests and of Earl's gable: SHELL is solid, CREST just its two faces
const fan=new THREE.Shape([[-.2,0],[-.2,.07],[-.31,.1],[-.33,.2],...Array.from({length:15},(_,i)=>{const a=PI*(1-i/14),r=.24+.09*Math.abs(Math.cos(a*3.5));return[Math.cos(a)*r*(1-.15*Math.sin(a)),.2+Math.sin(a)*r]}),[.33,.2],[.31,.1],[.2,.07],[.2,0]].map(p=>new THREE.Vector2(...p)));
export const SHELL=new THREE.ExtrudeGeometry(fan,{depth:.1,bevelEnabled:false}).translate(0,0,-.05);
export const CREST=(()=>{const a=new THREE.ShapeGeometry(fan).toNonIndexed(),p=a.attributes.position,n=p.count,P=[];for(const s of[1,-1])for(let i=0;i<n;i++){const j=s>0?i:i%3===1?i+1:i%3===2?i-1:i;P.push(p.getX(j),p.getY(j),s*.03)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g})();
export const arcPts=(r,a0,a1,n,cx=0,cy=0)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
// flat plate standing in its own x-y plane, d thick, centred on that plane
export const plate=(pts,d,m,x,y,z,o)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(...p))),{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return add(g,m,x,y,z,o)};
// a level slice of any outline [[x,z],...] between y0 and y1
export const ext=(pts,y0,y1,m,o)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-p[1]))),{depth:y1-y0,bevelEnabled:false});g.rotateX(-PI/2);return add(g,m,0,y0,0,o)};
// lettering cut out of its plane, so no ghost rectangle shows. L: lines of text
export const letters=(L,w,h,x,y,z,ry,px,o={})=>{const e=decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle=o.color||'#3a3228';L.forEach((t,i)=>{const q=Math.min(px,H/L.length*.86);g.font=`${o.weight||500} ${q}px ${o.font||"Georgia,'Times New Roman',serif"}`;try{g.letterSpacing=(q*(o.sp??.1))+'px'}catch{}g.fillText(t,W/2,H*(i+.5)/L.length,W-16)})},1024,Math.max(32,Math.round(1024*h/w)),w,h,x,y,z,ry,{far:o.far||F2});e.material.transparent=false;e.material.alphaTest=.4;return e};
// low hipped roof over a rectangle, eaves at y, ridge `rise` higher
export const hip=(x0,x1,z0,z1,y,rise,m)=>{const P=[],wx=x1-x0,wz=z1-z0,A=[x0,y,z0],B=[x1,y,z0],C=[x1,y,z1],D=[x0,y,z1];let R1,R2,F;
 if(wx>=wz){const r=wz/2;R1=[x0+r,y+rise,z0+r];R2=[x1-r,y+rise,z0+r];F=[[A,B,R2],[A,R2,R1],[D,C,R2],[D,R2,R1],[A,D,R1],[B,C,R2]]}else{const r=wx/2;R1=[x0+r,y+rise,z0+r];R2=[x0+r,y+rise,z1-r];F=[[A,D,R2],[A,R2,R1],[B,C,R2],[B,R2,R1],[A,B,R1],[D,C,R2]]}
 for(const[a,b,c]of F){const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);P.push(...a,...(ny>0?b:c),...(ny>0?c:b))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return add(g,m,0,0,0)};
// things repeated along the four sides of a rectangle set e metres out: f(x,z,ry)
export const round=(x0,x1,z0,z1,e,sp,f)=>{for(const[ax,az,bx,bz,ry]of[[x0-e,z0-e,x1+e,z0-e,PI],[x1+e,z0-e,x1+e,z1+e,PI/2],[x1+e,z1+e,x0-e,z1+e,0],[x0-e,z1+e,x0-e,z0-e,-PI/2]]){const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/sp));for(let k=0;k<n;k++){const t=(k+.5)/n;f(ax+(bx-ax)*t,az+(bz-az)*t,ry)}}};
// clipped hedge with an uneven, rounded surface (the box in the kit is dead flat)
export const HB=(w,h,d,seed=1)=>{const g=new THREE.BoxGeometry(w,h,d,Math.max(1,Math.round(w/.45)),2,Math.max(1,Math.round(d/.45))),p=g.attributes.position,N=(a,b,c)=>{const s=Math.sin(a*12.9+b*78.2+c*37.7+seed)*43758.5;return s-Math.floor(s)-.5};
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const X=Math.round(x*50)/50,Z=Math.round(z*50)/50,t=y>h*.4?1:0;p.setXYZ(i,x*(t?1-.09/w:1)+N(X,y,Z)*.07,y+(t?N(Z,X,y)*.07:0),z*(t?1-.09/d:1)+N(Z,y,X)*.07)}g.computeVertexNormals();return g};
// one hall: collects repeated pieces so they go out as a few instanced meshes
export function hall(seed=1){const FR=[],SH=[],AR=[],DK=[],JV=[],AC=[],PN=[],LS=[];const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 // a front: centre (cx,cz) on the wall face, turned by ry; u runs along it, y is absolute, w is out from the wall
 const face=(cx,cz,ry)=>{const p=M4(cx,cz,ry),b=(w,h,d,m,u,y,wo,o)=>box(w,h,d,m,...p(u,y,wo),o?{ry,...o}:{ry}),
  pl=(w,h,pr,m,u,y)=>b(w,h,pr+.3,m,u,y,(pr-.3)/2),         // plate standing pr proud of the wall
  I=(L,w,h,d,u,y,wo)=>L.push([...p(u,y+h/2,wo),ry,w,h,d]),
  band=(a,e,ya,yb,pr,m=ls)=>b(e-a,yb-ya,pr+.3,m,(a+e)/2,ya,(pr-.3)/2),
  // a storey of wall u0..u1, ya..yb with openings O=[{u,hw,y0,y1,arch}], .32 thick
  row=(u0,u1,ya,yb,O,m=bk,t=.32)=>{let a=u0;for(const q of O.slice().sort((s,r)=>s.u-r.u)){if(q.u-q.hw>a+.01)b(q.u-q.hw-a,yb-ya,t,m,(a+q.u-q.hw)/2,ya,-t/2);a=q.u+q.hw;if(q.y0>ya+.01)b(2*q.hw,q.y0-ya,t,m,q.u,ya,-t/2);
    if(q.arch)plate([[-q.hw,0],[-q.hw,yb-q.y1],[q.hw,yb-q.y1],...arcPts(q.hw,0,PI,16)],t,m,...p(q.u,q.y1,-t/2),{ry});else if(yb>q.y1+.01)b(2*q.hw,yb-q.y1,t,m,q.u,q.y1,-t/2)}
   if(u1>a+.01)b(u1-a,yb-ya,t,m,(a+u1)/2,ya,-t/2)},
  // painted sash with a meeting rail, and a blind drawn part way most of the time
  sash=(u,hw,y0,y1,k=1,wo=-.22)=>{const h=y1-y0;for(const s of[-1,1])I(FR,.08,h,.07,u+s*(hw-.04),y0,wo);I(FR,2*hw,.1,.07,u,y1-.1,wo);I(FR,2*hw,.1,.07,u,y0,wo);if(k){I(FR,2*hw,.07,.08,u,y0+h*.5,wo+.01);if(rnd()<.6){const sh=h*(.14+.42*rnd());I(SH,2*hw-.16,sh,.02,u,y1-.1-sh,wo-.04)}
    if(rnd()<.09){I(AC,.62,.42,.5,u,y0+.08,wo+.26)}}},
  // ring of voussoirs with radial joints
  ring=(u,y,r,ro,pr,m=ls,n=11)=>{plate([...arcPts(ro,0,PI,24),...arcPts(r,PI,0,24)],pr+.02,m,...p(u,y,pr/2),{ry});for(let k=1;k<n;k++){const a=k/n*PI;far(F1,()=>b(.022,ro-r-.02,.016,jm,u+Math.cos(a)*(r+ro)/2,y+Math.sin(a)*(r+ro)/2-(ro-r)/2,pr,{rz:a-PI/2}))}};
  return{p,ry,b,pl,I,band,row,sash,ring}};
 const finish=()=>{far(F1,()=>{const g=(L,m,q=U1)=>L.length&&inst(q,m,L);g(FR,sashM);g(SH,shadeM);g(AR,sashM,HR);g(DK,iron);g(JV,jm);g(AC,acM)});far(F2,()=>{if(PN.length)inst(DISC,ls,PN);if(LS.length)inst(U1,ls,LS)})};
 return{face,finish,rnd,FR,SH,AR,DK,JV,AC,PN,LS}}
// the bracketed torch lanterns beside the street doors: an iron basket crowned with spikes
export const torch=(x,y,z,ry,globe)=>{const p=M4(x,z,ry),c=(a,b,h,m,yy,s=6)=>add(new THREE.CylinderGeometry(a,b,h,s),m,...p(0,y+yy+h/2,.42),{ry});box(.1,.12,.42,iron,...p(0,y,.21),{ry});box(.16,.5,.06,iron,...p(0,y-.2,.03),{ry});c(.07,.05,.34,iron,.06);c(.13,.07,.1,iron,.38);c(.2,.13,.62,globe,.48);c(.25,.21,.07,iron,1.1);
 for(let i=0;i<6;i++){const a=i/6*2*PI,q=p(Math.cos(a)*.21,0,.42+Math.sin(a)*.21);box(.028,.64,.028,iron,q[0],y+.47,q[2],{ry});add(new THREE.ConeGeometry(.026,.36,4),iron,q[0]+(q[0]-p(0,0,.42)[0])*.18,y+1.32,q[2]+(q[2]-p(0,0,.42)[2])*.18)}};
