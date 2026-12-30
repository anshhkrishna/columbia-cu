// The Paterno, 440 Riverside Drive (Schwartz & Gross, 1909-10): the great curved apartment house that closes West 116th Street
// where it meets Claremont Avenue. Tan brick over three storeys of limestone, limestone-quoined pavilions with triple windows,
// and a tall bronze-coloured mansard with a green copper dormer over the middle of the curve. Drawn from photographs of 2005 and 2019.
import {THREE,add,box,cyl,prism,tube,fwall,froof,addSolid,far,copper,glass,dark,lime,inside,groundAt,stone} from '../kit.js';
import {frame,cream,limeD,tin} from './barnard-streets.js';
export const drop=[/^The Paterno/];
export const places=[['The Paterno',-255,-14,15,'440 Riverside Drive, 1910, by Schwartz & Gross for the Paterno brothers. Its front follows the curve of the street, and so did the Colosseum\'s opposite.']];
const R=[[-299.7,-18.9],[-280.4,-18.9],[-280.4,-28.3],[-299.6,-28.3],[-299.4,-37.9],[-294.1,-37.9],[-285,-37.7],[-285,-35.1],[-276.2,-35],[-276.1,-28.3],[-276.1,-18.7],[-266.7,-18.8],[-266.8,-30.2],[-266.1,-30.2],[-265.9,-34.8],[-259.9,-34.8],[-259.9,-38],[-257.1,-38],[-245.8,-37.8]],
 // the curved front, east end to west end
 C=[[-245.8,-37.8],[-247.2,-35.3],[-249.3,-31.3],[-251.6,-27.5],[-254.2,-23.7],[-256.3,-21],[-258.4,-18.5],[-260,-16.8],[-262.7,-14.7],[-265.3,-12.8],[-267.6,-11.6],[-270.6,-10.3],[-273.2,-9.3],[-276.4,-8.7],[-279,-8.4],[-280.6,-8.4],[-289.8,-8.5],[-294.5,-8.6],[-299.8,-8.7]];
const L=-6.2,TOP=33.6,S=13,fh=(TOP-.7-L)/S,tan=[.3,.215,.15],st=[.47,.44,.375];
const sash=stone(3,'#77736a',{k:.5,bump:.2,rough:.65}),bronzeR=stone(3,'#4a3b33',{k:.5,bump:.2,rough:.65});
export default function build(){
 const ring=[...R,...C.slice(1)],len=C.slice(1).map((p,i)=>Math.hypot(p[0]-C[i][0],p[1]-C[i][1])),SL=len.reduce((a,b)=>a+b,0);
 const at=s=>{let i=0;while(i<len.length-1&&s>len[i])s-=len[i++];const t=Math.max(0,s/len[i]);return[C[i][0]+(C[i+1][0]-C[i][0])*t,C[i][1]+(C[i+1][1]-C[i][1])*t]};
 addSolid(ring,-22,TOP);froof(ring,TOP-.9,{color:[.34,.33,.31],seed:7});
 for(const[x,z,w,d,y]of[[-294.9,-13.2,8.6,7.2,38.9],[-276.5,-22.3,2.7,7.5,37.4],[-264.8,-29.4,5.4,4,36.5]]){const q=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];for(let i=0;i<4;i++){const f=frame(q[i],q[(i+1)%4],q);fwall(f.b,f.a,TOP-1,y,{kind:0,alt:1,color:tan,seed:3,fh:9,bay:9});fwall(f.a,f.b,TOP-1,y,{kind:0,alt:1,color:tan,seed:3,fh:9,bay:9})}froof(q,y,{seed:3})}
 const wb=(f,w,h,d,m,u,y,o=0,q)=>box(w,h,d,m,...f.p(u,y,o+d/2),{ry:f.ry,...q});
 // which way round fwall wants its ends: its normal is (dz,-dx)
 const W=(f,y0,y1,o)=>{const dx=f.b[0]-f.a[0],dz=f.b[1]-f.a[1],out=dz*f.n[0]-dx*f.n[1]>0;fwall(out?f.a:f.b,out?f.b:f.a,y0,y1,{H:60,seed:7,fh,...o})};
 // plain court and rear walls
 for(let i=0;i<R.length-1;i++){const f=frame(R[i],R[i+1],ring);W(f,-22,TOP,{L:L-.05,kind:0,alt:1,color:[.33,.25,.18],bay:3})}
 // ---- a stretch of street front. v = window bay (one window to a chord), bay = a pavilion with triple windows instead
 const yk=k=>L+k*fh,front=(f,o={})=>{const n=f.len,c=n/2,gm=Math.min(groundAt(...[0,2].map(i=>f.p(c,0,1)[i])).h,groundAt(...[0,2].map(i=>f.p(0,0,1)[i])).h),low=gm<L-2.6?fh:0,v=o.pav?99:(o.bay||n-.02);
  W(f,-22,yk(3),{L:L-.75-low,kind:4,color:st,bay:v});W(f,yk(3),yk(4),{L:L-.75,kind:4,color:st,bay:v});
  W(f,yk(4),yk(10),{L:L-.05,kind:0,alt:1,color:tan,bay:v});W(f,yk(10),yk(11),{L:L-.75,kind:4,color:st,bay:v});W(f,yk(11),TOP,{L:L-.05,kind:0,alt:1,color:tan,bay:v});
  // belts and cornices
  const b=(h,d,y,m=cream)=>wb(f,n+(o.pav?.1:d*.05),h,d,m,c,y);
  b(.34,.34,yk(3)-.1);b(.16,.46,yk(3)+.24);b(.26,.3,yk(4)-.1);b(.14,.4,yk(4)+.16);b(.55,.12,yk(10)-.3);b(.12,.2,yk(10)+.25);b(.3,.4,yk(11)-.3);b(.18,.62,yk(11));b(.5,.12,TOP-1.5);b(.32,.5,TOP-1);b(.2,.85,TOP-.68);b(.48,.3,TOP-.48);
  if(!o.pav)far(260,()=>{const w=o.bay||n,m=Math.round(n/w);for(let i=0;i<m;i++){const u=(i+.5)*w; // top two storeys: windows set in tall stone panels with a carved spandrel between
    for(const s of[-1,1])wb(f,.34,fh*2-1.1,.1,cream,u+s*(w*.21+.42),yk(11)+.2);wb(f,w*.42+.6,.95,.08,cream,u,yk(12)-.42);wb(f,w*.42+.2,.5,.05,limeD,u,yk(12)-.2,.08)}
    for(let y=yk(3)-2*.62;y>gm;y-=.62)wb(f,n,.04,.02,sash,c,y)})};
 // triple window: three sashes between stone mullions
 const tri=(f,u,y,h,arch)=>{wb(f,3.5,h+.36,.1,cream,u,y-.18);for(const q of[-1.1,0,1.1]){wb(f,.86,h,.03,glass,u+q,y,.1);if(arch)add(new THREE.CircleGeometry(.43,14,0,Math.PI),glass,...f.p(u+q,y+h,.125),{ry:f.ro});far(130,()=>{wb(f,.86,.07,.03,sash,u+q,y+h*.5,.12);wb(f,.86,.06,.03,sash,u+q,y,.12);wb(f,.86,.06,.03,sash,u+q,y+h-.06,.12);for(const s of[-1,1])wb(f,.06,h,.03,sash,u+q+s*.4,y,.12)})}wb(f,3.7,.14,.26,cream,u,y-.26)};
 const pavilion=(f,o={})=>{front(f,{pav:1});const n=f.len,c=n/2;
  for(const e of[0,1]){const a=f.p(e*n,0,0),b=f.p(e*n,0,-1),A=[a[0],a[2]],B=[b[0],b[2]];for(const q of[[A,B],[B,A]])fwall(...q,-22,TOP,{L,H:60,seed:7,fh,kind:4,color:st,bay:99})} // the returns, where it stands forward
  for(let k=o.door?2:1;k<13;k++){tri(f,c,yk(k)+.85,k===12?1.35:1.75,k===12);if(k>4&&k<10||k===12)wb(f,3.3,.62,.1,cream,c,yk(k)-.12)}
  for(const s of[-1,1]){const u=c+s*(1.95+.3);wb(f,.5,yk(10)-yk(4)-.4,.14,cream,u,yk(4)+.3);wb(f,.62,fh*2-1.6,.2,cream,c+s*(n/2-.7),yk(11)+.3);wb(f,.8,.3,.28,cream,c+s*(n/2-.7),TOP-1.75);
   far(320,()=>{for(let y=yk(4)+.35,i=0;y<yk(10)-.7;y+=.62,i++)wb(f,i%2?.95:.55,.5,.12,cream,c+s*(n/2-(i%2?.95:.55)/2),y)})}
  // iron balconies on stone shelves above the base and under the arched windows
  for(const k of[4,11]){const y=yk(k)+.3;wb(f,4,.2,.95,cream,c,y);far(200,()=>{for(const q of[-1.7,-.6,.6,1.7])wb(f,.24,.5,.7,cream,c+q,y-.5);for(const h of[.14,.9])wb(f,3.9,.05,.05,tin,c,y+.2+h,.86);for(let q=-1.9;q<=1.91;q+=.19)wb(f,.025,.8,.025,tin,c+q,y+.3,.87);for(const s of[-1,1])for(let q=0;q<5;q++)wb(f,.025,.8,.025,tin,c+s*1.92,y+.3,.05+q*.17)})}};
 const fr=(s0,s1,o)=>{const a=at(s0),b=at(s1),f=frame(a,b,ring);const P=q=>q.filter((_,i)=>i!==1);const A=P(f.p(-.02,0,o)),B=P(f.p(f.len+.02,0,o));return frame(A,B,ring)};
 const PV=6.3,TW=7.5,w=(SL-2*PV-TW)/2,n=6;
 for(const s0 of[PV,PV+w+TW])for(let i=0;i<n;i++)front(fr(s0+i*w/n,s0+(i+1)*w/n,.12));
 pavilion(fr(0,PV,.34));pavilion(fr(SL-PV,SL,.34));const T=fr(PV+w,PV+w+TW,.5);pavilion(T,{door:1});
 // the short fronts on Riverside Drive
 front(frame([-299.8,-8.7],[-299.7,-18.9],ring),{bay:3.4});front(frame([-299.6,-28.3],[-299.4,-37.9],ring),{bay:3.2});
 // ---- the entrance at the foot of the tower bay: an arched iron-and-glass door in a limestone frame, at pavement level
 {const c=T.len/2,q=T.p(c,0,1),y=Math.max(groundAt(q[0],q[2]).h,groundAt(...[0,2].map(i=>T.p(c-1.3,0,1)[i])).h,groundAt(...[0,2].map(i=>T.p(c+1.3,0,1)[i])).h)-.04,h=3.1;
  wb(T,3.9,h+2.6,.2,cream,c,y-.4);wb(T,2.5,h+.35,.03,dark,c,y-.35,.2);add(new THREE.CircleGeometry(1.25,24,0,Math.PI),dark,...T.p(c,y+h,.22),{ry:T.ro});
  far(220,()=>{for(const s of[-1,1]){wb(T,1.1,h-.9,.03,glass,c+s*.6,y+.7,.24);wb(T,.05,h,.05,tin,c+s*.04,y,.24);wb(T,.05,h,.05,tin,c+s*1.2,y,.24);for(const d of[.35,.62,.89])wb(T,.02,h-.9,.02,tin,c+s*d,y+.7,.28)}add(new THREE.CircleGeometry(1.1,24,0,Math.PI),glass,...T.p(c,y+h,.25),{ry:T.ro});wb(T,2.5,.14,.08,tin,c,y+h-.07,.22);
   add(new THREE.TorusGeometry(1.42,.17,6,24,Math.PI),cream,...T.p(c,y+h,.2),{ry:T.ro});for(const s of[-1,1]){wb(T,.36,h,.16,cream,c+s*1.42,y,.2);wb(T,.46,.2,.24,cream,c+s*1.42,y+h-.1,.2)}wb(T,4.3,.24,.5,cream,c,y+h+2.1);wb(T,.4,.6,.4,cream,c,y+h+1.25)})}
 // ---- the mansard tower over the middle bay: standing-seam metal, a heavy eaves moulding, a flat cap, and a copper dormer looking down 116th
 {const c=T.p(T.len/2,0,-3.4),cx=c[0],cz=c[2],ry=T.ro,p=(x,y,z)=>[cx+x*Math.cos(ry)+z*Math.sin(ry),y,cz-x*Math.sin(ry)+z*Math.cos(ry)],b=(w,h,d,m,x,y,z,o)=>box(w,h,d,m,...p(x,y,z),{ry,...o}),y0=TOP+.1;
  b(8.6,.5,8.6,bronzeR,0,y0,0);b(9.2,.3,9.2,bronzeR,0,y0+.5,0);b(8,.9,8,bronzeR,0,y0+.8,0);b(8.4,.18,8.4,bronzeR,0,y0+1.7,0);
  const yb=y0+1.8,H=9.6,a=3.75,t=2.45;add(new THREE.CylinderGeometry(t*Math.SQRT2,a*Math.SQRT2,H,4,1).rotateY(Math.PI/4).toNonIndexed(),bronzeR,...p(0,yb+H/2,0),{ry}).geometry.computeVertexNormals();
  b(5.3,.3,5.3,bronzeR,0,yb+H,0);b(5.7,.22,5.7,bronzeR,0,yb+H+.3,0);b(5,.3,5,bronzeR,0,yb+H+.52,0);
  far(500,()=>{const tl=Math.atan2(a-t,H),l=Math.hypot(H,a-t);for(let k=0;k<4;k++)for(let i=-4;i<=4;i++){const B=(i/4.5)*a,Tt=(i/4.5)*t,r=ry+k*Math.PI/2,q=(x,y,z)=>[cx+x*Math.cos(r)+z*Math.sin(r),y,cz-x*Math.sin(r)+z*Math.cos(r)];const A=new THREE.Vector3(...q(B,yb,a+.02)),E=new THREE.Vector3(...q(Tt,yb+H,t+.02)),d=E.clone().sub(A),e=add(new THREE.BoxGeometry(.06,d.length(),.1),bronzeR,...A.clone().add(E).multiplyScalar(.5).toArray());e.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())}});
  // dormer: arched window between pilasters under a dark pediment
  const z=4.02;b(2.5,3.3,1.9,copper,0,yb+.5,z-.95);b(3.1,.5,2.1,copper,0,yb,z-.9);for(const s of[-1,1])b(.36,2.9,.2,copper,s*1.12,yb+.5,z+.08);b(3,.3,2.3,copper,0,yb+3.8,z-.95);prism([[-1.4,.12],[1.4,.12],[0,.92]],2.62,copper,...p(0,yb+4.1,z-1),{ry});prism([[-1.65,0],[1.65,0],[0,1]],2.5,bronzeR,...p(0,yb+4.1,z-1),{ry});
  b(.95,1.5,.05,glass,0,yb+.9,z+.02);add(new THREE.CircleGeometry(.475,16,0,Math.PI),glass,...p(0,yb+2.4,z+.045),{ry});add(new THREE.TorusGeometry(.6,.12,6,18,Math.PI),copper,...p(0,yb+2.4,z+.03),{ry})}
}
