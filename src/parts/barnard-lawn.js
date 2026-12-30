// Lehman Lawn and the central walks of Barnard: the red brick walk beside the Milstein Center, the lawn itself,
// the Diana Center's terrace, the planting beds on both sides, the lamp columns, lawn chairs and café tables.
// Positions are measured from the 2024 orthophoto; the look follows photographs taken in 2018 and 2020.
import {THREE,add,prism,box,cyl,tube,bar,solid,inst,M4,far,concrete,dkb,iron,dark,globe,stone,plain,pmat,terrain} from '../kit.js';
const Y=-1.1;                 // walk, lawn and terrace share one level: the lawn is flush with the brick
const WX=-181.6,BX=-187,MX=-189.3;   // east and west edges of the brick walk, and the foot of Milstein's wall
const SZ=-128.7;              // south edge of the lawn
const TX=-168.3,TZ=-172.6;    // west and south edges of the Diana terrace
const EX=-157;                // east limit of this part (the Broadway fence and hedge are barnard-gates)
const LZ=[-129.1,-142.2,-155.1,-168];   // the lamp columns along the lawn edge of the walk
const NZ=-194.8;              // north end of the brick walk and of the bed against Milstein (orthophoto)
const QX=-154.95,QZ=TZ;   // the terrace runs on to the fence in front of the Diana's last two doors
const TH=.16,TY=Y+TH;         // the cafe terrace stands a low step above the lawn
const FAR=150;                // chairs, flowers and other small things stay drawn out to this distance
// west edge of the Broadway-side planting bed at a given z (it bulges out under the big trees at the south end)
const EDGE=[[-172.6,-159],[-165,-159.2],[-162,-159.5],[-156,-159.5],[-150,-160.3],[-142,-161.5],[-136,-163],[-131,-167],[SZ,-168.6],[-127.1,-168.4],[-126.9,-166],[-125.2,-165.6],[-124,-162.2]];
const edge=z=>{for(let i=1;i<EDGE.length;i++)if(z<=EDGE[i][0]){const[a,p]=EDGE[i-1],[b,q]=EDGE[i];return p+(q-p)*(z-a)/(b-a)}return-170};

// the surveyed ground here still has the pit dug for the Milstein Center in it: make it the level green it is
export const level=[[-190,-178,EX,-124,Y],
 // the next row of height points north (z -180) decides how the last three metres of this part lie: lift the walk and lawn there to the same level,
 // and stop short of the Diana's lower café terrace
 [-185,-180,-180,-180,Y,'max'],[-175,-180,-175,-180,-1.45,'max']];

export function paint(g,{R,poly,line,Gs,Br,Cn}){
 R(Br,-190,-178,EX,-124);                                                                  // brick walk and the brick court north of Barnard Hall
 poly([[WX,-178],[TX,-178],[TX,TZ],[EX,TZ],[EX,-124],[-170,-124],[-170,SZ],[WX,SZ]]);g.fillStyle=Gs;g.fill();   // the lawn and the bed along Broadway
 R(Cn,TX,-178,EX,TZ);                                                                      // Diana terrace: pale concrete pavers
 R(Br,-197.2,-124.2,-172.2,-121.7);
 R(Gs,MX,-178,BX,-164.5);R(Gs,MX,-157,BX,-138.3);                                            // beds against Milstein (under the mulch)
 R(Gs,-180,-125,-172.4,-124);                              // the planted strip by Barnard Hall
}

// the raised cafe terrace, walkable; its concrete is drawn in build()
export const slabs=[{x0:TX,x1:EX,z0:-178.6,z1:TZ,y0:Y+TH,look:1},{x0:EX,x1:QX,z0:-178.6,z1:QZ,y0:Y+TH,look:1},...Array.from({length:17},(_,i)=>{const z=-178-i;return{x0:TX+(z-.5+178)*(2.6/17),x1:-166.6,z0:z-1,z1:z,y0:Y+TH,look:1}})];
export const places=[
 ['Lehman Lawn',-171,-150,22,'The green heart of Barnard. It is named for Lehman Hall, the 1959 library that stood along its west side until the Milstein Center replaced it in 2018.'],
 ['The Barnard magnolia',-158.6,-171.8,6,'Barnard\'s best-loved tree was moved about 30 feet to this side of the lawn in November 2015, to make room for the Milstein Center. Cuttings taken before the move were rooted in the college greenhouse.'],
];
export const stops=[['Lehman Lawn',-176,-127,0]];
// the two big trees at the south end (trunks placed from their shadows)
export const trees=[[-166,-130.6,15,0],[-159.6,-127.8,12,3]];

// ---- materials, made once
const mulch=stone(3,'#4d4036',{scale:.8,k:.9,bump:.9}),LF=(c)=>stone(7,c,{scale:.9,k:.9,bump:1.2}),yew=LF('#4a5f2d'),sage=LF('#66783f'),holly=LF('#4a6238'),magL=LF('#77793a'),twig=LF('#36461f'),
 bark=stone(3,'#6d6458',{scale:.9,k:.9,bump:.9}),pole=plain('#17191a',.45,.6,'lawnpole'),mt=c=>plain(c,.8,0,'lawnmatt'),tuft=mt('#3a5530'),leafy=mt('#4f6a2c'),blue=mt('#5b7f9f'),steel=mt('#3b3a37'),recyc=mt('#1f4f8a'),
 fl=['#d8467f','#ece7e2','#a52a72','#e58fb0'].map(mt),lf=['#a8742a','#8a5a22','#b9952f'].map(mt),deck=stone(3,'#8f806c',{scale:.9,k:.6}),jnt=mt('#8b867b'),pave=stone(3,'#b9b4a8',{k:.6,bump:.5}),cafe=pole;
// the walk's own brickwork, laid over the plain ground paving: running bond, with the courses along the walk at the sides and across it in the
// middle, two pale worn lines between, and a soldier course at every edge. It fades into the neighbours' paving at both ends.
const walkM=pmat('lawnbrick',{params:{color:'#ffffff',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2},body:`
 vec2 p=vWP.xz;float inW=step(p.x,${(WX+.05).toFixed(2)}),mid=inW*step(-185.7,p.x)*step(p.x,-183.1),sd=inW*step(${BX.toFixed(2)},p.x)*(1.-mid);
 float edge=max(inW*step(${(WX-.2).toFixed(2)},p.x),(1.-inW)*step(p.y,${(SZ+.2).toFixed(2)}));
 vec2 b=mix(p,p.yx,max(sd,0.));if(edge>.5)b=inW>.5?p:p.yx;b/=vec2(.203,.102);float row=floor(b.y);b.x+=.5*mod(row,2.)*(1.-edge);
 vec2 f=abs(fract(b)-.5),w=fwidth(b)+.0001;float near=smoothstep(.7,.2,max(w.x*.5,w.y));
 float jt=max(smoothstep(.478-w.x,.488,f.x),smoothstep(.455-w.y,.475,f.y))*near;float h=h21(vec2(floor(b.x),row)+3.7);
 float big=vn(p*.35),wear=inW*(exp(-39.*(p.x+185.7)*(p.x+185.7))+exp(-21.*(p.x+183.1)*(p.x+183.1)));
 vec3 c=mix(vec3(.205,.083,.060),vec3(.275,.122,.088),mix(.45,h,near))*(.86+.24*big);c=mix(c,vec3(.33,.165,.125),mid*.4);
 c=mix(c,vec3(.36,.24,.19),clamp(wear,0.,1.)*(.3+.3*vn(p*vec2(3.,.8))));c=mix(c,vec3(.19,.13,.10),jt*.75);c*=mix(1.,.86,edge);
 gAlb=c;gR=.86;diffuseColor.a=.94*(p.x>-172.5?smoothstep(-124.,-126.5,p.y):1.);`});
const pool=pmat('lawnpool',{params:{color:'#000000',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,roughness:1},vDecl:'varying vec2 vU;',vMain:'vU=uv;',decl:'varying vec2 vU;',body:`float pd=length(vU-.5)*2.;diffuseColor.a=uNight*pow(max(0.,1.-pd),1.5)*.2;gE=vWP.x<${(WX+.03).toFixed(2)}?vec3(.95,.5,.34):vec3(.5,.56,.24);`});

// a loose leafy shrub, 1 wide and 1 high: six rough lobes (core) under n pointed leaves. Returns [core, leaves]. d: 1 finer core, 0 coarse.
function shrub(seed,n,leaf,d=1){let s=seed*7919+1;const r=()=>(s=s*16807%2147483647)/2147483647,B=[[0,.42,0,.36,.4]];for(let i=0;i<5;i++){const a=i*1.26+r()*.6,q=.2+r()*.1;B.push([Math.cos(a)*.26,.25+r()*.45,Math.sin(a)*.26,q,q*1.1])}
 const k=.88,C=[],P=[],N=[],v=new THREE.Vector3(),t=new THREE.Vector3(),q=new THREE.Vector3(),tot=B.reduce((s,b)=>s+b[3]*b[3],0);
 for(const b of B){const g=new THREE.IcosahedronGeometry(1,d).scale(b[3]*k,b[4]*k,b[3]*k);g.translate(b[0],b[1],b[2]);C.push(...g.attributes.position.array)}
 for(const b of B){const m=Math.round(n*b[3]*b[3]/tot);for(let i=0;i<m;i++){const y=1-(i+.5)/m*1.72,e=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996+b[0]*9;v.set(Math.cos(a)*e,y,Math.sin(a)*e);
  const c=[b[0]+v.x*b[3]*.86,b[1]+v.y*b[4]*.86,b[2]+v.z*b[3]*.86];if(c[1]<.03||B.some(o=>o!==b&&Math.hypot((c[0]-o[0])/o[3],(c[1]-o[1])/o[4],(c[2]-o[2])/o[3])<k-.06))continue;
  q.set(r()-.5,r()*.9-.15,r()-.5).addScaledVector(v,.42).normalize();t.crossVectors(q,v).normalize().multiplyScalar(leaf*.42);q.multiplyScalar(leaf*(1+r()));
  const at=(f,g)=>[c[0]+q.x*f+t.x*g,c[1]+q.y*f+t.y*g,c[2]+q.z*f+t.z*g];P.push(...c,...at(.45,1),...at(1,0),...c,...at(1,0),...at(.45,-1));v.y+=.35;v.normalize();for(let j=0;j<6;j++)N.push(v.x,v.y,v.z)}}
 const g=new THREE.BufferGeometry(),l=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();
 l.setAttribute('position',new THREE.Float32BufferAttribute(P,3));l.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return[g,l]}

export default function build(){
 const rnd=(()=>{let s=20241;return()=>(s=s*16807%2147483647)/2147483647})();
 // a tilted board: centre p, yaw ry, then pitch rx about its own long axis
 const brd=(w,h,d,m,p,ry,rx=0)=>{const e=box(w,h,d,m,p[0],p[1]-h/2,p[2]);e.rotation.set(rx,ry,0,'YXZ');return e};
 // a sheet laid on the ground between x0(z) and x1 for each row [z,x0,x1]
 const sheet=(rows,m,dy=.06,N=8)=>{const P=[],I=[];for(const[z,a,b]of rows)for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;P.push(x,terrain(x,z)+dy,z)}
  for(let r=0;r<rows.length-1;r++)for(let i=0;i<N;i++){const k=r*(N+1)+i;I.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)}
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();return add(q,m,0,0,0,{noShadow:true})};
 // shrubs collected by kind, [x,y,z,turn,width,height,depth]; drawn at the end
 const SH={yew:[],sage:[],low:[],tall:[],mag:[]},bush=(k,x,z,r,h)=>SH[k].push([x,terrain(x,z)-h*.17,z,rnd()*6,r*2,h*1.17,r*2*(.85+rnd()*.3)]);

 // ---- beds against the Milstein Center: mulch planted with a grid of sedge tufts, 
 //      drifts of pink, white and magenta flowers along the walk, and the long bench set into the south bed beside the doors
 {const SD=new THREE.OctahedronGeometry(1),T=[],M=[],F=[[],[],[],[]],BN=NZ+.9,BZ=[-156.9,-151.4];
  // one tuft: twenty arching blades, both faces
  const TG=(()=>{const P=[],N=[],n=20;for(let k=0;k<n;k++){const a=k*2.39996,c=Math.cos(a),q=Math.sin(a),w=.016,l=.05+.17*k/n,h=.24-.1*k/n+.03*(k%3),bx=-q*w,bz=c*w,mx=c*l*.55,mz=q*l*.55,tx=c*l*1.35,tz=q*l*1.35;
    P.push(bx,0,bz,-bx,0,-bz,mx,h,mz,-bx,0,-bz,bx,0,bz,mx,h,mz,mx+bx*.7,h,mz+bz*.7,mx-bx*.7,h,mz-bz*.7,tx,h*.72,tz,mx-bx*.7,h,mz-bz*.7,mx+bx*.7,h,mz+bz*.7,tx,h*.72,tz);for(let i=0;i<12;i++)N.push(c*.35,.9,q*.35)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g})();
  for(const[z0,z1]of[[BN,-164.5],[-157,-138.3]]){const len=z1-z0,zc=(z0+z1)/2,bench=z0===-157;
   box(BX-MX-.02,.07,len,mulch,(BX+MX)/2-.01,Y,zc,{noShadow:true});
   far(FAR,()=>{box(.02,.085,len,steel,BX+.02,Y,zc);});
   [-189,-188.72,-188.15,-187.8,-187.45].forEach((x,r)=>{for(let z=z0+.45+(r%2)*.42;z<z1-.3;z+=.84){if(bench&&x>-187.6&&z>BZ[0]-.3&&z<BZ[1]+.3)continue;const k=.8+rnd()*.5;
     T.push([x+(rnd()-.5)*.1,Y+.06,z+(rnd()-.5)*.12,rnd()*6,k,k*(.9+rnd()*.4),k])}});
   for(let z=z0+.18;z<z1-.15;z+=.2+rnd()*.08){if(bench&&z>BZ[0]-.25&&z<BZ[1]+.25)continue;const k=Math.floor((z-z0)/2.1+rnd()*.6)%4,x=BX-.2+rnd()*.08;M.push([x,Y+.06,z,rnd()*6,.62,.55,.62]);
    for(let i=0;i<11;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*.13,r=.013+rnd()*.012;F[rnd()<.85?k:(k+1)%4].push([x+Math.cos(a)*d,Y+.17+rnd()*.06-d*.3,z+Math.sin(a)*d,0,r,r*.7,r])}}}
  far(FAR,()=>{const t=inst(TG,tuft,T);t.castShadow=false;inst(TG,leafy,M).castShadow=false;F.forEach((L,k)=>{const o=inst(SD,fl[k],L);o.castShadow=false})});
  // the bench: a dark steel plinth with a top of weathered hardwood boards
  {const zc=(BZ[0]+BZ[1])/2,len=BZ[1]-BZ[0];box(.36,.39,len-.12,dkb,BX-.23,Y,zc);for(let i=0;i<4;i++)box(.105,.05,len,deck,BX-.395+i*.11,Y+.39,zc);solid(BX-.46,BX,BZ[0],BZ[1],Y-1,Y+.45)}
  solid(MX,BX,BN,-164.5,Y-1,Y+.5);solid(MX,BX,-157,-138.3,Y-1,Y+.5)}

 // ---- the brickwork of the walk, the apron at Milstein's doors and the court, a centimetre over the ground
 {const g=(x0,z0,x1,z1)=>{const e=add(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),walkM,(x0+x1)/2,Y+.012,(z0+z1)/2,{noShadow:true})};
  g(BX,NZ,WX+.03,-124);g(-195.6,-138.25,BX,-125);g(-190,-125,BX,-124);g(MX+.9,-164.45,BX,-157.05);g(WX+.03,SZ-.03,-169.72,-125);g(-172.35,-125,-169.72,-124);g(WX+.03,-125,-180,-124)}

 // four pale stepping slabs from the court onto the grass, and the concrete pad at the court's east end
 for(const x of[-168.86,-167.14])box(1.7,.06,1.9,concrete,x,Y-.035,-125.85,{noShadow:true});
 for(let i=0;i<4;i++)box(.65,.06,.76,concrete,-174.08,Y-.035,-131.35+i*.8,{noShadow:true});

 // ---- lamp columns: slim black posts with a lit lens at the top, standing in the grass at the edge of the brick
 {  const o=inst(new THREE.CircleGeometry(8,32).rotateX(-Math.PI/2),pool,LZ.map(z=>[WX+.28,Y+.035,z]));o.castShadow=o.receiveShadow=false;o.renderOrder=2}   // the pool of light each one throws at night
 for(const z of LZ){const x=WX+.28;cyl(.062,.07,3.75,pole,x,Y,z,14);cyl(.09,.09,.05,pole,x,Y,z,14);cyl(.068,.068,.52,globe,x,Y+3.75,z,14);cyl(.074,.074,.1,pole,x,Y+4.27,z,14);cyl(.074,.074,.03,pole,x,Y+3.74,z,14);solid(x-.15,x+.15,z-.15,z+.15,Y-1,Y+4)}

 // ---- Broadway-side bed: mulch laid on the ground, big clipped evergreens, a low pale kerb where the lawn meets it
 {const rows=[];for(let z=TZ;z<-127.2;z+=1.2)rows.push([z,edge(z),EX]);for(const z of[-127.1,-126.9,-126,-125.2,-124.6])rows.push([z,edge(z),EX]);rows.push([-124,edge(-124),EX]);sheet(rows,mulch);
  // [x,z,radius,height,dark?]
  for(const[x,z,r,h,d]of[[-158.3,-167.6,1.1,1.5,1],[-160.4,-155.7,.75,1.1,1],[-158.4,-153.6,1.2,1.6,0],[-158.5,-150.6,1.5,2.4,1],[-158.6,-147.2,1.6,2.6,1],[-158.9,-143.6,1.7,2.7,0],[-159.2,-139.8,1.8,2.9,1],[-159.6,-136,1.9,3,1],[-161,-132.6,1.6,2.4,0],[-163.3,-130.4,1.3,1.9,1],[-165.2,-128.5,1.6,2.3,1],[-162.2,-126.2,1.4,2,0],[-158.8,-131.6,1.5,2.3,0],[-159.6,-165.6,1,1.3,0],[-158,-169.6,.9,1.3,0],[-158.6,-124.9,1.2,1.7,1]]){const X=Math.min(x,EX-.1-r);bush(d?'yew':'sage',X,z,r,h);if(z>-134)solid(X-r*.7,X+r*.7,z-r*.7,z+r*.7,Y-1,Y+h)}
  // lower shrubs along the lawn edge of the bed, in front of the big ones
  for(let z=-170.5;z<-125;z+=1.9+rnd()*2.2){if(z>-164.4&&z<-154.6||z>-127.6)continue;const x=Math.min(edge(z)+.75+rnd()*.5,EX-.9),r=.45+rnd()*.3;if(Math.hypot(x+166,z+130.6)<1.1||Math.hypot(x+158.6,z+171.8)<1.1)continue;bush('low',x,z,r,r*(1.1+rnd()*.5))}
  box(.3,.3,6.8,concrete,-159.9,Y-.08,-159.6);solid(-160.05,-159.75,-163,-156.2,Y-1,Y+.2);
  // a young conical evergreen, clothed to the ground (its shadow in the orthophoto makes it about 6 m tall)
  {const x=-157.9,z=-163;for(let i=0;i<13;i++){const t=i/12,R=1.05*(1-t),a=i*2.4,w=.5+1.35*(1-t);SH.low.push([x+Math.cos(a)*R*.35,terrain(x,z)-.05+t*4.9,z+Math.sin(a)*R*.35,a,w,1.35,w])}solid(x-.5,x+.5,z-.5,z+.5,Y-1,Y+4)}
  // ---- the tall broad evergreen by the fence, dark and leafy to the ground: its shadow covers a third of the lawn
  {const x=-157.6,z=-139.6,y=terrain(x,z);tube([[x,y-.2,z],[x+.15,y+4,z-.1],[x-.1,y+8.5,z+.1],[x+.1,y+13.6,z]],.2,bark);
   for(let i=0;i<46;i++){const t=(i+.5)/46,a=i*2.39996,h=1+t*12.6,R=(3.2*Math.pow(1-t,.6)+.25)*(.72+.42*rnd()),w=2.7-1.2*t,px=x+Math.cos(a)*R,pz=z+Math.sin(a)*R;
    SH.tall.push([px,y+h-.3,pz,a,w,w*.8,w]);if(i%3===0)bar([x,y+h-.6,z],[px,y+h+.3,pz],.06,bark,5)}solid(x-.35,x+.35,z-.35,z+.35,y-1,y+5)}
  // ---- the magnolia beside the Diana terrace: several stems from low down and a round crown
  {const x=-158.6,z=-171.8,y=terrain(x,z);for(let i=0;i<5;i++){const a=i*1.257+.4,c=Math.cos(a),s=Math.sin(a);tube([[x+c*.1,y-.1,z+s*.1],[x+c*.4,y+1.1,z+s*.4],[x+c*1,y+2.5,z+s*1],[x+c*1.25,y+3.7,z+s*1.25]],.055,bark,7)}cyl(.14,.2,.5,bark,x,y-.1,z,10);
   for(let i=0;i<24;i++){const t=(i+.5)/24,v=1-t*1.75,e=Math.sqrt(1-v*v),a=i*2.39996,R=1.75*(.85+.25*rnd()),w=1.25+rnd()*.4;SH.mag.push([x+Math.cos(a)*e*R,y+2.75+v*1.6,z+Math.sin(a)*e*R,a,w,w*.85,w])}solid(x-.3,x+.3,z-.3,z+.3,y-1,y+3)}
  solid(-159.2,EX,-169,-134,Y-1,Y+1.4)}

 // ---- the strip of planting between the court and Barnard Hall
 {sheet([[-125,-180,-172.5],[-124.02,-180,-172.5]],mulch,.05,4);for(let x=-179.5;x<-176;x+=.95)bush('low',x,-124.5,.42,.7+rnd()*.25);bush('yew',-174.9,-124.9,.85,1.5)}

 // ---- Adirondack chairs on the grass, in the loose groups students drag them into
 {const chair=(x,z,ry)=>{const p=M4(x,z,ry),P=(a,b,c)=>p(a,Y+b,c);
   for(let i=0;i<5;i++)brd(.54,.02,.085,blue,P(0,.375-i*.027,.22-i*.1),ry,-.26);                    // seat slats
   [.74,.84,.9,.84,.74].forEach((h,i)=>brd(.09,h,.02,blue,P((i-2)*.105,.25+h/2*.9,-.23-h/2*.42),ry,-.44));   // fanned back
   for(const s of[-1,1]){brd(.13,.025,.66,blue,P(s*.34,.54,.02),ry);brd(.03,.53,.09,blue,P(s*.3,.265,.27),ry);brd(.03,.09,.95,blue,P(s*.265,.19,-.13),ry,-.4)}
   brd(.66,.07,.03,blue,P(0,.5,-.33),ry);brd(.5,.06,.02,blue,P(0,.66,-.42),ry,-.44);
   const a=p(-.35,0,-.6),b=p(.35,0,.35);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),Y-.5,Y+.5)};
  far(FAR,()=>{for(const[x,z,ry]of[[-176.4,-151.2,2.5],[-174.9,-151.6,3.6],[-174.2,-150,4.6],[-176.9,-149.6,1.3],[-169.8,-162.4,1.9],[-168.4,-161.7,4.2],[-169.3,-160.4,.2],[-174.8,-137.6,1.5],[-174.6,-136.2,1.75],[-165.3,-146.9,1.6],[-165.5,-145.5,1.4],[-165.1,-148.4,1.9],[-178.2,-166.8,1.57],[-178.3,-165.4,1.45]])chair(x,z,ry)})}

 // ---- Diana terrace: café tables and chairs
 {const Y=TY,table=(x,z,n,a0)=>{cyl(.36,.36,.025,cafe,x,Y+.72,z,20);cyl(.025,.025,.7,cafe,x,Y+.02,z,8);cyl(.21,.23,.025,cafe,x,Y,z,16);solid(x-.3,x+.3,z-.3,z+.3,Y-.5,Y+.75);
   for(let i=0;i<n;i++){const a=a0+i*6.283/n,cx=x+Math.sin(a)*.62,cz=z+Math.cos(a)*.62,p=M4(cx,cz,a+Math.PI);   // each chair faces the table
    box(.4,.02,.4,cafe,cx,Y+.44,cz,{ry:a});brd(.4,.34,.02,cafe,p(0,Y+.68,-.21),a+Math.PI,-.12);for(const[u,v]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])cyl(.011,.011,v<0?.84:.44,cafe,...p(u,Y,v),6)}};
  far(FAR,()=>{table(-164.9,-174.6,3,.4);table(-163,-175.3,2,1.2);table(-161.2,-176.6,2,2.6);table(-158.7,-176.8,3,0);table(-166.6,-176.4,2,.9)})}

 // ---- the terrace slab itself, one low step above the grass: it runs along the south end of the Diana and up its west wall to the lobby plaza
 {const P=[[TX,TZ],[EX,TZ],[EX,QZ],[QX,QZ],[QX,-178.6],[-166.75,-178.6],[-168.9,-195],[-170.9,-195],[TX,-178]],f=(d,h,y,m)=>prism(d.map(p=>[p[0],-p[1]]),h,m,0,y+h/2,0,{rx:-Math.PI/2});f(P,.5,Y+TH-.5,pave);
  far(FAR,()=>{for(let z=TZ-1.5;z>-178;z-=1.5)box(EX-TX,.006,.018,jnt,(EX+TX)/2,Y+TH,z,{noShadow:true});for(let z=TZ-3;z>-178;z-=1.5)box(QX-EX,.006,.018,jnt,(EX+QX)/2,Y+TH,z,{noShadow:true});for(const x of[EX,EX+1.5])box(.018,.006,QZ+178,jnt,x,Y+TH,(QZ-178)/2,{noShadow:true});for(let x=TX+1.5;x<EX-.2;x+=1.5)box(.018,.006,TZ+178,jnt,x,Y+TH,(TZ-178)/2,{noShadow:true});for(let z=-179.5;z>-195;z-=1.5){const a=TX+(z+178)*(2.6/17)+.02,b=-166.75+(z+178.6)*(2.15/16.4);box(b-a,.006,.018,jnt,(a+b)/2,Y+TH,z,{noShadow:true})}})}

 // ---- bins by the Milstein doors, and iron drain grates in the brick
 far(FAR,()=>{for(const[z,m]of[[-157.9,pole],[-158.55,recyc]]){cyl(.24,.22,.82,pole,-187.4,Y,z,14);cyl(.25,.25,.07,m,-187.4,Y+.82,z,14);cyl(.15,.15,.02,dark,-187.4,Y+.885,z,12)}solid(-187.7,-187.1,-158.9,-157.6,Y-.5,Y+.9)});
 far(FAR,()=>{for(const z of[-135.6,-161.4,-174.5])box(.45,.012,.45,iron,-184.3,Y+.012,z,{noShadow:true})});
 // ---- fallen leaves under the three trees
 {const C=[[],[],[]],g=new THREE.CircleGeometry(.055,5).rotateX(-Math.PI/2);
  for(const[x,z,R,n]of[[-166,-130.6,7,170],[-159.6,-127.8,4.5,90],[-158.6,-171.8,3.2,70]])for(let i=0;i<n;i++){const a=rnd()*6.283,d=R*Math.sqrt(rnd()),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(px>EX-.2||pz>-124.2||pz<-177.8||px<BX)continue;C[i%3].push([px,terrain(px,pz)+(px>edge(pz)?.075:.02),pz,rnd()*6,1,1,.6+rnd()*.5])}
  far(FAR,()=>C.forEach((L,i)=>{const o=inst(g,lf[i],L);o.castShadow=false}))}
 // ---- the shrubs, dark inside with the leaves over it
 for(const[k,g,m]of[['yew',shrub(11,1700,.047),yew],['sage',shrub(23,1700,.047),sage],['low',shrub(37,420,.095),holly],['tall',shrub(5,760,.075,0),holly],['mag',shrub(17,420,.12,0),magL]]){inst(g[0],twig,SH[k]);inst(g[1],m,SH[k]).castShadow=k==='mag'}
}
