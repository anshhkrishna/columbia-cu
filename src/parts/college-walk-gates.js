// The two gates of College Walk, on Broadway and on Amsterdam Avenue.
// Broadway: the pink granite pylons of 1915 and 1925 with Charles Keck's figures, Science (north, a man with a globe) and
// Letters (south, a woman with an open book), each under a gadrooned urn. Amsterdam: the same pylons without figures.
// Between and beside them the iron gates George Delacorte gave in 1970: spear-headed railings on a granite kerb, two openwork
// lantern piers carrying the carriage gates (modelled swung open), a wicket outside each pylon hung on a post with a gilt crown,
// a guard booth north of the opening, planters with clipped box, a bollard in each wicket.
// Positions are measured from the 2024 orthophoto; heights and ironwork follow photographs taken from both avenues.
import {THREE,add,box,cyl,lathe,bar,solid,inst,M4,lines,far,gran,glass,globe,bronze,stone,plain,groundAt} from '../kit.js';

// ---- the numbers everything hangs on: fence line x, which way is out (-1 west, +1 east), the two pylons, whether they carry figures
const GATES=[{x:-107,d:-1,zn:-2,zs:14.8,fig:1,wn:-8.6,ws:23.5},{x:125.5,d:1,zn:-2.4,zs:14.8,fig:0,wn:-8.9,ws:22.9}];
const PW=1.45,HO=2.8,PR=.62,WK=1.9;        // pylon shaft; half the carriage opening; lantern pier; wicket width
const FH=3;                                // railing height, spear tips above the pavement
const gy=(x,z)=>groundAt(x,z).h;

export const places=[
 ['Broadway gate',-108,6.4,9,'The main gate. Charles Keck carved Science (1925, Class of 1900) and Letters (1915, Class of 1890) for the pylons; George Delacorte gave the iron gates in 1970.'],
 ['Amsterdam gate',126.5,6.2,9,'The twin of the Broadway gate, given with it in 1970. The pylons here were never given their figures.']];
export const stops=[['Broadway gate',-119,6.4,-1.57],['Amsterdam gate',137,6.2,1.57]];

export default function build(){
 const pink=stone(5,'#c4a590',{scale:.2,k:.5,bump:.3}),um=stone(5,'#a69a8a',{scale:.3,k:.4,bump:.25}),fg=stone(5,'#b3ab9d',{scale:.45,k:.3,bump:.2}),pale=stone(5,'#c9bcab',{scale:.2,k:.45,bump:.3}),
  blk=plain('#0b0e0d',.5,.35,'gateiron'),gold=plain('#c9a441',.34,.85,'gilt'),bxw=stone(7,'#3b4c22',{scale:1.7,k:.9,bump:1.4}),pet=plain('#8f6fc8',.8,0,'petunia'),soil=plain('#241c16',.95,0,'soil'),band=plain('#e6c62f',.5,0,'bollband'),bth=plain('#0e1311',.78,.05,'cwbooth');
 const SPH=new THREE.SphereGeometry(1,18,14),BOX=new THREE.BoxGeometry(1,1,1),UP=new THREE.Vector3(0,1,0),Q=new THREE.Quaternion(),E=new THREE.Euler();

 // ---- one texture for all the flat ironwork: scroll panels, a scroll band, the gilt palmette and the gilt ornament on the crown posts
 const AT=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';const IR='#0c100f',GD='#d2ab45';
  const spiral=(cx,cy,r0,r1,a0,turns)=>{g.beginPath();for(let i=0;i<=48;i++){const t=i/48,a=a0+t*turns*6.2832,r=r0+(r1-r0)*t;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.stroke()};
  // A: upright panel, 256 x 1024 (four lyre units between a frame)
  g.strokeStyle=IR;g.lineWidth=13;g.strokeRect(8,8,240,1008);
  for(let k=0;k<4;k++){const y=k*252+8;g.lineWidth=10;g.beginPath();g.moveTo(8,y);g.lineTo(248,y);g.moveTo(128,y);g.lineTo(128,y+252);g.stroke();g.lineWidth=11;
   for(const s of[-1,1]){spiral(128+s*58,y+74,50,7,s>0?Math.PI:0,s*1.6);spiral(128+s*58,y+182,50,7,s>0?Math.PI:0,-s*1.6)}g.fillStyle=IR;g.beginPath();g.arc(128,y+126,15,0,7);g.fill()}
  // B: lying band, 768 x 192 (C scrolls back to back between two rails)
  g.lineWidth=12;g.beginPath();g.moveTo(256,8);g.lineTo(1024,8);g.moveTo(256,184);g.lineTo(1024,184);g.stroke();g.lineWidth=11;
  for(let k=0;k<4;k++){const x=256+k*192;for(const s of[-1,1]){spiral(x+96+s*46,62,40,6,Math.PI/2,s*1.5);spiral(x+96+s*46,130,40,6,-Math.PI/2,-s*1.5)}g.beginPath();g.moveTo(x,8);g.lineTo(x,184);g.stroke()}
  // C: the palmette over the meeting stiles, 384 x 384, gilt
  {const cx=448,cy=540;g.fillStyle=GD;g.strokeStyle=GD;for(let i=-4;i<=4;i++){const a=-Math.PI/2+i*.36,L=300-Math.abs(i)*26;g.save();g.translate(cx,cy);g.rotate(a);g.beginPath();g.ellipse(L*.52,0,L*.5,21-Math.abs(i)*1.5,0,0,7);g.fill();g.restore()}
   g.lineWidth=14;for(const s of[-1,1])spiral(cx+s*74,cy-4,58,8,s>0?Math.PI:0,s*1.4);g.fillRect(cx-150,cy+26,300,14);g.beginPath();g.arc(cx,cy-8,30,0,7);g.fill()}
  // D: the ornament on the head of a crown post, 192 x 384: iron ground, gilt border and lyre
  g.fillStyle=IR;g.fillRect(640,192,192,384);g.strokeStyle=GD;g.lineWidth=8;g.strokeRect(656,208,160,352);g.lineWidth=11;
  for(const s of[-1,1]){spiral(736+s*30,330,26,5,s>0?Math.PI:0,s*1.4);spiral(736+s*26,436,24,5,s>0?Math.PI:0,-s*1.4)}g.fillStyle=GD;g.beginPath();g.ellipse(736,262,13,34,0,0,7);g.fill();g.beginPath();g.arc(736,384,12,0,7);g.fill();g.beginPath();g.ellipse(736,506,11,26,0,0,7);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,alphaTest:.45,side:THREE.DoubleSide,roughness:.85,metalness:0,envMapIntensity:.15,name:'gateatlas'})})();
 // the carved band under each pylon's cornice: palmettes and lotus buds, drawn as cut shadow and lit edge so it sits on either granite
 const FRZ=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=308;const g=c.getContext('2d');g.lineCap='round';
  const pass=(dx,dy,col,lw)=>{g.strokeStyle=col;g.lineWidth=lw;const sp=(cx,cy,r0,r1,a0,tn)=>{g.beginPath();for(let i=0;i<=30;i++){const t=i/30,a=a0+t*tn*6.2832,r=r0+(r1-r0)*t;g.lineTo(cx+dx+Math.cos(a)*r,cy+dy+Math.sin(a)*r)}g.stroke()};
   for(let i=0;i<5;i++){const cx=102+i*205;for(let j=-3;j<=3;j++){const L=150-Math.abs(j)*22;g.save();g.translate(cx+dx,236+dy);g.rotate(-Math.PI/2+j*.4);g.beginPath();g.ellipse(L*.56,0,L*.44,13-Math.abs(j)*1.5,0,0,7);g.stroke();g.restore()}
    for(const q of[-1,1])sp(cx+q*46,250,30,5,q>0?Math.PI:0,q*1.35);
    if(i<4){const bx=cx+102;for(const j of[-1,0,1]){g.save();g.translate(bx+dx,262+dy);g.rotate(-Math.PI/2+j*.5);g.beginPath();g.ellipse(48,0,44,10,0,0,7);g.stroke();g.restore()}}}
   for(const y of[14,294]){g.beginPath();g.moveTo(8+dx,y+dy);g.lineTo(1016+dx,y+dy);g.stroke()}};
  pass(2.5,3.5,'rgba(52,34,26,.62)',7);pass(-2,-2.5,'rgba(255,244,230,.5)',4);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,name:'pylonfrieze'})})();
 const UV={A:[0,0,.25,1],B:[.25,.8125,1,1],C:[.25,.4375,.625,.8125],D:[.625,.4375,.8125,.8125]};
 // a flat piece of the texture w by h, centred at (x,y,z), turned by ry
 const flat=(k,w,h,x,y,z,ry)=>{const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv,[a,b,c,d]=UV[k];for(let i=0;i<4;i++)uv.setXY(i,a+(c-a)*uv.getX(i),b+(d-b)*uv.getY(i));return add(g,AT,x,y,z,{ry,noShadow:true})};

 // a fluted surface of revolution: profile [[r,y],...] with n lobes of depth amp (a number, or a function of 0..1 up the profile), squashed to ex by ez
 const flute=(prof,n,amp,ex=1,ez=1,seg=96)=>{const p=[],ix=[],R=prof.length;for(let j=0;j<R;j++){const[r,y]=prof[j],am=typeof amp==='function'?amp(j/(R-1)):amp;for(let i=0;i<=seg;i++){const a=i/seg*6.2832,q=r*(1+am*(Math.abs(Math.sin(a*n/2))*2-1));p.push(Math.cos(a)*q*ex,y,Math.sin(a)*q*ez)}}
  for(let j=0;j<R-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i;ix.push(a,a+seg+1,a+1,a+1,a+seg+1,a+seg+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
 // a local frame standing at (cx,y0,cz): things are designed facing +z (with +x to their left) at human size and come out turned by ry and scaled by s
 const frame=(cx,y0,cz,ry,s=1)=>{const p=M4(cx,cz,ry),qy=new THREE.Quaternion().setFromAxisAngle(UP,ry),W=(x,y,z)=>{const q=p(x*s,0,z*s);return[q[0],y0+y*s,q[2]]};
  const ob=(g,m,x,y,z,sc=[1,1,1],rot=[0,0,0])=>{const e=add(g,m,...W(x,y,z),{s:sc.map(v=>v*s)});e.quaternion.copy(qy).multiply(Q.setFromEuler(E.set(...rot)));return e};
  return{W,ob,el:(m,x,y,z,a,b,c,rot)=>ob(SPH,m,x,y,z,[a,b,c],rot),bx:(m,w,h,d,x,y,z,rot)=>ob(BOX,m,x,y,z,[w,h,d],rot),limb:(m,a,b,ra,rb=ra)=>{const A=new THREE.Vector3(...W(...a)),B=new THREE.Vector3(...W(...b)),d=B.clone().sub(A),len=d.length(),e=add(new THREE.CylinderGeometry(rb*s,ra*s,len,12,1,true),m,(A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);e.quaternion.setFromUnitVectors(UP,d.normalize());add(SPH,m,A.x,A.y,A.z,{s:[ra*s,ra*s,ra*s]});add(SPH,m,B.x,B.y,B.z,{s:[rb*s,rb*s,rb*s]})}}};
 // hanging cloth: a surface of revolution (seam at the back) whose radius is broken into irregular folds that deepen towards the hem; bump(a,t) pushes out a knee
 const drape=(prof,{amp=0,ez=1,n1=13,n2=21,tw=.9,bump=null,seg=120}={})=>{const p=[],ix=[],R=prof.length,g1=u=>Math.abs(Math.sin(u/2))*2-1;for(let j=0;j<R;j++){const[r,y]=prof[j],t=j/(R-1),am=typeof amp==='function'?amp(t):amp;for(let i=0;i<=seg;i++){const a=-Math.PI/2+i/seg*6.2832,q=r*(1+am*(.6*g1(n1*a+1.3+tw*t)+.4*g1(n2*a+.4-tw*t))+(bump?bump(a,t):0));p.push(Math.cos(a)*q,y,Math.sin(a)*q*ez)}}
  for(let j=0;j<R-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i;ix.push(a,a+seg+1,a+1,a+1,a+seg+1,a+seg+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};

 // ---- Keck's figures, 3.1 m tall, modelled facing +z with +x to their left
 const figure=(letters,cx,y0,cz,ry)=>far(260,()=>{const F=frame(cx,y0,cz,ry,1.72),m=fg,el=(...a)=>F.el(m,...a),lb=(...a)=>F.limb(m,...a),G=n=>(a,t)=>n*Math.exp(-(((a-1.15)/.55)**2))*Math.exp(-(((t-.3)/.16)**2));
  const head=bun=>{lb([0,1.5,0],[0,1.61,.012],.06,.05);el(0,1.7,.015,.088,.112,.1);el(0,1.652,.038,.068,.062,.072);F.bx(m,.024,.055,.034,0,1.688,.108,[-.3,0,0]);F.bx(m,.125,.016,.03,0,1.722,.09);el(0,1.738,-.014,.097,.094,.108);if(bun)el(0,1.705,-.118,.052,.05,.046)};
  if(letters){
   // the gown, one fall of cloth from the shoulders to the plinth, the left knee easing it forward
   F.ob(drape([[.25,0],[.245,.04],[.212,.35],[.19,.72],[.2,.93],[.172,1.1],[.19,1.25],[.2,1.38],[.185,1.45],[.115,1.5],[.06,1.53]],{amp:t=>.2*Math.max(0,1-t*1.5),ez:.7,bump:G(.1)}),m,0,0,0);
   el(0,1.33,.05,.16,.1,.1);lb([.2,1.47,.04],[-.17,1.06,.13],.055,.062);lb([.2,1.47,.04],[.15,1.15,-.12],.055);                                    // the mantle, from the left shoulder across to the right hip
   F.ob(drape([[.085,0],[.1,.22],[.085,.4],[.05,.5]],{amp:.2,ez:.55,n1:5,n2:8,seg:40}),m,.27,.74,.04);                                             // its end over the left forearm
   head(1);
   lb([-.2,1.45,0],[-.255,1.19,.06],.05,.042);lb([-.255,1.19,.06],[-.07,1.23,.19],.042,.033);el(-.05,1.235,.2,.04,.03,.045);                      // right hand under the book
   lb([.2,1.45,0],[.27,1.21,.06],.05,.042);lb([.27,1.21,.06],[.16,1.36,.19],.042,.033);el(.15,1.375,.205,.035,.045,.03);                          // left hand on its edge
   for(const q of[-1,1])F.bx(m,.165,.25,.028,.035+q*.078,1.33,.205,[-.4,-q*.28,0]);                                                                 // the open book
  }else{
   // the himation: wrapped round the hips, rolled at the waist, an end carried up over the left shoulder
   F.ob(drape([[.235,0],[.23,.04],[.195,.4],[.185,.8],[.2,.97],[.185,1.05],[.15,1.09]],{amp:t=>.2*(1-t*.75),ez:.74,bump:G(.12)}),m,0,0,0);
   F.ob(new THREE.TorusGeometry(.185,.05,8,28),m,0,1.05,0,[1,.74,1],[Math.PI/2+.1,0,.16]);
   lb([.13,1.04,.12],[.19,1.3,.1],.05);lb([.19,1.3,.1],[.2,1.49,0],.05,.056);lb([.2,1.49,0],[.13,1.1,-.13],.056,.05);
   F.ob(drape([[.15,1],[.158,1.1],[.178,1.25],[.2,1.38],[.19,1.45],[.12,1.5],[.062,1.53]],{ez:.6,seg:48}),m,0,0,0);                                 // the bare torso
   for(const q of[-1,1])el(q*.085,1.37,.07,.088,.062,.045);head(0);
   lb([-.215,1.44,0],[-.26,1.18,.05],.052,.043);lb([-.26,1.18,.05],[-.07,1.32,.145],.043,.034);el(-.05,1.33,.16,.04,.05,.03);                     // right hand at the breast
   lb([.22,1.43,0],[.295,1.2,0],.052,.043);lb([.295,1.2,0],[.275,1.04,.15],.043,.034);el(.27,1.02,.175,.04,.04,.035);                             // left hand on the globe
   el(.185,.98,.2,.098,.098,.098);for(const q of[-1,1])el(q*.09,.022,.165,.042,.022,.08);                                                           // the globe at his hip; sandalled feet
   const w=F.W(.185,.985,.3);lines(['SCIENCE'],.3,.07,w[0],w[1],w[2],ry,300,{color:'#4a443b',shade:'#fff3'})}});

 // ---- the krater on top of each pylon: foot, gadrooned bowl, flaring rim, loop handles on the fence axis
 const GAD=flute([[.17,.34],[.27,.42],[.37,.54],[.44,.67],[.47,.8]],22,.05,1,1,88);
 const urn=(x,y,z)=>{box(.82,.14,.82,um,x,y,z);y+=.14;lathe([[.001,0],[.3,0],[.31,.06],[.22,.1],[.13,.17],[.1,.25],[.13,.31],[.17,.34]],um,x,y,z,24);add(GAD,um,x,y,z);
  lathe([[.47,.8],[.485,.83],[.43,.87],[.38,.96],[.385,1.08],[.45,1.2],[.6,1.33],[.67,1.37],[.67,1.42],[.6,1.44],[.5,1.4],[.3,1.3],[.001,1.28]],um,x,y,z,36);
  for(const s of[-1,1]){add(new THREE.TorusGeometry(.115,.04,8,18),um,x,y+.84,z+s*.5,{ry:Math.PI/2});add(SPH,um,x,y+.7,z+s*.47,{s:[.07,.09,.06]})}};
 // ---- a pylon: plinth, five courses of pink granite, a carved necking and cornice, the urn
 const pylon=(G,z)=>{const x=G.x,y=gy(x,z),pk=G.fig?pink:pale,B=(w,h,yy,m=pk)=>box(w,h,w,m,x,y+yy,z);
  B(1.95,.42,-.3);B(1.8,.43,.12);B(1.68,.06,.55);B(1.41,4.15,.61);for(let i=0;i<5;i++)B(PW,.81,.61+i*.83);
  B(1.53,.08,4.76);B(PW,.42,4.84);B(1.6,.12,5.26);B(1.95,.18,5.38);B(2.05,.08,5.56);urn(x,y+5.64,z);
  far(140,()=>{for(const a of[-1,1])for(const b of[-1,1])box(.15,.42,.15,pk,x+a*.68,y+4.84,z+b*.68);                                               // corner strips and palmettes of the necking
   for(let k=0;k<4;k++){const a=k*Math.PI/2;add(new THREE.PlaneGeometry(1.2,.36),FRZ,x+Math.sin(a)*.7275,y+5.05,z+Math.cos(a)*.7275,{ry:a,noShadow:true})}});
  solid(x-.9,x+.9,z-.9,z+.9,y-1,y+7.2);
  if(!G.fig)return;
  // the figure's pedestal against the street face, and the figure
  const px=x+G.d*1.2,py=gy(px,z);box(1.1,.42,1.35,pk,px,py-.3,z);box(1,.43,1.25,pk,px,py+.12,z);box(.94,.9,1.15,pk,px,py+.55,z);box(1,.07,1.22,pk,px,py+1.45,z);box(.86,.11,1.02,fg,x+G.d*1.17,py+1.52,z);
  solid(Math.min(x,px+G.d*.55),Math.max(x,px+G.d*.55),z-.65,z+.65,py-1,py+4.8);
  figure(z>6,x+G.d*1.13,py+1.63,z,G.d*Math.PI/2)};

 // ---- railings: square pickets with a spear head, a tassel under the top rail, three rails, a granite kerb
 const PK=[],SP=[],TS=[];
 const run=(x,z0,z1)=>{if(z1-z0<.1)return;const y=gy(x,(z0+z1)/2>6?Math.min((z0+z1)/2,20):Math.max((z0+z1)/2,-5)),len=z1-z0,n=Math.max(1,Math.round(len/.125)),zm=(z0+z1)/2;
  box(.36,.42,len,gran,x,y-.14,zm);for(const h of[.36,2.3,2.55])box(.03,.045,len,blk,x,y+h,zm);
  for(let i=0;i<=n;i++){const z=z0+len*i/n;PK.push([x,y+.28,z]);SP.push([x,y+2.7,z]);TS.push([x,y+2.37,z])}solid(x-.13,x+.13,z0,z1,y-1,y+FH)};
 // a gate leaf from its hinge (hx,hz) along the unit direction (ux,uz): top(t) is the height of the top rail from the hinge (0) to the meeting stile (1)
 const leaf=(hx,hz,y,len,ux,uz,top,big)=>{const ry=Math.atan2(-uz,ux),P=(t,h)=>[hx+ux*len*t,y+h,hz+uz*len*t],rl=(h,r=.02)=>bar(P(0,h),P(1,h),r,blk,4);
  for(const t of[0,1])bar(P(t,.06),P(t,top(t)+.12),.03,blk,4);rl(.12);rl(.52);if(big)rl(1.32,.016);
  for(let i=0;i<12;i++)bar(P(i/12,top(i/12)),P((i+1)/12,top((i+1)/12)),.022,blk,4);
  const n=Math.round(len/.125);far(200,()=>{for(let i=1;i<n;i++){const t=i/n;if(big&&t>1-.36/len)continue;bar(P(t,.52),P(t,top(t)),.011,blk,4);const q=P(t,top(t));SP.push([q[0],q[1]-.02,q[2]])}});
  far(150,()=>{const c=P(.5,.32);flat('B',len-.06,.38,c[0],c[1],c[2],ry);if(big){const h=top(1)-.52,t=1-.19/len,q=P(t,.52+h/2);flat('A',.3,h,q[0],q[1],q[2],ry)}});
  solid(Math.min(hx,hx+ux*len)-.06,Math.max(hx,hx+ux*len)+.06,Math.min(hz,hz+uz*len)-.06,Math.max(hz,hz+uz*len)+.06,y-1,y+2.6)};
 // ---- a wicket post: square iron shaft, a head with gilt ornament, a gilt crown
 const CR=[];
 const cpost=(x,z)=>{const y=gy(x,z);box(.24,.1,.24,blk,x,y,z);box(.15,2.5,.15,blk,x,y+.1,z);box(.23,.42,.23,blk,x,y+2.6,z);box(.29,.05,.29,blk,x,y+3.02,z);
  far(110,()=>{for(const[dx,dz,ry]of[[.118,0,Math.PI/2],[-.118,0,-Math.PI/2],[0,.118,0],[0,-.118,Math.PI]])flat('D',.2,.4,x+dx,y+2.81,z+dz,ry);
   cyl(.085,.078,.055,gold,x,y+3.07,z,12);for(const r of[0,Math.PI/2])add(new THREE.TorusGeometry(.075,.013,6,14,Math.PI),gold,x,y+3.125,z,{ry:r});add(SPH,gold,x,y+3.215,z,{s:[.022,.022,.022]});box(.012,.06,.012,gold,x,y+3.23,z);box(.04,.012,.012,gold,x,y+3.262,z);
   for(let i=0;i<8;i++)CR.push([x+Math.cos(i*.7854)*.082,y+3.125,z+Math.sin(i*.7854)*.082])});solid(x-.1,x+.1,z-.1,z+.1,y-1,y+3)};
 // ---- a lantern pier: four angle bars with scrollwork between them, a cap, a four-sided lantern under a crown of scrolls
 const pier=(x,z)=>{const y=gy(x,z),h=3.05,e=PR/2-.03;box(.72,.1,.72,blk,x,y,z);for(const a of[-1,1])for(const b of[-1,1])box(.055,h,.055,blk,x+a*e,y,z+b*e);
  for(const hh of[.1,.5,h-.42,h-.05])for(const a of[-1,1]){box(PR,.045,.04,blk,x,y+hh,z+a*e);box(.04,.045,PR,blk,x+a*e,y+hh,z)}
  far(170,()=>{for(const[dx,dz,ry]of[[e,0,Math.PI/2],[-e,0,-Math.PI/2],[0,e,0],[0,-e,Math.PI]])flat('A',PR-.1,h-1,x+dx,y+.55+(h-1)/2,z+dz,ry)});
  box(.74,.07,.74,blk,x,y+h,z);box(.5,.05,.5,blk,x,y+h+.07,z);
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;add(new THREE.TorusGeometry(.085,.016,6,14),blk,x+Math.cos(a)*.17,y+h+.2,z+Math.sin(a)*.17,{ry:-a})}
  cyl(.05,.07,.26,blk,x,y+h+.12,z,10);add(new THREE.CylinderGeometry(.2,.125,.44,4),globe,x,y+h+.6,z,{ry:Math.PI/4});
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;bar([x+Math.cos(a)*.128,y+h+.37,z+Math.sin(a)*.128],[x+Math.cos(a)*.205,y+h+.83,z+Math.sin(a)*.205],.014,blk,4)}
  add(new THREE.CylinderGeometry(.23,.23,.035,4),blk,x,y+h+.385,z,{ry:Math.PI/4});add(new THREE.CylinderGeometry(.1,.3,.14,4),blk,x,y+h+.9,z,{ry:Math.PI/4});
  for(let k=0;k<4;k++){const a=k*Math.PI/2;add(new THREE.TorusGeometry(.06,.012,6,12,Math.PI),blk,x+Math.cos(a)*.1,y+h+.97,z+Math.sin(a)*.1,{ry:-a})}cyl(.012,.03,.2,blk,x,y+h+.97,z,8);add(SPH,blk,x,y+h+1.18,z,{s:[.03,.03,.03]});
  solid(x-.33,x+.33,z-.33,z+.33,y-1,y+3.2)};
 // ---- the guard booth: panelled below, glazed all round, a hipped roof
 const booth=(x,z,dz)=>{const y=gy(x,z),w=1.5,blk=bth;box(w+.12,.09,w+.12,blk,x,y,z);box(w,.96,w,blk,x,y+.09,z);box(w-.08,1.04,w-.08,glass,x,y+1.05,z);
  for(const a of[-1,1])for(const b of[-1,1])box(.09,1.04,.09,blk,x+a*(w/2-.045),y+1.05,z+b*(w/2-.045));
  for(const a of[-1,1]){box(.05,1.04,.04,blk,x,y+1.05,z+a*(w/2-.02));box(.04,1.04,.05,blk,x+a*(w/2-.02),y+1.05,z);box(w,.05,.05,blk,x,y+1.52,z+a*(w/2-.02));box(.05,.05,w,blk,x+a*(w/2-.02),y+1.52,z)}
  box(w+.08,.24,w+.08,blk,x,y+2.09,z);box(w+.4,.05,w+.4,blk,x,y+2.33,z);add(new THREE.ConeGeometry((w+.34)/1.4142,.46,4),blk,x,y+2.61,z,{ry:Math.PI/4});cyl(.03,.05,.16,blk,x,y+2.82,z,8);
  far(90,()=>{for(const a of[-1,1])for(const b of[-.36,.36]){box(.56,.62,.02,blk,x+b,y+.28,z+a*(w/2+.008));box(.02,.62,.56,blk,x+a*(w/2+.008),y+.28,z+b)}
   box(.03,1.9,.72,blk,x,y+.12,z+dz*(w/2+.012),{ry:Math.PI/2});box(.1,.03,.03,plain('#b9bcbf',.3,.8,'chrome'),x+.26,y+1.02,z+dz*(w/2+.04))});                    // the door faces the carriage way
  solid(x-w/2,x+w/2,z-w/2,z+w/2,y-1,y+2.6)};
 // ---- a Versailles tub with a clipped box (0 a ball, 1 a cone) and summer bedding round its foot
 const FL=[],IV=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const tub=(x,z,kind)=>{const y=gy(x,z);box(.84,.66,.84,blk,x,y+.08,z);box(.9,.05,.9,blk,x,y+.72,z);box(.74,.03,.74,soil,x,y+.75,z);
  for(const a of[-1,1])for(const b of[-1,1]){box(.09,.82,.09,blk,x+a*.42,y,z+b*.42);add(SPH,blk,x+a*.42,y+.87,z+b*.42,{s:[.055,.055,.055]})}
  far(90,()=>{for(const a of[-1,1]){box(.6,.44,.02,blk,x,y+.19,z+a*.428);box(.02,.44,.6,blk,x+a*.428,y+.19,z)}});
  if(kind)add(new THREE.ConeGeometry(.4,1.3,14),bxw,x,y+.75+.65,z);else add(SPH,bxw,x,y+1.2,z,{s:[.5,.48,.5]});
  for(let i=0;i<44;i++){const a=rnd()*6.283,r=.26+rnd()*.17;(i%3?FL:IV).push([x+Math.cos(a)*r,y+.78+rnd()*.1-(r>.4?.07:0),z+Math.sin(a)*r])}solid(x-.45,x+.45,z-.45,z+.45,y-1,y+1.6)};
 // ---- a bollard with a reflective band (no solid: the wickets must stay easy to walk through)
 const bollard=(x,z)=>{const y=gy(x,z);cyl(.1,.11,.95,blk,x,y,z,14);add(SPH,blk,x,y+.95,z,{s:[.1,.05,.1]});cyl(.103,.103,.13,band,x,y+.72,z,14)};

 for(const G of GATES){const{x,d,zn,zs}=G,zc=(zn+zs)/2,y=gy(x,zc),i=-d;       // i: which way is in
  pylon(G,zn);pylon(G,zs);
  // carriage gates: piers, the two leaves swung in against the lawn kerbs, the palmette on the south leaf
  const pn=zc-HO-PR/2,ps=zc+HO+PR/2;pier(x,pn);pier(x,ps);const top=t=>2.72+.78*t*t*(3-2*t);
  leaf(x+i*.2,zc-HO+.04,y,HO-.06,i,0,top,1);leaf(x+i*.2,zc+HO-.04,y,HO-.06,i,0,top,1);
  far(170,()=>flat('C',.74,.74,x+i*(.2+HO-.06),y+top(1)+.27,zc+HO-.04,d>0?Math.PI:0));
  // railings from pylon to pier, with the booth in front of the north pier
  run(x,zn+PW/2,pn-PR/2);run(x,ps+PR/2,zs-PW/2);booth(x+d*1.16,pn-.5,1);
  // wickets outside the pylons: the leaf stands open on its crown post; railings on to the buildings
  const wn=zn-PW/2-WK,ws=zs+PW/2+WK;cpost(x,wn-.08);cpost(x,ws+.08);
  const wt=()=>2.62;leaf(x+i*.1,wn+.02,y,WK-.1,i*.995,.1,wt,0);leaf(x+i*.1,ws-.02,y,WK-.1,i*.995,-.1,wt,0);
  run(x,G.wn,wn-.16);run(x,ws+.16,G.ws);bollard(x+d*.25,zn-PW/2-WK/2);bollard(x+d*.25,zs+PW/2+WK/2);
  // tubs of clipped box in front of the railings
  const k=G.fig?0:1,tx=x+d*.72;for(const z of[ps+1.05,ps+2.1,ps+3.15])if(z<zs-PW/2-.5)tub(tx,z,k);tub(tx,zn+PW/2+.75,k);if(pn-1.6-(zn+PW/2+.75)>1.3)tub(tx,zn+PW/2+1.85,k);tub(tx,ws+1,k);tub(tx,wn-.95,k);
  // the plaque on the south pier
  far(60,()=>{const px=x+d*(PR/2+.03);box(.03,.3,.46,bronze,px,y+1.38,ps);lines(['MAY ALL WHO ENTER','FIND PEACE AND WELCOME'],.42,.2,px+d*.02,y+1.53,ps,d*Math.PI/2,170,{color:'#e6d39a',shade:'#0008',weight:'600'})});
 }
 // ---- everything repeated goes out as instances
 far(260,()=>{inst(new THREE.BoxGeometry(.022,2.44,.022).translate(0,1.22,0),blk,PK);inst(new THREE.LatheGeometry([[.011,0],[.028,.02],[.012,.05],[.012,.08],[.036,.12],[.001,.32]].map(p=>new THREE.Vector2(...p)),4),blk,SP)});
 far(120,()=>{inst(new THREE.LatheGeometry([[.011,0],[.026,.03],[.03,.09],[.016,.15],[.011,.16]].map(p=>new THREE.Vector2(...p)),6),blk,TS);inst(new THREE.ConeGeometry(.016,.05,5),gold,CR)});
 far(90,()=>{inst(new THREE.SphereGeometry(.032,6,4).scale(1,.6,1),pet,FL);inst(new THREE.SphereGeometry(.04,5,4).scale(1,.5,1),plain('#4f7a35',.85,0,'cwleaf'),IV)});
}
