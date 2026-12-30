// College Walk between its gates (the gates themselves are in college-walk-gates.js): West 116th Street, closed to traffic in 1953.
// The carriage way of hexagonal asphalt blocks, the two herringbone brick walks, eight lawn panels inside granite kerbs and
// post-and-chain (the four in front of Low are open grass, the outer four are planted with lindens), three crossings,
// the pink granite benches at the ends of the outer lawns, the granite base of Dodge and Kent along the north walk with its
// grilled windows and the Miller Theatre poster cases, bins, bicycle racks, drain covers, map boards and blue-light phones.
// Lawn and path edges are measured from the 2024 orthophoto. Lamps, trees and wooden benches are placed in main.js.
import {THREE,add,box,cyl,bar,solid,inst,decal,far,gran,smooth,step,glass,globe,iron,alu,stone,plain,pmat,groundAt} from '../kit.js';

// ---- the numbers everything hangs on
const GW=-107,GE=125.5;                                   // the two gate lines
const KW=-114.6,KE=133.8;                                 // kerbs of Broadway and Amsterdam as the ground file draws them
const LX=[[-103.4,-39.1],[-32.5,4.6],[14.7,51.2],[57.4,121]],LZ=[[-3.5,3.1],[9.8,16.5]];   // the lawns: four along, two across
const RZ=[3.3,9.6];                                       // the carriage way
const WN=-6,WS=21;                                        // north wall (the granite base of Dodge and Kent) and the South Field edge
const STAIRS=[[-60,-50],[67,77]];                         // the ground file's two flights down from the upper campus, across the north walk
const gy=(x,z)=>groundAt(x,z).h;
const KB=.2,KH=.15;                                       // lawn kerb: width, height above the paving

// the walks run on to the walls of Pulitzer and Hamilton (the ground file puts the South Field steps there)
export const slabs=[{x0:-107.2,x1:-97,z0:21,z1:23.6,y0:-1.73,y1:-1.1,ax:'x'},{x0:-97,x1:-44.6,z0:21,z1:23.6,y0:-1.1},{x0:65.2,x1:127.8,z0:21,z1:22.95,y0:-1.1}];
// the pavements outside both gates meet the Walk without a step: the Amsterdam side is brought to the level of the Walk
// and eased down to the avenue, the Broadway side is lifted to the foot of the ramp
export const level=[[129,-6,136,21,-1.14],[129,-11,136,-9,-.7,'min'],[139,-6,141,-4,-1,'min'],[139,4,141,6,-1.45,'max'],[139,9,141,11,-1.65,'max'],[139,14,141,21,-1.82,'max'],
 [-121,4,-119,11,-2.5,'max'],[-121,14,-119,16,-2.52,'max'],[-121,19,-119,21,-2.55,'max'],[-116,-6,-114,21,-2.23,'max'],[-111,-6,-109,21,-1.92,'max']];

export function paint(g,{R,poly,Gs,Br,Gn,As,Cn}){
 // the avenues' roadways run straight past the gates (the survey's footpath for the Walk is drawn out into them)
 R(As,-127.5,.5,KW,12.4);R(As,KE,.5,147,12.4);
 // brick pavements of the avenues in front of the gates, and brick from wall to wall inside
 R(Br,KW,-10,GW,22);R(Br,GE,-10,KE,22);R(Br,GW,WN,GE,WS);R(Br,-107.2,WS,-44.6,23.6);R(Br,65.2,WS,127.8,22.95);
 // the carriage way, and the three crossings between the lawns
 R(Gn,GW,RZ[0],123,RZ[1]);for(let i=0;i<3;i++)R(Gn,LX[i][1],LZ[0][0],LX[i+1][0],LZ[1][1]);
 // concrete driveway aprons, splayed at the kerbs
 g.fillStyle=Cn;poly([[KW,2.1],[KW+1,3.1],[GW,3.1],[GW,9.8],[KW+1,9.8],[KW,10.8]]);g.fill();poly([[KE,1.8],[KE-1,2.8],[123,2.8],[123,9.7],[KE-1,9.7],[KE,10.7]]);g.fill();
 // lawns
 for(const[a,b]of LX)for(const[e,f]of LZ)R(Gs,a,e,b,f);
 // the two flights of the ground file keep their stone
 for(const[a,b]of STAIRS)if(gy((a+b)/2,-2)>-.9)R(Cn,a,WN,b,2);
}

export default function build(){
 const pg=stone(5,'#c9a894',{scale:.22,k:.5,bump:.3}),chn=plain('#0d1211',.45,.5,'cwchain');
 const BOX=new THREE.BoxGeometry(1,1,1);
 const decalMap=(draw,here,x,y,z,ry)=>decal((g,W,H)=>{g.here=here;draw(g,W,H)},1024,768,1.22,.92,x,y,z,ry,{opaque:true,rough:.5});
 const onStair=(x,z)=>STAIRS.some(([a,b])=>x>a-.3&&x<b+.3&&z<2.2)&&gy(x,Math.min(z,1.5))>-.95;
 // a kerb or band along x at z, following the ramp at the Broadway end and leaving out the stairs
 const alongX=(x0,x1,z,w,h,m)=>{const cuts=[x0];if(x0<-97&&x1>-97)cuts.push(-97);for(const[a,b]of STAIRS)if(z<2.2&&gy((a+b)/2,-2)>-.9){if(a>x0&&a<x1)cuts.push(a);if(b>x0&&b<x1)cuts.push(b)}cuts.push(x1);cuts.sort((a,b)=>a-b);
  for(let i=0;i<cuts.length-1;i++){const a=cuts[i],b=cuts[i+1],xm=(a+b)/2;if(b-a<.05||onStair(xm,z))continue;const ya=gy(a+.01,5),yb=gy(b-.01,5),len=Math.hypot(b-a,yb-ya);add(BOX,m,xm,(ya+yb)/2+h-.15,z,{s:[len,.3,w],rz:Math.atan2(yb-ya,b-a)})}};
 const alongZ=(x,z0,z1,w,h,m)=>box(w,.3,z1-z0,m,x,gy(x,5)+h-.3,(z0+z1)/2);

 // ---- granite kerbs round the eight lawns; flush granite bands where the brick meets the carriage way and the crossings
 for(const[a,b]of LX)for(const[e,f]of LZ){alongX(a-KB,b+KB,e-KB/2,KB,KH,gran);alongX(a-KB,b+KB,f+KB/2,KB,KH,gran);alongZ(a-KB/2,e,f,KB,KH,gran);alongZ(b+KB/2,e,f,KB,KH,gran)}
 for(let i=0;i<3;i++)for(const z of[LZ[0][0]-KB/2,LZ[1][1]+KB/2])alongX(LX[i][1]+KB,LX[i+1][0]-KB,z,KB,.02,gran);
 for(const z of[RZ[0]-.1,RZ[1]+.1]){alongX(GW+.2,LX[0][0]-KB,z,KB,.02,gran);alongX(LX[3][1]+KB,GE-.2,z,KB,.02,gran)}

 // ---- the avenues' granite kerbs in front of the gates, dropped at the driveways
 for(const[x,d]of[[KW,-1],[KE,1]])for(const[a,b,h]of[[-10,2,.04],[2,10.8,.012],[10.8,22,.04]])box(.18,.3,b-a,gran,x+d*.09,Math.min(gy(x-d*.3,a),gy(x-d*.3,b),gy(x-d*.3,(a+b)/2))+h-.3,(a+b)/2);

 // ---- post and chain inside the kerbs
 {const PO=[],sp=2.5,H=.74;
  const span=(a,b)=>{const n=5;for(let q=0;q<n;q++){const t0=q/n,t1=(q+1)/n,sg=t=>H-.2*4*t*(1-t);bar([a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0+sg(t0),a[2]+(b[2]-a[2])*t0],[a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1+sg(t1),a[2]+(b[2]-a[2])*t1],.011,chn,3)}};
  const side=(x0,z0,x1,z1)=>{const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/sp));let prev=null;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;if(onStair(x,z)){prev=null;continue}const p=[x,gy(x,5),z];if(i<n)PO.push(p);if(prev)far(130,()=>span(prev,p));prev=p}};
  for(const[a,b]of LX)for(const[e,f]of LZ){const o=.32;side(a+o,e+o,b-o,e+o);side(b-o,e+o,b-o,f-o);side(b-o,f-o,a+o,f-o);side(a+o,f-o,a+o,e+o)}
  far(220,()=>{inst(new THREE.LatheGeometry([[.001,0],[.045,0],[.045,.04],[.03,.07],[.026,.74],[.04,.76],[.03,.79],[.045,.83],[.03,.88],[.001,.89]].map(p=>new THREE.Vector2(...p)),8),iron,PO)})}

 // ---- the north wall. Where the ground file's upper terrace ends along the walk, its face stands for the granite base of Dodge and Kent:
 // a plinth, drafted courses, a roll moulding under the first floor, and the grilled windows of the ground storey
 const LED=gy(-80,-7)>3,ST=STAIRS.filter(([a,b])=>gy((a+b)/2,-2)>-.9),WZ=LED?WN:-8.6;
 if(LED){const jm=stone(5,'#6b6253',{scale:.3,k:.4,bump:.2}),JV=[],GB=[],z=WN;let segs=[[-108,-44],[61,128]];for(const[a,b]of ST)segs=segs.flatMap(([p,q])=>a>p&&b<q?[[p,a-.02],[b+.02,q]]:[[p,q]]);
  for(const[a,b]of segs){const len=b-a,xm=(a+b)/2;box(len,2.45,.1,step,xm,-2.6,z+.05);box(len,.07,.14,smooth,xm,-.15,z+.07);
   add(new THREE.CylinderGeometry(.17,.17,len,12),smooth,xm,3.72,z+.05,{rz:Math.PI/2});box(len,.1,.1,smooth,xm,3.46,z+.05);box(len,.36,.16,smooth,xm,3.94,z+.08);
   far(160,()=>{for(let y=.45;y<3.4;y+=.6)box(len,.025,.02,jm,xm,y,z+.008)});
   for(let r=0;r<6;r++)for(let x=a+(r%2?.8:1.6);x<b-.2;x+=1.6)JV.push([x,.15+r*.6,z+.008]);
   // windows, one to a bay
   for(let x=a+2.4;x<b-1.4;x+=4.25){if(a<-100&&x<-96)continue;box(1.9,2.3,.06,smooth,x,.2,z+.03);box(1.5,1.9,.04,glass,x,.4,z+.06);box(2.1,.12,.16,smooth,x,.2,z+.08);box(2,.14,.12,smooth,x,2.5,z+.06);
    far(120,()=>{for(const h of[.75,1.35,1.95])box(1.5,.03,.03,iron,x,h,z+.11)});for(let k=0;k<12;k++)GB.push([x-.69+k*.125,1.35,z+.11])}}
  far(120,()=>{inst(new THREE.BoxGeometry(.025,.6,.02),jm,JV);inst(new THREE.BoxGeometry(.02,1.9,.02),iron,GB)})}

 // ---- Miller Theatre's poster cases on the Dodge wall inside the Broadway gate, each with a strip light under its hood
 {const bk=plain('#0d100f',.6,.2,'cwcasefr'),POST=[['COMPOSER','PORTRAITS','#1d2f4d','#d9a441'],['EARLY','MUSIC','#5a1e23','#e8dcc0'],['JAZZ','','#103c39','#f0c05a'],['POP-UP','CONCERTS','#2a2a33','#e2574c']];
  POST.forEach(([t1,t2,c1,c2],k)=>{const x=-104.4+k*1.6,y=gy(x,-5);box(1.28,2.05,.2,bk,x,y+.3,WZ+.1);box(1.36,.05,.28,bk,x,y+2.35,WZ+.14);box(1.08,.035,.04,globe,x,y+2.28,WZ+.22);for(const q of[-.5,.5])box(.05,.3,.05,bk,x+q,y,WZ+.1);
   far(80,()=>decal((g,W,H)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.strokeStyle=c2;g.globalAlpha=.55;for(let i=0;i<9;i++){g.lineWidth=5+i*2.5;g.beginPath();g.arc(W*(.2+.07*k),H*.62,40+i*46,-1.2+k*.5,1.1+k*.5+i*.12);g.stroke()}g.globalAlpha=1;
    g.fillStyle='#fff';g.textBaseline='middle';g.font='700 50px Helvetica,Arial,sans-serif';g.fillText('MILLER THEATRE',36,70);g.font='22px Helvetica,Arial,sans-serif';g.fillText('AT COLUMBIA UNIVERSITY',38,112);g.fillRect(36,140,W-72,3);
    g.fillStyle=c2;g.font='700 84px Georgia,serif';g.fillText(t1,36,236);g.fillText(t2,36,326);g.fillStyle='#fff';g.font='22px Helvetica,Arial,sans-serif';g.fillText('Broadway at 116th Street',36,H-80);g.fillText('millertheatre.com',36,H-46)},512,864,1.1,1.86,x,y+1.33,WZ+.206,0,{opaque:true,rough:.3}))});
  solid(-105.1,-98.9,WZ,WZ+.24,-3,1.5)}

 // ---- bicycle racks against the wall, litter bins by the lawn kerbs
 far(170,()=>{for(let k=0;k<6;k++){const x=-93-k*.9,y=gy(x,-5),z=WZ+.75;bar([x,y,z-.32],[x,y+.82,z-.32],.022,alu,6);bar([x,y,z+.32],[x,y+.82,z+.32],.022,alu,6);bar([x,y+.82,z-.32],[x,y+.82,z+.32],.022,alu,6)}});
 {const BN=[[-78,-4.2],[-22,-4.2],[24,-4.2],[46,-4.2],[92,-4.2],[-64,17.2],[-12,17.2],[34,17.2],[82,17.2],[108,17.2],[-105.2,-4.7],[123.3,17.7]].filter(p=>!onStair(p[0],p[1]));
  inst(new THREE.LatheGeometry([[.001,0],[.24,0],[.27,.05],[.27,.8],[.305,.84],[.27,.9],[.13,.98],[.001,.99]].map(p=>new THREE.Vector2(...p)),14),plain('#151a17',.6,.3,'cwbin'),BN.map(p=>[p[0],gy(p[0],p[1]),p[1]]));
  far(90,()=>inst(new THREE.CylinderGeometry(.275,.275,.02,14),iron,BN.flatMap(p=>[.25,.45,.65].map(h=>[p[0],gy(p[0],p[1])+h,p[1]]))));for(const p of BN)solid(p[0]-.27,p[0]+.27,p[1]-.27,p[1]+.27,-3,0)}

 // ---- drain grates along the carriage way, manhole covers in it and on the pavements
 far(110,()=>{const ci=stone(5,'#3b3a37',{scale:1.4,k:.5,bump:.4,rough:.6,metal:.3}),G=[],M=[],mg=new THREE.CylinderGeometry(.36,.36,.012,22),gg=new THREE.BoxGeometry(.6,.012,.42);
  const put=(L,g,x,z)=>{const y=gy(x,z)+.007;if(x<-97)add(g,ci,x,y,z,{rz:.0618,noShadow:true});else L.push([x,y,z])};
  for(const x of[-101,-72,-45,-20,25,47,62,85,112]){put(G,gg,x,RZ[0]+.32,0);put(G,gg,x+9,RZ[1]-.32)}
  for(const[x,z]of[[-99,6.9],[-66,5.4],[-36,6.6],[9.7,6.4],[9.9,-.8],[54.3,6.2],[81,7.5],[117,5.6],[-25,-5],[41,18.6],[-83,18.9],[101,-4.9]])put(M,mg,x,z);
  inst(gg,ci,G);inst(mg,ci,M);
  // on the Broadway pavement
  for(const[x,z]of[[-110.9,-1.3],[-111.8,13.6],[-112.6,7.2],[-109.6,18.4]])add(mg,ci,x,gy(x,z)+.007,z,{rz:.0618,noShadow:true});for(const[x,z]of[[129.3,-3.2],[130.6,14.1],[128.6,6.6]])add(mg,ci,x,gy(x,z)+.007,z,{noShadow:true})});

 // ---- blue-light emergency phones and campus map boards, one of each inside each gate
 {const blu=plain('#17347a',.5,.2,'cwblue'),lamp=pmat('cwbluelamp',{params:{color:'#5d86ff',roughness:.3},body:'gE=vec3(.25,.45,1.)*(.35+uNight*3.);'}),bk=plain('#0d100f',.6,.2,'cwcasefr');
  for(const[x,z,ry]of[[-101.6,-4.5,-Math.PI/2],[119.6,17.4,Math.PI/2]]){const y=gy(x,z),c=Math.sin(ry);box(.24,2.5,.3,blu,x,y,z);box(.3,.06,.36,blu,x,y+2.5,z);cyl(.07,.07,.2,lamp,x,y+2.56,z,10);box(.02,.36,.2,alu,x+c*.125,y+1.02,z);
   far(70,()=>decal((g,W,H)=>{g.fillStyle='#f2f4f8';g.font='700 54px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';'EMERGENCY'.split('').forEach((t,i)=>g.fillText(t,W/2,(i+.5)*H/9))},72,512,.14,.98,x+c*.124,y+1.96,z,ry));solid(x-.15,x+.15,z-.17,z+.17,y-1,y+2.6)}
  const NAMES=[['Low Library',10,-97],['Butler Library',10,137],['Dodge',-76,-17],['Kent',96,-17],['Pulitzer',-76,31],['Hamilton',96,31],['Lerner',-77,122],['Earl',-74,-98],['Mathematics',-98,-138],['Havemeyer',-76,-196],['Pupin',-50,-284],['Uris',10,-205],['Avery',72,-138],["St. Paul's Chapel",97,-98],['Philosophy',110,-57],['Mudd',85,-284]];
  const map=(g,W,H)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,W,H);g.fillStyle='#1d3f8c';g.fillRect(0,0,W,84);g.fillStyle='#fff';g.font="600 44px Georgia,serif";g.textBaseline='middle';g.fillText('COLUMBIA UNIVERSITY',28,44);g.font="26px Georgia,serif";g.textAlign='right';g.fillText('Morningside Campus',W-28,46);g.textAlign='left';
   // the plan, drawn from this model's own outlines, north up
   const k=1.36,X=x=>34+(x+150)*k,Z=z=>104+(z+305)*k,r=(c,a,b,e,f)=>{g.fillStyle=c;g.fillRect(X(a),Z(b),(e-a)*k,(f-b)*k)};
   r('#d9d4c6',-150,-305,150,172);r('#ece7da',-108,-296,128,163);r('#b8c9a0',-34.5,30,52.4,104);for(const[a,b]of LX)for(const[e,f]of LZ)r('#b8c9a0',a,e,b,f);r('#cfc9ba',-108,RZ[0],128,RZ[1]);
   for(const[a,b,e,f]of[[-107.4,-25.8,-44.7,-8.6],[65.2,-25.5,127.8,-8.9],[-107.2,23.5,-44.6,39.6],[65.2,22.9,127.8,39.1],[-30,112.4,50,163],[-19.3,-113.9,39.3,-82.1],[-4.9,-128.2,24.9,-77.2]])r('#8c3b2c',a,b,e,f);
   g.font="600 15px Arial,sans-serif";g.textAlign='center';NAMES.forEach(([n,x,z],i)=>{g.fillStyle='#1d3f8c';g.beginPath();g.arc(X(x),Z(z),11,0,7);g.fill();g.fillStyle='#fff';g.fillText(i+1,X(x),Z(z)+1)});
   g.textAlign='left';g.fillStyle='#1d2430';g.font="24px Georgia,serif";NAMES.forEach(([n],i)=>g.fillText((i+1)+'   '+n,500+(i>7?262:0),150+(i%8)*44));
   g.fillStyle='#c2372d';g.beginPath();g.arc(X(g.here[0]),Z(g.here[1]),10,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.beginPath();g.arc(512,560,10,0,7);g.fill();g.stroke();g.fillStyle='#1d2430';g.font="600 26px Georgia,serif";g.fillText('You are here',536,561);
   g.font="20px Georgia,serif";g.fillText('College Walk · West 116th Street',500,620);for(const[t,x]of[['BROADWAY',-132],['AMSTERDAM AVENUE',140]]){g.save();g.translate(X(x),Z(60));g.rotate(-Math.PI/2);g.font="15px Arial,sans-serif";g.fillText(t,0,0);g.restore()}};
  // the boards stand along the lawn kerbs, facing the brick walks
  for(const[x,z]of[[-100.4,16.96],[118.6,-3.96]]){const y=gy(x,z);for(const q of[-1,1])box(.07,2.05,.07,bk,x+q*.62,y,z);box(1.32,1.06,.09,bk,x,y+.98,z);box(1.4,.05,.12,bk,x,y+2.04,z);
   far(110,()=>{for(const q of[-1,1])decalMap(map,[x,z],x,y+1.51,z+q*.048,q>0?0:Math.PI)});solid(x-.7,x+.7,z-.1,z+.1,y-1,y+2.1)}}

 // ---- the pink granite benches at the ends of the four outer lawns: a slab on two blocks
 for(const x of[LX[0][0]-.55,LX[0][1]+.5,LX[3][0]-.5,LX[3][1]+.55])for(const z of[-.6,13.15]){const y=gy(x,z);box(.66,.13,2.3,pg,x,y+.33,z);for(const s of[-1,1])box(.5,.33,.36,pg,x,y,z+s*.78);solid(x-.33,x+.33,z-1.15,z+1.15,y-1,y+.5)}
}
