// Shared by mudd.js, mudd-cepsr.js and mudd-fairchild.js: materials, walls pierced by real window openings, and roof fans.
import {lines,THREE,add,box,cyl,bar,inst,M4,far,alu,iron,dark,stone,plain,pmat} from '../kit.js';
// L the campus deck, A the terrace before CEPSR, three steps up
export const L=4.3,A=L+.48,P=Math.PI,S=[-1,1];
// ---- materials. Large slabs with open joints: Mudd's pink-grey granite, CEPSR's limestone, Fairchild's concrete base (one shader, three tints)
const slab=c=>pmat('muddSlab',{params:{color:c},body:`
 vec3 a=abs(Nw);vec2 uv=a.y>a.x&&a.y>a.z?vWP.xz:a.x>a.z?vec2(vWP.z,vWP.y):vec2(vWP.x,vWP.y);vec3 T=a.x>a.z?vec3(0,0,1):vec3(1,0,0),B=a.y>a.x&&a.y>a.z?vec3(0,0,1):vec3(0,1,0);
 vec2 q=vec2(uv.x/1.859,(uv.y-4.3)/.82);vec2 fw=fwidth(q)+1e-4,e=abs(fract(q+.5)-.5);vec2 j=(1.-smoothstep(vec2(.007,.014),vec2(.007,.014)+fw,e))*min(vec2(1.),vec2(.02,.04)/fw);
 float t=h21(floor(q)+3.),st=vn(vec2(uv.x*1.3,uv.y*.13))*.6+vn(uv*.35)*.4;gAlb*=alb(1,uv*.3,.45)*(.95+.09*t)*(.86+.24*st)*(1.-.42*max(j.x,j.y)*step(a.y,.7));
 vec4 n=nrm(1,uv*.3,.35);gN=normalize(Nw*n.z+T*n.x+B*n.y);gR=.82;`,emis:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*.075;'});
export const pink=slab('#aea296'),lime=slab('#d2c9b8'),conc=slab('#c3bfb4');
// eight-inch quarry tiles cast into metal panels
export const tileM=pmat('muddTile',{params:{color:'#966455'},body:`
 vec3 a=abs(Nw);vec2 uv=a.x>a.z?vec2(vWP.z,vWP.y):vec2(vWP.x,a.y>.7?vWP.z:vWP.y);vec2 q=uv/.203,fw=fwidth(q)+1e-4,e=abs(fract(q)-.5);vec2 j=smoothstep(vec2(.455)-fw,vec2(.455),e)*min(vec2(1.),vec2(.1)/fw);
 float t=h21(floor(q)),lod=smoothstep(.9,.3,fw.y);gAlb*=mix(1.,.84+.3*t,lod)*(.88+.2*vn(uv*.6));gAlb=mix(gAlb,vec3(.36,.29,.25),max(j.x,j.y)*.38);gR=mix(.42,.8,max(j.x,j.y));`,emis:'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.78,.5)*uNight*.05;'});
export const brk=stone(0,'#766059',{scale:.42,k:.5,bump:.6,flood:.04}),white=plain('#d8d5ca',.55),tin=plain('#a9acab',.45,.3),grey=stone(3,'#8d959a',{k:.4,bump:.15,rough:.55,metal:.3}),roofM=stone(3,'#4b4a48',{k:.7,bump:.4}),paleRoof=stone(3,'#aaa598',{k:.7,bump:.3}),blind=stone(3,'#b3b1a5',{k:.2,bump:.05,flood:.5});
// window glass: dark, or with the lights left on
export const dimG=stone(3,'#1c262f',{k:.1,bump:0,rough:.09,flood:.5}),litG=stone(3,'#3a342c',{k:.1,bump:0,rough:.09,flood:8.5});
export const seam=pmat('hmseam',{params:{color:'#a3c2a8',roughness:.62},body:`
 float u=abs(Nw.x)>abs(Nw.z)?vWP.z:vWP.x;float fx=fwidth(u),f=abs(fract(u/.6)-.5)*.6,sm=smoothstep(.25-fx,.288,f),lod=smoothstep(.4,.1,fx);
 gAlb*=mix(.8,1.12,vn(vec2(u*.9,vWP.y*.6)+3.))*(.86+.24*vn(vWP.xz*.2));gAlb*=1.-.33*sm*lod;gR=.62;`});
// ---- shapes
// cut lettering that leaves the stone round it alone
export const sig=(t,w,h,x,y,z,ry,px)=>{const e=lines(t,w,h,x,y,z,ry,px,{color:'#3b352e',shade:'#fff0',weight:'600'});e.material.depthWrite=false;return e};
export const block=(a,b,c,d,y,h,m,o)=>box(b-a,h,d-c,m,(a+b)/2,y,(c+d)/2,o);
// a face: u runs to the right seen from outside, v points out
export const F=(x,z,ry)=>{const p=M4(x,z,ry);return{p,ry,b:(w,h,d,m,u,y,v=0,o)=>box(w,h,d,m,...p(u,y,v),{ry,...o})}};
// a flat wall with openings [[u,y,w,h],...]; pwp takes any outline [[u,y],...]
export const pwp=(f,pts,holes,m,v=0)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));for(const[u,y,w,h]of holes)s.holes.push(new THREE.Path([[u,y],[u,y+h],[u+w,y+h],[u+w,y]].map(p=>new THREE.Vector2(...p))));return add(new THREE.ShapeGeometry(s),m,...f.p(0,0,v),{ry:f.ry})};
export const pw=(f,a,b,y0,y1,holes,m,v)=>pwp(f,[[a,y0],[b,y0],[b,y1],[a,y1]],holes,m,v);
// ---- many small boxes, panes and reveals, collected here and drawn as a few instanced sets by flush()
const Q=new Map(),unit=new THREE.BoxGeometry(1,1,1),pl=new THREE.PlaneGeometry(1,1),rv=(()=>{const g=new THREE.BufferGeometry(),p=[],n=[],h=.5,q=(a,b,c,d,m)=>{for(const v of[a,b,c,a,c,d]){p.push(...v);n.push(...m)}};
 q([-h,-h,0],[h,-h,0],[h,-h,-1],[-h,-h,-1],[0,1,0]);q([-h,h,-1],[h,h,-1],[h,h,0],[-h,h,0],[0,-1,0]);q([-h,-h,0],[-h,-h,-1],[-h,h,-1],[-h,h,0],[1,0,0]);q([h,-h,-1],[h,-h,0],[h,h,0],[h,h,-1],[-1,0,0]);
 g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(p.length/3*2,2));return g})();
const push=(g,m,d,e)=>{const k=g.uuid+m.uuid+d;(Q.get(k)||Q.set(k,{g,m,d,l:[]}).get(k)).l.push(e)};
// box w x h x d centred at (x,y,z)
export const many=(m,d,x,y,z,ry,w,h,t)=>push(unit,m,d,[x,y,z,ry,w,h,t]);
export const flush=()=>{for(const q of Q.values())far(q.d,()=>inst(q.g,q.m,q.l));Q.clear()};
const h1=(a,b,c)=>{const s=Math.sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return s-Math.floor(s)};
// a window in an opening of a pierced wall. o: d depth, rev reveal material, fr frame material, rail height of the cross bar (0..1), mull number of uprights,
// sill material, head [height, material] of a solid panel over the glass, lit chance the light is on, bl false for no blinds
export function win(f,u,y,w,h,o={}){const d=o.d??.2,fr=o.fr||white,ry=f.ry,c=f.p(u,0,0),r=h1(c[0],y,c[2]),r2=h1(c[2],y,c[0]),hd=o.head?o.head[0]:0,gh=h-hd,q=(uu,yy,v,ww,hh,t,m=fr,dd=250)=>many(m,dd,...f.p(uu,yy,v),ry,ww,hh,t);
 push(rv,o.rev||white,Infinity,[...f.p(u,y+h/2,0),ry,w,h,d]);push(pl,r<(o.lit??.45)?litG:dimG,Infinity,[...f.p(u,y+gh/2,-d+.01),ry,w,gh,1]);
 if(hd)q(u,y+gh+hd/2,-d+.04,w,hd,.08,o.head[1],700);
 if(o.bl!==false&&r2>.45){const b=gh*(.2+.6*h1(r,r2,3));push(pl,blind,400,[...f.p(u,y+gh-b/2,-d+.02),ry,w,b,1])}
 const t=o.t||.07;for(const s of S){q(u+s*(w-t)/2,y+gh/2,-d+.05,t,gh,.08);q(u,y+gh/2+s*(gh-t)/2,-d+.05,w,t,.08)}if(o.rail)q(u,y+gh*o.rail,-d+.05,w,t*.8,.07);for(let i=1;i<=(o.mull||0);i++)q(u-w/2+w*i/(o.mull+1),y+gh/2,-d+.05,t*.9,gh,.08);
 if(o.sill)q(u,y-.06,.03,w+.16,.12,.2,o.sill)}
// a framed pane set on the face of a wall
export const flat=(f,u,y,w,h,n=1)=>{f.b(w,h,.06,dimG,u,y,.02);for(const s of S){f.b(.08,h,.1,white,u+s*(w/2),y,.04);f.b(w+.08,.08,.1,white,u,y+(s>0?h:0)-.04,.04)}for(let i=1;i<=n;i++)f.b(.07,h,.1,white,u-w/2+w*i/(n+1),y,.04);f.b(w,.06,.1,white,u,y+h*.62,.04)};
// pipe handrail between two points, with posts
export const hand=(a,b,m=tin,k=[1.02,.55])=>{const l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(l/1.7));for(const h of k)bar([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.026,m,8,{far:250});for(let i=0;i<=n;i++){const t=i/n;cyl(.022,.022,1.1,m,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-.06,a[2]+(b[2]-a[2])*t,8,{far:250})}};
// cooling-tower fan: a short cylinder with blades you can see into
export function fan(x,y,z,r,m,bl=paleRoof){add(new THREE.CylinderGeometry(r,r*1.04,.7,28,1,true),m,x,y+.35,z);add(new THREE.TorusGeometry(r,.06,6,28).rotateX(P/2),m,x,y+.7,z);cyl(r*.98,r*.98,.05,dark,x,y+.02,z,24);cyl(r*.2,r*.2,.3,m,x,y+.35,z,12);
 far(400,()=>{for(let i=0;i<6;i++){const a=i*P/3+x;box(r*.8,.05,r*.38,bl,x+Math.cos(a)*r*.56,y+.45,z-Math.sin(a)*r*.56,{ry:a,rx:.3})}for(const k of[0,1])box(k?.08:r*2,.06,k?r*2:.08,iron,x,y+.68,z)})}
