// Helpers shared by hamilton.js (Hamilton Hall, the quad) and hamilton-dorms.js (Hartley, Wallach, John Jay). Not a part itself: it builds nothing.
import {THREE,add,box,inst,bar,far,fwall,lines,decal,lime,copper,iron,glass,globe,pmat,plain} from '../kit.js';
export const L=-2.3,PI=Math.PI;
export const DEV=1,keep=e=>{if(DEV&&e)Object.defineProperty(e,'visible',{get:()=>true,set(){}});return e},txt=(...a)=>keep(lines(...a)),dec=(...a)=>keep(decal(...a)); // TEMP: screenshots cull by the intro camera
// linear tints for the window-shader walls: limestone, the dormitories' dark red brick, Hamilton's browner brick
export const LC=[.44,.40,.32],DB=[.2,.092,.072],HB=[.172,.088,.071];
// standing-seam copper for the sloping roofs (same green as the survey halls' mansards); seams run up the slope
export const cu=pmat('hamcu',{params:{color:'#ffffff',roughness:.62},body:`vec3 a=abs(Nw);float u=a.x>a.z?vWP.z:vWP.x;float fx=fwidth(u);float sx=abs(fract(u/.62)-.5)*.62;float sm=smoothstep(.05+fx,.01,sx);float lod=smoothstep(.4,.1,fx);float pat=vn(vec2(u*.9,vWP.y*.25+vWP.x*.02));gAlb=mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat)*(.8+.3*vn(vWP.xz*.2));gAlb*=1.-.35*sm*lod;gR=.62;`});
export const cuD=plain('#3f5a4f',.7,.2,'hamcud'),joint=plain('#6a6254',.95,0,'hamjt'),sash=plain('#d6d0c0',.7,0,'hamsash');
const ccw=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s<0?r.slice().reverse():r};
// a string course or cornice round an outline: h high with its underside at y, standing e out from the wall. skip = edge indices left bare
export const course=(r,y,h,e,m=lime,skip=[])=>{r=ccw(r);r.forEach((a,i)=>{if(skip.includes(i))return;const b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len,t=e+.3;box(len+2*e,h,t,m,(a[0]+b[0])/2+nx*(e-t/2),y,(a[1]+b[1])/2+nz*(e-t/2),{ry:Math.atan2(-dz,dx)})})};
// one run of wall whose storeys start at ys (default y0): n storeys of fh, then blank. kind 0 brick, 1 McKim brick and limestone, 3/4 limestone
export const run=(a,b,y0,y1,o,ys=y0)=>{const v={0:.2,1:.75,3:.9,4:.9}[o.kind];fwall(a,b,y0,y1,{...o,L:ys-v,H:(o.n||0)*o.fh+v+.55})};
export const ring=(r,y0,y1,o,ys=y0,skip=[])=>{r=ccw(r);r.forEach((a,i)=>{if(!skip.includes(i))run(a,r[(i+1)%r.length],y0,y1,o,ys)})};
// free triangles and quads [[x,y,z],...] as one piece, every face turned to look upward (roofs)
export const mesh=(F,m)=>{const P=[],N=[];const tri=(a,b,c)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);if(n[1]<0){[b,c]=[c,b];n=n.map(v=>-v)}P.push(...a,...b,...c);N.push(...n,...n,...n)};for(const f of F){tri(f[0],f[1],f[2]);if(f[3])tri(f[0],f[2],f[3])}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return add(g,m,0,0,0)};
// hipped copper roof over a rectangle of wall, eaves at y, ridge rise higher, overhanging by o.ov. o.g0/o.g1: no hip at the low/high end of the ridge (it runs into a neighbour)
export const hip=(x0,x1,z0,z1,y,rise,o={})=>{const ov=o.ov??.9;x0-=ov;x1+=ov;z0-=ov;z1+=ov;const W=x1-x0,D=z1-z0,F=[],A=[x0,y,z0],B=[x1,y,z0],C=[x1,y,z1],E=[x0,y,z1];
 if(W>=D){const zc=(z0+z1)/2,R0=[x0+(o.g0?0:D/2),y+rise,zc],R1=[x1-(o.g1?0:D/2),y+rise,zc];F.push([A,B,R1,R0],[C,E,R0,R1]);if(!o.g0)F.push([E,A,R0]);if(!o.g1)F.push([B,C,R1])}
 else{const xc=(x0+x1)/2,R0=[xc,y+rise,z0+(o.g0?0:W/2)],R1=[xc,y+rise,z1-(o.g1?0:W/2)];F.push([E,A,R0,R1],[B,C,R1,R0]);if(!o.g0)F.push([A,B,R0]);if(!o.g1)F.push([C,E,R1])}
 mesh(F,cu);return rise/(Math.min(W,D)/2)};
// things made many times over are collected here and drawn in one go by flush() at the end of each part
let DM=[],AX=[],LN=[];
// a copper dormer whose front stands at (x,y,z) on the roof slope, looking along (nx,nz); s widens it
export const dormer=(x,y,z,nx,nz,s=1)=>DM.push([x,y,z,Math.atan2(nx,nz),s,1,1]);
// n dormers along a slope: from (xa,za) to (xb,zb) on the wall line, set d back from it; pitch as hip() returns
export const dormers=(xa,za,xb,zb,n,y,pitch,d=.5,s=1)=>{const dx=xb-xa,dz=zb-za,len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;for(let i=0;i<n;i++){const t=(i+.5)/n;dormer(xa+dx*t-nx*d,y+(d+.9)*pitch,za+dz*t-nz*d,nx,nz,s)}};
// copper cresting (antefixae) standing on the cornice all round an outline
export const crest=(r,y,e=.9,skip=[])=>{r=ccw(r);r.forEach((a,i)=>{if(skip.includes(i))return;const b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len,n=Math.max(1,Math.round((len+2*e)/1.05));for(let k=0;k<=n;k++){const t=-e+(len+2*e)*k/n;AX.push([a[0]+dx/len*t+nx*e,y,a[1]+dz/len*t+nz*e,Math.atan2(nx,nz)])}})};
// the eaves of a hall: stepped limestone cornice, copper gutter and cresting, top at E
export const eaves=(r,E,skip=[])=>{course(r,E-1.3,.4,.16,lime,skip);course(r,E-.9,.32,.42,lime,skip);course(r,E-.58,.38,.8,lime,skip);course(r,E-.2,.2,.95,copper,skip);far(260,()=>crest(r,E,.92,skip))};
// a wrought-iron wall lantern with a crown of spikes, hung at (x,y,z) on a wall that looks along ry
export const lantern=(x,y,z,ry)=>LN.push([x,y,z,ry]);
export function flush(){
 if(DM.length){const T=(g,x,y,z)=>g.translate(x,y,z);inst(T(new THREE.BoxGeometry(1.5,1.55,2.6),0,.78,-1.3),copper,DM);inst(T(new THREE.BoxGeometry(1.0,1.0,.06),0,.82,.02),glass,DM);inst(T(new THREE.BoxGeometry(.06,1.0,.08),0,.82,.03),copper,DM);inst(T(new THREE.CylinderGeometry(0,1.25,.75,4,1).rotateY(PI/4).scale(1,1,1.7),0,1.92,-1.15),copper,DM)}
 if(AX.length)far(260,()=>{inst(new THREE.ConeGeometry(.2,.42,4).scale(1,1,.35).translate(0,.2,0),copper,AX)});
 if(LN.length)far(200,()=>{const T=(g,y=0)=>g.translate(0,y,.44);inst(T(new THREE.CylinderGeometry(.17,.11,.5,6)),globe,LN);inst(T(new THREE.ConeGeometry(.25,.2,6),.35),iron,LN);inst(T(new THREE.ConeGeometry(.1,.26,6).rotateX(PI),-.38),iron,LN);inst(T(new THREE.CylinderGeometry(.19,.19,.035,6),.25),iron,LN);inst(T(new THREE.CylinderGeometry(.125,.125,.035,6),-.25),iron,LN);
  const sp=[];for(let i=0;i<6;i++){const g=new THREE.ConeGeometry(.018,.34,4);g.translate(0,.17,0);g.rotateZ(-.5);g.translate(.19,.4,0);g.rotateY(i*PI/3);sp.push(g)}for(const g of sp)inst(T(g),iron,LN);
  inst(new THREE.BoxGeometry(.04,.04,.46).translate(0,.52,.23),iron,LN);inst(new THREE.BoxGeometry(.03,.2,.03).translate(0,.44,.44),iron,LN);inst(new THREE.BoxGeometry(.03,.34,.03).translate(0,.36,.03),iron,LN)});
 DM=[];AX=[];LN=[]}
