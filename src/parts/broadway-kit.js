// Street furniture for broadway.js: one picture sheet holding every sign, the traffic and street-lamp poles, the subway stairs,
// the bus shelter, news stand, kiosk, letter box, hydrant, bins and the farmers' market tents.
// The subway stairs follow photographs of the east-side entrances (2008, 2015, 2024); the signal poles a 2024 photograph at 120th Street.
import {THREE,add,box,cyl,bar,tube,lathe,solid,put,far,iron,dark,stone,plain,pmat,groundAt,M4,LAMPS} from '../kit.js';import {leafMat} from '../mats.js';
const P=Math.PI,BG=new THREE.SphereGeometry(1,8,5),ball=(r,m,x,y,z)=>add(BG,m,x,y,z,{s:[r,r,r]}),gy=(x,z)=>groundAt(x,z).h;
// ---- materials
export const steel=plain('#8b8e8c',.6,.15),steelD=plain('#63686a',.65,.1),yel=plain('#d79a12',.55,.05),blk=plain('#15171a',.55,.2),mta=plain('#17352b',.5,.4),
 rim=stone(3,'#4a4c4b',{k:.6,bump:.5}),conc=stone(3,'#a89a7c',{k:.6,bump:.5}),kerbM=stone(5,'#9a958a',{scale:.3,k:.5,bump:.3}),woodD=stone(3,'#3f3227',{scale:.9,k:.6}),
 soil=stone(7,'#3a3022',{scale:.9,k:.9,bump:1.2}),blue=plain('#16305f',.45,.3),red=plain('#a02a1c',.6,.05),mesh=plain('#4f5a55',.7,.3),orange=plain('#c4511b',.7,0),ply=plain('#1f4a35',.75,0),board=stone(3,'#8b7655',{scale:.8,k:.7,bump:.6}),
 canvasW=plain('#d9d8d2',.85,0),canvasB=plain('#2b4a86',.85,0),canvasY=plain('#c9a93a',.85,0),
 lit=(()=>{const m=c=>pmat('bwlit',{params:{color:c,roughness:.3},body:'gE=gAlb*(1.6+uNight*1.6);'});return{r:m('#ff2a16'),g:m('#12e08a'),a:m('#ffb300'),w:m('#f2f4ee')}})(),
 lens={r:plain('#3a0b08',.3,0),g:plain('#062a1c',.3,0),a:plain('#3a2906',.3,0)},
 lamp=pmat('bwlamp',{params:{color:'#dfe3df',roughness:.3},body:'gE=vec3(1.,.8,.52)*uNight*4.;'}),
 half=pmat('bwhalf',{params:{color:'#e9e4d6',roughness:.35},body:'gE=vec3(1.,.86,.62)*uNight*1.3;'}),green=pmat('bwgrn',{params:{color:'#1f7a4c',roughness:.3},body:'gE=vec3(.1,.8,.32)*uNight*1.1;'}),
 pane=pmat('bgpane',{params:{color:'#b9d0d2',roughness:.1,transparent:true,opacity:.22,depthWrite:false}});

// ---- the picture sheet. Everything drawn below y=1500 glows a little, like a backlit panel.
const SZ=2048,GL=1500,UV={};let atM=null;
function sheet(){const c=document.createElement('canvas');c.width=c.height=SZ;const g=c.getContext('2d');let x=4,y=4,rh=0;
 const cell=(n,w,h,f)=>{if(x+w+4>SZ){x=4;y+=rh+6;rh=0}g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);f(w,h);g.restore();UV[n]=[(x+1)/SZ,1-(y+h-1)/SZ,(x+w-1)/SZ,1-(y+1)/SZ];x+=w+6;rh=Math.max(rh,h)};
 const T=(s,X,Y,f,col='#fff',al='center',mw)=>{g.font=f;g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';mw?g.fillText(s,X,Y,mw):g.fillText(s,X,Y)},HV='Helvetica,Arial,sans-serif';
 const F=(col,a,b,w,h)=>{g.fillStyle=col;g.fillRect(a,b,w,h)};
 // green name signs: the small blades on the poles and the big ones over the roadway
 const name=(k,t,w,h)=>cell(k,w,h,(W,H)=>{F('#e9efe9',0,0,W,H);F('#00674a',H*.05,H*.05,W-H*.1,H*.9);T(t,W/2,H*.54,`600 ${H*.62}px ${HV}`,'#fff','center',W*.9)});
 name('bway','Broadway',400,92);for(const s of['112','113','114','115','116','119','120','121'])name('s'+s,`W ${s} St`,300,92);
 for(const s of['112','113','114','115','116','120','121'])name('b'+s,`W ${s} St`,340,100);
 const arrow=(W,H,d)=>{F('#fff',0,0,W,H);F('#111',5,5,W-10,H-10);g.fillStyle='#fff';g.beginPath();const p=d>0?[[.06,.3],[.7,.3],[.7,.12],[.95,.5],[.7,.88],[.7,.7],[.06,.7]]:[[.94,.3],[.3,.3],[.3,.12],[.05,.5],[.3,.88],[.3,.7],[.94,.7]];p.forEach((q,i)=>i?g.lineTo(q[0]*W,q[1]*H):g.moveTo(q[0]*W,q[1]*H));g.closePath();g.fill();T('ONE WAY',W*(d>0?.42:.58),H*.52,`700 ${H*.3}px ${HV}`,'#111')};
 cell('ow+',270,92,(W,H)=>arrow(W,H,1));cell('ow-',270,92,(W,H)=>arrow(W,H,-1));
 // no left turn, no U-turn: one stem, an arrow to the left and another curling back down
 cell('nou',150,190,(W,H)=>{F('#fff',0,0,W,H);g.strokeStyle='#111';g.lineWidth=5;g.strokeRect(5,5,W-10,H-10);g.lineWidth=12;g.beginPath();g.moveTo(100,142);g.lineTo(100,92);g.quadraticCurveTo(100,64,72,62);g.moveTo(86,142);g.lineTo(86,108);g.quadraticCurveTo(84,88,68,92);g.quadraticCurveTo(58,96,58,112);g.stroke();g.fillStyle='#111';for(const t of[[[78,44],[78,80],[46,62]],[[42,108],[74,108],[58,136]]]){g.beginPath();t.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()}g.strokeStyle='#c8102e';g.lineWidth=11;g.beginPath();g.arc(75,95,58,0,7);g.moveTo(34,54);g.lineTo(116,136);g.stroke()});
 cell('p25',130,170,(W,H)=>{F('#fff',0,0,W,H);g.strokeStyle='#111';g.lineWidth=4;g.strokeRect(5,5,W-10,H-10);T('NYC',W/2,26,`700 22px ${HV}`,'#111');T('SPEED',W/2,50,`700 25px ${HV}`,'#111');T('LIMIT',W/2,75,`700 25px ${HV}`,'#111');T('25',W/2,125,`700 72px ${HV}`,'#111')});
 cell('nost',120,180,(W,H)=>{F('#fff',0,0,W,H);F('#c8102e',5,5,W-10,60);T('NO',W/2,22,`700 26px ${HV}`);T('STANDING',W/2,48,`700 20px ${HV}`,'#fff','center',W-16);T('ANYTIME',W/2,90,`700 21px ${HV}`,'#c8102e');F('#c8102e',18,128,W-36,7);g.beginPath();g.moveTo(W-8,131);g.lineTo(W-32,117);g.lineTo(W-32,146);g.fill()});
 cell('meter',120,180,(W,H)=>{F('#fff',0,0,W,H);F('#0a7a45',5,5,W-10,H-10);F('#fff',10,10,W-20,H-20);T('2 HR',W/2,42,`700 36px ${HV}`,'#0a7a45');T('METERED',W/2,76,`700 21px ${HV}`,'#0a7a45');T('PARKING',W/2,100,`700 21px ${HV}`,'#0a7a45');T('EXCEPT SUNDAY',W/2,128,`700 13px ${HV}`,'#0a7a45');F('#0a7a45',18,152,W-36,6)});
 cell('bus',200,330,(W,H)=>{F('#0b3a7e',0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(W/2,52,36,0,7);g.fill();F('#0b3a7e',W/2-20,34,40,32);F('#fff',W/2-15,39,30,14);T('Bus Stop',W/2,108,`700 32px ${HV}`);['M4','M60 SBS','M104'].forEach((t,i)=>{F(i===1?'#78c8e8':'#fff',16,134+i*52,W-32,44);T(t,W/2,157+i*52,`700 31px ${HV}`,'#0b3a7e')});T('Broadway / W 116 St',W/2,306,`600 17px ${HV}`)});
 // subway station sign: black, white rule, the red 1
 cell('stn',512,232,(W,H)=>{F('#111214',0,0,W,H);F('#e8e8e8',0,8,W,3);T('116 Street',18,48,`700 52px ${HV}`,'#fff','left');T('Columbia University',18,95,`700 32px ${HV}`,'#fff','left');T('Station',18,131,`700 32px ${HV}`,'#fff','left');g.fillStyle='#ee352e';g.beginPath();g.arc(48,188,30,0,7);g.fill();T('1',47,190,`700 42px ${HV}`)});
 cell('mail',190,150,(W,H)=>{F('#17325f',0,0,W,H);F('#fff',12,18,W-24,H-50);g.fillStyle='#17325f';g.beginPath();g.moveTo(26,86);g.lineTo(60,34);g.lineTo(168,34);g.lineTo(128,58);g.lineTo(152,64);g.lineTo(72,88);g.fill();T('U.S. MAIL',W/2,134,`700 24px ${HV}`)});
 cell('news1',150,190,(W,H)=>{F('#e8c21a',0,0,W,H);F('#f5f3ea',12,14,W-24,H-52);F('#333',22,26,W-44,14);for(let i=0;i<9;i++)F('#8a8a86',22,50+i*9,W-44-(i%3)*18,4);T('FREE',W/2,H-18,`700 24px ${HV}`,'#222')});
 cell('news2',150,190,(W,H)=>{F('#a3171b',0,0,W,H);F('#f5f3ea',12,14,W-24,H-52);F('#8f1b1d',22,24,W-44,20);F('#7d8a90',24,54,W-48,44);for(let i=0;i<4;i++)F('#8a8a86',24,106+i*8,W-48-(i%2)*20,3);T('FREE',W/2,H-18,`700 24px ${HV}`)});
 // the boards in the middle of the stair railings: red letters toward the pavement, only the operator's mark toward the road
 cell('sub',512,108,(W,H)=>{F('#141012',0,0,W,H);T('Subway',22,56,`700 76px ${HV}`,'#e0241c','left');T('MTA New York City Transit',W-18,H-20,`600 15px ${HV}`,'#ddd','right')});
 cell('subr',512,108,(W,H)=>{F('#141012',0,0,W,H);T('MTA',W-24,40,`700 30px ${HV}`,'#ddd','right');T('New York City Transit',W-24,72,`600 17px ${HV}`,'#ddd','right')});
 // produce boards for the farmers' market
 cell('mkt',300,160,(W,H)=>{F('#23352a',0,0,W,H);T('GREENMARKET',W/2,38,`700 32px ${HV}`,'#f3efdf');T('Columbia · Broadway at 114 St',W/2,78,`600 19px ${HV}`,'#f3efdf');T('Thursday & Sunday',W/2,116,`600 23px ${HV}`,'#e5c04a')});
 if(y+rh>GL)console.warn('broadway: sign sheet is too full',y+rh);
 // ---- from here on, lit panels
 x=4;y=GL+8;rh=0;
 cell('hand',110,110,(W,H)=>{F('#0c0c0c',0,0,W,H);g.fillStyle=g.strokeStyle='#ff7a1a';g.lineCap='round';g.lineWidth=11;for(const[a,b]of[[36,30],[50,22],[64,24],[78,34]]){g.beginPath();g.moveTo(a,60);g.lineTo(a,b);g.stroke()}g.beginPath();g.moveTo(34,72);g.lineTo(18,58);g.stroke();g.beginPath();g.ellipse(57,72,27,24,0,0,7);g.fill()});
 cell('walk',110,110,(W,H)=>{F('#0c0c0c',0,0,W,H);g.fillStyle=g.strokeStyle='#f4f6f0';g.lineCap='round';g.beginPath();g.arc(58,20,9,0,7);g.fill();g.lineWidth=12;const l=(...p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};l([56,38],[54,62]);g.lineWidth=9;l([54,62],[66,78],[70,98]);l([54,62],[46,80],[32,96]);g.lineWidth=7;l([58,40],[76,56]);l([54,40],[38,54],[34,64])});
 // shelter and kiosk panels: a street map, a transit notice, plain colour fields where the real advertisement changes weekly
 const map=(W,H,t)=>{F('#efece1',0,0,W,H);F('#bcd7e6',0,60,W*.16,H);F('#cfe0b8',W*.16,60,W*.12,H);F('#cfe0b8',W*.84,60,W*.16,H);F('#b9cbe6',W*.5,H*.35,W*.26,H*.32);for(let i=0;i<13;i++)F('#fff',W*.28,70+i*(H-80)/13,W*.56,5);for(const q of[.36,.49,.77])F('#fff',W*q,60,8,H);F('#ee352e',W*.485,60,5,H);F('#111',0,0,W,54);T(t,W/2,28,`700 28px ${HV}`)};
 cell('map',250,400,(W,H)=>{map(W,H,'You are here');g.fillStyle='#ee352e';g.beginPath();g.arc(W*.49,H*.5,11,0,7);g.fill();T('Broadway',W*.36,H*.8,`600 15px ${HV}`,'#333');T('Columbia University',W*.64,H*.5,`600 13px ${HV}`,'#23407a')});
 cell('ad',300,400,(W,H)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#7fb2d6');q.addColorStop(.55,'#e9c98f');q.addColorStop(1,'#a5552c');F(q,0,0,W,H);g.fillStyle='#5a3320';g.beginPath();g.moveTo(0,H);for(let i=0;i<=40;i++)g.lineTo(W*i/40,H*(.74+.05*Math.sin(i*.13+1)+.02*Math.sin(i*.31)));g.lineTo(W,H);g.fill()});
 cell('wide',420,220,(W,H)=>{F('#e4e5e2',0,0,W,H);F('#17325f',0,0,W,54);T('New York City Subway',W/2,28,`700 28px ${HV}`);g.fillStyle='#ee352e';g.beginPath();g.arc(W/2,H*.62,48,0,7);g.fill();T('1',W/2,H*.63,`700 66px ${HV}`)});
 cell('link',240,400,(W,H)=>{const q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#0f7bc4');q.addColorStop(1,'#25b5a4');F(q,0,0,W,H);T('LinkNYC',W/2,H*.4,`700 46px ${HV}`);T('Free Wi-Fi',W/2,H*.52,`600 30px ${HV}`)});
 cell('shelf',420,240,(W,H)=>{F('#3a3128',0,0,W,H);const C=['#c33','#e2b32a','#2d6fb0','#3f9b52','#d96b1f','#efefe8','#7a3a86','#1d1d1d'];for(let r=0;r<6;r++)for(let i=0;i<24;i++){g.fillStyle=C[(i*7+r*5+((i*r)%3))%8];g.fillRect(6+i*17,8+r*39,14,28)}});
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 return pmat('bwsheet',{params:{map:t,roughness:.6},body:`gE=gAlb*(step(vMapUv.y,${(1-GL/SZ).toFixed(4)})*(.22+uNight*.75)+uNight*.05);`})}
const PG=new Map();
// a picture from the sheet, w by h metres, centred at (x,y,z), facing +z turned by ry. back: also on the other side.
export const pic=(n,w,h,x,y,z,ry=0,o={})=>{atM||(atM=sheet());const k=n+w+','+h;let g=PG.get(k);if(!g){g=new THREE.PlaneGeometry(w,h);const u=UV[n],a=g.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,a.getX(i)?u[2]:u[0],a.getY(i)?u[3]:u[1]);PG.set(k,g)}
 add(g,atM,x,y,z,{ry,noShadow:true,far:o.far});if(o.back!==undefined)add(g,atM,x-Math.sin(ry)*o.back,y,z-Math.cos(ry)*o.back,{ry:ry+P,noShadow:true,far:o.far})};
// a sign plate with pictures both sides on a thin panel
export const plate=(n,w,h,x,y,z,ry,n2)=>{const s=Math.sin(ry),c=Math.cos(ry);box(w,h,.02,steelD,x,y-h/2,z,{ry});pic(n,w,h,x+s*.013,y,z+c*.013,ry);pic(n2||n,w,h,x-s*.013,y,z-c*.013,ry+P)};

// ---- traffic signals
const LG=new THREE.CircleGeometry(.145,14);
// a three-lamp head facing ry, its middle at y. on: 'r','a' or 'g'
export const head=(x,y,z,ry,on)=>{const s=Math.sin(ry),c=Math.cos(ry);box(.36,1.08,.2,yel,x,y-.54,z,{ry});
 ['r','a','g'].forEach((k,i)=>{const Y=y+.36-i*.36;add(LG,k===on?lit[k]:lens[k],x+s*.11,Y,z+c*.11,{ry,noShadow:true});far(160,()=>{for(let j=0;j<2;j++){const a=P*.28+j*P*.44,ca=Math.cos(a),sa=Math.sin(a);add(VS,yel,x+s*.21+c*ca*.168,Y+sa*.168,z+c*.21-s*ca*.168,{ry,rz:a+P/2})}})})};
const VS=new THREE.BoxGeometry(.235,.012,.22);
// pedestrian signal: a square box with the hand or the walking figure
export const ped=(x,y,z,ry,on)=>{const s=Math.sin(ry),c=Math.cos(ry);box(.46,.5,.2,yel,x,y-.25,z,{ry});pic(on,.36,.36,x+s*.105,y,z+c*.105,ry);box(.46,.02,.14,yel,x+s*.17,y+.23,z+c*.17,{ry})};
const CB1=new THREE.SphereGeometry(.5,7,4),CB2=new THREE.SphereGeometry(.5,6,3);
const cobra=(x,y,z,dx,dz)=>{const ry=Math.atan2(dx,dz);add(CB1,steel,x+dx*.25,y+.02,z+dz*.25,{ry,s:[.36,.2,.8]});add(CB2,lamp,x+dx*.28,y-.05,z+dz*.28,{ry,s:[.27,.15,.5],noShadow:true})};
const base=(x,y,z)=>{lathe([[.001,-.2],[.27,-.2],[.27,.1],[.2,.16],[.17,.62],[.19,.68],[.12,.76],[.001,.77]],steel,x,y,z,8);solid(x-.2,x+.2,z-.2,z+.2,y-1,y+4)};
// a signal pole. [dx,dz] the way its arm reaches, len its length, face: the way its heads look (ry), on: their light,
// o: {big: sheet name of the sign over the road, lampArm:[dx,dz], st: street number for the blades, side: ry of the head for the side street}
export function mast(x,z,dx,dz,len,face,on,o={}){const y=gy(x,z),H=o.lampArm?8.8:6.4,A=t=>[x+dx*len*t,y+4.7+1.05*Math.sin(t*P/2),z+dz*len*t],top=y+H;base(x,y,z);cyl(.075,.115,H-.7,steel,x,y+.7,z,12);ball(.09,steel,x,top,z);
 tube([0,.25,.6,1].map(A),.055,steel,6);bar([x,y+Math.min(H,6.3),z],A(.55),.012,steel,4);box(.3,.24,.3,steel,x,y+4.6,z);
 const e=A(1),m=A(.72);head(e[0],e[1]-.1,e[2],face,on);head(m[0],m[1]-.1,m[2],face,on);if(o.side!==undefined)head(e[0]+Math.sin(o.side)*.3,e[1]-.1,e[2]+Math.cos(o.side)*.3,o.side,on==='g'?'r':'g');
 if(o.big){const q=A(.4);plate(o.big,1.5,.44,q[0],q[1]-.42,q[2],0)}
 if(o.lampArm){const[a,b]=o.lampArm;tube([[x,top-.5,z],[x+a*.5,top+.25,z+b*.5],[x+a*1.4,top+.5,z+b*1.4],[x+a*2.3,top+.42,z+b*2.3]],.035,steel,5);cobra(x+a*2.25,top+.38,z+b*2.25,a,b);LAMPS.push([x+a*2.2,z+b*2.2,y,9.1,.8])}
 if(o.nou)pic('nou',.6,.76,x+Math.sin(face)*.13,y+3.7,z+Math.cos(face)*.13,face);
 if(o.st)blades(x,y+3.35,z,o.st,o.ow);
 for(const[r,s]of o.ped||[])ped(x+Math.sin(r)*.24+Math.cos(r)*0,y+2.55,z+Math.cos(r)*.24,r,s)}
// the two name blades and a one-way arrow on a pole
export function blades(x,y,z,st,ow){plate('bway',.92,.21,x,y+.24,z+.58,P/2);plate('s'+st,.72,.21,x+.48,y,z,0);if(ow)plate('ow-',.8,.27,x+ow*.03,y-.36,z,ow*P/2,'ow+')}
// pushbutton post for people crossing
export const button=(x,z,ry)=>{const y=gy(x,z);cyl(.045,.05,1.12,steel,x,y,z,10);ball(.05,steel,x,y+1.12,z);box(.14,.28,.05,yel,x+Math.sin(ry)*.06,y+.75,z+Math.cos(ry)*.06,{ry});solid(x-.06,x+.06,z-.06,z+.06,y-1,y+1.1)};
// tall street lamp in the mall with an arm over each roadway
export const twin=(x,z)=>{const y=gy(x,z)+.3,t=y+8.6;base(x,y,z);cyl(.065,.11,8,steel,x,y+.6,z,12);for(const s of[-1,1]){tube([[x,t-.7,z],[x+s*.5,t-.05,z],[x+s*1.4,t+.22,z],[x+s*2.3,t+.16,z]],.035,steel,5);cobra(x+s*2.25,t+.12,z,s,0)}LAMPS.push([x,z,y,8.9,1.1])};
// a plain street-lamp pole on the pavement, its arm reaching over the road, with walk signals on its shaft
export const lampPole=(x,z,dx,pd=[],st)=>{const y=gy(x,z),t=y+8.8;base(x,y,z);cyl(.065,.115,8.1,steel,x,y+.7,z,12);tube([[x,t-1.3,z],[x+dx*.15,t-.5,z],[x+dx*.6,t+.02,z],[x+dx*1.35,t+.22,z],[x+dx*2,t+.18,z]],.035,steel,6);cobra(x+dx*1.95,t+.14,z,dx,0);LAMPS.push([x+dx*2,z,y,9,.8]);for(const[r,s]of pd)ped(x+Math.sin(r)*.24,y+2.55,z+Math.cos(r)*.24,r,s);if(st)blades(x,y+3.1,z,st,0)};
export const post=(x,z,L,ry)=>{const y=gy(x,z);cyl(.028,.028,2.75,steelD,x,y,z,6);L.forEach(([n,w,h],i)=>plate(n,w,h,x+Math.sin(ry)*.045,y+2.45-i*.5,z+Math.cos(ry)*.045,ry));solid(x-.04,x+.04,z-.04,z+.04,y-1,y+2.7)};

// ---- subway stairs: green railings on a kerb round a stairwell 2.1 by 6 m, two half-green globes at the head, the station sign and a lit panel over the closed end.
// L: [z north, z south, +1 = entered from the north end]. All share the same x.
export function subway(SX0,SX1,L){const W=SX1-SX0,xc=(SX0+SX1)/2,SL=L[0][1]-L[0][0];
 // the well is a flat pane whose shader follows the eye down into it: treads, risers, tiled walls, the passage at the foot (as across the street)
 const well=pmat('bwwell',{vDecl:'attribute vec2 aS;varying vec2 vS;',vMain:'vS=aS;',decl:'varying vec2 vS;',body:`
  {vec3 d=normalize(vWP-cameraPosition);d=vec3(d.x,min(d.y,-.004),d.z*vS.y);vec3 p=vec3(vWP.x-(${SX0.toFixed(2)}),0.,vS.x);float b=1e3;vec3 c=vec3(.05);const float W=${W.toFixed(2)},L=${SL.toFixed(2)};
  float t=(d.x>0.?W-p.x:-p.x)/(abs(d.x)<1e-4?1e-4:d.x);vec3 q=p+d*t;b=t;vec2 k=abs(fract(vec2(q.z/.15,q.y/.075))-.5);float gr=mix(smoothstep(.44,.5,max(k.x,k.y)),.15,clamp(t*.12,0.,1.));c=q.y>-.3?vec3(.09):vec3(.24,.23,.2)*(1.-.35*gr);
  if(d.z>0.){t=(L-p.z)/d.z;q=p+d*t;if(t<b){b=t;c=q.y>-1.05?vec3(.05,.07,.06):vec3(.05);if(q.y<-1.05&&q.y>-1.2)c=vec3(.6);}}else{t=-p.z/d.z;q=p+d*t;if(t<b){b=t;c=vec3(.2);}}
  for(int i=0;i<19;i++){float f=float(i),y=-.17*(f+1.);t=y/d.y;q=p+d*t;if(t<b&&q.z>=f*.29&&q.z<(f+1.)*.29+(i==18?1.:0.)){b=t;float e=fract(q.z/.29);c=vec3(.13,.13,.135)*(.8+.4*vn(q.xz*9.));if(i==0)c=min(q.x,W-q.x)<.22||e<.3?vec3(.5,.36,.04):vec3(.25,.23,.2);else if(e>.85)c=vec3(.26);}
   if(d.z<0.){t=(f*.29-p.z)/d.z;q=p+d*t;if(t>0.&&t<b&&q.y<y+.17&&q.y>y){b=t;c=vec3(.22);}}}
  q=p+d*b;float dk=exp(q.y*.85);gAlb=c*(.05+.95*dk);gN=vec3(0.,1.,0.);gR=.95;gE=c*vec3(1.,.93,.8)*(.05*(1.-dk)+uNight*(.03+.1*(1.-dk)));}`});
 const PK=new THREE.BoxGeometry(.022,.74,.022),SP=new THREE.ConeGeometry(.022,.09,4),X0=SX0-.1,X1=SX1+.1;
 for(const[zn,zs,dir]of L){const zh=dir>0?zn:zs,zt=dir>0?zs:zn,yt=gy(xc,zt);
  {const g=new THREE.BufferGeometry(),N=12,V=[],S=[],I=[];for(let i=0;i<=N;i++)for(const x of[SX0,SX1]){const z=zh+(zt-zh)*i/N;V.push(x,gy(x,z)+.03,z);S.push(SL*i/N,dir)}for(let i=0;i<N;i++){const a=i*2;dir>0?I.push(a,a+2,a+1,a+1,a+2,a+3):I.push(a,a+1,a+2,a+1,a+3,a+2)}
   g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(S,2));g.setIndex(I);g.computeVertexNormals();const e=new THREE.Mesh(g,well);e.receiveShadow=true;put(e)}
  const side=(a,b,n,end)=>{const dx=b[0]-a[0],dz=b[1]-a[1],Ln=Math.hypot(dx,dz),ya=gy(...a),yb=gy(...b),ry=Math.atan2(-dz,dx),Q=t=>[a[0]+dx*t,ya+(yb-ya)*t,a[1]+dz*t],m=Q(.5),rz=Math.atan2(yb-ya,Ln),beam=(h,w,yy)=>box(Ln,h,w,mta,m[0],m[1]+yy,m[2],{ry,rz});
   box(Ln+.22,.62,.24,rim,m[0],m[1]-.42,m[2],{ry,rz});beam(.07,.07,.3);beam(.09,.13,1.17);beam(.05,.05,1.05);
   for(let j=0;j<=n;j++){const q=Q(j/n);box(.12,1.24,.12,mta,q[0],q[1]+.06,q[2],{ry});box(.17,.12,.17,mta,q[0],q[1]+.2,q[2],{ry})}
   const k=Math.round(Ln/.125);if(!end)for(let j=1;j<k;j++){const q=Q(j/k);far(220,()=>add(PK,mta,q[0],q[1]+.7,q[2],{ry}));far(60,()=>add(SP,mta,q[0],q[1]+1.295,q[2]))}
   solid(Math.min(a[0],b[0])-.12,Math.max(a[0],b[0])+.12,Math.min(a[1],b[1])-.12,Math.max(a[1],b[1])+.12,m[1]-1,m[1]+1.3)};
  side([X0,zh],[X0,zt],3);side([X1,zh],[X1,zt],3);{const zm=(zh+zt)/2,ym=gy(xc,zm),l=Math.abs(zt-zh)/3-.16,rx=Math.atan2(gy(xc,zm-1)-gy(xc,zm+1),2);for(const[x,s,n]of[[X1,1,'sub'],[X0,-1,'subr']]){box(.05,.4,l,blk,x,ym+.72,zm,{rx});pic(n,l-.04,(l-.04)*108/512*.95,x+s*.031,ym+.92,zm,s*P/2)}}side([X0,zt],[X1,zt],1,1);{const a=zh+dir*.5;solid(SX0,SX1,Math.min(a,zt),Math.max(a,zt),yt-1,yt+1)}
  for(const x of[X0,X1]){const y=gy(x,zh);box(.3,.24,.3,rim,x,y-.04,zh);box(.2,1.16,.2,mta,x,y+.16,zh);box(.26,.07,.26,mta,x,y+1.3,zh);cyl(.065,.085,1.15,mta,x,y+1.36,zh,14);cyl(.11,.065,.12,mta,x,y+2.48,zh,14);cyl(.06,.08,.1,mta,x,y+2.6,zh,12);
   add(new THREE.SphereGeometry(.21,14,6,0,P*2,P/2,P/2),half,x,y+2.88,zh);add(new THREE.SphereGeometry(.21,14,6,0,P*2,0,P/2),green,x,y+2.9,zh);cyl(.222,.222,.03,mta,x,y+2.875,zh,20);
   const u=x===X0?.16:-.16;far(90,()=>tube([[x+u*.3,y+.98,zh+dir*.12],[x+u,y+.98,zh+dir*.12],[x+u,y+.98,zh+dir*.45],[x+u,y+.05,zh+dir*1.9]],.022,steel,8))}
  // closed end: a solid green board with the station's name, a lit panel standing on it between posts with ball caps
  box(W+.08,1.0,.07,mta,xc,yt+.3,zt);for(const s of[-1,1])pic('stn',1.86,1.86*232/512,xc,yt+.79,zt+s*.04,s>0?0:P);
  for(const x of[X0,X1]){box(.13,1.1,.13,mta,x,yt+1.28,zt);ball(.1,mta,x,yt+2.45,zt)}box(W+.1,.98,.13,mta,xc,yt+1.34,zt);for(const s of[-1,1])pic('wide',1.92,.86,xc,yt+1.84,zt+s*.07,s>0?0:P)}}

// ---- bus shelter: steel frame, glass roof and back, a lit panel at the end, the bench. It opens to the kerb (toward -x)
export function shelter(x0,x1,z0,z1){const y=gy((x0+x1)/2,(z0+z1)/2),Y=gy,xm=(x0+x1)/2,zm=(z0+z1)/2,rf=y+2.55;
 for(const z of[z0+.1,zm,z1-.1])box(.08,rf-Y(x1,z)+.2,.08,steel,x1-.06,Y(x1,z)-.2,z);for(const z of[z0+.1,z1-.1])box(.08,rf-Y(x0,z)+.2,.08,steel,x0+.3,Y(x0,z)-.2,z);
 for(const z of[z0+.05,z1-.05])box(x1-x0+.1,.07,.1,steel,xm,rf,z);for(const x of[x0,x1-.05])box(.1,.1,z1-z0,steel,x,rf,zm);for(let i=1;i<5;i++)box(x1-x0,.04,.04,steel,xm,rf+.01,z0+(z1-z0)*i/5);
 box(x1-x0,.025,z1-z0-.1,pane,xm,rf+.07,zm,{noShadow:true});for(const z of[(z0+zm)/2,(z1+zm)/2])box(.02,1.95,(z1-z0)/2-.2,pane,x1-.06,y+.42,z,{noShadow:true});box(.03,.05,z1-z0-.2,steel,x1-.06,y+.38,zm);
 box(1.2,2.0,.16,blk,xm-.05,y+.3,z1-.12);for(const s of[-1,1])pic('ad',1.06,1.78,xm-.05,y+1.3,z1-.12+s*.085,s>0?0:P);pic('map',.62,.98,x1-.09,y+1.5,z0+.8,-P/2);
 box(.36,.05,1.9,steel,x1-.42,y+.46,zm-.3);for(const z of[zm-1.1,zm+.5])box(.05,.55,.3,steel,x1-.42,y-.08,z);
 box(.1,.2,z1-z0-.4,blk,x0+.02,rf-.2,zm);solid(x1-.14,x1,z0,z1,y-1,rf);solid(x0+.4,x1,z1-.22,z1,y-1,rf);solid(x1-.62,x1-.2,zm-1.25,zm+.65,y-1,y+.5)}
// ---- news stand: steel box with a glass canopy, the counter and its shelves facing the pavement (+x)
export function newsstand(x0,x1,z0,z1){const y=gy((x0+x1)/2,(z0+z1)/2),xm=(x0+x1)/2,zm=(z0+z1)/2,w=x1-x0,l=z1-z0;box(w,.5,l,steelD,xm,y-.4,zm);
 box(w,2.35,.08,steel,xm,y+.1,z0+.04);box(w,2.35,.08,steel,xm,y+.1,z1-.04);box(.08,2.35,l,steel,x0+.04,y+.1,zm);box(w-.1,.12,l,steel,xm,y+2.35,zm);box(w+.9,.04,l+.5,pane,xm+.2,y+2.62,zm);for(const z of[z0,zm,z1])box(w+.9,.08,.05,steel,xm+.2,y+2.52,z);
 box(.08,2.35,1.0,steelD,x1-.04,y+.1,z0+.5);box(.55,.85,l-1.0,steelD,x1-.28,y+.1,zm+.5);box(.04,1.4,l-1.0,dark,x1-.7,y+.95,zm+.5);pic('shelf',l-1.1,1.35,x1-.66,y+1.65,zm+.5,P/2);box(.06,.3,l,mta,x1,y+2.1,zm);box(.5,.03,l-1.1,steel,x1-.25,y+.95,zm+.5);
 far(80,()=>{for(let i=0;i<9;i++)box(.3,.1+.03*(i%3),.2,[red,yel,blue,canvasW][i%4],x1-.2,y+.98,z0+1.2+i*(l-1.4)/9)});pic('ad',.9,1.6,xm,y+1.35,z0-.005,P);pic('ad',.9,1.6,xm,y+1.35,z1+.005,0);solid(x0,x1,z0,z1,y-1,y+2.5)}
export const link=(x,z)=>{const y=gy(x,z);box(.28,.2,.92,steelD,x,y-.1,z);box(.2,2.8,.88,blk,x,y+.1,z);box(.24,.06,.92,steel,x,y+2.88,z);for(const s of[-1,1]){box(.225,2.8,.03,steel,x,y+.1,z+s*.44);pic('link',.74,1.3,x+s*.106,y+2.02,z,s*P/2)}box(.02,.5,.3,steelD,x+.11,y+1.0,z);solid(x-.14,x+.14,z-.46,z+.46,y-1,y+2.9)};
// US Mail letter box, its chute facing +x turned by ry
const MB=(()=>{const s=new THREE.Shape();s.moveTo(-.28,0);s.lineTo(-.28,.68);s.absarc(0,.68,.28,P,0,true);s.lineTo(.28,0);return new THREE.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false,curveSegments:12}).translate(0,0,-.25)})();
export const mailbox=(x,z,ry)=>{const y=gy(x,z);add(MB,blue,x,y+.32,z,{ry});for(const a of[-.22,.22])for(const b of[-.2,.2])box(.06,.34,.06,blue,x+a,y,z+b);const s=Math.sin(ry),c=Math.cos(ry);pic('mail',.4,.32,x+s*.255,y+.72,z+c*.255,ry,{back:.51});solid(x-.28,x+.28,z-.28,z+.28,y-1,y+1.2)};
export const news=(x,z,ry,n)=>{const y=gy(x,z),m=n==='news1'?yel:red,s=Math.sin(ry),c=Math.cos(ry);box(.44,.04,.4,m,x,y,z,{ry});box(.26,.5,.24,m,x,y+.04,z,{ry});box(.46,.62,.42,m,x,y+.52,z,{ry});pic(n,.4,.5,x+s*.213,y+.84,z+c*.213,ry);solid(x-.22,x+.22,z-.22,z+.22,y-1,y+1.1)};
export const hydrant=(x,z)=>{const y=gy(x,z);far(200,()=>{lathe([[.001,-.05],[.15,-.05],[.15,.05],[.1,.07],[.1,.5],[.13,.52],[.13,.57],[.1,.6],[.09,.68],[.05,.74],[.03,.75],[.03,.8],[.001,.8]],blk,x,y,z,8);for(const s of[-1,1])cyl(.045,.045,.1,plain0,x,y+.38,z+s*.14,6,{rx:P/2});cyl(.06,.06,.12,plain0,x-.14,y+.34,z,7,{rz:P/2})});solid(x-.13,x+.13,z-.13,z+.13,y-1,y+.8)};
const plain0=plain('#8f9391',.5,.5);
// litter bins: the city's green wire basket (0) or a galvanised barrel (1)
const LID=[blue,blk,plain('#2f8a57',.6,.05)];
export const bin=(x,z,k=0)=>{const y=gy(x,z);if(k){lathe([[.001,0],[.31,0],[.32,.03],[.32,.95],[.3,.97],[.001,.97]],steel,x,y,z,16);cyl(.324,.324,.52,mesh,x,y+.24,z,16);cyl(.325,.325,.05,LID[k-1],x,y+.93,z,16);cyl(.24,.31,.05,LID[k-1],x,y+.98,z,16);cyl(.12,.12,.01,blk,x,y+1.03,z,10)}
 else{cyl(.2,.17,.7,dark,x,y+.03,z,12);far(110,()=>{for(let i=0;i<9;i++){const a=i*P/4.5;bar([x+Math.cos(a)*.22,y,z+Math.sin(a)*.22],[x+Math.cos(a)*.3,y+.86,z+Math.sin(a)*.3],.008,mta,3)}for(const[r,h]of[[.24,.2],[.3,.86]])add(new THREE.TorusGeometry(r,.014,3,10).rotateX(P/2),mta,x,y+h,z)})}solid(x-.27,x+.27,z-.27,z+.27,y-1,y+.9)};
// the city's bicycle ring: a post through a hoop
export const ring=(x,z)=>{const y=gy(x,z);far(160,()=>{cyl(.035,.035,.9,steel,x,y,z,8);ball(.045,steel,x,y+.9,z);add(new THREE.TorusGeometry(.21,.028,4,14).rotateY(P/2),steel,x,y+.6,z)})};
// low iron guard round a tree pit against the kerb: three sides, open to the road (sx = +1 when the road is toward -x)
export const pit=(x,z,sx)=>{const y=gy(x,z),q=(a,b,c,d)=>{const ya=gy(a,b),yb=gy(c,d);for(const h of[.12,.42])rod([a,ya+h,b],[c,yb+h,d],.014);const n=Math.round(Math.hypot(c-a,d-b)/.95);for(let i=0;i<=n;i++){const t=i/n;rod([a+(c-a)*t,ya+(yb-ya)*t,b+(d-b)*t],[a+(c-a)*t,ya+(yb-ya)*t+.46,b+(d-b)*t],.012)}};
 box(1.3,.12,1.9,soil,x,y-.05,z,{noShadow:true,rx:Math.atan2(gy(x,z-.9)-gy(x,z+.9),1.8)});far(100,()=>{q(x-sx*.7,z-1,x+sx*.7,z-1);q(x-sx*.7,z+1,x+sx*.7,z+1);q(x+sx*.7,z-1,x+sx*.7,z+1)})};
// farmers' market tent, 3 m square, with a table of crates and produce along the pavement side
const TG=new THREE.CylinderGeometry(.04,2.13,.95,4,1,true).rotateY(P/4),AP=new THREE.SphereGeometry(.07,6,3),PU=new THREE.SphereGeometry(.16,9,6),HEAP=new THREE.SphereGeometry(1,9,4,0,P*2,0,P/2);
const FR=['#8f1d16','#b8560f','#5f7a24','#b99a2c','#4a1624','#c9b79a'].map(c=>stone(7,c,{scale:3,k:.5,bump:.5})),FL=['#b0428a','#d8a52a','#8d5bb0','#c8481f','#e3dcd0'].map(c=>plain(c,.8,0)),crate=plain('#1c1d20',.8,0),cloth=stone(3,'#9a8a58',{k:.4,bump:.2}),pole=plain('#c9cbca',.5,.3),stem=plain('#4c5a24',.8,0);
export const tent=(x,z,m,k)=>{const y=gy(x,z),leg=m===canvasB?blk:pole;add(TG,m,x,y+2.72,z);for(const[a,b,w,d]of[[0,-1.5,3,.02],[0,1.5,3,.02],[-1.5,0,.02,3],[1.5,0,.02,3]])box(w,.24,d,m,x+a,y+2.02,z+b);for(const a of[-1.46,1.46])for(const b of[-1.46,1.46]){const g=gy(x+a,z+b);box(.04,y+2.1-g,.04,leg,x+a,g,z+b);box(.12,.14,.2,blk,x+a*.96,g,z+b)}
 // scissor frame under the canopy
 far(80,()=>{for(const s of[-1,1])for(const q of[-1,1]){bar([x+s*1.46,y+2.0,z],[x+s*1.46,y+2.24,z+q*1.44],.012,leg,3);bar([x,y+2.0,z+s*1.46],[x+q*1.44,y+2.24,z+s*1.46],.012,leg,3)}});
 // the selling table with a short cloth, folding legs and crates beneath; a bare one behind
 box(.8,.035,2.7,cloth,x+.9,y+.74,z);for(const s of[-1,1])box(.012,.34,2.7,cloth,x+.9+s*.4,y+.42,z);for(const s of[-1,1])box(.8,.34,.012,cloth,x+.9,y+.42,z+s*1.35);box(.75,.035,1.9,canvasW,x-.6,y+.74,z-.3);
 far(90,()=>{for(const[a,b]of[[.9,-1.1],[.9,1.1],[-.6,-1.1],[-.6,.5]])for(const s of[-.3,.3])bar([x+a+s,gy(x+a,z+b),z+b],[x+a+s*.8,y+.74,z+b],.014,steelD,3);
  for(let i=0;i<4;i++){const c=[crate,orange,crate,crate][(i+k)%4],X=x+(i%2?.95:-.6),Z=z-.75+(i>>1)*.8;box(.42,.28,.6,c,X,gy(X,Z),Z);if(i<2)box(.42,.28,.6,crate,X,gy(X,Z)+.29,Z)}});
 far(120,()=>{const kind=k%3;for(let i=0;i<6;i++){const zz=z-1.1+i*.44,f=FR[(i*2+k)%6],X=x+.9;
   if(kind===1&&i>2){for(let a=0;a<3;a++){const X1=X-.22+a*.22;cyl(.09,.07,.18,crate,X1,y+.78,zz,7);for(let b=0;b<4;b++)add(AP,FL[(i+a)%5],X1+Math.cos(b*1.6)*.06,y+1.08+(b%2)*.06,zz+Math.sin(b*1.6)*.06,{s:[.8,.7,.8]});cyl(.03,.02,.12,stem,X1,y+.95,zz,4)}continue}
   box(.62,.14,.4,crate,X,y+.77,zz);if(i%2)add(HEAP,f,X,y+.9,zz,{s:[.29,.13,.18]});else for(let a=0;a<4;a++)for(let b=0;b<3;b++)add(AP,f,X-.22+a*.145,y+.94+((a+b)%2)*.02,zz-.13+b*.13)}
  for(let i=0;i<4;i++)box(.5,.2,.36,[crate,plain0,orange,crate][(i+k)%4],x-.6,y+.78,z-1+i*.46);
  if(k%2)for(let i=0;i<9;i++)add(PU,FR[1],x+1.55-(i%2)*.22,gy(x+1.5,z)+.12,z-1.2+i*.3,{s:[1,.78,1]})});
 solid(x+.5,x+1.3,z-1.35,z+1.35,y-1,y+.9);solid(x-1,x-.2,z-1.25,z+.65,y-1,y+.8)};
// sidewalk shed from wall x0 to kerb x1: steel posts and braces, a plank deck, green plywood parapet, lamps underneath
export function shed(x0,x1,z0,z1){const n=Math.round((z1-z0)/2.44),H=3.5;let top=-1e9;for(let i=0;i<=n;i++)top=Math.max(top,gy(x1,z0+(z1-z0)*i/n));
 for(let k=0;k<Math.ceil(n/6);k++){const a=z0+(z1-z0)*k*6/n,b=Math.min(z1,z0+(z1-z0)*(k+1)*6/n);let t=-1e9;for(const z of[a,(a+b)/2,b])t=Math.max(t,gy(x1,z),gy(x0,z));const y=t+H,xm=(x0+x1)/2,zm=(a+b)/2,w=x1-x0;
  box(w,.1,b-a,board,xm,y+.18,zm);for(const x of[x0+.2,x1-.2])box(.12,.2,b-a,steelD,x,y-.02,zm);box(.05,1.1,b-a,ply,x1,y+.05,zm);far(200,()=>{for(let z=a+1.2;z<b;z+=1.22){box(.03,1.1,.05,steelD,x1-.04,y+.05,z)}for(let z=a+.6;z<b;z+=1.2)box(w-.3,.12,.07,board,xm,y+.06,z)});
  for(const[z,s]of[[a,-1],[b,1]])if(z===z0||z===z1)box(w,1.1,.05,ply,xm,y+.05,z);
  for(let j=0;j<=6;j++){const z=a+(b-a)*j/6;if(j===6&&b!==z1)continue;for(const x of[x0+.2,x1-.2]){const g=gy(x,z);box(.09,y-g,.09,steelD,x,g,z);box(.26,.04,.26,board,x,g+.005,z);solid(x-.06,x+.06,z-.06,z+.06,g-1,y)}
   if(j<6&&j%2===0)far(220,()=>{const zz=a+(b-a)*(j+1)/6;bar([x1-.2,gy(x1,z)+2.3,z],[x1-.2,y,zz],.024,steelD,4);bar([x1-.2,gy(x1,zz)+2.3,zz],[x1-.2,y,z],.024,steelD,4)});
   if(j%2)far(160,()=>{box(.16,.1,.3,lamp,xm,y-.1,z)})}}}

// ---- the malls: clumps of shrubs. Leaf cards face out from a dark core, so the light rounds them; past 200 m only the cores are drawn.
// L=[[x,y of the soil,z,radius along x,height,radius along z,colour index],...]
const TINT=['#33461f','#3d5222','#5c6a2a','#7a5a22','#6b3320'],CORE=['#161e0f','#1a2310','#222a12','#2a2110','#24150e'].map(c=>stone(7,c,{scale:1.4,k:.9,bump:1.4})),CG=(()=>{const g=new THREE.SphereGeometry(1,8,3,0,P*2,0,P*.6),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.13*Math.sin(a*3+p.getY(i)*5)*Math.sin(a*2+1);p.setXYZ(i,p.getX(i)*k,p.getY(i)*(1+.1*Math.sin(a*2)),p.getZ(i)*k)}g.computeVertexNormals();return g})(),
 CARD=(()=>{const g=new THREE.PlaneGeometry(.58,.63),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,.17+u.getX(i)*.66,.2+u.getY(i)*.8);return g})();
let lfM=null,s0=41;const rr=()=>(s0=s0*16807%2147483647)/2147483647;
export const shrubs=L=>{if(!lfM){const t=new THREE.TextureLoader().load('a/leaf0.webp');t.colorSpace=THREE.SRGBColorSpace;lfM=leafMat(t,'hedge')}
 for(const[x,y,z,a,h,b,k]of L)add(CG,CORE[k],x,y+h*.2,z,{s:[a*.76,h*.62,b*.76]});
 const n=L.map(([,,z,a,h,b])=>Math.round((a*b*3.1+(a+b)*h*2.2)*(z<-318||z>186?5.6:7.4))),o=new THREE.InstancedMesh(CARD,lfM,n.reduce((p,q)=>p+q,0)),m=new THREE.Matrix4(),q=new THREE.Quaternion(),t=new THREE.Quaternion(),c=new THREE.Color(),v=new THREE.Vector3(),w=new THREE.Vector3(),Z=new THREE.Vector3(0,0,1),d=new THREE.Vector3();let i=0;
 L.forEach(([x,y,z,a,h,b,k],j)=>{for(let e=0;e<n[j];e++){const u=1-1.18*(e+.5)/n[j],f=e*2.39996+j,r=Math.sqrt(1-u*u),g=.88+.24*rr();v.set(x+Math.cos(f)*r*a*g,y+h*.2+Math.max(-.14,u)*h*.8*g,z+Math.sin(f)*r*b*g);d.set(Math.cos(f)*r/a+(rr()-.5)*.9,u/h+.35+(rr()-.5)*.7,Math.sin(f)*r/b+(rr()-.5)*.9).normalize();q.setFromUnitVectors(Z,d).multiply(t.setFromAxisAngle(Z,rr()*6.28));o.setMatrixAt(i,m.compose(v,q,w.setScalar(.65+rr()*.6)));o.setColorAt(i++,c.set(TINT[k]).offsetHSL((rr()-.5)*.03,0,(rr()-.5)*.06))}});
 o.castShadow=o.receiveShadow=true;far(200,()=>put(o))};
// knee-high iron posts with a drooping chain, just inside the mall wall
const ROD=new THREE.CylinderGeometry(1,1,1,3,1,true),ROD4=new THREE.CylinderGeometry(1,1,1,4,1,true),UPV=new THREE.Vector3(0,1,0),rod=(a,b,R,g=ROD)=>{const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),e=add(g,iron,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,{s:[R,l,R]});e.quaternion.setFromUnitVectors(UPV,d.normalize())};
export const chain=(x,z0,z1,h)=>{const n=Math.max(1,Math.round((z1-z0)/2.3)),Y=z=>gy(x,z)+h;far(110,()=>{for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;box(.035,.5,.035,iron,x,Y(z)-.08,z);if(i<n){const e=z0+(z1-z0)*(i+1)/n,m=(z+e)/2,p=[x,Y(m)+.24,m];rod([x,Y(z)+.38,z],p,.012);rod(p,[x,Y(e)+.38,e],.012)}}})};
// slatted park bench on slim iron frames; you sit facing +z turned by ry
export const seatB=(x,z,ry,L)=>{const y=gy(x,z),p=M4(x,z,ry);for(let i=0;i<5;i++)box(L,.035,.075,woodD,...p(0,y+.43,-.17+i*.095),{ry});for(let i=0;i<4;i++)box(L,.075,.03,woodD,...p(0,y+.53+i*.1,-.25-i*.032),{ry,rx:-.3});
 const n=Math.round(L/1.2);for(let i=0;i<=n;i++){const u=(i/n-.5)*(L-.24);rod(p(u,y,.2),p(u,y+.43,.17),.022,ROD4);rod(p(u,y,-.3),p(u,y+.44,-.22),.022,ROD4);rod(p(u,y+.44,-.24),p(u,y+.92,-.39),.02,ROD4);box(.04,.025,.42,iron,...p(u,y+.4,-.01),{ry});if(i===0||i===n){box(.045,.03,.44,iron,...p(u,y+.65,-.04),{ry});rod(p(u,y+.43,.17),p(u,y+.66,.17),.016,ROD4)}}
 const a=p(-L/2,0,-.3),b=p(L/2,0,.25);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[2],b[2]),Math.max(a[2],b[2]),y-.5,y+.5)};
