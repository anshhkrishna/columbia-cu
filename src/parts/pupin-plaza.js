// Pupin Plaza: the planters and the sunken court of the Dodge gym
import {THREE,scene,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,M4,cols,pedi,balus,entab,lines,sign,decal,portico,front,rail,fence,lamps,bench,hedge,put,far,fwall,fring,froof,fblock,lime,gran,smooth,step,tile,brick,glass,dkb,copper,bronze,iron,dark,water,wood,wood2,globe,alu,concrete,hedgeM,bluestone,stone,plain,pmat,addSolid,slabs,terrain,groundAt,PLANTERS} from '../kit.js';
export default function build(){
 // ---- Pupin Plaza planters: a low stone seat wall round each raised lawn
 for(const[x0,z0,x1,z1]of PLANTERS){const y=4.3,h=.46;box(x1-x0,h,.5,step,(x0+x1)/2,y,z0+.25);box(x1-x0,h,.5,step,(x0+x1)/2,y,z1-.25);box(.5,h,z1-z0,step,x0+.25,y,(z0+z1)/2);box(.5,h,z1-z0,step,x1-.25,y,(z0+z1)/2);solid(x0,x1,z0,z1,y-1,y+h)}
 // ---- Dodge Physical Fitness Center: the gym is underground; its doors open off a court one level below the plaza
 {const y=.3,Y=4.3,x=-80,gz=-228.5;box(.3,3.4,11,dark,x+.15,y,gz);for(let i=0;i<=6;i++)box(.12,3.4,.12,iron,x+.36,y,gz-5.4+i*1.8);for(const h of[0,2.2,3.3])box(.12,.1,10.9,iron,x+.36,y+h,gz);for(let i=0;i<6;i++)box(.06,i===2||i===3?2.15:3.3,1.62,glass,x+.33,y+.05,gz-4.5+i*1.8);
  box(2.6,.22,11.6,smooth,x+1.3,y+3.45,gz);box(.5,.6,11.6,gran,x+.25,y+3.67,gz);sign(['DODGE','PHYSICAL','FITNESS','CENTER'],9.6,.42,x+.52,y+3.97,gz,Math.PI/2,84);solid(x-1,x+.4,gz-5.6,gz+5.6,y-1,Y);
  // iron railing round the court at plaza level, open at the head of the stair
  const rail=(x0,z0,x1,z1)=>{const len=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(-(z1-z0),x1-x0);for(const h of[.5,1.05])box(len,.05,.05,iron,(x0+x1)/2,Y+h,(z0+z1)/2,{ry});for(let t=0;t<=len+.01;t+=len/Math.round(len/1.5))cyl(.025,.025,1.08,iron,x0+(x1-x0)*t/len,Y,z0+(z1-z0)*t/len,8);addSolid([[Math.min(x0,x1)-.1,Math.min(z0,z1)-.1],[Math.max(x0,x1)+.1,Math.min(z0,z1)-.1],[Math.max(x0,x1)+.1,Math.max(z0,z1)+.1],[Math.min(x0,x1)-.1,Math.max(z0,z1)+.1]],Y-.5,Y+1.1)};
  rail(-80,-235.6,-56,-235.6);rail(-55.9,-232,-55.9,-222);rail(-80.1,-232,-80.1,-222)}
}
