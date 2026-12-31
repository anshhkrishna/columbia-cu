// Shared by the sculpture modules. No three.js here: these files run on worker threads.
// Vertex normals the way three.js computes them: each face's normal, weighted by its area, summed at its three corners.
export function vnormals(P,I){const N=new Float32Array(P.length);
 for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,cx=P[c]-P[b],cy=P[c+1]-P[b+1],cz=P[c+2]-P[b+2],ax=P[a]-P[b],ay=P[a+1]-P[b+1],az=P[a+2]-P[b+2],x=cy*az-cz*ay,y=cz*ax-cx*az,z=cx*ay-cy*ax;
  N[a]+=x;N[a+1]+=y;N[a+2]+=z;N[b]+=x;N[b+1]+=y;N[b+2]+=z;N[c]+=x;N[c+1]+=y;N[c+2]+=z}
 for(let i=0;i<N.length;i+=3){const x=N[i],y=N[i+1],z=N[i+2],s=1/(Math.sqrt(x*x+y*y+z*z)||1);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}
 return N}
