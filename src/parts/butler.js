// Butler Library (James Gamble Rogers, 1931-34). The north front with its fourteen Ionic columns, the brick-panelled end pavilions,
// the attic and the stack block with its copper-crested cornice and roof plant, the flanks and the 114th Street front,
// the entrance with its lanterns, and the terrace with its steps, pedestals, lamps and benches.
// Measured from the survey outline (walls, roof levels), the 2024 orthophoto (terrace, roof plant) and Commons photographs (the fronts).
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SL,terrain,groundAt,PLANTERS} from '../kit.js';
// axis, South Field, terrace, bay; survey walls (west, east, antae, pavilion face, centre face, 114th St, window wall, stack block north and south)
const cx=10.05,L=-2.3,T=-1.3,S=3.62,X0=-30,X1=50.1,XA=cx-29.75,XB=cx+29.75,ZN=113.3,ZC=112.5,ZS=163.2,ZW=115,ZU=119.8,ZV=155.6,XW=-25.1,XE=45.2,
 // heights: base, stylobate, column top, entablature scale and top, attic, stack roof, stack cornice top
 yB=6,yS=6.6,yC=17.4,K=1,yE=yC+3*K,yA=24.6,yR=29.3,yP=30.1,P=Math.PI,I=.12,LIM=[.62,.575,.45],BRK=[.235,.1,.068];
// tints share the kit's shader programs: same options as lime, brick, concrete, gran and iron
const pl=(color,roughness,metalness)=>pmat('pl0.50.4',{params:{color,roughness,metalness}});
const bs=stone(1,'#dfd7bb',{flood:.12,k:.5,bump:.4}),bs0=stone(1,'#dfd7bb',{k:.5,bump:.4}),
 // the same stone where it is weathered: used behind and below mouldings so that they read in the shade the north front always stands in
 bsd=stone(1,'#b9b096',{flood:.12,k:.5,bump:.4}),bk=stone(0,'#84594a',{scale:.42,flood:.07}),crm=pl('#ddd6bd',.7,0),
 // bronze sashes and grilles, the browner bronze of the doors, painted ironwork, the brown granite of the terrace walls
 bz2=pl('#1f2723',.5,.1),bzm=pl('#5a4a37',.45,.25),irn=pl('#4a4e4d',.6,0),pk=stone(5,'#978370',{scale:.16,k:.4,bump:.3,flood:.14}),
 // glass seen in daylight: a grey reflection of sky and lawn that varies from pane to pane, lit rooms after dark (the reading room is brighter)
 gls=(key,col,glow)=>pmat(key,{params:{color:col,roughness:.12},body:`float q=vn(vWP.xy*vec2(.5,.35)+floor(vWP.x/3.62)*3.1);gAlb*=.55+.9*q+.5*smoothstep(.45,.7,vn(vWP.xy*vec2(1.3,.6)+7.));gE=mix(vec3(1.,.64,.34),vec3(1.,.8,.56),vn(vWP.xy*.3))*uNight*${glow};`}),
 rg=gls('butlerglass','#8f8671','1.15*(.8+.2*vn(vWP.xy*1.3))'),wg=gls('butlerwin','#757b7b','.75*(.4+.7*vn(floor(vWP.xz/3.62)+floor(vWP.y*.3)))'),
 roofm=stone(3,'#8d8a83',{k:.6,bump:.5}),mech=pl('#aeb1b0',.55,.35),wroof=pl('#d2d2cc',.85,0),duct=pl('#232527',.8,.1),gold=pl('#c9a548',.35,.85),pav=pl('#aaa48f',.9,0),
 ever=stone(7,'#3d5a30',{scale:.9,k:.9,bump:1.2}),bloom=pl('#b9a4c4',.9,0);
// a fan-shaped palmette w wide and h high standing on y=0, facing -z: used for the roof cresting, the grilles and the door cornice
const palm=(w,h,d,n=7)=>{const s=new THREE.Shape();s.moveTo(-w*.22,0);for(let i=0;i<n;i++){const a=P*(.96-.92*(i+.5)/n),b=P*(.96-.92*(i+1)/n),R=(.72+.28*Math.sin(a)),cy=h*.3;s.quadraticCurveTo(Math.cos(a+.1)*w*.62*R,cy+Math.sin(a+.1)*h*.76*R,Math.cos(a)*w*.5*R,cy+Math.sin(a)*h*.7*R);if(i<n-1)s.lineTo(Math.cos(b)*w*.4,cy+Math.sin(b)*h*.5)}s.lineTo(w*.22,0);return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:2}).translate(0,0,-d/2)};
// bronze lion's head with a ring in its mouth, about .85 m high, looking north from the wall face at z
const lion=(x,y,z)=>{const m=copper,S=(r,a,b,c,sx,sy,sz)=>add(new THREE.SphereGeometry(r,16,12),m,x+a,y+b,z-c,{s:[sx,sy,sz]});S(.36,0,.02,.02,1.02,1.12,.45);far(120,()=>{for(const[n,R,r,k]of[[15,.29,.12,.08],[13,.235,.11,.13]])for(let i=0;i<n;i++){const a=(i+(n-13)*.25)/n*P*2;add(new THREE.SphereGeometry(r,8,6),m,x+Math.cos(a)*R,y+.03+Math.sin(a)*R*1.12,z-k,{s:[1.15,.62,.75],rz:a+.6*Math.sign(Math.cos(a)||1)})}
 S(.24,0,.05,.13,.95,1.2,.55);S(.1,0,.02,.27,.75,1.9,.55);S(.12,0,-.13,.27,1.25,.75,.7);S(.05,0,-.09,.35,1.3,.7,.6);S(.07,0,-.29,.2,1.1,.9,.8);for(const s of[-1,1]){S(.085,s*.23,.3,.1,1.2,.8,.7);S(.055,s*.1,.13,.25,1.5,.55,.6);add(new THREE.SphereGeometry(.028,7,5),irn,x+s*.1,y+.085,z-.255);S(.09,s*.13,-.02,.2,.9,1.1,.6)}
 add(new THREE.TorusGeometry(.15,.022,7,24),m,x,y-.34,z-.24,{rx:-.12})})};
// a clipped bush: a ball (or an egg, with sy) with its surface broken up
const shrub=(r,sy,seed,amp=.12)=>{const g=new THREE.IcosahedronGeometry(r,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+amp*(Math.sin(x*7/r+seed)*Math.sin(y*6/r+seed*2)+.6*Math.sin(z*11/r+x*5/r+seed));p.setXYZ(i,x*k,y*k*sy,z*k)}g.computeVertexNormals();return g};

// the terrace either side of the flight and landing that ground.js already has (flight x 4.3..14.5, landing x -2..22.2), the bastions the pedestals stand on,
// the steps down to the brick walks at each end, and the steps of the two side doors
export const slabs=[{x0:-14.7,x1:-2,z0:103.5,z1:112.6,y0:T},{x0:22.2,x1:33.5,z0:103.5,z1:112.6,y0:T},{x0:-2,x1:4.3,z0:102.5,z1:106.6,y0:T},{x0:14.5,x1:22.2,z0:102.5,z1:106.6,y0:T},{x0:-2,x1:22.2,z0:112.3,z1:112.6,y0:T},
 {x0:-17.7,x1:-14.7,z0:106.4,z1:110.2,y0:L,y1:T,ax:'x',steps:6},{x0:33.5,x1:36.5,z0:106.4,z1:110.2,y0:T,y1:L,ax:'x',steps:6},{x0:50.2,x1:52,z0:127.4,z1:129.8,y0:-1.45,y1:L,ax:'x',steps:5},{x0:-31.9,x1:-30.1,z0:127.4,z1:129.8,y0:L,y1:-1.45,ax:'x',steps:5}];
// the 114th Street sidewalk is level along the wall (the raw heights dip into the basement areaway)
export const level=[[-32,159,52,165,-4.4,'max']];
export function paint(g,{R,Gs,Br,Gn,Cn}){
 R(Gs,-15,97,-1.6,103.5);R(Gs,19.5,97,33.5,103.5);                   // the lawns run up to the terrace wall
 R(Gn,-14.7,103.5,33.5,112.6);R(Gn,-2,102.5,22.2,103.6);              // terrace paving
 R(Br,-30,106.3,-17.7,110.3);R(Br,36.5,106.3,50.1,110.3);R(Gn,-17.7,106.4,-14.7,110.2);R(Gn,33.5,106.4,36.5,110.2); // brick walks and the end steps
 R(Gs,-30,110.6,-15,113.3);R(Gs,33.8,110.6,50.1,113.3);               // beds against the pavilions
 for(const[a,b]of[[-31.8,-30],[50.1,51.9]]){R(Cn,a,113.5,b,126.9);R(Cn,a,130.3,b,156)}} // areaways along the flanks

export default function build(){
 const txt=e=>{e.material.depthWrite=false;return e};
 const blk=(x0,x1,z0,z1,y0,y1,m,o)=>box(Math.abs(x1-x0),y1-y0,Math.abs(z1-z0),m,(x0+x1)/2,y0,(z0+z1)/2,o),bx=k=>cx+k*S,ys=groundAt(cx,164.4).h,B15=range(-7,7,15);
 // frieze and cornice round a rectangle (with the architrave too when arch is set): the same profile as the kit's entab
 const ent=(x0,x1,z0,z1,y,k,m,arch)=>{const b=(e,h,yy)=>box(x1-x0+2*e,h,z1-z0+2*e,m,(x0+x1)/2,yy,(z0+z1)/2);if(arch){b(0,.45*k,y);b(.07*k,.5*k,y+.45*k);b(.16*k,.14*k,y+.95*k)}
  b(.02,.9*k,y+1.09*k);if(m===bs){const q=(e,h,yy)=>box(x1-x0+2*e,h,z1-z0+2*e,bsd,(x0+x1)/2,yy,(z0+z1)/2);q(.17*k,.1*k,y+.97*k);q(.19*k,.09*k,y+2.02*k);q(.31*k,.2*k,y+2.2*k);q(.61*k,.05*k,y+2.44*k)}b(.18*k,.16*k,y+1.99*k);b(.3*k,.28*k,y+2.14*k);b(.6*k,.12*k,y+2.4*k);b(.85*k,.34*k,y+2.5*k);b(1,.16*k,y+2.84*k);
  const D=[],e=.34*k,s=.27*k;for(let x=x0-e;x<=x1+e;x+=s)D.push([x,y+2.28*k,z0-e],[x,y+2.28*k,z1+e]);for(let z=z0-e;z<=z1+e;z+=s)D.push([x0-e,y+2.28*k,z],[x1+e,y+2.28*k,z]);far(220,()=>inst(new THREE.BoxGeometry(s*.55,.26*k,s*.55),m,D))};
 // a band round a rectangle: e proud of it, t deep, from a up to b
 const ring=(x0,x1,z0,z1,e,t,a,b,m)=>{blk(x0-e,x1+e,z0-e,z0+t,a,b,m);blk(x0-e,x1+e,z1-t,z1+e,a,b,m);blk(x0-e,x0+t,z0+t,z1-t,a,b,m);blk(x1-t,x1+e,z0+t,z1-t,a,b,m)};
 // a north-facing wall .5 thick with a row of openings [centre, width] between yb and yt
 const wallN=(x0,x1,z,y0,y1,yb,yt,W,m)=>{const a0=Math.min(x0,x1),b0=Math.max(x0,x1);blk(a0,b0,z,z+.5,y0,yb,m);blk(a0,b0,z,z+.5,yt,y1,m);let a=a0;for(const[c,w]of W.slice().sort((p,q)=>p[0]-q[0])){blk(a,c-w/2,z,z+.5,yb,yt,m);a=c+w/2}blk(a,b0,z,z+.5,yb,yt,m)};
 // glazing whose north face is at z: glass, bronze frame, nx by ny lights
 const glz=(x,z,w,y0,y1,nx=1,ny=2,fm=bz2,f=200)=>{blk(x-w/2,x+w/2,z,z+.06,y0,y1,wg);far(f,()=>{const h=y1-y0;for(const s of[-1,1])blk(x+s*w/2-s*.09,x+s*w/2,z-.07,z,y0,y1,fm);blk(x-w/2,x+w/2,z-.07,z,y0,y0+.07,fm);blk(x-w/2,x+w/2,z-.07,z,y1-.07,y1,fm);
  for(let i=1;i<nx;i++)blk(x-w/2+w*i/nx-.02,x-w/2+w*i/nx+.02,z-.05,z,y0,y1,fm);for(let j=1;j<ny;j++)blk(x-w/2,x+w/2,z-.05,z,y0+h*j/ny-.025,y0+h*j/ny+.025,fm)})};
 // a ground-floor window in a wallN at z: one-over-one sash, stone sill and architrave
 const rnd=x=>{const v=Math.sin(x*12.9898)*43758.5453;return v-Math.floor(v)};
 const gwin=(x,z)=>{glz(x,z+.22,1.6,.9,3.85,1,2);const h=.4+1.1*rnd(x);blk(x-.7,x+.7,z+.18,z+.22,3.76-h,3.76,crm)};

 // ---- solid masses; the windowed walls stand .12 proud of them
 blk(XA,XB,ZC+.5,ZU+.5,L-1,yB,bs0);blk(XA,XB,ZW+.5,ZU+.5,yB,yC,bs0);blk(X0+I,X1-I,ZN+.5,ZS-I,ys-1,yB,bs0);blk(XW+I,XE-I,ZU+.1,ZS-I,yB,24.8,bs0);blk(cx-30.3+I,cx+30.3-I,ZU+.5,ZV-I,yA-.5,yR-.1,bs0);
 for(const s of[1,-1]){const m=x=>cx+s*(x-cx);blk(m(X0+I),m(XA),ZN+.2,ZU+.4,yB,yC+1.2*K,bs0);blk(m(X0+I),m(XW),ZU,154,yB,yC+1.2*K,bs0);blk(m(X0+I),m(XW),154,ZS-I,yB,22.5,bs0)}
 addSolid([[X0,ZN],[XA,ZN],[XA,ZC],[XB,ZC],[XB,ZN],[X1,ZN],[X1,ZS],[X0,ZS]],L-8,35);

 // ---- north front, base storey: plinth, twelve windows, the wave band and the cornice the colonnade stands on
 {const G=[2,3,4,5,6,7];wallN(XA,cx-1.25,ZC,L-1,yB,.9,3.85,G.map(k=>[bx(-k),1.6]),bs);wallN(cx+1.25,XB,ZC,L-1,yB,.9,3.85,G.map(k=>[bx(k),1.6]),bs);blk(cx-1.25,cx+1.25,ZC,ZC+.5,3.85,yB,bs);
  for(const k of G)for(const s of[-1,1])gwin(bx(s*k),ZC);
  for(const s of[-1,1]){blk(cx+s*1.88,cx+s*29.83,ZC-.07,ZC+.1,L-1,.36,bs);blk(cx+s*1.88,cx+s*29.9,ZC-.11,ZC+.1,.36,.5,bsd);blk(cx+s*1.88,cx+s*29.93,ZC-.16,ZC+.1,.5,.58,bs)}
  for(const[e,a,b]of[[.12,5.5,5.66],[.24,5.66,5.86],[.3,5.86,yB]])blk(XA-e,XB+e,ZC-e,ZC+.1,a,b,a<5.6?bsd:bs);
  blk(XA-.05,XB+.05,ZC-.1,ZW+.5,yB,yS,bs);
  far(110,()=>{const W=[];for(const s of[-1,1]){blk(cx+s*2.75,cx+s*29.75,ZC-.02,ZC,4.52,4.94,bsd);blk(cx+s*2.75,cx+s*29.75,ZC-.05,ZC,4.46,4.52,bs);blk(cx+s*2.75,cx+s*29.75,ZC-.05,ZC,4.94,5,bs);for(let x=3.1;x<29.5;x+=.46)W.push([cx+s*x,4.73,ZC])}
   const w=new THREE.Shape();w.moveTo(-.23,-.15);w.quadraticCurveTo(-.02,-.13,.02,.03);w.quadraticCurveTo(.05,.16,.17,.12);w.quadraticCurveTo(.08,.1,.1,.0);w.quadraticCurveTo(.13,-.12,.23,-.15);inst(new THREE.ExtrudeGeometry(w,{depth:.05,bevelEnabled:false,curveSegments:4}).translate(0,0,-.06),bs,W)})}

 // ---- the colonnade: fourteen Ionic columns in antis before fifteen tall bronze windows
 {blk(XA+3.15,XB-3.15,ZW+.3,ZW+.5,yS,yC,rg);for(let k=-7;k<7;k++)blk(bx(k+.5)-.56,bx(k+.5)+.56,ZW,ZW+.5,yS,yC,bs);blk(XA+3.15,XB-3.15,ZW,ZW+.5,yS,9,bs);
  cols(B15.slice(1).map(k=>[bx(k-.5),ZC+.82]),.68,yC-yS,bs,yS,{plain:true});
  for(const s of[-1,1]){const a=cx+s*29.75,b=cx+s*26.6;blk(a,b,ZC+.1,ZW+.5,yS,yC,bs);blk(a,b-s*.09,ZC+.01,ZW+.5,yS,yS+.5,bs);blk(a,b-s*.06,ZC+.04,ZW+.5,yC-.46,yC,bs);blk(a,b-s*.04,ZC+.06,ZW+.5,yC-.8,yC-.7,bs)}
  // big rolled volutes, the eye, and the egg moulding between them
  far(260,()=>{const V=[],R1=[],R2=[],E=[],G=[];for(const k of B15.slice(1))for(const s of[-1,1]){const x=bx(k-.5)+s*.6,y=yC-.43;V.push([x,y,ZC+.82]);for(const f of[-1,1]){R1.push([x,y,ZC+.82+f*.7]);R2.push([x,y,ZC+.82+f*.72]);E.push([x,y,ZC+.82+f*.72])}}
   for(const k of B15.slice(1))for(let i=-2;i<3;i++)G.push([bx(k-.5)+i*.13,yC-.35,ZC+.2]);
   inst(new THREE.CylinderGeometry(.33,.33,1.38,22).rotateX(P/2),bs,V);inst(new THREE.TorusGeometry(.3,.035,5,22),bs,R1);inst(new THREE.TorusGeometry(.17,.035,5,16),bs,R2);inst(new THREE.SphereGeometry(.065,8,6),bs,E);inst(new THREE.SphereGeometry(.055,6,5),bs,G)});
  // bronze window grilles: three columns of ten square panels, each a star of crossing bars with a boss, and a palmette on a rolled bar at the foot
  far(220,()=>{const V=[],V2=[],H=[],H2=[],D=[],D2=[],E=[],Q=[],c=2.5/3;for(const k of B15){const x=bx(k),z=ZW+.2;for(let i=0;i<4;i++)V.push([x-1.25+i*c,13.2,z]);for(let j=0;j<=10;j++)H.push([x,9+j*c,z]);
    for(let i=0;i<3;i++){V2.push([x+(i-1)*c,13.2,z+.03]);for(let j=0;j<10;j++){const p=[x+(i-1)*c,9+(j+.5)*c,z+.02];D.push(p);D2.push(p);E.push(p)}}for(let j=0;j<10;j++)H2.push([x,9+(j+.5)*c,z+.03]);Q.push([x,8.98,z-.1])}
   inst(new THREE.BoxGeometry(.085,8.4,.1),bz2,V);inst(new THREE.BoxGeometry(2.5,.075,.1),bz2,H);
   far(130,()=>{inst(new THREE.BoxGeometry(.035,8.4,.04),bz2,V2);inst(new THREE.BoxGeometry(2.5,.035,.04),bz2,H2);const d=()=>new THREE.BoxGeometry(c*1.36,.032,.035);inst(d().rotateZ(P/4),bz2,D);inst(d().rotateZ(-P/4),bz2,D2);inst(new THREE.CylinderGeometry(.05,.05,.07,6).rotateX(P/2),bz2,E);
    inst(palm(.62,.62,.09),bz2,Q);inst(new THREE.CylinderGeometry(.06,.06,2.4,8).rotateZ(P/2),bz2,Q.map(p=>[p[0],9.07,p[2]]));inst(new THREE.CylinderGeometry(.12,.12,.12,10).rotateX(P/2),bz2,Q.flatMap(p=>[[p[0]-1.15,9.12,p[2]],[p[0]+1.15,9.12,p[2]]]))})});
  // under each window: a small two-light window and a tablet with two names; the three centre bays carry the carved seals between torches instead
  blk(XA+3.15,XB-3.15,ZW-.12,ZW,8.86,9,bs);
  for(const k of B15){const x=bx(k);if(Math.abs(k)<2){far(200,()=>{const y=7.86,z=ZW;blk(x-.94,x+.94,z-.03,z,y-.72,y+.74,bsd);if(k){add(new THREE.CylinderGeometry(.6,.6,.1,30).rotateX(P/2),bs,x,y,z-.06);add(new THREE.TorusGeometry(.57,.05,6,30),bs,x,y,z-.12);add(new THREE.TorusGeometry(.42,.025,5,28),bs,x,y,z-.12)}
      else{add(new THREE.CylinderGeometry(.56,.56,.1,30).rotateX(P/2),bs,x,y,z-.06,{s:[1,1.25,1]});add(new THREE.TorusGeometry(.55,.055,6,30),bs,x,y,z-.12,{s:[1,1.27,1]});blk(x-.5,x+.5,z-.2,z,y+.72,y+.9,bs)}
      // the seated figure and children of the seal, and the wreath below
      add(new THREE.SphereGeometry(.1,8,6),bs,x,y+.24,z-.13);add(new THREE.ConeGeometry(.2,.46,8),bs,x,y-.02,z-.12,{s:[1,1,.5]});for(const q of[-1,1]){add(new THREE.SphereGeometry(.08,7,5),bs,x+q*.22,y-.08,z-.12,{s:[1,1.7,1]});
       cyl(.075,.055,.86,bs,x+q*.79,y-.68,z-.1,8);cyl(.12,.09,.09,bs,x+q*.79,y+.2,z-.1,8);add(new THREE.SphereGeometry(.1,8,6),bs,x+q*.79,y+.42,z-.1,{s:[1,1.5,1]});
       for(let i=0;i<6;i++){const a=-P/2+q*(.18+i*.2);add(new THREE.SphereGeometry(.075,6,4),bs,x+Math.cos(a)*.72,y+Math.sin(a)*.66,z-.07,{s:[1.5,.8,.7],rz:a+P/2})}}});continue}
   blk(x-.42,x+.42,ZW-.02,ZW,6.7,7.82,wg);far(200,()=>{for(const s of[-1,1])blk(x+s*.36,x+s*.42,ZW-.045,ZW-.02,6.7,7.82,bz2);blk(x-.42,x+.42,ZW-.045,ZW-.02,7.76,7.82,bz2);blk(x-.02,x+.02,ZW-.045,ZW-.02,6.7,7.82,bz2);for(const s of[-1,1])blk(x+s*.42,x+s*1.25,ZW-.035,ZW,7.72,7.8,bs)})}
  txt(decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle='#4a4030';g.font="600 34px Georgia,'Times New Roman',serif";try{g.letterSpacing='5px'}catch{}['1755–1784','VIDEBIMUS LUMEN','1784–1787'].forEach((t,i)=>g.fillText(t,W*(i+.5)/3,H/2,W*.17))},2048,64,3*S,.34,cx,7.0,ZW-.035,P,{far:90}));
  const tab=(A,x)=>txt(decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font="600 31px Georgia,'Times New Roman',serif";try{g.letterSpacing='3px'}catch{}A.forEach((p,i)=>p.forEach((t,j)=>{const X=W*(i+.5)/6,Y=H*(.29+.43*j);g.fillStyle='#fff8';g.fillText(t,X+1.5,Y+2,372);g.fillStyle='#1d160f';g.fillText(t,X,Y,372)}))},4096,158,6*S,.84,x,8.36,ZW-.02,P,{far:150}));
  tab([['GEORGE WASHINGTON','BENJAMIN FRANKLIN'],['JOHN ADAMS','THOMAS JEFFERSON'],['ALEXANDER HAMILTON','JOHN JAY'],['JAMES MADISON','JOHN MARSHALL'],['JOHN QUINCY ADAMS','HENRY CLAY'],['DANIEL WEBSTER','ABRAHAM LINCOLN']],bx(4.5));
  tab([['JONATHAN EDWARDS','WASHINGTON IRVING'],['JAMES FENIMORE COOPER','WILLIAM CULLEN BRYANT'],['RALPH WALDO EMERSON','NATHANIEL HAWTHORNE'],['HENRY WADSWORTH LONGFELLOW','EDGAR ALLAN POE'],['HENRY DAVID THOREAU','HERMAN MELVILLE'],['WALT WHITMAN','MARK TWAIN']],bx(-4.5));
  // entablature and the eight names; a wreath over each anta
  ent(XA,XB,ZC+.2,ZU,yC,K,bs,1);txt(lines(['HOMER · HERODOTUS · SOPHOCLES · PLATO · ARISTOTLE · DEMOSTHENES · CICERO · VERGIL'],46.5,1.02,cx,yC+1.54*K,ZC+.15,P,60));
  far(200,()=>{for(const s of[-1,1]){const x=cx+s*28.2,y=yC+1.54*K;add(new THREE.TorusGeometry(.33,.1,7,20),bs,x,y,ZC+.17);add(new THREE.CylinderGeometry(.27,.27,.04,20).rotateX(P/2),bsd,x,y,ZC+.17);add(palm(.34,.4,.06,5),bs,x,y-.2,ZC+.14);for(const q of[-1,1])for(const j of[0,1])add(new THREE.SphereGeometry(.09,6,4),bs,x+q*(.5+j*.16),y-.26+j*.05,ZC+.17,{s:[1.6,.8,.5],rz:q*.5})}})}

 // ---- attic: fifteen windows, cornice, and a scrolled cartouche over each end
 {blk(cx-29.3,cx+29.3,ZC+.5,ZU+.2,yE,yA,bs);blk(cx-29.4,cx+29.4,ZC+.4,ZC+.6,yE,yE+.32,bs);blk(cx-28.8,cx+28.8,ZC+1.2,ZU,yA,yA+.03,roofm);
  for(const[e,a,b]of[[.1,yA-.8,yA-.62],[.26,yA-.62,yA-.36],[.46,yA-.36,yA-.14],[.58,yA-.14,yA]])blk(cx-29.3-e,cx+29.3+e,ZC+.5-e,ZU,a,b,e===.26?bsd:bs);
  for(const k of B15){const x=bx(k);glz(x,ZC+.44,1.28,yE+.14,yE+2.6,1,2);if(rnd(x+3)>.25){const h=.7+.9*rnd(x+7);blk(x-.55,x+.55,ZC+.41,ZC+.44,yE+2.5-h,yE+2.5,crm)}
   far(240,()=>{for(const s of[-1,1]){blk(x+s*.64,x+s*.86,ZC+.4,ZC+.5,yE,yE+2.86,bs);blk(x+s*.86,x+s*.92,ZC+.46,ZC+.5,yE,yE+2.62,bsd);blk(x+s*.86,x+s*1.14,ZC+.4,ZC+.5,yE+2.62,yE+3,bs)}blk(x-.86,x+.86,ZC+.4,ZC+.5,yE+2.6,yE+3,bs);
    if(k<7){const c=x+S/2;blk(c-.46,c+.46,ZC+.41,ZC+.5,yE+.3,yA-.8,bs);blk(c-.34,c+.34,ZC+.395,ZC+.41,yE+.6,yA-.98,bsd);blk(c-.29,c+.29,ZC+.38,ZC+.41,yE+.65,yA-1.03,bs);blk(c-.55,c+.55,ZC+.3,ZC+.5,yE,yE+.36,bs)}})}
  // the end blocks: a tall panel below, and on the cornice a square block with a scrolled, round-headed top
  for(const s of[-1,1]){const x=cx+s*28.15;blk(cx+s*26.9,cx+s*29.4,ZC+.38,ZC+.6,yE,yA-.8,bs);blk(cx+s*27.34,cx+s*28.96,ZC+.365,ZC+.4,yE+.44,yA-1.04,bsd);blk(cx+s*27.4,cx+s*28.9,ZC+.34,ZC+.4,yE+.5,yA-1.1,bs);blk(x-1.2,x+1.2,ZC+.3,ZC+1.9,yA,yA+.85,bs);
   const h=new THREE.Shape();h.moveTo(-1.2,0);h.lineTo(-1.2,.12);h.quadraticCurveTo(-.95,.2,-.82,.16);h.absarc(0,.1,.82,P*.98,P*.02,true);h.quadraticCurveTo(.95,.2,1.2,.12);h.lineTo(1.2,0);add(new THREE.ExtrudeGeometry(h,{depth:1.4,bevelEnabled:false,curveSegments:14}),bs,x,yA+.85,ZC+.35);
   far(240,()=>{for(const q of[-1,1]){add(new THREE.CylinderGeometry(.2,.2,.14,14).rotateX(P/2),bs,x+q*.92,yA+.88,ZC+.32);add(new THREE.TorusGeometry(.13,.03,5,14),bs,x+q*.92,yA+.88,ZC+.24)}add(palm(1.15,.75,.1,9),bs,x,yA+.88,ZC+.33);blk(x-1.26,x+1.26,ZC+.24,ZC+1.9,yA+.74,yA+.85,bs)})}
  // the shoulders of the main body, seen beyond the attic's ends
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx);blk(m(XW),m(cx-29.3),ZU,ZU+.3,yE,24.8,bs);const x=m(-22.4);glz(x,ZU-.03,1.1,22,23.7,2,2);far(220,()=>{for(const q of[-1,1])blk(x+q*.55,x+q*.73,ZU-.08,ZU,21.9,23.9,bs);blk(x-.73,x+.73,ZU-.08,ZU,23.7,23.9,bs);blk(x-.8,x+.8,ZU-.1,ZU,21.85,22,bs)})}}

 // ---- stack block: fifteen small windows to the north, a bracketed cornice with copper cresting, the flat roof and its plant
 {const a=cx-30.3,b=cx+30.3;wallN(a,b,ZU,yA-.3,29.4,26.1,28.3,B15.map(k=>[bx(k),1.2]),bs);for(const k of B15){glz(bx(k),ZU+.24,1.2,27,28.3,2,2);glz(bx(k),ZU+.24,1.2,26.1,27,2,1);blk(bx(k)-.5,bx(k)+.5,ZU+.2,ZU+.24,26.3,26.94,crm);blk(bx(k)-.06,bx(k)+.06,ZU+.14,ZU+.24,27,28.3,bz2)}
  // brick returns between limestone corner piers
  const o={L:24.9,H:4.4,kind:1,fh:4.4,bay:3.6,base:.01,color:BRK};fwall([a,ZV],[a,ZU],24.9,29.4,o);fwall([b,ZU],[b,ZV],24.9,29.4,o);fwall([b,ZV],[a,ZV],24.9,29.4,o);
  for(const e of[a,b])for(const[z0,z1]of[[ZU-.02,ZU+2.4],[ZV-2.4,ZV+.05]])blk(e-.06,e+.06,z0,z1,24.9,29.5,bs0);for(const s of[-1,1])far(240,()=>{blk(cx+s*27.4,cx+s*29,ZU-.05,ZU,25.6,28.5,bs)});
  // cornice: stone bed mould, bronze-green brackets, then the tall copper gutter with its palmettes
  for(const[e,y0,y1]of[[.1,28.75,28.9],[.1,29.2,29.4],[.28,29.4,29.55]])ring(a,b,ZU,ZV,e,1.1,y0,y1,e>.2?bsd:bs);ring(a,b,ZU,ZV,.12,1.1,29.55,yP-.1,bs);for(const[e,t,y0,y1]of[[.8,.3,29.85,30.02],[.9,.3,30.02,30.42],[.98,.3,30.42,30.52],[1.04,.3,30.52,30.72]])ring(a,b,ZU,ZV,e,t,y0,y1,copper);
  far(260,()=>{const M=[],A=[],a2=[];for(let x=a-.5;x<=b+.5;x+=.75)M.push([x,29.7,ZU-.5],[x,29.7,ZV+.5]);for(let z=ZU;z<=ZV;z+=.75)M.push([a-.5,29.7,z,P/2],[b+.5,29.7,z,P/2]);inst(new THREE.BoxGeometry(.26,.3,.6),copper,M);
   const n=40,m=24;for(let i=0;i<=n*2;i++){const x=a-1+(b-a+2)*i/n/2;(i%2?a2:A).push([x,30.7,ZU-.98,0],[x,30.7,ZV+.98,0])}for(let i=1;i<m*2;i++){const z=ZU-1+(ZV-ZU+2)*i/m/2;(i%2?a2:A).push([a-.98,30.7,z,P/2],[b+.98,30.7,z,P/2])}
   inst(palm(.42,.46,.1,5),copper,A);inst(new THREE.ConeGeometry(.07,.16,4),copper,a2.map(p=>[p[0],p[1]+.08,p[2]]))});
  froof([[a+1.1,ZU+1.1],[b-1.1,ZU+1.1],[b-1.1,ZV-1.1],[a+1.1,ZV-1.1]],yR,{color:[.33,.32,.3]});
  // roof plant, placed from the orthophoto: stair and lift penthouse, fan rooms, air handlers, the dark duct loop, a skylight
  const U=(x0,x1,z0,z1,h,m=mech,t)=>{blk(x0,x1,z0,z1,yR,yR+h,m);if(t)blk(x0-.15,x1+.15,z0-.15,z1+.15,yR+h,yR+h+.14,t)};
  U(3,17.2,137.6,144.9,5,bs,wroof);U(17.2,22.1,137.6,141.8,3.2,bs,wroof);U(-2.1,2,137.4,141.4,2.6,bs,wroof);U(4.65,15.6,129.05,136.8,3.4,mech,alu);U(5.9,14.3,123.05,126.4,2.2,wroof);U(5.9,15.6,149.05,153.05,2.2,wroof);
  U(-16.8,-12.6,135.95,143.9,2.6,mech,alu);U(-17.4,-12.9,147.4,153.7,2.2,wroof);U(33.4,37.3,137.6,145.5,2.6,mech,alu);U(30.6,35.8,147.2,151.6,2.2,wroof);
  for(const[x0,x1,z0,z1]of[[-7,5.9,122.1,123.9],[14.3,32,122.1,123.9],[-7,-5.2,123.9,151.5],[30.3,32,123.9,131.6],[-5.2,5.9,149.2,151.5],[-4.2,4.6,127,129],[-4.2,4.6,134,135.6],[15.6,21.6,128.3,130],[19.9,21.6,130,135.6],[15.6,19.9,134,135.6]])blk(x0,x1,z0,z1,yR+.05,yR+.95,duct);blk(5,15.2,129,129.05,yR+.4,yR+3.2,duct);for(const[x0,x1,z0,z1]of[[-9.4,-8.8,121.5,153.5],[-9.4,34,121.5,122.1],[33.3,33.9,121.5,137],[-19,-9.4,145.1,145.7],[17.5,31,146.3,146.9],[20.1,20.7,142,153.5]])blk(x0,x1,z0,z1,yR+.01,yR+.05,pav);
  far(160,()=>{blk(9.5,10.6,137.52,137.6,yR,yR+2.1,duct);for(const q of[0,.42])cyl(.025,.025,5,mech,17.5+q,yR,144.98,6);for(let j=0;j<16;j++)blk(17.5,17.92,144.96,145,yR+.3+j*.3,yR+.33+j*.3,mech);rail(3,137.5,17.2,137.5,yR+5.14,{m:mech,open:1});rail(3,145,17.2,145,yR+5.14,{m:mech,open:1})});blk(15.6,36,132.2,132.9,yR+.25,yR+.85,wroof);blk(-12.6,-7,139.4,140.1,yR+.25,yR+.85,wroof);blk(33.9,36.6,124.4,131.5,yR,yR+.45,mech);blk(34.05,36.45,124.55,131.35,yR+.45,yR+.5,glass);
  far(200,()=>{for(const[x,z]of[[-14.7,131],[-4,121.6],[26,121.8],[38,149],[-2,153.2]])cyl(.35,.35,.7,mech,x,yR,z,12)})}

 // ---- pavilions and wings: limestone frame, brick panels, the great arched window, a twin window above, frieze and cornice
 for(const s of[1,-1]){const m=x=>cx+s*(x-cx),p0=m(X0),p1=m(-27.75),p2=m(-20.65),p3=m(XA),pc=m(-24.2),gx=m(-24.7);
  wallN(p0,p3,ZN,L-1,yB,.9,3.85,[[gx,1.6]],bs);gwin(gx,ZN);blk(m(X0-.08),p3,ZN-.08,ZN+.1,L-1,.36,bs);blk(m(X0-.12),p3,ZN-.12,ZN+.1,.36,.5,bsd);blk(m(X0-.16),p3,ZN-.16,ZN+.1,.5,.58,bs);
  for(const[e,a,b]of[[.12,5.5,5.66],[.24,5.66,5.86],[.3,5.86,yB]])blk(m(X0-e),p3,ZN-e,ZN+.1,a,b,a<5.6?bsd:bs);
  blk(p0,p1,ZN,ZN+.3,yB,18.7,bs);blk(p2,p3,ZN,ZN+.3,yB,18.7,bs);blk(p1,p2,ZN+.1,ZN+.3,6.7,18.3,bk);blk(p1,p2,ZN,ZN+.3,yB,6.7,bs);blk(p1,p2,ZN-.03,ZN+.3,14.6,15.3,bs);blk(p1,p2,ZN,ZN+.3,18.25,18.7,bs);
  // arched window: jambs, arch ring and keystone, pedimented transom, sill, two roundels
  for(const q of[-1,1])blk(pc+q*1.35,pc+q*2,ZN-.02,ZN+.12,6.9,12.15,bs);
  {const r=new THREE.Shape();r.moveTo(2,0);r.absarc(0,0,2,0,P,false);r.lineTo(-1.35,0);r.absarc(0,0,1.35,P,0,true);r.lineTo(2,0);add(new THREE.ExtrudeGeometry(r,{depth:.14,bevelEnabled:false,curveSegments:22}),bs,pc,12.15,ZN-.02);
   const g=new THREE.Shape();g.moveTo(-1.35,0);g.lineTo(-1.35,1.85);g.absarc(0,1.85,1.35,P,0,true);g.lineTo(1.35,0);add(new THREE.ShapeGeometry(g,22),wg,pc,10.3,ZN+.06,{ry:P})}
  blk(pc-.2,pc+.2,ZN-.08,ZN+.12,13.35,14.35,bs);blk(pc-2.12,pc+2.12,ZN-.1,ZN+.12,6.7,6.9,bs);blk(pc-1.5,pc+1.5,ZN-.07,ZN+.12,9.5,9.74,bs);blk(pc-1.35,pc+1.35,ZN+.03,ZN+.12,9.7,10.3,bs);blk(pc-1.45,pc+1.45,ZN-.08,ZN+.12,10.24,10.34,bs);pedi(2,.42,.16,bs,pc,9.74,ZN);glz(pc,ZN+.06,2.7,6.9,9.5,1,1);for(const q of[-1,1])blk(pc+q*.74-.03,pc+q*.74+.03,ZN,ZN+.06,6.9,9.5,crm);blk(pc-.74,pc+.74,ZN,ZN+.06,8.3,8.37,crm);blk(pc-.03,pc+.03,ZN,ZN+.06,6.9,9.5,bz2);
  // the small carved lamps on the brick either side, the round-headed inner light and its spokes
  far(200,()=>{for(const q of[-1,1]){const x=pc+q*2.72;lathe([[.001,0],[.06,.04],[.2,.12],[.16,.4],[.1,.55],[.17,.68],[.2,.82],[.12,.95],[.05,1.02],[.001,1.05]],bs,x,12.85,ZN+.06,10,{s:[1,1,.6]});add(new THREE.CylinderGeometry(.13,.13,.06,14).rotateX(P/2),bs,pc+q*1.72,11.9,ZN-.04);
    blk(pc+q*.74-.025,pc+q*.74+.025,ZN+.01,ZN+.06,10.3,12.15,crm);blk(pc+q*1.3-.05,pc+q*1.3+.05,ZN,ZN+.06,10.3,12.15,bz2)}blk(pc-.02,pc+.02,ZN+.01,ZN+.06,10.3,12.8,bz2);blk(pc-.5,pc+.5,ZN-.06,ZN+.1,9.62,9.74,bs);
   blk(pc-1.35,pc+1.35,ZN+.01,ZN+.06,10.28,10.36,crm);blk(pc-1.35,pc+1.35,ZN+.01,ZN+.06,11.2,11.24,crm);blk(pc-1.35,pc+1.35,ZN+.01,ZN+.06,12.12,12.18,crm);add(new THREE.TorusGeometry(1.3,.055,4,24,P),bz2,pc,12.15,ZN+.03);add(new THREE.TorusGeometry(.74,.03,4,18,P),crm,pc,12.15,ZN+.03);
   for(const a of[P/4,P/2,P*3/4])bar([pc+Math.cos(a)*.74,12.15+Math.sin(a)*.74,ZN+.03],[pc+Math.cos(a)*1.31,12.15+Math.sin(a)*1.31,ZN+.03],.025,crm,4)});
  // twin window in the upper panel
  for(const q of[-1.285,0,1.285])blk(pc+q-(q?.165:.12),pc+q+(q?.165:.12),ZN-.02,ZN+.12,15.5,18.05,bs);blk(pc-1.45,pc+1.45,ZN-.02,ZN+.12,17.7,18.05,bs);blk(pc-1.52,pc+1.52,ZN-.05,ZN+.12,15.5,15.75,bs);blk(pc-.28,pc+.28,ZN-.12,ZN+.12,14.5,15.3,bs);blk(pc-.2,pc+.2,ZN-.16,ZN+.12,14.7,15.1,bs);for(const q of[-.62,.62])glz(pc+q,ZN+.06,1,15.75,17.7,2,2);
  // frieze and cornice round the whole wing; roofs
  ent(Math.min(p0,p3),Math.max(p0,p3),ZN,154,yC,K,bs,0);ring(Math.min(p0,p3),Math.max(p0,p3),ZN,154,-.45,.85,yE,yE+.42,bs);blk(m(X0+.7),m(XA),ZN+.7,153.3,yE,yE+.03,roofm);
  blk(m(X0-.15),m(XW),153.85,ZS+.15,22.5,22.9,bs0);blk(m(X0+.4),m(XW),154.4,ZS-.4,22.9,22.93,roofm)}

 // ---- flanks: limestone base with a row of windows, three brick storeys with limestone quoins, and the side friezes with ten more names
 {const ob={L:-.83,H:6.83,kind:4,fh:4.67,bay:3.6,color:LIM},ow={L:yB,H:14.2,kind:1,fh:3.85,bay:3.6,base:.01,color:BRK},oc={L:yB,kind:1,fh:3.85,bay:3.6,base:.01,color:BRK},os={L:20.9,H:4.6,kind:4,fh:3,bay:3.6,color:LIM};
  fwall([X0,ZS],[X0,ZN],L-.5,yB,ob);fwall([X1,ZN],[X1,ZS],L-.5,yB,ob);fwall([X0,154],[X0,ZN],yB,18.6,ow);fwall([X1,ZN],[X1,154],yB,18.6,ow);fwall([X0,ZS],[X0,154],yB,22.5,oc);fwall([X1,154],[X1,ZS],yB,22.5,oc);
  fwall([XW,154],[XW,ZU],yE,24.8,os);fwall([XE,ZU],[XE,154],yE,24.8,os);
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx);for(const[e,a,b]of[[.12,5.5,5.66],[.24,5.66,5.86],[.3,5.86,yB]])blk(m(X0-e),m(X0+.1),ZN-e,ZS+e,a,b,bs0);for(const[u,v]of[[ZN-.08,127.5],[129.7,ZS]]){blk(m(X0-.08),m(X0+.1),u,v,L-1,.36,bs0);blk(m(X0-.12),m(X0+.1),u,v,.36,.5,bs0);blk(m(X0-.16),m(X0+.1),u,v,.5,.58,bs0)}
   blk(m(X0-.06),m(X0+.2),ZN-.02,ZN+2.25,yB,18.7,bs0);blk(m(X0-.06),m(X0+.2),152.8,155.2,yB,18.7,bs0);blk(m(X0-.06),m(X0+.2),ZS-1.6,ZS+.04,yB,22.5,bs0)}
  txt(lines(['HORACE · TACITUS · ST. AUGUSTINE · ST. THOMAS AQUINAS · DANTE'],31,1.02,X0-.05,yC+1.54*K,133.65,-P/2,60));txt(lines(['CERVANTES · SHAKESPEARE · MILTON · VOLTAIRE · GOETHE'],28,1.02,X1+.05,yC+1.54*K,133.65,P/2,60))}

 // ---- 114th Street front: limestone to the level of the campus floor, brick above, a copper lean-to roof and a clerestory along the top
 {const o={L:ys,kind:1,fh:(yB-ys-.75)/3,bay:3.6,base:yB-ys,color:BRK};fwall([XE,ZS],[XW,ZS],ys-.6,25.1,o);fwall([X1,ZS],[XE,ZS],ys-.6,22.5,o);fwall([XW,ZS],[X0,ZS],ys-.6,22.5,o);
  blk(X0-.08,X1+.08,ZS,ZS+.08,ys-.6,ys+1.1,step);blk(X0-.12,X1+.12,ZS,ZS+.12,ys+1.1,ys+1.28,step);for(const[e,a,b]of[[.12,5.5,5.66],[.22,5.66,yB]])blk(X0-e,X1+e,ZS-.1,ZS+e,a,b,bs0);
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx);blk(m(XW-.14),m(XW+.5),ZU-.14,ZS+.14,24.6,25.45,bs0);blk(m(XW-.14),m(cx-30.3),ZU-.14,ZU+.5,24.6,25.45,bs0)}blk(XW,XE,ZS-.5,ZS+.14,24.6,25.45,bs0);blk(XW+.5,XE-.5,ZU+.5,ZS-.5,24.8,25.13,roofm);
  prism([[-1.35,0],[1.35,0],[1.35,1.15]],XE-XW-1.2,copper,cx,25.13,161.3,{ry:P/2});blk(XW+.8,XE-.8,158.4,159.95,25.13,25.6,duct);
  far(200,()=>{const A=[];for(let x=XW+1.2;x<XE-1;x+=1.15)A.push([x,25.63,159.18]);inst(new THREE.BoxGeometry(.5,.06,1.5),wroof,A)});
  // sidewalk vault gratings
  for(const[x0,x1]of[[-19.5,-17],[-4.5,-1.5],[33.6,37]])blk(x0,x1,163.6,164.9,ys+.005,ys+.03,duct)}

 
 // ---- side doors under cast-iron marquees (the east one faces John Jay), and the railed areaways along both flanks
 for(const[e,k]of[[X1,1],[X0,-1]]){const z=128.6,y=-1.45,X=q=>e+k*q;blk(X(0),X(.13),z-.75,z+.75,y,y+2.5,bzm);far(120,()=>{blk(X(.13),X(.15),z-.02,z+.02,y,y+2.5,dark);for(const q of[-.37,.37])blk(X(.13),X(.16),z+q-.24,z+q+.24,y+1,y+2.2,glass)});
  for(const q of[-1,1])blk(X(0),X(.2),z+q*.75,z+q*1.05,y-.9,y+2.8,bs0);blk(X(0),X(.24),z-1.05,z+1.05,y+2.5,y+2.95,bs0);blk(X(0),X(.4),z-1.15,z+1.15,y+2.95,y+3.1,bs0);
  blk(X(.02),X(1.5),z-1.4,z+1.4,y+3.25,y+3.43,iron);blk(X(.1),X(1.42),z-1.32,z+1.32,y+3.43,y+3.46,glass);
  far(120,()=>{const D=[];for(const q of[-1,1]){tube([[X(.03),y+2.45,z+q*1.2],[X(.45),y+2.6,z+q*1.2],[X(.9),y+3.05,z+q*1.2],[X(1.35),y+3.25,z+q*1.2]],.03,iron,5);bar([X(.02),y+4.4,z+q*1.2],[X(1.4),y+3.43,z+q*1.2],.012,iron,4)}
   for(let q=-1.3;q<=1.31;q+=.2)D.push([X(1.5),y+3.2,z+q]);for(let q=.2;q<1.5;q+=.2)D.push([X(q),y+3.2,z-1.4],[X(q),y+3.2,z+1.4]);inst(new THREE.ConeGeometry(.05,.14,4).rotateX(P),iron,D)});
  for(const q of[-1,1])rail(Math.min(X(.2),X(1.85)),z+q*1.2,Math.max(X(.2),X(1.85)),z+q*1.2,L,{h:1.7});
  for(const[z0,z1]of[[114.2,126.9],[130.3,155.4]]){const a=X(1.62);blk(X(.08),a,z0,z1,L+.005,L+.03,duct);blk(a-.14,a+.14,z0,z1,L,L+.22,gran);rail(a,z0,a,z1,L+.22,{h:.95})}}

 // ---- entrance: a carved limestone surround (rope and leaf mouldings, rosettes, egg moulding, consoles, a cornice of palmettes),
 // bronze doors under a scale-pattern grille, two wrought-iron lanterns on brackets, two stone benches
 {const z=ZC,d=ZC+.5,y=T;blk(cx-1.25,cx+1.25,d,d+.04,y,3.85,irn);for(const s of[-1,1])blk(cx+s*1.25,cx+s*1.3,z,d,y,3.85,bs);
  // bronze frame: pilasters, dentilled transom, and the pair of tall glazed doors with their fanlights
  for(const s of[-1,1]){blk(cx+s*1.25,cx+s*1.02,d-.16,d,y,y+3.12,bzm);blk(cx+s*1.2,cx+s*1.07,d-.18,d-.16,y+.3,y+2.95,bz2);blk(cx+s*1.02,cx+s*.94,d-.12,d,y,y+3.05,bzm);blk(cx+s*1.27,cx+s*1,d-.2,d,y+2.98,y+3.12,bzm)}
  blk(cx-1.02,cx+1.02,d-.12,d,y+2.94,y+3.06,bzm);blk(cx-1.25,cx+1.25,d-.18,d,y+3.12,y+3.34,bzm);blk(cx-1.25,cx+1.25,d-.28,d,y+3.44,y+3.54,bzm);blk(cx-1.25,cx+1.25,d-.2,d,y+3.34,y+3.44,irn);
  for(const s of[-1,1]){const x=cx+s*.475,L0=x-.455,R0=x+.455,w=m=>[L0+m,R0-m];blk(L0+.03,R0-.03,d-.06,d-.03,y+.1,y+2.98,rg);
   for(const[a,b]of[[L0,L0+.09],[R0-.09,R0]])blk(a,b,d-.1,d-.02,y,y+2.96,bzm);for(const[a,b]of[[0,.24],[2.12,2.24],[2.86,2.96]])blk(...w(0),d-.1,d-.02,y+a,y+b,bzm);
   far(90,()=>{for(const q of[.2,.71])blk(L0+q-.014,L0+q+.014,d-.09,d-.05,y+.24,y+2.9,bzm);for(const h of[1.05,1.25])blk(...w(.05),d-.09,d-.05,y+h-.018,y+h+.018,bzm);bar([L0+.06,y+1.15,d-.17],[R0-.06,y+1.15,d-.17],.016,gold,6);for(const q of[.07,.84])blk(L0+q-.015,L0+q+.015,d-.18,d-.1,y+1.05,y+1.25,gold);blk(x+s*.44,x+s*.48,d-.13,d-.1,y+2.1,y+2.2,gold)})}
  far(70,()=>{blk(cx+.32,cx+.6,d-.075,d-.062,y+1.4,y+1.75,crm);const D=[];for(let x=-1.2;x<1.22;x+=.085)D.push([cx+x,y+3.4,d-.23]);inst(new THREE.BoxGeometry(.045,.07,.06),bzm,D)});
  decal((g,W,H)=>{g.fillStyle='#59605f';g.fillRect(0,0,W,H);g.strokeStyle='#1d1a15';const u=W/20,v=H/6.3;g.lineWidth=11;for(let j=-1;j<8;j++)for(let i=-1;i<21;i++){const X=i*u+(j&1)*u/2,Y=H-j*v*.86;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+u*.02,Y-v*.7,X+u/2,Y-v*1.12);g.quadraticCurveTo(X+u*.98,Y-v*.7,X+u,Y);g.stroke()}
   g.lineWidth=15;for(let i=1;i<5;i++){g.beginPath();g.moveTo(W*i/5,0);g.lineTo(W*i/5,H);g.stroke()}g.lineWidth=26;g.strokeRect(6,6,W-12,H-12);g.textAlign='center';g.textBaseline='middle';g.font="600 100px Georgia,'Times New Roman',serif";try{g.letterSpacing='7px'}catch{}
   for(const[t,Y]of[['BUTLER',H*.38],['LIBRARY',H*.62]]){g.fillStyle='#120d05';g.fillText(t,W/2+7,Y+8);g.fillStyle='#e0b955';g.fillText(t,W/2,Y)}},1024,671,2.5,1.61,cx,y+4.345,d-.03,P,{opaque:true,far:170,rough:.6,emissive:true,glow:.16});
  // surround: three stepped fasciae, the rosette band, the egg moulding
  for(const s of[-1,1]){blk(cx+s*1.25,cx+s*1.38,z-.05,z+.12,y,3.98,bs);blk(cx+s*1.38,cx+s*1.47,z-.1,z+.1,y,4.07,bs);blk(cx+s*1.47,cx+s*1.85,z-.06,z+.1,y,4.46,bs);blk(cx+s*1.51,cx+s*1.81,z-.065,z-.05,y+.1,4.4,bsd);blk(cx+s*1.85,cx+s*1.9,z-.11,z+.1,y,4.5,bs)}
  blk(cx-1.38,cx+1.38,z-.05,z+.12,3.85,3.98,bs);blk(cx-1.47,cx+1.47,z-.1,z+.1,3.98,4.07,bs);blk(cx-1.85,cx+1.85,z-.06,z+.1,4.07,4.46,bs);blk(cx-1.81,cx+1.81,z-.065,z-.05,4.11,4.4,bsd);
  blk(cx-1.9,cx+1.9,z-.13,z+.1,4.46,4.52,bs);blk(cx-1.9,cx+1.9,z-.14,z+.1,4.52,4.66,bsd);blk(cx-2.2,cx+2.2,z-.42,z+.1,4.66,4.76,bs);blk(cx-2.26,cx+2.26,z-.46,z+.1,4.76,5.08,bsd);blk(cx-2.36,cx+2.36,z-.58,z+.1,5.08,5.15,bs);
  for(const s of[-1,1]){const x=cx+s*2.06;blk(x-.13,x+.13,z-.2,z+.1,4,4.66,bs);add(new THREE.CylinderGeometry(.17,.17,.3,14).rotateZ(P/2),bs,x,4.52,z-.24);add(new THREE.CylinderGeometry(.12,.12,.32,12).rotateZ(P/2),bs,x,4.02,z-.16);add(new THREE.ConeGeometry(.13,.3,7).rotateX(P),bs,x,3.78,z-.09)}
  far(100,()=>{const R=[],E=[],Rp=[];for(let i=-3;i<=3;i++)R.push([cx+i*.555,4.26,z-.09]);for(const s of[-1,1])for(let j=0;j<10;j++)R.push([cx+s*1.665,y+.27+j*.505,z-.09]);const f=new THREE.Shape();for(let i=0;i<=80;i++){const a=i/80*P*2,q=.108+.026*Math.abs(Math.sin(a*5));f[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}
   inst(new THREE.ExtrudeGeometry(f,{depth:.04,bevelEnabled:false}).translate(0,0,-.02),bs,R);inst(new THREE.TorusGeometry(.06,.014,4,12),bs,R.map(p=>[p[0],p[1],p[2]-.025]));inst(new THREE.SphereGeometry(.032,7,5),bs,R.map(p=>[p[0],p[1],p[2]-.03]));
   for(let x=-1.8;x<=1.81;x+=.12)E.push([cx+x,4.59,z-.15]);inst(new THREE.SphereGeometry(.05,7,6).scale(.85,1.2,.7),bs,E);
   for(const s of[-1,1])for(const q of[1.425,1.875])for(let v=y+.05;v<4.05;v+=.075)Rp.push([cx+s*q,v,z-(q<1.5?.1:.11)]);for(let x=-1.4;x<=1.41;x+=.075)Rp.push([cx+x,4.025,z-.1]);inst(new THREE.SphereGeometry(.026,5,4),bs,Rp);
   const A=[];for(let i=0;i<17;i++)A.push([cx-2.12+i*4.24/16,4.8,z-.47]);inst(palm(.36,.34,.06,7),bs,A)});
  // the lanterns: a six-sided iron cage with a white pane in each face, balustered gallery, crown of curved spikes
  const lantern=(x,y=-.8)=>{const zz=z-.62;blk(x-.15,x+.15,z-.07,z,y+1.95,y+2.8,irn);lathe([[.001,2.02],[.05,2.05],[.09,2.2],[.05,2.34],[.15,2.5],[.17,2.6],[.07,2.72],[.05,2.95],[.09,3.02],[.05,3.1],[.14,3.24],[.36,3.42],[.44,3.48],[.44,3.56],[.4,3.6],[.4,3.94],[.44,3.97],[.44,4.02],[.37,4.04],[.37,4.76],[.42,4.8],[.42,4.92],[.48,4.97],[.48,5.05],[.4,5.1],[.001,5.12]],irn,x,y,zz,6);
   tube([[x,y+2.1,z-.05],[x,y+2.05,z-.35],[x,y+2.25,zz]],.045,irn,6);tube([[x,y+2.75,z-.05],[x,y+2.5,z-.2],[x,y+2.5,zz+.05]],.035,irn,5);
   // panes: tall, round-headed, in the middle of each face
   {const g=new THREE.Shape();g.moveTo(-.125,0);g.lineTo(-.125,.5);g.absarc(0,.5,.125,P,0,true);g.lineTo(.125,0);for(let i=0;i<6;i++){const a=i*P/3+P/6;add(new THREE.ShapeGeometry(g,8),globe,x+Math.sin(a)*.332,y+4.07,zz+Math.cos(a)*.332,{ry:a})}}
   far(150,()=>{for(let i=0;i<6;i++){const a=i*P/3,c=Math.sin(a),n=Math.cos(a);cyl(.026,.026,1.36,irn,x+c*.4,y+3.56,zz+n*.4,6);tube([[x+c*.42,y+5.03,zz+n*.42],[x+c*.44,y+5.3,zz+n*.44],[x+c*.52,y+5.58,zz+n*.52],[x+c*.68,y+5.84,zz+n*.68]],.024,irn,5);const b=a+P/6;cyl(.008,.03,.62,irn,x+Math.sin(b)*.34,y+5.08,zz+Math.cos(b)*.34,5);add(palm(.3,.24,.04,5),irn,x+Math.sin(b)*.4,y+5.06,zz+Math.cos(b)*.4,{ry:b})}
    cyl(.004,.035,1.28,irn,x,y+5.1,zz,6);{const G=[];for(let i=0;i<6;i++){const a=i*P/3+P/6;for(let q=-2;q<3;q++)G.push([x+Math.sin(a)*.4+Math.cos(a)*q*.065,y+3.78,zz+Math.cos(a)*.4-Math.sin(a)*q*.065])}inst(new THREE.CylinderGeometry(.016,.016,.3,5),irn,G)}for(const q of[-1,1])for(const[h,e]of[[4.55,.25],[3.5,.35]]){bar([x+q*.38,y+h,zz],[x+q*1.1,y+h-.05,z],.012,irn,4);add(new THREE.SphereGeometry(.045,7,5),irn,x+q*1.1,y+h-.05,z-.02)}})};
  lantern(cx-3.95);lantern(cx+3.95);
  for(const s of[-1,1]){const a=cx+s*2.5,b=cx+s*5.3;blk(a,b,z-.66,z-.1,y+.38,y+.5,pk);for(const q of[.3,1.35,2.4])blk(a+s*q,a+s*(q+.18),z-.6,z-.18,y,y+.38,pk);solid(Math.min(a,b),Math.max(a,b),z-.7,z,y-.5,y+.5)}
  // vent grille in the wall and the no-smoking notice on its weighted post, right of the door
  far(110,()=>{blk(cx-3.0,cx-2.62,z-.02,z,y+1.06,y+1.28,irn);const x=cx-1.62,w=z-.75;cyl(.035,.2,.32,irn,x,y,w,14);cyl(.022,.022,1.35,irn,x,y+.3,w,8);blk(x-.17,x+.17,w-.045,w-.025,y+1.24,y+1.52,irn);
   decal((g,W,H)=>{g.fillStyle='#1f5fae';g.fillRect(0,0,W,H);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(48,62,30,0,7);g.moveTo(28,40);g.lineTo(68,84);g.stroke();g.fillRect(32,58,32,7);g.font='600 24px Georgia,serif';g.fillText('No Smoking within',90,52,218);g.fillText('20 feet of this building.',90,82,220);g.font='15px Georgia,serif';g.fillText('Thank you for your consideration.',90,112)},320,256,.34,.28,x,y+1.38,w-.055,P,{far:110})})}

 // ---- terrace: pedestals with bronze medallions either side of the steps, low parapet, hedges, the two lamps, planting by the pavilions
 {const W=(x0,x1,z0,z1,h=.5)=>{blk(x0-.03,x1+.03,z0-.03,z1+.03,L-.3,T+h,pk);blk(x0-.08,x1+.08,z0-.08,z1+.08,T+h,T+h+.12,pk);blk(x0-.08,x1+.08,z0-.08,z1+.08,L-.3,L+.22,pk);solid(x0,x1,z0,z1,T-1,T+h+.2)};
  for(const[a,b]of[[1,4.3],[14.5,17.8]]){blk(a-.04,b+.04,102.46,104.6,L-.3,T+.92,pk);blk(a-.1,b+.1,102.4,104.66,T+.92,T+1.12,pk);blk(a-.1,b+.1,102.4,104.66,L-.3,L+.3,pk);solid(a,b,102.5,104.6,L-1,T+1.2);lion((a+b)/2,T+.12,102.46)}
  W(-2,1,102.5,102.9);W(-2,-1.6,102.9,103.9);W(-14.7,-2,103.5,103.9);W(17.8,22.2,102.5,102.9);W(21.8,22.2,102.9,103.9);W(22.2,33.5,103.5,103.9);
  for(const[a,b]of[[-14.7,-14.3],[33.1,33.5]]){W(a,b,103.9,106.4);W(a,b,110.2,112.5)}
  lamps([[-.4,104.4],[20.4,104.4]]);
  // handrails down the steps, each ending in a ball
  far(150,()=>{for(const x of[4.75,14.05]){const a=[x,L+.95,102.5],b=[x,T+.95,104.9];bar(a,b,.024,irn,8);bar([a[0],a[1]-.4,a[2]],[b[0],b[1]-.4,b[2]],.016,irn,6);bar(a,[x,L+.95,102.15],.024,irn,8);bar(b,[x,T+.95,105.25],.024,irn,8);for(const p of[[x,L+.95,102.15],[x,T+.95,105.25]])add(new THREE.SphereGeometry(.05,10,8),bzm,...p);cyl(.024,.024,.95,irn,x,L,102.45,8);cyl(.024,.024,.95,irn,x,T,105,8);cyl(.024,.024,1.1,irn,x,-1.95,103.7,8)}});
  // the two library-return bins behind the pedestals
  for(const x of[3.1,15.7]){const y=T,z=105.35,w=1.1;blk(x-w/2,x+w/2,104.72,z+.42,y,y+1.0,crm);prism([[-.55,0],[.42,0],[.5,.06],[.5,.2],[.36,.3],[-.55,.3]],w+.04,crm,x,y+1,z,{ry:-P/2});blk(x-.34,x+.34,z+.44,z+.51,y+1.08,y+1.17,irn);solid(x-w/2,x+w/2,104.8,z+.5,y-.5,y+1.3);
   far(140,()=>decal((g,W,H)=>{g.fillStyle='#ddd6bd';g.fillRect(0,0,W,H);g.fillStyle='#15171a';g.fillRect(96,20,320,82);g.fillStyle='#f2efe4';g.textAlign='center';g.font='600 21px Georgia,serif';['Return Reserves, Recalls and Media','to the 3rd floor Circulation Desk.','Return materials inside if bin is locked.'].forEach((t,i)=>g.fillText(t,256,46+i*24,308));
    const c=[256,300];g.fillStyle='#15171a';g.beginPath();g.arc(...c,112,0,7);g.fill();g.font='700 46px Helvetica,Arial,sans-serif';for(const[t,sg,R]of[['LIBRARY',1,124],['RETURN',-1,158]])[...t].forEach((ch,i)=>{const a=(i-(t.length-1)/2)*.235;g.save();g.translate(c[0]+Math.sin(a)*R,c[1]-Math.cos(a)*R*sg);g.rotate(a*sg);g.fillText(ch,0,0);g.restore()});
    g.fillStyle='#ddd6bd';g.beginPath();g.arc(228,232,22,0,7);g.fill();g.save();g.fillRect(212,264,32,108);g.fillRect(212,344,82,28);g.translate(304,312);g.rotate(-.5);g.fillRect(-30,-34,56,62);g.restore()},512,512,.92,.92,x,y+.52,z+.44,0,{far:140}))}
  // beds against the pavilions: low hedge, clipped yews, rounded shrubs, hydrangeas
  const Y1=[],Y2=[],Sh=[],Hy=[],Bl=[];for(const s of[1,-1]){const m=x=>cx+s*(x-cx),h=(a,b,z0,z1,hh)=>hedge(Math.min(m(a),m(b)),z0,Math.max(m(a),m(b)),z1,hh,L);h(-29.6,-18.2,110.6,111.2,.6);
   Y1.push([m(-22.3),L+1.15,112.1,1]);Y2.push([m(-29),L+.95,112.2,2,.85,.85,.85]);for(const[x,z,k]of[[-27.4,112.4,.95],[-25.9,112.2,.8],[-20.5,112.3,.85],[-24.3,112.4,.7]])Sh.push([m(x),L+.4,z,x,k,k,k]);
   for(const x of[-18.9,-17.7,-16.5,-15.5]){Hy.push([m(x),L+.45,111.7,x,.85,.9,.85]);for(let i=0;i<11;i++){const a=i*2.4,q=.25+.045*i;Bl.push([m(x)+Math.cos(a)*q,L+.45+Math.sqrt(Math.max(.05,.62-q*q))*.95,111.7+Math.sin(a)*q])}}}
  inst(shrub(.85,1.45,1,.07),ever,Y1);inst(shrub(.8,1.35,2,.07),ever,Y2);inst(shrub(.8,.75,3),hedgeM,Sh);inst(shrub(.72,.85,5),hedgeM,Hy);far(80,()=>inst(new THREE.IcosahedronGeometry(.1,1),bloom,Bl))}
}
