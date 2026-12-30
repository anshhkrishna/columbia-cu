// Milbank, Brinckerhoff and Fiske Halls (Lamb & Rich / Charles A. Rich, 1896-98) and the Arthur Ross Courtyard:
// Barnard's first buildings on Morningside Heights. A U of dark red brick open to the south, four storeys over a
// rusticated limestone basement, terracotta trim, a copper-topped cornice, a tiled loggia round the head of the court
// and the Arthur Ross Greenhouse (1998) on the roof. Outline, roof heights and bulkheads are from the survey and the
// 2024 orthophoto; fronts follow photographs from 120th Street, Broadway, Claremont Avenue and inside the court.
import {THREE,add,box,cyl,sphere,lathe,prism,bar,solid,inst,M4,pedi,balus,fence,bench,put,far,froof,lime,gran,smooth,step,brick,glass,dkb,copper,bronze,iron,dark,wood2,wood,globe,alu,concrete,hedgeM,stone,plain,pmat,addSolid,slabs as SLABS,groundAt} from '../kit.js';
import {facade} from '../mats.js';
// levels: G court paving, LG loggia floor, F1 the first floor (top of the basement), SL/HT window sills and heights floor by floor,
// B4 the band under the top floor, ET foot of the entablature, CT top of the cornice
const G=-5.6,LG=-5.3,F1=-3.6,SL=[-3.45,1.8,6.2,10.95],HT=[3.05,2.45,2.4,2.3],B4=10.13,ET=15,CT=17.44,AX=-184.25,FD=200;   // FD: how far off the fine detail is still drawn
const BR=[.165,.083,.064],SD=7,K=.97;   // brick tint; window-shader seed and its width factor
// the outline, clockwise from the north-west corner: 120th Street, Broadway, round the court, Claremont Avenue
const OUT=[[-214.1,-296.5],[-202.1,-296.5],[-202.1,-296],[-166.2,-296],[-166.2,-296.5],[-153.7,-296.5],[-153.7,-283.4],[-155.1,-283.4],[-155.1,-260.7],[-153.7,-260.7],[-153.7,-247.5],[-169.9,-247.5],[-169.9,-260.6],[-166.5,-260.6],[-166.5,-276.3],[-202,-276.3],[-202,-260.6],[-198.1,-260.6],[-198.1,-247.5],[-214.1,-247.5],[-214.1,-259.6],[-213.5,-259.6],[-213.5,-284],[-214.1,-284]];
export const drop=[/^Milbank/];
export const level=[[-205,-280,-165,-248,G]];
// the loggia floor: one step above the court
export const slabs=[{x0:-202,x1:-166.5,z0:-276.3,z1:-272.6,y0:LG},{x0:-202,x1:-198.7,z0:-272.6,z1:-260.6,y0:LG},{x0:-169.8,x1:-166.5,z0:-272.6,z1:-260.6,y0:LG},{x0:-189.5,x1:-179,z0:-272.6,z1:-271.6,y0:LG}];
// garden plan (mirrored about AX): rounded-corner rectangle, the lawn in its hedge, and the planted beds with paths between
const rr=(x0,z0,x1,z1,r)=>{const L=[];for(const[cx,cz,a0]of[[x1-r,z1-r,0],[x0+r,z1-r,1],[x0+r,z0+r,2],[x1-r,z0+r,3]])for(let i=0;i<=6;i++){const a=(a0+i/6)*Math.PI/2;L.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}return L};
const LAWN=rr(-188.3,-269.4,-180.2,-255.4,2.6),mir=r=>r.map(p=>[2*AX-p[0],p[1]]).reverse();
const BEDW=[[[-197,-270.3],[-190.7,-270.3],[-190.7,-262.9],[-197,-262.9]],[[-197.7,-261],[-190.7,-261],[-190.7,-254.9],[-189.6,-253.2],[-186.4,-252.4],[-186.4,-247.6],[-197.7,-247.6]]];
const BEDS=[...BEDW,...BEDW.map(mir)];
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 // brick court between the wings, the lawn and the beds
 R(Br,-198.7,-272.6,-169.8,-260.6);R(Br,-198.1,-260.7,-169.9,-244);R(Br,-214.8,-248,-157.9,-239.4);R(Gn,-202,-276.3,-166.5,-272.6);R(Gn,-202,-272.6,-198.7,-260.6);R(Gn,-169.8,-272.6,-166.5,-260.6);R(Gn,-189.5,-272.6,-179,-271.2);
 g.fillStyle=Gs;for(const r of[LAWN,...BEDS]){poly(r);g.fill()}
 // planted strips behind the granite walls of the street fronts
 R(Gs,-214.1,-299.4,-190.4,-296.4);R(Gs,-177.9,-299.4,-153.6,-296.4);R(Gn,-190.4,-299.4,-177.9,-296);
 R(Gs,-155.2,-283.4,-152.8,-276.9);R(Gs,-155.2,-267.2,-152.8,-260.7);R(Gs,-153.8,-296.4,-152.8,-283.4);R(Gs,-153.8,-260.7,-152.8,-248);
 R(Gs,-216.5,-296.5,-213.4,-275);R(Gs,-216.5,-268.6,-213.4,-248)}
export const places=[['Milbank Hall',-184,-286,26,'Barnard\'s first building on Morningside Heights, 1897. Its north front faces West 120th Street.'],['Arthur Ross Courtyard',-184,-262,15,'The garden court between the wings of Milbank, with a tiled loggia at its head.'],['Brinckerhoff Hall',-161,-270,14,'The east wing, 1898, on Broadway. The Minor Latham Playhouse is inside.'],['Fiske Hall',-207,-270,14,'The west wing, 1898, on Claremont Avenue.'],['Arthur Ross Greenhouse',-185,-284,9,'On the roof since 1998: more than 2,000 square feet under glass.']];
export const stops=[['Milbank courtyard',-184.2,-250,0],['Milbank on 120th Street',-184,-306,3.14]];
export const trees=[[-194.7,-267.3,10,1],[-193.2,-258,11,3],[-192.8,-250.4,10,1],[-178.9,-257.3,8,3]];


// ---- materials of this place
const terra=stone(1,'#9a866c',{k:.5,bump:.4,flood:.08}),terD=stone(1,'#6f6252',{k:.6,bump:.5,flood:.06}),tileM=stone(3,'#a2553c',{k:.6,bump:.6}),barM=plain('#1b2220',.5,.3,'wbar'),plaster=plain('#cfc8b8',.9,0,'plas'),ghF=plain('#3b3f38',.9,0,'ghf'),acM=plain('#a3a49f',.6,.2,'acu'),brk=stone(0,'#795246',{scale:.42}),alm=plain('#aeb5b6',.4,.55,'ghw'),roofD=plain('#3a3c3f',.85,.1,'mroof'),roofM=plain('#a8c8bb',.65,.1,'wroof'),roofT=stone(3,'#8d7f6c',{k:.5,bump:.3}),brass=plain('#8d7040',.4,.6,'brass'),
 ghG=pmat('ghglass',{params:{color:'#8fb0ba',roughness:.05,metalness:.2,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}}),leaf=stone(7,'#485a2e',{scale:.9,k:.9,bump:1.2}),leafD=stone(7,'#34472b',{scale:.9,k:.9,bump:1.2}),grass=stone(7,'#a08455',{scale:.9,k:.9,bump:1.2});
// a leafy bush: a ball with a lumpy, irregular surface, foot at y=0, about 1 m across and 1 m high
const bushM=(a,b)=>{const g=new THREE.SphereGeometry(.5,a,b),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize(),k=1+.2*Math.sin(n.x*7+1)*Math.sin(n.y*6+2)*Math.sin(n.z*7+.5)+.1*Math.sin(n.x*13+n.y*9)*Math.cos(n.z*14+n.y*5);v.multiplyScalar(k);p.setXYZ(i,v.x,Math.max(-.3,v.y)+.3,v.z)}g.computeVertexNormals();return g},bushG=bushM(16,10),sprigG=bushM(7,5);
// a tuft of dry ornamental grass, 1 m high: thin blades fanning out from the foot
const tuftG=(()=>{const P=[];for(let i=0;i<46;i++){const a=i*2.4,b=.12+.3*((i*.618)%1),h=.65+.35*((i*.37)%1),dx=Math.cos(a),dz=Math.sin(a),w=.014,x0=dx*.05,z0=dz*.05;P.push(x0-dz*w,0,z0+dx*w,x0+dz*w,0,z0-dx*w,dx*b,h,dz*b,x0+dz*w,0,z0-dx*w,x0-dz*w,0,z0+dx*w,dx*b,h,dz*b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((v,i)=>i%3===1?1:0),3));return g})();
const hsh=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)};
export default function build(){
 // carved lettering. Not put under far(): the few names here are what people look for
 const txt=(t,w,h,p,ry,col='#1c150e')=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.max(32,Math.round(1024*h/w));const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';const q=c.height*.8;g.font=`${q}px Georgia,'Times New Roman',serif`;try{g.letterSpacing=(q*.14)+'px'}catch{}g.fillStyle='#fff7';g.fillText(t,513,c.height/2+2,1000);g.fillStyle=col;g.fillText(t,512,c.height/2,1000);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tx,transparent:true,alphaTest:.12,roughness:1,polygonOffset:true,polygonOffsetFactor:-2}));e.position.set(...p);e.rotation.y=ry;e.receiveShadow=true;return put(e)};
 const N=OUT.length,nrm=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return[dz/l,-dx/l]};
 // an outline pushed out (or in) by d
 const offs=(R,d)=>{const n=R.length;return R.map((v,i)=>{const a=nrm(R[(i+n-1)%n],v),b=nrm(v,R[(i+1)%n]),k=d/(1+a[0]*b[0]+a[1]*b[1]);return[v[0]+k*(a[0]+b[0]),v[1]+k*(a[1]+b[1])]})},off=d=>offs(OUT,d);
 // a level slab of any outline from y0 to y1, with an optional hole
 const slab=(r,y0,y1,m,hole,o)=>{if(hole&&r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1]},0)>0)r=r.slice().reverse();const s=new THREE.Shape(r.map(p=>new THREE.Vector2(p[0],-p[1])));if(hole)s.holes.push(new THREE.Path(hole.map(p=>new THREE.Vector2(p[0],-p[1]))));const g=new THREE.ExtrudeGeometry(s,{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);return add(g,m,0,y0,0,o)};
 // each wall face: u runs from the viewer's left along the wall, o is distance out from it; ro turns a thing built facing +z to face outward
 const FA=OUT.map((a,i)=>{const b=OUT[(i+1)%N],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),n=[dz/len,-dx/len];return{a,b,len,n,ro:Math.atan2(n[0],n[1]),p:(u,y,o=0)=>[b[0]-dx/len*u+n[0]*o,y,b[1]-dz/len*u+n[1]*o]}});
 // trim is thousands of plain blocks: collected here and drawn as a few instanced meshes
 const LI=[],LF=[],TI=[],TF=[],TD=[],IR=[],BK=[],DK=[],AC=[],GL=[];let acOn=0;
 const Q=(L,f,u,y,w,h,o,e=.1)=>{const p=f.p(u,y+h/2,(o-e)/2);L.push([p[0],p[1],p[2],f.ro,w,h,o+e])};
 const fb=(f,u,y,w,h,o,m,e=.1)=>box(w,h,o+e,m,...f.p(u,y,(o-e)/2),{ry:f.ro});
 // splayed stones of the flat arches: a lintel, a raised key and two raised end stones, in limestone (A) or terracotta (B)
 const trap=(b0,b1,t0,t1,h,d)=>{const s=new THREE.Shape([[b0,0],[b1,0],[t1,h],[t0,h]].map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-.08);return g};
 const gA=[trap(-.68,.68,-.98,.98,.5,.13),trap(-.13,.13,-.2,.2,.78,.22),trap(-.74,-.5,-1.1,-.8,.66,.18),trap(.5,.74,.8,1.1,.66,.18),trap(-.42,-.2,-.62,-.32,.62,.16),trap(.2,.42,.32,.62,.62,.16)],AR={A:gA.map(()=>[]),B:gA.map(()=>[])};
 const arch5=(k,f,u,y,W)=>{const P=(i,du,sx=1)=>{const p=f.p(u+du,y,0);AR[k][i].push([p[0],p[1],p[2],f.ro,sx,1,1])},e=(W-1.25)/2;P(0,0,(W+.1)/1.36);P(1,0);P(2,-e);P(3,e);P(4,-e*.5);P(5,e*.5)};

 // ---- brick walls. Plain brick everywhere, and one pane of the shared window shader (reveal, sash, blinds, light at night) per window
 const FW={P:[],N:[],C:[],W:[],K:[],T:[],F:[]};let nw=0;
 const quad=(f,u0,u1,y0,y1,wx,wy,wl,H,fh,bay)=>{const a=f.p(u1,y0),b=f.p(u0,y0),t=[(f.b[0]-f.a[0])/f.len,0,(f.b[1]-f.a[1])/f.len],w=u1-u0,h=y1-y0;
  const A=[a[0],y0,a[2],wx,wy],B=[b[0],y0,b[2],wx+w,wy],C=[b[0],y1,b[2],wx+w,wy+h],D=[a[0],y1,a[2],wx,wy+h];for(const q of[A,D,B,B,D,C]){FW.P.push(q[0],q[1],q[2]);FW.N.push(f.n[0],0,f.n[1]);FW.C.push(...BR);FW.W.push(q[3],q[4],wl,H);FW.K.push(0,SD,0);FW.T.push(...t);FW.F.push(fh,bay,0,0)}};
 const bw=(f,u0,u1,y0,y1)=>{if(u1-u0>.01&&y1-y0>.01)quad(f,u0,u1,y0,y1,f.k+f.len-u1,y0+20,1,99,4,99)};
 const pane=(f,u,w,y,h)=>{const fh=h/.6,bay=w/(.42*K),bb=bay*1.0005,j=nw++,e=.05;quad(f,u-w/2-e,u+w/2+e,y-e,y+h+e,(j+.5)*bb-w/2-e,.2+1.5*fh-h/2-e,1000.5*bay,3*fh+.6,fh,bay)};
 // one face: rows[storey] is a list of windows {u,w,s (trim),wide,x (bricked up),y,h}
 const face=(f,rows,y0=F1-.6,y1=ET+.3)=>{let y=y0;for(const R of rows){if(!R||!R.length)continue;const W=[];for(const o of R){o.y??=SL[o.fl];o.h??=HT[o.fl];win(f,o);if(o.x)continue;W.push([o.u,o.w]);if(o.wide)for(const q of[-1,1])W.push([o.u+q*(o.w/2+.39),.5])}
   if(!W.length)continue;W.sort((a,b)=>a[0]-b[0]);const a=R[0].y-.05,b=R[0].y+R[0].h+.05;bw(f,0,f.len,y,a);let u=0;for(const[c,w]of W){bw(f,u,c-w/2-.05,a,b);pane(f,c,w,R[0].y,R[0].h);u=c+w/2+.05}bw(f,u,f.len,a,b);y=b}bw(f,0,f.len,y,y1)};
 // ---- the stone round one window. s: g rusticated terracotta surround with a splayed head, e keyed terracotta frame, s splayed flat arch,
 //      f narrow blocked frame, p pediment with an iron balcony, d pediment only, - nothing. Wide windows have two stone mullions and side lights.
 const win=(f,o)=>{const{u,s,wide,fl}=o,Wc=o.w,y0=o.y,h=o.h,y1=y0+h,W=wide?Wc+1.28:Wc;if(s==='-')return;
  if(acOn&&fl<3&&!wide&&!o.x&&s!=='p'&&hsh(u+f.ro*7,fl+f.len)<.24){Q(AC,f,u,y0+.02,.64,.42,.4);Q(DK,f,u,y0+.08,.5,.3,.41)}
  if(wide&&!o.x)for(const q of[-1,1])Q(LI,f,u+q*(Wc/2+.07),y0,.14,h,.05);
  if(s==='g'){Q(LI,f,u,y0-.1,W+.3,.1,.12);const n=8,c=(h-.02)/n;for(let k=0;k<n;k++)for(const q of[-1,1]){const w=k%2?.27:.42;Q(k%2?TD:TI,f,u+q*(W/2+w/2),y0+k*c,w,c-.015,k%2?.05:.12)}arch5('B',f,u,y1,W)}
  else if(s==='e'){Q(LI,f,u,y0-.18,W+.72,.18,.16);const n=7,c=h/n;for(const q of[-1,1]){Q(TI,f,u+q*(W/2+.07),y0,.14,h+.1,.12);for(let k=0;k<n;k++)Q(TI,f,u+q*(W/2+(k%2?.2:.16)),y0+k*c,k%2?.4:.32,c-.02,.06)}
   Q(TI,f,u,y1,W+.28,.12,.12);const m=5,v=(W+.86)/m;for(let k=0;k<m;k++)Q(TI,f,u+(k-2)*v,y1+.1,v-.02,.34,.08);Q(TD,f,u,y1+.44,W+.94,.08,.13)}
  else if(s==='f'){Q(TD,f,u,y0-.16,W+.66,.16,.16);for(const q of[-1,1]){Q(TD,f,u+q*(W/2+.17),y0,.34,h+.34,.06);for(let k=0;k<10;k++)Q(TF,f,u+q*(W/2+.24),y0+.03+k*h/10,.18,h/10-.05,.1)}Q(TD,f,u,y1,W,.34,.06);for(let x=-W/2-.2;x<=W/2+.21;x+=.24)Q(TF,f,u+x,y1+.14,.17,.18,.1)}
  else if(s==='s'){Q(LI,f,u,y0-.18,W+.44,.18,.15);arch5('A',f,u,y1,W);if(wide)for(const q of[-1,1]){const p=f.p(u+q*(Wc/2+.07),y1,0);AR.A[1].push([p[0],p[1],p[2],f.ro,1,1,1])}}
  else if(s==='p'||s==='d'){const lo=s==='p'?.7:.3;for(const q of[-1,1]){Q(LI,f,u+q*(W/2+.15),y0-lo,.3,h+lo,.12);Q(LI,f,u+q*(W/2+.38),y1+.02,.2,.56,.24);Q(LI,f,u+q*(W/2+.38),y1-.22,.16,.26,.16)}
   Q(LI,f,u,y1,W+.6,.16,.14);Q(TI,f,u,y1+.16,W+.56,.4,.09);Q(LI,f,u,y1+.56,W+1.3,.12,.34);if(s==='p')Q(DK,f,u,y0,.09,h,.03);
   pedi(W+1.3,.6,.4,lime,...f.p(u,y1+.68,.12),f.ro);pedi(W+.6,.36,.06,terD,...f.p(u,y1+.74,.32),f.ro);for(const q of[-1,1])add(new THREE.SphereGeometry(.2,10,7),terD,...f.p(u+q*(W/2+.32),y1+1.02,.12),{s:[1.3,1,.8]});
   if(s==='p'){const bw=W+(o.bw||1.9),by=y0-.86;Q(LI,f,u,by,bw,.16,.95);Q(LI,f,u,by-.1,bw-.2,.1,.85);for(const q of o.br||[-1,0,1]){Q(TI,f,u+q*(bw/2-.35),by-.5,.26,.4,.66);Q(TI,f,u+q*(bw/2-.35),by-.8,.22,.32,.36);Q(TD,f,u+q*(bw/2-.35),by-1.05,.16,.26,.18)}
    for(const yy of[by+.22,by+1.12]){Q(IR,f,u,yy,bw-.1,.04,.9,-.86);for(const q of[-1,1])Q(IR,f,u+q*(bw/2-.07),yy,.04,.04,.9,.0)}
    for(let x=-bw/2+.07;x<=bw/2-.06;x+=.13)Q(IR,f,u+x,by+.16,.02,1,.9,-.88);for(const q of[-1,1])for(let o=.12;o<.88;o+=.13)Q(IR,f,u+q*(bw/2-.07),by+.16,.02,1,o,-o+.02)}
   else Q(LI,f,u,y0-.3,W+.8,.16,.18)}};
 // the same window centres on all four floors; st(i) gives the trims of bay i, bottom floor first ('w' = wide)
 const bays=(U,w,st,mod)=>{const R=[[],[],[],[]];U.forEach((u,i)=>{const s=typeof st==='string'?st:st(i);for(let fl=0;fl<4;fl++){if(s[fl]==='.')continue;const o={u,w,fl,s:s[fl],wide:s[4]==='w'};mod&&mod(o,i);R[fl].push(o)}});return R};
 const even=(f,n)=>Array.from({length:n},(_,i)=>(i+.5)*f.len/n),sym=(f,L)=>[...L.map(v=>f.len/2-v),...(L.includes(0)?[]:[]),...L.filter(v=>v).map(v=>f.len/2+v).reverse()];
 // one long sill under each pair
 const sills=(f,P)=>{for(const[a,b]of P)for(const q of[-1,1])for(const fl of[1,2])Q(LI,f,f.len/2+q*(a+b)/2,SL[fl]-.18,Math.abs(b-a),.18,.15)};
 // rusticated quoins up one end of a face
 const quo=(f,end,par)=>{const nq=26,hq=(ET-F1)/nq;for(let k=0;k<nq;k++){const w=Math.min(f.len,(k+par)%2?1.05:.7);Q(LI,f,end?f.len-w/2:w/2,F1+k*hq+.02,w,hq-.04,.07)}};


 // ---- 120th Street: two pavilions of three bays; between them two pairs of windows either side of the portico and three behind it
 FA.forEach((f,i)=>f.k=i*7.3);acOn=1;const street=i=>i===1?'gpsf':'gesf';
 for(const i of[0,4]){const f=FA[i];face(f,bays(even(f,3),1.4,street));quo(f,0,0);quo(f,1,0)}
 {const f=FA[2];face(f,bays(sym(f,[16.4,13.9,10.2,7.5,3.27,0]),1.2,'gesf'));sills(f,[[16.4,13.9],[10.2,7.5]])}
 for(const i of[1,3,6,8,20,22]){const f=FA[i];face(f,[]);quo(f,0,1)}
 // ---- Broadway (Brinckerhoff) and Claremont Avenue (Fiske): pavilions with a wide middle window. The south pavilion on Broadway holds
 // the Minor Latham Playhouse, and most of its windows are bricked up inside their frames
 for(const i of[5,9,19,23]){const f=FA[i];face(f,bays(even(f,3),1.35,k=>k===1?'gdsfw':'gesf',(o,k)=>{if(i===9&&(o.fl<2||(o.fl===3&&k<2)))o.x=1}));quo(f,0,1);quo(f,1,1)}
 for(const[i,L,P]of[[7,[10,7.55,3.7],[[10,7.55]]],[21,[10.8,8.45,5.95,3.6],[[10.8,8.45],[5.95,3.6]]]]){const f=FA[i],R=bays(sym(f,[...L,0]),1.2,k=>k===L.length?'.psf':'.esf',o=>{if(o.s==='p'){o.br=[-1,1];o.bw=2.9}});R[0]=[-1,1].flatMap(q=>[9.4,5].map(v=>({u:f.len/2+q*v,w:1.3,fl:0,s:'g'}))).sort((a,b)=>a.u-b.u);face(f,R);sills(f,P)}
 acOn=0;
 // ---- the south ends of the wings
 for(const i of[10,18]){const f=FA[i];face(f,bays(even(f,5),1.25,k=>k===2?'gdsfw':'gesf'));quo(f,0,0);quo(f,1,0)}
 // ---- court fronts. Lower court: three bays a side. Under the loggia the first-floor windows are lower
 for(const i of[11,17])face(FA[i],bays(even(FA[i],3),1.25,'gesf'));
 const low=o=>{if(o.fl===0){o.h=2.05;o.s='l'}};
 for(const i of[12,16])face(FA[i],bays(even(FA[i],1),1.25,'fesf',low));
 for(const i of[13,15])face(FA[i],bays(even(FA[i],3),1.25,'fesf',low));
 {const f=FA[14],R=bays(sym(f,[16.2,13.1,10,6.95]),1.3,'fesf',low);acOn=1;for(const u of[-2.25,0,2.25])R[3].push({u:f.len/2+u,w:1.35,fl:3,s:'f'});R[3].sort((a,b)=>a.u-b.u);face(f,R);acOn=0}
 // (the window under the loggia: a plain stone frame)
 for(const i of[12,13,14,15,16]){const f=FA[i];for(const u of i===14?sym(f,[16.2,13.1,10,6.95]):even(f,i%2?3:1)){for(const q of[-1,1])Q(LI,f,u+q*.78,SL[0],.24,2.05,.08);Q(LI,f,u,SL[0]+2.05,1.8,.26,.1);Q(LI,f,u,SL[0]-.12,1.8,.12,.14);
  Q(GL,f,u,LG+.2,1.3,.7,.18);Q(DK,f,u,LG+.2,.05,.7,.2);Q(DK,f,u,LG+.2,1.3,.05,.2);Q(DK,f,u,LG+.85,1.3,.05,.2)}}
 {const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',FW.P,3],['normal',FW.N,3],['color',FW.C,3],['aW',FW.W,4],['aK',FW.K,3],['aT',FW.T,3],['aF',FW.F,4]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));const m=new THREE.Mesh(g,facade());m.castShadow=m.receiveShadow=true;m.name='barnard-milbank:facade';put(m)}

 // (the basement mouldings stop either side of the three doorways)
 const offN=d=>{const o=off(d);return o.flatMap((v,i)=>{const w={7:2.06,21:2.06,14:4.36}[i];if(!w)return[v];const f=FA[i],c=f.len/2;return[v,...[[c+w,d],[c+w,-.05],[c-w,-.05],[c-w,d]].map(([u,k])=>{const p=f.p(u,0,k);return[p[0],p[2]]})]})};
 // ---- limestone basement: channelled stone, a fat roll moulding, a plain band and the water table the brick stands on
 {const a=offN(.16),b=offN(.05),T1=F1-1.42;slab(a,-13,-10.3,lime);for(let y=-10.3;y<T1-.1;y+=.58){slab(b,y,y+.05,terD);slab(a,y+.05,Math.min(T1,y+.58),lime)}
  slab(offN(.24),T1,T1+.06,lime);slab(offN(.31),T1+.06,T1+.2,lime);slab(offN(.24),T1+.2,T1+.27,lime);slab(offN(.13),T1+.27,F1-.36,lime);slab(offN(.28),F1-.36,F1-.26,lime);slab(offN(.36),F1-.26,F1-.08,lime);slab(offN(.24),F1-.08,F1+.05,lime)}
 // basement windows wherever the ground is low enough to leave room
 for(const i of[0,2,4,5,7,9,19,21,23]){const f=FA[i],U=i===2?sym(f,[16.4,13.9,10.2,7.5]):even(f,i===7||i===21?7:3);for(const u of U){const q=f.p(u,0,1.2),g=groundAt(q[0],q[2]).h,h=Math.min(2.2,F1-g-2.1);if(h<.6||((i===7||i===21)&&Math.abs(u-f.len/2)<3)||(i===4&&u>8))continue;
   const y=F1-1.55-h;Q(GL,f,u,y,1.35,h,.19);Q(LI,f,u,y-.14,1.6,.14,.27);for(const s of[-1,1])Q(DK,f,u+s*.65,y,.07,h,.23);Q(DK,f,u,y+h*.5-.03,1.3,.06,.23);Q(DK,f,u,y+h-.06,1.35,.07,.23);Q(DK,f,u,y,.05,h,.23)}}
 // the black service door in the west bay of the 120th Street pavilion
 {const f=FA[4],u=f.len*5/6,q=f.p(u,0,.6),g=groundAt(q[0],q[2]).h,h=Math.min(2.7,F1-g-1.5);fb(f,u,g-.1,1.6,h+.1,.19,dark);fb(f,u,g-.1,1.3,h,.22,iron);fb(f,u+.45,g+1,.08,.16,.27,brass)}

 // ---- F4 sill band and the entablature: architrave, frieze, dentils, modillions, corona, with a copper top behind which the parapet stands
 slab(off(.1),B4-.02,B4+.34,terD);slab(off(.2),B4+.34,B4+.5,terra);slab(off(.13),B4+.5,B4+.62,terra);
 for(const[d,y0,y1]of[[.08,ET,ET+.42],[.13,ET+.42,ET+.5],[.05,ET+.5,ET+1.1],[.16,ET+1.1,ET+1.22],[.13,ET+1.22,ET+1.46],[.3,ET+1.46,ET+1.56],[.34,ET+1.56,ET+1.86],[.95,ET+1.86,ET+2.1],[1.06,ET+2.1,ET+2.28],[1.16,ET+2.28,CT]])slab(off(d),y0,y1,terra);
 slab(off(1.16),CT,CT+.04,copper,off(-.02));slab(off(0),CT,CT+.5,lime,off(-.42));slab(off(.05),CT+.5,CT+.6,lime,off(-.47));
 froof(off(-.42),CT+.02,{color:[.2,.195,.185]});
 for(let i=0;i<N;i++){const f=FA[i];if(f.len<1)continue;const nm=Math.round((f.len+1.2)/.66),sm=(f.len+1.2)/nm;for(let k=0;k<=nm;k++)Q(TF,f,-.6+k*sm,ET+1.58,.2,.26,.9);
  const nd=Math.round((f.len+.5)/.26),sd=(f.len+.5)/nd;for(let k=0;k<=nd;k++)Q(TF,f,-.25+k*sd,ET+1.24,.13,.2,.26);for(let k=0;k<=nd;k++)Q(TF,f,-.25+k*sd,B4+.14,.13,.16,.17)}
 addSolid(OUT,-14,CT+.6);


 // ---- columns: a smooth shaft with entasis on an Attic base; ion adds Ionic volutes facing ro
 const colG=(r,h,seg)=>new THREE.LatheGeometry([[r*1.36,0],[r*1.36,r*.18],[r*1.2,r*.26],[r*1.3,r*.42],[r*1.08,r*.56],[r*1.14,r*.7],[r,r*.82],[r,h*.3],[r*.86,h-r*1.3],[r*.93,h-r*1.24],[r*.93,h-r*1.1],[r*.86,h-r*1.04],[r*.86,h-r*.8],[r*1.14,h-r*.4],[r*1.18,h-r*.28],[.001,h-r*.28]].map(p=>new THREE.Vector2(...p)),seg);
 const column=(x,y,z,r,h,m,ro)=>{box(r*2.9,r*.3,r*2.9,m,x,y,z,{ry:ro||0});add(colG(r,h-r*.6,24),m,x,y+r*.3,z);box(r*2.6,r*.3,r*2.6,m,x,y+h-r*.3,z,{ry:ro||0});
  if(ro!==undefined){const p=M4(x,z,ro);for(const s of[-1,1])add(new THREE.CylinderGeometry(r*.42,r*.42,r*2.5,14).rotateX(Math.PI/2),m,...p(s*r*1.02,y+h-r*.78,0),{ry:ro});box(r*2.3,r*.34,r*2.3,m,x,y+h-r*.72,z,{ry:ro})}
  solid(x-r,x+r,z-r,z+r,y-1,y+h)};
 // a leafy capital: flared bell, two rows of leaves, corner scrolls and an abacus. y is its foot
 const lfG=new THREE.SphereGeometry(1,7,5),cap=(x,y,z,r,m,ro)=>{const h=r*2.1;add(new THREE.CylinderGeometry(r*1.15,r*.84,h,16),m,x,y+h/2,z);const p=M4(x,z,ro);for(let k=0;k<8;k++)for(const j of[0,1]){const a=(k+j*.5)*Math.PI/4;add(lfG,m,...p(Math.sin(a)*r*(.98+j*.14),y+h*(.24+j*.36),Math.cos(a)*r*(.98+j*.14)),{ry:ro+a,s:[r*.3,h*.24,r*.2]})}for(const a of[1,3,5,7])add(new THREE.SphereGeometry(r*.3,8,6),m,...p(Math.sin(a*Math.PI/4)*r*1.5,y+h*.86,Math.cos(a*Math.PI/4)*r*1.5));box(r*2.7,r*.24,r*2.7,m,x,y+h,z,{ry:ro})};
 const tall=(x,y,z,r,h,m,ro)=>{const q=r*2.34;box(r*2.9,r*.3,r*2.9,m,x,y,z,{ry:ro});add(new THREE.LatheGeometry([[r*1.36,0],[r*1.36,r*.18],[r*1.2,r*.26],[r*1.3,r*.42],[r*1.08,r*.56],[r*1.14,r*.7],[r,r*.82],[r,h*.3],[r*.86,h-q-r*.3],[r*.95,h-q-r*.25],[r*.95,h-q-r*.12],[.001,h-q-r*.1]].map(p=>new THREE.Vector2(...p)),26),m,x,y+r*.3,z);cap(x,y+h-q+r*.05,z,r,m,ro);solid(x-r,x+r,z-r,z+r,y-1,y+h)};
 // a covered urn: square foot, fluted-looking bowl, two loop handles and a peaked lid; about 1.45 m tall at k=1
 const urnP=[[.001,.16],[.24,.16],[.13,.26],[.12,.33],[.3,.45],[.46,.66],[.5,.82],[.46,.92],[.34,.98],[.3,1.05],[.36,1.09],[.34,1.14],[.1,1.27],[.12,1.33],[.001,1.4]];
 const urn=(x,y,z,k,m,ry=0)=>{box(.62*k,.16*k,.62*k,m,x,y,z,{ry});lathe(urnP.map(p=>[p[0]*k,p[1]*k]),m,x,y,z,18);const p=M4(x,z,ry);for(const s of[-1,1])add(new THREE.TorusGeometry(.15*k,.045*k,6,10),m,...p(s*.47*k,y+.92*k,0),{ry,s:[.8,1.3,1]})};
 // a carved cartouche h tall: backing plate, wreathed oval, shield, scrolls above, husks below, leaves at the sides
 const cart=(f,u,y,h,m,m2,o=.08)=>{const k=h/3.4,P=(du,dy,e)=>f.p(u+du*k,y+dy*k,o+e*k),B=(r,du,dy,e,s,mm=m)=>{const e0=add(lfG,mm,...P(du,dy,e),{ry:f.ro,s:s.map(v=>v*k)});if(r){e0.rotation.order='YXZ';e0.rotation.z=r}};
  add(new THREE.CylinderGeometry(1,1,.12*k,20).rotateX(Math.PI/2),m2,...P(0,1.75,.04),{ry:f.ro,s:[.98*k,1.4*k,1]});add(new THREE.TorusGeometry(.8*k,.13*k,7,28),m,...P(0,1.75,.16),{ry:f.ro,s:[.88,1.42,1]});add(new THREE.TorusGeometry(.64*k,.06*k,6,26),m2,...P(0,1.75,.16),{ry:f.ro,s:[.88,1.5,1]});
  prism([[-.36,.5],[-.12,.42],[0,.52],[.12,.42],[.36,.5],[.33,-.15],[.18,-.45],[0,-.62],[-.18,-.45],[-.33,-.15]].map(p=>[p[0]*k,p[1]*k]),.12*k,terD,...P(0,1.85,.2),{ry:f.ro});add(lfG,m,...P(0,1.87,.27),{ry:f.ro,s:[.13*k,.24*k,.05*k]});
  for(let q=0;q<22;q++){const a=(q+.5)*Math.PI/11,x=Math.sin(a),y=Math.cos(a),e=q%2?.98:.84;B(-(a+Math.PI/2)+(x>0?.45:-.45),x*e,1.75+y*1.42*(q%2?1:.92),.05+(q%2)*.05,[.12,.33,.1],q%3?m:m2)}for(const s of[-1,1]){B(s*.9,s*.36,3.12,.16,[.17,.34,.15]);B(-s*.5,s*.68,3.0,.14,[.12,.3,.12]);B(s*.7,s*.4,.36,.14,[.13,.36,.12])}
  B(0,0,3.24,.2,[.18,.24,.18]);B(0,0,.5,.2,[.26,.24,.18]);B(0,0,.14,.12,[.16,.26,.12])};

 // ---- the portico on 120th Street: four two-storey columns on pedestals with a balustrade between, a shield, the name in the frieze, urns above
 {const f=FA[2],c=f.len/2,bw=3.27,X=[-1.5,-.5,.5,1.5].map(k=>c+k*bw),r=.46,ch=7.9,ey=F1+ch,w3=bw*3;
  fb(f,c,-13,w3+1.5,F1+13-1.2,2.05,lime);fb(f,c,F1-1.2,w3+1.8,.14,2.2,lime);fb(f,c,F1-1.1,w3+1.4,1.1,.9,lime);
  for(const u of X){fb(f,u,F1-1.1,1.34,.95,2.05,lime);fb(f,u,F1-.15,1.5,.15,2.14,lime);fb(f,u,F1-.95,.9,.65,2.08,smooth);const q=f.p(u,F1,1.4);tall(q[0],F1,q[2],r,ch,lime,f.ro);Q(LI,f,u,F1,.9,ch-.3,.12);Q(LI,f,u,ey-.4,1.1,.4,.2);const t=f.p(u,ey+1.9,1.45);box(.86,.34,.86,lime,t[0],t[1],t[2]);urn(t[0],t[1]+.34,t[2],1.05,terD,f.ro)}
  fb(f,c,ey,w3+1.2,.5,1.95,lime);fb(f,c,ey+.5,w3+1.1,.7,1.9,terra);fb(f,c,ey+1.2,w3+1.5,.14,2.15,lime);fb(f,c,ey+1.34,w3+1.9,.24,2.4,lime);fb(f,c,ey+1.58,w3+2.1,.1,2.5,lime);fb(f,c,ey+1.68,w3+1.2,.24,2,lime);
  far(FD,()=>{for(let u=c-w3/2-.7;u<=c+w3/2+.7;u+=.26)Q(LF,f,u,ey+1.2,.13,.14,2.27,-2.1)});
  txt('MILBANK HALL',6.4,.56,f.p(c,ey+.85,1.925),f.ro,'#4a3b28');
  for(let k=0;k<3;k++){const a=f.p(X[k]+.67,0,1.75),b=f.p(X[k+1]-.67,0,1.75);balus(a[0],a[2],b[0],b[2],F1-1.06)}
  cart(f,c,F1-1.9,2.3,terD,lime,2.1);
  const a=f.p(c-w3/2-.75,0,0),b=f.p(c+w3/2+.75,0,2.1);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),-13,F1)}

 // ---- the Broadway and Claremont doors: a wide arch of banded stone, the hall's name on a tablet under the balcony, a carved shield over the
 // window either side, and a stone stoop down to the pavement
 for(const[i,name,drop]of[[7,'BRINCKERHOFF HALL',2.4],[21,'FISKE HALL',1]]){const f=FA[i],c=f.len/2,R=1.65,sp=F1+1.15,q0=f.p(c,0,3.2),g=groundAt(q0[0],q0[2]).h,L=Math.max(F1-drop,Math.min(F1-drop,g+.5)),ab=(a,r,y=sp)=>[c-Math.sin(a)*r,y+Math.cos(a)*r];
  // bands of limestone running out to the windows, brick between
  for(let k=0;k<5;k++){const y=F1+.1+k*.72,x0=k<2?R+.75:Math.sqrt(Math.max(0,(R+.8)**2-(y+.18-sp)**2));for(const s of[-1,1]){const a=x0-.1,b=k>3?3.3:3.95;Q(LI,f,c+s*(a+b)/2,y,b-a,.36,.12)}}
  for(const s of[-1,1])for(let k=0;k*.36<sp-F1-.05;k++)Q(k%2?TI:LI,f,c+s*(R+.4),F1+.1+k*.36,k%2?.7:.84,.345,k%2?.2:.3);
  // voussoirs
  {const n=13;for(let k=0;k<n;k++){const a0=-Math.PI/2+Math.PI*k/n+.012,a1=-Math.PI/2+Math.PI*(k+1)/n-.012,o=k%2?.76:.96,P=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r],s=new THREE.Shape([P(a0,R),P(a0,R+o),P((a0+a1)/2,R+o*1.01),P(a1,R+o),P(a1,R),P((a0+a1)/2,R*1.003)].map(p=>new THREE.Vector2(...p)));add(new THREE.ExtrudeGeometry(s,{depth:k%2?.16:.3,bevelEnabled:false}),k%2?terra:lime,...f.p(c,sp,-.02),{ry:f.ro})}
   add(new THREE.TorusGeometry(R+.02,.07,6,30,Math.PI),lime,...f.p(c,sp,.14),{ry:f.ro})}
  Q(TI,f,c,sp+R-.1,.5,1,.42);add(lfG,terD,...f.p(c,sp+R+.52,.42),{ry:f.ro,s:[.3,.4,.16]});
  // the tablet between the balcony brackets
  Q(TI,f,c,sp+R+.98,2.9,.62,.2);txt(name,name.length>12?2.7:1.9,name.length>12?.3:.36,f.p(c,sp+R+1.29,.215),f.ro,'#3a2d1e');
  // jambs below the first floor, glazing and doors
  for(const s of[-1,1]){fb(f,c+s*(R+.42),L-.3,.84,F1+.12-L+.3,.32,lime);for(let y=L+.3;y<F1-.1;y+=.58)Q(DK,f,c+s*(R+.42),y,.845,.03,.322)}
  Q(GL,f,c,L,R*2,sp-L,.03);add(new THREE.CircleGeometry(R,28,0,Math.PI),glass,...f.p(c,sp,.03),{ry:f.ro});
  for(const x of[-.62,.62]){Q(DK,f,c+x,L,.14,sp+1.5-L,.09)}Q(DK,f,c,sp-.06,2*R,.1,.08);if(F1-L>2)Q(DK,f,c,F1+.02,2*R,.16,.1);for(const s of[-1,1])Q(DK,f,c+s*(R-.05),L,.1,sp-L,.08);
  {const dh=Math.min(2.35,F1-L>2?2.35:2.05),yd=L;for(const x of[-1.13,-.31,.31,1.13]){const w=Math.abs(x)>1?.86:.6;fb(f,c+x,yd,w,dh,.08,wood2);fb(f,c+x,yd+.95,w-.24,1.1,.095,glass);fb(f,c+x,yd+.2,w-.22,.6,.095,wood)}Q(DK,f,c,yd+dh,2*R,.12,.12);for(const x of[-.08,.08])fb(f,c+x,yd+1,.04,.35,.15,brass)}
  // the first-floor windows either side carry shields
  for(const s of[-1,1])cart(f,c+s*5,SL[0]+HT[0]+.42,1.9,terD,terra,.1);
  // stoop
  const rise=Math.max(.3,L-g),nr=Math.max(2,Math.ceil(rise/.17)),rh=rise/nr,td=.28,ld=1,w=3.2,run=nr*td;
  fb(f,c,g-1.5,w,L-g+1.5,ld,step,0);for(let k=1;k<nr;k++)box(w,L-k*rh-g+1.5,td,step,...f.p(c,g-1.5,ld+(k-.5)*td),{ry:f.ro});
  for(const s of[-1,1]){const o=f.p(c+s*(w/2+.2),0,0);prism([[0,g-1.5],[0,L+.85],[ld,L+.85],[ld+run,g+.8],[ld+run+.2,g+.8],[ld+run+.2,g-1.5]],.4,lime,o[0],0,o[2],{ry:f.ro-Math.PI/2});
   prism([[-.04,L+.85],[ld+.02,L+.85],[ld+run+.02,g+.8],[ld+run+.26,g+.8],[ld+run+.26,g+.9],[ld+run,g+.9],[ld,L+.95],[-.04,L+.95]],.5,smooth,o[0],0,o[2],{ry:f.ro-Math.PI/2});
   const a=f.p(c+s*(w/2),0,0),b=f.p(c+s*(w/2+.4),0,ld+run+.2);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),g-1,L+.95)}
  const a=f.p(c-w/2,0,0),b=f.p(c+w/2,0,ld),e=f.p(c+w/2,0,ld+run),z0=Math.min(a[2],b[2]),z1=Math.max(a[2],b[2]);
  SLABS.push({x0:Math.min(a[0],b[0]),x1:Math.max(a[0],b[0]),z0,z1,y0:L,y1:L,ax:'x',steps:0,look:1});
  SLABS.push({x0:Math.min(b[0],e[0]),x1:Math.max(b[0],e[0]),z0,z1,y0:f.n[0]>0?L:g,y1:f.n[0]>0?g:L,ax:'x',steps:nr,look:1});
  // stone gate piers with iron gates to the areaway either side of the steps (Broadway)
  if(i===7)for(const s of[-1,1]){for(const v of[2.45,4.7]){const p=f.p(c+s*v,0,2),y=groundAt(p[0],p[2]).h;box(.7,2.9,.7,lime,p[0],y-.3,p[2]);box(.82,.35,.82,lime,p[0],y-.05,p[2]);box(.9,.16,.9,lime,p[0],y+2.6,p[2]);box(.66,.14,.66,lime,p[0],y+2.76,p[2]);solid(p[0]-.35,p[0]+.35,p[2]-.35,p[2]+.35,y-1,y+2.8)}
   const a=f.p(c+s*2.8,0,2),b=f.p(c+s*4.35,0,2);fence([[a[0],a[2]],[b[0],b[2]]],{h:2,gap:.13})}}

 // ---- the loggia round the head of the court: Tuscan columns, a stone entablature and red clay tile roofs
 {const R=.25,H=3.95,ey=LG+H,zc=-272.95,xw=-199.05,xe=2*AX-xw,L=[];
  for(const s of[-1,1]){for(let k=0;k<4;k++)L.push([AX+s*(14.8-k*2.4875),zc]);for(let k=1;k<5;k++)L.push([AX+s*14.8,zc+k*2.47]);for(const v of[2.12,4.42])for(const e of[-.35,.35])L.push([AX+s*(v+e),-271.95])}
  inst(colG(R,H-R*.6,14),lime,L.map(p=>[p[0],LG+R*.3,p[1]]));inst(new THREE.BoxGeometry(R*2.9,R*.3,R*2.9),lime,L.map(p=>[p[0],LG+R*.15,p[1]]));inst(new THREE.BoxGeometry(R*2.6,R*.3,R*2.6),lime,L.map(p=>[p[0],LG+H-R*.15,p[1]]));
  L.forEach(p=>solid(p[0]-R,p[0]+R,p[1]-R,p[1]+R,LG-1,ey));
  for(const s of[-1,1]){const x=AX+s*4.85;box(.5,H,.5,lime,x,LG,-272.95);solid(x-.25,x+.25,-273.2,-272.7,LG-1,ey);
   // range beams and cornices, north then the side
   const x0=AX+s*4.85,x1=AX+s*15.1;box(Math.abs(x1-x0),.6,.56,lime,(x0+x1)/2,ey,zc);box(Math.abs(x1-x0)+.3,.13,.86,lime,(x0+x1)/2,ey+.6,zc);
   box(.56,.6,12.7,lime,AX+s*14.8,ey,zc+6.2);box(.86,.13,12.9,lime,AX+s*14.8,ey+.6,zc+6.25);box(.6,H,.3,lime,AX+s*14.8,LG,-260.76);
   // tiled roofs: sloped slabs with rolls
   prism([[0,1.05],[0,.8],[-3.85,-.83],[-3.85,-.58]],12.6,tileM,AX+s*11.45,0,-276.3,{ry:Math.PI/2});
   prism(s<0?[[0,1.05],[0,.8],[3.45,-.83],[3.45,-.58]]:[[0,1.05],[0,.8],[-3.45,-.83],[-3.45,-.58]],15.7,tileM,AX-s*-17.75,0,-268.45);
   box(10.3,.08,3.1,plaster,AX+s*9.95,ey+.5,-274.75);box(2.9,.08,15.6,plaster,AX+s*16.3,ey+.5,-268.5);
   box(12.6,.1,.16,lime,AX+s*11.45,1.05,-276.22);box(.16,.1,15.7,lime,AX+s*17.67,1.05,-268.45)}
  (()=>{const lN=Math.hypot(3.85,1.63),lW=Math.hypot(3.45,1.63),A=[],B=[],C=[];for(let x=5.25;x<14.5;x+=.3)for(const s of[-1,1])A.push([AX+s*x,.27,-274.375]);for(let z=-272.2;z<-260.8;z+=.3){B.push([-200.275,.27,z]);C.push([2*AX+200.275,.27,z])}
   inst(new THREE.CylinderGeometry(.075,.075,lN,6).rotateX(Math.atan2(3.85,-1.63)),tileM,A);inst(new THREE.CylinderGeometry(.075,.075,lW,6).rotateZ(Math.atan2(-3.45,-1.63)),tileM,B);inst(new THREE.CylinderGeometry(.075,.075,lW,6).rotateZ(Math.atan2(3.45,-1.63)),tileM,C)})();
  // the middle pavilion: flat roof, balustrade and four urns; two steps down to the court
  box(10.3,.6,.62,lime,AX,ey,-271.95);box(10.6,.2,5.1,lime,AX,ey+.6,-273.9);box(10.9,.1,5.25,lime,AX,ey+.72,-273.85);
  const by=ey+.82;for(const x of[-5,-1.65,1.65,5]){box(.56,1,.56,lime,AX+x,by,-271.72);box(.66,.1,.66,lime,AX+x,by+1,-271.72);urn(AX+x,by+1.1,-271.72,.82,terD)}
  for(const[a,b]of[[-4.72,-1.93],[-1.37,1.37],[1.93,4.72]])balus(AX+a,-271.72,AX+b,-271.72,by);for(const s of[-1,1])balus(AX+s*5,-272,AX+s*5,-276,by);
  box(10.6,.15,.4,step,AX,G,-271.4);box(10.9,.02,.5,step,AX,G+.001,-271.1);
   // the main door under the pavilion: a broad arch with bronze doors and a fanlight, a narrow arched window either side
  const f=FA[14],c=f.len/2,arc=(u,y,r,o,t)=>{add(new THREE.CircleGeometry(r,26,0,Math.PI),glass,...f.p(u,y,o),{ry:f.ro});add(new THREE.TorusGeometry(r+t*.8,t,6,26,Math.PI),lime,...f.p(u,y,o+.02),{ry:f.ro})};
  fb(f,c,LG,8.7,4.4,.28,lime);for(const y of[.75,1.5,2.25])fb(f,c,LG+y,8.72,.03,.283,terD);
  fb(f,c,LG,3,2.55,.3,glass);arc(c,LG+2.55,1.5,.3,.14);for(const q of[-1,1]){Q(LI,f,c+q*1.62,LG,.26,2.55,.42);Q(LI,f,c+q*1.62,LG+2.45,.34,.16,.46);
   fb(f,c+q*3.15,LG+1,1.1,1.75,.3,glass);arc(c+q*3.15,LG+2.75,.55,.3,.09);fb(f,c+q*3.15,LG+.1,1.1,.7,.3,glass);fb(f,c+q*3.15,LG+.85,1.4,.14,.38,lime);Q(DK,f,c+q*3.15,LG+1,.05,2.2,.32);Q(DK,f,c+q*3.15,LG+1.9,1.1,.05,.32)}
  for(const x of[-1.1,-.37,.37,1.1]){fb(f,c+x,LG+.02,.68,2.15,.34,brass);fb(f,c+x,LG+.35,.46,1.65,.355,glass)}fb(f,c,LG+2.2,3,.12,.36,brass);fb(f,c,LG+2.5,3,.07,.34,brass);for(const x of[-.04,.04])fb(f,c+x*3,LG+.9,.04,.4,.42,brass);
  for(const x of[-.7,0,.7])Q(DK,f,c+x,LG+2.55,.05,Math.sqrt(2.2-x*x),.33);
  for(const q of[-1,1]){const p=f.p(c+q*2.25,LG+2.7,.45);box(.2,.36,.2,globe,p[0],p[1]-.4,p[2]);box(.26,.05,.26,iron,p[0],p[1]-.04,p[2]);box(.26,.05,.26,iron,p[0],p[1]-.44,p[2]);box(.05,.05,.3,iron,p[0],p[1],p[2]-.1)}
  // the frontispiece over it: two columns, the great arched window with carved spandrels, the hall's name and a pediment, a shield either side
  const A=by-.06,cb=A+.55,sp=5.4,RW=1.45;for(const q of[-1,1]){Q(LI,f,c+q*2.38,A,1.15,.55,1.05);const p=f.p(c+q*2.38,cb,.55);tall(p[0],cb,p[2],.36,7.15,lime,f.ro);for(let k=0;k<17;k++)Q(k%2?BK:LI,f,c+q*2.62,cb+k*.42,.8,.42,.13);Q(LI,f,c+q*1.7,A,.5,sp-A,.16);Q(LI,f,c+q*1.7,sp-.06,.6,.24,.24);
   prism([[0,0],[.95,0],[.95,1.75],[-1.4,1.75],[-1.4,1.66],[-.8,1.55],[-.25,1.05]].map(v=>[v[0]*-q,v[1]]),.12,lime,...f.p(c+q*1.85,sp+.1,.08),{ry:f.ro});for(const[a,b,e]of[[1.5,1.35,.24],[1.72,.95,.2],[1.1,1.62,.2]])add(lfG,smooth,...f.p(c+q*a,sp+b,.16),{ry:f.ro,s:[e*.8,e*1.3,.1]})}
  fb(f,c,A,2*RW,sp-A,.03,glass);add(new THREE.CircleGeometry(RW,28,0,Math.PI),glass,...f.p(c,sp,.03),{ry:f.ro});add(new THREE.TorusGeometry(RW+.17,.17,7,30,Math.PI),lime,...f.p(c,sp,.1),{ry:f.ro});add(new THREE.TorusGeometry(RW-.05,.06,5,28,Math.PI),barM,...f.p(c,sp,.07),{ry:f.ro});add(new THREE.TorusGeometry(.78,.05,5,22,Math.PI),barM,...f.p(c,sp-.1,.07),{ry:f.ro});
  for(const x of[-.78,.78])Q(DK,f,c+x,A,.1,sp-A,.08);for(const x of[-RW+.05,RW-.05])Q(DK,f,c+x,A,.1,sp-A,.08);for(const[y,h]of[[2.1,.24],[3.7,.05],[4.6,.05],[A,.12]])Q(DK,f,c,y,2*RW,h,.08);for(const a of[-60,-30,0,30,60].map(v=>v*Math.PI/180)){const m=f.p(c-Math.sin(a)*1.1,sp-.05+Math.cos(a)*1.1,.07);box(.05,.66,.05,barM,m[0],m[1]-.33,m[2],{rz:0,ry:f.ro})}
  add(lfG,lime,...f.p(c,sp+RW+.35,.3),{s:[.24,.42,.2]});
  const et=cb+7.15;fb(f,c,et,5.9,.36,.98,lime);fb(f,c,et+.36,5.8,.62,.94,lime);fb(f,c,et+.98,6.1,.12,1.1,lime);fb(f,c,et+1.1,6.5,.16,1.3,lime);for(let x=-2.95;x<=2.96;x+=.2)Q(LF,f,c+x,et+.99,.1,.1,1.14);
  txt('MILBANK HALL',4.7,.5,f.p(c,et+.67,.965),f.ro);
  {const p=f.p(c,et+1.26,.6);pedi(6.5,1.2,1.24,lime,...p,f.ro);pedi(4.7,.78,.06,terD,...f.p(c,et+1.4,1.23),f.ro)}
  for(const q of[-1,1])cart(f,c+q*4.55,6.5,3.45,lime,smooth)}

 // ---- roofscape: bulkheads, the raised roofs of Fiske, chimneys and plant (all from the survey and the orthophoto)
 {const Y=CT+.02,blk=(x0,x1,z0,z1,y1,m,cap,y0=Y)=>{box(x1-x0,y1-y0,z1-z0,m,(x0+x1)/2,y0,(z0+z1)/2);if(cap)box(x1-x0+.3,.14,z1-z0+.3,cap,(x0+x1)/2,y1,(z0+z1)/2)};
  blk(-203.2,-198.9,-288.4,-283.4,21.7,brk,roofT);
  blk(-212.4,-203.4,-289.6,-271.1,19.1,concrete,roofT);blk(-210.1,-207.7,-280.2,-272,21.2,copper);blk(-210,-206,-290,-286,21.3,roofD,roofD,19.1);
  blk(-213.2,-200.4,-259.6,-249.6,22,brk,roofD);blk(-212.4,-204,-271,-259.6,20.8,brk,roofD);
  // the brick storey added over Fiske: pale string courses, strip windows and a stone coping
  for(const[x0,x1,z0,z1,y]of[[-213.2,-200.4,-259.6,-249.6,22],[-212.4,-204,-271,-259.7,20.8]]){box(x1-x0+.1,.16,z1-z0+.1,lime,(x0+x1)/2,y-.55,(z0+z1)/2);box(x1-x0+.1,.12,z1-z0+.1,lime,(x0+x1)/2,18.6,(z0+z1)/2);for(const s of[-1,1])for(const t of[.2,.5,.8]){const w=y>21?2.3:1.5;box(.06,1,w,glass,s<0?x0-.02:x1+.02,18.95+(y>21?.6:0),z0+(z1-z0)*t);for(const d of[-.33,0,.33])box(.08,1,.06,alu,s<0?x0-.02:x1+.02,18.95+(y>21?.6:0),z0+(z1-z0)*t+d*w)}}
  for(const t of[.15,.4,.65,.88]){box(1.9,1,.06,glass,-213.2+12.8*t,19.5,-249.57);box(.06,1,.08,alu,-213.2+12.8*t,19.5,-249.57)}
  blk(-171.6,-165.6,-290.3,-282.6,21.2,brk,roofT);blk(-165.6,-159.7,-289,-284,22,concrete,roofD);blk(-164.4,-159.2,-283.5,-271.8,21.2,roofM,roofM);blk(-159.2,-157.5,-282,-271.8,20.5,roofM,roofM);
  for(const[x,z]of[[-167.5,-284.2],[-166.7,-289.8],[-202.1,-284]]){box(1.15,5.4,1.15,brk,x,Y,z);box(1.4,.22,1.4,lime,x,Y+5.4,z);box(.8,.3,.8,brk,x,Y+5.62,z)}
  {for(let x=-164.2;x<-159;x+=.62)box(.05,.07,11.7,roofM,x,21.34,-277.65);
   for(const[x,z,w,h,d]of[[-162,-253,3.2,1.6,2],[-158.5,-253.4,1.6,1.3,1.6],[-164.6,-256.6,1.2,1,2.4],[-160,-292,1.4,1.1,1.4],[-157.5,-289,1.1,.9,1.1],[-186.5,-294,1.1,.9,1.1],[-176.5,-293.6,1.3,1,1.3],[-196,-294.2,1,.8,1],[-159,-266,2.2,1.4,1.6],[-163.5,-267,1.2,1,1.2],[-208,-293,1.6,1.1,1.2]]){box(w,h,d,alu,x,Y+.2,z);box(w+.1,.06,d+.1,roofD,x,Y+.2+h,z);for(const s of[-1,1])box(.08,.2,d,dark,x+s*(w/2-.1),Y,z)}
   for(const[a,b]of[[[-162,-254],[-162,-262]],[[-160.4,-253],[-158.5,-253.4]]])bar([a[0],Y+.7,a[1]],[b[0],Y+.7,b[1]],.28,alu,8)}}

 // ---- the Arthur Ross Greenhouse: three glass houses with curved eaves on a white curb, the middle one taller
 {const PL=[[],[],[]],Y=CT+.02,quad=(a,b,c,d,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();add(g,m,0,0,0,{noShadow:true})};
  const house=(x0,x1,zS,zN,yb,ye,yr,r0,r1)=>{const pf=[[zS,yb],[zS,ye-.55],[zS-.22,ye-.16],[zS-.6,ye],[r0,yr],[r1,yr],[zN+.6,ye],[zN+.22,ye-.16],[zN,ye-.55],[zN,yb]];
   box(x1-x0+.16,yb-Y,zS-zN+.16,concrete,(x0+x1)/2,Y,(zS+zN)/2);
   for(let i=0;i<pf.length-1;i++){const[za,ya]=pf[i],[zb,yb2]=pf[i+1];quad([x0,ya,za],[x1,ya,za],[x1,yb2,zb],[x0,yb2,zb],ghG)}
   for(const x of[x0,x1])prism(pf.map(p=>[zS-p[0],p[1]]),0,ghG,x,0,zS,{ry:Math.PI/2,noShadow:true});
   {const nr=Math.round((x1-x0)/.78);for(let k=0;k<=nr;k++){const x=x0+(x1-x0)*k/nr;for(let i=0;i<pf.length-1;i++)bar([x,pf[i][1],pf[i][0]],[x,pf[i+1][1],pf[i+1][0]],k%nr?.028:.05,alm,4,{noShadow:true})}
    for(const p of pf)bar([x0,p[1],p[0]],[x1,p[1],p[0]],.04,alm,4,{noShadow:true});for(const t of[.36,.68])bar([x0,yb+(ye-.55-yb)*t,zS],[x1,yb+(ye-.55-yb)*t,zS],.03,alm,4,{noShadow:true});
    for(const t of[.25,.5,.75]){const z=pf[3][0]+(r0-pf[3][0])*t,y=ye+(yr-ye)*t;bar([x0,y,z],[x1,y,z],.03,alm,4,{noShadow:true})}
    for(const x of[x0,x1])for(let z=zS-1;z>zN+.5;z-=1){const t=z>r0?(zS-.6-z)/(zS-.6-r0):z<r1?(z-zN-.6)/(r1-zN-.6):1,y=ye+(yr-ye)*Math.max(0,Math.min(1,t));bar([x,yb,z],[x,y,z],.028,alm,4,{noShadow:true})}}
   // benches of plants inside
   far(FD,()=>{for(let x=x0+.9;x<x1-.5;x+=.95)for(let z=zN+1;z<zS-.6;z+=1.15){const k=hsh(x,z),e=hsh(z,x);if(k<.18||Math.abs((x-x0)/(x1-x0)-.5)<.07)continue;const X=x+(e-.5)*.7,Z=Math.min(zS-.75,z+(k-.5)*.8),hh=Math.min(.7+e*1.9,ye-yb-.7);PL[k*3|0].push([X,yb+.35,Z,k*6,.7+k*.5,hh,.8])}box(x1-x0-.3,.06,zS-zN-.3,ghF,(x0+x1)/2,yb,(zS+zN)/2);for(const q of[.25,.75])box(1.1,.8,zS-zN-2.4,ghF,x0+(x1-x0)*q,yb,(zS+zN)/2)})};
  house(-197.6,-190.45,-278.2,-291.2,18.5,20.3,21.4,-286.6,-289);house(-190.35,-179.65,-277.9,-291.5,18.5,21.1,22.5,-286,-289.4);house(-179.55,-172.2,-278.2,-290,18.5,20.3,21.4,-285.6,-288);far(FD,()=>{inst(tuftG,leaf,PL[0].map(p=>[p[0],p[1]+.3,p[2],p[3],1.9,p[5]*1.1,1.9]));inst(sprigG,leaf,PL[1]);inst(sprigG,leafD,PL[2])})}

 // ---- BARNARD banners at the 120th Street corners
 {const c=document.createElement('canvas');c.width=128;c.height=704;const g=c.getContext('2d');g.fillStyle='#0d0d0f';g.fillRect(0,0,128,704);g.fillStyle='#f2f1ec';g.fillRect(18,18,92,92);g.fillStyle='#0d0d0f';g.font='700 84px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B',64,68);
  g.save();g.translate(64,410);g.rotate(-Math.PI/2);g.fillStyle='#f2f1ec';g.font='600 78px Helvetica,Arial,sans-serif';try{g.letterSpacing='10px'}catch{}g.fillText('BARNARD',0,6);g.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const bm=new THREE.MeshStandardMaterial({map:t,roughness:.9});
  for(const[i,u]of[[4,1.4],[5,FA[5].len-1.4],[0,FA[0].len-1.4]]){const f=FA[i],p=f.p(u,F1+2.75,.62),pg=new THREE.PlaneGeometry(.84,4.6);for(const k of[1,-1]){const e=new THREE.Mesh(pg,bm);e.position.set(...p);e.rotation.y=f.ro+k*Math.PI/2;e.castShadow=k>0;far(FD,()=>put(e))}
   for(const y of[F1+.4,F1+5.1]){const a=f.p(u,y,0),b=f.p(u,y,1.08);bar(a,b,.025,iron,6)}}}


 // ---- street edges: low granite walls holding the planting beds, big shrubs, climbers on the basement, lantern posts, the piers before the portico
 {const S=[],D=[],I=[],gw=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/4.2)),ry=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,xa=x0+(x1-x0)*a,za=z0+(z1-z0)*a,xb=x0+(x1-x0)*b,zb=z0+(z1-z0)*b,ga=groundAt(xa,za).h,gb=groundAt(xb,zb).h,lo=Math.min(ga,gb),hi=Math.max(ga,gb),t=hi+.5;box(L/n-.02,t-lo+.4,.34,concrete,(xa+xb)/2,lo-.4,(za+zb)/2,{ry});addSolid([[Math.min(xa,xb)-.17,Math.min(za,zb)-.17],[Math.max(xa,xb)+.17,Math.min(za,zb)-.17],[Math.max(xa,xb)+.17,Math.max(za,zb)+.17],[Math.min(xa,xb)-.17,Math.max(za,zb)+.17]],lo-1,t)}};
  const zN=-299.45,xE=-152.75,xW=-216.55;gw(-190.4,zN,-213.9,zN);gw(-177.9,zN,-163.2,zN);gw(-160.9,zN,xE,zN);gw(xE,zN,xE,-277);gw(xE,-267.1,xE,-248.2);gw(xW,-296.4,xW,-275.2);gw(xW,-268.4,xW,-248.2);
  const bush=(x,z,w,h,k)=>(k>.55?D:S).push([x,groundAt(x,z).h-.05,z,k*6,w,h,w]);
  for(let x=-213;x<-153.6;x+=1.35){if((x>-191.2&&x<-177.2)||(x>-165.6&&x<-162.6))continue;const k=hsh(x,1);bush(x,-298.35+k*.4,1.5+k,1+hsh(x,3)*1.5,k)}
  for(let z=-298;z<-249;z+=1.3){const k=hsh(z,5);if(z<-277.4||z>-266.8)bush(z>-283&&z<-261?-154:-153.35,z,z>-283&&z<-261?1.3+k*.5:.85,.7+k*.7,k);if((z<-275.6||z>-268)&&z>-296)bush(-215.1-k*.3,z,1.3+k*.6,.8+k*.9,k)}
  // climbers on the 120th Street basement
  for(const[x,h,w]of[[-158.6,2.6,1.3],[-166.8,3.6,1.8],[-170.4,3.1,2],[-174.4,2.2,1.4],[-177.2,3.3,1.7],[-196,2.2,1.6],[-203.5,2.4,1.6]]){const g=groundAt(x,-297.4).h;for(let y=.1;y<Math.min(h,F1-g-.3);y+=.17)for(let q=0;q<5;q++){const k=hsh(x*3+q,y),t=hsh(y,x+q*5),s=w*(1.15-.75*y/h);if(t<.12)continue;I.push([x+(k-.5)*s*1.5,g+y,(x>-166.2||x<-202.1?-296.72:-296.24)+.02,k*6,.28+t*.4,.34+k*.3,.26])}}
  inst(bushG,leaf,S);inst(bushG,leafD,D);inst(sprigG,leaf,I);
  const zp=-299.3;for(const v of[-4.9,-1.635,1.635,4.9]){const X=AX+.1+v,g=groundAt(X,zp).h;box(.74,2.5,.74,lime,X,g-.3,zp);box(.9,.4,.9,lime,X,g-.1,zp);box(.96,.16,.96,lime,X,g+2.2,zp);box(.7,.14,.7,lime,X,g+2.36,zp);cyl(.14,.24,.18,lime,X,g+2.5,zp,14);sphere(.36,terD,X,g+3,zp);solid(X-.37,X+.37,zp-.37,zp+.37,g-1,g+2.3)}
  for(const[a,b]of[[-4.53,-2],[-1.26,1.26],[2,4.53]])fence([[AX+.1+a,zp],[AX+.1+b,zp]],{h:1.9,gap:.13});for(const s of[-1,1])fence([[AX+.1+s*5.3,zp],[AX+.1+s*6.1,zp],[AX+.1+s*6.1,-296.3]],{h:1.9,gap:.13})}

 // ---- the garden: a lawn in a clipped hedge, hedged beds with shrubs and tawny grasses, benches along the paths
 {const ring=(r,w,h,y=G)=>slab(r,y-.1,y+h,hedgeM,offs(r,area(r)>0?-w:w)),area=r=>{let s=0;for(let i=0,n=r.length;i<n;i++){const a=r[i],b=r[(i+1)%n];s+=a[0]*b[1]-b[0]*a[1]}return s},S=[],D=[],T=[];
  ring(LAWN,.75,.72);addSolid(LAWN,G-1,G+.72);
  BEDS.forEach((r,i)=>{ring(r,.6,.55+(i%2)*.08);addSolid(r,G-1,G+.55);const X=r.map(p=>p[0]),Z=r.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z);
   for(let x=x0+1.1;x<x1-.9;x+=1.25)for(let z=z0+1.1;z<z1-.9;z+=1.25){const k=hsh(x,z),wall=i%2&&Math.abs(x-AX)>11.6;if(i%2&&Math.abs(x-AX)<7.2&&z<-251.4)continue;if(k<.16)continue;const q=[x+(k-.5)*.6,G-.04,z+(hsh(z,x)-.5)*.6,k*6];if(wall)D.push([...q,1.4,1.1+k*.8,1.4]);else if(k>.62)T.push([...q,.95,.7+k*.4,.95]);else(k>.4?S:D).push([...q,1+k*.6,.5+k*.6,1+k*.6])}});
  inst(bushG,leaf,S);inst(bushG,leafD,D);inst(tuftG,grass,T);
  for(const s of[-1,1]){bench(AX+s*10,-271.75,0);bench(AX+s*9,-261.95,Math.PI);bench(AX+s*12.6,-261.95,Math.PI)}
  // lantern posts: slim black pole, tapered glass lantern under a cap
  const lamp=(L,h)=>{const P=L.map(p=>[p[0],p[2]??groundAt(p[0],p[1]).h,p[1]]),V=a=>a.map(v=>new THREE.Vector2(...v));inst(new THREE.LatheGeometry(V([[.001,0],[.17,0],[.17,.1],[.1,.2],[.085,.7],[.05,.8],[.045,h-.1],[.09,h-.04],[.16,h],[.001,h]]),12),iron,P);inst(new THREE.LatheGeometry(V([[.001,h],[.1,h],[.17,h+.42],[.001,h+.42]]),6),globe,P);inst(new THREE.LatheGeometry(V([[.21,h+.42],[.2,h+.47],[.09,h+.58],[.04,h+.66],[.001,h+.74]]),6),iron,P);P.forEach(p=>solid(p[0]-.15,p[0]+.15,p[2]-.15,p[2]+.15,p[1]-1,p[1]+h))};
  lamp([[-187.1,-251.2,G],[-181.4,-248.6,G],[-191.1,-261.9,G],[-177.4,-261.9,G],[-191.1,-271,G],[-177.4,-271,G]],3);
  lamp([[-161.4,-299],[-172.6,-299],[-195.8,-299],[-207,-299],[-153.3,-292.5]],3.1)}
 // ---- instanced trim
 const ub=new THREE.BoxGeometry(1,1,1);
 inst(ub,lime,LI);inst(ub,terra,TI);inst(ub,terD,TD);inst(ub,glass,GL);inst(ub,brk,BK);inst(ub,acM,AC);for(const[k,m]of[['A',lime],['B',terra]])AR[k].forEach((L,i)=>{if(L.length)inst(gA[i],m,L)});inst(ub,barM,DK);
 far(FD,()=>{inst(ub,lime,LF);inst(ub,iron,IR)});inst(ub,terra,TF);
}
