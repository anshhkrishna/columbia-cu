// The two gates of College Walk, on Broadway and on Amsterdam Avenue.
// Broadway: the pink granite pylons of 1915 and 1925, each under a gadrooned urn, with the pedestals of Charles Keck's figures
// (the figures are in college-walk-keck.js). Amsterdam: the same pylons without figures.
// Between and beside them the iron gates George Delacorte gave in 1970: spear-headed railings on a granite kerb, two openwork
// lantern piers carrying the carriage gates (modelled swung open), a wicket outside each pylon hung on a post with a gilt crown,
// a guard booth north of the opening, planters with clipped box, a bollard in each wicket.
// Positions are measured from the 2024 orthophoto; heights and ironwork follow photographs taken from both avenues.
import {THREE,add,box,cyl,lathe,bar,solid,inst,lines,far,globe,bronze,stone,plain,pmat,groundAt} from '../kit.js';

// ---- the numbers everything hangs on: fence line x, which way is out (-1 west, +1 east), the two pylons, whether they carry figures
const GATES=[{x:-107,d:-1,zn:-2,zs:14.8,fig:1,wn:-8.6,ws:23.5},{x:125.5,d:1,zn:-2.4,zs:14.8,fig:0,wn:-8.9,ws:22.9}];
const PW=1.45,HO=2.8,PR=.62,WK=1.9;        // pylon shaft; half the carriage opening; lantern pier; wicket width
const FH=3;                                // railing height, spear tips above the pavement
const gy=(x,z)=>groundAt(x,z).h;

export const places=[
 ['Broadway gate',-108,6.4,9,'The main gate. Charles Keck carved Science (1925, Class of 1900) and Letters (1915, Class of 1890) for the pylons; George Delacorte gave the iron gates in 1970.'],
 ['Amsterdam gate',126.5,6.2,9,'The twin of the Broadway gate, given with it in 1970. The pylons here were never given their figures.']];
export const stops=[['Broadway gate',-119,6.4,-1.57],['Amsterdam gate',137,6.2,1.57]];

// ---- materials (options kept equal to the kit's own, so they share its compiled programs)
const G5={scale:.3,k:.5,bump:.3},pink=stone(5,'#b5a294',G5),pale=stone(5,'#c2b7a8',G5),um=stone(5,'#a89d8f',G5),fg=stone(5,'#aba398',G5),kerb=stone(5,'#a09a8f',G5),jnt=stone(5,'#6d5f55',G5),
 blk=plain('#1b201f',.5,.4),gold=plain('#c9a441',.3,.8,'alu'),grey=plain('#6d716f',.5,.4),bxw=stone(7,'#46582a',{scale:.9,k:.9,bump:1.2}),pet=plain('#8f5fd0',.8),petw=plain('#e8e4ee',.8),lfm=plain('#4c6a2c',.8),ivy=plain('#93a567',.8),soil=plain('#241c16',.8),band=plain('#e39a24',.8),bandw=plain('#e9e9e4',.8),bth=plain('#232a28',.8),wall=plain('#b9b6ab',.8),
 lit=pmat('cwlit',{params:{color:'#e8e4d8',roughness:.6},body:'gE=vec3(1.,.86,.62)*uNight*1.6;'});

export default function build(){
 // ---- one texture for all the flat ironwork: scroll panels, a scroll band, the gilt palmette and the gilt ornament on the crown posts
 const AT=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';const IR='#171b1a',GD='#d2ab45',GY='#878c88';
  const spiral=(cx,cy,r0,r1,a0,turns)=>{g.beginPath();for(let i=0;i<=48;i++){const t=i/48,a=a0+t*turns*6.2832,r=r0+(r1-r0)*t;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.stroke()};
  // A: upright panel, 256 x 1024 (four lyre units between a frame)
  g.strokeStyle=IR;g.lineWidth=13;g.strokeRect(8,8,240,1008);
  for(let k=0;k<4;k++){const y=k*252+8;g.lineWidth=10;g.beginPath();g.moveTo(8,y);g.lineTo(248,y);g.moveTo(128,y);g.lineTo(128,y+252);g.stroke();g.lineWidth=11;
   for(const s of[-1,1]){spiral(128+s*58,y+74,50,7,s>0?Math.PI:0,s*1.6);spiral(128+s*58,y+182,50,7,s>0?Math.PI:0,-s*1.6)}g.fillStyle=IR;g.beginPath();g.arc(128,y+126,15,0,7);g.fill()}
  // B: lying band, 768 x 192 (C scrolls back to back between two rails)
  g.lineWidth=12;g.beginPath();g.moveTo(256,8);g.lineTo(1024,8);g.moveTo(256,184);g.lineTo(1024,184);g.stroke();g.lineWidth=11;
  for(let k=0;k<4;k++){const x=256+k*192;for(const s of[-1,1]){spiral(x+96+s*46,62,40,6,Math.PI/2,s*1.5);spiral(x+96+s*46,130,40,6,-Math.PI/2,-s*1.5)}g.beginPath();g.moveTo(x,8);g.lineTo(x,184);g.stroke()}
  // C: the palmette over the meeting stiles, 384 x 384, grey iron
  {const cx=448,cy=540;g.fillStyle=GY;g.strokeStyle=GY;for(let i=-4;i<=4;i++){const a=-Math.PI/2+i*.36,L=300-Math.abs(i)*26;g.save();g.translate(cx,cy);g.rotate(a);g.beginPath();g.ellipse(L*.52,0,L*.5,21-Math.abs(i)*1.5,0,0,7);g.fill();g.restore()}
   g.lineWidth=14;for(const s of[-1,1])spiral(cx+s*74,cy-4,58,8,s>0?Math.PI:0,s*1.4);g.fillRect(cx-150,cy+26,300,14);g.beginPath();g.arc(cx,cy-8,30,0,7);g.fill()}
  // D: the ornament on the head of a crown post, 192 x 384: iron ground, gilt border and lyre
  g.fillStyle=IR;g.fillRect(640,192,192,384);g.strokeStyle=GD;g.lineWidth=8;g.strokeRect(656,208,160,352);g.lineWidth=11;
  for(const s of[-1,1]){spiral(736+s*30,330,26,5,s>0?Math.PI:0,s*1.4);spiral(736+s*26,436,24,5,s>0?Math.PI:0,-s*1.4)}g.fillStyle=GD;g.beginPath();g.ellipse(736,262,13,34,0,0,7);g.fill();g.beginPath();g.arc(736,384,12,0,7);g.fill();g.beginPath();g.ellipse(736,506,11,26,0,0,7);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,alphaTest:.45,side:THREE.DoubleSide,roughness:.85,metalness:0,envMapIntensity:.15,name:'gateatlas'})})();
 // the carved band under each pylon's cornice: palmettes and lotus buds, drawn as cut shadow and lit edge so it sits on either granite
 const FRZ=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=308;const g=c.getContext('2d');g.lineCap='round';
  const pass=(dx,dy,col,lw)=>{g.strokeStyle=col;g.lineWidth=lw;const sp=(cx,cy,r0,r1,a0,tn)=>{g.beginPath();for(let i=0;i<=30;i++){const t=i/30,a=a0+t*tn*6.2832,r=r0+(r1-r0)*t;g.lineTo(cx+dx+Math.cos(a)*r,cy+dy+Math.sin(a)*r)}g.stroke()};
   for(let i=0;i<5;i+=2){const cx=102+i*205;for(let j=-3;j<=3;j++){const L=150-Math.abs(j)*22;g.save();g.translate(cx+dx,236+dy);g.rotate(-Math.PI/2+j*.4);g.beginPath();g.ellipse(L*.56,0,L*.44,13-Math.abs(j)*1.5,0,0,7);g.stroke();g.restore()}
    for(const q of[-1,1])sp(cx+q*46,250,30,5,q>0?Math.PI:0,q*1.35);
   }
   for(const y of[14,294]){g.beginPath();g.moveTo(8+dx,y+dy);g.lineTo(1016+dx,y+dy);g.stroke()}};
  pass(2.5,3.5,'rgba(52,34,26,.62)',7);pass(-2,-2.5,'rgba(255,244,230,.5)',4);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,name:'pylonfrieze'})})();
 const SPH=new THREE.SphereGeometry(1,16,12);
 const UV={A:[0,0,.25,1],B:[.25,.8125,1,1],C:[.25,.4375,.625,.8125],D:[.625,.4375,.8125,.8125]};
 // a flat piece of the texture w by h, centred at (x,y,z), turned by ry
 const flat=(k,w,h,x,y,z,ry)=>{const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv,[a,b,c,d]=UV[k];for(let i=0;i<4;i++)uv.setXY(i,a+(c-a)*uv.getX(i),b+(d-b)*uv.getY(i));return add(g,AT,x,y,z,{ry,noShadow:true})};

 // a fluted surface of revolution: profile [[r,y],...] with n lobes of depth amp
 const flute=(prof,n,amp,seg=96)=>{const p=[],ix=[],R=prof.length;for(let j=0;j<R;j++){const[r,y]=prof[j];for(let i=0;i<=seg;i++){const a=i/seg*6.2832,q=r*(1+amp*(Math.abs(Math.sin(a*n/2))*2-1));p.push(Math.cos(a)*q,y,Math.sin(a)*q)}}
  for(let j=0;j<R-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i;ix.push(a,a+seg+1,a+1,a+1,a+seg+1,a+seg+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
 // a square (or n-sided) block that tapers from w0 across at the foot to w1 at the top, with crisp edges
 const taper=(w0,w1,h,m,x,y,z,n=4)=>{const k=n===4?Math.SQRT1_2:.5,g=new THREE.CylinderGeometry(w1*k,w0*k,h,n).toNonIndexed();g.computeVertexNormals();return add(g,m,x,y+h/2,z,{ry:n===4?Math.PI/4:0})};

 // ---- the krater on top of each pylon: fluted foot, gadrooned bowl, a tall flaring body, a wide rolled rim, masks under low handles
 const GAD=flute([[.18,.17],[.25,.2],[.32,.27],[.365,.37],[.375,.46],[.35,.54]],22,.055,132),FOOT=flute([[.3,.02],[.28,.06],[.21,.1],[.17,.15],[.18,.17]],22,.04,132);
 const urn=(x,y,z)=>{cyl(.33,.34,.06,um,x,y,z,32);y+=.04;add(FOOT,um,x,y,z);add(GAD,um,x,y,z);
  lathe([[.35,.54],[.335,.56],[.33,.6],[.32,.66],[.322,.76],[.34,.88],[.38,1],[.45,1.11],[.54,1.19],[.6,1.23],[.615,1.26],[.605,1.29],[.57,1.3],[.5,1.25],[.3,1.12],[.001,1.1]],um,x,y,z,48);
  for(const s of[-1,1]){add(new THREE.TorusGeometry(.085,.028,8,18),um,x,y+.62,z+s*.4,{ry:Math.PI/2});add(SPH,um,x,y+.5,z+s*.385,{s:[.065,.085,.06]});for(const q of[-1,1])add(SPH,um,x+q*.05,y+.57,z+s*.39,{s:[.03,.035,.03]})}};
 // ---- a pylon: plinth, five courses of granite with raised corner strips, a carved necking and cornice, the urn
 const LV=[],LVP=[];                                       // carved leaves of the cornices and of the pedestals: [x,y,z,ry]
 const pylon=(G,z)=>{const x=G.x,y=gy(x,z),pk=G.fig?pink:pale,B=(w,h,yy,m=pk)=>box(w,h,w,m,x,y+yy,z),e=PW/2;
  B(1.95,.42,-.3);B(1.8,.43,.12);taper(1.8,1.52,.07,pk,x,y+.55,z);B(PW-.09,4.15,.61,jnt);
  for(let i=0;i<5;i++){const yy=.62+i*.83,h=.82;B(PW-.07,h,yy);for(const a of[-1,1])for(const b of[-1,1])box(.27,h,.27,pk,x+a*(e-.135),y+yy,z+b*(e-.135))}
  B(1.52,.07,4.77);B(PW,.42,4.84);B(1.54,.05,5.26);taper(1.52,1.92,.2,pk,x,y+5.31,z);B(1.98,.1,5.51);B(2.06,.07,5.61);urn(x,y+5.68,z);
  far(140,()=>{for(let k=0;k<4;k++){const a=k*Math.PI/2,s=Math.sin(a),c=Math.cos(a);add(new THREE.PlaneGeometry(1.42,.4),FRZ,x+s*(e+.004),y+5.05,z+c*(e+.004),{ry:a,noShadow:true});
   for(let i=0;i<15;i++){const t=(i-7)*.114;LV.push([x+s*.87+c*t,y+5.4,z+c*.87-s*t,a])}}});
  solid(x-.9,x+.9,z-.9,z+.9,y-1,y+7.2);
  if(!G.fig)return;
  // the figure's pedestal against the street face: base, carved moulding, die, cap and the grey slab under the figure's feet
  const px=x+G.d*1.2,py=gy(px,z),wx=1,wz=1.18;box(wx+.22,.62,wz+.3,pk,px-G.d*.05,py-.3,z);box(wx+.1,.06,wz+.18,pk,px-G.d*.05,py+.32,z);taper(1,1,.001,pk,px,py,z);
  {const g=new THREE.CylinderGeometry(.5*Math.SQRT2,.5*Math.SQRT2,1,4).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++){const up=P.getY(i)>0,X=P.getX(i)/Math.SQRT1_2/2,Z=P.getZ(i)/Math.SQRT1_2/2;const A=X*Math.SQRT1_2-Z*Math.SQRT1_2,C=X*Math.SQRT1_2+Z*Math.SQRT1_2;P.setX(i,Math.sign(A)*(up?wx-.06:wx+.08)/2);P.setZ(i,Math.sign(C)*(up?wz:wz+.16)/2)}g.computeVertexNormals();g.scale(1,.16,1);add(g,pk,px,py+.46,z)}
  far(90,()=>{for(let i=0;i<9;i++)LVP.push([px+G.d*.525,py+.46,z+(i-4)*.137,G.d*Math.PI/2]);for(const q of[-1,1])for(let i=0;i<7;i++)LVP.push([px+(i-3)*.137,py+.46,z+q*(wz/2+.03),q>0?0:Math.PI])});
  box(wx-.06,.8,wz,pk,px,py+.54,z);box(wx,.16,wz+.08,pk,px,py+1.34,z);box(.9,.13,1.06,fg,x+G.d*1.17,py+1.5,z);
  solid(Math.min(x,px+G.d*.55),Math.max(x,px+G.d*.55),z-.65,z+.65,py-1,py+4.8)};

 // ---- railings: square pickets with a long spear head over the upper rail and a knurled tassel under the lower one, on a granite kerb
 const PK=[],SP=[],TS=[],R1=2.42,R2=2.56;
 const heads=(x,y,z0,z1)=>{const len=z1-z0,n=Math.max(1,Math.round(len/.125));for(const h of[R1,R2])box(.034,.035,len,blk,x,y+h,(z0+z1)/2);for(let i=0;i<=n;i++){const z=z0+len*i/n;SP.push([x,y+R2+.02,z]);TS.push([x,y+R1-.2,z])}return n};
 const run=(x,z0,z1)=>{if(z1-z0<.1)return;const y=gy(x,(z0+z1)/2>6?Math.min((z0+z1)/2,20):Math.max((z0+z1)/2,-5)),len=z1-z0,zm=(z0+z1)/2;
  box(.36,.42,len,kerb,x,y-.14,zm);box(.034,.045,len,blk,x,y+.36,zm);const n=heads(x,y,z0,z1);for(let i=0;i<=n;i++)PK.push([x,y+.28,z0+len*i/n]);solid(x-.13,x+.13,z0,z1,y-1,y+FH)};
 // a gate leaf from its hinge (hx,hz) along the unit direction (ux,uz): top(t) is the height of the top rail from the hinge (0) to the meeting stile (1)
 const leaf=(hx,hz,y,len,ux,uz,top,big)=>{const ry=Math.atan2(-uz,ux),P=(t,h)=>[hx+ux*len*t,y+h,hz+uz*len*t],rl=(h,r=.02)=>bar(P(0,h),P(1,h),r,blk,4);
  for(const t of[0,1])bar(P(t,.06),P(t,top(t)+(big?.12:0)),.03,blk,4);rl(.12);rl(.52);if(big)rl(1.32,.016);
  const K=big?12:1;for(const o of big?[0,-.16]:[0])for(let i=0;i<K;i++)bar(P(i/K,top(i/K)+o),P((i+1)/K,top((i+1)/K)+o),.022,blk,4);
  const n=Math.round(len/.125);far(200,()=>{for(let i=1;i<n;i++){const t=i/n,q=P(t,top(t));if(big)SP.push([q[0],q[1]-.01,q[2]]);if(big&&t>1-.36/len)continue;bar(P(t,.52),q,.011,blk,4);if(big)TS.push([q[0],q[1]-.36,q[2]])}});
  far(150,()=>{const c=P(.5,.32);flat('B',len-.06,.38,c[0],c[1],c[2],ry);if(big){const h=top(1)-.68,t=1-.19/len,q=P(t,.52+h/2);flat('A',.3,h,q[0],q[1],q[2],ry)}});
  solid(Math.min(hx,hx+ux*len)-.06,Math.max(hx,hx+ux*len)+.06,Math.min(hz,hz+uz*len)-.06,Math.max(hz,hz+uz*len)+.06,y-1,y+2.6)};
 // ---- a wicket post: square iron shaft, a head with gilt ornament, a gilt crown
 const CR=[];
 const cpost=(x,z)=>{const y=gy(x,z);box(.26,.1,.26,blk,x,y,z);box(.16,2.52,.16,blk,x,y+.1,z);box(.26,.05,.26,blk,x,y+2.6,z);box(.25,.42,.25,blk,x,y+2.65,z);box(.33,.05,.33,blk,x,y+3.06,z);box(.28,.03,.28,blk,x,y+3.11,z);
  far(110,()=>{for(const[dx,dz,ry]of[[.128,0,Math.PI/2],[-.128,0,-Math.PI/2],[0,.128,0],[0,-.128,Math.PI]])flat('D',.23,.41,x+dx,y+2.86,z+dz,ry);const c=y+3.14;
   cyl(.115,.105,.07,gold,x,c,z,14);for(const r of[0,Math.PI/2])add(new THREE.TorusGeometry(.1,.017,6,16,Math.PI),gold,x,c+.075,z,{ry:r,s:[1,.95,1]});add(SPH,gold,x,c+.195,z,{s:[.03,.03,.03]});box(.015,.08,.015,gold,x,c+.215,z);box(.055,.015,.015,gold,x,c+.255,z);
   for(let i=0;i<8;i++)CR.push([x+Math.cos(i*.7854)*.112,c+.075,z+Math.sin(i*.7854)*.112])});solid(x-.1,x+.1,z-.1,z+.1,y-1,y+3)};
 // ---- a lantern pier: four angle bars with scrollwork between them, a cap, a six-sided lantern on scrolled brackets under an iron crown
 const pier=(x,z)=>{const y=gy(x,z),h=3.05,e=PR/2-.03;box(.72,.1,.72,blk,x,y,z);for(const a of[-1,1])for(const b of[-1,1])box(.055,h,.055,blk,x+a*e,y,z+b*e);
  for(const hh of[.1,.5,h-.42,h-.05])for(const a of[-1,1]){box(PR,.045,.04,blk,x,y+hh,z+a*e);box(.04,.045,PR,blk,x+a*e,y+hh,z)}
  far(170,()=>{for(const[dx,dz,ry]of[[e,0,Math.PI/2],[-e,0,-Math.PI/2],[0,e,0],[0,-e,Math.PI]])flat('A',PR-.1,h-1,x+dx,y+.55+(h-1)/2,z+dz,ry)});
  box(.74,.07,.74,blk,x,y+h,z);box(.5,.05,.5,blk,x,y+h+.07,z);const c=y+h+.12;
  lathe([[.13,0],[.13,.05],[.06,.1],[.05,.16],[.1,.22],[.055,.28],[.05,.34],[.12,.4],[.15,.42]],blk,x,c,z,14);
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,q=r=>[x+Math.cos(a)*r,z+Math.sin(a)*r];for(const[r,yy,s,t]of[[.27,.12,.115,4.9],[.13,.17,.06,5.4],[.14,.32,.055,5]]){const p=q(r);add(new THREE.TorusGeometry(s,.017,6,18,t),blk,p[0],c+yy,p[1],{ry:-a})}}
  const l=c+.43;taper(.27,.42,.38,globe,x,l,z,6);for(let k=0;k<6;k++){const a=k*Math.PI/3,p=(r,yy)=>[x+Math.sin(a)*r,l+yy,z+Math.cos(a)*r];bar(p(.137,0),p(.213,.38),.013,blk,4);bar(p(.213,.38),[x+Math.sin(a+Math.PI/3)*.213,l+.38,z+Math.cos(a+Math.PI/3)*.213],.014,blk,4)}
  taper(.3,.3,.03,blk,x,l-.02,z,6);taper(.5,.46,.03,blk,x,l+.38,z,6);taper(.46,.2,.12,blk,x,l+.41,z,6);cyl(.09,.075,.07,blk,x,l+.52,z,12);
  for(let k=0;k<4;k++)add(new THREE.TorusGeometry(.085,.013,6,16,Math.PI),blk,x,l+.59,z,{ry:k*Math.PI/4,s:[1.15,1.1,1]});add(SPH,blk,x,l+.71,z,{s:[.028,.028,.028]});box(.014,.09,.014,blk,x,l+.72,z);box(.05,.014,.014,blk,x,l+.77,z);
  solid(x-.33,x+.33,z-.33,z+.33,y-1,y+3.2)};
 // ---- the guard booth: panelled below, open glazing bars all round a lit cabin with a desk, a hipped roof
 const booth=(x,z,out,dz)=>{const y=gy(x,z),w=1.5,m=bth;box(w+.12,.12,w+.12,m,x,y-.03,z);box(w,.96,w,m,x,y+.09,z);
  for(const a of[-1,1])for(const b of[-1,1])box(.1,1.04,.1,m,x+a*(w/2-.05),y+1.05,z+b*(w/2-.05));
  for(const a of[-1,1]){box(.05,1.04,.04,m,x,y+1.05,z+a*(w/2-.02));box(.04,1.04,.05,m,x+a*(w/2-.02),y+1.05,z);box(w,.05,.05,m,x,y+1.72,z+a*(w/2-.02));box(.05,.05,w,m,x+a*(w/2-.02),y+1.72,z)}
  box(w+.08,.24,w+.08,m,x,y+2.09,z);box(w+.4,.05,w+.4,m,x,y+2.33,z);taper(w+.36,.16,.46,m,x,y+2.38,z);cyl(.03,.05,.16,m,x,y+2.82,z,8);
  // inside: a counter, a pale back wall with notices, a screen, a strip light
  box(w-.1,.03,w-.1,wall,x,y+1.03,z);box(.05,1.03,w*.62,wall,x-out*.6,y+1.06,z-dz*.2);box(w-.12,.02,w-.12,wall,x,y+2.06,z);box(.9,.03,.14,lit,x,y+2.02,z);
  far(60,()=>{box(.04,.3,.42,blk,x+out*.2,y+1.12,z-.2,{ry:.3});box(.16,.03,.2,blk,x+out*.2,y+1.06,z-.2);for(const q of[-.28,.02,.3])box(.02,.3,.22,lit,x-out*.57,y+1.45,z-dz*.2+q);box(.26,.05,.2,petw,x+out*.3,y+1.06,z+.3)});
  far(90,()=>{for(const a of[-1,1])for(const b of[-.36,.36]){box(.56,.62,.03,m,x+b,y+.28,z+a*(w/2+.008));box(.03,.62,.56,m,x+a*(w/2+.008),y+.28,z+b)}
   box(.72,1.9,.03,m,x,y+.12,z+dz*(w/2+.012));box(.1,.03,.05,grey,x+.26,y+1.02,z+dz*(w/2+.045))});                                                     // the door faces the carriage way
  solid(x-w/2,x+w/2,z-w/2,z+w/2,y-1,y+2.6)};
 // ---- a cast box with panelled sides, clipped box in it (0 rounded, 1 a cone) and bedding spilling over its edge
 const FL=[],FW=[],IV=[],LF=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const knob=(g,k)=>{const P=g.attributes.position;for(let i=0;i<P.count;i++){const X=P.getX(i),Y=P.getY(i),Z=P.getZ(i),q=1+k*(Math.sin(X*9+Y*4)*Math.sin(Y*8+Z*5+1)+.6*Math.sin(Z*15-X*7)*Math.sin(Y*17+2));P.setXYZ(i,X*q,Y*q,Z*q)}g.computeVertexNormals();return g},BALL=knob(new THREE.SphereGeometry(1,22,16),.045),CONE=knob(new THREE.ConeGeometry(1,1,20,8),.03);
 const tub=(x,z,kind)=>{const y=gy(x,z);if(y>2)return;box(.84,.66,.84,blk,x,y+.08,z);box(.92,.05,.92,blk,x,y+.72,z);box(.9,.06,.9,blk,x,y+.08,z);box(.74,.03,.74,soil,x,y+.75,z);
  for(const a of[-1,1])for(const b of[-1,1]){box(.09,.74,.09,blk,x+a*.42,y,z+b*.42)}
  far(90,()=>{for(const a of[-1,1]){for(const q of[-.24,0,.24]){box(.03,.5,.02,grey,x+q,y+.18,z+a*.424);box(.02,.5,.03,grey,x+a*.424,y+.18,z+q)}for(const h of[.18,.42,.66]){box(.66,.025,.02,grey,x,y+h,z+a*.424);box(.02,.025,.66,grey,x+a*.424,y+h,z)}}});
  if(kind){add(CONE,bxw,x,y+.75+.68,z,{s:[.42,1.36,.42]});for(let i=0;i<420;i++){const t=Math.sqrt(rnd()),a=rnd()*6.283,r=.415*t;LF.push([x+Math.cos(a)*r,y+2.1-1.34*t,z+Math.sin(a)*r,rnd()*6])}}
  else{add(BALL,bxw,x,y+1.16,z,{s:[.52,.48,.54]});for(let i=0;i<420;i++){const v=rnd()*1.75-.75,a=rnd()*6.283,r=Math.sqrt(1-v*v);LF.push([x+Math.cos(a)*r*.525,y+1.16+v*.485,z+Math.sin(a)*r*.545,rnd()*6])}}
  for(let i=0;i<110;i++){const a=rnd()*6.283,sq=1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),r=(.3+rnd()*.2)*Math.min(sq,1.25),o=r*Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))>.43;[IV,FL,IV,i%8>5?FW:FL][i%4].push([x+Math.cos(a)*r,y+(o?.8-rnd()*.24:.8+rnd()*.12),z+Math.sin(a)*r,rnd()*6])}solid(x-.45,x+.45,z-.45,z+.45,y-1,y+1.6)};
 // ---- a bollard with reflective bands (no solid: the wickets must stay easy to walk through), on its concrete pad
 const bollard=(x,z)=>{const y=gy(x,z);cyl(.15,.155,.95,blk,x,y,z,24);add(SPH,blk,x,y+.95,z,{s:[.15,.03,.15]});cyl(.154,.154,.2,bandw,x,y+.68,z,24);for(const h of[.71,.79])cyl(.156,.156,.045,band,x,y+h,z,24)};

 for(const G of GATES){const{x,d,zn,zs}=G,zc=(zn+zs)/2,y=gy(x,zc),i=-d;       // i: which way is in
  pylon(G,zn);pylon(G,zs);
  // carriage gates: piers, the two leaves swung in against the lawn kerbs, the iron palmette on the south leaf
  const pn=zc-HO-PR/2,ps=zc+HO+PR/2;pier(x,pn);pier(x,ps);const top=t=>2.6+.85*t*t*(3-2*t);
  leaf(x+i*.2,zc-HO+.04,y,HO-.06,i,0,top,1);leaf(x+i*.2,zc+HO-.04,y,HO-.06,i,0,top,1);
  far(170,()=>flat('C',.6,.86,x+i*(.2+HO-.06),y+top(1)+.32,zc+HO-.04,d>0?Math.PI:0));
  // railings from pylon to pier, with the booth in front of the north pier
  run(x,zn+PW/2,pn-PR/2);run(x,ps+PR/2,zs-PW/2);booth(x+d*1.16,pn-.5,d,1);
  // wickets: a few pickets out from the pylon, two crowned posts with the spear rail carried over the opening, the leaf swung in, railings on to the buildings
  for(const[z,s,end]of[[zn,-1,G.wn],[zs,1,G.ws]]){const e=z+s*PW/2,p1=e+s*.8,p2=p1+s*WK,o=(a,b)=>[Math.min(a,b),Math.max(a,b)];cpost(x,p1);cpost(x,p2);run(x,...o(e,p1-s*.1));run(x,...o(p2+s*.1,end));
   heads(x,gy(x,p1),...o(p1+s*.12,p2-s*.12));leaf(x+i*.1,p1+s*.1,gy(x,p1),WK-.16,i*.995,s*.1,()=>2.24,0);bollard(x+d*.25,p1+s*WK/2)}
  // boxes of clipped box in front of the railings
  const k=G.fig?0:1,tx=x+d*.74;for(const z of[ps+1.0,ps+1.98,ps+2.96])if(z<zs-PW/2-.5)tub(tx,z,k);tub(tx,zn+PW/2+.75,k);if(pn-1.6-(zn+PW/2+.75)>1.3)tub(tx,zn+PW/2+1.75,k);tub(tx,zs+PW/2+.8+WK+.75,k);tub(tx,zn-PW/2-.8-WK-.6,k);
  // the plaque on the south pier
  far(60,()=>{const px=x+d*(PR/2+.03);box(.03,.3,.46,bronze,px,y+1.38,ps);lines(['MAY ALL WHO ENTER','FIND PEACE AND WELCOME'],.42,.2,px+d*.02,y+1.53,ps,d*Math.PI/2,170,{color:'#e6d39a',shade:'#0008',weight:'600'})});
 }
 // ---- everything repeated goes out as instances
 const V=a=>a.map(p=>new THREE.Vector2(...p));
 far(260,()=>{inst(new THREE.BoxGeometry(.022,2.28,.022).translate(0,1.14,0),blk,PK);inst(new THREE.LatheGeometry(V([[.011,0],[.034,.012],[.036,.035],[.018,.055],[.026,.085],[.013,.33],[.001,.44]]),5),blk,SP)});
 far(120,()=>{inst(new THREE.LatheGeometry(V([[.012,0],[.03,.008],[.037,.05],[.03,.125],[.04,.14],[.04,.158],[.014,.2]]),6),blk,TS);inst(new THREE.ConeGeometry(.022,.07,5),gold,CR)});
 const lv=new THREE.SphereGeometry(1,6,5);far(140,()=>{inst(lv.clone().scale(.045,.11,.03).rotateX(.785),pink,LV.filter(p=>p[0]<0));inst(lv.clone().scale(.045,.11,.03).rotateX(.785),pale,LV.filter(p=>p[0]>0));inst(lv.clone().scale(.05,.085,.022).rotateX(-.45),pink,LVP)});
 far(90,()=>{const oc=new THREE.TetrahedronGeometry(1.35);inst(oc.clone().scale(.034,.02,.03),pet,FL);inst(oc.clone().scale(.034,.02,.03),petw,FW);inst(oc.clone().scale(.045,.02,.035),ivy,IV);inst(oc.clone().scale(.03,.017,.02).rotateZ(.5),lfm,LF)});
}
