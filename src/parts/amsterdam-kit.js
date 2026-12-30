// Shared pieces for the Amsterdam Avenue part (amsterdam.js, amsterdam-street.js): the street's measurements, paint that lies on
// the slope of the road, and one texture sheet each for road stencils, printed signs and lit panels.
// Positions are measured from the 2024 aerial photo and OpenStreetMap; signals, lamps and poles follow photographs of 2014, 2022 and later on Commons.
import {THREE,add,stone,terrain} from '../kit.js';
// kerbs. The survey puts them at 133.6 and 151.8; they are drawn a little closer in so that the lamps and parked cars main.js makes stand on the right side of them.
export const KW=134.5,KE=151.3,WW=128,EE=158;
// lanes, west to east: parking, southbound bikes, southbound, turn lane or striped median, northbound, bikes, parking
export const B0=137.25,B1=138.3,YA=141.2,YB=144.2,N0=147.1,N1=148.2;
// side streets: [name, z of north kerb, z of south kerb, opens west, opens east, traffic W>E 1 or E>W -1 or both 0]
export const ST=[['W 121 ST',-402.7,-393.2,1,1,-1],['W 120 ST',-323,-303.7,1,1,0],['W 119 ST',-243.3,-234.6,0,1,-1],['W 118 ST',-163.8,-156.2,0,1,1],['W 116 ST',-1,14.2,0,1,0],['W 115 ST',87.1,96,0,1,1],['W 114 ST',167.5,177.1,1,1,1],['W 113 ST',247.1,257.1,1,1,-1],['W 112 ST',327,336.3,1,0,1]];
// crosswalks over the avenue: [z0, z1 at the west kerb, z0, z1 at the east kerb]
export const XW=[[-407.4,-403.4],[-392.8,-388.8],[-328.3,-323],[-303.2,-297.7],[-246.9,-242.7],[-231.5,-226.7,-234,-229.2],[-168.3,-164],[-154.4,-150],[-93.9,-90.2],[-8.3,-2.1],[15.8,20.7],[83.3,87.5],[96.9,101.3],[163.1,167.1],[177.7,182.3],[242.9,247.1],[257.9,262.5],[322,326.2],[336.2,340]];
// the fall of the avenue. The survey terrain is smeared by cellars and back yards; this is its centre line, smoothed
const PT=[[-425,-19.4],[-410,-18.8],[-400,-18.2],[-390,-17.5],[-380,-16.7],[-370,-15.9],[-360,-15.1],[-350,-14.4],[-340,-13.7],[-330,-13],[-320,-12.3],[-310,-11.65],[-300,-11],[-290,-10.3],[-280,-9.65],[-270,-9],[-260,-8.3],[-250,-7.6],[-240,-6.9],[-230,-6.25],[-220,-5.65],[-210,-5.1],[-200,-4.55],[-190,-4.05],[-180,-3.5],[-170,-2.95],[-160,-2.4],[-150,-1.9],[-140,-1.35],[-130,-.85],[-120,-.45],[-110,-.3],[-105,-.4],[-100,-.65],[-95,-1],[-90,-1.35],[-27,-1.4],[-20,-1.2],[-10,-1.1],[0,-1.15],[10,-1.25],[20,-1.5],[30,-1.95],[40,-2.25],[50,-2.5],[60,-2.8],[70,-3.05],[80,-3.25],[90,-3.4],[100,-3.55],[120,-3.7],[140,-3.8],[160,-3.75],[170,-3.55],[180,-3.3],[190,-3.1],[200,-2.9],[210,-2.7],[220,-2.7],[230,-2.85],[240,-3.05],[250,-3.4],[260,-4.1],[270,-4.85],[280,-5.5],[290,-6.05],[300,-6.55],[310,-7.2],[320,-8],[330,-8.8],[340,-9.7]];
export const fall=z=>{let i=0;while(i<PT.length-2&&PT[i+1][0]<z)i++;const[a,p]=PT[i],[b,q]=PT[i+1];return p+(q-p)*Math.max(0,Math.min(1,(z-a)/(b-a)))};
export const Y=(x,z)=>terrain(x,z);
// ---- flat work. sheet(m,lift) collects four-cornered patches and lays them on the terrain; done() turns them into meshes, one per 64 m of street.
export const lay=(m,lift=.03)=>{const C=new Map(),get=z=>{const k=Math.floor(z/64);let c=C.get(k);if(!c)C.set(k,c={o:k*64+32,P:[],N:[],U:[],I:[]});return c};
 // corners a b c d in order round the patch; uv [u0,v0,u1,v1] runs a->b and a->d; rise lifts the a-b edge
 const q=(a,b,c,d,uv=[0,0,1,1],st=1.25,rise=0)=>{const D=(p,r)=>Math.hypot(p[0]-r[0],p[1]-r[1]),nu=Math.max(1,Math.ceil(D(a,b)/st)),nv=Math.max(1,Math.ceil(D(a,d)/st)),G=get((a[1]+c[1])/2),b0=G.P.length/3;
  const flip=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,x=(a[0]*(1-s)+b[0]*s)*(1-t)+(d[0]*(1-s)+c[0]*s)*t,z=(a[1]*(1-s)+b[1]*s)*(1-t)+(d[1]*(1-s)+c[1]*s)*t;G.P.push(x-143,Y(x,z)+lift+rise*(1-t),z-G.o);G.N.push(0,1,0);G.U.push(uv[0]+(uv[2]-uv[0])*s,uv[1]+(uv[3]-uv[1])*t)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=b0+j*(nu+1)+i,l=k+nu+1;flip?G.I.push(k,l,k+1,k+1,l,l+1):G.I.push(k,k+1,l,k+1,l+1,l)}};
 return{q,r:(x0,z0,x1,z1,uv,st)=>q([x0,z0],[x1,z0],[x1,z1],[x0,z1],uv,st),
  // a line of width w through points
  l:(P,w)=>{for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L*w/2,nz=(b[0]-a[0])/L*w/2;q([a[0]+nx,a[1]+nz],[a[0]-nx,a[1]-nz],[b[0]-nx,b[1]-nz],[b[0]+nx,b[1]+nz])}},
  // a dashed line along the avenue at x
  d:(x,z0,z1,w,on,off)=>{for(let z=z0;z<z1-.2;z+=on+off)q([x-w/2,z],[x+w/2,z],[x+w/2,Math.min(z1,z+on)],[x-w/2,Math.min(z1,z+on)])},
  disc:(x,z,r)=>{for(let i=0;i<8;i++){const y0=-r*Math.cos(i*Math.PI/8),y1=-r*Math.cos((i+1)*Math.PI/8),h=y=>Math.sqrt(Math.max(.0004,r*r-y*y));q([x-h(y0),z+y0],[x+h(y0),z+y0],[x+h(y1),z+y1],[x-h(y1),z+y1])}},
  done:()=>{for(const c of C.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(c.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(c.N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(c.U,2));g.setIndex(c.I);add(g,m,143,0,c.o,{noShadow:true})}}}};
export const over=(m,k=2)=>{m.polygonOffset=true;m.polygonOffsetFactor=-k;m.polygonOffsetUnits=-k;return m};
// ---- a sheet of small pictures sharing one texture. cell(w,h,draw) returns its uv box; panel(cell,...) hangs it on a wall facing +z turned by ry
export const atlas=(S,o={})=>{const c=document.createElement('canvas');c.width=S;const T=c.height=o.H||S;const g=c.getContext('2d');let x=2,y=2,row=0;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const m=new THREE.MeshStandardMaterial({map:t,roughness:.6,transparent:!!o.alpha,depthWrite:!o.alpha});if(o.glow){m.emissiveMap=t;m.emissive=new THREE.Color('#ffffff');m.emissiveIntensity=o.glow}
 const cell=(w,h,draw)=>{if(x+w+2>S){x=2;y+=row+4;row=0}if(y+h+2>T)throw new Error('amsterdam: sign sheet full');g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();draw(g,w,h);g.restore();const e=.75,uv=[(x+e)/S,1-(y+h-e)/T,(x+w-e)/S,1-(y+e)/T];x+=w+4;row=Math.max(row,h);return uv};
 const panel=(uv,w,h,X,Y0,Z,ry=0,q={})=>{const G=new THREE.PlaneGeometry(w,h),a=G.attributes.uv;for(let i=0;i<4;i++)a.setXY(i,uv[a.getX(i)>.5?2:0],uv[a.getY(i)>.5?3:1]);return add(G,m,X,Y0,Z,{ry,noShadow:true,...q})};
 return{cell,panel,m,g}};
export const text=(g,t,x,y,px,col,o={})=>{g.fillStyle=col;g.font=`${o.weight||'bold'} ${px}px ${o.font||"'Highway Gothic','Arial Narrow',Arial,Helvetica,sans-serif"}`;g.textAlign=o.align||'center';g.textBaseline='middle';g.fillText(t,x,y,o.max||9999)};
