// Wrought ironwork for Barnard's main gate: flat bars bent into scrolls, as real geometry.
// A "stroke" is a path in the gate's own plane (metres: u to the right seen from Broadway, v up), swept with a rectangular section.
// The overthrow is traced from the 2015 photograph taken from Broadway (left half, mirrored).
import {THREE} from '../kit.js';

// gathers strokes into one geometry
export const forge=(res=14)=>{   // res: segments in one turn of a volute
 const P=[],N=[],I=[];
 // bar: L [[u,v],...]; w width in the plane (a number, or a function of 0..1 along the bar); d thickness through it; z offset
 const sweep=(L,w,d,z=0)=>{const n=L.length,W=typeof w==='function'?w:()=>w;let b=P.length/3;const R=[];
  for(let i=0;i<n;i++){const a=L[Math.max(0,i-1)],c=L[Math.min(n-1,i+1)],dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,h=Math.max(.002,W(i/(n-1))/2);R.push([L[i][0]+nx*h,L[i][1]+ny*h,L[i][0]-nx*h,L[i][1]-ny*h,nx,ny])}
  for(const[f,g]of[[0,0],[1,1],[2,2],[3,3]]){const s=P.length/3;for(const r of R){const A=f===0?[r[0],r[1],z+d/2,r[2],r[3],z+d/2,0,0,1]:f===1?[r[2],r[3],z-d/2,r[0],r[1],z-d/2,0,0,-1]:f===2?[r[0],r[1],z-d/2,r[0],r[1],z+d/2,r[4],r[5],0]:[r[2],r[3],z+d/2,r[2],r[3],z-d/2,-r[4],-r[5],0];P.push(A[0],A[1],A[2],A[3],A[4],A[5]);N.push(A[6],A[7],A[8],A[6],A[7],A[8])}
   for(let i=0;i<n-1;i++){const k=s+i*2;I.push(k,k+1,k+2,k+2,k+1,k+3)}}
  return b};
 const cr=(Q,k=4)=>{const O=[];for(let i=0;i<Q.length-1;i++){const a=Q[Math.max(0,i-1)],b=Q[i],c=Q[i+1],e=Q[Math.min(Q.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;O.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-e[m])*t2+(3*b[m]-a[m]-3*c[m]+e[m])*t3)))}}O.push(Q[Q.length-1]);return O};
 // a volute winding in from the last point of Q about centre c
 const curl=(Q,c,turns)=>{const p=Q[Q.length-1],q=Q[Q.length-2],r=Math.hypot(p[0]-c[0],p[1]-c[1]),a0=Math.atan2(p[1]-c[1],p[0]-c[0]),s=Math.sign((p[0]-c[0])*(p[1]-q[1])-(p[1]-c[1])*(p[0]-q[0]))||1,n=Math.ceil(turns*res),O=[];for(let i=1;i<=n;i++){const t=i/n,R=r*(1-.8*Math.pow(t,.9));O.push([c[0]+Math.cos(a0+s*t*turns*6.283)*R,c[1]+Math.sin(a0+s*t*turns*6.283)*R])}return O};
 // pts through which the bar runs; c1 / c0: centre of the volute at its end / start
 const scroll=(pts,o={})=>{let L=cr(pts,o.k||4);if(o.c1)L=L.concat(curl(L,o.c1,o.t1||1.35));if(o.c0)L=curl(L.slice().reverse(),o.c0,o.t0||1.35).reverse().concat(L);const w=o.w||.03;sweep(L,t=>w*Math.min(1,.55+5*Math.min(o.c0?t:1,o.c1?1-t:1)),o.d||w*1.35,o.z)};
 // an acanthus leaf: a bar that swells, with lobes along it and a curled tip
 const leaf=(pts,w=.08,o={})=>{const L=cr(pts,o.k||6);sweep(L,t=>w*Math.pow(Math.sin(Math.PI*Math.min(1,.12+t*.86)),.7)*(1+.22*Math.sin(t*26)),o.d||.045,o.z);sweep(L,.012,(o.d||.045)+.022,o.z)};
 // a disc or oval (rosettes, urn bodies): stacked rings in the plane give it a rounded face
 const boss=(u,v,a,b,d)=>{const L=[];for(let i=0;i<=10;i++){const t=-1+2*i/10;L.push([u,v+t*b])}for(const[k,q]of[[1,.35],[.8,.7],[.5,1]])sweep(L,t=>2*a*k*Math.sqrt(Math.max(.02,1-(2*t-1)**2)),d*q)};
 const geo=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g};
 return{sweep,scroll,leaf,boss,geo}};

const both=f=>{f(1);f(-1)};
// small lyre-shaped motif that stands beside each pier, foot at (0,0), .5 m high
const lyre=(F,m)=>{const S=(p,o={})=>F.scroll(p.map(m),{w:.02,...o,...(o.c1?{c1:m(o.c1)}:{})});
 for(const s of[-1,1]){S([[s*.11,.33],[s*.095,.2],[0,.06]]);S([[s*.11,.33],[s*.17,.17],[s*.3,.03]]);S([[s*.17,.2],[s*.2,.32],[s*.28,.31]],{c1:[s*.265,.25],t1:1.1});S([[0,.02],[s*.06,.09],[s*.11,.05]],{c1:[s*.075,.045],t1:.9,w:.015});S([[0,.35],[s*.03,.44],[s*.075,.43]],{c1:[s*.062,.39],t1:1.1,w:.015});S([[0,.3],[s*.04,.22],[s*.05,.28]],{w:.014})}
 F.sweep([m([-.13,.345]),m([.13,.345])],.022,.04);F.sweep([m([0,.02]),m([0,.5])],.016,.022);for(const s of[-1,0,1])F.leaf([m([0,.46]),m([s*.03,.52]),m([s*.07,.56+(s?0:.03)])],.026,{d:.02})};

// ---- the overthrow, 4.6 m between the piers, foot at v=0; the shield, crown and lettering are added in barnard-gates.js
export const overthrow=()=>{const F=forge();
 both(s=>{const q=(x,y)=>[s*(1445-x)*.00159,Math.max(0,(1218+.0897*x-y)*.00178)],Q=L=>L.map(p=>q(...p)),S=(L,c1,o={})=>F.scroll(Q(L),{w:.034,...o,...(c1?{c1:q(...c1)}:{}),...(o.c0?{c0:q(...o.c0)}:{})});
  // the great loop from the lintel round to the knot, its second half, and the loop over the knot
  S([[560,1268],[470,1200],[432,1100],[455,1000],[510,930],[620,885],[720,892],[780,945],[802,1000],[770,1045],[705,1052]],[720,1000],{w:.04});
  S([[802,1000],[840,1058],[895,1076],[942,1040]],[895,1006]);
  S([[802,1000],[830,950],[880,925],[960,930],[1045,978],[1100,1050],[1112,1110],[1080,1158],[1025,1165]],[1022,1105],{w:.04});
  S([[500,940],[610,880],[710,835],[762,785],[752,738],[715,722]],[708,750]);
  S([[640,865],[730,845],[785,880],[802,930]]);S([[830,905],[800,945],[772,935]],[770,905],{w:.022,t1:1});S([[802,945],[835,942],[868,925]],[852,908],{w:.022,t1:1});
  // the finial over the knot: lyre, platform, scrolls, urn and spray
  S([[755,735],[772,800],[812,850]],0,{w:.022});S([[880,735],[868,800],[812,850]],0,{w:.022});for(const k of[-1,1]){S([[817,738],[817+k*14,780],[817+k*30,770]],[817+k*22,755],{w:.016,t1:.9});S([[790+k*36+27,712],[817+k*26,690],[817+k*42,650]],[817+k*50,672],{w:.022,t1:1.1});S([[817+k*60,716],[817+k*90,712],[817+k*104,690]],[817+k*88,690],{w:.02,t1:1.1})}
  F.sweep(Q([[716,722],[888,722]]),.03,.075);F.sweep(Q([[802,1250],[802,1000],[817,850],[820,640]]),.026,.034);
  F.sweep(Q([[821,650],[821,628],[821,600],[821,570],[821,564]]),t=>[.03,.05,.09,.115,.13][Math.round(t*4)],.1);F.sweep(Q([[822,566],[824,430]]),.018,.022);
  for(const k of[-1,1]){F.leaf(Q([[823,545],[823+k*28,515],[823+k*52,522]]),.03,{d:.03});F.leaf(Q([[823,500],[823+k*18,440],[823+k*55,455]]),.045,{d:.03})}F.leaf(Q([[823,500],[824,455],[824,415]]),.05,{d:.03});
  // the big volutes beside the shield
  S([[882,738],[865,800],[895,868],[975,912],[1070,930],[1165,908],[1232,850],[1270,765],[1250,680],[1192,630],[1120,625],[1072,668],[1068,700]],[1128,698],{w:.037,t1:1.45});
  S([[872,775],[900,738],[950,733],[995,775]],[946,784],{w:.03});S([[1165,908],[1210,858],[1202,805]],[1162,820],{w:.03});
  S([[1050,985],[1120,1022],[1200,1010],[1222,950],[1190,920]],[1172,957],{w:.03});S([[1222,975],[1205,905],[1235,860]],[1262,890],{w:.028});
  // lower scrolls standing on the lintel
  S([[655,1274],[750,1190],[830,1132],[910,1122],[985,1155],[1022,1215],[1000,1285],[942,1302]],[926,1240],{w:.036});
  S([[695,1240],[728,1180],[715,1100],[650,1065],[588,1090]],[620,1145],{w:.034});S([[550,1262],[512,1222]],[548,1202],{w:.024,t1:1.1});S([[905,1304],[845,1240],[775,1225]],[770,1265],{w:.026});
  S([[1172,1322],[1110,1260],[1100,1180],[1150,1095],[1240,1032],[1340,1032],[1400,1095],[1392,1175],[1335,1202]],[1332,1142],{w:.038});
  S([[1255,1330],[1292,1272],[1268,1210],[1205,1202]],[1215,1255],{w:.03});S([[1285,1318],[1335,1250],[1395,1262]],[1368,1288],{w:.024,t1:1.1});
  // the canopy over the shield
  S([[1395,350],[1368,412],[1270,442],[1165,488],[1085,560],[1050,645],[1062,705],[1015,782]],0,{w:.04});
  S([[1395,350],[1385,300],[1330,288]],[1337,328],{w:.028});S([[1270,452],[1350,470],[1402,535],[1392,612],[1330,642],[1255,615],[1200,578],[1150,592]],[1186,606],{w:.032,t1:1});
  S([[1310,455],[1358,488],[1352,525]],[1332,505],{w:.022,t1:1.1});S([[1310,640],[1245,598],[1248,552],[1300,535]],[1300,578],{w:.028});S([[1405,565],[1420,620],[1445,655]],0,{w:.024});
  S([[1330,290],[1295,262],[1310,235]],0,{w:.018});S([[1300,300],[1262,285],[1240,250]],0,{w:.012});for(const[x,y]of[[1245,253],[1212,283],[1255,308]])F.boss(...q(x,y),.025,.034,.012);
  F.sweep(Q([[1388,350],[1445,356]]),.026,.06);F.sweep(Q([[1395,560],[1445,565]]),.026,.05);F.sweep(Q([[1395,1135],[1445,1140]]),.03,.06);F.sweep(Q([[1418,1345],[1418,1140]]),.022,.03);
  // leaves
  F.leaf(Q([[470,1215],[437,1110],[462,1000],[468,945],[425,915]]),.12);F.leaf(Q([[500,1000],[520,1050],[560,1085]]),.05);F.leaf(Q([[690,1255],[680,1215],[645,1212]]),.055);F.leaf(Q([[620,865],[622,800],[675,780]]),.055);
  F.leaf(Q([[590,810],[560,768],[520,800],[482,815]]),.02,{d:.02});F.leaf(Q([[1090,545],[1160,490],[1230,465],[1285,500]]),.1);F.leaf(Q([[1190,465],[1175,425],[1132,418]]),.055);F.leaf(Q([[1262,440],[1258,390],[1235,340],[1300,340],[1318,300]]),.05);F.leaf(Q([[1062,700],[1055,750],[1010,785]]),.05);
  F.leaf(Q([[985,920],[950,870],[1000,838]]),.06);F.leaf(Q([[880,892],[930,905],[1000,922]]),.06);F.leaf(Q([[1165,1090],[1210,1050],[1300,1020]]),.085);F.leaf(Q([[1300,1035],[1310,1080],[1290,1110]]),.05);F.leaf(Q([[1290,1010],[1262,970],[1290,930]]),.06);F.leaf(Q([[1085,1160],[1060,1215],[1035,1210]]),.05);
  F.leaf(Q([[700,1040],[640,1010],[590,1020]]),.055);F.leaf(Q([[935,1050],[980,1030],[1015,1050]]),.05);F.leaf(Q([[925,1200],[910,1165],[900,1155]]),.035);F.leaf(Q([[1235,1205],[1228,1172],[1245,1160]]),.035);F.leaf(Q([[1290,1312],[1335,1305],[1335,1330]]),.04);F.leaf(Q([[850,1290],[885,1285],[915,1290]]),.04);F.leaf(Q([[1325,590],[1350,590],[1355,560]]),.035);
  F.boss(...q(802,1000),.045,.032,.09);
  // the lyre beside the pier, and the long tendrils running to it
  lyre(F,p=>[s*(1.75-p[0]*1.1),p[1]*1.02]);S([[180,1226],[240,1160],[252,1085],[205,1042]],[172,1088],{w:.026});S([[30,1200],[42,1140],[90,1128]],[72,1165],{w:.024});F.leaf(Q([[185,1215],[180,1160],[150,1155]]),.045);F.leaf(Q([[140,1090],[110,1110],[92,1118]]),.03)});
 // centre line: stem, the pierced cone, the collar under the crown
 F.sweep([[0,0],[0,.62]],.026,.034);F.sweep([[0,.04],[0,.09],[0,.12]],.06,.06);F.sweep([[0,1.22],[0,2.02]],.024,.03);F.boss(0,1.62,.062,.1,.12);F.boss(0,1.86,.034,.034,.07);
 return F.geo()};

// ---- one face of an openwork pier, w by h, foot at v=0
export const pierPanel=(w,h)=>{const F=forge(9),n=4,H=h/n;for(let i=0;i<n;i++){const y0=i*H;for(const s of[-1,1]){const m=(u,v)=>[s*u*w/2,y0+v*H],S=(L,c,o={})=>F.scroll(L.map(p=>m(...p)),{w:.017,d:.026,k:2,...o,c1:m(...c)});
   S([[.05,0],[.3,.1],[.88,.22],[.72,.4]],[.5,.31],{t1:1.2});S([[.03,.52],[.35,.44],[.92,.52],[.75,.68]],[.52,.6],{t1:1.2});S([[.04,.38],[.3,.5],[.42,.44]],[.3,.44],{t1:.9,w:.012});S([[.03,.98],[.25,.84],[.85,.9]],[.62,.92],{t1:1,w:.014});
   F.leaf([m(.04,.62),m(.2,.74),m(.55,.76)],.034,{d:.024,k:3});F.leaf([m(.04,.12),m(.25,.03),m(.6,.06)],.03,{d:.024,k:3})}
   F.sweep([[0,y0],[0,y0+H]],.02,.028);F.boss(0,y0+H*.5,.03,.05,.05);F.sweep([[-w*.2,y0+H*.8],[w*.2,y0+H*.8]],.016,.03)}return F.geo()};
// ---- the leafy finial on a main pier: one of the planes that cross on its axis
export const pierFinial=()=>{const F=forge(10);for(const s of[-1,1]){const m=(u,v)=>[s*u,v],S=(L,c,o={})=>F.scroll(L.map(p=>m(...p)),{w:.022,...o,c1:m(...c)});
  S([[.01,.02],[.05,.12],[.13,.14]],[.105,.085],{w:.018});S([[.01,.22],[.05,.3],[.12,.28]],[.09,.24],{w:.018});S([[.2,.01],[.27,.1],[.26,.27],[.14,.36],[.1,.44]],[.18,.45],{w:.026});S([[.02,.38],[.03,.52],[.08,.6],[.13,.56]],[.09,.54],{w:.02,t1:1});
  F.leaf([m(.25,.12),m(.3,.2),m(.36,.18)],.045,{d:.03});F.leaf([m(.02,.44),m(.06,.6),m(.13,.62)],.05,{d:.03});F.sweep([m(0,.6),m(.05,.7),m(.15,.76)],.01,.012);F.boss(...m(.15,.77),.032,.032,.02)}
 F.sweep([[0,0],[0,.78]],.026,.03);F.boss(0,.79,.034,.026,.02);return F.geo()};
// ---- cresting over a side screen w wide: a lyre next to the gate pier (at -w/2), then a leafy S rising to the masonry pier
export const cresting=w=>{const F=forge(),m=(u,v)=>[u-w/2,v],S=(L,c,o={})=>F.scroll(L.map(p=>m(...p)),{w:.03,...o,...(c?{c1:m(...c)}:{})});
 lyre(F,p=>m(p[0]*1.1+.38,p[1]*.95));S([[.86,.01],[1.08,.03],[1.2,.17],[1.16,.36],[1.02,.5],[.95,.64],[1.0,.8],[1.12,.84]],[1.1,.73],{w:.034});S([[1.18,.2],[1.05,.33],[.92,.27]],[.98,.2],{w:.028});S([[1.3,.01],[1.42,.12],[1.4,.3],[1.28,.36]],[1.28,.26],{w:.026});S([[1.3,.01],[1.52,.03],[1.74,.1],[1.76,.24]],[1.67,.21],{w:.026});
 F.leaf([m(1.1,.03),m(1.24,.16),m(1.2,.34),m(1.1,.44),m(1.2,.55)],.1);F.leaf([m(1.02,.8),m(1.16,.9),m(1.3,.78),m(1.38,.8)],.05);S([[1.5,.02],[1.52,.3],[1.6,.42]],[1.62,.36],{w:.018,t1:1});return F.geo()};
// ---- a running band of C-scrolls, w long and h high, foot at v=0 (under the cornice of the side screens and along their foot)
export const frieze=(w,h,n)=>{const F=forge(9),W=w/n;for(let i=0;i<n;i++)for(const s of[-1,1])for(const t of[-1,1]){const m=(u,v)=>[-w/2+W*(i+.5)+s*u*W/2,h/2+t*v*h/2];F.scroll([m(.05,.05),m(.3,.8),m(.7,.92)].map(p=>p),{w:.013,d:.022,c1:m(.62,.5),t1:1.15,k:2})}for(let i=0;i<=n;i++)F.sweep([[-w/2+W*i,0],[-w/2+W*i,h]],.012,.022);return F.geo()};
