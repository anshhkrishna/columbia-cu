// Upper campus, west side: Dodge Hall's entrance and Earl Hall's pediment
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // ---- Dodge entrance
 portico(-76,-28.0,Math.PI,{L:4.3,w:15.5,h:11.2,arch:1,name:'DODGE'});
 // ---- Earl pediment
 {const L=4.3;cols(range(-103.6,-91.8,4).map(v=>[-54.9,v]),.6,9.4,lime,L,{side:1});box(1.6,1.7,14.4,lime,-55.2,L+9.4,-97.7);pedi(14.6,3.4,1.5,brick,-55.2,L+11.2,-97.7,Math.PI/2);pedi(15.6,3.8,1.2,lime,-55.4,L+11.05,-97.7,Math.PI/2)}
}
