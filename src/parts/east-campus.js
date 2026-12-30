// East of Amsterdam. Survey roof lines, the bridge and the two courts measured against the 2024 ortho.
import {THREE,scene,add,box,cyl,lathe,prism,tube,bar,solid,inst,range,M4,entab,lines,rail,fence,lamps,hedge,far,fblock,lime,gran,smooth,step,brick,glass,dkb,copper,bronze,iron,dark,wood,globe,alu,concrete,hedgeM,bluestone,stone,plain,groundAt,pmat,water,slabs as GS} from '../kit.js';
import {solids} from '../city.js';import {TREES} from '../content.js';
// three trees in the shared list that the 2024 aerial photo does not show: two on the Revson lawn, one where the ramp north of Philosophy Hall runs
for(const[x,z]of[[145,-70],[145,-52],[114,-84]]){const i=TREES.findIndex(t=>t[0]===x&&t[1]===z);if(i>=0)TREES.splice(i,1)}
const P=Math.PI,W=-P/2,E=P/2,B=6.43,C=6.43,BT=B+1.05;   // the plaza, both links to the campus, the Law School door and the SIPA court are one level
const fin=stone(3,'#d2cbba',{k:.5,bump:.2,flood:.09}),conc=stone(3,'#9d9888',{k:.65,bump:.45,flood:.04}),blade=stone(3,'#b4aa98',{k:.5,bump:.3,flood:.05}),cas=stone(1,'#bdb2a0',{scale:.6,k:.4,bump:.25,flood:.12}),cas2=stone(3,'#b1a592',{k:.5,bump:.2,flood:.12}),tilr=stone(0,'#6e4a3b',{scale:.9,k:.7,bump:.9}),pink=stone(5,'#93806f',{scale:.16,k:.4,bump:.3}),slate=plain('#45525c',.37,.32),zinc=plain('#989da0',.48,.52),sea=pmat('ec-sea',{params:{color:'#7fa399',roughness:.2,metalness:.1},body:'gE=vec3(.75,.95,.8)*uNight*(.1+.16*vn(floor(vec2(vWP.x+vWP.z,vWP.y)*vec2(.25,.27))*3.7));'}),joint=plain('#4a3f36',.9),seaL=plain('#86a19a',.2,.15),shade=plain('#94a6a6',.68),clay=stone(0,'#6f483d',{scale:.42}),soil=plain('#3f3329'),leaf=stone(7,'#395124',{scale:.9,k:.9,bump:1.2});
const pane=pmat('east-glass',{params:{color:'#5d696d',roughness:.14,metalness:.22},body:`
 vec2 q=vec2(vWP.x+vWP.z,vWP.y);
 float a=vn(floor(q*vec2(.72,.26))*4.25);
 gAlb*=.72+.64*a+.48*vn(q*.11)+.22*sin(.18*q.y);
 gE=vec3(1.,.8,.56)*uNight*(.016+.53*smoothstep(.53,.72,a));`});
// the law school's paler, greener glass is the same shader in another colour
const PB=`
 vec2 q=vec2(vWP.x+vWP.z,vWP.y);
 float a=vn(floor(q*vec2(.72,.26))*4.25);
 gAlb*=.72+.64*a+.48*vn(q*.11)+.22*sin(.18*q.y);
 gE=vec3(1.,.8,.56)*uNight*(.016+.53*smoothstep(.53,.72,a));`;
const lawG=pmat('east-glass',{params:{color:'#80979b',roughness:.22,metalness:.04},body:PB}),span=plain('#5c757a',.45),fog=plain('#a3aca6',.4),white=plain('#cfd2d0',.55,.15),fr=plain('#b9c2b8',.6),teal=plain('#4c7868',.6),planks=stone(3,'#85766a',{scale:.9,k:.6}),rust=stone(3,'#5b3d38',{k:.6,bump:.2}),violet=plain('#6d5a9c',.8),flash=plain('#d6d2c6',.8);
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],blk=(a,b,c,d,y,t,m)=>box(b-a,t-y,d-c,m,(a+b)/2,y,(c+d)/2),
 face=(x,z,r)=>{const p=M4(x,z,r),b=(u,y,v,w,h,d,m)=>box(w,h,d,m,...p(u,y,v),{ry:r});return{p,b,r}},
 S=(x0,x1,z0,z1,y0,y1=y0,steps=0,ax='z',o={})=>({x0,x1,z0,z1,y0,y1,steps,ax,...o});
// the rest of the International Affairs Building (118th Street side, podium): concrete with wide glazing
export const photo=[[/School of International/,2,[.33,.31,.265],14,0,-1,1.66]];
export const drop=[[185,-30],[285,-110],/^Jerome Greene Hall$/,/^Casa Italiana$/,/^Faculty House$/,/^President's House$/];
export const slabs=[
 S(129.4,155,-38,-29.2,B,B,0,'z',{bridge:1,look:1}),S(155,158.75,-38,-31,B,B,0,'z',{bridge:1,look:1}),S(158.75,171.88,-75.2,-29.2,B,B,0,'z',{look:1}),
 // the links to the stair by Kent Hall and to the ramp along the north side of Philosophy Hall
 S(127.9,129.4,-33.3,-30,B,B,0,'z',{bridge:1,look:1}),S(127,129.4,-85.4,-82.7,B,B,0,'z',{bridge:1,look:1}),S(158.7,159.9,-85.4,-83.33,B,B,0,'z',{bridge:1,look:1}),
 S(158.7,171.2,-83.33,-75.2,C,C,0,'x',{look:1}),
 S(155,158.75,-31,-19.4,B,-1.18,42),
 S(171.88,218.65,-75.2,-30.5,C,C,0,'x',{look:1})
];
// the deck is modelled in revson(): the plain bridge slab in ground.js is kept for walking on, not drawn
for(const s of GS)if(s.bridge&&s.z1===-38&&s.x1===162)s.look=1;
export const level=[[290,-135,300,-65,-1.32],[290,-60,300,-35,-1.56],[290,-30,300,-5,-1.94],[275,0,300,20,-2.9],[280,25,300,60,-3.7],
 [160,-115,165,-95,.33],[160,-100,160,-100,.05],[160,-95,160,-95,-.65],[160,-90,160,-90,-1.2],[160,-85,160,-85,-1.35],[160,-25,165,-15,-1.1]];
export function paint(g,{R,Br,Gn,Gs,Cn,As,Wt}){
 R(Gn,218.65,-75.1,267,-8);R(As,218.65,-69,228.6,-15.6);R(Br,219.6,-16,224.6,-1);R(Br,224.6,-16,228.4,-8.6);R(Br,225,-40,242.74,-36);R(Br,229,-69,232,-12);
 for(const [a,b] of[[-56.9,-41],[-34.6,-11]])R(Gs,232,a,242,b);
 // the President's garden: a brick terrace round a small lawn, planting beds, and the paved court behind Faculty House
 R(Gs,258,-41.4,281,-7.8);R(Br,264.2,-26.9,273.8,-15);R(Gs,266.4,-24.7,271.6,-17);R(Br,273.8,-24,281,-21.6);R(Br,267.6,-41.4,269.6,-26.9);R(Br,284.4,-44.6,293,-32.2);
 R(Cn,290.5,-135,300,-6);R(Br,155,-84,171.9,-29.2);
 // Amsterdam Avenue goes on underneath: the deck has its own surface, so the ground here is painted as street (amsterdam.js lays the road itself)
 R(Cn,128,-84,155,-29);R(As,134.5,-84,151.3,-29);
 R(Gn,167.6,-75.2,172,-29.2);R(Cn,155,-31,158.75,-19.4);
}
// slatted bench, back toward ry+PI; o.flat = no back
function bench(x,z,ry=0,o={}){
 const y=o.y??groundAt(x,z).h,p=M4(x,z,ry),L=o.len||1.8,m=wood,q=(w,h,d,u,v,n,mm,rx=0)=>{box(w,h,d,mm,...p(u,y+v,n),{ry,rx}).rotation.order='YXZ'};
 for(let i=0;i<4;i++)q(L,.045,.095,0,.42,-.165+i*.11,m);
 for(const s of[-1,1]){q(.06,.42,.42,s*(L/2-.22),0,0,iron);if(!o.flat){q(.05,.46,.05,s*(L/2-.22),.44,-.25,iron,-.2);q(.05,.04,.44,s*(L/2-.22),.62,0,iron)}}
 if(!o.flat)for(let i=0;i<3;i++)q(L,.09,.03,0,.56+i*.13,-.27-i*.028,m,-.2);
 const a=p(-L/2,0,-.3),b=p(L/2,0,.25);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-.5,y+.45)}
// plaza table: slatted top with a fixed bench on two sides
function table(x,z,y){
 for(let i=0;i<7;i++)box(1.7,.045,.1,wood,x,y+.72,z-.36+i*.12);for(const s of[-1,1]){box(.08,.72,.62,iron,x+s*.6,y,z);
  for(let i=0;i<3;i++)box(1.7,.045,.1,wood,x,y+.42,z+s*(.86+i*.12-.12));for(const u of[-.6,.6])box(.07,.42,.3,iron,x+u,y,z+s*.86)}
 solid(x-.85,x+.85,z-1.05,z+1.05,y-.3,y+.75)}
function doors(f,x,y,n=2,m=dkb){
 const {b}=f,l=n*1.02;b(x,y,.08,l+.2,2.96,.15,m);b(x,y+2.32,.17,l,.55,.08,pane);
 for(let i=0;i<n;i++){const u=x+(i-(n-1)/2)*1.02;b(u,y+.16,.18,.93,2.07,.08,glass);
 far(80,()=>{b(u,y+1,.24,.96,.08,.06,m);b(u+(i%2?-.34:.34),y+.81,.29,.04,.58,.06,alu)})}
}
// Greene Hall: a curtain wall of narrow lights between deep limestone fins.
function law(){
 const a=171.88,b=201.28,c=-73.13,d=-17.66;
 blk(a,b,c,d,-6,32.96,lawG);solid(a,b,c,d,-6,33);
 blk(a-.13,b+.13,c-.13,d+.13,32.96,33.3,blade);
 for(const [x,z,r,w,n] of [[a,-45.395,W,d-c,44],[b,-45.395,E,d-c,44],[186.58,c,P,b-a,24],[186.58,d,0,b-a,24]]){
  const {p,b:q}=face(x,z,r),s=w/n;
  for(let i=0;i<=n;i++){const u=i*s-w/2;q(u,9.36,.51,.19,24.55,1.05,blade);
   if(i%5===0&&!(r===W&&Math.abs(u-11.35)<3.6))q(u,-3,-.01,.61,12.36,.85,slate)}
  far(200,()=>{for(let i=0;i<n;i++)for(const k of[.12,.88])q((i+k)*s-w/2,9.4,.07,.06,23.5,.08,dkb)});
  // ground storey: fogged glass panels between the slate piers, a dark frame round each
  for(let i=0;i+5<=n;i+=5){const u=(i+2.5)*s-w/2,l=5*s-.61;if(r===W&&Math.abs(u-11.35)<5.4)continue;{const y=r===W?B:5.58;q(u,y,.05,l,9.18-y,.1,fog);}far(150,()=>{q(u,8.98,.12,l,.2,.08,dkb);q(u,r===W?B:5.58,.12,l,.14,.08,dkb);for(const k of[-1,0,1])q(u+k*l/3-(k?0:0),5.6,.12,k?.07:.0001,3.5,.08,dkb)})}
  for(let j=0;j<6;j++){
   const y=9.4+j*3.93;q(0,y,.035,w,.98,.08,span);
   far(180,()=>{for(const h of[-.04,.96,1.86])q(0,y+h,.08,w,.075,.07,dkb);
    for(let i=0;i<n;i++){const k=Math.sin(i*17.53+j*24.4+r+.7);if(k>.49)q((i+.5)*s-w/2,y+3.9-(k-.48)*4.8,.045,s-.19,(k-.48)*4.8,.05,shade)}
   })
  }
 }
 // Projecting reading room on 116th, mechanical enclosure and return air grilles
 // the profile is a wedge: a deep sill thrown forward under slanted glass and a flat lid
 {const Z=-17.7,pr=(P,w,x)=>prism(P,w,conc,x,0,Z,{ry:W}),end=[[0,21.6],[3.2,21.95],[4.75,23.05],[4.75,23.4],[3.55,25.85],[4.3,26.05],[4.3,26.75],[0,26.75]];
  for(const x of[179.2,193.85])pr(end,.36,x);pr([[0,21.6],[3.2,21.95],[4.75,23.05],[4.75,23.4],[0,23.4]],14.4,186.5);pr([[0,25.75],[3.5,25.75],[4.3,26.05],[4.3,26.75],[0,26.75]],14.4,186.5);prism([[0,23.4],[4.2,23.4],[3.3,25.76],[0,25.76]],14.3,lawG,186.5,0,Z,{ry:W});
  for(const x of range(181.3,191.7,5))bar([x,23.4,Z+4.24],[x,25.78,Z+3.34],.05,dkb,4)}
 rail(179.2,-13.7,193.9,-13.7,26.75,{open:1});
 blk(172.25,200.9,-72.7,-18,33.47,33.53,concrete);blk(178.8,194.2,-67,-23.8,33.53,34.3,rust);
 for(const x of[179,194]){box(.38,3.53,43.25,concrete,x,35.7,-45.4);for(const z of range(-65,-26,14))box(.45,2.75,2.52,slate,x,35.88,z)}
 for(const z of[-66.87,-23.98])box(15.1,3.53,.38,concrete,186.5,35.7,z);
 // plant on a red membrane, as in the 2024 aerial photo: crowded at the north end, bare to the south
 for(const [x0,x1,z0,z1,h] of[[181.5,188.6,-67.2,-65,1.3],[181.4,184.2,-64.4,-61.3,1.9],[185.3,188.8,-64.6,-62.4,1.5],[181.5,187.8,-60.6,-57.3,2.1],[184.4,189,-56.6,-53,1.8],[181.4,184,-55.6,-51.2,1.4],[184.6,188.6,-51.6,-47.6,2],[181.2,183.8,-50,-45.9,1.6],[182,188.8,-46.8,-42.1,2.2],[189.2,191,-40.8,-39.2,1.2]])
  {blk(x0,x1,z0,z1,34.5,34.5+h,h>1.7?alu:flash);if(h>1.4)for(const k of[-.25,.25])cyl(.75,.75,.1,iron,(x0+x1)/2+k*(x1-x0),34.5+h,(z0+z1)/2,14)}
 for(const z of[-62,-52])bar([184.2,35.2,z],[184.2,35.2,z+8],.16,alu,8);
 // Library terrace and west lobby
 blk(158.75,171.88,-75.2,-29.2,-4,B-.06,pink);solid(158.75,171.88,-75.2,-29.2,-4,B-.1);blk(158.75,167.6,-75.2,-29.2,B-.06,B,redpave);blk(167.6,171.88,-75.2,-29.2,B-.06,B+.02,gran);
 blk(158.75,171.88,-29.2,-20.46,-5,BT,pink);solid(158.75,171.88,-29.2,-20.46,-5,BT);box(13.3,.1,.5,smooth,165.3,BT,-29);
 // the long planter and the row of benches before the library windows (2024 aerial photo)
 blk(163.8,166.8,-73.4,-59.6,B,B+.46,gran);blk(163.98,166.62,-73.2,-59.8,B+.46,B+.49,soil);solid(163.8,166.8,-73.4,-59.6,B-.3,B+.9);inst(dome,hedgeM,range(-72,-61,8).map((z,i)=>[165.3,B+.62,z,i,.95,.4+.12*Math.sin(i*4),.8]));
 for(const z of[-56.4,-50,-43.6])bench(164.3,z,W,{len:2.9,flat:1,y:B});
 blk(201.28,218.65,-75.2,-30.5,-5,C,pink);solid(201.28,218.65,-75.2,-30.5,-5,C);
 blk(171.88,201.28,-75.2,c,-4,C,gran);solid(171.88,201.28,-75.2,c,-4,C);
 blk(201.28,218.65,-30.5,-23.91,-5,14.71,concrete);solid(201.28,218.65,-30.5,-23.91,-5,14.71);
 blk(201.28,218.65,-23.91,-8.22,-5,6.24,pink);solid(201.28,218.65,-23.91,-8.22,-5,6.24);
 const f=face(a,-34.05,W);doors(f,0,B,4,alu);for(const s of[-1,1]){f.b(s*3.35,B,.1,2.3,2.75,.08,glass);f.b(s*2.18,B,.16,.1,2.85,.14,dkb);f.b(s*4.55,B,.16,.1,2.85,.14,dkb)}f.b(0,8.9,.1,9,.38,.08,glass);f.b(0,8.8,.16,9.1,.1,.14,dkb);
 lines(['ARTHUR W. DIAMOND LAW LIBRARY'],2.9,.2,a-.26,8.65,-41.9,W,74,{font:'Helvetica,Arial,sans-serif',color:'#20262a',shade:'#0000'});
 for(const z of range(-72,-39.8,15))box(.09,3,.24,dkb,a-.09,B,z);
 box(8.66,.49,10.4,dkb,167.64,10.35,-34.05);box(8.55,.1,10.25,fin,167.64,10.25,-34.05);
 box(1.1,10.35-B,1.1,dkb,164.4,B,-34.05);solid(163.85,164.95,-34.6,-33.5,B,10);
 for(const s of[-1,1])prism([[-5.2,0],[5.2,0],[5.2,.84],[2,.49],[0,.43],[-2,.49],[-5.2,.84]],.14,dkb,163.36+8.45*(s+1)/2,10.35,-34.05,{ry:W});
 for(const x of[164.5,167,169.5])for(const z of range(-38.1,-30,5))cyl(.1,.1,.04,globe,x,10.22,z,8);
 // Street addition. Travertine base, sea-green glass, horizontal brise soleil and lenticular skylight.
 blk(158.76,207.72,-20.46,-8.2,-6,2.47,pink);solid(158.76,207.72,-20.46,-8.2,-6,11.7);
 blk(207.72,216.1,-23.91,-12.7,6.24,11.7,sea);
 blk(207.6,216.3,-24,-12.5,11.7,12,flash);blk(208,215.9,-23.6,-12.9,12,12.03,conc);blk(203.6,216.2,-29.4,-25,14.71,14.75,rust);blk(205,214.8,-29,-25.4,14.75,15.25,lawG);for(const x of range(205,214.8,7))box(.08,.06,3.7,dkb,x,15.25,-27.2);for(const z of[-29.95,-24.45])blk(201.3,218.6,z-.25,z+.25,14.71,15.35,concrete);
 for(const [x,z,r,w,n] of [[183.24,-8.2,0,48.96,7],[158.76,-14.33,W,12.26,1],[207.72,-14.33,E,12.26,1]]){
  const {b:q}=face(x,z,r);
  q(0,2.47,-.24,w,7.84,.48,sea);q(0,10.31,-.02,w,1.15,.6,flash);q(0,11.38,.06,w+.3,.1,.8,white);
  for(let i=0;i<=n;i++){const u=w*(i/n-.5);if(r===0)q(u,2.47,.5,.3,9.75,.95,white);
   if(i<n)far(140,()=>{for(let k=0;k<4;k++)q(u+k*w/n/4,2.47,.05,.06,7.84,.12,k?slate:white);for(const y of[-2.25,-.62,1.01])q(u+w/n/2,y,.022,w/n,.018,.03,joint);for(const k of[0,.25,.5,.75])q(u+k*w/n,yStreet(x),.022,.018,5.6,.03,joint)})}
  q(0,2.5,.03,w,.95,.06,seaL);for(let j=0;j<11;j++)q(0,3.55+j*.62,.34,w+(r?.6:.3),.05,.58,zinc)
 }
 // glass-and-steel rail along the terrace edge
 far(200,()=>{for(const [x0,z0,x1,z1] of[[159,-8.6,207.4,-8.6],[159.1,-20.2,159.1,-8.6]]){const n=Math.round(Math.hypot(x1-x0,z1-z0)/.55);for(const h of[.55,1])bar([x0,11.7+h,z0],[x1,11.7+h,z1],.022,iron,5);for(let i=0;i<=n;i++)cyl(.013,.013,1,iron,x0+(x1-x0)*i/n,11.7,z0+(z1-z0)*i/n,4)}});
 // two long planters at the corner: clipped domes over a skirt of violet flowers
 for(const [x,z,w,d] of[[157.75,-13.6,.95,3.9],[163.9,-7.25,3.9,.95]]){const y=groundAt(x,z).h-.05,l=w>d;box(w,.75,d,iron,x,y,z);solid(x-w/2,x+w/2,z-d/2,z+d/2,y-.5,y+1.9);
  const D=[],V=[];for(let i=0;i<4;i++){const k=(i-1.5)*.93;D.push([x+(l?k:0),y+1.2,z+(l?0:k),0,l?.72:.55,.7,l?.55:.72])}for(let i=0;i<70;i++){const k=(i/69-.5)*3.7,e=(i%2?1:-1)*(.38+.12*Math.sin(i*2.1));V.push([x+(l?k:e),y+.74+.13*Math.sin(i*5.3),z+(l?e:k),i,.13,.1,.13])}
  inst(dome,hedgeM,D);far(150,()=>inst(lump,violet,V))}
 function yStreet(x){return x<161?-1:-3.15}
 blk(158.76,207.72,-20.46,-8.2,11.5,11.7,zinc);
 const g=groundAt(185.5,-8).h;box(11,5.6,.32,pane,185.5,g,-8.1);doors(face(185.5,-7.92,0),0,g,6,alu);
 box(11.4,.17,2.65,slate,185.5,g+3.27,-6.8);
 lines(['JEROME L. GREENE HALL'],2.7,.2,160.45,.62,-8.155,0,104,{color:'#efebe4',shade:'#0000'});lines(['COLUMBIA LAW SCHOOL'],2.4,.2,158.715,.62,-9.9,W,112,{color:'#efebe4',shade:'#0000'});
 const ring=Array.from({length:32},(_,i)=>{let u=i*P/16;return[164.72+3.34*Math.cos(u),-17+6.78*Math.sin(u)]});
 {const G=new THREE.CylinderGeometry(1,1.2,8.3,48,1,true);add(G,zinc,164.72,9.65,-17,{s:[3.34,1,6.78]});
  for(let i=0;i<32;i++){const[x,z]=ring[i],[X,Z]=ring[(i+1)%32],u=i*P/16;bar([164.72+4.03*Math.cos(u),5.5,-17+8.16*Math.sin(u)],[x+.02*Math.cos(u),13.8,z+.02*Math.sin(u)],.035,alu,4);
   box(Math.hypot(X-x,Z-z)+.06,.2,.28,zinc,(x+X)/2,13.74,(z+Z)/2,{ry:Math.atan2(z-Z,X-x)})}}
 cyl(1,1,.13,sea,164.72,13.68,-17,32,{s:[3.3,1,6.75]});box(.14,.18,13.4,zinc,164.72,13.8,-17);
 for(let i=-5;i<=5;i++)box(6.65*Math.sqrt(1-i*i/36),.1,.08,zinc,164.72,13.81,-17+i*1.11);
}
export default function build(){decks();law();revson();sipa();casa();east();wien();houses()}

// Revson: granite edging and seat walls, clipped beds with a row of small trees, metal parapet.
export const trees=range(-73,-40.4,6).map(z=>[156.6,z,6.6,1]);
const lump=new THREE.IcosahedronGeometry(1,1);
// a clipped shrub with an uneven, leafy outline
const dome=(()=>{const g=new THREE.SphereGeometry(1,18,12),a=g.attributes.position,n=g.attributes.normal;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=1+.045*Math.sin(x*19+y*13)*Math.sin(z*21-y*11)+.03*Math.sin(x*37-z*31+y*23);a.setXYZ(i,x*k,y*k,z*k);const e=.35*Math.sin(x*31+y*17),f=.35*Math.sin(z*29-y*23);n.setXYZ(i,x+e,y+.2*Math.sin(x*27-z*33),z+f)}return g})();
function bed(x,z,w,d,y,h=.46){
 box(w,h,d,gran,x,y,z);box(w+.1,.095,d+.1,pink,x,y+h-.08,z);
 box(w-.34,.04,d-.34,soil,x,y+h,z);solid(x-w/2,x+w/2,z-d/2,z+d/2,y-.3,y+h+.23);
 const L=[];for(let i=0;i<Math.floor(w*d*1.3);i++){
  const a=(i*.618034%1-.5)*(w-1),b=(i*.27951%1-.5)*(d-1),v=.45+.12*Math.sin(i*65.1);
  L.push([x+a,y+h+.16,z+b,i,.59,v,.57])
 }if(L.length)far(180,()=>inst(lump,hedgeM,L))
}
function flight(x0,z0,x1,z1,y,t){
 const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/1.7);
 for(let i=0;i<=n;i++)cyl(.035,.035,1,iron,x0+(x1-x0)*i/n,y+(t-y)*i/n,z0+(z1-z0)*i/n,7);
 for(const h of[.48,1])bar([x0,y+h,z0],[x1,t+h,z1],.031,iron)
}
// The plaza parapet: paired iron posts, frosted glass in every bay, a flat metal handrail.
const sheet=pmat('ec-rail-glass',{params:{color:'#8fa39d',roughness:.12,transparent:true,opacity:.3},body:''});
function glassRail(x0,z0,x1,z1,y){
 const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/2.1)),r=Math.atan2(-(z1-z0),x1-x0),p=M4((x0+x1)/2,(z0+z1)/2,r),b=(w,h,d,m,u,v)=>box(w,h,d,m,...p(u,y+v,0),{ry:r}),s=len/n;
 b(len,.06,.13,alu,0,1.02);b(len,.045,.05,iron,0,.86);b(len,.045,.05,iron,0,.1);
 for(let i=0;i<=n;i++)for(const k of i===0?[.05]:i===n?[-.05]:[-.12,.12])b(.05,1.02,.06,iron,i*s-len/2+k,0);
 for(let i=0;i<n;i++)b(s-.46,.6,.016,sheet,(i+.5)*s-len/2,.2);
 solid(Math.min(x0,x1)-.08,Math.max(x0,x1)+.08,Math.min(z0,z1)-.08,Math.max(z0,z1)+.08,y-.4,y+1.05)}
const redpave=stone(0,'#7d4a40',{scale:1.1,k:.75,bump:.7}),band=stone(5,'#b9ab95',{scale:.3,k:.4,bump:.3}),blades=plain('#4d6b28',.9),
 bin=(x,z,y)=>{cyl(.31,.28,.84,iron,x,y,z,16);cyl(.34,.33,.07,dkb,x,y+.84,z,16);cyl(.2,.2,.02,dark,x,y+.91,z,14);solid(x-.3,x+.3,z-.3,z+.3,y-.2,y+.9)};
function revson(){
 // deck surface: red brick squares between pale stone bands
 const U=B-1.1;   // underside
 for(const[a,b,c,d]of[[129.4,155,-85.4,-29.2],[155,158.75,-85.4,-31],[158.75,159.9,-85.4,-83.33],[127.9,129.4,-33.3,-30],[127.9,129.4,-85.4,-82.7]]){blk(a,b,c,d,a<129?B-.5:U,B-.06,conc);blk(a,b,c,d,B-.06,B,redpave)}
 for(const x of[129.86,137.15,147.15,153.5])blk(x,x+.52,-85.4,-29.2,B,B+.032,band);for(const x of[127.9,129.1])blk(x,x+.3,-33.1,-30.2,B,B+.03,band);
 blk(127.9,129.4,-85.2,-82.9,B,B+.03,concrete);
 for(const z of[-84.95,-77.5,-67.4,-57.4,-47.4,-37.4,-30])blk(128,153.5,z,z+.46,B,B+.03,band);
 // lawn in a low double kerb
 blk(138.3,146.4,-76.4,-38.1,B,B+.14,grass);
 for(const x of[137.9,146.8]){box(.86,.2,39.3,step,x,B,-57.25);box(.5,.3,38.6,step,x+(x<140?.18:-.18),B,-57.25);solid(x-.43,x+.43,-76.9,-37.6,B-.3,B+.3)}
 for(const z of[-76.75,-37.75]){box(9.7,.2,.86,step,142.35,B,z);box(8.9,.3,.5,step,142.35,B,z+(z<-60?.18:-.18));solid(138,146.7,z-.43,z+.43,B-.3,B+.3)}
 // parapets on both street sides and along Philosophy Hall, open where the two link bridges join
 for(const [z,end] of[[-85.2,159.9],[-29.4,154.92]]){const l=end-129.4,m=129.4+l/2;
  box(l,.2,.5,gran,m,B,z);glassRail(129.5,z,end,z,B+.2);
  const o=Math.sign(z+56);if(o>0)box(l,1.3,.9,concrete,m,B-1.12,-28.75);prism([[0,0],[.75,.18],[.75,1.06],[0,1.16]],l,concrete,m,B-1.12,o>0?-28.3:z+o*.12,{ry:o>0?W:E})}
 // an open slot separates the deck from Philosophy Hall; the two links cross it
 box(.4,.2,49.4,gran,129.62,B,-58.05);glassRail(129.62,-82.75,129.62,-33.35,B+.2);glassRail(129.62,-29.95,129.62,-29.5,B+.2);
 for(const z of[-85.25,-82.8,-33.2,-30.1])rail(127.95,z,129.45,z,B);
 rail(159.8,-87.2,159.8,-85.3,B);
 for(const x of[155.13,158.6])flight(x,-31,x,-19.4,B,-1.18);
 rail(154.95,-31,154.95,-29.5,B);rail(158.8,-31,158.8,-29.2,B);
 bed(156.6,-57.5,4.4,39.8,B);
 {const L=[];for(let i=0;i<46;i++)L.push([155+(i*.618%1)*3.1,B+.72+.12*Math.sin(i*3),-76.4+i*.83,i,.5+.14*Math.sin(i*5),.5+.2*Math.sin(i*2.3),.55]);far(220,()=>inst(lump,leaf,L))}
 for(let i=0;i<8;i++)bench(153.1,-74.7+i*5,W,{len:2.9,flat:1});
 for(const z of[-76.3,-71.3,-66,-60,-54.7,-48.5])table(131.95,z,B);
 for(const x of[137.9,144.1])table(x,-31.6,B);
 for(const [x,z] of [[160,-39],[161,-39],[162,-39],[149.2,-30.3],[150,-30.3],[150.8,-30.3],[132,-30.3],[132.8,-30.3],[133.6,-30.3],[148.4,-83],[149.2,-83],[150,-83]])bin(x,z,B);
 // splayed concrete piers with wedge capitals carry it over Amsterdam Avenue
 const h=U-.6+1.42,pier=[[-.62,0],[.62,0],[.44,h-1],[.95,h-.86],[.95,h],[-.95,h],[-.95,h-.86],[-.44,h-1]];
 for(const x of[132.4,152.35])for(const z of range(-82.2,-31,8)){prism(pier,.95,conc,x,-1.42,z,{ry:0});solid(x-.62,x+.62,z-.5,z+.5,-2,U)}
 for(const x of[132.4,152.35])box(1.5,.62,55.6,conc,x,U-.6,-57.2);
 for(const z of range(-81,-32,8))box(20.2,.9,.6,conc,142.4,U-.88,z);
 for(const x of[131.2,136.5,142.4,148.3,153.6])for(const z of range(-79,-34,7))cyl(.17,.11,.12,globe,x,U-.12,z,10);
 // the city's clearance plate, over the avenue on both faces
 for(const [z,r] of[[-86.1,P],[-27.52,0]])lines(['CLEARANCE 14\u2032 - 8\u2033'],2.9,.34,142.4,B-.68,z,r,200,{font:'Arial Narrow,Arial,sans-serif',weight:'bold',color:'#f1efe6',shade:'#0000',opacity:1}),box(3,.38,.05,iron,142.4,B-.87,z-(r?-.035:.035));
 // above the retaining wall on the law school side: more concrete, then the dark ribbon of basement windows; the wall turns in to Casa Italiana at the north end
 blk(156.2,156.55,-85.4,-31,3.1,U-1.15,conc);blk(156.2,156.55,-85.4,-83.85,-2,3.1,conc);blk(156.32,156.5,-85.4,-31,U-1.15,U,glass);for(const z of range(-85.2,-31.2,36))box(.2,1.15,.08,dkb,156.3,U-1.15,z);
 blk(156.2,159.9,-85.4,-85.15,-2,U,conc);solid(156.2,159.9,-85.4,-83.85,-2,U);blk(159.65,159.95,-87.32,-85.2,-2,C-.06,conc);solid(159.65,159.95,-87.32,-85.2,-2,C);
 stairWall();landing()}
// the stair down to Amsterdam runs behind the law school's granite wall and comes out under a lintel
function stairWall(){
 blk(154.55,155,-29.2,-19.4,-3,BT,pink);solid(154.55,155,-29.2,-19.4,-3,BT);blk(154.55,158.76,-19.9,-19.4,2.75,BT,pink);solid(154.55,158.76,-19.9,-19.4,2.75,BT);
 far(170,()=>{for(const y of[.6,1.85,3.1,4.35,5.6,6.85]){blk(154.52,154.56,-28.9,-19.4,y,y+.02,dark)}for(const z of[-27.2,-25.3,-23.4,-21.5])blk(154.52,154.56,z,z+.02,-1,BT,dark)});
 blk(155.3,158.4,-20.05,-19.9,2.95,3.1,globe)}
// round lookout at the corner of the SIPA plaza, over the drive into Wien court
function cafe(x,z,y){cyl(.5,.5,.035,iron,x,y+.72,z,18);cyl(.035,.035,.72,iron,x,y,z,7);cyl(.24,.26,.03,iron,x,y,z,12);
 for(let k=0;k<4;k++){const a=k*E+.5,p=M4(x+.85*Math.cos(a),z+.85*Math.sin(a),-a+W),b=(w,h,d,u,v,n)=>box(w,h,d,iron,...p(u,y+v,n),{ry:-a+W});b(.42,.03,.4,0,.44,0);b(.42,.4,.03,0,.48,-.2);for(const s of[-.18,.18])for(const t of[-.17,.17])b(.025,.44,.025,s,0,t)}
 solid(x-.5,x+.5,z-.5,z+.5,y-.3,y+.75)}
function landing(){
 blk(218.65,223.9,-75.2,-69.2,-5,C,conc);solid(218.65,223.9,-75.2,-69.2,-5,C);cyl(2.05,2.05,C+5,conc,224.05,-5,-68.87,40);solid(222.6,225.5,-70.3,-67.4,-5,C);
 blk(218.65,223.75,-75.2,-69.35,C,C+.02,pavers);cyl(1.7,1.7,.025,pavers,224.05,C,-68.87,32);
 const wall=(a,b,c,d)=>{blk(a,b,c,d,C-.4,C+.95,conc);blk(a-.06,b+.06,c-.06,d+.06,C+.95,C+1.06,band);solid(a,b,c,d,C-.4,C+1.06)};
 wall(224.05,237.4,-75.5,-75.1);wall(223.65,224.05,-75.5,-70.75);wall(218.65,222.1,-69.5,-69.15);
 for(let i=0;i<22;i++){const a=-1.42+i*4.3/21,x=224.05+1.88*Math.cos(a),z=-68.87+1.88*Math.sin(a);box(.4,1.35,.34,conc,x,C-.4,z,{ry:-a+P/2});box(.42,.11,.46,band,x,C+.95,z,{ry:-a+P/2});if(i%2)solid(x-.2,x+.2,z-.2,z+.2,C-.4,C+1.06)}
 blk(204,216.4,-75.45,-75.05,C,C+.9,conc);solid(204,216.4,-75.45,-75.05,C,C+.9)}
// These two survey envelopes cross 118th. Keep their roofs and the original northern
// portions of their colliders, breaking out only the accessible podiums on this side.
slabs.push(S(218.65,223.7,-75.2,-69.2,C,C,0,'z',{look:1}),S(222.6,225.5,-70.3,-67.4,C,C,0,'z',{look:1}));
const court=[[158.7,171.2,-83.33,-75.2],[159.9,171.2,-87.32,-83.33],[171.2,242.63,-125.05,-75.2],[227.6,242.63,-134.9,-125.05]],
 pavers=stone(0,'#7d5a4e',{scale:1.1,k:.7,bump:.6}),grass=stone(7,'#5c732e',{scale:.48,k:.9,bump:.72});
slabs.push(...court.slice(1).map(a=>S(...a,C,C,0,'z',{look:1})),
 S(190.36,208.25,-119.84,-117.1,7.11),S(190.36,208.25,-117.1,-115.55,7.11,C,4),
 S(257.32,277,-134.66,-84.31,8.04,8.04,0,'z',{look:1}));
function decks(){
 for(const s of [...solids]){
  const ia=s.y1===55.63&&s.x0>158&&s.x0<159&&s.x1>257&&s.x1<258;
  if(!ia)continue;
  const r=[];
  for(let i=0;i<s.r.length;i++){
   const a=s.r[i],b=s.r[(i+1)%s.r.length];
   if(a[1]<-135)r.push(a);
   if((a[1]<-135)!==(b[1]<-135))r.push([a[0]+(b[0]-a[0])*(-135-a[1])/(b[1]-a[1]),-135])
  }
  s.r=r;
 }
 for(const [a,b,c,d] of court){blk(a,b,c,d,6.37,C,pavers);solid(a,b,c,d,-8,C)}
 solid(158.2,170.34,-135,-121.4,-8,C);solid(170.3,227.6,-135,-125.05,-8,48);
 solid(186.8,190.4,-125.2,-119,-8,52);solid(208.2,211.6,-125.2,-119,-8,52);solid(190.4,208.2,-125.2,-120.4,-8,49);
 solid(242.6,257.3,-135,-80.58,-8,21.3);solid(242.6,257.3,-80.58,-75.2,-8,8.04);solid(257.24,277,-135,-78,-8,8.04);solid(277,290.4,-135,-78,-8,61);
 solid(277,290.4,-144.7,-135,-8,61);solid(256.6,277,-149,-134.7,-8,15.8);
 solid(257.3,264,-84.31,-78,7.9,16.51);solid(269,277,-84.31,-78,7.9,16.51);
 for(const z of[-89.68,-101.3,-112.87,-124.48]){solid(257.25,262.85,z-1.6,z+1.6,7.8,16);solid(270,277,z-1.6,z+1.6,7.8,17.5)}
}
// International Affairs: deep gridded panels stepping forward between the two stair towers.
function sipa(){
 for(const [x,z,r,w,n,mid] of [[178.57,-125.08,0,16.55,10,0],[219.56,-125.04,0,16,10,0],[199.29,-120.53,0,18,12,1],[170.29,-130,W,9.96,6,0],[227.59,-130,E,9.96,6,0]]){
  const {b}=face(x,z,r),h=mid?3.46:3.4;
  if(!mid)for(let k=0;k<=n;k+=k===0||k===7?3:4)b((k/n-.5)*w+(k===0?.45:k===n?-.45:0),C,.45,.95,4.1,.8,conc);
  b(0,C,.07,w,4,.16,pane);for(let k=0;k<=n;k++)b((k/n-.5)*w,C,.18,.093,4,.2,dkb);b(0,10.43,.41,w,2.06,.85,conc);b(0,12.49,.09,w,h*10,.24,pane);
  for(let j=0;j<=10;j++)b(0,12.18+h*j,.44,w,j===10?(mid?2.18:1.6):.92,.91,conc);
  for(let i=0;i<=n;i++){const u=(i/n-.5)*w;b(u,11.95,.56,.38,h*10+1.98,1.14,conc);
   if(i<n)far(200,()=>{for(let j=0;j<10;j++){
    const t=(i+.5)*w/n-w/2,y=12.18+j*h;
    b(t,y+.96,.31,w/n-.39,.08,.22,dkb);
    if(Math.sin(i*7.81+j*17.2+x)>.26){const l=.8+.52*Math.cos(i*13.92+j*2.4);b(t,y+h-l,.245,w/n-.39,l,.043,shade)}
   }})
  }
  if(mid){b(0,12.18+h*9+.9,.3,w,2.45,.12,dark);far(200,()=>{for(const y of[.95,1.25,1.55])b(0,12.18+h*9+y,.95,w,.04,.04,iron)})}
  if(r&&w>7)b(2.58,12.48,.32,3.49,33.71,.31,conc)
 }
 for(const x of[188.57,209.91]){
  box(3.37,45.4,.31,conc,x,C,-119.02);
  for(const k of[-1,1])box(.22,45.32,.32,slate,x+k*1.36,C,-118.98);
  for(let i=0;i<=11;i++)box(3.29,.034,.04,bluestone,x,C+3.8*i,-118.85);
  for(const k of[-1,1])box(.23,45.4,6.35,conc,x+k*1.71,C,-122.25)
 }
 box(48.6,7.89,.2,slate,199.29,47.78,-126.96);
 for(const x of range(175.7,222.9,32))box(1.19,7.94,.51,conc,x,47.78,-126.77);
 doors(face(199.29,-120.36,0),0,7.11,5,alu);
 box(17.72,.29,1.71,conc,199.29,10.08,-119.57);
 lines(['INTERNATIONAL AFFAIRS'],3.6,.27,199.29,11,-119.62,0,118,{color:'#2a2622'});
 for(const x of[190.59,195.86,202.74,208])flight(x,-117.2,x,-115.45,7.11,C);
 for(const x of[181.55,217.1]){bed(x,-121.7,8.3,2.6,C);bench(x,-119.81)}
 lamps([[184,-117],[214,-117],[184,-94],[214,-94],[174,-81],[235,-81],[175,-111],[235,-111]]);
 // Enclosed garden with a small round fountain on axis and a second rectangular lawn
 for(const x of[189.7,208.22]){bed(x,-103.25,1.44,16.15,C,.29);hedge(x-.5,-111,x+.5,-95.62,.99,C)}
 for(const z of[-110.65,-95.92])for(const x of[193.82,204.13]){bed(x,z,6.8,1.4,C,.29);hedge(x-3.4,z-.49,x+3.4,z+.49,.99,C)}
 for(const x of[191.35,206.63])for(const z of[-106.87,-100.04])bench(x,z,x<195?E:W);
 const x=199,z=-103.21;
 cyl(2.35,2.45,.23,step,x,C,z);cyl(1.93,2.05,.36,bluestone,x,C+.22,z);cyl(1.83,1.83,.04,water,x,C+.56,z);
 lathe([[.57,0],[.52,.19],[.32,.28],[.26,.52],[.76,.68],[.76,.8],[0,.79]],bronze,x,C+.58,z,24);solid(x-1.93,x+1.93,z-1.93,z+1.93,C,C+1.4);
 blk(186.7,211.5,-88.1,-81.12,C,C+.14,gran);blk(187,211.2,-87.8,-81.42,C+.14,C+.18,grass);
 for(const z of[-89.45,-90.22])box(24,.17,.65,gran,199,C,z);
 // Schweitzer, Flight
 box(1.32,.46,.6,step,205.5,C+.17,-84.57);
 prism([[-.53,0],[-.42,.03],[.68,1.43],[.32,2.47]],.15,alu,205.5,C+.63,-84.57,{ry:.26});
 solid(204.9,206.1,-84.82,-84.31,C,C+2.9);
 // Eight tables and the grid of small trees visible east of the garden.
 for(const z of[-109,-102.4,-96.2,-88.8])for(const x of[220.6,227.6,234.4])table(x,z,C);
 blk(191,207,-110.2,-96.4,C,C+.03,step);
 for(let i=0;i<4;i++)for(let k=-2;k<=2;k++){const a=P/4+i*P/2+k*.17;box(.7,.42,.46,band,199+3.9*Math.cos(a),C,-103.21+3.9*Math.sin(a),{ry:P/2-a})}
 // Law library roof terrace on the east elevation
 for(const z of range(-67.3,-38.4,6)){box(4.3,.12,4.2,step,209.6,C,z);box(3.8,.06,3.7,soil,209.6,C+.1,z);inst(dome,hedgeM,[[209.6,C+.32,z,z,1.75,.85,1.7],[208.5,C+.3,z-.9,1,1.05,.72,1],[210.7,C+.3,z+.9,2,1,.72,1.05],[208.5,C+.28,z+1,3,.95,.7,.95],[210.7,C+.28,z-.9,4,1,.74,1]]);solid(207.6,211.6,z-1.9,z+1.9,C,C+1.1)}
 for(const z of[-65.4,-62.9,-52,-45.3,-39])cafe(214.6,z,C);
 for(const [a,b,c,d] of[[201.5,205,-75,-40],[202.2,205,-40,-31]]){blk(a,b,c,d,C,C+.03,dark);far(170,()=>{for(let z=c+.1;z<d;z+=.2)box(b-a,.03,.16,planks,(a+b)/2,C+.03,z,{noShadow:true})})}
 for(const z of[-73,-31])rail(201.8,z,218.45,z,C);
 rail(218.42,-69.4,218.42,-31,C);
}
for(const z of[-109,-102.4,-96.2,-88.8])for(const x of[217.3,224,231])trees.push([x,z,5.1,1]);

// Small limestone balusters and steel casements shared by Casa and the two houses on the drive.
const spindle=new THREE.LatheGeometry([[.073,0],[.073,.12],[.047,.24],[.082,.38],[.049,.55],[.048,.75],[.071,.81],[.071,.86]].map(a=>new THREE.Vector2(...a)),8);
function balcony(f,x,y,w,v=.27,m=fin){
 const {b,p,r}=f;b(x,y,v/2,w+.25,.135,v+.32,m);b(x,y+.97,v,w+.19,.12,.27,m);
 for(const k of[-1,1])b(x+k*w/2,y+.13,v,.19,.85,.25,m);
 far(140,()=>inst(spindle,m,range(x-w/2+.25,x+w/2-.25,Math.max(2,Math.round(w/.28)-1)).map(u=>p(u,y+.13,v))))
}
function sash(f,x,y,w,h,m=dkb,n=4,v=.11){
 const {b}=f;
 b(x,y,v,w,h,.1,m);b(x,y+.08,v+.065,w-.13,h-.16,.065,pane);
 b(x,y+.51*h,v+.11,w,.078,.08,m);
 far(140,()=>{for(let i=1;i<n;i++)b(x+(i/n-.5)*w,y+.06,v+.12,.034,h-.12,.032,m);
  for(let i=1;i<Math.round(h/.42);i++)b(x,y+i*h/Math.round(h/.42),v+.12,w-.12,.027,.033,m)})
}
function arch(f,x,y,r,v,m,fan=true){
 const {p,r:ry}=f,sh=new THREE.Shape();sh.absarc(0,0,r,0,P,false);
 add(new THREE.ShapeGeometry(sh,18),fan?pane:m,...p(x,y,v),{ry});
 add(new THREE.TorusGeometry(r,.068,5,24,P),m,...p(x,y,v+.045),{ry});
 if(fan)far(135,()=>{for(let i=1;i<6;i++)bar(p(x,y,v+.035),p(x+r*Math.cos(i*P/6),y+r*Math.sin(i*P/6),v+.035),.026,m,5);
  add(new THREE.TorusGeometry(r*.57,.026,4,16,P),m,...p(x,y,v+.04),{ry})})
}
function hip(a,b,c,d,y,t,l,m){
 const p=[[a,y,c],[b,y,c],[b,y,d],[a,y,d],[a+l,t,c+l],[b-l,t,c+l],[b-l,t,d-l],[a+l,t,d-l]];
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p.flat(),3));g.setIndex([0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0,4,7,6,4,6,5]);const q=g.toNonIndexed();q.computeVertexNormals();add(q,m,0,0,0)
}
// Casa Italiana, Amsterdam Avenue. Seven axes, two arcades and the five-light rooftop loggia.
function casa(){
 const a=157.9,c=-102.37,f=face(a,c,W),{b,p}=f;
 fblock(rect(a,171.1,-117.42,-87.32),-3.8,24.7,{skip:[3],L:.34,kind:3,fh:4.94,color:[.43,.385,.315],bay:3.45});
 b(0,-3.8,-.13,30.1,28.5,.26,cas);
 for(const [y,h,d,m] of [[.28,.21,.18,gran],[1.49,.14,.19,cas2],[4.38,.24,.2,cas2],[4.63,.21,.34,cas],[4.84,.15,.46,cas2],[5.88,.14,.27,cas],[11.85,.18,.28,cas2],[12.12,.19,.41,cas],[12.31,.11,.49,cas2],[21.91,.16,.25,cas]])b(0,y,d/2,30.18,h,d,m);
 for(let j=0;j<10;j++)b(0,.5+.382*j,.036,30.12,.346,.124,cas2);
 for(const s of[-1,1])for(const u of[10.3,14.56])for(let j=0;j<34;j++)b(s*u,6.04+j*.526,.109,.91,.481,.24,cas);
 entab(157.81,171.2,-117.5,-87.24,23.97,.57,cas);hip(157.25,171.76,-118,-86.74,25.68,28.64,4.67,tilr);
 const mods=[],dots=[];for(const u of range(-14.93,14.93,53))mods.push(p(u,25.17,.49));for(const u of range(-14.93,14.93,134))dots.push(p(u,11.99,.284));
 far(160,()=>{inst(new THREE.BoxGeometry(.55,.23,.26),cas2,mods);inst(new THREE.BoxGeometry(.14,.16,.13),cas,dots)});
 for(const k of[-3,-2,-1,0,1,2,3]){
  const side=Math.abs(k)===3,u=k*(side?4.15:3.83);
  if(k){sash(f,u,1.63,1.44,2.39,iron,6,.18);far(90,()=>{for(let i=-4;i<=4;i++)b(u+i*.15,1.64,.34,.03,2.34,.044,zinc);
    for(let j=0;j<16;j++)b(u,1.68+.15*j,.34,1.42,.025,.04,zinc)})}
  if(!side){
   for(const [y,h,r] of [[5.98,3.96,1.02],[13.24,2.56,.91]]){
    balcony(f,u,y-1.07,k===0&&y<7?3.1:2.17,k===0&&y<7?.69:.24);
    sash(f,u,y,2*r,h,dkb,5);arch(f,u,y+h,r,.21,dkb);
    const n=Math.round(h/.47);for(let j=0;j<n;j++)for(const s of[-1,1])b(u+s*(r+.218),y+j*h/n,.16,.385,h/n-.032,.32,cas);
    for(let i=0;i<11;i++){
     const q=(i+.5)*P/11;box(.36,.32,.4,cas,...p(u+(r+.22)*Math.cos(q),y+h+(r+.22)*Math.sin(q)-.16,.15),{ry:W,rz:q})
    }
   }
  }else for(const [y,h] of[[6.16,2.98],[9.76,1.04],[13.52,2.92]]){
   b(u,y-.13,.12,1.86,h+.26,.24,cas2);sash(f,u,y,1.53,h,dkb,4,.23);b(u,y+h,.19,1.99,.17,.28,cas)}
  b(u,18.06,.09,1.69,2.66,.21,cas2);sash(f,u,18.19,1.41,2.4,dkb,4,.2);
  b(u,20.6,.22,1.91,.16,.33,cas);b(u,18,.19,1.85,.13,.3,cas);
  if(!k||side){
   prism([[-1.02,0],[1.02,0],[0,.49]],.33,cas,...p(u,20.77,.27),{ry:W});
   prism([[-.75,.07],[.75,.07],[0,.39]],.07,cas2,...p(u,20.77,.435),{ry:W});
   balcony(f,u,17.86,2.16,.79);for(const s of[-1,1])b(u+s*.89,17.45,.31,.21,.41,.69,cas2)
  }
  sash(f,u,22.36,1.31,1.39,dkb,3);
  if(k>=-2&&k<2){
   b(u+1.91,22.35,.09,1.96,1.39,.22,cas2);
   prism([[0,-.19],[.41,0],[0,.19],[-.41,0]],.08,cas,...p(u+1.91,23.09,.23),{ry:W})
  }
 }
 casaEnd();
 b(0,.32,.19,2.49,4.03,.19,dkb);
 for(const s of[-1,1]){
  b(s*1.36,.35,.33,.42,4.34,.64,cas);b(s*1.58,.35,.34,.09,4.32,.74,cas2);
  b(s*.53,.38,.32,1,2.99,.09,wood);sash(f,s*.53,1.01,.81,2.16,dkb,2,.36);
  b(s*2.04,3.49,.29,.08,.08,.48,dkb);b(s*2.04,3.37,.55,.33,.94,.34,iron);b(s*2.04,3.5,.57,.31,.64,.36,globe)
 }
 b(0,4.32,.42,3.23,.45,.71,cas);b(0,4.74,.53,3.57,.17,.94,cas2);
 lines(['CASA ITALIANA'],2.86,.37,...p(0,4.548,.8),W,134,{color:'#675c46'});
 add(new THREE.TorusGeometry(.55,.1,6,24),cas2,...p(0,11.7,.48),{ry:W,s:[1,1.36,1]});add(lump,gran,...p(0,11.7,.46),{s:[.21,.67,.48]});
 for(const s of[-1,1])bar(p(s*1.84,8.85,.3),p(s*1.84,13.24,3.58),.039,alu,8);
 b(0,-1.2,.62,3.55,1.65,1.27,step);b(0,-1.2,.98,4.3,1.42,1.96,step);
 b(0,25.69,-2.79,11.28,4.79,5.58,cas);
 for(const u of[-4.14,-2.07,0,2.07,4.14]){
  sash(f,u,26.74,1.86,1.78,dkb,3);arch(f,u,28.52,.93,.21,dkb);balcony(f,u,25.74,1.94,.21);
  cyl(.137,.15,2.82,cas,...p(u-.99,25.69,.31),10)
 }
 b(0,30.39,-2.75,12,.26,6.8,copper);
 for(const s of[-1,1]){b(s*7.28,25.93,-2.7,1.66,2.59,2,copper);b(s*7.28,27.02,-1.65,1.12,1.18,.15,pane)}
}

// Its south end, over the ramp to the law school: three bays, the middle one arched, with a planted niche below.
function casaEnd(){
 for(const [z,r] of[[-87.32,0],[-117.42,P]]){
  const f=face(164.5,z,r),b=f.b;b(0,-3.8,-.1,13.2,28.5,.26,cas);
  for(const [y,h,d] of[[11.85,.18,.28],[12.12,.19,.41],[12.31,.11,.49],[21.91,.16,.25]])b(0,y,d/2,13.3,h,d,cas2);
  for(const s of[-1,1])for(let j=0;j<34;j++)b(s*6.08,6.04+j*.526,.1,.98,.481,.24,cas)}
 const f=face(164.5,-87.32,0),{b,p}=f;
 lines(['CHE LVME FIA TRA L VERO E L INTELLETTO \u00b7 DANTE'],10.6,.36,...p(0,11.55,.06),0,66,{color:'#6b6050'});
 const flank=f=>{const{b,p}=f;
 for(const s of[-1,1]){const u=s*3.75;
  b(u,8.95,.1,1.75,1.7,.2,cas2);sash(f,u,9.2,1.25,1.2,dkb,3,.18);
  b(u,12.9,.09,1.95,3.15,.2,cas2);sash(f,u,13.05,1.5,2.8,dkb,4,.2);b(u,15.95,.2,2.15,.17,.36,cas);
  b(u,18.6,.09,1.75,2.4,.2,cas2);sash(f,u,18.72,1.35,2.1,dkb,4,.2);b(u,21,.2,2,.16,.34,cas);
  sash(f,u,22.45,1.25,1.35,dkb,3);
  b(s*1.95,22.42,.09,1.6,1.32,.2,cas2);prism([[0,-.16],[.36,0],[0,.16],[-.36,0]],.08,cas,...p(s*1.95,23.08,.23));b(s*5.05,22.42,.08,.62,1.32,.18,cas2)}};
 flank(f);
 {const n=face(164.5,-117.42,P);flank(n);for(const[y,h]of[[13.05,2.8],[18.72,2.1]]){n.b(0,y-.14,.09,1.9,h+.28,.2,cas2);sash(n,0,y,1.45,h,dkb,4,.2);n.b(0,y+h+.1,.2,2.1,.17,.35,cas)}sash(n,0,22.45,1.25,1.35,dkb,3)}
 // arched window and its balcony, pedimented window above
 sash(f,0,13.1,1.9,2.6,dkb,5);arch(f,0,15.7,.95,.21,dkb);balcony(f,0,12.42,2.1,.2,cas);
 b(0,18.5,.09,1.72,2.5,.21,cas2);sash(f,0,18.72,1.35,2.1,dkb,4,.2);prism([[-1.05,0],[1.05,0],[0,.5]],.34,cas,...p(0,21,.26));balcony(f,0,17.6,2.2,.78,cas);for(const s of[-1,1])b(s*.9,17.2,.31,.21,.42,.68,cas2);
 sash(f,0,22.45,1.25,1.35,dkb,3);
 // blind niche with a clipped cypress
 const ring=(y0,yc,r,n)=>{for(let j=0;y0+j*.44<yc-.05;j++)for(const s of[-1,1])b(s*(r+.2),y0+j*.44,.12,.42,.41,.28,cas2);for(let i=0;i<n;i++){const q=(i+.5)*P/n;box(.4,2*(r+.2)*Math.sin(P/n/2)*.93,.3,cas2,...p((r+.2)*Math.cos(q),yc+(r+.2)*Math.sin(q)-(r+.2)*Math.sin(P/n/2)*.93,.13),{rz:q})}};
 ring(C,8.75,1.3,13);ring(13.1,15.7,1.02,11);
 b(0,C,.045,2.6,2.32,.06,cas);{const sh=new THREE.Shape();sh.absarc(0,0,1.3,0,P,false);add(new THREE.ShapeGeometry(sh,20),cas,...p(0,8.75,.075))}
 lathe([[0,0],[.3,0],[.42,.5],[.46,.6],[0,.6]],clay,164.5,C,-86.75,16);lathe([[0,.55],[.28,.62],[.36,1.1],[.33,1.9],[.17,2.55],[0,2.85]],leaf,164.5,C,-86.75,12);
 for(const s of[-1.25,1.25])lathe([[0,0],[.16,0],[.24,.3],[0,.3]],clay,164.5+s,C,-86.8,12)}
// East Campus. Pairs of narrow bedrooms alternate with long apartment windows.
// The podium court sits above the lower plaza, with four pairs of round projecting stair bays.
const red=stone(0,'#785143',{scale:.42,flood:.05}),buff=stone(2,'#c2b29b',{scale:.46}),sill=plain('#adb1aa',.58);
slabs.push(S(237.45,242.63,-75.2,-70.52,C),S(242.63,257.35,-75.16,-70.52,C,-1.24,44,'x'));
level.push([230,-75,265,-70,-1.24]);
function east(){
 const frame=[],lights=[],bars=[],shades=[];
 function light(f,u,y,w,h,n=2,v=.19){
  const {p,r}=f;
  frame.push([...p(u,y+h/2,v),r,w+.16,h+.17,.14]);lights.push([...p(u,y+h/2,v+.09),r,w,h,.04]);
  for(let i=1;i<n;i++)bars.push([...p(u+w*(i/n-.5),y+h/2,v+.14),r,.052,h,.061]);
  if(Math.sin(73.21*u+y*5.67)>.42)shades.push([...p(u,y+h-.21,v+.12),r,w,.41,.027])
 }
 // the whole tower, 118th Street end included: the survey block is dropped
 blk(277.05,290.35,-144.65,-78.05,-6,61,red);blk(277.3,290.1,-144.4,-78.3,61,61.06,flash);blk(282.9,287.3,-89.2,-81,61,67.2,red);blk(282.7,287.5,-89.4,-80.8,67.2,67.45,concrete);
 for(let i=0;i<16;i++)blk(281.2,281.7,-138+i*3.1,-137.5+i*3.1,61.06,61.12,conc);
 fblock([[256.6,-149],[277,-149],[277,-134.7],[256.6,-134.7]],-6,15.8,{L:-1.2,kind:0,color:[.17,.075,.055],fh:3.1,bay:2.4,solid:false});
 // two-storey suites: a tall window with a transom, a green panel, a lower window, then brick
 const suite=(f,u,w,n)=>{for(let k=0;k<10;k++){const y=1.5+k*5.8,l=k===9;if(y<0)continue;light(f,u,y,w,1.25,n,.2);if(l)continue;f.b(u,y+1.3,.2,w+.16,.62,.16,teal);light(f,u,y+1.98,w,2.12,n,.2);far(240,()=>f.b(u,y+3.32,.37,w,.07,.05,fr));f.b(0,y+4.25,.17,f.w,.05,.07,flash)}};
 for(const [x,r] of[[277,W],[290.4,E]]){
  const f=face(x,-111.35,r),b=f.b;f.w=66.6;
  b(0,7.92,.037,66.65,53.57,.24,red);if(r===E)suite(f,-30.6,2.5,2);
  for(let j=0;j<18;j++){
   const y=8.94+2.9*j;
   if(j>15)b(r===E?2.2:0,y-.63,.167,r===E?61.5:66,2.77,.045,buff);
   for(let i=r===E?1:0;i<14;i++){
    const u=(i-6.5)*4.72,k=i%2===0?1:-1;
    if(j%2){light(f,u-.49*k,y,2.74,1.18,4,.27);light(f,u+1.54*k,y,.53,1.18,1,.27)}
    else for(const s of[-1,1])light(f,u+1.27*s,y,1.07,1.27,2,.27);
    if(j===17)b(u+2.36,y-3.61,.21,.39,5.74,.08,red)
   }
   b(0,y-.54,.17,66.6,.05,.09,pink)
  }
  b(0,61.28,.13,66.9,.32,.55,flash);
  if(r===E){b(0,-3,.06,66.65,10.92,.22,red);for(let i=-5;i<7;i++)for(let j=0;j<2;j++)light(f,i*4.72+.6,1.46+j*3.12,3.02,1.53,4,.26)}
 }
 for(const [z,r] of[[-77.95,0],[-144.75,P]]){const end=face(283.72,z,r);end.w=13.4;end.b(0,-3,.02,13.43,64.45,.27,red);suite(end,.7,9.4,4);end.b(0,61.28,.14,13.6,.32,.55,flash)}
 // the storey over the passage from the plaza
 blk(257.35,277,-84.2,-78.05,11.7,16.5,red);blk(257.5,276.9,-84,-78.2,16.5,16.56,flash);
 for(const [z,r] of[[-78.05,0],[-84.2,P]]){const f=face(267.2,z,r);for(let i=-2;i<=2;i++)light(f,i*3.6,12.9,2.5,1.45,3,.08);f.b(0,16.4,.06,19.7,.22,.3,concrete)}
 // Low west block with inset brick panels
 const f=face(242.59,-105.12,W),b=f.b;
 b(-2.94,C,.061,53.8,14.86,.21,buff);b(28.27,12.3,.06,3.1,9,.21,buff);
 for(let i=0;i<12;i++){
  const u=-27.51+4.36*i;
  for(const k of[-1,1])for(let j=0;j<4;j++)light(f,u+.84*k,7.94+j*3.31,1.13,1.57,2,.26);
  if(i%2)b(u+2.22,10.54,.188,1.42,6.21,.051,red)
 }
 for(const h of[7.24,10.33,17.1,20.83])b(-2.94,h,.21,53.8,.12,.105,clay);
 b(26.91,11.74,.24,5.9,2.09,.28,pane);
 for(const y of[14.88,18.15])light(f,26.95,y,5.2,1.53,6,.32);
 cyl(1.88,1.88,17.85,red,242.12,C,-82.69,24);cyl(1.95,1.95,.2,concrete,242.12,24.23,-82.69,24);solid(240.35,242.7,-84.5,-80.86,C,24.3);
 lobby();
 const south=face(249.96,-75.17,0);south.b(0,-3,.02,14.69,24.31,.16,buff);
 for(let i=-2;i<=2;i++)for(let j=0;j<4;j++)light(south,i*2.75,7.94+j*3.31,1.43,1.58);
 for(const z of[-75,-72.83,-70.7])flight(242.63,z,257.35,z,C,-1.24);
 rail(237.52,-75.12,237.52,-70.68,C);rail(237.52,-70.68,242.63,-70.68,C);
 // Townhouse court
 blk(257.32,277,-134.66,-78,-6,7.96,clay);blk(257.32,277,-134.66,-84.31,7.97,8.04,step);
 const courtFace=face(257.32,-109.48,E);courtFace.b(0,8,.07,50.33,13.25,.17,buff);
 for(const z of[-89.68,-101.3,-112.87,-124.48]){
  for(const k of[-1,1]){
   const x=k<0?261.45:271.35,v=k<0?259.29:274.19,w=k<0?4.31:5.71,h=k<0?16.15:17.58;
   box(w,h-8,3.49,red,v,8,z);cyl(1.79,1.79,h-8,red,x,8,z,20);cyl(1.85,1.85,.18,concrete,x,h,z,20);
   const g=face(x-1.795*k,z,-k*E);
   for(const y of[9,11.88,14.58])light(g,0,y,.85,1.19,2,.02);
   for(const s of[-1,1]){
    const side=face(v,z+s*1.75,s===1?0:P);
    for(const y of[9,11.81,14.52])light(side,0,y,2.37,1.15,3,.06);
    doors(face(k<0?257.14:276.82,z+3*s,-k*E),0,8.04,1)
   }
  }
  for(let j=0;j<4;j++)for(const u of[-1.44,1.44])light(courtFace,-z-109.48+u-5.79,9.15+3.08*j,1.54,1.37,2,.25);
  bench(268.62,z,W);
 }
 lamps([[265.11,-86],[265.11,-108],[265.11,-131]]);
 for(const [m,L,d] of [[fr,frame,370],[pane,lights,400],[fr,bars,160],[shade,shades,210]])far(d,()=>inst(new THREE.BoxGeometry(1,1,1),m,L))
}

// The lobby spans the stair from Wien. Open only the four surveyed wall panels at the
// passage, retaining their upper floors. The low wing and tower continue north of the part.
slabs.push(S(238.26,241.65,-80.46,-75.53,C,8.04,10,'x'),S(241.65,257.3,-80.58,-75.2,8.04,8.04,0,'z',{look:1}),
 S(257.3,269,-78,-75.2,8.04,8.04,0,'z',{look:1}),S(264,269,-84.31,-78,8.04,8.04,0,'z',{look:1}));
const jt=plain('#8b8374',.95);
function lobby(){
 const panels=[[242.66,242.66,-80.98,-75.2],[257.31,257.32,-77.95,-75.2],[259.21,272.42,-77.96,-77.95],[257.31,277.07,-84.31,-84.3]];
 scene.traverse(o=>{
  const g=o.geometry;if(!g||!g.attributes.aW||g.index||o.name)return;
  const a=g.attributes.position,A=a.array;
  for(let i=0;i<A.length;i+=9){
   if(A[i]<242.6||A[i]>277.1||A[i+2]<-84.4||A[i+2]>-75.1)continue;
   const x0=Math.min(A[i],A[i+3],A[i+6]),x1=Math.max(A[i],A[i+3],A[i+6]),z0=Math.min(A[i+2],A[i+5],A[i+8]),z1=Math.max(A[i+2],A[i+5],A[i+8]);
   if(!panels.some(([a,b,c,d])=>Math.abs(a-x0)+Math.abs(b-x1)+Math.abs(c-z0)+Math.abs(d-z1)<.004))continue;
   for(let j=i+1;j<i+9;j+=3)if(A[j]<11.65)A[j]=11.65;
   a.needsUpdate=true
  }
 });
 blk(241.65,257.26,-80.58,-75.2,C,8.04,step);
 blk(257.26,269,-77.99,-75.2,7.71,8.04,step);
 blk(264,269,-84.31,-77.99,7.9,8.04,step);
 blk(242.2,257.4,-80.68,-75.25,11.59,11.88,fin);
 blk(257.38,269.14,-80,-75.2,11.59,11.88,fin);
 blk(263.93,269.14,-84.38,-80,11.59,11.88,fin);
 blk(242.5,257.35,-80.69,-80.58,8,11.63,clay);
 blk(241.6,269.1,-75.36,-75.18,8,11.65,clay);
 blk(269,269.15,-84.35,-75.2,8,11.65,clay);solid(269,269.15,-78,-75.2,8,11.65);solid(241.65,269,-75.36,-75.18,8,11.65);solid(257.3,264,-78.16,-77.93,8,11.7);
 for(const [a,b] of[[257.3,264],[269,277.08]]){
  blk(a,b,-78.16,-77.94,-3,11.79,clay);blk(a,b,-84.37,-84.24,8,11.75,clay)
 }
 blk(264,269,-78.09,-77.93,-3,8,clay);
 blk(257.16,257.33,-78,-75.2,-3,7.95,buff);
 for(const z of[-80.39,-75.62])flight(238.26,z,241.65,z,C,8.04);
 for(const z of[-80.1,-75.9]){box(.72,3.65,1.42,clay,242.38,8.04,z);solid(242,242.74,z-.71,z+.71,8,11.7)}
 for(const x of[242.22,266.5]){
  const f=x<250?face(x,-78,W):face(x,-84.36,P);
  for(const k of[-1,1]){f.b(k*1.69,8.04,.07,.96,3.55,.12,pane);f.b(k*1.19,8.04,.12,.09,3.55,.16,alu)}
  f.b(0,10.57,.07,2.38,1.05,.1,pane);
  f.b(0,10.55,.14,4.11,.076,.19,alu)
 }
 box(.065,1.09,1.71,dkb,241.95,9.18,-80.05);
 lines(['EAST CAMPUS COMPLEX','EAST CAMPUS RESIDENCE HALL','HEYMAN CENTER FOR THE HUMANITIES'],1.59,.72,241.89,9.77,-80.05,W,102,{color:'#f9f4eb',shade:'#0000'});
 box(4.2,1,1.31,concrete,248,8.04,-79.73);box(4.45,.13,1.47,fin,248,9.04,-79.73);solid(245.84,250.16,-80.4,-78.99,8,9.2);
 for(const x of range(243,267,9))box(1,.05,.35,globe,x,11.54,-76.66);
 for(const z of range(-83,-79,3))box(1,.05,.35,globe,266,11.54,z);
 far(150,()=>{for(let i=0;i<34;i++)box(19.5,.012,.014,jt,267.18,8.04,-84.65-i*1.48);for(const x of range(258.6,276,13))box(.014,.012,50.12,jt,x,8.04,-109.47)});
 for(const z of[-89.68,-101.3,-112.87,-124.48]){
  box(7.36,.31,8.33,fin,260.99,11.56,z-5.79);
  for(const k of[-1,1]){box(.52,3.54,.58,clay,264.34,8.04,z-5.79+k*3.72);solid(264.08,264.6,z-6.08+k*3.72,z-5.5+k*3.72,8,11.7)}
  box(.62,.046,.4,globe,263.84,11.52,z-5.79)
 }
}

// Wien court. From the gate a brick walk rises between the law library and the lawn.
// The arched dining hall wraps around the north end of the garden.
const Y=-1.24,brn=stone(0,'#6a463a',{scale:.42,flood:.06}),terra=stone(3,'#955c46',{k:.53,bump:.24});
level.push([220,-70,290,-20,Y],[220,-15,260,-15,-2.46],[220,-10,260,0,-4.34],[260,-15,290,-15,-1.5],[265,-10,290,-5,-2.32],[220,-75,225,-75,Y]);
trees.push([227,-49,10,1],[229,-29,9.5,2],[239,-45,8,0],[234,-22,7.9,1],[222.7,-57,8,3],[266,-35,9.3,1],[272,-37,10.2,2]);
function wien(){
 const opts={L:Y,fh:3.37,bay:2.7,kind:0,color:[.118,.056,.045],roof:[.12,.118,.112]};
 fblock(rect(245.67,258,-58.17,-19.41),-6,39.4,{...opts,skip:[3]});
 blk(245.67,245.85,-58.17,-19.41,-5,39.4,brn);
 for(const [a,b] of[[-69.14,-58.17],[-19.41,-7.92]]){
  fblock(rect(241.85,257.98,a,b),-6,29.39,{...opts,skip:[3]});
  blk(241.85,242.02,a,b,-6,29.39,brn);blk(242.15,257.71,a+.27,b-.28,29.38,29.45,terra);
  for(const h of[3.3,9.6,16.13,22.64,27.96,28.4])blk(241.66,258.14,a-.15,b+.15,h,h+(h>27?.25:.13),smooth);
  for(const z of[a+.18,b-.18])balcony(face(249.89,z,z===a?P:0),0,28.84,15.72,.08,smooth)
 }
 for(const [x,z,w,n,r,h] of[[245.67,-38.79,38.76,14,9.37,9],[241.85,-63.65,10.97,4,8.87,6],[241.85,-13.67,11.49,4,-.84,9]]){
  const f=face(x,z,W),{b}=f;
  for(let j=0;j<h;j++){
   const y=r+j*(x>245?3.19:3.28);
   if(j%2===0||j===5)b(0,y,.18,w,.145,.47,fin);
   for(let i=0;i<n;i++){
    const u=w*((i+.5)/n-.5);
    if(j%3===0){
     b(u,y+.39,.054,1.56,2.02,.115,clay);
     arch(f,u,y+2.36,.764,.118,clay,false);b(u,y+2.65,.154,.17,.2,.11,fin)
    }
    b(u,y+.41,.1,1.23,1.95,.22,sill);b(u,y+.51,.246,1.07,1.76,.08,pane);
    far(190,()=>{b(u,y+1.31,.31,1.12,.063,.075,sill);b(u,y+.34,.183,1.4,.11,.43,fin);
     if(Math.sin(i*24.82+j*6.73)>.37)b(u,y+1.84,.304,1.07,.43,.026,shade)})
   }
  }
  balcony(f,0,x>245?38.87:28.88,w-.2,.035,smooth);
  b(0,x>245?38.45:28.48,.17,w+.31,.33,.64,fin)
 }
 blk(245.36,258.25,-58.52,-19.17,38.09,38.37,smooth);
 blk(247.84,255.41,-44.02,-33.5,39.31,41.13,brn);hip(247.55,255.65,-44.24,-33.33,41.1,44.32,3.25,copper);
 blk(242.59,245.67,-58.17,-19.41,-5,9.02,brn);solid(242.59,245.67,-58.17,-19.41,-5,9);
 blk(231.6,241.85,-69.06,-58.08,-4,8.08,brn);solid(231.6,241.85,-69.06,-58.08,-4,8.08);
 const f=face(242.59,-38,W),{b,p}=f;
 for(const [g,w,U] of[[f,38.6,[-17.45,-13.68,-9.91,-6.14,6.14,9.91,13.68,17.45]],[face(237.1,-58.08,0),10.89,[-3.58,0,3.58]],[face(231.59,-63.59,W),10.96,[-3.56,0,3.56]]]){
  for(const u of U){
   sash(g,u,Y+.54,2.51,4.73,dkb,5);arch(g,u,Y+5.27,1.24,.19,dkb);
   for(const k of[-1,1])g.b(u+k*1.42,Y+.28,.13,.22,6.73,.29,smooth)
  }
  g.b(0,5.91,.32,w,.42,.7,fin);g.b(0,6.33,.16,w,1.24,.48,clay);g.b(0,7.57,.23,w+.18,.23,.59,gran);
  balcony(g,0,7.76,w-.27,.27,smooth)
 }
 // Segmental pediment and stone entrance
 b(0,Y,.25,8.79,7.63,.57,smooth);b(0,Y,.65,4.03,4.22,.81,fin);
 b(0,Y,1.07,2.85,3.53,.28,wood);b(0,Y+3.53,1.16,3.82,.31,.31,fin);
 for(const s of[-1,1]){
  b(s*.68,Y+.52,1.23,1.04,2.55,.13,dkb);b(s*.68,Y+.6,1.31,.89,2.34,.052,glass);
  b(s*.14,Y+.88,1.45,.046,.66,.05,alu);sash(f,s*2.75,Y+4.55,1.1,1.52,sill,2,.61);
  b(s*2.19,Y+2.29,.85,.23,.87,.35,iron);b(s*2.19,Y+2.4,1.05,.18,.64,.125,globe)
 }
 sash(f,0,Y+4.39,1.79,1.19,dkb,3,.65);arch(f,0,Y+5.58,.887,.76,dkb);
 lines(['WIEN HALL'],2.66,.32,...p(0,Y+3.684,1.34),W,145);
 const pts=range(-4.78,4.78,25).map(u=>[u,6.37+2.2*(1-(u/4.78)**2)]);
 prism(pts,.73,fin,...p(0,0,.39),{ry:W});tube(pts.map(([u,y])=>p(u,y,.84)),.183,smooth,8);
 add(new THREE.TorusGeometry(.62,.14,6,18),smooth,...p(0,7.01,.85),{ry:W});
 for(const [x,z] of[[240,-41.85],[240,-34.1],[234,-41.85],[234,-34.1],[221.12,-64],[221.12,-18]])bed(x,z,1.48,1.48,groundAt(x,z).h);
 for(const [a,d] of[[-56,-41],[-34,-20.1]]){
  hedge(240.58,a,241.68,d,.72,Y);hedge(232.28,a,233.06,d,.44,Y);
  fence([[231.89,a],[231.89,d]],{h:.4,gap:.21,finial:false,y:Y});bench(230.93,(a+d)/2,W)
 }
 hedge(219.11,-68,220.34,-21,1.82,Y);
 for(const x of[219.58,228.14,241.15]){
  box(.89,3.23,.88,gran,x,-4.4,-8.21);box(1.06,.23,1.07,fin,x,-1.17,-8.21);solid(x-.44,x+.44,-8.64,-7.77,-5,-.94)
 }
 fence([[228.24,-8.21],[241.11,-8.21]],{h:2.25,base:.4,y:-4.34});
 for(const x of[220.2,227.52])fence([[x,-8.19],[x,-11.33]],{h:2.51,gap:.15});
 lamps([[221.9,-13],[221.9,-35],[221.9,-58],[230.23,-54],[230.23,-23]]);
}

// Faculty House and the President's House face the drive. Rusticated plinth, brick
// arches, French windows, limestone balconies and a low attic over the principal rooms.
function roofs(){
 hip(266.2,290.5,-68.3,-40.9,18.72,19.35,1.9,tilr);blk(268.1,288.6,-66.4,-42.8,19.33,19.37,terra);
 blk(267.3,289.4,-67.2,-41.8,18.74,18.82,terra);blk(273,285.6,-64.4,-56.6,18.8,20.1,conc);far(260,()=>{for(let x=273.6;x<285.4;x+=.62)box(.1,.06,7.6,slate,x,20.1,-60.5)});
 blk(283.2,286,-67.2,-62.5,18.8,21.4,clay);blk(283.1,286.1,-67.3,-62.4,21.4,21.55,smooth);
 blk(275.3,284.2,-53.2,-43.2,18.82,19.5,flash);
 for(const [x,z] of[[269,-54.5],[269,-51.5],[272.6,-53.4],[272.6,-49.2],[269.2,-47.6]]){box(2.3,1.3,1.9,alu,x,23.97,z);cyl(.7,.7,.1,iron,x,25.27,z,14)}
 // pergola along the terrace over the drive
 for(let i=0;i<10;i++){const z=-68.4+i*2.45;box(2.2,.24,.3,fin,291.2,16.55,z);for(const x of[290.35,292])box(.24,2.6,.24,fin,x,13.97,z)}
 // arbour on the President's garden wing, lift house on Wien's south wing
 for(let i=0;i<9;i++)box(.2,.22,6.4,fin,274.7+i*.72,11.4,-28.6);for(const x of[274.6,280.5])for(const z of[-31.4,-28.6,-25.8])box(.3,2.5,.3,fin,x,8.92,z);
 blk(250.6,257,-18.8,-14.2,29.4,31.6,brn);hip(250.3,257.3,-19.1,-13.9,31.6,33.2,2,copper);
 // clipped shrubs in the garden beds
 const L=[];for(let i=0;i<34;i++){const a=i*.618%1;const x=259.4+a*21,z=i%2?-13.2+Math.sin(i*4)*.9:-39.5+(i*.414%1)*10;if(x>266.6&&x<270.6&&z<-20)continue;L.push([x,groundAt(x,z).h+.35,z,i,.55+.2*Math.sin(i*2.7),.5+.15*Math.sin(i),.6])}far(200,()=>inst(lump,leaf,L))}
function houses(){
 roofs();
 const opt={L:Y,kind:0,fh:4.66,bay:3.65,color:[.19,.083,.058]};
 fblock(rect(281,292.78,-32.08,-7.7),-5,16.2,{...opt,skip:[1,2]});
 fblock(rect(274.11,281,-31.7,-25.53),-4,8.92,opt);
 hip(282.55,290.7,-25.4,-15.14,16.15,20.31,3.16,copper);
 for(const z of[-29.4,-11.38]){box(.97,2.36,1.16,brn,286.3,16,z);box(1.21,.24,1.37,smooth,286.3,18.35,z)}
 fblock(rect(267.54,292.77,-69.43,-44.59),-4.6,13.97,{...opt,skip:[1]});
 fblock(rect(266.94,289.72,-67.57,-41.4),13.96,18.73,{...opt,L:13.96,kind:3,fh:3.44,arch:0,solid:false});
 blk(266.94,267.54,-67.57,-41.4,-3,14,clay);blk(267.54,284.13,-44.59,-41.4,-4,14,clay);solid(266.94,284.13,-67.57,-41.4,-4,14);
 blk(266.94,275.25,-56.54,-45.26,18.73,23.97,clay);
 for(const z of[-56.55,-45.25])box(8.71,.29,.42,gran,271.12,23.71,z);
 const bay=face(279.74,-41.38,0);bay.b(0,-3,.03,8.79,21.67,.19,brn);
 cyl(1,1,19.92,clay,279.74,-1.25,-41.39,24,{s:[4.46,1,2]});cyl(1,1,.27,smooth,279.74,18.54,-41.39,24,{s:[4.63,1,2.14]});
 for(const u of[-3.15,-1.63,0,1.63,3.15]){
  const a=Math.asin(u/4.46),f=face(279.74+u,-41.39+2*Math.cos(a),Math.atan(.45*Math.tan(a)));
  for(const y of[.39,5.23,10.26,14.75])sash(f,0,y,1.17,2.53,sill,3)
 }
 for(const [x,z,r,w,y,t,ph,U] of[[292.78,-19.89,E,24.38,-1.94,16.2,true,[-9.32,-4.66,0,4.66,9.32]],[286.89,-7.7,0,11.78,-2.32,16.2,true,[-2.64,2.64]],[292.77,-57.01,E,24.84,-1.56,13.97,false,[-8.02,-2.76,0,2.76,8.02]]]){
  const f=face(x,z,r),{b,p}=f,L=y+5.07;
  b(0,-5,-.12,w,t+5,.24,clay);b(0,-5,.016,w,L+5,.07,smooth);
  for(let i=0;i<14;i++)b(0,y-.39+i*.39,.084,w,.347,.17,fin);
  b(0,L-.23,.19,w+.16,.23,.54,fin);b(0,L-.5,.15,w+.14,.17,.47,smooth);
  b(0,8.97,.08,w,.14,.25,fin);
  const corn=ph?13.72:12.87;
  b(0,corn-.21,.14,w+.09,.23,.32,gran);b(0,corn,.33,w+.63,.26,.79,fin);b(0,corn+.26,.47,w+.96,.21,1.07,smooth);
  far(170,()=>{for(const u of range(-w/2+.17,w/2-.17,Math.round(w/.42)))b(u,corn-.16,.32,.21,.23,.42,smooth)});
  if(ph){b(0,12.04,.1,w,.19,.32,fin);b(0,15.68,.11,w,.17,.32,smooth)}
  for(const u of U){
   if(ph||Math.abs(u)>6||!u){
    if(ph&&r===E&&!u){
     b(0,y,.24,2.64,3.73,.5,smooth);b(0,y,.51,1.95,3.28,.15,wood);
     for(const s of[-1,1]){b(.47*s,y+.31,.62,.78,.97,.09,wood);b(.47*s,y+1.49,.6,.78,1.41,.1,dkb);b(.12*s,y+.89,.7,.04,.49,.04,alu)}
     b(0,y+3.65,.57,3.88,.19,1.21,dkb);
     for(const s of[-1,1])bar(p(1.56*s,y+4.58,.26),p(1.56*s,y+3.82,1.1),.023,iron)
    }else{
     sash(f,u,y+1.47,1.45,2.46,sill,4,.24);
     if(ph)far(95,()=>{for(let i=-3;i<=3;i++)b(u+i*.19,y+1.42,.43,.027,2.59,.045,flash)});
     else for(const s of[-1,1])sash(f,u+s*1.42,y+1.54,.68,2.33,sill,2,.24)
    }
   }
   b(u,L,.057,2.43,4.12,.125,brn);arch(f,u,L+4.12,1.165,.13,brn,false);
   b(u,L+4.55,.19,.26,.29,.11,smooth);
   sash(f,u,L+.67,1.64,3.21,fin,3,.22);
   b(u,L+3.89,.25,1.85,.14,.35,smooth);balcony(f,u,L,1.99,.41,fin);
   sash(f,u,9.45,1.43,2.1,sill,3);
   if(ph){sash(f,u,12.29,1.12,1.21,sill,3);
    if(u<U.at(-1))prism([[-.96,0],[0,.25],[.96,0],[0,-.25]],.075,gran,...p(u+(U.at(-1)-U[0])/(U.length-1)/2,12.97,.09),{ry:r})}
  }
  if(!ph){
   for(const u of[-5.23,5.23]){b(u,L,.13,.82,9.16,.36,brn);b(u,12.16,.22,1.01,.56,.41,fin)}
   balcony(f,0,13.88,w-.17,.09,smooth)
  }
 }
 // Screened garden on West 116th and the Faculty House approach under the connecting wing.
 fence([[258.3,-8.1],[280.95,-8.1]],{base:.57,h:2.11,gap:.15});
 fence([[293.24,-43.91],[293.24,-32.38]],{base:.24,h:2.28});
 for(const [a,b] of[[-68.68,-45.24],[-31.3,-21.76],[-18.11,-8.56]])hedge(293.38,a,294.13,b,.54);
 for(const x of[258.81,262.11,266.06]){box(.78,6.32,22.97,buff,x,-1.26,-53.48);solid(x-.4,x+.4,-64.97,-42,-2,5)}
 blk(258,267.58,-65,-41.46,3.87,4.67,concrete);blk(258,262.91,-60,-42,4.67,8.18,clay);
 // Covered walk between Wien and the residential complex
 blk(231.64,257.3,-75.14,-69.14,3.17,3.78,concrete);
 for(const x of[232.36,238.31,244.34,250.32,256.07]){
  box(.87,4.54,.87,buff,x,Y,-69.7);box(.91,.66,.91,dkb,x,Y,-69.7);solid(x-.46,x+.46,-70.15,-69.24,Y-.5,3.4);
  box(1.21,.06,.37,globe,x,3.11,-72.78)
 }
 box(.06,.94,.84,iron,231.88,.27,-69.69);lines(['FACULTY HOUSE','EAST CAMPUS RESIDENCE','GUEST ROOMS'],.79,.6,231.83,.74,-69.69,W,118,{color:'#faf3e6'});
 const e=face(267.54,-67.39,W);e.b(0,Y,.18,4.05,4.18,.48,smooth);doors(face(267.1,-67.39,W),0,Y,3);
 lines(['FACULTY HOUSE'],3.44,.61,267.08,2.31,-67.39,W,154);
 lamps([[264,-70.6],[295,-75.2],[295,-37],[295,-10.8]]);
 for(const x of[261.5,265.32]){
  cyl(.7,.72,.08,iron,x,Y+.73,-72.95,16);cyl(.068,.092,.73,iron,x,Y,-72.95,8);
  for(let k=0;k<4;k++){const a=k*P/2;cyl(.26,.27,.1,iron,x+Math.cos(a),Y+.42,-72.95+Math.sin(a),10);cyl(.05,.05,.42,iron,x+Math.cos(a),Y,-72.95+Math.sin(a),7)}
 }
}

export const places=[['Law School plaza',164,-34,9,'Jacques Lipchitz\'s Bellerophon Taming Pegasus stands over the door of Jerome Greene Hall.'],
 ['International Affairs Building',199,-106,30,'Home of the School of International and Public Affairs since 1970.'],
 ['Casa Italiana',153,-102,15,'McKim, Mead & White\'s Renaissance palazzo of 1927, now the Italian Academy.'],
 ['Wien Hall',236,-38,18,'Built in 1925 as Johnson Hall, a residence for women graduate students.'],
 ['East Campus',267,-106,26,'Townhouses round a court, with a tower of rooms along Morningside Drive.'],
 ['Faculty House',296,-57,12,'A 1923 clubhouse facing Morningside Park.'],['President\'s House',296,-20,12,'McKim, Mead & White, 1912.']];
export const stops=[['Law School',149,-33.5,-1.57],['International Affairs',199,-79,0],['Wien Hall',226,-38,-1.57]];
