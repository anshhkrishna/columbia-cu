// Uris Hall and the Curl
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // Curl: a thick steel slab rolled over itself
 {const sh=new THREE.Shape();const N=60,ro=2.1,ri=1.05;for(let i=0;i<=N;i++){const a=-1.1+i/N*4.9,r=ro+i/N*.5;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}for(let i=N;i>=0;i--){const a=-1.1+i/N*4.9,r=ri+i/N*.5;sh.lineTo(Math.cos(a)*r,Math.sin(a)*r)}const g=new THREE.ExtrudeGeometry(sh,{depth:1.7,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,curveSegments:8});g.translate(0,0,-.85);add(g,plain('#14120f',.5,.4,'curl'),10,6.5,-152,{ry:.5})}
 solid(8,12,-153.5,-150.5,4,7);
 // ---- Uris glass slot
 {const L=4.3;box(9,13,.5,plain('#10201c',.1,0,'ug'),10,L+4.5,-167);for(let i=0;i<=8;i++)box(.18,13,.3,copper,5.5+i*1.125,L+4.5,-166.7);for(let i=0;i<=8;i++)box(9,.14,.3,copper,10,L+4.6+i*1.6,-166.7);box(10,4,.5,glass,10,L,-167);for(let i=0;i<4;i++)box(24,.16*(4-i),.5,step,10,L,-164.8+i*-.45)}
}
