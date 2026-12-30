// Butler Library (James Gamble Rogers, 1931-34). The north front with its fourteen Ionic columns, the brick-panelled end pavilions,
// the attic and the stack block with its copper-crested cornice and roof plant, the flanks and the 114th Street front,
// the entrance with its lanterns, and the terrace with its steps, pedestals, lamps and benches.
// Measured from the survey outline (walls, roof levels), the 2024 orthophoto (terrace, roof plant) and Commons photographs (the fronts).
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SL,terrain,groundAt,PLANTERS} from '../kit.js';
// axis, South Field, terrace, bay; survey walls (west, east, antae, pavilion face, centre face, 114th St, window wall, stack block north and south)
const cx=10.05,L=-2.3,T=-.8,S=3.62,X0=-30,X1=50.1,XA=cx-29.75,XB=cx+29.75,ZN=113.3,ZC=112.5,ZS=163.2,ZW=115,ZU=119.8,ZV=155.6,XW=-25.1,XE=45.2,
 // heights: base, stylobate, column top, entablature scale and top, attic, stack roof, stack cornice top
 yB=6,yS=6.6,yC=17.3,K=1.13,yE=yC+3*K,yA=24.2,yR=29.3,yP=30.5,P=Math.PI,I=.12,LIM=[.54,.5,.385],BRK=[.235,.1,.068];
const bs=stone(1,'#c1bba5',{k:.45,bump:.4,flood:.09}),bs0=stone(1,'#c1bba5',{k:.45,bump:.4}),bk=stone(0,'#84594a',{scale:.42,flood:.07}),crm=plain('#cdc6b4',.7,0,'bcream'),bz2=stone(3,'#5d6658',{k:.4,bump:.15,rough:.5,metal:.3}),bzm=stone(3,'#4a3b29',{k:.4,bump:.15,rough:.42,metal:.55}),
 rg=pmat('butlerglass',{params:{color:'#0c1116',roughness:.08},body:'gE=mix(vec3(1.,.64,.34),vec3(1.,.8,.56),vn(vWP.xy*.3))*uNight*1.15*(.8+.2*vn(vWP.xy*1.3));'}),
 roofm=stone(3,'#7d7a74',{k:.5,bump:.3,scale:.2}),mech=plain('#aeb1b0',.55,.35,'bmech'),wroof=plain('#d2d2cc',.85,0,'bwroof'),duct=plain('#232527',.8,.1,'bduct'),gold=plain('#c9a548',.35,.85,'bgold'),pav=plain('#aaa48f',.9,0,'bpav'),
 ever=stone(7,'#2f4a26',{scale:.9,k:.9,bump:1.2});

// the terrace either side of the flight and landing that ground.js already has (x -2..22.2), the bastions the pedestals stand on,
// the steps down to the brick walks at each end, and the steps of the two side doors
export const slabs=[{x0:-14.7,x1:-2,z0:103.5,z1:112.6,y0:T},{x0:22.2,x1:33.5,z0:103.5,z1:112.6,y0:T},{x0:-2,x1:4.3,z0:102.5,z1:106.6,y0:T},{x0:14.5,x1:22.2,z0:102.5,z1:106.6,y0:T},{x0:-2,x1:22.2,z0:112.3,z1:112.6,y0:T},
 {x0:-17.7,x1:-14.7,z0:106.4,z1:110.2,y0:L,y1:T,ax:'x',steps:10},{x0:33.5,x1:36.5,z0:106.4,z1:110.2,y0:T,y1:L,ax:'x',steps:10},{x0:50.2,x1:52,z0:127.4,z1:129.8,y0:-1.45,y1:L,ax:'x',steps:5},{x0:-31.9,x1:-30.1,z0:127.4,z1:129.8,y0:L,y1:-1.45,ax:'x',steps:5}];
// the 114th Street sidewalk is level along the wall (the raw heights dip into the basement areaway)
export const level=[[-32,159,52,165,-4.4,'max']];
export function paint(g,{R,Gs,Br,Gn,Cn}){
 R(Gs,-15,97,-1.6,103.5);R(Gs,19.5,97,33.5,103.5);                   // the lawns run up to the terrace wall
 R(Gn,-14.7,103.5,33.5,112.6);R(Gn,-2,102.5,22.2,103.6);              // terrace paving
 R(Gs,-14.3,103.95,-2.45,104.95);R(Gs,22.65,103.95,33.1,104.95);      // hedge strips behind the parapet
 R(Br,-30,106.3,-17.7,110.3);R(Br,36.5,106.3,50.1,110.3);R(Gn,-17.7,106.4,-14.7,110.2);R(Gn,33.5,106.4,36.5,110.2); // brick walks and the end steps
 R(Gs,-30,110.6,-15,113.3);R(Gs,33.8,110.6,50.1,113.3);               // beds against the pavilions
 for(const[a,b]of[[-31.8,-30],[50.1,51.9]]){R(Cn,a,113.5,b,126.9);R(Cn,a,130.3,b,156)}} // areaways along the flanks

export default function build(){
 const blk=(x0,x1,z0,z1,y0,y1,m,o)=>box(Math.abs(x1-x0),y1-y0,Math.abs(z1-z0),m,(x0+x1)/2,y0,(z0+z1)/2,o),bx=k=>cx+k*S,ys=groundAt(cx,164.4).h,B15=range(-7,7,15);
 // frieze and cornice round a rectangle (with the architrave too when arch is set): the same profile as the kit's entab
 const ent=(x0,x1,z0,z1,y,k,m,arch)=>{const b=(e,h,yy)=>box(x1-x0+2*e,h,z1-z0+2*e,m,(x0+x1)/2,yy,(z0+z1)/2);if(arch){b(0,.45*k,y);b(.07*k,.5*k,y+.45*k);b(.16*k,.14*k,y+.95*k)}
  b(.02,.9*k,y+1.09*k);b(.18*k,.16*k,y+1.99*k);b(.3*k,.28*k,y+2.14*k);b(.6*k,.12*k,y+2.4*k);b(.85*k,.34*k,y+2.5*k);b(1,.16*k,y+2.84*k);
  const D=[],e=.34*k,s=.42*k;for(let x=x0-e;x<=x1+e;x+=s)D.push([x,y+2.28*k,z0-e],[x,y+2.28*k,z1+e]);for(let z=z0-e;z<=z1+e;z+=s)D.push([x0-e,y+2.28*k,z],[x1+e,y+2.28*k,z]);far(220,()=>inst(new THREE.BoxGeometry(s*.55,.26*k,s*.55),m,D))};
 // a band round a rectangle: e proud of it, t deep, from a up to b
 const ring=(x0,x1,z0,z1,e,t,a,b,m)=>{blk(x0-e,x1+e,z0-e,z0+t,a,b,m);blk(x0-e,x1+e,z1-t,z1+e,a,b,m);blk(x0-e,x0+t,z0+t,z1-t,a,b,m);blk(x1-t,x1+e,z0+t,z1-t,a,b,m)};
 // a north-facing wall .5 thick with a row of openings [centre, width] between yb and yt
 const wallN=(x0,x1,z,y0,y1,yb,yt,W,m)=>{const a0=Math.min(x0,x1),b0=Math.max(x0,x1);blk(a0,b0,z,z+.5,y0,yb,m);blk(a0,b0,z,z+.5,yt,y1,m);let a=a0;for(const[c,w]of W.slice().sort((p,q)=>p[0]-q[0])){blk(a,c-w/2,z,z+.5,yb,yt,m);a=c+w/2}blk(a,b0,z,z+.5,yb,yt,m)};
 // glazing whose north face is at z: glass, bronze frame, nx by ny lights
 const glz=(x,z,w,y0,y1,nx=1,ny=2,fm=bzm,f=170)=>{blk(x-w/2,x+w/2,z,z+.06,y0,y1,glass);far(f,()=>{const h=y1-y0;for(const s of[-1,1])blk(x+s*w/2-s*.06,x+s*w/2,z-.07,z,y0,y1,fm);blk(x-w/2,x+w/2,z-.07,z,y0,y0+.07,fm);blk(x-w/2,x+w/2,z-.07,z,y1-.07,y1,fm);
  for(let i=1;i<nx;i++)blk(x-w/2+w*i/nx-.02,x-w/2+w*i/nx+.02,z-.05,z,y0,y1,fm);for(let j=1;j<ny;j++)blk(x-w/2,x+w/2,z-.05,z,y0+h*j/ny-.025,y0+h*j/ny+.025,fm)})};
 // a ground-floor window in a wallN at z: one-over-one sash, stone sill and architrave
 const rnd=x=>{const v=Math.sin(x*12.9898)*43758.5453;return v-Math.floor(v)};
 const gwin=(x,z)=>{glz(x,z+.3,1.55,1,3.8,1,2,bz2);const h=.5+1.3*rnd(x);blk(x-.7,x+.7,z+.27,z+.3,3.73-h,3.73,crm);far(200,()=>{blk(x-1,x+1,z-.12,z+.12,.82,1,bs);for(const s of[-1,1]){blk(x+s*.78,x+s*.98,z-.07,z+.1,1,4,bs);blk(x+s*.78,x+s*.84,z-.1,z+.1,1,3.86,bs)}blk(x-.98,x+.98,z-.07,z+.1,3.8,4,bs);blk(x-.84,x+.84,z-.1,z+.1,3.8,3.86,bs)})};

 // ---- solid masses; the windowed walls stand .12 proud of them
 blk(XA,XB,ZC+.5,ZU+.5,L-1,yB,bs0);blk(XA,XB,ZW+.5,ZU+.5,yB,yC,bs0);blk(X0+I,X1-I,ZN+.5,ZS-I,ys-1,yB,bs0);blk(XW+I,XE-I,ZU+.1,ZS-I,yB,24.8,bs0);blk(cx-30.3+I,cx+30.3-I,ZU+.5,ZV-I,yA-.5,yR-.1,bs0);
 for(const s of[1,-1]){const m=x=>cx+s*(x-cx);blk(m(X0+I),m(XA),ZN+.2,ZU+.4,yB,yC+1.2*K,bs0);blk(m(X0+I),m(XW),ZU,154,yB,yC+1.2*K,bs0);blk(m(X0+I),m(XW),154,ZS-I,yB,22.5,bs0)}
 addSolid([[X0,ZN],[XA,ZN],[XA,ZC],[XB,ZC],[XB,ZN],[X1,ZN],[X1,ZS],[X0,ZS]],L-8,35);

 // ---- north front, base storey: plinth, twelve windows, the wave band and the cornice the colonnade stands on
 {const G=[2,3,4,5,6,7];wallN(XA,cx-1.25,ZC,L-1,yB,1,3.8,G.map(k=>[bx(-k),1.55]),bs);wallN(cx+1.25,XB,ZC,L-1,yB,1,3.8,G.map(k=>[bx(k),1.55]),bs);blk(cx-1.25,cx+1.25,ZC,ZC+.5,3.8,yB,bs);
  for(const k of G)for(const s of[-1,1])gwin(bx(s*k),ZC);
  for(const s of[-1,1]){blk(cx+s*2.1,cx+s*29.83,ZC-.08,ZC+.1,L-1,.54,bs);blk(cx+s*2.1,cx+s*29.89,ZC-.14,ZC+.1,.54,.7,bs)}
  for(const[e,a,b]of[[.12,5.5,5.66],[.24,5.66,5.86],[.3,5.86,yB]])blk(XA-e,XB+e,ZC-e,ZC+.1,a,b,bs);
  blk(XA-.05,XB+.05,ZC-.1,ZW+.5,yB,yS,bs);
  far(110,()=>{const W=[];for(const s of[-1,1]){blk(cx+s*2.75,cx+s*29.75,ZC-.035,ZC,4.5,4.56,bs);blk(cx+s*2.75,cx+s*29.75,ZC-.035,ZC,4.9,4.96,bs);for(let x=3.1;x<29.5;x+=.46)W.push([cx+s*x,4.73,ZC-.01])}
   inst(new THREE.TorusGeometry(.115,.032,5,12,P*1.5).rotateZ(P*.25),bs,W)})}

 // ---- the colonnade: fourteen Ionic columns in antis before fifteen tall bronze windows
 {blk(XA+3.15,XB-3.15,ZW+.3,ZW+.5,yS,yC,rg);for(let k=-7;k<7;k++)blk(bx(k+.5)-.71,bx(k+.5)+.71,ZW,ZW+.5,yS,yC,bs);blk(XA+3.15,XB-3.15,ZW,ZW+.5,17,yC,bs);blk(XA+3.15,XB-3.15,ZW,ZW+.5,yS,9,bs);
  cols(B15.slice(1).map(k=>[bx(k-.5),ZC+.82]),.68,yC-yS,bs,yS,{plain:true});
  for(const s of[-1,1]){const a=cx+s*29.75,b=cx+s*26.6;blk(a,b,ZC+.1,ZW+.5,yS,yC,bs);blk(a,b-s*.09,ZC+.01,ZW+.5,yS,yS+.5,bs);blk(a,b-s*.06,ZC+.04,ZW+.5,yC-.46,yC,bs);blk(a,b-s*.04,ZC+.06,ZW+.5,yC-.8,yC-.7,bs)}
  // bronze window frames and their grid of small lights, with two heavier transoms
  far(190,()=>{const V=[],H=[],HH=[];for(const k of B15){const x=bx(k);for(const s of[-1,1])blk(x+s*1.1,x+s*1.02,ZW+.2,ZW+.3,9,17,bzm);blk(x-1.1,x+1.1,ZW+.2,ZW+.3,9,9.1,bzm);blk(x-1.1,x+1.1,ZW+.2,ZW+.3,16.9,17,bzm);
    for(let i=1;i<5;i++)V.push([x-1.1+2.2*i/5,13,ZW+.27]);for(let j=1;j<16;j++)(j%5?H:HH).push([x,9+8*j/16,ZW+.27])}
   inst(new THREE.BoxGeometry(.04,8,.06),bzm,V);inst(new THREE.BoxGeometry(2.2,.04,.06),bzm,H);inst(new THREE.BoxGeometry(2.2,.11,.1),bzm,HH)});
  // under each window: a small square light and a tablet with two names; the three centre bays carry carved seals instead
  for(const k of B15){const x=bx(k);if(Math.abs(k)<2){far(200,()=>{blk(x-.78,x+.78,ZW-.05,ZW,6.9,8.46,bs);add(new THREE.CylinderGeometry(.6,.6,.09,28).rotateX(P/2),bs,x,7.68,ZW-.08);add(new THREE.TorusGeometry(.5,.045,6,28),bs,x,7.68,ZW-.13);
     prism([[-.26,.3],[.26,.3],[.26,-.05],[0,-.34],[-.26,-.05]],.05,bs,x,7.68,ZW-.15);blk(x-.9,x+.9,ZW-.07,ZW,8.5,8.62,bs)});continue}
   blk(x-.5,x+.5,ZW-.02,ZW,6.78,7.82,glass);far(200,()=>{for(const s of[-1,1])blk(x+s*.5,x+s*.64,ZW-.07,ZW,6.72,7.96,bs);blk(x-.64,x+.64,ZW-.07,ZW,7.82,7.96,bs);blk(x-.64,x+.64,ZW-.07,ZW,6.66,6.78,bs);blk(x-.02,x+.02,ZW-.04,ZW,6.78,7.82,bzm);blk(x-1,x+1,ZW-.04,ZW,8.04,8.9,bs)})}
  const tab=(A,x)=>decal((g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.font="600 31px Georgia,'Times New Roman',serif";try{g.letterSpacing='3px'}catch{}A.forEach((p,i)=>p.forEach((t,j)=>{const X=W*(i+.5)/6,Y=H*(.29+.43*j);g.fillStyle='#fff8';g.fillText(t,X+1.5,Y+2,372);g.fillStyle='#1d160f';g.fillText(t,X,Y,372)}))},4096,158,6*S,.84,x,8.47,ZW-.06,P,{far:150});
  tab([['GEORGE WASHINGTON','BENJAMIN FRANKLIN'],['JOHN ADAMS','THOMAS JEFFERSON'],['ALEXANDER HAMILTON','JOHN JAY'],['JAMES MADISON','JOHN MARSHALL'],['JOHN QUINCY ADAMS','HENRY CLAY'],['DANIEL WEBSTER','ABRAHAM LINCOLN']],bx(4.5));
  tab([['JONATHAN EDWARDS','WASHINGTON IRVING'],['JAMES FENIMORE COOPER','WILLIAM CULLEN BRYANT'],['RALPH WALDO EMERSON','NATHANIEL HAWTHORNE'],['HENRY WADSWORTH LONGFELLOW','EDGAR ALLAN POE'],['HENRY DAVID THOREAU','HERMAN MELVILLE'],['WALT WHITMAN','MARK TWAIN']],bx(-4.5));
  // entablature and the eight names; a wreath over each anta
  ent(XA,XB,ZC+.2,ZU,yC,K,bs,1);lines(['HOMER · HERODOTUS · SOPHOCLES · PLATO · ARISTOTLE · DEMOSTHENES · CICERO · VERGIL'],46.5,1.02,cx,yC+1.54*K,ZC+.15,P,60);
  far(200,()=>{for(const s of[-1,1]){const x=cx+s*28.2,y=yC+1.54*K;add(new THREE.TorusGeometry(.31,.085,7,22),bs,x,y,ZC+.17);for(const q of[-1,1])blk(x+q*.42,x+q*.78,ZC+.14,ZC+.18,y-.05,y+.05,bs)}})}

 // ---- attic: fifteen windows, cornice, and a scrolled cartouche over each end
 {blk(cx-29.3,cx+29.3,ZC+.5,ZU+.2,yE,yA,bs);blk(cx-29.4,cx+29.4,ZC+.4,ZC+.6,yE,yE+.32,bs);blk(cx-28.8,cx+28.8,ZC+1.2,ZU,yA,yA+.03,roofm);
  for(const[e,a,b]of[[.1,yA-.8,yA-.62],[.26,yA-.62,yA-.36],[.46,yA-.36,yA-.14],[.58,yA-.14,yA]])blk(cx-29.3-e,cx+29.3+e,ZC+.5-e,ZU,a,b,bs);
  for(const k of B15){const x=bx(k);glz(x,ZC+.45,1.24,yE+.5,yE+2.5,2,2);if(rnd(x+3)>.3){const h=.4+1.1*rnd(x+7);blk(x-.56,x+.56,ZC+.43,ZC+.45,yE+2.44-h,yE+2.44,crm)}far(220,()=>{for(const s of[-1,1])blk(x+s*.62,x+s*.84,ZC+.4,ZC+.5,yE+.42,yE+2.72,bs);blk(x-.84,x+.84,ZC+.4,ZC+.5,yE+2.5,yE+2.72,bs);blk(x-.9,x+.9,ZC+.36,ZC+.5,yE+.34,yE+.5,bs)})}
  for(const s of[-1,1]){const x=cx+s*28.15;blk(cx+s*26.9,cx+s*29.4,ZC+.38,ZC+.6,yE,yA-.8,bs);blk(x-1.25,x+1.25,ZC+.2,ZC+1.2,yA,yA+.36,bs);blk(x-.72,x+.72,ZC+.42,ZC+.98,yA+.36,yA+1.3,bs);
   for(const q of[-1,1])add(new THREE.CylinderGeometry(.36,.36,.52,18).rotateX(P/2),bs,x+q*.84,yA+.74,ZC+.7);add(new THREE.SphereGeometry(.6,14,10),bs,x,yA+1.3,ZC+.7,{s:[1.05,.5,.42]});add(new THREE.CylinderGeometry(.3,.3,.1,18).rotateX(P/2),bs,x,yA+.85,ZC+.4)}
  // the shoulders of the main body, seen beyond the attic's ends
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx);blk(m(XW),m(cx-29.3),ZU,ZU+.3,yE,24.8,bs);const x=m(-22.4);glz(x,ZU-.03,1.1,22,23.7,2,2);far(220,()=>{for(const q of[-1,1])blk(x+q*.55,x+q*.73,ZU-.08,ZU,21.9,23.9,bs);blk(x-.73,x+.73,ZU-.08,ZU,23.7,23.9,bs);blk(x-.8,x+.8,ZU-.1,ZU,21.85,22,bs)})}}

 // ---- stack block: fifteen small windows to the north, a bracketed cornice with copper cresting, the flat roof and its plant
 {const a=cx-30.3,b=cx+30.3;wallN(a,b,ZU,yA-.3,29.6,27,28.2,B15.map(k=>[bx(k),1.2]),bs);for(const k of B15)glz(bx(k),ZU+.3,1.2,27,28.2,2,2);blk(a-.08,b+.08,ZU-.08,ZU,26.7,26.86,bs);
  const o={L:25.7,H:3.9,kind:4,fh:2,bay:3.6,color:LIM};fwall([a,ZV],[a,ZU],24.9,29.6,o);fwall([b,ZU],[b,ZV],24.9,29.6,o);fwall([b,ZV],[a,ZV],24.9,29.6,o);
  for(const[e,y0,y1]of[[.1,29.2,29.6],[.28,29.6,29.82],[.5,29.82,30.02],[.86,30.12,30.38],[.96,30.38,yP]])ring(a,b,ZU,ZV,e,1.2,y0,y1,bs);ring(a,b,ZU,ZV,1.02,.15,yP,yP+.07,copper);
  far(260,()=>{const M=[],A=[];for(let x=a-.5;x<=b+.5;x+=.78)M.push([x,30.07,ZU-.62],[x,30.07,ZV+.62]);for(let z=ZU;z<=ZV;z+=.78)M.push([a-.62,30.07,z],[b+.62,30.07,z]);inst(new THREE.BoxGeometry(.3,.12,.42),bs,M);
   for(let x=a-.9;x<=b+.9;x+=.62)A.push([x,yP+.07,ZU-.95,0],[x,yP+.07,ZV+.95,0]);for(let z=ZU-.6;z<=ZV+.6;z+=.62)A.push([a-.95,yP+.07,z,P/2],[b+.95,yP+.07,z,P/2]);
   const sh=new THREE.Shape();sh.moveTo(-.16,0);sh.lineTo(.16,0);sh.quadraticCurveTo(.22,.2,.07,.3);sh.quadraticCurveTo(.05,.4,0,.47);sh.quadraticCurveTo(-.05,.4,-.07,.3);sh.quadraticCurveTo(-.22,.2,-.16,0);inst(new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false,curveSegments:4}).translate(0,0,-.03),copper,A)});
  froof([[a+1.1,ZU+1.1],[b-1.1,ZU+1.1],[b-1.1,ZV-1.1],[a+1.1,ZV-1.1]],yR,{color:[.33,.32,.3]});
  // roof plant, placed from the orthophoto: stair and lift penthouse, fan rooms, air handlers, the dark duct loop, a skylight
  const U=(x0,x1,z0,z1,h,m=mech,t)=>{blk(x0,x1,z0,z1,yR,yR+h,m);if(t)blk(x0-.15,x1+.15,z0-.15,z1+.15,yR+h,yR+h+.14,t)};
  U(3,17.2,137.6,144.9,5,bs,wroof);U(17.2,22.1,137.6,141.8,3.2,bs,wroof);U(-2.1,2,137.4,141.4,2.6,bs,wroof);U(4.65,15.6,129.05,136.8,3.4,mech,alu);U(5.9,14.3,123.05,126.4,2.2,wroof);U(5.9,15.6,149.05,153.05,2.2,wroof);
  U(-16.8,-12.6,135.95,143.9,2.6,mech,alu);U(-17.4,-12.9,147.4,153.7,2.2,wroof);U(33.4,37.3,137.6,145.5,2.6,mech,alu);U(30.6,35.8,147.2,151.6,2.2,wroof);
  ring(-7,31.5,123.05,152.2,0,1.6,yR,yR+.6,duct);for(const[x0,x1,z0,z1]of[[-9.4,-8.8,121.5,153.5],[-9.4,34,121.5,122.1],[33.3,33.9,121.5,137],[-19,-9.4,145.1,145.7],[17.5,31,146.3,146.9],[20.1,20.7,142,153.5]])blk(x0,x1,z0,z1,yR+.01,yR+.05,pav);
  far(160,()=>{blk(9.5,10.6,137.52,137.6,yR,yR+2.1,duct);for(const q of[0,.42])cyl(.025,.025,5,mech,17.5+q,yR,144.98,6);for(let j=0;j<16;j++)blk(17.5,17.92,144.96,145,yR+.3+j*.3,yR+.33+j*.3,mech);rail(3,137.5,17.2,137.5,yR+5.14,{m:mech,open:1});rail(3,145,17.2,145,yR+5.14,{m:mech,open:1})});blk(15.6,36,132.2,132.9,yR+.25,yR+.85,wroof);blk(-12.6,-7,139.4,140.1,yR+.25,yR+.85,wroof);blk(33.9,36.6,124.4,131.5,yR,yR+.45,mech);blk(34.05,36.45,124.55,131.35,yR+.45,yR+.5,glass);
  far(200,()=>{for(const[x,z]of[[-14.7,131],[-4,121.6],[26,121.8],[38,149],[-2,153.2]])cyl(.35,.35,.7,mech,x,yR,z,12)})}

 // ---- pavilions and wings: limestone frame, brick panels, the great arched window, a twin window above, frieze and cornice
 for(const s of[1,-1]){const m=x=>cx+s*(x-cx),p0=m(X0),p1=m(-27.75),p2=m(-20.65),p3=m(XA),pc=m(-24.2),gx=m(-24.7);
  wallN(p0,p3,ZN,L-1,yB,1,3.8,[[gx,1.55]],bs);gwin(gx,ZN);blk(m(X0-.08),p3,ZN-.08,ZN+.1,L-1,.54,bs);blk(m(X0-.14),p3,ZN-.14,ZN+.1,.54,.7,bs);
  for(const[e,a,b]of[[.12,5.5,5.66],[.24,5.66,5.86],[.3,5.86,yB]])blk(m(X0-e),p3,ZN-e,ZN+.1,a,b,bs);
  blk(p0,p1,ZN,ZN+.3,yB,18.7,bs);blk(p2,p3,ZN,ZN+.3,yB,18.7,bs);blk(p1,p2,ZN+.1,ZN+.3,6.7,18.3,bk);blk(p1,p2,ZN,ZN+.3,yB,6.7,bs);blk(p1,p2,ZN-.03,ZN+.3,14.6,15.3,bs);blk(p1,p2,ZN,ZN+.3,18.25,18.7,bs);
  // arched window: jambs, arch ring and keystone, pedimented transom, sill, two roundels
  for(const q of[-1,1])blk(pc+q*1.35,pc+q*2,ZN-.02,ZN+.12,6.9,12.15,bs);
  {const r=new THREE.Shape();r.moveTo(2,0);r.absarc(0,0,2,0,P,false);r.lineTo(-1.35,0);r.absarc(0,0,1.35,P,0,true);r.lineTo(2,0);add(new THREE.ExtrudeGeometry(r,{depth:.14,bevelEnabled:false,curveSegments:22}),bs,pc,12.15,ZN-.02);
   const g=new THREE.Shape();g.moveTo(-1.35,0);g.lineTo(-1.35,1.85);g.absarc(0,1.85,1.35,P,0,true);g.lineTo(1.35,0);add(new THREE.ShapeGeometry(g,22),glass,pc,10.3,ZN+.06,{ry:P})}
  blk(pc-.2,pc+.2,ZN-.08,ZN+.12,13.35,14.35,bs);blk(pc-2.12,pc+2.12,ZN-.1,ZN+.12,6.7,6.9,bs);blk(pc-1.5,pc+1.5,ZN-.07,ZN+.12,9.5,9.74,bs);pedi(2.7,.52,.16,bs,pc,9.74,ZN+.02);glz(pc,ZN+.06,2.7,6.9,9.5,6,3,crm);for(const q of[-.68,.68])blk(pc+q-.09,pc+q+.09,ZN-.04,ZN+.08,6.9,9.5,bs);
  far(200,()=>{for(const q of[-1,1]){add(new THREE.CylinderGeometry(.3,.3,.07,20).rotateX(P/2),bs,pc+q*2.75,13.55,ZN+.07);add(new THREE.CylinderGeometry(.16,.16,.07,14).rotateX(P/2),bs,pc+q*2.75,13.55,ZN+.04);blk(pc+q*.45-.025,pc+q*.45+.025,ZN+.01,ZN+.06,10.3,12.15,crm)}
   blk(pc-1.35,pc+1.35,ZN+.01,ZN+.06,10.28,10.36,crm);blk(pc-1.35,pc+1.35,ZN+.01,ZN+.06,11.2,11.24,crm);blk(pc-1.35,pc+1.35,ZN+.01,ZN+.06,12.12,12.18,crm);add(new THREE.TorusGeometry(1.31,.04,4,24,P),crm,pc,12.15,ZN+.03);add(new THREE.TorusGeometry(.62,.03,4,16,P),crm,pc,12.15,ZN+.03);
   for(const a of[P/4,P/2,P*3/4])bar([pc+Math.cos(a)*.62,12.15+Math.sin(a)*.62,ZN+.03],[pc+Math.cos(a)*1.31,12.15+Math.sin(a)*1.31,ZN+.03],.025,crm,4)});
  // twin window in the upper panel
  for(const q of[-1.285,0,1.285])blk(pc+q-(q?.165:.12),pc+q+(q?.165:.12),ZN-.02,ZN+.12,15.5,18.05,bs);blk(pc-1.45,pc+1.45,ZN-.02,ZN+.12,17.7,18.05,bs);blk(pc-1.52,pc+1.52,ZN-.05,ZN+.12,15.5,15.75,bs);blk(pc-.28,pc+.28,ZN-.12,ZN+.12,14.5,15.3,bs);blk(pc-.2,pc+.2,ZN-.16,ZN+.12,14.7,15.1,bs);for(const q of[-.62,.62])glz(pc+q,ZN+.06,1,15.75,17.7,2,2);
  // frieze and cornice round the whole wing; roofs
  ent(Math.min(p0,p3),Math.max(p0,p3),ZN,154,yC,K,bs,0);ring(Math.min(p0,p3),Math.max(p0,p3),ZN,154,-.45,.85,yE,yE+.42,bs);blk(m(X0+.7),m(XA),ZN+.7,153.3,yE,yE+.03,roofm);
  blk(m(X0-.15),m(XW),153.85,ZS+.15,22.5,22.9,bs0);blk(m(X0+.4),m(XW),154.4,ZS-.4,22.9,22.93,roofm)}

 // ---- flanks: limestone base with a row of windows, three brick storeys with limestone quoins, and the side friezes with ten more names
 {const ob={L:-.83,H:6.83,kind:4,fh:4.67,bay:3.6,color:LIM},ow={L:yB,H:14.2,kind:1,fh:3.85,bay:3.6,base:.01,color:BRK},oc={L:yB,kind:1,fh:3.85,bay:3.6,base:.01,color:BRK},os={L:20.9,H:4.6,kind:4,fh:3,bay:3.6,color:LIM};
  fwall([X0,ZS],[X0,ZN],L-.5,yB,ob);fwall([X1,ZN],[X1,ZS],L-.5,yB,ob);fwall([X0,154],[X0,ZN],yB,18.6,ow);fwall([X1,ZN],[X1,154],yB,18.6,ow);fwall([X0,ZS],[X0,154],yB,22.5,oc);fwall([X1,154],[X1,ZS],yB,22.5,oc);
  fwall([XW,154],[XW,ZU],yE,24.8,os);fwall([XE,ZU],[XE,154],yE,24.8,os);
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx);for(const[e,a,b]of[[.12,5.5,5.66],[.24,5.66,5.86],[.3,5.86,yB]])blk(m(X0-e),m(X0+.1),ZN-e,ZS+e,a,b,bs0);blk(m(X0-.08),m(X0+.1),ZN-.08,ZS,L-1,.54,bs0);blk(m(X0-.14),m(X0+.1),ZN-.14,ZS,.54,.7,bs0);
   blk(m(X0-.06),m(X0+.2),ZN-.02,ZN+2.25,yB,18.7,bs0);blk(m(X0-.06),m(X0+.2),152.8,155.2,yB,18.7,bs0);blk(m(X0-.06),m(X0+.2),ZS-1.6,ZS+.04,yB,22.5,bs0)}
  lines(['HORACE · TACITUS · ST. AUGUSTINE · ST. THOMAS AQUINAS · DANTE'],31,1.02,X0-.05,yC+1.54*K,133.65,-P/2,60);lines(['CERVANTES · SHAKESPEARE · MILTON · VOLTAIRE · GOETHE'],28,1.02,X1+.05,yC+1.54*K,133.65,P/2,60)}

 // ---- 114th Street front: limestone to the level of the campus floor, brick above, a copper lean-to roof and a clerestory along the top
 {const o={L:ys,kind:1,fh:(yB-ys-.75)/3,bay:3.6,base:yB-ys,color:BRK};fwall([XE,ZS],[XW,ZS],ys-.6,25.1,o);fwall([X1,ZS],[XE,ZS],ys-.6,22.5,o);fwall([XW,ZS],[X0,ZS],ys-.6,22.5,o);
  blk(X0-.08,X1+.08,ZS,ZS+.08,ys-.6,ys+1.1,gran);blk(X0-.12,X1+.12,ZS,ZS+.12,ys+1.1,ys+1.28,gran);for(const[e,a,b]of[[.12,5.5,5.66],[.22,5.66,yB]])blk(X0-e,X1+e,ZS-.1,ZS+e,a,b,bs0);
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx);blk(m(XW-.14),m(XW+.5),ZU-.14,ZS+.14,24.6,25.45,bs0);blk(m(XW-.14),m(cx-30.3),ZU-.14,ZU+.5,24.6,25.45,bs0)}blk(XW,XE,ZS-.5,ZS+.14,24.6,25.45,bs0);blk(XW+.5,XE-.5,ZU+.5,ZS-.5,24.8,25.13,roofm);
  prism([[-1.35,0],[1.35,0],[1.35,1.15]],XE-XW-1.2,copper,cx,25.13,161.3,{ry:P/2});blk(XW+.8,XE-.8,158.4,159.95,25.13,25.6,duct);
  far(200,()=>{const A=[];for(let x=XW+1.2;x<XE-1;x+=1.15)A.push([x,25.63,159.18]);inst(new THREE.BoxGeometry(.5,.06,1.5),wroof,A)});
  // sidewalk vault gratings
  for(const[x0,x1]of[[-19.5,-17],[-4.5,-1.5],[33.6,37]])blk(x0,x1,163.6,164.9,ys+.005,ys+.03,duct)}

 far(60,()=>blk(cx+2.3,cx+2.6,ZC-.115,ZC-.07,T+.85,T+1.01,bzm));
 // ---- side doors under cast-iron marquees (the east one faces John Jay), and the railed areaways along both flanks
 for(const[e,k]of[[X1,1],[X0,-1]]){const z=128.6,y=-1.45,X=q=>e+k*q;blk(X(0),X(.13),z-.75,z+.75,y,y+2.5,bzm);far(120,()=>{blk(X(.13),X(.15),z-.02,z+.02,y,y+2.5,dark);for(const q of[-.37,.37])blk(X(.13),X(.16),z+q-.24,z+q+.24,y+1,y+2.2,glass)});
  for(const q of[-1,1])blk(X(0),X(.2),z+q*.75,z+q*1.05,y-.9,y+2.8,bs0);blk(X(0),X(.24),z-1.05,z+1.05,y+2.5,y+2.95,bs0);blk(X(0),X(.4),z-1.15,z+1.15,y+2.95,y+3.1,bs0);
  blk(X(.02),X(1.5),z-1.4,z+1.4,y+3.25,y+3.43,iron);blk(X(.1),X(1.42),z-1.32,z+1.32,y+3.43,y+3.46,glass);
  far(120,()=>{const D=[];for(const q of[-1,1]){tube([[X(.03),y+2.45,z+q*1.2],[X(.45),y+2.6,z+q*1.2],[X(.9),y+3.05,z+q*1.2],[X(1.35),y+3.25,z+q*1.2]],.03,iron,5);bar([X(.02),y+4.4,z+q*1.2],[X(1.4),y+3.43,z+q*1.2],.012,iron,4)}
   for(let q=-1.3;q<=1.31;q+=.2)D.push([X(1.5),y+3.2,z+q]);for(let q=.2;q<1.5;q+=.2)D.push([X(q),y+3.2,z-1.4],[X(q),y+3.2,z+1.4]);inst(new THREE.ConeGeometry(.05,.14,4).rotateX(P),iron,D)});
  for(const q of[-1,1])rail(Math.min(X(.2),X(1.85)),z+q*1.2,Math.max(X(.2),X(1.85)),z+q*1.2,L,{h:1.7});
  for(const[z0,z1]of[[114.2,126.9],[130.3,155.4]]){const a=X(1.62);blk(X(.08),a,z0,z1,L+.005,L+.03,duct);blk(a-.14,a+.14,z0,z1,L,L+.22,gran);rail(a,z0,a,z1,L+.22,{h:.95})}}

 // ---- entrance: carved limestone surround with rosettes and a bracketed cornice, bronze doors under a transom and grille, two wrought-iron lanterns, two stone benches
 {const z=ZC,d=ZC+.42;blk(cx-1.25,cx+1.25,d,d+.08,T,3.8,dark);
  for(const s of[-1,1]){const x=cx+s*.5;blk(cx+s*1.25,cx+s*1,d-.1,d,T,T+3.15,bzm);blk(x-.48,x+.48,d-.06,d,T+.04,T+2.23,bzm);blk(x-.36,x+.36,d-.08,d-.05,T+.28,T+2.05,glass);blk(x-.46,x+.46,d-.08,d-.05,T+2.38,T+3,glass);
   far(70,()=>{for(const q of[-.12,.12]){blk(x+q-.012,x+q+.012,d-.1,d-.08,T+.28,T+2.05,bzm);blk(x+q*1.3-.012,x+q*1.3+.012,d-.1,d-.08,T+2.38,T+3,bzm)}for(const h of[.96,1.12])blk(x-.42,x+.42,d-.14,d-.11,T+h,T+h+.035,gold);for(const q of[-.4,.4])blk(x+q-.02,x+q+.02,d-.14,d-.08,T+.94,T+1.17,gold)})}
  blk(cx-1.25,cx+1.25,d-.09,d,T+2.23,T+2.38,bzm);blk(cx-.035,cx+.035,d-.1,d,T,T+3.1,bzm);blk(cx-1.25,cx+1.25,d-.12,d,T+3,T+3.16,bzm);blk(cx-1.25,cx+1.25,d-.22,d,T+3.16,T+3.5,bzm);
  far(70,()=>{const D=[];for(let x=-1.18;x<1.2;x+=.11)D.push([cx+x,T+3.22,d-.24]);inst(new THREE.BoxGeometry(.06,.07,.05),bzm,D)});
  decal((g,W,H)=>{g.fillStyle='#39424a';g.fillRect(0,0,W,H);g.strokeStyle='#1b1610';g.lineWidth=9;const u=W/20,v=H/5.2;for(let j=0;j<7;j++)for(let i=-1;i<21;i++){const X=i*u+(j%2)*u/2,Y=H-j*v*.8;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+u*.05,Y-v*.75,X+u/2,Y-v*1.15);g.quadraticCurveTo(X+u*.95,Y-v*.75,X+u,Y);g.stroke()}
   g.lineWidth=12;for(let i=1;i<5;i++){g.beginPath();g.moveTo(W*i/5,0);g.lineTo(W*i/5,H);g.stroke()}g.strokeRect(4,4,W-8,H-8);g.textAlign='center';g.textBaseline='middle';g.font="600 100px Georgia,'Times New Roman',serif";try{g.letterSpacing='7px'}catch{}
   for(const[t,Y]of[['BUTLER',H*.34],['LIBRARY',H*.68]]){g.fillStyle='#231a0c';g.fillText(t,W/2+4,Y+4);g.fillStyle='#d9b658';g.fillText(t,W/2,Y)}},1024,450,2.5,1.1,cx,T+4.05,d-.01,P,{opaque:true,far:170,rough:.6,emissive:true,glow:.16});
  for(const s of[-1,1]){blk(cx+s*1.25,cx+s*1.5,z-.14,z+.1,T,4.05,bs);blk(cx+s*1.5,cx+s*1.98,z-.08,z+.1,T,4.5,bs);blk(cx+s*1.98,cx+s*2.07,z-.13,z+.1,T,4.58,bs);blk(cx+s*2.07,cx+s*2.44,z-.3,z+.1,3.98,4.75,bs);
   add(new THREE.CylinderGeometry(.2,.2,.37,14).rotateZ(P/2),bs,cx+s*2.255,4.0,z-.24);add(new THREE.CylinderGeometry(.13,.13,.37,12).rotateZ(P/2),bs,cx+s*2.255,4.62,z-.33)}
  blk(cx-1.5,cx+1.5,z-.14,z+.1,3.8,4.05,bs);blk(cx-1.98,cx+1.98,z-.08,z+.1,4.05,4.5,bs);blk(cx-2.07,cx+2.07,z-.13,z+.1,4.5,4.58,bs);blk(cx-2.46,cx+2.46,z-.36,z+.1,4.75,4.92,bs);blk(cx-2.56,cx+2.56,z-.5,z+.1,4.92,5.12,bs);blk(cx-2.62,cx+2.62,z-.55,z+.1,5.12,5.2,bs);
  far(90,()=>{const R=[];for(let i=-3;i<=3;i++)R.push([cx+i*.58,4.275,z-.1]);for(const s of[-1,1])for(let j=0;j<8;j++)R.push([cx+s*1.74,T+.42+j*.56,z-.1]);inst(new THREE.CylinderGeometry(.13,.16,.06,12).rotateX(P/2),bs,R);inst(new THREE.SphereGeometry(.06,8,6),bs,R.map(p=>[p[0],p[1],p[2]-.03]));
   const A=[];for(let x=-2.4;x<=2.41;x+=.3)A.push([cx+x,5.02,z-.52]);inst(new THREE.ConeGeometry(.09,.16,4),bs,A)});
  const lantern=x=>{const zz=z-.62,y=T;blk(x-.16,x+.16,z-.06,z,y+1.9,y+2.8,iron);tube([[x,y+2,z-.03],[x,y+2.02,z-.36],[x,y+2.3,zz-.04],[x,y+2.8,zz]],.036,iron,6);tube([[x,y+2.72,z-.03],[x,y+2.55,z-.26],[x,y+2.5,z-.46]],.022,iron,5);
   lathe([[.001,2.7],[.05,2.75],[.09,2.95],[.05,3.1],[.17,3.26],[.4,3.42],[.47,3.5],[.47,3.56],[.001,3.56]],iron,x,y,zz,6);cyl(.37,.37,1.32,globe,x,y+3.56,zz,6);
   lathe([[.001,4.86],[.47,4.86],[.52,4.92],[.52,5],[.3,5.12],[.12,5.22],[.001,5.24]],iron,x,y,zz,6);cyl(.012,.045,1.15,iron,x,y+5.2,zz,5);
   far(140,()=>{for(let i=0;i<6;i++){const a=i*P/3+P/6,c=Math.cos(a),sn=Math.sin(a);cyl(.03,.03,1.34,iron,x+c*.44,y+3.54,zz+sn*.44,5);tube([[x+c*.46,y+4.95,zz+sn*.46],[x+c*.64,y+5.28,zz+sn*.64],[x+c*.57,y+5.7,zz+sn*.57],[x+c*.68,y+6.08,zz+sn*.68]],.022,iron,5)}
    cyl(.455,.455,.06,iron,x,y+3.86,zz,6);cyl(.455,.455,.05,iron,x,y+4.6,zz,6);for(const q of[-1,1])bar([x+q*.42,y+4.25,zz],[x+q*1.15,y+4.25,z],.012,iron,4)})};
  lantern(cx-3.8);lantern(cx+3.8);
  for(const s of[-1,1]){const a=cx+s*2.55,b=cx+s*5.35;blk(a,b,z-.66,z-.12,T+.38,T+.5,gran);for(const q of[.35,2.45])blk(a+s*q,a+s*(q+.28),z-.6,z-.18,T,T+.38,gran);solid(Math.min(a,b),Math.max(a,b),z-.7,z,T-.5,T+.5)}}

 // ---- terrace: pedestals with bronze medallions either side of the steps, low parapet, hedges, the two lamps, planting by the pavilions
 {const W=(x0,x1,z0,z1,h=.45)=>{blk(x0-.04,x1+.04,z0-.04,z1+.04,L-.3,T+h,bs);blk(x0-.09,x1+.09,z0-.09,z1+.09,T+h,T+h+.09,bs);solid(x0,x1,z0,z1,T-1,T+h+.2)};
  for(const[a,b]of[[1,4.3],[14.5,17.8]]){blk(a-.04,b+.04,102.46,104.6,L-.3,T+.95,bs);blk(a-.12,b+.12,102.38,104.68,T+.95,T+1.17,bs);blk(a-.1,b+.1,102.4,104.66,L-.3,L+.3,bs);solid(a,b,102.5,104.6,L-1,T+1.2);
   far(200,()=>{const x=(a+b)/2;add(new THREE.CylinderGeometry(.5,.5,.06,30).rotateX(P/2),copper,x,T-.15,102.43);add(new THREE.TorusGeometry(.5,.045,6,30),copper,x,T-.15,102.4);add(new THREE.CylinderGeometry(.3,.3,.05,24).rotateX(P/2),copper,x,T-.15,102.39)})}
  W(3.75,4.3,104.6,106.9);W(14.5,15.05,104.6,106.9);W(-2,1,102.5,102.9);W(-2,-1.6,102.9,103.9);W(-14.7,-2,103.5,103.9);W(17.8,22.2,102.5,102.9);W(21.8,22.2,102.9,103.9);W(22.2,33.5,103.5,103.9);
  for(const[a,b]of[[-14.7,-14.3],[33.1,33.5]]){W(a,b,103.9,106.4);W(a,b,110.2,112.5)}
  hedge(-14.2,104,-2.5,104.9,.75,T);hedge(22.7,104,33.05,104.9,.75,T);lamps([[2.65,105.6],[16.15,105.6]]);
  for(const s of[1,-1]){const m=x=>cx+s*(x-cx),h=(a,b,z0,z1,hh)=>hedge(Math.min(m(a),m(b)),z0,Math.max(m(a),m(b)),z1,hh,L);h(-29.6,-18.2,110.6,111.2,.6);
   for(const[x,z,r,hh]of[[-22.6,112,.95,3.4],[-28.6,112.1,.8,2.7]]){add(new THREE.ConeGeometry(r,hh,10),ever,m(x),L+hh/2+.15,z);cyl(.07,.07,.3,dark,m(x),L,z,6)}
   for(const[x,z,r]of[[-26.3,112.3,.75],[-20.6,112.2,.7],[-17,112,.8],[-15.8,111.6,.6]])add(new THREE.SphereGeometry(r,10,8),hedgeM,m(x),L+r*.55,z,{s:[1.2,.75,1]})}}
}
