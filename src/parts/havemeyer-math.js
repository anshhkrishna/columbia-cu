// Mathematics Hall (1897), Havemeyer Hall (1898, its north-east wing later) and Chandler (1920s), McKim, Mead & White, with the brick court and lawns in front.
// Plans follow the city survey and the 2024 aerial photo; the fronts follow the 1918 Signal Corps photographs of Havemeyer and 2008-2014 photographs
// of Mathematics. Havemeyer's door is on its SOUTH side, Mathematics' on its EAST side. Heights below are above the terrace, L.
import {THREE,put,add,box,cyl,lathe,bar,solid,inst,range,M4,balus,shaft,decal,hedge,far,froof,gran,step,glass as gl0,copper,bronze,iron,dark,globe,concrete,hedgeM,stone,plain,pmat,addSolid,groundAt} from '../kit.js';
export const drop=[/^Mathematics$/,/^Havemeyer Hall$/,/^Chandler Hall$/];
const L=4.3,PI=Math.PI,H=22.4,E=L+H,PT=.42,XW=-108.14;   // terrace, wall height, eave, roof pitch, granite face on Broadway
// ---- materials (tints of programs the kit already compiles, plus one for the seamed copper roofs)
const lime=stone(1,'#b5a78e',{flood:.05,k:.5,bump:.4}),smooth=stone(3,'#b8a88b',{k:.5,bump:.2,flood:.05}),bk=stone(0,'#785a50',{scale:.42,k:.55,flood:.05}),sashM=plain('#cfcbbf',.8),shade=plain('#a89f8a',.8),black=plain('#141a17',.5),teal=stone(3,'#79a69e',{k:.5,bump:.2,rough:.65}),joint=plain('#6e6250',.8),jointG=plain('#6f6a62',.8),metalG=plain('#9a9c9a',.5,.4),brass=plain('#7a6a44',.5,.4),
 cu=pmat('hmseam',{params:{color:new THREE.Color('#8fbaa8'),roughness:.62},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u),f=abs(fract(u/.6)-.5)*.6,sm=smoothstep(.25-fx,.288,f),lod=smoothstep(.4,.1,fx);
 gAlb*=mix(.8,1.12,vn(vec2(u*.9,vWP.y*.6)+3.))*(.86+.24*vn(vWP.xz*.2));gAlb*=1.-.33*sm*lod;gR=.62;`}),tint=(m,c,o={})=>{const n=m.clone();n.onBeforeCompile=m.onBeforeCompile;n.customProgramCacheKey=m.customProgramCacheKey;n.color.set(c);return Object.assign(n,o)},   // same program, other colour
 cuP=tint(cu,'#b7c8bb'),glass=tint(gl0,'#262c2e',{metalness:.12}),base=tint(gran,'#b3aba2'),unlit=plain('#1b2022',.08),yewM=tint(hedgeM,'#3f4b27'),mapleM=tint(hedgeM,'#4e2023'),sky=tint(gl0,'#66716d'),post=tint(gran,'#a59c92'),bark=plain('#4b4038',.9),soilH=stone(3,'#3a2a1f',{scale:.8,k:.9,bump:.9}),moore=stone(3,'#66583e',{k:.4,bump:.1,rough:.5,metal:.35});   // Havemeyer's older sheets have weathered paler
const step1=(l,n)=>Array.from({length:n},(_,i)=>l*(i+.5)/n);   // n even bays along a wall l long
// the pavement runs level up to the granite on Broadway (the campus fill otherwise leaves a ditch at the foot of the wall)
const ST=[[-235,-5],[-230,-4.9],[-220,-4.4],[-210,-4],[-200,-3.4],[-190,-3],[-180,-2.5],[-170,-2],[-160,-1.6],[-150,-1.1],[-140,-.7],[-130,-.5],[-115,-.4]],street=z=>{for(let i=1;i<ST.length;i++)if(z<=ST[i][0]){const[a,p]=ST[i-1],[b,q]=ST[i];return p+(q-p)*(z-a)/(b-a)}return -.4};
export const level=Array.from({length:24},(_,i)=>{const z=-231+i*5;return[-107.9,z-2.499,-103.01,z+2.499,street(z),'max']});
// ---- ground: brick court with paired granite strips, brick walk, Mathematics' terrace, the light path to Low
export function paint(g,{R,Gs,Br,Gn,Cn}){
 R(Br,-108,-171.2,-44,-160.9);R(Gs,-89.6,-160.6,-77.4,-115.4);R(Gs,-75,-160.6,-46,-115.4);
 for(const x of[-90.75,-84.25,-70.25,-64.1])for(const d of[0,1])R(Gn,x+d,-171,x+d+.68,-161.4);R(Gn,-46.2,-171,-45.5,-161);R(Gn,-90.1,-161.4,-44,-160.7);
 R(Gn,-99,-171,-84.3,-169.6);R(Gn,-81.6,-173.4,-71,-169.2);R(Gn,-108,-171.2,-107.4,-160.8);
 R(Gn,-77.55,-160.8,-74.85,-115);R(Br,-77.25,-160.8,-75.15,-115);
 R(Br,-90.1,-142.3,-77.2,-134.8);R(Gn,-90,-142.3,-85.8,-141.9);R(Gn,-90,-135.2,-85.8,-134.8);R(Gn,-85.6,-142.3,-85.2,-134.8);
 R(Cn,-75.2,-144.6,-64.6,-143);R(Cn,-66.2,-144.6,-64.6,-139);R(Cn,-75.2,-139.5,-46,-137.5);R(Cn,-46,-139.5,-44,-137.5);
 R(Cn,-88.3,-220,-67.4,-196)}
// walkable (undrawn) levels for the steps built by hand at the two doors
export const slabs=[[-80.4,-71.8,-169,.16],[-80.05,-72.15,-169.36,.325],[-79.7,-72.5,-169.72,.49]].map(([x0,x1,z1,y])=>({x0,x1,z0:-173.1,z1,y0:L+y,look:1})).concat({x0:-89.9,x1:-87.1,z0:-140.5,z1:-135.1,y0:L+.12,look:1});
export const places=[['Reclining Figure',-59.2,-155.3,9,'Henry Moore, 1969-70. The bronze came to this lawn in 2016.'],['Chandler Laboratories',-98,-213,14,'Chemistry\'s extension along Broadway, named for Charles F. Chandler.']];
export const stops=[['Havemeyer lawn',-52,-142,1.2]];
export const trees=[[-80,-155,11,0],[-81.5,-121,10,1]];

// ---- a wall you look at, from its left end: X to the right, Y above the terrace, Z out of the wall
const face=(x,z,ry)=>{const p=M4(x,z,ry);return{x,z,ry,p,b:(w,h,d,m,X,Y,Z,o)=>box(w,h,d,m,...p(X,L+Y,Z+d/2),{...o,ry}),at:(X,Y,Z)=>p(X,L+Y,Z)}};
const shape=(pts,holes)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));for(const h of holes||[])s.holes.push(new THREE.Path(h.map(p=>new THREE.Vector2(...p))));return s};
const plate=(f,pts,holes,d,m,Z,X=0,Y=0,o)=>{const g=new THREE.ExtrudeGeometry(shape(pts,holes),{depth:d,bevelEnabled:false});return add(g,m,...f.at(X,Y,Z),{...o,ry:f.ry})};
const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]],circ=(x,y,r,n=20)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*PI*2)*r,y+Math.sin(i/n*PI*2)*r]);
const S=[[1.65,3.35],[7.6,3.2],[13.2,3.25],[18.75,2.35]];   // sill and height of each storey's windows
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
let CR=[],PF=[];   // cresting, relief panels: drawn as instances at the end
// glass, sashes and blind in one opening
const sash=(f,X,Y,w,h)=>{f.b(w+.1,h+.1,.04,rnd()<.45?glass:unlit,X,Y-.05,-.32);const r=rnd();if(r<.62){const q=h*(.18+rnd()*.42);f.b(w-.16,q,.02,shade,X,Y+h-q,-.275)};far(400,()=>{for(const s of[-1,1])f.b(.075,h,.09,sashM,X+s*(w/2-.037),Y,-.27);f.b(w,.09,.09,sashM,X,Y,-.27);f.b(w,.07,.09,sashM,X,Y+h-.07,-.27);f.b(w,.075,.1,sashM,X,Y+h*.5,-.25)})};
// one window with its limestone. w clear width, i storey, big = the main windows with keystones, k: 'p' plain, 't' pediment
const win=(f,X,w,i,big,k)=>{const[Y,h]=S[i],o=big?.44:.34,W=w+2*o;sash(f,X,Y,w,h);
 for(const s of[-1,1])f.b(.12,h,.42,lime,X+s*(w/2+.02),Y,-.34);f.b(w+.2,.1,.42,lime,X,Y+h,-.34);
 if(k==='r')return;
 if(k==='p'){f.b(w+.5,.34,.38,lime,X,Y+h,-.3);f.b(w+.4,.16,.5,lime,X,Y-.16,-.3);return}
 if(i===0&&big){for(const s of[-1,1])for(let j=0;j<7;j++)f.b(.62,.42,.2,smooth,X+s*(w/2+.31),Y-.2+j*.5,.02);
  for(let j=-2;j<=2;j++){const a=j*.34,b=j*.44,t=j===0?1.12:Math.abs(j)===1?.98:.86,q=w/1.7;plate(f,[[(a-.16)*q,0],[(a+.16)*q,0],[(b+.21)*q,t],[(b-.21)*q,t]],0,j===0?.32:.24,smooth,.02,X,Y+h+.02)}
  for(const s of[-1,1])f.b(.62,.86,.2,smooth,X+s*(w/2+.31),Y+h+.02,.02);return}
 // moulded architrave in two steps, sill on brackets
 const T=i===3?.24:o;for(const[t,d]of[[T,.09],[T*.38,.16]]){const q=t===T?0:T-t;for(const s of[-1,1])f.b(t,h+T,d,lime,X+s*(w/2+q+t/2),Y,0);f.b(w+2*T,t,d,lime,X,Y+h+q,0)}
 if(i<3&&i>0){f.b(W+.24,.18,.32,lime,X,Y-.18,0);f.b(W+.12,.1,.24,lime,X,Y-.28,0);for(const s of[-1,1])f.b(.28,.2,.2,lime,X+s*(W/2-.2),Y-.46,0)}
 if(i===0)f.b(W+.1,.16,.28,lime,X,Y+h+o,0);
 if(i===1&&big)plate(f,[[-.17,0],[.17,0],[.25,.72],[-.25,.72]],0,.27,smooth,0,X,Y+h-.02);
 if(i===2){f.b(W+.1,.34,.12,lime,X,Y+h+o,0);f.b(W+.4,.16,.36,lime,X,Y+h+o+.3,0);if(k==='t'){const q=W/2+.3;plate(f,[[-q,0],[q,0],[0,.82]],0,.3,lime,0,X,Y+h+o+.46);plate(f,[[-q*.62,.09],[q*.62,.09],[0,.56]],0,.02,joint,.3,X,Y+h+o+.46)}}};
// rusticated limestone pier with a channel at each course; carved panel above it in the attic
const pier=(f,X,w,o={})=>{const y0=o.y0??1.45,y1=17.1,n=Math.round((y1-y0)/.5),c=(y1-y0)/n,pr=o.pr||.13;f.b(w-.04,y1-y0,pr-.065,lime,X,y0,0);for(let i=0;i<n;i++)f.b(w,c-.08,pr,lime,X,y0+i*c+.04,0);
 if(!o.bare){const q=Math.min(w,1.15);f.b(w,3.3,.1,lime,X,18.25,0);PF.push([...f.at(X,18.45,.1),f.ry,q,1,1])}};
const oculus=(f,X,Y)=>{add(new THREE.TorusGeometry(.62,.15,8,26),lime,...f.at(X,Y,.08),{ry:f.ry});add(new THREE.TorusGeometry(.8,.07,6,26),lime,...f.at(X,Y,.06),{ry:f.ry});for(let i=0;i<4;i++){const a=i*PI/2;f.b(.2,.3,.26,lime,X+Math.sin(a)*.72,Y+Math.cos(a)*.72-.15,0)}add(new THREE.CircleGeometry(.6,24),glass,...f.at(X,Y,-.22),{ry:f.ry});far(400,()=>{f.b(1.2,.05,.06,sashM,X,Y-.02,-.2);f.b(.05,1.2,.06,sashM,X,Y-.6,-.2)})};
const vents=(f,X)=>{for(const x of X)f.b(1.3,.36,.03,dark,x,.06,.335);far(120,()=>{for(const x of X){for(let i=0;i<9;i++)f.b(.025,.36,.03,iron,x-.6+i*.15,.06,.36);f.b(1.4,.05,.05,gran,x,.42,.33);f.b(1.4,.05,.05,gran,x,.01,.33)}})};
// horizontal courses. c0/c1: 1 where the wall end is an outside corner, 0 at an inside one
const run=(f,len,Y,h,e,m,c0=1,c1=1,x0=0)=>f.b(len+(c0+c1)*e,h,e+.12,m,x0+len/2+(c1-c0)*e/2,Y,-.12);
const footing=(f,len,c0,c1,gaps=[])=>{let a=0;const seg=[];for(const[g0,g1]of gaps){seg.push([a,g0,a?0:c0,0]);a=g1}seg.push([a,len,a?0:c0,c1]);for(const[p,q,l,r]of seg){run(f,q-p,-.4,.9,.34,gran,l,r,p);run(f,q-p,.5,.62,.24,lime,l,r,p);run(f,q-p,1.12,.12,.3,lime,l,r,p);run(f,q-p,1.24,.12,.4,lime,l,r,p);run(f,q-p,1.36,.09,.28,lime,l,r,p)}};
const crown=(f,len,c0,c1,o={})=>{const r=(Y,h,e,m=lime)=>run(f,len,Y,h,e,m,c0,c1);r(17.05,.3,.17);r(17.35,.55,.12);r(17.9,.14,.24);r(18.04,.2,.4);if(!o.belt){r(21.35,.16,.16);r(21.51,.3,.1);r(21.98,.2,.72);r(22.18,.12,.82);r(22.3,.16,.9,copper);
  far(240,()=>{const D=[],s=o.mod?.62:.3;for(let x=s/2;x<len;x+=s)D.push([...f.at(x,o.mod?21.86:21.88,o.mod?.36:.24),f.ry]);inst(new THREE.BoxGeometry(o.mod?.24:.16,.23,o.mod?.6:.26),lime,D)});
  const n=Math.max(1,Math.round((len+1.4)/.84));for(let i=0;i<=n;i++)CR.push([...f.at(-.7*c0+(len+.7*(c0+c1))*i/n,22.46,.84),f.ry])}};
// a whole front. W: [X, clear width, big?, kind by storey]; attic: [X,w]; oc: oculi; P: piers [X,w]; holes: extra openings
const front=(f,len,o)=>{const c=o.c||[1,1],holes=[],W=o.W||[],A=o.attic||W.map(w=>[w[0],w[1]]);
 for(const[X,w,,k]of W)for(let i=0;i<3;i++)if(!o.skip||!o.skip(X,i))holes.push(rect(X,S[i][0],w,S[i][1]));for(const[X,w]of A)holes.push(rect(X,S[3][0],w,S[3][1]));for(const X of o.oc||[])holes.push(circ(X,19.95,.6));holes.push(...(o.holes||[]));
 plate(f,rect(len/2,0,len,H),holes,.3,bk,-.3);for(const[X,w,big,k]of W)for(let i=0;i<3;i++)if(!o.skip||!o.skip(X,i))win(f,X,w,i,big,k==='p'?'p':k==='r'?(i?0:'r'):i===2?k:0);for(const[X,w]of A)win(f,X,w,3,0,o.plain?'p':0);
 for(const X of o.oc||[])oculus(f,X,19.95);for(const[X,w,q]of o.P||[])pier(f,X,w,q);footing(f,len,...c,o.gaps);crown(f,len,...c,o)};
// the end-wing pattern: three great windows, five small ones over them
const wing=(f,len,o={})=>{const m=len/2,s=len*.275;front(f,len,{...o,W:[[m-s,1.7,1],[m,1.7,1,'t'],[m+s,1.7,1]],attic:[-2,-1,0,1,2].map(i=>[m+i*2.5,1.35]),P:[[.68,1.36],[len-.68,1.36]]});for(const s of[-1,1])f.b(.95,2.5,.05,bk,m+s*(len/2-2.2),18.7,0)};
const TRI=X=>[[X-2.42,1.02],[X,1.7,1],[X+2.42,1.02]],TA=X=>[[X-2.42,1.02],[X+2.42,1.02]];
// a lumpy clipped shrub of radius 1, shared by every yew
const shrub=(()=>{const g=new THREE.SphereGeometry(1,30,20),p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3(),W=(a,b,c)=>Math.sin(a*9+b*5)*Math.sin(c*10-b*6)*.6+Math.sin(a*23-c*19)*Math.sin(b*21+c*17)*.4;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const{x,y,z}=v,h=W(x,y,z);p.setXYZ(i,x*(.95+.07*h),y*(.95+.07*h),z*(.95+.07*h));const k=.35;v.set(x+k*W(z,x,y),y+k*W(y,z,x),z+k*h).normalize();n.setXYZ(i,v.x,v.y,v.z)}return g})();
// ---- roofs: any triangles or quads turned to face upward
const mesh=(F,m)=>{const P=[];const tri=(a,b,c)=>{const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);P.push(...a,...(ny>0?b:c),...(ny>0?c:b))};for(const f of F){tri(f[0],f[1],f[2]);if(f[3])tri(f[0],f[2],f[3])}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return add(g,m,0,0,0)};
// hipped roof over an eave rectangle, cut off flat at height cap if it gets that far
const hip=(x0,x1,z0,z1,y,m,cap=99)=>{const h=Math.min(x1-x0,z1-z0)/2,r=Math.min(h*PT,cap),d=r/PT,a=[x0,y,z0],b=[x1,y,z0],c=[x1,y,z1],e=[x0,y,z1],A=[x0+d,y+r,z0+d],B=[x1-d,y+r,z0+d],C=[x1-d,y+r,z1-d],D=[x0+d,y+r,z1-d];mesh([[a,b,B,A],[b,c,C,B],[c,e,D,C],[e,a,A,D]],m);if(d<h-.05)mesh([[A,B,C,D]],m);return r};
const chimney=(x,z,w,d,y0,y1)=>{const r=w/2,o=(e,ya,yb,m)=>{const s=new THREE.Shape(),W=r+e,D=d/2+e;s.moveTo(-W,-D+W*.6);s.quadraticCurveTo(0,-D-W*.6,W,-D+W*.6);s.lineTo(W,D-W*.6);s.quadraticCurveTo(0,D+W*.6,-W,D-W*.6);add(new THREE.ExtrudeGeometry(s,{depth:yb-ya,bevelEnabled:false,curveSegments:8}).rotateX(-PI/2),m,x,ya,z)};o(.12,y0,y0+2.4,lime);o(0,y0+2.4,y1-.7,bk);o(.1,y1-.7,y1-.45,lime);o(.24,y1-.45,y1,lime);o(-.35,y1,y1+.02,dark)};
// ---- carved letters, cut out of their plane
const carve=(t,w,h,p,ry,px)=>{const e=decal((g,W,HH)=>{g.font=`600 ${px}px Georgia,'Times New Roman',serif`;g.textAlign='center';g.textBaseline='middle';try{g.letterSpacing=px*.12+'px'}catch{}g.fillStyle='#74684f';g.fillText(t,W/2,HH/2,W-10)},1024,Math.round(1024*h/w),w,h,...p,ry,{far:400});e.material.transparent=false;e.material.alphaTest=.45;return e};
// pair of tall bronze-green door lamps
const doorLamp=(p,m,k=1)=>{const[x,y,z]=p;lathe([[.001,0],[.24,0],[.24,.1],[.17,.16],[.13,.42],[.09,.5],[.095,.56],[.062,.62],[.056,2.3*k],[.085,2.32*k],[.085,2.37*k],[.055,2.4*k],[.06,2.52*k],[.12,2.6*k],[.19,2.68*k],[.19,2.72*k],[.13,2.74*k],[.001,2.75*k]],m,x,y,z,16);add(new THREE.SphereGeometry(.24,20,14),globe,x,y+2.97*k,z);lathe([[.12,0],[.09,.06],[.05,.1],[.03,.3],[.06,.36],[.02,.5],[.001,.62]],m,x,y+3.17*k,z,10);solid(x-.2,x+.2,z-.2,z+.2,y-1,y+3)};
const urn=(f,X,Y,Z)=>lathe([[.001,0],[.09,0],[.05,.07],[.14,.22],[.15,.3],[.09,.34],[.1,.4],[.001,.42]],lime,...f.at(X,Y,Z),12);

// ---- the two porches. X centre; o: r column radius, s half spacing, y0 column foot, y1 top of capital, d how far out the columns stand, flute, name
function porch(f,X,o){const{r,s,y0,y1,d}=o,b=(w,h,dd,m,x,Y,Z,q)=>f.b(w,h,dd,m,X+x,Y,Z,q),pts=[-s,s].map(x=>f.at(X+x,0,d));
 // columns
 const Ls=pts.map(p=>[p[0],L+y0+r*.62,p[2]]),hh=y1-y0-r*1.35;if(o.flute)inst(shaft(r,hh,20),lime,Ls);else for(const q of Ls)lathe(Array.from({length:9},(_,i)=>[r*(1-.15*Math.pow(i/8,1.6)),hh*i/8]),post,...q,28);
 for(const x of[-s,s]){b(r*2.8,r*.3,r*2.8,lime,x,y0,d-r*1.4);add(new THREE.TorusGeometry(r*1.08,r*.17,8,28).rotateX(PI/2),lime,...f.at(X+x,y0+r*.46,d));lathe([[r*.86,0],[r*.94,r*.06],[r*.86,r*.12],[r*.87,r*.34],[r*1.18,r*.52],[r*1.18,r*.56]],lime,...f.at(X+x,y1-r*.78,d),24);b(r*2.6,r*.24,r*2.6,lime,x,y1-r*.24,d-r*1.3);
  if(o.ped)b(r*3.1,y0+.4,r*3.1,lime,x,-.4,d-r*1.55);
  // pilaster behind each column
  b(r*2.2,y1-y0,.34,lime,x,y0,0);if(o.ped)b(r*2.6,y0+.4,.45,lime,x,-.4,0);b(r*2.5,r*.5,.44,lime,x,y1-r*.5,0);const q=f.at(X+x,0,d);solid(q[0]-r,q[0]+r,q[2]-r,q[2]+r,L-1,L+y1)}
 // entablature breaking forward over the columns, dentils, cornice, balcony
 const w=2*s+r*2,D=d+r;b(w-.1,.42,D-.06,lime,0,y1,0);b(w-.16,.62,D-.12,lime,0,y1+.42,0);for(const x of[-s,s])b(r*2.1,1.04,D,lime,x,y1,.02);b(w+.16,.12,D+.12,lime,0,y1+1.04,0);far(400,()=>{const T=[],n=Math.round(w/.2);for(let i=0;i<n;i++)T.push([...f.at(X-w/2+(i+.5)*w/n,y1+1.24,D+.1),f.ry]);for(let z=.2;z<D;z+=.2)for(const k of[-1,1])T.push([...f.at(X+k*(w/2+.08),y1+1.24,z),f.ry]);inst(new THREE.BoxGeometry(.11,.15,.11),lime,T)});
 b(w+.6,.14,D+.4,lime,0,y1+1.32,0);b(w+1,.2,D+.6,lime,0,y1+1.46,0);const T=y1+1.66,c=(x,z)=>{const p=f.at(X+x,0,z);return[p[0],p[2]]},hw=w/2-.22,Z=D-.12;
 for(const[p,q]of[[c(-hw,Z),c(hw,Z)],[c(-hw,.2),c(-hw,Z)],[c(hw,.2),c(hw,Z)]])balus(...p,...q,L+T);for(const x of[-hw,hw]){b(.62,1.0,.62,lime,x,T,Z-.31);b(.74,.12,.74,lime,x,T+1,Z-.37)}
 // limestone behind the columns, with the doorway cut in it
 const dw=o.dw,dh=o.dh;plate(f,rect(0,0,2*s,y1+.1),[rect(0,.02,dw,dh)].concat(o.grille?[rect(0,...o.grille)]:[]),.3,lime,-.1,X);b(dw,dh,.05,dark,0,0,-1.05);b(dw+.2,.12,1.1,lime,0,dh,-1);b(dw+.1,.5,1.1,step,0,-.48,-1);for(const k of[-1,1]){b(.1,dh,1,lime,k*(dw/2+.03),0,-1)}
 for(const[t,z]of[[.34,.1],[.14,.16]]){const q=.34-t;for(const k of[-1,1])b(t,dh+.34,z,lime,k*(dw/2+q+t/2),0,.2);b(dw+.68,t,z,lime,0,dh+q,.2)}
 // double doors with glass panels, brass pulls and kick plates; glazed transom
 const lh=2.25;for(const k of[-1,1]){const lw=dw/2-.02,x=k*dw/4;for(const q of[-1,1])b(.13,lh,.07,black,x+q*(lw/2-.065),.04,-.62);for(const[y,h]of[[0,.62],[lh-.16,.16],[.95,.1]])b(lw,h,.07,black,x,.04+y,-.62);b(lw-.2,lh-.7,.03,sky,x,.7,-.6);far(110,()=>{b(lw-.1,.22,.02,metalG,x,.08,-.545);bar(f.at(X+k*.1,.95,-.5),f.at(X+k*.1,1.35,-.5),.018,brass,8)})}
 b(dw,.12,.1,black,0,lh+.04,-.62);b(dw,dh-lh-.16,.03,glass,0,lh+.16,-.6);far(110,()=>b(.05,dh-lh-.16,.06,black,0,lh+.16,-.6))}

// ================= Mathematics =================
function maths(){const x0=-107.3,x1=-90.1,z0=-160.6,z1=-115.05,len=z1-z0,c=len/2;
 const W=[];for(const s of[-1,1]){W.push(...TRI(c+s*7.35),[c+s*14.55,1.7,1],[c+s*18.75,1.7,1])}
 const attic=[];for(const s of[-1,1])attic.push(...TA(c+s*7.35),[c+s*13.7,1.2],[c+s*15.5,1.2],[c+s*17.9,1.2],[c+s*19.7,1.2]);
 const P=[[.68,1.36],[len-.68,1.36]];for(const s of[-1,1])P.push([c+s*11.55,1.15],[c+s*2.95,1.7]);
 const oc=[c-7.35,c+7.35];
 // east front, with the door
 const e=face(x1,z1,PI/2);front(e,len,{W:[...W,[c,1.5,1,'t']],attic:[...attic,[c,1.5]],P,oc,mod:1,skip:(X,i)=>X===c&&i===0,holes:[rect(c,0,3.7,6.6)],gaps:[[c-2.05,c+2.05]]});
 porch(e,c,{r:.42,s:1.95,y0:1.35,y1:5.95,d:1.15,flute:1,ped:1,dw:1.9,dh:3.05,grille:[4.72,1.75,1.08]});
 {const b=(...a)=>{a[4]+=c;return e.b(...a)};   // name panel between urns, bronze grille above it
  b(2.62,.92,.14,lime,0,3.42,.2);b(1.66,.44,.03,smooth,0,3.62,.34);far(400,()=>{for(const s of[-1,1])urn(e,c+s*1.05,3.62,.4)});carve('MATHEMATICS',1.6,.36,e.at(c,3.84,.385),e.ry,132);b(2.9,.14,.4,lime,0,4.36,.18);b(3.1,.14,.52,lime,0,4.5,.18);
  for(const s of[-1,1]){b(.42,1.08,.2,lime,s*1.12,4.72,.18);b(.5,.12,.26,lime,s*1.12,5.72,.18)}b(1.75,1.1,.03,sky,0,4.71,-.05);far(400,()=>{for(const y of[4.72,5.23,5.74])b(1.75,.045,.05,iron,0,y,.02);for(let i=0;i<=3;i++)b(.045,1.06,.05,iron,-.855+i*.57,4.72,.02);for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(const s of[-1,1])bar(e.at(c-.57+i*.57-.27,4.98+j*.51-s*.23,.045),e.at(c-.57+i*.57+.27,4.98+j*.51+s*.23,.045),.012,iron,4)});
  far(160,()=>{const d=1.15+.42,G=[],F=[];for(const[x,z]of[[-1.95,d+.025],[1.95,d+.025],[-.98,d-.12],[0,d-.12],[.98,d-.12]]){for(const k of[-.2,0,.2])b(.13,.5,.03,smooth,x+k,6.43,z-.005);b(.56,.05,.05,lime,x,6.33,z);for(let i=0;i<6;i++)G.push([...e.at(c+x-.22+i*.088,6.29,z+.02),e.ry])}
   for(const s of[-1,1])for(let i=0;i<4;i++)F.push([...e.at(c+s*1.12-.135+i*.09,5.24,.385),e.ry]);inst(new THREE.BoxGeometry(.055,.07,.05),lime,G);inst(new THREE.BoxGeometry(.05,.86,.02),smooth,F)});
  // barred openings to the basement, low in the granite
  vents(e,[-18.75,-14.55,-6.1,6.1,14.55,18.75].map(d=>c+d));
  // step, landing, green lamps, yews, the pots by the door
  b(5.4,.12,2.7,step,0,0,.3);for(const s of[-1,1]){doorLamp(e.at(c+s*1.95,0,2.95),teal);b(.7,.14,.7,smooth,s*1.95,-.02,2.6)}
  // air conditioner in a ground-floor sash, as photographed
  far(120,()=>{const X=c+7.35-2.42;e.b(.7,.46,.5,concrete,X,1.75,-.25);for(let i=0;i<6;i++)e.b(.6,.02,.02,joint,X,1.82+i*.06,.25)})}
 // west front to Broadway, and the ends
 front(face(x0,z0,-PI/2),len,{W:[...W,[c,1.7,1,'t']],attic:[...attic,[c,1.5]],P,oc,mod:1});wing(face(x0,z1,0),x1-x0,{mod:1});{const n=face(x1,z0,PI);wing(n,x1-x0,{mod:1});vents(n,[4,8.6,13.2])}
 addSolid([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],L-9,E);
 // roof: copper hip, dormers on the west slope, skylight, ventilators
 const o=.92;hip(x0-o,x1+o,z0-o,z1+o,E+.04,cu);const ry=x=>E+.04+(Math.min(x-x0,x1-x)+o)*PT;
 {const z=-137.8,X=-104.2,y=ry(X);box(5.6,1.5,4.2,cu,-101.4,y,z);const w=face(-104.25,z-2.1,-PI/2);w.b(3.2,1,.06,glass,2.1,y-L+.35,0);far(200,()=>{for(let i=0;i<5;i++)w.b(.07,1,.1,sashM,2.1-1.6+i*.8,y-L+.35,0)});const g=new THREE.ExtrudeGeometry(shape([[-2.5,0],[2.5,0],[0,1]]),{depth:6,bevelEnabled:false});add(g,cu,-104.5,y+1.5,z,{ry:PI/2})}
 for(const[x,z,w,d,h]of[[-101.6,-130,2,3.4,1.5],[-98.9,-126.7,1.3,1.3,1.8],[-99.2,-149,1.4,1.6,1.7]]){const y=ry(x);box(w,h,d,copper,x,y-.3,z);box(w+.3,.1,d+.3,copper,x,y+h-.3,z);far(180,()=>{for(let i=0;i<4;i++)box(w+.06,.05,d-.3,dark,x,y+.25+i*.22,z)})}
 {const s=(x,z,w,d)=>{const y=ry(x);box(w,.5,d,copper,x,y-.12,z);box(w-.2,.06,d-.2,glass,x,y+.38,z)};s(-96,-157.6+1,1.3,2);s(-99.5,-156.5,1,1)}
 for(const[x,z]of[[-94,-152],[-103,-143],[-95,-140.5],[-104,-122]])cyl(.12,.14,1,copper,x,ry(x)-.1,z,10)}

// ================= Havemeyer =================
function havemeyer(){const xw=-107.9,xa=-90.2,xb=-62,xe=-44.9,zs=-171.2,zr=-173.6,zn=-195.7;
 // the two wings and their returns
 wing(face(xw,zs,0),xa-xw);wing(face(xb,zs,0),xe-xb);for(const[f,c]of[[face(xa,zs,PI/2),[1,0]],[face(xb,zr,-PI/2),[0,1]]]){f.b(2.4,H,.3,bk,1.2,0,-.3);pier(f,c[0]?.68:1.72,1.36);footing(f,2.4,...c);crown(f,2.4,...c)}
 // recessed centre: paired windows, then the pedimented pavilion that stands .5 m forward
 const f=face(xa,zr,0),len=xb-xa,m=len/2,h=7.2;
 for(const s of[-1,1]){const w=len/2-h,X0=s<0?0:len-w,u=face(xa+X0,zr,0),c=w/2,W=[[c-1.02,1.22,1],[c+1.02,1.22,1]];front(u,w,{c:[0,0],W:[[c-1.02,1.22,0,'r'],[c+1.02,1.22,0,'r']],attic:W.map(q=>[q[0],1.3])});
  for(let j=0;j<7;j++)for(const x of[-1.95,0,1.95])u.b(x?.56:.62,.42,.24,smooth,c+x,S[0][0]-.2+j*.5,.02);u.b(4.3,.62,.16,smooth,c,S[0][0]+S[0][1]+.02,.02);for(const x of[-1.02,1.02])for(let j=-2;j<=2;j++)plate(u,[[j*.26-.12,0],[j*.26+.12,0],[j*.36+.17,j?.9:1.08],[j*.36-.17,j?.9:1.08]],0,j?.27:.33,smooth,.02,c+x,S[0][0]+S[0][1]+.02)}
 const v=face(xa+m-h,zr+.5,0),w=2*h,P=[];for(const s of[-1,1])P.push([h+s*(h-.6),1.2],[h+s*2.6,1.5]);for(const s of[-1,1]){const r=face(xa+m+s*h,zr+(s>0?.5:0),s*PI/2);r.b(.5,H,.3,bk,.25,0,-.3);const c=s>0?[1,0]:[0,1];pier(r,.25,.5,{bare:1});footing(r,.5,...c);crown(r,.5,...c)}
 front(v,w,{W:[[h-4.75,1.2],[h,1.5],[h+4.75,1.2]],attic:[[h-4.75,1.2],[h-1.25,.8],[h,1.05],[h+1.25,.8],[h+4.75,1.2]],P,skip:(X,i)=>X===h&&i===0,holes:[rect(h,0,4.1,6.9)],gaps:[[h-2.2,h+2.2]]});
 for(const s of[-1,1]){v.b(1.7,.7,.05,lime,h+s*4.75,6.25,0);v.b(1.4,.44,.02,joint,h+s*4.75,6.38,.05);v.b(1.32,.36,.04,lime,h+s*4.75,6.42,.05)}
 porch(v,h,{r:.47,s:2,y0:.5,y1:6.1,d:1.75,dw:2,dh:3.5});
 // HAVEMEYER on the entablature, steps, lamps with the name's initials worn away, pedestals either side
 v.b(2.9,.72,.04,smooth,h,6.36,2.16);carve('HAVEMEYER',2.6,.5,v.at(h,6.74,2.215),0,150);
 for(let i=0;i<3;i++)v.b(8.6-i*.7,.17,3.9-i*.36,step,h,i*.165-.005,.2);for(const s of[-1,1]){doorLamp(v.at(h+s*2,.49,3.0),teal,1.05);v.b(1.25,1.35,1.05,lime,h+s*4.75,0,1.6);v.b(1.5,.2,1.3,lime,h+s*4.75,1.35,1.48);v.b(1.4,.22,1.2,gran,h+s*4.75,-.02,1.53);const q=v.at(h+s*4.75,0,2.1);solid(q[0]-.7,q[0]+.7,q[2]-.6,q[2]+.6,L-1,L+1.5)}
 // shield on its scrolls over the balcony window; consoles and the round-headed hood of the window above
 v.b(2.9,.2,.62,lime,h,12.05,.06);for(const s of[-1,1]){for(const[X,Y,q]of[[.62,12.5,.2],[.98,12.42,.14],[.6,13.3,.13]])add(new THREE.TorusGeometry(q,q*.42,7,18),lime,...v.at(h+s*X,Y,.36));bar(v.at(h+s*.5,13.35,.36),v.at(h+s*.72,12.6,.36),.09,lime,7);bar(v.at(h+s*.7,12.35,.36),v.at(h+s*1.2,12.32,.36),.08,lime,7);v.b(.4,4.35,.24,lime,h+s*1.22,7.7,.05);v.b(.34,.85,.42,lime,h+s*1.28,16.1,.05)}{const q=[[0,0],[.26,.12],[.44,.36],[.48,.75],[.42,1.1],[.24,1.06],[0,1.2],[-.24,1.06],[-.42,1.1],[-.48,.75],[-.44,.36],[-.26,.12]];plate(v,q,0,.3,lime,.08,h,12.28);plate(v,q.map(t=>[t[0]*.76,.14+t[1]*.76]),0,.07,smooth,.38,h,12.28);v.b(.07,.8,.03,lime,h,12.5,.45);v.b(.62,.07,.03,lime,h,12.95,.45)}
 {const R=2.15,a=.86,A=[];for(let i=0;i<=16;i++){const t=PI/2-a+2*a*i/16;A.push([Math.cos(t)*R,Math.sin(t)*R-R*Math.cos(a)])}plate(v,A,0,.42,lime,.05,h,17.08);const B=A.map(p=>[p[0]*1.12,p[1]*1.12+.02]);plate(v,[...B,...A.slice().reverse()],0,.7,lime,.05,h,17.08);v.b(3.5,.16,.66,lime,h,16.95,.05)}
 // pediment: brick tympanum, stone field with the wreathed oculus, raking cornice and cresting
 {const y=22.3,r=h*PT+.35,k=h+.75,an=Math.atan2(r,k),sl=Math.hypot(r,k);plate(v,[[-h,0],[h,0],[0,h*PT]],0,.4,bk,-.35,h,y);plate(v,[[-3.6,.15],[3.6,.15],[3.3,1.15],[1.3,1.95],[-1.3,1.95],[-3.3,1.15]],0,.12,lime,.03,h,y);
  for(const s of[-1,1])for(const[t,d,q]of[[.2,.42,-.22],[.16,.78,-.04],[.1,.86,.1]])box(sl,t,d+.4,q>.05?copper:lime,...v.at(h+s*k/2,y+r/2+q,d/2-.2),{rz:-s*an});
  add(new THREE.CircleGeometry(.46,24),dark,...v.at(h,y+1.12,.17));add(new THREE.TorusGeometry(.56,.13,8,24),lime,...v.at(h,y+1.12,.2));add(new THREE.TorusGeometry(.74,.08,6,24),lime,...v.at(h,y+1.12,.18));for(const s of[-1,1])add(new THREE.TorusGeometry(.4,.1,6,14,PI),lime,...v.at(h+s*1.5,y+1.75,.18),{rz:s*-.4});
  const n=9;for(const s of[-1,1])for(let i=0;i<=n;i++)CR.push([...v.at(h+s*k*i/n,y+r*(1-i/n)+.14,.62),0]);
  const g=new THREE.ExtrudeGeometry(shape([[-k,0],[k,0],[0,r]]),{depth:9,bevelEnabled:false});add(g,cuP,...v.at(h,y+.1,-9))}
 // east front, 49 m: the 1898 half and its northern repeat
 {const e=face(xe,zs,PI/2),l=48.8,W=[],A=[],oc=[],P=[];for(const o of[0,24.4]){for(const c of[5.35,19.05]){W.push(...TRI(o+c));A.push(...TA(o+c));oc.push(o+c)}for(const c of[11.05,13.35]){W.push([o+c,1.25]);A.push([o+c,1.25])}P.push([o+.68,1.36],[o+23.72,1.36],[o+9.4,.8],[o+15,.8])}front(e,l,{W,attic:A,oc,P})}
 // Broadway front
 {const l=25.3,c=l/2;front(face(xw,zs-l,-PI/2),l,{c:[0,1],W:[...TRI(c),[c-8.4,1.7,1],[c+8.4,1.7,1]],attic:[...TA(c),[c-9.3,1.2],[c-7.5,1.2],[c+7.5,1.2],[c+9.3,1.2]],oc:[c],P:[[.68,1.36],[l-.68,1.36],[c-4.9,1.1],[c+4.9,1.1]]})}
 // the court side: plain sash windows with stone lintels
 const pl=(f,l,n,c)=>front(f,l,{c,plain:1,W:step1(l,n).map(x=>[x,1.45,0,'p']),attic:step1(l,n).map(x=>[x,1.45])});
 pl(face(xe,-220,PI),22.5,6,[1,1]);pl(face(-67.4,-220,-PI/2),12.8,3,[1,1]);pl(face(-67.4,-207.2,0),3.1,1,[1,0]);pl(face(-64.3,-207.2,-PI/2),11.5,3,[0,0]);
 {const g=face(-64.3,zn,PI),l=21.7;g.b(l,H,.3,bk,l/2,0,-.3);crown(g,l,0,0);for(const X of range(1.8,l-1.8,6)){f0(g,X)}function f0(g,X){g.b(1.45,2.4,.04,glass,X,15,.02);g.b(1.75,.24,.12,lime,X,17.4,0);g.b(1.75,.16,.2,lime,X,14.84,0);for(const s of[-1,1])g.b(.08,2.4,.08,sashM,X+s*.68,15,.02);g.b(1.4,.08,.08,sashM,X,16.2,.02)}
  // the apse of the great lecture room (309)
  const cx=-76.2,R=10.3,y1=14-L;add(new THREE.CylinderGeometry(R,R,y1+1,40,1,false,PI/2,PI),bk,cx,L+(y1-1)/2,zn);add(new THREE.CylinderGeometry(R+.35,R+.2,.55,40,1,false,PI/2,PI),lime,cx,14.1,zn);add(new THREE.CylinderGeometry(R+.15,R+.15,1.2,40,1,false,PI/2,PI),lime,cx,L+.6,zn);const A=range(0,PI,13).map(a=>[cx+Math.cos(a)*R,zn-Math.sin(a)*R]);addSolid(A,L-2,14)}
 box(1.4,H,.3,bk,-107.3,L,-196.35);box(1.6,E-13,.35,bk,-86.2,13,-195.6);
 addSolid([[xw,-196.5],[xw,zs],[xa,zs],[xa,zr],[xb,zr],[xb,zs],[xe,zs],[xe,-220],[-67.4,-220],[-67.4,-207.2],[-64.3,-207.2],[-64.3,zn],[-86,zn]],L-9,E);
 // roof: one long hip cut flat along the ridge, a hip over each wing, another over the north-east extension
 const o=.92,y=E+.04;hip(xw-o,xe+o,zn-o,zr+o,y,cuP,4.35);hip(xw-o,xa+o,zn-o,zs+o,y+.012,cuP);hip(xb-o,xe+o,zn-o,zs+o,y+.012,cuP);hip(-67.4-o,xe+o,-220-o,-207.2+o,y+.02,cu,2.6);hip(-64.3-o,xe+o,-220-o,-190,y+.03,cu,2.6);
 // four brick chimneys, the louvred ventilators over the wings, the skylight over the lecture room
 for(const[x,z,w,d]of[[-91.9,-177.2,2,4.8],[-61.4,-177.2,2,4.8],[-92.2,-190.8,1.6,3],[-61.6,-190.8,1.6,3]]){const q=E+(d>4?1.3:1.6);chimney(x,z,w,d,q-.6,34.5);far(200,()=>{for(let i=-1;i<=1;i++)cyl(.2,.24,.5,joint,x,34.5,z+i*d*.27,10)})}
 for(const x of[-99.2,-54]){const z=-184.5,b=y+3.5;box(3.7,2,5.7,copper,x,b,z);box(4.1,.18,6.1,copper,x,b+2,z);box(3.3,.05,5.3,dark,x,b+2.18,z);far(260,()=>{for(let i=0;i<6;i++){box(3.86,.07,5.2,dark,x,b+.95+i*.17,z);box(3.2,.07,5.86,dark,x,b+.95+i*.17,z)}for(let i=0;i<=4;i++)box(.09,.22,5.3,metalG,x-1.65+i*.825,b+2.16,z);for(let i=0;i<=6;i++)box(3.3,.22,.09,metalG,x,b+2.16,z-2.65+i*.883)})}
 {const x=-76.7,z=-185.5,b=y+4.3;box(12.4,.75,3.1,cuP,x,b,z);far(260,()=>{for(const s of[-1,1])box(12.1,.42,.06,glass,x,b+.2,z+s*1.57);for(let i=0;i<=16;i++)for(const s of[-1,1])box(.07,.44,.1,cuP,x-6.05+i*.756,b+.19,z+s*1.58)});hip(x-6.5,x+6.5,z-1.8,z+1.8,b+.75,sky);far(260,()=>{for(let i=1;i<18;i++)for(const s of[-1,1]){const X=x-6.5+i*.722,k=Math.min(1,Math.min(i,18-i)*.722/1.8);bar([X,b+.78,z+s*1.8],[X,b+.78+k*1.8*PT,z+s*1.8*(1-k)],.03,cuP,4)}})}
 // plant on the extension: a brown well with two fans, grey duct boxes; lift head, small vents and pipes on the slopes
 box(8.4,2.2,9,concrete,-57.4,y+1.6,-210);box(8.7,.2,9.3,joint,-57.4,y+3.7,-210);for(const x of[-59.4,-56.2]){cyl(1.05,1.05,.9,metalG,x,y+3.9,-210.2,24);cyl(.9,.9,.03,dark,x,y+4.8,-210.2,24);far(150,()=>{for(let i=0;i<4;i++)box(1.7,.04,.16,metalG,x,y+4.84,-210.2,{ry:i*PI/4})})}
 box(3.2,2.4,6,concrete,-60.2,y+1.6,-202);for(const z of[-203,-199.5])box(3.8,2,3.1,metalG,-55.6,y+1.8,z);box(2.6,2.6,2.6,bk,-59.8,y+1.4,-196.8);
 for(const[x,z,w]of[[-87.2,-180.1,.9],[-76.6,-177.4,1.3],[-64.2,-188.6,1.6],[-52.3,-176.3,.9]]){const q=y+Math.min(4.35,(zr+o-z)*PT);box(w,1.2,w,copper,x,q-.3,z);box(w+.25,.1,w+.25,copper,x,q+.9,z)}for(const[x,z]of[[-72,-178.6],[-69.6,-178.2],[-67.8,-178.6],[-69.3,-176.9],[-67.6,-176.9],[-100.2,-176.2]]){const q=y+(zr+o-z)*PT;cyl(.22,.25,.9,copper,x,q-.2,z,12);cyl(.34,.34,.08,copper,x,q+.7,z,12)}
 // plaque by the door (National Historic Chemical Landmark, 1998), on the porch wall
 decal((g,W,Q)=>{g.fillStyle='#54452c';g.fillRect(0,0,W,Q);g.strokeStyle='#c9ad6c';g.lineWidth=8;g.strokeRect(14,14,W-28,Q-28);g.fillStyle='#e2cb93';g.textAlign='center';const t=(s,y,p,b='')=>{g.font=`${b} ${p}px Georgia,serif`;g.fillText(s,W/2,y,W-70)};t('NATIONAL HISTORIC CHEMICAL LANDMARK',74,30,'600');t('HAVEMEYER HALL',142,48,'600');['Havemeyer Hall was built between 1896 and 1898','under the leadership of Charles Frederick Chandler.','','The grand lecture hall in the center of Havemeyer','remains the signature architectural feature of','Charles Follen McKim\'s original design.'].forEach((s,i)=>t(s,212+i*42,29));t('AMERICAN CHEMICAL SOCIETY   1998',500,26)},640,560,.62,.54,...v.at(h+1.5,1.75,.225),0,{far:60,rough:.5})}

// ================= Chandler =================
function chandler(){const x0=-108.05,x1=-88.3,z0=-230.75,z1=-202.9;
 front(face(x0,z0,-PI/2),z1-z0,{W:range(3,z1-z0-3,7).map(x=>[x,1.7,1]),attic:range(3,z1-z0-3,7).map(x=>[x,1.5]),P:[[.55,1.1],[z1-z0-.55,1.1]]});
 {const l=z1-z0;front(face(x1,z1,PI/2),l,{plain:1,W:range(2.4,l-2.4,7).map(x=>[x,1.6,0,'p'])})}front(face(x1,z0,PI),x1-x0,{plain:1,W:range(2.4,17.3,5).map(x=>[x,1.6,0,'p'])});front(face(x0,z1,0),x1-x0,{plain:1,W:[]});
 // the link to Havemeyer
 {const f=face(-107.2,z1,-PI/2),l=6.4;front(f,l,{c:[0,0],W:[[l/2,1.7,1]]});const g=face(-86.4,-195.7,PI/2),k=7;front(g,k,{plain:1,c:[0,0],W:[[k/2,1.5,0,'p']]});box(2.2,H,.3,bk,-87.4,L,-202.75);froof([[-107.2,z1-.5],[-86.4,z1-.5],[-86.4,-195],[-107.2,-195]],E+.3)}
 addSolid([[x0,z0],[x1,z0],[x1,z1],[-86.4,z1],[-86.4,-195.7],[-107.2,-195.7],[-107.2,z1],[x0,z1]],L-9,E);
 const o=.92,y=E+.04;hip(x0-o,x1+o,z0-o,z1+o,y,cu,2.5);
 // white air handlers in two ranks, eight round cooling fans at their south end, the dark lift head
 for(const x of[-101.2,-96.9]){box(3.3,3.4,16.5,plainW,x,y+2,-221);box(3.4,2.5,8,plainW,x,y+2,-209.4);far(220,()=>{for(let i=0;i<7;i++)box(3.36,3.2,.08,joint,x,y+2.1,-228.4+i*2.4)});for(let i=0;i<4;i++){const z=-212.9+i*1.85;cyl(.88,.88,.7,plainW,x,y+4.5,z,24);cyl(.76,.76,.03,dark,x,y+5.2,z,20);far(150,()=>{for(let j=0;j<3;j++)box(1.4,.04,.14,metalG,x,y+5.22,z,{ry:j*PI/3})})}}
 box(2.2,3,18,concrete,-94,y+1.9,-219);box(5.7,6.8,6.4,bk,-98.2,y-.4,-201.7);box(6,.3,6.7,lime,-98.2,y+6.4,-201.7);box(1.6,.7,1.8,cu,-97,y+6.7,-201)}
const plainW=plain('#d9dcda',.8);

// ---- Broadway: the campus stands on a granite basement, with windows below the terrace and gratings in the pavement
function broadway(){const g=(z0,z1,top)=>{const f=face(XW,z0,-PI/2),l=z1-z0,n=Math.ceil((top+6)/.62);let y=top-L;for(let i=0;i<n;i++){y-=.62;f.b(l,.585,.62,base,l/2,y+.035,-.62)}f.b(l,top+5.9,.56,jointG,l/2,-L-6,-.61);const J=[];for(let i=0;i<n;i++)for(let x=(i%2?.7:1.45);x<l;x+=1.5)J.push([...f.at(x,top-L-.31-i*.62,.001),f.ry]);far(110,()=>inst(new THREE.BoxGeometry(.03,.58,.012),jointG,J));return f};
 const bays=(f,XS,z0)=>{for(const[X,w]of XS){f.b(w+.7,.4,.12,base,X,-.62,0);for(const s of[-1,1])f.b(.35,2.9,.12,base,X+s*(w/2+.17),-3.4,0);f.b(w+.9,.24,.24,base,X,-3.6,0);f.b(w,2.8,.03,rnd()<.35?glass:unlit,X,-3.4,.012);far(400,()=>{for(let i=0;i<=2;i++)f.b(.06,2.8,.05,sashM,X-w/2+w*i/2,-3.4,.03);for(const y of[-3.38,-2.1,-.7])f.b(w,.06,.05,sashM,X,y,.03);for(let i=0;i<9;i++)f.b(.028,2.8,.028,iron,X-w/2+w*(i+.5)/9,-3.4,.1)});
   // grating
   const p=f.at(X,0,.9),y=groundAt(p[0],p[2]).h;box(1.5,.1,w+1,base,p[0],y-.03,p[2]);box(1.2,.02,w+.7,dark,p[0],y+.07,p[2]);far(80,()=>{const B=[];for(let i=0;i<Math.round((w+.7)/.12);i++)B.push([p[0],y+.095,p[2]-(w+.7)/2+.06+i*.12]);inst(new THREE.BoxGeometry(1.2,.03,.03),iron,B)})}};
 {const l=45.55,c=l/2,f=g(-160.6,-115.05,L+.45);bays(f,[-18.75,-14.55,-7.35,0,7.35,14.55,18.75].map(d=>[c+d,1.9]))}
 {const f=g(-196.5,-171.2,L+.45),c=12.65;bays(f,[-8.4,0,8.4].map(d=>[c+d,1.9]))}
 {const f=g(-230.75,-196.5,L+.45);bays(f,range(3,24.85,7).map(x=>[x,1.9]))}
 // between the halls: the retaining wall with a parapet and capping, a rail along the top
 g(-171.2,-160.6,L+.02);box(.62,.95,10.6,base,XW+.31,L,-165.9);box(.8,.18,10.6,smooth,XW+.31,L+.95,-165.9);solid(XW,XW+.62,-171.2,-160.6,L-9,L+1.2);
 for(const s of[-1,1])box(.68,1.15,.68,base,XW+.32,L,-165.9+s*4.9)}

// ---- the lawns: the Moore, seats, yews, planters and bicycles
function lawn(){const SH=[];
 // Reclining Figure on its granite plinth: a limb that swells and thins along a curve
 const limb=(P,m=moore)=>{const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),n=P.length*6,s=12,V=[],I=[],fr=c.computeFrenetFrames(n);for(let i=0;i<=n;i++){const t=i/n,q=c.getPoint(t),u=t*(P.length-1),k=Math.min(P.length-2,u|0),w=u-k,e=w*w*(3-2*w),r=P[k][3]+(P[k+1][3]-P[k][3])*e;for(let j=0;j<=s;j++){const a=j/s*PI*2,A=Math.cos(a)*r,B=Math.sin(a)*r;V.push(q.x+fr.normals[i].x*A+fr.binormals[i].x*B,q.y+fr.normals[i].y*A+fr.binormals[i].y*B,q.z+fr.normals[i].z*A+fr.binormals[i].z*B)}}for(let i=0;i<n;i++)for(let j=0;j<s;j++){const a=i*(s+1)+j;I.push(a,a+1,a+s+1,a+1,a+s+2,a+s+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();add(g,m,mx,my,mz);for(const p of[P[0],P[P.length-1]])add(new THREE.SphereGeometry(p[3],12,9),m,mx+p[0],my+p[1],mz+p[2])};
 const mx=-59.2,mz=-155.4,my=L+.62;box(4.2,.62,1.7,gran,mx,L,mz);solid(mx-2.1,mx+2.1,mz-.85,mz+.85,L-1,L+1.9);
 limb([[-1.6,.16,.1,.17],[-1.35,.5,.12,.2],[-1.05,.95,.05,.27],[-.75,1.2,-.02,.25],[-.35,.95,-.05,.2],[.1,.62,0,.25],[.55,.5,.05,.27],[.95,.75,.1,.21],[1.2,1.02,.14,.2],[1.45,.7,.2,.16],[1.7,.18,.22,.15]]);
 limb([[-1.05,.98,-.05,.2],[-.8,.55,-.3,.17],[-.55,.16,-.36,.16]]);limb([[.45,.5,-.05,.22],[.85,.42,-.3,.2],[1.25,.58,-.34,.17],[1.6,.16,-.36,.14]]);limb([[-.85,1.25,0,.2],[-.93,1.5,.02,.13],[-.99,1.64,.04,.13]]);
 // two narrow beds with pale kerbs against Havemeyer's east front, clipped low (orthophoto)
 for(const[a,b]of[[-186.2,-182.1],[-181.1,-172.8]]){const x0=-44.4,x1=-42.7,zc=(a+b)/2,l=b-a;box(.3,.2,l,smooth,x1-.15,L-.02,zc);for(const z of[a+.13,b-.13])box(x1-x0-.3,.2,.26,smooth,(x0+x1-.3)/2,L-.02,z);box(x1-x0-.3,.1,l-.5,soilH,(x0+x1-.3)/2,L-.02,zc);
  for(let z=a+.62;z<b-.4;z+=.52)SH.push([-43.62+Math.sin(z*9)*.07,L+.3,z,z*5,.42,.36+.05*Math.sin(z*17),.38]);solid(x0,x1,a,b,L-1,L+.5)}
 // yew mounds and clipped balls at Mathematics' door and foot, two small conical evergreens at its corners
 const yew=(x,z,r,h)=>{for(let i=0;i<5;i++){const a=i*1.6+x,q=i?r*.5:0;SH.push([x+Math.cos(a)*q,L+h*(i?.42:.52),z+Math.sin(a)*q,a,r*(i?.55:.75),h*(i?.42:.48),r*(i?.55:.75)])}solid(x-r*.7,x+r*.7,z-r*.7,z+r*.7,L-1,L+h)};
 const c=-137.82;for(const s of[-1,1]){yew(-87.2,c+s*3.9,1.05,1.15);yew(-88.4,c+s*5.6,.9,1);for(let i=0;i<3;i++)SH.push([-88.9,L+.34,c+s*(7.4+i*1.1),i,.42,.4,.42]);for(let j=0;j<17;j++){const a=j*2.4,q=1.12-j*.063;SH.push([-87.9+Math.cos(a)*q*.16,L+.42+j*.2,c+s*20.4+Math.sin(a)*q*.16,a,q,.46,q])}
  for(let i=0;i<5;i++)yew(-88.7,c+s*(11+i*1.7),.62,.7);
  // pale pots by the door
  for(const s of[-1,1]){const[x,z]=[-85.75,c+s*2.95];lathe([[.001,0],[.2,0],[.3,.42],[.34,.44],[.34,.5],[.27,.5],[.25,.44],[.001,.44]],concrete,x,L,z,18);SH.push([x,L+.62,z,x+s,.27,.24,.27]);solid(x-.3,x+.3,z-.3,z+.3,L-1,L+.6)}
  // red-leaved Japanese maples against the wall
  {const LF=[],lg=(()=>{const g=new THREE.BufferGeometry(),q=[[0,0,-.1],[.075,.012,0],[0,0,.1],[-.075,.012,0]],P=[];for(const t of[[0,2,1],[0,3,2],[0,1,2],[0,2,3]])for(const i of t)P.push(...q[i]);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g})(),E=new THREE.Euler(),Q=new THREE.Quaternion(),M=new THREE.Matrix4(),V=new THREE.Vector3(),O=new THREE.Vector3();
   for(const[x,z,h,w]of[[-86.9,-122.6,3.5,2.1],[-86.9,-145.6,3.2,1.9],[-86.9,-150.4,2.6,1.5]]){solid(x-.15,x+.15,z-.15,z+.15,L-1,L+2);for(let i=0;i<7;i++){const a=i*2.4+x+z,k=.5+.5*rnd(),m=[x+Math.cos(a)*w*.3*k,L+h*(.32+.12*k),z+Math.sin(a)*w*.35*k],t=[x+Math.cos(a)*w*.75*k,L+h*(.6+.3*rnd()),z+Math.sin(a)*w*.95*k];bar([x+Math.cos(a)*.05,L-.05,z+Math.sin(a)*.05],m,.035,bark,5);bar(m,t,.02,bark,5);
     // each limb carries flat drooping layers of leaf
     for(let l=0;l<3;l++){const u=.45+l*.27,o=[m[0]+(t[0]-m[0])*u,m[1]+(t[1]-m[1])*u,m[2]+(t[2]-m[2])*u],R=.55+.25*rnd();for(let j=0;j<85;j++){const b=rnd()*7,d=Math.sqrt(rnd())*R;LF.push([Math.max(-89.2,o[0]+Math.cos(b)*d),o[1]+.18-d*d*.55+(rnd()-.5)*.16,o[2]+Math.sin(b)*d,rnd()*7,.75+rnd()*.6,(rnd()-.5)*1.1])}}}}
   const o=new THREE.InstancedMesh(lg,mapleM,LF.length);LF.forEach((l,i)=>o.setMatrixAt(i,M.compose(V.set(l[0],l[1],l[2]),Q.setFromEuler(E.set(l[5],l[3],l[5]*.7)),O.setScalar(l[4]))));o.castShadow=o.receiveShadow=true;put(o)}
  // stone seats on either side of the terrace
  box(3.1,.13,.62,smooth,-83.2,L+.36,c+s*3.35);for(const x of[-84.3,-82.1])box(.3,.36,.5,smooth,x,L,c+s*3.35);solid(-84.8,-81.6,c+s*3.35-.31,c+s*3.35+.31,L-1,L+.49)}
 // hedge along the north side of the Mathematics lawn
 hedge(-89,-160.5,-78.6,-159.8,.8);
 // concrete planters at the foot of the east wing
 for(const x of[-58.7,-54.3,-49.4]){const z=-170.1;lathe([[.001,0],[.42,0],[.5,.1],[.62,.6],[.62,.68],[.52,.68],[.48,.56],[.001,.56]],concrete,x,L,z,20);SH.push([x,L+.9,z,x,.55,.45,.55]);solid(x-.5,x+.5,z-.5,z+.5,L-1,L+1)}
 // bicycles in the recess east of the porch
 far(130,()=>{const z=-171.9,wh=new THREE.TorusGeometry(.33,.018,6,20),T=[],F=[];box(4.8,.05,.05,metalG,-66,L+.78,z-.35);for(const x of[-68.35,-63.65])box(.05,.8,.05,metalG,x,L,z-.35);for(let i=0;i<8;i++){const x=-68+i*.57,k=i*7%3*.05;T.push([x,L+.34,z-.5+k,PI/2],[x,L+.34,z+.5+k,PI/2]);const m=i%3===0?bronze:i%3===1?iron:metalG,q=(a,b,r=.018)=>bar([x,L+a[1],z+a[0]+k],[x,L+b[1],z+b[0]+k],r,m,6);q([-.12,.32],[-.22,.8]);q([-.2,.72],[.34,.78]);q([-.12,.32],[.36,.7]);q([-.12,.32],[-.5,.34],.012);q([-.5,.34],[-.2,.7],.012);q([.5,.34],[.34,.92]);box(.44,.03,.03,iron,x,L+.94,z+.33+k);box(.14,.05,.25,iron,x,L+.82,z-.24+k)}inst(wh,iron,T)});
 // litter bin by the court
 cyl(.28,.25,.85,iron,-83.4,L,-170.4,16);cyl(.31,.31,.06,iron,-83.4,L+.85,-170.4,16);solid(-83.7,-83.1,-170.7,-170.1,L-1,L+.9);
 inst(shrub,yewM,SH);
 // sprigs that break up the outline of the yews
 far(70,()=>{const g=new THREE.ConeGeometry(.026,.14,3,1,true).translate(0,.04,0),N=[],Q=new THREE.Quaternion(),M=new THREE.Matrix4(),P=new THREE.Vector3(),D=new THREE.Vector3(),U=new THREE.Vector3(0,1,0),K=new THREE.Vector3();for(const[x,y,z,a,rx,ry,rz]of SH){const n=Math.round(ry>.45&&rx<.5?60:Math.min(330,360*rx*Math.max(rx,ry)));for(let i=0;i<n;i++){const u=rnd()*1.15-.15,t=rnd()*6.283,q=Math.sqrt(1-u*u);N.push([x+Math.cos(t)*q*rx*.95,y+u*ry*.95,z+Math.sin(t)*q*rz*.95,Math.cos(t)*q+(rnd()-.5)*.8,u+.5+(rnd()-.5)*.6,Math.sin(t)*q+(rnd()-.5)*.8,.3+(rnd()*.5+.2)*Math.min(1,rx)])}}
  const o=new THREE.InstancedMesh(g,yewM,N.length);N.forEach((l,i)=>o.setMatrixAt(i,M.compose(P.set(l[0],l[1],l[2]),Q.setFromUnitVectors(U,D.set(l[3],l[4],l[5]).normalize()),K.setScalar(l[6]))));o.receiveShadow=true;put(o)})}

export default function build(){CR=[];PF=[];sd=11;maths();havemeyer();chandler();broadway();lawn();
 // copper cresting: a palmette with a pair of scrolls at each step; one list per hall so far ones can be culled
 const cr=new THREE.ExtrudeGeometry(shape([[-.36,0],[-.36,.2],[-.26,.27],[-.17,.18],[-.12,.3],[-.13,.4],[0,.56],[.13,.4],[.12,.3],[.17,.18],[.26,.27],[.36,.2],[.36,0]]),{depth:.05,bevelEnabled:false}).translate(0,0,-.025);
 for(const t of[p=>p[2]>-161,p=>p[2]<=-161&&p[2]>-202,p=>p[2]<=-202])far(280,()=>inst(cr,copper,CR.filter(t)));
 // carved attic panels: a wreath between hanging leaves
 far(180,()=>{inst(new THREE.TorusGeometry(.3,.09,6,18).translate(0,1.35,.04),lime,PF);inst(new THREE.SphereGeometry(.13,8,6).scale(1,1,.6).translate(0,1.35,.04),lime,PF);const l=[];for(const[y,s]of[[2.05,1],[2.4,.8],[.62,1],[.28,.8]])inst(new THREE.OctahedronGeometry(.24*s).scale(1,1,.35).translate(0,y,.03),lime,PF);inst(new THREE.BoxGeometry(.72,.07,.08).translate(0,.02,.03),lime,PF);inst(new THREE.BoxGeometry(.72,.07,.08).translate(0,2.72,.03),lime,PF);for(const s of[-1,1])inst(new THREE.BoxGeometry(.05,2.7,.05).translate(s*.36,1.37,.02),lime,PF)})}
