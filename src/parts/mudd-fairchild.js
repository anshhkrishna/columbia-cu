// Sherman Fairchild Center for the Life Sciences (Mitchell/Giurgola, 1977), from the photographs, plan and section in Progressive
// Architecture, March 1978: panels of red quarry tile in white metal frames, hung a metre in front of the real walls and windows,
// over a concrete podium. The south front is wider than the laboratories behind it and ends in a glass stair.
import {THREE,add,box,cyl,bar,solid,range,rail,far,iron,dark,globe,alu,concrete,addSolid,lines,fwall,step} from '../kit.js';
import {L,P,S,F,sig,pw,pwp,win,block,many,hand,conc,white,tin,grey,roofM,paleRoof,dimG,litG,tileM,fan} from './mudd-kit.js';
const ROW=[11.35,15.1,18.9,22.65,26.4,30.2,34],T=35.4,TT=42.35,ZS=-215.65,XE=86.9,XW=57.55,ZN=-264.9,ZM=-224.4,MOD=3.66;
const back=[.85,grey];
// white joint strips on the tile: a horizontal or a vertical
const hj=(f,a,b,y)=>many(white,700,...f.p((a+b)/2,y,.02),f.ry,b-a,.08,.07),vj=(f,u,a,b)=>many(white,700,...f.p(u,(a+b)/2,.02),f.ry,.08,b-a,.07);
const deep=(f,H,u0,w,y,h,o)=>{H.push([u0,y,w,h]);win(f,u0+w/2,y,w,h,{d:.95,rev:white,fr:white,mull:1,head:back,bl:false,lit:.55,...o})};
// laboratory side: eleven modules, each a strip of tile and a deep window
function labs(f){const w=ZM-ZN,a=-w/2,n=11,m=w/n,H=[];for(let i=0;i<n;i++){const u=a+i*m;for(const y of ROW)deep(f,H,u+m*.34,m*.64,y+.05,2.55);H.push([u+m*.34,8.55,m*.64,.95]);win(f,u+m*.66,8.55,m*.64,.95,{d:.12,fr:white,mull:1,bl:false});vj(f,u,7.3,TT);vj(f,u+m*.32,7.3,TT)}
 vj(f,-a,7.3,TT);pw(f,a,-a,7.3,TT,H,tileM);for(const y of[7.34,...ROW,37.8,TT-.04])hj(f,a,-a,y);
 // podium wall and clerestory, a metre back
 f.b(w,2.2,.2,conc,0,L,-1);f.b(w,.85,.12,dimG,0,6.5,-1);for(let i=0;i<=n;i++)f.b(.1,.85,.2,white,a+i*m,6.5,-1);f.b(w,.1,1.1,white,0,7.25,-.5)}
export function fairchild(){
 labs(F(XW,(ZN+ZM)/2,-P/2));labs(F(XE,(ZN+ZM)/2,P/2));
 // north ends of the screens, the link to Mudd's lifts, and the white metal wall over the south wing
 for(const[a,b]of[[XW,64.5],[79.9,XE]]){const f=F((a+b)/2,ZN,P),w=b-a;pw(f,-w/2,w/2,7.3,TT,[],tileM);for(const y of[7.34,...ROW,37.8,TT-.04])hj(f,-w/2,w/2,y);vj(f,0,7.3,TT);f.b(w,3.1,.2,conc,0,L,-.3)}
 block(64.5,79.9,-271.25,ZN,L,37.2,conc);for(const y of ROW)for(const s of S)F(s<0?64.5:79.9,-268,s*P/2).b(3.4,2,.08,dimG,0,y,.02);
 block(XW+.05,XE-.05,ZM-.25,ZM,T-.4,TT-T+.4,white);far(700,()=>{for(const x of range(XW+1.8,XE-1.8,15))box(.05,TT-T,.06,tin,x,T,ZM+.03)});
 south();podium();roof();
 solid(XW+1,XE-.1,ZN,ZM,-10,TT);solid(XW,XE,ZN,ZM,7.3,TT);solid(64.5,79.9,-271.3,ZN,-10,TT);solid(61,XE,ZM,ZS-1,-10,T);solid(61,XE,ZM,ZS,7.3,T);solid(50.7,61,ZM,ZS,10.3,T)}
function south(){const x=0,f=F(0,ZS,0),H=[],K=[];
 // right-hand panel: solid tile, three columns of deep windows, solid tile again; its lower corners are cut on the slant
 for(let i=0;i<3;i++){const u=66.4+i*MOD;for(const y of ROW.slice(0,6))deep(f,H,u+1.15,2.43,y+.05,y>30?2.95:2.55);H.push([u+1.15,8.55,2.43,.95]);win(f,u+2.365,8.55,2.43,.95,{d:.12,fr:white,mull:1,bl:false})}
 H.push([61.15,15.15,5.15,2.55]);win(f,63.725,15.15,5.15,2.55,{d:.9,fr:white,mull:3,bl:false,lit:1});
 pwp(f,[[61,10.3],[62.4,10.3],[66,7.3],[79.8,7.3],[81.3,6],[82.8,6],[82.8,T],[61,T]],H,tileM);
 for(const u of[61.04,62.8,64.6,66.4,66.4+MOD,66.4+MOD*2,66.4+MOD*3,79.2,81,82.76]){const y0=u<62.5?10.3:u<66?10.3-(u-62.4)*.833:u>81?6:7.3;if(u>62&&u<65){vj(f,u,y0,15.15);vj(f,u,17.7,T)}else vj(f,u,y0,T)}
 for(const y of ROW.slice(0,6))hj(f,61,82.8,y);hj(f,61,82.8,T-.04);hj(f,66,79.8,7.34);hj(f,61,62.4,10.34);bar([62.4,10.32,ZS+.03],[66,7.32,ZS+.03],.05,white,4);bar([79.8,7.32,ZS+.03],[81.3,6.02,ZS+.03],.05,white,4);hj(f,81.3,82.8,6.04);
 // left-hand panel: pairs of flush windows, then a wide opening, then a tall one under the parapet
 for(const y of ROW.slice(0,3))for(const u of[51.9,55.5]){K.push([u,y+.05,2.3,2.5]);win(f,u+1.15,y+.05,2.3,2.5,{d:.18,fr:white,mull:1,rail:.3,lit:.7})}
 K.push([51.9,22.7,6.2,2.6]);win(f,55,22.7,6.2,2.6,{d:.9,fr:white,mull:3,bl:false,lit:1});K.push([51.9,26.5,6.2,6.35]);win(f,55,26.5,6.2,6.35,{d:.95,fr:white,mull:3,rail:.36,head:[1.1,dark],bl:false,lit:1});f.b(6.2,.2,.1,white,55,29.7,-.85);
 pw(f,50.7,60,10.3,T,K,tileM);for(const u of[50.74,51.6,58.4,59.96])vj(f,u,10.3,T);vj(f,54.9,10.3,22.6);for(const y of ROW.slice(0,5))hj(f,50.7,60,y);hj(f,50.7,60,10.34);hj(f,50.7,60,T-.04);hj(f,50.7,60,33.2);
 // the slot between them: glass and white spandrels
 f.b(1.1,25.1,.1,dimG,60.5,10.3,-.9);for(const y of ROW.slice(0,6)){f.b(1.1,1.1,.12,white,60.5,y+2.6,-.85)}for(const u of[59.98,61.02])F(u,ZS-.45,u<60.5?P/2:-P/2).b(.95,25.1,.06,white,0,10.3,0);
 // west end and the clipped corner behind it
 {const w=9.15,g=F(50.7,ZS-w/2,-P/2);pw(g,-w/2,w/2,10.3,T,[],tileM);for(const u of[-w/2+.04,-1.55,1.55,w/2-.04])vj(g,u,10.3,T);for(const y of[10.34,...ROW.slice(0,6),T-.04])hj(g,-w/2,w/2,y)}
 for(const[a,b]of[[[54.2,-224.8],[50.7,-224.8]],[[57.3,-221.8],[54.2,-224.8]],[[61.7,-221.8],[57.3,-221.8]]]){const g=F((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(-(a[0]-b[0])*0+(b[1]-a[1]),-(a[0]-b[0]))),w=Math.hypot(a[0]-b[0],a[1]-b[1]);pw(g,-w/2,w/2,10.3,T,[],tileM);for(const y of[10.34,...ROW.slice(0,6),T-.04])hj(g,-w/2,w/2,y);vj(g,-w/2,10.3,T)}
 block(57.6,61.7,ZM-.2,-221.8,L,3.8,conc);block(57.6,61.7,ZM-.2,-221.8,8.1,T-8.1,dimG);for(const y of ROW.slice(0,6))block(57.5,61.7,ZM-.2,-221.75,y+2.7,.9,white);
 const s=new THREE.Shape([[50.75,ZS],[XE,ZS],[XE,ZM],[57.5,ZM],[57.3,-221.8],[54.2,-224.8],[50.75,-224.8]].map(p=>new THREE.Vector2(p[0],-p[1])));add(new THREE.ShapeGeometry(s).rotateX(-P/2),paleRoof,0,T-.5,0);
 {const g=new THREE.ShapeGeometry(s).rotateX(-P/2),q=g.index.array;for(let i=0;i<q.length;i+=3){const t=q[i];q[i]=q[i+1];q[i+1]=t}g.computeVertexNormals();add(g,white,0,10.32,0)}
 for(const[a,b,c,d]of[[50.7,82.8,ZS-.3,ZS-.02],[50.72,51,-224.8,ZS],[82.7,XE,-216,ZS]])block(a,b,c,d,T-.5,.5,white);
 for(const u of[73.5,77.2,80.8])box(2.6,.7,1.7,grey,u,T-.5,-218.4);
 // concrete base with the door, clerestory and name
 f.b(21.6,2.3,.25,conc,72,L,-1);f.b(8,.65,.12,dimG,65,6.6,-.95);f.b(13,1,.25,conc,76.3,6.6,-1);f.b(21.8,.12,1.2,white,72,7.24,-.55);f.b(5.4,1.4,.14,litG,63.7,8.9,-.9);f.b(5.4,.95,.16,conc,63.7,7.95,-.88);for(const u of range(61.1,66,5))f.b(.09,1.5,.2,white,u,8.85,-.85);f.b(5.2,.7,.12,dimG,63.7,7.25,-.95);
 f.b(1.95,2.45,.14,white,67.8,L,-.84);for(const k of S)f.b(.8,2.2,.1,litG,67.8+k*.43,L+.1,-.79);far(60,()=>{for(const k of S)f.b(.03,.5,.06,alu,67.8+k*.08,L+.9,-.7)});
 sig(['THE SHERMAN FAIRCHILD CENTER'],3.1,.22,63.3,L+1.75,ZS-.855,0,118);
 far(140,()=>{for(const u of[65.3,65.95,66.55]){cyl(.24,.2,.72,dark,u,L,ZS-.45,16);cyl(.25,.25,.06,iron,u,L+.7,ZS-.45,16)}});
 glassStair();entry()}
// the long stair up to the sixth-floor lobby, and the glass lobby under the tile
function entry(){const y=8.1,n=24;for(let i=0;i<n;i++){const z=-200.2-9.2*(i+1)/n,h=L+(y-L)*(i+1)/n;block(51,53.5,z,z+9.2/n+.02,h-.17,.17,step)}
 for(const u of[51.15,53.35])bar([u,L-.22,-200.4],[u,y-.3,-209.4],.17,conc,4);block(49,53.5,ZS,-209.4,y-.35,.35,step);block(50.9,60.9,-224,ZS+.02,y-.35,.35,conc);
 for(const[u,z]of[[49.3,-210],[53.2,-210],[49.3,-215.2],[53.2,-215.2]]){box(.34,y-L-.3,.34,conc,u,L,z);solid(u-.2,u+.2,z-.2,z+.2,L-1,y)}for(const[u,z]of[[51.3,-223.6],[51.3,-218.8],[60,-223.6],[60,-216.6]]){box(.5,y-L-.3,.5,conc,u,L,z);solid(u-.25,u+.25,z-.25,z+.25,L-1,y)}
 for(const u of[51.08,53.42])hand([u,L,-200.3],[u,y,-209.4]);hand([49.1,y,-209.5],[51.05,y,-209.5]);hand([49.1,y,-209.5],[49.1,y,ZS]);hand([53.42,y,-209.4],[53.42,y,ZS]);hand([53.42,y,ZS+.05],[60.8,y,ZS+.05]);hand([49.1,y,ZS],[50.9,y,ZS]);hand([50.95,y,ZS],[50.95,y,-218.6]);
 for(const[a,b,c,d]of[[49,49.2,ZS,-209.4],[53.35,53.5,ZS,-209.4],[53.5,60.8,ZS-.02,ZS+.1],[49,51,-209.55,-209.4],[50.85,51,-218.6,ZS]])solid(a,b,c,d,7.4,9.1);solid(51,53.5,-209.4,-206,L-1,6.1);solid(50.95,51.1,-209.4,-200.4,6,7.6);solid(53.4,53.55,-209.4,-200.4,6,7.6);
 const f=F(55.9,-218.7,0);f.b(10,2.25,.1,litG,0,y,0);for(const u of range(-5,5,8))f.b(.09,2.25,.16,white,u,y,.03);f.b(10,.09,.16,white,0,y+2.05,.03);solid(50.9,60.9,-224,-218.7,7.6,10.3);const w=F(50.95,-221.4,-P/2);w.b(5.2,2.25,.1,litG,0,y,0);for(const u of range(-2.6,2.6,4))w.b(.09,2.25,.16,white,u,y,.03);
 for(const u of[-3,0,3])f.b(.4,.05,.4,globe,u,10.22,1.4);for(const z of[-222,-219])box(.4,.05,.4,globe,56,y-.4,z)}
// glass stair tower at the south-east corner
function glassStair(){const a=82.85,b=XE,c=-219.7,d=ZS,t=33.4;block(a,b,c,d,t,2,white);for(const[x,z]of[[a+.05,d-.05],[b-.05,d-.05],[b-.05,c],[a+2,d-.05]])box(.14,t+9,.14,white,x,-9,z);const fl=[-5.4,-1.6,2.2,6,...ROW.slice(0,6)];
 for(const y of fl){block(a,b,d-.12,d,y,.16,white);block(b-.12,b,c,d,y,.16,white);block(a,b,d-.1,d,y+1.1,.08,white);block(b-.1,b,c,d,y+1.1,.08,white);block(a+.1,b-.15,c,d-1.6,y+.0,.14,conc)}
 for(let i=0;i<fl.length-1;i++){const s=i%2;bar([a+.5,fl[i+(s?1:0)]+.1,d-.8],[b-.5,fl[i+(s?0:1)]+.1,d-.8],.13,grey,4);bar([a+.5,fl[i+(s?1:0)]+1,d-.3],[b-.5,fl[i+(s?0:1)]+1,d-.3],.025,white,6)}
 block(a,b-.02,d-.05,d-.03,-9,t+9,pane);block(b-.05,b-.03,c,d,-9,t+9,pane);block(a,b,c-.2,c,-9,t+11,conc);for(const y of fl)box(1,.05,.2,globe,a+2,y+3.2,c+.4);
 block(a,b-.6,ZM,c,-9,T+9,conc);for(const y of ROW.slice(0,6))F(b-.6,-222,P/2).b(2.6,1.9,.08,dimG,0,y+.4,.02)}
const pane=new THREE.MeshStandardMaterial({color:'#8fa6b0',transparent:true,opacity:.22,roughness:.08,metalness:.2,depthWrite:false});
// five storeys of older laboratories underneath, seen from the court on the east
function podium(){const f=F(XE-1,(ZN+ZM)/2+4,P/2);fwall([XE-1,-244.3],[XE-1,ZM+4.7],-9,L+.1,{L:-5.6,kind:2,color:[.33,.31,.28],fh:3.3,bay:3.66,seed:4});pw(F(72,-216.7,0),10.8,14.9,-9,L,[],conc);block(XE-1.05,XE,ZM+4.6,-244.2,L-.2,.3,conc)}
// roof: nine fans down the middle, rows of little exhaust stacks, white pipework at the south end
function roof(){const y=TT-.4;block(XW+.1,XE-.1,ZN+.1,ZM-.1,y-.2,.2,paleRoof);for(const[a,b,c,d]of[[XW+.03,XW+.3,ZN+.03,ZM],[XE-.3,XE-.03,ZN+.03,ZM],[XW+.03,XE-.03,ZN+.03,ZN+.3]])block(a,b,c,d,y,.42,white);
 block(68.6,75.8,-266,-222.8,y+1.1,2.5,grey);for(const z of range(-265.6,-223.2,11))for(const x of[68.8,75.6])box(.2,1.2,.2,iron,x,y,z);block(64.6,79.8,-271.2,ZN,41.3,.3,paleRoof);
 // black louvres crossed by pale braces on both long sides
 for(const x of[68.58,75.82])block(x-.03,x+.03,-265.8,-223,y+1.25,2.2,dark);
 far(700,()=>{const Z=range(-265.8,-223,19);for(const x of[68.3,76.1])Z.forEach((z,i)=>{box(.18,2.5,.18,white,x,y+1.1,z);if(i)for(const k of[0,1])bar([x,y+1.2+k*2.3,Z[i-1]],[x,y+3.5-k*2.3,z],.07,white,4)})});
 for(const z of[-264.2,-259.8,-254.2,-249.7,-243.9,-239.7,-233.9,-229.7,-225.3])fan(71.6,y+3.6,z,1.75,grey,white);
 for(const z of[-263.8,-262.4,-259.2,-257.6,-252.6,-251,-243.4,-239.6,-233.2,-231.8,-227.2])for(const x of[59.7,83.2,...(z<-250?[79.4]:[])])for(let k=0;k<3;k++)many(tin,400,x+k*.36,y+.55,z+k*.2,0,.16,1.1,.16);
 for(const k of[0,.62,1.24])bar([76,y+.7,-226.4+k],[82.4,y+.7,-226.4+k],.24,white,10);for(const k of[0,.6])bar([82.4-k,y+.7,-226],[82.4-k,y+.7,-222.6],.22,white,10);bar([77,y+.5,-262],[77,y+.5,-228],.2,white,10);box(2.2,1.6,1.8,grey,79.6,y,-243);cyl(.5,.5,1.8,alu,79.4,y,-246.6,14)}
