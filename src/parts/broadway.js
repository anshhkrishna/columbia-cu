// Broadway from 112th to 121st Street: the roadway and its markings, the planted malls down the middle with their concrete walls,
// rounded ends and benches, the subway gratings, traffic signals, signs and lamps at every crossing, the east pavement along
// Columbia (the 116th Street subway stairs, bus shelter, news stand, farmers' market) and the west pavement south of 116th.
// The planting, chains, stair boards, drums, news boxes and the no-turn sign follow photographs of 2015, 2023 and 2024.
// Kerbs, crossings, stop lines, malls, gratings, tents and sidewalk sheds are measured from the 2024 orthophoto. Where a hydrant,
// bin, parking sign or bicycle ring stands exactly is a guess: they are spaced as the city spaces them.
import {THREE,add,box,cyl,solid,addSolid,inst,far,stone,plain,groundAt} from '../kit.js';
import {steel,conc,kerbM,woodD,soil,canvasW,canvasB,canvasY,pic,mast,head,ped,button,twin,post,subway,shelter,newsstand,link,mailbox,news,hydrant,bin,ring,pit,tent,shed,blades,shrubs,chain,seatB,lampPole} from './broadway-kit.js';
const P=Math.PI,gy=(x,z)=>groundAt(x,z).h;
// ---- the lines everything hangs on: west kerb, the mall's two edges and middle, east kerb, Columbia's wall
const KW=-146.6,MW=-134.7,ME=-128.1,MX=(MW+ME)/2,MR=(ME-MW)/2,KE=-116.55,WL=-108;
// the street grade. The survey grid wobbles by up to three metres here (trees and trucks read as ground), so it is smoothed
// along the avenue: 5 cm units, a pair (x -145, x -115) for every 5 m from z -420 to 345
const GR=[-215,-272,-210,-269,-206,-265,-203,-261,-201,-256,-200,-251,-199,-246,-198,-241,-197,-236,-196,-231,-195,-227,-195,-224,-195,-221,-195,-219,-196,-216,-196,-213,-197,-209,-197,-205,-197,-202,-197,-198,-197,-194,-197,-190,-195,-185,-192,-179,-188,-173,-182,-166,-174,-159,-166,-152,-157,-146,-148,-140,-139,-136,-130,-131,-122,-127,-114,-123,-107,-119,-99,-115,-92,-111,-86,-106,-81,-101,-77,-97,-75,-92,-73,-87,-71,-81,-69,-76,-65,-71,-61,-66,-55,-61,-50,-57,-44,-52,-39,-47,-35,-42,-31,-36,-28,-31,-25,-27,-22,-23,-20,-19,-18,-16,-16,-13,-14,-11,-12,-9,-10,-8,-9,-7,-8,-6,-8,-6,-8,-7,-8,-7,-8,-8,-9,-9,-10,-10,-11,-12,-12,-13,-14,-15,-16,-18,-18,-20,-21,-23,-23,-25,-26,-28,-29,-31,-31,-33,-34,-36,-37,-38,-40,-41,-43,-43,-46,-46,-49,-48,-52,-51,-55,-53,-58,-56,-61,-58,-63,-61,-66,-63,-68,-66,-71,-68,-73,-71,-76,-73,-78,-75,-80,-77,-82,-78,-83,-79,-84,-79,-85,-78,-86,-78,-86,-77,-86,-78,-86,-79,-86,-80,-86,-81,-85,-83,-85,-85,-85,-87,-85,-90,-84,-93,-84,-97,-83,-100,-83,-101,-82,-101,-82,-100,-81,-97,-81,-95,-82,-92,-83,-91,-84,-92,-86,-96,-97,-103,-100,-105,-102,-108,-105,-111,-108,-114,-110,-117,-113,-120,-116,-123,-119,-126,-123,-129,-127,-133,-131,-136,-135,-141,-139,-145,-144,-149,-148,-154,-152,-158,-157,-162,-160,-166,-163,-169,-166,-171,-168,-173,-170,-174,-171,-175,-172,-176,-173,-177,-173,-177,-174,-177,-175,-178,-175,-178,-176,-179];
export const level=(()=>{const L=[];for(let i=0;i<GR.length/2;i++){const z=-420+i*5,a=GR[i*2]/20,b=GR[i*2+1]/20,e=z>192?1:0;for(let x=-145-5*e;x<=-115+5*e;x+=5)L.push([x-.1,z-.1,x+.1,z+.1,a+(b-a)*(x+145)/30])}return L})();
// crossings. n: north and s: south zebra, tn: tip of the mall that ends north of the crossing, ts: tip of the one that starts south of it, m: side street [z0,z1], w/e: it opens west/east
const X=[{st:'121',n:[-408,-403],s:[-393,-388],tn:-402.5,ts:-393.6,m:[-402.6,-393.4],w:1,e:1},{st:'120',n:[-328,-322.8],s:[-303.2,-297.6],tn:-323.4,ts:-303.5,m:[-322.5,-303.6],w:1,e:1},
 {st:'119',n:[-247.1,-242.5],s:[-234.4,-229.7],tn:-243.6,ts:-234.2},{n:[-167.9,-163.1],s:[-153.4,-148.6],tn:-163.4,ts:-154.4},
 {st:'116',n:[-9.5,-3.4],s:[14.8,19.7],tn:-3.6,ts:14.2,m:[-3.1,15.9],w:1},{st:'115',n:[82.3,87.1],s:[96.8,101.6],tn:86.4,ts:96.7,m:[87.3,96.2],w:1},
 {st:'114',n:[161.4,166],s:[177,181.6],tn:166.4,ts:176.8,m:[166.7,176.6],w:1,e:1},{st:'113',n:[242,247],s:[256.7,261.7],tn:246.8,ts:257,m:[247.2,256.5],w:1,e:1},{st:'112',n:[321.9,326.7],s:[335.9,340.5],tn:325.6,ts:336,m:[327,336],w:1,e:1}];
// the malls: [north tip, south tip, planted from, to, kind]. kind 1 = lawn, 0 = shrubs
const CUT=t=>t===-90||t===-105.4||t===-420,MALL=[[-420,-402.5,-420,-408.6,0],[-393.6,-323.4,-387,-331,0],[-303.5,-243.6,-297,-248.4,1],[-234.2,-163.4,-228.6,-169.2,1],[-154.4,-105.4,-148.6,-105.6,0],[-90,-3.6,-89.9,-11.6,0],[14.2,86.4,18.7,81.4,0],[96.7,166.4,107.4,154.6,0],[176.8,246.8,183.6,239.8,0],[257,325.6,262.2,318.6,0]];
const GATE=[-101.2,-96.4],SUBX=[-114.95,-112.85],SUB=[[-33.4,-27.4,1],[-18.4,-12.4,-1],[55.6,61.6,1]];
// ventilation gratings and hatches in the malls [x0,x1,z0,z1]
const VENT=[[-133.4,-130.4,19,29.9],[-133.4,-130.4,30.3,42.3],[-133.4,-129.6,-38.5,-34.9],[-133.7,-129.9,-251.9,-248.7],[-133.1,-129.9,-171.6,-169.4],[-133.9,-130.6,-107.6,-105.8]];
const PITE=[-388,-378,-366,-351,-342,-333,-268.5,-261,-252.7,-223,-216,-208,-192,-172,-159,-146,-137,-125,-114,-105,-91,-67,-57,-46,35.1,45,76,114,127,137,147,195,206,217,224,231,271,279,288,296,306,316],PITW=[61,67,76,108,118,130,143,159,266,277,303,318,212];
const inCore=z=>z>-319&&z<189;
const pav=side=>{const L=[];let a=-420;for(const c of X)if(c.m&&(side<0?c.w:c.e)){L.push([a,c.m[0]]);a=c.m[1]}L.push([a,340]);return L};
const TENT=[[105.5,0],[109.3,0],[130.6,2],[133.8,0],[140.3,1],[143.5,0],[151,0],[160,0]];

export function paint(g,{R,Gs,Br,Gn,As,Wt,Cn}){
 const rr=(c,x0,z0,x1,z1,r)=>{g.fillStyle=c;g.beginPath();g.roundRect(x0,z0,x1-x0,z1-z0,r);g.fill()};
 R(As,KW,-420,KE,340);
 // pavements: concrete out to a granite kerb, the corners rounded. (Barnard's side between 116th and 120th is painted by barnard-gates.)
 for(const[a,b]of pav(-1))if(!(a>-310&&b<0)){R(As,-152,a-6,KW,a);R(As,-152,b,KW,b+6);R(As,KW-3.2,a,KW,a+3.2);R(As,KW-3.2,b-3.2,KW,b);rr(Gn,-158,a,KW,b,3.2);rr(Cn,-158,a-.01,KW-.3,b,3)}
 R(As,-152,-3.1,KW,15.9);R(As,-152,-322.5,KW,-303.6);rr(Gn,-153,4.6,-147.2,8.2,[0,1.7,1.7,0]);rr(Cn,-153,4.85,-147.45,7.95,[0,1.5,1.5,0]);
 for(const z of[-303.6,-3.1]){const s=z<-100?1:-1;g.fillStyle=As;g.beginPath();g.moveTo(KW+.1,z);g.lineTo(KW-2.4,z);g.arc(KW-2.4,z+s*2.4,2.4,-s*P/2,0,s<0);g.lineTo(KW+.1,z);g.fill()}
 for(const[a,b]of pav(1)){if(b<330)R(As,KE,b,WL,b+3);if(a>-400)R(As,KE,a-3,WL,a);R(As,KE,a,KE+3.2,a+3.2);R(As,KE,b-3.2,KE+3.2,b);rr(Gn,KE,a,WL+3,b,[3.2,0,0,3.2]);rr(Cn,KE+.3,a,WL,b,[3,0,0,3])}
 for(const c of X)if(c.m&&c.e)R(As,KE,c.m[0],WL,c.m[1]);
 // brick: round the 116th Street gate, opposite Earl Hall, and at the 115th Street gate by Lerner
 for(const[a,b]of[[-102.4,-95.1],[-35.9,44.5],[87.6,97.3]])R(Br,KE+.3,a,WL,b);
 // zebras, stop lines, lane lines, side-street zebras
 const bars=(x0,x1,z0,z1,n=Math.round((x1-x0)/1.07))=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;R(Wt,x-.15,z0+.2,x+.15,z1-.2)}},barz=(x0,x1,z0,z1)=>{const n=Math.round((z1-z0)/1.05);for(let i=0;i<n;i++){const z=z0+(z1-z0)*(i+.5)/n;R(Wt,x0+.2,z-.15,x1-.2,z+.15)}};
 for(const[a,b]of X.flatMap(c=>[c.n,c.s]).concat([GATE]))if(inCore(a)){bars(KW+.3,MW-.35,a,b);a>-10&&a<15?bars(-127.45,-116.45,a,b,11):bars(ME+.35,KE-.3,a,b)}
 for(const c of X){const a=c.n[0],b=c.s[1];if(inCore(a))R(Wt,KW+2.2,a-3,MW-.2,a-2.45);if(inCore(b))R(Wt,ME+.2,b+2.45,KE-2.2,b+3)}
 R(Wt,KW+2.2,-107.4,MW-.2,-106.85);R(Wt,ME+.2,-90.5,KE-2.2,-89.95);
 for(const c of X)if(c.m&&inCore(c.m[0])){if(c.w&&c.st!=='116')barz(-151.9,-147.3,c.m[0]+.3,c.m[1]-.3);if(c.e)barz(-115.4,-109.4,c.m[0]+.3,c.m[1]-.3)}
 barz(-151.9,-147.3,-322.2,-304);barz(-151.9,-147.3,-2.8,4.3);barz(-151.9,-147.3,8.5,15.3);
 {let a=-420;const S=[...X.map(c=>[c.n[0]-3,c.s[1]+3]),[-107.5,-90],[345,345]].sort((p,q)=>p[0]-q[0]);for(const[e,n]of S){if(e>a)for(let z=Math.max(a,-318);z<Math.min(e,189);z+=10)for(const x of[-141.8,-138.35,-124.85,-121.45])R(Wt,x-.06,z,x+.06,Math.min(e,z+3));a=n}}
 // the malls, their ends rounded; planted beds under the soil, lawns green
 for(const[a,b,p,q,k]of MALL){const r0=CUT(a)?0:3.3,r1=CUT(b)?0:3.3,sh=(c,i)=>rr(c,MW+i,a+(r0?i:0),ME-i,b-(r1?i:0),[r0&&r0-i,r0&&r0-i,r1&&r1-i,r1&&r1-i]);sh(Gn,0);sh(Cn,.3);if(k)R(Gs,MW+.35,p+.3,ME-.35,q-.3)}
 R(Gn,MW,-105.6,ME,-89.8);R(Cn,MW+.3,-105.6,ME-.3,-89.8);
 for(const[x0,x1,z0,z1]of VENT)R(Cn,x0-.2,z0-.2,x1+.2,z1+.2);
 for(const z of PITE)R(Gn,-115.2,z-1.05,-113.6,z+1.05);
}
export const places=[['Broadway malls',MX,-60,14,'The planted malls lie over the city\'s first subway, dug along Broadway from 1900 to 1904. The long gratings in them let the tunnel breathe.'],
 ['116th Street station',-113.9,-22.9,9,'Stairs to the 1 train at 116th Street–Columbia University, opened on 27 October 1904.'],
 ['Greenmarket',-113.5,134,16,'The Columbia Greenmarket: farm stands along Broadway between 114th and 115th Streets, on Thursdays and Sundays.']];
export const stops=[['Broadway mall',MX,-98.8,0],['116th Street station',-111,-9.5,2.9]];

// ---- a flat strip laid on the road along a line of points
const strip=(pts,w,m,dy=.022)=>{const V=[],I=[],Q=[];for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/2.5));for(let k=0;k<n;k++)Q.push([a+(c-a)*k/n,b+(d-b)*k/n])}Q.push(pts[pts.length-1]);
 Q.forEach((q,i)=>{const p=Q[Math.max(0,i-1)],r=Q[Math.min(Q.length-1,i+1)],l=Math.hypot(r[0]-p[0],r[1]-p[1])||1,nx=-(r[1]-p[1])/l*w/2,nz=(r[0]-p[0])/l*w/2;for(const s of[1,-1]){const x=q[0]+s*nx,z=q[1]+s*nz;V.push(x,gy(x,z)+dy,z)}if(i){const b=i*2;I.push(b-2,b-1,b,b,b-1,b+1)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){const x=g.index.array;for(let i=0;i<x.length;i+=3){const t=x[i];x[i]=x[i+1];x[i+1]=t}g.computeVertexNormals()}return add(g,m,0,0,0,{noShadow:true})};
const yl=stone(3,'#b98a1e',{k:.5,bump:.1}),wt=stone(3,'#cfcfca',{k:.4,bump:.1}),tact=stone(3,'#74402f',{k:.5,bump:.3}),grate=plain('#33383a',.6,.5),pitM=plain('#0b0c0d',.95,0),man=plain('#2b2d2e',.7,.5);
let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;

export default function build(){
 // ================= markings the ground picture cannot hold: yellow edge lines, and the zebras where that picture is coarse =================
 for(const[a,b]of MALL)for(const x of[MW-.32,ME+.32])strip([[x,a+(CUT(a)?-.1:3.3)],[x,b-(CUT(b)?-.1:3.3)]],.11,yl);
 for(const x of[MW-.32,ME+.32]){strip([[x,-105.3],[x,-101.8]],.11,yl);strip([[x,-95.8],[x,-90.1]],.11,yl)}
 for(const[a,b]of MALL)for(const[t,s]of[[a,-1],[b,1]]){if(CUT(t))continue;const Q=[];for(let i=0;i<=12;i++){const f=i*P/12;Q.push([MX+Math.cos(f)*(MR+.32),t-s*3.3+s*Math.sin(f)*3.62])}strip(Q,.11,yl)}
 // the painted loop beside the mall north of 118th Street
 for(const d of[0,.28]){const Q=[],x0=-127.6+d,x1=-125-d,xc=(x0+x1)/2,r=(x1-x0)/2,z0=-206.6+d,z1=-191.1-d;for(let i=0;i<=8;i++)Q.push([xc-Math.cos(i*P/8)*r,z0+r-Math.sin(i*P/8)*r]);for(let i=0;i<=8;i++)Q.push([xc+Math.cos(i*P/8)*r,z1-r+Math.sin(i*P/8)*r]);Q.push(Q[0]);strip(Q,.1,yl)}
 {const Z=(x0,x1,z0,z1,n=Math.round((x1-x0)/1.07))=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;strip([[x,z0],[x,z1]],n===11&&x1<-116?.54:.46,wt)}},S=(x0,x1,z0,z1)=>{const n=Math.round((z1-z0)/1.05);for(let i=0;i<n;i++){const z=z0+(z1-z0)*(i+.5)/n;strip([[x0,z],[x1,z]],.46,wt)}};
  // the paint itself, crisp up close (the ground picture carries it on the map and from far off)
  far(450,()=>{for(const[a,b]of X.flatMap(c=>[c.n,c.s]).concat([GATE])){Z(KW+.3,MW-.35,a,Math.min(b,340));if(a>-10&&a<15)Z(-127.45,-116.45,a,b,11);/* in step with the two stripes college-walk.js paints by the kerb */else Z(ME+.35,KE-.3,a,Math.min(b,340))}
   for(const c of X){strip([[KW+2.2,c.n[0]-2.7],[MW-.2,c.n[0]-2.7]],.5,wt);if(c.s[1]<330)strip([[ME+.2,c.s[1]+2.7],[KE-2.2,c.s[1]+2.7]],.5,wt);
    if(c.m){if(c.w&&c.st!=='116')S(-151.9,-147.3,c.m[0]+.3,c.m[1]-.3);if(c.e)S(-115.4,-109.4,c.m[0]+.3,c.m[1]-.3)}}
   S(-151.9,-147.3,-2.8,4.3);S(-151.9,-147.3,8.5,15.3);strip([[KW+2.2,-107.1],[MW-.2,-107.1]],.5,wt);strip([[ME+.2,-90.2],[KE-2.2,-90.2]],.5,wt);
   let a=-385;const E=[...X.map(c=>[c.n[0]-3,c.s[1]+3]),[-107.5,-90],[345,345]].filter(e=>e[0]>-385).sort((p,q)=>p[0]-q[0]);for(const[e,n]of E){for(let z=a;z<e-1;z+=10)for(const x of[-141.8,-138.35,-124.85,-121.45])strip([[x,z],[x,Math.min(e,z+3)]],.12,wt);a=n}})}
 // red pads where the zebras meet the malls and the east kerb
 far(140,()=>{for(const[a,b]of X.flatMap(c=>[c.n,c.s]).concat([GATE]))if(b<340)for(const x of[MW+.65,ME-.65,KE+.65])strip([[x,a+1],[x,b-1]],.6,tact,.018)});

 // ================= granite kerbs, a little proud of the pavement =================
 {const K=(x,d,a,b)=>{const n=Math.max(1,Math.round((b-a)/2.5));for(let i=0;i<n;i++){const z0=a+(b-a)*i/n,z1=a+(b-a)*(i+1)/n,ya=gy(x,z0),yb=gy(x,z1);box(.18,.34,Math.hypot(z1-z0,yb-ya)+.01,kerbM,x+d*.09,(ya+yb)/2-.26,(z0+z1)/2,{rx:Math.atan2(ya-yb,z1-z0),noShadow:true})}};
  const cut=(L,Z)=>Z.reduce((A,[p,q])=>A.flatMap(([a,b])=>q<=a||p>=b?[[a,b]]:[[a,p],[q,b]].filter(e=>e[1]-e[0]>.5)),L),zb=X.flatMap(c=>[c.n,c.s]).concat([GATE]);
  for(const[a,b]of cut(pav(1).map(([a,b])=>[a+3,b-3]),[...zb,[-10,22]]))K(KE,1,a,b);
  // the rounded corners, dropped nearly flush for the crossings
  for(const[s,L]of[[1,pav(1)],[-1,pav(-1).filter(p=>!(p[0]>-310&&p[1]<0))]])for(const[a,b]of L)for(const[t,q]of[[a,1],[b,-1]]){if(t<=-420||t>=340)continue;const x0=s>0?KE:KW,Q=[[x0+s*.13,t+q*6],[x0+s*.13,t+q*3.2]];for(let i=1;i<=8;i++){const f=i*P/16;Q.push([x0+s*(3.2-Math.cos(f)*3.07),t+q*(3.2-Math.sin(f)*3.07)])}Q.push([x0+s*8.4,t+q*.13]);strip(Q,.26,kerbM,.045)}
  for(const[a,b]of cut(pav(-1).filter(p=>!(p[0]>-310&&p[1]<0)).map(([a,b])=>[a+3,b-3]),zb))K(KW,-1,a,b)}

 // ================= the malls =================
 const wall=(x,a,b,w,h,m=conc)=>{const n=Math.max(1,Math.round((b-a)/2.5));for(let i=0;i<n;i++){const z0=a+(b-a)*i/n,z1=a+(b-a)*(i+1)/n,ya=gy(x,z0),yb=gy(x,z1);box(w,h+.4,Math.hypot(z1-z0,yb-ya)+.015,m,x,(ya+yb)/2-.4,(z0+z1)/2,{rx:Math.atan2(ya-yb,z1-z0)})}};
 const H=.44,seat=(z,s)=>{for(const x of[MX-1.45,MX+1.45])seatB(x,z,s>0?0:P,2.5)};
 // the low concrete bastion at a rounded end; s=+1 at a south tip
 const nose=(t,s)=>{const r=2.86,th=.42,h=.82,a0=P/2-.92,a1=P/2+.92,c=t-s*3.3,S=new THREE.Shape();S.absarc(0,0,r,a0,a1,false);S.absarc(0,0,r-th,a1,a0,true);S.closePath();const y=gy(MX,t-s);
  const g=new THREE.ExtrudeGeometry(S,{depth:h+.4,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:9}).rotateX(P/2);g.translate(0,h+.4,0);
  // round the shading of the curved faces
  {const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const l=Math.hypot(p.getX(i),p.getZ(i)),u=p.getX(i)/l,w=p.getZ(i)/l,d=n.getX(i)*u+n.getZ(i)*w;if(Math.abs(d)>.95)n.setXYZ(i,u*Math.sign(d),0,w*Math.sign(d))}}
  add(g,conc,MX,y-.4,c,{s:[1,1,s]});
  for(let i=0;i<4;i++){const p=a0+(a1-a0)*i/4,q=a0+(a1-a0)*(i+1)/4,A=(e,k)=>[MX+Math.cos(e)*k,c+s*Math.sin(e)*k];addSolid([A(p,r),A(q,r),A(q,r-th),A(p,r-th)],y-1,y+h)}
  far(80,()=>box(.5,.1,.04,pitM,MX,y+.02,t-s*.41))};
 for(const[a,b,p,q,k]of MALL){
  if(!CUT(a))nose(a,-1);if(!CUT(b))nose(b,1);
  const h=k?.3:H;wall(MW+.17,p,q,.3,h);wall(ME-.17,p,q,.3,h);for(const z of[p+.15,q-.15]){const y0=Math.min(gy(MW,z),gy(ME,z)),y1=Math.max(gy(MW,z),gy(ME,z));box(MR*2-.05,h+.4+y1-y0,.3,conc,MX,y0-.4,z)}
  for(let z=p;z<q-.1;z+=8){const e=Math.min(q,z+8),y=gy(MX,(z+e)/2);solid(MW,ME,z,e,y-1.5,y+h+.12)}
  if(!k){strip([[MX,p+.2],[MX,q-.2]],MR*2-.6,soil,H-.09);
   // planting, as in the 2024 photographs: broad yews shoulder to shoulder, broken by lower shrubs and ground cover, none over the gratings
   const L=[],free=(x,z,r)=>!VENT.some(v=>x>v[0]-r&&x<v[1]+r&&z>v[2]-r&&z<v[3]+r),put=(x,z,a,h,b,c)=>{if(free(x,z,.8*Math.max(a,b)))L.push([x,gy(x,z)+H-.12,z,a,h,b,c]);else for(const s of[-1,1]){const e=MX+s*(MR-.72);if(free(e,z,.25))L.push([e,gy(e,z)+H-.12,z,.34,.4,.7,c>1?c:2])}};
   for(let z=p+1.3;z<q-1;){const d=Math.sin(z*.17)+Math.sin(z*.071+2)+rn()*.7-.2;
    if(d>-.15){const a=1.15+rn()*.4;put(MX+(rn()-.5)*2,z,a*1.25,.95+rn()*.4,a,rn()<.7?0:1);if(rn()<.6)put(rn()<.5?MW+1.15:ME-1.15,z+1,.6,.45+rn()*.2,.8,2);z+=a*1.45}
    else{const a=.75+rn()*.25,c=rn();for(const s of[-1,1])put(MX+s*(1.15+rn()*.4),z+rn()*.6,a+.15,s>0===c<.5?.4+rn()*.15:.7+rn()*.3,a,c<.16?3:c<.26?4:c<.7?2:1);z+=a*1.6}}
   for(let z=p;z<q;z+=40)shrubs(L.filter(e=>e[2]>=z&&e[2]<z+40));
   for(const x of[MW+.46,ME-.46])chain(x,p+.4,q-.4,H-.1)}
 }
 for(const[z,s]of[[-408,1],[-297.55,-1],[-247.85,1],[-229.2,-1],[-168.6,1],[-149.2,-1],[-11,1],[82,1],[106.8,-1],[155.2,1],[183,-1],[240.4,1],[261.6,-1],[319.2,1],[-387.6,-1],[-330.4,1]])seat(z,s);
 // the crossing opposite Barnard's gate: benches down both sides and across the south end
 for(const x of[MW+.62,ME-.62])seatB(x,-93.1,x<MX?P/2:-P/2,3);for(const x of[MX-1.4,MX+1.4])seatB(x,-90.35,P,2.4);
 for(const x of[MW+.17,ME-.17])for(const[a,b]of[[-105.5,-101.6],[-95.6,-89.9]]){wall(x,a,b,.3,H);solid(x-.16,x+.16,a,b,gy(x,a)-1,gy(x,a)+H)}
 // gratings: a pale concrete frame, dark below, steel bars in bays
 for(const[x0,x1,z0,z1]of VENT){const xm=(x0+x1)/2,zm=(z0+z1)/2,L=z1-z0,ya=gy(xm,z0),yb=gy(xm,z1),rx=Math.atan2(ya-yb,L),ym=(ya+yb)/2+H-.02;
  for(const x of[x0-.1,x1+.1])box(.2,.5,L+.4,conc,x,ym-.46,zm,{rx});for(const[z,yy]of[[z0-.1,ya],[z1+.1,yb]])box(x1-x0,.5,.2,conc,xm,yy+H-.48,z);box(x1-x0,.02,L,pitM,xm,ym-.1,zm,{rx,noShadow:true});
  const n=Math.max(1,Math.round(L/2.2)),Y=z=>ya+(yb-ya)*(z-z0)/L+H-.07;for(let i=0;i<=n;i++){const z=z0+L*i/n;box(x1-x0,.09,.07,steel,xm,Y(z)-.02,z)}box(.07,.09,L,steel,xm,ym-.07,zm,{rx});
  far(90,()=>{const B=[];for(let z=z0+.09;z<z1;z+=.115)B.push([xm,Y(z)+.02,z]);inst(new THREE.BoxGeometry(x1-x0,.05,.014),grate,B);for(let x=x0+.2;x<x1;x+=.4)box(.012,.05,L,grate,x,ym-.05,zm,{rx})})}

 // ================= signals. Big crossings: a pole on each mall end reaching diagonally over the road, and one on the north-east and south-west corners. Broadway has the green =================
 for(const c of X){const o=c.m?c.st:null,E=KE+.75,W=KW-.75,zne=(c.m?c.m[0]:c.n[1])-1,zsw=(c.m?c.m[1]:c.s[0])+1;
  // north-east corner reaches west over the northbound lanes, south-west corner reaches east over the southbound lanes
  mast(E,zne,-1,0,6.6,0,'g',{big:o&&'b'+o,lampArm:[-1,0],st:c.st||null,ped:[[P/2,'hand'],[P,'walk']]});if(o==='116')head(E-.28,gy(E,zne)+4.1,zne,-P/2,'r');
  mast(W,zsw,1,0,6.6,P,'g',{big:o&&'b'+o,lampArm:[1,0],st:c.st||null,ped:[[-P/2,'hand'],[0,'walk']]});
  if(c.m){mast(MW+1.5,c.ts+1.75,-.8,-.6,7.6,P,'g',{lampArm:[-.8,-.6],nou:1,side:-P/2,ped:[[P/2,'hand'],[-P/2,'hand']]});mast(ME-1.5,c.tn-1.75,.8,.6,7.6,0,'g',{lampArm:[.8,.6],nou:1,side:P/2,ped:[[P/2,'hand'],[-P/2,'hand']]})}
  far(150,()=>{button(MW+.7,c.ts+2.4+(c.m?1.8:0),0);button(ME-.7,c.tn-2.4-(c.m?1.8:0),P)});
  // the other two corners: a short pole with hands
  for(const[x,z,r]of[[E,zsw,P/2],[W,zne,-P/2]]){if(o==='116'&&x===E){lampPole(x,14.6,-1,[[P/2,'hand'],[P,'walk']],o);continue}const y=gy(x,z);cyl(.055,.06,3.9,steel,x,y,z,10);cyl(.11,.13,.3,steel,x,y,z,10);ped(x-Math.sin(r)*.24,y+2.55,z,r+P,'hand');ped(x,y+2.55,z+(z===zsw?-.24:.24),z===zsw?P:0,'walk');solid(x-.1,x+.1,z-.1,z+.1,y-1,y+3);if(c.st)blades(x,y+3.52,z,c.st,c.m?(x===E?-1:1):0)}}
 mast(KE+.75,GATE[0]-.5,-1,0,6.4,0,'g',{lampArm:[-1,0],ped:[[P/2,'hand']]});mast(KW-.75,GATE[1]+.5,1,0,6.4,P,'g',{lampArm:[1,0],ped:[[-P/2,'hand']]});
 for(const z of[-370,-350,-286,-266,-209,-186,-126.5,-68,-46,52,127,142,207,225,284,302])twin(MX,z);

 // ================= the pavements =================
 subway(...SUBX,SUB);shelter(-115.35,-113.1,25,29.8);post(-115.75,23.6,[['bus',.42,.69]],P/2);
 newsstand(-115.3,-112.9,118.7,122.4);mailbox(-114.9,-19.35,P);news(-114.45,-26.85,0,'news1');news(-113.6,-26.85,0,'news2');news(-115.4,-5.15,P/2,'news1');news(-115.4,-5.85,P/2,'news2');hydrant(-115.75,-2.8);
 // the pad at the head of each stair, edged in yellow; a cellar grating by the kerb north of the brick
 for(const[a,b,d]of SUB){const h=d>0?a:b,x=(SUBX[0]+SUBX[1])/2,l=SUBX[0]-.05,e=SUBX[1]+.05,n=h-d*.18,f=h-d*1.5;strip([[x,n],[x,f]],e-l,kerbM,.02);for(const q of[l,e])strip([[q,n],[q,f]],.1,yl,.028);strip([[l-.05,f],[e+.05,f]],.1,yl,.03)}
 strip([[-115.1,-38.6],[-115.1,-36.6]],1.1,grate,.02);
 [11.8,12.65,13.5].forEach((z,i)=>bin(-115.1,z,i+1));[97.6,98.45,99.3].forEach((z,i)=>bin(-115.2,z,i+1));
 for(const[z,k]of TENT)tent(-113.85,z,[canvasW,canvasB,canvasY][k],Math.round(z));pic('mkt',1.5,.8,-115.36,gy(-115.4,107.4)+1.5,107.4,P/2,{back:.02});
 far(170,()=>{for(const z of PITE)pit(-114.4,z,1);for(const z of PITW)pit(-147.75,z,-1)});
 for(const z of[-406,-352,-282,-219,-131,-52,36,70,155.6,200,268,310])hydrant(KE+.75,z);for(const z of[-372,-338,64,112,152,246,288])hydrant(KW-.75,z);
 for(const c of X){bin(KE+1.5,(c.m?c.m[1]:c.s[1])+(c.st==='116'?8.6:2.4));if(!(c.n[0]>-302&&c.n[0]<-5))bin(KW-1.5,(c.m?c.m[0]:c.n[0])-2.2);if(c.m)bin(ME-1.2,c.tn-5.2)}
 for(const z of[39,40.6,42.2,65,67,186,188,266,-300,-298.5,-254,-200])ring(KE+.9,z);for(const z of[70,72,110,112.6,136,150,272,284,314,-334,-342])ring(KW-1,z);
 far(180,()=>{for(let z=-390;z<335;z+=24){if(X.some(c=>z>c.n[0]-6&&z<c.s[1]+6)||(z>-12&&z<30))continue;const k=Math.floor(z/24)%3===0?'nost':'meter';post(KE+.55,z,[[k,.3,.45]],P/2);if(z<-306||z>20)post(KW-.55,z+3,[[k,.3,.45]],-P/2)}post(KE+.55,-120,[['p25',.6,.78]],0);post(KW-.55,60,[['p25',.6,.78]],P)});
 link(-115.3,190.5);link(-147.9,154);
 // sidewalk sheds standing on the west side in the 2024 photograph
 shed(-153.4,-147.8,19.6,57.2);shed(-153.3,-148.7,183,241);shed(-153.3,-148.7,259.6,297.6);
 // manhole covers and drains
 far(110,()=>{const g=new THREE.CircleGeometry(.36,18).rotateX(-P/2);for(let z=-400,i=0;z<335;z+=23.7,i++)for(const x of[-143.4+(i%3)*2.1,-119.5-(i%4)*1.7])add(g,man,x,gy(x,z)+.026,z,{noShadow:true,rx:Math.atan2(gy(x,z-1)-gy(x,z+1),2)});
  for(const c of X)for(const x of[KW+.4,KE-.4]){const z=c.n[0]-1.2;strip([[x,z-.45],[x,z+.45]],.5,grate,.018);for(let i=0;i<5;i++)strip([[x-.2+i*.1,z-.4],[x-.2+i*.1,z+.4]],.05,pitM,.022)}});
}
