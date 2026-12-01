// Step 1 of the data build. Turns the raw map data in raw/ into raw/world.json.
// Coordinates: metres, turned 29 degrees to match the street grid. +x is east, -z is north,
// y=0 is College Walk (42 m above sea level).
import fs from 'fs';
const rd=f=>JSON.parse(fs.readFileSync(new URL('../raw/'+f,import.meta.url)));
const osm=rd('osm.json').elements,nyc=rd('bld.geojson').features,cen=rd('trees.json');
const L0=40.8075,O0=-73.9625,kx=111320*Math.cos(L0*Math.PI/180),ky=110990,a=29*Math.PI/180,C=Math.cos(a),S=Math.sin(a);
const r1=v=>Math.round(v*10)/10;
const P=(lo,la)=>{const e=(lo-O0)*kx,n=(la-L0)*ky;return[r1(e*C-n*S),r1(-(e*S+n*C))]};
const inside=([x,z],r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[ax,az]=r[i],[bx,bz]=r[j];if((az>z)!=(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)c=!c}return c};
const area=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
const centroid=r=>{const A=area(r);if(Math.abs(A)<.5)return r[0];let x=0,z=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const k=r[j][0]*r[i][1]-r[i][0]*r[j][1];x+=(r[j][0]+r[i][0])*k;z+=(r[j][1]+r[i][1])*k}return[x/6/A,z/6/A]};
const simp=(p,t)=>{if(p.length<3)return p;let m=0,k=0;const[a,b]=[p[0],p.at(-1)],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);for(let i=1;i<p.length-1;i++){const d=L<1e-6?Math.hypot(p[i][0]-a[0],p[i][1]-a[1]):Math.abs(dx*(p[i][1]-a[1])-dz*(p[i][0]-a[0]))/L;if(d>m){m=d;k=i}}return m>t?[...simp(p.slice(0,k+1),t).slice(0,-1),...simp(p.slice(k),t)]:[a,b]};
const line=e=>e.geometry.map(g=>P(g.lon,g.lat));
const ring=r=>{r=simp(r,.25);if(r.length>1&&Math.hypot(r[0][0]-r.at(-1)[0],r[0][1]-r.at(-1)[1])<.3)r=r.slice(0,-1);return r};
const rings=e=>e.type=='way'?[line(e)]:(()=>{ // stitch relation outers
  let w=(e.members||[]).filter(m=>m.role=='outer'&&m.geometry).map(line),out=[];
  while(w.length){let c=w.shift();for(let g=1;g;){g=0;for(let i=0;i<w.length;i++){const e=c.at(-1),s=w[i];const d=(p)=>Math.hypot(p[0]-e[0],p[1]-e[1])<.5;if(d(s[0])){c=c.concat(s.slice(1))}else if(d(s.at(-1))){c=c.concat([...s].reverse().slice(1))}else continue;w.splice(i,1);g=1;break}}out.push(c)}return out})();
const inB=([x,z])=>x>-900&&x<900&&z>-1000&&z<900;
const named=[];for(const e of osm){const t=e.tags||{};if(t.building&&t.name)for(const r of rings(e))if(r.length>3)named.push({n:t.name,t:t.building,r})}
const bld=[],ctl=[];
for(const f of nyc){if(!f.geometry)continue;const p=f.properties,g=+p.ground_elevation*.3048-42;for(const poly of f.geometry.coordinates){let r=ring(poly[0].map(c=>P(c[0],c[1])));if(r.length<3)continue;if(area(r)<0)r.reverse();const A=area(r);if(A<12)continue;const c=centroid(r);if(!inB(c))continue;
  const camp=c[0]>-110&&c[0]<130&&c[1]>-298&&c[1]<166;if(!camp)ctl.push([c[0],c[1],g]);
  const m=named.find(q=>inside(c,q.r));const h=r1((+p.height_roof||20)*.3048);
  bld.push({r,h,g:r1(g),...(m?{n:m.n}:{}),...(camp?{c:1}:{}),y:+p.construction_year||0})}}
// perimeter controls, sampled from kerb elevations
for(const[x,z,y]of[[-125,-313,-2.7],[-125,-230,-1.5],[-125,-150,-.3],[-125,-60,0],[-125,6,0],[-125,40,-.4],[-112,93,-1.4],[-125,130,-2.6],[-125,173,-4],[0,173,-3.9],[58,168,-3.7],[140,173,-3.9],[140,110,-2.3],[140,50,-.6],[140,6,0],[140,-60,-1],[140,-140,-3.5],[140,-220,-6],[140,-313,-9],[0,-313,-5.5],[300,-200,-5],[300,-60,-.5],[300,100,-1],[300,250,-2],[300,-320,-9],[430,-200,-30],[430,0,-28],[430,200,-27],[430,350,-26]])for(let k=0;k<4;k++)ctl.push([x,z,y]);
for(let z=-1000;z<=900;z+=40){ctl.push([-430,z,-24]);for(const x of[-520,-600,-700])ctl.push([x,z,-41])}
const X0=-900,Z0=-1000,ST=10,NX=181,NZ=191,H=[];
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*ST,z=Z0+j*ST;let best=0,v=0;for(const s of[28,90,260]){let w=0,q=0;for(const c of ctl){const d=(c[0]-x)**2+(c[1]-z)**2;if(d<s*s*9){const k=Math.exp(-d/(2*s*s));w+=k;q+=k*c[2]}}if(w>1e-6){const k=(1-best)*Math.min(1,w/.6);v+=k*q/w;best+=k}if(best>.99)break}H.push(Math.round((best?v/best:-30)*10)/10)}
const roads=[],areas=[],trees=[],pts=[];
const W={motorway:14,primary:13,secondary:15,tertiary:11,residential:9.5,service:5,pedestrian:9,primary_link:7,secondary_link:7,motorway_link:7,footway:2.6,path:2,cycleway:3,steps:3};
for(const e of osm){const t=e.tags||{};
 if(e.type=='node'){const p=P(e.lon,e.lat);if(!inB(p))continue;if(t.natural=='tree')trees.push(p);else pts.push({p,n:t.name||'',k:t.tourism||t.historic||t.amenity||t.railway});continue}
 if(t.highway&&e.type=='way'&&e.geometry&&!/yes/.test(t.area||'')&&t.tunnel!='yes'){const l=simp(line(e),.3);if(l.some(inB)&&W[t.highway])roads.push({k:t.highway,w:parseFloat(t.width)||W[t.highway],l,s:t.footway||'',n:t.name&&/Broadway|Amsterdam|Street|Drive|Claremont/.test(t.name)?t.name:undefined})}
 const k=t.landuse=='grass'||t.leisure=='park'||t.leisure=='garden'||t.landuse=='recreation_ground'||t.natural=='wood'||t.natural=='grassland'?'g':t.leisure=='pitch'?'p':t.landuse=='flowerbed'?'f':t.area=='yes'&&t.highway?'v':0;
 if(k&&(e.geometry||e.members))for(const r of rings(e)){const q=ring(r);if(q.length>2&&q.some(inB))areas.push({k,r:q,park:t.leisure=='park'?1:0,n:t.name})}}
for(const c of cen){if(c.status!='Alive')continue;const p=P(+c.longitude,+c.latitude);if(inB(p)&&!trees.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<3.5))trees.push(p)}
// scatter in the big parks
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(const A of areas.filter(q=>q.park&&Math.abs(area(q.r))>8000)){const xs=A.r.map(p=>p[0]),zs=A.r.map(p=>p[1]),x0=Math.max(-900,Math.min(...xs)),x1=Math.min(900,Math.max(...xs)),z0=Math.max(-1000,Math.min(...zs)),z1=Math.min(900,Math.max(...zs));for(let i=0,n=(x1-x0)*(z1-z0)/170;i<n;i++){const p=[r1(x0+rnd()*(x1-x0)),r1(z0+rnd()*(z1-z0))];if(inside(p,A.r)&&!trees.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<6)&&!roads.some(R=>R.l.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<4)))trees.push(p)}}
const T=trees.filter(p=>!bld.some(b=>inside(p,b.r)));
fs.writeFileSync(new URL('../raw/world.json',import.meta.url),JSON.stringify({bld,roads,areas,trees:T,pts,hf:{X0,Z0,ST,NX,NZ,H}}));
console.log(bld.length,roads.length,areas.length,T.length,fs.statSync(new URL('../raw/world.json',import.meta.url)).size);
for(const n of['Riverside Church','General Grant National Memorial','Cathedral of Saint John the Divine','Low Memorial Library','Saint Paul\'s Chapel','Earl Hall','Butler Library','Hamilton Hall','Uris Hall','Pupin Hall','Alfred Lerner Hall','Barnard Hall','Milbank Hall','Jerome Greene Hall','Teachers College'])for(const b of bld.filter(b=>b.n==n)){const xs=b.r.map(p=>p[0]),zs=b.r.map(p=>p[1]);console.log(n,b.h,b.g,'x',Math.min(...xs),Math.max(...xs),'z',Math.min(...zs),Math.max(...zs),b.r.length)}
console.log('CW trees',T.filter(p=>Math.abs(p[0])<110&&p[1]>-8&&p[1]<22).map(p=>p.map(Math.round).join()).join(' '));
console.log('unnamed campus',bld.filter(b=>b.c&&!b.n).map(b=>b.h+'@'+centroid(b.r).map(Math.round)).join(' '));
const hh=(x,z)=>H[Math.round((z-Z0)/ST)*NX+Math.round((x-X0)/ST)];console.log('H',[[-125,6],[140,6],[-112,93],[140,-313],[-125,-313],[58,168],[300,0],[430,0],[-430,0],[-560,0]].map(p=>p+':'+hh(...p)).join(' '));
