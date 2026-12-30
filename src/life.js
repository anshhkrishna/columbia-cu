// Everyday campus life: which people are where, and what they are doing.
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {AV} from './crowd.js';import {slabs} from './ground.js';import {makeMoments} from './moments.js';
export function populate(c){
 const {crowd:A,T,scene,groundAt,solidAt,tick,P,coarse,stone,plain,pmat,U,lerp}=c;let sd=4242;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],HU=[0,0,0,0,.5,-.5,1.2,2.2,3.4,4.2,-1.1];c.rnd=rnd;c.pick=pick;
 const K=coarse?.35:1,stud=()=>pick(AV.students);const base=[];c.base=base;
 const put=o=>{o.av??=stud();o.h??=pick(HU);o.sp??=.85+rnd()*.3;o.ph=rnd()*300;const a=A.add(o);(o.layer||base).push(a);return a};c.put=put;
 // ---- props
 const G=T,merge=(...g)=>g.length===1?g[0]:g[0];const pack=new G.CapsuleGeometry(.145,.12,8,16);pack.scale(.82,.86,.52);A.prop('pack',pack,pmat('pk',{params:{color:'#fff',roughness:.9},body:'float k=h21(floor(vWP.xz*.5));gAlb=mix(vec3(.02,.022,.03),mix(vec3(.05,.09,.16),vec3(.16,.05,.04),step(.6,k)),step(.45,k));'}),420);
 A.prop('lap',new G.BoxGeometry(.32,.018,.22),plain('#8f9296',.35,.7,'lp'),120);A.prop('screen',new G.BoxGeometry(.32,.21,.012),pmat('scr',{params:{color:'#15181c',roughness:.3},body:'gE=vec3(.5,.6,.75)*.5;'}),120);
 A.prop('cup',new G.CylinderGeometry(.042,.032,.11,12),plain('#e9e4da',.7,0,'cp'),200);A.prop('book',new G.BoxGeometry(.24,.03,.17),pmat('bk',{params:{color:'#fff'},body:'float k=h21(floor(vWP.xz*3.));gAlb=mix(vec3(.3,.06,.05),vec3(.05,.12,.25),k);'}),120);
 A.prop('phone',new G.BoxGeometry(.07,.14,.01),plain('#0a0b0d',.2,0,'ph'),120);A.prop('blanket',new G.BoxGeometry(1.9,.012,1.5),pmat('bl',{params:{color:'#fff'},body:'vec2 q=floor(vWP.xz*6.);gAlb=mix(vec3(.34,.07,.06),vec3(.5,.46,.38),mod(q.x+q.y,2.));'}),40);
 const packBack=['pack',0,1.2,.17],lap=[['lap',0,.17,-.36,0,1],['screen',0,.275,-.49,0,1,-.25]];
 // ---- sitting on treads
 const tread=(s,i,f=.35)=>{const n=s.steps,z=s.z0+(s.z1-s.z0)*(i+f)/n,y=s.y0+(s.y1-s.y0)*(i+.5)/n;return[y,z]};
 // the three flights on Low's axis, north to south: terrace to Alma's landing, landing to plaza, plaza to College Walk
 const FL3=slabs.filter(s=>s.steps&&!s.look&&s.ax==='z'&&s.x0<10&&s.x1>10&&s.z0>-57&&s.z1<-5).sort((a,b)=>a.z0-b.z0),F2=FL3[0],F1=FL3.at(-2),CWs=FL3.at(-1);
 const sitClip=()=>pick(['sitstep','sitstep','sitsteplook','sitsteplook','sitstepthink']);
 const cluster=(s,i,x,n,clipf)=>{let w=x;for(let k=0;k<n;k++){if(aisle(w,s)||w<s.x0+1.7||w>s.x1-1.7)break;const[y,z]=tread(s,i);const r=rnd(),pr=[];if(r<.22)pr.push(['pack',.4,.16,.05]);if(r>.8)pr.push(['cup',-.28,.06,-.05]);if(r>.55&&r<.72)pr.push(...lap);put({x:w,y,z:z-.08,ry:Math.PI+(rnd()-.5)*.5+(n>1?(k<n/2?.25:-.25)*-1:0),clip:clipf(),pr});w+=.62+rnd()*.3}};
 // kept clear for walkers and handrails
 const aisle=(x,s)=>s===CWs?Math.abs(x-8.8)<3.7||Math.abs(x+23.8)<.5||Math.abs(x-41)<.5:Math.abs(x-9.5)<3.2||Math.abs(x+3)<1.2||Math.abs(x-22)<1.2;
 for(let k=0;k<(120*K|0);k++){const x=F1.x0+2+rnd()*(F1.x1-F1.x0-4);if(aisle(x))continue;cluster(F1,rnd()*(F1.steps-1)|0,x,1+(rnd()*rnd()*5|0),sitClip)}
 for(let k=0;k<(30*K|0);k++){const x=F2.x0+2+rnd()*(F2.x1-F2.x0-4);if(aisle(x))continue;cluster(F2,1+rnd()*(F2.steps-2)|0,x,1+(rnd()*3|0),sitClip)}
 for(let k=0;k<(46*K|0);k++){const x=CWs.x0+3+rnd()*(CWs.x1-CWs.x0-6);cluster(CWs,1+rnd()*(CWs.steps-2)|0,x,1+(rnd()*rnd()*4|0),()=>pick(['sitlawn','sitlawnlook','sitlawnthink']))}
 // people standing and chatting on the Steps
 const group=(x,z,n,r=.75,o={})=>{const y=groundAt(x,z).h;if(solidAt(x,y+1,z))return;const a0=rnd()*6.28,sp=rnd()*n|0;for(let k=0;k<n;k++){const a=a0+k/n*6.283,px=x+Math.cos(a)*r*(n>3?1.25:1),pz=z+Math.sin(a)*r*(n>3?1.25:1);put({x:px,y:groundAt(px,pz,y+.6).h,z:pz,ry:Math.atan2(px-x,pz-z),clip:k===sp?pick(['talk1','talk2','talk3']):pick(['listen','nod','laugh','idle','talk2','drink','look']),pr:rnd()<.4?[packBack]:[],...o})}};c.group=group;
 for(let k=0;k<(34*K|0);k++)k%3?group(-6.5+rnd()*31,-35+rnd()*16,2+(rnd()*3|0)):group(-38+rnd()*92,-52.7+rnd()*.8,2+(rnd()*2|0),.6);
 for(let k=0;k<(26*K|0);k++)group(-90+rnd()*205,rnd()<.5?-7+rnd()*2:18.2+rnd()*1.2,2+(rnd()*3|0));
 for(let k=0;k<(12*K|0);k++){const x=-10.5+rnd()*41;if(!aisle(x))group(x,F1.z0-.95,2+(rnd()*2|0),.6)}
 for(const[x,z]of[[-38,60],[56.5,52],[56.5,80],[-38,90],[10,101],[0,103],[22,102],[-70,48],[-90,-60],[-40,-100],[43.4,-114],[95,-130],[-60,-164],[3,-158.9],[-40,-247.5],[90,44],[70,120],[-62,94],[150.5,-69],[134,6],[-114,10],[-114,50],[-114,-40],[134,60],[134,-100],[-55,-246],[-30,-262],[-70,-256],[-24,-244],[96,-166],[94.4,-117.6],[106.4,-147.4],[-33,-128],[50,-100],[10,-166],[-33,-90],[50,-140],[-62,-150],[-70,-126],[30,-166],[-45,-170],[72,-70],[-68,-229]])if(rnd()<K+.1)group(x,z,2+(rnd()*3|0));
 // the sundial, always occupied
 for(let k=0;k<9*K;k++){const a=k/9*6.283+rnd()*.3;put({x:9.6+Math.cos(a)*1.2,y:-.46,z:22.3+Math.sin(a)*1.2,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),clip:sitClip(),pr:rnd()<.3?[['cup',.3,.06,0]]:[]})}
 // benches: the wooden ones main.js places, and South Field's stone ones (built in south-field.js)
 c.benches=c.benches.concat([38.9,54.1,69.4,84.6].flatMap(z=>[[.22,z,Math.PI/2],[18.58,z,-Math.PI/2]]),[-27.5,-20.6,-13.5,31.9,38.8,45.7].map(x=>[x,28.9,Math.PI]),[-27.8,-17.25,35.75,46.4].map(x=>[x,21.95,Math.PI])).filter((b,i,L)=>L.findIndex(q=>Math.hypot(q[0]-b[0],q[1]-b[1])<.6)===i);
 for(const b of c.benches)for(const s of[-.45,.4])if(rnd()<.55*Math.max(K,.5)){const cs=Math.cos(b[2]),sn=Math.sin(b[2]),lz=-.08;put({x:b[0]+s*cs+lz*sn,y:groundAt(b[0],b[1]).h,z:b[1]-s*sn+lz*cs,ry:b[2]+Math.PI,clip:pick(['sit','sitlook','sitthink','sit']),pr:rnd()<.3?[['lap',0,.56,-.3],['screen',0,.665,-.42,0,1,-.25]]:rnd()<.3?[['book',0,.57,-.3]]:[]})}
 // ---- South Field: circles, sunbathers, readers, frisbee
 const lawns=[[-29.5,33,-4.5,95],[23,33,46.5,95],[62.5,48,81.5,85.5],[-62.5,53,-45,82],[-73,-78,-49,-60]];
 const inLawn=()=>{const L=pick(lawns.slice(0,2).concat(lawns));return[L[0]+rnd()*(L[2]-L[0]),L[1]+rnd()*(L[3]-L[1])]};
 for(let k=0;k<(44*K|0);k++){const[x,z]=inLawn(),n=2+(rnd()*4|0),r=.8+n*.12,y=groundAt(x,z).h;for(let i=0;i<n;i++){const a=i/n*6.283;put({x:x+Math.cos(a)*r,y,z:z+Math.sin(a)*r,ry:Math.atan2(Math.cos(a),Math.sin(a)),clip:pick(['sitlawn','sitlawnlook','sitlawnlook','sitlawnthink']),pr:i===0?[['blanket',0,.005,-r]]:rnd()<.3?[['pack',.45,.14,.1]]:[]})}}
 for(let k=0;k<(26*K|0);k++){const[x,z]=inLawn();put({x,y:groundAt(x,z).h+.1,z,ry:rnd()*6.28,rx:Math.PI/2,clip:'idle',sp:.4,pr:[['blanket',0,.9,.1,0,.9,-Math.PI/2]]})}
 for(let k=0;k<(22*K|0);k++){const[x,z]=inLawn();put({x,y:groundAt(x,z).h,z,ry:Math.PI+(rnd()-.5)*2,clip:'sitlawnthink',pr:[...lap]})}
 A.prop('disc',new G.CylinderGeometry(.14,.135,.03,20),plain('#e8e6df',.5,0,'ds'),6);
 const disc=new G.Mesh(new G.CylinderGeometry(.14,.13,.03,22),plain('#dfe9f2',.5,0,'ds'));disc.castShadow=true;c.shade(disc.material);scene.add(disc);const f1=put({x:-28,y:-2.3,z:46,ry:0,clip:'idle',av:16}),f2=put({x:-9,y:-2.3,z:88,ry:0,clip:'idle',av:17});f1.ry=Math.atan2(-(f2.x-f1.x),-(f2.z-f1.z));f2.ry=f1.ry+Math.PI;
 tick.push(t=>{const u=(t%7)/3.5,fw=u<1,k=u%1;const a=fw?f1:f2,b=fw?f2:f1;const fly=Math.min(1,k/.75);disc.position.set(lerp(a.x,b.x,fly),-2.3+1.2+Math.sin(fly*Math.PI)*2.2,lerp(a.z,b.z,fly)+Math.sin(fly*Math.PI)*2);disc.rotation.set(.2,t*14,.1);a.clip=k<.22?'wave':'look';b.clip=k>.6?'cheer':'idle';disc.visible=base.length>0&&A.ag.includes(f1)});
 // ---- volleyball on the east lawn: a net, two a side, and a ball that keeps going over
 {const gy=-2.3,cx=36,cz=62,face=(a,x,z)=>{a.ry=Math.atan2(-(x-a.x),-(z-a.z))},mk=(g,m,x,y,z)=>{const o=new G.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;c.shade(m);scene.add(o);return o};
  const pm=plain('#d8d4c8',.5,.3,'vpost'),parts=[];for(const s of[-1,1])parts.push(mk(new G.CylinderGeometry(.045,.045,2.5,10),pm,cx+s*4.7,gy+1.25,cz));
  const nc=document.createElement('canvas');nc.width=512;nc.height=64;const ng=nc.getContext('2d');ng.strokeStyle='#1a1a1a';ng.lineWidth=1.6;for(let x=0;x<=512;x+=8){ng.beginPath();ng.moveTo(x,0);ng.lineTo(x,64);ng.stroke()}for(let y=0;y<=64;y+=8){ng.beginPath();ng.moveTo(0,y);ng.lineTo(512,y);ng.stroke()}ng.fillStyle='#f4f2ea';ng.fillRect(0,0,512,7);ng.fillRect(0,58,512,6);
  const nt=new G.CanvasTexture(nc);nt.colorSpace=G.SRGBColorSpace;nt.anisotropy=4;parts.push(mk(new G.PlaneGeometry(9.4,1),new G.MeshStandardMaterial({map:nt,alphaTest:.35,side:G.DoubleSide,roughness:.9,name:'vnet'}),cx,gy+1.95,cz));
  const ball=mk(new G.SphereGeometry(.105,16,12),plain('#efe9d6',.6,0,'vball'),cx,gy+2,cz);
  const V=[[cx-2.2,cz-4.2],[cx+2,cz+4.6],[cx+2.4,cz-5.6],[cx-2.4,cz+5.4]].map(([x,z],i)=>put({x,y:gy,z,ry:z<cz?Math.PI:0,clip:'idle',av:[3,12,15,6][i]}));
  const mine=new Set(V),out=base.filter(a=>!mine.has(a)&&a!==f1&&a!==f2&&a.x>cx-7&&a.x<cx+7&&a.z>cz-9&&a.z<cz+9);A.remove(out);
  tick.push(t=>{const on=A.ag.includes(V[0]);ball.visible=on;for(const o of parts)o.visible=on;if(!on)return;const T0=1.45,n=Math.floor(t/T0),k=t/T0-n,a=V[n%4],b=V[(n+1)%4];ball.position.set(lerp(a.x,b.x,k),gy+2.1+Math.sin(k*Math.PI)*2.6-.2*k,lerp(a.z,b.z,k)+(a.z<cz?.4:-.4)*(1-2*k));ball.rotation.set(t*5,t*3,0);
   for(const p of V){p.clip=p===a?(k<.3?'cheer':'look'):p===b?(k>.72?'cheer':'look'):'idle';if(p===a||p===b)face(p,ball.position.x,ball.position.z)}})}
 // ---- spikeball: four round a little trampoline net, hitting a ball down onto it
 {const gy=-2.3,cx=37,cz=90,mk=(g,m,y)=>{const o=new G.Mesh(g,m);o.position.set(cx,gy+y,cz);o.castShadow=true;c.shade(m);scene.add(o);return o};
  const parts=[mk(new G.TorusGeometry(.46,.022,8,32).rotateX(Math.PI/2),plain('#e8c21c',.5,0,'sring'),.2),mk(new G.CylinderGeometry(.45,.45,.012,28),plain('#141414',.9,0,'snet'),.2)];for(let i=0;i<4;i++){const l=new G.Mesh(new G.CylinderGeometry(.014,.014,.2,6),parts[0].material);l.position.set(cx+Math.cos(i*1.571+.8)*.46,gy+.1,cz+Math.sin(i*1.571+.8)*.46);scene.add(l);parts.push(l)}
  const ball=mk(new G.SphereGeometry(.05,12,10),plain('#f1d21f',.5,0,'sball'),1);
  const S=[0,1,2,3].map(i=>{const a=i*1.571+.5,x=cx+Math.cos(a)*1.75,z=cz+Math.sin(a)*1.75;return put({x,y:gy,z,ry:Math.atan2(-(cx-x),-(cz-z)),clip:'idle',av:[10,1,17,5][i]})});
  const mine=new Set(S);A.remove(base.filter(a=>!mine.has(a)&&Math.hypot(a.x-cx,a.z-cz)<4.2));const ord=[0,2,1,3,2,0,3,1];
  tick.push(t=>{const on=A.ag.includes(S[0]);ball.visible=on;for(const o of parts)o.visible=on;if(!on)return;const T0=1.05,n=Math.floor(t/T0),k=t/T0-n,a=S[ord[n%8]],b=S[ord[(n+1)%8]];
   if(k<.36){const u=k/.36;ball.position.set(lerp(lerp(a.x,cx,.25),cx,u),gy+lerp(1.15,.24,u*u),lerp(lerp(a.z,cz,.25),cz,u))}else{const u=(k-.36)/.64;ball.position.set(lerp(cx,lerp(b.x,cx,.25),u),gy+.24+.91*u+Math.sin(u*Math.PI)*.9,lerp(cz,lerp(b.z,cz,.25),u))}
   for(const p of S)p.clip=p===a&&k<.4?'wave':p===b&&k>.8?'wave':'look'})}
 // ---- tour group and photographers at Alma
 const tg=[14.5,-33.5];put({x:tg[0],y:.4,z:tg[1]+.0,ry:0,clip:'present',av:13,h:4,sp:.9,pr:[]});for(let k=0;k<17*K;k++){const a=-1.15+rnd()*2.3,r=2.4+rnd()*2.6;const x=tg[0]+Math.sin(a)*r,z=tg[1]-Math.cos(a)*r*.9+0;if(z<-36.6)continue;put({x,y:.4,z,ry:Math.atan2(x-tg[0],z-tg[1]),clip:pick(['listen','nod','look','idle','photo']),pr:rnd()<.5?[packBack]:[],av:pick([...AV.students,20])})}
 for(let k=0;k<5;k++)put({x:6+k*2+rnd(),y:.4,z:-34+rnd()*1.5,ry:Math.atan2((6+k*2)-10,12)*-0+(rnd()-.5)*.3,clip:'photo',pr:[packBack]});put({x:10,y:2.3,z:-43.2,ry:Math.PI,clip:'wave'});
 put({x:91.6,y:4.3,z:-58.5,ry:-Math.PI/2,clip:'photo'});
 // gates
 for(const[x,z,ry]of[[-110.5,-1.5,Math.PI/2],[-110.5,11,Math.PI/2],[129,1,-Math.PI/2],[129,12,-Math.PI/2]])put({av:AV.guard,h:0,x,y:groundAt(x,z).h,z,ry,clip:pick(['idle','look'])});
 // dancers rehearsing on the plaza, a speaker
 for(let k=0;k<6*K;k++)put({x:19+(k%3)*1.8,y:.4,z:-25.4+(k/3|0)*1.8,ry:Math.PI,clip:pick(['dance1','dance2']),ph:0,sp:1});
 // ---- walkers
 // [corner, corner, ..., half width]. Drawn on a plan of everything that stands in the way: keep them on the paving, clear of hedges, lamps, benches and fountains
 const R0=[[[-104,6],[126,6],2],[[-95,-6.5],[123,-6.5],1.3],[[-95,19.1],[123,19.1],1],
  // South Field: the two centre walks up to College Walk, across in front of Butler and up to its door, the side walks
  [[3,19.5],[3,99],[7.2,102],[7.2,108.5],1.2],[[11.6,108.5],[11.6,102],[15.8,99],[15.8,19.5],1.2],[[.2,99],[18,99],1.6],[[-5,24.8],[-5,18],2],[[-37.1,28],[-37.1,158],.9],[[57.9,154],[57.9,28],.8],
  // College Walk to Low's portico either side of Alma, and the terrace at the head of the Steps
  [[9.8,9],[6.6,-7.5],[6.2,-18.5],[-3,-22],[-3,-57.5],[-3,-66.4],.8],[[10.4,9],[11.4,-7.5],[11.2,-18.5],[22,-23],[22,-57.5],[22,-66.4],.8],[[-37,-55],[54,-55],1.1],
  // the plaza: from the west stair to the east one, round either side of both fountains, and across the middle
  [[-44,-27.6],[-31,-27.6],[-19.3,-27.4],[-17.2,-30.2],[-13.8,-31.2],[-10.2,-29.6],[-6,-27],[24,-27],[28.2,-29.6],[31.8,-31.2],[35.2,-30.2],[37.3,-27.4],[50,-27.6],[62.5,-27.6],.7],
  [[-44,-27.6],[-31,-27.6],[-19.3,-26.6],[-17.2,-23.8],[-13.8,-22.8],[-10.2,-24.4],[-6,-27],[24,-27],[28.2,-24.4],[31.8,-22.8],[35.2,-23.8],[37.3,-26.6],[50,-27.6],[62.5,-27.6],.7],[[-8,-20],[27,-20],1.2],[[-7,-34],[4,-30],[26,-21.5],1],
  // north of Low
  [[-33.4,-57.5],[-33.4,-160.3],[50,-160.3],[50,-57.5],1.2],[[-77,-163],[-77,-114],[-38,-114],.9],[[-77,-139],[-34.5,-139],.8],[[96.5,-167.5],[96.5,-115.6],.9],
  // Hamilton's forecourt, the quad, and the path in from Pulitzer
  [[64,43.2],[82,43.6],[88,44.4],[118,44.4],.7],[[86.7,51.8],[86.7,131],.85],[[86,53.2],[104.4,53.2],.6],[[64,114.8],[86,114.8],[88,115.7],[104,115.7],.8],[[-70,45],[-42,45],1.5],
  // Broadway, Amsterdam, Revson Plaza, 112th Street
  [[-111.2,-290],[-111.2,400],.9],[[130.2,400],[130.2,-290],.4],[[155.3,-290],[155.3,-223],[153,-218],[153,-206],[155.3,-201],[155.3,-118],[154.3,-111],[154.3,-92],[153.6,-86],[153.6,-30],[150.9,-26],[150.9,-9.5],[155.5,-6],[155.5,270],.35],[[134.8,-79],[134.8,-34.6],[150,-34.6],[150,-77],.9],[[172,324],[152.8,324],2],
  // these two only mark places: the Barnard block below gives their walkers its own routes
  [[-148,-290],[-148,300],1.6],[[-160,-280],[-160,-30],3]];
 const route=a=>{const r=a.slice(0,-1),w=a[a.length-1];let len=0;const sg=r.slice(1).map((b,k)=>{const l=Math.hypot(b[0]-r[k][0],b[1]-r[k][1]);len+=l;return l});return{r,sg,len,w}},RT=R0.map(route);const tot=RT.reduce((s,r)=>s+r.len,0);
 const at=(r,t)=>{let k=0,u=t;while(k<r.sg.length-1&&u>r.sg[k])u-=r.sg[k++];const a=r.r[k],b=r.r[k+1],f=u/r.sg[k];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,(b[0]-a[0])/r.sg[k],(b[1]-a[1])/r.sg[k]]};
 const W=[];const NW=coarse?70:330;for(let i=0;i<NW;i++){let q=rnd()*tot,r=RT[0];for(const e of RT){if(q<e.len){r=e;break}q-=e.len}const run=rnd()<.035,s=run?3:1.1+rnd()*.5,m=rnd();const a=put({x:0,y:0,z:0,clip:run?'run':'walk',sp:run?.95:s/1.3,pr:m<.5?[packBack]:m<.6?[['cup',.26,1.0,-.2]]:[]});W.push({a,R:r,t:rnd()*r.len,s,d:rnd()<.5?-1:1,o:(rnd()-.5)*2*r.w,y:null,f:0,av:0});
  if(rnd()<.28&&i<NW-1){const w=W[W.length-1];const a2=put({x:0,y:0,z:0,clip:'walk',sp:s/1.3,pr:rnd()<.5?[packBack]:[]});W.push({...w,a:a2,o:w.o+.75,y:null});i++}}
 c.walkers=W;tick.push((t,dt)=>{if(!W.on&&W.on!==undefined)return;for(const p of W){p.t+=p.s*p.d*dt;if(p.t>p.R.len){p.t=p.R.len;p.d=-1}if(p.t<0){p.t=0;p.d=1}const[x0,z0,dx,dz]=at(p.R,p.t);let o=p.o*p.d;let x=x0-dz*o,z=z0+dx*o;const ddx=x-P.pos.x,ddz=z-P.pos.z,dd=Math.hypot(ddx,ddz);let av=0;if(dd<2.2&&Math.abs((p.y??0)-P.pos.y)<2){av=(ddx*-dz+ddz*dx>0?1:-1)*(2.2-dd)*.7}p.av+=(av-p.av)*Math.min(1,dt*4);x+=-dz*p.av;z+=dx*p.av;const gy=groundAt(x,z,p.y===null?1e9:p.y+.9).h;p.y=p.y===null?gy:lerp(p.y,gy,Math.min(1,dt*8));let w=Math.atan2(-dx*p.d,-dz*p.d)-p.f;w=Math.atan2(Math.sin(w),Math.cos(w));p.f+=w*Math.min(1,dt*5);if(solidAt(x,p.y+.9,z)){p.o*=.6;p.av=0}p.a.x=x;p.a.y=p.y;p.a.z=z;p.a.ry=p.f}});
 // ---- bronze figures cast from posed bodies
 {const dk=stone(3,'#4a4138',{k:.4,bump:.12,rough:.34,metal:.6}),gr=stone(3,'#4a5548',{k:.4,bump:.15,rough:.5,metal:.35,kind:'bronze'});c.shade(dk);c.shade(gr);
  const loft=(path,rx,ry,folds,amp,seg=72)=>{const C=new G.CatmullRomCurve3(path.map(p=>new G.Vector3(...p))),n=46,pos=[],ix=[];for(let i=0;i<=n;i++){const t=i/n,p=C.getPoint(t),d=C.getTangent(t),sx=new G.Vector3(1,0,0),up=new G.Vector3().crossVectors(sx,d).normalize();const a=rx(t),b=ry(t);for(let j=0;j<=seg;j++){const th=j/seg*6.2832,f=1+amp(t)*(Math.sin(th*folds+Math.sin(t*5)*1.2)*.6+Math.sin(th*folds*.5+2+t*3)*.4);pos.push(p.x+sx.x*Math.cos(th)*a*f+up.x*Math.sin(th)*b*f,p.y+up.y*Math.sin(th)*b*f,p.z+up.z*Math.sin(th)*b*f)}}for(let i=0;i<n;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j;ix.push(a,a+1,a+seg+1,a+1,a+seg+2,a+seg+1)}const g=new G.BufferGeometry();g.setAttribute('position',new G.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return g};
  const cast=(g,m,p,ry,s)=>{const e=new G.Mesh(g,m);e.position.set(...p);e.rotation.y=ry;e.scale.setScalar(s);e.castShadow=e.receiveShadow=true;scene.add(e);return e};m2=>0;dk.side=G.DoubleSide;gr.side=G.DoubleSide;
  const S=2.02,o=[10,4.72,-46.2],Y=Math.PI;const L=(g)=>cast(g,dk,o,Y,S);L(A.pose(4,'alma',0));
  L(loft([[0,.98,.02],[0,.72,.02],[0,.6,-.14],[0,.58,-.4],[0,.42,-.56],[0,.2,-.62],[0,.0,-.68]],t=>.2+.2*Math.min(1,t*1.6),t=>.15+.07*t,13,t=>.02+.12*t));
  for(const s of[-1,1])L(loft([[s*.16,1.06,.02],[s*.27,1.02,-.02],[s*.38,.93,-.08],[s*.42,.8,-.06],[s*.4,.64,.0]],t=>.075+.035*Math.sin(t*3.1),t=>.07+.02*t,7,t=>.12));
  L(loft([[0,1.1,.05],[0,1.0,.13],[0,.8,.17],[0,.55,.2],[0,.1,.22]],t=>.2+.06*t,t=>.05,9,t=>.14));
  const box=(w,h,d,x,y,z,rx=0)=>{const e=new G.Mesh(new G.BoxGeometry(w,h,d),dk);e.position.set(10-x*S,o[1]+y*S,o[2]-z*S);e.rotation.x=-rx;e.scale.setScalar(S);e.castShadow=true;scene.add(e);return e};
  box(.98,.07,.95,0,.02,-.15);box(.8,.44,.5,0,.22,.14);box(.86,.5,.08,0,.62,.34);for(const s of[-1,1]){box(.1,.6,.62,s*.45,.3,.05);box(.13,.06,.7,s*.45,.62,.03);const e=new G.Mesh(new G.SphereGeometry(.075,16,12),dk);e.position.set(10+s*.45*S,o[1]+.74*S,o[2]+.32*S*1);e.scale.set(S,S*1.25,S);scene.add(e);const v=new G.Mesh(new G.CylinderGeometry(.07,.05,.07,14),dk);v.position.set(10+s*.45*S,o[1]+.67*S,o[2]+.32*S);v.scale.setScalar(S);scene.add(v)}
  box(.2,.03,.3,-.12,.67,-.36,.1);box(.2,.03,.3,.12,.67,-.36,.1);
  {const cy=(r0,r1,h,x,y,z,n=14)=>{const e=new G.Mesh(new G.CylinderGeometry(r0,r1,h,n),dk);e.position.set(10+x*S,o[1]+y*S,o[2]+z*S);e.scale.setScalar(S);e.castShadow=true;scene.add(e)};cy(.014,.016,1.35,-.5,1.0,.24);cy(.045,.02,.1,-.5,1.7,.24);cy(.03,.05,.06,-.5,1.78,.24);const lw=[];for(let i=0;i<22;i++){const a=i/22*6.283;const e=new G.Mesh(new G.SphereGeometry(.028,8,6),dk);e.scale.set(S*.6,S*1.3,S*.5);e.position.set(10+Math.sin(a)*.105*S,o[1]+1.335*S,o[2]+(Math.cos(a)*.115+.03)*S);e.rotation.set(0,a,.5);scene.add(e)}}
  // the Thinker, facing west from the lawn before Philosophy, on his rock (plinth in kent-philosophy.js, top at 5.75)
  const db=stone(3,'#5a5043',{k:.4,bump:.12,rough:.42,metal:.4});db.side=G.DoubleSide;c.shade(db);
  {const x=95.7,z=-58.8,y=5.75;cast(A.pose(13,'thinker',0),db,[x,y+.05,z],Math.PI/2,1.35);
   const g=new G.BoxGeometry(1,1,1,10,8,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getY(i)+.5,w=p.getZ(i),k=1.18-.3*v,n=.035*(Math.sin(u*9+v*7)+Math.sin(w*11-v*5+u*4))*(v<.99?1:.3);p.setXYZ(i,(u*.72+.36)*k+n*u*3,v*.6+(v>.99?n*.25:0),w*.84*k+n*w*3)}g.computeVertexNormals();cast(g,db,[x,y+.05,z],0,1);cast(new G.BoxGeometry(1.36,.06,1.2),db,[x,y+.03,z],0,1)}
  // knee breeches: draws a figure's trousers in to the calf below the knee, where a band holds them (m of the unscaled pose)
  const breeches=g=>{const p=g.attributes.position,n=16,C=[-1,1].map(()=>Array.from({length:n+1},()=>[0,0,0]));const bin=y=>Math.max(0,Math.min(n,Math.round(y/.5*n)));for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>.52)continue;const q=C[p.getX(i)>0?1:0][bin(y)];q[0]+=p.getX(i);q[1]+=p.getZ(i);q[2]++}
   for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>.47||y<.11)continue;const q=C[p.getX(i)>0?1:0][bin(y)];if(!q[2])continue;const k=1-.3*Math.min(1,(.47-y)/.03)*Math.min(1,(y-.11)/.08);p.setX(i,q[0]/q[2]+(p.getX(i)-q[0]/q[2])*k);p.setZ(i,q[1]/q[2]+(p.getZ(i)-q[1]/q[2])*k)}g.computeVertexNormals();return g};
  // Hamilton at the head of the steps, in an 18th-century coat: skirts to the knee, open in front, a high collar, and his hair tied behind (pedestal in hamilton.js, top at .2)
  {const h=[95.5,.2,46.9],s=1.12,lt=(pts,a,b)=>{const e=cast(new G.LatheGeometry(pts.map(q=>new G.Vector2(...q)),36,a,b),gr,h,0,s);e.scale.set(s,s,s*.8);return e};cast(breeches(A.pose(20,'orator',0)),gr,h,Math.PI,s);
   lt([[.33,.5],[.3,.7],[.25,.92],[.215,1.04],[.225,1.16],[.24,1.28]],.5,6.283-1);lt([[.115,1.42],[.12,1.5],[.1,1.52]],.55,6.283-1.1);const q=new G.CapsuleGeometry(.022,.13,4,8);cast(q,gr,[h[0],h[1]+1.5*s,h[2]-.115*s],0,s)}
  // Jefferson, hand to his chest (coat, cloak and pedestal in lerner-pulitzer.js)
  cast(breeches(A.pose(12,'jefferson',0)),db,[-77,-.4,49.5],Math.PI,1.12)}
 // ---- animals
 {const bodyG=new G.SphereGeometry(.09,12,10);bodyG.scale(.85,.85,1.6);const headG=new G.SphereGeometry(.042,10,8),wingG=new G.PlaneGeometry(.2,.13);wingG.rotateX(-Math.PI/2);const gm=pmat('pig',{params:{color:'#fff',roughness:.6},body:'gAlb=mix(vec3(.11,.12,.14),vec3(.24,.25,.27),vn(vWP.xz*9.));'}),hm=plain('#16302c',.4,.2,'pgh');gm.side=G.DoubleSide;for(const m of[gm,hm])c.shade(m);const N=coarse?24:84,mk=(g,m,n)=>{const o=new G.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=true;scene.add(o);return o};const b=mk(bodyG,gm,N),h=mk(headG,hm,N),w=mk(wingG,gm,N*2);const FL=[[0,-25],[24,-31],[9,12],[-60,6],[70,8],[10,98],[-8,62]];const B=[];for(let i=0;i<N;i++){const f=FL[i%FL.length],x=f[0]+(rnd()-.5)*6,z=f[1]+(rnd()-.5)*4;B.push({x,z,y:groundAt(x,z).h,tx:x,tz:z,fly:0,a:rnd()*6.28,n:rnd()*4,hx:f})}
  const M=new G.Matrix4(),q=new G.Quaternion(),e=new G.Euler(),v=new G.Vector3(),s1=new G.Vector3(1,1,1);tick.push((t,dt)=>{B.forEach((p,i)=>{const d=Math.hypot(p.x-P.pos.x,p.z-P.pos.z);if(!p.fly&&d<3.4&&Math.abs(p.y-P.pos.y)<3){p.fly=.001;p.a=Math.atan2(p.x-P.pos.x,p.z-P.pos.z)+(rnd()-.5);const f=pick(FL);p.tx=f[0]+(rnd()-.5)*6;p.tz=f[1]+(rnd()-.5)*4;p.sx=p.x;p.sz=p.z;p.sy=p.y;p.D=2.6+Math.hypot(p.tx-p.x,p.tz-p.z)/9}
   if(p.fly){p.fly+=dt/p.D;const k=Math.min(1,p.fly),u=k*k*(3-2*k);const nx=lerp(p.sx,p.tx,u)+Math.sin(u*9+i)*2*Math.sin(u*3.14),nz=lerp(p.sz,p.tz,u)+Math.cos(u*8+i)*2*Math.sin(u*3.14);p.a=Math.atan2(nx-p.x,nz-p.z);p.x=nx;p.z=nz;p.y=lerp(p.sy,groundAt(p.tx,p.tz).h,u)+Math.sin(u*Math.PI)*(5+i%5);if(k>=1){p.fly=0;p.y=groundAt(p.x,p.z).h}}else{p.n-=dt;if(p.n<0){p.n=.6+rnd()*3;if(rnd()<.6)p.a+=(rnd()-.5)*2.4;p.go=rnd()<.6?.7:0}if(p.go){p.x+=Math.sin(p.a)*.35*dt;p.z+=Math.cos(p.a)*.35*dt}}
   const pk=p.fly?0:Math.max(0,Math.sin(t*2.2+i*1.7))*.5;q.setFromEuler(e.set(p.fly?-.1:.25+pk*.5,p.a,0,'YXZ'));b.setMatrixAt(i,M.compose(v.set(p.x,p.y+.13,p.z),q,s1));const hd=.14,hy=p.fly?.16:.235-pk*.2;h.setMatrixAt(i,M.compose(v.set(p.x+Math.sin(p.a)*hd,p.y+hy,p.z+Math.cos(p.a)*hd),q,s1));const fl=p.fly?Math.sin(t*26+i)*.9:1.35;for(const s of[-1,1]){q.setFromEuler(e.set(0,p.a,s*fl,'YXZ'));const ox=s*(p.fly?.12*Math.cos(fl):.07);w.setMatrixAt(i*2+(s+1)/2,M.compose(v.set(p.x+Math.cos(p.a)*ox,p.y+.15+(p.fly?Math.sin(fl)*.1:0),p.z-Math.sin(p.a)*ox),q,s1))}});for(const o of[b,h,w])o.instanceMatrix.needsUpdate=true});
  // squirrels
  const sn=coarse?6:18,sb=new G.SphereGeometry(.08,12,10);sb.scale(.8,.9,1.5);const st=new G.CapsuleGeometry(.045,.16,4,8);const sm=plain('#5b4d40',.95,0,'sq');c.shade(sm);const SB=mk(sb,sm,sn),SH=mk(new G.SphereGeometry(.052,10,8),sm,sn),ST=mk(st,sm,sn);const SQ=Array.from({length:sn},()=>{const[x,z]=inLawn();return{x,z,a:rnd()*6.28,n:rnd()*3,go:0}});tick.push((t,dt)=>{SQ.forEach((p,i)=>{p.n-=dt;const d=Math.hypot(p.x-P.pos.x,p.z-P.pos.z);if(d<4){p.a=Math.atan2(p.x-P.pos.x,p.z-P.pos.z);p.go=3.6;p.n=.4}else if(p.n<0){p.n=.5+rnd()*2.4;p.go=rnd()<.5?1.6:0;p.a+=(rnd()-.5)*2.5}const nx=p.x+Math.sin(p.a)*p.go*dt,nz=p.z+Math.cos(p.a)*p.go*dt;if(c.sampleMask(nx,nz)){p.x=nx;p.z=nz}else p.a+=2;const hop=p.go?Math.abs(Math.sin(t*11+i))*.09:0,y=groundAt(p.x,p.z).h+.1+hop;q.setFromEuler(e.set(p.go?0:-.5,p.a,0,'YXZ'));SB.setMatrixAt(i,M.compose(v.set(p.x,y,p.z),q,s1));SH.setMatrixAt(i,M.compose(v.set(p.x+Math.sin(p.a)*.13,y+(p.go?.05:.11),p.z+Math.cos(p.a)*.13),q,s1));q.setFromEuler(e.set(-.35,p.a,0,'YXZ'));ST.setMatrixAt(i,M.compose(v.set(p.x-Math.sin(p.a)*.14,y+.11,p.z-Math.cos(p.a)*.14),q,s1))});for(const o of[SB,SH,ST])o.instanceMatrix.needsUpdate=true});
  // a red-tailed hawk over the dome
  const hk=new G.Group(),hb=new G.Mesh(new G.SphereGeometry(.16,12,10),plain('#4a3524',.9,0,'hk'));hb.scale.set(.8,.8,2.2);hk.add(hb);const wg=new G.PlaneGeometry(.95,.36,6,1);wg.rotateX(-Math.PI/2);const wl=[-1,1].map(s=>{const m=new G.Mesh(wg,hb.material);m.position.x=s*.52;hk.add(m);return m});const tl=new G.Mesh(new G.PlaneGeometry(.3,.34).rotateX(-Math.PI/2),plain('#8a3f1e',.9,0,'hkt'));tl.position.z=.42;hk.add(tl);hk.children.forEach(m=>{m.material.side=2;c.shade(m.material)});scene.add(hk);tick.push(t=>{const a=t*.16;hk.position.set(10+Math.cos(a)*46,58+Math.sin(t*.3)*5,-70+Math.sin(a)*46);hk.rotation.set(0,-a-Math.PI+Math.PI,.35);const fl=Math.sin(t*5)*(Math.sin(t*.4)>.4?.5:.06);wl[0].rotation.z=-fl-.1;wl[1].rotation.z=fl+.1})}
 // ---- fountains
 {const N=coarse?120:420,pos=new Float32Array(N*2*3),D=[];for(let f=0;f<2;f++)for(let i=0;i<N;i++){const jet=i<N*.35,a=rnd()*6.283;D.push({f,a,t:rnd(),jet,s:jet?.25+rnd()*.35:.55+rnd()*.12})}const g=new G.BufferGeometry();g.setAttribute('position',new G.BufferAttribute(pos,3));const m=new G.PointsMaterial({color:'#e6f1f6',size:.05,transparent:true,opacity:.65,depthWrite:false});const o=new G.Points(g,m);o.frustumCulled=false;scene.add(o);tick.push((t)=>{o.visible=U.uSnow.value<.1;if(!o.visible)return;D.forEach((d,i)=>{const k=(d.t+t*(d.jet?.75:.95))%1,cx=d.f?32:-14;let r,y;if(d.jet){r=d.s*k*1.6;y=3.06+3.2*k-4.9*k*k}else{r=1.3+d.s*k*.9;y=2.48-1.72*k*k}pos[i*3]=cx+Math.cos(d.a)*r;pos[i*3+1]=Math.max(.78,y);pos[i*3+2]=-27+Math.sin(d.a)*r});g.attributes.position.needsUpdate=true})}
 // ---- flags
 {const flag=(x,y,z,draw)=>{const cv=document.createElement('canvas');cv.width=380;cv.height=220;draw(cv.getContext('2d'));const t=new G.CanvasTexture(cv);t.colorSpace=G.SRGBColorSpace;const g=new G.PlaneGeometry(3.4,2,22,8);g.translate(1.7,0,0);const m=new G.MeshStandardMaterial({map:t,side:2,roughness:.9,name:'flag'});c.shade(m);const e=new G.Mesh(g,m);e.position.set(x,y,z);e.castShadow=true;scene.add(e);const P0=g.attributes.position.array.slice();tick.push(tt=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const u=P0[i*3]/3.4;p.setZ(i,Math.sin(u*7-tt*5)*.28*u+Math.sin(u*13-tt*8)*.07*u);p.setY(i,P0[i*3+1]-u*u*.35+Math.sin(u*5-tt*4)*.06*u)}p.needsUpdate=true;g.computeVertexNormals();e.rotation.y=-.5+Math.sin(tt*.3)*.25})};
  const usa=g=>{for(let i=0;i<13;i++){g.fillStyle=i%2?'#f2efe8':'#a8202c';g.fillRect(0,i*220/13,380,220/13+1)}g.fillStyle='#22305e';g.fillRect(0,0,152,118);g.fillStyle='#fff';for(let r=0;r<9;r++)for(let k=0;k<(r%2?5:6);k++){g.beginPath();g.arc(14+k*25+(r%2?12:0),9+r*12.5,3.4,0,7);g.fill()}};flag(-31.3,20.2,-52.1,usa);flag(31.2,40.9,-328.2,usa);flag(50.6,20.2,-52.1,g=>{g.fillStyle='#8fb8de';g.fillRect(0,0,380,220);g.fillStyle='#f4f6f8';g.font='700 64px Georgia';g.textAlign='center';g.fillText('COLUMBIA',190,132)})}
 // ---- food carts and vendors
 {const cart=(x,z,ry)=>{const y=groundAt(x,z).h,g=new G.Group();const st=plain('#b9bcbf',.28,.85,'ct'),aw=pmat('aw',{params:{color:'#fff'},body:'gAlb=mix(vec3(.75,.16,.08),vec3(.85,.7,.15),step(.5,fract((vWP.z+vWP.x)*1.6)));'}),gl=plain('#1a2024',.1,0,'cg2'),si=pmat('csg',{params:{color:'#c9a227'},body:'gE=gAlb*(.15+uNight*1.6);'});for(const m of[st,aw,gl,si])c.shade(m);const b=(w,h,d,m,px,py,pz)=>{const e=new G.Mesh(new G.BoxGeometry(w,h,d),m);e.position.set(px,py,pz);e.castShadow=e.receiveShadow=true;g.add(e)};b(2.6,1,1.4,st,0,.85,0);b(2.6,.9,.1,gl,0,1.8,-.62);b(2.7,.08,1.6,st,0,2.3,0);b(2.9,.06,1.1,aw,0,2.35,.95);b(2.5,.35,.06,si,0,2.5,.7);for(const s of[-1,1]){b(.06,1.3,.06,st,s*1.2,1.7,.6);const w=new G.Mesh(new G.CylinderGeometry(.3,.3,.14,18).rotateX(Math.PI/2),plain('#101010',.8,0,'ty'));w.position.set(s*.8,.3,.6);g.add(w)}g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);const cs=Math.cos(ry),sn=Math.sin(ry);put({av:AV.prof,h:0,x:x-sn*.3,y:y+.36,z:z-cs*.3,ry:ry+Math.PI,clip:'talk2'});for(let k=0;k<5;k++){const ox=-.4+rnd()*.3,oz=1.5+k*.85;const qx=x+ox*cs+oz*sn,qz=z-ox*sn+oz*cs;put({x:qx,y:groundAt(qx,qz).h,z:qz,ry:ry,clip:pick(['idle','text','look','listen']),pr:rnd()<.5?[packBack]:[]})}};cart(-116.8,24,Math.PI/2);cart(-116.8,-24,Math.PI/2);cart(135.5,26,-Math.PI/2);cart(135.5,-18,-Math.PI/2);cart(-116.6,102,Math.PI/2)}
 // ---- Barnard: walkers on the brick walks and through the gates, chairs, lawn, steps, courtyards, and a tour at the main gate.
 // It keeps its own random numbers, so nothing on the Columbia side moves when this list changes.
 {let s2=1889;const rn=()=>(s2=(s2*16807)%2147483647)/2147483647,pk=a=>a[rn()*a.length|0],PI=Math.PI,face=(x,z,tx,tz)=>Math.atan2(x-tx,z-tz),gy=(x,z,y)=>groundAt(x,z,y).h;
  // mostly women, dealt from a shuffled hand so that neighbours are never the same person
  let hand=[];const DEAL=[...AV.women,...AV.women,...AV.women,...AV.men].filter((a,i)=>a!==2||i<9),who=()=>{if(!hand.length)hand=DEAL.map(a=>[rn(),a]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);let k=hand.findIndex(a=>!last.includes(a));const a=hand.splice(Math.max(0,k),1)[0];last.push(a);if(last.length>5)last.shift();return a},last=[];
  const ROBE=[null,[.03,.045,.09,1],[.16,.035,.05,1],[.12,.12,.125,1],[.02,.02,.022,1]];
  const B=o=>{o.av??=who();if(o.av===2)o.col??=pk(ROBE);o.h??=pk(HU);o.sp??=.85+rn()*.3;o.ph=rn()*300;const a=A.add(o);base.push(a);return a},on=(p=1)=>rn()<p*Math.min(1,K+.05);
  // backpacks: a soft tapered bag with a pocket and a carrying loop in three colours, and the shoulder straps, worn only
  const flat=g=>g.index?g.toNonIndexed():g,RB=(w,h,d,r,n)=>new RoundedBoxGeometry(w,h,d,n,r),V3=(...p)=>new G.Vector3(...p);
  {const b=RB(.29,.43,.16,.06,2),p=b.attributes.position;for(let i=0;i<p.count;i++){const k=(p.getY(i)+.215)/.43;p.setX(i,p.getX(i)*(1-.16*k*k));p.setZ(i,-.08+(p.getZ(i)+.08)*(1.08-.28*k))}b.computeVertexNormals();
   const g=mergeGeometries([b,RB(.225,.19,.07,.03,1).translate(0,-.085,.085),new G.TorusGeometry(.034,.008,4,8,Math.PI).translate(0,.205,-.02)].map(flat));
   [['bagK','#17191d'],['bagN','#22365a'],['bagR','#6a2a24']].forEach(([n,c2])=>A.prop(n,g,plain(c2,.9,0,'bbag'),90));
   A.prop('strap',mergeGeometries([-1,1].map(s=>new G.TubeGeometry(new G.CatmullRomCurve3([V3(s*.09,.17,-.07),V3(s*.105,.245,-.14),V3(s*.115,.2,-.25),V3(s*.125,.04,-.3),V3(s*.15,-.1,-.22),V3(s*.13,-.16,-.06)]),12,.016,4))),plain('#17191d',.9,0,'bbag'),180).castShadow=false}
  const BAGS=['bagK','bagK','bagN','bagR'],worn=()=>[[pk(BAGS),0,1.2,.18],['strap',0,1.2,.18]];
  const bag=(p,x=.42,z=.1,y=.21)=>rn()<p?[[pk(BAGS),x,y,z,rn()*6]]:[],LAP=[['lap',0,.56,-.3],['screen',0,.665,-.42,0,1,-.25]],BK=[['book',0,.57,-.3]];
  const say=()=>pk(['talk1','talk2','talk3']),hear=()=>pk(['listen','nod','laugh','idle','drink','look']);
  // n people in a ring, one of them talking
  const ring=(x,z,n,o={})=>{if(!on())return;const y=o.y??gy(x,z),a0=rn()*6.28,r=n>3?.95:.72;for(let k=0;k<n;k++){const a=a0+k/n*6.283+(rn()-.5)*.25,px=x+Math.sin(a)*r,pz=z+Math.cos(a)*r;B({x:px,y:gy(px,pz,y+.3),z:pz,ry:a,clip:k?hear():say(),pr:rn()<.5?worn():[]})}};
  // on a seat. ry is the way the seat faces (0 = south), h its height, d how far back from its middle
  const seat=(x,z,ry,o={})=>{const d=o.d??.06;B({x:x-Math.sin(ry)*d,y:(o.y??gy(x,z))+(o.h??.46)-.46,z:z-Math.cos(ry)*d,ry:ry+PI,rx:o.rx,clip:o.c||pk(['sit','sitlook','sitthink','sitlook']),pr:o.pr||(rn()<.3?LAP:rn()<.35?BK:[])})};
  const pew=(x,z,ry,p=.6,o={})=>{for(const s of[-.45,.42])if(on(p))seat(x+Math.cos(ry)*s,z-Math.sin(ry)*s,ry,o)};
  // round a cafe table: [x, z, angles of its chairs]
  const table=(x,z,as,p,o={})=>{for(const a of as)if(on(p))seat(x+Math.sin(a)*.66,z+Math.cos(a)*.66,a+PI,{d:0,h:.45,...o})},evenly=(a0,n)=>Array.from({length:n},(_,i)=>a0+i*6.283/n);

  // the lawn: rings on the grass (some round a blanket), readers, people lying in the sun, and the blue chairs
  for(const[x,z,n,b]of[[-177.2,-133.4,4,1],[-171.3,-138.6,3],[-171.2,-153.6,5,1],[-178.2,-159.6,3],[-173.6,-168.4,4,1],[-178.2,-174.2,2],[-179,-141.4,2]]){if(!on())continue;const r=.8+n*.12,a0=rn()*6;for(let i=0;i<n;i++){const a=a0+i/n*6.283,px=x+Math.sin(a)*r,pz=z+Math.cos(a)*r;B({x:px,y:gy(px,pz),z:pz,ry:a,clip:pk(['sitlawn','sitlawnlook','sitlawnlook','sitlawnthink']),pr:i===0&&b?[['blanket',0,.005,-r]]:bag(.4)})}}
  for(const[x,z,ry]of[[-179.4,-146.4,1.4],[-172.2,-146.3,-2.6],[-170.6,-171,2.9],[-179.8,-169.6,-1.3],[-168.9,-134.6,.8]])if(on())B({x,y:gy(x,z),z,ry,clip:'sitlawnthink',pr:[...lap,...bag(.5,.45,.1)]});
  for(const[x,z,ry]of[[-173,-142.6,.3],[-175.2,-155.8,2.2],[-167.4,-157.2,-1]])if(on())B({x,y:gy(x,z)+.1,z,ry,rx:PI/2,clip:'idle',sp:.4,pr:[['blanket',0,.9,.1,0,.9,-PI/2]]});
  for(const[x,z,ry]of[[-176.4,-151.2,2.5],[-174.9,-151.6,3.6],[-174.2,-150,4.6],[-169.8,-162.4,1.9],[-168.4,-161.7,4.2],[-174.8,-137.6,1.5],[-165.3,-146.9,1.6],[-165.1,-148.4,1.9],[-178.2,-166.8,1.57]])if(on(.85))B({x:x-Math.sin(ry)*.1,y:gy(x,z)+.15,z:z-Math.cos(ry)*.1,ry:ry+PI,clip:pk(['sitstep','sitsteplook','sitstepthink']),pr:bag(.5,.62,-.05,.06)});
  for(const z of[-155.6,-154.2,-152.4])if(on(.7))seat(-187.23,z,PI/2,{y:-1.1,h:.44,d:.02});                       // the long bench by Milstein

  // cafe tables: the Diana's two terraces, and the reading terrace on Milstein's third floor
  for(const[x,z,n,a]of[[-164.9,-174.6,3,.4],[-163,-175.3,2,1.2],[-161.2,-176.6,2,2.6],[-158.7,-176.8,3,0],[-166.6,-176.4,2,.9]])table(x,z,evenly(a,n),.62);
  for(const[x,z,r]of[[-168,-180.9,.3],[-168.4,-183.9,1.2],[-168.9,-187.1,-.4]])table(x,z,[r,r+2.1,r+4.2],.62);
  for(const[x,z,ry]of[[-200.55,-155.7,-PI/2],[-202.25,-154.6,PI/2],[-200.55,-153.5,-PI/2],[-201.55,-149.2,-PI/2],[-203.25,-150.3,PI/2],[-201,-145.4,.5]])if(on(.8))seat(x,z,ry,{y:12.87,h:.47,d:0,rx:1e-9});   // the hair of tilt spares them the inside-a-wall check below: the solid under the roof reaches rail height
  // talk outside the Diana's lobby, by Milstein's doors, on the court and at the top of the stepped lawns
  for(const[x,z,n]of[[-176.6,-199,4],[-177.8,-203.6,3],[-174.9,-194.6,2],[-180.4,-190.4,3],[-186.1,-161.8,2],[-177.2,-126.4,3],[-187.6,-128.6,2],[-168.6,-126.2,2],[-190.2,-199.6,3],[-193,-237.4,2]])ring(x,z,n);
  for(const[x,i]of[[-181.3,-212.38],[-180.5,-212.38],[-178,-220.68],[-177.1,-220.68],[-180.2,-229.48],[-177.6,-237.18]])if(on(.9))B({x,y:gy(x,i+.8)+.15,z:i+.02,ry:PI,clip:pk(['sitstep','sitsteplook','sitstepthink']),pr:bag(.4,.45,.05,.18)});   // on the low concrete walls, feet on the grass

  // Barnard Hall: the granite steps, sat on from the outer bays so the doors stay clear, and talk at their foot and under the columns
  {const st=(z,i)=>B({x:-172.85+1.75*(i+.35)/6-.08,y:.76-.96*(i+.5)/6-.1,z,ry:-PI/2+(rn()-.5)*.4,clip:pk(['sitstep','sitsteplook','sitsteplook','sitstepthink']),pr:rn()<.25?[...lap]:rn()<.4?[['cup',-.3,.155,-.02]]:bag(.4,.44,.02,.32)});
   for(const[z,i]of[[-107.3,2],[-104.6,1],[-103.9,1],[-102.6,3],[-94,2],[-93.3,2],[-91.9,1]])if(on(.95))st(z,i);
   ring(-174.05,-103.1,2,{y:.76});ring(-174.05,-93.3,2,{y:.76});ring(-168.6,-91,3);ring(-168.6,-105.8,2);ring(-168.9,-74.6,2)}
  if(on())seat(-167.7,-77.8,PI,{h:.48,d:0});if(on())seat(-165.2,-74.1,-PI/2,{h:.48,d:0});
  // the tour: a guide in Barnard blue with their back to the hall and visitors in an arc, on the north side of the court so the way through the gate is free
  {const gx=-168,gz=-101.6;B({x:gx,y:gy(gx,gz),z:gz,ry:face(gx,gz,gx+3,gz),clip:'present',av:8,h:-1.9,sp:.9});
   for(let k=0;k<13*Math.max(K,.5);k++){const row=k<5?0:k<9?1:2,i=k<5?k-2:k<9?k-6.5:k-10.5,a=i*(row?.3:.36)+(rn()-.5)*.08,r=2.5+row*.95+rn()*.25,x=gx+Math.cos(a)*r,z=gz+Math.sin(a)*r;B({x,y:gy(x,z),z,ry:face(x,z,gx,gz)+(rn()-.5)*.25,clip:pk(['listen','listen','nod','look','idle','photo']),pr:rn()<.35?worn():[],av:k%6===3?AV.prof:k%3===1?pk(AV.men):undefined})}}
  B({av:AV.guard,h:0,x:-156.3,y:gy(-156.3,-101.5),z:-101.5,ry:-PI/2,clip:'look'});
  // a picture with the Greek Games torch-bearer
  if(on()){B({x:-168.3,y:gy(-168.3,-116.2),z:-116.2,ry:face(-168.3,-116.2,-165,-116),clip:'photo',pr:worn()});B({x:-165.5,y:gy(-165.5,-115.3),z:-115.3,ry:face(-165.5,-115.3,-168.3,-116.2),clip:'wave'})}

  // the Milbank courtyard: benches, the loggia, the brick walk in from 119th Street
  for(const s of[-1,1]){pew(-184.25+s*10,-271.75,0,.6);pew(-184.25+s*9,-261.95,PI,.6);pew(-184.25+s*12.6,-261.95,PI,.4)}
  for(const[x,z,n]of[[-184.3,-274.2,3],[-194,-274.4,2],[-179.4,-245,3],[-191.6,-245.2,2],[-168.2,-240.3,2],[-179.1,-262.6,2]])ring(x,z,n);
  // the Quad: teak benches, tables on the brick, the terraces and steps of Brooks and Hewitt
  for(const z of[-51.4,-46.6,-33.6,-30.6])pew(-196.9,z,PI/2,.5);for(const x of[-191.6,-177.2,-174.6])pew(x,-28.2,PI,.5);
  for(const[x,z,a,n]of[[-194.9,-49,.4,2],[-192.8,-51.8,1.2,3],[-193.2,-47.2,2,2],[-187.2,-50.6,.3,4],[-183,-48.4,1,3],[-180.8,-51.2,.8,3]])table(x,z,evenly(a,n),.6);
  for(const[x,z,n]of[[-184.8,-31.4,3],[-175.6,-50.2,3],[-184.9,-40.4,2],[-172,-55.4,2],[-200.2,-44.6,2],[-176.4,-23.6,2]])ring(x,z,n);
  for(const[x,z,ry]of[[-190.9,-37.6,1.3],[-189.9,-36.2,.2],[-179.4,-43.6,-2]])if(on())B({x,y:gy(x,z),z,ry,clip:pk(['sitlawnlook','sitlawnthink']),pr:rn()<.5?[...lap]:bag(.6)});
  for(const[z,i]of[[-41.4,2],[-40.7,2],[-38,1]])if(on(.9))B({x:-199.1+1.6*(i+.35)/5-.08,y:.9-.6*(i+.5)/5-.08,z,ry:-PI/2,clip:pk(['sitstep','sitsteplook']),pr:bag(.4,.44,.02,.3)});
  // waiting for the bus by Milbank
  if(on())seat(-148.73,-268.9,PI/2,{h:.5,d:0});if(on())seat(-148.73,-267.9,PI/2,{h:.5,d:0});for(const[x,z,c2]of[[-148,-272.3,'text'],[-147.9,-265.8,'look'],[-148.4,-264.9,'idle']])if(on())B({x,y:gy(x,z),z,ry:-PI/2+(rn()-.5)*.6,clip:c2,pr:worn()});

  // walkers: [points, half width, how many]. The old straight line up x=-160 ran through the Diana; its walkers now use these too
  const BR=[[[-150.5,-97.2],[-157,-97.2],[-169.8,-98.2],[-173.9,-98.2],.9,9],                                                    // main gate to the doors of Barnard Hall
   [[-150.5,-97.2],[-157,-97],[-167.5,-96.4],[-170.3,-100],[-170.3,-109],[-171,-111],[-171,-125.3],[-174,-126.6],[-184.3,-127.6],[-184.3,-160.6],[-188.4,-160.7],.8,10],   // gate, along the front of the hall, up the walk to Milstein
   [[-184.3,-126.6],[-184.3,-196],[-184.9,-206.8],[-184.9,-238.6],[-184.2,-243.4],[-151,-242.4],1,14],                               // the whole brick walk, down the stepped path and out to 119th Street
   [[-184.3,-150],[-184.3,-198],[-178.5,-200.9],[-173.4,-200.9],1,6],                                                              // to the Diana's lobby
   [[-151,-242.4],[-184.2,-244.4],[-184.2,-251],[-189.4,-256],[-189.4,-270.5],[-184.25,-270.5],[-184.25,-275],.35,5],               // 119th Street gate, round the garden to the loggia
   [[-170.3,-98],[-170.3,-88],[-171.9,-84.5],[-171.9,-71.4],[-179.3,-69],[-179.3,-55.6],[-186,-54.9],.6,6],                                         // Barnard Hall to the Quad through the low wing
   [[-179.3,-55.6],[-194.2,-55.4],[-194.2,-40.3],[-197,-39.7],[-200,-39.7],.18,4],                                                 // to Hewitt's door
   [[-152.5,-39.7],[-168.8,-39.7],[-170.6,-38.2],[-172.7,-35.4],[-176,-34.6],[-184,-31.6],[-184,-22.8],.5,4],                                        // from Broadway through the gate passage to Brooks' porch
   [[-218.3,-290],[-218.3,-6],[-215.4,-4],[-158,-4],[-151.4,-4],.6,9]].map(a=>[route(a.slice(0,-1)),a.at(-1)]);                       // round by Claremont Avenue and 116th Street
  const ln=BR.reduce((s,b)=>s+b[1],0),deal=q=>{q*=ln;for(const[r,n]of BR){if(q<n)return r;q-=n}return BR[0][0]};
  // the Broadway pavement: one lane between the fence and booth on one side and trees, stairs and bus shelter on the other
  const bw=route([[-151,-290],[-151,-246],[-151.4,-236],[-151.4,-6],[-150.7,8],[-150.7,300],.6]);
  for(const w of W){const p=w.R.r[0];if(p[0]===-160){w.R=deal(rn());w.t=rn()*w.R.len;w.o=(rn()-.5)*2*w.R.w}else if(p[0]===-148){w.R=bw;w.t=Math.min(w.t,bw.len);w.o=Math.max(-.7,Math.min(.7,w.o*.45))}}
  for(const[R,n]of BR)for(let i=0;i<Math.max(1,Math.round(n*(coarse?.25:1)));i++){const s=1.1+rn()*.45,m=rn(),d=rn()<.5?-1:1,t=rn()*R.len,o=(rn()-.5)*2*R.w,mk=(o,pr)=>W.push({a:B({x:0,y:0,z:0,clip:pr[0]?.[0]==='cup'?'torch':'walk',sp:s/1.3,pr}),R,t,s,d,o,y:null,f:0,av:0});
   mk(o,m<.55?worn():m<.68?[['cup',.27,1.38,-.4]]:[]);if(!coarse&&R.w>=.8&&rn()<.3)mk(o>0?o-.75:o+.75,rn()<.5?worn():[])}
 }
 {const ws=new Set(W.map(w=>w.a)),low=a=>!/^sit/.test(a.clip)&&a.av!==AV.prof&&[[0,0],[.22,0],[-.22,0],[0,.22],[0,-.22]].some(([u,v])=>solidAt(a.x+u,a.y+.35,a.z+v)),bad=A.ag.filter(a=>!ws.has(a)&&!a.rx&&(solidAt(a.x,a.y+.9,a.z)||low(a)));A.remove(bad)}const moments=makeMoments(c);return{base,walkers:W,moments,api:c.api,count:()=>A.ag.length}}
