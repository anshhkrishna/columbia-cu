// Avery Hall (McKim, Mead & White, 1912), Fayerweather Hall and Schermerhorn Hall (same architects, 1896-97) and the brick plaza between them,
// which is the roof of the underground Avery library extension (1977). All three halls are rebuilt by hand in place of the survey blocks:
// plans, eaves (25.6) and roof planes follow the city survey, the fronts follow photographs, plaza and roof furniture the 2024 aerial photo.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,M4,cols,decal,rail,far,fwall,froof,lime,smooth,step,brick,dkb,copper,iron,dark,globe,alu,concrete,hedgeM,stone,plain,pmat,addSolid,terrain} from '../kit.js';
export const drop=[/^Avery Hall$/,/^Fayerweather Hall$/,/^Schermerhorn Hall$/];
const L=4.3,PI=Math.PI,V2=(x,y)=>new THREE.Vector2(x,y);
// ---- materials (same shader settings as the kit's, so they share its programs)
const bkA=stone(0,'#6d4e42',{scale:.42}),bkS=stone(0,'#5f4138',{scale:.42}),verd=stone(3,'#5f9180',{k:.5,bump:.2,rough:.65}),
 sashW=plain('#d3cfc0',.8),sashG=plain('#27382f',.8),shade=plain('#d5ccb2',.8),acM=plain('#b9b6aa',.8),oak=stone(3,'#70402a',{scale:.9,k:.6}),oakD=stone(3,'#63432d',{scale:.9,k:.6}),paper=plain('#cfccc2',.8),soil=stone(7,'#5a4a34',{scale:.9,k:.9,bump:1.2}),shrubM=stone(7,'#3f5626',{scale:.9,k:.9,bump:1.2}),tread=plain('#262422',.8),joint=plain('#6f6656',.8),rust=stone(7,'#7d5a35',{scale:.9,k:.9,bump:1.2}),
 // standing-seam copper, gone green: seams run down the slope
 seam=pmat('avseam',{params:{color:'#86b5a1',roughness:.62},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u);float f=abs(fract(u/.62)-.5)*.62;float sm=smoothstep(.31-.05-fx,.31-.012,f)*smoothstep(.4,.1,fx);
 gAlb*=mix(.84,1.12,vn(vec2(u*.9,vWP.y*.6)+3.))*(.86+.24*vn(vWP.xz*.2))*(1.-.35*sm);gR=.62;`});
// window glass: by day it mirrors sky and a broken skyline over a dim room, by night the lit rooms glow, brighter toward the ceiling. pane(0) is a room with the lights off.
const pane=lit=>pmat('avglass',{uniforms:{uL:{value:lit}},decl:'uniform float uL;',params:{color:'#0b1014',roughness:.12},body:`
 vec3 V=normalize(vWP-cameraPosition),q=reflect(V,Nw);vec2 w=vec2(abs(Nw.x)>.5?vWP.z:vWP.x,vWP.y);float up=step(.5,Nw.y);
 q.y+=(vn(w*1.3)-.5)*.09;q.xz+=(vn(w.yx*.9+7.)-.5)*.1;float f=.2+.8*pow(1.-abs(dot(V,Nw)),4.);
 float rim=.1+.3*vn(vec2(atan(q.z,q.x)*7.,1.));vec3 sky=mix(vec3(.66,.75,.86),vec3(.27,.46,.74),clamp(q.y*1.3,0.,1.));sky=mix(sky,vec3(.95),smoothstep(.45,.8,vn(q.xz/(abs(q.y)+.35)*2.))*.7);
 vec3 far=vec3(.15,.13,.11)*(.5+vn(q.xz*11.+q.y*9.));vec3 rf=mix(far,sky,smoothstep(rim-.05,rim+.05,q.y));
 vec3 room=mix(vec3(.012,.012,.013),vec3(.06,.052,.042),vn(w*.8+V.xz*1.5));
 float a=vn(floor(w*vec2(.29,.24))*1.7),c=smoothstep(0.,1.,fract((vWP.y-2.)*.18));
 gE=(rf*f*.55+room*.5)*(1.-uNight)+uNight*(uL*mix(vec3(1.,.55,.22),vec3(1.,.71,.4),a)*(.14+.28*a+.16*c)+(1.-uL)*vec3(.012,.014,.02));`});
const glz=pane(1),unlit=pane(0);
// ---- shapes
const plate=(pts,holes,d,m,x,y,z,o)=>{const s=new THREE.Shape(pts.map(p=>V2(...p)));for(const h of holes)s.holes.push(new THREE.Path(h.map(p=>V2(...p))));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return add(g,m,x,y,z,o)};
const rect=(u,w,y0,y1)=>[[u-w/2,y0],[u+w/2,y0],[u+w/2,y1],[u-w/2,y1]];
// round-headed opening: half-width r, springing at ys
const arch=(u,r,y0,ys,n=18)=>[[u-r,y0],[u+r,y0],...Array.from({length:n+1},(_,i)=>[u+Math.cos(PI*i/n)*r,ys+Math.sin(PI*i/n)*r])];
const oval=(u,y,a,b,n=28)=>Array.from({length:n},(_,i)=>[u+Math.cos(2*PI*i/n)*a,y+Math.sin(2*PI*i/n)*b]);
// roof planes: each a list of [x,y,z], wound either way
const roofs=(F,m)=>{const P=[];for(const f of F){const v=f.map(p=>V2(p[0],p[2]));for(const t of THREE.ShapeUtils.triangulateShape(v,[])){const[a,b,c]=t.map(i=>f[i]),up=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])>0;P.push(...a,...(up?b:c),...(up?c:b))}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return add(g,m,0,0,0)};
// several geometries in one, so a carved piece can be instanced
const fuse=L=>{const g=L.map(q=>q.index?q.toNonIndexed():q),n=g.reduce((t,q)=>t+q.attributes.position.count,0),o=new THREE.BufferGeometry();for(const k of['position','normal']){const A=new Float32Array(n*3);let i=0;for(const q of g){A.set(q.attributes[k].array,i);i+=q.attributes[k].array.length}o.setAttribute(k,new THREE.BufferAttribute(A,3))}return o};
const slab=(P,d)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(P.map(p=>V2(...p))),{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return g};
// Avery's antefix; and one 1.3 m length of the 1897 halls' cresting: a scalloped copper band with a crescent, a leaf rising from it, and a rosette (the relief is only drawn near by)
const PALM=slab([[-.3,0],[-.32,.2],[-.24,.34],[-.12,.36],[-.1,.5],[0,.58],[.1,.5],[.12,.36],[.24,.34],[.32,.2],[.3,0]],.12),
 CREST=slab([[-.65,0],[-.65,.4],[-.5,.49],[-.36,.47],[-.27,.33],[-.12,.25],[-.08,.42],[0,.62],[.08,.42],[.12,.25],[.27,.33],[.36,.47],[.5,.49],[.65,.4],[.65,0]],.1),
 RELIEF=fuse([new THREE.TorusGeometry(.25,.055,5,10,PI).rotateZ(PI).translate(0,.42,.07),new THREE.TorusGeometry(.13,.04,4,8,PI).rotateZ(PI).translate(0,.4,.07),...[-.65,.65].map(x=>new THREE.CylinderGeometry(.07,.09,.05,10).rotateX(PI/2).translate(x,.26,.06)),...[-.42,.42].map(x=>new THREE.BoxGeometry(.05,.4,.05).translate(x,.22,.06)),new THREE.SphereGeometry(.05,6,5).translate(0,.5,.07)]);
const UB=new THREE.BoxGeometry(1,1,1);
// carved letters, cut out of their plane so no pale rectangle shows round them. T is a list of lines; px of 1024 across
const carve=(T,w,h,x,y,z,ry,px,o={})=>{const e=decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle='#271f17';T.forEach((t,i)=>{const q=Math.min(px,H/T.length*.86);g.font=`500 ${q}px Georgia,'Times New Roman',serif`;try{g.letterSpacing=q*(o.sp??.1)+'px'}catch{}g.fillText(t,W/2,H*(i+.5)/T.length,W-12)})},1024,Math.max(32,Math.round(1024*h/w)),w,h,x,y,z,ry,o);e.material.alphaTest=.04;return e};
let Q,rnd;const reset=s=>{Q={quoin:[],mod:[],palm:[],crest:[],rib:[]};let k=s;rnd=()=>(k=(k*16807)%2147483647)/2147483647};
const flush=()=>{for(const[k,g,m,f]of[['quoin',UB,lime,450],['mod',UB,lime,260],['palm',PALM,copper,450],['crest',CREST,copper,450],['crest',RELIEF,copper,100],['rib',UB,copper,90]])if(Q[k].length)far(f,()=>inst(g,m,Q[k]))};

// ---- a wall face from a to b (outline listed clockwise seen from above). u runs to the viewer's right from the middle, y is above the terrace, o is outward.
function face(a,b,ca,cb,m){const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),ry=Math.atan2(dz/len,-dx/len),p=M4((a[0]+b[0])/2,(a[1]+b[1])/2,ry),holes=[];
 const F={len,ry,p,m,holes,ca,cb,
  at:(u,y,o)=>p(u,L+y,o),
  b:(w,h,d,m,u,y,o=0,e)=>box(w,h,d,m,...p(u,L+y,o),e?{ry,...e}:{ry}),
  // slab standing pr proud of the wall
  s:(w,h,pr,m,u,y)=>box(w,h,pr+.06,m,...p(u,L+y,(pr-.06)/2),{ry}),
  // moulding along the whole face, turning the outer corners. gaps: [[u0,u1],...] left open; only: [[u0,u1],...]
  run:(h,pr,m,y,{gaps=[],only}={})=>{const e0=-len/2-(cb?pr:0),e1=len/2+(ca?pr:0);let S=only||[[e0,e1]];for(const g of gaps)S=S.flatMap(([c,d])=>g[1]<=c||g[0]>=d?[[c,d]]:[[c,g[0]],[g[1],d]]).filter(s=>s[1]-s[0]>.05);for(const[c,d]of S)F.s(d-c,h,pr,m,(c+d)/2,y)},
  g:(geo,m,u,y,o,e={})=>add(geo,m,...p(u,L+y,o),{ry,...e}),
  pl:(pts,hs,d,m,o,e)=>plate(pts,hs,d,m,...p(0,L,o-d/2),{ry,...e}),
  hole:h=>holes.push(h),
  // alternating long and short stones. At an outer corner every stone runs to the arris and meets its neighbour round the corner
  quoin:(u,w,y0,y1,out=.1)=>{const q=Math.abs(u)+w/2>len/2-.15&&(u>0?ca:cb)?Math.sign(u):0,n=Math.round((y1-y0)/.5),h=(y1-y0)/n,E=len/2+out;const put=(wd,o,f)=>q?f(q*(E-o-(wd+E-o-len/2)/2),wd+E-o-len/2):f(u,wd);
   put(w-.12,.05,(c,d)=>F.s(d,y1-y0,out-.05,lime,c,y0));for(let i=0;i<n;i++)put(i%2?w-.18:w+.1,0,(c,d)=>Q.quoin.push([...p(c,L+y0+(i+.5)*h,out/2-.03),ry,d,h-.045,out+.06]))},
  wall:(H,y0=-.4)=>{const h=len/2;F.pl([[-h,y0],[h,y0],[h,H],[-h,H]],holes,.42,m,0);if(holes.length)F.b(len-.1,H-.9,.05,glz,0,.9,-.4)}};
 return F}
const faces=(pts,m)=>{const n=pts.length,X=(i)=>{const a=pts[(i+n-1)%n],b=pts[i],c=pts[(i+1)%n];return(b[0]-a[0])*(c[1]-b[1])-(c[0]-b[0])*(b[1]-a[1])>0};return pts.map((a,i)=>face(a,pts[(i+1)%n],X(i),X((i+1)%n),m))};

// window sash in a rectangular hole: frame, meeting rail, bars, a half-drawn shade, sometimes an air conditioner
function sash(F,u,y0,y1,w,{m=sashW,cols=1,rows=0,mid=.5,ac=0}={}){const h=y1-y0,o=-.22;for(const s of[-1,1])F.b(.09,h,.1,m,u+s*(w/2-.045),y0,o);F.b(w,.09,.1,m,u,y0,o);F.b(w,.1,.1,m,u,y1-.1,o);if(mid)F.b(w,.07,.12,m,u,y0+h*mid,o);
 far(150,()=>{for(let i=1;i<cols;i++)F.b(.07,h,.08,m,u-w/2+w*i/cols,y0,o);for(let i=1;i<rows;i++)F.b(w,.05,.07,m,u,y0+h*i/rows,o)});
 if(rnd()<.38)F.b(w-.1,h-.1,.02,unlit,u,y0+.05,-.355);
 const r=rnd();if(r<.6){const q=h*(.18+r*.7);F.b(w-.16,q,.02,shade,u,y1-.08-q,-.31)}
 if(ac&&rnd()<ac)far(170,()=>{const top=rnd()<.6,y=top?y1-.62:y0+.1;F.b(.7,.45,.5,acM,u,y,-.05);F.b(.58,.33,.02,dkb,u,y+.06,.21)})}
// swag panel, scroll bracket
const swag=(F,u,y,w,h)=>{F.s(w,h,.08,lime,u,y);far(110,()=>{F.b(w-.24,h-.24,.02,smooth,u,y+.12,.09);const t=new THREE.TorusGeometry(w*.24,.07,6,14,PI).rotateZ(PI);F.g(t,lime,u,y+h*.66,.11);for(const s of[-1,1]){F.g(new THREE.SphereGeometry(.09,8,6),lime,u+s*w*.24,y+h*.68,.12);F.b(.1,h*.4,.08,lime,u+s*w*.33,y+h*.25,.11)}F.g(new THREE.SphereGeometry(.12,8,6),lime,u,y+h*.4,.12)})};
const scroll=(F,u,y,h,w=.26,d=.42)=>{const s=[[0,0],[.1,.02],[.16,h*.1],[.13,h*.3],[.2,h*.52],[d,h*.72],[d+.04,h*.88],[d,h],[0,h]];const g=new THREE.ExtrudeGeometry(new THREE.Shape(s.map(q=>V2(...q))),{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(-PI/2);F.g(g,lime,u,y,0);far(80,()=>{for(const q of[-1,1]){F.g(new THREE.TorusGeometry(.12,.035,4,10).rotateY(PI/2),lime,u+q*w/2,y+h*.84,d-.12);F.g(new THREE.TorusGeometry(.075,.03,4,8).rotateY(PI/2),lime,u+q*w/2,y+h*.12,.08)}})};
// architrave round an opening, with a sill on two blocks
// stone lining of an opening, so no raw brick shows in the reveal
const lining=(F,u,y0,y1,w)=>{for(const s of[-1,1])F.b(.05,y1-y0,.3,lime,u+s*(w/2-.01),y0,-.13);F.b(w,.05,.3,lime,u,y1-.04,-.13)};
const frame=(F,u,y0,y1,w,{f=.4,sill=1}={})=>{lining(F,u,y0,y1,w);for(const s of[-1,1]){F.s(f,y1-y0+f,.12,lime,u+s*(w/2+f/2),y0);F.s(.12,y1-y0+f,.17,lime,u+s*(w/2+f-.06),y0)}F.s(w,f,.12,lime,u,y1);F.s(w+2*f,.12,.18,lime,u,y1+f-.1);if(sill){F.s(w+2*f+.16,.2,.26,lime,u,y0-.2);for(const s of[-1,1])F.s(f,.24,.18,lime,u+s*(w/2+f/2),y0-.44)}};
const hood=(F,u,y,w,pr=.45)=>{F.s(w-.24,.13,pr*.45,lime,u,y);F.s(w-.08,.15,pr*.8,lime,u,y+.13);F.s(w,.12,pr,lime,u,y+.28)};

// ---- Fayerweather and Schermerhorn share one elevation: base, tall ground floor, two brick storeys, belt, attic, modillion cornice
const EV=21.4;
const G={y0:1.75,y1:5.05};
function bay(F,u,{g='pil',m=sashW,ac=0,up=1,third=1,att=1}={}){
 if(g==='pil'){F.hole(rect(u,1.6,G.y0,G.y1));sash(F,u,G.y0,G.y1,1.6,{m,cols:2,rows:4,mid:.44,ac});lining(F,u,G.y0,G.y1,1.6);for(const s of[-1,1]){F.s(.36,3.55,.14,lime,u+s*1.0,1.55);F.s(.4,3.4,.26,lime,u+s*1.36,1.75);F.s(.5,.2,.32,lime,u+s*1.36,1.55);F.s(.5,.22,.34,lime,u+s*1.36,5.1)}F.s(2.3,.32,.12,lime,u,5.03);F.s(2.36,.22,.2,lime,u,1.55);F.s(3.2,.3,.24,lime,u,5.32);F.s(3.14,.5,.2,lime,u,5.62);hood(F,u,6.1,3.6,.5)}
 if(g==='con'){F.hole(rect(u,1.5,G.y0,G.y1));sash(F,u,G.y0,G.y1,1.5,{m,mid:.5,ac});frame(F,u,G.y0,G.y1,1.5,{f:.44});for(const s of[-1,1]){F.s(.3,3.9,.1,lime,u+s*1.36,1.6);scroll(F,u+s*1.36,4.75,1.15)}F.s(2.4,.42,.14,lime,u,5.48);hood(F,u,5.9,3.3,.55)}
 if(up){F.hole(rect(u,1.3,7.7,11));sash(F,u,7.7,11,1.3,{m,ac});frame(F,u,7.7,11,1.3);F.s(2.0,.3,.1,lime,u,11.4);hood(F,u,11.66,2.7,.42)}
 if(third){F.hole(rect(u,1.3,13.1,16.1));sash(F,u,13.1,16.1,1.3,{m,ac});frame(F,u,13.1,16.1,1.3)}
 if(att)attic(F,u,m,ac)}
const attic=(F,u,m,ac)=>{F.hole(rect(u,1.15,18.15,20.1));sash(F,u,18.15,20.1,1.15,{m,ac});lining(F,u,18.15,20.1,1.15);for(const s of[-1,1]){F.s(.4,2.35,.14,lime,u+s*.79,18);F.s(.48,.16,.2,lime,u+s*.79,20.1)}F.s(1.2,.25,.1,lime,u,20.1)};
// attic ornament between windows: stepped brick square (some with a stone), or a limestone medallion
const orn=(F,u,k,m)=>{if(k==='o'){far(260,()=>{F.g(new THREE.TorusGeometry(.42,.09,6,20),lime,u,19.15,.03);F.g(new THREE.CylinderGeometry(.36,.36,.06,24).rotateX(PI/2),lime,u,19.15,.02)})}far(260,()=>{for(const[w,o]of[[1.5,.05],[1.24,.02]])for(const s of[-1,1]){F.s(.1,w,o,m,u+s*(w/2-.05),19.15-w/2);F.s(w,.1,o,m,u,19.15+s*(w/2-.05)-.05)}if(k==='s')F.s(.4,.8,.05,lime,u,18.75)})};
const base=(F,gaps=[])=>{F.run(1.6,.2,lime,-.2,{gaps});F.run(.17,.26,lime,1.4,{gaps})};
const belt=(F,o)=>{F.run(.14,.12,lime,17.15,o);F.run(.18,.22,lime,17.3,o);F.run(.2,.38,lime,17.48,o);F.run(.36,.14,lime,17.66,o);far(120,()=>{const h=F.len/2;for(let u=-h+.1;u<h;u+=.24)Q.mod.push([...F.at(u,17.4,.17),F.ry,.13,.15,.2])})};
const cornice=(F,{only,frieze=1}={})=>{const o={only},S=only||[[-F.len/2-(F.cb?.6:-.4),F.len/2+(F.ca?.6:-.4)]];if(frieze)F.run(.42,.12,lime,20.28,o);F.run(.16,.24,lime,20.66,o);F.run(.12,.75,lime,21.08,o);F.run(.2,.88,lime,21.18,o);F.run(.2,.98,copper,21.36,o);F.run(.1,1.05,copper,21.54,o);
 for(const[c,d]of S){const n=Math.max(1,Math.round((d-c)/.72));for(let i=0;i<=n;i++)Q.mod.push([...F.at(c+(d-c)*i/n,20.95,.38),F.ry,.24,.25,.7]);const k=Math.max(1,Math.round((d-c)/1.3)),w=(d-c)/k;for(let i=0;i<k;i++)Q.crest.push([...F.at(c+w*(i+.5),21.6,.98),F.ry,w/1.3,1,1])}};
const hallFace=(F,bays,o={})=>{for(const u of bays)bay(F,u,o);if(o.orn)for(let i=1;i<bays.length;i++)orn(F,(bays[i]+bays[i-1])/2,o.orn,F.m);if(!o.nobase)base(F,o.gaps);const pd=o.ped;belt(F);if(!pd)cornice(F);const h=F.len/2;if(o.qa??F.ca)F.quoin(h-.5,1.02,1.57,17.1),F.quoin(h-.5,1.02,18.02,20.3);if(o.qb??F.cb)F.quoin(-h+.5,1.02,1.57,17.1),F.quoin(-h+.5,1.02,18.02,20.3);if(pd)pediment(F,pd);F.wall(EV)};
// gabled centre bay: brick tympanum, raking cornice with dentils, copper cresting up the slopes
function pediment(F,{hw,ap}){const y0=22.1,sl=(ap-y0)/hw,h=F.len/2;
 cornice(F,{only:[[-h-.95,-h+1.5],[h-1.5,h+.95]]});F.run(.24,.16,lime,20.5);F.run(.14,.26,lime,20.74);
 const chev=(t0,t1,d,m,w=hw)=>F.pl([[-w,ap-sl*w-t1],[0,ap-t1],[w,ap-sl*w-t1],[w,ap-sl*w-t0],[0,ap-t0],[-w,ap-sl*w-t0]],[],d+.4,m,d);
 F.pl([[-h,EV-.1],[h,EV-.1],[h,ap-sl*h-.6],[0,ap-.6],[-h,ap-sl*h-.6]],[],.42,F.m,0);
 chev(1.5,1.95,.1,lime,h);chev(1.05,1.55,.2,lime,h+.2);chev(.62,.95,.72,lime);chev(.4,.62,.85,lime);chev(.12,.42,.95,copper);chev(0,.14,1.03,copper);
 const n=Math.round(hw/.42);for(let i=-n;i<=n;i++){const u=i*hw/n;if(Math.abs(u)<h+.6)Q.mod.push([...F.at(u,ap-sl*Math.abs(u)-1.1,.34),F.ry,.2,.24,.55])}
 const k=Math.round(hw/1.25),w=hw/k,an=Math.atan(sl);for(const[g,f]of[[CREST,450],[RELIEF,100]])far(f,()=>{for(const q of[-1,1])for(let i=0;i<k;i++){const u=q*w*(i+.5);F.g(g,copper,u,ap-sl*Math.abs(u)-.06,1,{rz:-q*an,s:[w/Math.cos(an)/1.3,1,1]})}});Q.palm.push([...F.at(0,ap+.05,.98),F.ry,1.7,1.6,1.4])}

// ---- Schermerhorn
function schermerhorn(){reset(11);const m=bkS;
 const P=[[65.4,-196],[82.5,-196],[82.5,-195.3],[110.7,-195.3],[110.7,-200.1],[127.9,-200.1],[127.9,-189.9],[128.05,-189.9],[128.05,-177.4],[127.9,-177.4],[127.9,-171.4],[110.9,-171.4],[110.9,-173.8],[102.6,-173.8],[102.6,-173.3],[90.1,-173.3],[90.1,-173.8],[82.3,-173.8],[82.3,-171.4],[65.4,-171.4],[65.4,-177.4],[65.1,-177.4],[65.1,-189.9],[65.4,-189.9]];
 const F=faces(P,m),s={m:sashG,g:'con',orn:'b',ac:.12},W3=[-4.7,0,4.7];addSolid(P,L-9,L+26);
 hallFace(F[0],W3,s);hallFace(F[2],[-11,-5.5,0,5.5,11],s);hallFace(F[3],[0],{...s,qa:0,qb:0});F[4].wall(EV);
 hallFace(F[5],[-2.4,2.2],{...s,qa:0,qb:0});hallFace(F[7],[-4.1,0,4.1],{...s,ped:{hw:7.4,ap:25.65}});hallFace(F[9],[.2],s);hallFace(F[10],W3,s);hallFace(F[12],[-1.15],{...s,qa:0,qb:0});hallFace(F[16],[.9],{...s,qa:0,qb:0});hallFace(F[18],W3,s);hallFace(F[19],[-.2],{...s,qb:0});hallFace(F[21],[-4.1,0,4.1],{...s,ped:{hw:7.4,ap:25.65}});hallFace(F[23],[.2],{...s,qa:0});
 for(const i of[1,6,8,11,13,15,17,20,22]){const f=F[i];base(f);belt(f);if(f.len>.6)cornice(f);f.wall(EV)}
 // the entrance bay
 {const f=F[14];schermDoor(f);hallFace(f,[],{ped:{hw:7.45,ap:25.8},gaps:[[-2.15,2.15]]});}
 // apse on the north side (low, three storeys, flat copper roof)
 {const c=[96.1,-195.6],R=10.1,A=Array.from({length:11},(_,i)=>[c[0]-Math.cos(PI*i/10)*R,c[1]-Math.sin(PI*i/10)*R]);for(let i=0;i<10;i++)fwall(A[i],A[i+1],L-1,14.2,{L,kind:1,color:[.14,.075,.058],fh:4.2,bay:3.1,base:1.4});froof(A,13.9,{color:[.34,.42,.38]});addSolid(A,L-2,14.2);const r=(ro,ri,h,y,mm)=>{const sh=new THREE.Shape();sh.absarc(0,0,ro,0,PI);sh.absarc(0,0,ri,PI,0,true);const g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:32});g.rotateX(-PI/2);add(g,mm,c[0],y,c[1])};r(R+.35,R-.4,.35,13.9,lime);r(R+.5,R-.2,.16,14.25,copper);cyl(2.95,2.95,2.4,copper,c[0],14,c[1],40)}
 // roof
 const R=30.3,E=25.7;roofs([[[82.3,E,-173.8],[88.6,E,-173.8],[96.35,29.92,-180.6],[104.1,E,-173.8],[110.9,E,-173.8],[119,R,-182.1],[73.4,R,-182.1]],[[65.4,E,-196],[65.4,E,-191.1],[71.9,29.78,-183.65],[65.4,E,-176.2],[65.4,E,-171.4],[73.4,R,-179.8],[73.4,R,-187.7]],[[73.4,R,-186.8],[119,R,-186.8],[119,R,-182.1],[73.4,R,-182.1]],[[119,R,-186.8],[110.7,E,-195.3],[82.5,E,-195.3],[73.4,R,-186.8]],[[82.5,E,-196],[65.4,E,-196],[73.4,R,-187.7]],[[82.5,E,-195.3],[82.5,E,-196],[73.4,R,-187.7],[73.4,R,-186.8]],[[82.3,E,-171.4],[73.4,R,-179.8],[65.4,E,-171.4]],[[82.3,E,-171.4],[82.3,E,-173.8],[73.4,R,-182.1],[73.4,R,-179.8]],[[110.9,E,-171.4],[127.9,E,-171.4],[119,R,-179.8]],[[110.9,E,-173.8],[110.9,E,-171.4],[119,R,-179.8],[119,R,-182.1]],[[127.9,E,-171.4],[127.9,E,-176.2],[121.4,29.78,-183.65],[127.9,E,-191.1],[127.9,E,-200.1],[119,R,-200.1],[119,R,-179.8]],[[110.7,E,-195.3],[110.7,E,-200.1],[119,R,-200.1],[119,R,-186.8]],
  [[88.6,E,-173],[96.35,29.92,-173],[96.35,29.92,-180.6],[88.6,E,-173.8]],[[104.1,E,-173],[96.35,29.92,-173],[96.35,29.92,-180.6],[104.1,E,-173.8]],[[65,E,-176.2],[65,29.78,-183.65],[71.9,29.78,-183.65],[65.4,E,-176.2]],[[65,E,-191.1],[65,29.78,-183.65],[71.9,29.78,-183.65],[65.4,E,-191.1]],[[128,E,-176.2],[128,29.78,-183.65],[121.4,29.78,-183.65],[127.9,E,-176.2]],[[128,E,-191.1],[128,29.78,-183.65],[121.4,29.78,-183.65],[127.9,E,-191.1]]],seam);
 // copper ventilators and skylights, placed from the aerial photo
 for(const[x,z,w,d,y0,y1]of[[89.7,-190.5,2.9,2.4,26.5,31],[105.9,-190.5,2.9,2.4,26.5,31],[97.1,-189.4,3.3,4,26.5,32],[118.4,-190.4,2.6,2.6,28,31.8],[104.4,-184.6,2.9,2.1,30,31.4],[112.8,-184.6,3,2.2,30,31.4]]){box(w,y1-y0,d,copper,x,y0,z);box(w+.3,.14,d+.3,copper,x,y1,z);add(new THREE.ConeGeometry(.7071,1,4).rotateY(PI/4),copper,x,y1+.45,z,{s:[w+.2,.7,d+.2]});far(200,()=>{for(let i=0;i<5;i++)box(w*.8,.07,d+.06,dkb,x,y1-.95+i*.17,z)})}
 for(const[x,z,w,d]of[[89.6,-184.6,3.3,2.5],[97.6,-184.6,3.3,2.5]])box(w,.35,d,copper,x,30.2,z);
 {box(3.4,.4,2.6,copper,79.8,30.2,-184.8);box(3.1,.05,2.3,glz,79.8,30.6,-184.8);for(let i=0;i<4;i++)box(.07,.08,2.4,alu,78.4+i*.95,30.6,-184.8)}
 box(2.1,3.4,1.7,bkS,110.3,28.2,-187.6);box(2.4,.25,2,lime,110.3,31.6,-187.6);box(1.2,1.3,1.4,dkb,118.6,30.2,-184.9);
 flush()}
function schermDoor(f){const{b,s}=f,m=sashG;
 // windows either side of the door: tall staircase lights in deep frames, swag panels above, then two storeys
 for(const u of[-3.78,3.78]){f.hole(rect(u,1.35,1.9,5.2));sash(f,u,1.9,5.2,1.35,{m:smooth,mid:.42});frame(f,u,1.9,5.2,1.35,{f:.46,sill:0});s(2.3,.22,.2,lime,u,1.5);swag(f,u,5.98,1.8,.85);
  f.hole(rect(u,1.3,7.7,11));sash(f,u,7.7,11,1.3,{m});frame(f,u,7.7,11,1.3);f.hole(rect(u,1.3,13.1,16.1));sash(f,u,13.1,16.1,1.3,{m});frame(f,u,13.1,16.1,1.3);attic(f,u,m,0)}
 f.hole(rect(0,1.35,13.1,16.1));sash(f,0,13.1,16.1,1.35,{m});frame(f,0,13.1,16.1,1.35);attic(f,0,m,0);for(const u of[-2.05,2.05])orn(f,u,'b',f.m);
 // cartouche, date stone, inscription tablet
 f.g(new THREE.SphereGeometry(.42,14,10),lime,0,16.55,.12,{s:[.85,1.25,.55]});far(110,()=>{f.g(new THREE.TorusGeometry(.42,.09,6,18),lime,0,16.55,.2,{s:[.85,1.25,1]});for(const q of[-1,1])f.g(new THREE.TorusGeometry(.14,.05,6,12),lime,q*.36,17,.18)});
 s(2.4,.5,.06,lime,0,12.1);f.g(UB,smooth,0,12.35,.05,{s:[2.3,.38,.05]});carve(['ERECTED MDCCCXCVII'],2.2,.34,...f.at(0,12.35,.085),f.ry,85);
 s(3.9,2.4,.12,lime,0,8.95);s(4.5,.2,.34,lime,0,8.72);for(const q of[-1,1]){s(.42,2.3,.3,lime,q*1.85,8.92);s(.52,.18,.36,lime,q*1.85,11.1);s(.2,1.9,.2,lime,q*1.45,9.1)}s(4.1,.24,.3,lime,0,11.25);hood(f,0,11.45,4.75,.6);b(2.7,1.6,.04,smooth,0,9.3,.13);
 carve(['FOR THE ADVANCEMENT OF','NATURAL · SCIENCE'],2.55,.72,...f.at(0,10.4,.165),f.ry,82);carve(['“SPEAK TO THE EARTH','AND IT SHALL TEACH THEE”'],2.3,.5,...f.at(0,9.7,.165),f.ry,62);
 // doorway: two smooth Corinthian columns and their entablature
 f.hole(rect(0,2.1,.45,5.35));lining(f,0,.45,5.35,2.1);for(const q of[-1,1]){s(.34,5,.16,lime,q*1.22,.45);s(.16,5,.24,lime,q*1.34,.45);b(.95,.35,.95,lime,q*1.85,.4,.5);const[x,y,z]=f.at(q*1.85,.75,.5);lathe([[.001,0],[.46,0],[.47,.08],[.41,.14],[.4,.2],[.43,.26],[.37,.32],[.37,1.6],[.325,4.55],[.35,4.58],[.35,4.64],[.32,4.68],[.34,4.95],[.46,5.25],[.001,5.26]],lime,x,y,z,28);b(.9,.12,.9,lime,q*1.85,6.0,.5);s(1.05,5.6,.12,lime,q*1.8,.4);
  far(110,()=>{for(let r=0;r<2;r++)for(let i=0;i<8;i++){const a=i*PI/4+r*.39,R=.36+r*.03;f.g(new THREE.SphereGeometry(.1,6,5),lime,q*1.85+Math.sin(a)*R,5.62+r*.18,.5+Math.cos(a)*R,{s:[1,1.5,1]})}for(const e of[-1,1])f.g(new THREE.TorusGeometry(.09,.035,6,12),lime,q*1.85+e*.36,5.93,.93)})}
 s(2.1,.42,.16,lime,0,5.35);s(2.9,.72,.12,lime,0,5.4);b(4.7,.4,1.15,lime,0,6.1,.4);b(4.6,.62,1.05,lime,0,6.5,.4);b(4.9,.14,1.3,lime,0,7.1,.45);b(5.4,.14,1.75,lime,0,7.38,.6);b(5.6,.2,1.95,copper,0,7.5,.65);for(let i=0;i<14;i++)Q.mod.push([...f.at(-2.4+i*.37,7.3,1.15),f.ry,.16,.16,.22]);carve(['SCHERMERHORN'],3.3,.5,...f.at(0,6.8,.95),f.ry,107);
 // oak doors under a six-light transom
 b(2.1,.12,.16,oakD,0,3.05,-.2);b(2.1,.1,.14,oakD,0,4.45,-.2);b(.1,2.3,.12,oakD,0,3.05,-.2);for(const q of[-1,1]){b(.09,2.3,.12,oakD,q*1.0,3.05,-.2);b(.95,.75,.1,oakD,q*.5,.45,-.2);b(.95,.2,.1,oakD,q*.5,2.85,-.2);b(.14,1.7,.1,oakD,q*.1,1.2,-.2);b(.14,1.7,.1,oakD,q*.92,1.2,-.2);b(.9,.2,.02,plain0,q*.5,.5,-.14);b(.05,.4,.08,plain0,q*.14,1.55,-.1)}b(.05,2.4,.05,oakD,0,.45,-.2);
 far(45,()=>{for(const[u,y,w,h,k]of[[-.68,2.05,.2,.16,paper],[-.42,2.05,.2,.16,paper],[-.68,1.4,.18,.24,paper],[-.43,1.38,.18,.26,paper],[.33,2.1,.17,.22,plain1],[.6,2.1,.17,.22,paper],[.45,2.4,.3,.25,paper]])b(w,h,.012,k,u,y,-.24)});
 // clock: white dial in a wreathed stone ring, lit at night
 {const cy=22.5;f.g(new THREE.CylinderGeometry(1.12,1.12,.16,40).rotateX(PI/2),lime,0,cy,.06);f.g(new THREE.TorusGeometry(.92,.17,8,36),lime,0,cy,.15);far(130,()=>{for(let i=0;i<26;i++){const a=i*PI/13;f.g(new THREE.SphereGeometry(.13,6,5),lime,Math.cos(a)*.93,cy+Math.sin(a)*.93,.27)}for(const q of[-1,1])f.g(new THREE.TorusGeometry(.3,.09,6,14),lime,q*.55,21.3,.16)});s(2.5,.5,.12,lime,0,20.95);
  decal((g,W)=>{const c=W/2;g.fillStyle='#f0e2b4';g.beginPath();g.arc(c,c,c-2,0,7);g.fill();g.strokeStyle=g.fillStyle='#1c1812';g.lineWidth=4;g.beginPath();g.arc(c,c,c-8,0,7);g.stroke();g.font='600 32px Georgia';g.textAlign='center';g.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{g.save();g.translate(c,c);g.rotate(i*PI/6);g.fillText(t,0,-c+30);g.restore()});for(const[a,l,w]of[[PI*.36,68,8],[PI*1.72,46,11]]){g.lineWidth=w;g.beginPath();g.moveTo(c-Math.sin(a)*14,c+Math.cos(a)*14);g.lineTo(c+Math.sin(a)*l,c-Math.cos(a)*l);g.stroke()}},256,256,1.5,1.5,...f.at(0,cy,.2),f.ry,{emissive:'#ffdf9a',glow:.35,far:500})}
 // pedestals under the corner piers
 for(const[u,w]of[[-5.6,.85],[5.6,.85],[-1.85,.48],[1.85,.48]]){const[x,,z]=f.at(u,0,.5);solid(x-w,x+w,z-.5,z+.45,L-1,L+3)}
 for(const q of[-1,1]){b(1.75,.35,.95,lime,q*5.6,0,.2);b(1.5,1.35,.75,lime,q*5.6,.3,.15);b(1.7,.2,.95,lime,q*5.6,1.6,.2);b(.9,.9,.03,smooth,q*5.6,.5,.54)}}
const plain0=plain('#b08d3c',.35,.8);

// ---- Fayerweather
const FZ=[-10.2,10.2];
function fayerweather(){reset(5);const m=bkS,P=[[111,-160.5],[127.4,-160.5],[127.4,-150.1],[127.85,-150.1],[127.85,-125.4],[127.4,-125.4],[127.4,-115],[111,-115],[111,-125.4],[110.4,-125.4],[110.4,-150.1],[111,-150.1]],F=faces(P,m),s={ac:.4},W=[-4.6,0,4.6];addSolid(P,L-9,L+26);
 for(const i of[0,6])hallFace(F[i],W,{...s,orn:'o'});for(const i of[1,5,7,11])hallFace(F[i],[i===1||i===7?1.9-.5:-2.4,i===1||i===7?-2.4:1.9-.5],{...s,orn:'s',ac:i>6?.55:.3});
 for(const i of[3,9]){const f=F[i],{b,s:S}=f;for(const u of FZ){for(const q of[-1,1]){f.quoin(u+q*1.62,1.02,1.57,17.1);f.quoin(u+q*1.62,1.02,18.02,20.3)}attic(f,u,sashW,.4);const t=i===3?15.5:16.1;f.hole(rect(u,1.2,13.1,t));sash(f,u,13.1,t,1.2,{ac:.4});frame(f,u,13.1,t,1.2,{f:.36})}
  if(i===9)for(const u of FZ){
   f.g(new THREE.SphereGeometry(.3,12,8),lime,u,16.6,.16,{s:[.85,1.4,.6]});swag(f,u,11.45,1.95,1.0);
   // oval window on scrolls over the door
   f.hole(oval(u,9.75,.52,.88));{const t=new THREE.TorusGeometry(1,.17,8,32);t.scale(.66,1.02,1);f.g(t,lime,u,9.75,.07);f.b(1.04,.06,.08,sashW,u,9.72,-.2);far(140,()=>{for(const q of[-1,1]){f.g(new THREE.TorusGeometry(.24,.1,6,14),lime,u+q*.62,8.78,.12);f.g(new THREE.SphereGeometry(.13,8,6),lime,u+q*.3,8.72,.2)}})}
   S(2.5,1.15,.22,lime,u,7.35);f.b(1.9,.75,.03,smooth,u,7.52,.235);S(2.8,.16,.34,lime,u,8.45);for(const q of[-1,1])scroll(f,u+q*1.42,7.35,.9,.2,.3);
   // stone doorway: stepped architrave, lettered frieze between long scrolls, deep cornice
   f.hole(rect(u,1.45,.12,5.0));lining(f,u,.12,5,1.45);for(const q of[-1,1]){S(.34,4.9,.16,lime,u+q*.9,.1);S(.14,4.9,.24,lime,u+q*1.04,.1);S(.46,6.2,.1,lime,u+q*1.36,.1);scroll(f,u+q*1.36,4.55,1.95,.38,.6)}S(2.2,.42,.16,lime,u,5);S(2.3,.14,.24,lime,u,5.4);S(2.34,.85,.14,lime,u,5.55);hood(f,u,6.45,3.5,.7);S(3.5,.36,.92,lime,u,6.75);S(3.3,.14,.75,copper,u,7.11);carve(['FAYERWEATHER'],1.95,.42,...f.at(u,5.98,.2),f.ry,107);
   b(.05,2.9,.06,oakD,u,.12,-.25);b(1.45,.1,.16,oakD,u,3.0,-.25);b(1.45,.1,.14,oakD,u,4.88,-.25);for(const q of[-1,1]){b(.08,4.8,.14,oakD,u+q*.68,.12,-.25);b(.68,.95,.1,oakD,u+q*.35,.12,-.25);b(.68,.16,.1,oakD,u+q*.35,2.84,-.25);for(const e of[.07,.62])b(.11,1.9,.1,oakD,u+q*e,1.0,-.25);b(.04,.35,.08,plain0,u+q*.1,1.35,-.17)}
   b(2.9,.14,1.1,step,u,0,.4)}
  else{for(const u of FZ){// narrow bays: a small window, a carved square, a taller window, another square, and a carved shield over the top one
    f.hole(rect(u,1.05,2.1,4.3));sash(f,u,2.1,4.3,1.05,{});frame(f,u,2.1,4.3,1.05,{f:.34});f.hole(rect(u,1.1,7.7,10.5));sash(f,u,7.7,10.5,1.1,{ac:.3});frame(f,u,7.7,10.5,1.1,{f:.36});
    for(const y of[5.35,11.35]){S(1.5,1.25,.12,lime,u,y);far(110,()=>{b(1.1,.85,.02,smooth,u,y+.2,.13);f.g(new THREE.SphereGeometry(.26,10,8),lime,u,y+.62,.14,{s:[1,1.2,.5]});for(const q of[-1,1])f.g(new THREE.TorusGeometry(.13,.04,5,10),lime,u+q*.36,y+.72,.14)})}
    S(2.1,.14,.3,lime,u,15.9);S(1.3,.95,.1,lime,u,16.1);far(140,()=>{f.g(new THREE.SphereGeometry(.34,12,8),lime,u,16.6,.14,{s:[.85,1.25,.5]});for(const q of[-1,1])f.g(new THREE.TorusGeometry(.17,.05,5,12),lime,u+q*.44,16.4,.13)})}
   // carved trophies between the three middle windows
   for(const u of[-2.35,2.35]){S(1.1,3.2,.1,lime,u,13);far(140,()=>{b(.8,2.9,.02,smooth,u,13.15,.11);for(let k=0;k<5;k++)f.g(new THREE.SphereGeometry(.2,8,6),lime,u,13.5+k*.52,.12,{s:[k%2?1.5:.9,1.1,.5]})})}}
  hallFace(f,[-4.7,0,4.7],{orn:'o',ac:i>6?.5:.3,gaps:i===9?FZ.map(u=>[u-1.57,u+1.57]):[],qa:0,qb:0})}
 for(const i of[2,4,8,10]){base(F[i]);belt(F[i]);F[i].wall(EV)}
 const E=25.72,r1=[118.9,29.6,-133.1],r2=[118.9,29.6,-142.7];roofs([[[111,E,-125.4],[110.4,E,-125.4],[110.4,E,-150.1],[111,E,-150.1],[118.1,29.3,-142.7],[118.1,29.3,-133.1]],[[127.4,E,-125.4],[127.85,E,-125.4],[127.85,E,-150.1],[127.4,E,-150.1],[119.8,29.3,-142.7],[119.8,29.3,-133.1]],[[111,E,-150.1],[118.1,29.3,-142.7],r2,[118.9,29.6,-152.4],[111,E,-160.5]],[[127.4,E,-160.5],[118.9,29.6,-152.4],r2,[119.8,29.3,-142.7],[127.4,E,-150.1]],[[127.4,E,-125.4],[119.8,29.3,-133.1],r1,[118.9,29.6,-123.3],[127.4,E,-115]],[[118.9,29.6,-123.3],r1,[118.1,29.3,-133.1],[111,E,-125.4],[111,E,-115]],[[111,E,-160.5],[118.9,29.6,-152.4],[127.4,E,-160.5]],[[127.4,E,-115],[118.9,29.6,-123.3],[111,E,-115]]],seam);
 // plant room, chimneys, dormer vents
 box(6.2,3.2,9.7,concrete,118.9,27.7,-137.9);box(6.4,.2,9.9,alu,118.9,30.9,-137.9);box(1.4,.5,1,alu,117.6,31.1,-141.6);for(const z of[-149.9,-126.2]){box(1.8,3.2,1.1,bkS,119.2,28.6,z);box(2,.22,1.3,lime,119.2,31.8,z);for(const q of[-.5,.5])cyl(.17,.2,.45,bkA,119.2+q,32,z,10)}
 for(const[x,z,w]of[[113.4,-137.6,1.5],[125.1,-138.2,1.4]]){box(w,1.7,2.8,copper,x,26.4,z);add(new THREE.ConeGeometry(.7071,1,4).rotateY(PI/4),copper,x,28.4,z,{s:[w+.4,.6,3.1]})}
 flush()}

// ---- Avery: tall arched library windows, small second-floor windows, a limestone and glass drawing-room storey
const AE=21.3;
const fan=(F,u,r,y0,ys,m,o=-.2)=>{F.b(2*r,.12,.12,m,u,ys-.1,o);const pts=arch(u,r,ys,ys,18),in0=arch(u,r-.1,ys,ys,18);F.pl(pts,[in0.slice(2)],.1,m,o+.05);F.pl(arch(u,.19,ys,ys,10),[],.1,m,o+.05);far(150,()=>{for(let i=1;i<6;i++){const a=PI*i/6;F.b(r-.2,.045,.06,m,u+Math.cos(a)*(r*.5+.1),ys+Math.sin(a)*(r*.5+.1),o,{rz:a})}})};
function aveBay(F,u,mid){const m=F.m;
 if(!mid){const r=1.12,ys=4.75;F.hole(arch(u,1.72,1.02,ys));for(const[a,b2,o]of[[1.42,1.74,-.13],[r,1.44,-.26]]){const A=arch(u,b2,1.02,ys,18),B=arch(u,a,1.02,ys,18);const g=[A[0],...A.slice(2).reverse(),A[1],B[1],...B.slice(2),B[0]];F.pl(g,[],.2,m,o)}
  for(const s of[-1,1])F.b(.1,ys-1,.12,sashW,u+s*(r-.05),1.02,-.36);F.b(.12,ys-1,.12,sashW,u,1.02,-.36);F.b(2*r,.12,.14,sashW,u,1.02,-.36);F.b(2*r,.09,.12,sashW,u,2.95,-.36);fan(F,u,r,1,ys,sashW,-.36);F.b(3.5,.14,.3,lime,u,.9,-.1);const q=rnd();if(q<.5)F.b(2*r-.2,.6+q*2,.02,shade,u,ys-.7-q*2,-.385)}
 F.hole(rect(u,1.4,8,10.65));sash(F,u,8,10.65,1.4,{});F.s(1.85,.2,.16,lime,u,7.8);F.s(.34,.6,.1,lime,u,10.65);
 F.hole(rect(u,2.8,13.55,18.75));F.b(2.8,.5,.1,sashW,u,15.85,-.2);sash(F,u,13.55,15.85,2.8,{cols:0,mid:.52});sash(F,u,16.35,18.75,2.8,{cols:0,mid:.5});F.b(.2,5.2,.14,sashW,u,13.55,-.2);
 if(!mid)far(260,()=>F.s(2,.5,.06,lime,u,11.72))}
function aveFace(F,bays,{mid=[],gaps=[]}={}){const h=F.len/2,sp=bays[1]-bays[0];for(const u of bays)aveBay(F,u,mid.includes(u));
 F.run(.85,.22,lime,-.2,{gaps});F.run(.25,.14,lime,.65,{gaps});
 // flat band, lozenges, belt cornice
 F.run(.3,.1,lime,11.2);for(let i=1;i<bays.length;i++){const u=(bays[i]+bays[i-1])/2;if(mid.length&&Math.abs(u)<7)continue;far(260,()=>F.pl([[u-.62,11.97],[u,11.72],[u+.62,11.97],[u,12.22]],[],.12,lime,.06))}
 F.run(.22,.12,lime,12.4);F.run(.2,.25,lime,12.62);F.run(.2,.42,lime,12.82);F.run(.22,.16,lime,13.02);F.run(.3,.1,lime,13.24);
 // limestone piers of the top storey, framed panels
 for(let i=0;i<=bays.length;i++){const a=i?bays[i-1]+1.74:-h,b=i<bays.length?bays[i]-1.74:h;if(i&&i<bays.length){F.s(b-a,5.4,.1,lime,(a+b)/2,13.5);F.s(b-a+.14,.28,.16,lime,(a+b)/2,13.5);F.s(b-a+.14,.2,.16,lime,(a+b)/2,18.62);if(b-a>1.2)far(60,()=>{for(let y=14.2;y<18.4;y+=.5)F.b(b-a+.01,.025,.02,joint,(a+b)/2,y,.092)})}else F.quoin((a+b)/2,b-a-.1,13.55,18.8,.12)}
 for(const s of[-1,1]){const w=h-Math.abs(bays[0])-1.95;F.quoin(s*(h-w/2),w,.92,11.18);F.quoin(s*(h-w/2),w,11.55,12.38)}
 F.run(.3,.14,lime,18.8);F.run(.95,.1,lime,19.1);F.run(.16,.24,lime,20);cornA(F);F.wall(AE)}
const cornA=F=>{F.run(.2,.3,lime,20.14);F.run(.12,.75,lime,20.6);F.run(.26,.88,lime,20.7);F.run(.34,1,copper,20.94);F.run(.1,1.08,copper,21.26);const c=-F.len/2-.7,d=F.len/2+.7,n=Math.round((d-c)/.72);for(let i=0;i<=n;i++)Q.mod.push([...F.at(c+(d-c)*i/n,20.47,.38),F.ry,.26,.26,.72]);
 // low copper parapet, ribbed, with an antefix over each pier
 F.b(F.len+2,.44,.1,copper,0,21.34,1);F.b(F.len+2.1,.07,.18,copper,0,21.74,1);for(let u=c-.2;u<d+.25;u+=.36)Q.rib.push([...F.at(u,21.55,1.06),F.ry,.05,.32,.05]);for(let u=c+.15,n=Math.round((d-c-.3)/4.6),i=0;i<=n;i++)Q.palm.push([...F.at(u+(d-c-.3)*i/n,21.5,1.06),F.ry,1.1,.95,1])};
// iron lattice filling a rectangle
const lattice=(F,u0,u1,y0,y1,o,st=.18,m=iron)=>{const w=u1-u0,h=y1-y0;for(const s of[-1,1])for(let c=-h;c<w;c+=st){const a=Math.max(0,c),b=Math.min(w,c+h);if(b-a<.05)continue;const mx=(a+b)/2,my=mx-c,l=(b-a)*1.414;F.b(l,.018,.018,m,s>0?u0+mx:u1-mx,y0+my,o,{rz:s*PI/4})}for(const y of[y0,y1])F.b(w,.04,.04,m,(u0+u1)/2,y-.02,o);for(const u of[u0,u1])F.b(.04,h,.04,m,u,y0,o)};
function avery(){reset(23);const P=[[65.4,-160.5],[82.5,-160.5],[82.5,-115.3],[65.4,-115.3]],F=faces(P,bkA),B=[-18.3,-13.85,-9.4,-4.45,0,4.45,9.4,13.85,18.3],S3=[-4.4,0,4.4];addSolid(P,L-9,L+26);
 aveFace(F[0],S3);aveFace(F[1],B);aveFace(F[2],S3);
 const f=F[3],{b,s}=f,Y=.95;
 // west front: the three arched bays behind the portico
 for(const u of[-4.45,0,4.45]){const r=u?1.13:1.25,ys=5.1;f.hole(arch(u,r,Y,ys));const A=arch(u,r+.44,Y,ys),I=arch(u,r,Y,ys);f.pl([A[0],...A.slice(2).reverse(),A[1],I[1],...I.slice(2),I[0]],[],.2,lime,.14);const A2=arch(u,r+.46,Y,ys),I2=arch(u,r+.32,Y,ys);f.pl([A2[0],...A2.slice(2).reverse(),A2[1],I2[1],...I2.slice(2),I2[0]],[],.2,lime,.2);
  fan(f,u,r-.32,4.4,ys,sashW,-.3);b(2*r,.8,.05,glz,u,4.35,-.33);b(.08,.75,.08,sashW,u,4.35,-.3);f.pl(arch(u,r,ys,ys),[arch(u,r-.3,ys,ys)],.05,dkb,-.12);
  far(120,()=>{lattice(f,u-r+.04,u+r-.04,4.32,5.02,-.06,.15);for(let i=1;i<10;i++){const a=PI*i/10;f.g(new THREE.TorusGeometry(.09,.018,5,12),iron,u+Math.cos(a)*(r-.15),ys+Math.sin(a)*(r-.15),-.08)}for(const q of[-1,1])f.g(new THREE.CylinderGeometry(.1,.06,.5,10),iron,u+q*(r-.12),4.65,0)});
  if(u){b(2*r,3.2,.3,bkA,u,Y,-.2);s(2*r,.16,.06,lime,u,4.16);b(.42,1.35,.06,glz,u,2.2,-.03);far(140,()=>{lattice(f,u-.24,u+.24,2.15,3.6,.04,.13);for(const y of[2.05,3.62])b(.66,.09,.1,iron,u,y,.03);for(const q of[-1,1])b(.08,1.6,.1,iron,u+q*.3,2.05,.03);f.g(new THREE.SphereGeometry(.1,8,6),iron,u,3.8,.05)});s(1.1,.14,.03,bkA,u,3.72)}
  else{// bronze-framed doorway, red doors, folded-back lattice gates
   b(2.5,.5,.3,lime,0,3.72,-.12);s(2.6,.12,.14,lime,0,4.2);for(const q of[-1,1])f.g(new THREE.SphereGeometry(.13,8,6),lime,q*.98,3.97,.04,{s:[1,1,.5]});
   for(const q of[-1,1]){b(.36,2.8,.1,dkb,q*1.07,Y,-.28);for(const e of[.09,.78])b(.13,2.72,.09,oak,q*e,Y,-.24);b(.84,.32,.09,oak,q*.44,Y,-.24);b(.84,.16,.09,oak,q*.44,3.5,-.24);b(.03,.5,.07,plain0,q*.12,1.85,-.16);far(140,()=>{for(let i=0;i<11;i++)for(const w of[0,1])bar(f.at(q*1.12,Y+.04+i*.245,w?.46:.02),f.at(q*1.12,Y+.285+i*.245,w?.02:.46),.011,iron,4);for(const o of[.02,.46])b(.04,2.75,.04,iron,q*1.12,Y,o);for(const y of[Y,Y+2.72])b(.04,.04,.46,iron,q*1.12,y,.24)})}
   scroll(f,0,6.05,1.0,.36,.3);s(.7,.14,.42,lime,0,7.05)}}
 aveFace(f,B,{mid:[-4.45,0,4.45],gaps:[[-1.7,1.7]]});
 // the giant order: four fluted Ionic columns on plinths, pilasters behind them, entablature with the name
 const CU=[-6.62,-2.24,2.24,6.62],oc=1.45;for(const q of[-1,1]){const c=f.at(q*2.15,0,2.5),d=f.at(q*7.6,0,0);solid(Math.min(c[0],d[0]),Math.max(c[0],d[0]),Math.min(c[2],d[2]),Math.max(c[2],d[2]),L-1,L+.9)}for(const u of CU){b(1.75,.98,3.0,lime,u,-.1,1.0);b(1.92,.28,3.1,lime,u,-.1,1.05);b(1.84,.14,3.06,lime,u,.86,1.04);s(1.05,9.6,.22,lime,u,1);b(1.25,.42,.32,lime,u,10.55,.16)}
 cols(CU.map(u=>{const q=f.at(u,0,oc);return[q[0],q[2]]}),.63,10.3,lime,L+1,{side:1});
 // scrolls and egg band of the capitals
 far(90,()=>{for(const u of CU){for(const q of[-1,1]){for(const[R,t]of[[.17,.035],[.085,.03]])f.g(new THREE.TorusGeometry(R,t,6,18),lime,u+q*.6,10.95,2.08);f.g(new THREE.SphereGeometry(.045,8,6),lime,u+q*.6,10.95,2.09)}for(let i=-3;i<=3;i++)f.g(new THREE.SphereGeometry(.055,6,5),lime,u+i*.12,10.93,2.02,{s:[1,1.5,1]})}});
 for(const u of[-4.45,4.45]){b(2.75,.9,1.7,lime,u,-.1,.9);b(2.75,.12,1.9,lime,u,.74,.9)}
 const EW=14.7;b(EW,.3,2.15,lime,0,11.3,1.02);b(EW+.1,.32,2.25,lime,0,11.6,1.04);b(EW+.24,.1,2.4,lime,0,11.92,1.06);b(EW,1.0,2.15,lime,0,12.02,1.02);b(EW+.3,.16,2.45,lime,0,13,1.1);b(EW+.7,.2,2.75,lime,0,13.36,1.2);b(EW+1.3,.12,3.2,lime,0,13.55,1.4);b(EW+1.7,.32,3.5,lime,0,13.66,1.5);b(EW+1.9,.16,3.65,lime,0,13.96,1.55);
 for(let u=-EW/2-.1;u<=EW/2+.1;u+=.3)Q.mod.push([...f.at(u,13.27,2.32),f.ry,.17,.2,.24]);for(const q of[-1,1])for(let o=.2;o<2.3;o+=.3)Q.mod.push([...f.at(q*(EW/2+.18),13.27,o),f.ry,.24,.2,.17]);
 far(200,()=>{b(5.2,.76,.05,smooth,0,12.14,2.11);for(const q of[-1,1]){b(3.4,.76,.05,smooth,q*4.7,12.14,2.11);f.g(new THREE.TorusGeometry(.3,.08,6,18),lime,q*6.86,12.52,2.12);f.g(new THREE.SphereGeometry(.17,10,8),lime,q*6.86,12.52,2.12);f.pl([[q*2.62,12.2],[q*2.95,12.35],[q*2.95,12.7],[q*2.62,12.85]],[],.06,smooth,2.16)}});
 carve(['· AVERY ·'],4.9,.74,...f.at(0,12.53,2.145),f.ry,150,{sp:.32});
 // dark steps, landing, handrails, and the ramp that comes up from the south
 for(let i=0;i<6;i++){const o=4.75-i*.3;b(4.2,.045,.34,tread,0,Y*(i+1)/6-.02,o-.02);b(4.2,Y/6,.03,tread,0,Y*i/6,o+.13);far(90,()=>b(4.2,.03,.03,alu,0,Y*(i+1)/6-.015,o+.155))}
 for(const q of[-1,1]){const A=(o,y)=>f.at(q*2.14,y,o);for(const h of[.5,.92]){bar(A(4.95,h),A(3.05,Y+h),.022,iron);bar(A(3.05,Y+h),A(q>0?3.05:2.6,Y+h),.022,iron)}for(const[o,y]of[[4.95,0],[4,.5],[3.05,Y]])bar(A(o,y),A(o,y+.92),.024,iron)}
 {const R=(u,o,y)=>f.at(u,y,o),x0=2.2,x1=9.6;for(const o of[2.75,3.95]){for(const h of[.5,.92])bar(R(x0,o,Y+h),R(x1,o,.1+h),.022,iron);for(let i=0;i<=5;i++){const t=i/5;bar(R(x0+(x1-x0)*t,o,Math.max(0,Y*(1-t))),R(x0+(x1-x0)*t,o,Y*(1-t)+.98-.08*(1-t)),.022,iron)}const q=f.at((x0+x1)/2,0,o);solid(q[0]-.05,q[0]+.05,q[2]-(x1-x0)/2,q[2]+(x1-x0)/2,L-.5,L+1.6)}}
 // roof: ridge skylights, stair head, vents
 const E=25.6,R=30.1,a=[73.9,R,-152.4],c=[73.9,R,-123.6];roofs([[[65.4,E,-160.5],[82.5,E,-160.5],a],[[82.5,E,-160.5],[82.5,E,-115.3],c,a],[[82.5,E,-115.3],[65.4,E,-115.3],c],[[65.4,E,-115.3],[65.4,E,-160.5],a,c]],seam);
 const tilt=(x0,x1,z0,z1,n,k)=>{const s=(x0+x1)/2>73.9?-1:1,sl=(R-E)/8.6,yy=x=>R-Math.abs(x-73.9)*sl,xm=(x0+x1)/2,rz=s*Math.atan(sl),w=(x1-x0)/Math.cos(rz);box(w+.2,.34,z1-z0+.2,copper,xm,yy(xm)-.1,(z0+z1)/2,{rz});box(w,.04,z1-z0,glz,xm-s*.08,yy(xm)+.24,(z0+z1)/2,{rz});for(let i=0;i<=n;i++)box(w,.07,.06,alu,xm-s*.08,yy(xm)+.24,z0+(z1-z0)*i/n,{rz});for(let i=0;i<=k;i++){const x=x0+(x1-x0)*i/k;box(.06,.08,z1-z0,alu,x-s*.08,yy(x)+.24,(z0+z1)/2,{rz})}};
 for(const z of[-150,-125.8])for(const x of[71,74.4])tilt(x,x+2.4,z-2.2,z+2.2,6,2);for(const z of[-142.9,-132.9])for(const x of[71,75.4])tilt(x,x+1.4,z-1.6,z+1.6,6,1);tilt(66.6,69,-143.6,-140.4,5,3);tilt(67.8,69.6,-133.9,-132.5,3,2);
 box(2.7,3,2.9,copper,78,27.4,-137.9);box(3,.15,3.2,copper,78,30.4,-137.9);box(1.2,2.4,.9,bkA,68.4,27,-138.6);box(1.4,.18,1.1,lime,68.4,29.4,-138.6);
 for(const[x,z]of[[78.8,-149.6],[78.8,-146.8],[68.7,-149.8],[68.7,-146.4],[79.5,-133.5],[79.2,-131.4],[68.6,-126.5],[78.8,-126.4]]){const y=R-Math.abs(x-73.9)*.523;cyl(.28,.28,1.1,copper,x,y-.2,z,12);cyl(.05,.45,.25,copper,x,y+1,z,12)}
 flush()}

// ---- the plaza: brick beds, glass roof lights of the library below, lamps, chairs
// one quarter of the planting, mirrored about the middle of the court
const PX=96.45,PZ=-137.95,BED=[[[88.4,90.9],[-155,-150.4]],[[90.9,94.9],[-150,-146]],[[88.4,93.4],[-145.6,-140.8]]];
const bed=(x0,x1,z0,z1)=>{const h=.62,cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;for(const s of[-1,1]){box(w,h-.08,.24,brick,cx,L,cz+s*(d/2-.12));box(.24,h-.08,d-.48,brick,cx+s*(w/2-.12),L,cz);box(w+.06,.08,.32,bkS,cx,L+h-.08,cz+s*(d/2-.13));box(.32,.08,d-.5,bkS,cx+s*(w/2-.13),L+h-.08,cz)}box(w-.4,.5,d-.4,soil,cx,L,cz);solid(x0,x1,z0,z1,L-1,L+.72)};
// a loose shrub: a few squashed icosahedra
const SH=new THREE.IcosahedronGeometry(1,2);{const p=SH.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*Math.sin(x*7+z*5)*Math.cos(y*6+x*3);p.setXYZ(i,x*k,y*k,z*k)}const N=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const v=new THREE.Vector3().fromBufferAttribute(p,i).normalize();N.set([v.x,v.y,v.z],i*3)}SH.setAttribute('normal',new THREE.BufferAttribute(N,3))}
// sprays of small leaves that break up the outline of shrubs (on a unit ball) and hedges (on a slab 1 m long), and tufts of grass blades
const leaves=(n,at,sz)=>{const P=[],N=[];let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();for(let i=0;i<n;i++){const[o,m]=at(r);a.set(r()-.5,r()-.5,r()-.5).normalize();b.crossVectors(a,c.set(...m)).normalize();a.multiplyScalar(sz*(.6+r()*.7));b.multiplyScalar(sz*(.3+r()*.3));const q=[[-1,0],[0,-1],[1,0],[0,1]].map(([u,v])=>[o[0]+a.x*u+b.x*v,o[1]+a.y*u+b.y*v,o[2]+a.z*u+b.z*v]);for(const k of[0,2,1,0,3,2]){P.push(...q[k]);N.push(...m)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g};
const BALL=leaves(300,r=>{const a=r()*6.283,y=r()*1.5-.5,h=Math.sqrt(1-y*y),k=.84+r()*.36,m=[Math.cos(a)*h,y,Math.sin(a)*h];return[m.map(v=>v*k),[m[0]+r()-.5,m[1]+r()*.9-.3,m[2]+r()-.5]]},.19),
 HEDGE=leaves(230,r=>{const f=r(),x=r()-.5;return f<.4?[[x,.78+r()*.03,(r()-.5)*.8],[0,1,0]]:[[x,.05+r()*.75,(f<.7?1:-1)*(.38+r()*.03)],[0,.3,f<.7?.95:-.95]]},.045);
// sloping steel-framed glass over a stair or light well against a wall. s=+1: falls to the east, -1: falls to the west
const glassRoof=(xw,s,z0,z1)=>{const w=3,h0=2.5,h1=.55,n=6,ry=0,rz=-s*Math.atan((h0-h1)/w),l=Math.hypot(w,h0-h1),cx=xw+s*w/2,cz=(z0+z1)/2,d=z1-z0;box(l,.05,d,glz,cx,L+(h0+h1)/2,cz,{rz});for(let i=0;i<=n;i++)box(l+.05,.13,.09,dkb,cx,L+(h0+h1)/2,z0+d*i/n,{rz});for(const t of[0,.5,1])box(.09,.13,d,dkb,xw+s*w*t,L+h0+(h1-h0)*t,cz,{rz});
 box(.12,h1,d,dkb,xw+s*w,L,cz);for(const z of[z0,z1]){prism([[0,.1],[s*w,.1],[s*w,h1],[0,h0]],.04,dkb,xw,L,z);box(w,.12,.1,dkb,cx,L,z);for(const t of[.33,.66])box(.07,h0+(h1-h0)*t,.07,dkb,xw+s*w*t,L,z)}
 solid(Math.min(xw,xw+s*w),Math.max(xw,xw+s*w),z0,z1,L-1,L+2.4);rail(xw+s*(w+.75),z0-.4,xw+s*(w+.75),z1+.4,L);for(const z of[z0-.4,z1+.4])rail(xw+s*.1,z,xw+s*(w+.75),z,L)};
// verdigris lamp standard with a white globe (the pair at Schermerhorn's door carries small eagles)
const lampV=(x,z,eagle)=>{lathe([[.001,0],[.36,0],[.38,.1],[.27,.2],[.3,.3],[.16,.42],[.2,.62],[.1,.8],[.075,1],[.065,3.05],[.11,3.1],[.075,3.18],[.17,3.36],[.001,3.38]],verd,x,L,z,16);add(new THREE.SphereGeometry(.27,18,14),globe,x,L+3.6,z);cyl(.05,.1,.12,verd,x,L+3.84,z,10);if(eagle){cyl(.02,.05,.2,verd,x,L+3.95,z,8);sphere(.07,verd,x,L+4.22,z);for(const s of[-1,1])box(.05,.42,.1,verd,x+s*.1,L+4.2,z,{rz:-s*.3});for(let i=0;i<4;i++){const a=i*PI/2+PI/4;sphere(.09,verd,x+Math.cos(a)*.32,L+.07,z+Math.sin(a)*.32)}}else cyl(.001,.05,.16,verd,x,L+3.96,z,8);solid(x-.2,x+.2,z-.2,z+.2,L-1,L+4)};
const table=(x,z,k)=>{cyl(.36,.36,.03,dkb,x,L+.72,z,20);cyl(.03,.03,.7,dkb,x,L,z,8);cyl(.22,.24,.03,dkb,x,L,z,14);for(let i=0;i<3;i++){const a=k+i*2.1,p=M4(x+Math.sin(a)*.78,z+Math.cos(a)*.78,a+PI),b=(w,h,d,u,y,o)=>box(w,h,d,dkb,...p(u,L+y,o),{ry:a+PI});b(.42,.03,.42,0,.44,0);b(.42,.34,.03,0,.52,-.2);for(const s of[-1,1])for(const t of[-1,1])b(.025,t<0?.85:.44,.025,s*.19,0,t*.19)}solid(x-.35,x+.35,z-.35,z+.35,L-1,L+.75)};
const stoneBench=(x,z,len,ry)=>{const p=M4(x,z,ry);box(len,.13,.6,smooth,...p(0,L+.4,0),{ry});for(const s of[-1,1]){box(.24,.4,.44,smooth,...p(s*(len/2-.4),L,0),{ry});box(.34,.1,.52,smooth,...p(s*(len/2-.4),L,0),{ry})}const c=Math.abs(Math.cos(ry))>.5;solid(x-(c?len/2:.3),x+(c?len/2:.3),z-(c?.3:len/2),z+(c?.3:len/2),L-.5,L+.53)};
const bin=(x,z)=>{cyl(.27,.24,.85,iron,x,L,z,16);cyl(.31,.31,.07,iron,x,L+.83,z,16);cyl(.2,.2,.02,dark,x,L+.9,z,14);solid(x-.25,x+.25,z-.25,z+.25,L-1,L+.9)};
function plaza(){reset(77);const T=[],TR=[];
 // hair-thin markers a metre up: the tree planter skips any tree that would stand inside something solid
 for(const[x,z]of STALE)solid(x-.02,x+.02,z-.02,z+.02,L+.95,L+1.05);
 for(const sx of[-1,1])for(const sz of[-1,1]){for(const[[a,b],[c,d]]of BED){const X=[PX+sx*(a-PX),PX+sx*(b-PX)].sort((p,q)=>p-q),Z=[PZ+sz*(c-PZ),PZ+sz*(d-PZ)].sort((p,q)=>p-q);bed(X[0],X[1],Z[0],Z[1]);
   const n=Math.round((X[1]-X[0])*(Z[1]-Z[0])*.42);for(let i=0;i<n;i++){const x=X[0]+.75+rnd()*(X[1]-X[0]-1.5),z=Z[0]+.75+rnd()*(Z[1]-Z[0]-1.5),r=.38+rnd()*.42,k=rnd();if(k<.62)add(SH,k<.12?rust:k<.4?shrubM:hedgeM,x,L+.5+r*.5,z,{ry:rnd()*6,s:[r*.84,r*(.6+rnd()*.3),r*.84]}),(k<.12?TR:T).push([x,L+.5+r*.55,z,rnd()*6,r,r*.9,r])}
   for(let i=0;i<n*1.5;i++){const q=.35+rnd()*.35;(rnd()<.25?TR:T).push([X[0]+.6+rnd()*(X[1]-X[0]-1.2),L+.46,Z[0]+.6+rnd()*(Z[1]-Z[0]-1.2),rnd()*6,q,q*.55,q])}}
  // the carved limestone block that closes each outer bed
  const x=PX+sx*(89.65-PX),z=PZ+sz*(-155.45-PZ);box(2.5,.2,.9,smooth,x,L,z);box(2.3,.5,.72,smooth,x,L+.2,z);box(2.54,.16,.92,smooth,x,L+.7,z);far(80,()=>{for(const q of[-1,1])box(.95,.34,.76,lime,x+q*.55,L+.28,z)});solid(x-1.25,x+1.25,z-.45,z+.45,L-1,L+.86)}
 far(90,()=>{inst(BALL,shrubM,T);inst(BALL,rust,TR)});
 // the south edge of the plaza: a rose arch of iron on the chapel's centre line between two brick beds of oakleaf hydrangea (dusk photograph from the plaza)
 {const ax=96,az=-114.35,hw=.88,FL=[],LV=[];for(const s of[-1,1]){const X=[ax+s*.98,ax+s*4.7].sort((p,q)=>p-q);bed(X[0],X[1],-115,-112.6);
   for(const[u,z,r,h]of[[1.7,-114.4,.42,.9],[2.5,-113.4,.8,1.5],[3.5,-113.7,.9,1.7],[4.05,-114.35,.55,1.1]]){const x=ax+s*u,y=L+.5;add(SH,shrubM,x,y+h*.45,z,{ry:x,s:[r*.86,h*.5,r*.86]});LV.push([x,y+h*.47,z,x,r,h*.56,r]);if(r>.5)for(let i=0;i<r*44;i++){const a=i*2.4,v=-.1+1.05*((i*.7549)%1),q=Math.sqrt(Math.max(.05,1-v*v)),k=1.02+.1*((i*.37)%1);FL.push([x+Math.cos(a)*r*q*k,y+h*.47+v*h*.56*k,z+Math.sin(a)*r*q*k,a,.8+.4*((i*.71)%1),1.4,1])}}}
  far(90,()=>{inst(BALL,shrubM,LV);inst(new THREE.IcosahedronGeometry(.06,1),hydr,FL)});
  const rise=.62,sp=1.75,arc=(r,z)=>Array.from({length:13},(_,i)=>{const t=Math.PI*i/12;return[ax-r*Math.cos(t),L+sp+rise*r/hw*Math.pow(Math.sin(t),.8),z]});
  for(const z of[az-.24,az+.24]){tube(arc(hw,z),.022,iron,6);for(const s of[-1,1])bar([ax+s*hw,L,z],[ax+s*hw,L+sp+.02,z],.022,iron,6)}
  far(110,()=>{const A=arc(hw,0);for(const[x,y]of A)bar([x,y,az-.24],[x,y,az+.24],.012,iron,5);for(const s of[-1,1]){for(let y=.25;y<sp;y+=.25)bar([ax+s*hw,L+y,az-.24],[ax+s*hw,L+y,az+.24],.012,iron,5);for(const z of[az-.08,az+.08])bar([ax+s*hw,L,z],[ax+s*hw,L+sp,z],.01,iron,5);for(const z of[az-.24,az+.24])tube(Array.from({length:11},(_,i)=>{const t=i/10,a=t*6.6,r=.13*(1-t*.75);return[ax+s*(hw-.15+Math.cos(a)*r),L+sp-.18+Math.sin(a)*r,z]}),.011,iron,5)}});
  for(const s of[-1,1])solid(ax+s*hw-.04,ax+s*hw+.04,az-.26,az+.26,L-1,L+2)}
 glassRoof(82.75,1,-140.1,-135.8);glassRoof(110.15,-1,-140.1,-135.8);
 for(const z of[-152.6,-143.9,-132,-123.4])lampV(108.6,z);
 for(const[x,z,k]of[[84.9,-159.7,.3],[84.6,-151.6,1.2],[94.4,-141.6,2],[94.4,-134.6,.5],[98.4,-134.4,1.6]])table(x,z,k);
 {const x=94.4,z=-141.6;cyl(.025,.025,2.4,alu,x,L,z,8);add(new THREE.ConeGeometry(1.35,.5,8),sashW,x,L+2.5,z)}
 // Schermerhorn's stoop: three granite steps, ramp and rails to the east, lamps, bins
 const cx=96.35,z0=-173.3;box(5.6,.16,2.6,step,cx,L,z0+1.3);box(5,.16,2.2,step,cx,L+.15,z0+1.1);box(4.4,.16,1.8,step,cx,L+.3,z0+.9);
 lampV(cx-3.95,z0+1.05,1);lampV(cx+3.95,z0+1.05,1);for(let i=0;i<3;i++)bin(cx+4.1+i*.8,z0+3.4);
 for(const z of[z0+1.75,z0+2.9]){for(const h of[.5,.92])bar([cx+2.2,L+.45+h,z],[cx+8,L+h,z],.022,iron);for(let i=0;i<=5;i++){const t=i/5,x=cx+2.2+5.8*t;bar([x,L,z],[x,L+.45*(1-t)+.92,z],.022,iron)}}
 for(const h of[.5,.92])bar([cx-2,L+.45+h,z0+.6],[cx-2,L+h,z0+2.5],.022,iron);for(const[y,z]of[[.45,.6],[0,2.5]])bar([cx-2,L+y,z0+z],[cx-2,L+y+.92,z0+z],.022,iron);
 // the basement wall down to Amsterdam Avenue: pale ashlar, a heavy round string course, and two rows of barred windows under the bays above (from the overpass photograph)
 {const W=face([128.2,-200],[128.2,-115],0,0,lime),N=[-127.55,-147.95],Z=[-117.8,-121.6,...N,-133.05,-137.75,-142.45,-152.9,-156.7,-174.6,-179.55,-183.65,-187.75,-192.6,-197.2];
  for(const z of Z){const u=-157.5-z,w=N.includes(z)?.7:1.15,g=terrain(130,z)-L+.12;for(const[a,b]of[[-3.75,-1.75],[Math.max(-6.9,g),-4.9]]){if(b-a<.45)continue;W.hole(rect(u,w,a,b));W.b(w,b-a,.05,dkb,u,a,-.25);W.b(w,.08,.16,dkb,u,a,-.1);W.b(w,.08,.16,dkb,u,b-.08,-.1);for(const q of[-1,1])W.b(.06,b-a,.16,dkb,u+q*(w/2-.03),a,-.1);far(90,()=>{for(let y=a+.2;y<b-.1;y+=.2)W.b(w,.05,.14,dkb,u,y,-.06)})}}
  W.pl([[-42.5,-10.5],[42.5,-10.5],[42.5,-.05],[-42.5,-.05]],W.holes,.42,lime,0);W.g(new THREE.CylinderGeometry(.27,.27,85,14).rotateZ(PI/2),lime,0,-1,.02);W.b(85,.16,.3,lime,0,-.68,0);W.b(85,.26,.6,lime,0,-.28,-.05);W.b(85,.3,1,lime,0,-.27,-.42);
  for(const z of[-125.6,-146]){const u=-157.5-z;bar(W.at(u,-1.9,0),W.at(u,-1.75,.7),.025,alu);W.b(.22,.16,.3,alu,u,-1.86,.75)}
  solid(127.4,128.2,-200,-115,L-12,L-.3);
  // parapet across the end of the walk between the halls, with a panelled pier against Schermerhorn
  box(.45,1,10.6,lime,127.75,L,-165.95);box(.6,.16,10.7,lime,127.75,L+1,-165.95);box(.62,1.3,2.5,lime,127.75,L,-169.9);box(.78,.18,2.7,lime,127.75,L+1.3,-169.9);for(const q of[-1,1])box(.02,.8,1.9,smooth,127.75+q*.32,L+.28,-169.9);solid(127.4,128.1,-171.3,-160.6,L-1,L+1.2)}
 // Avery's west garden: stone benches beside the walk, clipped hedges round the lawns, the library sign
 for(const z of[-142,-133.8])stoneBench(56,z,2.6,0);
 for(const[a,b,c,d]of[[53.2,60.9,-141.3,-140.55],[53.2,60.9,-135.25,-134.5],[53.2,54,-158.8,-141.3],[53.2,54,-134.5,-116.6],[54,61.4,-117.4,-116.6],[55,61.4,-161,-160.2]]){box(b-a,.78,d-c,hedgeM,(a+b)/2,L,(c+d)/2);solid(a,b,c,d,L-1,L+.78)}
 far(70,()=>{const H=[];for(const[a,b,c,d]of[[53.2,60.9,-141.3,-140.55],[53.2,60.9,-135.25,-134.5],[53.2,54,-158.8,-141.3],[53.2,54,-134.5,-116.6],[54,61.4,-117.4,-116.6],[55,61.4,-161,-160.2]]){const X=b-a>d-c,l=Math.max(b-a,d-c),n=Math.round(l);for(let i=0;i<n;i++){const t=(i+.5)*l/n;H.push([X?a+t:(a+b)/2,L,X?(c+d)/2:c+t,X?0:PI/2,1.05,1,1])}}inst(HEDGE,shrubM,H)});
 const G2=[];for(const[x,z,r]of[[60,-132.8,.8],[60.6,-143.4,.75],[59.4,-144.6,.6],[60.3,-119.2,.9],[57,-119,.7],[60,-157.6,.9]]){add(SH,shrubM,x,L+r*.5,z,{s:[r*1.02,r*.88,r*1.02],ry:x});G2.push([x,L+r*.6,z,x,r*1.2,r,r*1.2])}far(90,()=>inst(BALL,hedgeM,G2));
 box(.05,1.1,.05,iron,61.2,L,-133.6);box(.05,.32,.75,plain1,61.2,L+.85,-133.6)}
const plain1=plain('#1d4f86',.8),hydr=plain('#cdb7a2',.9);

// ---- where people walk, paving, names
export const slabs=[{x0:62.4,x1:65.3,z0:-140,z1:-135.8,y0:L+.95},{x0:60.6,x1:62.4,z0:-140,z1:-135.8,y0:L,y1:L+.95,ax:'x',steps:6},
 {x0:61.4,x1:62.7,z0:-135.8,z1:-128.3,y0:L+.95,y1:L,ax:'z'},
 {x0:98.55,x1:104.35,z0:-171.6,z1:-170.4,y0:L+.45,y1:L,ax:'x'},
 {x0:93.55,x1:99.15,z0:-173.3,z1:-170.7,y0:L+.16},{x0:93.85,x1:98.85,z0:-173.3,z1:-171.1,y0:L+.31},{x0:94.15,x1:98.55,z0:-173.3,z1:-171.5,y0:L+.46}];
// small trees standing in the beds (the older ones in content.js no longer line up with the beds: see STALE)
export const trees=[[89.7,-152.6,6,1],[92.2,-143.4,7,1],[103.2,-152.4,6,3],[100.6,-148,6,1],[92.4,-133,7,3],[100.4,-127.6,6,1],[103.2,-122.8,7,1]];
const STALE=[[89.2,-155.8],[96.2,-147.8],[89.2,-139.8],[96.2,-131.8],[89.2,-123.8]];
export function paint(g,{R,Gs,Br,Gn,Cn}){
 // the court and the wide walk in front of Schermerhorn: brick with a granite grid
 R(Br,53,-202,65.4,-112);R(Br,65.4,-171.4,128,-160.4);R(Br,82.3,-173.9,111,-112);R(Br,82.4,-116,111,-112);
 for(const x of[64.7,73.4,82.6,91.9,100.8,110])R(Gn,x-.32,-171.4,x+.32,-161.8);R(Gn,82.3,-173.9,111,-171.6);R(Gn,64.4,-171.4,128,-170.9);R(Gn,93.3,-173.9,104.5,-170.4);R(Gn,64.4,-161.8,128,-160.9);R(Gn,82.5,-158.7,111,-157.9);
 for(const z of[-155,-150.1,-145.8,-140.4,-135.6,-130.1,-125.8,-120.9])R(Gn,82.5,z-.3,111,z+.3);R(Gn,82.5,-117.7,111,-117);
 for(const x of[86.3,106.6]){R(Gn,x-.3,-157.9,x+.3,-117.7)}for(const[x,a,b]of[[91.5,-157.9,-155],[101.4,-157.9,-155],[91.5,-120.9,-117.7],[101.4,-120.9,-117.7],[101.4,-140.4,-135.6]])R(Gn,x-.25,a,x+.25,b);
 R(Cn,82.5,-160.4,83.1,-115.4);R(Cn,109.8,-160.4,111,-115.4);
 // Avery's west garden
 R(Gs,53,-161.2,62,-141.4);R(Gs,53,-134.4,62,-116.4);R(Cn,62,-161,65.4,-146.4);R(Cn,62,-129.6,65.4,-115.4);R(Gn,53,-141.4,61.6,-140.3);R(Gn,53,-135.5,61.6,-134.4);R(Gn,60.6,-146.4,65.4,-129.4);R(Cn,53,-115.4,66.6,-112);
 R(Br,48.1+4.9,-162.6,54.5,-159.4)}
export const places=[['Fayerweather Hall',109,-139,16,'History and economics, first built in 1896 as the Hall of Physics.'],['Schermerhorn Hall',96.4,-167,14,'“Speak to the earth and it shall teach thee.” Natural science, 1897.'],['Avery Plaza',96.5,-138,9,'The brick court is the roof of an underground extension of the Avery library.']];

export default function build(){schermerhorn();fayerweather();avery();plaza()}
