// A solid made of rounded limbs melted together and skinned (the East Campus bronzes: see parts/east-campus-art.js).
// Nothing here touches three.js or the page, so it runs on a worker thread: see kit.js sculpt().
import {vnormals} from './util.js';
// L: [ax,ay,az,ra, bx,by,bz,rb, k?] capsules. A negative ra carves. h grid step, K blend width, ro surface lump height.
export function blob(L,h,K,ro=0){
 let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(const q of L)if(q[3]>0)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q[i]-q[3],q[4+i]-q[7]);hi[i]=Math.max(hi[i],q[i]+q[3],q[4+i]+q[7])}
 lo=lo.map(v=>v-3*h);const n=hi.map((v,i)=>Math.ceil((v+3*h-lo[i])/h)+1),[X,Y,Z]=n,F=new Float32Array(X*Y*Z).fill(3),at=(i,j,k)=>(k*Y+j)*X+i;
 for(const q of L){const cut=q[3]<0,ra=Math.abs(q[3]),rb=Math.abs(q[7]),kk=q[8]||K,m=Math.max(ra,rb)+kk+2*h,d=[q[4]-q[0],q[5]-q[1],q[6]-q[2]],dd=d[0]**2+d[1]**2+d[2]**2||1e-9,
   r=[0,1,2].map(i=>[Math.max(0,Math.floor((Math.min(q[i],q[4+i])-m-lo[i])/h)),Math.min(n[i]-1,Math.ceil((Math.max(q[i],q[4+i])+m-lo[i])/h))]);
  for(let k=r[2][0];k<=r[2][1];k++)for(let j=r[1][0];j<=r[1][1];j++)for(let i=r[0][0];i<=r[0][1];i++){
   const x=lo[0]+i*h-q[0],y=lo[1]+j*h-q[1],z=lo[2]+k*h-q[2],t=Math.max(0,Math.min(1,(x*d[0]+y*d[1]+z*d[2])/dd)),D=Math.hypot(x-t*d[0],y-t*d[1],z-t*d[2])-(ra+(rb-ra)*t),c=at(i,j,k),f=F[c],e=Math.max(kk-Math.abs(cut?f+D:f-D),0)/kk;
   F[c]=cut?Math.max(f,-D)+e*e*kk/4:Math.min(f,D)-e*e*kk/4}}
 if(ro)for(let k=0,c=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++,c++)if(Math.abs(F[c])<1){const x=i*h,y=j*h,z=k*h;F[c]+=ro*(Math.sin(x*7.1+y*4.3)*Math.sin(y*6.7-z*5.1)+.6*Math.sin(z*11.3+x*9.1)*Math.sin(y*12.7+x*3.3))}
 const V=[],I=[],id=new Int32Array(X*Y*Z).fill(-1),C=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],G=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const v=C.map(c=>F[at(i+c[0],j+c[1],k+c[2])]);let s=0,p=[0,0,0];
  for(const[a,b]of G)if(v[a]<0!==v[b]<0){const t=v[a]/(v[a]-v[b]);s++;for(let e=0;e<3;e++)p[e]+=C[a][e]+(C[b][e]-C[a][e])*t}
  if(s){id[at(i,j,k)]=V.length/3;V.push(lo[0]+(i+p[0]/s)*h,lo[1]+(j+p[1]/s)*h,lo[2]+(k+p[2]/s)*h)}}
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const s=F[at(i,j,k)]<0;
  for(const[a,b,c]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){
   if(s===F[at(i+a[0],j+a[1],k+a[2])]<0)continue;const q=(u,v)=>id[at(i-u*b[0]-v*c[0],j-u*b[1]-v*c[1],k-u*b[2]-v*c[2])],A=q(1,1),D=q(0,1),E=q(0,0),H=q(1,0);
   s?I.push(A,D,E,A,E,H):I.push(A,E,D,A,H,E)}}
 const P=new Float32Array(V);return{P,N:vnormals(P,I),I:new Uint32Array(I)}}
