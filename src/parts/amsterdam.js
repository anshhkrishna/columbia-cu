// Amsterdam Avenue from 112th to 122nd Street: the roadway and its markings, kerbs, sidewalks, the road under the Revson bridge,
// and Columbia's side of the street. The signals, lamps, signs, shelters and other furniture are in amsterdam-street.js.
import {THREE,box,add,bar,inst,far,fence,solid,stone,plain,iron,gran,concrete,smooth,dark,dkb,range,terrain} from '../kit.js';
import {KW,KE,WW,EE,B0,B1,YA,YB,N0,N1,ST,XW,fall,Y,lay,over,atlas,text} from './amsterdam-kit.js';
import {street,TREES} from './amsterdam-street.js';

// ---- the slope of the street, level from house front to house front. Under the campus edge the ground stays below the terraces.
export const level=(()=>{const L=[];for(let z=-425;z<=340;z+=5){const y=fall(z);L.push([130,z,150,z,y],[155,z,155,z,z>=-5&&z<=20?y-.35:y]);if(z>-300&&z<166)L.push([125,z,125,z,z>-6&&z<24?-1.3:z>=24?Math.min(y,-2.5):Math.min(y,3)])}return L})();
export const places=[['Amsterdam Avenue',143,-200,14,'It was Tenth Avenue until the city renamed it in 1890.']];
export const stops=[['Amsterdam Avenue',133,60,0]];

// ---- ground colours: kerb to kerb asphalt, concrete walks, the side streets' mouths with rounded corners
const RC=3.2;
export function paint(g,{R,Br,As,Cn}){
 for(const[a,b]of[[-420,-84],[-29.2,340]]){R(Cn,WW,a,KW,b);R(Cn,KE,a,EE,b);R(As,KW,a,KE,b)}
 for(const[,a,b,w,e]of ST)for(const s of[-1,1]){if(s<0?!w:!e)continue;const K=s<0?KW:KE,F=s<0?WW:EE;R(As,Math.min(K,F),a,Math.max(K,F),b);
  R(As,Math.min(K,K+s*RC),a-RC,Math.max(K,K+s*RC),b+RC);g.fillStyle=Cn;for(const[z,t]of[[a-RC,-1],[b+RC,1]]){g.beginPath();g.moveTo(K+s*RC,z);g.arc(K+s*RC,z,RC,0,7);g.fill()}}
 R(As,WW,-241,KW,-235);                                    // the drive into the loading dock at 119th
 R(Br,WW,-102,KW-.3,-94.6);R(Br,WW,88.5,KW-.3,95.4);        // brick panels before the gates at 117th and 115th
}

// ---- materials
const W=over(stone(3,'#c9c8c1',{k:.95,scale:.55,bump:.2,rough:.8})),Ye=over(stone(3,'#c78d1c',{k:.95,scale:.55,bump:.2,rough:.75})),
 asph=stone(6,'#48494b',{scale:.45,k:.8,bump:.8}),walk=stone(3,'#96938c',{scale:.2,k:.5,bump:.4}),patch=over(stone(6,'#38393b',{scale:.6,k:.7,bump:.6}),1),kerb=stone(5,'#9b9a96',{scale:.5,k:.6,bump:.4}),joint=over(plain('#5e5b56',.95)),
 cover=over(stone(3,'#332f2b',{scale:2.2,k:.9,bump:.9,rough:.55,metal:.4}),3),soil=over(stone(3,'#3b2d20',{scale:1.4,k:1,bump:1})),tact=over(stone(3,'#7c4236',{scale:2,k:.8,bump:.6})),
 safety=stone(3,'#c08818',{k:.4,bump:.1,rough:.5}),rollup=stone(3,'#5d625f',{scale:.8,k:.5,bump:.2,rough:.5,metal:.35});

// ---- asphalt and walks under the bridge, where the painted ground carries the plaza above instead
function under(){const a=lay(asph,.02),c=lay(walk,.03),j=lay(joint,.036);a.r(KW,-84.3,KE,-27.6,undefined,2.5);c.r(WW+.02,-84.3,KW,-27.6,undefined,2.5);c.r(KE,-84.3,156.2,-27.6,undefined,2.5);
 for(let z=-83.6;z<-29;z+=1.52){j.r(WW,z,KW,z+.025);j.r(KE,z,156.1,z+.025)}for(const x of[129.5,131,132.5,152.8,154.3])j.r(x,-84.3,x+.025,-27.6);for(const s of[a,c,j])s.done();
 // the retaining wall on the law school side, plain concrete with a drain at each construction joint
 box(.35,4.9,54.6,concrete,156.35,-1.7,-56.6);solid(156.17,156.6,-84,-29.3,-2,3.3);box(.42,.18,54.6,smooth,156.33,2.95,-56.6);
 far(120,()=>{for(let z=-80;z<-30;z+=7.6){box(.03,4.5,.05,dark,156.165,-1.4,z);box(.07,4.3,.07,dkb,156.12,-1.4,z+.35)}})}

// ---- markings
const hatch=(z0,z1)=>[z0,z1,'h'],south=(z0,z1)=>[z0,z1,'s'],north=(z0,z1)=>[z0,z1,'n'],
 // the middle strip between the two yellow lines, block by block: h striped median, s southbound turn lane, n northbound turn lane
 MID=[[-420,-408.5,'y'],[-388,-355,'y'],[-355,-352,'t'],south(-352,-332.6),north(-294.6,-270),hatch(-269.5,-248),hatch(-225.4,-199),south(-196,-171.8),hatch(-146.8,-106.6),hatch(-89.4,-32),south(-29,-11.8),hatch(22.7,45),[45,54,'t'],south(54,79.9),hatch(104.2,132),south(134,159.8),hatch(185,200),[200,211,'t'],south(211,239.5),north(265.9,291),hatch(291.5,320.5)],
 STOP_S=[-409,-332.5,-250.2,-171.7,-106.5,-11.7,79.8,159.8,239.4,320],STOP_N=[-387,-294.7,-225.4,-146.7,-88.4,22.7,104.2,185,265.9],
 // stretches of open avenue between crossings, where the lane lines run
 RUN=[[-420,-409],[-387.6,-332.5],[-294.8,-250.2],[-225.4,-171.7],[-146.7,-106.5],[-88.4,-11.7],[22.7,79.8],[104.2,159.8],[185,239.4],[265.9,320]],
 XS=[[-403.4,-392.8],[-323,-303.2],[-242.7,-230],[-164,-154.4],[-2.1,15.8],[87.5,96.9],[167.1,177.7],[247.1,257.9],[326.2,336.2]];
function markings(){const w=lay(W),y=lay(Ye),s=atlas(1024,{alpha:true});over(s.m,3);s.m.roughness=.8;const dec=lay(s.m,.034);
 const worn=g=>{g.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){g.globalAlpha=.25+.5*((i*.618)%1);const r=1+((i*.377)%1)*4;g.fillRect(((i*.7548)%1)*400,((i*.5698)%1)*520,r*2,r)}g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 const ink='#d2d1ca',tall=(t)=>s.cell(200,440,(g,a,b)=>{g.save();g.scale(1,3.3);text(g,t,a/2,b/6.6,104,ink,{font:"'Arial Narrow',Arial,Helvetica,sans-serif",max:a-8});g.restore();worn(g)}),
  ONLY=tall('ONLY'),LEFT=s.cell(200,440,(g,a,b)=>{g.fillStyle=ink;g.strokeStyle=ink;g.lineWidth=26;g.beginPath();g.moveTo(140,434);g.lineTo(140,250);g.quadraticCurveTo(140,150,78,128);g.stroke();g.beginPath();g.moveTo(8,120);g.lineTo(92,36);g.lineTo(92,214);g.closePath();g.fill();worn(g)}),
  BIKE=s.cell(180,400,(g,a,b)=>{g.strokeStyle=ink;g.fillStyle=ink;g.lineWidth=9;for(const x of[42,138]){g.beginPath();g.ellipse(x,330,32,56,0,0,7);g.stroke()}g.lineWidth=10;g.lineJoin='round';g.beginPath();for(const[i,p]of[[42,330],[70,236],[118,236],[138,330],[88,330],[70,236],[64,206]].entries())g[i?'lineTo':'moveTo'](...p);g.moveTo(88,330);g.lineTo(118,236);g.lineTo(112,196);g.lineTo(132,190);g.stroke();
   g.lineWidth=17;g.beginPath();g.moveTo(74,206);g.lineTo(84,120);g.lineTo(118,170);g.stroke();g.beginPath();g.moveTo(74,206);g.lineTo(104,262);g.lineTo(90,326);g.stroke();g.beginPath();g.ellipse(100,68,17,28,0,0,7);g.fill();worn(g)}),
  CHEV=s.cell(180,200,g=>{g.strokeStyle=ink;g.lineWidth=20;for(const t of[96,176]){g.beginPath();g.moveTo(16,t);g.lineTo(90,t-68);g.lineTo(164,t);g.stroke()}worn(g)});
 // a stencil read by someone heading dir (1 south, -1 north), centred at x,z, wide by long
 const mark=(uv,x,z,wd,len,dir)=>{const a=wd/2*dir,b=len/2*dir;dec.q([x+a,z-b],[x-a,z-b],[x-a,z+b],[x+a,z+b],uv)};
 for(const[a,b,c=a,d=b]of XW)for(let x=KW+.45;x<KE-.4;x+=.8){const t=(x-KW)/(KE-KW),e=a+(c-a)*t,f=b+(d-b)*t;w.q([x,e],[x+.4,e],[x+.4,f],[x,f])}
 for(const[,a,b,we,ea]of ST)for(let z=a+.45;z<b-.4;z+=.8){if(we)w.r(WW,z,133.2,z+.4);if(ea)w.r(152.5,z,157.2,z+.4)}
 for(const z of STOP_S)w.r(B1+.1,z-.3,YB-.15,z+.3);for(const z of STOP_N)w.r(YB+.1,z-.3,N0-.1,z+.3);
 for(const[a,b]of RUN){w.r(B0-.06,a,B0+.06,b);w.r(B1-.06,a,B1+.06,b);w.r(N0-.06,a,N0+.06,b);w.r(N1-.06,a,N1+.06,b)}
 for(const[a,b]of XS){for(const x of[B0,B1,N0,N1])w.d(x,a+.4,b-.3,.12,.6,1.2);for(let z=a+2;z<b-1;z+=4.2){mark(CHEV,(B0+B1)/2,z,.9,1.1,1);mark(CHEV,(N0+N1)/2,z,.9,1.1,-1)}}
 for(const[a,b,k]of MID){if(k==='y'){for(const o of[-.1,.1])y.r(142+o-.06,a,142+o+.06,b);continue}
  if(k==='t'){y.r(YB-.06,a,YB+.06,b);y.l([[YB,b],[YA,a]],.12);w.d(YA,a,b,.12,.7,1.6);continue}
  const wh=k==='s'?YA:k==='n'?YB:0;y.r(YB-.06,a,YB+.06,b);y.r(YA-.06,a,YA+.06,b);if(k==='h'){for(let z=a+1.5;z<b-2.2;z+=5.2)y.l([[YA,z+2],[YB,z]],.2);continue}
  // turn lane: one white side, the stop bar's end marked ONLY twice
  const d=k==='s'?1:-1,e=k==='s'?b:a;for(const o of[4,14.5])if(b-a>o+5){mark(LEFT,142,e-d*o,1.6,3,d);mark(ONLY,142,e-d*(o+4.6),1.8,2.6,d)}w.r(wh-.07,a,wh+.07,b)}
 for(const[a,b]of RUN)if(b-a>20)for(const t of[.1,.5,.93]){mark(BIKE,(B0+B1)/2,a+(b-a)*t,.95,1.9,1);mark(BIKE,(N0+N1)/2,b-(b-a)*t,.95,1.9,-1);mark(CHEV,(B0+B1)/2,a+(b-a)*t+2,.95,1.1,1);mark(CHEV,(N0+N1)/2,b-(b-a)*t-2,.95,1.1,-1)}
 // striped corners where parking would block the view, on 120th
 for(const z of[-320.5,-317.6])w.l([[153.4,z],[157.6,z-2.2]],.2);
 for(const q of[w,y,dec])q.done()}

// ---- kerbs: a granite edge standing 7 cm over the gutter, let down to the road at the crossings
function kerbs(){const ap=lay(walk,.004);const seg=(a,b,sd)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)return;const n=Math.ceil(L/2.5);for(let i=0;i<n;i++){const p=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n],q=[a[0]+(b[0]-a[0])*(i+1)/n,a[1]+(b[1]-a[1])*(i+1)/n];
   const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,low=XW.some(c=>Math.abs(z-(c[0]+c[1])/2)<2.3&&(x<KW+.3||x>KE-.3)&&Math.abs(x-143)<9.2)||(x<KW+.1&&z>-241&&z<-235)||(x>KE-.1&&z>-229.5&&z<-208);const h=low?.018:.07,ya=Y(...p),yb=Y(...q),l=L/n;
   box(Math.hypot(l,yb-ya)+.01,h+.12,.18,kerb,x,(ya+yb)/2-.12,z,{ry:Math.atan2(-(q[1]-p[1]),q[0]-p[0]),rz:Math.atan2(yb-ya,l),noShadow:true});
   if(!low){const L2=l,nx=-(q[1]-p[1])/L2,nz=(q[0]-p[0])/L2,o=u=>[p[0]+nx*sd*u,p[1]+nz*sd*u],r=u=>[q[0]+nx*sd*u,q[1]+nz*sd*u];ap.q(o(.08),r(.08),r(.7),o(.7),undefined,1.25,.062)}}};
 for(const s of[-1,1]){const K=s<0?KW-.09:KE+.09,F=s<0?WW:EE,c=ST.filter(t=>t[s<0?3:4]);let z=-420;
  const run=(a,b)=>{// west of the avenue the pavement of College Walk stands out to x 135
   if(s<0&&a<-6&&b>21){for(const[p,q]of[[[K,a],[K,-9.6]],[[K,-9.6],[135.09,-9.2]],[[135.09,-9.2],[135.09,21.2]],[[135.09,21.2],[K,21.8]],[[K,21.8],[K,b]]])seg(p,q,1)}else seg([K,a],[K,b],-s)};
  for(const[,a,b]of c){run(z,a-RC);const arc=(cz,t)=>{const P=range(0,Math.PI/2,6).map(q=>[K+s*RC-s*RC*Math.cos(q)+0,cz+t*RC*Math.sin(q)]);for(let i=0;i<5;i++)seg(P[i],P[i+1],-s*t)};arc(a-RC,1);seg([K+s*RC,a],[F,a],-s);arc(b+RC,-1);seg([K+s*RC,b],[F,b],s);z=b+RC}run(z,340)}ap.done()}

// ---- things let into the ground: tree pits, manholes, valve covers, catch basins, trench patches, tactile strips
function ground(){const s=lay(soil,.02),c=lay(cover,.026),p=lay(patch,.012),t=lay(tact,.022);
 for(const[x,z]of TREES)s.r(x-.65,z-1.2,x+.65,z+1.2);
 for(const[x,z,r]of[[135.6,.4,.42],[146.6,1.3,.42],[134.9,21.7,.4],[131.4,-259.1,.5],[127.9+.6,-254.5,.3],[131.1,-254.1,.3],[132.4,-255,.3],[130.9,-250.1,.3],[132.4,-250.5,.3],[131.5,-248.6,.5],[129.8,-241.7,.3],[130.2,-290,.3],[136.9,-248.4,.42],[140.1,-201.2,.45],[142.2,-262,.42],[139.6,-330,.42],[144.6,-347,.42],[142,-128,.42],[145.2,-104,.42],[139.8,-60,.42],[130.7,36.6,.33],[130.7,69.9,.33],[135.4,91,.42],[142,60,.42],[145,118,.42],[134.9,169,.42],[135,207.2,.35],[135,218.4,.35],[144.4,226,.42],[140,275,.42],[145.4,305,.42],[139,-370,.42],[144,-398,.45]])c.disc(x,z,r);
 // catch basins at the low side of each corner, slotted grates against the kerb
 for(const[,a,b,w,e]of ST)for(const x of[KW+.08,KE-.68])for(const z of[a-8.6])for(let i=0;i<7;i++)c.r(x,z-i*.17,x+.6,z-i*.17+.09);
 for(const q of[[139,-291,141.6,-286],[143.8,-207,145.2,-180],[136,-131,140,-126.5],[135.2,30,137,41],[141,63,146.2,65],[143.5,110,146.5,122.5],[137.6,188,138.6,236],[144,268,146,286],[138.8,-380,140.4,-362],[135,-346,140.2,-343.6]])p.r(...q,undefined,2.5);
 for(const q of XW)for(const[x,z]of[[KW-1.05,(q[0]+q[1])/2],[KE+.3,((q[2]??q[0])+(q[3]??q[1]))/2]])if(!(x<140&&z>-9&&z<21))t.r(x,z-.9,x+.7,z+.9);
 for(const q of[s,c,p,t])q.done()}

// ---- Columbia's side: the fenced light wells before Hamilton, Hartley and Wallach, and the dock at 119th
function campus(){const g=lay(over(dark),.03);
 for(const[a,b,x]of[[23.6,36.9,129.45],[40.6,44.4,129.4],[47,86.4,129.2],[97.4,120.5,129.2],[121.5,139,129.2]]){g.r(WW+.02,a,x,b);far(140,()=>{for(let z=a+.2;z<b;z+=.3){const y=Y(128.6,z);box(x-WW-.1,.03,.05,dkb,(WW+x)/2,y+.02,z)}
   fence([[x,a],...range(a,b,Math.max(2,Math.ceil((b-a)/8))).slice(1,-1).map(z=>[x,z]),[x,b]],{h:1,gap:.13,base:.14});for(const z of[a,b])fence([[WW+.05,z],[x,z]],{h:1,gap:.13,base:.14})})}g.done();
 // loading dock: two steel shutters in a granite surround, bollards and a sign over
 {const y=Y(128.2,-238);box(.3,5.1,.55,gran,128.12,y-.3,-241.3);box(.3,5.1,.55,gran,128.12,y-.3,-234.7);box(.34,.7,7.15,gran,128.12,y+4.1,-238);box(.12,4.1,6.05,rollup,128.05,y,-238);
  far(140,()=>{for(let i=0;i<20;i++)box(.03,.03,6.02,dkb,128.12,y+.18+i*.2,-238);box(.1,4.1,.2,dkb,128.13,y,-238);for(const z of[-241.7,-234.3]){box(.3,.05,.3,dkb,128.7,Y(128.7,z),z);box(.17,.95,.17,safety,128.7,Y(128.7,z),z);solid(128.6,128.8,z-.1,z+.1,y-1,y+1)}})}}

export default function build(){under();markings();kerbs();ground();campus();street()}
