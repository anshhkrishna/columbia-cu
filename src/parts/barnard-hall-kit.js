// Shapes for Barnard Hall that are worked out by formula rather than stacked from boxes: the Corinthian capital, the copper palmette,
// leafy shrubs, and the bronze torch-bearer (a smooth blend of rounded limbs turned into one skin). barnard-hall.js places them.
import {THREE} from '../kit.js';
const V2=(a,b)=>new THREE.Vector2(a,b);
// join geometries into one (positions and normals only)
export const mg=L=>{const P=[],N=[];for(let g of L){if(!g.attributes.normal)g.computeVertexNormals();if(g.index)g=g.toNonIndexed();const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g};
// a sheet f(u,v)->[x,y,z] on a grid nu by nv, given both faces
const sheet=(f,nu,nv)=>{const P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const b=g.clone();for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}b.setIndex(I);b.computeVertexNormals();return[g,b]};
// a ribbon swept along points q=[a,b] of a plane; w(t) half its width across the plane, th its thickness; at(a,b,s) puts it in space
const ribbon=(Q,w,th,at)=>{const n=Q.length,P=[],I=[];Q.forEach((q,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*th/2,ny=dx/l*th/2,k=w(i/(n-1));P.push(...at(q[0]+nx,q[1]+ny,-k),...at(q[0]+nx,q[1]+ny,k),...at(q[0]-nx,q[1]-ny,k),...at(q[0]-nx,q[1]-ny,-k))});
 for(let i=0;i<n-1;i++)for(let k=0;k<4;k++){const a=i*4+k,b=i*4+(k+1)%4;I.push(a,b,a+4,b,b+4,a+4)}const v=k=>new THREE.Vector3(P[k*3],P[k*3+1],P[k*3+2]),a=v(0),mid=v(0).add(v(1)).add(v(2)).add(v(3)).multiplyScalar(.25),nn=v(1).sub(a).cross(v(4).sub(a)),out=v(0).add(v(1)).multiplyScalar(.5).sub(mid);if(nn.dot(out)<0)for(let i=0;i<I.length;i+=3){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}
 let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g=g.toNonIndexed();g.computeVertexNormals();return[g]};
const volute=(cx,cy,r,turns,d=1)=>{const L=[];for(let i=0;i<=18*turns;i++){const t=i/(18*turns),a=Math.PI/2-d*t*turns*Math.PI*2,q=r*(1-.85*t);L.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}return L};
const bez=(a,b,c,d,n=8)=>Array.from({length:n},(_,i)=>{const t=i/n,u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])});
// Corinthian capital on a shaft of radius rt: y=0 at the astragal, 1.58 under the abacus. Two rings of eight acanthus leaves, corner volutes, inner helices, a flower on each face
export function capital(rt){const G=[],bell=y=>rt+.03+.05*y/1.1+(y>1?(y-1)**2*.62:0);
 G.push(new THREE.LatheGeometry([[rt,0],[rt+.05,.03],[rt+.05,.09],[rt,.12],[rt+.02,.2],[bell(.7),.7],[bell(1.1),1.1],[bell(1.35),1.35],[bell(1.56),1.56]].map(q=>V2(...q)),32));
 const leaf=(ph,y0,h,w,out)=>{const n=12,sp=[[bell(y0)+.03,y0]];for(let i=1;i<=n;i++){const v=i/n,k=Math.max(0,(v-.52)/.48),th=(84-215*k*k*(3-2*k))*Math.PI/180,s=h*1.32/n;sp.push([sp[i-1][0]+Math.cos(th)*s*out,sp[i-1][1]+Math.sin(th)*s])}
  G.push(...sheet((u,v)=>{const x=u*2-1,i=Math.min(n-1,Math.floor(v*n)),f=v*n-i,r=sp[i][0]+(sp[i+1][0]-sp[i][0])*f,y=sp[i][1]+(sp[i+1][1]-sp[i][1])*f,lobe=1-.26*Math.pow(Math.abs(Math.cos(v*Math.PI*4.5)),3),hw=w*(.72+.28*Math.sin(v*2.6))*(v>.72?1-(v-.72)*1.75:1)*lobe,
   d=.035*(1-Math.abs(x))+.014*Math.cos(x*Math.PI*4)-.05*x*x,a=ph+x*hw/r;return[Math.sin(a)*(r+d),y,Math.cos(a)*(r+d)]},6,n))};
 for(let k=0;k<8;k++){leaf(k*Math.PI/4,.12,.62,.27,1.05);leaf((k+.5)*Math.PI/4,.3,.94,.27,1.2)}
 for(let k=0;k<4;k++){const d=(k+.5)*Math.PI/2,c=Math.cos(d),s=Math.sin(d);
  G.push(...ribbon([...bez([rt+.1,.8],[rt+.12,1.25],[rt+.2,1.55],[rt+.42,1.55]),...volute(rt+.4,1.32,.23,1.8)],t=>.06+.05*Math.min(1,t*2.5),.065,(a,b,q)=>[s*a+c*q,b,c*a-s*q]));
  const e=new THREE.SphereGeometry(.045,8,6).scale(1,1,2.7).rotateY(d+Math.PI/2);e.translate(s*(rt+.4),1.32,c*(rt+.4));G.push(e);
  const f=k*Math.PI/2,C=Math.cos(f),Q=Math.sin(f);for(const m of[-1,1])G.push(...ribbon([...bez([.36,.85],[.34,1.2],[.32,1.5],[.17,1.5]),...volute(.17,1.35,.15,1.6)],()=>.06,.05,(a,b,q)=>{const r=rt+.21+q,A=(m<0?-1:1)*a;return[Q*r+C*A,b,C*r-Q*A]}));
  for(const[x,y,a,b,z]of[[0,1.78,.05,.12,0],[-.075,1.74,.045,.1,.5],[.075,1.74,.045,.1,-.5],[-.11,1.66,.045,.085,1.2],[.11,1.66,.045,.085,-1.2],[0,1.64,.06,.06,0]]){const g=new THREE.SphereGeometry(1,8,6).scale(a*1.25,b*1.2,.07).rotateZ(z);g.translate(x,y,rt+.33);g.rotateY(f);G.push(g)}}
 return mg(G)}
// the copper palmette on the cornice: seven petals over a lion's mask, about .95 m tall, y=0 at the foot of the cresting, facing +z
export function palmette(){const G=[],sp=(a,b,c,x,y,z,rz=0)=>{const g=new THREE.SphereGeometry(1,6,5).scale(a,b,c);g.rotateZ(rz);g.translate(x,y,z);G.push(g)};
 sp(.27,.45,.05,0,.52,0);for(let i=-3;i<=3;i++){const a=i*.42;sp(.052,.25,.05,Math.sin(a)*.17,.55+Math.cos(a)*.2,.05,-a)}
 sp(.15,.17,.12,0,.36,.07);sp(.08,.07,.09,0,.3,.17);sp(.03,.03,.03,-.06,.4,.17);sp(.03,.03,.03,.06,.4,.17);for(const s of[-1,1]){sp(.05,.06,.04,s*.13,.48,.09);sp(.1,.08,.06,s*.24,.12,.03);sp(.07,.06,.05,s*.34,.09,.03)}
 G.push(new THREE.BoxGeometry(.5,.14,.1).translate(0,.07,.02));return mg(G)}
// a unit box open at the back (and at the top too), for the thousands of small blocks set against a wall
export const openBox=(top=true)=>{const g=new THREE.BoxGeometry(1,1,1),I=[...g.index.array];g.setIndex(I.filter((_,i)=>{const f=i/6|0;return f!==5&&(top||f!==2)}));g.clearGroups();return g};
// a loose leafy shrub, 1 wide and 1 high: a lumpy core with n pointed leaves standing off it (the leaves lie like shingles, so only their outer faces are made).
// Returns [core, leaves], so the inside can be darker than the leaves
// a clipped ball of box, 1 across: a rough core under a close coat of small leaves
export function ball(n=700,leaf=.05){return shrub(3,n,leaf,[[0,.5,0,.47,.47]])}
export function shrub(seed,n=200,leaf=.075,only){let s=seed*7919+1;const r=()=>(s=(s*16807)%2147483647)/2147483647,B=[[0,.42,0,.36,.4]];for(let i=0;i<5;i++){const a=i*1.26+r()*.6,q=.2+r()*.1;B.push([Math.cos(a)*.26,.25+r()*.45,Math.sin(a)*.26,q,q*1.1])}if(only)B.splice(0,99,...only);
 const k=only?.93:.88,G=B.map(b=>{const g=new THREE.IcosahedronGeometry(1,1).scale(b[3]*k,b[4]*k,b[3]*k);g.translate(b[0],b[1],b[2]);return g}),P=[],N=[],v=new THREE.Vector3(),t=new THREE.Vector3(),q=new THREE.Vector3(),up=new THREE.Vector3();
 // leaves spread evenly over every lobe (a sunflower spiral), leaving out any that would be buried in a neighbour
 const tot=B.reduce((s,b)=>s+b[3]*b[3],0),L0=[];for(const b of B){const m=Math.round(n*b[3]*b[3]/tot);for(let i=0;i<m;i++){const y=1-(i+.5)/m*1.72,q=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996+b[0]*9;L0.push([b,Math.cos(a)*q,y,Math.sin(a)*q])}}
 for(const[b,X,Y,Z]of L0){v.set(X,Y,Z);const c=[b[0]+v.x*b[3]*(k-.02),b[1]+v.y*b[4]*(k-.02),b[2]+v.z*b[3]*(k-.02)];if(c[1]<.03||B.some(o=>o!==b&&Math.hypot((c[0]-o[0])/o[3],(c[1]-o[1])/o[4],(c[2]-o[2])/o[3])<k-.06))continue;
  up.set(r()-.5,r()*.9-.15,r()-.5).addScaledVector(v,.42).normalize();t.crossVectors(up,v).normalize().multiplyScalar(leaf*.42);q.copy(up).multiplyScalar(leaf*(1+r()));const A=c,D=[c[0]+q.x,c[1]+q.y,c[2]+q.z],m=[c[0]+q.x*.45,c[1]+q.y*.45,c[2]+q.z*.45],L=[m[0]+t.x,m[1]+t.y,m[2]+t.z],R=[m[0]-t.x,m[1]-t.y,m[2]-t.z];
  P.push(...A,...L,...D,...A,...D,...R);v.y+=.35;v.normalize();for(let k=0;k<6;k++)N.push(v.x,v.y,v.z)}
 const l=new THREE.BufferGeometry();l.setAttribute('position',new THREE.Float32BufferAttribute(P,3));l.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return[mg(G),l]}

// ---- The Spirit of the Greek Games. Pose measured off a photograph of the front: x to the viewer's right, y up from the bronze base, z toward the viewer.
const SM=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const cap=(x,y,z,ax,ay,az,cx,cy,cz,ra,rb)=>{const bx=cx-ax,by=cy-ay,bz=cz-az,px=x-ax,py=y-ay,pz=z-az;let t=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz);t=t<0?0:t>1?1:t;const u=px-bx*t,v=py-by*t,w=pz-bz*t;return Math.sqrt(u*u+v*v+w*w)-(ra+(rb-ra)*t)};
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{const u=(x-cx)/a,v=(y-cy)/b,w=(z-cz)/c;return(Math.sqrt(u*u+v*v+w*w)-1)*Math.min(a,b,c)};
const HY=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c);
function figure(x,y,z){
 // legs: her left strides forward, the right trails on its toes
 let d=9;if(y<1.25){d=cap(x,y,z,.07,.9,.04,.18,.64,.24,.1,.068);d=SM(d,cap(x,y,z,.18,.65,.24,.15,.46,.17,.066,.066),.05);d=SM(d,cap(x,y,z,.15,.46,.17,.09,.12,.08,.064,.036),.05);d=SM(d,cap(x,y,z,.06,.05,.05,.2,.025,.17,.04,.026),.05);
 let e=cap(x,y,z,-.05,.88,-.02,-.1,.53,-.1,.1,.066);e=SM(e,cap(x,y,z,-.1,.54,-.1,-.21,.38,-.18,.066,.062),.05);e=SM(e,cap(x,y,z,-.21,.38,-.18,-.385,.15,-.27,.06,.034),.05);e=SM(e,cap(x,y,z,-.4,.12,-.28,-.33,.025,-.2,.036,.028),.05);d=Math.min(d,e)}
 // skirt blown back and up from the front knee, with deep folds
 if(y>.4&&y<1.4){const t=Math.max(0,Math.min(1,(1.16-y)/.52)),cx=.07-.06*t,cz=.03+.02*t,a=Math.atan2(z-cz,x-cx),f=.02*t*Math.sin(a*9+y*7)+.012*t*Math.sin(a*17-y*5),R=.135+.125*Math.pow(t,.7)+f,q=HY((x-cx)/1.05,(z-cz)/.92)-R,hem=.68+(x-cx)*.3+.02*Math.sin(a*6),s=Math.max(q*.8,hem-y,y-1.17);d=SM(d,s,.03);
  const w=cap(x,y,z,-.13,.86,-.12,-.27,.68,-.2,.1,.035)+.007*Math.sin((x*.79-y*.61)*85);d=SM(d,w,.05)}
 // trunk, breasts, draped bodice with its overfold and girdle
 if(y>.85&&y<1.85){const fo=.0065*Math.sin((y-Math.abs(x-.13)*.9)*70)+.002*Math.sin((x*1.2-y*.4)*90);let b=cap(x,y,z,.06,1.12,.03,.13,1.4,.04,.128,.15)+fo;b=SM(b,ell(x,y,z,.07,1.38,.15,.085,.08,.075)+fo*.6,.06);b=SM(b,ell(x,y,z,.215,1.37,.14,.085,.08,.075)+fo*.6,.06);
  b=SM(b,cap(x,y,z,-.05,1.56,.0,.31,1.47,.08,.062,.062),.09);const ry=HY((x-.075)*1.02,(z-.03)*1.05);b=SM(b,HY(ry-.145,y-1.13-(x-.075)*.12)-.022,.02);b=SM(b,HY(ry-.165,y-1.2+.03*Math.sin(x*22))-.03,.04);d=SM(d,b,.04)}
 // arms: the right thrown back holding up the torch, the left bent before her
 if(y>.95&&y<2.15){let a=cap(x,y,z,-.06,1.57,-.01,-.36,1.58,-.05,.062,.046);a=SM(a,cap(x,y,z,-.36,1.58,-.05,-.45,1.83,.0,.046,.03),.03);a=SM(a,ell(x,y,z,-.46,1.87,.005,.05,.055,.045),.03);let b=cap(x,y,z,.32,1.47,.08,.45,1.21,.13,.056,.044);b=SM(b,cap(x,y,z,.45,1.21,.13,.58,1.29,.33,.043,.028),.03);b=SM(b,ell(x,y,z,.6,1.31,.37,.045,.036,.055),.03);d=SM(d,Math.min(a,b),.05)}
 // head on a turned neck; hair in loose waves gathered at the nape; brow, nose, lips and chin
 if(y>1.35&&x>-.15&&x<.6){let h=cap(x,y,z,.15,1.53,.04,.2,1.71,.065,.052,.047);h=SM(h,ell(x,y,z,.215,1.8,.085,.076,.108,.088),.03);h=SM(h,ell(x,y,z,.225,1.715,.125,.038,.03,.035),.03);h=SM(h,cap(x,y,z,.222,1.83,.168,.227,1.778,.192,.01,.016),.015);h=SM(h,ell(x,y,z,.225,1.745,.166,.024,.011,.012),.012);
  for(const s of[-1,1])h=Math.max(h,-(HY(x-.222-s*.031,(y-1.812)*1.4,z-.182)-.025));
  let r=ell(x,y,z,.205,1.845,.045,.098,.1,.1);r=Math.max(r,-(ell(x,y,z,.224,1.785,.2,.066,.105,.09)));r=SM(r,ell(x,y,z,.16,1.77,-.05,.055,.05,.05),.03)+.009*Math.sin(x*95+y*40)*Math.sin(y*80-z*60);h=SM(h,r,.012);d=SM(d,h,.035)}
 // the torch, a tapering bundle bound twice, with its flame
 if(y>1.25&&x<.2){let t=cap(x,y,z,-.8,1.5,-.12,-.2,2.03,.1,.03,.062);t=SM(t,ell(x,y,z,-.728,1.564,-.094,.046,.046,.046),.02);t=SM(t,ell(x,y,z,-.284,1.956,.069,.07,.07,.07),.02);t=SM(t,ell(x,y,z,-.17,2.07,.11,.085,.07,.07)+.014*Math.sin(x*70)*Math.sin(y*65+z*40),.03);d=SM(d,t,.012)}
 return d}
// skin of the figure: one vertex in every small cube the surface passes through, joined to its neighbours. Whole blocks of empty space are skipped.
export function torchBearer(h=.0165){const O=[-.92,-.03,-.5],n=[104,136,68].map(k=>Math.ceil(k*.0165/h/4)*4),[nx,ny,nz]=n,sx=nx+1,sy=ny+1,D=new Float32Array(sx*sy*(nz+1)).fill(9),id=(i,j,k)=>i+sx*(j+sy*k),B=4;
 const need=new Set();for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B)if(Math.abs(figure(O[0]+(i+2)*h,O[1]+(j+2)*h,O[2]+(k+2)*h))<h*B*1.6)need.add(i+','+j+','+k);
 for(const s of need){const[a,b,c]=s.split(',').map(Number);for(let k=c;k<=c+B;k++)for(let j=b;j<=b+B;j++)for(let i=a;i<=a+B;i++){const q=id(i,j,k);if(D[q]===9)D[q]=figure(O[0]+i*h,O[1]+j*h,O[2]+k*h)}}
 const X=new Map(),P=[],N=[],I=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(const s of need){const[a,b,c]=s.split(',').map(Number);for(let k=c;k<c+B;k++)for(let j=b;j<b+B;j++)for(let i=a;i<a+B;i++){const v=[];let m=0;for(let q=0;q<8;q++){const w=D[id(i+(q&1),j+(q>>1&1),k+(q>>2))];v.push(w);if(w<0)m|=1<<q}if(!m||m===255)continue;
  let x=0,y=0,z=0,t=0;for(const[p,q]of E)if((v[p]<0)!==(v[q]<0)){const f=v[p]/(v[p]-v[q]);x+=(p&1)+((q&1)-(p&1))*f;y+=(p>>1&1)+((q>>1&1)-(p>>1&1))*f;z+=(p>>2)+((q>>2)-(p>>2))*f;t++}
  X.set(id(i,j,k),P.length/3);const gx=v[1]+v[3]+v[5]+v[7]-v[0]-v[2]-v[4]-v[6],gy=v[2]+v[3]+v[6]+v[7]-v[0]-v[1]-v[4]-v[5],gz=v[4]+v[5]+v[6]+v[7]-v[0]-v[1]-v[2]-v[3],l=Math.hypot(gx,gy,gz)||1;P.push(O[0]+(i+x/t)*h,O[1]+(j+y/t)*h,O[2]+(k+z/t)*h);N.push(gx/l,gy/l,gz/l)}}
 const quad=(a,b,c,d,f)=>{if([a,b,c,d].some(q=>q===undefined))return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(const s of need){const[a,b,c]=s.split(',').map(Number);for(let k=c;k<c+B;k++)for(let j=b;j<b+B;j++)for(let i=a;i<a+B;i++){const o=D[id(i,j,k)]<0,g=(x,y,z)=>X.get(id(x,y,z));
  if(j&&k&&o!==(D[id(i+1,j,k)]<0))quad(g(i,j-1,k-1),g(i,j,k-1),g(i,j,k),g(i,j-1,k),o);if(i&&k&&o!==(D[id(i,j+1,k)]<0))quad(g(i-1,j,k-1),g(i-1,j,k),g(i,j,k),g(i,j,k-1),o);if(i&&j&&o!==(D[id(i,j,k+1)]<0))quad(g(i-1,j-1,k),g(i,j-1,k),g(i,j,k),g(i-1,j,k),o)}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setIndex(I);return G}
