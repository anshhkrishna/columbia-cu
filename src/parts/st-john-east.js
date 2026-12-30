// St. John the Divine, east part: the rough unfinished crossing under its tile dome, the choir and apse, the ring of chapels, the glass-ended north transept.
import {THREE,add,box,cyl,bar,sphere,inst,far,glass,stone} from '../kit.js';
import {ash,pale,carve,soot,band,recess,hollow,lead,leadC,seam,rough,rough2,crag,foot,gutter,stucco,domeM,domeR,verd,zinc,rise,og,flat,solidG,ring,face,facet,win,spire,saint,shrine,leaves,course,parapet} from './st-john-kit.js';
const PI=Math.PI,oldBrick=stone(0,'#5b4036',{scale:.42});
// flat sheet through 3D points (a roof plane), facing up
const sheet=(P,m)=>{const p=[],n=[],A=new THREE.Vector3(...P[0]),B=new THREE.Vector3(...P[1]),C=new THREE.Vector3(...P[2]);const N=B.clone().sub(A).cross(C.clone().sub(A)).normalize(),up=N.y>0;if(!up)N.negate();for(let i=1;i<P.length-1;i++)for(const q of up?[P[0],P[i],P[i+1]]:[P[0],P[i+1],P[i]]){p.push(...q);n.push(N.x,N.y,N.z)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return add(g,m,0,0,0)};
const ribs=(a,b,c,d,n,m=seam)=>far(500,()=>{for(let i=0;i<=n;i++){const t=i/n,L=(p,q)=>p.map((v,k)=>v+(q[k]-v)*t);const A=L(a,b),B=L(d,c);if(Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])>.6)bar(A,B,.055,m,4)}});

// ---- crossing: four great arches of rough granite, filled in with temporary walls, and Guastavino's dome (1909)
function crossing(){
 for(const[F,s]of[[face(278.4,351.08,0),1],[face(278.2,313.72,PI),0]]){const cy=26,R=14.75,r=12.1; // the arch and its piers
  const P=[],Q=[];for(let i=0;i<=24;i++){const a=PI-i*PI/24;P.push([Math.cos(a)*R,cy+Math.sin(a)*R]);Q.push([Math.cos(a)*r,cy+Math.sin(a)*r])}
  const keep=P.map(([x,y])=>[Math.max(-13.6,Math.min(s?10.2:13.4,x)),y]);F.ex(ring([[-13.6,s?-8:6.6],...keep,[s?10.2:13.4,s?-8:6.6]],[[-r,s?-8:6.6],...Q,[Math.min(r,s?9.9:r),s?-8:6.6]]),.9,rough,0,0,.02);
  // voussoirs, uneven like the real thing
  far(500,()=>{for(let i=0;i<34;i++){const a=PI*(i+.5)/34,x=Math.cos(a)*(R+r)/2,y=cy+Math.sin(a)*(R+r)/2;if(x>(s?9:12.4)||x<-12.6)continue;F.g(new THREE.BoxGeometry(2.3+(i*7%5)*.12,1.02,.22+(i*5%4)*.09).rotateZ(a),i%3?rough:rough2,x,y,.98)}
   for(const q of[-1,1])for(let y=-6;y<26;y+=1.15){if(!s&&y<7)continue;const x=q*12.75;if(s&&q>0)continue;F.b(1.9+((y*13|0)%4)*.14,1.02,.25,(y|0)%3?rough:rough2,x,y,1)}});
  // the infill wall and its three windows between thin buttresses
  const W=[];for(let i=0;i<=20;i++){const a=PI-i*PI/20;W.push([Math.cos(a)*r,cy+Math.sin(a)*r])}F.ex([[-r,s?-8:6.6],...W,[Math.min(r,s?9.9:r),s?-8:6.6]],.18,stucco,0,0,.02);
  for(const[x,w,h]of[[0,4.2,12.4],[-6.6,2.6,8.4],[6.6,2.6,8.4]]){if(s)win(F,x,17.6,w,h,{k:.9,type:x?2:3,z:.18,e:.3});else{const hs=h-rise(w,.9);F.fl(og(w,hs,.9),recess,x,20,.24);F.ex(ring(og(w,hs,.9,.3),og(w,hs,.9)),.35,carve,x,20,.18)}}
  for(const x of[-9.2,-3.4,3.4,9.2]){const h=cy+Math.sqrt(r*r-x*x)-3.2;F.b(.7,h-(s?-8:6.6),.8,stucco,x,s?-8:6.6,.5);F.b(.8,.3,1,band,x,h,.5)}}
 // toothed stone where the transept and tower walls were to go on
 for(const[x,z,h]of[[262.6,351.4,24],[292.6,352.6,20],[262.6,312.6,25],[293.2,312.6,25]])far(500,()=>{for(let i=0;i<h;i+=2.1)box(1.6,1.05,.9+((i*3|0)%3)*.35,rough,x,i+1,z+(z>332?.4:-.4))});
 cyl(.34,.34,49,zinc,290.4,-7,352,10);cyl(.5,.5,.25,zinc,290.4,42,352,10);
 // the dome: survey profile, a rim course of paler tiles, seams
 const pr=[[15.9,42.2],[15.75,42.45],[14.6,43.35],[13.4,44.2],[11.8,45.12],[9.4,46.3],[6.7,47.3],[4.4,48.08],[3.3,48.4],[3.2,48.62],[1.4,48.78],[.001,48.85]],P=pr.map(p=>new THREE.Vector2(...p)).reverse();
 add(new THREE.LatheGeometry(new THREE.SplineCurve(P.slice(3)).getPoints(22).reverse(),72),domeM,278.6,0,332.35);add(new THREE.LatheGeometry(P.slice(0,4).reverse(),40),domeM,278.6,0,332.35);
 // tiled skirt from the round rim down to the square of the four arches
 {const p=[],ix=[],n=96;for(let i=0;i<=n;i++){const a=i*2*PI/n,c=Math.cos(a),s=Math.sin(a),R=Math.min(16.45/Math.max(Math.abs(c),Math.abs(s)),20.4);for(const r of[15.3,R])p.push(278.6+c*r,42.5-(r-15.4)*1.2,332.5+s*r)}for(let i=0;i<n;i++){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();if(q.attributes.normal.getY(0)<0){q.setIndex(ix.map((v,i)=>i%3===1?ix[i+1]:i%3===2?ix[i-1]:v));q.computeVertexNormals()}add(q,domeM,0,0,0);far(300,()=>{for(let i=0;i<72;i++){const a=i*PI/36,c=Math.cos(a),s=Math.sin(a),R=Math.min(16.3/Math.max(Math.abs(c),Math.abs(s)),20.2);if(R<16.6)continue;bar([278.6+c*15.7,42.17,332.5+s*15.7],[278.6+c*R,42.53-(R-15.4)*1.2,332.5+s*R],.045,seam,4)}})}
 const g=new THREE.BoxGeometry(1.05,.16,.62);far(700,()=>{const L=[];for(let i=0;i<132;i++){const a=i*PI/66;L.push([278.6+Math.cos(a)*15.35,42.62,332.35+Math.sin(a)*15.35,-a])}inst(g,domeR,L.filter((_,i)=>i%2));inst(g,seam,L.filter((_,i)=>i%2===0))});
 far(300,()=>{for(let i=0;i<48;i++){const a=i*PI/24,q=(r,y)=>[278.6+Math.cos(a)*r,y,332.35+Math.sin(a)*r];for(const[a1,b1,c1,d1]of[[14.6,43.36,11.8,45.15],[11.8,45.15,9.4,46.33],[9.4,46.33,6.7,47.33],[6.7,47.33,3.4,48.41]])bar(q(a1,b1+.03),q(c1,d1+.03),.045,seam,4)}});
 cyl(.5,.6,.5,seam,278.6,48.7,332.35,12)}

// ---- north transept: walls built only to the spring of the arch, roofed in 2018 with a metal barrel and closed by a glass wall
function transept(){const x=277.9,r=8.7,y=9.6,F=face(x,284.1,PI);const half=(R,n=20)=>Array.from({length:n+1},(_,i)=>[Math.cos(PI-i*PI/n)*R,Math.sin(PI-i*PI/n)*R]);
 F.ex(half(r+.15),27.4,zinc,0,y,-27.4);far(500,()=>{for(let i=0;i<30;i++)add(new THREE.TorusGeometry(r+.2,.07,4,20,PI),seam,x,y,285+i*.9)});
 F.ex(ring([[-r-1.1,-6],...half(r+1.1),[r+1.1,-6]],[[-r+.5,-6],...half(r-.5),[r-.5,-6]]),1.6,zinc,0,y,-.7);F.fl([[-r+.5,-6],...half(r-.5),[r-.5,-6]],glass,0,y,.25);
 for(let i=-4;i<=4;i++){const u=i*1.82,h=Math.sqrt(Math.max(0,(r-.5)**2-u*u));F.b(.14,h+6,.3,zinc,u,y-6,.35)}for(const yy of[0,3.4])F.b(2*Math.sqrt((r-.5)**2-yy*yy),.1,.2,zinc,0,y+yy,.35);F.b(17.6,1.3,1.6,zinc,0,y-7.2,.1);
 for(const s of[-1,1]){const u=s*11.9;F.b(5.4,20,3.2,ash,u,-10.4,.2);F.b(5.8,.5,3.6,band,u,9.5,.2);F.g(new THREE.TorusGeometry(.75,.2,6,20),carve,u,6.8,1.85);F.b(3,9,.8,ash,u,-10.4,2);F.b(3.2,.4,1,band,u,-1.5,2.1)}
 // three doors under the glass, not yet finished
 F.b(16.5,12,.3,recess,0,-10.4,.3);for(const u of[-5,0,5]){F.fl(og(3,4.2),hollow,u,-7.2,.5);F.ex(ring(og(3,4.2,1,.5),og(3,4.2)),.7,ash,u,-7.2,.45)}
 // a small ventilation lantern
 cyl(1,1.2,1.6,zinc,291.5,9.8,298,8);add(new THREE.ConeGeometry(1.35,2.2,8),zinc,291.5,12.5,298)}

// ---- choir (Heins & LaFarge, 1892-1911) and the apse
const AP=[[325.4,348.2],[333.3,343.9],[337.75,336.3],[337.75,328.7],[333.2,320.7],[325.1,316.5]],AC=[322.2,332.4];
function choir(){const A=[322.2,45.2,332.4],W=[296.3,45.2,332.4],e=31.35;
 sheet([W,A,[325.4,e,348.35],[296.3,e,348.2]],leadC);sheet([W,A,[325.1,e,316.35],[296.3,e,316.35]],leadC);ribs(W,A,[325.4,e+.06,348.2],[296.4,e+.06,348.2],34);ribs(W,A,[325.1,e+.06,316.4],[296.4,e+.06,316.4],34);
 for(let i=0;i<5;i++){const p=AP[i],q=AP[i+1];sheet([A,[p[0],e,p[1]],[q[0],e,q[1]]],leadC);ribs(A,A,[q[0],e+.06,q[1]],[p[0],e+.06,p[1]],7)}
 bar(W,A,.16,verd,6);box(.5,.5,.5,verd,296.3,44.6,332.4);
 // Gabriel with his trumpet, facing east
 cyl(.35,.6,.9,verd,322.2,44.7,332.4,8);saint(322.2,45.5,332.4,2.9,verd,PI/2);bar([322.4,47.9,332.4],[323.9,48.5,332.4],.07,verd);for(const s of[-1,1])add(solidG([[0,0],[1,.3],[.9,1.7],[.2,1.2]],.08),verd,321.9,46.6,332.4,{ry:PI/2+s*1.9,rz:.1});
 const wall=(F,w,lit,y0)=>{F.g(solidG(ring([[-w/2,0],[-w/2,30.6-y0],[w/2,30.6-y0],[w/2,0]],og(w*.7,30-y0-rise(w*.7,.8)-1,.8,.2)),.5),crag,0,y0,.02);F.ex(ring(og(w*.7,30-y0-rise(w*.7,.8)-1,.8,.62),og(w*.7,30-y0-rise(w*.7,.8)-1,.8,.2)).filter(p=>p[1]>1),.6,ash,0,y0,.02);win(F,0,y0+.3,w*.66,29.2-y0,{k:.8,type:lit||3,plate:1,d:.42,z:.02,e:.2});course(F,-w/2,w/2,30.4,.02,.7,soot);far(300,()=>{for(let x=-w/2+.4;x<w/2;x+=.75)F.b(.28,.6,.5,band,x,29.85,.35)});for(const s of[-1,1]){const y=y0+(30-y0)*.86;F.ex([[-.35,.8],[.35,.8],[.35,.2],[0,-.2],[-.35,.2]],.14,carve,s*w*.4,y,.52)}};
 for(const[z,ry]of[[348.1,0],[316.4,PI]])for(const[a,b]of[[298.7,304.9],[307.9,314.4],[318.1,324.6]]){wall(face((a+b)/2,z,ry),b-a,a>300?4:3,15.4)}
 for(let i=0;i<5;i++){const F=facet(AP[i],AP[i+1],AC);wall({...F,...face(F.p(0,0,.42)[0],F.p(0,0,.42)[2],F.ry)},F.w-2.6,3,12.8)}
 // buttresses at the turns of the apse: figures of saints, gabled turrets with verdigris finials
 for(const p of AP){const d=Math.hypot(p[0]-AC[0],p[1]-AC[1]),nx=(p[0]-AC[0])/d,nz=(p[1]-AC[1])/d,ry=Math.atan2(nx,nz),F=face(p[0]+nx*.55,p[1]+nz*.55,ry);F.b(1.7,18,1.9,crag,0,12,0);F.b(1.9,.4,2.2,band,0,23.6,.1);shrine(F,0,24,1.35,1.2,3,1.6,band,1);F.b(1.5,3.4,1.5,crag,0,30,0);for(const q of[0,1,2,3])F.g(solidG([[-.85,0],[.85,0],[0,1.6]],.15),band,Math.sin(q*PI/2)*.72,33.2,Math.cos(q*PI/2)*.72,{ry:ry+q*PI/2});spire(p[0]+nx*.55,33.6,p[1]+nz*.55,1.35,3.8,band,ry);sphere(.26,verd,p[0]+nx*.55,37.6,p[1]+nz*.55);cyl(.05,.05,1,verd,p[0]+nx*.55,37.4,p[1]+nz*.55,6)}
 // the two crenellated stair turrets with figures round their feet, and the brick chimneys
 for(const z of[347.9,316.6]){const x=316.4;cyl(1.65,1.65,22,crag,x,14.2,z,8);cyl(1.95,1.65,.7,carve,x,29.4,z,8);cyl(2,2,.5,soot,x,30,z,8);cyl(1.95,1.95,.6,band,x,35.4,z,8);for(let i=0;i<8;i++){const a=(i+.5)*PI/4;box(.75,1,.4,ash,x+Math.sin(a)*1.65,36,z+Math.cos(a)*1.65,{ry:a});const F=face(x,z,a);F.fl(og(.6,2.2),hollow,0,31.4,1.56);if(i%2===0)saint(x+Math.sin(a)*1.9,26,z+Math.cos(a)*1.9,2.4,carve,a)}
  const c=z>332?348.6:315.9;box(1.9,18.5,1.9,oldBrick,306.4,14.4,c);far(400,()=>{for(let y=14.6;y<32.6;y+=.62)box(2.06,.3,2.06,oldBrick,306.4,y,c)});box(2.4,.4,2.4,band,306.4,32.9,c);box(1.5,.5,1.5,soot,306.4,33.3,c)}}

// ---- the seven chapels of the tongues, and the walls between them
const CH=[ // outline runs with outward walls of each chapel: [centre, points, window sill]
 [[333.6,311.8],[[328.2,311.7],[330.8,307.1],[335.3,304.8],[339.3,307.2],[339.7,311.9]]],
 [[342.6,320.4],[[342.2,314.8],[346.9,314.8],[349.8,319.6],[347.2,324.1]]],
 [[345,332.5],[[347.2,327],[352.8,326.9],[352.9,338.1],[347.4,338.1]]],
 [[342.4,344.6],[[347.5,341.6],[349.9,345.6],[347.1,350.3],[342.1,350.4]]],
 [[334,353],[[340.1,352.4],[340.1,357],[335.2,360.15],[331.6,358.65],[329.4,356.2],[327.9,352.8]]]];
function chapels(){CH.forEach(([c,P],n)=>{const mid=n===2,top=mid?12.3:11;for(let i=0;i<P.length-1;i++){const F=facet(P[i],P[i+1],c),w=F.w,big=mid&&i===1;
   win(F,0,big?-1:-.5,big?5.4:Math.min(2.6,w*.52),big?10.6:8.6,{k:n===4?.5:.9,type:big?5:mid||n===4?3:2,d:.45,e:.28,plate:big});course(F,-w/2,w/2,top-.6,0,.4);if(!mid){F.b(w+.5,.16,.95,gutter,0,top+.42,.3);far(300,()=>{for(let x=-w/2+.3;x<w/2;x+=.52)F.b(.2,.34,.55,carve,x,top+.08,.28)})}
   // small lights of the crypt
   if(w>2.8&&!big)far(300,()=>{F.fl(og(.8,1.3),lead,0,-5.4,.05);F.ex(ring(og(.8,1.3,1,.2),og(.8,1.3)),.2,ash,0,-5.4,0)});course(F,-w/2,w/2,-2.2,0,.35);F.b(w+.1,.5,.6,band,0,-6.2,.2)}
  for(const p of P){const d=Math.hypot(p[0]-c[0],p[1]-c[1]),nx=(p[0]-c[0])/d,nz=(p[1]-c[1])/d,ry=Math.atan2(nx,nz),x=p[0]+nx*.3,z=p[1]+nz*.3;box(1,21,1.3,ash,x,-12,z,{ry});box(1.15,.35,1.6,band,x,1.6,z,{ry});box(1.15,.35,1.6,band,x,9,z,{ry});add(solidG([[-.6,0],[.6,0],[0,1.2]],1.2),band,x-nx*.6,9.3,z-nz*.6,{ry});spire(x,10.2,z,.75,3,band,ry)}});
 // St. Saviour's gable, the Christ Child in it, a cross on top
 {const F=face(352.9,332.5,PI/2);F.g(solidG([[-6,0],[6,0],[0,4.6]],.7),ash,0,12.2,-.35);for(const s of[-1,1])F.g(new THREE.BoxGeometry(7.6,.35,1).rotateZ(-s*.654),band,s*3,14.7,0);shrine(F,0,12.4,.7,.8,1.6,1,carve,1);F.b(.22,2,.22,carve,0,16.8,0);F.b(1.1,.22,.22,carve,0,17.9,0);for(const x of[-3.5,3.5])saint(...F.p(x,3,.5),2.2,pale,F.ry);for(const x of[-1.6,0,1.6])saint(...F.p(x,-3.4,.4),1.9,pale,F.ry)}
 // foundations: the ground falls away to Morningside Drive below the chapels
 for(const[c,P]of CH)for(let i=0;i<P.length-1;i++){const F=facet(P[i],P[i+1],c);F.b(F.w+.8,16,.5,foot,0,-22.3,.1);F.b(F.w+1,.35,.8,band,0,-6.5,.2)}
 // St. James's (south) and St. Ansgar's (north) chapels: broad windows under a battlemented parapet
 for(const[F,x0,x1,y]of[[face(316.1,365.5,.0145),-9.6,9.6,12.3],[face(314.4,299.87,PI+.0155),-8.3,8.3,12.9]]){const q=(x1-x0)/3;for(let i=0;i<3;i++){const x=x0+(i+.5)*q;win(F,x,-3.4,q*.6,12.4,{k:.95,type:4,d:.5,e:.34,plate:1})}
  for(let i=0;i<=3;i++){const x=x0+i*q;F.b(1.1,23,1.3,ash,x,-15.5,.5);F.b(1.3,.4,1.6,band,x,2,.6);F.b(1.1,2.8,.8,ash,x,7.5,.3);F.g(solidG([[-.65,0],[.65,0],[0,1.3]],1.1),band,x,10.2,-.2);shrine(F,x,3,.95,.8,2.6,1.4,band,1)}
  course(F,x0,x1,y-1.4,0,.45);course(F,x0,x1,-4.4,0,.4);if(y>12.5)parapet(F,x0,x1,y,0,1.15,ash);else far(500,()=>{for(let x=x0+.5;x<x1;x+=1.3)F.b(.75,.85,.4,ash,x,y,0)});F.b(x1-x0,.2,.5,band,(x0+x1)/2,y-.1,0)}
 // the low vestry at the east end of St. Ansgar's
 {const F=face(325.25,302.75,PI/2);win(F,0,-2.6,1.5,6.2,{k:.95,type:1,d:.35});course(F,-2.2,2.2,-4.4,0,.4)}
 {const F=face(306.25,361,-PI/2);win(F,0,-3.4,4,12.4,{k:.95,type:4});course(F,-4,4,10.9,0,.4)}}
export default function build(){crossing();transept();choir();chapels()}
