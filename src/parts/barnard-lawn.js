// Lehman Lawn and the central walks of Barnard: the red brick walk beside the Milstein Center, the lawn itself,
// the Diana Center's terrace, the planting beds on both sides, the lamp columns, lawn chairs and café tables.
// Positions are measured from the 2024 orthophoto; the look follows photographs taken in 2018 and 2020.
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
const Y=-1.1;                 // walk, lawn and terrace share one level: the lawn is flush with the brick
const WX=-181.6,BX=-187,MX=-189.3;   // east and west edges of the brick walk, and the foot of Milstein's wall
const SZ=-128.7;              // south edge of the lawn
const TX=-168.3,TZ=-172.6;    // west and south edges of the Diana terrace
const EX=-157;                // east limit of this part (the Broadway fence and hedge are barnard-gates)
const LZ=[-129.1,-142.2,-155.1,-168];   // the lamp columns along the lawn edge of the walk
const FAR=330;                // chairs, flowers and other small things stay drawn out to this distance
// west edge of the Broadway-side planting bed at a given z (it bulges out under the big trees at the south end)
const EDGE=[[-172.6,-159],[-165,-159.2],[-162,-159.5],[-156,-159.5],[-150,-160.3],[-142,-161.5],[-136,-163],[-131,-166.5],[SZ,-170],[-124,-170]];
const edge=z=>{for(let i=1;i<EDGE.length;i++)if(z<=EDGE[i][0]){const[a,p]=EDGE[i-1],[b,q]=EDGE[i];return p+(q-p)*(z-a)/(b-a)}return-170};

// the surveyed ground here still has the pit dug for the Milstein Center in it: make it the level green it is
export const level=[[-190,-178,EX,-124,Y],
 // the next row of height points north (z -180) decides how the last three metres of this part lie: lift the walk and lawn there to the same level,
 // and stop short of the Diana's lower café terrace
 [-185,-180,-180,-180,Y,'max'],[-175,-180,-175,-180,-1.45,'max']];

export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 R(Br,-190,-178,EX,-124);                                                                  // brick walk and the brick court north of Barnard Hall
 poly([[WX,-178],[TX,-178],[TX,TZ],[EX,TZ],[EX,-124],[-170,-124],[-170,SZ],[WX,SZ]]);g.fillStyle=Gs;g.fill();   // the lawn and the bed along Broadway
 R(Cn,TX,-178,EX,TZ);                                                                      // Diana terrace: pale concrete pavers
 R(Gs,MX,-178,BX,-164.5);R(Gs,MX,-157,BX,-138.3);                                            // beds against Milstein (under the mulch)
 for(let i=0;i<4;i++)R(Wt,-173.58,-131.85+i*.86,-172.92,-131.1+i*.86);                     // four white stepping slabs from the court onto the grass
}

export const places=[
 ['Lehman Lawn',-171,-150,22,'The green heart of Barnard. It is named for Lehman Hall, the 1959 library that stood along its west side until the Milstein Center replaced it in 2018.'],
 ['The Barnard magnolia',-158.6,-170.6,6,'The college magnolia was moved beside this terrace in 2016 to make room for the Milstein Center and did not survive. Cuttings taken before the move were rooted in the greenhouse, and one was planted out the next spring.'],
];
export const stops=[['Lehman Lawn',-176,-127,0]];
// the magnolia by the Diana terrace, and the two big trees at the south end (trunks placed from their shadows)
export const trees=[[-158.6,-170.6,6.5,1],[-166,-130.6,15,0],[-159.6,-127.8,12,3]];

export default function build(){
 const rnd=(()=>{let s=20241;return()=>(s=s*16807%2147483647)/2147483647})();
 const mulch=stone(3,'#3a2a1f',{scale:.8,k:.9,bump:.9}),yew=stone(7,'#3c4f25',{scale:.9,k:.9,bump:1.2}),sage=stone(7,'#6f7f58',{scale:.9,k:.9,bump:1.2}),pine=stone(7,'#2c4224',{scale:1.2,k:.9,bump:1.2}),leafy=stone(7,'#4f6a2c',{scale:2.2,k:.9,bump:1.2}),tuft=plain('#3f5a2a',.85,0,'tuft'),deck=stone(3,'#8f806c',{scale:.9,k:.6}),
  pole=plain('#17191a',.45,.6,'lawnpole'),blue=plain('#2f63a6',.62,0,'adk'),cafe=plain('#2b2d2f',.45,.55,'cafe'),steel=plain('#3b3a37',.5,.6,'edge'),
  fl=[plain('#d8467f',.8,0,'fl0'),plain('#ece7e2',.8,0,'fl1'),plain('#a52a72',.8,0,'fl2'),plain('#e58fb0',.8,0,'fl3')];
 // a tilted board: centre p, yaw ry, then pitch rx about its own long axis
 const brd=(w,h,d,m,p,ry,rx=0)=>{const e=box(w,h,d,m,p[0],p[1]-h/2,p[2]);e.rotation.set(rx,ry,0,'YXZ');return e};
 // a sheet laid on the ground between x0(z) and x1 for each row [z,x0,x1]
 const sheet=(rows,m,dy=.06,N=8)=>{const P=[],I=[];for(const[z,a,b]of rows)for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;P.push(x,terrain(x,z)+dy,z)}
  for(let r=0;r<rows.length-1;r++)for(let i=0;i<N;i++){const k=r*(N+1)+i;I.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)}
  const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();return add(q,m,0,0,0,{noShadow:true})};
 const SG=new THREE.SphereGeometry(1,12,8),SL=new THREE.SphereGeometry(1,6,4),SD=new THREE.SphereGeometry(1,5,3);
 // a lumpy evergreen shrub, r across and h high, pushed onto list L as a core with n rounded lobes budding from it
 const bush=(L,x,z,r,h,n=8)=>{const y=terrain(x,z),cy=y+h*.36,ry=h*.6;L.push([x,cy,z,rnd()*6,r*.85,ry,r*.85]);
  for(let i=0;i<n;i++){const a=i/n*6.283+rnd()*.8,e=-.1+rnd()*1.15,q=r*(.34+.24*rnd()),c=Math.cos(e)*r*.72;L.push([x+Math.cos(a)*c,cy+Math.sin(e)*ry*.72,z+Math.sin(a)*c,rnd()*6,q,q*(.85+.3*rnd()),q*(.85+.3*rnd())])}};

 // ---- beds against the Milstein Center: mulch planted with a grid of sedge tufts, a thin steel rail down the middle, a few low shrubs,
 //      drifts of pink, white and magenta flowers along the walk, and the long bench set into the south bed beside the doors
 {const G=[],S=[],T=[],M=[],F=[[],[],[],[]],BZ=[-156.9,-151.4];
  // one tuft: nine arching blades, both faces
  const TG=(()=>{const P=[],N=[],n=9;for(let k=0;k<n;k++){const a=k/n*6.283+(k%2)*.3,c=Math.cos(a),q=Math.sin(a),w=.03,l=.2+.07*(k%3),h=.25+.07*(k*7%3),bx=-q*w,bz=c*w,mx=c*l*.55,mz=q*l*.55,tx=c*l*1.35,tz=q*l*1.35;
    P.push(bx,0,bz,-bx,0,-bz,mx,h,mz,-bx,0,-bz,bx,0,bz,mx,h,mz,mx+bx*.7,h,mz+bz*.7,mx-bx*.7,h,mz-bz*.7,tx,h*.72,tz,mx-bx*.7,h,mz-bz*.7,mx+bx*.7,h,mz+bz*.7,tx,h*.72,tz);for(let i=0;i<12;i++)N.push(c*.35,.9,q*.35)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g})();
  for(const[z0,z1]of[[-178,-164.5],[-157,-138.3]]){const len=z1-z0,zc=(z0+z1)/2,bench=z0===-157;
   box(BX-MX-.02,.07,len,mulch,(BX+MX)/2-.01,Y,zc,{noShadow:true});
   far(FAR,()=>{box(.02,.085,len,steel,BX+.01,Y,zc);box(.035,.11,len-.5,alu,-188.45,Y+.05,zc);for(let z=z0+.6;z<z1;z+=2.4)box(.02,.1,.02,alu,-188.45,Y,z)});
   [-189,-188.72,-188.15,-187.8,-187.45].forEach((x,r)=>{for(let z=z0+.45+(r%2)*.42;z<z1-.3;z+=.84){if(bench&&x>-187.6&&z>BZ[0]-.3&&z<BZ[1]+.3)continue;const k=.8+rnd()*.5;
     if(r<2&&rnd()<.16)bush(rnd()<.5?S:G,x+.1,z,.3+rnd()*.1,.5+rnd()*.25,3);else T.push([x+(rnd()-.5)*.1,Y+.06,z+(rnd()-.5)*.12,rnd()*6,k,k*(.9+rnd()*.4),k])}});
   for(let z=z0+.18;z<z1-.15;z+=.2+rnd()*.08){if(bench&&z>BZ[0]-.25&&z<BZ[1]+.25)continue;const k=Math.floor((z-z0)/2.1+rnd()*.6)%4,x=BX-.2+rnd()*.08;M.push([x,Y+.08,z,rnd()*6,.14,.08,.15]);
    for(let i=0;i<6;i++){const a=rnd()*6.283,d=rnd()*.11,r=.03+rnd()*.02;F[rnd()<.85?k:(k+1)%4].push([x+Math.cos(a)*d,Y+.15+rnd()*.035-d*.25,z+Math.sin(a)*d,0,r,r*.7,r])}}}
  inst(SG,hedgeM,G);inst(SG,sage,S);far(FAR,()=>{const t=inst(TG,tuft,T);t.castShadow=false;inst(SL,leafy,M);F.forEach((L,k)=>{const o=inst(SD,fl[k],L);o.castShadow=false})});
  // the bench: a dark steel plinth with a top of weathered hardwood boards
  {const zc=(BZ[0]+BZ[1])/2,len=BZ[1]-BZ[0];box(.36,.39,len-.12,dkb,BX-.23,Y,zc);for(let i=0;i<4;i++)box(.105,.05,len,deck,BX-.395+i*.11,Y+.39,zc);solid(BX-.46,BX,BZ[0],BZ[1],Y-1,Y+.45)}
  solid(MX,BX,-178,-164.5,Y-1,Y+.5);solid(MX,BX,-157,-138.3,Y-1,Y+.5)}

 // ---- header courses of brick edging the walk and the court, 2 cm proud of the herringbone field
 far(FAR,()=>{for(const[x,z0,z1]of[[BX+.11,-178,-164.5],[BX+.11,-157,-138.3],[WX-.21,-178,SZ]])box(.22,.02,z1-z0,brick,x,Y,(z0+z1)/2,{noShadow:true});box(WX+170,.02,.22,brick,(WX-170)/2,Y,SZ+.21,{noShadow:true})});

 // ---- lamp columns: slim black posts with a lit lens at the top, standing in the grass at the edge of the brick
 {const pool=pmat('lawnpool',{params:{color:'#000000',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,roughness:1},vDecl:'varying vec2 vU;',vMain:'vU=uv;',decl:'varying vec2 vU;',body:'float pd=length(vU-.5)*2.;diffuseColor.a=uNight*pow(max(0.,1.-pd),1.8)*.26;gE=vec3(1.,.88,.68);'});
  const o=inst(new THREE.CircleGeometry(7,28).rotateX(-Math.PI/2),pool,LZ.map(z=>[WX+.28,Y+.035,z]));o.castShadow=o.receiveShadow=false;o.renderOrder=2}   // the pool of light each one throws at night
 for(const z of LZ){const x=WX+.28;cyl(.062,.07,3.75,pole,x,Y,z,14);cyl(.09,.09,.05,pole,x,Y,z,14);cyl(.068,.068,.52,globe,x,Y+3.75,z,14);cyl(.074,.074,.1,pole,x,Y+4.27,z,14);cyl(.074,.074,.03,pole,x,Y+3.74,z,14);solid(x-.15,x+.15,z-.15,z+.15,Y-1,Y+4)}

 // ---- Broadway-side bed: mulch laid on the ground, big clipped evergreens, a low granite kerb where the lawn meets it
 {const rows=[];for(let z=TZ;z<-124.01;z+=1.2)rows.push([z,edge(z),EX]);rows.push([-124,edge(-124),EX]);sheet(rows,mulch);
  const A=[],B=[],S2=[];
  // [x,z,radius,height,dark?]
  for(const[x,z,r,h,d]of[[-158.3,-167.6,1.1,1.5,1],[-158.2,-161.8,1.2,1.7,0],[-158.3,-159.3,1.1,1.5,1],[-158.1,-156.6,1.3,2,1],[-158.4,-153.6,1.2,1.6,0],[-158.5,-150.6,1.5,2.4,1],[-158.6,-147.2,1.6,2.6,1],[-158.9,-143.6,1.7,2.7,0],[-159.2,-139.8,1.8,2.9,1],[-159.6,-136,1.9,3,1],[-161,-132.6,1.6,2.4,0],[-163.3,-130.4,1.3,1.9,1],[-165.4,-128.6,1.2,2.1,1],[-162.2,-126.2,1.4,2,0],[-158.8,-131.6,1.5,2.3,0],[-168.6,-126,1,1.3,0],[-160.3,-154.8,.8,1.1,1],[-159.9,-164.6,.7,.9,0],[-158.6,-124.9,1.2,1.7,1]]){const X=Math.min(x,EX-.1-r);bush(d?B:A,X,z,r,h);if(z>-134)solid(X-r*.7,X+r*.7,z-r*.7,z+r*.7,Y-1,Y+h)}
  // lower shrubs along the lawn edge of the bed, in front of the big ones
  for(let z=-170.5;z<-125;z+=1.9+rnd()*2.2){if(z>-162.6&&z<-155.4)continue;const x=Math.min(edge(z)+.75+rnd()*.5,EX-.9),r=.45+rnd()*.3;if(Math.hypot(x+166,z+130.6)<1.1||Math.hypot(x+158.6,z+170.6)<1.1)continue;bush(rnd()<.5?S2:(rnd()<.5?A:B),x,z,r,r*(1.1+rnd()*.5),4)}
  inst(SG,hedgeM,A);inst(SG,yew,B);inst(SG,sage,S2);
  box(.5,.4,6,gran,-159.75,Y,-159);far(FAR,()=>box(.56,.05,6.06,gran,-159.75,Y+.4,-159));solid(-160,-159.5,-162,-156,Y-1,Y+.45);
  // a young conical evergreen in the bed, clothed to the ground
  {const x=-158,z=-164.3,y=terrain(x,z),C=[];lathe([[.001,0],[.75,0],[1,.45],[.98,1.1],[.8,2.1],[.56,3.1],[.32,4],[.12,4.6],[.001,4.85]],pine,x,y,z,11);
   for(let i=0;i<16;i++){const t=.04+i/16*.8,R=1.02*(1-t*.95),a=i*2.4+rnd(),q=.2+.22*(1-t);C.push([x+Math.cos(a)*R*.82,y+.3+t*4.6,z+Math.sin(a)*R*.82,rnd()*6,q,q*1.25,q])}
   inst(SG,pine,C);solid(x-.5,x+.5,z-.5,z+.5,y-1,y+4)}
  solid(-159.2,EX,-169,-134,Y-1,Y+1.4)}

 // ---- Adirondack chairs on the grass, in the loose groups students drag them into
 {const chair=(x,z,ry)=>{const p=M4(x,z,ry),P=(a,b,c)=>p(a,Y+b,c);
   for(let i=0;i<5;i++)brd(.54,.02,.085,blue,P(0,.375-i*.027,.22-i*.1),ry,-.26);                    // seat slats
   [.74,.84,.9,.84,.74].forEach((h,i)=>brd(.09,h,.02,blue,P((i-2)*.105,.25+h/2*.9,-.23-h/2*.42),ry,-.44));   // fanned back
   for(const s of[-1,1]){brd(.13,.025,.66,blue,P(s*.34,.54,.02),ry);brd(.03,.53,.09,blue,P(s*.3,.265,.27),ry);brd(.03,.09,.95,blue,P(s*.265,.19,-.13),ry,-.4)}
   brd(.66,.07,.03,blue,P(0,.5,-.33),ry);brd(.5,.06,.02,blue,P(0,.66,-.42),ry,-.44);
   const a=p(-.35,0,-.6),b=p(.35,0,.35);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),Y-.5,Y+.5)};
  far(FAR,()=>{for(const[x,z,ry]of[[-176.4,-151.2,2.5],[-174.9,-151.6,3.6],[-174.2,-150,4.6],[-176.9,-149.6,1.3],[-169.8,-162.4,1.9],[-168.4,-161.7,4.2],[-169.3,-160.4,.2],[-174.8,-137.6,1.5],[-174.6,-136.2,1.75],[-165.3,-146.9,1.6],[-165.5,-145.5,1.4],[-165.1,-148.4,1.9],[-178.2,-166.8,1.57],[-178.3,-165.4,1.45]])chair(x,z,ry)})}

 // ---- Diana terrace: café tables and chairs
 {const table=(x,z,n,a0)=>{const Y=terrain(x,z);cyl(.36,.36,.025,cafe,x,Y+.72,z,20);cyl(.025,.025,.7,cafe,x,Y+.02,z,8);cyl(.21,.23,.025,cafe,x,Y,z,16);solid(x-.3,x+.3,z-.3,z+.3,Y-.5,Y+.75);
   for(let i=0;i<n;i++){const a=a0+i*6.283/n,cx=x+Math.sin(a)*.62,cz=z+Math.cos(a)*.62,p=M4(cx,cz,a+Math.PI);   // each chair faces the table
    box(.4,.02,.4,cafe,cx,Y+.44,cz,{ry:a});brd(.4,.34,.02,cafe,p(0,Y+.68,-.21),a+Math.PI,-.12);for(const[u,v]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])cyl(.011,.011,v<0?.84:.44,cafe,...p(u,Y,v),6)}};
  far(FAR,()=>{table(-164.9,-174.6,3,.4);table(-163,-175.3,2,1.2);table(-161.2,-176.6,2,2.6);table(-158.7,-176.8,3,0);table(-166.6,-176.4,2,.9)})}

 // ---- bins by the Milstein doors, and iron drain grates in the brick
 far(FAR,()=>{for(const[z,m]of[[-157.9,pole],[-158.55,plain('#1f4f8a',.5,.3,'recyc')]]){cyl(.24,.22,.82,pole,-187.4,Y,z,14);cyl(.25,.25,.07,m,-187.4,Y+.82,z,14);cyl(.15,.15,.02,dark,-187.4,Y+.885,z,12)}solid(-187.7,-187.1,-158.9,-157.6,Y-.5,Y+.9)});
 far(FAR,()=>{for(const z of[-135.6,-161.4,-174.5])box(.45,.012,.45,iron,-184.3,Y+.004,z,{noShadow:true})});
 // ---- fallen leaves under the three trees
 {const C=[[],[],[]],lf=['#a8742a','#8a5a22','#b9952f'].map((c,i)=>plain(c,.9,0,'leaf'+i)),g=new THREE.CircleGeometry(.055,5).rotateX(-Math.PI/2);
  for(const[x,z,R,n]of[[-166,-130.6,7,170],[-159.6,-127.8,4.5,90],[-158.6,-170.6,3.2,70]])for(let i=0;i<n;i++){const a=rnd()*6.283,d=R*Math.sqrt(rnd()),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(px>EX-.2||pz>-124.2||pz<-177.8||px<BX)continue;C[i%3].push([px,terrain(px,pz)+(px>edge(pz)?.075:.02),pz,rnd()*6,1,1,.6+rnd()*.5])}
  far(FAR,()=>C.forEach((L,i)=>{const o=inst(g,lf[i],L);o.castShadow=false}))}
}
