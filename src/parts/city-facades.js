// The ordinary houses of the neighbourhood, second layer: everything on them that sticks out.
// ../city.js draws the walls and windows and lists each house in CITY; this file reads that list and adds
// cornices, parapets, sills, fire escapes, air conditioners, doors, canopies, shopfronts and roof clutter.
import {THREE,put,far,inst,pmat,glass,globe,terrain} from '../kit.js';
import {CITY,inside} from '../city.js';
import {SHOPS,signs} from './city-facades-shops.js';

// one painted-surface material for all of it: colour comes from the vertices or from each copy
const paintM=pmat('cityf',{params:{vertexColors:true},body:'gAlb*=.84+.3*vn(vWP.xz*.9+vWP.y*.7);gAlb*=mix(.8,1.,smoothstep(-1.,.4,Nw.y));gR=.78;'}),instM=pmat('cityi',{params:{},body:'gAlb*=.86+.26*vn(vWP.xz*1.3+vWP.y);gR=.75;'});
const X0=-560,X1=560,Z0=-820,Z1=760,CELL=96;
const LIME=[.45,.405,.325],CORN=[[.075,.105,.085],[.06,.042,.032],[.03,.03,.028],[.40,.36,.28],[.20,.19,.165],[.14,.10,.07],[.17,.235,.20],[.09,.05,.035],[.27,.24,.19]];

// ---- merged quads, one mesh per 96 m square and viewing distance
let CH;const chunk=(x,z,d)=>{const k=Math.floor(x/CELL)+'|'+Math.floor(z/CELL)+'|'+d;let c=CH.get(k);if(!c)CH.set(k,c={d,P:[],N:[],C:[]});return c};
const A3=new THREE.Vector3(),B3=new THREE.Vector3();
function quad(c,a,b,d,e,col){ // corners anticlockwise seen from outside
 A3.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);B3.set(e[0]-a[0],e[1]-a[1],e[2]-a[2]);A3.cross(B3);const l=A3.length();if(l<1e-7)return;A3.multiplyScalar(1/l);
 for(const p of[a,b,d,a,d,e]){c.P.push(p[0],p[1],p[2]);c.N.push(A3.x,A3.y,A3.z);c.C.push(col[0],col[1],col[2])}}
const flush=()=>{let t=0;for(const c of CH.values()){const g=new THREE.BufferGeometry();for(const[k,a]of[['position',c.P],['normal',c.N],['color',c.C]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,3));const m=new THREE.Mesh(g,paintM);m.receiveShadow=true;m.castShadow=c.d>150;m.name='city-facades';t+=c.P.length/9;far(c.d,()=>put(m))}return t};
// a wall as a little workspace: u along it from its left end, y up, d out from it
const frame=o=>{const tx=(o.b[0]-o.a[0])/o.W,tz=(o.b[1]-o.a[1])/o.W;return(u,y,d)=>[o.a[0]+tx*u+o.n[0]*d,y,o.a[1]+tz*u+o.n[1]*d]};
const ryOf=n=>Math.atan2(n[0],n[1]);
// box on a wall, open at the back
function slab(c,f,u0,u1,y0,y1,d0,d1,col){const p=(u,y,d)=>f(u,y,d);quad(c,p(u0,y0,d1),p(u1,y0,d1),p(u1,y1,d1),p(u0,y1,d1),col);quad(c,p(u0,y1,d1),p(u1,y1,d1),p(u1,y1,d0),p(u0,y1,d0),col);quad(c,p(u0,y0,d0),p(u1,y0,d0),p(u1,y0,d1),p(u0,y0,d1),col);quad(c,p(u0,y0,d0),p(u0,y0,d1),p(u0,y1,d1),p(u0,y1,d0),col);quad(c,p(u1,y0,d1),p(u1,y0,d0),p(u1,y1,d0),p(u1,y1,d1),col)}

// ---- many copies, split into squares so far ones drop out
const lists={};const copy=(k,x,y,z,ry,s,col)=>{const L=lists[k]||(lists[k]=new Map()),q=Math.floor(x/CELL)*1000+Math.floor(z/CELL);(L.get(q)||L.set(q,[]).get(q)).push([x,y,z,ry,s[0],s[1],s[2],col])};
const cc=new THREE.Color();
function plant(k,g,m,d){const L=lists[k];if(!L)return;for(const l of L.values())far(d,()=>{const o=inst(g,m,l);if(m===instM)l.forEach((e,i)=>o.setColorAt(i,cc.setRGB(...(e[7]||[.5,.5,.5]))))})}
// several boxes [w,h,d,x,y,z,rz] merged into one shape
function shape(B){const P=[],N=[];for(const[w,h,d,x,y,z,rz=0,rx=0]of B){const g=new THREE.BoxGeometry(w,h,d).toNonIndexed();if(rz)g.rotateZ(rz);if(rx)g.rotateX(rx);g.translate(x,y,z);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g}
const unit=new THREE.BoxGeometry(1,1,1);

// ---- one landing of a fire escape, 3.2 wide, standing on y=0, with its stair down to the landing below (h under it)
const FEH=3.05,feRail=(bars)=>{const B=[];for(const y of[.42,.92])B.push([3.2,.035,.035,0,y,1.02],[.035,.035,1,-1.6,y,.52],[.035,.035,1,1.6,y,.52]);for(const x of[-1.6,1.6])B.push([.045,.95,.045,x,.47,1.02]);
 if(bars){for(let x=-1.5;x<1.55;x+=.15)B.push([.016,.9,.016,x,.46,1.02]);for(const s of[-1.6,1.6])for(let z=.12;z<1;z+=.15)B.push([.016,.9,.016,s,.46,z]);for(let z=.1;z<1.05;z+=.1)B.push([3.2,.02,.045,0,0,z])}else B.push([3.2,.03,1,0,0,.52]);for(const x of[-1.45,1.45])B.push([.05,.05,1.1,x,-.05,.5],[.04,.04,1.05,x,-.4,.42,0,-.72]);return B};
const feStair=(bars)=>{const B=[],a=Math.atan2(FEH,2.1),l=Math.hypot(FEH,2.1);for(const z of[.42,.92])B.push([l,.1,.03,0,-FEH/2,z,a]);B.push([l,.03,.03,0,-FEH/2+.75,.92,a]);if(bars)for(let i=1;i<11;i++)B.push([.2,.025,.5,-1.05+2.1*i/11,-FEH+FEH*i/11,.67]);return B};

export default function build(){CH=new Map();const near2=(x,z)=>x>X0&&x<X1&&z>Z0&&z<Z1;const drops=[];address();
 for(const c of CITY){if(!near2(c.cx,c.cz))continue;const R=c.R,top=c.roof+c.ph,trimC=c.col[0]>.3&&R()<.5?LIME:R()<.7?LIME:[.24,.15,.11];
  const cornice=!c.mod&&c.H>8&&R()<(c.big?.8:.93),cc0=c.big?(R()<.6?LIME:CORN[R()*CORN.length|0]):CORN[R()*CORN.length|0],pj=c.big?.85+R()*.35:.55+R()*.25,ch=c.big?1.5:1.05;
  // --- parapets: inner face and coping
  for(const o of c.walls){if(!o.up||o.W<.6||o.party&&o.hi>o.y1+.6)continue;const f=frame(o),t=.28,k=chunk(o.a[0],o.a[1],420),y=o.y1+o.up;quad(k,f(0,y,.02),f(o.W,y,.02),f(o.W,y,-t),f(0,y,-t),c.mod?[.3,.3,.29]:[.33,.30,.25]);quad(k,f(o.W,o.y1,-t),f(0,o.y1,-t),f(0,y,-t),f(o.W,y,-t),[c.col[0]*.6,c.col[1]*.65,c.col[2]*.7])}
  // --- cornice along each street front; neighbouring fronts meet in a mitre
  const fr=c.walls.filter(o=>o.fr&&o.up&&Math.abs(o.y1-c.roof)<.3&&o.W>.5);
  if(cornice)for(const o of fr){const f=frame(o),k=chunk(o.a[0],o.a[1],1e9);
   const join=(p,left)=>{const q=fr.find(e=>e!==o&&Math.hypot((left?e.b:e.a)[0]-p[0],(left?e.b:e.a)[1]-p[1])<.25);if(!q)return 1;const cr=left?q.n[0]*o.n[1]-q.n[1]*o.n[0]:o.n[0]*q.n[1]-o.n[1]*q.n[0],dt=o.n[0]*q.n[0]+o.n[1]*q.n[1];return dt>.97?0:-Math.sign(cr)*Math.min(1.2,Math.sqrt((1-dt)/(1+dt+1e-3)))};
   const jl=join(o.a,true),jr=join(o.b,false);
   // profile, bottom to top: frieze board, bed mould, soffit, fascia, crown
   const P=[[.03,-ch],[.1,-ch],[.1,-.62],[.2,-.5],[pj*.82,-.42],[pj*.86,-.16],[pj,0],[pj,.07],[.0,.16]];
   for(let i=1;i<P.length;i++){const[d0,y0]=P[i-1],[d1,y1]=P[i];quad(k,f(-jl*d0,top+y0,d0),f(o.W+jr*d0,top+y0,d0),f(o.W+jr*d1,top+y1,d1),f(-jl*d1,top+y1,d1),cc0)}
   for(const[u,j,s]of[[0,jl,-1],[o.W,jr,1]])if(j===1)for(let i=1;i<P.length-1;i++){const a=f(u+s*P[i][0],top+P[i][1],P[i][0]),b=f(u+s*P[i+1][0],top+P[i+1][1],P[i+1][0]),a0=f(u+s*P[i][0],top+P[i][1],-.2),b0=f(u+s*P[i+1][0],top+P[i+1][1],-.2);s<0?quad(k,a0,a,b,b0,cc0):quad(k,a,a0,b0,b,cc0)}
   const st=c.big?1.05:.78,n=Math.floor(o.W/st);if(o.W>2)for(let i=0;i<n;i++){const p=f((i+.5)*o.W/n,top-.55,pj*.45);copy('mod',...p,ryOf(o.n),[c.big?.2:.13,c.big?.3:.34,pj*.72],cc0)}}
  // --- windows we can put things on: same rhythm as the shader
  const fire=!c.mod&&!c.row&&c.H<27&&c.nf>=4&&(c.cls==='C'?R()<.72:c.cls==='D'?R()<.5:R()<.2);
  const acP=c.mod?.12:.14;
  // main door: on the widest front that is not shops, in the bay nearest its middle where the pavement suits the ground floor
  let dw=null;if(c.nf>1&&!c.walls.some(o=>o.fr&&o.shop&&o.W>14&&c.H<12))for(const o of c.walls){const n=Math.max(1,Math.floor(o.W/o.bay));if(o.fr&&!o.blank&&!o.shop&&o.W>4.5&&o.gap>2&&o.W/n>=1.55&&(!dw||o.W>dw.W))dw=o}
  let dr=null;if(dw){const f=frame(dw),n=Math.max(1,Math.floor(dw.W/dw.bay)),bw=dw.W/n;for(let i=0;i<n;i++){const u=(i+.5)*bw,p=f(u,0,1.2),g=terrain(p[0],p[2]),h=c.L+c.g0-.5-g,s=Math.abs(u-dw.W/2)+(h<2.5?50:0)+(h>4.6?20:0);if(!dr||s<dr.s)dr={s,u,g,h,i,f,o:dw}}if(dr.h<2.1)dr=null}
  for(const o of c.walls){if(o.blank||o.bulk||o.W<1.7||o.gap<2)continue;const f=frame(o),ry=ryOf(o.n),n=Math.max(1,Math.floor(o.W/o.bay)),bw=o.W/n;if(bw<1.55)continue;
   const ty=i=>{const m=Math.min(i,n-1-i,5);let t=o.pat[m];if(bw<2.3)t=0;if(bw<2.8&&t===2)t=1;return t};
   const hw=t=>Math.min(bw*.4,t===2?1.12:t===1?.44:o.fr?.5:.44),hy=Math.min(.84,c.fh*.29),wy=s=>c.L+c.g0+(s-1)*c.fh+c.fh/2+.02;
   // fire escapes: a stack of landings over a pair of bays, a drop ladder, a gooseneck to the roof
   if(fire&&o.fr&&o.W>6){const m=Math.max(1,Math.round(o.W/11));for(let j=0;j<m;j++){let i=Math.max(0,Math.min(n-2,Math.round((j+.5)*n/m)-1));if(n<2)break;const u=(i+1)*bw,w=Math.min(1.5,Math.max(.8,(bw+1.15)/3.2)),y=s=>wy(s)-hy-.22,fc=R()<.75?[.02,.02,.02]:[.13,.04,.03];if(u-w*1.6<.1||u+w*1.6>o.W-.1)continue;
     for(let s=1;s<c.nf;s++){const p=f(u,y(s),.02);copy('feA',...p,ry,[w,1,1],fc);if(s>1)copy('feS',...p,ry,[(s%2?1:-1)*w,c.fh/FEH,1],fc)}
     const p=f(u+w*1.2,y(1),1.06);copy('lad',p[0],p[1]-1.1,p[2],ry,[1,2.6,1],fc);const g=f(u-w*1.1,y(c.nf-1),.3);copy('lad',g[0],(g[1]+top+.9)/2,g[2],ry,[1,top+.9-g[1],1],fc)}}
   // stone sills that catch the light, and air conditioners
   for(let s=0;s<c.nf;s++){if(s===0&&(o.shop||c.g0<2))continue;const y=s?wy(s):c.L+c.g0*.56,h=s?hy:Math.min(.95,c.g0*.27);if((s?c.L+c.g0+s*c.fh:c.L+c.g0)>o.y1+.6)break;
    for(let i=0;i<n;i++){if(!s&&dr&&dr.o===o&&dr.i===i)continue;const t=ty(i),u=(i+.5)*bw,w=hw(t),span=t===1?w+.56:w;if(o.fr){const p=f(u,y-h-.08,.05);copy('sill',...p,ry,[2*span+.22,.13,.14],trimC)}
     if(o.fr&&s&&R()<acP||!o.fr&&R()<.05){if(!o.fr)continue;const side=t===1?(R()<.5?-.56:.56):0,p=f(u+side,y-h+.23,.2);copy('ac',...p,ry,[1,1,1],R()<.7?[.42,.41,.37]:[.24,.22,.19])}}}
   if(o.shop&&o.W>2.6)shopfront(c,o,f,ry,R,drops)}
  if(dr)door(c,dr,R,trimC);
  roofbits(c,R,top)}
 // --- build the copies
 plant('mod',unit,instM,170);plant('sill',unit,instM,75);
 plant('ac',shape([[.62,.42,.5,0,0,0],[.5,.03,.02,0,-.1,.255],[.5,.03,.02,0,0,.255],[.5,.03,.02,0,.1,.255],[.66,.03,.42,0,-.23,-.02]]),instM,130);
 split('feA',shape(feRail(1)),shape(feRail(0)),70,330);split('feS',shape(feStair(1)),shape(feStair(0)),70,330);
 const ld=[];for(const s of[-.2,.2])ld.push([.04,1,.04,s,0,0]);for(let i=0;i<9;i++)ld.push([.4,.012,.03,0,-.45+i*.112,0]);plant('lad',shape(ld),instM,170);
 plant('vent',new THREE.CylinderGeometry(.5,.5,1,10),instM,260);plant('fan',new THREE.SphereGeometry(.5,10,8),instM,260);plant('blk',unit,instM,420);
 plant('lamp',new THREE.SphereGeometry(.14,10,8),globe,140);plant('pole',new THREE.CylinderGeometry(.03,.03,1,8),instM,140);plant('gls',unit,glass,220);
 signs(drops);const t=flush();return t}
// near shape under d0 metres, simple shape beyond it
function split(k,g0,g1,d0,d1){const L=lists[k];if(!L)return;for(const l of L.values()){inst2(g0,l,d0);inst2(g1,l,d1)}}
function inst2(g,l,d){let o;far(d,()=>{o=inst(g,instM,l);l.forEach((e,i)=>o.setColorAt(i,cc.setRGB(...e[7])))});return o}

// ---- street door: stone surround, glazed iron-and-glass doors, lamps; a fabric canopy on some of the big houses, a stoop on the row houses
function door(c,best,R,trimC){const{u,g,f,o}=best,ry=ryOf(o.n);let h=Math.min(best.h,c.big?3.5:2.95);
 const w=c.big?1.05:.72,k=chunk(o.a[0],o.a[1],260),S=trimC,yb=g-.4;let y0=g;
 if(c.row&&best.h>3.1){const n2=Math.min(7,Math.round((best.h-2.6)/.18));y0=g+n2*.18;for(let i=0;i<n2;i++)slab(k,f,u-w-.3,u+w+.3,yb,y0-i*.18,0,.35+i*.29,[.24,.16,.12]);h=Math.min(2.7,c.L+c.g0-.4-y0)}
 slab(k,f,u-w-.42,u-w,yb,y0+h,0,.16,S);slab(k,f,u+w,u+w+.42,yb,y0+h,0,.16,S);slab(k,f,u-w-.55,u+w+.55,y0+h,y0+h+.36,0,.24,S);slab(k,f,u-w-.68,u+w+.68,y0+h+.36,y0+h+.5,0,.4,S);{const wt=c.L+c.g0*.56+Math.min(.95,c.g0*.27)+.12;if(wt>y0+h+.5)slab(k,f,u-w-.2,u+w+.2,y0+h+.5,wt,0,.05,S)}
 slab(k,f,u-w,u+w,yb,y0+.06,0,.12,[.3,.28,.25]);const p=f(u,y0+h/2,.045);copy('gls',...p,ry,[2*w,h,.05],0);const D=c.R()<.5?[.025,.025,.022]:[.10,.045,.025];
 for(const q of[-w,-.04,w-.08])slab(k,f,u+q,u+q+.08,y0,y0+h,.05,.1,D);for(const y of[0,.95,2.1,h-.09])slab(k,f,u-w,u+w,y0+y,y0+y+(y?.08:.28),.05,.1,D);
 for(const s of[-1,1])copy('lamp',...f(u+s*(w+.21),y0+h*.72,.3),0,[1,1,1],0);
 if(c.big&&R()<.42){const C=[[.02,.07,.045],[.13,.018,.025],[.018,.03,.075],[.03,.03,.03]][R()*4|0],y=y0+h+.05<g+2.9?g+2.9:y0+Math.min(h,3),L=3.3,W=w+.45,hp=.5,k2=chunk(o.a[0],o.a[1],300);
  // arched fabric roof on poles, open below so people pass under
  const arc=i=>{const a=Math.PI*(1-i/6);return[Math.cos(a)*W,y+Math.sin(a)*hp]};for(let i=0;i<6;i++){const[a,b]=arc(i),[d,e]=arc(i+1),q=(x,yy,z)=>f(u+x,yy,z);quad(k2,q(a,b,L),q(d,e,L),q(d,e,.1),q(a,b,.1),C);quad(k2,q(d,e,L),q(a,b,L),q(a,b,.1),q(d,e,.1),C.map(v=>v*.6));quad(k2,q(a,y,L),q(d,y,L),q(d,e,L),q(a,b,L),C)}
  for(const s of[-1,1]){slab(k2,f,u+s*W-.015,u+s*W+.015,y-.28,y,.1,L,C);const q=f(u+s*(W-.05),0,L-.08),gy=terrain(q[0],q[2]);copy('pole',q[0],(gy+y)/2,q[2],0,[1.1,y-gy,1.1],[.35,.27,.12])}slab(k2,f,u-W,u+W,y-.28,y,L-.03,L,C)}}

// ---- shops: pilasters, sign box, awning. Real names stand at their real street numbers; other signs stay blank.
const FAB=[[.12,.02,.022],[.02,.075,.04],[.02,.035,.09],[.03,.03,.03],[.16,.09,.03],[.25,.23,.19]];
// Street number of a spot on an avenue: 20 numbers to a block, counted between the building lines. Odd numbers are on the west side of Broadway and the east side of Amsterdam.
const NAMED=new Map();let TOM=null;
function address(){const L=[];for(const c of CITY)for(const o of c.walls)if(o.shop&&!o.blank&&o.W>2.6&&(o.st===1||o.st===2)&&Math.abs(o.n[0])>.7){const nb=Math.max(1,Math.floor(o.W/5.4+.35)),f=frame(o);for(let i=0;i<nb;i++){const p=f((i+.5)*o.W/nb,0,0),b=(p[2]-6)/80.6,k=Math.ceil(b),no=(o.st===1?2960:1130)-20*k+20*Math.min(.95,Math.max(0,((k-b)*80.6-12)/56.6));L.push({o,i,p,no,st:o.st,odd:(o.st===1)===(o.n[0]>0)?1:0})}}
 const E=[];for(const q of SHOPS)for(const e of L)if(q.st===e.st&&q.no%2===e.odd&&Math.abs(q.no-e.no)<2.4)E.push([Math.abs(q.no-e.no),q,e]);E.sort((a,b)=>a[0]-b[0]);const done=new Set();
 for(const[,q,e]of E){if(done.has(q)||done.has(e))continue;done.add(q);done.add(e);(NAMED.get(e.o)||NAMED.set(e.o,{}).get(e.o))[e.i]=q;if(/^TOM/.test(q.name))TOM=e.p}}
function shopfront(c,o,f,ry,R,drops){const nb=Math.max(1,Math.floor(o.W/5.4+.35)),sb=o.W/nb,k=chunk(o.a[0],o.a[1],260),gy=c.L,H=c.g0;
 slab(k,f,0,o.W,gy+H-.16,gy+H+.12,0,.22,LIME);
 for(let i=0;i<=nb;i++){const u=Math.min(o.W-.36,Math.max(0,i*sb-.18));slab(k,f,u,u+.36,gy-1.5,gy+H-.16,0,.09,c.big?LIME:[.17,.15,.13])}
 for(let i=0;i<nb;i++){const u0=i*sb+.2,u1=(i+1)*sb-.2,mid=f((u0+u1)/2,0,0),y0=gy+H-1.2,y1=gy+H-.28;
  const s=NAMED.get(o)?.[i]||(o.st>2&&TOM&&Math.hypot(mid[0]-TOM[0],mid[2]-TOM[2])<8?SHOPS.find(q=>/^TOM/.test(q.name)):null);
  const F=s?s.bg:[[.03,.03,.03],[.09,.025,.02],[.02,.05,.035],[.22,.21,.19],[.03,.04,.08],[.10,.07,.045]][R()*6|0];
  slab(k,f,u0,u1,y0,y1,0,.2,F);slab(k,f,u0,u1,y1,y1+.06,0,.24,F.map(v=>v*.6));
  if(s)drops.push({s,p:f((u0+u1)/2,(y0+y1)/2,.215),ry,w:u1-u0-.1,h:y1-y0-.06});
  if(s?s.aw:R()<.42){const C=s?s.aw||F:FAB[R()*FAB.length|0],d=1.25,ya=y0+.02,yb=ya-.72,p=(u,y,z)=>f(u,y,z),ns=Math.round((u1-u0)/.42),st=s?s.stripe:R()<.3;
   for(let j=0;j<ns;j++){const a=u0+(u1-u0)*j/ns,b=u0+(u1-u0)*(j+1)/ns,q=st&&j%2?[.42,.40,.36]:C;quad(k,p(a,yb,d),p(b,yb,d),p(b,ya,.05),p(a,ya,.05),q);quad(k,p(b,yb,d),p(a,yb,d),p(a,ya,.05),p(b,ya,.05),q.map(v=>v*.5));quad(k,p(a,yb-.24,d),p(b,yb-.24,d),p(b,yb,d),p(a,yb,d),q);quad(k,p(b,yb-.24,d),p(a,yb-.24,d),p(a,yb,d),p(b,yb,d),q.map(v=>v*.5))}}
 }}

// ---- roofs: chimneys against the walls, stair bulkhead if the survey has none, skylights, vents, condensers, tank legs' feet
function roofbits(c,R,top){const m=c.roofs[0];if(!m||m.a<45)return;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of m.r){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}
 const higher=c.roofs.filter(r=>r.y>m.y+.5&&r.a>1),ok=(x,z,r)=>{for(const[a,b]of[[0,0],[r,r],[-r,r],[r,-r],[-r,-r]])if(!inside(x+a,z+b,m.r)||higher.some(h=>inside(x+a,z+b,h.r)))return false;return true};
 const taken=[];const spot=r=>{for(let g=0;g<14;g++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0);if(ok(x,z,r+.4)&&!taken.some(t=>Math.hypot(t[0]-x,t[1]-z)<t[2]+r)&&!(c.tank&&Math.hypot(c.tank[0]-x,c.tank[1]-z)<3)){taken.push([x,z,r]);return[x,z]}}return null};
 const y=m.y,br=[c.col[0]*.7,c.col[1]*.72,c.col[2]*.75];
 if(!higher.length&&m.a>120&&c.nf>2){const p=spot(2.2);if(p){copy('blk',p[0],y+1.3,p[1],0,[2.6,2.6,3.6],br);copy('blk',p[0],y+2.66,p[1],0,[2.9,.12,3.9],[.12,.12,.12]);copy('blk',p[0],y+1.02,p[1]+1.8,0,[.9,2,.08],[.10,.10,.09])}}
 if(c.nf>2&&!c.mod)for(let i=0,n=m.a>300?2:1;i<n;i++){const p=spot(.8);if(p){const h=1.6+R();copy('blk',p[0],y+h/2,p[1],0,[1.5,h,.75],br);copy('blk',p[0],y+h+.06,p[1],0,[1.7,.14,.95],[.26,.24,.21]);for(const s of[-.45,0,.45])copy('vent',p[0]+s,y+h+.3,p[1],0,[.26,.42,.26],[.19,.085,.055])}}
 const nv=Math.min(9,2+m.a/110|0);for(let i=0;i<nv;i++){const p=spot(.25);if(p){const h=.6+R()*.8;copy('vent',p[0],y+h/2,p[1],0,[.16,h,.16],[.16,.16,.155]);if(R()<.4)copy('fan',p[0],y+h+.12,p[1],0,[.42,.36,.42],[.38,.39,.40])}}
 for(let i=0,n=Math.min(4,m.a/260|0)+(R()<.4?1:0);i<n;i++){const p=spot(1.1);if(!p)continue;if(R()<.5){copy('blk',p[0],y+.25,p[1],0,[1.7,.5,1.3],[.13,.13,.125]);copy('blk',p[0],y+.53,p[1],0,[1.5,.06,1.1],[.30,.36,.38])}else{copy('blk',p[0],y+.62,p[1],0,[1,.9,1],[.38,.38,.36]);copy('vent',p[0],y+1.09,p[1],0,[.76,.06,.76],[.05,.05,.05]);copy('blk',p[0],y+.09,p[1],0,[1.3,.18,1.3],[.1,.09,.08])}}
 if(R()<.3){const p=spot(.3);if(p){copy('pole',p[0],y+1.6,p[1],0,[.7,3.2,.7],[.3,.3,.3]);for(const h of[2.5,2.8,3.05])copy('blk',p[0],y+h,p[1],R()*3,[.9,.025,.025],[.3,.3,.3])}}}
