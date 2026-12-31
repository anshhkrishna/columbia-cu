// The Scholars' Lion (see parts/uris.js, which places it): blended rounds measured from photographs, skinned, then tinted
// as weathered bronze. Nothing here touches three.js or the page, so it runs on a worker thread: see kit.js sculpt().
import {vnormals} from './util.js';
const P=Math.PI,range=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
export function lion(){
 // [x,y,z,r, x2,y2,z2,r2]: x forward, y up, z to the side
 const body=[[.2,.9,0,.33,-.6,.98,0,.255],[-.6,.98,0,.25,-.78,.88,0,.27],
  [.27,.72,.17,.19,.35,.34,.18,.112],[.35,.34,.18,.105,.42,.1,.18,.08],[.42,.07,.18,.1,.56,.05,.18,.085],
  [.2,.7,-.17,.18,.17,.36,-.18,.11],[.17,.36,-.18,.1,.17,.1,-.18,.078],[.17,.07,-.18,.095,.31,.05,-.18,.085],
  [-.73,.76,.15,.21,-.63,.45,.17,.13],[-.63,.45,.17,.12,-.74,.3,.17,.08],[-.74,.3,.17,.078,-.67,.08,.17,.075],[-.67,.06,.17,.09,-.52,.05,.17,.08],
  [-.82,.74,-.15,.2,-.86,.5,-.17,.13],[-.86,.5,-.17,.115,-1.02,.33,-.17,.078],[-1.02,.33,-.17,.075,-.95,.08,-.17,.075],[-.95,.06,-.17,.088,-.8,.05,-.17,.08],
  [-.84,1.1,0,.07,-1.0,1.16,0,.052],[-1.0,1.16,0,.052,-1.14,1.07,0,.046],[-1.14,1.07,0,.046,-1.2,.88,0,.042],[-1.2,.88,0,.042,-1.14,.64,0,.042],[-1.14,.64,0,.045,-1.03,.46,-.04,.062]],
 face=[[.7,1.5,0,.24,.87,1.45,0,.2],[.86,1.4,.07,.125,1.1,1.3,.07,.088],[.86,1.4,-.07,.125,1.1,1.3,-.07,.088],[.92,1.5,0,.085,1.16,1.385,0,.05],
  [1.17,1.385,.035,.038,1.205,1.36,.022,.028],[1.17,1.385,-.035,.038,1.205,1.36,-.022,.028],
  [.9,1.585,.18,.055,1.0,1.565,.07,.05],[.9,1.585,-.18,.055,1.0,1.565,-.07,.05],[.78,1.34,.17,.12,.95,1.31,.14,.07],[.78,1.34,-.17,.12,.95,1.31,-.14,.07],
  [.74,1.14,.05,.13,1.07,1.07,.04,.058],[.74,1.14,-.05,.13,1.07,1.07,-.04,.058],[.62,1.62,.27,.1,.58,1.7,.31,.075],[.62,1.62,-.27,.1,.58,1.7,-.31,.075]],
 mane=[[.52,1.36,0,.42,.3,1.3,0,.4],[.5,1.02,0,.38,.36,.82,0,.3],[.74,.94,0,.19,.62,.72,0,.15],[.35,1.36,0,.3,-.05,1.14,0,.19],[1.02,1.02,0,.04,.92,.88,0,.09],[.94,1.0,.1,.05,.84,.84,.12,.1],[.94,1.0,-.1,.05,.84,.84,-.12,.1],
  ...range(0,2*P*11/12,12).map(t=>[.7,1.35+.33*Math.sin(t),.31*Math.cos(t),.13,.42,1.33+.36*Math.sin(t),.33*Math.cos(t),.165])];
 const cone=(x,y,z,c)=>{const dx=c[4]-c[0],dy=c[5]-c[1],dz=c[6]-c[2],t=Math.max(0,Math.min(1,((x-c[0])*dx+(y-c[1])*dy+(z-c[2])*dz)/(dx*dx+dy*dy+dz*dz)));return Math.hypot(x-c[0]-dx*t,y-c[1]-dy*t,z-c[2]-dz*t)-c[3]-(c[7]-c[3])*t};
 const mix=(L,x,y,z,k)=>{let d=9;for(const c of L){const e=cone(x,y,z,c),h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k/4}return d};
 const toes=(x,y,z)=>y<.13&&Math.abs(z)>.05?.01*Math.cos((Math.abs(z)-.175)*75)*Math.min(1,(.13-y)*14):0;
 const sdf=(x,y,z)=>{
  const a=mix(body,x,y,z,.09)+toes(x,y,z)+.006*Math.sin(19*x+3*Math.sin(11*y+4*z))*Math.sin(17*y+5*z)+.007*Math.sin(x*42+y*9)*Math.max(0,1-Math.abs(x+.15)*3),q0=Math.abs(z),mouth=cone(x,y,z*.62,[1.3,1.165,0,.085,.96,1.195,0,.045]),socket=Math.hypot(x-1.03,y-1.49,q0-.13)-.055,
   f=Math.min(Math.max(mix(face,x,y,z,.032),-mouth,-socket,.014-Math.hypot(x-1.232,y-1.355,q0-.03)),Math.hypot(x-.985,y-1.487,q0-.126)-.038);
  let m=mix(mane,x,y,z*.98,.1);
  // locks: ridges that sweep back and down from the face, broken up along their length
  if(Math.abs(m)<.15){const fade=Math.min(1,Math.max(0,f*8+.1)),az=Math.sqrt(z*z+.006),r=Math.hypot(y-1.36,az),q=Math.atan2(y-1.36,az),w=x*6;
   m+=fade*(.034*Math.sin(15*q+w+2.4*Math.sin(7*r+x*5))+.022*Math.sin(26*r-5*q+w+3*Math.sin(4*q+x*9))+.014*Math.sin(37*q-11*r+x*17))}
  const h=Math.max(.07-Math.abs(a-m),0)/.07,d=Math.min(a,m)-h*h*.07/4;return Math.min(d,f)};
 // naive surface nets: one vertex in every cell the surface crosses
 const e=.022,o=[-1.32,-.05,-.57],N=[121,95,53],at=(i,j,k)=>(k*N[1]+j)*N[0]+i,F=new Float32Array(N[0]*N[1]*N[2]),V=new Map(),pos=[],ix=[];
 // measure blocks of five first, and fill in only those the surface can reach
 for(let k=0;k<N[2];k+=5)for(let j=0;j<N[1];j+=5)for(let i=0;i<N[0];i+=5){
  const d=sdf(o[0]+(i+2)*e,o[1]+(j+2)*e,o[2]+(k+2)*e),near=Math.abs(d)<e*4+.1;
  for(let c=k;c<Math.min(k+5,N[2]);c++)for(let b=j;b<Math.min(j+5,N[1]);b++)for(let a=i;a<Math.min(i+5,N[0]);a++)F[at(a,b,c)]=near?sdf(o[0]+a*e,o[1]+b*e,o[2]+c*e):d;
 }
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<N[0]-1;i++){
  let n=0,x=0,y=0,z=0;
  for(let q=0;q<8;q++)for(const ax of[1,2,4])if(!(q&ax)){
   const g=c=>F[at(i+(c&1),j+(c>>1&1),k+(c>>2))],u=g(q),v=g(q|ax);
   if(u<0!==v<0){const t=u/(u-v);n++;x+=(q&1)+(ax===1?t:0);y+=(q>>1&1)+(ax===2?t:0);z+=(q>>2)+(ax===4?t:0)}
  }
  if(n){V.set(at(i,j,k),pos.length/3);pos.push(o[0]+(i+x/n)*e,Math.max(0,o[1]+(j+y/n)*e),o[2]+(k+z/n)*e)}
 }
 const D=[1,N[0],N[0]*N[1]];
 for(let k=1;k<N[2]-1;k++)for(let j=1;j<N[1]-1;j++)for(let i=1;i<N[0]-1;i++){
  const c=at(i,j,k);
  for(let ax=0;ax<3;ax++){
   const u=F[c],v=F[c+D[ax]];if(u<0===v<0)continue;
   const p=D[(ax+1)%3],q=D[(ax+2)%3],A=V.get(c),B=V.get(c-p),E=V.get(c-p-q),G=V.get(c-q);
   if(u<0)ix.push(A,B,E,A,E,G);else ix.push(A,E,B,A,G,E);
  }
 }
 const PF=new Float32Array(pos),NN=vnormals(PF,ix);
 // Weathered bronze: pale runs down the parts the rain reaches, near-black in the hollows and under the belly
 const N3={getX:i=>NN[i*3],getY:i=>NN[i*3+1],getZ:i=>NN[i*3+2]},tint=[],near=new Map();
 // how far each vertex stands out from its neighbours tells hollows from ridges
 for(let i=0;i<ix.length;i+=3)for(let k=0;k<3;k++){const a=ix[i+k],b=ix[i+(k+1)%3],o=near.get(a)||[0,0];
  o[0]+=(pos[b*3]-pos[a*3])*N3.getX(a)+(pos[b*3+1]-pos[a*3+1])*N3.getY(a)+(pos[b*3+2]-pos[a*3+2])*N3.getZ(a);o[1]++;near.set(a,o)}
 for(let i=0;i<pos.length/3;i++){
  const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],o=near.get(i)||[0,1],hollow=o[0]/o[1]*150;
  const n=.6*Math.sin(x*17+6*Math.sin(y*7+z*5)+3*Math.sin(x*5+y*13))+.7*Math.sin(z*19+x*9+5*Math.sin(y*8+x*4))+.7*Math.sin(x*67+z*53+y*9)+.5*Math.sin(x*118-z*97);
  const wet=Math.max(0,Math.min(1,.22+N3.getY(i)*.42+n*.16-hollow*.3)),dim=Math.max(.22,Math.min(1.15,.8+N3.getY(i)*.25-hollow*.35));
  const eye=Math.hypot(x-1.02,y-1.487,Math.abs(z)-.128),maw=cone(x,y,z*.62,[1.2,1.165,0,.08,.96,1.195,0,.05]);
  const D=dim*Math.min(1,Math.max(.12,maw*22),eye<.02?.12:1);
  tint.push((.062+.15*wet)*D,(.06+.185*wet)*D,(.04+.145*wet)*D);
 }
 return{P:PF,N:NN,C:new Float32Array(tint),I:new Uint32Array(ix)}}
