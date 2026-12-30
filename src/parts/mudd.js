// The north-east corner: the Seeley W. Mudd Building (Voorhees, Walker, Smith & Smith, 1961), the Engineering Terrace (1966),
// the Sherman Fairchild Center (Mitchell/Giurgola, 1977), the Computer Science building (Kliment & Halsband, 1983), the
// Schapiro Center or CEPSR (Hellmuth, Obata & Kassabaum, 1992) and Schermerhorn Extension.
// CEPSR is in mudd-cepsr.js, Fairchild in mudd-fairchild.js, shared walls and windows in mudd-kit.js; this file has the rest,
// the ground between them and the stairs down to 120th Street.
import {THREE,add,box,cyl,sphere,lathe,prism,bar,solid,inst,range,rail,lamps,far,fwall,froof,gran,step,concrete,copper,iron,dark,hedgeM,globe,alu,addSolid,slabs as deck,terrain,groundAt,lines,decal,stone,plain} from '../kit.js';
import {L,P,S,F,sig,pw,win,block,many,flush,hand,brk,pink,lime,conc,white,tin,grey,roofM,paleRoof,dimG,litG,seam,fan} from './mudd-kit.js';
import {cepsr,CX} from './mudd-cepsr.js';import {fairchild} from './mudd-fairchild.js';

export const drop=[[77.3,-281.7],[6,-272.7],[70,-243],[107.5,-254.2],[115.5,-211.2],[-21.1,-285.8],[41,-285.7]];
export const places=[['Schapiro Center (CEPSR)',10,-262,26,'Engineering and physical science research, 1992. Bridges on both sides join it to Pupin and Mudd.'],['Fairchild Center',66,-226,22,'Biology, 1977. The red tile is a thin screen hung in front of the real walls.'],['Le Marteleur',51.5,-251,7,'Constantin Meunier\'s metalworker, given by the School of Mines class of 1889.']];
export const trees=[[91.8,-233,9,1],[104.6,-226,8,0],[91.4,-219.5,8.5,2]];
export const stops=[['Engineering Terrace',44,-236,0]];

// ---- levels. The campus deck is one slab at 4.3; open it where the real ground is lower: the stairs to 120th Street,
// the court behind Fairchild, and under the buildings that stand on Amsterdam Avenue. Runs after every part has loaded.
const Y0=-7.12,Y1=-1.15,OUT=[[-20.4,40.7,-296.2,-292.05],[-20.4,-17.15,-292.25,-277.4],[37.45,40.7,-292.25,-279.1],[108.4,128.2,-271.1,-200.1],[85.85,108.4,-271.1,-206.5],[82.7,87,-215.6,-206.5],[66.2,73,-296.2,-293.7]];
const cut=([a,b,c,d])=>{for(let i=deck.length-1;i>=0;i--){const s=deck[i];if(s.y0!==L||s.y1!==L||s.look||s.bridge||s.steps||s.x1<=a||s.x0>=b||s.z1<=c||s.z0>=d)continue;const o=[],m=Math.max(s.z0,c),n=Math.min(s.z1,d);
 if(s.z0<c)o.push({...s,z1:c});if(s.z1>d)o.push({...s,z0:d});if(s.x0<a)o.push({...s,x1:a,z0:m,z1:n});if(s.x1>b)o.push({...s,x0:b,z0:m,z1:n});deck.splice(i,1,...o)}};
export const slabs=surfaces();
function* surfaces(){OUT.forEach(cut);const z={z0:-295.7,z1:-292.25};
 yield{x0:1.6,x1:17.1,z0:-296,z1:-292.25,y0:Y0};yield{x0:-14.3,x1:1.6,...z,y0:Y1,y1:Y0,ax:'x',steps:34};yield{x0:17.1,x1:33,...z,y0:Y0,y1:Y1,ax:'x',steps:34};
 yield{x0:-20.4,x1:-14.3,z0:-295.7,z1:-290.7,y0:Y1};yield{x0:33,x1:40.7,z0:-295.7,z1:-290.4,y0:Y1};
 yield{x0:-20.4,x1:-17.15,z0:-290.7,z1:-277.4,y0:Y1,y1:L,steps:33};yield{x0:37.45,x1:40.7,z0:-290.4,z1:-279.1,y0:Y1,y1:L,steps:33};
 yield{x0:66.2,x1:73,z0:-296,z1:-293.7,y0:L,bridge:1};yield{x0:66.2,x1:73,z0:-296,z1:-293.7,y0:-8.1};
 // Fairchild's long stair and the landing under its south-west corner (drawn in mudd-fairchild.js)
 yield{x0:51,x1:53.5,z0:-209.4,z1:-200.2,y0:8.1,y1:L,look:1};yield{x0:49,x1:53.5,z0:-215.7,z1:-209.4,y0:8.1,look:1};yield{x0:50.9,x1:60.6,z0:-218.6,z1:-215.7,y0:8.1,look:1}}

// ---- ground: pale squares in a grid of brick bands on the bay lines of CEPSR, traced from the 2024 aerial photo
const G=3.718,X0=CX-5.5*G;
// raised beds: outline, and whether it is lawn or shrubs
const arc=(x,z,r,a,b,n=14)=>range(a,b,n).map(t=>[x+Math.cos(t)*r,z+Math.sin(t)*r]);
const BEDS=[
 [[47.2,-257.3],[56.9,-257.3],[56.9,-244.4],[47.2,-244.4],...arc(45.9,-250.9,3.3,1.16,-1.16)],
 [[46.2,-271],[46.2,-267],...arc(51.4,-267.4,5.2,3.06,.35,16),[57.3,-265.6],[57.3,-271]],
 [[46.6,-239.5],[46.6,-225.3],...arc(CX,-223.1,32.6,-.068,-.53,14)],
 [[37.6,-276.6],[40.1,-276.6],[40.1,-260.2],[31.2,-260.2],[31.2,-261.8],[37.6,-261.8]],
 [[-10.9,-261.8],[-10.9,-260.2],[-17.1,-260.2],[-17.1,-261.8]],
 [...arc(CX,-223.1,27,-.98,-.52,12),[40.6,-236.6],[40.6,-240],...arc(37,-240,3.6,0,-1.57,8),[25.2,-243.6]],
 [...arc(CX,-223.1,27,-2.16,-2.62,12),[-16.6,-236.6],[-16.6,-240],...arc(-13,-240,3.6,-3.14,-1.57,8),[-5,-243.6]]];
export function paint(g,{R,poly,Gs,Br,Gn,As,Cn}){
 R(Cn,-17,-258.4,37.4,-249.6);R(Cn,37.4,-279,57.6,-215.4);R(Br,-17,-249.6,37.4,-248);
 for(let i=-2;i<21;i++){const x=X0+i*G;if(x<37)R(Br,x-.5,-257,x+.5,-249.6);else if(x<57.6)R(Br,x-.5,-279,x+.5,-215.4)}
 R(Br,-17,-257.8,37.4,-256.9);for(let z=-257.35-G*5;z<-216;z+=G)R(Br,37.4,z-.5,57.6,z+.5);
 g.fillStyle=Cn;g.beginPath();g.arc(45.9,-250.9,3.2,0,7);g.fill();
 // the walk behind Mudd's parapet and its corner on Amsterdam
 R(Cn,46,-296,128,-293.6);R(Cn,121.4,-296,128,-271);for(let z=-294.6;z<-272;z+=3.3)R(Br,121.4,z,128,z+.8);for(const x of[123.2,126.4])R(Br,x-.4,-296,x+.4,-271);
 R(Cn,-27,-298,128,-296);R(Gn,-20.5,-292.4,-17,-277.4);R(Gn,37.3,-292.4,40.8,-279.1);R(Gn,-27,-296,46,-292);R(Gn,40.7,-292,46,-279);
 // brick court south of Fairchild with thin granite lines
 R(Br,53.6,-215.6,82.7,-200);for(const z of[-213.9,-206.4])R(Gn,53.6,z-.2,82.7,z+.2);for(const x of[64,72.4])R(Gn,x-.2,-215.6,x+.2,-200);
 // the sunken court: asphalt drive from the Amsterdam gate, planting along the sides
 R(Gs,86.9,-244.2,108.4,-206.5);R(Cn,127,-296,128,-200);R(As,96.4,-240.6,128,-235.4);R(As,94.6,-240.6,100.6,-212);R(Cn,82.7,-215.6,94.6,-206.5);R(Cn,86.9,-244.2,89.4,-212);
 for(const b of BEDS){poly(b);g.fillStyle=Gs;g.fill()}}

// ---- Mudd: a brick slab with a grid of small square windows, a colonnade of white fins under the coping, and a stepped brick core
const M={x0:46.1,x1:121.4,z0:-293.6,z1:-271.2,g:8,b:38.5,t:41.7},FH=3.4;
function wallM(f,w,cols,o={}){const H=[];for(const u of cols)for(let k=0;k<9;k++){const y=M.g+k*FH+.95;if(o.skip&&o.skip(u,k))continue;H.push([u-.88,y,1.76,1.75]);win(f,u,y,1.76,1.75,{d:.2,rev:brk,fr:white,rail:.5,sill:pink})}
 pw(f,-w/2,w/2,M.g,M.b,H,brk);
 // granite ground storey with a tall window to each pair of bays
 const T=[];for(let i=0;i<cols.length;i+=2){const u=cols[i];if(o.low&&!o.low(u))continue;T.push([u-.95,L+.75,1.9,2.35]);win(f,u,L+.75,1.9,2.35,{d:.22,rev:pink,fr:tin,mull:1})}
 pw(f,-w/2,w/2,L-.3,M.g,T,pink);f.b(w+.12,.28,.16,pink,0,M.g-.1,0);
 // top storey
 f.b(w+.14,.42,.34,conc,0,M.b,-.04);f.b(w+.1,2.5,.1,dark,0,M.b+.4,-.55);f.b(w+.3,.12,.62,dark,0,M.t-.6,-.05);f.b(w+.36,.5,.7,conc,0,M.t-.48,-.1);
 const n=Math.round(w/1.6);for(let i=0;i<=n;i++)many(conc,400,...f.p(-w/2+.45+(w-.9)*i/n,M.b+1.65,-.2),f.ry,.92,2.5,.5)}
function mudd(){const{x0,x1,z0,z1,t}=M,w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;
 const N=range(-w/2+1.9,w/2-1.9,23),Wd=range(-d/2+2.2,d/2-2.2,7),So=[...range(48.1,61,5),...range(85,119.3,12)].map(x=>x-cx);
 wallM(F(cx,z1,0),w,So,{low:u=>u+cx<57});wallM(F(cx,z0,P),w,N);
 wallM(F(x0,cz,-P/2),d,Wd,{skip:(u,k)=>k===5&&u<-3&&u>-8,low:u=>Math.abs(u)>2});wallM(F(x1,cz,P/2),d,Wd);
 block(x0+.8,x1-.8,z0+.8,z1-.8,t-1.1,.5,roofM);for(const[a,b,c,e]of[[x0,x1,z0,z0+.6],[x0,x1,z1-.6,z1],[x0,x0+.6,z0,z1],[x1-.6,x1,z0,z1]])block(a,b,c,e,t-.6,.62,conc);
 addSolid([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],-9,t);
 // campus-level doors on the west side, under a thin canopy
 {const f=F(x0,-276.2,-P/2);f.b(4.6,3,.1,litG,0,L,.03);for(const u of[-2.3,-1.15,0,1.15,2.3])f.b(.09,3,.14,tin,u,L,.08);f.b(4.7,.1,.14,tin,0,L+2.25,.08);f.b(5.6,.22,2.4,conc,0,L+3.1,1.1);far(60,()=>{for(const u of[-.7,-.45,.45,.7])f.b(.03,.5,.05,alu,u,L+.8,.17)})}
 // stepped core: penthouse, lift tower, chimney
 const brick=(a,b,c,e,y,h)=>{block(a,b,c,e,y,h,brk);block(a-.06,b+.06,c-.06,e+.06,y+h-.02,.22,conc)};
 brick(55.6,90.7,-285,-271.1,t-1,7.6);brick(66.3,78.1,-281.3,-270.7,48,12.2);brick(64.4,67.2,-274.4,-270.2,40,22);block(66.7,77.7,-280.9,-271.2,60.32,.1,paleRoof);
 {const f=F(80,-271.1,0);for(const u of[-23.6,-21,-18.4,3.5,5.8,8.1])f.b(2,1.3,.12,dark,u,45.2,.03)}
 for(const x of[69.3,72.2,75.1])for(const y of[50.5,54])F(x,-270.7,0).b(1.7,1.7,.1,dimG,0,y,.02);
 plantM(t)}
function plantM(t){const y=t-.6;
 // five cooling-tower cells and the old steel frame beside them
 block(92.8,113.4,-290.6,-284.2,y+1,3.4,grey);for(const x of range(93.2,113,8))for(const z of[-290.3,-284.5])box(.2,1.1,.2,iron,x,y,z);
 far(400,()=>{for(const x of range(93.6,112.6,20))for(const z of[-290.68,-284.12])box(.06,3,.06,alu,x,y+1.2,z)});
 for(const x of[94.9,98.4,103,107.5,111.1])fan(x,y+4.4,-287.7,1.72,grey);
 const ru=stone(3,'#6d4334',{k:.6,bump:.3}),X=range(91.4,113.6,4),Z=[-282.6,-278.2,-273.9];
 for(const x of X){for(const z of Z)box(.28,5.4,.28,ru,x,y,z);box(.24,.3,8.9,conc,x,y+5.3,-278.25)}for(const z of Z)for(const h of[2.6,5.2])box(22.4,.24,.22,ru,102.5,y+h,z);
 far(400,()=>{for(let i=0;i<3;i++)for(const s of[0,1])bar([X[i+s],y,-282.6],[X[i+1-s],y+5.2,-282.6],.05,ru);for(const z of range(-282,-274.6,7))box(22,.1,.12,ru,102.5,y+5.5,z)});
 block(92,113,-281.8,-274.6,y,1.7,dark);block(117,119.6,-289.6,-283,y,3.4,roofM);block(48.8,49.6,-289,-276,y,.5,conc);
 for(const[x,z]of[[84.5,-283],[88,-276]])box(2.4,1.6,1.8,grey,x,48.4,z);cyl(.05,.05,7,iron,82.5,48.4,-273,6)}

// ---- the wall of the deck along 120th Street and Amsterdam Avenue: coursed granite with a plinth and a coped parapet
function streetWalls(){const g=(x,z)=>terrain(x,z);
 const run=(a,b,z,dz)=>{for(let x=a;x<b-.01;){const e=Math.min(b,x+8),y=Math.min(g(x,z+dz),g(e,z+dz))-.6;block(x,e,z-.12,z+.12,y,L+1.05-y,pink);block(x,e,z-.24,z+.1,y,1.45,plinth);x=e}block(a-.05,b+.05,z-.24,z+.24,L+1.03,.2,smoothG);solid(a,b,z-.15,z+.15,-11,L+1.1)};
 run(-24.5,-20.4,-296.05,-1);run(40.7,66.2,-296.05,-1);run(73,128.05,-296.05,-1);
 {for(let z=-296;z<-271.3;){const e=Math.min(-271.2,z+8),y=Math.min(g(129,z),g(129,e))-.6;block(127.95,128.17,z,e,y,L+1.05-y,pink);block(127.95,128.3,z,e,y,1.45,plinth);z=e}block(127.8,128.3,-296.2,-271.2,L+1.03,.2,smoothG);solid(127.9,128.2,-296.2,-271.2,-11,L+1.1)}
 // the street door of Mudd: a deep opening in the wall, glass doors at the back
 {const y=-8.1,x=69.6,f=F(x,-293.72,P);block(66.2,73,-296.1,-293.7,-4.4,8.65,pink);block(66.1,73.1,-296.3,-296,-4.5,.5,smoothG);block(66.2,73,-296.18,-296,L+1.03,.2,smoothG);block(66.2,73,-296.17,-295.93,L,1.05,pink);solid(66.2,73,-296.2,-295.9,-4.4,L+1.1);
  f.b(6.8,3.7,.1,litG,0,y,0);for(const u of range(-3.3,3.3,7))f.b(.1,3.7,.16,tin,u,y,.05);f.b(6.8,.12,.16,tin,0,y+2.35,.05);solid(66.2,73,-293.75,-293.5,-9,-4);
  far(60,()=>{for(const u of[-.9,-.2,.2,.9])f.b(.03,.5,.06,alu,u,y+.8,.16)});for(const u of[-1.7,1.7])f.b(1.1,.05,.2,globe,u,-4.45,1.2);
  sig(['SEELEY W. MUDD BUILDING'],5.4,.42,x,-3.55,-296.34,P,130);sig(['500 WEST 120TH STREET'],2.6,.2,x,-4.28,-296.34,P,120)}}
const plinth=stone(5,'#968e86',{scale:.2,k:.5,bump:.3}),smoothG=stone(5,'#c2b7aa',{scale:.2,k:.4,bump:.2});

// ---- the stairs from 120th Street up either side of CEPSR
function stairs(){const z=-295.85,w=(pts)=>prism(pts,.3,pink,0,0,z);
 for(const s of S){const e=s<0?-20.4:40.7,X=u=>s<0?1.6-u:17.1+u,m=s<0?-14.3:33;w([[X(0),-9.5],[X(0),Y0+1.05],[m,Y1+1.05],[e,Y1+1.05],[e,-9.5]].sort(()=>0));
  bar([X(0),Y0+1.12,z],[m,Y1+1.12,z],.16,smoothG,4);block(Math.min(m,e),Math.max(m,e),z-.2,z+.2,Y1+1.03,.14,smoothG);
  for(let i=0;i<5;i++){const a=X(i*3.18),b=X(i*3.18+3.18);solid(Math.min(a,b),Math.max(a,b),z-.15,z+.15,-10,Y0+(Y1-Y0)*(i+1)/5+1)}solid(Math.min(m,e),Math.max(m,e),z-.15,z+.15,-10,Y1+1.1);
  hand([X(0),Y0,-292.6],[m,Y1,-292.6]);hand([X(0),Y0,-295.45],[m,Y1,-295.45]);
  const zf=s<0?-277.4:-279.1,zl=s<0?-290.7:-290.4;for(const x of s<0?[-20.15,-17.4]:[37.7,40.45])hand([x,Y1,zl],[x,L,zf]);
  const o=s<0?-20.55:40.85;rail(o,zl-1.4,o,zf,L);if(s>0)rail(40.85,-295.9,40.85,-291.8,L);else rail(-20.55,-295.9,-20.55,-291.9,L)}
 rail(-17.1,-292.12,-10.4,-292.12,L);rail(30.7,-292.12,37.4,-292.12,L)}

// ---- raised beds with granite kerbs you can sit on, and the metalworker in the largest
function beds(){BEDS.forEach((b,i)=>{const h=.5;for(let k=0;k<b.length;k++){const a=b[k],c=b[(k+1)%b.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<.05)continue;const ry=Math.atan2(-(c[1]-a[1]),c[0]-a[0]);box(l+.3,h,.34,concG,(a[0]+c[0])/2,L,(a[1]+c[1])/2,{ry});box(l+.36,.07,.42,smoothG,(a[0]+c[0])/2,L+h,(a[1]+c[1])/2,{ry})}
  const s=new THREE.Shape(b.map(p=>new THREE.Vector2(p[0],-p[1]))),g=new THREE.ShapeGeometry(s).rotateX(-P/2);add(g,i===3||i===4||i>4?soil:turf,0,L+h-.06,0,{noShadow:true});addSolid(b,L-1,L+h);
  if(i>2)shrub(b)});
 for(const[x,z,l,ry]of[[52,-257.65,0,0]])0;marteleur(52.9,-251.1)}
const concG=stone(5,'#aaa093',{scale:.2,k:.45,bump:.3}),turf=stone(7,'#66752f',{scale:.5,k:1,bump:1}),soil=stone(7,'#4c4526',{scale:.6,k:1,bump:1.2}),leafA=stone(7,'#5a6d33',{scale:.9,k:.9,bump:1.4});
function shrub(b){let a=1e9,c=-1e9,d=1e9,e=-1e9;for(const p of b){a=Math.min(a,p[0]);c=Math.max(c,p[0]);d=Math.min(d,p[1]);e=Math.max(e,p[1])}const L1=[];let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,ins=(x,z)=>{let k=false;for(let i=0,j=b.length-1;i<b.length;j=i++){const p=b[i],q=b[j];if((p[1]>z)!==(q[1]>z)&&x<(q[0]-p[0])*(z-p[1])/(q[1]-p[1])+p[0])k=!k}return k};
 for(let x=a+.7;x<c;x+=.85)for(let z=d+.7;z<e;z+=.85){const u=x+r()*.4-.2,v=z+r()*.4-.2,k=.36+r()*.3;if(ins(u+.5,v)&&ins(u-.5,v)&&ins(u,v+.5)&&ins(u,v-.5))L1.push([u,L+.45+k*.5,v,r()*6,k,k*.95,k])}
 const g=new THREE.SphereGeometry(1,11,8),q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),f=.86+.24*Math.sin(x*5+y*7)*Math.cos(z*6+y*3);q.setXYZ(i,x*f,y*f,z*f)}g.computeVertexNormals();far(250,()=>inst(g,leafA,L1))}
// Le Marteleur (Constantin Meunier, cast given in 1914): a smelter in leather apron and visor, left hand on his hip, resting on his tongs. Faces west.
function marteleur(x,z){const bz=dkBz,y=L+.45,T=y+1.35;box(1.5,.22,1.5,gran,x,y,z);box(1.12,1.05,1.12,gran,x,y+.2,z);box(1.24,.12,1.24,gran,x,T-.12,z);box(.86,.08,.8,bz,x,T,z);solid(x-.75,x+.75,z-.75,z+.75,L,T+2);
 const q=(u,h,v)=>[x-v,T+.08+h,z+u],b=(a,c,r,r2=r)=>{const A=new THREE.Vector3(...q(...a)),B=new THREE.Vector3(...q(...c)),d=B.clone().sub(A),e=add(new THREE.CylinderGeometry(r2,r,d.length(),12),bz,(A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);e.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());sphere(r2,bz,B.x,B.y,B.z)};
 // boots, apron, body
 for(const[u,v]of[[-.17,.1],[.17,-.04]]){b([u,.04,v],[u*.8,.6,v*.5],.085,.09);const e=q(u,.05,v+.08);sphere(1,bz,...e,{s:[.16,.075,.085]})}
 const sk=new THREE.LatheGeometry([[.25,0],[.31,.02],[.3,.3],[.25,.62],[.2,.86],[.17,.94]].map(p=>new THREE.Vector2(...p)),18),sp=sk.attributes.position;for(let i=0;i<sp.count;i++){const a=Math.atan2(sp.getX(i),sp.getZ(i)),f=1+.07*Math.sin(a*6)*(1-sp.getY(i));sp.setX(i,sp.getX(i)*f*.78);sp.setZ(i,sp.getZ(i)*f)}sk.computeVertexNormals();add(sk,bz,...q(0,.34,0));
 add(new THREE.LatheGeometry([[.16,0],[.185,.12],[.215,.34],[.205,.46],[.12,.55],[.07,.58]].map(p=>new THREE.Vector2(...p)),18),bz,...q(0,1.16,0),{s:[.72,1,1.1]});
 b([-.21,1.6,0],[-.31,1.28,.02],.075,.062);b([-.31,1.28,.02],[-.29,.98,.14],.06,.05);b([.21,1.6,0],[.42,1.32,-.03],.075,.062);b([.42,1.32,-.03],[.2,1.17,.1],.06,.05);
 b([0,1.68,0],[0,1.8,.01],.062,.06);sphere(1,bz,...q(-.01,1.88,.02),{s:[.115,.135,.095]});box(.3,.07,.24,bz,...((p)=>[p[0]-.05,p[1],p[2]])(q(-.02,1.95,.02)),{rz:.18});sphere(1,bz,...q(0,1.97,-.01),{s:[.12,.07,.11]});
 // tongs with their ring on the ground
 for(const k of[-.02,.02])b([-.29+k,1,.15],[-.42+k,.14,.24],.016);add(new THREE.TorusGeometry(.085,.022,8,18),bz,...q(-.43,.09,.25),{ry:P/2});
 far(40,()=>lines(['LE MARTELEUR','CONSTANTIN MEUNIER'],.8,.24,x-.572,T-.7,z,-P/2,150,{color:'#3a332a'}))}

// ---- Computer Science and the Engineering Terrace: low roofs round a sunk garden, with a street front on Amsterdam Avenue
const ET={x0:108.4,x1:127.7,z0:-271.2,z1:-230.55,t:11.3},CS={x0:86.9,x1:108.4,z0:-271.2,z1:-244.2,t:7.8},GD={x0:90.7,x1:107.2,z0:-270.4,z1:-255.2},DR=[-240.6,-235.4,-2.6];
function terrace(){const{x0,x1,z0,z1,t}=ET,bk=[.20,.10,.072],o={kind:0,color:bk,fh:3.8,bay:3.7,seed:12};
 // Amsterdam Avenue: granite to the level of the campus, a band of windows above it, and the service gate
 {const f=F(x1,(z0+z1)/2,P/2),w=z1-z0,mz=(z0+z1)/2,H=[],U=range(-w/2+2.6,w/2-2.6,11);for(const u of U){H.push([u-1.3,L+2.2,2.6,2.3]);win(f,u,L+2.2,2.6,2.3,{d:.25,rev:conc,fr:tin,mull:1})}
  pw(f,-w/2,w/2,L,t,H,conc);const a=mz-DR[1],b=mz-DR[0];pw(f,-w/2,a,-9.5,L,[],pink);pw(f,b,w/2,-9.5,L,[],pink);pw(f,a,b,DR[2],L,[],pink);
  for(const[p,q]of[[-w/2,a],[b,w/2]])f.b(q-p,1.5,.1,gran,(p+q)/2,-9,.04);f.b(w,.3,.2,smoothG,0,L-.1,.06);f.b(w+.1,.3,.3,smoothG,0,t-.05,0);
  // the door at 1210 Amsterdam
  const u=mz+233;f.b(2.6,3.1,.1,litG,u,-7.5,.04);for(const k of[-1.3,0,1.3])f.b(.1,3.1,.16,tin,u+k,-7.5,.08);f.b(2.7,.12,.16,tin,u,-5.2,.08);f.b(3.4,.2,1.3,conc,u,-4.3,.6);far(80,()=>sig(['1210'],.9,.32,x1+.13,-3.85,-233,P/2,900))}
 // the drive through to the court
 {const[a,b,h]=DR;for(const z of[a,b])block(x0,x1,z-.12,z+.12,-9.5,9.5+h,concrete);block(x0-.1,x1-.05,a,b,h-.05,.3,concrete);block(x1-.5,x1-.2,a+.1,b-.1,h-.75,.7,grey);for(const x of range(111,125,4))box(1.2,.06,.18,globe,x,h-.12,(a+b)/2);
  solid(x0,x1,z0,a,-12,t);solid(x0,x1,b,z1,-12,t);solid(x0,x1,a,b,h,t);for(const z of[a+.35,b-.35])cyl(.09,.09,1.1,yellow,x1+.2,groundAt(128.3,z).h,z,10)}
 pw(F((x0+x1)/2,z0,P),(x0-x1)/2,(x1-x0)/2,L-.2,t,[],conc);
 // court side, roofs and plant
 fwall([x0,z1],[x0,DR[1]],-9,t,{...o,L:-5.6});fwall([x0,DR[0]],[x0,CS.z1],-9,t,{...o,L:-5.6});fwall([x0,DR[1]],[x0,DR[0]],DR[2],t,{...o,L:-5.6});fwall([x0,CS.z1],[x0,z0],CS.t-.2,t,{...o,L:L});
 const rf=(q,y,c)=>froof(q,y,{color:c||[.40,.39,.365]});rf([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],t-.35);for(const[a,b,c,d]of[[x0,x1,z1-.35,z1],[x0,x1,z0,z0+.35],[x0,x0+.35,z0,z1],[x1-.35,x1,z0,z1]])block(a,b,c,d,t-.6,.75,conc);
 block(111.6,112,-271,-247,t-.3,.4,conc);for(const[x,z]of[[117.9,-249.5],[118.7,-243.3]]){box(2.1,1.5,1.7,grey,x,t,z);cyl(.5,.5,.2,dark,x-.3,t+1.5,z,16);cyl(.28,.28,1.3,alu,x-1.8,t-.3,z-1.8,12)}box(6,.25,5.5,roofM,118,t-.35,-236.6);
 // Computer Science: the ring of roofs, the garden and the curved bay looking into it
 {const{x0:a,x1:b,z0:c,z1:d,t:h}=CS,g=GD,col=[.40,.39,.36];rf([[a,c],[g.x0,c],[g.x0,d],[a,d]],h-.3,col);rf([[g.x0,g.z1],[b,g.z1],[b,d],[g.x0,d]],h-.3,col);rf([[g.x1,c],[b,c],[b,g.z1],[g.x1,g.z1]],h-.3,col);rf([[g.x0,c],[g.x1,c],[g.x1,g.z0],[g.x0,g.z0]],h-.3,col);
  fwall([b,d],[a,d],-9,h,{...o,L:-5.6,kind:2,color:[.23,.12,.085],bay:2.2});block(a,b,d-.3,d,h-.5,.65,conc);solid(a,b,c,d,-12,h);
  for(const[p,q]of[[[g.x0,g.z1],[g.x0,g.z0]],[[g.x1,g.z0],[g.x1,g.z1]],[[g.x1,g.z1],[g.x0,g.z1]]])fwall(q,p,L,h,{...o,L,kind:2,bay:2.1,color:[.25,.13,.09]});
  for(const[p,q,r,s]of[[g.x0-.3,g.x0,g.z0,g.z1],[g.x1,g.x1+.3,g.z0,g.z1],[g.x0,g.x1,g.z1,g.z1+.3]])block(p,q,r,s,h-.45,.6,conc);
  block(g.x0,g.x1,g.z0,g.z1,L-.3,.42,turfS);block(96.4,100.4,-268.6,-257.5,L+.1,.06,paver);
  const R=7.6,cz=-250.3,n=12,A=range(-2.28,-.86,n+1);for(let i=0;i<n;i++){const p=[98.6+Math.cos(A[i])*R,cz+Math.sin(A[i])*R],q=[98.6+Math.cos(A[i+1])*R,cz+Math.sin(A[i+1])*R],l=Math.hypot(q[0]-p[0],q[1]-p[1]),ry=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);box(l+.02,4.6,.1,i%3?litG:dimG,(p[0]+q[0])/2,L,(p[1]+q[1])/2,{ry});box(.1,4.6,.16,tin,p[0],L,p[1],{ry})}
  add(new THREE.CylinderGeometry(R+.25,R+.25,.35,24,1,false,2.0,2.28),conc,98.6,9.2,cz);
  // three white umbrellas and the tables under them
  for(const[x,z]of[[97.3,-266],[97.8,-260.9],[97.9,-258.2]]){cyl(.03,.03,2.5,white,x,L,z,8);add(new THREE.ConeGeometry(1.7,.6,4,1),umb,x,L+2.5,z,{ry:P/4+.15});cyl(.55,.55,.04,white,x,L+.72,z,20)}
  far(250,()=>{for(const x of[93.6,103.4])for(const z of[-266.5,-264,-261.4])box(2.6,.55,.9,hedgeM,x,L+.1,z)})
  // stepped corner between the two roofs
  ;for(let i=0;i<4;i++)block(102.5+i*1.5,108.4,-249.6-i*1.5+.02*i,-244.2,h-.4,.5+i*.75,conc)}}
const yellow=plain('#c79a1e',.6),umb=plain('#d9d4c4',.8),turfS=stone(7,'#5c5b2f',{scale:.5,k:1,bump:1}),paver=stone(4,'#96604e',{scale:.35});

// ---- Schermerhorn Extension (McKim, Mead & White, 1929): brick and limestone, copper cornice, a glazed roof behind the parapet
function extension(){const a=108.5,b=127.7,c=-230.5,d=-200.1,q=[[a,c],[b,c],[b,d],[a,d]],o={L:-7,kind:1,color:[.16,.082,.062],fh:4.15,bay:3.7,base:9.3,seed:1,H:39};
 for(const[p,r]of[[[b,d],[a,d]],[[b,c],[b,d]],[[a,c],[b,c]],[[a,d],[a,c]]])fwall(p,r,p[1]===d&&r[1]===d?4:-10,32,o);addSolid(q,-12,38);
 for(const[e,y,h,m]of[[.12,2.2,.35,lime],[.1,27.4,.4,lime],[.25,31.4,.35,lime],[.6,31.75,.3,copper],[.85,32.05,.45,copper],[.7,32.5,.3,copper]])block(a-e,b+e,c-e,d+Math.min(e,.1),y,h,m);
 far(250,()=>inst(new THREE.BoxGeometry(.2,.26,.34),lime,[...range(a+.3,b-.3,40).map(x=>[x,31.6,c-.4]),...range(c+.3,d-.3,62).flatMap(z=>[[a-.4,31.6,z,P/2],[b+.4,31.6,z,P/2]])]));
 block(a+.4,b-.4,c+.4,d-.4,32.6,.25,roofM);
 // penthouse: copper hip at the north end, long rows of panes to the south
 const x0=110,x1=126.2,z0=-229,z1=-201.8,zm=-225.2;block(x0,x1,z0,z1,32.7,3.4,brk);block(x0-.2,x1+.2,z0-.2,z1+.2,36,.3,copper);
 const quad=(v,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v.flat(),3));g.setIndex(v.length>3?[0,1,2,0,2,3]:[0,1,2]);g.computeVertexNormals();add(g,m,0,0,0)};
 const mx=(x0+x1)/2,yt=38.7;quad([[x0,36.3,z1],[mx-1,yt,z1],[mx-1,yt,zm],[x0,36.3,zm]].reverse(),roofM);quad([[x1,36.3,zm],[mx+1,yt,zm],[mx+1,yt,z1],[x1,36.3,z1]].reverse(),roofM);block(mx-1,mx+1,zm,z1,yt-.1,.12,copper);quad([[x0,36.3,zm],[mx-1,yt,zm],[x0+3,36.3,z0]].reverse(),seam);quad([[x1,36.3,zm],[x1-3,36.3,z0],[mx+1,yt,zm]].reverse(),seam);quad([[x0+3,36.3,z0],[mx-1,yt,zm],[mx+1,yt,zm],[x1-3,36.3,z0]].reverse(),seam);quad([[x0,36.3,z1],[x1,36.3,z1],[mx+1,yt,z1],[mx-1,yt,z1]],copper);
 const ang=Math.atan2(yt-36.3,mx-1-x0),sl=Math.hypot(yt-36.3,mx-1-x0);far(700,()=>{for(const s of S)for(const z of range(zm+.9,z1-.9,13))for(const k of[.18,.5,.82]){const r=k*sl;box(sl*.29,.05,1.62,solar,mx+s*(1+(sl-r)*Math.cos(ang)),36.36+r*Math.sin(ang),z,{rz:-s*ang})}})}
const solar=plain('#5f6467',.35,.3);

// ---- odds and ends: bins on the corner terrace, railings round the court, lamps, tables, bollards
function bits(){
 for(let i=0;i<9;i++){const z=-290.4+i*2.02,m=i===5?red:green;block(123.7,126.3,z,z+1.72,L+.12,1.05,m);prism([[-1.3,0],[1.3,0],[1.3,.25],[-1.3,.6]],1.72,m,125,L+1.17,z+.86);far(120,()=>{for(const k of[123.95,126.05])for(const j of[.3,1.4])cyl(.09,.09,.08,dark,k,L,z+j,10,{});box(2.7,.08,.1,dark,125,L+1,z+.02)})}solid(123.6,126.4,-290.5,-272.4,L-1,L+1.7);
 rail(82.6,-215.4,82.6,-206.4,L);rail(82.6,-206.4,87.4,-206.4,L);rail(104.8,-206.4,108.3,-206.4,L);block(82.35,82.65,-215.6,-206.4,L,.2,smoothG);rail(41,-279,46,-279,L,{open:1});
 lamps([[-18.6,-257.2],[2.6,-250.6],[21.2,-250.6],[38.6,-258.6],[45.6,-261.4],[45.6,-242],[45.6,-224],[59.3,-203],[80.6,-203]]);
 // tables and chairs on the brick court, planter tubs along Fairchild's wall
 const tb=[],ch=[],lg=[];for(const[x,z]of[[66.4,-206],[69.6,-207.4],[72.8,-205.8],[75.4,-209.8],[78.2,-207]]){tb.push([x,L+.72,z]);lg.push([x,L+.36,z]);for(let i=0;i<4;i++){const a=i*P/2+x;ch.push([x+Math.cos(a)*.85,L,z+Math.sin(a)*.85,-a-P/2])}solid(x-.45,x+.45,z-.45,z+.45,L-1,L+.75)}
 far(140,()=>{inst(new THREE.CylinderGeometry(.48,.48,.035,20),tin,tb);inst(new THREE.CylinderGeometry(.03,.03,.72,8),iron,lg);inst(new THREE.CylinderGeometry(.26,.28,.03,14),iron,lg.map(p=>[p[0],L+.015,p[2]]));
  for(const[w,h,d,x,y,z]of[[.42,.03,.42,0,.45,0],[.42,.36,.03,0,.68,-.2],[.03,.45,.03,-.19,.22,.19],[.03,.45,.03,.19,.22,.19],[.03,.86,.03,-.19,.43,-.2],[.03,.86,.03,.19,.43,-.2]])inst(new THREE.BoxGeometry(w,h,d).translate(x,y,z),iron,ch)});
 for(const x of[63.6,66,72.8,75.2,77.6]){lathe([[.001,0],[.38,0],[.46,.55],[.5,.6],[.44,.6],[.42,.5],[.001,.5]],conc,x,L,-214.6,20);sphere(.42,leafA,x,L+.78,-214.6);solid(x-.45,x+.45,-215.1,-214.1,L-1,L+.9)}
 // benches: plain granite blocks round the paved circle
 for(const a of[2.2,3.14,4.08]){const x=45.9+Math.cos(a)*2.9,z=-250.9+Math.sin(a)*2.9;box(1.7,.42,.45,concG,x,L,z,{ry:-a+P/2});solid(x-.5,x+.5,z-.5,z+.5,L-1,L+.45)}}
const dkBz=stone(3,'#4a3c2e',{k:.4,bump:.15,rough:.42,metal:.55}),green=stone(3,'#1f7a45',{k:.4,bump:.15,rough:.55}),red=stone(3,'#a5322a',{k:.4,bump:.15,rough:.55});

export default function build(){mudd();cepsr();fairchild();terrace();extension();streetWalls();stairs();beds();bits();flush()}
