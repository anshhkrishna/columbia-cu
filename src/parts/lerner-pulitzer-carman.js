// Carman Hall (Harrison & Abramovitz, 1959): a plain brick slab on 114th Street, thirteen floors of wide aluminium windows set in
// strips between pale fins, a taller blind stair-and-lift block at the campus end, a low wing on Broadway and a glazed lobby.
import {THREE,add,box,cyl,bar,inst,far,range,froof,lines,rail,addSolid,solid,concrete,dkb,alu,iron,step} from '../kit.js';
import {PI,ltr,wg,brkC as brk,cream,steel,bdark,shade,plainPale as pale,face,wall,pane,jt,joinG,flush} from './lerner-pulitzer-kit.js';
export const drop=[/^Carman Hall/];
export const places=[['Carman Hall',-52,152,16,'First-year residence hall, 1959: thirteen floors of doubles in suites.']];
const G=-2.3,ROOF=[.42,.41,.39];
const bx=(w,h,d,x,y,z=0)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
export default function build(){
 const X0=-108.12,XM=-92.3,XE=-49.9,X1=-44.5,ZN=144.3,ZE=146.3,ZT=157.8,ZS=161.7,T=39,TT=45.7,FH=2.72,Y0=4.1,NF=13;
 // window unit 2.2 wide, 1.45 high: a fixed light and two casements in pale aluminium
 const UNIT=joinG([bx(2.2,.07,.1,0,.035),bx(2.2,.07,.1,0,1.415),bx(.07,1.45,.1,-1.065,.725),bx(.07,1.45,.1,1.065,.725),bx(.05,1.45,.08,-.52,.725),bx(.05,1.45,.08,.52,.725)]),U=[],P=[];let s=5;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 // a long front: strips of windows and brick spandrels, pale fins at each side of a strip
 const front=(f,W,bays,yb)=>{const H=[];for(const u of bays)for(let k=0;k<NF;k++){const y=Y0+k*FH;H.push({u,y,w:2.2,h:1.45});U.push([...f.p(u,y,-.1),f.ry]);pane(f,u,y,2.2,1.45,.15);const r=rnd();if(r<.62){const a=r<.3?1:.5;P.push([...f.p(u+(r<.3?0:r<.46?-.79:.79),y+(r<.2?0:.1),-.13),f.ry,r<.3?2.05:.5,r<.2?1.38:1.3,a])}}
  wall(f,0,W,yb,T,H,brk,.25);for(const u of bays)for(const q of[-1.24,1.24])f.b(.15,T-3.3,.14,pale,u+q,3.3,.05);for(const u of bays)far(260,()=>{for(let k=0;k<NF;k++)f.b(2.3,.06,.12,pale,u,Y0+k*FH-.06,.02)})};
 const bays=[...range(0,7,8).map(i=>6.1+i*2.9),...range(0,3,4).map(i=>32+i*2.9)],WL=XE-XM;
 front(face(XE,ZN,PI),WL,bays,-9);front(face(XM,ZS,0),X1-XM,[...range(0,11,12).map(i=>2.2+i*2.9),40.2,43.6],-10);
 // west gable, east end below the tall block
 const W=face(XM,ZN,-PI/2);wall(W,0,ZS-ZN,14,T,[],brk,.25);
 const E=face(X1,ZS,PI/2),EH=[];for(const u of[7.4,12.2])for(let k=0;k<NF+2;k++)EH.push({u,y:Y0+k*FH,w:.95,h:1.35});
 wall(E,3.9,ZS-ZE,-9,TT,EH,brk,.25);wall(E,0,3.9,-9,T,[],brk,.25);for(const h of EH){pane(E,h.u,h.y,h.w,h.h,.16);E.b(1.25,FH-1.35,.1,pale,h.u,h.y+1.35,.0);far(220,()=>{E.b(.05,1.35,.08,alu,h.u,h.y,-.12);E.b(1,.05,.08,alu,h.u,h.y+.9,-.12)})}for(const u of[7.4,12.2]){E.b(1.25,Y0-2.4,.1,pale,u,2.4,0);for(const q of[-.55,.55])E.b(.15,TT-2.6,.14,pale,u+q,2.4,.03)}
 // north side of the end block, and the blind upper works above the slab roof
 const N=face(X1,ZE,PI);wall(N,0,X1-XE,-9,TT,[],brk,.25);box(.25,T+9,ZE-ZN,brk,XE-.125,-9,(ZN+ZE)/2);
 const up=(a,b,c,d,h)=>{box(b-a,h-T+.4,d-c,brk,(a+b)/2,T-.4,(c+d)/2);box(b-a+.9,.22,d-c+.9,pale,(a+b)/2,h,(c+d)/2);froof([[a,c],[b,c],[b,d],[a,d]],h+.24,{color:ROOF});far(300,()=>{for(const[p,q,r,t]of[[a,c,b,c],[b,c,b,d],[b,d,a,d],[a,d,a,c]])rail(p,q,r,t,h+.22,{open:1,m:steel})})};
 up(-61,X1-.3,ZE-.02,ZT,TT);box(.6,.22,ZT-ZE+.9,pale,X1+.15,TT,(ZE+ZT)/2);up(-72,-61,150.6,156,42.9);up(-90.6,-82.7,145.3,155.6,44.2);
 // thin projecting roof slab and its rail
 box(WL+1.1,.24,ZS-ZN+1.2,pale,(XM+XE)/2,T,(ZN+ZS)/2);box(X1-XE+.6,.24,ZS-ZT+.6,pale,(X1+XE)/2+.3,T,(ZS+ZT)/2+.3);froof([[XM-.4,ZN-.4],[XE,ZN-.4],[XE,ZT],[X1,ZT],[X1,ZS+.4],[XM-.4,ZS+.4]],T+.26,{color:ROOF});
 far(320,()=>{rail(XM,ZN-.2,XE,ZN-.2,T+.24,{open:1,m:steel});rail(XM,ZN-.2,XM,ZS+.2,T+.24,{open:1,m:steel});rail(XM,ZS+.2,X1,ZS+.2,T+.24,{open:1,m:steel})});
 // roof clutter: tank house vents, aerials, plant
 far(500,()=>{for(const[x,z,w,d,h]of[[-78,148.5,3,2,1.6],[-74.5,152,2,2,1.2],[-79.5,154,1.6,3,1.4],[-67,147,2.2,1.4,1.3]])box(w,h,d,alu,x,T+.25,z);for(const x of[-59,-52])cyl(.04,.05,5,iron,x,TT+.2,152,6);cyl(1.1,1.1,1.3,bdark,-49,TT+.2,150,14)});
 // the low Broadway wing: brick with a run of shop-height glass on the pavement, and Carman's one-storey link
 {const f=face(X0,ZN,-PI/2),D=163.6-ZN,H=[];for(let i=0;i<5;i++)H.push({u:2.2+i*3.7,y:-3.6,w:3,h:2.7});for(let k=0;k<4;k++)for(let i=0;i<6;i++)H.push({u:1.9+i*3.1,y:.9+k*3.4,w:1.6,h:1.6});
  wall(f,0,D,-11,15.1,H,brk,.3);for(const h of H){pane(f,h.u,h.y,h.w,h.h,h.y<-2.3?.07:.2);far(180,()=>{const n=h.w>2?3:2;for(let i=0;i<=n;i++)f.b(.07,h.h,.09,alu,h.u-h.w/2+h.w*i/n,h.y,h.y<-2.3?-.02:-.15);f.b(h.w,.07,.09,alu,h.u,h.y+h.h-.07,-.15);f.b(h.w,.07,.09,alu,h.u,h.y,-.15)})}
  const g=face(X0,163.6,0),K=[];for(let k=0;k<4;k++)for(let i=0;i<5;i++)K.push({u:1.9+i*2.9,y:.9+k*3.4,w:1.6,h:1.6});wall(g,0,XM-X0+2.3,-11,15.1,K,brk,.3);for(const h of K){pane(g,h.u,h.y,h.w,h.h,.2);far(180,()=>{for(const q of[-.77,0,.77])g.b(.06,h.h,.09,alu,h.u+q,h.y,-.15)})}
  box(XM-X0,24,.25,brk,(X0+XM)/2,-9,ZN+.125);box(.25,24,2,brk,-90.1,-9,162.6);box(XM-X0+2.6,.22,D+.5,pale,(X0+XM)/2+1.1,15.1,(ZN+163.6)/2);froof([[X0,ZN],[-90,ZN],[-90,163.6],[X0,163.6]],15.34,{color:ROOF})}
 inst(UNIT,alu,U);inst(new THREE.PlaneGeometry(1,1).translate(0,.5,0),shade,P).castShadow=false;
 addSolid([[XM,ZN],[XE,ZN],[XE,ZE],[X1,ZE],[X1,ZS],[XM,ZS]],-11,40);addSolid([[X0,ZN],[-90,ZN],[-90,163.6],[X0,163.6]],-11,15);
 // ---- the glazed entrance lobby at the campus end
 {const x0=-44.4,x1=-41.3,z0=148.2,z1=156.2,h=3.5,zc=(z0+z1)/2,xc=(x0+x1)/2;
  box(x1-x0+.5,.28,z1-z0+.8,concrete,xc+.25,G+h,zc);box(.14,.62,z1-z0+.8,dkb,x1+.5,G+h-.34,zc);box(.08,h,z1-z0,wg,x1,G,zc);box(x1-x0,h,.08,wg,xc,G,z0);box(x1-x0,h,.08,wg,xc,G,z1);
  far(150,()=>{for(const z of range(z0,z1,9))box(.12,h,.07,alu,x1+.03,G,z);for(const y of[G+.02,G+2.3])box(.12,.07,z1-z0,alu,x1+.03,y,zc);for(const z of[z0-.03,z1+.03]){for(const x of range(x0,x1,4))box(.07,h,.12,alu,x,G,z);box(x1-x0,.07,.12,alu,xc,G+2.3,z)}});
  far(90,()=>{for(const z of[zc-.5,zc+.5]){box(.1,.09,.96,alu,x1+.05,G+.9,z);for(const q of[-.44,.44])box(.1,2.3,.08,alu,x1+.05,G,z+q)}for(const q of[-.1,.1])box(.05,.55,.03,steel,x1+.13,G+.8,zc+q)});
  ltr(['CARMAN HALL'],2.8,.3,x1+.58,G+h-.03,zc,Math.PI/2,150,{color:'#e8e6df',shade:'#0000'});solid(x0,x1,z0,z1,G-1,G+h)}
 flush();
}
