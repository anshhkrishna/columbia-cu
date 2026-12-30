// South Field: the Sundial on its podium at the head of the broad steps, the balustrade walls and shrub beds either side,
// the two hedged lawns, the hexagon-paved walks with their bench bays, kerbs, lamps, bins and the chained centre strip.
// Positions are measured from the 2024 orthophoto; the Sundial is from photographs (pink granite, bronze reliefs by W. O. Partridge, given 1910-14).
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,terrain,groundAt} from '../kit.js';
const CW=-1.1,SF=-2.3;                        // College Walk level, South Field level
const SX=9.6,SZ=22.3;                         // the Sundial
const X0=-12.8,X1=31.5,ZT=21.5,TD=.54;        // the broad steps: west edge, east edge, top riser, tread depth (8 risers of 15 cm)
const WALL=[[-33,-12.8,-23.25,[-27.8,-17.25]],[31.5,50.9,41.25,[35.75,46.4]]]; // balustrade walls: x of both ends, centre of the open balusters, the benches before them
const BAY=[38.9,54.1,69.4,84.6],GAP=[[34,35.6],[61.75,63.35]]; // bench bays and lawn openings along the centre walks (z)
// the planted band either side of the centre walks: hedge, ground-cover bed, kerb, where the bench stands and which way it faces, lamp
const BAND=[{h:[-2.4,-.45],b:[-.45,.95],k:[.95,1.15],bx:.22,ry:Math.PI/2,lx:-1.2,z0:29.5},{h:[19.25,20.75],b:[17.85,19.25],k:[17.65,17.85],bx:18.58,ry:-Math.PI/2,lx:19.95,z0:29.6}];
// clipped hedges round the two lawns [x0,z0,x1,z1]: north bands, the stepped outer sides with a gap each, the jogs
const HEDGE=[[-32.9,29.5,-.45,30.9],[-32.9,30.5,-31.4,35.6],[-32.9,37.2,-31.4,44.2],[-35.7,43.75,-31.4,45.15],[-35.7,44.7,-33.7,97],
 [19.25,29.6,50.6,31],[49.1,30.6,50.6,35.5],[49.1,37.1,50.6,44],[49.1,43.6,54,45],[51.6,44.6,54,97]];
// a < b with holes [[h0,h1],...] cut out
const cut=(a,b,H)=>{const o=[];let p=a;for(const[h0,h1]of H.slice().sort((u,v)=>u[0]-v[0])){if(h0>p)o.push([p,Math.min(h0,b)]);p=Math.max(p,h1)}if(p<b)o.push([p,b]);return o};
const bays=BAY.map(z=>[z-1.625,z+1.625]);

export const slabs=[
 // College Walk's brick carried out to the balustrade walls (the built-in flight runs the whole width of campus; the real one is only between the walls and at the ends)
 ...WALL.map(w=>({x0:w[0],x1:w[1],z0:21,z1:22.5,y0:CW})),
 // the landing and the flight (both drawn by hand in build), then the Sundial's podium, round platform and drum, which people climb
 {x0:X0,x1:X1,z0:21,z1:ZT,y0:CW,look:1},{x0:X0,x1:X1,z0:ZT-TD/2,z1:ZT+TD*7.5,y0:CW,y1:SF,ax:'z',steps:8,look:1},
 {x0:SX-2.2,x1:SX+2.2,z0:21,z1:24.7,y0:CW,look:1},{x0:SX-1.3,x1:SX+1.3,z0:SZ-1.3,z1:SZ+1.3,y0:CW+.3,look:1},{x0:SX-.85,x1:SX+.85,z0:SZ-.85,z1:SZ+.85,y0:CW+.72,look:1},
];

export function paint(g,{R,Gs,Br,Gn,Cn}){
 // the brick band of College Walk runs unbroken behind the Sundial; pale stone under the podium and the flight
 R(Br,5,17.1,14,21.5);R(Cn,SX-2.2,20.3,SX+2.2,21.6);R(Cn,X0,21.5,X1,25.3);for(const[a,b]of WALL)R(Br,a,21,b,22.5);
 // hexagon-paved cross walk and centre walks, then the brick side walks with their notches at the north corners
 R(Gn,-32.4,25.3,50.6,29.6);R(Gn,-.45,29.5,19.25,97);
 R(Br,-41,24,-32.4,29.6);R(Br,-41,29.5,-32.9,45.15);R(Br,-41,45.15,-35.7,97);R(Br,50.6,24,59,45);R(Br,54,45,59,97);
 // the two lawns (hedges stand on their edges) and the ground-cover beds beside the centre walks
 R(Gs,-32.9,29.5,-.45,45.15);R(Gs,-35.7,43.75,-.45,97);R(Gs,19.25,29.6,50.6,45);R(Gs,19.25,43.6,54,97);
 for(const B of BAND){R(Gs,B.b[0],31.25,B.b[1],92.3);R(Cn,B.k[0],31.25,B.k[1],92.3);const a=Math.min(B.h[0],B.k[0]),b=Math.max(B.h[1],B.k[1]);for(const[u,v]of GAP)R(Cn,a,u,b,v);for(const[u,v]of bays)R(Cn,Math.min(B.b[0],B.k[0]),u,Math.max(B.b[1],B.k[1]),v)}
 // the centre strip of lawn inside its granite kerb
 R(Cn,4.9,32,13.9,92.15);R(Gs,5.15,32.25,13.65,91.9);
 // brick thresholds through the outer hedges, the pale band set in the cross walk on the axis, a vault cover in the west walk
 R(Br,-33.4,35.6,-31.2,37.2);R(Br,48.9,35.5,50.8,37.1);R(Cn,7.05,27.5,11.75,28.25);R(Cn,-37.25,41.75,-35.85,43.1);
}

// ---- helpers
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),W=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
// many thin rods between point pairs [[x,y,z,x,y,z],...] as one instanced mesh (chains)
const rods=(L,r,m,seg=5)=>{const o=new THREE.InstancedMesh(new THREE.CylinderGeometry(r,r,1,seg,1,true),m,L.length);L.forEach((c,i)=>{V.set(c[3]-c[0],c[4]-c[1],c[5]-c[2]);const len=V.length();Q.setFromUnitVectors(UP,V.normalize());o.setMatrixAt(i,M.compose(W.set((c[0]+c[3])/2,(c[1]+c[4])/2,(c[2]+c[5])/2),Q,V.set(1,len,1)))});o.name='south-field';return put(o)};
// leafy surface: small light and dark leaves over the tint, fading to the plain tint far off
// (its own lattice noise, wrapped every 289 cells, because the shared one loses precision at leaf size this far from the origin)
const foliage=(key,col,f=30)=>pmat('fol'+key,{params:{color:col,roughness:.85},decl:`float fh(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 float fv(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y);}
 float ft(vec3 q,vec3 w){return fv(q.yz)*w.x+fv(q.xz)*w.y+fv(q.xy)*w.z;}
 float fu(vec3 q,vec3 w){return fv(vec2(q.y*.8-q.z*.6,q.y*.6+q.z*.8))*w.x+fv(vec2(q.x*.8-q.z*.6,q.x*.6+q.z*.8))*w.y+fv(vec2(q.x*.8-q.y*.6,q.x*.6+q.y*.8))*w.z;}`,
 body:`vec3 q=vWP*${f.toFixed(1)},w=abs(Nw)+.05;w/=w.x+w.y+w.z;float fd=smoothstep(1.6,.4,(fwidth(vWP.x)+fwidth(vWP.y)+fwidth(vWP.z))*${f.toFixed(1)});
 float a=ft(q,w),b=fu(q*1.73+7.,w),d=ft(q*3.1+3.,w),c=vn(vWP.xz*1.1+vWP.y*.8);float l=mix(.5,a*.42+b*.38+d*.2,fd);
 gAlb*=mix(.32,1.5,smoothstep(.2,.8,l))*(.78+.44*c);gAlb=mix(gAlb,gAlb*vec3(1.3,1.22,.6),smoothstep(.62,.9,b)*.4*fd);gN=normalize(Nw+vec3(a-.5,(d-.5)*.6,b-.5)*1.2*fd);gR=.78;`});
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// a profile [[u across, v up],...] (left foot, over the top, right foot) swept len metres along z (ax=0) or x (ax=1), every vertex nudged by up to jit: clipped planting
const lump=(pr,len,ax,jit,stp=.4)=>{const n=Math.max(2,Math.round(len/stp)),np=pr.length,P=[],I=[];const pt=(u,v,t)=>ax?P.push(t,v,-u):P.push(u,v,t);
 for(let i=0;i<=n;i++){const t=i/n*len-len/2;for(let j=0;j<np;j++){const[u,v]=pr[j],e=j===0||j===np-1?0:jit;pt(u+(rnd()-.5)*e,v+(rnd()-.5)*e*(v>.05?1:0),t+(i&&i<n?(rnd()-.5)*e:0))}}
 for(let i=0;i<n;i++)for(let j=0;j<np-1;j++){const a=i*np+j,b=a+1,c=a+np+1,d=a+np;I.push(a,c,b,a,d,c)}
 for(const[i,fl]of[[0,0],[n,1]]){const b=P.length/3;for(let j=0;j<np;j++){const k=(i*np+j)*3;P.push(P[k],P[k+1],P[k+2])}for(let j=1;j<np-1;j++)fl?I.push(b,b+j+1,b+j):I.push(b,b+j,b+j+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};

export default function build(){
 const pink=stone(5,'#ab8377',{scale:.15,k:.5,bump:.25,flood:.06}),buff=stone(5,'#c9a98f',{scale:.2,k:.35,bump:.15,flood:.1}),verd=stone(3,'#3f8070',{k:.5,bump:.25,rough:.62,metal:.25}),
  jt=plain('#6f4c44',.9,0,'jt'),mulch=stone(6,'#3a2c22',{scale:.6,k:.7,bump:.9}),hg=foliage('h','#33491b'),ivy=foliage('i','#2f5226',36),shrubA=foliage('a','#465c24',30),shrubB=foliage('b','#2f4628',34),binM=plain('#0c0e0d',.55,.5,'bin');
 // a lumpy ball for shrubs
 const blob=new THREE.SphereGeometry(1,18,12);{const p=blob.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.06*Math.sin(x*4.1+y*3.3)*Math.cos(z*3.7+y*2.1)+.025*Math.sin(x*9+z*8+y*7);p.setXYZ(i,x*k,y*k,z*k)}blob.computeVertexNormals()}
 // granite slab bench on two blocks (the pale benches along the balustrades and before the hedges). Faces +z at ry=0.
 const sbench=(x,z,ry,y,L=2.4)=>{const p=M4(x,z,ry);box(L,.11,.54,smooth,...p(0,y+.36,0),{ry});box(L-.14,.03,.46,gran,...p(0,y+.33,0),{ry});for(const s of[-1,1]){box(.3,.33,.4,gran,...p(s*(L/2-.42),y,0),{ry});box(.36,.07,.46,gran,...p(s*(L/2-.42),y,0),{ry})}const a=p(-L/2,0,-.27),b=p(L/2,0,.27);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-.5,y+.47)};
 // a clipped hedge: battered sides, flat top
 const hp=(a,h)=>[[-a,0],[-a+.03,h*.35],[-a+.07,h*.7],[-a+.13,h-.1],[-a+.26,h],[-a/3,h+.02],[a/3,h+.02],[a-.26,h],[a-.13,h-.1],[a-.07,h*.7],[a-.03,h*.35],[a,0]];
 const hdg=(x0,z0,x1,z1,h=1.1)=>{const ax=(x1-x0)>(z1-z0)?1:0,w=ax?z1-z0:x1-x0,len=ax?x1-x0:z1-z0;add(lump(hp(w/2,h),len,ax,.05,.5),hg,(x0+x1)/2,SF,(z0+z1)/2);solid(x0,x1,z0,z1,SF-1,SF+h)};
 // low ground cover between kerb and hedge
 const cover=(x0,z0,x1,z1)=>{const w=x1-x0,a=w/2-.04;add(lump([[-a,0],[-a+.05,.16],[-a+.2,.25],[0,.28],[a-.2,.25],[a-.05,.16],[a,0]],z1-z0-.08,0,.07,.35),ivy,(x0+x1)/2,SF,(z0+z1)/2);solid(x0,x1,z0,z1,SF-1,SF+.3)};

 // ---- the Sundial: square podium breaking the flight, round pink-granite platform, drum with the bronze frieze (the sphere left in 1946)
 {const Y=CW+.02;box(4.4,1.4,4.4,gran,SX,Y-1.4,22.5);box(4.48,.13,3.24,smooth,SX,Y-.13,23.12);solid(SX-2.2,SX+2.2,22.65,24.7,SF-1,CW);
  lathe([[.001,0],[1.85,0],[1.85,.26],[1.81,.3],[.001,.3]],pink,SX,Y,SZ,96);
  lathe([[.001,0],[1.3,0],[1.3,.05],[1.27,.065],[1.27,.345],[1.3,.36],[1.3,.405],[1.285,.42],[.001,.42]],pink,SX,Y+.3,SZ,96);
  const T=Y+.72;cyl(.56,.56,.006,buff,SX,T,SZ,48);
  far(200,()=>{// the bronze arcs on top that carried the date scale, and the joints of the platform's eight stones
   for(const[c,l]of[[90,104],[270,104],[0,24],[180,24]])add(new THREE.RingGeometry(.8,1.04,28,1,(c-l/2)*Math.PI/180,l*Math.PI/180).rotateX(-Math.PI/2),verd,SX,T+.007,SZ);
   for(let i=0;i<8;i++){const a=(i+.5)/8*6.283,r=1.59;box(.009,.004,.54,jt,SX+Math.sin(a)*r,Y+.3,SZ+Math.cos(a)*r,{ry:a,noShadow:true});box(.009,.26,.004,jt,SX+Math.sin(a)*1.851,Y+.01,SZ+Math.cos(a)*1.851,{ry:a,noShadow:true})}});
  far(90,()=>{// frieze: twenty-four panels, rosettes alternating with Partridge's twelve reliefs of the hours, as one band of texture round the drum
   const c=document.createElement('canvas');c.width=3072;c.height=116;const g=c.getContext('2d'),G1='#2a6255',G2='#559a87',G3='#163830';
   const fig=[(g)=>{for(const s of[-1,1]){g.save();g.rotate(s*.45);g.fillRect(-3,-22,6,48);g.beginPath();g.ellipse(0,-30,7,12,0,0,7);g.fill();g.restore()}},
    (g)=>{g.beginPath();g.arc(0,14,20,Math.PI,0);g.fill();for(let i=0;i<7;i++){g.save();g.translate(0,14);g.rotate(-Math.PI/2+(i-3)*.42);g.fillRect(-1.5,-36,3,12);g.restore()}g.fillRect(-34,14,68,4)},
    (g)=>{g.beginPath();g.ellipse(-2,8,17,12,-.3,0,7);g.fill();g.beginPath();g.arc(12,-12,7,0,7);g.fill();g.beginPath();g.moveTo(8,-18);g.lineTo(11,-27);g.lineTo(14,-19);g.lineTo(18,-26);g.lineTo(18,-15);g.fill();g.beginPath();g.moveTo(18,-11);g.lineTo(26,-9);g.lineTo(18,-7);g.fill();for(const q of[0,.35,.7]){g.beginPath();g.ellipse(-20,-4,6,20,-.5-q,0,7);g.fill()}g.fillRect(-4,18,3,14);g.fillRect(4,18,3,14)},
    (g)=>{g.beginPath();g.arc(0,0,15,0,7);g.fill();for(let i=0;i<12;i++){g.save();g.rotate(i*.5236);g.beginPath();g.moveTo(-4,-19);g.lineTo(0,-34);g.lineTo(4,-19);g.fill();g.restore()}},
    (g,k)=>{g.beginPath();g.arc(0,-18,8,0,7);g.fill();g.beginPath();g.ellipse(0,4,10,15,0,0,7);g.fill();for(const s of[-1,1]){g.beginPath();g.ellipse(s*17,-6,12,6,s*.6,0,7);g.fill();g.beginPath();g.ellipse(s*6,24,4,10,s*(.2+k*.1),0,7);g.fill()}if(k===1){g.beginPath();g.arc(0,-28,9,Math.PI,0);g.lineWidth=3;g.stroke()}if(k===2){g.fillRect(14,-2,18,3)}if(k===3){g.beginPath();g.arc(24,-22,8,.6,4.4);g.lineWidth=4;g.stroke()}},
    (g)=>{g.beginPath();g.arc(0,2,18,0,Math.PI);g.fill();g.fillRect(-22,-2,44,5);for(const s of[-1,0,1]){g.beginPath();g.ellipse(s*9,26,4,8,0,0,7);g.fill()}g.beginPath();g.ellipse(0,-14,5,10,0,0,7);g.fill()},
    (g)=>{g.beginPath();for(let i=0;i<10;i++){const r=i%2?11:28,a=i*.6283-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()},
    (g)=>{g.beginPath();g.ellipse(0,6,14,19,0,0,7);g.fill();g.beginPath();g.moveTo(-13,-8);g.lineTo(-10,-26);g.lineTo(-3,-12);g.fill();g.beginPath();g.moveTo(13,-8);g.lineTo(10,-26);g.lineTo(3,-12);g.fill()}];
   const order=[0,1,2,3,[4,0],5,[4,1],[4,2],[4,0],6,[4,3],7];
   for(let i=0;i<24;i++){const x=i*128+64;g.strokeStyle='#4a2a2466';g.lineWidth=2.5;g.strokeRect(i*128+9,9,110,98);g.strokeStyle='#ffe9df44';g.lineWidth=1.2;g.strokeRect(i*128+11,11,110,98);g.save();g.translate(x,58);
    if(i%2===0){g.fillStyle=G3;g.beginPath();g.arc(1,1.5,33,0,7);g.fill();g.fillStyle=G1;g.beginPath();g.arc(0,0,32,0,7);g.fill();g.fillStyle=G2;for(let k=0;k<10;k++){g.save();g.rotate(k*.6283);g.beginPath();g.ellipse(0,-18,5.5,11,0,0,7);g.fill();g.restore()}g.strokeStyle=G3;g.lineWidth=2;g.beginPath();g.arc(0,0,30,0,7);g.stroke();g.fillStyle=G3;g.beginPath();g.arc(0,0,8,0,7);g.fill();g.fillStyle=G2;g.beginPath();g.arc(-1,-1,5,0,7);g.fill()}
    else{const o=order[(i-1)/2],f=Array.isArray(o)?fig[o[0]]:fig[o];g.scale(1.08,1.08);g.fillStyle=g.strokeStyle=G3;g.translate(1.2,1.6);f(g,Array.isArray(o)?o[1]:0);g.translate(-1.2,-1.6);g.fillStyle=g.strokeStyle=G1;f(g,Array.isArray(o)?o[1]:0);g.globalAlpha=.35;g.fillStyle=g.strokeStyle=G2;g.scale(.8,.8);g.translate(-2,-2);f(g,Array.isArray(o)?o[1]:0)}g.restore()}
   const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const fr=new THREE.Mesh(new THREE.CylinderGeometry(1.274,1.274,.28,96,1,true),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.6,metalness:.15,polygonOffset:true,polygonOffsetFactor:-2}));fr.position.set(SX,Y+.505,SZ);put(fr);
   // the motto, on the north arc, read from College Walk; and the tick marks of the old date scale
   decal((g,S)=>{const C=S/2,k=S/2.1;g.translate(C,C);g.strokeStyle='#0f2a2399';g.lineWidth=2;for(const c0 of[90,270])for(let d=-48;d<=48;d+=3){const a=(c0+d)*Math.PI/180,r0=(d%12?.985:.95)*k,r1=1.03*k;g.beginPath();g.moveTo(Math.cos(a)*r0,-Math.sin(a)*r0);g.lineTo(Math.cos(a)*r1,-Math.sin(a)*r1);g.stroke()}
    const s='HORAM·EXPECTA·VENIET',R=.885*k;g.font=`600 ${Math.round(.08*k)}px Georgia,'Times New Roman',serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#0c211bdd';for(let i=0;i<s.length;i++){const f=(46+88*i/(s.length-1))*Math.PI/180;g.save();g.translate(Math.cos(f)*R,-Math.sin(f)*R);g.rotate(Math.atan2(-Math.cos(f),-Math.sin(f)));g.fillText(s[i],0,0);g.restore()}},1024,1024,2.1,2.1,SX,T+.012,SZ,0,{rx:-Math.PI/2,rough:.6,far:90})});
  // the givers' inscription on the south face of the podium
  far(160,()=>lines(['PRESENTED·BY','THE·CLASS·OF·1885·COLVMBIA·COLLEGE','ON·THEIR·TWENTY·FIFTH·ANNIVERSARY','JVNE·1·1910'],3.3,.62,SX,CW-.5,24.725,0,78,{shade:'#fff3',font:"'Times New Roman',Times,serif"}))}

 // Two things outside this part still assume the old South Field, so once everything has loaded:
 // 1. life.js seats its nine Sundial sitters in a ring round where the old, oversized base stood (9.5,18.5, r 3.15): move them to the rim of the real drum.
 // 2. if main.js no longer draws its survey hedge down the west lawn, hide the fillers above.
 // Both do nothing once life.js and main.js are brought into line (see this part's report).
 if(typeof requestAnimationFrame==='function'){let n=0;const sc=scene,late=()=>{const ag=globalThis.__ms?.crowd?.ag;if(!(ag&&ag.length)){if(n++<6000)requestAnimationFrame(late);return}
   for(const a of ag){const dx=a.x-9.5,dz=a.z-18.5;if(a.y===-.8&&Math.abs(Math.hypot(dx,dz)-3.15)<.02){const t=Math.atan2(dz,dx);a.x=SX+Math.cos(t)*1.2;a.z=SZ+Math.sin(t)*1.2;a.y=CW+.64}}
   let old=false;sc.traverse(o=>{if(old||!o.isInstancedMesh||o.geometry.type!=='BoxGeometry')return;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);const e=M.elements;if(Math.abs(e[12]+34.15)<.06&&Math.abs(e[14]-67)<.6){old=true;break}}});if(!old)for(const f of FILL)f.visible=false};requestAnimationFrame(late)}
 // ---- the broad flight down from College Walk: a landing and seven granite treads, with two steel handrails
 {const w=X1-X0,cx=(X0+X1)/2;box(w,.7,ZT-21,step,cx,CW-.7,(21+ZT)/2);for(let k=1;k<=7;k++)box(w,.7,TD,step,cx,CW-.15*k-.7,ZT+(k-.5)*TD);
  far(220,()=>{for(const x of[-10.2,28.9]){const z0=ZT-.25,z1=ZT+7*TD+.3,ry=t=>CW+.92-1.2*t;bar([x,ry(0),z0],[x,ry(1),z1],.024,alu,8);for(const[t,y]of[[0,CW],[.5,CW-.6],[1,SF]]){const z=z0+(z1-z0)*t;bar([x,y,z],[x,ry(t),z],.022,alu,8);cyl(.05,.05,.015,alu,x,y,z,10)}}})}

 // ---- the balustrade walls either side of the flight, the shrub beds under them and the stone benches before them
 for(const[a,b,c,BN]of WALL){const west=a<0,xi=west?b:a,xo=west?a:b,d=west?-1:1,len=b-a,mx=(a+b)/2,zc=22.75;
  box(len,1.35,.6,gran,mx,SF-.1,zc);box(len,.24,.7,smooth,mx,CW,zc);                                  // retaining wall and its plinth course
  for(const[u,v]of[[Math.min(xi,c-d*2.85),Math.max(xi,c-d*2.85)],[Math.min(xo,c+d*2.85),Math.max(xo,c+d*2.85)]]){box(v-u,.78,.5,gran,(u+v)/2,CW+.24,zc);box(v-u,.13,.66,smooth,(u+v)/2,CW+1.02,zc);solid(u,v,zc-.3,zc+.3,CW-1,CW+1.15);far(160,()=>box(v-u-2.4,.5,.03,smooth,(u+v)/2,CW+.38,zc-.26))}
  balus(c-2.3,zc,c+2.3,zc,CW+.17);                                                                    // the open bay of balusters
  for(const[x,w,h]of[[xi+d*.55,1.1,1.3],[xo-d*.55,1.1,1.3],[c-2.6,.6,1.15],[c+2.6,.6,1.15]]){box(w,h,w,gran,x,CW,zc);box(w+.12,.14,w+.12,smooth,x,CW+h,zc);box(w+.1,.22,w+.1,smooth,x,CW,zc);if(w>1){box(w,1.3,w,gran,x,SF-.1,zc);far(160,()=>{box(.66,.7,.03,smooth,x,CW+.38,zc-w/2-.012);box(.66,.7,.03,smooth,x,CW+.38,zc+w/2+.012)})}solid(x-w/2,x+w/2,zc-w/2,zc+w/2,CW-1,CW+h)}
  // raked cheek beside the steps, the outer end of the bed, the bed itself (banked up to the wall) and its kerb
  for(const x of[xi+d*.3,xo-d*.2]){const t=x===xi+d*.3?.6:.4;prism([[.3,0],[-2.95,0],[-2.95,.42],[-2.6,.5],[.3,1.25]],t,gran,x,SF,23.05,{ry:Math.PI/2});solid(x-t/2,x+t/2,23.05,26,SF-1,SF+.6)}
  const bx0=Math.min(xi+d*.6,xo-d*.4),bx1=Math.max(xi+d*.6,xo-d*.4);prism([[.02,0],[-2.62,0],[-2.62,.1],[.02,.46]],bx1-bx0,mulch,(bx0+bx1)/2,SF,23.05,{ry:Math.PI/2});box(bx1-bx0,.2,.2,gran,(bx0+bx1)/2,SF,25.77);solid(bx0,bx1,23.05,25.87,SF-1,SF+.5);
  const S=[];for(let x=bx0+.9;x<bx1-.6;x+=1.55+rnd()*.7){const r=.62+rnd()*.42,z=24.15+(rnd()-.5)*.9;S.push([x,SF+.25+r*.55,z,rnd()*6,r,r*(.8+rnd()*.3),r*(.9+rnd()*.2)]);for(let q=0;q<2;q++){const a=rnd()*6.28,k=r*(.5+rnd()*.2);S.push([x+Math.cos(a)*r*.6,SF+.2+r*(.5+rnd()*.5),z+Math.sin(a)*r*.5,rnd()*6,k,k*(.8+rnd()*.3),k])}if(rnd()<.5)S.push([x+.75,SF+.3,25.1+(rnd()-.5)*.3,rnd()*6,.4,.34,.4])}
  inst(blob,shrubA,S.filter((_,i)=>i%5<3));inst(blob,shrubB,S.filter((_,i)=>i%5>=3));
  for(const x of BN)sbench(x,21.95,Math.PI,CW)}

 // main.js still draws its older, straight survey hedges for these two lawns; at the north corners they stand out in the brick walk, a metre off the real line.
 // While they are there, thicken the hedge to swallow them. Once main.js stops drawing them these fillers hide themselves (checked once after loading, below).
 const FILL=[[-34.62,29.5,-32.8,35.6],[-34.62,37.2,-32.8,43.9],[50.5,29.6,52.52,35.5],[50.5,37.1,52.52,43.7]].map(([x0,z0,x1,z1])=>{const o=new THREE.Mesh(lump(hp((x1-x0)/2,1.1),z1-z0,0,.05,.5),hg);o.position.set((x0+x1)/2,SF,(z0+z1)/2);o.castShadow=o.receiveShadow=true;o.name='south-field';return put(o)});
 // ---- hedges round the lawns, and the planted bands beside the centre walks with their bench bays and openings
 for(const h of HEDGE)hdg(...h);
 for(const B of BAND){for(const[u,v]of cut(B.z0+1,97,GAP))hdg(B.h[0],u,B.h[1],v);
  for(const[u,v]of cut(31.25,92.3,GAP.concat(bays))){cover(B.b[0],u,B.b[1],v);box(B.k[1]-B.k[0],.13,v-u,gran,(B.k[0]+B.k[1])/2,SF,(u+v)/2)}
  for(const z of BAY)sbench(B.bx,z,B.ry,SF,2.5)}
 // granite kerbs: round the centre strip, along the north hedges and beside the brick walks
 {const K=[[4.9,32,5.15,92.15],[13.65,32,13.9,92.15],[5.15,32,13.65,32.25],[5.15,91.9,13.65,92.15],[-32.9,29.3,-.45,29.5],[19.25,29.4,50.6,29.6],[-35.9,45.15,-35.7,97],[54,45,54.2,97],[-33.1,29.3,-32.9,35.6],[-33.1,37.2,-32.9,43.75],[50.6,29.4,50.8,35.5],[50.6,37.1,50.8,43.6]];for(const[x0,z0,x1,z1]of K)box(x1-x0,.12,z1-z0,gran,(x0+x1)/2,SF,(z0+z1)/2)}

 // ---- stone benches before the north hedges, lamps in the hedge line and behind each bench bay, litter bins at the hedge corners
 for(const x of[-27.5,-20.6,-13.5,31.9,38.8,45.7])sbench(x,28.9,Math.PI,SF,2.5);
 lamps([[-33.25,31.6],[-22.25,29.8],[-11,29.8],[-1.2,30.25],[19.95,30.35],[29.4,29.9],[40.45,29.9],[48.6,29.9],...BAND.flatMap(B=>BAY.map(z=>[B.lx,z]))]);
 {const P=[-.2,-.85,-1.5].map(x=>[x,28.95]).concat([19,19.65,20.3].map(x=>[x,29.05])),SL=[];for(const[x,z]of P){cyl(.245,.21,.8,dark,x,SF+.03,z,14);for(const y of[.06,.84])add(new THREE.TorusGeometry(.275,.022,6,22).rotateX(Math.PI/2),binM,x,SF+y,z);cyl(.29,.29,.03,binM,x,SF+.86,z,22);cyl(.2,.2,.035,dark,x,SF+.862,z,18);for(let i=0;i<22;i++){const a=i/22*6.283;SL.push([x+Math.cos(a)*.272,SF+.45,z+Math.sin(a)*.272,Math.PI/2-a])}solid(x-.28,x+.28,z-.28,z+.28,SF-1,SF+.9)}far(140,()=>inst(new THREE.BoxGeometry(.045,.8,.012),binM,SL))}

 // ---- post and chain round the centre strip (the chains round the College Walk lawns, which used to be drawn here, are college-walk.js's now)
 {const pg=new THREE.CylinderGeometry(.03,.04,.8,8),kg=new THREE.SphereGeometry(.055,7,5),sag=t=>.72-.26*4*t*(1-t);
  const run=(pts,y,stp=2.6)=>{const PO=[],CH=[];for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/stp));for(let i=0;i<n;i++){const x=a+(c-a)*i/n,z=b+(d-b)*i/n,x2=a+(c-a)*(i+1)/n,z2=b+(d-b)*(i+1)/n;PO.push([x,z]);for(let q=0;q<6;q++){const t0=q/6,t1=(q+1)/6;CH.push([x+(x2-x)*t0,y+sag(t0),z+(z2-z)*t0,x+(x2-x)*t1,y+sag(t1),z+(z2-z)*t1])}}}
   far(260,()=>{inst(pg,iron,PO.map(p=>[p[0],y+.4,p[1]]));inst(kg,iron,PO.map(p=>[p[0],y+.83,p[1]]))});far(110,()=>rods(CH,.011,iron,4))};
  run([[5.5,32.6],[13.3,32.6],[13.3,91.55],[5.5,91.55],[5.5,32.6]],SF);}

 // ---- pop-up sprinkler heads in the lawns
 far(45,()=>{const L=[];for(const[x0,x1]of[[-30,-4],[22.5,48]])for(let x=x0;x<=x1;x+=8.6)for(let z=33;z<96;z+=9)L.push([x,SF+.004,z]);for(let z=36;z<92;z+=9)L.push([9.4,SF+.004,z]);inst(new THREE.CylinderGeometry(.045,.05,.02,10),dkb,L)});
 // ---- drain grate at the foot of the steps, a manhole in the cross walk
 far(120,()=>{box(.66,.02,.66,iron,SX,SF,25.75);box(.56,.022,.56,dark,SX,SF,25.75);for(let i=0;i<7;i++)box(.035,.026,.56,iron,SX-.24+i*.08,SF,25.75);cyl(.4,.4,.014,dkb,-6.1,SF,26.4,28);cyl(.33,.33,.018,iron,-6.1,SF,26.4,28)});
 // small round drains along the hedge side of both centre walks
 far(70,()=>inst(new THREE.CylinderGeometry(.14,.14,.012,14),iron,[40.6,47.25,60,77,89.5].flatMap(z=>[[1.42,SF+.006,z],[17.38,SF+.006,z]])));
}
