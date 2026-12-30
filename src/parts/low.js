// Low Memorial Library, its plaza terraces, Alma Mater's plinth, the two fountains and the flagpoles
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 const ban=(()=>{const c=document.createElement('canvas');c.width=128;c.height=1024;const g=c.getContext('2d');g.fillStyle='#6f9fd0';g.fillRect(0,0,128,1024);g.fillStyle='#dfe8f2';g.fillRect(0,0,5,1024);g.fillRect(123,0,5,1024);g.font='700 30px Georgia';g.textAlign='center';g.fillText('1754',64,96);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,roughness:.9,name:'banner'})})();
 // ---- Low Memorial Library (tiers from the survey, orders from photographs)
 {const x=10,z=-98,L=4.3,T=22.4;
  for(const[x0,x1,z0,z1]of[[-5.2,25.2,-128.5,-76],[-19.6,39.6,-114.2,-81.8],[-13.2,33.2,-121.2,-74.6]]){entab(x0,x1,z0,z1,T-.2,1.05,gran);box(x1-x0+.4,1.1,z1-z0+.4,gran,(x0+x1)/2,T+2.95,(z0+z1)/2);const A=[];for(let q=x0;q<=x1;q+=1.1)A.push([q,T+4.15,z0-.1],[q,T+4.15,z1+.1]);for(let q=z0;q<=z1;q+=1.1)A.push([x0-.1,T+4.15,q],[x1+.1,T+4.15,q]);inst(new THREE.ConeGeometry(.28,.5,5),gran,A)}
  box(30,1.2,50,smooth,x,T+3,z-2);box(58,1.2,31,smooth,x,T+3,z);
  // portico
  for(const s of[-1,1]){box(3.2,4.4,14,gran,x+s*19,2.5,-61.5);box(3.6,.35,14.2,gran,x+s*19,6.9,-61.5);box(3.2,12,9,gran,x+s*18.2,6.4,-72.2);
   // bronze torcheres
   cyl(.5,.7,.5,copper,x+s*19,7.2,-55.8,16);cyl(.16,.3,1.6,copper,x+s*19,7.7,-55.8,16);add(new THREE.SphereGeometry(.42,18,14),copper,x+s*19,9.6,-55.8);cyl(.3,.12,.7,copper,x+s*19,9.8,-55.8,12);}
  cols(range(-5.6,25.6,10).map(v=>[v,-68.6]),.66,11.4,smooth,6.4);
  entab(-7,27,-69.4,-67.7,17.8,1.02,gran);entab(-7,27,-77,-68,17.8,1.02,gran);
  box(34.6,4.6,9.6,gran,x,20.9,-72.4);box(35.4,.4,10.4,gran,x,25.4,-72.4);box(35,.25,10,gran,x,20.9,-72.4);
  lines(['THE LIBRARY OF COLUMBIA UNIVERSITY'],22,.95,x,19.42,-67.66,0,60);lines(['MDCCLIV'],3,.7,-4.6,19.4,-67.66,0,120);lines(['MDCCCXCVII'],3.6,.7,24.4,19.4,-67.66,0,110);
  lines(['KINGS COLLEGE FOUNDED IN THE PROVINCE OF NEW YORK','BY ROYAL CHARTER IN THE REIGN OF GEORGE II','PERPETUATED AS COLUMBIA COLLEGE BY THE PEOPLE OF THE STATE OF NEW YORK','WHEN THEY BECAME FREE AND INDEPENDENT · MAINTAINED AND CHERISHED FROM GENERATION TO GENERATION','FOR THE ADVANCEMENT OF THE PUBLIC GOOD AND THE GLORY OF ALMIGHTY GOD'],28,3.3,x,23.2,-67.56,0,38);
  box(3.4,7.6,.3,dark,x,6.4,-76.9);box(5,9,.4,gran,x,6.4,-77.02);pedi(5.4,1.2,.5,gran,x,15.3,-76.9);for(let i=0;i<6;i++)box(.55,.95,.1,glass,x-.8+(i%2)*1.6,7+Math.floor(i/2)*2.1,-76.72);
  for(const q of[-12,-6,6,12]){box(1.8,4.2,.2,glass,x+q,8.4,-76.95);box(2.3,4.7,.15,gran,x+q,8.2,-77)}
  for(const q of[-5.6+1.73,-5.6+1.73*3,-5.6+1.73*5,25.6-1.73*5,25.6-1.73*3,25.6-1.73]){const b=new THREE.Mesh(new THREE.PlaneGeometry(1.25,9.4,1,12),ban);b.position.set(q,12.2,-68.75);b.castShadow=true;scene.add(b);const h=new THREE.Mesh(new THREE.PlaneGeometry(1.25,9.4),ban);h.rotation.y=Math.PI;h.position.copy(b.position);scene.add(h)}
  // drum, thermal windows, stepped rings, saucer dome
  add(new THREE.CylinderGeometry(16.4,16.6,8.8,8),gran,x,T+8.3,-97.4,{ry:Math.PI/8});add(new THREE.CylinderGeometry(17.2,17.2,.9,8),gran,x,35.5,-97.4,{ry:Math.PI/8});
  for(let i=0;i<4;i++){const a=i*Math.PI/2,r=15.3;const sh=new THREE.Shape();sh.absarc(0,0,5.4,0,Math.PI);add(new THREE.ShapeGeometry(sh,40),glass,x+Math.sin(a)*r,27.6,-97.4+Math.cos(a)*r,{ry:a});for(const[R,t]of[[5.6,.4],[6.2,.22]])add(new THREE.TorusGeometry(R,t,8,44,Math.PI),gran,x+Math.sin(a)*r,27.6,-97.4+Math.cos(a)*r,{ry:a});for(const q of[-1.9,1.9])add(new THREE.BoxGeometry(.5,5,.4),gran,x+Math.sin(a)*(r+.05)+Math.cos(a)*q,30,-97.4+Math.cos(a)*(r+.05)-Math.sin(a)*q,{ry:a})}
  const zc=-95,D=[[15.9,35.2],[15.9,35.9],[15.2,36.1],[15.2,37.3],[14.9,37.5],[13.8,37.5],[13.8,38.3],[13.1,38.3],[13.1,38.9],[12.5,38.9],[12.5,39.5],[11.9,39.5],[11.9,40.1],[11.4,40.1]];lathe(D.map(p=>[p[0],p[1]-35]),gran,x,35,-95.3,96);
  lathe([[11.4,40.1],[11.3,40.9],[10.8,41.9],[9.9,42.65],[8.7,43.4],[7.8,44],[6.4,44.55],[5.4,45],[4.2,45.3],[3.3,45.5],[2.3,45.68],[.8,45.8],[.001,45.82]].map(p=>[p[0],p[1]-40]),tile,x,40,-95.3,96);
  const ant=[];for(let i=0;i<60;i++){const a=i/60*6.283;ant.push([x+15.5*Math.cos(a),36.4,-95.3+15.5*Math.sin(a)])}inst(new THREE.ConeGeometry(.32,.8,5),gran,ant);
  // handrails on both flights
  for(const q of[-9,-3,3,9]){for(const[z0,y0,z1,y1]of[[-60,4.3,-66.4,6.4],[-37.2,.5,-42.8,2.3],[-49.2,2.3,-53.8,4.3]]){const len=Math.hypot(z1-z0,y1-y0);add(new THREE.CylinderGeometry(.03,.03,len,8),copper,x+q,(y0+y1)/2+.95,(z0+z1)/2,{rx:-(Math.PI/2-Math.atan2(y1-y0,z0-z1))});for(let i=0;i<=4;i++){const t=i/4;cyl(.022,.022,.95,copper,x+q,y0+(y1-y0)*t,z0+(z1-z0)*t,8)}}}}
 // ---- Low's walls: the same cross-shaped plan as the roof tiers above, with a plinth, a string course and tall windows
 {const T=22.2,Y=3,wall=(x0,x1,z0,z1)=>{box(x1-x0,T-Y,z1-z0,gran,(x0+x1)/2,Y,(z0+z1)/2);box(x1-x0+.5,3.6,z1-z0+.5,step,(x0+x1)/2,Y,(z0+z1)/2);box(x1-x0+.7,.3,z1-z0+.7,smooth,(x0+x1)/2,Y+3.6,(z0+z1)/2);box(x1-x0+.3,.5,z1-z0+.3,smooth,(x0+x1)/2,16.4,(z0+z1)/2);solid(x0,x1,z0,z1,Y-2,T)};
  wall(-19.3,39.3,-113.9,-82.1);wall(-4.9,24.9,-128.2,-77.2);wall(-12.9,32.9,-120.9,-77.2);wall(-12.9,-9.8,-77.3,-74.9);wall(29.8,32.9,-77.3,-74.9);
  // a window on a wall face at (x,z) whose outward direction is (nx,nz)
  const wn=(x,z,nx,nz,w=2.1,h=6.4)=>{const ry=nx?Math.PI/2:0,o={ry};box(w+.7,h+.8,.16,smooth,x+nx*.04,8.1,z+nz*.04,o);box(w,h,.16,glass,x+nx*.1,8.5,z+nz*.1,o);box(w+1.1,.3,.5,smooth,x+nx*.2,8.1+h+.8,z+nz*.2,o);box(.09,h,.2,gran,x+nx*.12,8.5,z+nz*.12,o);box(w,.09,.2,gran,x+nx*.12,8.5+h*.62,z+nz*.12,o);box(1.3,1.5,.16,glass,x+nx*.1,18,z+nz*.1,o);box(1.8,2,.14,smooth,x+nx*.04,17.75,z+nz*.04,o)};
  for(const q of[-10.4,-5.2,0,5.2,10.4]){wn(-19.3,-98+q,-1,0);wn(39.3,-98+q,1,0);wn(10+q,-128.2,0,-1)}
  for(const q of[-16.1,36.1]){wn(q,-82.1,0,1);wn(q,-113.9,0,-1)}for(const q of[-4.9,24.9])wn(q,-124.6,q<0?-1:1,0);for(const q of[-12.9,32.9]){wn(q,-117.4,q<0?-1:1,0);wn(q,-79.7,q<0?-1:1,0)}for(const q of[-8.9,28.9])wn(q,-120.9,0,-1)}
 // ---- Alma Mater plinth (the figure is cast in life.js)
 {const x=10,z=-46,y=2.3;const marb=stone(3,'#7d6a60',{k:.9,bump:.2,rough:.4,scale:.8});box(5.4,.3,4.8,gran,x,y,z);box(4.6,.3,4.2,gran,x,y+.3,z);box(3.1,1.35,2.9,gran,x,y+.6,z);box(3.5,.55,3.3,marb,x,y+1.95,z);lines(['ALMA MATER'],2.3,.34,x,y+1.2,z+1.46,0,200);solid(x-2.4,x+2.4,z-2.2,z+2.2,y-2,y+6)}
 // ---- fountains
 for(const x of[-14,32]){const y=.4;lathe([[.001,0],[4.4,0],[4.4,.25],[4,.25],[4,.75],[4.25,.82],[4.25,.95],[3.5,.95],[3.5,.35],[.001,.35]],gran,x,y,-27);cyl(3.5,3.5,.04,water,x,y+.72,-27,48);lathe([[.001,0],[.8,0],[.55,.3],[.32,.8],[.36,1.3],[.6,1.5],[1.9,1.85],[2,2],[1.85,2.02],[.5,1.7],[.001,1.7]],gran,x,y+.3,-27);cyl(1.75,1.75,.03,water,x,y+2.2,-27,40);solid(x-4,x+4,-31,-23,-1,2)}
 // ---- flagpoles
 for(const[x,z]of[[-39.5,-15],[56.5,-15]]){cyl(.06,.13,19,plain('#c9cbc8',.35,.6,'pole'),x,.4,z,12);add(new THREE.SphereGeometry(.18,14,12),plain('#b08d3a',.3,.8,'gold'),x,19.5,z);cyl(.7,.9,.5,gran,x,.3,z,16)}
 // ---- terrace balustrades and the cheek walls of the steps
 balus(-44,-23.5,-44,-6.2,4.3);balus(61,-23.5,61,-6.2,4.3);balus(-44,-37,-44,-30.5,4.3);balus(61,-37,61,-30.5,4.3);
 for(const s of[-1,1]){box(1.2,1.6,17,gran,10+s*23.4,.4,-45.5);box(1.5,.2,17.2,gran,10+s*23.4,2,-45.5);box(1.6,1.2,3,gran,10+s*26,-2.3,22.5)}
}
