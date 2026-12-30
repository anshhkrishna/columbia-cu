// Helpers and materials shared by the lerner-pulitzer files: walls with real window openings, sash windows, cornices, copper roofs.
// Not a part itself: it builds nothing.
import {THREE,add,box,inst,lines,far,M4,lime,dkb,stone,plain,pmat} from '../kit.js';
export const PI=Math.PI;
// flat painted or metal colours: they all share one shader program
const PL={};export const pl=(color,roughness=.8,metalness=0)=>PL[color+roughness+metalness]||(PL[color+roughness+metalness]=pmat('lernplain',{params:{color,roughness,metalness}}));
// standing-seam copper; brick of the two McKim halls; painted sash; joint shadow; roller shades behind the glass (lit at night)
export const cop=pmat('lerncop',{params:{color:'#ffffff',roughness:.62,side:THREE.DoubleSide},body:'float cu=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(cu);float pat=vn(vWP.xz*vec2(.9,.25)+vWP.y*.3);gAlb=mix(vec3(.17,.33,.27),vec3(.30,.46,.39),pat)*(.8+.3*vn(vWP.xz*.2));gAlb*=1.-.35*smoothstep(.05+fx,.01,abs(fract(cu/.62)-.5)*.62)*smoothstep(.4,.1,fx);gR=.62;'}),
 brk=stone(0,'#7a5f55',{scale:.42,k:.6}),brkC=stone(0,'#8b6455',{scale:.42,k:.6}),cream=pl('#cfc7b3',.7,0),tan=pl('#a89a7f',.75,0),groove=pl('#6d6455',.95,0),steel=pl('#8f969a',.45,.6),plainPale=pl('#b9c2c4',.6,.15),bdark=pl('#3a322c',.5,.4),
 shade=pmat('lernshade',{params:{color:'#b9bdb2',roughness:.16},body:'float sq=vn(floor(vWP.xz*.45)+floor(vWP.y*.3)*7.);gAlb*=.62+.5*sq;gE=vec3(1.,.70,.38)*uNight*(.03+(.2+.4*sq)*step(.5,sq));'}),
 // window glass: dark rooms with a band of sky in it, a few lamps on after dark
 wg=pmat('lernpane',{params:{color:'#ffffff',roughness:.07,metalness:.3,envMapIntensity:1.1},body:'float gq=vn(floor(vWP.xz*.45)+floor(vWP.y*.3)*7.);vec3 rv=reflect(normalize(vWP-cameraPosition),Nw);float an=atan(rv.z,rv.x)*9.;float sk=.05+.20*vn(vec2(floor(an)*3.7,2.))+.05*vn(vec2(floor(an*3.)*1.9,7.));float gs=smoothstep(sk-.012,sk+.012,rv.y+(gq-.5)*.05);gAlb=mix(vec3(.02,.023,.024),mix(vec3(.17,.185,.19),vec3(.09,.115,.14),smoothstep(.1,.8,rv.y)),gs)+.03*gq;float rm=.55+.6*vn(vWP.xz*1.9+vWP.y*1.3);gE=vec3(1.,.66,.34)*uNight*(.025+(.12+.42*gq)*step(.5,gq))*rm;'}),
 jnt=pl('#857b69',.95,0),
 lit=pmat('lernlit',{params:{color:'#7f7d76',roughness:.9},body:'gE=vec3(1.,.86,.62)*uNight*(.2+.3*vn(vWP.zy*.6)+.1*step(3.,vWP.y+.6));'});
// a wall face: u runs left to right as seen from outside, y is up, z out of the wall. ry=0 faces south, PI/2 east, PI north, -PI/2 west
export const face=(x,z,ry)=>{const p=M4(x,z,ry);return{ry,p,b:(w,h,d,m,u,y,o=0,q)=>box(w,h,d,m,...p(u,y,o),{ry,...q}),g:(g,m,u,y,o=0,q)=>add(g,m,...p(u,y,o),{ry,...q})}};
const hole=(s,h)=>{const q=new THREE.Path(),r=h.w/2;q.moveTo(h.u-r,h.y);q.lineTo(h.u+r,h.y);q.lineTo(h.u+r,h.y+h.h);if(h.arch)q.absarc(h.u,h.y+h.h,r,0,PI,false);else q.lineTo(h.u-r,h.y+h.h);q.lineTo(h.u-r,h.y);s.holes.push(q)};
// panel of wall from u0 to u1, y0 to y1, d thick, with openings {u centre, y sill, w, h, arch}; its front stands `out` proud of the face
export const wall=(f,u0,u1,y0,y1,H,m,d=.32,out=0)=>{const s=new THREE.Shape();s.moveTo(u0,y0);s.lineTo(u1,y0);s.lineTo(u1,y1);s.lineTo(u0,y1);s.lineTo(u0,y0);for(const h of H)if(h.u>u0&&h.u<u1&&h.y>=y0-.01&&h.y<y1)hole(s,h);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:9});g.translate(0,0,out-d);return f.g(g,m,0,0,0)};
export const joinG=(L)=>{const P=[],N=[];for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g};
const B=(w,h,d,x,y,z=0)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
// unit sash window, 1 by 1, sitting on y=0
const SASH=joinG([B(.09,1,.08,-.455,.5),B(.09,1,.08,.455,.5),B(1,.05,.08,0,.975),B(1,.055,.1,0,.028,.01),B(.9,.04,.09,0,.5,.01)]),PANE=new THREE.PlaneGeometry(1,1).translate(0,.5,0),UB=new THREE.BoxGeometry(1,1,1).translate(0,.5,0);
let S={s:[],g:[],b:[],j:[],l:[]};
const rnd=(()=>{let s=77;return()=>(s=(s*16807)%2147483647)/2147483647})();
// queue a double-hung window in an opening; the glass sits `back` behind the face. o.plain leaves the shade out
export const sash=(f,u,y,w,h,back=.2,o={})=>{S.g.push([...f.p(u,y,-back-.03),f.ry,w,h,1]);S.s.push([...f.p(u,y,-back),f.ry,w,h,1]);const r=rnd();if(!o.plain&&r<.72){const k=r<.2?.92:.25+.4*rnd();S.b.push([...f.p(u,y+h*(1-k),-back-.015),f.ry,w*.84,h*k,1])}};
export const pane=(f,u,y,w,h,back)=>S.g.push([...f.p(u,y,-back),f.ry,w,h,1]);
// queue a thin dark joint line, and a small limestone block
export const jt=(f,u,y,w,h,o=.012)=>S.j.push([...f.p(u,y,o-.01),f.ry,w,h,.02]);
export const blk=(f,u,y,w,h,d,o=0)=>S.l.push([...f.p(u,y,o),f.ry,w,h,d]);
export const flush=()=>{const q=S;S={s:[],g:[],b:[],j:[],l:[]};if(q.g.length)inst(PANE,wg,q.g).castShadow=false;if(q.l.length)far(300,()=>inst(UB,lime,q.l));if(q.b.length)inst(PANE,shade,q.b).castShadow=false;if(q.s.length)far(330,()=>{inst(SASH,cream,q.s).castShadow=false});if(q.j.length)far(110,()=>{inst(UB,jnt,q.j).castShadow=false})};
// coursed stone: joints every `c` metres from y0 to y1 between u0 and u1, uprights staggered every `l`; skips the openings H
export const courses=(f,u0,u1,y0,y1,c,l,H=[],o)=>{let k=0;const cut=(y,h)=>H.filter(e=>e.y-.02<y+h&&e.y+e.h+(e.arch?e.w/2:0)+.02>y).map(e=>[e.u-e.w/2-(e.t||0),e.u+e.w/2+(e.t||0)]).sort((a,b)=>a[0]-b[0]);
 for(let y=y0;y<y1-.05;y+=c,k++){if(k){let a=u0;for(const[p,q]of[...cut(y,0),[u1,u1]]){if(p-a>.05)jt(f,(a+p)/2,y-.01,p-a,.02,o);a=Math.max(a,q)}}const C=cut(y,Math.min(c,y1-y));for(let u=u0+(k%2?l/2:l);u<u1-.15;u+=l)if(!C.some(e=>u>e[0]-.05&&u<e[1]+.05))jt(f,u,y,.02,Math.min(c,y1-y),o)}};
// stacked bands round a rectangle: L=[[y0,y1,proud,material]]
export const rings=(x0,x1,z0,z1,L)=>{for(const[a,b,e,m]of L)box(x1-x0+2*e,b-a,z1-z0+2*e,m,(x0+x1)/2,a,(z0+z1)/2)};
// a row of small things along a face
export const row=(f,u0,u1,gap,y,o,g,m,T=null)=>{const n=Math.max(1,Math.round((u1-u0)/gap)),L=T||[];for(let i=0;i<n;i++)L.push([...f.p(u0+(u1-u0)*(i+.5)/n,y,o),f.ry]);if(!T)inst(g,m,L);return L};
// flat polygon in space (roof planes)
export const poly=(P,m)=>{const v=[];for(let i=1;i<P.length-1;i++)v.push(...P[0],...P[i],...P[i+1]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return add(g,m,0,0,0)};
// little shapes: rosette, dentil, modillion, copper palmette, lozenge
export const ROSE=new THREE.CylinderGeometry(.13,.15,.07,10).rotateX(PI/2),DENT=B(.13,.16,.16,0,0),MODI=B(.17,.2,.62,0,0),LOZ=new THREE.CylinderGeometry(.16,.16,.05,4).rotateX(PI/2).scale(.8,1.9,1),OVAL=new THREE.CylinderGeometry(.13,.13,.05,14).rotateX(PI/2).scale(.8,2,1),
 PALM=joinG([new THREE.SphereGeometry(.12,6,5).scale(1,1.5,.45).translate(0,.12,0),new THREE.SphereGeometry(.07,5,4).scale(1,1.4,.5).translate(-.14,.05,0),new THREE.SphereGeometry(.07,5,4).scale(1,1.4,.5).translate(.14,.05,0)]);
// lettering cut out rather than blended, so no faint panel shows round the words
export const ltr=(L,w,h,x,y,z,ry,px,o={})=>{const e=lines(L,w,h,x,y,z,ry,px,{...o,shade:'#0000',opacity:1}),m=e.material;m.transparent=false;m.alphaTest=.24;return e};
