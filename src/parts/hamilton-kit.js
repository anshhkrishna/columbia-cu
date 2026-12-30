// Helpers shared by hamilton.js (Hamilton Hall, the quad) and hamilton-dorms.js (Hartley, Wallach, John Jay). Not a part itself: it builds nothing.
import {THREE,add,box,hedge as slabHedge,groundAt,inst,far,fwall,stone,lime,copper,iron,glass,hedgeM,pmat,plain} from '../kit.js';
export const L=-2.3,PI=Math.PI;
// linear tints for the window-shader walls: limestone, the dormitories' dark red brick, Hamilton's browner brick
export const LC=[.44,.40,.32],DB=[.158,.086,.072],HB=[.15,.086,.073];
// standing-seam copper for the sloping roofs (same green as the survey halls' mansards); seams run up the slope
export const cu=pmat('hamcu',{params:{color:'#ffffff',roughness:.62},body:`vec3 a=abs(Nw);float u=a.x>a.z?vWP.z:vWP.x;float fx=fwidth(u);float sx=abs(fract(u/.62)-.5)*.62;float sm=smoothstep(.05+fx,.01,sx);float lod=smoothstep(.4,.1,fx);float pat=vn(vec2(u*.9,vWP.y*.25+vWP.x*.02));gAlb=mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat)*(.8+.3*vn(vWP.xz*.2));gAlb*=1.-.35*sm*lod;gR=.62;`});
export const cuD=plain('#3f5a4f',.7,.2,'hamcud'),joint=plain('#6a6254',.95,0,'hamjt'),sash=plain('#d6d0c0',.7,0,'hamsash');
// Hamilton's browner brick for hand-made panels, the sand-coloured gravel of the plots, purple barberry, and the pale blinds and lit rooms seen behind glass
export const hbrick=stone(0,'#6b4a40',{scale:.42,flood:.05}),gravel=stone(3,'#b3a07c',{k:.6,bump:.5}),brass=plain('#a5843f',.45,.6,'hambrass'),plum=stone(7,'#5e3034',{scale:.9,k:.9,bump:1.2}),
 blind=pmat('hamblind',{params:{color:'#a39d8c',roughness:.35},body:'gAlb*=.75+.35*vn(floor(vWP.xz*.45)+floor(vWP.y*.3));gE=vec3(1.,.74,.44)*uNight*.5*(.35+.65*vn(floor(vWP.xz*.45)+floor(vWP.y*.3)));'});
// window glass: a dim room with a little sky in it by day, about half the rooms lit at night
export const pane=pmat('hampane',{params:{color:'#171d22',roughness:.1},body:`vec2 c=vec2(floor((vWP.x+vWP.z)*.24),floor((vWP.y+2.)/4.));float h=vn(c*3.7+.5);float sky=.4+.6*vn(vec2((vWP.x+vWP.z)*.5,vWP.y*.35)+h*9.);
 gE=vec3(.36,.41,.46)*sky*(.05+.12*h)*(1.-uNight)+mix(vec3(1.,.64,.32),vec3(1.,.82,.58),h)*uNight*step(.42,h)*(.14+.4*h)*(.6+.5*sky);`});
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
let DM=[],AX=[],LN=[],SH=[],SP=[],LV=[];
// a loose garden shrub of radius r at (x,y,z); purple for the barberries
export const shrub=(x,y,z,r,pl)=>(pl?SP:SH).push([x,y,z,x*7+z*3,r,r*(.85+.2*Math.sin(x*5+z)),r]);
const lump=()=>{const g=new THREE.SphereGeometry(1,24,16),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.13*Math.sin(v.x*5+1)*Math.sin(v.y*6)*Math.sin(v.z*5+2)+.07*Math.sin(v.x*13)*Math.sin(v.y*11+1)*Math.sin(v.z*12)+.035*Math.sin(v.x*31+v.y*7)*Math.sin(v.y*29)*Math.sin(v.z*33);v.multiplyScalar(k);p.setXYZ(i,v.x,Math.max(-.62,v.y)+.6,v.z)}g.computeVertexNormals();return g};
// a copper dormer whose front stands at (x,y,z) on the roof slope, looking along (nx,nz); s widens it
export const dormer=(x,y,z,nx,nz,s=1)=>DM.push([x,y,z,Math.atan2(nx,nz),s,1,1]);
// n dormers along a slope: from (xa,za) to (xb,zb) on the wall line, set d back from it; pitch as hip() returns
export const dormers=(xa,za,xb,zb,n,y,pitch,d=.5,s=1)=>{const dx=xb-xa,dz=zb-za,len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;for(let i=0;i<n;i++){const t=(i+.5)/n;dormer(xa+dx*t-nx*d,y+(d+.9)*pitch,za+dz*t-nz*d,nx,nz,s)}};
// copper cresting (antefixae) standing on the cornice all round an outline
export const crest=(r,y,e=.9,skip=[])=>{r=ccw(r);r.forEach((a,i)=>{if(skip.includes(i))return;const b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len,n=Math.max(1,Math.round((len+2*e)/1.05));for(let k=0;k<=n;k++){const t=-e+(len+2*e)*k/n;AX.push([a[0]+dx/len*t+nx*e,y,a[1]+dz/len*t+nz*e,Math.atan2(nx,nz)])}})};
// the eaves of a hall: stepped limestone cornice, copper gutter and cresting, top at E
export const eaves=(r,E,skip=[])=>{course(r,E-1.3,.4,.16,lime,skip);course(r,E-.9,.32,.42,lime,skip);course(r,E-.58,.38,.8,lime,skip);course(r,E-.2,.2,.95,copper,skip);far(260,()=>crest(r,E,.92,skip))};
// a clipped hedge: the kit's block, with loose leaf sprays breaking its edges and faces
const leaf=stone(7,'#66763a',{scale:1.3,k:.9,bump:1.2});leaf.side=THREE.DoubleSide;let hs=5;const hr=()=>(hs=(hs*16807)%2147483647)/2147483647;
export const leafy=(cx,cz,len,w,h,ry=0,y=L)=>{const c=Math.cos(ry),s=Math.sin(ry),n=Math.round(len*44);for(let i=0;i<n;i++){const u=(hr()-.5)*len,q=hr();let v,Y;if(q<.45){v=(hr()-.5)*w;Y=h}else if(q<.75){v=(q<.6?-1:1)*w/2;Y=h-hr()*.1}else{v=(q<.875?-1:1)*w/2;Y=hr()*h}LV.push([cx+u*c+v*s,y+Y,cz-u*s+v*c,hr()*6.28,.7+hr()*.7,.7+hr()*.8,1])}};
export const hedge=(x0,z0,x1,z1,h=.8,y)=>{slabHedge(x0,z0,x1,z1,h,y);const W=x1-x0,D=z1-z0;leafy((x0+x1)/2,(z0+z1)/2,Math.max(W,D),Math.min(W,D),h,W>D?0:PI/2,y??groundAt((x0+x1)/2,(z0+z1)/2).h)};
// a wrought-iron wall lantern with a crown of spikes, hung at (x,y,z) on a wall that looks along ry
export const lantern=(x,y,z,ry)=>LN.push([x,y,z,ry,1.3,1.45,1.3]);
export function flush(){
 if(DM.length){const T=(g,x,y,z)=>g.translate(x,y,z);inst(T(new THREE.BoxGeometry(1.3,1.25,2.4),0,.62,-1.2),copper,DM);inst(T(new THREE.BoxGeometry(.95,.8,.05),0,.68,.015),blind,DM);inst(T(new THREE.BoxGeometry(.95,.05,.07),0,.68,.02),sash,DM);inst(T(new THREE.BoxGeometry(1.65,.08,2.7),0,1.27,-1.15),copper,DM);inst(T(new THREE.CylinderGeometry(0,1.1,.3,4,1).rotateY(PI/4).scale(1,1,1.65),0,1.45,-1.1),copper,DM)}
 if(AX.length)far(260,()=>{inst(new THREE.ConeGeometry(.2,.42,4).scale(1,1,.35).translate(0,.2,0),copper,AX)});
 if(LN.length)far(200,()=>{const T=(g,y=0)=>g.translate(0,y,.44);inst(T(new THREE.CylinderGeometry(.155,.1,.5,6)),glass,LN);for(let i=0;i<6;i++)inst(T(new THREE.BoxGeometry(.022,.5,.022).translate(0,0,.142).rotateX(.11).rotateY(i*PI/3)),iron,LN);inst(T(new THREE.ConeGeometry(.25,.2,6),.35),iron,LN);inst(T(new THREE.ConeGeometry(.1,.26,6).rotateX(PI),-.38),iron,LN);inst(T(new THREE.CylinderGeometry(.19,.19,.035,6),.25),iron,LN);inst(T(new THREE.CylinderGeometry(.125,.125,.035,6),-.25),iron,LN);
  const sp=[];for(let i=0;i<6;i++){const g=new THREE.ConeGeometry(.014,.3,4);g.translate(0,.15,0);g.rotateZ(-.22);g.translate(.19,.26,0);g.rotateY(i*PI/3);sp.push(g)}for(const g of sp)inst(T(g),iron,LN);
  inst(new THREE.BoxGeometry(.04,.04,.46).translate(0,.52,.23),iron,LN);inst(new THREE.BoxGeometry(.03,.2,.03).translate(0,.44,.44),iron,LN);inst(new THREE.BoxGeometry(.03,.34,.03).translate(0,.36,.03),iron,LN)});
 if(SH.length)inst(lump(),hedgeM,SH);if(SP.length)inst(lump(),plum,SP);
 if(LV.length)far(45,()=>inst(new THREE.CircleGeometry(.05,5).scale(.8,1.35,1).rotateX(-.9),leaf,LV));
 DM=[];AX=[];LN=[];SH=[];SP=[];LV=[]}
