// Pupin Physics Laboratories, the plaza above Dodge and the Northwest Corner Building.
import {THREE,add,box,cyl,lathe,prism,tube,bar,solid,inst,range,M4,lines,decal,rail,far,lime,gran,smooth,step,brick,dkb,copper,iron,dark,wood,globe,alu,concrete,bluestone,stone,plain,pmat,slabs as deck,groundAt,PLANTERS} from '../kit.js';
export const drop=[[-54,-285],/^Northwest Corner/,[-51,-232]];
export default function build(){
 pupin();vestibule();northwest();
 plaza();gym();coffee();
}
const P=Math.PI,L=4.3,red=stone(0,'#683e36',{scale:.45,k:.67,bump:.46}),ash=stone(1,'#c7bca9',{k:.48,bump:.32,flood:.08}),patina=stone(3,'#5a827b',{rough:.55,k:.45,bump:.25,metal:.16}),reveal=plain('#302723'),sash=plain('#434345',.5,.4),white=plain('#c9c8ba'),blind=plain('#c1c1b9'),sill=plain('#bfb6a7',.5,.4),rib=plain('#a59c90',.5,.4);
const pane=pmat('pupinPane',{params:{color:'#243340',roughness:.16,metalness:.15},body:`
 vec2 uv=vec2(abs(Nw.x)>.6?vWP.z:vWP.x,vWP.y);
 float bay=uv.x<-200.?(uv.x+286.8)/3.5:uv.x<-66.9?(uv.x+73.75)/2.993:uv.x<-39.?(uv.x+52.95)/2.90625:(uv.x+33.375)/2.1767;
 float row=uv.y<25.71?floor((uv.y-4.39)/3.54):uv.y<29.?6.:uv.y<32.?7.:8.;
 float seed=h21(vec2(floor(bay+.53)+floor(vWP.z/10.)*7.,row+6.));
 float sky=smoothstep(.08,.73,normalize(vWP-cameraPosition).y);
 gAlb*=.7+.8*vn(uv*.43);gE=vec3(.055,.092,.15)*sky*(1.-uNight);
 gE+=mix(vec3(1.,.62,.34),vec3(.82,.89,1.),seed*.6)*uNight*(.032+.39*smoothstep(.51,.64,seed))*(.52+.48*vn(uv*.85));
 if(uv.y<7.4 && vWP.z>-277. && vWP.z<-222.)gE=mix(gE,vec3(.26,.194,.131)*(.62+.6*vn(uv*.87)),uNight*.71);`});
const block=(a,b,c,d,y,h,m)=>box(b-a,h,d-c,m,(a+b)/2,y,(c+d)/2);
const frame=(x,z,r=0)=>{const p=M4(x,z,r);return (w,h,d,m,u,y,v)=>box(w,h,d,m,...p(u,y,v),{ry:r})};
const dims=(g,m,l,d)=>far(d,()=>inst(g,m,l));
// The three masses share the same sill lines. The east return is tucked inside the part boundary.
function pupin(){
 const wings=[[-80.6,-66.9,-277.3],[-66.9,-39,-280.2],[-39,-27.75,-277]],N=-296.4;
 for(const [a,b,z] of wings){
  block(a,b,N,z,-10.4,46.7,red);solid(a,b,N,z,-10.4,36.3);
  for(const [y,h,d,m] of [[-10.4,3.45,.15,gran],[-6.95,11.22,.08,lime],[4.27,.24,.17,gran],[7.94,.24,.14,ash],[25.22,.19,.12,lime],[25.41,.3,.26,ash],[25.71,.12,.39,smooth],[32.06,.26,.16,ash],[35.43,.24,.14,ash],[35.67,.16,.28,smooth],[35.83,.26,.6,lime],[36.09,.17,.74,patina],[36.26,.36,.61,copper]])block(a-(a===-80.6?d:0),b+(b===-27.75?d:0),N-d,z+d,y,h,m);
  // Hipped copper roofs with folded hips
  hip(a,b,N,z,36.5,40.25);
  const n=Math.floor((b-a)/.31);
  dims(new THREE.BoxGeometry(.13,.19,.28),ash,range(a+.15,b-.15,n).map(x=>[x,35.72,z+.34]),210);
  for(const x of [a+1,b-1]){box(.79,.49,.24,copper,x,36.27,z+.64);add(new THREE.TorusGeometry(.174,.06,6,14),patina,x,36.5,z+.77)}
  for(const x of b-a>20?[a+2.3,b-2.3]:[(a+b)/2]){
   box(2.48,1.68,2.5,patina,x,36.5,z-2.41);box(2.7,.15,2.71,copper,x,38.18,z-2.41);
   for(const s of [-1,1])box(.83,1,.08,pane,x+s*.53,36.98,z-1.21);
  }
  for(const s of [-1,1])if(a===-66.9){const x=s<0?a:b;
   block(x-.13,x+.13,z,-277.34,L,31.2,ash);
   block(x-.19,x+.19,z,-277.31,35.61,.62,lime);
  }
 }
 const bars=[],trims=[],blinds=[],units=[],grilles=[],louvers=[],courses=[];
 function face(cx,cz,r,w,n,span,back=false,center=false){
  const b=frame(cx,cz,r),p=M4(cx,cz,r),bay=span/(n-1),arr=(l,u,y,v,W,H,D)=>l.push([...p(u,y+H/2,v),r,W,H,D]);
  for(const s of [-1,1]){const x=s*(w/2-.56);
   b(1.12,31,.11,ash,x,L,.056);b(1.03,2.65,.09,lime,x,32.56,.14);b(.81,2.35,.05,ash,x,32.7,.2);
   for(let i=0;i<45;i++)arr(courses,x,4.6+i*.61,.12,1.11,.023,.02);
  }
  const win=(x,y,h,k,ac,shade,w=1.55)=>{
   b(w+.14,h+.1,.07,reveal,x,y-.05,.048);b(w,h,.06,pane,x,y,.088);
   arr(trims,x,y-.14,.155,w+.24,.14,.32);
   if(k)arr(trims,x,y+h+.045,.1,w+.28,.23,.2);
   for(const s of [-1,1])arr(bars,x+s*(w/2-.03),y,.13,.064,h,.063);
   for(const f of [0,.48,.97])arr(bars,x,y+h*f,.135,w,.075,.06);
   if(shade>.4){const t=.31+(shade-.4)*1.1;arr(blinds,x,y+h*(1-t),.14,w-.12,h*t,.018)}
   if(ac){arr(units,x,y+h-.7,.34,.79,.51,.58);arr(grilles,x,y+h-.635,.64,.65,.38,.042);
    for(let i=0;i<5;i++)arr(louvers,x,y+h-.59+i*.065,.67,.62,.018,.034)}
  };
  for(let j=0;j<n;j++){
   const x=j*bay-span/2;
   for(let i=back?-3:0;i<=5;i++){
    if(center&&!back&&!i&&j>=3&&j<=7)continue;
    const q=Math.abs(Math.sin(cx+j*42.17+i*10.21)*831.7)%1;
    win(x,5.01+i*3.54,2.35,i<5,i>0&&i<5&&q>.22,(q*2.73+j*.25)%1);
   }
   // Paired upper windows under a brick arch with a limestone keystone
   win(x,25.98,1.94,0,j%3!==1,.2,1.72);win(x,29.22,1.52,0,false,.6,1.72);
   b(1.78,1.19,.13,ash,x,27.98,.07);b(1.53,.78,.07,lime,x,28.18,.17);b(1.39,.63,.07,ash,x,28.25,.22);
   const arc=(R,t)=>[Math.cos(t)*R,Math.sin(t)*R],Q=range(0,P,21);
   prism(Q.map(t=>arc(.89,t)),.08,pane,...p(x,30.74,.057),{ry:r});
   prism([...Q.map(t=>arc(1.1,t)),...Q.slice().reverse().map(t=>arc(.89,t))],.16,brick,...p(x,30.74,.11),{ry:r});
   prism([[-.106,0],[.106,0],[.17,.44],[-.17,.44]],.23,ash,...p(x,31.55,.13),{ry:r});
   for(const s of [-1,1]){b(.21,4.93,.18,brick,x+s*.995,25.81,.09);b(.33,.15,.24,ash,x+s*.995,30.62,.13)}
   win(x,32.4,2.57,0,j%3===0,.16);
  }
 }
 for(const [a,b,z] of wings){
  const n=a===-66.9?9:4,span=b-a-(n===9?4.65:4.72);
  face((a+b)/2,z,0,b-a,n,span,false,n===9);face((a+b)/2,N,P,b-a,n,span,true);
 }
 face(-80.6,-286.85,-P/2,19.1,5,14,true);face(-27.75,-286.7,P/2,19.4,5,14,true);
 const unit=new THREE.BoxGeometry(1,1,1);
 for(const [m,l,d] of [[sash,bars,175],[sill,trims,290],[blind,blinds,235],[white,units,260],[iron,grilles,180],[mull,louvers,80],[sash,courses,130]])dims(unit,m,l,d);
 // The setback observatory floor
 block(-61,-45.5,N,-280.5,36,5.68,red);
 for(const [y,h,d,m] of [[40.51,.18,.2,lime],[40.69,.26,.42,copper],[41.68,.09,.09,patina]])block(-61-d,-45.5+d,N-d,-280.5+d,y,h,m);
 for(const x of range(-59,-47.5,5)){box(1.31,2.16,.1,pane,x,37.49,-280.43);box(1.55,.13,.29,lime,x,37.36,-280.4);box(1.32,.08,.11,sash,x,38.56,-280.35)}
 for(const x of range(-59,-47.5,5))box(1.3,2,.1,pane,x,37.5,N-.08);
 block(-60.9,-57.6,-287.9,-281.1,41.74,2.04,red);block(-61.1,-57.4,-288,-281,43.78,.2,copper);
 for(const x of [-48.1,-46.6])for(const z of [-294.4,-291.5]){
  box(1.45,1.45,2.68,concrete,x,41.77,z);
  for(const s of [-1,1])cyl(.48,.48,.09,iron,x,43.22,z+s*.63,14)
 }
 box(1.7,.98,.09,white,-59.26,42.43,-281);box(1.44,.79,.1,pane,-59.26,42.5,-280.92);
 dome(-53.3,-285.05,3.82,45.07,patina);dome(-47.2,-282.95,1.51,42.9,white);
}
function hip(a,b,c,d,y,Y){
 const k=Math.min(b-a,d-c)*.46,A=[a,y,c],B=[b,y,c],C=[b,y,d],D=[a,y,d],E=[a+k,Y,c+k],F=[b-k,Y,c+k],G=[b-k,Y,d-k],H=[a+k,Y,d-k];
 const g=new THREE.BufferGeometry(),v=[];
 for(const [p,q,r,s] of [[B,A,E,F],[C,B,F,G],[D,C,G,H],[A,D,H,E],[F,E,H,G]])v.push(...p,...q,...r,...p,...r,...s);
 g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();add(g,copper,0,0,0);
 far(310,()=>{for(const [p,q,r,s] of [[A,B,E,F],[B,C,F,G],[C,D,G,H],[D,A,H,E]]){
  const n=Math.ceil(Math.hypot(q[0]-p[0],q[2]-p[2])/.63);
  for(let i=1;i<n;i++){const u=i/n,f=(a,b)=>a.map((v,j)=>v+(b[j]-v)*u);bar(f(p,q),f(r,s),.027,patina,4)}
 }});
 for(const [p,q] of [[A,E],[B,F],[C,G],[D,H]])bar(p,q,.085,patina);
}
function dome(x,z,r,y,m){
 cyl(r*.95,r*.95,y-41.67,red,x,41.67,z,48);
 cyl(r*1.04,r*1.04,r*.17,m,x,y-.17*r,z,48);
 lathe(range(0,P/2,21).map(t=>[r*Math.cos(t),r*Math.sin(t)]),m,x,y,z,64);
 far(310,()=>{for(let i=0;i<28;i++){const a=i*P/14;
  add(new THREE.TorusGeometry(r*1.009,.008*r,5,25,P/2),sash,x,y,z,{ry:a})}
  const g=new THREE.CylinderGeometry(r*1.075,r*1.075,r*.43,34,1,true,0,P).rotateZ(P/2);
  add(g,m,x,y,z,{ry:-.54});
  for(const a of [-1,1]){
   const v=M4(x,z,-.54);
   add(new THREE.TorusGeometry(r*1.065,r*.021,6,36,P).rotateY(P/2),patina,...v(a*r*.21,y,0),{ry:-.54});
  }
 });
}

// Bronze-framed glazed entrance with a clear central passage and glazed return to the east.
const brass=plain('#ab9064',.38,.52),mull=plain('#c6cacf',.5,.4),tin=plain('#696466',.53,.28);
function doors(x,z,r,y,w=2.2,m=mull,open=false){
 const b=frame(x,z,r);
 for(const s of [-1,1]){
  const u=w*s/4;
  b(.1,2.69,.17,m,s*w/2,y,0);
  if(open)continue;
  b(w/2-.12,2.55,.08,pane,u,y+.08,0);
  for(const h of [0,.96,2.55])b(w/2,h?.1:.24,.14,m,u,y+h,.024);
  b(.056,2.6,.135,m,s*.03,y,.036);
  far(75,()=>{b(.037,.72,.04,alu,s*.18,y+.82,.19);for(const h of [.86,1.48])b(.037,.037,.12,alu,s*.18,y+h,.14)})
 }
 b(w+.14,.14,.18,m,0,y+2.64,0);
}
function vestibule(){
 const z=-273.52,c=-53.1;
 for(const v of [-278.9,-276.9,-274.9])box(1.42,.06,.1,globe,c,7.217,v);
 solid(-55.11,-54.76,-275.3,-274.75,L,7.28);
 box(.32,2.97,.5,ash,-54.94,L,-275);
 for(const [x0,x1,d] of [[-57.5,-48.6,z],[-48.6,-42.1,-275.52]]){
  block(x0,x1,-280.22,d,7.27,.71,tin);block(x0,x1,-280.24,d,7.98,.1,alu);
  block(x0,x1,-280.17,d,8.08,.09,concrete);
  for(const x of range(x0+.8,x1-.8,4))box(.08,.055,2.18,globe,x,7.218,d-1.45);
 }
 block(-57.47,-42.17,-280.17,-280,L,3,ash);
 doors(c,-279.82,0,L,2.15,brass);
 for(const x of [-56.3,-49.9,-46.67,-43.74]){
  box(2.13,2.42,.07,pane,x,L+.34,-279.87);
  box(2.14,.09,.12,tin,x,L+1.43,-279.83);
  box(2.14,.12,.31,step,x,L+.22,-279.73);
 }
 for(const x of [-57.2,-51.1,-48.65,-42.32])box(.17,2.95,1.56,tin,x,L,-278.96);
 for(const x of [-55.09,-51.1,-48.61,-42.18])box(.078,.7,.12,sash,x,7.28,(x<-48.62?z:-275.52)+.019);
 for(const [a,b,d,n] of [[-57.44,-55.13,z,1],[-51.07,-48.64,z,1],[-48.61,-42.15,-275.52,4]]){
  box(b-a,2.94,.07,clear,(a+b)/2,L,d);solid(a,b,-280,d,L-1,7.98);
  for(const x of range(a,b,n+1))box(.088,3,.14,tin,x,L,d+.05);
  for(const h of [0,.99,2.9])box(b-a,.092,.14,tin,(a+b)/2,L+h,d+.05);
 }
 for(const [x,d] of [[-57.46,z],[-48.62,z],[-42.14,-275.52]]){
  block(x-.05,x+.05,-280.2,d,L,2.98,clear);
  for(const v of range(-280.1,d,4))box(.17,3,.1,tin,x,L,v);
 }
 for(const s of [-1,1]){
  doors(c+s*1.48,z-.24,0,L,1.04,brass);solid(c+s*1.48-.52,c+s*1.48+.52,z-.32,z-.2,L,7.27);
  box(.16,3,6.13,ash,c+s*2.06,L,-276.95);
 }
 doors(c,z-.24,0,L,1.9,brass,true);
 box(4.04,.39,.36,brass,c,6.89,z-.18);box(4,.32,.06,reveal,c,6.91,z+.025);
 lines(['PUPIN PHYSICS LABORATORIES'],3.77,.26,c,7.07,z+.081,0,104,{color:'#decdb2',shade:'#0007'});
 block(-55.05,-51.15,-280,z,4.301,.038,step);
 block(-54.16,-51.99,-275.85,z-.1,4.34,.019,sash);
 far(80,()=>{
  for(const u of range(-54.1,-52.05,33))box(.025,.013,2.16,tin,u,4.359,-274.74);
  for(const s of [-1,1]){
   box(.15,.29,.07,sash,c+2.065*s,5.27,z+.081);
   box(.093,.092,.024,alu,c+2.065*s,5.43,z+.127);
  }
 });
 // Registered National Historic Landmark tablet, transcribed from the lobby photograph
 const px=-54.73;
 box(.66,.59,.067,brass,px,5.54,-279.93);box(.61,.54,.055,dkb,px,5.565,-279.88);
 decal((g,W,H)=>{g.textAlign='center';g.fillStyle='#c6ae82';let y=55;
  for(const [t,k] of [['PUPIN PHYSICS LABORATORIES',42],['COLUMBIA UNIVERSITY',42],['HAS BEEN DESIGNATED A',28],['REGISTERED NATIONAL',43],['HISTORIC LANDMARK',43],['UNDER THE PROVISIONS OF THE',27],['HISTORIC SITES ACT OF AUGUST 21, 1935',27],['THIS SITE POSSESSES EXCEPTIONAL VALUE',27],['IN COMMEMORATING OR ILLUSTRATING',27],['THE HISTORY OF THE UNITED STATES',27],['U.S. DEPARTMENT OF THE INTERIOR',32],['NATIONAL PARK SERVICE',27],['1966',44]]){
   g.font='bold '+k+'px Georgia,serif';g.fillText(t,W/2,y,W-60);y+=k*1.48}
 },780,680,.59,.52,px,5.84,-279.829);
 far(75,()=>{for(const dx of [-.27,.27])for(const h of [5.6,6.07])box(.018,.018,.018,brass,px+dx,h,-279.835)});
}

// Moneo's 9 by 3 bay frame. Each lab module has a recessed four-light strip,
// unless a diagonal web crosses it. The eastern reading rooms project past the frame.
const screen=pmat('nwcFins',{params:{color:'#b4bfca',metalness:.36,roughness:.42},body:`
 float v=(vWP.y-9.4)/.182,fw=fwidth(v);float a=fract(v);
 float l=mix(.53,.36+.42*smoothstep(.14,.94,a),1.-smoothstep(.32,1.,fw));
 gAlb*=l;gN=normalize(Nw+vec3(0.,.24*(a-.5)*(1.-smoothstep(.3,.7,fw)),0.));
 gE=vec3(.012,.017,.025)*uNight;`});
const curtain=pmat('nwcGlass',{params:{color:'#416173',roughness:.1,metalness:.28},body:`
 vec2 uv=vec2(abs(Nw.x)>.6?-vWP.z:vWP.x,vWP.y);
 vec2 q=(uv-vec2(238.55,9.4))/vec2(1.6,4.9),a=fract(q);float j=h21(floor(q)),k=h21(floor(q*vec2(.25,1.)));
 float top=smoothstep(.16,.75,normalize(vWP-cameraPosition).y);
 float fogged=step(.69,j)*step(.43,a.y);
 vec3 base=mix(vec3(.028,.065,.102),vec3(.085,.19,.255),top);
 gAlb=mix(base,vec3(.28,.42,.45),fogged)*(.68+.45*j+.3*vn(uv*.18));
 float light=step(.45,k)*.34+.035+.14*j;
 // Reflected sky over the inner floor edge, half blinds and desk silhouettes
 float edge=step(a.y,.065),desk=step(a.y,.19)*step(.07,a.y)*step(.28,a.x)*step(a.x,.74)*step(.3,j);
 float interior=max(edge,desk);gAlb=mix(gAlb,vec3(.125,.178,.2),interior*.76);
 light*=1.-interior*.73;
 gE=vec3(.05,.115,.2)*(.44+top)*(1.-uNight)+uNight*mix(vec3(1.,.72,.46),vec3(.56,.78,1.),j)*light*(.44+.6*a.y);
 gE+=vec3(.85,.79,.6)*step(.86,a.y)*step(a.y,.89)*step(.16,a.x)*step(a.x,.83)*(.09+uNight*.44)*step(.41,k);`});
const silver=plain('#b8c0c6',.5,.4),shadow=plain('#505d69',.55,.23),pearl=stone(5,'#a49b99',{k:.35,bump:.16});
const W=-108.35,E=-88.55,N=-296.15,S=-238.55,B=9.4,H=4.9;
function northwest(){
 block(W,E,N,S,B,53.9,shadow);
 // Curtain wall or bands of louvres. Rows read upwards in the local elevation.
 const diag=[[],[]],fins=[],strips=[],ribs=[];
 const side=(x,z,r,n,rows)=>{
  const p=M4(x,z,r),b=frame(x,z,r),w=n===3?6.6:6.4;
  for(let j=0;j<11;j++)for(let i=0;i<n;i++){
   const u=(i+.5)*w,y=B+j*H,t=rows[j][i];
   if(t==='G'){
    const project=r===P/2&&i<5?.86:.12;
    b(w,H,project,curtain,u,y,project/2);
    for(let k=0;k<=(i===n-1||rows[j][i+1]!=='G'?4:3);k++)ribs.push([...p(u-w/2+k*w/4,y+H/2,project+.05),r,.087,H,.136]);
    for(const f of (j>=9&&!(r===P/2&&i<5)?[0,1/6,2/6,3/6,4/6,5/6]:[0,.065,.52]))ribs.push([...p(u,y+H*f,project+.06),r,w,.076,.137]);
    if(j===10||rows[j+1][i]!=='G')b(w,.18,project+.12,silver,u,y+H-.18,project/2);
    continue;
   }
   b(w,H,.16,mull,u,y,.08);
   if(t==='-'){
    b(w-.34,1.22,.11,pane,u,y+1.4,.23);
    for(const k of [-1,0,1])strips.push([...p(u+k*(w-.34)/4,y+2.01,.32),r,.064,1.17,.092]);
    for(const [a,h] of [[.17,1.32],[2.56,2.18]]){
     b(w-.36,h,.3,screen,u,y+a,.325);
     for(const v of range(.025,h-.025,Math.round(h/.182)))fins.push([...p(u,y+a+v,.495),r,w-.36,.022,.115]);
    }
   }else{
    const s=t==='/'?1:-1;
    b(w-.34,H-.32,.105,j===0&&r===P/2?curtain:s===1?shadow:tin,u,y+.16,.217);
    const angle=Math.atan2(H-.36,w-.38)*s;
    box(Math.hypot(H-.36,w-.38),.28,.21,silver,...p(u,y+H/2,.36),{ry:r,rz:angle});
    diag[s===1?0:1].push([...p(u,y+H/2,.43),r,(w-.38)/6.02,1,1]);
   }
  }
 };
 side(W,N,-P/2,9,['//d/ddd//','///dd--//','/-dd--d//','/-d--d-d/','--d-d---/','---d---d/','-/--d---/','---d----/','d--d----/','GG/d----/','GG-d-----']);
 side(E,N,P,3,['dd/','-d/','--/','d--','d--','-d-','/d-','-/-','-d-','GGG','GGG']);
 side(E,S,P/2,9,['ddd///dd/','GGGGG/d--','GGGGG/d--','GGGGG/d--','GGGGG----','GGGGG----','GGGGG-d--','GGGGG----','GGGGG--d-','GGGGG--GG','-----/dGG']);
 side(W,S,0,3,['d//','d/-','---','--d','d--','---','-/-','---','--d','---','---']);
 // Profile of the extrusions clipped against a rectangular panel, with a gap over the brace.
 for(const s of [1,-1]){
  const geo=new THREE.BufferGeometry(),pos=[],ix=[];
  for(let i=-20;i<=20;i++)if(i){
   const v=i/21,lo=Math.max(0,-v),hi=Math.min(1,1-v),k=pos.length/3;
   for(const [u,t] of [[lo,0],[hi,0],[hi,.03],[lo,.03]])for(const d of [-.16,.124])pos.push((u-.5)*6.02,(u+v-.5)*4.54*s+t*s,d);
   for(const [a,b,c,d] of [[1,3,5,7],[0,2,3,1],[7,5,4,6]])for(const q of s>0?[a,b,c,a,c,d]:[a,d,c,a,c,b])ix.push(k+q)
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals();
  dims(geo,silver,diag[s===1?0:1],390);
 }
 const g=new THREE.BoxGeometry(1,1,1);
 dims(g,silver,fins,120);dims(g,mull,strips.concat(ribs),380);
 // Skybridges to both adjoining departments
 for(const [a,b,c,d,y,h] of [[-99,-92.8,S,-230.74,15,4.45],[-99,-92.8,S,-230.74,28,4.05],[E,-80.6,-294.25,-287,6,26.8]]){
  block(a,b,c,d,y,h,curtain);
  for(const t of [y,y+h-.46])block(a-.06,b+.06,c-.06,d+.06,t,.46,silver);
  for(const x of range(a,b,6))for(const z of [c-.08,d+.08])box(.09,h,.15,mull,x,y,z);
  for(const z of range(c,d,6))for(const x of [a-.08,b+.08])box(.15,h,.09,mull,x,y,z);
  if(h>6)for(let k=1;k<14;k++)block(a-.08,b+.08,c-.11,d+.11,y+k*h/14,.09,silver);
 }
 block(W-.18,E+.18,N-.17,S+.15,63.3,.28,silver);
 block(-104,-92,-283.6,-275.8,63.58,3.34,concrete);
 lobby();plant();
}

// Open the local corner of the continuous campus deck for the two routes up from 120th.
// Keep the north edge and every surface beyond the cut at the original height.
const slab=(x0,x1,z0,z1,y0,y1=y0,steps=0)=>({x0,x1,z0,z1,y0,y1,steps,ax:'z'});
const campus=deck.find(s=>s.x0===-108&&s.x1===128&&s.z0===-296&&s.z1===-235.5);
const flights=[[-296,-290.7,-8.2,-4.65,21],[-290.7,-289.2,-4.65,-4.65,0],[-289.2,-282.9,-4.65,-.32,25],[-282.9,-281.4,-.32,-.32,0],[-281.4,-274.45,-.32,4.3,27]];
const inside=[[-296,-292,-7.92,-7.92,0],[-292,-286.5,-7.92,-4.52,20],[-286.5,-280,-4.52,-4.52,0],[-280,-272.6,-4.52,-.1,26],[-272.6,-270.8,-.1,-.1,0],[-270.8,-263,-.1,4.3,26]];
export const slabs=PLANTERS.map(([a,c,b,d])=>slab(a+.53,b-.53,c+.53,d-.53,4.655));
if(campus){
 const end=campus.z1;
 campus.x0=-80.6;
 slabs.push(slab(-108,E,-263,end,L),slab(E,-80.6,-274.45,end,L));
 for(const f of flights)slabs.push(slab(E,-80.6,...f));
 for(const f of inside)slabs.push(slab(-108,E,...f));
}
const clear=pmat('nwcClear',{params:{color:'#618794',transparent:true,opacity:.29,depthWrite:false,roughness:.14,metalness:.36},body:'gE=vec3(.02,.055,.08)*(1.-uNight);'});
const mint=stone(5,'#b1bcb3',{bump:.16,k:.33,flood:.17}),soffit=stone(3,'#d3cfc1',{bump:.08,k:.21,flood:.38});
function hand(x,a,b,y,Y,m=mull){
 const n=Math.ceil((b-a)/1.64);
 for(let i=0;i<=n;i++)cyl(.032,.032,1.13,m,x,y+(Y-y)*i/n-.12,a+(b-a)*i/n,8);
 for(const h of [.5,1])bar([x,y+h,a],[x,Y+h,b],.036,m,8);
}
function lobby(){
 const face=(x,z,r,w,y,h,n,rows,mat=clear)=>{
  const b=frame(x,z,r);
  b(w,h,.052,mat,w/2,y,0);
  for(let i=0;i<=n;i++)b(.08,h,.16,mull,i*w/n,y,.024);
  for(const t of rows)b(w,.083,.15,mull,w/2,y+t,.043);
 };
 // Corner glass box floating over the recessed entry. Clear panes let the stairs show.
 block(W,E,N,-292,-5.04,.52,soffit);
 block(W,W+.37,-292,-289.65,-8.48,3.98,pearl);
 block(-108,-106,-294,-292,-8.51,3.63,pearl);solid(-108,-106,-294,-292,-8.6,-5);
 block(W+.31,E,-296,-292,-4.52,.37,mint);
 block(-97.64,E,-263,-254.86,L,.03,mint);
 block(W,E,N,S,9.14,.26,soffit);
 block(W,E,N-.04,-295.8,-5.03,.86,silver);
 block(W-.06,W+.33,N,-289.65,-5.03,.86,silver);
 face(E,N,P,19.8,-4.18,13.32,9,[.03,5.1,6.53,7.96,9.39,10.82,12.25]);
 // Keep the corner counter visible from the sidewalk
 block(W+.22,E-.26,N+.27,-294.55,-4.17,.86,wood);
 block(W+.2,E-.22,N+.24,-294.52,-3.31,.09,white);
 for(const x of range(-106.7,-90.3,11)){
  box(.39,.07,.46,wood,x,-3.63,-294.11);
  cyl(.047,.047,.55,sash,x,-4.15,-294.11,8);
  cyl(.2,.21,.08,sash,x,-4.17,-294.11,10);
 }
 rail(-107.55,-292.1,-88.94,-292.1,-4.15,{open:true,m:mull});
 for(const x of range(-106.2,-90.7,8)){
  cyl(.018,.018,8.73,sash,x,.4,-294.94,6);cyl(.15,.27,.23,globe,x,.17,-294.94,10)
 }
 face(W,N,-P/2,6.5,-4.16,13.3,3,[.03,5.1,6.53,7.96,9.39,10.82,12.25]);
 // A setback of just over two metres leaves the sidewalk open on both sides
 block(-106,-105.78,-294,-291.95,-8.42,3.45,pearl);solid(-106,-105.78,-294,-291.95,-9,-4.9);
 for(const [a,b] of [[-105.92,-104],[-99.4,E]]){
  face(b,-294,P,b-a,-7.94,2.93,Math.ceil((b-a)/1.52),[0,2.65],pane);solid(a,b,-294.1,-293.9,-8.6,-5.04);
 }
 doors(-102.9,-294,P,-7.92,2.18,mull,true);doors(-100.6,-294,P,-7.92,2.24);
 solid(-101.68,-99.4,-294.1,-293.9,-8.6,-5.04);
 for(const x of range(-107.4,-89.4,11))for(const z of [-295.73,-294.66])cyl(.088,.088,.046,globe,x,-5.08,z,10);
 // Broadway's granite base and the long glazed reading room
 for(const [a,b] of [[-289.65,-276.95],[-244.95,S]]){block(W,W+.62,a,b,-9,B+9,pearl);solid(W,W+.62,a,b,-10,B)}
 far(130,()=>{
  for(const [a,b] of [[-289.65,-276.95],[-244.95,S]]){
   for(let i=0;i<26;i++){
    const q=i*.84,at=Math.min(q,b-a),bt=Math.max(0,q-13.5*.68);
    if(at<=bt)continue;
    bar([W-.018,9.34-(q-at)/.68,a+at],[W-.018,9.34-(q-bt)/.68,a+bt],.017,bluestone,5);
   }
  }
 });
 block(W,W+.6,-276.95,-244.95,-9,9.46,pearl);solid(W,W+.6,-276.95,-244.95,-10,B);
 face(W,-276.95,-P/2,32,.46,8.68,20,[0,1.15,2.43,3.68,4.93,6.18,7.43],curtain);
 for(const z of [-281.7,-241.78])box(.14,1.9,1.56,globe,W-.05,5.77,z);
 block(W,E,S-.34,S,-8,17.25,pearl);solid(W,E,S-.34,S,-9,B);
 block(E-.28,E+.048,N,-277,-9,18.24,mint);solid(E-.28,E,N,-277,-10,9);
 block(E-.34,E,-244.95,S,-7,16.23,pearl);solid(E-.34,E,-244.95,S,-9,B);
 // East lobby doors and vision panels
 for(const [a,b] of [[-244.95,-258.8],[-263.4,-277]]){
  face(E,a,P/2,a-b,L,4.84,8,[.05,1,2.73],clear);solid(E-.08,E+.08,b,a,-8,9);
 }
 doors(E,-259.94,P/2,L,2.26);doors(E,-262.25,P/2,L,2.28,mull,true);
 solid(E-.1,E+.1,-261.1,-258.8,4,8);
 face(E,-258.8,P/2,4.6,7.06,2.09,3,[.06]);
 block(E-.23,E-.09,-277,-263,-6,10.27,mint);
 solid(E-.23,E,-277,-263,-6,4.27);
 // Atrium and gym span
 block(-107.81,-97.66,-278.75,-239.05,-7,16.1,mint);
 solid(-107.81,-97.66,-278.75,-239.05,-9,B);
 block(-97.66,-89,-251,-239.04,4.3,4.82,soffit);solid(-97.66,-89,-251,-239.04,4,B);
 for(let i=1;i<5;i++){
  const a=-244.95-i*6.4,b=a-6.4;
  box(7.96,.38,.37,mull,-97.48,6.56,(a+b)/2,{ry:P/2,rz:(i%2?1:-1)*.634});
  box(.28,4.84,.25,mull,-97.45,4.3,b);
 }
 // Service leaf in the south pier and the sliding door bank to its north
 block(E-.03,E+.07,-241.24,-239.41,L,2.43,tin);
 block(E+.07,E+.11,-241.12,-239.53,L,2.32,silver);
 box(.09,.42,.03,iron,E+.14,L+.82,-240.91);
 far(125,()=>{for(const sign of [-1,1])for(let i=1;i<18;i++){
  const u=i*.77,v=Math.min(6.32,u),t=Math.max(0,u-4.79);
  if(v<=t)continue;
  const p=q=>[E+.023,L+u-q,sign<0?S-.04-q:-244.91+q];
  bar(p(v),p(t),.014,bluestone,5);
 }});
 for(const z of [-255.32,-257.33,-265.01])doors(E+.16,z,P/2,L,1.93);
 block(-97.64,E,-254.86,-251,L,.031,mint);
 // Reading ledge and stools behind the plaza glass
 block(-89.58,-88.75,-254.2,-251.1,5.14,.075,white);
 for(const z of [-253.84,-252.82,-251.8]){
  box(.5,.06,.48,wood,-89.82,4.82,z);cyl(.06,.06,.52,sash,-89.82,4.31,z,8);
  cyl(.22,.22,.05,sash,-89.82,4.32,z,10);box(.06,.84,.06,silver,-89.15,4.31,z);
 }
 solid(-90.16,-88.76,-254.18,-251.13,L,5.18);
 // Overlaid stair treads follow the same heights as groundAt's ramps
 for(const [run,x0,x1,mat] of [[flights,E,-80.6,step],[inside,-108,E,mint]]){
  for(const [a,b,y,Y,n] of run){
   const dz=(b-a)/(n||1);
   for(let i=0;i<(n||1);i++){
    const h=y+(Y-y)*(i+.5)/(n||1);
    block(x0,x1,a+dz*i+.003,a+dz*(i+1)-.003,h-.18,.21,mat);
   }
   const xs=run===flights?[E+.33,-84.65,-80.94]:a<-287?[-105.3,-100.65,-96.5]:[-97.2,-92.96,-89.3];
   if(n||run===flights||a===-272.6)for(const x of xs)hand(x,a,b,y,Y);
  }
 }
 for(const x of [-86.75,-82.6])for(const z of [-292.75,-288.7])box(.72,.07,.21,globe,x,5.94,z);
 for(const x of range(-106.1,-89.8,7))for(const z of range(-293.5,-256,11))box(1.28,.065,.18,globe,x,9.09,z);
}
function plant(){
 for(const [z,h,n] of [[-293.7,8.95,3],[-273.7,19.2,5],[-252.8,11.5,3]]){
  block(-103.8,-92.25,z,z+h,63.58,1.64,concrete);
  for(const x of [-101,-95])for(const v of range(z+1.55,z+h-1.55,n)){
   cyl(1.03,1.23,.39,silver,x,65.22,v,18);cyl(.91,.91,.06,iron,x,65.61,v,18);
   for(let i=0;i<5;i++)box(1.69,.04,.075,shadow,x,65.69,v,{ry:i*P/5});
  }
 }
 for(const z of [N+1,S-1])rail(W+1,z,E-1,z,63.58,{m:silver,open:true});
 for(const x of [W+1,E-1])rail(x,N+1,x,S-1,63.58,{m:silver,open:true});
}

// Plaza paving, raised brick beds and pale coping. The shared campus furniture
// supplies the benches, four eastern trees and the two smaller trees by Pupin.
const pave=pmat('pupinPavers',{params:{color:'#806e67'},body:`
 vec2 u=vWP.xz*vec2(5.25,2.62);u.y+=.5*mod(floor(u.x),2.);
 vec2 fw=max(fwidth(vWP.xz)*vec2(5.25,2.62),vec2(.002));
 vec2 d=abs(fract(u+.5)-.5);vec2 edge=(1.-smoothstep(vec2(.004),fw*.76+vec2(.034,.017),d))*(1.-smoothstep(vec2(.14),vec2(.66),fw));
 float joint=max(edge.x,edge.y);
 gAlb*=alb(4,vWP.xz*.56,.42)*(.89+.2*h21(floor(u)))*(.78+.32*vn(vWP.xz*.44))*(1.-.45*joint);
 gR=.87;`}),clinker=stone(0,'#583b36',{k:.88,scale:.52}),turf=stone(7,'#50602f',{scale:.5,k:.84,bump:1.1});
export const trees=[[-71,-261.6,8,1],[-70.5,-241.65,6,1],[-61.8,-241.6,6,1]];
export function paint(g,{R,Cn,Gn,Br,Gs}){
 R(Cn,-88.55,-277,-27.5,-235.5);R(Cn,-56,-235.5,-35,-225.5);
 R(Gn,-88.55,-277,-85.35,-241.8);R(Br,-58.1,-274,-48.2,-270.6);
 R(Gn,-88.55,-296,-80.6,-274.5);R(Gn,-108,-296,-88.55,-251);
 for(const [a,c,b,d] of PLANTERS)R(Gs,a+.4,c+.4,b-.4,d-.4)
}
function plaza(){
 block(-85.35,-27.5,-276.95,-235.53,L,.026,pave);
 block(-56,-35.1,-235.5,-225.5,L,.026,pave);
 block(-58.1,-48.2,-273.5,-270.6,L+.027,.026,clinker);
 for(const [a,c,b,d] of PLANTERS){
  const l=groundAt(a,c).h;
  block(a,b,c,d,l,.326,clinker);block(a+.4,b-.4,c+.4,d-.4,l+.326,.052,turf);
  solid(a,b,c,d,l-.4,l+.41);
  for(const s of [-1,1]){
   const seat=(x,z,r,len)=>{
    const n=Math.ceil(len/1.54),p=M4(x,z,r);
    for(let i=0;i<n;i++)box(len/n-.012,.108,.535,step,...p((i+.5)*len/n-len/2,l+.326,0),{ry:r});
   };
   seat((a+b)/2,s<0?c+.255:d-.255,0,b-a);
   seat(s<0?a+.255:b-.255,(c+d)/2,P/2,d-c-1.04);
  }
 }
 // Rectangular post lights cast the long thin shadows south of the two main lawns.
 for(const x of [-71.9,-61.2,-46.65,-36.35]){
  const z=-249.64,y=groundAt(x,z).h;
  box(.113,3.38,.119,tin,x,y,z);box(.19,.14,.19,sash,x,y,z);
  box(.16,.16,.66,tin,x,y+3.12,z+.27);box(.47,.24,.62,sash,x,y+3.02,z+.63);
  box(.39,.048,.53,globe,x,y+2.99,z+.63);solid(x-.08,x+.08,z-.08,z+.08,y,7.6);
 }
 far(110,()=>{for(const x of [-75.3,-57.9,-50.2,-32.45])for(const z of [-262,-252.4])bin(x,z)});
}
function bin(x,z){
 const y=groundAt(x,z).h+.026;
 cyl(.3,.255,.8,iron,x,y,z,16);cyl(.335,.32,.11,sash,x,y+.79,z,16);cyl(.21,.21,.035,dark,x,y+.902,z,16);
 for(let i=0;i<14;i++){const a=i*P/7;box(.041,.71,.037,sash,x+.284*Math.sin(a),y+.08,z+.284*Math.cos(a),{ry:a})}
 solid(x-.25,x+.25,z-.25,z+.25,y-.4,y+.9)
}
// Dodge court. Keep the existing six bays, shade the doors behind the projecting canopy.
function gym(){
 const x=-80,z=-228.5,y=.3,r=P/2;
 box(.24,3.44,11.06,shadow,x+.12,y,z);
 for(let i=0;i<=6;i++)box(.16,3.45,.106,silver,x+.34,y,z-5.4+i*1.8);
 for(const h of [0,2.72,3.34])box(.19,.1,10.92,mull,x+.34,y+h,z);
 for(let i=0;i<6;i++){
  const q=z-4.5+i*1.8;
  box(.06,3.29,1.69,pane,x+.29,y+.06,q);
  if(i===2||i===3)doors(x+.42,q,r,y,1.71,tin);
  else for(const h of [.15,1.05])box(.115,.085,1.7,silver,x+.375,y+h,q);
 }
 solid(x,x+.47,z-5.6,z+5.6,y-1,L);
 // Metal-framed vestibule under the fascia. The center is open up to the inner doors.
 for(const v of [-1,1]){
  const q=z+v*1.87;
  block(x+.41,x+2.13,q-.045,q+.045,y,3.15,clear);
  for(const h of [0,1.02,2.72,3.12])box(1.85,.078,.106,sash,x+1.29,y+h,q);
  box(.102,3.45,.12,sash,x+2.17,y,q);
  solid(x+.4,x+2.18,q-.06,q+.06,.2,3.64);
  box(.92,2.67,.08,clear,x+2.15,y,q-v*.49,{ry:r});
  for(const h of [.08,1.04,2.71])box(.127,.093,1,sash,x+2.16,y+h,q-v*.5);
 }
 doors(x+2.17,z,r,y,1.84,sash,true);
 box(.13,.58,3.73,sash,x+2.16,y+2.83,z);
 box(2.63,.22,11.66,concrete,x+1.316,y+3.45,z);
 box(.38,1.04,11.66,ash,x+2.45,y+3.65,z);
 box(.46,.09,11.78,step,x+2.45,y+4.69,z);
 lines(['MARCELLUS HARTLEY DODGE','PHYSICAL FITNESS CENTER'],6.85,.82,x+2.675,y+4.19,z,r,85,{weight:600});
 for(const q of range(z-4.6,z+4.6,6))cyl(.13,.13,.04,globe,x+1.82,3.716,q,12);
 // Fluted concrete retaining walls, parapet caps and wall lights
 const rods=[];
 for(const [a,b,c,d] of [[-80,-235.5,-56,-235.5],[-56,-232,-56,-222.1],[-56,-222.19,-80,-222.19]]){
  const len=Math.hypot(c-a,d-b),ry=Math.atan2(b-d,c-a),p=M4((a+c)/2,(b+d)/2,ry);
  box(len,4.05,.115,concrete,...p(0,.3,.05),{ry});
  for(let i=.1;i<len;i+=.132)rods.push([...p(i-len/2,2.3,.105),ry]);
 }
 dims(new THREE.BoxGeometry(.054,3.98,.062),rib,rods,105);
 for(const X of [-76,-71,-66]){box(.42,.26,.25,tin,X,3.13,-235.23);box(.35,.034,.16,globe,X,3.1,-235.22)}
 const edge=(a,b,c,d)=>{
  const ry=Math.atan2(b-d,c-a),len=Math.hypot(c-a,d-b);
  box(len,.28,.26,concrete,(a+c)/2,L,(b+d)/2,{ry});
  box(len,.07,.31,step,(a+c)/2,L+.28,(b+d)/2,{ry});rail(a,b,c,d,L+.35,{h:.81,m:sash});
 };
 edge(-80,-235.67,-56,-235.67);edge(-55.83,-232,-55.83,-222.18);
 edge(-80.16,-235.5,-80.16,-222.18);edge(-80,-222.21,-56,-222.21);
 // Sloping side rails and nosings, aligned with the existing 25-tread slab
 for(const Z of [-235.18,-232.21]){
  for(const h of [.45,1])bar([-64,y+h,Z],[-56,L+h,Z],.037,mull,8);
  for(const X of range(-64,-56,7))cyl(.035,.035,1.14,mull,X,y+(X+64)*.5-.11,Z,8);
 }
 for(let i=0;i<25;i++)box(.316,.07,3.27,step,-63.84+i*.32,.34+i*.16,-233.76);
 far(80,()=>{bin(-76.7,-234.56);bin(-76.7,-223.02)});
 // Stone elevator kiosk on the east rim
 const cx=-51.04,cz=-232.1;
 block(cx-1.74,cx+1.74,cz-2,cz+2,L,4.94,gran);solid(cx-1.74,cx+1.74,cz-2,cz+2,L-.4,9.62);
 for(let i=0;i<7;i++)for(const v of [-1,1]){
  box(3.54,.65,.12,ash,cx,L+.15+i*.67,cz+v*1.996);
  box(.14,.65,3.98,lime,cx+v*1.74,L+.15+i*.67,cz);
 }
 box(3.86,.25,4.36,step,cx,9.24,cz);box(3.47,.1,3.88,bluestone,cx,9.49,cz);
 box(1.86,2.69,.18,sash,cx,L,cz+2.1);
 for(const s of [-1,1])box(.793,2.49,.11,silver,cx+s*.41,L,cz+2.184);
 box(.15,.31,.09,dkb,cx+1.1,L+1,cz+2.1);box(.054,.054,.031,globe,cx+1.1,L+1.16,cz+2.16);
 box(.41,.14,.09,iron,cx,L+2.84,cz+2.11);
 for(const s of [-1,1])prism([[-.042,0],[.042,0],[0,.062*s]],.022,s>0?globe:tin,cx+s*.08,L+2.9,cz+2.171);
 box(1.78,.048,.36,bluestone,cx,L+.023,cz+2.19);
 for(let i=0;i<8;i++)box(1.32,.056,.1,sash,cx,L+3.45+i*.076,cz+2.09);
}
// Joe Coffee on the intermediate landing, with seating at the street windows
function coffee(){
 block(-97.5,-90,-282.4,-280.3,-4.493,1.003,wood);
 block(-97.6,-89.9,-282.55,-280.24,-3.49,.092,white);solid(-97.6,-89.9,-282.55,-280.24,-4.6,-3.39);
 far(65,()=>{
  for(const x of range(-97.23,-90.14,42))box(.044,.87,.044,brass,x,-4.42,-282.42);
  for(const x of [-96.55,-93.94,-90.88]){
   cyl(.15,.12,.35,sash,x,-3.395,-281.29,10);cyl(.22,.14,.33,clear,x,-3.04,-281.29,12);
   cyl(.224,.224,.04,iron,x,-2.71,-281.29,12);
   for(let i=0;i<6;i++)cyl(.064,.053,.119,white,x,-3.4+i*.045,-282.21,10);
  }
  for(const x of [-95.4,-92.4])for(const u of [-.31,0,.31]){
    cyl(.056,.056,.095,alu,x+u,-3.23,-281.94,8);
    bar([x+u,-3.185,-281.9],[x+u,-3.185,-282.08],.018,iron);
  }
 });
 for(const x of [-95.4,-92.4]){box(1.06,.52,.59,silver,x,-3.38,-281.57);box(.92,.25,.1,iron,x,-3.29,-281.88)}
 box(2.6,.73,.15,sash,-93.5,-1.6,-280.48);
 for(const x of [-94.67,-92.33])cyl(.016,.016,10,iron,x,-.87,-280.48,5);
 lines(['JOE COFFEE'],2.35,.54,-93.5,-1.24,-280.58,P,173,{font:'Arial',weight:'bold',color:'#eeeae0',shade:'#0005'});
 far(110,()=>{for(const x of [-106.2,-103.6,-99.4,-94.7,-91.8]){
  const z=-284.5;solid(x-.46,x+.46,z-1,z+1,-4.6,-3.71);
  cyl(.48,.48,.068,wood,x,-3.74,z,16);cyl(.055,.055,.76,sash,x,-4.49,z,8);cyl(.28,.3,.05,sash,x,-4.49,z,12);
  for(const q of [-1,1]){
   box(.47,.052,.45,wood,x,-4.05,z+q*.73);box(.46,.44,.045,wood,x,-4.04,z+q*.95);
   for(const j of [-1,1])box(.04,.45,.41,sash,x+j*.19,-4.48,z+q*.73);
  }
 }});
}
