// Milbank, Brinckerhoff and Fiske Halls (Lamb & Rich / Charles A. Rich, 1896-98) and the Arthur Ross Courtyard:
// Barnard's first buildings on Morningside Heights. A U of dark red brick open to the south, four tall storeys over a
// rusticated limestone basement, terracotta trim, a copper-topped cornice, a tiled loggia round the head of the court
// and the Arthur Ross Greenhouse (1998) on the roof. Outline, roof heights and bulkheads are from the survey and the
// 2024 orthophoto; fronts follow photographs taken from Broadway at 120th Street, from Broadway and from inside the court.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs as SLABS,terrain,groundAt,PLANTERS} from '../kit.js';
// levels: G court paving, LG loggia floor, F1..F4 floors (a storey is 5.3 m), ET foot of the entablature, CT top of the cornice
const G=-5.6,LG=-5.3,F1=-4.7,P=5.3,F2=F1+P,F3=F2+P,F4=F3+P,ET=15,CT=17.44,AX=-184.25,FD=420;   // FD: how far off the fine detail is still drawn
const BR=[.178,.078,.058],SD=7,K=.97,WL=F1-.36,WH=22.6;   // brick tint; window-shader seed, its width factor, and the row origin
// the outline, clockwise from the north-west corner: 120th Street, Broadway, round the court, Claremont Avenue
const OUT=[[-214.1,-296.5],[-202.1,-296.5],[-202.1,-296],[-166.2,-296],[-166.2,-296.5],[-153.7,-296.5],[-153.7,-283.4],[-155.1,-283.4],[-155.1,-260.7],[-153.7,-260.7],[-153.7,-247.5],[-169.9,-247.5],[-169.9,-260.6],[-166.5,-260.6],[-166.5,-276.3],[-202,-276.3],[-202,-260.6],[-198.1,-260.6],[-198.1,-247.5],[-214.1,-247.5],[-214.1,-259.6],[-213.5,-259.6],[-213.5,-284],[-214.1,-284]];
export const drop=[/^Milbank/];
export const level=[[-205,-280,-165,-248,G]];
// the loggia floor: one step above the court
export const slabs=[{x0:-202,x1:-166.5,z0:-276.3,z1:-272.6,y0:LG},{x0:-202,x1:-198.7,z0:-272.6,z1:-260.6,y0:LG},{x0:-169.8,x1:-166.5,z0:-272.6,z1:-260.6,y0:LG},{x0:-189.5,x1:-179,z0:-272.6,z1:-271.6,y0:LG}];
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 // brick court between the wings, the lawn panel with rounded ends, tree pits and the beds against the wings
 R(Br,-198.7,-272.6,-169.8,-260.6);R(Br,-198.1,-260.7,-169.9,-244);R(Gn,-202,-276.3,-166.5,-272.6);R(Gn,-202,-272.6,-198.7,-260.6);R(Gn,-169.8,-272.6,-166.5,-260.6);R(Gn,-189.5,-272.6,-179,-271.2);
 g.fillStyle=Gn;g.beginPath();g.roundRect(-188.55,-269.65,8.6,14.5,2.85);g.fill();
 g.fillStyle=Gs;g.beginPath();g.roundRect(-188.3,-269.4,8.1,14,2.6);g.fill();
 for(const[x,z]of[[-194.7,-267.3],[-193.2,-258],[-192.8,-250.4],[-178.9,-257.3]]){g.fillStyle=Gs;g.beginPath();g.arc(x,z,1.1,0,7);g.fill()}
 R(Gs,-198.1,-259.6,-196.7,-247.5);R(Gs,-171.3,-259.6,-169.9,-247.5);
 // planted strips at the foot of the street fronts
 R(Gs,-213.4,-301.6,-191.2,-297);R(Gs,-177.3,-301.6,-154,-297);R(Gs,-219,-283.6,-214.2,-275);R(Gs,-219,-268.2,-214.2,-260)}
export const places=[['Milbank Hall',-184,-286,26,'Barnard\'s first building on Morningside Heights, 1897. Its north front faces West 120th Street.'],['Arthur Ross Courtyard',-184,-262,15,'The garden court between the wings of Milbank, with a tiled loggia at its head.'],['Brinckerhoff Hall',-161,-270,14,'The east wing, 1898, on Broadway. The Minor Latham Playhouse is inside.'],['Fiske Hall',-207,-270,14,'The west wing, 1898, on Claremont Avenue.'],['Arthur Ross Greenhouse',-185,-284,9,'On the roof since 1998: more than 2,000 square feet under glass.']];
export const stops=[['Milbank courtyard',-184.2,-250,0],['Milbank on 120th Street',-184,-306,3.14]];
export const trees=[[-194.7,-267.3,10,1],[-193.2,-258,11,3],[-192.8,-250.4,10,1],[-178.9,-257.3,8,3]];

export default function build(){
 const terra=stone(1,'#a59076',{k:.5,bump:.4,flood:.08}),tileM=stone(3,'#8e4a34',{k:.6,bump:.6}),barM=plain('#39453f',.5,.3,'wbar'),plaster=plain('#cfc8b8',.9,0,'plas'),ghF=plain('#3b3f38',.9,0,'ghf'),acM=plain('#a3a49f',.6,.2,'acu'),brk=stone(0,'#795246',{scale:.42}),white=plain('#e6e7e1',.5,.2,'ghw'),roofD=plain('#2c2e31',.8,.15,'mroof'),roofW=plain('#d8d9d4',.75,0,'wroof'),roofT=stone(3,'#8d7f6c',{k:.5,bump:.3}),
  ghG=pmat('ghglass',{params:{color:'#a9c2c4',roughness:.05,metalness:.2,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}}),leaf=stone(7,'#4a6a2a',{scale:.9,k:.9,bump:1.2});
 // carved lettering. Not put under far(): the few names here are what people look for
 const txt=(t,w,h,p,ry,col='#1c150e')=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.max(32,Math.round(1024*h/w));const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';const q=c.height*.8;g.font=`${q}px Georgia,'Times New Roman',serif`;try{g.letterSpacing=(q*.14)+'px'}catch{}g.fillStyle='#fff7';g.fillText(t,513,c.height/2+2,1000);g.fillStyle=col;g.fillText(t,512,c.height/2,1000);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:1,polygonOffset:true,polygonOffsetFactor:-2}));e.position.set(...p);e.rotation.y=ry;e.receiveShadow=true;return put(e)};
 const N=OUT.length,nrm=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return[dz/l,-dx/l]};
 // the outline pushed out (or in) by d
 const off=d=>OUT.map((v,i)=>{const n1=nrm(OUT[(i+N-1)%N],v),n2=nrm(v,OUT[(i+1)%N]);return[v[0]+d*(n1[0]+n2[0]),v[1]+d*(n1[1]+n2[1])]});
 // a level slab of any outline from y0 to y1, with an optional hole
 const slab=(r,y0,y1,m,hole,o)=>{const s=new THREE.Shape(r.map(p=>new THREE.Vector2(p[0],-p[1])));if(hole)s.holes.push(new THREE.Path(hole.map(p=>new THREE.Vector2(p[0],-p[1]))));const g=new THREE.ExtrudeGeometry(s,{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);return add(g,m,0,y0,0,o)};
 // each wall face: u runs from the viewer's left along the wall, o is distance out from it; ro turns a thing built facing +z to face outward
 const FA=OUT.map((a,i)=>{const b=OUT[(i+1)%N],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),n=[dz/len,-dx/len];return{a,b,len,n,ro:Math.atan2(n[0],n[1]),p:(u,y,o=0)=>[b[0]-dx/len*u+n[0]*o,y,b[1]-dz/len*u+n[1]*o]}});
 // trim is thousands of plain blocks: collected here and drawn as a few instanced meshes
 const LI=[],LF=[],TI=[],TF=[],IR=[],BK=[],DK=[],AC=[],GL=[];let acOn=0;const hsh=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)};
 const Q=(L,f,u,y,w,h,o,e=.1)=>{const p=f.p(u,y+h/2,(o-e)/2);L.push([p[0],p[1],p[2],f.ro,w,h,o+e])};
 const fb=(f,u,y,w,h,o,m,e=.1)=>box(w,h,o+e,m,...f.p(u,y,(o-e)/2),{ry:f.ro});
 // trapezoid stones for the flat arches: [bottom half-width, top half-width, height] with a lean
 const trap=(b0,b1,t0,t1,h,d)=>{const s=new THREE.Shape([[b0,0],[b1,0],[t1,h],[t0,h]].map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-.08);return g};
 const gLin=trap(-.68,.68,-.98,.98,.62,.14),gKey=trap(-.13,.13,-.21,.21,.8,.22),gVl=trap(-.74,-.54,-1.08,-.84,.72,.18),gVr=trap(.54,.74,.84,1.08,.72,.18),LIN=[],KEY=[],VL=[],VR=[];
 const T=(L,f,u,y,sx=1)=>{const p=f.p(u,y,0);L.push([p[0],p[1],p[2],f.ro,sx,1,1])};

 // ---- brick walls with the window shader. n windows of width w between u0 and u1; m shifts the random blinds and lights
 const wall=(f,u0,u1,n,w,y0=F1-1,y1=ET+.3,m=0)=>{const len=u1-u0;let bay=99;if(n){bay=w/(.42*K);bay=Math.max(n>1?len/(n+1)+.02:len/2+.02,Math.min(n>1?len/n-.001:len/.62-.02,bay))}
  const a=f.p(u1,0),b=f.p(u0,0);fwall([a[0],a[2]],[b[0],b[2]],y0,y1,{L:WL-m*P,H:WH+m*P,kind:0,color:BR,seed:SD,fh:P,bay});return n?.42*K*bay:0};
 // ---- the stone round one window. s: g rusticated terracotta surround, e eared frame, s splayed flat arch, f plain frame,
 //      p pediment with an iron balcony, d pediment only, - nothing. W is the clear width; wide ones get two stone mullions.
 const win=(f,u,Wc,fl,s,wide)=>{const y0=[F1,F2,F3,F4][fl]+.9,h=[2.7,2.7,2.6,2.6][fl],y1=y0+h,top=[F1,F2,F3,F4][fl]+4.1,W=wide?Wc+1.28:Wc;
  if(s==='-')return;
  if(acOn&&fl<3&&!wide&&s!=='p'&&hsh(u+f.ro*7,fl+f.len)<.2)Q(AC,f,u,y0+.02,.62,.4,.36);
  // a wide window is the shader's sash between two stone mullions and two narrow side lights
  if(wide)for(const q of[-1,1]){Q(LI,f,u+q*(Wc/2+.07),y0,.14,h,.05);Q(GL,f,u+q*(Wc/2+.39),y0,.5,h,.015);Q(DK,f,u+q*(Wc/2+.39),y0+h/2-.03,.5,.06,.035);Q(DK,f,u+q*(Wc/2+.39),y0,.5,.05,.035);Q(DK,f,u+q*(Wc/2+.39),y1-.05,.5,.05,.035)}
  if(s==='g'){Q(TI,f,u,y0-.2,W+.56,.2,.15);for(let k=0;k<6;k++)for(const q of[-1,1]){const w=k%2?.2:.36;Q(TI,f,u+q*(W/2+w/2),y0+k*.45,w,.44,k%2?.05:.1)}
   const nv=wide?9:5,vw=(W+.72)/nv;for(let k=0;k<nv;k++){const mid=k===(nv-1)/2;Q(TI,f,u+(k-(nv-1)/2)*vw,y1,vw-.02,mid?.74:k%2?.6:.52,mid?.17:k%2?.1:.06)}}
  else if(s==='e'||s==='f'){Q(LI,f,u,y0-.18,W+.56,.18,.14);for(const q of[-1,1]){Q(LI,f,u+q*(W/2+.1),y0,.2,h,.07);if(s==='e')Q(LI,f,u+q*(W/2+.26),y1-.32,.14,.5,.07)}
   Q(LI,f,u,y1,W+(s==='e'?.66:.4),top-y1-.1,.08);Q(LI,f,u,top-.12,W+(s==='e'?.86:.56),.12,.16);
   if(s==='e')for(const q of[-1,1])Q(LF,f,u+q*(W/2+.02),y0-.4,.12,.22,.1)}
  else if(s==='s'){Q(LI,f,u,y0-.18,W+.44,.18,.13);const sx=(W+.1)/1.36;T(LIN,f,u,y1,sx);T(KEY,f,u,y1-.04);T(VL,f,u-(W-1.25)/2,y1);T(VR,f,u+(W-1.25)/2,y1);if(wide)for(const q of[-1,1])T(KEY,f,u+q*(Wc/2+.07),y1-.04)}
  else if(s==='p'||s==='d'){for(const q of[-1,1]){Q(LI,f,u+q*(W/2+.13),y0-.3,.26,h+.3,.12);Q(LI,f,u+q*(W/2+.13),y1-.2,.34,.2,.17)}
   Q(LI,f,u,y1,W+.7,.3,.14);Q(LI,f,u,y1+.3,W+.6,.24,.1);Q(LI,f,u,y1+.54,W+1.1,.12,.3);
   const pp=f.p(u,y1+.66,.1);pedi(W+1.1,.62,.36,lime,...pp,f.ro);
   if(s==='p'){const bw=W+1.5,by=y0-.86;Q(LI,f,u,by,bw,.16,.85);Q(LI,f,u,by-.1,bw-.2,.1,.75);for(const q of[-1,1]){Q(LI,f,u+q*(bw/2-.35),by-.56,.22,.46,.6);Q(LI,f,u+q*(bw/2-.35),by-.86,.22,.3,.3)}
    for(const yy of[by+.22,by+1.12]){Q(IR,f,u,yy,bw-.1,.04,.8,-.76);for(const q of[-1,1])Q(IR,f,u+q*(bw/2-.07),yy,.04,.04,.8,.0)}
    for(let x=-bw/2+.07;x<=bw/2-.06;x+=.13)Q(IR,f,u+x,by+.16,.02,1,.8,-.78);for(const q of[-1,1])for(let o=.12;o<.8;o+=.13)Q(IR,f,u+q*(bw/2-.07),by+.16,.02,1,o,-o+.02)}
   else Q(LI,f,u,y0-.5,W+.7,.2,.16)}};
 // a run of n equal bays; st(i) gives the four trims of bay i, bottom floor first
 const run=(f,u0,u1,n,w,st,o={})=>{const W=wall(f,u0,u1,n,w,o.y0,o.y1,o.m||0),bw=(u1-u0)/n;for(let i=0;i<n;i++){const s=typeof st==='string'?st:st(i);for(let fl=0;fl<4;fl++)win(f,u0+(i+.5)*bw,W,fl,s[fl],s[4]==='w')}return W};
 // rusticated quoins up one end of a face
 const quo=(f,end,par)=>{const nq=22,hq=(ET-F1)/nq;for(let k=0;k<nq;k++){const w=Math.min(f.len,(k+par)%2?1.05:.7);Q(LI,f,end?f.len-w/2:w/2,F1+k*hq+.02,w,hq-.04,.07)}};

 // ---- 120th Street: two pavilions of three bays and eleven bays between, the middle three behind the portico
 const street=i=>i===1?'gpsf':'gesf';acOn=1;
 {const f=FA[0];run(f,0,f.len,3,1.25,street);quo(f,0,0);quo(f,1,0)}
 {const f=FA[4];run(f,0,f.len,3,1.25,street);quo(f,0,0);quo(f,1,0)}
 {const f=FA[2];run(f,0,f.len,11,1.25,'gesf')}
 for(const i of[1,3,6,8,20,22]){const f=FA[i];wall(f,0,f.len,0,0);quo(f,0,1)}
 // ---- Broadway (Brinckerhoff) and Claremont Avenue (Fiske): pavilions with a wide middle window, seven bays between with the door in the fourth
 for(const i of[5,9,19,23]){const f=FA[i];run(f,0,f.len,3,1.25,k=>k===1?'gdsfw':'gesf');quo(f,0,1);quo(f,1,1)}
 for(const i of[7,21]){const f=FA[i];run(f,0,f.len,7,1.25,k=>k===3?'-psf':'gesf')}
 acOn=0;
 // ---- the south ends of the wings
 for(const i of[10,18]){const f=FA[i];run(f,0,f.len,5,1.25,k=>k===2?'gdsfw':'gesf');quo(f,0,0);quo(f,1,0)}
 // ---- court fronts. Lower court: three bays a side. Round the loggia: eared frames, flat arches, plain frames
 for(const i of[11,17])run(FA[i],0,FA[i].len,3,1.25,'gesf');
 for(const i of[12,16])run(FA[i],0,FA[i].len,1,1.25,'fesf');
 for(const i of[13,15])run(FA[i],0,FA[i].len,3,1.25,'fesf');
 {const f=FA[14],c=f.len/2;run(f,0,c-3.75,4,1.25,'fesf');run(f,c+3.75,f.len,4,1.25,'fesf',{m:1});wall(f,c-3.75,c+3.75,0,0,F1-1,F4);run(f,c-3.75,c+3.75,1,1.25,'---f',{y0:F4,m:2})}

 // ---- limestone basement, channelled, with its water table. On Broadway and the east end of 120th it stands a full storey high
 {const a=off(.16),b=off(.09);slab(a,-13,-10.3,lime);for(let y=-10.3;y<F1-.5;y+=.58){slab(b,y,y+.07,lime);slab(a,y+.07,y+.58,lime)}
  slab(off(.26),F1-.26,F1-.1,lime);slab(off(.2),F1-.1,F1+.04,lime);slab(off(.3),F1-.36,F1-.26,lime)}
 // basement windows wherever the ground is low enough to leave room
 for(const i of[0,2,4,5,7,9,19,21,23]){const f=FA[i],n=Math.max(1,Math.round(f.len/3.9)),bw=f.len/n;for(let k=0;k<n;k++){const u=(k+.5)*bw,q=f.p(u,0,1.2),g=groundAt(q[0],q[2]).h;if(F1-g<3||(i===2&&Math.abs(u-f.len/2)<6.2)||((i===7||i===21)&&Math.abs(u-f.len/2)<2.6))continue;
   const h=Math.min(2,F1-g-1.7),y=F1-.95-h;Q(GL,f,u,y,1.3,h,.2);Q(LI,f,u,y+h,1.7,.3,.24);Q(LI,f,u,y-.14,1.6,.14,.26);for(const s of[-1,1])Q(LF,f,u+s*.72,y,.14,h,.24);Q(DK,f,u,y+h*.5-.03,1.3,.06,.23);Q(DK,f,u,y,.06,h,.23)}}

 // ---- F4 sill band and the entablature: architrave, frieze, dentils, modillions, corona, with a copper top behind which the parapet stands
 slab(off(.1),F4-.02,F4+.34,terra);slab(off(.2),F4+.34,F4+.5,terra);slab(off(.13),F4+.5,F4+.62,terra);
 for(const[d,y0,y1]of[[.08,ET,ET+.42],[.13,ET+.42,ET+.5],[.05,ET+.5,ET+1.1],[.16,ET+1.1,ET+1.22],[.13,ET+1.22,ET+1.46],[.3,ET+1.46,ET+1.56],[.34,ET+1.56,ET+1.86],[.95,ET+1.86,ET+2.1],[1.06,ET+2.1,ET+2.28],[1.16,ET+2.28,CT]])slab(off(d),y0,y1,terra);
 slab(off(1.16),CT,CT+.04,copper,off(-.02));slab(off(0),CT,CT+.5,lime,off(-.42));slab(off(.05),CT+.5,CT+.6,lime,off(-.47));
 froof(off(-.42),CT+.02,{color:[.2,.195,.185]});
 for(let i=0;i<N;i++){const f=FA[i];if(f.len<1)continue;const nm=Math.round((f.len+1.2)/.66),sm=(f.len+1.2)/nm;for(let k=0;k<=nm;k++)Q(TF,f,-.6+k*sm,ET+1.58,.2,.26,.9);
  const nd=Math.round((f.len+.5)/.26),sd=(f.len+.5)/nd;for(let k=0;k<=nd;k++)Q(TF,f,-.25+k*sd,ET+1.24,.13,.2,.26);for(let k=0;k<=nd;k++)Q(TF,f,-.25+k*sd,F4+.14,.13,.16,.17)}
 addSolid(OUT,-14,CT+.6);


 // ---- columns: a smooth shaft with entasis on an Attic base; ion adds Ionic volutes facing ro
 const colG=(r,h,seg)=>new THREE.LatheGeometry([[r*1.36,0],[r*1.36,r*.18],[r*1.2,r*.26],[r*1.3,r*.42],[r*1.08,r*.56],[r*1.14,r*.7],[r,r*.82],[r,h*.3],[r*.86,h-r*1.3],[r*.93,h-r*1.24],[r*.93,h-r*1.1],[r*.86,h-r*1.04],[r*.86,h-r*.8],[r*1.14,h-r*.4],[r*1.18,h-r*.28],[.001,h-r*.28]].map(p=>new THREE.Vector2(...p)),seg);
 const column=(x,y,z,r,h,m,ro)=>{box(r*2.9,r*.3,r*2.9,m,x,y,z,{ry:ro||0});add(colG(r,h-r*.6,24),m,x,y+r*.3,z);box(r*2.6,r*.3,r*2.6,m,x,y+h-r*.3,z,{ry:ro||0});
  if(ro!==undefined){const p=M4(x,z,ro);for(const s of[-1,1])add(new THREE.CylinderGeometry(r*.42,r*.42,r*2.5,14).rotateX(Math.PI/2),m,...p(s*r*1.02,y+h-r*.78,0),{ry:ro});box(r*2.3,r*.34,r*2.3,m,x,y+h-r*.72,z,{ry:ro})}
  solid(x-r,x+r,z-r,z+r,y-1,y+h)};
 const urnP=[[.001,0],[.22,0],[.22,.07],[.1,.13],[.075,.22],[.14,.28],[.31,.42],[.37,.6],[.34,.74],[.23,.8],[.25,.84],[.17,.88],[.11,.98],[.055,1.03],[.08,1.08],[.001,1.13]];
 const urn=(x,y,z,k,m)=>lathe(urnP.map(p=>[p[0]*k,p[1]*k]),m,x,y,z,16);

 // ---- the portico on 120th Street: four two-storey Ionic columns on the basement, the name in the frieze, four urns above
 {const f=FA[2],c=f.len/2,bw=f.len/11,X=[-1.5,-.5,.5,1.5].map(k=>c+k*bw),r=.5,ch=9.1,ey=F1+ch,w3=bw*3;
  fb(f,c,-13,w3+2.5,F1+13-.2,2.1,lime);fb(f,c,F1-.2,w3+2.8,.2,2.22,lime);fb(f,c,F1-.62,w3+2.6,.08,2.14,smooth);fb(f,c,F1-1.2,w3+2.6,.08,2.14,smooth);
  for(const u of X){const q=f.p(u,F1,1.45);column(q[0],F1,q[2],r,ch,lime,f.ro);Q(LI,f,u,F1,1,ch-.3,.16);Q(LI,f,u,ey-.3,1.16,.3,.22);const t=f.p(u,ey+1.97,1.45);box(.9,.5,.9,lime,t[0],t[1],t[2]);urn(t[0],t[1]+.5,t[2],1.25,dkb)}
  fb(f,c,ey,w3+1.5,.55,2.05,lime);fb(f,c,ey+.55,w3+1.4,.7,2,lime);fb(f,c,ey+1.25,w3+1.9,.16,2.25,lime);fb(f,c,ey+1.41,w3+2.3,.26,2.5,lime);fb(f,c,ey+1.67,w3+1.5,.3,2.1,lime);
  far(FD,()=>{for(let u=c-w3/2-.9;u<=c+w3/2+.9;u+=.3)Q(LF,f,u,ey+1.27,.14,.14,2.36,-2.1)});
  txt('MILBANK HALL',7.6,.62,f.p(c,ey+.9,2.03),f.ro);
  for(let k=0;k<3;k++){const a=f.p(X[k]+.78,0,1.62),b=f.p(X[k+1]-.78,0,1.62);balus(a[0],a[2],b[0],b[2],F1)}
  const a=f.p(c-w3/2-1.3,0,0),b=f.p(c+w3/2+1.3,0,2.2);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),-13,F1)}

 // ---- a round-headed doorway in a limestone frame
 const doorway=(f,c,y,name)=>{for(const q of[-1,1]){Q(LI,f,c+q*1.32,y,.56,3.5,.34);Q(LI,f,c+q*1.32,y,.7,.5,.42);Q(LI,f,c+q*1.32,y+3.2,.66,.3,.4)}
  fb(f,c,y+3.5,3.5,.3,.4,lime);fb(f,c,y+3.8,3.4,.55,.36,lime);fb(f,c,y+4.35,3.9,.16,.6,lime);if(name)txt(name,3.3,.4,f.p(c,y+4.07,.375),f.ro);
  fb(f,c,y,2.1,3.5,.02,lime);for(const q of[-1,1]){fb(f,c+q*.5,y+.02,.96,2.4,.06,wood2);fb(f,c+q*.5,y+1.15,.6,1,.075,glass);fb(f,c+q*.5,y+.25,.66,.6,.075,wood)}
  fb(f,c,y+2.42,2.1,.1,.09,lime);add(new THREE.CircleGeometry(.93,22,0,Math.PI),glass,...f.p(c,y+2.53,.05),{ry:f.ro});add(new THREE.TorusGeometry(1,.1,6,22,Math.PI),lime,...f.p(c,y+2.53,.05),{ry:f.ro});
  for(const a of[-.5,0,.5])add(new THREE.BoxGeometry(.04,.93,.04),dark,...f.p(c-Math.sin(a)*.465,y+2.53+Math.cos(a)*.465,.07),{ry:f.ro,rz:f.ro?0:a});
  Q(LI,f,c,y+3.4,.3,.5,.3)};
 // ---- the Broadway and Claremont doors: the hall's name over the door, and a stone stoop down to the pavement
 for(const[i,name]of[[7,'BRINCKERHOFF HALL'],[21,'FISKE HALL']]){const f=FA[i],c=f.len/2;doorway(f,c,F1,name);
  const q=f.p(c,0,3.4),g=groundAt(q[0],q[2]).h,rise=F1-g,nr=Math.max(2,Math.ceil(rise/.19)),rh=rise/nr,td=.26,ld=.9,w=3.1,run=nr*td;
  fb(f,c,g-1.5,w,F1-g+1.5,ld,step,0);for(let k=1;k<nr;k++)box(w,F1-k*rh-g+1.5,td,step,...f.p(c,g-1.5,ld+(k-.5)*td),{ry:f.ro});
  for(const s of[-1,1]){const o=f.p(c+s*(w/2+.2),0,0);prism([[0,g-1.5],[0,F1+.62],[ld,F1+.62],[ld+run,g+.8],[ld+run+.2,g+.8],[ld+run+.2,g-1.5]],.4,lime,o[0],0,o[2],{ry:f.ro-Math.PI/2});
   prism([[-.04,F1+.62],[ld+.02,F1+.62],[ld+run+.02,g+.8],[ld+run+.26,g+.8],[ld+run+.26,g+.9],[ld+run,g+.9],[ld,F1+.72],[-.04,F1+.72]],.5,smooth,o[0],0,o[2],{ry:f.ro-Math.PI/2});
   const a=f.p(c+s*(w/2),0,0),b=f.p(c+s*(w/2+.4),0,ld+run+.2);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),g-1,F1+.7)}
  const a=f.p(c-w/2,0,0),b=f.p(c+w/2,0,ld),e=f.p(c+w/2,0,ld+run),z0=Math.min(a[2],b[2]),z1=Math.max(a[2],b[2]);
  SLABS.push({x0:Math.min(a[0],b[0]),x1:Math.max(a[0],b[0]),z0,z1,y0:F1,y1:F1,ax:'x',steps:0,look:1});
  SLABS.push({x0:Math.min(b[0],e[0]),x1:Math.max(b[0],e[0]),z0,z1,y0:f.n[0]>0?F1:g,y1:f.n[0]>0?g:F1,ax:'x',steps:nr,look:1})}

 // ---- the loggia round the head of the court: Tuscan columns, a stone entablature and red clay tile roofs
 {const R=.25,H=3.95,ey=LG+H,zc=-272.95,xw=-199.05,xe=2*AX-xw,L=[];
  for(const s of[-1,1]){for(let k=0;k<4;k++)L.push([AX+s*(14.8-k*2.4875),zc]);for(let k=1;k<5;k++)L.push([AX+s*14.8,zc+k*2.47]);L.push([AX+s*1.65,-271.95])}
  inst(colG(R,H-R*.6,14),lime,L.map(p=>[p[0],LG+R*.3,p[1]]));inst(new THREE.BoxGeometry(R*2.9,R*.3,R*2.9),lime,L.map(p=>[p[0],LG+R*.15,p[1]]));inst(new THREE.BoxGeometry(R*2.6,R*.3,R*2.6),lime,L.map(p=>[p[0],LG+H-R*.15,p[1]]));
  L.forEach(p=>solid(p[0]-R,p[0]+R,p[1]-R,p[1]+R,LG-1,ey));
  for(const s of[-1,1]){const x=AX+s*4.85;box(.62,H,1.62,lime,x,LG,-272.45);box(.74,.3,1.74,lime,x,LG,-272.45);box(.74,.2,1.74,lime,x,ey-.2,-272.45);solid(x-.31,x+.31,-273.26,-271.64,LG-1,ey);
   // range beams and cornices, north then the side
   const x0=AX+s*4.85,x1=AX+s*15.1;box(Math.abs(x1-x0),.6,.56,lime,(x0+x1)/2,ey,zc);box(Math.abs(x1-x0)+.3,.13,.86,lime,(x0+x1)/2,ey+.6,zc);
   box(.56,.6,12.7,lime,AX+s*14.8,ey,zc+6.2);box(.86,.13,12.9,lime,AX+s*14.8,ey+.6,zc+6.25);box(.6,H,.3,lime,AX+s*14.8,LG,-260.76);
   // tiled roofs: sloped slabs with rolls
   prism([[0,1.05],[0,.8],[-3.85,-.83],[-3.85,-.58]],12.6,tileM,AX+s*11.45,0,-276.3,{ry:Math.PI/2});
   prism(s<0?[[0,1.05],[0,.8],[3.45,-.83],[3.45,-.58]]:[[0,1.05],[0,.8],[-3.45,-.83],[-3.45,-.58]],15.7,tileM,AX-s*-17.75,0,-268.45);
   box(10.3,.08,3.1,plaster,AX+s*9.95,ey+.5,-274.75);box(2.9,.08,15.6,plaster,AX+s*16.3,ey+.5,-268.5);
   box(12.6,.1,.16,lime,AX+s*11.45,1.05,-276.22);box(.16,.1,15.7,lime,AX+s*17.67,1.05,-268.45)}
  far(FD,()=>{const lN=Math.hypot(3.85,1.63),lW=Math.hypot(3.45,1.63),A=[],B=[],C=[];for(let x=5.25;x<14.5;x+=.3)for(const s of[-1,1])A.push([AX+s*x,.27,-274.375]);for(let z=-272.2;z<-260.8;z+=.3){B.push([-200.275,.27,z]);C.push([2*AX+200.275,.27,z])}
   inst(new THREE.CylinderGeometry(.075,.075,lN,6).rotateX(Math.atan2(3.85,-1.63)),tileM,A);inst(new THREE.CylinderGeometry(.075,.075,lW,6).rotateZ(Math.atan2(-3.45,-1.63)),tileM,B);inst(new THREE.CylinderGeometry(.075,.075,lW,6).rotateZ(Math.atan2(3.45,-1.63)),tileM,C)});
  // the middle pavilion: flat roof, balustrade and four urns; two steps down to the court
  box(10.3,.6,.62,lime,AX,ey,-271.95);box(10.6,.2,5.1,lime,AX,ey+.6,-273.9);box(10.9,.1,5.25,lime,AX,ey+.72,-273.85);
  const by=ey+.82;for(const x of[-5,-1.65,1.65,5]){box(.56,1,.56,lime,AX+x,by,-271.72);box(.66,.1,.66,lime,AX+x,by+1,-271.72);urn(AX+x,by+1.1,-271.72,.85,lime)}
  for(const[a,b]of[[-4.72,-1.93],[-1.37,1.37],[1.93,4.72]])balus(AX+a,-271.72,AX+b,-271.72,by);for(const s of[-1,1])balus(AX+s*5,-272,AX+s*5,-276,by);
  box(10.6,.15,.4,step,AX,G,-271.4);box(10.9,.02,.5,step,AX,G+.001,-271.1);
  // main door under the pavilion, and the hall's name in the aedicule above it
  const f=FA[14],c=f.len/2;doorway(f,c,LG,null);for(const q of[-1,1]){const p=f.p(c+q*2.3,LG+2.9,.2);cyl(.03,.03,.5,iron,p[0],p[1]-.1,p[2],6);box(.2,.36,.2,globe,p[0],p[1]-.46,p[2]);box(.26,.05,.26,iron,p[0],p[1]-.1,p[2]);box(.05,.05,.3,iron,p[0],p[1]+.36,p[2]-.1*0)}
  for(const q of[-1,1]){Q(LI,f,c+q*1.95,by-.1,1,1.25,.95);const p=f.p(c+q*1.95,F2,.5);column(p[0],F2,p[2],.36,7,lime,f.ro);for(let k=0;k<16;k++)Q(k%2?BK:LI,f,c+q*1.95,F2+k*.4375,.84,.4375,.13);Q(LI,f,c+q*1.32,F2,.24,4.25,.1);Q(LI,f,c+q*1.34,F2+4.25,.32,.22,.17)}
  fb(f,c,F2,2.4,4.4,.03,glass);add(new THREE.CircleGeometry(1.2,26,0,Math.PI),glass,...f.p(c,F2+4.4,.045),{ry:f.ro});add(new THREE.TorusGeometry(1.3,.13,6,26,Math.PI),lime,...f.p(c,F2+4.4,.06),{ry:f.ro});
  for(const x of[-.4,.4])Q(DK,f,c+x,F2,.06,4.4,.07);for(const y of[1.1,2.2,3.3,4.37])Q(DK,f,c,F2+y,2.4,.07,.07);Q(DK,f,c,F2+4.4,.06,1.2,.07);Q(LI,f,c,F2+5.45,.36,.7,.26);Q(LI,f,c,F2-.02,2.7,.2,.2);
  fb(f,c,F2+7,5.3,.4,1,lime);fb(f,c,F2+7.4,5.2,.62,.95,lime);fb(f,c,F2+8.02,5.6,.14,1.15,lime);fb(f,c,F2+8.16,5.9,.2,1.3,lime);
  txt('MILBANK HALL',4.9,.52,f.p(c,F2+7.71,.98),f.ro);
  {const p=f.p(c,F2+8.36,.6);pedi(5.9,1.25,1.2,lime,...p,f.ro);const t=f.p(c,F2+8.5,1.16);pedi(4.6,.86,.1,smooth,...t,f.ro)}
  // cartouches either side
  for(const q of[-1,1]){const p=f.p(c+q*3.4,F3+2.1,.1);add(new THREE.CylinderGeometry(.6,.6,.14,22).rotateX(Math.PI/2),lime,...p,{ry:f.ro,s:[.95,1.5,1]});add(new THREE.SphereGeometry(.5,16,12),smooth,p[0],p[1],p[2]+.1,{s:[.78,1.2,.3]});add(new THREE.SphereGeometry(.2,10,8),lime,p[0],p[1]+.98,p[2]+.05,{s:[1.4,1,.6]});for(const e of[-1,1])add(new THREE.SphereGeometry(.16,10,8),lime,p[0]+e*.55,p[1]-.2,p[2]+.05,{s:[.8,2.6,.6]});add(new THREE.SphereGeometry(.18,10,8),lime,p[0],p[1]-.95,p[2]+.05,{s:[1.2,1,.6]})}}

 // ---- roofscape: bulkheads, the raised roofs of Fiske, chimneys and plant (all from the survey and the orthophoto)
 {const Y=CT+.02,blk=(x0,x1,z0,z1,y1,m,cap,y0=Y)=>{box(x1-x0,y1-y0,z1-z0,m,(x0+x1)/2,y0,(z0+z1)/2);if(cap)box(x1-x0+.3,.14,z1-z0+.3,cap,(x0+x1)/2,y1,(z0+z1)/2)};
  blk(-203.2,-198.9,-288.4,-283.4,21.7,brk,roofT);
  blk(-212.4,-203.4,-289.6,-270.1,19.1,concrete,roofW);blk(-210.1,-207.7,-280.2,-272,21.2,copper);blk(-210,-206,-290,-286,21.3,roofD,roofD,19.1);
  blk(-212.9,-199.9,-263.4,-249.3,21.4,roofD,roofD);blk(-212.9,-204.5,-270,-263.4,21.4,roofD,roofD);
  far(FD,()=>{for(let z=-262.4;z<-250;z+=2.4){box(.06,1.5,1.5,glass,-199.87,19.2,z);box(.06,1.5,1.5,glass,-212.93,19.2,z)}for(let x=-211.6;x<-200.5;x+=2.4)box(1.5,1.5,.06,glass,x,19.2,-249.27)});
  blk(-171.6,-165.6,-290.3,-282.6,21.2,brk,roofT);blk(-165.6,-159.7,-289,-284,22,concrete,roofD);blk(-164,-157.3,-283.5,-272.6,21.2,alu,roofW);
  for(const[x,z]of[[-167.5,-283.8],[-166.5,-289.6],[-200.6,-279.2]]){box(1.15,5.4,1.15,brk,x,Y,z);box(1.4,.22,1.4,lime,x,Y+5.4,z);box(.8,.3,.8,brk,x,Y+5.62,z)}
  far(FD,()=>{for(let x=-163.4;x<-157.6;x+=.62)box(.05,.07,10.9,roofW,x,21.34,-278.05);
   for(const[x,z,w,h,d]of[[-162,-253,3.2,1.6,2],[-158.5,-253.4,1.6,1.3,1.6],[-164.6,-256.6,1.2,1,2.4],[-160,-292,1.4,1.1,1.4],[-157.5,-289,1.1,.9,1.1],[-186.5,-294,1.1,.9,1.1],[-176.5,-293.6,1.3,1,1.3],[-196,-294.2,1,.8,1],[-159,-266,2.2,1.4,1.6],[-163.5,-267,1.2,1,1.2],[-208,-293,1.6,1.1,1.2]]){box(w,h,d,alu,x,Y+.2,z);box(w+.1,.06,d+.1,roofD,x,Y+.2+h,z);for(const s of[-1,1])box(.08,.2,d,dark,x+s*(w/2-.1),Y,z)}
   for(const[a,b]of[[[-162,-254],[-162,-262]],[[-160.4,-253],[-158.5,-253.4]]])bar([a[0],Y+.7,a[1]],[b[0],Y+.7,b[1]],.28,alu,8)})}

 // ---- the Arthur Ross Greenhouse: three glass houses with curved eaves on a white curb, the middle one taller
 {const Y=CT+.02,quad=(a,b,c,d,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();add(g,m,0,0,0,{noShadow:true})};
  const house=(x0,x1,zS,zN,yb,ye,yr,r0,r1)=>{const pf=[[zS,yb],[zS,ye-.55],[zS-.22,ye-.16],[zS-.6,ye],[r0,yr],[r1,yr],[zN+.6,ye],[zN+.22,ye-.16],[zN,ye-.55],[zN,yb]];
   box(x1-x0+.16,yb-Y,zS-zN+.16,white,(x0+x1)/2,Y,(zS+zN)/2);
   for(let i=0;i<pf.length-1;i++){const[za,ya]=pf[i],[zb,yb2]=pf[i+1];quad([x0,ya,za],[x1,ya,za],[x1,yb2,zb],[x0,yb2,zb],ghG)}
   for(const x of[x0,x1])prism(pf.map(p=>[zS-p[0],p[1]]),0,ghG,x,0,zS,{ry:Math.PI/2,noShadow:true});
   far(FD,()=>{const nr=Math.round((x1-x0)/.78);for(let k=0;k<=nr;k++){const x=x0+(x1-x0)*k/nr;for(let i=0;i<pf.length-1;i++)bar([x,pf[i][1],pf[i][0]],[x,pf[i+1][1],pf[i+1][0]],k%nr?.028:.05,white,4,{noShadow:true})}
    for(const p of pf)bar([x0,p[1],p[0]],[x1,p[1],p[0]],.04,white,4,{noShadow:true});for(const t of[.36,.68])bar([x0,yb+(ye-.55-yb)*t,zS],[x1,yb+(ye-.55-yb)*t,zS],.03,white,4,{noShadow:true});
    for(const t of[.25,.5,.75]){const z=pf[3][0]+(r0-pf[3][0])*t,y=ye+(yr-ye)*t;bar([x0,y,z],[x1,y,z],.03,white,4,{noShadow:true})}
    for(const x of[x0,x1])for(let z=zS-1;z>zN+.5;z-=1){const t=z>r0?(zS-.6-z)/(zS-.6-r0):z<r1?(z-zN-.6)/(r1-zN-.6):1,y=ye+(yr-ye)*Math.max(0,Math.min(1,t));bar([x,yb,z],[x,y,z],.028,white,4,{noShadow:true})}});
   // benches of plants inside
   far(FD,()=>{for(let x=x0+1.1;x<x1-.6;x+=1.7)for(let z=zN+1.4;z<zS-.8;z+=2.1){const k=.6+((x*7.3+z*3.1)%1+1)%1*.7;add(new THREE.SphereGeometry(.6,8,6),leaf,x,yb+.5+k*.5,z,{s:[1,k*1.3,1],noShadow:true})}box(x1-x0-.3,.06,zS-zN-.3,ghF,(x0+x1)/2,yb,(zS+zN)/2);for(const q of[.25,.75])box(1.1,.8,zS-zN-2.4,ghF,x0+(x1-x0)*q,yb,(zS+zN)/2)})};
  house(-197.6,-190.45,-278.2,-291.2,18.5,20.3,21.4,-286.6,-289);house(-190.35,-179.65,-277.9,-291.5,18.5,21.1,22.5,-286,-289.4);house(-179.55,-172.2,-278.2,-290,18.5,20.3,21.4,-285.6,-288)}

 // ---- BARNARD banners at the 120th Street corners
 {const c=document.createElement('canvas');c.width=128;c.height=704;const g=c.getContext('2d');g.fillStyle='#0d0d0f';g.fillRect(0,0,128,704);g.fillStyle='#f2f1ec';g.fillRect(18,18,92,92);g.fillStyle='#0d0d0f';g.font='700 84px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B',64,68);
  g.save();g.translate(64,410);g.rotate(-Math.PI/2);g.fillStyle='#f2f1ec';g.font='600 78px Helvetica,Arial,sans-serif';try{g.letterSpacing='10px'}catch{}g.fillText('BARNARD',0,6);g.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const bm=new THREE.MeshStandardMaterial({map:t,roughness:.9});
  for(const[i,u]of[[4,1.4],[5,FA[5].len-1.4],[0,FA[0].len-1.4]]){const f=FA[i],p=f.p(u,F1+2.9,.62),pg=new THREE.PlaneGeometry(.84,4.6);for(const k of[1,-1]){const e=new THREE.Mesh(pg,bm);e.position.set(...p);e.rotation.y=f.ro+k*Math.PI/2;e.castShadow=k>0;far(FD,()=>put(e))}
   for(const y of[F1+.55,F1+5.25]){const a=f.p(u,y,0),b=f.p(u,y,1.08);bar(a,b,.025,iron,6)}}}


 // ---- street edges: areaway railings on a stone kerb, the piers before the portico, shrubs in the beds
 {const fo={h:1.25,base:.35,kerb:lime,gap:.15};
  // (cut into short lengths so the kerb steps down the slope of 120th Street instead of becoming a wall)
  const fr=(a,b,o)=>{const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/1.6));fence(Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]),o)};
  fr([-213.6,-301.7],[-191.4,-301.7],fo);fr([-177,-301.7],[-154.2,-301.7],fo);
  for(const x of[-7.6,-2.5,2.5,7.6]){const X=FA[2].p(FA[2].len/2,0,0)[0]+x,z=-300.6,g=groundAt(X,z).h;box(.72,2,.72,lime,X,g-.3,z);box(.86,.14,.86,lime,X,g+1.7,z);box(.6,.12,.6,lime,X,g+1.84,z);sphere(.3,lime,X,g+2.2,z);solid(X-.36,X+.36,z-.36,z+.36,g-1,g+2)}
  {const c=FA[2].p(FA[2].len/2,0,0)[0];for(const[a,b]of[[-7.24,-2.86],[-2.14,2.14],[2.86,7.24]])fr([c+a,-300.6],[c+b,-300.6],{h:1.5,base:.2,kerb:lime,gap:.13})}
  const S=[],r=(a,b)=>hsh(a,b);for(let x=-212.6;x<-154.6;x+=1.15){if(x>-191.8&&x<-176.6)continue;const z=-299.2+r(x,1)*.9;S.push([x,groundAt(x,z).h+.25,z,0,.9+r(x,2)*.5,.7+r(x,3)*.7,.9+r(x,4)*.5])}
  for(let z=-282.6;z<-261;z+=1.1){if(Math.abs(z+272.05)<2.4)continue;S.push([-154.3,groundAt(-154.3,z).h+.25,z,0,.8,.7+r(z,5)*.6,.9])}
  for(const[z0,z1]of[[-283.4,-275.2],[-268,-260.2]])for(let z=z0;z<z1;z+=1.2)S.push([-215.2-r(z,6)*.8,groundAt(-215.4,z).h+.25,z,0,.9,.7+r(z,7)*.6,.9]);
  inst(new THREE.SphereGeometry(.6,10,7),leaf,S)}
 // ---- court furniture and planting: shrubs in the beds against the wings, benches under the trees, two lamps at the mouth of the court
 {const S=[];for(const x of[-197.4,-170.6])for(let z=-258.8;z<-248;z+=1.25)S.push([x,G+.32,z+((z*7)%1)*.2,0,1,.8+((z*3.7)%1+1)%1*.35,1]);inst(new THREE.SphereGeometry(.62,10,7),leaf,S);
  bench(-196,-263.2,Math.PI/2);bench(-196,-254.2,Math.PI/2);bench(-172.5,-254.2,-Math.PI/2);bench(-172.5,-263.2,-Math.PI/2);
  lamps([[-196.2,-247.2],[-171.8,-247.2]]);}
 // ---- instanced trim
 const ub=new THREE.BoxGeometry(1,1,1);
 inst(ub,lime,LI);inst(ub,terra,TI);inst(gLin,lime,LIN);inst(gKey,lime,KEY);inst(gVl,lime,VL);inst(gVr,lime,VR);inst(ub,glass,GL);inst(ub,brk,BK);
 far(FD,()=>{inst(ub,lime,LF);inst(ub,terra,TF);inst(ub,iron,IR);inst(ub,barM,DK);inst(ub,acM,AC)});
}
