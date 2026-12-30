// Ordinary buildings, made from the survey data in world2.json.
// Also keeps the list of solid shapes the player bumps into (solids, solidAt, pushOut).
import * as THREE from 'three';
import {facade,stone,plain,LAYER} from './mats.js';import {groundAt,terrain} from './ground.js';
// DROPS: survey buildings that a part in src/parts/ builds by hand instead. Each is a name pattern or an [x,z] point inside the outline.
// STYLES: extra rows for the PHOTO table below, from parts: [name pattern, kind, [r,g,b], storeys, base height, arched storey, bay]
export const DROPS=[],STYLES=[];const dropped=(n,r)=>DROPS.some(d=>d instanceof RegExp?d.test(n):inside(d[0],d[1],r));
export const solids=[];const cell=24,hash=new Map();const key=(i,j)=>i*4096+j;
export function addSolid(r,y0,y1){const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),s={r,y0,y1,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)};solids.push(s);
 for(let i=Math.floor((s.x0-2)/cell);i<=Math.floor((s.x1+2)/cell);i++)for(let j=Math.floor((s.z0-2)/cell);j<=Math.floor((s.z1+2)/cell);j++){const k=key(i+512,j+512);(hash.get(k)||hash.set(k,[]).get(k)).push(s)}}
export const near=(x,z)=>hash.get(key(Math.floor(x/cell)+512,Math.floor(z/cell)+512))||[];
export const inside=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export const solidAt=(x,y,z)=>near(x,z).some(s=>y<s.y1&&y>s.y0&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1&&inside(x,z,s.r));
export function pushOut(p,rad,y){for(let it=0;it<2;it++)for(const s of near(p.x,p.z)){if(y>s.y1-.4||y+1.7<s.y0||p.x<s.x0-rad||p.x>s.x1+rad||p.z<s.z0-rad||p.z>s.z1+rad)continue;
 const ins=inside(p.x,p.z,s.r);let bd=1e9,bx=0,bz=0;for(let i=0,j=s.r.length-1;i<s.r.length;j=i++){const a=s.r[j],b=s.r[i],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.z-a[1])*dz)/(dx*dx+dz*dz||1))),qx=a[0]+dx*t,qz=a[1]+dz*t,d=Math.hypot(p.x-qx,p.z-qz);if(d<bd){bd=d;bx=qx;bz=qz}}
 if(ins||bd<rad){const nx=p.x-bx,nz=p.z-bz,l=Math.hypot(nx,nz)||1e-4,f=ins?-(rad+.01):rad;p.x=bx+nx/l*f;p.z=bz+nz/l*f}}}
const HALL=/^(Pupin|Havemeyer|Schermerhorn|Dodge|Kent|Philosophy|Fayerweather|Avery|Pulitzer|Hamilton|Hartley|Wallach|Furnald|John Jay|Lewisohn) Hall$|^Mathematics$/,DORM=/Pulitzer|Hamilton|Hartley|Wallach|Furnald|John Jay/;
const MCK=/Barnard Hall|Milbank|Brooks Hall|Hewitt|Horace Mann|Zankel|Macy|Grace Dodge|Thompson|Russell|Faculty|President|Earl Hall|Saint Paul|Buell|Schermerhorn Ext|Chandler|Carman|Teachers|Wien|Knox|Whittier/;
const MODERN=/Northwest|Lerner|Mudd|Computer Science|Schapiro Center|Fairchild|Diana|Milstein|International and Public|East Campus|Jerome Greene|Warren Hall|Altschul|Sulzberger|Lenfest|Uris/;
const LIME=/Butler Library|Riverside Church|General Grant|Cathedral of Saint John|Interchurch|Union Theo|Casa Italiana|Jewish|Burgess|McVickar/;
const DROP=/^Low Memorial|^General Grant|^Butler Library/;
const area=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
function inset(r,d){ // miter offset of a CCW ring, inward
 const n=r.length,o=[];for(let i=0;i<n;i++){const a=r[(i+n-1)%n],b=r[i],c=r[(i+1)%n];const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1;const n1=[-u[1]/lu,u[0]/lu],n2=[-v[1]/lv,v[0]/lv];let k=1+n1[0]*n2[0]+n1[1]*n2[1];k=Math.max(k,.35);o.push([b[0]+(n1[0]+n2[0])*d/k,b[1]+(n1[1]+n2[1])*d/k])}return o}
function simple(r,t){ // drop short jogs so offsets stay clean
 let q=r.slice();for(let g=1;g&&q.length>4;){g=0;for(let i=0;i<q.length;i++){const a=q[(i+q.length-1)%q.length],b=q[i],c=q[(i+1)%q.length];const l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,d=Math.abs((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/l;if(d<t){q.splice(i,1);g=1;break}}}return q}
export function buildCity(scene,w){
 const P=[],N=[],CC=[],W=[],K=[],T=[],F=[];let cF=[0,0,0,0];const col=new THREE.Color();let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const corn=[],dorm=[],chim=[],units=[];const tanks=[];
 const push=(p,n,c,wv,kd,sd,al,t)=>{P.push(...p);N.push(...n);CC.push(...c);W.push(...wv);K.push(kd,sd,al);T.push(...t);F.push(...cF)};
 const wall=(a,b,y0,y1,L,H,c,kd,sd,al)=>{const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.05)return;const n=[dz/len,0,-dx/len],t=[dx/len,0,dz/len];const A=[[a[0],y0,a[1]],[0,y0-L,len,H]],B=[[b[0],y0,b[1]],[len,y0-L,len,H]],C=[[b[0],y1,b[1]],[len,y1-L,len,H]],D=[[a[0],y1,a[1]],[0,y1-L,len,H]];for(const q of[A,D,B,B,D,C])push(q[0],n,c,q[1],kd,sd,al,t)};
 const poly3=(v,c,kd,sd,al,L,top,nrm)=>{ // planar polygon in 3D
  const m=v.length/3,n=new THREE.Vector3();for(let i=0;i<m;i++){const j=(i+1)%m;n.x+=(v[i*3+1]-v[j*3+1])*(v[i*3+2]+v[j*3+2]);n.y+=(v[i*3+2]-v[j*3+2])*(v[i*3]+v[j*3]);n.z+=(v[i*3]-v[j*3])*(v[i*3+1]+v[j*3+1])}if(n.length()<1e-4)return;n.normalize();
  let t=new THREE.Vector3(0,1,0).cross(n);if(t.length()<.02)t.set(1,0,0);t.normalize();const b=n.clone().cross(t);
  const uv=[];let u0=1e9,u1=-1e9;for(let i=0;i<m;i++){const x=v[i*3],y=v[i*3+1],z=v[i*3+2],u=x*t.x+y*t.y+z*t.z,q=x*b.x+y*b.y+z*b.z;uv.push(new THREE.Vector2(u,q));u0=Math.min(u0,u);u1=Math.max(u1,u)}
  for(const f of THREE.ShapeUtils.triangulateShape(uv,[])){const cr=(uv[f[1]].x-uv[f[0]].x)*(uv[f[2]].y-uv[f[0]].y)-(uv[f[1]].y-uv[f[0]].y)*(uv[f[2]].x-uv[f[0]].x);const ff=cr<0?[f[0],f[2],f[1]]:f;for(const i of ff){const y=v[i*3+1];push([v[i*3],y,v[i*3+2]],nrm?nrm(v[i*3],y,v[i*3+2],n):[n.x,n.y,n.z],c,kd>=0?[uv[i].x-u0,y-L,u1-u0,top-L]:[uv[i].x,uv[i].y,0,0],kd,sd,al,[t.x,t.y,t.z])}}};
 // read off reference photographs: [kind, brick/stone colour, storeys, base height, arched storey, bay]
 const PHOTO=[[/^(Kent|Dodge|Philosophy|Avery|Fayerweather|Lewisohn) Hall$|^Mathematics$/,1,[.17,.088,.07],4,5.2,-1,3.9],[/^Pulitzer Hall/,1,[.18,.09,.073],5,5.4,1,3.7],[/^Hamilton Hall/,1,[.172,.088,.071],5,5.2,-1,3.8],[/^(Havemeyer|Schermerhorn) Hall/,1,[.14,.075,.058],5,4.8,-1,4],[/^(Hartley|Wallach) Hall/,1,[.235,.075,.06],9,7.2,-1,3.3],[/^Furnald Hall/,1,[.235,.08,.062],9,6.8,-1,3.2],[/^John Jay Hall/,1,[.225,.085,.066],14,8,-1,3.3],[/^Pupin Hall/,1,[.18,.085,.066],13,5,-1,3.6],[/^Buell Hall/,5,[.34,.125,.07],3,.6,-1,3.4],[/^Casa Italiana/,3,[.5,.46,.385],6,0,1,4.2],[/Jerome Greene/,4,[.33,.30,.25],8,0,-1,1.6],[/International and Public|School of International/,4,[.40,.365,.30],14,0,-1,2.1],[/Northwest Corner/,2,[.30,.36,.35],14,0,-1,1.7],[/Diana Center/,2,[.40,.15,.09],7,0,-1,2.3],[/^Barnard Hall|^Milbank/,1,[.24,.09,.065],4,4.6,-1,3.7],[/^(Macy|Grace Dodge|Russell|Thompson|Zankel|Horace Mann|Whittier)/,5,[.285,.105,.06],6,1,2,3.5],[/Union Theo|Brown Memorial|Knox Hall|McGiffert|Burgess|James Tower/,6,[.19,.172,.145],5,0,-1,3.6],[/^Uris/,4,[.43,.40,.35],9,0,-1,3.6],[/Riverside Church|Cathedral of Saint John/,3,[.42,.38,.31],0,0,-1,5]];
 PHOTO.unshift(...STYLES);
 let ov=null;const style=(name,camp,yr,cls,h)=>{ov=PHOTO.find(p=>p[0].test(name))||null;if(ov){const r=rnd();return[ov[1]===5||ov[1]===6?0:ov[1],ov[2],ov[1]===6?1:0]}let kind=0,al=0;const r=rnd();if(/Uris/.test(name)){kind=4;col.setRGB(.40,.375,.33)}else if(LIME.test(name)){kind=3;col.setRGB(.43,.385,.305)}else if(MODERN.test(name)){kind=2;/Northwest/.test(name)?col.setRGB(.33,.34,.35):/Lerner/.test(name)?col.setRGB(.36,.36,.35):/Mudd|Computer|Fairchild|Schapiro|East Campus/.test(name)?col.setRGB(.30,.17,.12):col.setRGB(.42,.385,.32)}
  else if(HALL.test(name)||MCK.test(name)||camp){kind=1;col.setRGB(.235+.035*r,.10+.015*r,.068)}
  else if(/^M/.test(cls||'')){kind=3;col.setRGB(.4,.36,.29)}else if(/^[ABS]/.test(cls||'')&&yr<1925&&h<20){al=r<.35?0:1;r<.35?col.setRGB(.2,.085,.062):col.setRGB(.235+.1*r,.16+.06*r,.115+.04*r)}else if(/^[DRC]/.test(cls||'')&&yr>0&&yr<1916&&h>24){al=1;const k=rnd();col.setRGB(.38+.12*k,.325+.11*k,.245+.09*k)}else if(yr>1955&&h>18){al=r<.6?0:1;r<.6?col.setRGB(.23,.11,.08):col.setRGB(.38,.34,.28)}else{al=r<.5?0:1;if(al===0)col.setRGB(.2+.1*rnd(),.085+.03*rnd(),.06);else{const k=rnd();col.setRGB(.36+.14*k,.29+.12*k,.2+.09*k)}if(yr>1955&&r>.4){kind=0}}return[kind,[col.r,col.g,col.b],al]};
 const fit=(b,H,kd)=>{const fl=ov&&ov[3]||b.fl||Math.max(1,Math.round(H/4.2));const fh=Math.max(2.7,Math.min(kd===3?8:6.4,(H-.9-(kd===1?.75:.3))/fl));const rt=b.rt&&!ov?1:0;cF=[fh,ov?ov[6]:kd===2?1.7:2.5+((b.yr*7+fl*13)%10)*.09,ov?ov[4]:kd===1?fh+.6:0,rt+2*((ov?ov[5]:-1)+1)]};const fit0=()=>{cF=[0,0,0,0]};const roofC=[.2,.195,.185],lightRoof=[.42,.41,.39];
 const done=new Set();
 // --- McKim halls: own walls + copper mansard
 for(const b of w.bld){const name=b.n||'';if(!HALL.test(name)||Math.abs(area(b.r))<200||dropped(name,b.r))continue;done.add(b);const r=b.r,cx=r.reduce((s,p)=>s+p[0],0)/r.length,cz=r.reduce((s,p)=>s+p[1],0)/r.length;
  const g0=groundAt(cx,cz).h;const L=g0,top=b.g+b.h,eave=top-(DORM.test(name)?4.6:4.2),bot=Math.min(b.g,L)-8,H=eave-L;const[k,c,al]=style(name,1,0,'',H);const sd=rnd()*40;fit(b,H,1);
  for(let i=0;i<r.length;i++)wall(r[i],r[(i+1)%r.length],bot,eave,L,H,c,1,sd,0);addSolid(r,bot,top);fit0();
  const s=simple(r,2.2);const o1=inset(s,-1.1),o2=inset(s,-.5),q=inset(s,4.2),ok=area(q)>30&&area(q)<area(s)*.85&&q.every(p=>inside(p[0],p[1],s));
  const lim=[.50,.455,.375];
  for(let i=0;i<s.length;i++){const j=(i+1)%s.length;corn.push([s[i],s[j],eave]);poly3([q[i][0],ok?top+.6:eave+.8,q[i][1],q[j][0],ok?top+.6:eave+.8,q[j][1],o1[j][0],eave+.75,o1[j][1],o1[i][0],eave+.75,o1[i][1]],[1,1,1],-2,sd,0,0,0)}
  // ring cornice built as stepped profile
  for(const[d,y0,y1]of[[-.35,eave-.9,eave-.35],[-.7,eave-.35,eave+.1],[-1.15,eave+.1,eave+.78]]){const a=inset(s,d),e=inset(s,0);for(let i=0;i<s.length;i++){const j=(i+1)%s.length;wall(a[i],a[j],y0,y1,0,0,lim,-1,sd,0);poly3([a[i][0],y0,a[i][1],e[i][0],y0,e[i][1],e[j][0],y0,e[j][1],a[j][0],y0,a[j][1]],lim.map(v=>v*.8),-1,sd,0,0,0)}}
  if(ok)poly3(q.slice().reverse().flatMap(p=>[p[0],top+.6,p[1]]),[.34,.42,.38],-1,sd,0,0,0);else poly3(s.slice().reverse().flatMap(p=>[p[0],eave+.8,p[1]]),lightRoof,-1,sd,0,0,0);
  if(ok)for(let i=0;i<s.length;i++){const a=s[i],e=s[(i+1)%s.length],len=Math.hypot(e[0]-a[0],e[1]-a[1]);if(len<14)continue;const dx=(e[0]-a[0])/len,dz=(e[1]-a[1])/len,nm=Math.floor((len-9)/(DORM.test(name)?4.1:8.5));for(let m=0;m<nm;m++){const t=(len-(nm-1)*(DORM.test(name)?4.1:8.5))/2+m*(DORM.test(name)?4.1:8.5);if(DORM.test(name))dorm.push([a[0]+dx*t-dz*1.5,eave+1.2,a[1]+dz*t+dx*1.5,Math.atan2(dz,-dx)]);}
   const nb=Math.floor(len/1.1);for(let m=0;m<nb;m++){const t=(m+.5)*len/nb;units.push([a[0]+dx*t+dz*.55,eave-.12,a[1]+dz*t-dx*.55,Math.atan2(-dz,dx)])}}
 }
 // --- surveyed city
 const taken=(x,z)=>w.bld.some(b=>done.has(b)&&inside(x,z,b.r));
 for(const b of w.bld3){const name=b.n||'';if(HALL.test(name)&&b.c)continue;if(DROP.test(name)||dropped(name,b.r)){continue}
  const cx=b.r.reduce((s,p)=>s+p[0],0)/b.r.length,cz=b.r.reduce((s,p)=>s+p[1],0)/b.r.length;if(b.c&&taken(cx,cz))continue;
  let tr=0;for(const p of b.r)tr+=terrain(p[0],p[1]);tr/=b.r.length;const L=b.c?groundAt(cx,cz).h:Math.max(b.y0,Math.min(tr,b.y0+4));const[kind,c,al]=style(name,b.c,b.yr,b.cls,b.y1-L);const sd=rnd()*40+(rnd()<.3?10:0),H=b.y1-L;fit(b,H,kind);
  const r=area(b.r)<0?b.r.slice().reverse():b.r;addSolid(r,b.y0-8,b.y1);
  const dome=/Earl Hall|Saint Paul/.test(name),cop=/Earl Hall|Saint Paul|Casa Ital|Barnard Hall|Milbank|Brooks|Uris/.test(name),lead=/Saint John|Riverside|Teachers|Union/.test(name);const rk=rnd();
  for(const[t,v0]of b.f){const v=v0.slice();let mn=1e9,mx=-1e9;for(let i=1;i<v.length;i+=3){if(v[i]<b.y0+.4)v[i]-=7;mn=Math.min(mn,v[i]);mx=Math.max(mx,v[i])}
   const flat=mx-mn<.35;if(t===1){let slope=false;poly3(v,c,kind,sd,al,L,mx)}else poly3(v,flat?(b.rc||(rk<.45?lightRoof:roofC)):lead?[.18,.19,.2]:/Buell/.test(name)?[.115,.115,.13]:b.rc||roofC,!flat&&cop?-2:-1,sd,0,0,0)}
  if(!b.c&&b.y1-b.y0>22&&b.r.length<20&&rnd()>.45&&inside(cx,cz,r))tanks.push([cx+rnd()*4-2,b.y1,cz+rnd()*4-2]);}
 for(const b of w.ex){const name=b.n||'';if(done.has(b)||dropped(name,b.r)||b.c&&!/CEPSR|Schapiro|Northwest/.test(name)||w.bld.some(q=>q!==b&&false))continue;const cx=b.r.reduce((s,p)=>s+p[0],0)/b.r.length,cz=b.r.reduce((s,p)=>s+p[1],0)/b.r.length;if(HALL.test(name))continue;const L=b.c?groundAt(cx,cz).h:terrain(cx,cz);const top=Math.max(b.g+b.h,L+3),sd=rnd()*40;const[k,c,al]=style(name,b.c,b.y,b.cls,top-L);fit(b,top-L,k);for(let i=0;i<b.r.length;i++)wall(b.r[i],b.r[(i+1)%b.r.length],L-8,top,L,top-L,c,k,sd,al);poly3(b.r.slice().reverse().flatMap(p=>[p[0],top,p[1]]),b.rc||roofC,-1,sd,0,0,0);addSolid(b.r,L-8,top)}
 {fit0();const lc=[.44,.385,.295];for(const[r,L,top,kd]of[[[[-5,-77.2],[25,-77.2],[25,-74.5],[33,-74.5],[33,-82],[39.4,-82],[39.4,-114],[33,-114],[33,-121],[25,-121],[25,-128.3],[-5,-128.3],[-5,-121],[-13,-121],[-13,-114],[-19.4,-114],[-19.4,-82],[-13,-82],[-13,-74.5],[-5,-74.5]],4.3,22.4,3],[[[-376,-570.5],[-347,-570.5],[-347,-541.5],[-376,-541.5]],terrain(-361,-556)-.5,terrain(-361,-556)+20,-1]]){for(let i=0;i<r.length;i++)(cF=kd===3?[6.1,5,0,0]:[0,0,0,0],wall(r[i],r[(i+1)%r.length],L-6,top,L,top-L,lc,kd,3,0));poly3(r.slice().reverse().flatMap(p=>[p[0],top,p[1]]),lc,-1,3,0,0,0);addSolid(r,L-6,top)}}
 const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',P,3],['normal',N,3],['color',CC,3],['aW',W,4],['aK',K,3],['aT',T,3],['aF',F,4]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));
 const m=new THREE.Mesh(g,facade());m.castShadow=m.receiveShadow=true;scene.add(m);
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3(1,1,1),UP=new THREE.Vector3(0,1,0);
 const inst=(geo,mat,list,f)=>{const o=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((e,i)=>o.setMatrixAt(i,f(e)));o.castShadow=o.receiveShadow=true;scene.add(o);return o};
 const lime=stone(1,'#b8a98e'.replace('b8a98e','bcae94'),{});
 inst(new THREE.BoxGeometry(.32,.38,.75),lime,units,e=>M.compose(V.set(e[0],e[1],e[2]),Q.setFromAxisAngle(UP,e[3]),S.set(1,1,1)));
 const cop=stone(3,'#7fa695',{k:.5,bump:.2,rough:.65}),dk=plain('#15181a',.12,0,'gl');
 inst(new THREE.BoxGeometry(1.7,2.3,2.4),cop,dorm,e=>M.compose(V.set(e[0],e[1]+1,e[2]),Q.setFromAxisAngle(UP,e[3]),S.set(1,1,1)));
 inst(new THREE.BoxGeometry(1.1,1.6,.1),dk,dorm,e=>{Q.setFromAxisAngle(UP,e[3]);V.set(0,1,1.2).applyQuaternion(Q);return M.compose(V.add(new THREE.Vector3(e[0],e[1],e[2])),Q,S)});
 const pg=new THREE.CylinderGeometry(0,1.35,.8,4,1).rotateY(Math.PI/4);inst(pg,cop,dorm,e=>M.compose(V.set(e[0],e[1]+2.5,e[2]),Q.setFromAxisAngle(UP,e[3]),S.set(1,1,1.3)));S.set(1,1,1);
 const wood=stone(3,'#6b4e38',{scale:.6});inst(new THREE.CylinderGeometry(1.8,1.8,3.6,18),wood,tanks,e=>M.makeTranslation(e[0],e[1]+4,e[2]));inst(new THREE.ConeGeometry(2,1.4,18),wood,tanks,e=>M.makeTranslation(e[0],e[1]+6.5,e[2]));inst(new THREE.BoxGeometry(2.6,2.2,2.6),plain('#26282a',.7,0,'s'),tanks,e=>M.makeTranslation(e[0],e[1]+1.1,e[2]));
 return{}}
