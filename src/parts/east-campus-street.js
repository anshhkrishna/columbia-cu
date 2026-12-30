// West 116th Street from Amsterdam Avenue to Morningside Drive: road paint, kerbs, parked cars, tree pits, the Citi Bike dock and street lamps.
// Everything is measured from the 2024 aerial photo; the ends meet amsterdam.js at x 158 and the Drive at x 300.
import {THREE,add,box,cyl,bar,tube,inst,far,solid,range,stone,plain,globe,iron,alu,dark,terrain,groundAt,LAMPS} from '../kit.js';
const P=Math.PI,X0=158,X1=300,ZN=-1,ZS=14.2,Y=(x,z)=>terrain(x,z);
// a level cross-section, falling only along the street, so kerbs and cars sit true
const G=[[155,-1.55],[165,-2.35],[175,-3.35],[185,-4.05],[195,-4.35],[205,-4.5],[215,-4.55],[225,-4.6],[235,-4.65],[245,-4.7],[255,-4.6],[265,-4.4],[275,-3.9],[285,-3.3],[295,-3],[300,-3]];
export const level=[];for(let x=160;x<=295;x+=5){let i=0;while(i<G.length-2&&G[i+1][0]<x)i++;const[a,p]=G[i],[b,q]=G[i+1],y=p+(q-p)*(x-a)/(b-a);for(const z of[0,5,10,15])level.push([x-.1,z-.1,x+.1,z+.1,y])}
export function paint(g,{R,As,Cn,Br}){R(Cn,X0,-8.1,219.6,ZN);R(Cn,228.4,-7.7,X1,ZN);R(Cn,224.6,-7.7,228.6,ZN);R(Cn,X0,ZS,X1,22.3);R(As,X0,ZN,X1,ZS)}
const over=(m,k=2)=>{m.polygonOffset=true;m.polygonOffsetFactor=-k;m.polygonOffsetUnits=-k;return m},
 wht=over(stone(3,'#c9c8c1',{k:.95,scale:.55,bump:.2,rough:.8})),yel=over(stone(3,'#c78d1c',{k:.95,scale:.55,bump:.2,rough:.75})),kerb=stone(5,'#9b9a96',{scale:.5,k:.6,bump:.4}),earth=over(stone(3,'#3b2d20',{scale:1.4,k:1,bump:1})),grate=over(plain('#26282a',.6,.3)),
 tar=over(stone(6,'#38393b',{scale:.6,k:.7,bump:.6}),1),rub=plain('#17181a',.85),rim=plain('#8d9094',.35,.7),cbl=plain('#1f4f9e',.4,.2),tint=plain('#0c1013',.08),lampW=plain('#dfe3e6',.2),lampR=plain('#6a0d0a',.35),dock=plain('#b9bcbc',.4,.4);
// a patch that follows the ground
function lay(m,x0,z0,x1,z1,h=.03){const nx=Math.max(1,Math.ceil((x1-x0)/2)),nz=Math.max(1,Math.ceil((z1-z0)/2)),p=[],n=[],I=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz;p.push(x-x0,Y(x,z)+h,z-z0);n.push(0,1,0)}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setIndex(I);add(g,m,x0,0,z0,{noShadow:true})}
// ---- cars: a side profile with rounded shoulders, a glass cabin and a roof
const prof=(pts,w,bev)=>{const s=new THREE.Shape();s.moveTo(...pts[0]);s.splineThru(pts.slice(1).map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:w-2*bev,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:1,curveSegments:5});g.translate(0,0,-(w-2*bev)/2);return g};
const SEDAN=[prof([[-2.2,.36],[-2.24,.62],[-2.15,.9],[-1.3,.99],[-.6,1.02],[1.5,1.02],[2.05,.95],[2.22,.75],[2.22,.4],[1.95,.3],[-1.95,.28]],1.8,.11),prof([[-1.5,.99],[-.75,1.4],[.35,1.43],[1.25,1]],1.5,.1),prof([[-.74,1.42],[.33,1.45],[.25,1.49],[-.64,1.47]],1.32,.04)],
 SUV=[prof([[-2.28,.42],[-2.33,.75],[-2.28,1.08],[-1.3,1.12],[-.6,1.13],[1.35,1.12],[2.05,1.04],[2.28,.85],[2.28,.48],[2,.36],[-2,.34]],1.88,.11),prof([[-2.15,1.1],[-1.85,1.6],[.3,1.66],[1.25,1.12]],1.6,.1),prof([[-1.85,1.63],[.28,1.68],[.2,1.73],[-1.75,1.7]],1.44,.04)],
 PAINT=['#c4c7ca','#17191b','#3d4348','#e4e4e1','#5f1814','#22324b','#74787a','#33403a'].map(c=>plain(c,.3,.25)),tyre=new THREE.CylinderGeometry(.34,.34,.22,14).rotateX(P/2),hub=new THREE.CylinderGeometry(.21,.21,.24,10).rotateX(P/2);
function car(x,z,dir,i){const S=i%5===1||i%5===3,[b,c,r]=S?SUV:SEDAN,m=PAINT[(i*5+(i>>2))%8],pitch=Math.atan2(Y(x+2*dir,z)-Y(x-2*dir,z),4),y=Y(x,z)+.02,cp=Math.cos(pitch),sp=Math.sin(pitch),ry=dir>0?0:P,
  at=(g,mm,u,v,w)=>{const e=add(g,mm,x+dir*(u*cp-v*sp),y+u*sp+v*cp,z+dir*w,{ry,rz:pitch});e.rotation.order='YXZ';return e},q=(l,h,d,mm,u,v,w)=>{at(BX,mm,u,v,w).scale.set(l,h,d)};
 at(b,m,0,0,0);at(c,tint,0,0,0);at(r,m,0,0,0);const T=S?1.46:1.38;for(const u of[-T,T])for(const w of[-.82,.82]){at(tyre,rub,u,.34,w);far(120,()=>at(hub,rim,u,.34,w))}
 far(140,()=>{const h=S?.86:.74,f=S?2.36:2.3;for(const w of[-.64,.64]){q(.06,.14,.36,lampW,f-.02,h,w);q(.06,.15,.32,lampR,-f-.03,h+.08,w);q(.2,.12,.14,m,.75,S?1.2:1.08,w*1.55)}q(.05,.13,.42,lampW,-f-.02,h-.22,0);q(.06,.2,.9,dark,f-.02,h-.28,0);q(3.6,.012,.02,dark,-.1,h+.1,.9);q(3.6,.012,.02,dark,-.1,h+.1,-.9);for(const u of[-.35,.62])for(const w of[-.905,.905])q(.012,.55,.02,dark,u,h,w)});
 solid(x-2.25,x+2.25,z-.9,z+.9,y-1,y+1.5)}
const BX=new THREE.BoxGeometry(1,1,1),
 N=[168.3,174.7,180.2,186.8,192.6,198,203.4,208.7,214,230.4,236.4,243.5,261.5,267.3,273.1,284.3,290.6],S=[164.6,171.9,177.8,183.8,190.5,196.1,202.3,208,213.6,219.7,225.6,231.6,237.3,243,249.5,255,261,267];
// ---- shared bikes, wheels in the dock on the sidewalk side of the kerb
function bikes(){const wheel=new THREE.TorusGeometry(.32,.028,5,16).rotateY(P/2),w0=[],F=[],T=[],D=[],g=[];let k=0;
 for(const[a,b]of[[171.7,184],[188.2,198.7],[203,207]])for(let x=a;x<b;x+=.72,k++){const z=-2.75,y=groundAt(x,z).h;D.push([x,y+.36,z+1.02]);if(k%7===4||k%11===2)continue;
  w0.push([x,y+.33,z-.55],[x,y+.33,z+.55]);F.push([x,y+.42,z],[x,y+.72,z-.62]);T.push([x,y+.62,z+.36],[x,y+.7,z-.22]);g.push([x,y+.98,z-.24],[x,y+1.03,z+.34])}
 for(const[a,b]of[[171.4,184],[188,198.7],[202.7,207]])for(let x=a;x<b;x+=2.1){const e=Math.min(b,x+2.1),c=(x+e)/2;box(e-x,.05,.42,dock,c,groundAt(c,-1.75).h,-1.75)}
 far(130,()=>{inst(wheel,rub,w0);inst(new THREE.BoxGeometry(.09,.14,.72),cbl,F.filter((_,i)=>!(i%2)));inst(new THREE.BoxGeometry(.12,.3,.46),cbl,F.filter((_,i)=>i%2));inst(new THREE.CylinderGeometry(.02,.02,.72,6),dock,T);
  inst(new THREE.BoxGeometry(.17,.07,.27),rub,g.filter((_,i)=>!(i%2)));inst(new THREE.BoxGeometry(.58,.04,.05),rub,g.filter((_,i)=>i%2));inst(new THREE.BoxGeometry(.3,.26,.2),rub,g.filter((_,i)=>i%2).map(p=>[p[0],p[1]-.2,p[2]+.16]))});
 inst(new THREE.BoxGeometry(.26,.74,.2),dock,D);far(150,()=>inst(new THREE.BoxGeometry(.2,.1,.22),cbl,D.map(d=>[d[0],d[1]+.4,d[2]])));
 {const y=groundAt(186.1,-2).h;box(.5,1.95,.2,dock,186.1,y,-2);box(.5,.34,.24,cbl,186.1,y+1.85,-2);box(.34,.42,.02,dark,186.1,y+1.1,-2.12)}
 for(const[a,b]of[[171.4,184.1],[188,198.8],[202.7,207.1]]){const y=groundAt((a+b)/2,-2.5).h;solid(a,b,-3.4,-1.6,y-1,y+1.1)}}
// ---- a city lamp: iron post, a curved arm over the road, a teardrop lantern
const post=new THREE.LatheGeometry([[.001,0],[.25,0],[.25,.1],[.19,.18],[.17,.7],[.13,.86],[.15,.92],[.095,1.04],[.085,1.4],[.06,7.5],[.085,7.54],[.085,7.62],[.045,7.68],[.03,7.9],[.001,8.1]].map(p=>new THREE.Vector2(...p)),12),
 cap=new THREE.LatheGeometry([[.2,.28],[.21,.3],[.19,.36],[.1,.46],[.07,.56],[.035,.62],[.035,.74],[.001,.76]].map(p=>new THREE.Vector2(...p)),14),bulb=new THREE.LatheGeometry([[.001,-.06],[.07,-.04],[.15,.06],[.185,.18],[.185,.3]].map(p=>new THREE.Vector2(...p)),14);
function lamp(x,z,d){const y=Y(x,z),l=z+d*2.1;add(post,iron,x,y,z);tube([[x,y+7.25,z],[x,y+7.47,z+d*1.1],[x,y+7.55,l]],.032,iron,6);far(220,()=>tube([[x,y+6.35,z],[x,y+6.6,z+d*.3],[x,y+7.05,z+d*.55],[x,y+7.4,z+d*1.05]],.022,iron,5));add(cap,iron,x,y+6.78,l);add(bulb,globe,x,y+6.78,l,{noShadow:true});solid(x-.18,x+.18,z-.18,z+.18,y-1,y+4);LAMPS.push([x,l,y,6.9])}
export default function build(){
 // paint: the parking line on the north side, a double yellow line, the crossing and stop bar at the Drive
 lay(wht,158.6,2.4,294.6,2.52);for(const z of[6.2,6.42])lay(yel,159.4,z,291.4,z+.1);for(let z=-.6;z<13.6;z+=.82)lay(wht,295.3,z,299.5,z+.42);lay(wht,291.7,6.6,292.2,13.6);lay(wht,159,2.5,159.5,6.1);
 for(const[a,b,c,d]of[[176.5,7.4,179,12],[206,3,207.2,13.8],[238,8,244,9.6],[262,3.1,263.2,6]])lay(tar,a,b,c,d,.014);
 // kerbs, let down at the Wien drive and the crossing
 for(const[z,s]of[[ZN,-1],[ZS,1]])for(let x=X0;x<X1;x+=2.5){const e=Math.min(X1,x+2.5),low=(s<0&&e>219.5&&x<225)||x>=295,a=Y(x,z),b=Y(e,z),h=low?.02:.12;
  const k=box(Math.hypot(e-x,b-a)+.01,.3,.17,kerb,(x+e)/2,(a+b)/2+h-.3,z+s*.085,{noShadow:true,rz:Math.atan2(b-a,e-x)});
  if(!low){// the walk is lifted to meet the kerb's top
   const n=new THREE.BufferGeometry(),q=(u,o)=>[u,Y(u,z+s*o)+(o<.5?.105:.012),z+s*o],V=[q(x,.16),q(e,.16),q(e,1.5),q(x,1.5)];n.setAttribute('position',new THREE.Float32BufferAttribute(V.flat(),3));n.setIndex(s>0?[0,3,1,1,3,2]:[0,1,3,1,2,3]);n.computeVertexNormals();add(n,walk,0,0,0,{noShadow:true})}}
 N.forEach((x,i)=>car(x,.35,-1,i));S.forEach((x,i)=>car(x,12.95,1,i+3));
 for(const x of[170.6,186.4,201,216.3,227.8,233.7,239.9,245.4,257.6,263.4,269.6,275,281.4,287.2])lay(earth,x-.7,-3.1,x+.7,-1.9,.02);
 for(const x of[166.2,173.9,183.1,192,199.9,207.6,227.8,244.4,255.7,268.8,276.1,285])lay(earth,x-.65,14.7,x+.65,16.1,.02);
 for(const[a,z,w]of[[199.4,-5.3,2.9],[202.7,-5.3,2.9],[208.7,-5.3,2.3],[212,-5.3,2.3],[215,-7.4,1.8],[217.2,-7.4,1.8]]){lay(grate,a,z,a+w,z+.75,.018);far(60,()=>{for(let x=a+.1;x<a+w;x+=.16)box(.03,.012,.72,alu,x,Y(x,z)+.02,z+.38,{noShadow:true})})}
 bikes();for(const[x,z,d]of[[226.2,-1.9,1],[190.3,-1.75,1],[259.2,-1.9,1],[209.6,15.1,-1],[247.6,15.1,-1]])lamp(x,z,d)}
const walk=stone(3,'#96938c',{scale:.2,k:.5,bump:.4});
