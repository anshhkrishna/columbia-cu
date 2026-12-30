// The Hamilton Hall end of South Field: the frontispiece, the Hamilton statue plinth and the Van Amringe rotunda
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // ---- Hamilton statue plinth
 {const x=96,z=49.5;lathe([[.001,0],[1.3,0],[1.3,.3],[.95,.4],[.85,1.6],[1.05,1.75],[1.05,1.9],[.001,1.9]],gran,x,-2.3,z,4).rotation.y=Math.PI/4;solid(x-1,x+1,z-1,z+1,-3,3)}
 // ---- Van Amringe memorial rotunda
 cols([0,1,2,3,4,5,6,7,8,9].map(i=>[96+2.7*Math.cos(i*.6283),93+2.7*Math.sin(i*.6283)]),.22,3.4,lime,-2.3);lathe([[2.4,0],[3.1,0],[3.1,.4],[3.35,.45],[3.35,.65],[2.9,.7],[2.6,1.2],[2,1.75],[1,2.2],[.001,2.35]],lime,96,1.1,93,48)
 // ---- Hamilton Hall frontispiece (faces South Field)
 front(96,46.9,1,{L:-2.3,w:17,base:5.2,h:9.6,n:4,name:'· HAMILTON ·'});
}
