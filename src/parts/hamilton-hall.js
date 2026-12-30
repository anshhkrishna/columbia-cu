// Hamilton Hall (McKim, Mead & White, 1907). The end fronts and the long north front follow photographs taken from Low Plaza: a rusticated
// limestone base, brick between limestone pilasters in two tiers with a string cornice between them, round-headed windows on the main floor of the
// end pavilions, small attic windows under the eaves. The Ionic frontispiece and the doors face south, to the quad, over a brick forecourt that
// stands five steps above it.
import {THREE,add,box,cyl,bar,solid,inst,M4,cols,entab,lines as txt,far,froof,glass,lime,smooth,bronze,copper,iron,dark,wood2,addSolid} from '../kit.js';
import {L,PI,LC,joint,sash,course,run,hip,crest,lantern,flush,hbrick,brass,blind,pane} from './hamilton-kit.js';
const F=L+.6,Y0=L+1.15,E=25.4,T=29.8,B=4.9,x0=65.2,x1=127.8,z0=22.8,z1=39.1,cx=96,xa=88.3,xb=103.7,S1=15.1,S2=17.55,DH=4.2;
export const slabs=[
 // the forecourt: a gentle rise along the south wall from South Field, the level court, the broad steps down to the quad
 {x0:61,x1:79,z0:39.1,z1:44.85,y0:L,y1:F,ax:'x'},{x0:79,x1:87,z0:39.1,z1:44.85,y0:F},{x0:87,x1:121.4,z0:39.1,z1:46,y0:F},{x0:105.9,x1:121.4,z0:46,z1:47,y0:F},
 {x0:87,x1:105.9,z0:46,z1:50.4,y0:F-.06,y1:L+.06,ax:'z',steps:4},
 // the door landing with its steps, and the ramp along the wall to the east
 {x0:87.6,x1:104.4,z0:38.6,z1:41.6,y0:Y0},{x0:87.6,x1:104.4,z0:41.6,z1:42.65,y0:Y0-.069,y1:F+.069,ax:'z',steps:3},{x0:104.4,x1:111.6,z0:39.2,z1:40.9,y0:Y0,y1:F,ax:'x'}];
export function paint(g,{R,Br,Cn}){R(Br,61,39.1,121.4,47);R(Cn,65.2,39.1,121.4,39.7);R(Cn,87.6,39.1,104.4,42.65);R(Cn,104.4,39.1,111.6,40.9);R(Cn,87,46,105.9,50.4)}
const rc=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],ar=(u,hw,y0,y1)=>{const r=[[u-hw,y0],[u+hw,y0]];for(let i=0;i<=14;i++){const a=i/14*PI;r.push([u+Math.cos(a)*hw,y1-hw+Math.sin(a)*hw])}return r};
// a slab of wall d thick with its face `out` from the wall line, pierced by holes; every outline is [[u,y],...]
const plate=(P,ry,o,holes,d,out,m)=>{const s=new THREE.Shape(o.map(p=>new THREE.Vector2(...p)));for(const h of holes)s.holes.push(new THREE.Path(h.map(p=>new THREE.Vector2(...p))));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});add(g,m,...P(0,0,out-d),{ry})};
// the hole in the brick for window q, a little larger than the stone frame that lines it (n: no frame)
const hb=(q,n)=>{const e=n?0:.05;return rc(q.u-q.hw-e,q.u+q.hw+e,q.y0-e,q.y1+e)};
let sd=77;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// a sash window in the hole q={u,hw,y0,y1,arch}: glass, pale frame, meeting rail, a blind drawn part-way
const wind=(P,ry,q,at=-.3)=>{const{u,hw,y0,y1}=q,h=y1-y0,o=q.arch?ar(u,hw,y0,y1):rc(u-hw,u+hw,y0,y1);add(new THREE.ShapeGeometry(new THREE.Shape(o.map(p=>new THREE.Vector2(...p)))),pane,...P(0,0,at),{ry});
 far(260,()=>{const t=.085;plate(P,ry,o,[q.arch?ar(u,hw-t,y0+t,y1-t):rc(u-hw+t,u+hw-t,y0+t,y1-t)],.07,at+.09,sash);
  if(q.arch){const s=y1-hw;box(2*hw,.12,.1,sash,...P(u,s-.06,at+.05),{ry});box(2*hw,.09,.09,sash,...P(u,y0+(s-y0)*.5,at+.05),{ry});for(const k of[-1,1]){box(.07,y1-y0-.25,.08,sash,...P(u+k*hw*.36,y0,at+.05),{ry})}}
  else box(2*hw,.08,.08,sash,...P(u,y0+h*.5,at+.05),{ry});
  const k=rnd();if(k<.7){const top=q.arch?y1-hw-.12:y1-t,b=(top-y0)*(.15+.5*k);box(2*hw-.17,b,.02,blind,...P(u,top-b,at+.03),{ry})}})};
// one front of the hall. bays: {a,b,t} brick panels between the pilasters (t: r rectangular windows, a arched, n narrow, t only the upper tier);
// pil: {a,b,lo} limestone pilasters, lo=false where the lower tier is something else. base: openings of the ground storey
const front=(P,ry,h2,bays,pil,base,gaps)=>{
 // ground storey, rusticated
 const seg=[];{let a=-h2;for(const[g0,g1]of[...gaps,[h2,h2]]){seg.push([a,g0]);a=g1}}
 for(const[a,b]of seg){const H=base.filter(q=>q.u>a&&q.u<b);plate(P,ry,rc(a,b,L-7,B),H.map(q=>rc(q.u-q.hw,q.u+q.hw,q.y0,q.y1)),.4,0,lime);
  far(140,()=>{for(let y=L+.75;y<2.8;y+=.58){let u=a;for(const q of[...H.filter(q=>y>q.y0-.05&&y<q.y1+.05).sort((s,t)=>s.u-t.u),{u:b,hw:0}]){if(q.u-q.hw-u>.05)box(q.u-q.hw-u,.028,.012,joint,...P((u+q.u-q.hw)/2,y,0),{ry});u=q.u+q.hw}}})}
 for(const q of base){wind(P,ry,q);box(2*q.hw+.3,.14,.3,smooth,...P(q.u,q.y0-.14,0),{ry});if(q.grille)far(150,()=>{for(let k=-3;k<=3;k++)box(.025,q.y1-q.y0,.025,iron,...P(q.u+k*q.hw/3.4,q.y0,.03),{ry});for(let y=q.y0+.3;y<q.y1;y+=.6)box(2*q.hw,.03,.03,iron,...P(q.u,y,.03),{ry})})}
 for(const{a,b,t}of bays){const u=(a+b)/2,w=b-a,n=t==='n',hw=n?.36:.64,W2={u,hw,y0:11.5,y1:14.2},W3={u,hw,y0:17.95,y1:n?20.1:20.9},W4={u,hw:n?.32:.58,y0:21.75,y1:23.1};
  if(t!=='t'){const A=t==='a',W1=A?{u,hw:.92,y0:5.35,y1:9.9,arch:1}:{u,hw,y0:5.5,y1:n?7.8:8.4};
   plate(P,ry,rc(a,b,B,S2),[A?ar(u,.98,5.29,9.96):hb(W1,n),hb(W2,n)],.4,0,hbrick);wind(P,ry,W1);wind(P,ry,W2);
   if(A){plate(P,ry,ar(u,1.36,B+.02,10.34),[ar(u,.92,5.35,9.9)],.46,.12,smooth);plate(P,ry,ar(u,1.2,B+.03,10.18),[ar(u,1.04,5.2,10.02)],.05,.17,smooth);box(.36,.62,.24,smooth,...P(u,9.86,.12),{ry})}
   else if(!n){plate(P,ry,rc(u-hw-.3,u+hw+.3,B+.02,W1.y1+.32),[rc(u-hw,u+hw,W1.y0,W1.y1)],.44,.1,smooth);box(2.0,.72,.1,smooth,...P(u,9.4,.02),{ry})}
   // the storey under the string cornice, its frame, and the tablet above
   if(!n)plate(P,ry,rc(u-hw-.22,u+hw+.22,W2.y0-.25,W2.y1+.24),[rc(u-hw,u+hw,W2.y0,W2.y1)],.41,.07,smooth);else box(1.1,.18,.2,smooth,...P(u,W2.y0-.18,0),{ry});
   box(w,.24,.2,smooth,...P(u,S1-.1,0),{ry});box(Math.min(2.1,w-.5),.62,.1,smooth,...P(u,S1+.55,.02),{ry})}
  // upper tier: the tall window in its frame, the attic light over it
  plate(P,ry,rc(a,b,S2,24.2),[hb(W3,n),hb(W4)],.4,0,hbrick);wind(P,ry,W3);wind(P,ry,W4);
  if(!n){plate(P,ry,rc(u-hw-.34,u+hw+.34,S2,W3.y1+.36),[rc(u-hw,u+hw,W3.y0,W3.y1)],.44,.1,smooth);if(t==='a'&&h2<9||t==='h'){box(2.5,.16,.5,smooth,...P(u,21.28,.16),{ry});for(const s of[-1,1])box(.2,.4,.3,smooth,...P(u+s*.95,20.9,.12),{ry})}}
  box(w,.16,.2,smooth,...P(u,21.5,-.02),{ry});plate(P,ry,rc(u-W4.hw-.12,u+W4.hw+.12,W4.y0-.09,W4.y1+.12),[rc(u-W4.hw,u+W4.hw,W4.y0,W4.y1)],.39,.05,smooth)}
 for(const p of pil){const u=(p.a+p.b)/2,w=p.b-p.a,b=(h,y,o,m=lime,dw=0)=>box(w+dw,h,.4+o,m,...P(u,y,(o-.4)/2),{ry});
  if(p.lo!==false){b(S2-B,B,.14);b(.55,B,.24,smooth,.1);b(.14,B+.55,.19,smooth,.05);b(.32,S1-.12,.22,smooth,.08);b(.12,S1-.5,.18,smooth,.04)}
  b(24.2-S2,S2,.14);b(.4,S2,.2,smooth,.06);b(.14,22.5,.19,smooth,.05);b(.3,23.35,.22,smooth,.08);
  far(150,()=>{const n=w>1.4?2:1;for(let i=0;i<n;i++)add(new THREE.CylinderGeometry(.14,.17,.06,10).rotateX(PI/2),smooth,...P(u+(n>1?(i?1:-1)*w*.27:0),23,.17),{ry})})}};
export default function build(){
 const R=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],mid=96.5;
 // ---- the four fronts
 {const gw=u=>({u,hw:.6,y0:-.5,y1:2.5}),end=(s0,t)=>{const o={b:[],p:[]};let u=s0;for(let i=0;i<3;i++){o.b.push({a:u,b:u+3.8,t:t[i]});u+=3.8;if(i<2){o.p.push({a:u,b:u+.9});u+=.9}}return o};
  for(const[x,ry]of[[x0,-PI/2],[x1,PI/2]]){const e=end(-6.6,'rar'),P=M4(x,(z0+z1)/2,ry);front(P,ry,8.15,e.b,[{a:-8.15,b:-6.6},...e.p,{a:6.6,b:8.15}],[-4.7,x>90?0:9e9,4.7].filter(u=>u<9).map(u=>({...gw(u),grille:x>90})),[]);
   if(x<90)far(200,()=>{box(1.5,.95,.05,bronze,...P(0,-.4,.02),{ry})})}
  const H=31.3,W=end(-H+1.55,'aaa'),e=end(H-14.75,'aaa'),ends=[...W.p,...e.p,{a:-H,b:-H+1.55},{a:H-1.55,b:H}],gb=[...W.b,...e.b].map(q=>gw((q.a+q.b)/2));
  // north: pavilion, narrow bay, five bays, narrow bay, pavilion
  {const b=[...W.b,...e.b],p=[...ends,{a:-H+14.75,b:-H+16.05},{a:H-16.05,b:H-14.75}],c=-H+16.05,q=[...gb];for(const s of[-1,1]){b.push(s<0?{a:c,b:c+1.9,t:'n'}:{a:-c-1.9,b:-c,t:'n'});p.push(s<0?{a:c+1.9,b:c+3,}:{a:-c-3,b:-c-1.9})}
   let u=c+3;const w=(-2*(c+3)-3.6)/5;for(let i=0;i<5;i++){b.push({a:u,b:u+w,t:'r'});q.push(gw(u+w/2));u+=w;if(i<4){p.push({a:u,b:u+.9});u+=.9}}front(M4(mid,z0,PI),PI,H,b,p,q,[])}
  // south: the same pavilions, one bay either side of the frontispiece, three bays over it
  {const f=v=>v-mid,b=[...W.b,...e.b],p=[...ends,{a:-H+14.75,b:f(83.3)},{a:f(109.7),b:H-14.75},{a:f(86.8),b:f(88.6),lo:false},{a:f(103.4),b:f(105.2),lo:false}],m1=f(85.05),m2=f(107.45);b.push({a:f(83.3),b:f(86.8),t:'r'},{a:f(105.2),b:f(109.7),t:'r'});
   for(const d of[-4.6,0,4.6]){const l=f(cx+d)-1.85+(d<0?-.95:0),r=f(cx+d)+1.85+(d>0?.95:0);b.push({a:d<0?f(88.6):l,b:d>0?f(103.4):r,t:'t'})}for(const d of[-2.3,2.3])p.push({a:f(cx+d)-.45,b:f(cx+d)+.45,lo:false});
   front(M4(mid,z1,0),0,H,b,p,[...gb,{u:m1,hw:.55,y0:3.3,y1:4.5},{u:m2,hw:.55,y0:3.3,y1:4.5}],[[f(86.8),f(105.2)]])}
  addSolid(R,L-7,T)}
 // ---- mouldings: base, string cornice, entablature with its modillions, copper gutter and cresting
 course(R,L-.2,.75,.12,smooth);course(R,2.85,.26,.16,smooth);course(R,B-.32,.2,.14,smooth);course(R,B-.12,.2,.28,smooth);course(R,S2-.75,.3,.2,smooth);course(R,S2-.45,.25,.42,smooth);course(R,S2-.2,.2,.3,smooth);
 course(R,23.65,.14,.24,smooth);course(R,23.79,.45,.16);course(R,24.24,.16,.3,smooth);course(R,24.62,.34,.85,smooth);course(R,24.4,.24,.4);course(R,24.96,.62,1.02,copper);course(R,25.5,.1,1.08,copper);
 far(260,()=>{const Q=[];for(let x=x0-.4;x<=x1+.4;x+=.62)Q.push([x,24.51,z0-.6,0],[x,24.51,z1+.6,0]);for(let z=z0-.4;z<=z1+.4;z+=.62)Q.push([x0-.6,24.51,z,PI/2],[x1+.6,24.51,z,PI/2]);inst(new THREE.BoxGeometry(.24,.2,.46),smooth,Q);crest(R,25.58,.98)});
 const p=hip(x0,x1,z0,z1,E,T-E);
 // ---- copper dormers (four on the north slope, three on the south) and the four stone chimneys, placed from the aerial photo
 const top=z=>E+(z<31?z-z0+.9:z1+.9-z)*p;
 for(const[x,s]of[[89.65,-1],[95.85,-1],[102.2,-1],[107.3,-1],[89.65,1],[95.85,1],[102.2,1]]){const w=x>107?2.6:3.7,zf=s<0?24.6:36.4,zk=zf-s*3.6,y0=top(zf),y1=top(zk)+.15;box(w,y1-y0+.6,3.6,copper,x,y0-.6,(zf+zk)/2);box(w+.35,.14,4,copper,x,y1,(zf+zk)/2);box(w-.4,y1-y0-.35,.05,pane,x,y0+.2,zf+s*.02);for(const q of[-1,0,1])box(.09,y1-y0-.35,.09,copper,x+q*w*.27,y0+.2,zf+s*.03)}
 for(const x of[81.9,109.9])for(const z of[26.1,34.6]){const y=top(z);box(1.25,3.6,2,lime,x,y-.6,z);box(1.45,.2,2.2,smooth,x,y+2.6,z);box(1.55,.2,2.3,smooth,x,y+3,z);box(1,.2,1.75,dark,x,y+3.12,z)}
 // ---- the frontispiece. Ground storey: rusticated piers between three doorways, lanterns, the panelled band with the three seals
 const zf=z1+.4,zb=z1-1,PR=[[xa,90.25],[92.55,94.85],[97.15,99.45],[101.75,xb]],yd=Y0+DH;
 for(const s of[-1,1])box(1.5,S2-L+.4,.55,lime,cx+s*8.45,L-1,z1-.02);
 for(const[a,b]of PR)box(b-a,B-L+1,1.3,lime,(a+b)/2,L-1,zf-.65);
 box(xb-xa,B-yd,1.3,lime,cx,yd,zf-.65);box(xb-xa+.5,.28,1.65,smooth,cx,B-.28,zf-.62);box(xb-xa+.2,.45,.12,smooth,cx,F,zf);
 far(140,()=>{for(let y=Y0+.55;y<yd-.1;y+=.56)for(const[a,b]of PR)box(b-a,.032,.014,joint,(a+b)/2,y,zf);
  box(xb-xa+.24,.24,.22,smooth,cx,yd+.12,zf);box(xb-xa+.12,.1,.14,smooth,cx,yd+.02,zf);
  for(const s of[-1,1])for(const[q,w]of[[6.75,1.5],[2.35,2.1]])for(const[ww,h,y,dx]of[[w,.05,yd+.55,0],[w,.05,yd+1.3,0],[.05,.8,yd+.55,w/2],[.05,.8,yd+.55,-w/2]])box(ww,h,.05,smooth,cx+s*q+dx,y,zf+.01);
  // the seals of King's College and of Columbia: a round relief of seated figures in a square frame with a scrolled top; the middle one is a taller oval
  for(const d of[-4.6,0,4.6]){const x=cx+d,m=!d,a=m?.46:.5,b=m?.66:.5,y=m?yd+1.18:yd+.95,z=zf+(m?.26:.06);
   if(!m){box(1.42,1.26,.12,lime,x,y-.63,z-.01);for(const s of[-1,1]){box(.16,1.2,.12,smooth,x+s*.62,y-.6,z+.06);box(.24,.12,.16,smooth,x+s*.62,y+.56,z+.06)}box(1.56,.12,.18,smooth,x,y+.64,z+.04)}else box(1.02,1.5,.34,lime,x,y-.8,z-.11);
   add(new THREE.CylinderGeometry(1,1,.06,32).rotateX(PI/2),joint,x,y,z+.045,{s:[a,b,1]});for(const[k,t]of[[1,.05],[.78,.022]])add(new THREE.TorusGeometry(1,t/a,6,32),smooth,x,y,z+.08,{s:[a*k,b*k,.5]});
   // Alma Mater, robed and seated, a child at either knee, in low relief
   const k=b/.5,sil=(L,d)=>{const e=[...L,...L.slice().reverse().map(([X,Y])=>[-X,Y])];plate((X,Y,Z)=>[x+X,y+Y,z+Z],0,e.map(([X,Y])=>[X*(m?.95:1),Y*k]),[],d+.03,.07+d,smooth)};
   sil([[.2,-.33],[.19,-.1],[.17,.12],[.14,.26],[.08,.33],[0,.35]],.03);sil([[.17,-.33],[.15,-.12],[.1,-.05],[.07,.08],[.1,.16],[.035,.19],[.04,.24],[.045,.29],[0,.32]],.07);
   for(const s of[-1,1])plate((X,Y,Z)=>[x+s*.255+X,y+Y,z+Z],0,[[-.06,-.3],[.05,-.3],[.045,-.1],[.03,-.06],[.035,.01],[-.03,.01],[-.03,-.06],[-.055,-.1]].map(([X,Y])=>[X,Y*k]),[],.07,.125,smooth);
   const yt=m?y+b-.04:y+.7;plate((X,Y,Z)=>[x+X,yt+Y,z+Z],0,[[-.4,0],[.4,0],[.42,.07],[.36,.13],[.28,.1],[.2,.15],[.19,.25],[.1,.3],[0,.4],[-.1,.3],[-.19,.25],[-.2,.15],[-.28,.1],[-.36,.13],[-.42,.07]],[],.12,.1,smooth);
   for(const q of[-2,-1,0,1,2])box(.02,.2,.03,lime,x+q*.055,yt+.06,z+.1,{rz:-q*.3});
   if(m)for(const s of[-1,1])for(const q of[-.4,-.1,.2])add(new THREE.SphereGeometry(.09,8,6),smooth,x+s*(a+.12-Math.abs(q)*.1),y+q,z+.05,{s:[.7,1.5,.7]})}});
 // the doors: oak leaves with eight panes over a sunk panel, a glazed transom, brass kick plates
 for(const d of[-4.6,0,4.6]){const x=cx+d,zd=zf-.8,hl=2.86;box(2.3,DH,.1,dark,x,Y0,zd-.2);box(2.3,.14,.2,wood2,x,Y0+hl+.02,zd);box(2.3,.12,.2,wood2,x,yd-.12,zd);box(.1,DH,.22,wood2,x,Y0,zd);box(2.1,1.04,.04,glass,x,Y0+hl+.16,zd);
  for(const s of[-1,1]){box(.12,DH,.22,wood2,x+s*1.09,Y0,zd);box(1.02,hl,.08,wood2,x+s*.54,Y0+.02,zd);box(.74,1.9,.04,glass,x+s*.54,Y0+.8,zd+.04)}
  far(120,()=>{for(const s of[-1,1]){box(.03,1.9,.03,wood2,x+s*.54,Y0+.8,zd+.06);for(let k=1;k<4;k++)box(.74,.035,.03,wood2,x+s*.54,Y0+.8+k*.475,zd+.06);box(.7,.36,.03,wood2,x+s*.54,Y0+.32,zd+.045);box(.9,.2,.02,brass,x+s*.54,Y0+.05,zd+.05);box(.035,.34,.05,brass,x+s*.1,Y0+1.1,zd+.08);
   for(const q of[.32,.76])box(.035,1.04,.03,wood2,x+s*q,Y0+hl+.16,zd+.04);for(const q of[.35,.7])box(1,.035,.03,wood2,x+s*.52,Y0+hl+.16+q,zd+.04)}})}
 for(const q of[-6.72,-2.3,2.3,6.72])lantern(cx+q,Y0+2.75,zf,0);
 txt(['HAMILTON'],.95,.13,cx-6.72,Y0+1.5,zf+.02,0,300,{color:'#2a2a26',font:'Arial,Helvetica,sans-serif',weight:'600'});
 // column storeys: the recess with three tiers of paired windows in each bay, four Ionic columns, the entablature with the name
 const CH=10.2;box(xb-xa,CH,.3,lime,cx,B,zb);for(const s of[-1,1])box(.3,CH,1.3,lime,cx+s*7.55,B,z1-.5);box(xb-xa,.2,1.3,lime,cx,B-.02,z1-.4);
 cols([-6.9,-2.3,2.3,6.9].map(d=>[cx+d,z1-.25]),.62,CH,lime,B);
 for(const d of[-4.6,0,4.6]){const x=cx+d,zw=zb+.16;for(const[y,h]of[[B+.35,1.85],[B+2.95,2.9],[B+7.2,2.55]]){box(2.25,h,.04,pane,x,y,zw);for(const q of[-.56,.56]){const k=h*(.3+.35*Math.abs(Math.sin(x*3+y*5+q*7)));box(1.02,k,.02,blind,x+q,y+h-k,zw+.025)}box(2.65,.16,.14,smooth,x,y-.16,zw+.02);box(2.65,.14,.14,smooth,x,y+h,zw+.02);for(const s of[-1,1])box(.18,h,.16,smooth,x+s*1.2,y,zw+.03);box(.16,h,.14,sash,x,y,zw+.03);for(const s of[-1,1]){box(.07,h,.07,sash,x+s*1.07,y,zw+.03);box(.95,.07,.07,sash,x+s*.56,y,zw+.03)}box(2.25,.07,.07,sash,x,y+h*(h>2.8?.42:.5),zw+.03)}
  box(2.5,.6,.06,smooth,x,B+2.27,zw);box(2.5,.95,.06,hbrick,x,B+6.03,zw);box(.42,.42,.04,smooth,x,B+6.3,zw+.04,{rz:PI/4});for(const s of[-1,1])box(.34,CH-.3,.12,lime,x+s*1.5,B,zb+.18);
  // the pale iron balcony in front of the middle window
  far(120,()=>{for(const yy of[B+2.95,B+3.35,B+3.75])box(2.3,.045,.045,sash,x,yy,zw+.22);for(let k=0;k<=14;k++){box(.025,.8,.025,sash,x-1.15+k*2.3/14,B+2.95,zw+.22);if(k<14)add(new THREE.TorusGeometry(.065,.012,4,10),sash,x-1.07+k*2.3/14,B+3.55,zw+.22)};for(const s of[-1,1])box(.035,.035,.2,sash,x+s*1.15,B+3.75,zw+.12)})}
 const ye=entab(xa-.1,xb+.1,zb+.2,zf-.05,B+CH,.8,lime);box(xb-xa+.6,.1,1.5,lime,cx,ye,zf-.75);
 txt(['HAMILTON'],5.2,.66,cx,B+CH+1.23,zf-.022,0,190);
 far(120,()=>{const yn=B+CH+1.22;for(const s of[-1,1]){add(new THREE.SphereGeometry(.26,12,10),smooth,cx+s*2.75,yn,zf-.02,{s:[.8,1.15,.6]});add(new THREE.CylinderGeometry(.3,.3,.1,16).rotateX(PI/2),smooth,cx+s*7.0,yn,zf-.02);add(new THREE.SphereGeometry(.12,10,8),smooth,cx+s*7.0,yn,zf+.03)}
  // brick strips beside the columns; the flanking piers have a sunk panel, pointed at each end, with a diamond in the middle
  const zp=z1+.255;for(const s of[-1,1]){box(.46,S1-B,.06,hbrick,cx+s*7.98,B,zp);const x=cx+s*8.62,P=(X,Y,Z)=>[x+X,Y,zp+Z];
   for(const q of[-1,1])box(.045,3.1,.05,smooth,x+q*.4,B+1.1,zp+.01),box(.045,3.1,.05,smooth,x+q*.4,B+6,zp+.01);for(const[y,u]of[[B+.75,1],[B+9.15,-1]])plate(P,0,[[-.4,y],[.4,y],[0,y+u*.5]].sort((a,b)=>u>0?0:0),[],.06,.04,smooth);
   plate(P,0,[[-.42,B+5.1],[0,B+4.6],[.42,B+5.1],[0,B+5.6]],[[[-.28,B+5.1],[0,B+4.77],[.28,B+5.1],[0,B+5.43]]],.06,.05,smooth);plate(P,0,[[-.16,B+5.1],[0,B+4.91],[.16,B+5.1],[0,B+5.29]],[],.05,.04,smooth)}});
 // ---- the stoop: the ramp's picket rail, bins beside the middle door
 far(160,()=>{const PK=[],rl=(a,b)=>{for(const k of[.1,.95])bar([a[0],a[1]+k,a[2]],[b[0],b[1]+k,b[2]],.024,iron);const n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.14));for(let i=0;i<=n;i++){const t=i/n;PK.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+.5,a[2]+(b[2]-a[2])*t])}};
  rl([104.45,Y0,40.95],[111.6,F,40.95]);rl([104.45,Y0,41.55],[104.45,Y0,40.95]);rl([101.2,Y0,41.55],[104.45,Y0,41.55]);inst(new THREE.BoxGeometry(.018,.92,.018),iron,PK);
  for(const s of[-1,1]){cyl(.27,.23,.82,iron,cx+s*2.3,Y0,zf+.5,14);cyl(.29,.29,.04,iron,cx+s*2.3,Y0+.82,zf+.5,14)}});
 solid(104.4,111.6,40.85,41.05,L-1,L+2.2);solid(101.2,104.5,41.5,41.62,L-1,L+2.2);
 // ---- the low link to Hartley on Amsterdam Avenue
 {const lk={kind:4,color:LC,seed:13,fh:3,bay:3.2,n:2};run([121.4,47],[121.4,z1],L-1,4,lk,L+.6);run([x1,z1],[x1,47],L-6,4,lk,L+.2);froof([[121.4,z1],[x1,z1],[x1,47],[121.4,47]],3.7,{color:[.3,.3,.29]});box(.5,.4,7.9,lime,121.35,3.6,43.05);box(.5,.4,7.9,lime,x1+.05,3.6,43.05);addSolid([[121.4,z1],[x1,z1],[x1,47],[121.4,47]],L-7,4)}
 flush()}
