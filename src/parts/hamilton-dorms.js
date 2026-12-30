// Hartley and Wallach Halls (1905: two U-shaped dormitories open to the quad), the gated passage between them,
// and John Jay Hall (1927: fifteen storeys over a low limestone wing with the lounge and dining hall).
import {THREE,add,box,cyl,sphere,prism,tube,bar,solid,inst,M4,balus,lines,decal,fence,far,froof,lime,gran,smooth,brick,glass,dkb,iron,dark,stone,plain,addSolid} from '../kit.js';
import {L,PI,LC,DB,cu,cuD,sash,course,run,ring,hip,dormers,eaves,lantern,flush,keep,txt,dec,DEV} from './hamilton-kit.js';
const B=4.4,HZ=[67.9,118.3]; // top of the dormitories' limestone base; the two door axes
export const slabs=[
 // door landings and their two steps: Hartley, Wallach; then John Jay's
 ...HZ.flatMap(z=>[{x0:107.7,x1:109.5,z0:z-1.7,z1:z+1.7,y0:L+.45},{x0:107.1,x1:107.7,z0:z-1.7,z1:z+1.7,y0:L+.075,y1:L+.375,ax:'x',steps:2}]),
 {x0:90,x1:102.9,z0:133.7,z1:135.7,y0:L+.45},{x0:90,x1:102.9,z0:133.1,z1:133.7,y0:L+.075,y1:L+.375,ax:'z',steps:2}];
export const places=[['Hartley Hall',110.5,67.9,12,'With Wallach, the first dormitories on this campus, 1905. Now the Living Learning Center.'],['Wallach Hall',110.5,118.3,12,'Built as Livingston Hall in 1905, twin to Hartley.'],
 ['John Jay Hall',96.5,137,18,'McKim, Mead & White’s last building here, 1927: fifteen storeys of rooms above the lounge and the dining hall.']];
export function paint(g,{R,Cn}){for(const z of HZ)R(Cn,107.1,z-1.7,109.5,z+1.7);R(Cn,90,133.1,102.9,135.7)}
// an arched opening on a wall face. P places local (across, up, out). w wide, h to the crown, sill at y; door = a pair of leaves under the fanlight
const brz=plain('#4a3c28',.45,.55,'hambrz');
const archw=(P,ry,x,y,w,h,door)=>{const r=w/2,s=h-r,sh=new THREE.Shape();sh.moveTo(-r,0);sh.lineTo(-r,s);sh.absarc(0,s,r,PI,0,true);sh.lineTo(r,0);sh.lineTo(-r,0);
 add(new THREE.ShapeGeometry(sh,20),glass,...P(x,y,.03),{ry});add(new THREE.TorusGeometry(r+.13,.13,6,24,PI),smooth,...P(x,y+s,.04),{ry});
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
  const li={kind:4,color:LC,seed:sd,bay:3.05},bk={kind:0,color:DB,seed:sd,bay:3.05,fh,n:5};
  ring(U,L-6,B,{...li,fh:3.25,n:2},L+.2);ring(U,B,B+fh,{...li,fh,n:1});ring(U,B+fh,B+6*fh,bk);ring(U,B+6*fh,E,{...li,fh,n:1});addSolid(U,L-7,T);
  course(U,B-.5,.5,.28,smooth);course(U,B+fh-.14,.28,.1);course(U,B+5*fh+.3,.22,.08);course(U,B+6*fh-.2,.4,.2);eaves(U,E);
  // limestone piers up the outer corners of the two pavilions
  const q=(x,z,sx,sz)=>{const h=6*fh;box(.26,h,.72,lime,x,B,z-sz*.36);box(.72,h,.26,lime,x-sx*.36,B,z)};q(x0,zN,-1,-1);q(x0,za,-1,1);q(x1,zN,1,-1);q(x0,zb,-1,-1);q(x0,zS,-1,1);q(x1,zS,1,1);
  // roofs: a hip over each pavilion, a lower ridge over the bar between them; dormers and the two copper-clad chimney stacks
  const p=hip(x0,x1,zN,za,E,T-E);hip(x0,x1,zb,zS,E,T-E);const pb=hip(xc,x1,za-5,zb+5,E,T-E-.4,{g0:1,g1:1});
  dormers(xc,zb-1.5,xc,za+1.5,4,E,pb);dormers(x1,za+1,x1,zb-1,5,E,pb);dormers(x0,za-2.8,x0,zN+2.8,2,E,p);dormers(x0,zS-2.8,x0,zb+2.8,2,E,p);dormers(x0+5,zN,x1-5,zN,3,E,p);dormers(x1-5,zS,x0+5,zS,3,E,p);dormers(x1,zN+2.8,x1,za-2.8,2,E,p);dormers(x1,zb+2.8,x1,zS-2.8,2,E,p);
  for(const z of[za-3.4,zb+3.4]){box(2.4,4.8,3,cuD,117.4,E+1.6,z);box(2.7,.25,3.3,cuD,117.4,E+6.4,z)}
  // the one-storey entrance front across the court: three arches, four lanterns, the name by the door
  const xi=x0+.6,hw=4.5,I=[[xi,za],[xc,za],[xc,zb],[xi,zb]],P=M4(xi,cz,-PI/2),ry=-PI/2;
  run([xi,zb],[xi,cz+hw],L-1,B,{...li,fh:3.25,n:2},L+.2);run([xi,cz-hw],[xi,za],L-1,B,{...li,fh:3.25,n:2},L+.2);box(.6,B-L+1,2*hw,lime,xi+.3,L-1,cz);
  froof(I,B-.04,{color:[.3,.3,.29]});box(.34,.55,zb-za,lime,xi+.17,B,cz);box(.5,.42,zb-za,smooth,xi-.03,B-.47,cz);box(.12,.5,2*hw,smooth,xi,L,cz);addSolid(I,L-1,B+.5);
  for(const d of[-2.9,0,2.9])archw(P,ry,d,d?L+.95:L+.45,1.9,d?3.9:4.4,!d);for(const d of[-4.3,-1.45,1.45,4.3])lantern(...P(d,L+3.25,0),ry);
  txt([nm],.44,.075,...P(1.45,L+1.75,.008),ry,260,{color:'#2a2a26',font:'Arial,Helvetica,sans-serif',weight:'600'});
  far(160,()=>{for(const s of[-1,1]){const z=cz+s*1.7;bar([107.7,L+1.35,z],[109.4,L+1.35,z],.02,iron);bar([107.1,L+.95,z],[107.7,L+1.35,z],.02,iron);for(const[x,y]of[[107.1,L],[107.7,L+.45],[109.3,L+.45]])cyl(.018,.018,.92,iron,x,y,z,6)}})};
 hall(47,59.2,76.6,89.5,'HARTLEY',3);hall(97.4,109.6,127,139.7,'WALLACH',5);
 // ---- the open passage between them: a limestone screen with an arch on the quad side, the locked Class of 1906 clock gate on Amsterdam
 {const za=89.5,zb=97.4,cz=93.45,xs=109.15,r=1.7,ys=L+3,yt=5.1,xg=127.45;
  for(const s of[-1,1]){const w=(zb-za)/2-r,z=cz+s*(r+w/2);box(.6,yt-L+1,w,lime,xs,L-1,z);solid(xs-.3,xs+.3,z-w/2,z+w/2,L-1,yt);box(.7,.2,.5,smooth,xs,ys-.2,cz+s*(r+.22))}
  const pts=[[-r,0]];for(let i=1;i<24;i++){const a=PI-i*PI/24;pts.push([r*Math.cos(a),r*Math.sin(a)])}pts.push([r,0],[r,yt-ys],[-r,yt-ys]);prism(pts,.6,lime,xs,ys,cz,{ry:PI/2});
  for(const s of[-1,1])add(new THREE.TorusGeometry(r+.16,.16,6,28,PI),smooth,xs+s*.3,ys,cz,{ry:PI/2});box(.82,.24,zb-za,smooth,xs,yt,cz);box(.7,.3,.3,smooth,xs-.02,ys+r+.1,cz);
  fence([[xg,za+.1],[xg,zb-.1]],{h:2.7});for(const s of[-1,1]){box(.14,3.3,.14,iron,xg,L,cz+s*1.9);sphere(.11,iron,xg,L+3.38,cz+s*1.9)}
  tube([[xg,L+3.25,cz-1.9],[xg,L+3.9,cz-1.2],[xg,L+4.25,cz-.5],[xg,L+4.25,cz+.5],[xg,L+3.9,cz+1.2],[xg,L+3.25,cz+1.9]],.03,iron,6);tube([[xg,L+3.25,cz-1.9],[xg,L+3.45,cz-1],[xg,L+3.6,cz],[xg,L+3.45,cz+1],[xg,L+3.25,cz+1.9]],.022,iron,6);
  add(new THREE.CylinderGeometry(.44,.44,.24,28).rotateZ(PI/2),iron,xg,L+4.72,cz);
  far(160,()=>{for(const s of[-1,1])dec((q,W)=>{q.translate(W/2,W/2);q.fillStyle='#efeadb';q.beginPath();q.arc(0,0,W*.47,0,7);q.fill();q.strokeStyle='#15130f';q.lineWidth=5;q.stroke();q.fillStyle='#15130f';q.font=`600 ${W*.11}px Georgia,serif`;q.textAlign='center';q.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i*PI/6;q.save();q.rotate(a);q.fillText(t,0,-W*.37);q.restore()});q.lineCap='round';q.lineWidth=7;q.beginPath();q.moveTo(0,0);q.lineTo(-W*.2,-W*.12);q.stroke();q.lineWidth=5;q.beginPath();q.moveTo(0,0);q.lineTo(W*.12,-W*.31);q.stroke()},256,256,.8,.8,xg+s*.125,L+4.72,cz,s*PI/2,{opaque:false})})}
 // ---- John Jay Hall
 {const E=38.8,T=43.3,x0=65.7,x1=127.75,zt=146.5,z1=163.4,zw=139.7,zp=135.6,W=5.2,cp=96.45,TR=[[x0,zt],[x1,zt],[x1,z1],[x0,z1]],bw=(x1-x0-2*1.3-4*1.2)/22,G=[];{let x=x0+1.3;for(const n of[6,3,4,3,6]){G.push([x,x+n*bw,n]);x+=n*bw+1.2}}
  const bk={kind:0,color:DB,seed:7,fh:2.8,bay:bw-.01},li={kind:4,color:LC,seed:9,bay:3.1,fh:3.65,n:2},y1=W+25.2,y2=W+28,y3=E-.8;
  // the tower: nine storeys of brick, a string course, a tenth, the balcony cornice, then two storeys of arcade under the eaves
  const face=(a,c,o={})=>{run(a,c,W,y1,{...bk,...o,n:9});run(a,c,y1,y2,{...bk,...o,n:1});run(a,c,y2,y3,{...bk,...o,fh:2.4,n:2,arch:1})};
  for(const[a,c,n]of G){face([a,zt],[c,zt]);face([c,z1],[a,z1]);for(let k=1;k<n;k++)for(const z of[zt,z1])box(.36,y3-y2-.5,.2,lime,a+k*bw,y2+.3,z)}
  const ez=[zt+1.3,z1-1.3],eb=(ez[1]-ez[0])/5-.01;face([x1,ez[0]],[x1,ez[1]],{bay:eb});face([x0,ez[1]],[x0,ez[0]],{bay:eb});for(let k=1;k<5;k++)for(const x of[x0,x1])box(.2,y3-y2-.5,.36,lime,x,y2+.3,ez[0]+k*(ez[1]-ez[0])/5);
  // the limestone strips that divide the brick into its bays, and the corners
  {const S=[[x0,x0+1.3]];for(let i=0;i<4;i++)S.push([G[i][1],G[i+1][0]]);S.push([x1-1.3,x1]);for(const[a,c]of S)for(const s of[-1,1])box(c-a,y3-W,.6,lime,(a+c)/2,W,s<0?zt+.18:z1-.18);for(const x of[x0+.18,x1-.18])for(const z of[zt+.65,z1-.65])box(.6,y3-W,1.3,lime,x,W,z)}
  box(x1-x0+.2,.8,z1-zt+.2,lime,(x0+x1)/2,y3,(zt+z1)/2);
  // limestone base of the tower on its other three sides, and the east end of the low wing on Amsterdam
  run([x0,z1],[x0,zt],L-6,W,li,L+.2);run([x1,z1],[x0,z1],L-7,W,li,L+.2);run([x1,zw],[x1,z1],L-7,W,li,L+.2);addSolid(TR,L-8,T);
  course(TR,W-.5,.5,.25,smooth,[0]);course(TR,W+2.72,.24,.07);course(TR,y1-.15,.3,.14);course(TR,y2-.28,.3,.5,smooth);eaves(TR,E);
  const p=hip(x0,x1,zt,z1,E,T-E);dormers(x0+4,zt,x1-4,zt,13,E,p);dormers(x1-4,z1,x0+4,z1,13,E,p);dormers(x1,zt+3.6,x1,z1-3.6,3,E,p);dormers(x0,z1-3.6,x0,zt+3.6,3,E,p);
  box(3.3,7.4,3.3,brick,99.5,E+2,158.6);box(3.7,.5,3.7,brick,99.5,E+9.2,158.6);box(3.45,.22,3.45,lime,99.5,E+9.7,158.6);
  // iron balcony rails on the cornice below the arcade, and the fire balconies on the quad face
  far(260,()=>{const rl=(a,c,z,s)=>{const zz=z+s*.38;for(const h of[.12,.95])box(c-a,.04,.04,iron,(a+c)/2,y2+h,zz);const n=Math.round((c-a)/.16),Q=[];for(let i=0;i<=n;i++)Q.push([a+(c-a)*i/n,y2+.53,zz]);inst(new THREE.BoxGeometry(.018,.86,.018),iron,Q)};
   for(const[z,s]of[[zt,-1],[z1,1]]){rl(G[0][0]+bw,G[0][1]-bw,z,s);rl(G[1][1]-bw,G[3][0]+bw,z,s);rl(G[4][0]+bw,G[4][1]-bw,z,s)}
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
