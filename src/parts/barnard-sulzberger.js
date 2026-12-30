// Sulzberger Hall and its tower (James Stewart Polshek, 1988; first called Centennial Hall), Helen Reid Hall (1961)
// and the Quad gate on Broadway. Massing from the survey roof faces; fronts from photographs taken from Pulitzer Hall,
// from Barnard Hall's steps and from the courtyard. Walls here are real boxes with real holes, so windows sit in reveals.
import {THREE,add,box,cyl,sphere,lathe,tube,bar,solid,inst,decal,rail,far,froof,lime,copper,bronze,iron,dark,globe,alu,concrete,hedgeM,stone,plain,pmat,addSolid,terrain} from '../kit.js';

// ---- the numbers everything hangs on
const FH=2.95,F=n=>.7+FH*(n-1);                    // floor levels: both halls share them (8 floors to the wing roof at 24.3)
const TH=.34;                                       // wall thickness
const XE=-154,XW=-165.3,ZR=-37.8,ZG=-41,ZN=-61.5;   // Broadway wing: east wall, court wall, Reid junction, gate bay, north end
const BW=(ZG-ZN)/7;                                 // its seven window bays
const PZ0=-40.85,PZ1=-38.55,PH=3.1;                 // the gate passage: north side, south side, ceiling
const ZT=-69.9;                                     // tower north face
const XL=-190.2,ZLN=-68.3,ZLS=-57.4,QX0=-180.6,QX1=-178; // low west wing: west end, north wall, court wall; its passage
const RX=-153.9,RS=-8.7,RW=-165.2,LX=-168.7,LN=-22.1;   // Reid: Broadway wall, 116th wall, court wall, link to Brooks
const REID=[[LX,LN],[RW,LN],[RW,ZR],[RX,ZR],[RX,RS],[LX,RS]];

// the survey blocks rebuilt here. The point is inside the part of "Brooks Hall" that is really Reid (barnard-brooks-hewitt looks for it).
export const drop=[/^Sulzberger/,[-160,-24]];
export const slabs=[
 {x0:XW,x1:-158.9,z0:PZ0,z1:PZ1,y0:.7},                                  // gate passage, court level
 {x0:-158.9,x1:-155.7,z0:PZ0,z1:PZ1,y0:.7,y1:-.82,ax:'x',steps:11},      // its steps down to Broadway
 {x0:-167.5,x1:XW,z0:-49.5,z1:-36.6,y0:.7},                              // terrace along the court side of the wing
 {x0:-168.4,x1:-167.5,z0:-49.5,z1:-36.6,y0:.3,y1:.7,ax:'x',steps:3},
 {x0:QX0,x1:QX1,z0:-63,z1:ZLS,y0:.3},                                    // passage under the low wing to Barnard Hall
 {x0:QX0,x1:QX1,z0:-67.4,z1:-63,y0:-.95,y1:.3,ax:'z',steps:9},
];
export function paint(g,{R,Br,Gn}){
 R(Gn,-168.45,-49.5,XW,-36.6);R(Br,-167.35,-49.3,XW-.15,-36.8);
 R(Gn,XW,PZ0,XE-.25,PZ1);R(Gn,QX0,ZLN,QX1,ZLS);
}
export const places=[
 ['Sulzberger Hall',-167,-58,19,'Barnard\'s brick tower over an eight-storey base, by James Stewart Polshek, 1988. First called Centennial Hall; renamed in 1991 for Iphigene Ochs Sulzberger, class of 1914.'],
 ['Reid Hall',-160,-23,15,'Helen Reid Hall, 1961. Eight floors of brick on a limestone base with a copper-clad top storey, at the corner of Broadway and 116th Street.'],
 ['Quad gate',-156,-39.7,6,'The iron gate from Broadway into the Barnard Quad, in the bay where Sulzberger meets Reid.'],
];
export const stops=[['Sulzberger Tower',-136,-34,.9]];

// ---- materials
const bS=stone(0,'#836451',{scale:.42,k:.66}),bR=stone(0,'#66483d',{scale:.42,k:.7}),bD=stone(0,'#5a4a43',{scale:.42}),bL=stone(0,'#5a3329',{scale:.42}),
 cast=stone(1,'#c4baa4',{k:.45,bump:.3,flood:.05}),baseW=stone(1,'#cdc7b8',{k:.4,bump:.3,flood:.05}),
 mint=stone(3,'#8fb5a3',{k:.5,bump:.2,rough:.62}),lead=stone(3,'#5c6b68',{k:.5,bump:.2,rough:.5,metal:.3}),pink=stone(3,'#c9a595',{k:.5,bump:.3}),
 frm=plain('#22272a',.5,.5,'szf'),frmA=plain('#8d9192',.45,.6,'sza'),white=plain('#e4e2da',.6,0,'szw'),red=plain('#a3221c',.5,.2,'szr'),
 // one pane material for every window: each pane's instance colour carries three random numbers (blind, lamp colour, room)
 pane=pmat('szpane',{params:{color:'#ffffff',roughness:.08},vDecl:'varying vec2 vQ;',vMain:'vQ=uv;',decl:'varying vec2 vQ;',
  body:`float r1=gAlb.r,r2=gAlb.g,r3=gAlb.b;float bl=step(.45,r1)*step(1.-(.2+.65*r2),vQ.y);vec3 room=mix(vec3(.028,.034,.04),vec3(.085,.08,.07),r3);
  gAlb=mix(room,vec3(.56,.54,.48)*(.9+.1*sin(vQ.y*150.)),bl);gR=mix(.07,.8,bl);float lit=step(.48,fract(r1*7.31+r3*3.7));
  gE=mix(vec3(1.,.66,.32),vec3(1.,.86,.66),r2)*lit*uNight*(.3+.75*bl+.35*r3);`});

export default function build(){
 let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 // ---- helpers. A wall is named by its plane: ax 'x' lies in x=c and runs along z, ax 'z' lies in z=c and runs along x. out is +1 or -1: the way it faces.
 const R4=(ax,out)=>ax==='z'?(out>0?0:Math.PI):(out>0?Math.PI/2:-Math.PI/2),P3=(ax,c,s,y)=>ax==='x'?[c,y,s]:[s,y,c];
 // wall with holes. ops: [[s0,s1,y0,y1],...]
 const W=(ax,c,s0,s1,out,y0,y1,m,ops=[])=>{if(s0>s1)[s0,s1]=[s1,s0];const ys=[...new Set([y0,y1,...ops.flatMap(o=>[o[2],o[3]])].filter(v=>v>=y0&&v<=y1))].sort((a,b)=>a-b);
  for(let i=0;i<ys.length-1;i++){const ya=ys[i],yb=ys[i+1];if(yb-ya<.005)continue;const act=ops.filter(o=>o[2]<=ya+1e-4&&o[3]>=yb-1e-4&&o[1]>s0&&o[0]<s1).sort((p,q)=>p[0]-q[0]);let s=s0;
   const seg=(a,b)=>{if(b-a<.005)return;const l=b-a,mid=(a+b)/2,pc=c-out*TH/2;ax==='x'?box(TH,yb-ya,l,m,pc,ya,mid):box(l,yb-ya,TH,m,mid,ya,pc)};
   for(const o of act){seg(s,Math.min(o[0],s1));s=Math.max(s,o[1])}seg(s,s1)}};
 // a course proud of the wall by d; a coping on top of a wall
 const band=(ax,c,s0,s1,out,y,h,d,m=cast,e=0)=>{const l=Math.abs(s1-s0)+2*e,mid=(s0+s1)/2,pc=c+out*d/2;ax==='x'?box(d,h,l,m,pc,y,mid):box(l,h,d,m,mid,y,pc)};
 const cope=(ax,c,s0,s1,out,y,h=.3,m=cast,e=.07)=>{const l=Math.abs(s1-s0)+2*e,mid=(s0+s1)/2,pc=c-out*TH/2,w=TH+2*e;ax==='x'?box(w,h,l,m,pc,y,mid):box(l,h,w,m,mid,y,pc)};
 // glass: every pane is one instance of a unit plane
 const G=[];const gl=(ax,c,out,s,y,w,h,d=.15)=>{const p=P3(ax,c-out*d,s,y);G.push([p[0],p[1],p[2],R4(ax,out),w,h,1])};
 // window types. win() puts one in and returns the hole it needs
 const TY={},type=(k,w,h,o={})=>TY[k]={w,h,nx:1,ny:2,fm:frm,sill:1,d:.15,...o,L:[]};
 const win=(k,ax,c,out,s,y)=>{const t=TY[k];gl(ax,c,out,s,y-.03,t.w+.06,t.h+.06,t.d);const p=P3(ax,c-out*t.d,s,y);t.L.push([p[0],p[1],p[2],R4(ax,out)]);return[s-t.w/2,s+t.w/2,y,y+t.h]};
 const B=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
 const mergeG=L=>{const P=[],N=[];for(const g0 of L){const q=g0.toNonIndexed();P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g};
 const frameG=t=>{const b=.045,dz=.05,w=t.w,h=t.h,L=[B(b,h,dz,-w/2+b/2,h/2,dz/2),B(b,h,dz,w/2-b/2,h/2,dz/2),B(w,b,dz,0,b/2,dz/2),B(w,b,dz,0,h-b/2,dz/2)];for(let i=1;i<t.nx;i++)L.push(B(b,h,dz,-w/2+w*i/t.nx,h/2,dz/2));for(let j=1;j<t.ny;j++)L.push(B(w,b,dz,0,h*j/t.ny,dz/2));
  if(t.guard)for(let j=0;j<3;j++)L.push(B(w,.02,.02,0,.13+j*.15,t.d-.04));return mergeG(L)};
 const sillG=t=>new THREE.BoxGeometry(t.w+.22,.11,t.d+.07).translate(0,-.045,(t.d+.07)/2);
 const grilleG=t=>{const L=[],w=t.w,h=t.h,z=t.d+.07,n=Math.round(w/.15);for(let i=0;i<=n;i++)L.push(B(.022,h+.24,.022,-w/2+w*i/n,h/2,z));for(const y of[-.1,h*.33,h*.66,h+.1])L.push(B(w+.16,.035,.03,0,y,z));for(const sx of[-1,1])for(const y of[-.1,h+.1])L.push(B(.03,.03,.1,sx*(w/2+.05),y,z-.05));return mergeG(L)};
 const balcG=t=>{const L=[],w=t.w+.34,y0=t.balc,z1=t.d+.27;for(const y of[y0+.05,y0+.9])L.push(B(w,.035,.035,0,y,z1),B(.035,.035,.27,-w/2,y,t.d+.135),B(.035,.035,.27,w/2,y,t.d+.135));const n=Math.round(w/.12);for(let i=0;i<=n;i++)L.push(B(.018,.85,.018,-w/2+w*i/n,y0+.475,z1));for(let i=0;i<4;i++)L.push(B(.3,.02,.02,-w/2+w*(i+.5)/4,y0+.475,z1,));L.push(B(w,.03,.3,0,y0,t.d+.12));return mergeG(L)};
 // glazed panel filling a hole: dark metal backing with panes in front. rows: [[y0,y1],...]; nx panes across
 const gp=(ax,c,out,s0,s1,y0,y1,nx,rows,d=.14)=>{const l=s1-s0,mid=(s0+s1)/2,pc=c-out*(d+.05);ax==='x'?box(.1,y1-y0,l,frm,pc,y0,mid):box(l,y1-y0,.1,frm,mid,y0,pc);const w=(l-.09*(nx+1))/nx;for(const[ya,yb]of rows)for(let i=0;i<nx;i++)gl(ax,c,out,s0+.09+w/2+i*(w+.09),ya,w,yb-ya,d-.02)};
 // small things kept for the end so they can be hidden from far away
 const fine=[],DOT=[];
 // the dark brick course at each floor line with white stone squares set in it (n0..n1 are floor numbers; S: where the squares go)
 const marks=(ax,c,out,s0,s1,n0,n1,S)=>{for(let n=n0;n<=n1;n++){fine.push(()=>band(ax,c,s0,s1,out,F(n)-.04,.075,.012,bL));for(const s of S){const p=P3(ax,c+out*.012,s,F(n));DOT.push([p[0],p[1],p[2],R4(ax,out)])}}};
 const mids=a=>a.slice(1).map((v,i)=>(v+a[i])/2);
 // limestone frame round an opening (Reid's first floor)
 const surr=(ax,c,out,[a,b,ya,yb],o={})=>{const j=.2,d=.07;for(const s of[a-j/2,b+j/2])band(ax,c,s-j/2,s+j/2,out,ya,yb-ya,d);band(ax,c,a-j-.08,b+j+.08,out,yb,.24,d+.02);band(ax,c,a-j-.14,b+j+.14,out,yb+.24,.07,d+.07);if(!o.door)band(ax,c,a-j-.06,b+j+.06,out,ya-.14,.14,d+.05)};
 // wall lantern (box of iron and glass, as by the gate)
 const lantern=(ax,c,out,s,y)=>{const q=(d,w,h,m,yy)=>{const p=P3(ax,c+out*d,s,yy);ax==='x'?box(Math.abs(d)*0+w,h,w,m,p[0],p[1],p[2]):box(w,h,w,m,p[0],p[1],p[2])};q(.2,.24,.42,globe,y+.06);q(.2,.3,.05,iron,y);q(.2,.32,.06,iron,y+.48);q(.2,.1,.1,iron,y+.54);const p=P3(ax,c+out*.08,s,y+.42);ax==='x'?box(.2,.04,.04,iron,p[0],p[1],p[2]):box(.04,.04,.2,iron,p[0],p[1],p[2]);
  far(90,()=>{for(const a of[-.14,.14])for(const b of[-.14,.14]){const p2=P3(ax,c+out*(.2+a),s+b,y);cyl(.012,.012,.5,iron,p2[0],p2[1],p2[2],5)}})};

 type('S',1.2,1.6,{nx:2,ny:2});                 // Sulzberger's four-light windows
 type('T',1.05,1.6,{fm:frmA});                  // the tower's sashes
 type('C',1.85,1.6,{nx:2,ny:1});                // wide pairs on the court side and the west shoulder
 type('G',1.65,2.1,{nx:2,ny:2,sill:0,grille:1}); // caged ground-floor windows on Broadway
 type('R',1,1.75,{fm:frmA,guard:1});            // Reid's sashes with their guard rails
 type('RA',1,1.5,{fm:frmA,sill:0});             // in the copper storey
 type('RT',1.15,2.3,{fm:frmA,sill:0,ny:3,balc:-.3}); // tall first-floor windows with iron balconies
 type('RM',1.15,1.7,{fm:frmA,sill:0});
 type('RD',1,2.45,{fm:frmA,sill:0,nx:2,ny:3,balc:.02}); // french doors
 type('RC',1.3,2.35,{fm:frm,sill:0,nx:2,ny:3});  // glazed doors to the court

 // ================= SULZBERGER: the eight-storey wing on Broadway =================
 const topOf=(ax,c,s0,s1,out,o)=>{ // the wings' top: stone course under the eighth floor, darker brick, lead-coated fascia
  band(ax,c,s0,s1,out,F(8)-.35,1.2,.07);band(ax,c,s0,s1,out,F(8)+.72,.14,.14,cast,.07);
  band(ax,c,s0,s1,out,24.05,.85,.1,lead,.1);band(ax,c,s0,s1,out,24.84,.08,.17,mint,.17);fine.push(()=>{const n=Math.round(Math.abs(s1-s0)/.6);for(let i=1;i<n;i++){const p=P3(ax,c+out*.11,Math.min(s0,s1)+Math.abs(s1-s0)*i/n,24.07);box(.025,.78,.025,lead,p[0],p[1],p[2])}})};
 const belt=(ax,c,s0,s1,out)=>{band(ax,c,s0,s1,out,F(3)-.45,.45,.06);band(ax,c,s0,s1,out,F(3)+.76,.13,.05)};
 {const zc=i=>ZG-BW*(i+.5),o=[];
  for(let i=0;i<7;i++){for(let n=2;n<=8;n++)o.push(win('S','x',XE,1,zc(i),F(n)+.9));if(i>0)o.push(win('G','x',XE,1,zc(i),1.3))}
  W('x',XE,ZN,ZG,1,-3,F(8)-.35,bS,o);W('x',XE,ZN,ZG,1,F(8)-.35,24.6,bD,o);
  belt('x',XE,ZN,ZG,1);topOf('x',XE,ZN,ZG,1);
  // white stone base with cellar windows
  band('x',XE,ZN,ZG,1,-3,3.5,.09,baseW);band('x',XE,ZN,ZG,1,.5,.09,.13,baseW);
  for(let i=1;i<7;i++){box(.03,.5,.95,cellar,XE+.1,-.32,zc(i));fine.push(()=>{for(let k=-2;k<=2;k++)box(.028,.5,.028,doorM,XE+.129,-.32,zc(i)+k*.19)})}
  marks('x',XE,1,ZN,ZG,4,7,range8(ZG,ZN));
  // the recessed bay at the Reid end: the gate below, one window a floor above
  const c=XE-.25,g=[];for(let n=2;n<=8;n++)g.push(win('S','x',c,1,-39.4,F(n)+.9));g.push([PZ0,PZ1,-3,PH]);
  W('x',c,ZG,ZR,1,-3,F(8)-.35,bS,g);W('x',c,ZG,ZR,1,F(8)-.35,24.6,bD,g);band('x',c,ZG,ZR,1,24.05,.85,.1,lead);band('x',c,ZG,ZR,1,24.84,.08,.17,mint);
  band('x',c,ZG,PZ0,1,-3,3.5,.07,baseW);band('x',c,PZ1,ZR,1,-3,3.5,.07,baseW);
  // court side: three bays of wide windows, the gate under the southern one
  const q=[];for(const z of[-39.7,-43.6,-47.5]){for(let n=2;n<=8;n++)q.push(win('C','x',XW,-1,z,F(n)+.95));if(z<-41)q.push(win('C','x',XW,-1,z,F(1)+.95))}q.push([PZ0,PZ1,-3,PH]);
  W('x',XW,-49.5,ZR,-1,-3,F(8)-.35,bS,q);W('x',XW,-49.5,ZR,-1,F(8)-.35,24.6,bD,q);belt('x',XW,-49.5,ZR,-1);topOf('x',XW,-49.5,ZR,-1);band('x',XW,-49.5,PZ0,-1,.3,.75,.05,cast);
  marks('x',XW,-1,-49.5,ZR,4,7,[-41.65,-45.55,-49.2]);
  W('z',ZN,-158,XE,-1,21.4,24.6,bD);band('z',ZN,-158,XE,-1,24.05,.85,.1,lead);
  froof([[XE,ZN],[-158,ZN],[-158,-52.4],[-163.3,-52.4],[-163.3,-49.5],[XW,-49.5],[XW,ZR],[XE,ZR]],24.3,{color:[.31,.27,.23]});
  solid(XW,XE,ZN,PZ0,-6,26);solid(XW,c,PZ1,ZR,-6,26);
  // ---- the gate passage: brick sides, plaster ceiling with two lamps, the iron gate at the Broadway end
  const x0=XW+.02,x1=c-.02,xm=(x0+x1)/2,len=x1-x0;box(len,PH+1.4,.2,bS,xm,-1.4,PZ0-.1);box(len,PH+1.4,.2,bS,xm,-1.4,PZ1+.1);box(len,.2,PZ1-PZ0+.4,cast,xm,PH,(PZ0+PZ1)/2);
  for(const x of[-157,-162])sphere(.13,globe,x,PH-.08,(PZ0+PZ1)/2);
  const gx=c-.16,zm=(PZ0+PZ1)/2,r=(PZ1-PZ0)/2-.05,sp=1.85;
  for(const z of[PZ0+.04,PZ1-.04])box(.08,PH+1,.08,iron,gx,-1,z);bar([gx,sp,PZ0],[gx,sp,PZ1],.035,iron);
  tube(Array.from({length:13},(_,i)=>{const a=Math.PI*i/12;return[gx,sp+(PH-sp-.06)*Math.sin(a),zm+r*Math.cos(a)]}),.03,iron);
  far(240,()=>{for(let k=-4;k<=4;k++){const dz=k*.24;bar([gx,sp,zm+dz],[gx,sp+(PH-sp-.06)*Math.sqrt(Math.max(0,1-dz*dz/(r*r))),zm+dz],.011,iron,5)}
   // both leaves stand open against the passage walls
   for(const z of[PZ0+.07,PZ1-.07]){for(const y of[-.7,.5,1.75])bar([gx-.05,y,z],[gx-1.15,y,z],.022,iron,5);for(let k=0;k<=9;k++)bar([gx-.05-k*.122,-.78,z],[gx-.05-k*.122,1.8,z],.011,iron,5)}});
  // lanterns: one beside the gate on Broadway (with the fire gong on Reid's wall), a pair on the court side
  lantern('x',c,1,PZ1+.42,3.15);lantern('x',XW,-1,PZ0-.45,3.2);lantern('x',XW,-1,PZ1+.4,3.2);
  add(new THREE.CylinderGeometry(.14,.14,.07,20).rotateZ(Math.PI/2),red,RX+.05,2.3,ZR+.5);
  // court-side terrace: stone urns either side of the opening
  for(const z of[PZ0-.75,PZ1+.6]){lathe([[.001,0],[.2,0],[.17,.08],[.24,.3],[.3,.42],[.28,.46],[.001,.46]],concrete,XW-.6,.7,z,16);sphere(.24,hedgeM,XW-.6,1.25,z)}
 }
 // ---- the low block at the north-east corner
 {const o=[];for(let n=2;n<=7;n++)o.push(win('S','x',-153.7,1,-63.4,F(n)+.9));
  W('x',-153.7,-65.3,ZN,1,-3,21.7,bS,o);W('z',-65.3,-158,-153.7,-1,-3,21.7,bS);W('z',ZN,XE,-153.7,1,-3,21.7,bS);
  cope('x',-153.7,-65.3,ZN,1,21.7);cope('z',-65.3,-158,-153.7,-1,21.7);band('x',-153.7,-65.3,ZN,1,-3,3.5,.09,baseW);band('z',-65.3,-158,-153.7,-1,-3,3.5,.09,baseW);
  marks('x',-153.7,1,-65.3,ZN,3,7,[-64.9,-61.9]);
  froof([[-158,-65.3],[-153.7,-65.3],[-153.7,ZN],[-158,ZN]],21.5,{color:[.31,.27,.23]});rail(-153.95,-65.05,-153.95,ZN,22,{open:1,h:.9});rail(-157.7,-65.05,-153.95,-65.05,22,{open:1,h:.9});solid(-158,-153.7,-65.3,ZN,-6,22)}

 // ================= SULZBERGER: the tower =================
 // north face: three columns of windows, the lounge loggia and the clock at the top; the glazed stair strip beside it
 {const X=[-169.85,-166.55,-163.25],o=[];for(const x of X)for(let n=1;n<=17;n++)o.push(win('S','z',ZT,-1,x,F(n)+.9));
  o.push([-167.9,-162.1,F(18)+.55,57]);W('z',ZT,-171.5,-161.6,-1,-4,58.6,bS,o);
  const e=[[-161.3,-159,F(2),F(17)],[-161.3,-158.75,48.6,50.9]];W('z',ZT,-161.6,-158,-1,-4,52.6,bS,e);
  gp('z',ZT,-1,-161.3,-159,F(2),F(17),2,Array.from({length:15},(_,i)=>[F(i+2)+.5,F(i+3)-.35]));
  band('z',ZT,-171.5,-158,-1,-4,4.5,.09,baseW);
  band('z',ZT,-171.5,-167.9,-1,F(18)+.05,.5,.06);band('z',ZT,-162.1,-158,-1,F(18)+.05,.5,.06,cast,.06);band('z',ZT,-167.9,-162.1,-1,F(18)+.05,.5,.1);
  marks('z',ZT,-1,-171.5,-161.6,2,17,[-171.2,...mids(X),-161.9]);
  // loggia: a deep recess with a glass bay standing in it
  box(5.8,5.8,.2,bS,-165,51.3,ZT+2.3);for(const x of[-167.9,-162.1])box(.2,5.8,2.2,bS,x,51.3,ZT+1.25);box(5.8,.2,2.2,concrete,-165,51.3,ZT+1.25);box(5.8,.2,2.2,cast,-165,56.9,ZT+1.25);
  gp('z',ZT+.75,-1,-167.5,-162.5,F(18)+.6,55,4,[[F(18)+.7,52.6],[52.7,53.75],[53.85,54.9]],0);
  box(5,.08,.5,frm,-165,55,ZT+.95,{rx:.5});for(let i=0;i<4;i++)G.push([-166.9+i*1.25,55.02,ZT+.74,Math.PI,1.1,.6,1]);
  // the clock in its stone square
  box(1.7,1.7,.07,cast,-169.85,53.75,ZT-.035);add(new THREE.CylinderGeometry(.7,.7,.04,36).rotateX(Math.PI/2),white,-169.85,54.6,ZT-.09);add(new THREE.TorusGeometry(.7,.045,8,36),frm,-169.85,54.6,ZT-.1);
  for(const[a,l]of[[1.05,.42],[-1.05,.58]])add(new THREE.BoxGeometry(.05,l,.02).translate(0,l/2,0),dark,-169.85,54.6,ZT-.125,{rz:a});
 }
 // east wing of the tower: its top storey is an open roof terrace behind a brick screen with square openings
 {const cz=[-54.3,-57.6,-60.9,-64.2],o=[];
  for(const z of cz){for(let n=9;n<=16;n++)o.push(win('T','x',-158,1,z,F(n)+.9));o.push([z-.65,z+.65,48.75,50.9])}o.push([-69.3,-66.5,48.6,50.9]);
  for(let n=1;n<=15;n+=2)o.push([-69.25,-66.45,F(n)+.45,F(n+2)-.5]);                       // lounge windows, framed two floors at a time
  W('x',-158,ZT,-52.4,1,24.3,52.6,bS,o);W('x',-158,ZT,-65.3,1,-4,24.3,bS,o);W('x',-158,-65.3,ZN,1,21.4,24.3,bS);
  for(let n=1;n<=15;n+=2)gp('x',-158,1,-69.25,-66.45,F(n)+.45,F(n+2)-.5,2,[[F(n)+.6,F(n+1)-.55],[F(n+1)+.35,F(n+2)-.65]]);
  const s=[win('T','z',-52.4,1,-160,F(9)+.9)];for(let n=10;n<=16;n++)s.push(win('T','z',-52.4,1,-160,F(n)+.9));s.push([-161.4,-159.3,48.6,50.9]);
  W('z',-52.4,-163.3,-158,1,24.3,52.6,bS,s);
  for(const[ax,c,a,b,out]of[['x',-158,ZT,-52.4,1],['z',-52.4,-163.3,-158,1],['z',ZT,-161.6,-158,-1]]){cope(ax,c,a,b,out,52.6)}
  band('x',-158,ZT,-52.4,1,50.9,.5,.06,cast,.06);band('z',-52.4,-163.3,-158,1,50.9,.5,.06);
  for(const z of cz)box(TH+.14,.1,1.5,cast,-158-TH/2,48.66,z);box(TH+.14,.1,3,cast,-158-TH/2,48.52,-67.9);box(2.3,.1,TH+.14,cast,-160.35,48.52,-52.4-TH/2);box(2.75,.1,TH+.14,cast,-160.03,48.52,ZT+TH/2);
  far(200,()=>{for(const z of[-57.6,-60.9])box(.24,.22,1,hedgeM,-158-TH/2,48.76,z);bar([-158.17,49.6,-69.3],[-158.17,49.6,-66.5],.025,iron,5);bar([-161.3,49.6,ZT+.17],[-158.75,49.6,ZT+.17],.025,iron,5);bar([-161.4,49.6,-52.57],[-159.3,49.6,-52.57],.025,iron,5)});
  marks('x',-158,1,ZT,-52.4,10,17,[-69.6,-66.05,...mids(cz),-52.7]);marks('z',-52.4,1,-163.3,-158,10,17,[-163,-158.3]);
  froof([[-161.6,ZT],[-158,ZT],[-158,-52.4],[-163.3,-52.4],[-163.3,-55],[-162.7,-55],[-162.7,-61.9],[-161.6,-61.9]],47.6,{color:[.28,.25,.22]});
  band('x',-158,ZT,-65.3,1,-4,4.5,.09,baseW)}
 // south part: the tallest brick face to the court, with the curved balcony in a two-storey loggia
 {const ZS=-49.5,o=[];for(const x of[-171.05,-167.95])for(let n=1;n<=16;n++)o.push(win('T','z',ZS,1,x,F(n)+.9));for(let n=9;n<=16;n++)o.push(win('T','z',ZS,1,-164.85,F(n)+.9));
  o.push([-172.2,-168.3,F(17),53.6]);
  W('z',ZS,-172.6,XW,1,-3,55,bS,o);W('z',ZS,XW,-163.3,1,24.3,55,bS,o);W('x',-163.3,-52.4,ZS,1,24.3,55,bS);W('x',-163.3,-55,-52.4,1,47.6,55,bS);W('x',-172.6,-55,ZS,-1,48.2,55,bS);W('z',-55,-172.6,-171.5,-1,51,55,bS);
  cope('z',ZS,-172.6,-163.3,1,55);cope('x',-163.3,-55,ZS,1,55);cope('x',-172.6,-55,ZS,-1,55);
  band('z',ZS,-172.6,-172.2,1,F(18)+.05,.5,.06);band('z',ZS,-168.3,-163.3,1,F(18)+.05,.5,.06,cast,.06);band('x',-163.3,-55,ZS,1,F(18)+.05,.5,.06);band('z',ZS,-172.6,XW,1,.3,.75,.05);
  marks('z',ZS,1,-172.6,-163.3,10,16,[-172.3,-169.5,-166.4,-163.6]);marks('z',ZS,1,-172.6,XW,2,9,[-172.3,-169.5,-166.4]);
  froof([[-172.6,-55],[-163.3,-55],[-163.3,ZS],[-172.6,ZS]],54.4,{color:[.31,.27,.23]});
  box(.03,52.3-24.4,.5,dark,-163.3+.015,24.4,-52.13);box(.05,52.3-24.4,.07,iron,-163.3+.06,24.4,-51.75); // the shadowed slot and rain leader in the corner between the south part and the east wing
  // loggia and balcony
  const lx=-170.25,lw=3.9,y0=F(17);box(lw,5.7,.2,frm,lx,y0,ZS-2.1);for(const x of[-172.2,-168.3])box(.2,5.7,2,bS,x,y0,ZS-1.1);box(lw,.2,2,concrete,lx,y0-.1,ZS-1.1);box(lw,.2,2,cast,lx,53.5,ZS-1.1);
  for(let i=0;i<3;i++){G.push([lx-1.25+i*1.25,y0+.15,ZS-1.98,0,1.12,2.3,1]);G.push([lx-1.25+i*1.25,y0+2.75,ZS-1.98,0,1.12,2.4,1])}
  add(new THREE.CylinderGeometry(2.05,2.05,.2,28,1,false,-Math.PI/2,Math.PI),concrete,lx,y0,ZS,{s:[1,1,.5]});
  const arc=(y,rr=2)=>Array.from({length:15},(_,i)=>{const a=-Math.PI/2+Math.PI*i/14;return[lx+rr*Math.sin(a),y,ZS+rr*.5*Math.cos(a)]});
  for(const y of[y0+.45,y0+.8,y0+1.15])tube(arc(y),.022,frmA,5);for(const p of arc(y0+.1).filter((_,i)=>i%2===0))cyl(.022,.022,1.07,frmA,p[0],p[1],p[2],5);
  // slatted sunshade over it at the band
  far(260,()=>{for(let i=0;i<7;i++){const z=ZS+.12+i*.15,hw=2*Math.sqrt(Math.max(.05,1-Math.pow((z-ZS)/1.05,2)));box(hw*2,.05,.08,frmA,lx,F(18)+.1,z)}for(const x of[-1.2,0,1.2])box(.06,.08,1.05,frmA,lx+x,F(18)+.02,ZS+.52)})}
 // south-west corner: a glazed lounge strip to the court, its roof terrace framed by a brick pier and beams
 {const o=[[-176,-172.95,F(2),48.3]];W('z',-49.8,-176.9,-172.6,1,-3,48.5,bS,o);gp('z',-49.8,1,-176,-172.95,F(2),48.3,2,Array.from({length:15},(_,i)=>[F(i+2)+.5,F(i+3)-.35]));
  const w=[];for(let n=1;n<=16;n++)w.push(win('T','x',-176.9,-1,-52.05,F(n)+.9));W('x',-176.9,-54.3,-49.8,-1,-3,48.5,bS,w);
  box(.95,2.95,.95,bS,-176.43,48.5,-50.27);box(1.05,.3,1.05,cast,-176.43,51.45,-50.27);box(1.0,.4,1.0,cast,-176.43,50.2,-50.27);
  box(3.4,.5,.5,bS,-174.25,50.9,-50.05);box(.5,.5,3.6,bS,-176.65,50.9,-52.5);
  far(200,()=>{bar([-176,49.5,-49.95],[-172.6,49.5,-49.95],.025,iron,5);bar([-176,49,-49.95],[-172.6,49,-49.95],.02,iron,5);bar([-176.75,49.5,-54.3],[-176.75,49.5,-50.7],.025,iron,5)});
  cope('z',-49.8,-176,-172.6,1,48.5,.12);cope('x',-176.9,-54.3,-50.7,-1,48.5,.12);
  band('z',-49.8,-176.9,-172.6,1,.3,.75,.05);band('x',-176.9,-54.3,-49.8,-1,.3,.75,.05);
  marks('x',-176.9,-1,-54.3,-49.8,2,16,[-53.9,-50.2]);
  froof([[-176.9,-54.3],[-172.6,-54.3],[-172.6,-49.8],[-176.9,-49.8]],48.2,{color:[.28,.25,.22]})}
 // west shoulder
 {const cz=[-55.85,-59.1,-62.35,-65.6],o=[];for(const z of cz)for(let n=9;n<=17;n++)o.push(win('T','x',-177,-1,z,F(n)+.9));for(let n=1;n<=8;n++)o.push(win('T','x',-177,-1,-55.85,F(n)+.9));
  W('x',-177,-67.2,ZLS,-1,24.3,51.7,bS,o);W('x',-177,ZLS,-54.3,-1,-3,51.7,bS,o);
  const q=[];for(let n=9;n<=17;n++)q.push(win('C','z',-67.2,-1,-174.25,F(n)+.95));W('z',-67.2,-177,-171.5,-1,24.3,51.7,bS,q);W('z',-54.3,-177,-172.6,1,48.2,51.7,bS);
  for(const[ax,c,a,b,out]of[['x',-177,-67.2,-54.3,-1],['z',-67.2,-177,-171.5,-1],['z',-54.3,-177,-172.6,1]]){cope(ax,c,a,b,out,51.7);band(ax,c,a,b,out,50.55,.45,.06,cast,.06)}
  marks('x',-177,-1,-67.2,-54.3,10,17,[-66.9,...mids(cz),-54.6]);marks('z',-67.2,-1,-177,-171.5,10,17,[-176.7,-171.8]);band('x',-177,ZLS,-54.3,-1,.3,.75,.05);
  froof([[-177,-67.2],[-171.5,-67.2],[-171.5,-55],[-172.6,-55],[-172.6,-54.3],[-177,-54.3]],51.1,{color:[.31,.27,.23]})}
 // the main shaft above its shoulders, and the lead-coated copper box on top (cooling tower inside)
 {W('x',-171.5,ZT,-67.2,-1,-4,58.6,bS);W('x',-171.5,-67.2,-55,-1,51.1,58.6,bS);W('z',-55,-171.5,-162.7,1,54.4,58.6,bS,[[-164.9,-164.1,55.3,56.5]]);W('x',-162.7,-61.9,-55,1,47.6,58.6,bS);
  box(.8,1.2,.06,dark,-164.5,55.3,-55.2);
  const R=[['z',ZT,-171.5,-161.6,-1],['x',-171.5,ZT,-55,-1],['z',-55,-171.5,-162.7,1],['x',-162.7,-61.9,-55,1]];
  for(const[ax,c,a,b,out]of R){cope(ax,c,a,b,out,58.6);band(ax,c,a,b,out,57.4,.5,.06,cast,.06)}
  // window-washing davit brackets under the copings
  const BR=[];for(const[ax,c,a,b,out]of R){const n=Math.max(2,Math.round(Math.abs(b-a)/1.7));for(let i=0;i<n;i++){const p=P3(ax,c+out*.1,Math.min(a,b)+Math.abs(b-a)*(i+.5)/n,58.05);BR.push([p[0],p[1],p[2],R4(ax,out)])}}
  far(260,()=>inst(mergeG([B(.07,.5,.06,0,.25,0),B(.07,.07,.2,0,.47,-.07)]),frmA,BR));
  marks('z',-55,1,-171.5,-162.7,19,19,[-171.2,-163]);band('z',ZT,-171.5,-169.5,-1,-4,4.5,.09,baseW);
  froof([[-171.5,ZT],[-162.7,ZT],[-162.7,-55],[-171.5,-55]],58.1,{color:[.31,.27,.23]});
  // the box
  const bx0=-168.4,bx1=-161.6,bz0=ZT+1,bz1=-61.9,top=62.2,t=.4;box(1.1,10.5,bz1-bz0,lead,-162.15,47.6,(bz0+bz1)/2);
  const SV=TH;W('x',bx1,bz0,bz1,1,58.1,top,lead,[[-64.6,-63.6,59.5,60.7]]);box(t,top-58.1,bz1-bz0,lead,bx0+t/2,58.1,(bz0+bz1)/2);box(bx1-bx0,top-58.1,t,lead,(bx0+bx1)/2,58.1,bz1-t/2);
  box(.06,1.3,1.1,dark,bx1-SV,59.45,-64.1);lathe([[.001,.42],[.08,.42],[.12,.34],[.16,.16],[.24,.03],[.25,0],[.001,0]],bronze,bx1-.17,59.75,-64.1,14);cyl(.02,.02,.3,iron,bx1-.17,60.15,-64.1,5);
  for(const[w,d,x,z]of[[bx1-bx0+.24,.56,(bx0+bx1)/2,bz1-t/2],[.56,bz1-bz0+.24,bx0+t/2,(bz0+bz1)/2],[.56,bz1-bz0+.24,bx1-t/2,(bz0+bz1)/2]])box(w,.12,d,copper,x,top,z);
  fine.push(()=>{for(let z=bz0+.6;z<bz1;z+=.62)box(.03,top-47.7,.03,lead,bx1+.015,47.65,z);for(let x=bx0+.6;x<bx1;x+=.62){box(.03,top-58.15,.03,lead,x,58.12,bz1+.015)}});
  box(bx1-bx0-.8,.1,bz1-bz0-.8,concrete,(bx0+bx1)/2,58.25,(bz0+bz1)/2);cyl(1.55,1.55,2.3,alu,-164.7,58.35,-66.7,24);cyl(1.62,1.62,.12,white,-164.7,60.65,-66.7,24);box(2.6,1.2,1.6,alu,-164.7,58.35,-63.4);
  // roof plant and the two whip aerials
  box(2.5,1.7,2.5,alu,-169.9,58.1,-66.6);cyl(1,1,.14,dark,-169.9,59.8,-66.6,20);box(1.1,1,1.4,alu,-170.2,54.4,-52.3);
  for(const x of[-165.3,-164.3]){cyl(.04,.07,7.5,alu,x,58.9,-55.5,8);box(.3,.3,.3,white,x,58.9,-55.2)}
  solid(-171.5,-158,ZT,ZN,-6,62);solid(-177,-172.6,-67.2,-49.8,-6,52);solid(-172.6,XW,ZN,-49.5,-6,55)}

 // ================= SULZBERGER: the low wing that closes the Quad on the north =================
 {const bw=(-171.5-XL)/6,xc=i=>-171.5-bw*(i+.5),o=[];for(let i=0;i<6;i++){for(let n=2;n<=8;n++)o.push(win('S','z',ZLN,-1,xc(i),F(n)+.9));if(i!==2)o.push(win('S','z',ZLN,-1,xc(i),F(1)+.9))}
  o.push([QX0,QX1,-6,PH]);W('z',ZLN,XL,-171.5,-1,-6,F(8)-.35,bS,o);W('z',ZLN,XL,-171.5,-1,F(8)-.35,24.6,bD,o);belt('z',ZLN,XL,-171.5,-1);topOf('z',ZLN,XL,-171.5,-1);
  marks('z',ZLN,-1,XL,-171.5,4,7,Array.from({length:7},(_,i)=>-171.5-bw*i-(i?0:.3)));
  const X=[-179.3,-183.65,-188],q=[];for(const x of X){for(let n=2;n<=8;n++)q.push(win('C','z',ZLS,1,x,F(n)+.95));if(x<-181)q.push(win('C','z',ZLS,1,x,F(1)+.95))}
  q.push([QX0,QX1,-3,PH]);W('z',ZLS,XL,-177,1,-3,F(8)-.35,bS,q);W('z',ZLS,XL,-177,1,F(8)-.35,24.6,bD,q);belt('z',ZLS,XL,-177,1);topOf('z',ZLS,XL,-177,1);band('z',ZLS,XL,QX0,1,.3,.75,.05);
  marks('z',ZLS,1,XL,-177,4,7,[-177.3,-181.5,-185.8,-189.9]);
  froof([[XL,ZLN],[-171.5,ZLN],[-171.5,-67.2],[-177,-67.2],[-177,ZLS],[XL,ZLS]],24.3,{color:[.31,.27,.23]});
  // passage
  const zm=(ZLN+ZLS)/2,len=ZLS-ZLN-.04;box(.2,PH+3,len,bS,QX0-.1,-3,zm);box(.2,PH+3,len,bS,QX1+.1,-3,zm);box(QX1-QX0+.4,.2,len,cast,(QX0+QX1)/2,PH,zm);sphere(.13,globe,(QX0+QX1)/2,PH-.08,zm);
  lantern('z',ZLS,1,QX0-.4,3.2);lantern('z',ZLN,-1,QX0-.4,3.2);
  solid(XL,QX0,ZLN,ZLS,-8,26);solid(QX1,-171.5,ZLN,ZLS,-8,26)}
 // ---- roof of the Broadway wing: the pink stucco bulkhead, plant, aerials, railing
 {box(3.7,3.8,6.4,pink,-160.3,24.3,-43.45);box(3.9,.12,6.6,cast,-160.3,28.1,-43.45);box(.05,2,.9,frm,-158.42,24.3,-44.5);
  box(2.4,1.5,1.9,alu,-155.6,24.3,-60);box(1.6,1.1,1.2,alu,-163.4,24.3,-41);box(1.2,.9,.9,alu,-156.2,24.3,-48);
  for(const[x,z]of[[-155.4,-57.2],[-156.6,-55.8],[-155.2,-54.6]]){cyl(.04,.04,2.6,alu,x,24.3,z,6);box(.3,1.6,.14,white,x+.12,25.4,z)}
  rail(XE-.35,ZN+.2,XE-.35,ZR,24.9,{open:1,h:.85});rail(XW+.35,-49.3,XW+.35,ZR,24.9,{open:1,h:.85})}

 // ================= HELEN REID HALL =================
 {const A=RX-.12,zs=s=>RS-s,pr=[6.45,10.5,14.55,18.6,22.65],S1=[2.8,...pr.flatMap(p=>[p-.72,p+.72]),26.3],tS=z=>terrain(RX+.6,z);
  // Broadway front: single, five pairs, single on every floor; framed openings on the first floor
  const o=[],oa=[],f1=[[2.8,'RT',.85],[6.45,'RT',.85],[10.5,'RM',1.45],[14.55,'RM',1.45],[18.6,'RM',1.45],[22.65,'RD',.72],[26.3,'RD',.72]];
  for(const s of S1){for(let n=2;n<=8;n++)o.push(win('R','x',RX,1,zs(s),F(n)+.8));oa.push(win('RA','x',A,1,zs(s),F(9)+.68))}
  for(const[s,k,y]of f1){const h=win(k,'x',RX,1,zs(s),y);o.push(h);surr('x',RX,1,h,{door:k!=='RM'})}
  W('x',RX,ZR,RS,1,-5,24.05,bR,o);W('x',A,ZR,RS,1,24.05,27,mint,oa);
  // limestone base that grows as Broadway falls to 116th Street, with its water table and grated cellar windows
  band('x',RX,ZR,RS,1,-5,5.5,.1);band('x',RX,ZR,RS,1,.5,.13,.17,cast,.1);band('x',RX,ZR,RS,1,-5,3,.16,cast,.1);
  for(const[s]of f1.slice(0,5)){const z=zs(s),y=(tS(z)+.5)/2-.3;box(.04,.62,.95,cellar,RX+.11,y,z);far(240,()=>{for(let k=-3;k<=3;k++)box(.028,.62,.028,doorM,RX+.144,y,z+k*.14);for(const yy of[0,.3,.6])box(.028,.028,.95,doorM,RX+.144,y+yy,z)})}
  for(const s of[10.5,18.6])box(.42,.36,.62,alu,RX+.14,1.5,zs(s));
  // 116th Street front
  const X=[-157.3,-161.4,-165.5],p=[],pa=[];for(const x of X){for(let n=2;n<=8;n++)p.push(win('R','z',RS,1,x,F(n)+.8));pa.push(win('RA','z',RS-.12,1,x,F(9)+.68));const h=win('RM','z',RS,1,x,1.45);p.push(h);surr('z',RS,1,h)}
  W('z',RS,LX,RX,1,-6,24.05,bR,p);W('z',RS-.12,LX,RX,1,24.05,27,mint,pa);band('z',RS,LX,RX,1,-6,6.5,.1);band('z',RS,LX,RX,1,.5,.13,.17,cast,.1);band('z',RS,LX,RX,1,-6,4,.16,cast,.1);
  {const gy=terrain(-160.2,RS+.6);box(1.17,2.62,.2,iron,-160.2,gy-.45,RS+.1);box(1.03,2.52,.03,doorM,-160.2,gy-.45,RS+.205);box(1.03,.25,.012,alu,-160.2,gy-.3,RS+.222);box(.5,.34,.012,iron,-160.2,gy+1.25,RS+.222);box(.03,.14,.06,alu,-159.8,gy+.62,RS+.23);box(1.3,.2,.08,cast,-160.2,gy+2.17,RS+.12);for(const x of[-157.3,-164.2]){box(.95,.62,.04,cellar,x,gy+.9,RS+.11);far(240,()=>{for(let k=-3;k<=3;k++)box(.028,.62,.028,doorM,x+k*.14,gy+.9,RS+.144);for(const yy of[0,.3,.6])box(.95,.028,.028,doorM,x,gy+.9+yy,RS+.144)})}box(.62,.36,.42,alu,-161.4,1.5,RS+.14)}
  // court side: the same rhythm; two glazed doors in stone frames open to the garden
  const q=[],qa=[];for(const z of[-35,-32.07,-30.63,-28.02,-26.58,-23.9]){for(let n=2;n<=8;n++)q.push(win('R','x',RW,-1,z,F(n)+.8));qa.push(win('RA','x',RW+.12,-1,z,F(9)+.68))}
  for(const z of[-35,-31.35]){const h=win('RC','x',RW,-1,z,.5);q.push(h);surr('x',RW,-1,h,{door:1})}for(const z of[-28.02,-26.58,-23.9])q.push(win('R','x',RW,-1,z,F(1)+.8));
  W('x',RW,ZR,LN,-1,-3,24.05,bR,q);W('x',RW+.12,ZR,LN,-1,24.05,27,mint,qa);band('x',RW,ZR,LN,-1,-3,3.5,.07);
  // the link to Brooks, and the top of the north wall above Sulzberger's roof
  const l=[];for(let n=1;n<=8;n++)l.push(win('R','z',LN,-1,-166.95,F(n)+.8));W('z',LN,LX,RW,-1,-3,24.05,bR,l);W('z',LN+.12,LX,RW,-1,24.05,27,mint);band('z',LN,LX,RW,-1,-3,3.5,.07);
  W('x',LX,LN,RS,-1,-6,24.05,bR);W('x',LX+.12,LN,RS,-1,24.05,27,mint);W('z',ZR,RW,RX,-1,22,24.05,bR);W('z',ZR+.12,RW,RX,-1,24.05,27,mint);
  // limestone course under the copper storey, all round; standing seams; the thin copper eave
  const RNG=[['x',RX,ZR,RS,1],['z',RS,LX,RX,1],['x',RW,ZR,LN,-1],['z',LN,LX,RW,-1],['x',LX,LN,RS,-1],['z',ZR,RW,RX,-1]];
  for(const[ax,c,a,b,out]of RNG){band(ax,c,a,b,out,24.05,.72,.09,cast,.09);band(ax,c,a,b,out,24.77,.13,.2,cast,.2);
   fine.push(()=>{const n=Math.round(Math.abs(b-a)/.6);for(let i=0;i<=n;i++){const pt=P3(ax,c-out*.105,Math.min(a,b)+Math.abs(b-a)*i/n,24.9);box(.03,2.1,.03,mint,pt[0],pt[1],pt[2])}})}
  box(RX-RW+1.5,.2,RS-ZR+1.5,mint,(RX+RW)/2,27,(RS+ZR)/2);box(RW-LX+.75,.2,RS-LN+1.5,mint,(RW+LX)/2-.375,27,(RS+LN)/2);
  froof(REID,27.22,{color:[.78,.78,.75]});
  // roof: the raised grey deck with two hatches, pipe rails, the aerials at the south-west corner
  box(5.2,1.4,12.9,concrete,-163.2,27.2,-18.95);box(5.4,.1,13.1,roofG,-163.2,28.6,-18.95);box(1.1,.25,1,alu,-163.9,28.7,-23.3);box(1.3,.25,.9,alu,-163.6,28.7,-14.6);
  far(260,()=>{rail(RX-.3,ZR+.3,RX-.3,RS-.3,27.22,{open:1,h:.9});rail(LX+.3,RS-.3,RX-.3,RS-.3,27.22,{open:1,h:.9});rail(RW+.3,ZR+.3,RW+.3,LN-.3,27.22,{open:1,h:.9});
   for(let z=-37;z<-9.2;z+=1.02){box(RX-RW-.9,.012,.035,roofG,(RX+RW)/2,27.225,z);if(z>-21.6)box(RW-LX,.012,.035,roofG,(RW+LX)/2+.2,27.225,z)}
   for(const x of[-157.2,-160.4])box(.035,.012,RS-ZR-1,roofG,x,27.225,(RS+ZR)/2)});
  for(const[x,z,ry]of[[-167.6,-10.1,0],[-166.3,-9.6,0],[-168,-11.6,Math.PI/2],[-156,-34.5,Math.PI/2],[-155.4,-32.6,Math.PI/2]]){cyl(.045,.045,3.2,alu,x,27.2,z,6);box(.32,1.9,.16,white,x+(ry?.13:0),28.4,z+(ry?0:.13),{ry})}
  addSolid(REID,-8,27.4);
  // the two BARNARD banners at the corner, on iron arms
  const ban=(g,w,h)=>{g.fillStyle='#111214';g.fillRect(0,0,w,h);g.fillStyle='#f1efe9';g.fillRect(0,0,w,w);g.fillStyle='#111214';g.font=`${w*.62}px Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('B',w/2,w*.53);g.save();g.translate(w/2,(h+w)/2);g.rotate(-Math.PI/2);g.fillStyle='#f4f2ec';g.font=`${w*.62}px Georgia,serif`;try{g.letterSpacing=(w*.1)+'px'}catch{}g.fillText('BARNARD',0,w*.04);g.restore()};
  for(const[x,z,ry]of[[-155.5,RS+.62,Math.PI/2],[RX+.62,-10.4,0]]){for(const r of[ry,ry+Math.PI])decal(ban,128,720,.78,4.4,x,3.95,z,r,{opaque:1,far:220});
   for(const y of[1.72,6.18])ry?bar([x,y,RS],[x,y,RS+1.05],.022,iron,5):bar([RX,y,z],[RX+1.05,y,z],.022,iron,5)}
 }

 // ---- everything small, hidden from far away: floor-line courses, the stone squares, window frames and sills
 far(300,()=>{fine.forEach(f=>f());inst(new THREE.BoxGeometry(.16,.16,.03),cast,DOT)});
 const pm=inst(new THREE.PlaneGeometry(1,1).translate(0,.5,0),pane,G),col=new THREE.Color();for(let i=0;i<G.length;i++){col.setRGB(rnd(),rnd(),rnd());pm.setColorAt(i,col)}pm.instanceColor.needsUpdate=true;pm.castShadow=false;
 far(240,()=>{for(const k in TY){const t=TY[k];if(!t.L.length)continue;inst(frameG(t),t.fm,t.L);if(t.sill)inst(sillG(t),cast,t.L);if(t.grille)inst(grilleG(t),iron,t.L);if(t.balc!==undefined)inst(balcG(t),iron,t.L)}});
}
// pier lines of the seven Broadway bays
function range8(a,b){return Array.from({length:8},(_,i)=>a+(b-a)*i/7)}
const dkg=plain('#3a3c3d',.7,.2,'szd'),roofG=plain('#77787a',.9,0,'szrg'),doorM=plain('#454b4e',.55,.35,'szdr'),cellar=plain('#2a3036',.3,.3,'szcl');
