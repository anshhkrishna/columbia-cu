// Butler Library
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // ---- Butler Library
 {const L=-2.3,bs=stone(1,'#a9a093',{k:.45,bump:.4,flood:.1}),bz=112.4,cx=10.1;
  box(80.4,7.6,50.6,bs,cx,L,137.9);box(81,.5,51.2,bs,cx,L+7.1,137.9);box(81,1.1,51.2,bs,cx,L,137.9);
  box(80.2,12.4,42,bs,cx,L+7.6,133.6);box(70.4,4.8,43,bs,cx,L+22.3,142);
  for(const s of[-1,1]){const px=cx+s*34.8;box(10.6,14.2,41.6,bs,px,L+7.6,133.6);entab(px-5.3,px+5.3,112.4,154.2,L+19.4,.85,bs);box(8.6,10.6,.25,brick,px,L+8.6,bz-.06);box(3.9,9,.4,bs,px,L+8.6,bz-.1);const sh=new THREE.Shape();sh.moveTo(-1.25,0);sh.lineTo(-1.25,4.6);sh.absarc(0,4.6,1.25,Math.PI,0,true);sh.lineTo(1.25,0);add(new THREE.ShapeGeometry(sh,24),glass,px,L+9.2,bz-.34,{ry:Math.PI});add(new THREE.BoxGeometry(2.6,.7,.12),bs,px,L+11.9,bz-.38);add(new THREE.BoxGeometry(.14,6,.1),bs,px,L+12,bz-.38);box(8.6,2.6,.25,brick,px,L+16.2,bz-.06);for(const q of[-.75,.75]){box(1.2,2,.1,glass,px+q,L+16.5,bz-.25)}box(3.4,2.5,.2,bs,px,L+16.2,bz-.1);box(1.7,2.7,.2,glass,px,L+2.2,bz-.26);box(2.2,3.2,.12,bs,px,L+2,bz-.22)}
  // colonnade: fourteen columns before tall dark windows
  box(57.6,12.4,.4,glass,cx,L+7.6,bz+.05);box(62,1.7,2.4,bs,cx,L+6.6,bz-.9);for(const s of[-1,1])box(3,11.6,1.6,bs,cx+s*30,L+7.8,bz-.5);
  const X=range(cx-24.8,cx+24.8,14);cols(X.map(v=>[v,bz-.95]),.74,11.1,bs,L+8.2);
  for(let i=0;i<13;i++){const v=(X[i]+X[i+1])/2;for(let k=-2;k<=2;k++)box(.07,10.2,.1,dark,v+k*.42,L+8.9,bz-.2);for(let k=0;k<12;k++)box(2.2,.07,.1,dark,v,L+9.2+k*.85,bz-.2);box(2.9,1.1,.5,bs,v,L+8.2,bz-.3);box(.9,.85,.1,glass,v,L+8.3,bz-.6)}
  entab(cx-31.4,cx+31.4,bz-1.9,bz+4,L+19.2,1.02,bs);lines(['HOMER · HERODOTUS · SOPHOCLES · PLATO · ARISTOTLE · DEMOSTHENES · CICERO · VERGIL'],46,.95,cx,L+20.85,bz-1.97,Math.PI,60);
  box(59.6,4.3,8,bs,cx,L+22.2,bz+4.2);box(60.2,.4,8.4,bs,cx,L+26.2,bz+4.2);for(let i=0;i<15;i++){const v=cx-26.6+i*3.8;box(1.25,2.3,.1,glass,v,L+23.1,bz+.14);box(1.7,2.8,.08,bs,v,L+22.9,bz+.17)}
  box(62,4.6,37,bs,cx,L+26.6,138.4);for(let i=0;i<15;i++){const v=cx-27.3+i*3.9;box(1.2,1.5,.1,glass,v,L+28.4,119.84)}box(63,.5,38,copper,cx,L+31.2,138.4);const A=[];for(let q=-31;q<=31;q+=.9){A.push([cx+q,L+31.9,119.6],[cx+q,L+31.9,157.2])}inst(new THREE.ConeGeometry(.26,.55,5),copper,A);box(19.5,5,8,bs,cx+2.2,L+31.6,141.5);
  for(let i=0;i<12;i++){const v=cx-24.6+i*4.5;if(Math.abs(v-cx)<3.4)continue;box(1.7,2.7,.2,glass,v,L+2.2,bz-.26);box(2.2,3.2,.12,bs,v,L+2,bz-.22)}
  box(5,6,.9,bs,cx,L,bz-.5);box(2.6,4.2,.3,dark,cx,L+1.5,bz-.95);box(1,3,.1,glass,cx-.6,L+1.8,bz-1.12);box(1,3,.1,glass,cx+.6,L+1.8,bz-1.12);pedi(5.4,.9,.9,bs,cx,L+6,bz-.5);for(const s of[-1,1]){cyl(.12,.12,1.8,iron,cx+s*4.4,L+4.4,bz-.5,8);cyl(.28,.18,.9,iron,cx+s*4.4,L+4.8,bz-.5,10)}
  for(const[a,b,sx]of[[-29.9,150,-1],[50.1,150,1]])for(let q=118;q<152;q+=4.3)for(const h of[2.2,9.4,14.6]){box(.16,h>3?3.6:2.6,1.6,glass,a,L+h,q)}
  for(let i=0;i<17;i++)for(const h of[2.2,9.4,14.6,19.6])box(1.6,h>3?3.2:2.6,.16,glass,cx-34+i*4.25,L+h,163.2);
  // stone cheek blocks either side of the steps, each with a lamp
  for(const s of[-1,1]){const x=cx+s*12.9;box(1.5,2.1,4.6,bs,x,L,104.4);box(1.8,.22,4.9,bs,x,L+2.1,104.4);box(1.5,2.1,5.9,bs,x,L,109.6);solid(x-.75,x+.75,102.1,112.4,L-1,L+2.2);cyl(.07,.1,1.9,iron,x,L+2.3,103.4,10);add(new THREE.SphereGeometry(.24,16,12),pmat('globe',{params:{color:'#e9e4d6',roughness:.35},body:'gE=vec3(1.,.74,.42)*uNight*3.2;'}),x,L+4.4,103.4)}addSolid([[-30.2,112.2],[50.4,112.2],[50.4,163.4],[-30.2,163.4]],L-8,L+32);solid(-21.4,41.6,110.4,112.4,L-2,L+22)}
}
