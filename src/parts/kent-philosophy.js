// Kent Hall, Philosophy Hall and the Thinker's plinth
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // ---- the Thinker's plinth
 {box(1.9,.3,1.9,gran,106.5,4.3,-57);box(1.5,1.3,1.5,gran,106.5,4.6,-57);solid(105.6,107.4,-57.9,-56.1,3,8);}
 // ---- Kent entrance
 portico(96.5,-30.5,Math.PI,{L:4.3,w:15.5,h:11.2,name:'KENT'});
 // Philosophy: tall arched portal with iron fan and oak doors
 {const L=4.3,x=109.3,z=-57;const A=(r0,h,m,off)=>{const s=new THREE.Shape();s.moveTo(-r0,0);s.lineTo(-r0,h);s.absarc(0,h,r0,Math.PI,0,true);s.lineTo(r0,0);add(new THREE.ShapeGeometry(s,36),m,x-off,L+.3,z,{ry:-Math.PI/2})};A(2.9,6.2,lime,.12);A(2.1,6.2,stone(3,'#1d2a3a',{k:.3}),.2);A(1.75,6.2,glass,.26);box(.12,2.9,3.4,wood2,x-.36,L+.3,z);for(const s of[-.85,.85])box(.1,1.5,1.2,glass,x-.42,L+1.5,z+s);box(.14,.35,4.2,stone(3,'#1d2a3a',{k:.3}),x-.34,L+3.3,z);for(let i=0;i<9;i++){const a=i/8*Math.PI;add(new THREE.BoxGeometry(.08,1.7,.08),iron,x-.36,L+6.5+Math.sin(a)*.9,z+Math.cos(a)*.9,{rx:Math.PI/2-a})}add(new THREE.TorusGeometry(2.5,.4,10,40,Math.PI),lime,x-.2,L+6.5,z,{ry:-Math.PI/2});box(.9,1.1,1,lime,x-.4,L+9,z);solid(x-.4,x+.4,z-3,z+3,L-1,L+9)}
}
