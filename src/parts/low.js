// Low Memorial Library (McKim, Mead & White, 1897): the building itself. Its plaza, steps and fountains are in low-plaza.js.
// Plan and heights follow the city survey (cornice line, arm roofs 25.5, drum 35.1, dome 45.7); the orders, windows and
// inscriptions follow photographs. The granite base is 12 ft high, so the portico floor is at y = 8.
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,lines,decal,put,far,gran,smooth,step,dkb,copper,bronze,iron,dark,globe,hedgeM,stone,plain,pmat,addSolid,groundAt} from '../kit.js';
export const CX=10,CZ=-97.4,B=8,CT=18.7,ET=21.8,AT=24.6,RT=25.45,T0=4.3;
// ---- outlines. ring(d): the cross-shaped plan with its four chamfered corners, d metres inside the surveyed cornice line (clockwise from the NW corner of the north arm)
export const ring=(d,zs)=>{const a=17.3-d,b=17.15-d,k=38.5-d*1.4142,rx=29.85-d,rn=30.1-d,rs=zs??30.7-d;return[[-a,-rn],[a,-rn],[a,-(k-a)],[k-b,-b],[rx,-b],[rx,b],[k-b,b],[a,k-a],[a,rs],[-a,rs],[-a,k-a],[-(k-b),b],[-rx,b],[-rx,-b],[-(k-b),-b],[-a,-(k-a)]].map(p=>[CX+p[0],CZ+p[1]])};
// oct(d): the drum, a square with cut corners
const oct=d=>{const h=17.35-d,c=7.2-.586*d,q=h-c;return[[-q,-h],[q,-h],[h,-q],[h,q],[q,h],[-q,h],[-h,q],[-h,-q]].map(p=>[CX+p[0],CZ+p[1]])};
const edges=pts=>pts.map((a,i)=>{const b=pts[(i+1)%pts.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;return{a,b,len,nx,nz,ry:Math.atan2(nx,nz),mx:(a[0]+b[0])/2,mz:(a[1]+b[1])/2}});
// a level slice of any outline between y0 and y1
const ext=(pts,y0,y1,m,o)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-p[1]))),{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);return add(g,m,0,y0,0,o)};
// copies of one geometry spaced along every edge of an outline, turned to face outward
const along=(pts,sp,y,g,m,skip=[])=>{const L=[];edges(pts).forEach((e,i)=>{if(skip.includes(i))return;const n=Math.max(1,Math.round(e.len/sp));for(let k=0;k<n;k++){const t=(k+.5)/n;L.push([e.a[0]+(e.b[0]-e.a[0])*t,y,e.a[1]+(e.b[1]-e.a[1])*t,e.ry])}});return inst(g,m,L)};
// ---- materials: Indiana limestone in coursed ashlar, Milford granite base, weathered stone dome
const ashlar=(key,tint,ch,cw,flood)=>pmat('low'+key,{params:{color:new THREE.Color(tint)},body:`
 vec3 a=abs(Nw);vec2 uv;vec3 T,B;float hh=1.;if(a.y>a.x&&a.y>a.z){uv=vWP.xz;T=vec3(1,0,0);B=vec3(0,0,1);hh=0.;}else if(a.x>a.z){uv=vec2(vWP.z,vWP.y);T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vec2(vWP.x,vWP.y);T=vec3(1,0,0);B=vec3(0,1,0);}
 float cy=uv.y/${ch.toFixed(3)},rw=floor(cy),fy=fract(cy),cxx=uv.x/${cw.toFixed(3)}+mod(rw,2.)*.5,fx=fract(cxx);
 float jn=max(1.-smoothstep(0.,.035,min(fy,1.-fy)),1.-smoothstep(0.,.014,min(fx,1.-fx)))*hh;float tone=.95+.1*vn(vec2(floor(cxx),rw)*7.3);
 uv*=.35;gAlb*=alb(1,uv,.5)*mix(1.,tone,hh);vec4 n=nrm(1,uv,.4);gN=normalize(Nw*n.z+T*n.x+B*n.y);gR=mix(.6,1.,n.w)*.9;
 float st=vn(vec2(vWP.x*.7+vWP.z*.7,vWP.y*.12))*.6+vn(vWP.xz*.3+vWP.y*.2)*.4;gAlb*=(.84+.26*st)*(1.-.2*jn);`,emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*${flood.toFixed(3)};`});
export const wall=ashlar('wall','#b6a88d',.62,1.55,.13),base=ashlar('base','#b1ada4',.92,2.3,.1),trim=stone(3,'#bcae93',{k:.5,bump:.2,flood:.14}),colM=stone(3,'#c2b59c',{k:.45,bump:.2,flood:.16}),roofM=stone(3,'#a5a297',{k:.5,bump:.3}),ringM=stone(5,'#a39c8a',{scale:.3,k:.5,bump:.4}),
 brass=plain('#6d5a36',.38,.75,'lowbrass'),yew=stone(7,'#33411f',{scale:.8,k:.9,bump:1.3}),bz=stone(3,'#3a3128',{k:.4,bump:.15,rough:.4,metal:.6}),
 domeM=pmat('lowdome',{params:{color:new THREE.Color('#a39a86')},body:`
 vec2 q=vWP.xz-vec2(${CX.toFixed(2)},${CZ.toFixed(2)});float r=length(q),ph=atan(r,vWP.y-30.36)*15.34/.6,rw=floor(ph),fy=fract(ph);float nn=max(8.,floor(6.283*15.34*sin((rw+.5)*.6/15.34)/.8));float cxx=atan(q.y,q.x)/6.283*nn+mod(rw,2.)*.5,fx=fract(cxx);
 float jn=max(1.-smoothstep(0.,.07,min(fy,1.-fy)),1.-smoothstep(0.,.05,min(fx,1.-fx)));gAlb*=alb(5,vWP.xz*.3,.5)*(.9+.2*vn(vec2(floor(cxx),rw)*3.1))*(1.-.28*jn)*(.78+.34*vn(q*.22));gR=.88;`});
// window glass that picks up a little sky by day and glows at night; carved lettering cut out of its plane so no ghost rectangle shows
export const gl=pmat('lowglass',{params:{color:'#243240',roughness:.06,metalness:.25},body:'gAlb*=.75+.5*vn(vWP.xy*.35+vWP.z*.2);gE=mix(vec3(1.,.62,.3),vec3(1.,.8,.55),vn(vWP.xy*.4))*uNight*.6*(.45+.7*vn(floor(vWP.xz*.5)+floor(vWP.y*.35)));'});
export const carve=(...a)=>{const e=lines(...a,{color:'#3c342a',shade:'#fff0'});e.material.transparent=false;e.material.alphaTest=.45;e.material.opacity=1;return e};
export default function build(){
 const W=.75,E=edges(ring(W)),glass=gl;
 // ---- body: granite base, limestone walls, the main entablature carried right round, attic storey, crown cornice with its cresting
 ext(ring(W-.42),T0-1,T0+.55,base);ext(ring(W-.3),T0+.55,B-.5,base);ext(ring(W-.38),B-.5,B-.32,trim);ext(ring(W-.22),B-.32,B,base);
 ext(ring(W,24.8),B,CT,wall);for(const s of[-1,1])box(1.5,CT-B,5.95,wall,CX+s*15.8,B,-70.42);   // the south arm stops at the back wall of the portico; its side walls end in antae
 ext(ring(W-.03),CT,19.14,trim);ext(ring(W-.09),19.14,19.56,trim);ext(ring(W-.2),19.56,19.7,trim);ext(ring(W-.03),19.7,20.62,wall);ext(ring(W-.14),20.62,20.76,trim);ext(ring(W-.2),20.76,21.02,trim);
 ext(ring(W-.62),21.02,21.3,trim);ext(ring(W-.86),21.3,21.62,trim);ext(ring(W-.96),21.62,ET,trim);
 ext(ring(W-.1),ET,22.12,trim);ext(ring(W+.08),22.12,AT,wall);ext(ring(W-.06),AT,24.8,trim);ext(ring(W-.34),24.8,25.1,trim);ext(ring(W-.6),25.1,RT,trim);ext(ring(W+.25),25,RT+.02,roofM);
 far(260,()=>along(ring(W-.3),.36,20.89,new THREE.BoxGeometry(.19,.24,.24),trim));
 // anthemion cresting: a palmette every 85 cm
 const pal=(()=>{const s=new THREE.Shape();s.moveTo(-.3,0);s.lineTo(-.3,.1);s.quadraticCurveTo(-.36,.34,-.14,.3);s.quadraticCurveTo(-.2,.56,0,.66);s.quadraticCurveTo(.2,.56,.14,.3);s.quadraticCurveTo(.36,.34,.3,.1);s.lineTo(.3,0);const g=new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false,curveSegments:5});g.translate(0,0,-.07);return g})();
 far(420,()=>along(ring(W-.5),.85,RT,pal,trim,[8]));
 addSolid(ring(W-.3,24.8),T0-2,26);for(const s of[-1,1])solid(CX+s*15.8-.75,CX+s*15.8+.75,-73.4,-67.4,T0-2,26);
 // ---- windows. Each face is laid out in its own frame: x along the wall, z outward.
 const frame=(e)=>{const p=M4(e.mx,e.mz,e.ry),ry=e.ry,b=(w,h,d,m,x,y,z)=>box(w,h,d,m,...p(x,y,z),{ry});
  // glass w by h with its sill at y in a moulded stone architrave; k: 1 cornice hood on consoles, 2 pediment as well
  const win=(x,y,w,h,k=0,z=0)=>{b(w,h,.08,glass,x,y,z+.06);for(const s of[-1,1])b(.3,h+.3,.2,trim,x+s*(w/2+.15),y,z+.1);b(w+.6,.3,.2,trim,x,y+h,z+.1);b(w+.84,.2,.32,trim,x,y-.2,z+.16);
   if(k){b(w+.5,.26,.16,trim,x,y+h+.3,.08);b(w+1.2,.2,.46,trim,x,y+h+.56,.23);for(const s of[-1,1])b(.2,.5,.3,trim,x+s*(w/2+.42),y+h+.06,.15)}
   if(k>1)prism([[-w/2-.6,0],[w/2+.6,0],[0,.5]],.4,trim,...p(x,y+h+.76,.2),{ry});
   far(140,()=>{b(.06,h,.06,bz,x,y,z+.11);for(let q=1;q<Math.round(h/1.1);q++)b(w,.06,.06,bz,x,y+h*q/Math.round(h/1.1),z+.11)})};
  // giant pilaster answering the columns of the portico
  const pil=x=>{b(1.6,.5,.5,trim,x,B,.25);b(1.3,CT-B-1.3,.36,trim,x,B+.5,.18);b(1.4,.22,.44,trim,x,CT-.8,.22);b(1.52,.34,.5,trim,x,CT-.58,.25);b(1.64,.24,.56,trim,x,CT-.24,.28);far(200,()=>{for(const s of[-1,1])add(new THREE.CylinderGeometry(.17,.17,.3,12).rotateX(Math.PI/2),trim,...p(x+s*.62,CT-.42,.42),{ry})})};
  return{p,ry,b,win,pil}};
 const bay=(f,x,k=2,w=1.25)=>{f.win(x,8.95,w,3.3,k);f.win(x,14.8,w,2.4);f.win(x,22.45,w,1.55);f.win(x,5.45,w,1.35,0,.3)};
 E.forEach((e,i)=>{if(i===8)return;const f=frame(e);
  if(i%4===0){for(const x of[-12.4,-6.2,0,6.2,12.4])bay(f,x);for(const x of[-15.75,-9.3,-3.1,3.1,9.3,15.75])f.pil(x)}   // the three long fronts: five bays between pilasters
  else if(i%2===0)bay(f,0,1,1.1);                                                                                  // the chamfers
  else{const door=i===5||i===11;f.win(0,8.95,1.25,3.3,2);f.win(0,14.8,1.25,2.4);f.win(0,22.45,1.25,1.55);for(const s of[-1,1])f.pil(s*(e.len/2-.68));
   if(!door)f.win(0,5.45,1.25,1.35,0,.3);else{   // ground-level doors in the south faces of the east and west arms
    f.b(1.7,2.7,.1,bz,0,T0,.34);for(const s of[-1,1]){f.b(.34,3,.24,trim,s*1.02,T0,.42);f.b(.62,1.5,.05,glass,s*.4,T0+.95,.4)}f.b(2.4,.34,.3,trim,0,T0+2.7,.45);f.b(3,.2,.6,trim,0,T0+3.04,.6);prism([[-1.5,0],[1.5,0],[0,.55]],.5,trim,...f.p(0,T0+3.24,.55),{ry:f.ry});f.b(.05,2.7,.04,bz,0,T0,.41);
    far(90,()=>{for(const s of[-1,1])f.b(.04,.5,.06,brass,s*.12,T0+1,.44)})}}
  // the storey band under the upper windows
  f.b(e.len-.1,.4,.1,trim,0,13.5,.05)});
 // ---- the portico: ten fluted Ionic columns 35 ft high between antae, bronze doors, two tiers of windows behind
 {const zb=-72.6,zc=-68.05,X=range(CX-13.4,CX+13.4,10),bx=(w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z);
  box(33.8,B-T0+1,1.5,base,CX,T0-1,-67.25);box(34,.22,6.4,step,CX,B-.2,-69.55);   // stylobate
  cols(X.map(x=>[x,zc]),.66,CT-B,colM,B);
  for(const s of[-1,1]){const x=CX+s*15.8;box(1.74,.5,1.74,trim,x,B,-68.2);box(1.6,.3,1.6,trim,x,CT-.86,-68.2);box(1.72,.34,1.72,trim,x,CT-.58,-68.2);box(1.84,.24,1.84,trim,x,CT-.24,-68.2)}
  // back wall: pilaster strips behind the columns, a storey band, three bays of windows each side of the door
  const f=frame({mx:CX,mz:zb,ry:0});for(const x of X){f.b(1.2,CT-B,.14,wall,x-CX,B,.07);f.b(1.36,.4,.2,trim,x-CX,B,.1);f.b(1.36,.5,.2,trim,x-CX,CT-.5,.1)}f.b(30,.5,.1,trim,0,13.5,.05);
  for(const i of[0,1,2,6,7,8]){const x=(X[i]+X[i+1])/2-CX;f.win(x,8.95,1.25,3.3);f.win(x,14.8,1.25,2.4)}
  // the entrance: tall bronze doors in a stone surround, frieze with rosettes, cornice on consoles, bronze-grilled overdoor
  {const z=zb;for(const s of[-1,1]){bx(.46,6.3,.36,trim,CX+s*1.33,B,z+.18);bx(.3,1,.4,trim,CX+s*1.75,14.3,z+.2)}bx(3.12,.7,.36,trim,CX,14.3,z+.18);bx(3.3,.16,.5,trim,CX,15,z+.25);bx(4.1,.26,.76,trim,CX,15.3,z+.38);bx(3.9,.14,.6,trim,CX,15.16,z+.3);
   far(200,()=>{inst(new THREE.BoxGeometry(.11,.14,.12),trim,range(-1.7,1.7,14).map(v=>[CX+v,15.09,z+.56]));for(const v of[-1,0,1])add(new THREE.CylinderGeometry(.14,.14,.06,12).rotateX(Math.PI/2),trim,CX+v*.95,14.65,z+.38)});
   bx(2.2,6.3,.1,bz,CX,B,z+.06);bx(2.2,2.3,.1,dark,CX,15.56,z+.05);                                   // door field and the overdoor opening
   far(160,()=>{for(const s of[-1,1]){bx(.9,2.5,.05,glass,CX+s*.52,B+.12,z+.13);bx(.08,2.7,.07,bz,CX+s*1.04,B,z+.15);bx(.62,1.5,.04,glass,CX+s*.52,B+3.6,z+.13);bx(.03,.9,.05,brass,CX+s*.16,B+.8,z+.19)}bx(.1,2.7,.07,bz,CX,B,z+.15);bx(2.2,.12,.08,bz,CX,B+2.66,z+.15);bx(2.2,.5,.07,bz,CX,B+2.78,z+.13);bx(2.2,.14,.08,bz,CX,B+5.3,z+.15);bx(2.2,.1,.07,bz,CX,B,z+.15);
    for(let i=0;i<9;i++)bx(.035,2.3,.04,bz,CX-.96+i*.24,15.56,z+.12);for(let i=1;i<6;i++)bx(2.2,.035,.04,bz,CX,15.56+i*.38,z+.12);
    // scrolled bronze cresting over the cornice
    for(const s of[-1,1]){add(new THREE.TorusGeometry(.2,.045,6,16),bz,CX+s*.55,15.86,z+.62);add(new THREE.TorusGeometry(.13,.04,6,14),bz,CX+s*1.02,15.78,z+.62)}cyl(.05,.09,.5,bz,CX,15.56,z+.62,8);sphere(.09,bz,CX,16.12,z+.62)});
   // bracket lanterns either side of the door, and the bronze tablet on the pier
   for(const s of[-1,1]){const x=(X[s<0?3:5]+X[s<0?4:6])/2;far(260,()=>{bx(.1,.1,.42,bz,x,B+3.3,z+.3);cyl(.03,.03,.4,bz,x,B+3.3,z+.48,6);sphere(.2,globe,x,B+3.86,z+.48);cyl(.09,.12,.1,bz,x,B+3.62,z+.48,10)})}
   far(120,()=>{const x=(X[3]+X[4])/2;bx(.56,.44,.04,bz,x,B+1.3,zb+.16);bx(.64,.52,.03,brass,x,B+1.26,zb+.15)})}
  // stone beams of the portico ceiling, from each column back to its pilaster
  far(160,()=>{for(const x of X)box(.96,.5,3.9,trim,x,CT-.5,-70.6);box(29.2,.5,.5,trim,CX,CT-.5,-72.3)});
  // frieze: the name between the two dates, each date between carved wreaths
  carve(['THE·LIBRARY·OF·COLUMBIA·UNIVERSITY'],16.4,.7,CX,20.16,-67.39,0,76);carve(['MDCCLIV'],8.4,.62,CX-13.85,20.16,-67.39,0,112);carve(['MDCCCXCVII'],8.4,.62,CX+13.85,20.16,-67.39,0,112);
  far(300,()=>{for(const x of[-16.1,-11.6,11.6,16.1])add(new THREE.TorusGeometry(.3,.085,6,18),trim,CX+x,20.16,-67.42)});
  // attic with the founding inscription in a sunk panel, and the stepped block over it
  box(32.6,.4,6.9,trim,CX,ET,-70.3);box(32.2,3.1,6.5,wall,CX,ET+.4,-70.3);box(32.7,.42,7,trim,CX,ET+3.5,-70.3);box(18.6,.6,6,wall,CX,ET+3.92,-70.6);
  for(const s of[-1,1])box(1.3,3.1,.1,wall,CX+s*15.5,ET+.4,-67.02);box(28.6,.14,.08,trim,CX,ET+.5,-67.03);box(28.6,.14,.08,trim,CX,ET+3.2,-67.03);
  carve(["KING'S COLLEGE FOUNDED IN THE PROVINCE OF NEW YORK",'BY ROYAL CHARTER IN THE REIGN OF GEORGE II','PERPETUATED AS COLUMBIA COLLEGE BY THE PEOPLE OF THE STATE OF NEW YORK','WHEN THEY BECAME FREE AND INDEPENDENT — MAINTAINED AND CHERISHED FROM GENERATION TO GENERATION','FOR THE ADVANCEMENT OF THE PUBLIC GOOD AND THE GLORY OF ALMIGHTY GOD'],25.6,2.5,CX,ET+1.92,-67.03,0,31);
  // blue banners in the three bays each side of the middle, as hung for Commencement
  const ban=(()=>{const c=document.createElement('canvas');c.width=128;c.height=1024;const g=c.getContext('2d');g.fillStyle='#75aadb';g.fillRect(0,0,128,1024);g.fillStyle='#f4f7fa';g.fillRect(0,0,128,8);g.fillRect(0,1016,128,8);g.beginPath();g.moveTo(34,150);g.lineTo(26,92);g.lineTo(46,120);g.lineTo(64,80);g.lineTo(82,120);g.lineTo(102,92);g.lineTo(94,150);g.closePath();g.fill();g.fillRect(34,156,60,9);for(const[a,b]of[[26,86],[64,72],[102,86]]){g.beginPath();g.arc(a,b,7,0,7);g.fill()}g.font='600 76px Georgia,serif';g.textAlign='center';g.textBaseline='middle';[...'COLUMBIA'].forEach((ch,i)=>g.fillText(ch,64,250+i*90));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,roughness:.9,side:THREE.DoubleSide,name:'banner'})})();
  for(const i of[0,1,2,6,7,8]){const b=new THREE.Mesh(new THREE.PlaneGeometry(1.2,8.6),ban);b.position.set((X[i]+X[i+1])/2,13.7,zc-.1);b.castShadow=true;put(b);far(200,()=>box(1.3,.05,.05,bz,(X[i]+X[i+1])/2,18.02,zc-.1))}
  // cheek blocks of the upper flight with their bronze candelabra, the twin rail up the middle, and the yews that flank the blocks
  for(const s of[-1,1]){const x=CX+s*15.125;box(2.4,.5,9.15,base,x,T0,-62);box(2.25,B-T0-.72,9,base,x,T0+.5,-62);box(2.45,.22,9.2,trim,x,B-.22,-62);box(1.5,.3,1.5,trim,x,B,-58.7);solid(x-1.2,x+1.2,-66.6,-57.4,T0-1,B+.1);
   const y=B+.3,z=-58.7;box(.92,.14,.92,copper,x,y,z);lathe([[.4,.14],[.42,.24],[.3,.32],[.2,.5],[.26,.62],[.36,.8],[.38,.98],[.24,1.16],[.13,1.3],[.11,1.5],[.2,1.62],[.27,1.74],[.3,1.86],[.16,1.98],[.12,2.06],[.46,2.2],[.56,2.26],[.56,2.32],[.4,2.36],[.001,2.36]],copper,x,y,z,20);
   sphere(.19,globe,x,y+2.78,z);cyl(.04,.05,.24,copper,x,y+2.36,z,8);for(let k=0;k<4;k++){const a=k*Math.PI/2+.785;sphere(.16,globe,x+Math.cos(a)*.36,y+2.52,z+Math.sin(a)*.36);cyl(.03,.04,.1,copper,x+Math.cos(a)*.36,y+2.34,z+Math.sin(a)*.36,6)}
   box(4.9,2.2,8.1,yew,CX+s*18.8,T0,-62.4);solid(CX+s*18.8-2.6,CX+s*18.8+2.6,-66.6,-58.2,T0-1,T0+2.5);box(3.5,2.4,10.5,yew,CX+s*18.45,T0,-71.85);
   for(const z of[-65.1,-62.4,-59.7])add(new THREE.SphereGeometry(1,12,8),yew,CX+s*18.8,T0+1.75,z,{s:[2.75,1.15,1.75]});for(const z of[-75.9,-73.2,-70.5,-67.8])add(new THREE.SphereGeometry(1,12,8),yew,CX+s*18.45,T0+2,z,{s:[1.95,1.05,1.7]});solid(CX+s*18.45-1.85,CX+s*18.45+1.85,-77.2,-66.5,T0-1,T0+2.7)}
  far(300,()=>{for(const s of[-13.6,-.95,.95,13.6]){const x=CX+s,P=range(0,1,7).map(t=>[x,T0+.94+(B-T0)*t,-57.7-8.6*t]);tube([[x,T0+.94,-57.4],...P,[x,B+.94,-66.6]],.028,brass,6);P.forEach(q=>cyl(.022,.022,.94,brass,q[0],q[1]-.94,q[2],6))}})}
 // ---- the drum: thermal windows on the four main faces, entablature with modillions, cresting
 ext(oct(.95),RT-.4,33.3,wall);ext(oct(.82),RT-.4,26.1,trim);ext(oct(.9),33.3,33.5,trim);ext(oct(.92),33.5,34,wall);ext(oct(.8),34,34.14,trim);ext(oct(.72),34.14,34.36,trim);ext(oct(.2),34.36,34.7,trim);ext(oct(0),34.7,35.1,trim);ext(oct(.5),34.9,35.12,roofM);
 far(300,()=>{along(oct(.6),.34,34.25,new THREE.BoxGeometry(.18,.2,.22),trim);along(oct(.42),.8,34.26,new THREE.BoxGeometry(.3,.18,.6),trim);along(oct(.25),.85,35.1,pal,trim)});
 for(let i=0;i<4;i++){const a=i*Math.PI/2,p=M4(CX,CZ,a),ry=a,Z=16.4,y0=26.35,R=5.9;const sh=new THREE.Shape();sh.absarc(0,0,R,0,Math.PI);add(new THREE.ShapeGeometry(sh,48),glass,...p(0,y0,Z+.03),{ry});
  for(const[r,t,z]of[[R+.2,.2,.08],[R+.5,.14,.14],[R+.72,.1,.2]])add(new THREE.TorusGeometry(r,t,6,56,Math.PI),trim,...p(0,y0,Z+z),{ry});add(new THREE.RingGeometry(R,R+.78,56,1,0,Math.PI),trim,...p(0,y0,Z+.06),{ry});
  box(R*2+2.4,.36,.4,trim,...p(0,y0-.36,Z+.16),{ry});for(const q of[-2,2])box(.42,Math.sqrt(R*R-4)-.05,.3,trim,...p(q,y0,Z+.1),{ry});
  box(.78,1.25,.5,trim,...p(0,y0+R+.1,Z+.22),{ry});box(.62,.36,.6,trim,...p(0,y0+R+.9,Z+.3),{ry});
  far(260,()=>{for(let q=-5;q<=5;q++){if(Math.abs(q)===2)continue;const h=Math.sqrt(R*R-q*q)-.05;box(.05,h,.06,bz,...p(q,y0,Z+.06),{ry})}for(let k=1;k<6;k++){const w=2*Math.sqrt(R*R-k*k)-.1;box(w,.05,.06,bz,...p(0,y0+k,Z+.06),{ry})}})}
 // ---- the dome: a plain band, five stepped rings like the Pantheon's, then the stone saucer; pipe rail round the walkway
 lathe([[15.9,0],[15.9,.35],[15.5,.4],[15.5,2],[15.66,2.06],[15.66,2.3],[15.2,2.4],[14.75,2.4],[14.75,3.2],[13.75,3.2],[13.75,3.8],[13.1,3.8],[13.1,4.4],[12.45,4.4],[12.45,5],[11.85,5],[11.85,5.12]],ringM,CX,35.1,CZ,96);
 lathe([[11.85,5],[11.4,5.82],[10.75,6.78],[9.9,7.55],[8.7,8.3],[7.8,8.9],[6.4,9.45],[5.4,9.86],[4.2,10.2],[3.3,10.38],[2.3,10.5],[.8,10.6],[.001,10.61]],domeM,CX,35.1,CZ,96);
 far(320,()=>{const P=[],n=48;for(let i=0;i<n;i++){const a=i/n*6.2832;P.push([CX+16.6*Math.cos(a),35.12,CZ+16.6*Math.sin(a)])}inst(new THREE.CylinderGeometry(.025,.025,1.1,5).translate(0,.55,0),iron,P);for(const h of[.6,1.1])add(new THREE.TorusGeometry(16.6,.022,4,96).rotateX(Math.PI/2),iron,CX,35.12+h,CZ)});
 // roof clutter seen from the air: skylights on the arms
 far(500,()=>{for(const[x,z]of[[0,-23.5],[4.5,-22],[-22,3],[23,-4],[23.5,6],[-3,24.5],[3.5,26]])box(1.8,.35,1.8,dark,CX+x,RT,CZ+z)});
}
