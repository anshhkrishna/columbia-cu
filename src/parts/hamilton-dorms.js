// Hartley and Wallach Halls (1905: two U-shaped dormitories open to the quad), the gated passage between them,
// and John Jay Hall (1927: fifteen storeys over a low limestone wing with the lounge and dining hall).
import {glass,THREE,add,box,cyl,sphere,prism,tube,bar,solid,inst,M4,balus,lines as txt,decal as dec,fence,far,froof,lime,smooth,brick,copper,iron,plain,addSolid} from '../kit.js';
import {L,PI,LC,DB,cuD,course,run,ring,hip,dormer,dormers,eaves,lantern,flush,blind,pane,joint} from './hamilton-kit.js';
const B=4.4,HZ=[67.9,118.3]; // top of the dormitories' limestone base; the two door axes
export const slabs=[
 // door landings and their two steps: Hartley, Wallach; then John Jay's
 ...HZ.flatMap(z=>[{x0:107.7,x1:109.5,z0:z-1.7,z1:z+1.7,y0:L+.45},{x0:107.1,x1:107.7,z0:z-1.7,z1:z+1.7,y0:L+.075,y1:L+.375,ax:'x',steps:2}]),
 {x0:90,x1:102.9,z0:133.7,z1:135.7,y0:L+.45},{x0:90,x1:102.9,z0:133.1,z1:133.7,y0:L+.075,y1:L+.375,ax:'z',steps:2}];
export const places=[['Hartley Hall',110.5,67.9,12,'With Wallach, the first dormitories on this campus, 1905. Now the Living Learning Center.'],['Wallach Hall',110.5,118.3,12,'Built as Livingston Hall in 1905, twin to Hartley.'],
 ['John Jay Hall',96.5,137,18,'McKim, Mead & White’s last building here, 1927: fifteen storeys of rooms above the lounge and the dining hall.']];
export function paint(g,{R,Cn}){for(const z of HZ)R(Cn,107.1,z-1.7,109.5,z+1.7);R(Cn,90,133.1,102.9,135.7)}
// an arched opening on a wall face. P places local (across, up, out). w wide, h to the crown, sill at y; door = a pair of leaves under the fanlight
// the dark lead-coated cladding of the roof stacks
const acm=plain('#cfccc2',.6,.1,'hamac'),sky=plain('#9a979c',.25,.1,'hamsky'),stack=plain('#5f524b',.75,.25,'hamstk'),brz=plain('#5d4c34',.5,.25,'hambrz');
const archw=(P,ry,x,y,w,h,door)=>{const r=w/2,s=h-r,sh=new THREE.Shape();sh.moveTo(-r,0);sh.lineTo(-r,s);sh.absarc(0,s,r,PI,0,true);sh.lineTo(r,0);sh.lineTo(-r,0);
 add(new THREE.ShapeGeometry(sh,20),door?glass:pane,...P(x,y,.03),{ry});add(new THREE.TorusGeometry(r+.13,.13,6,24,PI),smooth,...P(x,y+s,.04),{ry});
 for(const q of[-1,1])box(.26,s,.14,smooth,...P(x+q*(r+.13),y,.04),{ry});box(.36,.52,.2,smooth,...P(x,y+h+.02,.06),{ry});if(!door)box(w+.6,.14,.22,smooth,...P(x,y-.14,.05),{ry});
 // bronze frame: a rim round the opening, the transom bar, the fan of the lunette
 add(new THREE.TorusGeometry(r-.04,.045,4,24,PI),brz,...P(x,y+s,.06),{ry});add(new THREE.TorusGeometry(r*.38,.03,4,14,PI),brz,...P(x,y+s,.06),{ry});for(const q of[-1,1])box(.08,s,.07,brz,...P(x+q*(r-.04),y,.05),{ry});box(w,.1,.09,brz,...P(x,y+s-.05,.05),{ry});
 far(150,()=>{for(const a of[PI/6,PI/3,PI/2,2*PI/3,5*PI/6])bar(P(x+Math.cos(a)*r*.38,y+s+Math.sin(a)*r*.38,.06),P(x+Math.cos(a)*(r-.05),y+s+Math.sin(a)*(r-.05),.06),.022,brz,4);
  if(door){const dh=Math.min(2.5,s-.5);box(w-.16,.09,.09,brz,...P(x,y+dh,.05),{ry});box(.09,dh,.09,brz,...P(x,y,.06),{ry});for(const q of[-1,1]){const cx=x+q*(w/4-.02),lw=w/2-.14;for(const e of[-1,1])box(.1,dh,.06,brz,...P(cx+e*(lw/2-.05),y,.05),{ry});box(lw,.26,.06,brz,...P(cx,y,.05),{ry});box(lw,.12,.06,brz,...P(cx,y+dh*.42,.05),{ry});box(.03,.42,.05,smooth,...P(x+q*.12,y+1,.1),{ry})}
   for(const q of[-1,0,1])if(q||s-dh>.7)box(.05,s-dh-.1,.06,brz,...P(x+q*w/4,y+dh+.05,.05),{ry})}
  else{for(const q of[-1,1])box(.05,s,.06,brz,...P(x+q*w/6,y,.06),{ry});for(let k=1;k<4;k++)box(w-.1,.04,.05,brz,...P(x,y+s*k/4,.06),{ry})}})};
export default function build(){
 // ---- Hartley and Wallach: two limestone storeys, a third above the cornice, five of brick, a limestone attic, copper hips
 const hall=(zN,za,zb,zS,nm,sd)=>{const x0=108.85,xc=114.6,x1=127.8,E=24.6,T=29.1,fh=(E-B)/7,cz=(za+zb)/2,U=[[x0,zN],[x1,zN],[x1,zS],[x0,zS],[x0,zb],[xc,zb],[xc,za],[x0,za]];
  const li={kind:4,color:LC,seed:sd,bay:2.9},bk={kind:0,color:DB,seed:sd,bay:2.9,fh,n:5};
  ring(U,L-6,B,{...li,fh:3.25,n:2},L+.2,[3,7]);ring(U,B,B+fh,{...li,fh,n:1},B,[3,5,7]);ring(U,B+fh,B+6*fh,bk,B+fh,[3,5,7]);ring(U,B+6*fh,E,{...li,fh,n:1},B+6*fh,[3,5,7]);addSolid(U,L-7,T);
  // the fronts to the quad: single, pair, single on each pavilion; pairs and singles across the court; six small lights in the attic
  const cut=(x,a,b,f,y0,y1,o,ys=y0)=>{for(let i=f.length-1;i>0;i--)run([x,a+(b-a)*f[i]],[x,a+(b-a)*f[i-1]],y0,y1,o,ys)},f4=[0,.31,.5,.69,1],f6=[0,.2,.36,.535,.69,.845,1],e6=[0,1,2,3,4,5,6].map(i=>i/6);
  for(const[a,b]of[[zN,za],[zb,zS]]){cut(x0,a,b,f4,L-6,B,{...li,fh:3.25,n:2},L+.2);cut(x0,a,b,f4,B,B+fh,{...li,fh,n:1});cut(x0,a,b,f4,B+fh,B+6*fh,bk);cut(x0,a,b,e6,B+6*fh,E,{...li,bay:2,fh,n:1})}
  cut(xc,za,zb,f6,B,B+fh,{...li,fh,n:1});cut(xc,za,zb,f6,B+fh,B+6*fh,bk);cut(xc,za,zb,f6,B+6*fh,E,{...li,bay:2.4,fh,n:1});
  course(U,B-.5,.5,.28,smooth);course(U,B+fh-.14,.28,.1);course(U,B+3*fh-.12,.26,.09);course(U,B+4*fh+.02,.26,.09);course(U,B+6*fh-.2,.4,.2);eaves(U,E);
  // limestone piers up the outer corners of the two pavilions
  const q=(x,z,sx,sz)=>{const h=6*fh;box(.26,h,.72,lime,x,B,z-sz*.36);box(.72,h,.26,lime,x-sx*.36,B,z)};q(x0,zN,-1,-1);q(x0,za,-1,1);q(x1,zN,1,-1);q(x0,zb,-1,-1);q(x0,zS,-1,1);q(x1,zS,1,1);
  // roofs: a hip over each pavilion, a lower ridge over the bar between them; dormers and the two copper-clad chimney stacks
  const p=hip(x0,x1,zN,za,E,T-E);hip(x0,x1,zb,zS,E,T-E);const pb=hip(xc,x1,za-5,zb+5,E,T-E-.4,{g0:1,g1:1});
  // (dormers, skylights, the tall metal-clad stack and the low louvre are placed from the 2024 aerial photo; dz carries Hartley's to Wallach)
  const dz=zN-47,yd=.95*p+E+.35,dm=(x,z,nx,nz)=>dormer(x,yd,z,nx,nz,1.35);
  for(const x of[113.3,116.4,119.4]){dm(x,zN+.6,0,-1);dm(x,zS-.6,0,1)}for(const z of[51.8,58.9,62.9,66.9,70.4,74.6,81.8])dm(x1-.6,z+dz,1,0);
  for(const z of[63.4,67.4,71.1])dormer(xc+.6,.95*pb+E+.35,z+dz,-1,0,1.35);dm(112.2,za-.6,0,1);dm(112.8,zb+.6,0,-1);
  const sl=(x,z,w,d,y,rz)=>{box(w,.16,d,cuD,x,y,z,{rz});box(w-.3,.18,d-.3,sky,x,y+.01,z,{rz});for(const q of[-1,1])box(w,.2,.06,cuD,x,y+.01,z+q*d/6,{rz})};
  for(const z of[63.7,71.1])sl(119.6,z+dz,2.4,3.3,E+(119.6-xc+.9)*pb-.05,Math.atan(pb));for(const z of[52.4,82.3])sl(110.4,z+dz,1.5,1.9,E+(110.4-x0+.9)*p+.02,Math.atan(p));
  {const tall=nm==='HARTLEY'?za-4.2:zb+4,low=nm==='HARTLEY'?zb+1.8:za-1.6;box(2.6,6.6,3.2,stack,116.8,E+.4,tall);box(3,.18,3.6,stack,116.8,E+7,tall);prism([[-1.5,0],[1.5,0],[0,.45]],3.6,stack,116.8,E+7.18,tall);far(200,()=>{for(let i=-3;i<=3;i++)for(const s of[-1,1]){box(.05,6.5,.05,stack,116.8+i*.4,E+.4,tall+s*1.62);box(.05,6.5,.05,stack,116.8+s*1.32,E+.4,tall+i*.5)}});box(2.2,3.6,2.4,stack,116.9,E+.6,low)}
  // the one-storey entrance front across the court: three arches, four lanterns, the name by the door
  const xi=x0+.6,hw=4.5,I=[[xi,za],[xc,za],[xc,zb],[xi,zb]],P=M4(xi,cz,-PI/2),ry=-PI/2;
  run([xi,zb],[xi,cz+hw],L-1,B,{...li,fh:3.25,n:2},L+.2);run([xi,cz-hw],[xi,za],L-1,B,{...li,fh:3.25,n:2},L+.2);box(.6,B-L+1,2*hw,lime,xi+.3,L-1,cz);
  froof(I,B-.04,{color:[.3,.3,.29]});box(.34,.55,zb-za,lime,xi+.17,B,cz);box(.5,.42,zb-za,smooth,xi-.03,B-.47,cz);box(.12,.5,2*hw,smooth,xi,L,cz);addSolid(I,L-1,B+.5);
  for(const d of[-2.9,0,2.9])archw(P,ry,d,d?L+.95:L+.45,1.9,d?3.9:4.4,!d);for(const d of[-4.3,-1.45,1.45,4.3])lantern(...P(d,L+3.25,0),ry);
  txt([nm],.44,.075,...P(1.45,L+1.75,.008),ry,260,{color:'#2a2a26',font:'Arial,Helvetica,sans-serif',weight:'600'});
  far(160,()=>{for(const s of[-1,1]){const z=cz+s*1.7;bar([107.7,L+1.35,z],[109.4,L+1.35,z],.02,iron);bar([107.1,L+.95,z],[107.7,L+1.35,z],.02,iron);for(const[x,y]of[[107.1,L],[107.7,L+.45],[109.3,L+.45]])cyl(.018,.018,.92,iron,x,y,z,6)}})};
 hall(47,59.2,76.6,89.5,'HARTLEY',34);hall(97.4,109.6,127,139.7,'WALLACH',41);
 // ---- the open passage between them: a limestone screen with an arch on the quad side, the locked Class of 1906 clock gate on Amsterdam
 {const za=89.5,zb=97.4,cz=93.45,xs=109.15,r=1.7,ys=L+3,yt=5.1,xg=127.45;
  for(const s of[-1,1]){const w=(zb-za)/2-r,z=cz+s*(r+w/2);box(.6,yt-L+1,w,lime,xs,L-1,z);solid(xs-.3,xs+.3,z-w/2,z+w/2,L-1,yt);box(.7,.2,.5,smooth,xs,ys-.2,cz+s*(r+.22));
   // the window either side of the arch, on both faces of the screen
   for(const f of[-1,1]){const wx=xs+f*.31,wz=cz+s*3.02,y=L+3.7;box(.05,1.75,1.1,blind,wx,y,wz);box(.09,1.75,.05,brz,wx,y,wz);for(const h of[.55,1.1])box(.09,.045,1.1,brz,wx,y+h,wz);box(.16,.14,1.5,smooth,wx,y-.14,wz);box(.14,.16,1.5,smooth,wx,y+1.75,wz);for(const q of[-1,1])box(.12,1.75,.17,smooth,wx,y,wz+q*.63)}}
  const pts=[[-r,0]];for(let i=1;i<24;i++){const a=PI-i*PI/24;pts.push([r*Math.cos(a),r*Math.sin(a)])}pts.push([r,0],[r,yt-ys],[-r,yt-ys]);prism(pts,.6,lime,xs,ys,cz,{ry:PI/2});
  for(const s of[-1,1])add(new THREE.TorusGeometry(r+.16,.16,6,28,PI),smooth,xs+s*.3,ys,cz,{ry:PI/2});box(.82,.24,zb-za,smooth,xs,yt,cz);box(.7,.3,.3,smooth,xs-.02,ys+r+.1,cz);
  fence([[xg,za+.1],[xg,zb-.1]],{h:2.7});for(const s of[-1,1]){box(.14,3.3,.14,iron,xg,L,cz+s*1.9);sphere(.11,iron,xg,L+3.38,cz+s*1.9)}
  tube([[xg,L+3.25,cz-1.9],[xg,L+3.9,cz-1.2],[xg,L+4.25,cz-.5],[xg,L+4.25,cz+.5],[xg,L+3.9,cz+1.2],[xg,L+3.25,cz+1.9]],.03,iron,6);tube([[xg,L+3.25,cz-1.9],[xg,L+3.45,cz-1],[xg,L+3.6,cz],[xg,L+3.45,cz+1],[xg,L+3.25,cz+1.9]],.022,iron,6);
  add(new THREE.CylinderGeometry(.44,.44,.24,28).rotateZ(PI/2),iron,xg,L+4.72,cz);
  far(160,()=>{for(const s of[-1,1])dec((q,W)=>{q.translate(W/2,W/2);q.fillStyle='#efeadb';q.beginPath();q.arc(0,0,W*.47,0,7);q.fill();q.strokeStyle='#15130f';q.lineWidth=5;q.stroke();q.fillStyle='#15130f';q.font=`600 ${W*.11}px Georgia,serif`;q.textAlign='center';q.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i*PI/6;q.save();q.rotate(a);q.fillText(t,0,-W*.37);q.restore()});q.lineCap='round';q.lineWidth=7;q.beginPath();q.moveTo(0,0);q.lineTo(-W*.2,-W*.12);q.stroke();q.lineWidth=5;q.beginPath();q.moveTo(0,0);q.lineTo(W*.12,-W*.31);q.stroke()},256,256,.8,.8,xg+s*.125,L+4.72,cz,s*PI/2,{opaque:false})})}
 // ---- John Jay Hall: a U in plan above the base, its two short wings reaching back to 114th Street either side of a terrace
 {const E=38.8,T=43.3,x0=65.7,x1=127.75,zt=146.5,z1=163.4,zw=139.7,zp=135.6,W=5.2,cp=96.45,zm=157.5,xl=76.1,xr=117.05,TR=[[x0,zt],[x1,zt],[x1,z1],[xr,z1],[xr,zm],[xl,zm],[xl,z1],[x0,z1]],bw=(x1-x0-2*1.3-4*1.2)/22,G=[];{let x=x0+1.3;for(const n of[6,3,4,3,6]){G.push([x,x+n*bw,n]);x+=n*bw+1.2}}
  const bk={kind:0,color:DB,seed:20,fh:2.8,bay:bw-.01},li={kind:4,color:LC,seed:9,bay:3.1,fh:3.65,n:2},y1=W+25.2,y2=W+28,y3=E-.8;
  // the tower: nine storeys of brick, a string course, a tenth, the balcony cornice, then two storeys of arcade under the eaves
  const face=(a,c,o={})=>{run(a,c,W,y1,{...bk,...o,n:9});run(a,c,y1,y2,{...bk,...o,n:1});run(a,c,y2,y3,{...bk,...o,fh:2.4,n:2,arch:1})};
  for(const[a,c,n]of G){face([a,zt],[c,zt]);for(let k=1;k<n;k++)box(.36,y3-y2-.5,.2,lime,a+k*bw,y2+.3,zt)}
  for(const[a,c,n,z]of[[x0+1.3,xl-1.2,3,z1],[xr+1.2,x1-1.3,3,z1],[xl,89.7,5,zm],[90.9,102.2,4,zm],[103.4,xr,5,zm]]){const b=(c-a)/n;face([c,z],[a,z],{bay:b-.01});for(let k=1;k<n;k++)box(.36,y3-y2-.5,.2,lime,a+k*b,y2+.3,z)}
  for(const x of[90.3,102.8])box(1.2,y3-W,.6,lime,x,W,zm-.18);for(const x of[xl-.6,xr+.6])box(1.2,y3-W,.6,lime,x,W,z1-.18);
  face([xl,zm],[xl,z1],{bay:2.9});face([xr,z1],[xr,zm],{bay:2.9});
  const ez=[zt+1.3,z1-1.3],eb=(ez[1]-ez[0])/5-.01;face([x1,ez[0]],[x1,ez[1]],{bay:eb});face([x0,ez[1]],[x0,ez[0]],{bay:eb});for(let k=1;k<5;k++)for(const x of[x0,x1])box(.2,y3-y2-.5,.36,lime,x,y2+.3,ez[0]+k*(ez[1]-ez[0])/5);
  // the limestone strips that divide the brick into its bays, and the corners
  {const S=[[x0,x0+1.3]];for(let i=0;i<4;i++)S.push([G[i][1],G[i+1][0]]);S.push([x1-1.3,x1]);for(const[a,c]of S)box(c-a,y3-W,.6,lime,(a+c)/2,W,zt+.18);for(const x of[x0+.65,x1-.65])box(1.3,y3-W,.6,lime,x,W,z1-.18);for(const x of[x0+.18,x1-.18])for(const z of[zt+.65,z1-.65])box(.6,y3-W,1.3,lime,x,W,z)}
  // the joints cut across those strips, and the air conditioners in the bedroom windows
  far(300,()=>{const S=[x0+.65,x1-.65];for(let i=0;i<4;i++)S.push((G[i][1]+G[i+1][0])/2);for(let y=W+1;y<y3-.3;y+=.78)for(const x of S)box(x<x0+1||x>x1-1?1.31:1.21,.03,.02,joint,x,y,zt-.12)});
  far(180,()=>{const Q=[];let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(const[a,,n]of G)for(let k=0;k<n;k++)for(let i=0;i<9;i++)if(r()<(i?.3:.7))Q.push([a+(k+.5)*bw,W+2.8*(i+.5)-.62,zt-.05]);inst(new THREE.BoxGeometry(.6,.36,.42),acm,Q)});
  box(x1-x0+.2,.8,zm-zt+.2,lime,(x0+x1)/2,y3,(zt+zm)/2);for(const[a,c]of[[x0,xl],[xr,x1]])box(c-a+.2,.8,z1-zm+.2,lime,(a+c)/2,y3,(zm+z1)/2);
  // limestone base of the tower on its other three sides, and the east end of the low wing on Amsterdam
  run([x0,z1],[x0,zt],L-6,W,li,L+.2);run([x1,z1],[x0,z1],L-7,W,li,L+.2);run([x1,zw],[x1,z1],L-7,W,li,L+.2);addSolid(TR,L-8,T);
  course(TR,W-.5,.5,.25,smooth,[0,3,4,5]);box(xr-xl,.5,.55,smooth,(xl+xr)/2,W-.5,z1-.02);box(xr-xl,.95,.35,lime,(xl+xr)/2,W,z1-.2);froof([[xl,zm],[xr,zm],[xr,z1],[xl,z1]],W+.02,{color:[.5,.47,.42]});box(3.6,2.3,1.7,brick,95.8,W,160.3);box(3.9,.15,2,lime,95.8,W+2.3,160.3);course(TR,W+2.72,.24,.07);course(TR,y1-.15,.3,.14);course(TR,y2-.28,.3,.5,smooth);eaves(TR,E);
  // the roof: a hip along the quad and one over each wing, dormers grouped as the aerial photo shows them, the brick bulkhead and two ventilators
  const p=hip(x0,x1,zt,zm,E,T-E);for(const[a,c]of[[x0,xl],[xr,x1]])hip(a,c,zt,z1,E,(T-E)*(c-a+1.8)/(zm-zt+1.8));const dy=E+1.4*p;
  for(const x of[70.9,73.3,75.9,78.3,80.7,85,87.4,89.9,95.1,97.6,102.8,105.3,107.7,112.1,114.6,117,119.6,121.7])dormer(x,dy,zt+.5,0,-1);
  for(const x of[79.4,81.9,87,89.3,94.5,96.9,102.1,104.6,109.5,111.9,114.5])dormer(x,dy,zm-.5,0,1);for(const x of[70.9,122.4])dormer(x,dy,z1-.5,0,1);
  for(const z of[149.4,151.7,154.1,156.4]){dormer(x0+.5,dy,z,-1,0);dormer(x1-.5,dy,z+1.4,1,0)}
  box(2.9,4.2,3,brick,109.9,E+1,149.8);box(3.2,.3,3.3,cuD,109.9,E+5.2,149.8);cyl(1.05,1.05,1.9,cuD,80.2,E+2.6,153.7,16);cyl(1.25,.9,.35,copper,80.2,E+4.5,153.7,16);cyl(.6,.6,1.4,cuD,82.4,E+2.6,154,12);
  // iron balcony rails on the cornice below the arcade, and the fire balconies on the quad face
  far(260,()=>{const rl=(a,c,z,s)=>{const zz=z+s*.38;for(const h of[.12,.95])box(c-a,.04,.04,iron,(a+c)/2,y2+h,zz);const n=Math.round((c-a)/.16),Q=[];for(let i=0;i<=n;i++)Q.push([a+(c-a)*i/n,y2+.53,zz]);inst(new THREE.BoxGeometry(.018,.86,.018),iron,Q)};
   rl(G[0][0]+bw,G[0][1]-bw,zt,-1);rl(G[1][1]-bw,G[3][0]+bw,zt,-1);rl(G[4][0]+bw,G[4][1]-bw,zt,-1);rl(91.2,102,zm,1);
   for(const[gi,k]of[[1,3],[1,6],[3,4],[3,7]]){const a=G[gi][0]+.2,c=a+2*bw-.4,y=W+2.8*k+.45,z=zt-.5;box(c-a,.05,.95,iron,(a+c)/2,y,z);for(const h of[.5,.95])box(c-a,.035,.035,iron,(a+c)/2,y+h,z-.46);for(const x of[a,c]){box(.035,.95,.035,iron,x,y,z-.46);box(.035,.035,.9,iron,x,y+.95,z);bar([x,y,z-.4],[x,y-.6,zt],.02,iron,4)}const Q=[];for(let i=1;i<14;i++)Q.push([a+(c-a)*i/14,y+.48,z-.46]);inst(new THREE.BoxGeometry(.016,.95,.016),iron,Q)}});
  // -- the low wing: tall arched windows of the lounge (west) and the dining hall, the entrance pavilion with three arched doors
  const lw={kind:3,color:LC,seed:9,fh:5.2,bay:3.6,n:1,arch:0},pl={kind:4,color:LC,seed:9,fh:3,bay:3,n:0};
  run([x0,zw],[88.4,zw],L-1,W,lw,L+.88);run([104.5,zw],[108.8,zw],L-1,W,lw,L+.88);run([x0,zt],[x0,zw],L-6,W,pl);run([88.4,zw],[88.4,zp],L-1,W,pl);run([104.5,zp],[104.5,zw],L-1,W,pl);
  box(104.5-88.4,W-L+1,.5,lime,cp,L-1,zp+.25);const P=M4(cp,zp,PI);
  for(const d of[-4.7,0,4.7])archw(P,PI,d,L+.45,2.5,4.9,true);for(const d of[-7.1,-2.35,2.35,7.1])lantern(...P(d,L+3.5,0),PI);
  txt(['JOHN JAY HALL'],5.4,.42,cp,W-1.25,zp-.008,PI,170);box(16.3,.12,.14,smooth,cp,W-1.75,zp-.02);box(16.2,.5,.14,smooth,cp,L,zp-.02);
  froof([[x0,zw],[x1,zw],[x1,zt],[x0,zt]],W-.03,{color:[.33,.32,.3]});froof([[88.4,zp],[104.5,zp],[104.5,zw],[88.4,zw]],W-.03,{color:[.33,.32,.3]});
  addSolid([[x0,zw],[88.4,zw],[88.4,zp],[104.5,zp],[104.5,zw],[x1,zw],[x1,zt],[x0,zt]],L-7,W);
  // cornice and balustrade round the wing's roof
  for(const[a,b,c,d]of[[x0,zw,88.4,zw],[88.4,zp,104.5,zp],[104.5,zw,108.8,zw],[x0,zw,x0,zt],[88.4,zp,88.4,zw],[104.5,zp,104.5,zw]]){const v=a===c,o=v?(a<96?-1:1):-1,e=.3;box(v?.7:c-a+2*e,.42,v?d-b+2*e:.7,smooth,v?a+o*(e-.35):(a+c)/2,W-.42,v?(b+d)/2:b-(e-.35));
   v?balus(a-o*.22,b+.3,a-o*.22,d-.3,W,smooth):balus(a+.3,b+.22,c-.3,b+.22,W,smooth)}
  far(160,()=>{for(const s of[-1,1]){const x=cp+s*6.45;bar([x,L+1.35,133.7],[x,L+1.35,135.5],.02,iron);bar([x,L+.95,133.1],[x,L+1.35,133.7],.02,iron);for(const[z,y]of[[133.1,L],[133.7,L+.45],[135.5,L+.45]])cyl(.018,.018,.92,iron,x,y,z,6)}})}
 flush()}
