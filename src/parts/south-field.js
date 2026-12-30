// South Field and College Walk lawns: the Sundial and the post-and-chain round the lawns
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // ---- Sundial
 lathe([[.001,0],[3.6,0],[3.6,.18],[3.2,.18],[3.2,.4],[2,.42],[1.9,.55],[1.7,.6],[1.62,1.25],[1.8,1.35],[1.8,1.5],[.001,1.52]],gran,9.5,-1.1,18.5);solid(8,11,17,20,-2,.3);
 // ---- post and chain around the lawns
 {const PO=[],CH=[];const run=(pts,step=2.6)=>{for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],len=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(len/step));for(let i=0;i<=n;i++){const x=a+(c-a)*i/n,z=b+(d-b)*i/n;PO.push([x,z]);if(i<n){const x2=a+(c-a)*(i+1)/n,z2=b+(d-b)*(i+1)/n;for(let q=0;q<8;q++){const t0=q/8,t1=(q+1)/8,sag=t=>.72-.26*4*t*(1-t);CH.push([x+(x2-x)*t0,sag(t0),z+(z2-z)*t0,x+(x2-x)*t1,sag(t1),z+(z2-z)*t1])}}}}};
  for(const[a,b]of[[-95.6,4.6],[14.4,119.6]])for(const[e,f]of[[-3.6,2.7],[9.9,15.6]])run([[a,e],[b,e],[b,f],[a,f],[a,e]]);run([[4.8,31.8],[13.1,31.8],[13.1,91.8],[4.8,91.8],[4.8,31.8]]);
  const ok=PO;inst(new THREE.CylinderGeometry(.035,.045,.85,8),iron,ok.map(p=>[p[0],groundAt(p[0],p[1]).h+.42,p[1]]));inst(new THREE.SphereGeometry(.06,10,8),iron,ok.map(p=>[p[0],groundAt(p[0],p[1]).h+.9,p[1]]));const P=[];for(const c of CH){const y=groundAt(c[0],c[2]).h;P.push(c[0],y+c[1],c[2],c[3],y+c[4],c[5])}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));scene.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#16181a'})))}
}
