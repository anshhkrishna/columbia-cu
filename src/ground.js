// The ground: hills, campus terraces, stairs and paths. Several walking surfaces can sit on
// top of each other, so you can walk both over and under the Revson bridge. groundAt(x,z) gives the height.
import * as THREE from 'three';
export let hf;
// hooks filled by src/parts/index.js: PAINT = functions that draw on the surface mask, LEVEL = [x0,z0,x1,z1,y,mode] terrain edits
export const PAINT=[],LEVEL=[];
const inCampus=(x,z)=>x>-108&&x<128&&z>-296&&z<163;
export function initTerrain(d){hf=d;for(let k=0;k<3;k++){const s=d.H.slice();for(let j=1;j<d.NZ-1;j++)for(let i=1;i<d.NX-1;i++){let t=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)t+=s[(j+b)*d.NX+i+a];d.H[j*d.NX+i]=t/9}}for(let j=0;j<d.NZ;j++)for(let i=0;i<d.NX;i++){const x=d.X0+i*d.ST,z=d.Z0+j*d.ST;if(inCampus(x,z)){const k=j*d.NX+i;d.H[k]=Math.min(d.H[j*d.NX+i],x<-104&&z>-111&&z<-89?-.85:-3.4)}}   // -.85: the pavement runs in level to the 117th Street stair
 for(const[x0,z0,x1,z1,y,mode='set']of LEVEL)for(let j=Math.max(0,Math.ceil((z0-d.Z0)/d.ST));j<=Math.min(d.NZ-1,Math.floor((z1-d.Z0)/d.ST));j++)for(let i=Math.max(0,Math.ceil((x0-d.X0)/d.ST));i<=Math.min(d.NX-1,Math.floor((x1-d.X0)/d.ST));i++){const k=j*d.NX+i;d.H[k]=mode==='min'?Math.min(d.H[k],y):mode==='max'?Math.max(d.H[k],y):y}}
export function terrain(x,z){const{X0,Z0,ST,NX,NZ,H}=hf;let u=(x-X0)/ST,v=(z-Z0)/ST;u=Math.max(0,Math.min(NX-1.001,u));v=Math.max(0,Math.min(NZ-1.001,v));const i=u|0,j=v|0,f=u-i,g=v-j,k=j*NX+i,a=H[k],b=H[k+1],c=H[k+NX],d=H[k+NX+1];return f+g<1?a+(b-a)*f+(c-a)*g:d+(c-d)*(1-f)+(b-d)*(1-g)}
// x0,x1,z0,z1, y at (x0|z0), y at (x1|z1), axis, steps, flags
const S=(x0,x1,z0,z1,y0,y1=y0,ax='z',steps=0,o={})=>({x0,x1,z0,z1,y0,y1,ax,steps,...o});
export const slabs=[
 S(-97,135,-6,21,-1.1),S(-118,-97,-6,21,-2.4,-1.1,'x'),
 // the north walk runs on to the foot of Dodge, the plaza stair and Kent
 S(-97,128,-9.5,-6,-1.1),S(-108,-97,-9.5,-6,-1.781,-1.1,'x'),
 S(-97,128,21,24,-1.1,-2.3,'z',8),S(-108,128,24,156,-2.3),S(-108,50,156,163,-2.3),S(66,128,156,163,-2.3),
 S(50,66,156,164,-2.3,-4.2,'z',13),
 S(-41,58.4,-18,-9.5,.4,-1.1,'z',10),S(-41,59.7,-37,-18,.4),
 // the broad flight up to Butler's door, and the landing in front of it
 S(4.3,14.5,102.6,104.8,-2.3,-1.3,'z',6),S(4.3,14.5,104.8,106.6,-1.3),S(-2,22.2,106.6,112.3,-1.3),
 S(-13,33,-43,-37,2.3,.4,'z',12),S(-13,33,-45.4,-43,2.3),S(-13,33,-50.4,-45.4,4.3,2.3,'z',13),
 S(-41,-13,-48.5,-37,2,.4,'z'),S(33,59.7,-48.5,-37,2,.4,'z'),S(-41,-13,-56,-48.5,4.3),S(33,59.7,-56,-48.5,4.3),S(-13,33,-56,-50.4,4.3),
 S(-108,128,-296,-235.5,4.3),S(-108,-80,-235.5,-222,4.3),S(-56,128,-235.5,-222,4.3),
 // the upper campus, less the 117th Street entrance west of Earl Hall and the low ground behind the chapel
 S(-108,0,-222,-112.5,4.3),S(-95.2,0,-112.5,-84.5,4.3),S(-108,0,-84.5,-56,4.3),S(0,128,-222,-112.4,4.3),S(0,104.5,-112.4,-86.1,4.3),S(0,128,-86.1,-56,4.3),
 // the sunken court in front of the Dodge gym doors, and the stair down to it
 S(-80,-56,-235.5,-222,.3),S(-64,-56,-235.5,-232,.3,4.3,'x',25),
 S(-108,-41,-56,-8.6,4.3),S(59.7,128,-56,-8.6,4.3),
 S(-41,-32.6,-30,-25.2,4.3,.4,'x',24),S(51.3,59.7,-30,-25.2,.4,4.3,'x',24),
 S(129.4,162,-85.4,-38,6.43,6.43,'z',0,{bridge:1}),
];
export const top=(s,x,z)=>{if(s.y0===s.y1)return s.y0;const t=s.ax==='x'?(x-s.x0)/(s.x1-s.x0):(z-s.z0)/(s.z1-s.z0);return s.y0+(s.y1-s.y0)*t};
export const STEP=.62;
// raised lawns on Pupin Plaza, measured from the 2024 aerial photo: x0,z0,x1,z1
export const PLANTERS=[[-74,-274,-63,-270],[-45,-274,-33.5,-270],[-74,-265,-59,-250],[-49,-265,-33.5,-250],[-74,-245,-59,-238],[-41,-245,-33.5,-237.5]];
// slabs are found through a 16 m grid, rebuilt whenever one is added: every walker asks for the ground under its feet on every frame
let GN=-1,GX=0,GZ=0,GW=0,GH=0,GC=[];const GS=16;
function slabGrid(){GN=slabs.length;let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const s of slabs){x0=Math.min(x0,s.x0,s.x1);z0=Math.min(z0,s.z0,s.z1);x1=Math.max(x1,s.x0,s.x1);z1=Math.max(z1,s.z0,s.z1)}GX=x0;GZ=z0;GW=Math.max(1,Math.floor((x1-x0)/GS)+1);GH=Math.max(1,Math.floor((z1-z0)/GS)+1);GC=Array.from({length:GW*GH},()=>[]);
 for(const s of slabs)for(let j=Math.floor((Math.min(s.z0,s.z1)-z0)/GS),j1=Math.floor((Math.max(s.z0,s.z1)-z0)/GS);j<=j1;j++)for(let i=Math.floor((Math.min(s.x0,s.x1)-x0)/GS),i1=Math.floor((Math.max(s.x0,s.x1)-x0)/GS);i<=i1;i++)GC[j*GW+i].push(s)}
export function groundAt(x,z,y=1e9){if(GN!==slabs.length)slabGrid();let h=terrain(x,z),blocked=h>y+STEP;const gi=Math.floor((x-GX)/GS),gj=Math.floor((z-GZ)/GS);if(gi>=0&&gj>=0&&gi<GW&&gj<GH)for(const s of GC[gj*GW+gi]){if(x<s.x0||x>s.x1||z<s.z0||z>s.z1)continue;const t=top(s,x,z);if(t>y+STEP){if(!s.bridge&&!s.look)blocked=true}else if(t>h)h=t}return{h,blocked}}


// the back of Low, from the aerial photo: one lawn against the library, a brick walk down each side of it that turns outward, and a tree lawn beyond.
// (uris.js paints the strip north of z=-130 again over its own brick, so it calls this too)
export function northOfLow({R,poly,g,Gs,Br,Gn}){
 R(Br,-28.6,-136.9,47,-121);for(const s of[-1,1]){const X=x=>10+s*(x-10);poly([[X(35.3),-136.9],[X(s<0?48.6:47),-136.9],[X(s<0?48.6:47),-125.4],[X(39.3),-125.4],[X(37.7),-125.7],[X(35.3),-128.7]]);g.fillStyle=Gs;g.fill();
  poly([[X(32.5),-126.4],[X(36),-122.5],[X(46),-122.5],[X(46),-104],[X(40),-104],[X(40),-114.6],[X(31.4),-114.6],[X(27.5),-118.8],[X(27.5),-127]]);g.fill();
  poly([[X(28.6),-117.6],[X(30.2),-115.8],[X(36.5),-121.7],[X(34.9),-123.4]]);g.fillStyle=Gn;g.fill()}   // the paved way to the door in the cut corner
 R(Gs,-12.5,-136.6,32.5,-126.4);R(Gn,-7.4,-130.7,27.6,-127.4)}
// ---- surface mask: red=grass green=red paver blue=granite yellow=asphalt white=paint black=concrete walk
export function paint(w,[x0,z0,x1,z1],ppm){
 const c=document.createElement('canvas');c.width=(x1-x0)*ppm;c.height=(z1-z0)*ppm;const g=c.getContext('2d');
 const Gs='#f00',Br='#0f0',Gn='#00f',As='#ff0',Wt='#fff',Cn='#000';
 g.fillStyle=Cn;g.fillRect(0,0,c.width,c.height);g.setTransform(ppm,0,0,ppm,-x0*ppm,-z0*ppm);g.lineCap='round';g.lineJoin='round';
 const poly=r=>{g.beginPath();r.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},line=l=>{g.beginPath();l.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))},R=(col,a,b,e,f)=>{g.fillStyle=col;g.fillRect(a,b,e-a,f-b)};
 for(const a of w.areas)if(a.park){poly(a.r);g.fillStyle=Gs;g.fill()}
 for(const a of w.areas)if(!a.park){poly(a.r);g.fillStyle={g:Gs,p:As,f:Gs,v:Gn}[a.k];g.fill()}
 const drive=w.roads.filter(r=>!/footway|path|cycleway|steps|pedestrian/.test(r.k));
 g.strokeStyle=As;for(const r of drive){g.lineWidth=r.w+(/residential/.test(r.k)?1.5:2);line(r.l);g.stroke()}
 g.strokeStyle=Wt;g.lineCap='butt';g.lineWidth=.14;for(const r of drive)if(/primary$|secondary$|tertiary/.test(r.k)){g.setLineDash([3,9]);line(r.l);g.stroke()}g.setLineDash([]);g.lineCap='round';
 for(const[a,b]of[[-430,-322],[-304,-168],[-150,-4],[16,84],[100,164],[182,244],[262,324],[340,404],[420,484]]){R(Cn,-134.9,a-.5,-128.1,b+.5);R(Gs,-134,a+.6,-129,b-.6)}
 for(const r of w.roads)if(/footway|path|cycleway|pedestrian/.test(r.k)&&r.s!=='crossing'&&!inCampus(...r.l[r.l.length>>1])){g.strokeStyle=r.s==='sidewalk'?Cn:Cn;g.lineWidth=r.w;line(r.l);g.stroke()}
 for(const r of w.roads)if(r.s==='crossing'){g.strokeStyle=Wt;g.lineCap='butt';g.lineWidth=3;g.setLineDash([.55,.65]);line(r.l);g.stroke();g.setLineDash([]);g.lineCap='round'}
 // ---- campus, traced from the 2024 orthophoto
 R(Br,-108,-296,128,163);
 for(const r of w.roads)if(/footway|path|pedestrian/.test(r.k)&&inCampus(...r.l[r.l.length>>1])&&r.l[r.l.length>>1][1]<-56){g.save();g.beginPath();g.rect(-108,-296,236,459);g.clip();g.strokeStyle=Br;g.lineWidth=r.w+1;line(r.l);g.stroke();g.restore()}   // not past the building line: the ends are round
 for(const a of w.areas)if(!a.park&&a.k!=='v'&&a.r.some(p=>inCampus(p[0],p[1]))){poly(a.r);g.fillStyle=Gs;g.fill()}
 for(const q of[[-76,-82,-46,-56],[-76,-160,-46,-116],[-34,-160,-12,-112],[32,-160,50,-112],[-34,-104,-22,-60],[42,-104,52,-60],[-60,-110,-47,-86],[62,-84,74,-60]]){R(Gs,...q)}
 R(Br,-40,-160,-34,-56);R(Br,-57,-118,-44,-112);R(Br,-57,-84,-34,-80);
 R(Gs,-11,-158,31,-146);R(Gn,-44,-64,61,-56);R(Br,-44,-57,61,-54);
 R(Gn,-13,-50.4,33,-37);R(Gs,-41,-54,-13,-37);R(Gs,33,-54,59,-37);
 R(Gn,-41,-37,59.7,-9.5);
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){const x=-12.2+i*8.95,z=-36+j*9.2;R(Br,x,z,x+8.2,z+8.4);R(Gn,x+1,z+1,x+7.2,z+7.4);R(Br,x+1.7,z+1.7,x+6.5,z+6.7);R(Gn,x+2.5,z+2.5,x+5.7,z+5.9);R(Br,x+3.1,z+3.1,x+5.1,z+5.3)}
 for(const[a,b]of[[-41,-32],[-30.4,-22.4],[-21,-14.6],[33,39.8],[41.4,48],[49.6,58]])for(const[e,f]of[[-35.8,-29],[-25.4,-18.6]])R(Gs,a,e,b,f);
 R(Gn,-21,-32,-8,-22);R(Gn,27,-32,40,-22);
 R(Br,-118,-9.6,135,-4);R(Gn,-118,3,135,9.6);R(Br,-118,15.8,135,21);R(Gs,-96,-3.8,5,3);R(Gs,14,-3.8,120,3);R(Gs,-96,9.6,5,15.8);R(Gs,14,9.6,120,15.8);R(Gn,5,-4,14,21);R(Gn,-41,-4,-36,16);R(Gn,55,-4,60,16);
 R(Gn,-35,21,54,30);R(Gs,-34.5,30,-1.6,104);R(Gs,19.5,30,52.4,104);R(Gn,-.6,24,18.6,111);R(Gs,4.6,31.5,13.3,92);R(Gn,-15,97,33,112.6);
 R(Br,-41,24,-35,163);R(Br,54,24,59,163);R(Gs,-66,49,-41.8,86);R(Gs,59.6,45,84,89);R(Gs,59.6,94,84,109);R(Gn,-81,54,-71,87);R(Gs,-79,57,-73,84);R(Gs,66,115,84,128);
 R(Br,128,-84,162,-38);R(Gs,140,-78,149,-44);
 // stairs are stone, whatever the lawn or path beside them is
 // ---- corrections measured from the 2024 aerial photo
 // north of Low: the two brick walks sit closer to the library than first traced, with lawn right up to them
 R(Gs,-46,-160,-35.5,-116);R(Br,-35.5,-162,-30.5,-112);R(Gn,-60,-139.8,-35.5,-138.4);
 R(Br,-30.5,-142,-11,-112);R(Br,-19,-159,-6,-142);R(Gn,-17.5,-157.5,-7.5,-143.5);R(Gs,-15,-155,-10,-146);
 R(Br,20,-142,47,-112);R(Br,25,-159,38,-142);R(Gn,26.5,-157.5,36.5,-143.5);R(Gs,29,-155,34,-146);R(Gs,39,-160,47,-143);
 northOfLow({R,poly,g,Gs,Br,Gn});
 R(Br,47,-165,53,-58);R(Gs,53.5,-132,63.5,-118);R(Gs,53.5,-108,63.5,-99);R(Gs,53.5,-95,63.5,-85);
 // Avery plaza is paved (the library extension is underneath): brick with a granite grid and a few tree pits
 R(Br,83,-176,110,-112);for(let z=-172;z<-114;z+=8)R(Gn,83,z,110,z+.6);for(const x of[83,92,101,109.4])R(Gn,x,-176,x+.6,-113);for(const[x,z]of[[87,-158],[94,-150],[87,-142],[94,-134],[87,-126]])R(Gs,x,z,x+4.4,z+4.4);
 // Pupin Plaza: grey pavers and six raised lawns, with the gym court cut into its south edge
 R(Cn,-86,-277,-26.9,-236);for(const q of PLANTERS)R(Gs,q[0]+.5,q[1]+.5,q[2]-.5,q[3]-.5);R(Cn,-80,-235.5,-56,-222);
 R(Gn,-97,21.2,128,24);
 // parts paint last, over everything above
 for(const f of PAINT){g.save();try{f(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn,w,ppm,rect:[x0,z0,x1,z1]})}catch(e){console.error('paint',e)}g.restore()}
 return c}
export let sampleMask;
export function buildGround(scene,w,matG,stone,maxTex){
 const CR=[-312,-320,200,190],MR=[-160,-320,200,190],OR=[hf.X0,hf.Z0,hf.X0+(hf.NX-1)*hf.ST,hf.Z0+(hf.NZ-1)*hf.ST];
 const tx=(r,p)=>{const t=new THREE.CanvasTexture(paint(w,r,p));t.anisotropy=8;t.flipY=false;return t};
 const core=tx(CR,maxTex>=4096?8:4),outer=tx(OR,maxTex>=4096?2:1),mc=matG(core,'gc'),mo=matG(outer,'go');
 const SW=(CR[2]-CR[0])*2,SH=(CR[3]-CR[1])*2;{const c=core.image,k=document.createElement('canvas');k.width=SW;k.height=SH;const g=k.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,SW,SH);const d=g.getImageData(0,0,SW,SH).data;sampleMask=(x,z)=>{const i=Math.floor((x-CR[0])*2),j=Math.floor((z-CR[1])*2);if(i<0||j<0||i>=SW||j>=SH)return false;const q=(j*SW+i)*4;return d[q]>200&&d[q+1]<60}}
 // the big map still shows the original campus rectangle: hand it that crop of the mask
 const mapImg=document.createElement('canvas');{const c=core.image,s=c.width/(CR[2]-CR[0]);mapImg.width=(MR[2]-MR[0])*s;mapImg.height=(MR[3]-MR[1])*s;mapImg.getContext('2d').drawImage(c,-(MR[0]-CR[0])*s,-(MR[1]-CR[1])*s)}
 const uv=(x,z,r)=>[(x-r[0])/(r[2]-r[0]),(z-r[1])/(r[3]-r[1])];
 const mk=(T,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(T.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(T.u,2));if(T.i){g.setIndex(T.i)}g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.receiveShadow=true;scene.add(o);return o};
 const{X0,Z0,ST,NX,NZ,H}=hf;for(const[r,m,f]of[[CR,mc,1],[OR,mo,0]]){const T={p:[],u:[],i:[]},id=new Map();const vx=(i,j)=>{const k=j*NX+i;if(id.has(k))return id.get(k);const n=id.size;id.set(k,n);T.p.push(X0+i*ST,H[k],Z0+j*ST);T.u.push(...uv(X0+i*ST,Z0+j*ST,r));return n};
  for(let j=0;j<NZ-1;j++)for(let i=0;i<NX-1;i++){const x=X0+i*ST,z=Z0+j*ST,inC=x>=CR[0]&&x<CR[2]&&z>=CR[1]&&z<CR[3];if(!!f!==inC)continue;const a=vx(i,j),b=vx(i+1,j),c=vx(i,j+1),d=vx(i+1,j+1);T.i.push(a,c,b,b,c,d)}mk(T,m)}
 const D={p:[],u:[]},K={p:[],u:[]};const quad=(T,a,b,c,d,f)=>{for(const p of[a,b,c,a,c,d]){T.p.push(...p);T.u.push(...f(p))}};
 for(const s of slabs){if(s.look)continue;const{x0,x1,z0,z1}=s,lo=s.bridge?s.y0-1:-14,f=p=>uv(p[0],p[2],CR);
  const box=(a,b,e,f2,y)=>{const ya=y,Y=(x,z)=>y===null?top(s,x,z):ya;quad(D,[a,Y(a,b),b],[a,Y(a,f2),f2],[e,Y(e,f2),f2],[e,Y(e,b),b],f);const W=(p,q)=>quad(K,[p[0],lo,p[1]],[q[0],lo,q[1]],[q[0],Y(...q),q[1]],[p[0],Y(...p),p[1]],()=>[0,0]);W([a,f2],[e,f2]);W([e,f2],[e,b]);W([e,b],[a,b]);W([a,b],[a,f2])};
  const n=s.steps;if(!n)box(x0,z0,x1,z1,null);else for(let i=0;i<n;i++){const t=(i+.5)/n,y=s.y0+(s.y1-s.y0)*t;s.ax==='z'?box(x0,z0+(z1-z0)*i/n,x1,z0+(z1-z0)*(i+1)/n,y):box(x0+(x1-x0)*i/n,z0,x0+(x1-x0)*(i+1)/n,z1,y)}
  if(s.bridge)quad(K,[x0,lo,z0],[x1,lo,z0],[x1,lo,z1],[x0,lo,z1],()=>[0,0])}
 mk(D,mc);const k=mk(K,stone);k.castShadow=true;
 return{core:{image:mapImg},coreTex:core,outer,CR:MR,OR}}
