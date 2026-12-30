// Gothic pieces shared by the St. John the Divine parts: pointed arches, traceried windows, spires, statues, and the materials.
import {THREE,add,box,cyl,far,lathe,inst,M4,stone,pmat} from '../kit.js';
const PI=Math.PI;
// ---- materials: Mohegan granite weathered buff-grey, pale limestone in the portals, soot-black carving, new stone on the south tower
export const ash=stone(1,'#a99d87',{scale:.4,k:.95,bump:.7}),pale=stone(1,'#bdb29c',{scale:.42,k:.45,bump:.35,flood:.12}),carve=stone(3,'#998c74',{scale:.9,k:.8,bump:.9,flood:.06}),
 soot=stone(3,'#575045',{scale:.8,k:.7,bump:.8}),band=stone(3,'#776d5d',{scale:.7,k:.7,bump:.8}),fresh=stone(1,'#bcb19d',{scale:.28,k:.5,bump:.3}),recess=stone(1,'#7d735f',{scale:.28,k:.6,bump:.4}),hollow=stone(3,'#211d18',{k:.5}),
 rough=stone(3,'#716859',{scale:.7,k:1,bump:1.4}),rough2=stone(3,'#8a7f6c',{scale:.7,k:1,bump:1.2}),crag=stone(1,'#746a5a',{scale:.46,k:1,bump:1.2}),foot=stone(1,'#6d6557',{scale:.4,k:1,bump:1.5}),gutter=stone(3,'#6d9484',{scale:.8,k:.6,bump:.2,rough:.6}),stucco=stone(3,'#a59684',{scale:.2,k:.5,bump:.3}),schist=stone(1,'#5e5d58',{scale:.4,k:.8,bump:.8}),
 leadN=stone(3,'#857d71',{scale:.25,k:.5,bump:.2,rough:.6}),leadC=stone(3,'#626b63',{scale:.25,k:.5,bump:.2,rough:.55}),seam=stone(3,'#6b645b',{k:.4,rough:.6}),
 domeM=stone(3,'#403835',{scale:.3,k:.6,bump:.2,rough:.5,metal:.25}),domeR=stone(3,'#8b6f60',{scale:.4,k:.5,rough:.5}),verd=stone(3,'#5c8473',{scale:.8,k:.6,bump:.4,rough:.6}),
 bronzeD=stone(3,'#665d4b',{scale:1.2,k:.7,bump:.4,rough:.75,metal:.1}),patina=stone(3,'#48524a',{scale:1.1,k:.9,bump:.6,rough:.62,metal:.15,flood:.22}),teak=stone(3,'#4b2415',{scale:.9,k:.6}),zinc=stone(3,'#73777a',{scale:.3,k:.4,bump:.1,rough:.45,metal:.3});
// leaded glass: nearly black by day, coloured light by night
export const lead=pmat('sjglass',{params:{color:'#171c22',roughness:.22},body:`vec2 q=vec2(abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x,vWP.y)*vec2(4.2,3.4);vec2 c=floor(q),f=fract(q);float w=fwidth(q.x)+fwidth(q.y),l=smoothstep(1.2,.3,w),a=h21(c),b=h21(c+17.);
 vec3 k=a<.56?vec3(.04,.1,.44):a<.76?vec3(.44,.04,.05):a<.89?vec3(.56,.34,.1):vec3(.07,.27,.17);k=mix(vec3(.13,.11,.29),k*(.6+.8*b),l);float ld=mix(1.,step(.07,min(f.x,f.y)),l);gAlb=mix(vec3(.05,.052,.055),(gAlb+k*.012)*(.85+.3*b*l),ld);gR=.3+.12*b;gE=k*ld*uNight*(.55+.5*vn(vWP.xy*.35+vWP.z*.35));`});

// ---- pointed arches. w = opening, hs = height of the straight part, k = arc radius / w (1 = equilateral, .5 = round), e = how far outside the opening
export const rise=(w,k=1,e=0)=>{const R=k*w+e,c=w/2-k*w;return Math.sqrt(R*R-c*c)};
export const og=(w,hs,k=1,e=0,n=7)=>{const R=k*w+e,c=w/2-k*w,t1=Math.acos(-c/R),r=[];for(let i=0;i<=n;i++){const t=t1*i/n;r.push([c+R*Math.cos(t),hs+R*Math.sin(t)])}
 return[[-w/2-e,0],...r.map(p=>[-p[0],p[1]]),...r.slice(0,-1).reverse(),[w/2+e,0]]};
const shp=(P,H)=>{const s=new THREE.Shape(P.map(p=>new THREE.Vector2(...p)));for(const h of H||[])s.holes.push(new THREE.Path(h.map(p=>new THREE.Vector2(...p))));return s};
export const flat=P=>new THREE.ShapeGeometry(shp(P)),solidG=(P,d,H)=>new THREE.ExtrudeGeometry(shp(P,H),{depth:d,bevelEnabled:false});
export const ring=(a,b)=>[...a,...b.slice().reverse()];                  // outer outline and inner outline, both from bottom left over the top to bottom right
export const circle=(r,n=28)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*2*PI),r*Math.sin(i/n*2*PI)]);
// a face of the building: local x runs along the wall, y is up, z comes out of it
export const face=(cx,cz,ry)=>{const p=M4(cx,cz,ry),F={p,ry,b:(w,h,d,m,x,y,z,o)=>box(w,h,d,m,...p(x,y,z),{ry,...o}),g:(g,m,x,y,z,o)=>add(g,m,...p(x,y,z),{ry,...o}),
 ex:(P,d,m,x,y,z,H)=>add(solidG(P,d,H),m,...p(x,y,z),{ry}),fl:(P,m,x,y,z)=>add(flat(P),m,...p(x,y,z),{ry})};return F};
// face on the wall from a to b, looking away from the point c
export const facet=(a,b,c)=>{const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;let nx=b[1]-a[1],nz=a[0]-b[0];const l=Math.hypot(nx,nz);if((mx-c[0])*nx+(mz-c[1])*nz<0){nx=-nx;nz=-nz}const F=face(mx,mz,Math.atan2(nx,nz));F.w=l;return F};
// a traceried window standing a little proud of a survey wall. x,y = middle of the sill. o:{k, type '2r' two lancets under a rose | number of lights, m frame, d depth of the frame, e its width}
export const win=(F,x,y,w,h,o={})=>{const k=o.k||1,m=o.m||pale,d=o.d||.4,e=o.e||.34,z=o.z||0,hs=h-rise(w,k),t=o.type||'2r';
 F.fl(og(w,hs,k),lead,x,y,z+.07);F.ex(ring(og(w,hs,k,e),og(w,hs,k)),d,m,x,y,z);F.b(w+2*e+.2,.28,d+.15,m,x,y-.28,z+(d+.15)/2);
 far(400,()=>{F.ex(ring(og(w,hs,k,e+.16),og(w,hs,k,e)),d+.14,band,x,y,z)});
 far(300,()=>{const b=Math.max(.1,w*.032);if(t==='2r'){const q=w/2,h2=hs-w*.26;F.b(b*1.4,h2+rise(q)*.35,.16,m,x,y,z+.14);for(const s of[-1,1]){F.ex(ring(og(q-b,h2,1,0,5),og(q-b,h2,1,-b,5)),.16,m,x+s*q/2,y,z+.06);far(140,()=>F.b(b*.6,h2+q*.6,.1,m,x+s*q/2,y,z+.12))}
   const r=w*.25,cy=hs+rise(w,k)*.33;F.g(new THREE.TorusGeometry(r,b*.9,5,20),m,x,y+cy,z+.14);far(200,()=>{for(let i=0;i<6;i++){const a=i*PI/3;F.g(new THREE.TorusGeometry(r*.34,b*.5,3,6),m,x+Math.cos(a)*r*.6,y+cy+Math.sin(a)*r*.6,z+.12)}})}
  else if(o.plate)plate(F,x,y,z,w,hs,k,t,m);
  else{const n=t,q=w/n;for(let i=1;i<n;i++){const u=-w/2+i*q,R=k*w,c=w/2-R,top=hs+Math.sqrt(Math.max(0,R*R-(Math.abs(u)-c)**2));F.b(b,top-.1,.15,m,x+u,y,z+.13)}for(let i=0;i<n;i++)F.ex(ring(og(q,hs-q*.5,1,0,4),og(q,hs-q*.5,1,-b,4)),.14,m,x-w/2+(i+.5)*q,y,z+.06);if(w>2.4)F.g(new THREE.TorusGeometry(w*.15,b*.7,4,14),m,x,y+hs+rise(w,k)*.45,z+.14)}
  far(140,()=>{for(let yy=.9;yy<hs;yy+=.9)F.b(w-.05,.035,.04,soot,x,y+yy,z+.1)})})};
// a window head cut from one slab: n lancets of equal height under a six-lobed light
const plate=(F,x,y,z,w,hs,k,n,m)=>{const H=[],r=w*.22,cy=hs+rise(w,k)*.3,q=(w-.16)/n,lw=q-.2,sp=cy-r-.28-rise(lw);for(let i=0;i<n;i++){const u=-w/2+.08+(i+.5)*q,edge=Math.abs(i-(n-1)/2)/Math.max(1,(n-1)/2);H.push(og(lw,sp-edge*w*.07,1,0,5).map(p=>[p[0]+u,p[1]+.12]))}
 H.push(Array.from({length:42},(_,i)=>{const a=i/42*2*PI,R=r*(.66+.34*Math.abs(Math.cos(a*3)));return[Math.cos(a)*R,cy+Math.sin(a)*R]}));F.ex(og(w,hs,k),.17,m,x,y,z+.08,H);F.g(new THREE.TorusGeometry(r+.06,.07,4,22),m,x,y+cy,z+.26);for(let i=1;i<n;i++)F.b(.13,sp,.12,m,x-w/2+.08+i*q,y,z+.3)};
// crocketed spire: s wide at the foot, h high, standing on y
const oct=new THREE.OctahedronGeometry(1,0);export const bud=new THREE.ConeGeometry(1,1,4,1,true).translate(0,.5,0).rotateX(Math.PI/2); // carved bud: only the half that shows
export const spire=(x,y,z,s,h,m=soot,ry=0)=>{add(new THREE.ConeGeometry(s*.62,h,4,1).rotateY(PI/4),m,x,y+h/2,z,{ry});const c=Math.cos(ry),sn=Math.sin(ry);
 far(500,()=>{for(let i=0;i<4;i++){const a=ry+i*PI/2;add(solidG([[-s*.36,0],[s*.36,0],[0,s*1.05]],s*.12),m,x+Math.sin(a)*s*.42,y-.05,z+Math.cos(a)*s*.42,{ry:a})}add(oct,m,x,y+h-.05,z,{s:[s*.2,s*.32,s*.2]});add(oct,m,x,y+h-s*.55,z,{s:[s*.24,s*.1,s*.24]})});
 far(260,()=>{const n=Math.max(3,Math.round(h/.8));for(let j=1;j<n;j++){const t=j/n,r=s*.44*(1-t)+.04;for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])add(oct,m,x+(a*r)*c+(b*r)*sn,y+h*t,z-(a*r)*sn+(b*r)*c,{s:[s*.1+.03,s*.14+.03,s*.1+.03]})}})};
// robed figure, h high
const robe=[[.17,0],[.135,.3],[.155,.55],[.17,.72],[.09,.84],[.04,.87]].map(p=>new THREE.Vector2(...p));const robeG=new THREE.LatheGeometry(robe,8),headG=new THREE.SphereGeometry(.075,6,5);
const figG=(()=>{const R=[[0,.118],[.12,.1],[.3,.088],[.5,.092],[.62,.098],[.74,.118],[.79,.105],[.83,.042],[.87,.036]],n=16,p=[],ix=[];R.forEach(([y,r],j)=>{for(let i=0;i<=n;i++){const a=i/n*2*PI,f=y<.6?1+.13*Math.sin(a*6+y*2)*(1-y):1;p.push(Math.cos(a)*r*f,y,Math.sin(a)*r*f*.86)}});for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g})();
const hd=new THREE.SphereGeometry(1,8,7),arm=new THREE.CylinderGeometry(.6,1,1,6);
// a carved saint seen close to: folded robe, forearms across the chest, a book, beard and hair
export const figure=(x,y,z,h,m=pale,ry=0,v=0)=>{const p=M4(x,z,ry),q=(g,a,b,c,s,o={})=>add(g,m,...p(a*h,y+b*h,c*h),{ry,...o,s:s.map(t=>t*h)});add(figG,m,x,y,z,{ry,s:[h,h,h]});q(hd,0,.915,.012,[.04,.056,.046]);q(hd,0,.945,-.012,[.046,.046,.048]);if(v%3)q(hd,0,.865,.035,[.032,.045,.026]);
 far(90,()=>{for(const s of[-1,1])q(arm,s*.065,.6+(v%2?.03*s:0),.078,[.027,.115,.027],{rz:s*1.05,rx:.2});q(oct,(v%2?.03:-.03),.62,.105,[.04,.055,.018]);q(oct,0,.915,.068,[.012,.02,.016])})};
export const saint=(x,y,z,h,m=pale,ry=0)=>{add(robeG,m,x,y,z,{ry,s:[h,h,h*.75]});add(headG,m,x,y+h*.92,z,{s:[h,h*1.15,h]});far(120,()=>add(oct,m,x+Math.sin(ry)*h*.12,y+h*.62,z+Math.cos(ry)*h*.12,{ry,s:[h*.13,h*.07,h*.06]}))};
// open canopied niche with a spire: s wide, hn niche height, hs spire height
export const shrine=(F,x,y,z,s,hn,hs,m=soot,who)=>{const q=F.p(x,y,z);F.b(s*1.1,.3,s*1.1,m,x,y,z);F.b(s*.5,hn,s*.5,recess,x,y+.3,z-s*.12);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])F.b(s*.16,hn,s*.16,m,x+a*s*.4,y+.3,z+b*s*.4);if(who)saint(...F.p(x,y+.3,z+s*.24),Math.min(2.1,hn*.85),pale,F.ry);
 for(const[a,b,r]of[[0,.44,0],[.44,0,PI/2],[-.44,0,-PI/2]])far(300,()=>F.g(solidG(ring([[-s*.48,-.2],[0,s*.95],[s*.48,-.2]],og(s*.62,0,1,0,4)),s*.1),m,x+a*s,y+.3+hn-s*.55,z+b*s,{ry:F.ry+r}));F.b(s*.98,s*.3,s*.98,m,x,y+.3+hn,z);spire(q[0],y+.3+hn+s*.3,q[2],s*.86,hs,m,F.ry)};
// row of paired gallery arches between x0 and x1: dark hollow, shafts, cusped heads
export const gallery=(F,x0,x1,y,h,z,n,m=pale)=>{const q=(x1-x0)/n;F.b(x1-x0,h,.12,recess,(x0+x1)/2,y,z+.06);for(let i=0;i<n;i++){const x=x0+(i+.5)*q,w=q*.72,hs=h-.35-rise(w);F.fl(og(w,hs,1,0,5),hollow,x,y,z+.14);F.ex(ring([[-q/2,hs*.98],[-q/2,h],[q/2,h],[q/2,hs*.98]],og(w,hs,1,0,5).slice(1,-1)),.5,m,x,y,z+.1);
  far(260,()=>{F.g(new THREE.TorusGeometry(w*.2,.07,4,10),m,x,y+hs+w*.28,z+.45)})}for(let i=0;i<=n;i++){const p=F.p(x0+i*q,y,z+.42);cyl(.13,.15,h-.9,m,p[0],y,p[2],7);cyl(.26,.14,.4,soot,p[0],y+h-1.35,p[2],7)}};
// low round shrub or knob, much lighter than the kit's sphere
const ballG=new THREE.SphereGeometry(1,9,6);export const ball=(r,m,x,y,z,o={})=>add(ballG,m,x,y,z,{...o,s:(o.s||[1,1,1]).map(v=>v*r)});
// a loose shrub: a dark core wrapped in small leaf sprays, wider than it is tall
const shrubC=new THREE.IcosahedronGeometry(.84,1);
export const shrubG=(()=>{const p=[],n=[],h=k=>{const s=Math.sin(k*91.7)*43758.5;return s-Math.floor(s)},A=new THREE.Vector3(),U=new THREE.Vector3(),W=new THREE.Vector3(),N=84;
 for(let i=0;i<N;i++){const y=1-1.35*(i+.5)/N,a=i*2.39996,r=Math.sqrt(Math.max(0,1-y*y)),R=.8+.17*h(i+1)+.05*Math.sin(a*2.6+y*5);A.set(Math.cos(a)*r,y,Math.sin(a)*r);U.set(h(i+7)-.5,h(i+17)-.5,h(i+27)-.5).addScaledVector(A,.25).normalize();W.crossVectors(A,U).normalize();U.crossVectors(W,A).addScaledVector(A,(h(i+37)-.4)*.9).normalize();const l=.17+.11*h(i+47),w=l*.6,o=A.clone().multiplyScalar(R),q=[o.clone().addScaledVector(U,-l),o.clone().addScaledVector(W,w),o.clone().addScaledVector(U,l),o.clone().addScaledVector(W,-w)];
  const nn=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0]));const F=nn.dot(A)>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];nn.normalize();if(nn.dot(A)<0)nn.negate();nn.lerp(A,.45).normalize();for(const k of F){p.push(q[k].x,q[k].y,q[k].z);n.push(nn.x,nn.y,nn.z)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g})();
const leaf=['#4c5a26','#5b6a2c','#3c4a24','#6b6a30','#2f3f26'].map(c=>stone(7,c,{scale:1.3,k:1,bump:1.6})),bloom=stone(7,'#7b6a70',{scale:1.3,k:1,bump:1.4});
// shrubs(L): [x,y,z,size, tone 0-4 (5 = in flower), height/width]
export const shrubs=L=>{[...leaf,bloom].forEach((m,k)=>{const Q=L.filter(l=>(l[4]||0)===k);if(Q.length){const P=Q.map(([x,y,z,s,,h=.8],i)=>[x,y+s*h*.3,z,i*1.7,s,s*h,s]);inst(shrubC,m,P);far(100,()=>inst(shrubG,m,P))}})};
// a tapering limb through points P with radii R (bronze figures, drapery, feathers' arm)
export const limb=(P,R,m,seg=8,n)=>{const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.4),N=n||Math.max(2,(P.length-1)*4),fr=c.computeFrenetFrames(N),p=[],ix=[];for(let i=0;i<=N;i++){const t=i/N,u=t*(R.length-1),j=Math.min(R.length-2,Math.floor(u)),r=R.length>1?R[j]+(R[j+1]-R[j])*(u-j):R[0],q=c.getPoint(t);for(let k=0;k<=seg;k++){const a=k/seg*2*PI,A=Math.cos(a)*r,B=Math.sin(a)*r,n1=fr.normals[i],b1=fr.binormals[i];p.push(q.x+n1.x*A+b1.x*B,q.y+n1.y*A+b1.y*B,q.z+n1.z*A+b1.z*B)}}
 for(let i=0;i<N;i++)for(let k=0;k<seg;k++){const a=i*(seg+1)+k;ix.push(a,a+1,a+seg+1,a+1,a+seg+2,a+seg+1)}for(const[e,s]of[[0,1],[N,-1]])for(let k=1;k<seg-1;k++){const a=e*(seg+1);s>0?ix.push(a,a+k+1,a+k):ix.push(a,a+k,a+k+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return add(g,m,0,0,0)};
// a run of small carved blocks: leaf cornices
export const leaves=(F,x0,x1,y,z,s=.34,m=soot)=>far(260,()=>{const n=Math.max(1,Math.round((x1-x0)/(s*1.15))),L=[];for(let i=0;i<=n;i++)L.push([...F.p(x0+(x1-x0)*i/n,y,z),F.ry,s*.6,s*.45,s*.5]);inst(bud,m,L)});
// projecting string course with leaf carving under it
export const course=(F,x0,x1,y,z,d=.35,m=band)=>{F.b(x1-x0,.3,d,m,(x0+x1)/2,y,z+d/2);F.b(x1-x0,.22,d*.6,m,(x0+x1)/2,y-.22,z+d*.3);leaves(F,x0,x1,y-.32,z+d*.45)};
// pierced quatrefoil parapet
export const parapet=(F,x0,x1,y,z,h=1.1,m=pale)=>{const w=x1-x0,n=Math.max(1,Math.round(w/.85)),q=w/n;F.b(w,.2,.36,m,(x0+x1)/2,y,z);F.b(w,.22,.42,band,(x0+x1)/2,y+h-.22,z);far(500,()=>{for(let i=0;i<=n;i++)F.b(.14,h-.4,.24,m,x0+i*q,y+.2,z)});far(260,()=>{const L=[],g=new THREE.TorusGeometry(q*.36,.08,3,6);for(let i=0;i<n;i++)L.push([...F.p(x0+(i+.5)*q,y+h*.48,z),F.ry]);inst(g,m,L)})};
