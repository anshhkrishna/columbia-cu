// The paving of College Walk and of the pavements outside its gates, laid 12 mm over the painted ground so every brick shows:
// narrow red bricks on edge in a 45-degree herringbone, hexagonal asphalt blocks 20 cm across on the carriage way and the crossings,
// and a concrete pad under the bollard in each wicket. Then what lies on it in autumn: leaves blown against the kerbs and the wall.
import {THREE,put,inst,far,plain,pmat,groundAt} from '../kit.js';

const GW=-107,GE=125.5,KW=-116.55,KE=134.98,AP=114.3,LX=[[-103.4,-39.1],[-32.5,4.6],[14.7,51.2],[57.4,121]],Z0=-3.6,Z1=3.2,Z2=9.7,Z3=16.6,UP=.012;
const STAIRS=[[-60,-50],[67,77]];                          // the ground file's two flights (see college-walk.js)
const gy=(x,z)=>groundAt(x,z).h;
const pave=pmat('cwpave',{params:{roughness:.85},vDecl:'attribute float aT;varying float vT;',vMain:'vT=aT;',decl:'varying float vT;',body:`
 vec2 p=vWP.xz;float big=vn(p*.07),mid=vn(p*.45),fine=vn(p*2.1);vec2 fp=fwidth(p);float fm=max(fp.x,fp.y);vec4 n4=nrm(4,p*.9,.5),n5=nrm(5,p*.6,.6);vec2 nn=vec2(0.);float wear=.78+.34*mid+.14*fine-.14*big;
 if(vT<.5){vec2 q=vec2(p.x+p.y,p.y-p.x)*.70711/.06;float w=fm/.06;vec2 c=floor(q),f=fract(q);float d=mod(c.x-c.y,8.);vec2 id,l,s;
  if(d<3.5){id=vec2(c.x-d,c.y);l=vec2(d+f.x,f.y);s=vec2(4.,1.);}else{float e=7.-d;id=vec2(c.x,c.y-e)+.37;l=vec2(f.x,e+f.y);s=vec2(1.,4.);}
  vec2 m=min(l,s-l);float ed=min(m.x,m.y),lod=smoothstep(1.1,.3,w),lo2=smoothstep(3.5,.8,w);float jt=(1.-smoothstep(.04,.13+w*.8,ed))*lod;float h=h21(id),h2=h21(id+7.7);
  vec3 b=mix(vec3(.205,.082,.052),vec3(.15,.066,.05),step(.72,h2));b=mix(b,vec3(.235,.115,.075),step(.86,h));b*=mix(1.,.72+.56*h,lod)*mix(1.,d<3.5?1.1:.9,lo2);
  gAlb=mix(b,vec3(.05,.042,.036),jt*.85)*wear*mix(.84,1.,lod);
  vec2 e2=m.x<m.y?vec2(l.x<s.x*.5?-1.:1.,0.):vec2(0.,l.y<s.y*.5?-1.:1.);vec2 t=e2*(1.-smoothstep(.05,.24,ed))*.45+(vec2(h,h2)-.5)*.16;t*=lod;nn=vec2(t.x-t.y,t.x+t.y)*.70711+n4.xy*.35;gR=.66+.2*h2*lod+.12*mid;}
 else if(vT<1.5){vec2 r=vec2(1.,1.732),u=p/.2;float w=fm/.2;vec2 a=mod(u,r)-.5*r,b=mod(u-.5*r,r)-.5*r,gv=dot(a,a)<dot(b,b)?a:b,id=floor((u-gv)*2.+.5),ag=abs(gv);float k=dot(ag,vec2(.5,.866)),ed=.5-max(k,ag.x),lod=smoothstep(.75,.2,w);
  float jt=(1.-smoothstep(.012,.035+w*.7,ed))*lod,h=h21(id);gAlb=mix(vec3(.142,.143,.146),vec3(.138,.133,.127),step(.8,h21(id+3.)))*mix(1.,.8+.4*h,lod)*(1.-.62*jt)*wear*mix(.93,1.,lod);
  vec2 dr=k>ag.x?sign(gv)*vec2(.5,.866):vec2(sign(gv.x),0.);nn=dr*(1.-smoothstep(.01,.07,ed))*.3*lod+(vec2(h,h21(id+5.))-.5)*.07*lod+n5.xy*.6;gR=.7+.16*h+.1*mid;}
 else{gAlb=vec3(.33,.315,.29)*(.8+.22*mid+.1*fine);nn=n5.xy*.4;gR=.9;}
 // old chewing gum, and the damp line of wear down the middle
 {vec2 g=p/.42,c=floor(g),o=vec2(h21(c),h21(c+9.))*.7+.15;float h=h21(c+4.),r=.02+.035*h21(c+2.);if(h>.72)gAlb*=1.-.4*(1.-smoothstep(r,r+.02+fm*2.,length((g-c-o)*vec2(1.,1.+.5*h))))*smoothstep(.04,.01,fm);}
 gN=normalize(Nw+vec3(nn.x,0.,nn.y));`});

export default function build(){
 const P=[],N=[],T=[],ST=STAIRS.filter(([a,b])=>gy((a+b)/2,-2)>-.9);
 const quad=(a,b,c,d,t)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]],l=Math.hypot(...n)||1;for(const q of[a,d,b,b,d,c]){P.push(...q);N.push(n[0]/l,n[1]/l,n[2]/l);T.push(t)}};
 // a patch between two x and two z (numbers, or functions of x), cut into steps of s metres and laid on the ground
 const lay=(x0,x1,za,zb,t,s=0,up=UP)=>{const A=typeof za==='function'?za:()=>za,B=typeof zb==='function'?zb:()=>zb,nx=s?Math.ceil((x1-x0)/s-.01):1,nz=s?Math.ceil(Math.max(B(x0)-A(x0),B(x1)-A(x1))/s-.01):1;
  const pt=(i,j)=>{const x=x0+(x1-x0)*i/nx,z=A(x)+(B(x)-A(x))*j/nz,e=1e-3,h=gy(Math.min(x1-e,Math.max(x0+e,x)),Math.min(Math.max(A(x),B(x))-e,Math.max(Math.min(A(x),B(x))+e,z)));return[x,h+up,z]};
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1),y=[a[1],b[1],c[1],d[1]];if(s&&Math.max(...y)-Math.min(...y)>.4||Math.max(...y)>0)continue;quad(a,b,c,d,t)}};
 // the last metre south of the gates runs down from the level pavement to the avenue's own slope
 const ease=(a,b)=>{const n=Math.ceil((b-a)*2),q=(x,z)=>[x,gy(Math.min(b-.01,Math.max(a+.01,x)),z)+UP+.008];for(let i=0;i<n;i++){const x=a+(b-a)*i/n,u=a+(b-a)*(i+1)/n,k=(x,z,s)=>[...q(x,s),z];quad(k(x,21,20.99),k(u,21,20.99),k(u,22,22),k(x,22,22),0)}};
 // inside the gates: flat from x=-97, a ramp west of it, broken where the two flights come down
 const strip=(x0,x1,z0,z1,t)=>{const cut=[x0,x1];if(x0<-97&&x1>-97)cut.push(-97);if(z0<2)for(const[a,b]of ST)for(const q of[a,b])if(q>x0&&q<x1)cut.push(q);cut.sort((a,b)=>a-b);for(let i=0;i<cut.length-1;i++){const m=(cut[i]+cut[i+1])/2;if(z0<2&&ST.some(([a,b])=>m>a&&m<b))continue;lay(cut[i],cut[i+1],z0,z1,t)}};
 strip(GW,-41,-8.6,Z0,0);strip(-41,59.7,-9.5,Z0,0);strip(59.7,GE,-8.6,Z0,0);strip(GW,GE,Z3,21,0);strip(GW,LX[0][0]-.1,Z0,Z1,0);strip(GW,LX[0][0]-.1,Z2,Z3,0);strip(LX[3][1]+.1,GE,Z0,2.8,0);strip(LX[3][1]+.1,GE,Z2,Z3,0);
 strip(-107.2,-44.6,21,23.6,0);strip(65.2,GE,21,22.95,0);
 strip(GW,AP,Z1,Z2,1);for(let i=0;i<3;i++){strip(LX[i][1]+.1,LX[i+1][0]-.1,Z0,Z1,1);strip(LX[i][1]+.1,LX[i+1][0]-.1,Z2,Z3,1)}
 // outside: brick up to the splayed concrete aprons (the same outline as in college-walk.js), on the uneven ground of the avenues
 const S=.5,wa=x=>Math.min(3.1,2.1+(x-KW)),wb=x=>Math.max(9.8,10.8-(x-KW)),ea=x=>Math.min(2.8,1.8+(KE-x)),eb=x=>Math.max(9.7,10.7-(KE-x));
 for(const[a,b]of[[KW,KW+1],[KW+1,GW]]){lay(a,b,-10,-6,0,S/2,UP+.012);lay(a,b,-6,wa,0,S);lay(a,b,wb,21,0,S);ease(a,b)}
 for(const[a,b]of[[GE,KE-1],[KE-1,KE]]){lay(a,b,-10,-6,0,S/2,UP+.012);lay(a,b,-6,ea,0,S);lay(a,b,eb,21,0,S);ease(a,b)}
 // concrete pads in the four wickets
 for(const[x,d,zs]of[[GW,-1,[-4.45,17.25]],[GE,1,[-4.85,17.25]]])for(const z of zs)lay(Math.min(x-d*.1,x+d*.95),Math.max(x-d*.1,x+d*.95),z-.85,z+.85,2,S/2,UP+.008);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(T,1));const M=new THREE.Mesh(g,pave);M.receiveShadow=true;M.name='college-walk-paving';put(M);

 // ---- fallen linden leaves: thick along the kerbs and the foot of the wall, thin everywhere else under the trees
 const lf=[plain('#a07a26',.8),plain('#6e4a22',.8)],LG=(()=>{const v=[[0,.004,-.05],[.034,.012,-.012],[.024,.006,.03],[0,.016,.052],[-.026,.012,.026],[-.032,.004,-.014]],p=[];for(let i=1;i<5;i++)p.push(...v[0],...v[i+1],...v[i]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g})();
 let sd=23;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let x0=-104;x0<120;x0+=16){if(x0>-34&&x0<48)continue;const L=[[],[]];for(let i=0;i<900;i++){const x=x0+rn()*16,k=rn(),e=rn()*rn()*rn()*1.3;let z=k<.2?-8.53+e:k<.4?-3.72-e*.7:k<.56?3.34+e:k<.72?9.56-e:k<.86?16.74+e:-5.9+rn()*26;if(x<-103.5||x>121)continue;
   const lawn=LX.some(([a,b])=>x>a-.2&&x<b+.2)&&(z>-3.7&&z<3.3||z>9.6&&z<16.7);if(ST.some(([a,b])=>x>a-.2&&x<b+.2&&z<2.2))continue;const s=.75+rn()*.6;L[rn()<.62?0:1].push([x,gy(x,z)+(lawn?.055:UP+.002),z,rn()*6.28,s,s,s])}
  far(45,()=>L.forEach((l,i)=>l.length&&inst(LG,lf[i],l).geometry))}
}
