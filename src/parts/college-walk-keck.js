// Charles Keck's two granite figures against the Broadway pylons: Science (north, 1925), a bare-chested man in a long cloak with
// a globe lettered SCIENCE on his left arm, and Letters (south, 1915), a gowned woman with short curls, an open book held against her breast, looking away to her right.
// Each is modelled as one solid: rounded volumes melted together, cloth folds pressed into the surface, then turned into a mesh.
// Units inside a figure are human size (1.83 m tall, facing +z, +x to their left); the stone ones stand 3.15 m.
import {THREE,add,put,far,lines,M4,stone,groundAt} from '../kit.js';

const S=1.72,GX=-107,OUT=1.13,TOP=1.63;                       // scale; gate line; how far in front of it; top of the pedestal
const fg=stone(3,'#9d9485',{k:.6,bump:.5}),fgv=stone(3,'#a99f90',{k:.6,bump:.5});fgv.vertexColors=true;   // fgv takes the soot baked into the figures by net()

// ---- distance functions
const {min,max,abs,hypot,sin,cos,sqrt,exp,atan2,PI}=Math;
const sm=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},cutr=(a,b,k)=>-sm(-a,b,k);
const cap=(x,y,z,a,b,ra,rb=ra)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];let t=((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz);t=t<0?0:t>1?1:t;return hypot(x-a[0]-dx*t,y-a[1]-dy*t,z-a[2]-dz*t)-ra-(rb-ra)*t};
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{x-=cx;y-=cy;z-=cz;const k=hypot(x/a,y/b,z/c),q=hypot(x/(a*a),y/(b*b),z/(c*c));return q<1e-6?-min(a,b,c):k*(k-1)/q};
const lerpT=(T,y)=>{if(y<=T[0][0])return T[0];for(let i=1;i<T.length;i++)if(y<=T[i][0]){const a=T[i-1],b=T[i],t=(y-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return a.map((v,k)=>v+(b[k]-v)*s)}return T[T.length-1]};
const rdg=u=>2*sqrt(abs(sin(u/2))+.07)-1.35,step01=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

// surface nets over a box: [x0,y0,z0,x1,y1,z1] at cell size h. Far blocks are skipped, so only the neighbourhood of the surface is sampled.
const net=(f,[x0,y0,z0,x1,y1,z1],h)=>{const nx=Math.ceil((x1-x0)/h)+1,ny=Math.ceil((y1-y0)/h)+1,nz=Math.ceil((z1-z0)/h)+1,D=new Float32Array(nx*ny*nz),id=(i,j,k)=>(k*ny+j)*nx+i,B=4;
 for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){const c=f(x0+(i+1.5)*h,y0+(j+1.5)*h,z0+(k+1.5)*h),skip=abs(c)>h*8;for(let c2=k;c2<min(nz,k+B);c2++)for(let b=j;b<min(ny,j+B);b++)for(let a=i;a<min(nx,i+B);a++)D[id(a,b,c2)]=skip?c:f(x0+a*h,y0+b*h,z0+c2*h)}
 const V=new Int32Array(nx*ny*nz).fill(-1),P=[],N=[],C=[],I=[],e=h*.55;
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;for(let q=0;q<8;q++)if(D[id(i+(q&1),j+(q>>1&1),k+(q>>2))]<0)m|=1<<q;if(!m||m===255)continue;let n=0,X=0,Y=0,Z=0;
  for(let q=0;q<8;q++)for(const w of[1,2,4]){if(q&w)continue;const r=q|w;if((m>>q&1)===(m>>r&1))continue;const a=D[id(i+(q&1),j+(q>>1&1),k+(q>>2))],b=D[id(i+(r&1),j+(r>>1&1),k+(r>>2))],t=a/(a-b);X+=(q&1)+(w===1?t:0);Y+=(q>>1&1)+(w===2?t:0);Z+=(q>>2)+(w===4?t:0);n++}
  const px=x0+(i+X/n)*h,py=y0+(j+Y/n)*h,pz=z0+(k+Z/n)*h;V[id(i,j,k)]=P.length/3;P.push(px,py,pz);const gx=f(px+e,py,pz)-f(px-e,py,pz),gy=f(px,py+e,pz)-f(px,py-e,pz),gz=f(px,py,pz+e)-f(px,py,pz-e),l=hypot(gx,gy,gz)||1;N.push(gx/l,gy/l,gz/l);
  // how open the surface is a finger and a hand away: soot stays in the folds, rain washes what faces up
  const op=(r)=>max(0,min(1,f(px+gx/l*r,py+gy/l*r,pz+gz/l*r)/r)),o=op(h*2.6)*.6+op(h*7)*.4,c=(.3+.78*o*sqrt(o))*(.95+.16*gy/l);C.push(c*1.02,c,c*.96+.01)}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=D[id(i,j,k)]<0;
  if(s!==(D[id(i+1,j,k)]<0))quad(V[id(i,j-1,k-1)],V[id(i,j,k-1)],V[id(i,j,k)],V[id(i,j-1,k)],s);
  if(s!==(D[id(i,j+1,k)]<0))quad(V[id(i-1,j,k-1)],V[id(i-1,j,k)],V[id(i,j,k)],V[id(i,j,k-1)],s);
  if(s!==(D[id(i,j,k+1)]<0))quad(V[id(i-1,j-1,k)],V[id(i,j-1,k)],V[id(i,j,k)],V[id(i-1,j,k)],s)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return g};

// ---- a head about its own centre (chin at -.125, crown at .125), looking along +z
const head=w=>(x,y,z)=>{const ax=abs(x);let d=sm(ell(x,y,z,0,.03,-.012,.074,.092,.094),ell(x,y,z,0,-.03,.022,w?.061:.065,.086,.068),.05);
 d=sm(d,ell(x,y,z,0,-.1,.056,w?.022:.028,.02,.022),.035);d=sm(d,cap(ax,y,z,[0,.028,.082],[.044,.022,.062],.012,.008),.016);                  // chin, brow
 d=cutr(d,ell(ax,y,z,.031,.002,.097,.02,.0135,.026),.012);d=sm(d,ell(ax,y,z,.031,.001,.0655,.015,.0085,.012),.003);                             // sockets, lids
 d=sm(d,cap(x,y,z,[0,.022,.08],[0,-.03,.1],.007,.0115),.014);d=sm(d,ell(ax,y,z,.0105,-.034,.088,.008,.007,.01),.008);                          // nose
 d=sm(d,ell(x,y,z,0,-.056,.079,.023,.0075,.011),.007);d=sm(d,ell(x,y,z,0,-.069,.077,.018,.0075,.011),.006);d=cutr(d,cap(ax,y,z,[0,-.0625,.09],[.02,-.0615,.082],.0022),.004);   // lips
 d=sm(d,ell(ax,y,z,.079-.008*w,-.006,-.008,.008,.028,.017),.01);
 // hair: short curls, fuller on her
 const line=.064-ax*.1+step01(.04,-.03,z)*-.11-w*.006;let hr=ell(x,y,z,0,.042,-.02,.085,.096,.104);
 hr-=-.004+.007*w+(w?.0062:.0105)*(sin(x*118+y*40)*sin(y*122+1)*sin(z*108+x*50)*1.6);
 hr=max(hr,(line-y)*.8);return min(d,sm(d,hr,.006))};
// a hand: palm at w pointing along d, back of the hand along n, fingers bent towards -n by c
const hand=(w,d,n,c,th=1)=>{const D=new THREE.Vector3(...d).normalize(),N0=new THREE.Vector3(...n),N=N0.addScaledVector(D,-N0.dot(D)).normalize(),X=new THREE.Vector3().crossVectors(D,N),W=new THREE.Vector3(...w),q=(a,b,e)=>W.clone().addScaledVector(D,a).addScaledVector(X,b).addScaledVector(N,e).toArray(),F=[];
 for(let i=0;i<4;i++){const s=(i-1.5)*.0195,L=[.036,.042,.04,.031][th>0?i:3-i];F.push([q(.05,s,.004),q(.05+L*cos(c*.6),s*1.05,-L*sin(c*.6)),.0098,.009],[q(.05+L*cos(c*.6),s*1.05,-L*sin(c*.6)),q(.05+L*cos(c*.6)+L*cos(c*1.5),s*1.05,-L*sin(c*.6)-L*sin(c*1.5)),.009,.0072])}
 F.push([q(-.02,-.03*th,-.008),q(.03,-.058*th,-.022),.0125,.01],[q(.03,-.058*th,-.022),q(.062,-.05*th,-.034),.01,.0078]);const P=[q(-.035,0,0),q(.02,0,0)],P2=[q(.035,-.026,0),q(.035,.026,0)];
 const f=(x,y,z)=>{let e=sm(cap(x,y,z,P[0],P[1],.022,.024),cap(x,y,z,P2[0],P2[1],.0165),.03);for(const a of F)e=sm(e,cap(x,y,z,...a),.007);return e};f.c=q(.03,0,-.01);return f};

// ---- the two bodies
const SK_S=[[0,.2,.15],[.1,.195,.148],[.5,.175,.135],[.85,.182,.135],[.98,.178,.125],[1.08,.155,.112]],SK_L=[[0,.225,.17],[.1,.215,.162],[.5,.185,.142],[.88,.186,.135],[1.1,.148,.106],[1.2,.146,.106]];
const skirt=(x,y,z,T,top)=>{const[,a,b]=lerpT(T,y),k=hypot(x/a,z/b);return max((k-1)*min(a,b)*.92,y-top)};
const science=(x,y,z)=>{
 // the long skirt of the cloak: straight folds that deepen to the hem, eased by the left knee, open over the feet
 const a=atan2(z,x),lo=step01(1.05,.15,y);let s=skirt(x,y,z,SK_S,1.08);s=sm(s,cap(x,y,z,[.085,.9,.03],[.095,.5,.085],.085,.062),.07);const kn=exp(-(((x-.095)/.07)**2)-(((y-.55)/.2)**2))*(z>0?1:0);
 s-=(.0145+.0235*lo)*(1-.75*kn)*(.66*rdg(a*11+.9*sin(y*2.4)+.5)+.34*rdg(a*21+2.1-y*1.4));s=max(s,.045+.045*step01(.05,.14,z)*(.6+.4*cos(x*30))-y);
 let d=s;for(const q of[-1,1])d=sm(d,cap(x,y,z,[q*.085,.05,.1],[q*.105,.02,.205+q*.02],.038,.031)+(z>.2?.004*cos((x-q*.105)*400):0),.015);
 // torso
 let t=ell(x,y,z,0,1.3,-.005,.168,.2,.108);t=sm(t,ell(x,y,z,0,1.1,.004,.142,.17,.1),.08);t=sm(t,cap(abs(x),y,z,[0,1.55,-.03],[.17,1.465,-.02],.045,.045),.06);t=sm(t,ell(abs(x),y,z,.2,1.432,-.005,.062,.072,.064),.05);
 t=sm(t,ell(abs(x),y,z,.076,1.37,.072,.086,.058,.042),.022);if(z>0){t+=.011*exp(-((x/.013)**2))*step01(1.02,1.1,y)*step01(1.46,1.4,y);for(const yy of[1.13,1.2,1.27])t+=.009*exp(-(((y-yy-.25*abs(x))/.011)**2))*step01(.085,.05,abs(x));t+=.008*exp(-(((y-1.3-.5*abs(x))/.014)**2))*step01(.14,.1,abs(x))}
 t=sm(t,cap(x,y,z,[0,1.47,-.012],[.006,1.63,.012],.06,.052),.035);for(const q of[-1,1])t=sm(t,cap(x,y,z,[q*.018,1.485,.05],[q*.05,1.6,.0],.011),.018);
 // right arm, bent up to the collar bone; left arm under the globe
 t=sm(t,cap(x,y,z,[-.212,1.42,0],[-.262,1.17,.06],.054,.043),.035);t=sm(t,cap(x,y,z,[-.262,1.17,.06],[-.15,1.375,.15],.046,.029),.02);
 t=sm(t,cap(x,y,z,[.212,1.42,0],[.282,1.175,.02],.054,.043),.035);t=sm(t,cap(x,y,z,[.282,1.175,.02],[.2,1.085,.2],.045,.032),.02);d=sm(d,t,.012);
 // the cloak: over the right shoulder and arm, down the back, and rolled across the hips to the left forearm
 let c=cap(x,y,z,[-.15,1.525,-.01],[-.262,1.4,-.045],.052,.062);c=sm(c,cap(x,y,z,[-.262,1.4,-.045],[-.3,1.13,.0],.06,.056),.05);c=sm(c,cap(x,y,z,[-.3,1.13,0],[-.2,.96,.03],.054,.05),.05);c=sm(c,ell(x,y,z,0,1.22,-.105,.255,.34,.045),.05);c=sm(c,cap(x,y,z,[.2,1.47,-.06],[.3,1.15,-.05],.045,.05),.05);
 c-=.010*rdg(x*84+z*62+y*9+1.1*sin(y*8))+.005*sin(y*21+x*17);
 let r=1e9,pr=null;for(const p of[[-.135,1.39,.115],[-.165,1.24,.115],[-.115,1.1,.135],[.03,1.035,.15],[.15,1.065,.17],[.25,1.09,.14]]){if(pr)r=sm(r,cap(x,y,z,pr,p,.042),.03);pr=p}r-=.013*rdg(hypot(x-.03,(y-1.36)*.9)*150+.4*sin(x*12));
 c=sm(c,r,.02);c=sm(c,ell(x,y,z,.225,1.07,.15,.075,.06,.075)-.008*rdg(x*110+y*90),.025);d=sm(d,c,.008);
 d=min(d,hypot(x-.185,y-1.19,z-.215)-.103);return d};
const letters=(x,y,z)=>{
 // the gown: long straight folds from the waist to the ground, the left knee just showing through
 const a=atan2(z,x),lo=step01(1.05,.12,y);let s=skirt(x,y,z,SK_L,1.2);s=sm(s,cap(x,y,z,[-.07,.9,.04],[-.085,.5,.09],.085,.062),.08);
 s-=(.0145+.021*lo)*(.62*rdg(a*13+.7*sin(y*2.2)+.2)+.38*rdg(a*25+1.4-y*1.2));s=max(s,.03+.03*step01(.05,.14,z)*(.5+.5*cos(x*36))-y);
 let d=s;for(const q of[-1,1])d=sm(d,cap(x,y,z,[q*.07,.045,.12],[q*.09-.01,.02,.205],.034,.028)+(z>.2?.0035*cos((x-q*.09)*420):0),.015);
 // the tunic over it, belted loosely, its hem falling to a point in front
 {const T=lerpT(SK_L,y),k=hypot(x/(T[1]+.014),z/(T[2]+.016)),hem=1.03-.15*max(0,1-abs(x-.045)/.12)*step01(0,.06,z)-.02*sin(a*5);let o=max((k-1)*.12,hem-y);o=max(o,y-1.2);o-=.0075*rdg(a*17+3*(y-1)*(x>.045?-1:1));d=sm(d,o,.006)}
 let t=ell(x,y,z,0,1.3,-.004,.15,.2,.102);t=sm(t,cap(abs(x),y,z,[0,1.535,-.025],[.155,1.45,-.015],.038,.042),.055);t=sm(t,ell(abs(x),y,z,.064,1.315,.066,.06,.062,.048),.03);t=sm(t,ell(abs(x),y,z,.175,1.42,-.004,.054,.064,.058),.045);
 t-=.0065*rdg(x*88+4*sin(y*8)+2*(y-1.3))*step01(1.52,1.42,y);d=sm(d,t,.02);d=sm(d,cap(x,y,z,[0,1.47,-.012],[-.006,1.63,.012],.052,.045),.03);
 // bare forearms: the right one under the book, the left raised to its top edge
 let m=cap(x,y,z,[-.26,1.17,.05],[-.12,1.15,.215],.043,.028);m=min(m,cap(x,y,z,[.265,1.18,.08],[.105,1.365,.2],.043,.027));
 // short wide sleeves, the left one falling in a loop from the elbow
 let v=cap(x,y,z,[-.18,1.42,0],[-.255,1.2,.04],.06,.066);v=sm(v,cap(x,y,z,[.18,1.42,0],[.262,1.21,.055],.06,.068),.01);v=sm(v,cap(x,y,z,[.268,1.2,.02],[.25,1.03,.045],.055,.05),.05);v=sm(v,cap(x,y,z,[-.255,1.18,.0],[-.225,1.07,.02],.052,.042),.05);
 v-=.0085*rdg(x*88+z*66+1.3*sin(y*9))+.003*rdg(y*70+x*40);m=sm(m,v,.008);d=sm(d,m,.01);return d};

export default function build(){far(260,()=>{
 for(const L of[0,1]){const x=GX-OUT,z=L?14.8:-2,y=groundAt(GX-1.2,z).h+TOP,ry=-PI/2,p=M4(x,z,ry),W=v=>{const q=p(v[0]*S,0,v[2]*S);return[q[0],y+v[1]*S,q[2]]};
  // the pieces of a figure are joined here, so the baked shading survives
  const bits=[],piece=(g,[X,Y,Z],q)=>{bits.push(g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(X,Y,Z),q,new THREE.Vector3(S,S,S))))},eu=(a,b,c)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(a,b,c,'YXZ'));
  piece(net(L?letters:science,[-.43,-.01,-.26,.43,1.63,.36],.0165),W([0,0,0]),eu(0,ry,0));
  // heads: he looks out to his left, she down at the page
  piece(net(head(L),[-.11,-.15,-.19,.11,.16,.14],.0068),W([L?0:.006,L?1.692:1.7,L?.034:.02]),eu(L?.14:.05,ry+(L?-.5:.34),L?.03:-.02));
  const hands=L?[hand([-.09,1.158,.235],[1,.22,.25],[.1,-.5,1],.45,-1),hand([.075,1.395,.225],[-1,.22,.2],[.1,.75,.8],.95)]:[hand([-.135,1.4,.165],[.25,1,-.1],[-.3,.1,1],1.0),hand([.2,1.075,.225],[-.3,-.05,1],[0,-1,.1],.75,-1)];
  for(const f of hands){const c=f.c,e=.125;piece(net(f,[c[0]-e,c[1]-e,c[2]-e,c[0]+e,c[1]+e,c[2]+e],.0068),W([0,0,0]),eu(0,ry,0))}
  {const g=new THREE.BufferGeometry(),A={position:[],normal:[],color:[]},I=[];let n=0;for(const b of bits){for(const k in A)for(const v of b.attributes[k].array)A[k].push(v);for(const i of b.index.array)I.push(i+n);n+=b.attributes.position.count}for(const k in A)g.setAttribute(k,new THREE.Float32BufferAttribute(A[k],3));g.setIndex(I);const m=new THREE.Mesh(g,fgv);m.castShadow=m.receiveShadow=true;m.name='college-walk-keck';put(m)}
  if(L){// the open book, its covers a finger thick, leaning back on her right hand
   const qy=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),ry),B=new THREE.BoxGeometry(1,1,1);for(const[cx,cz,w0,q]of[[-.205,.222,.215,-1],[-.025,.236,.155,1]])for(const[dw,hh,t,o]of[[0,.255,.012,0],[-.012,.24,.022,-.015]]){const c=add(B,fg,...W([cx,1.295,cz+o]),{s:[(w0+dw)*S,hh*S,t*S]});c.quaternion.copy(qy).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12,q*.28,.05,'YXZ')))}}
  else{// the word runs round the globe
   const w=W([.185,1.19,.215]),e=lines(['SCIENCE'],.29,.085,w[0],w[1],w[2],ry+.35,360,{color:'#4c463d',shade:'#fff5'}),ph=1.75,th=.5;e.geometry=new THREE.SphereGeometry(.1045*S,24,6,PI/2-ph/2,ph,PI/2-th/2-.12,th)}}})}
