// Claremont Avenue, West 116th Street from Broadway to the Paterno, West 119th and 120th Streets beside Barnard,
// and the apartment houses on them: Barnard's 600, 616 and 620 West 116th, Elliott Hall and 47 Claremont,
// Columbia's row at 15 to 39 Claremont, Casa Hispánica and the foot of the Interchurch Center.
// Dates, architects, materials and what survives on each front are from the Landmarks Commission's
// Morningside Heights Historic District report (LP-2584, 2017). Positions are from the survey outlines and the 2024 aerial photo.
import {toCreasedNormals,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {U} from '../mats.js';
import {THREE,add,box,cyl,sphere,lathe,prism,tube,bar,solid,inst,range,lines,decal,far,fwall,froof,lime,gran,smooth,step,glass,dkb,copper,iron,dark,wood,wood2,globe,alu,concrete,bluestone,stone,plain,pmat,addSolid,inside,terrain,groundAt} from '../kit.js';

// ---- street levels. 116th falls ten metres from Broadway to Riverside Drive; Claremont is nearly level.
const tab=(T,x0,st)=>x=>{const u=Math.max(0,Math.min(T.length-1.001,(x-x0)/st)),i=u|0;return T[i]+(T[i+1]-T[i])*(u-i)};
const H116=tab([-10.4,-9.9,-9.4,-8.9,-8.3,-7.8,-7.4,-7.1,-6.8,-6.7,-6.5,-6.4,-6.2,-5.9,-5.6,-5.3,-5.1,-4.7,-4.4,-4,-3.7,-3.4,-3.1,-2.9,-2.7,-2.6],-275,5);   // by x, along the crown
const HCL=tab([-7.8,-7,-5.7,-5.2,-5.8,-6.4,-6.1,-5.6,-5.4,-5.3,-5.3,-5.2,-5.2,-5.1,-5.2,-5.6,-5.7,-5.5,-5,-4.8,-4.9,-5.2,-5.3,-5.4,-5.5,-5.5,-5.6,-5.7,-5.8,-5.9,-5.9,-6,-6.2,-6.3,-6.4,-7.1],-335,10); // by z, along the Barnard kerb
// The survey terrain smears the low back yards across the sidewalks. Make each street flat from kerb to house front.
export const level=(()=>{const L=[];
 for(let x=-270;x<=-155;x+=5)L.push([x-.1,9.9,x+.1,25.1,H116(x)]);                 // 116th: south half of the roadway and the south sidewalk
 for(let z=-260;z<=-50;z+=5)L.push([-240.1,z-.1,-224.9,z+.1,HCL(z)]);              // Claremont: west sidewalk and roadway
 const yS={'-255':-8.5,'-250':-7.9,'-245':-7.5,'-240':-7.1,'-235':-6.8,'-230':-6.6,'-225':-6.4},yN={'-255':-6.9,'-250':-6.6,'-245':-6.3,'-240':-5.9,'-235':-5.9,'-230':-5.9,'-225':-5.9};
 for(let z=-45;z<=-15;z+=5)for(let x=-255;x<=-225;x+=5){const t=(-10-z)/35;L.push([x-.1,z-.1,x+.1,z+.1,yS[x]+(yN[x]-yS[x])*t])} // the fork down to 116th
 for(let z=-225;z<=-50;z+=5)for(const x of[-260,-255,-250,-245])L.push([x-.1,z-.1,x+.1,z+.1,HCL(z)]);       // under the Claremont houses and in their courts
 return L})();

// ---- brick. Linear colours for the window shader.
const cW=[.5,.475,.42],cBe=[.46,.41,.325],cBl=[.5,.44,.33],cR=[.235,.092,.066],sW=[.4,.36,.29],sR=[.2,.09,.066];
// ---- the houses. r outline, top roof, S storeys, B storeys of rusticated limestone, c brick, s side-wall brick (alt 1 = buff),
// F street fronts (a,b = ends; ent = kind of doorway; num = numerals over the door), corn 1 = bracketed cornice survives, 2 = plain metal one, 0 = removed
const WR=[.44,.43,.4],GR=[.3,.29,.27]; // white and grey roof membranes, by the aerial photo
const BLD=[
 // 600 West 116th Street, "The Rexor" (Gaetan Ajello, 1911-12): white brick, shops on Broadway, cornice gone. Barnard residence hall since 1971.
 {n:600,st:1,r:[[-153.7,22.6],[-153.5,53],[-164.2,53],[-164.2,50.2],[-178.1,50.2],[-178.1,40.4],[-170.3,40.4],[-170.3,36.1],[-170.9,36.1],[-170.9,34.2],[-180.8,34.3],[-180.8,22.7]],top:37.9,S:12,B:2,c:cW,s:sW,al:1,sd:13.5,bay:2.95,arch:1,corn:0,L:-3.3,
  F:[{a:[-180.8,22.7],b:[-153.7,22.6],ent:'seg',num:'600',flag:1,bal:[3,6,9]},{a:[-153.7,22.6],b:[-153.5,53],shop:1,bal:[3,6,9]}],bk:[[-167.5,34.6,8.9,7.2,41]],tank:[[-172,43.4]],rc:[.15,.15,.15]},
 // 606, "The Broadview" (Schwartz & Gross, 1907-08): beige brick, twelve storeys, metal cornice stripped of its brackets
 {n:606,st:1,r:[[-206.7,22.8],[-183.8,22.7],[-183.8,31.9],[-188.7,32],[-188.7,41.5],[-183.7,41.5],[-183.6,47.7],[-206.6,47.8],[-206.7,41.1],[-202.2,41.1],[-202.2,35.1],[-200.5,35.1],[-200.6,32.1],[-206.7,32.1]],top:34.8,S:12,B:2,c:cBe,s:sW,al:1,sd:37,bay:3,arch:1,corn:2,
  F:[{a:[-206.7,22.8],b:[-183.8,22.7],ent:'seg',num:'606',bal:[2,5,8],ped:1}],bk:[[-191.8,39.7,6.7,3.5,38]],tank:[[-192.6,30]],rc:WR},
 // 610, "The Westerfield" (Schwartz & Gross, 1908): its ten-storey twin in blonde brick
 {n:610,st:1,r:[[-206.7,22.8],[-206.7,30.9],[-209.2,30.9],[-209.2,48],[-219.4,48],[-219.4,31],[-221.9,31],[-222,22.8]],top:26,S:10,B:2,c:cBl,s:sW,al:1,sd:40,bay:3,arch:1,corn:2,
  F:[{a:[-222,22.8],b:[-206.7,22.8],ent:'seg',num:'610',bal:[2,5],ped:1}],bk:[[-212.8,39.8,6,5,29.4]],tank:[[-211.8,34.6]],rc:WR},
 // 616, built as "The Fiora-Ville" (Schwartz & Gross for the Paterno brothers, 1906-07): red brick, two-storey arched door, cornice gone. Barnard since 1962.
 {n:616,st:1,r:[[-229.7,22.9],[-229.7,30.7],[-235.4,30.7],[-235.4,33.5],[-234.2,33.5],[-234.2,39.9],[-229.7,39.9],[-229.6,47.7],[-252.3,47.8],[-252.4,39.9],[-247.6,39.9],[-247.6,33.5],[-246.3,33.5],[-246.3,30.7],[-252.4,30.8],[-252.4,22.9]],top:26.4,S:10,B:2,c:cR,s:sR,al:0,sd:17,bay:3,arch:1,corn:0,
  F:[{a:[-252.4,22.9],b:[-229.7,22.9],ent:'arch2',num:'616',flag:1,bal:[2,5,7]}],bk:[[-246.1,37.8,3.7,2.5,29.5]],tank:[[-237.9,35.5]],rc:GR},
 // 620, its twin "The Paterno" of 1907, later Porter Arms. Barnard since 1966.
 {n:620,st:1,r:[[-252.4,22.9],[-252.4,30.8],[-258.4,30.8],[-258.4,33.4],[-257,33.4],[-257,39.9],[-252.4,39.9],[-252.3,47.8],[-275.2,47.9],[-275.2,40],[-270.6,39.9],[-270.6,33.4],[-269.3,33.4],[-269.3,30.7],[-275.2,30.8],[-275.3,23]],top:24.3,S:10,B:2,c:cR,s:sR,al:0,sd:7,bay:3,arch:1,corn:0,
  F:[{a:[-275.3,23],b:[-252.4,22.9],ent:'arch2',num:'620',flag:1,bal:[2,5,7],ramp:1}],bk:[[-258.7,37.8,4.3,2.7,27.4],[-265.6,39.7,2.3,4.1,28.1]],tank:[[-268.7,35.5]],rc:WR},
 // 15 Claremont, "Barnard Court" (Schwartz & Gross, 1909): buff-white brick, U plan, door in the court, bracketed cornice intact
 {n:15,r:[[-238.9,-76.7],[-238.9,-60.5],[-245.8,-61.8],[-246.8,-56.4],[-240.4,-55.2],[-244.3,-41.1],[-253.4,-41.1],[-253,-43.6],[-259.5,-43.8],[-256.1,-60.8],[-253.6,-74.1],[-247.8,-74.2],[-247.8,-76.7]],top:27.5,S:10,B:2,c:cW,s:sW,al:1,sd:15,bay:3.1,arch:1,corn:1,court:(a,b)=>a[0]>-247.5&&b[0]>-247.5&&a[1]>-62.5&&b[1]<-54,
  F:[{a:[-238.9,-76.7],b:[-238.9,-60.5],bal:[3,6]},{a:[-240.4,-55.2],b:[-244.3,-41.1],bal:[3,6]},{a:[-245.8,-61.8],b:[-246.8,-56.4],ent:'vest',num:'15',plain:1}],bk:[[-254.6,-58.1,5,5.4,30.3]],tank:[[-252.6,-67]],rc:GR,cu:1},
 // 21 Claremont, "The Sophomore" (Schwartz & Gross, 1909-10), Columbia's Tompkins Hall: blond brick, cornice gone, a nursery school's playground on the roof
 {n:21,r:[[-263.7,-102.3],[-256.1,-102.4],[-256.1,-97.6],[-255.1,-96.8],[-249.1,-96.8],[-249.1,-95.5],[-246.9,-95.5],[-246.9,-102.4],[-239,-102.4],[-238.9,-76.8],[-246.8,-76.7],[-246.9,-83.5],[-249.1,-83.5],[-249.1,-82.6],[-255,-82.6],[-256.1,-81.5],[-256,-76.7],[-263.6,-76.7]],top:28,S:10,B:2,c:cBl,s:sW,al:1,sd:40,bay:4.2,arch:1,corn:0,
  F:[{a:[-239,-102.4],b:[-238.9,-76.8],ent:'seg',num:'21',bal:[3,4,6]}],bk:[[-259,-90.2,8.5,5.5,30.9]],tank:[[-251.6,-90.4]]},
 // 25 Claremont, "Peter Minuit" (Gaetan Ajello, 1909-10): white brick and terracotta, eleven storeys, a stone balcony right across above the base
 {n:25,r:[[-248.3,-126.3],[-239.1,-126.3],[-239,-102.4],[-248.3,-102.4],[-248.3,-107.3],[-251.3,-107.3],[-251.3,-106.7],[-257.5,-106.6],[-257.5,-102.4],[-263.7,-102.3],[-263.7,-126.2],[-257.5,-126.2],[-257.5,-121.5],[-251.5,-121.6],[-251.5,-120.6],[-248.2,-120.6]],top:31.1,S:11,B:2,c:cW,s:sW,al:1,sd:13.5,bay:4.7,arch:1,corn:1,
  F:[{a:[-239.1,-126.3],b:[-239,-102.4],ent:'seg',num:'25',bal:[4,6,8],full:1,pil:1}],bk:[[-257,-109.9,3.4,7.9,34.6]],tank:[[-260.8,-114.6]],rc:GR},
 // 29 and 35 Claremont, Eton Hall and Rugby Hall (Ajello, 1910-11): two houses behind one front, each with its own door and gabled cornice
 {n:29,r:[[-250.5,-143.3],[-239.1,-143.4],[-239.1,-126.3],[-250.4,-126.3],[-250.4,-129.2],[-263.5,-129.2],[-263.5,-140.5],[-250.5,-140.6]],top:31.7,S:11,B:2,c:cW,s:sW,al:1,sd:37,bay:3.3,arch:1,corn:1,
  F:[{a:[-239.1,-143.4],b:[-239.1,-126.3],ent:'seg',num:'29',bal:[3,5,8],pil:1,gable:1}],tank:[[-260.8,-133]],rc:GR},
 {n:35,r:[[-250.5,-160.5],[-239.2,-160.6],[-239.1,-143.4],[-250.5,-143.3],[-250.5,-146.3],[-263.5,-146.3],[-263.6,-158.1],[-250.5,-158.1]],top:31.6,S:11,B:2,c:cW,s:sW,al:1,sd:37,bay:3.3,arch:1,corn:1,
  F:[{a:[-239.2,-160.6],b:[-239.1,-143.4],ent:'seg',num:'35',bal:[3,5,8],pil:1,gable:1}],tank:[[-260.8,-154.6]],rc:GR},
 // 39 Claremont (Schwartz & Gross, 1910-11), Columbia's DeWitt Clinton Hall: beige brick, a deep court with a glass vestibule at the back
 {n:39,r:[[-250.7,-190.8],[-239.3,-190.8],[-239.2,-178.6],[-253,-178.5],[-253,-172.9],[-239.2,-173],[-239.2,-160.6],[-250.5,-160.5],[-250.5,-163.4],[-263.7,-163.4],[-263.8,-188.3],[-250.7,-188.4]],top:31.3,S:11,B:2,c:cBe,s:sW,al:1,sd:15,bay:3,arch:1,corn:1,court:(a,b)=>a[0]>-253.5&&b[0]>-253.5&&a[1]<-172&&b[1]>-179.5,
  F:[{a:[-239.3,-190.8],b:[-239.2,-178.6],bal:[3,6,8]},{a:[-239.2,-173],b:[-239.2,-160.6],bal:[3,6,8]},{a:[-253,-178.5],b:[-253,-172.9],ent:'vest',num:'39',plain:1}],tank:[[-261,-171.5]],rc:[.5,.49,.46],cu:1},
 // 47 Claremont, Kennedy House (George F. Pelham, 1906): six storeys of red brick on a limestone ground floor, fire escapes in an arched recess
 {n:47,r:[[-257.9,-210.2],[-257.8,-204.8],[-254.6,-204.8],[-254.6,-205.9],[-246.2,-205.9],[-246.3,-210.2],[-239.3,-210.2],[-239.3,-190.8],[-246.2,-190.8],[-246.2,-196],[-258.1,-196],[-258.1,-190.8],[-265,-190.8],[-265,-210.1]],top:14.6,S:6,B:1,c:cR,s:sR,al:0,sd:22.5,bay:3.2,arch:0,corn:2,
  F:[{a:[-239.3,-210.2],b:[-239.3,-190.8],ent:'tuscan',num:'47',fire:1,tall:1}],bk:[[-256.2,-202.2,3.3,5.2,18.5]],rc:WR},
 // 49 Claremont, built with it as "The Barieford", Barnard's Elliott Hall: the same house on the corner of 119th Street
 {n:49,r:[[-239.3,-210.2],[-247.1,-210.2],[-247.1,-217.4],[-257.3,-217.4],[-257.2,-210.2],[-265,-210.1],[-265,-214.2],[-265.9,-214.2],[-266,-228.6],[-239.4,-228.7]],top:14.2,S:6,B:1,c:cR,s:sR,al:0,sd:39.5,bay:3.05,arch:0,corn:2,
  F:[{a:[-239.4,-228.7],b:[-239.3,-210.2],ent:'tuscan',num:'ELLIOTT HALL',flag:1,arc:1,tall:1},{a:[-266,-228.6],b:[-239.4,-228.7],fire:2,tall:1,nocorn:1}],bk:[[-250.9,-221.4,6.3,2.8,16.5],[-255.8,-219,4,4.4,18.5]],rc:WR},
];
const ringA=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2};
// a wall seen from the street: u runs along it, o is metres out from it. ry turns a box to lie along it, ro turns a thing built facing +z to face out.
export const frame=(a,b,r)=>{let dx=b[0]-a[0],dz=b[1]-a[1];const len=Math.hypot(dx,dz);let t=[dx/len,dz/len],n=[t[1],-t[0]];if(r&&inside((a[0]+b[0])/2+n[0]*.4,(a[1]+b[1])/2+n[1]*.4,r)){[a,b]=[b,a];t=[-t[0],-t[1]];n=[-n[0],-n[1]]}
 return{a,b,len,t,n,ry:Math.atan2(-t[1],t[0]),ro:Math.atan2(n[0],n[1]),p:(u,y,o=0)=>[a[0]+t[0]*u+n[0]*o,y,a[1]+t[1]*u+n[1]*o]}};
for(const b of BLD){if(ringA(b.r)<0)b.r.reverse();const f=frame(b.F[0].a,b.F[0].b,b.r);b.L=b.L??(b.st?H116((f.a[0]+f.b[0])/2):HCL((f.a[1]+f.b[1])/2));b.fh=(b.top-b.L-1.25)/b.S-.002;
 for(const F of b.F){F.f=frame(F.a,F.b,b.r);F.eu=F.f.len/2;const c=F.f.p(F.eu,0,0);F.g=b.st?H116(c[0]):F.f.n[0]>.5?HCL(c[2]):b.L;F.fl=b.L+.6}}
const SW=3.4; // stoop width
// Casa Hispanica, 612 West 116th: built by hand below
const CASA=(()=>{const R=[[-222,22.8],[-221.9,31.8],[-223.3,31.8],[-223.3,33],[-222.1,33],[-222.1,35.4],[-223.5,36.7],[-223.4,39.7],[-222.1,39.7],[-222,48.2],[-229.6,48.3],[-229.7,39.7],[-228.2,39.7],[-228.3,38],[-229.7,38],[-229.7,33],[-228.4,33],[-228.4,31.8],[-229.7,31.8],[-229.7,22.9]];
 if(ringA(R)<0)R.reverse();const f=frame([-229.7,22.9],[-222,22.8],R),L=H116(-225.85);return{R,f,L,fl:L+1.3,T:13.1,W:f.len}})();
// 620's level walk from the stoop east along the wall to where the rising sidewalk meets it
const RAMP=(()=>{const b=BLD.find(b=>b.n===620),F=b.F[0],xc=F.f.p(F.eu,0,0)[0];let xe=xc+SW/2;while(H116(xe)<F.fl-.02&&xe<xc+12)xe+=.1;return{F,x0:xc+SW/2,x1:xe}})();
export const drop=[/^Elliott Hall/,/^47 Claremont/,/^Peter Minuit/,/^Casa Hisp/,[-165,30],[-195,27],[-213,27],[-241,27],[-263,27],[-243,-70],[-243,-90],[-245,-135],[-245,-152],[-245,-185]];
// the Interchurch Center is plain Alabama limestone with a square window to every bay, nineteen storeys of them
export const photo=[[/^Interchurch/,4,[.47,.44,.38],19,0,-1,3]];
// stoops: a landing at the door and four steps down to the sidewalk
export const slabs=BLD.flatMap(b=>b.F.filter(F=>F.ent&&F.ent!=='vest').flatMap(F=>{const f=F.f,x=f.n[0],u0=F.eu-SW/2,u1=F.eu+SW/2,A=f.p(u0,0,0),B=f.p(u1,0,0),C=f.p(u0,0,1),D=f.p(u1,0,1),E=f.p(u0,0,2.2),G=f.p(u1,0,2.2),mm=(...P)=>({x0:Math.min(...P.map(p=>p[0])),x1:Math.max(...P.map(p=>p[0])),z0:Math.min(...P.map(p=>p[2])),z1:Math.max(...P.map(p=>p[2]))});
 const out=Math.abs(x)>.5?x:f.n[1],up=out<0; // stairs fall away from the wall: toward -axis when the wall faces that way
 return[{...mm(A,B,C,D),y0:F.fl},{...mm(C,D,E,G),y0:up?F.g-.02:F.fl,y1:up?F.fl:F.g-.02,ax:Math.abs(x)>.5?'x':'z',steps:4}]}));
slabs.push({x0:CASA.f.p(CASA.W/2-1.3,0,0)[0],x1:CASA.f.p(CASA.W/2+1.3,0,0)[0],z0:21.85,z1:22.9,y0:CASA.fl},{x0:CASA.f.p(CASA.W/2-1.3,0,0)[0],x1:CASA.f.p(CASA.W/2+1.3,0,0)[0],z0:19.45,z1:21.85,y0:CASA.L-.02,y1:CASA.fl,ax:'z',steps:8});
for(const s of slabs)if(s.x0>s.x1)[s.x0,s.x1]=[s.x1,s.x0];
slabs.push({x0:RAMP.x0,x1:RAMP.x1,z0:21.55,z1:22.95,y0:RAMP.F.fl});
export const places=[
 ['600 West 116th Street',-167,18,16,'Built in 1912 as "The Rexor", white brick by Gaetan Ajello. A Barnard residence hall since 1971, with shops on Broadway.'],
 ['616 West 116th Street',-241,18,13,'Schwartz & Gross, 1907, for the Paterno brothers. Red brick over rusticated limestone. Barnard bought it for a dormitory in 1962.'],
 ['620 West 116th Street',-264,18,13,'The twin of 616, built as "The Paterno" before the brothers gave that name to the great curved house across the street. Barnard\'s since 1966.'],
 ['Casa Hispánica',-226,18,8,'A limestone fraternity house of 1906 by Thomas Nash. Columbia\'s home for Spanish and Portuguese since 1930; Lorca stayed nearby and read here.'],
 ['606 and 610 West 116th Street',-203,18,12,'"The Broadview" and "The Westerfield", a matched pair by Schwartz & Gross, 1908.'],
 ['Elliott Hall',-236,-220,14,'49 Claremont Avenue, built in 1906 as "The Barieford". A Barnard residence hall named for Eleanor Thomas Elliott, class of 1948.'],
 ['47 Claremont Avenue',-236,-200,10,'Kennedy House, the pair to Elliott Hall, by George F. Pelham, 1906. Fire escapes stand in an arched recess up the middle.'],
 ['Eton Hall and Rugby Hall',-235,-143,16,'29 and 35 Claremont Avenue, two houses behind one French Renaissance front by Gaetan Ajello, 1910.'],
 ['Peter Minuit',-235,-114,12,'25 Claremont Avenue, 1910. White brick and terracotta, with a stone balcony across the whole front.'],
 ['Tompkins Hall',-235,-90,12,'21 Claremont Avenue, built as "The Sophomore". Columbia faculty housing, with a nursery school and its rooftop playground.'],
 ['Barnard Court',-236,-60,13,'15 Claremont Avenue, 1909. Its door is in the narrow court between the two wings.'],
 ['DeWitt Clinton Hall',-235,-176,11,'39 Claremont Avenue, 1911, named for the Columbia graduate who built the Erie Canal.'],
 ['Claremont Avenue',-227,-150,9,'Eleven blocks long, from 116th Street to Tiemann Place. Barnard on one side, a wall of pre-war apartment houses on the other.'],
 ['The Interchurch Center',-236,-272,14,'475 Riverside Drive, 1958. Nineteen storeys of limestone offices for church bodies: the "God Box".'],
 ['West 116th Street',-200,6,10,'A hundred feet wide, falling from the Columbia gates to Riverside Drive between the curved fronts of the Paterno and the Colosseum.'],
];
export const stops=[['Claremont Avenue',-227,-20,0],['West 116th Street',-190,6,1.57],['Elliott Hall',-229,-222,1.2]];

// ---- ground: roadways kerb to kerb, crosswalks, parking lines, stop bars and the words painted on the asphalt
const PITS=[[-269.7,17],[-256.9,17.1],[-246.8,17.2],[-234.2,17.4],[-218.4,17.4],[-212,17.4],[-206.7,17.4],[-193.7,17.2],[-185.7,17.1],[-179.1,17],[-166.3,16.9],[-161.6,17.2],
 [-234.6,-205.1],[-234.7,-192.3],[-234.5,-182.5],[-234.4,-170.7],[-234.3,-158.6],[-234.4,-145.5],[-234.5,-132.9],[-234.5,-121.6],[-234.4,-110.8],[-234.2,-99.5],[-234.3,-85.6],[-234.6,-73.6],[-234.6,-62.9],
 [-220.2,-236.4],[-220,-215],[-220.1,-180],[-220,-173.3],[-220,-153.9],[-220,-145],[-220.2,-119.9],[-220.1,-113.1],[-220.3,-107.3],[-220.2,-101.7],[-220.2,-95.4],[-220.2,-89.3],[-220.2,-80.4],[-220,-73.3],[-220.2,-65.7],[-220,-59.5],[-220.2,-53.5],[-220.3,-46.2],[-220.2,-41.4],[-220,-36.5],[-220,-29.1],[-220,-23.8],[-219.8,-291.6],[-219.9,-277.9],[-219.9,-265.3],[-219.6,-253.8],[-219.9,-225.9]];
export function paint(g,{R,poly,line,Gs,Br,Gn,As,Wt,Cn}){
 const zeb=(x0,z0,x1,z1,ax)=>{if(ax==='x')for(let x=x0;x<x1-.3;x+=1.2)R(Wt,x,z0,x+.6,z1);else for(let z=z0;z<z1-.3;z+=1.2)R(Wt,x0,z,x1,z+.6)};
 const word=(t,x,z,up)=>{g.save();g.translate(x,z);if(!up)g.rotate(Math.PI);g.scale(.1,.26);g.fillStyle=Wt;g.font='bold 10px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,0);g.restore()};
 // 116th Street
 R(As,-270,-3.1,-152,15.9);R(Cn,-270,15.9,-152,22.7);R(Cn,-166,4.7,-152,8.1);
 R(Wt,-215,1.19,-153,1.31);R(Wt,-214,11.54,-153,11.66);
 // no-parking corners hatched in white, a loading-zone line, and the stop bars either side of Claremont
 const st=(w,...P)=>{g.strokeStyle=Wt;g.lineWidth=w;for(const q of P){line(q);g.stroke()}};
 st(.12,[[-209.7,-3.1],[-209.7,1.25]],[[-198.4,-3.1],[-198.4,1.25]],[[-162.2,-2],[-162.2,1.25]]);
 st(.22,[[-214.2,1.1],[-210.3,-2.6]],[[-211.6,1.1],[-209.8,-.6]],[[-161.3,1.1],[-158.9,-2.3]],[[-159.3,1.1],[-156.2,-2.9]],[[-156.7,1.1],[-154.4,-1.9]]);
 R(Wt,-212.6,1.9,-212.1,4.5);R(Wt,-157.5,8.6,-156.9,11.5);
 zeb(-219.2,-2.6,-214.4,15.4);zeb(-238.8,-2.6,-234.4,15.4);
 // Claremont Avenue and the fork that curves down to Riverside Drive
 R(As,-233.3,-303.5,-221,-3.1);R(Cn,-239.2,-296,-233.3,-46);
 poly([[-234,-9],[-234,-30.5],[-235.6,-32.5],[-240,-24.5],[-244.8,-16.5],[-249.9,-9.6],[-249.4,-8.8]]);g.fillStyle=Gs;g.fill();R(Cn,-253,-8.6,-233.3,-3.1);
 zeb(-232.2,-8.4,-221.3,-3.6,'x');R(Wt,-232.6,-11.8,-227.2,-11.3);word('STOP',-229.2,-16.3,0);R(Wt,-231.3,-47,-231.18,-11.6);
 // the fork: skewed crosswalk, stop bar, and the splitter where it leaves Claremont
 st(.14,[[-231.5,-47.5],[-234.6,-35.5]]);st(.4,[[-231.7,-43],[-232.7,-40.6],[-231.4,-41.4]],[[-231.9,-39.6],[-233.5,-36.2],[-231.4,-37.4]]);
 zeb(-232.7,-235,-221.8,-230.4,'x');R(Wt,-226.4,-227.9,-221.4,-227.4);word('STOP',-223.9,-222.9,1);zeb(-233.7,-247.6,-221.9,-243.8,'x');
 // speed humps: an open arrowhead for each lane, and the word before it
 for(const[zs,zn,ws,wn]of[[-90,-86.1,-109.4,-68],[-172.8,-169.2,-192.5,-153.1],[-257.5,-253.6,-273,-250]]){st(.42,[[-230.5,zs-1],[-229.8,zs+.9],[-229.1,zs-1]],[[-225.9,zn+1],[-225.2,zn-.9],[-224.5,zn+1]]);word('BUMP',-229.8,ws,0);word('BUMP',-225.3,wn,1)}
 st(.12,[[-233.1,-258.9],[-230.8,-258.9],[-230.8,-248.5]],[[-223.6,-221.3],[-223.6,-226],[-221.1,-226]]);for(let z=-258.3;z<-250;z+=2.6)st(.22,[[-233.1,z],[-230.9,z+2.2]]);st(.2,[[-223.5,-222.4],[-221.2,-224.6]]);R(Wt,-230.6,-251.6,-227.3,-251.1);R(Wt,-226.6,-295.2,-223.2,-294.7);
 // West 119th Street ends at Claremont
 R(As,-270,-243.2,-233.3,-232.6);zeb(-238.9,-243.2,-234.3,-232.6);R(Wt,-242.7,-238,-242.2,-232.8);st(.12,[[-270,-240.7],[-243,-240.7]],[[-270,-237.7],[-243,-237.7]]);
 // West 120th Street
 R(As,-270,-323,-152,-303.5);zeb(-233.7,-302.8,-221.9,-297.2,'x');zeb(-221.2,-322.6,-216.9,-303.8);zeb(-238.6,-322.6,-234.3,-303.8);zeb(-233.7,-329.6,-221.9,-324,'x');
 for(let x=-212;x<-158;x+=9){R(Wt,x,-315.7,x+3,-315.55);R(Wt,x,-308.3,x+3,-308.15)}R(Wt,-216.2,-312.5,-215.7,-303.5);R(Wt,-239.8,-323,-239.3,-312.5);
 // tree pits
 for(const[x,z]of PITS){const a=Math.abs(x+227)<9;R(Gs,x-(a?.75:1.3),z-(a?1.3:.75),x+(a?.75:1.3),z+(a?1.3:.75))}
 R(Gs,-164.8,5.6,-162.4,7.2);R(Gs,-158.9,5.5,-156.5,7.1);
}

// ---- one-off materials
// stones reuse the kit's numbers (only the tint differs) and every flat paint shares one shader, so this file adds few programs.
// Dark things are a warm near-black: a colder or deeper black turns bright teal where the picture is antialiased.
const flat1=(...a)=>{const m=plain(...a);m.customProgramCacheKey=()=>'bsflat';return m};
export const cream=stone(1,'#c9bfa8',{flood:.12,k:.5,bump:.4}),limeD=stone(1,'#a89a80',{flood:.12,k:.5,bump:.4}),slate=stone(4,'#3d4046',{scale:.3,k:.6,bump:.6}),cedar=stone(3,'#8d7a63',{scale:.9,k:.6}),tin=flat1('#6f6a5f',.55,.3,'tin'),
 green=flat1('#1d3a2c',.5,.2,'pgreen'),roofK=flat1('#2b2c2e',.9,0,'rubber'),acM=flat1('#9a9c98',.6,.3,'ac'),yel=flat1('#d9a300',.8,0,'yline'),redM=flat1('#b3261e',.6,.1,'sred'),zinc=flat1('#8e949a',.45,.6,'zinc'),blk=flat1('#262320',.6,.3,'blk'),
 brz=flat1('#4d3b25',.42,.55,'bsbrz'),dgl=flat1('#1b1e1f',.08,.1,'bsdg'),hyB=flat1('#282623',.5,.4,'bshy'),hyS=flat1('#b4b7bb',.35,.8,'bshs'),
 lob=pmat('bslob',{params:{color:'#3a3226',roughness:.25},body:'gE=vec3(1.,.74,.42)*(.03+uNight*.9);'}),carP=pmat('bscar',{params:{color:'#fff',roughness:.3,metalness:.25}}),
 lant=pmat('lant',{params:{color:'#d8d2c0',roughness:.4},body:'gE=vec3(1.,.72,.4)*uNight*3.;'});

export default function build(){
 // a block on a wall: w along it, h high, d proud of it, centred at u with its bottom at y (o pushes it further out)
 const wb=(f,w,h,d,m,u,y,o=0,q)=>box(w,h,d,m,...f.p(u,y,o+d/2),{ry:f.ry,...q});
 // ---- walls and roofs of every house, from the survey outline
 for(const b of BLD){const r=b.r,L=b.L,fh=b.fh,H=b.top-L,bs=b.B*fh+.6;
  for(let i=0;i<r.length;i++){const a=r[i],c=r[(i+1)%r.length],m=[(a[0]+c[0])/2,(a[1]+c[1])/2];
   const F=b.F.find(F=>Math.hypot((F.a[0]+F.b[0])/2-m[0],(F.a[1]+F.b[1])/2-m[1])<.6),fr=F||b.court&&b.court(a,c);
   if(fr&&b.al){const y=L+bs+.1; // white and buff houses: rusticated stone below, plain pale brick above (the red-brick shader speckles when tinted white)
    fwall(a,c,L-10,y,{L,H,kind:1,color:b.c,seed:b.sd,fh,bay:b.bay,base:bs+1,shop:F&&F.shop?1:0});fwall(a,c,y,b.top,{L:L+.55,H:H-.55,kind:0,alt:1,color:b.c,seed:b.sd,fh,bay:b.bay,arch:b.arch?b.S-1:-1})}
   else if(fr)fwall(a,c,L-10,b.top,{L,H,kind:1,color:b.c,seed:b.sd,fh,bay:b.bay,base:bs,arch:b.arch?b.S-1:-1,shop:F&&F.shop?1:0});
   else fwall(a,c,L-10,b.top,{L,H,kind:0,alt:b.al,color:b.s,seed:b.sd,fh,bay:3.1})}
  addSolid(r,L-11,b.top);froof(r,b.top-.9,{seed:b.sd,color:b.rc});
  for(const[x,z,w,d,y]of b.bk||[]){const q=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];for(let i=0;i<4;i++)fwall(q[i],q[(i+1)%4],b.top-1,y,{L:b.top-.9,kind:0,alt:b.al,color:b.s,seed:3,fh:9,bay:9});froof(q,y,{seed:3})}
  // wooden water tanks on steel legs
  for(const[x,z]of b.tank||[]){const y=b.top-.9;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])box(.14,2.6,.14,blk,x+i*1.2,y,z+j*1.2);box(3,.16,3,blk,x,y+2.5,z);cyl(1.75,1.75,3.6,cedar,x,y+2.66,z,18);add(new THREE.ConeGeometry(1.95,1.1,18),cedar,x,y+6.8,z);for(const q of[.6,1.8,3])cyl(1.78,1.78,.05,blk,x,y+2.66+q,z,18)}}

 // ---- ironwork drawn once on a canvas and hung on flat panels: railings, balcony fronts, fire escapes
 const tex=(W,H,draw)=>{const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),W,H);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return t};
 const nightDim=m=>{m.onBeforeRender=()=>m.color.setScalar(1-.8*U.uNight.value);return m};
 const ironM=d=>nightDim(new THREE.MeshBasicMaterial({map:tex(256,256,d),transparent:true,alphaTest:.2,side:THREE.DoubleSide})); // unlit: thin black iron reads black from both sides; blended, so it thins out with distance instead of sparkling
 const fenceM=ironM((g,W,H)=>{g.fillStyle='#2a2623';for(let i=0;i<8;i++){g.fillRect(i*32+12,12,8,H);g.beginPath();g.moveTo(i*32+16,0);g.lineTo(i*32+24,16);g.lineTo(i*32+8,16);g.fill()}g.fillRect(0,30,W,10);g.fillRect(0,H-34,W,10)}),
  gridM=ironM((g,W,H)=>{g.fillStyle='#2a2623';g.fillRect(0,0,W,14);g.fillRect(0,H-12,W,12);for(let i=0;i<8;i++)g.fillRect(i*32+12,0,8,H);g.strokeStyle='#2a2623';g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.ellipse(i*64+32,H*.42,20,44,0,0,7);g.stroke()}}),
  slatM=ironM((g,W,H)=>{g.fillStyle='#2a2623';for(let i=0;i<10;i++)g.fillRect(0,i*26+4,W,12);g.fillRect(0,0,10,H);g.fillRect(W-10,0,10,H)});
 // a flat panel of ironwork along a wall from u0 to u1, o out from it; per = metres per repeat of the pattern
 const pan=(f,u0,u1,y,h,o,m,per=1)=>{const w=u1-u0,g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*w/per);add(g,m,...f.p((u0+u1)/2,y+h/2,o),{ry:f.ry,noShadow:true})};
 // the same standing square to the wall at u, from o0 to o1 (rx lays it flat for a fire-escape floor)
 const ret=(f,u,o0,o1,y,h,m,per=1)=>{const w=o1-o0,g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*w/per);add(g,m,...f.p(u,y+h/2,(o0+o1)/2),{ry:f.ry+Math.PI/2,noShadow:true})};
 const flat=(f,u0,u1,o0,o1,y,m,per=.5)=>{const g=new THREE.PlaneGeometry(u1-u0,o1-o0).rotateX(-Math.PI/2),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*(u1-u0)/per);add(g,m,...f.p((u0+u1)/2,y,(o0+o1)/2),{ry:f.ry,noShadow:true})};
 // the Barnard banner: white letters reading up a dark blue field, hung on two arms square to the wall
 const banM=new THREE.MeshStandardMaterial({map:tex(128,512,(g,W,H)=>{g.fillStyle='#0b2a5c';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(8,8,W-16,3);g.fillRect(8,H-11,W-16,3);g.font="700 86px Georgia,'Times New Roman',serif";g.textAlign='center';g.textBaseline='middle';g.fillText('B',W/2,70);g.save();g.translate(W/2,H/2+50);g.rotate(-Math.PI/2);g.font="600 62px Georgia,'Times New Roman',serif";try{g.letterSpacing='8px'}catch{}g.fillText('BARNARD',0,4);g.restore()}),roughness:.85});
 const banner=(f,u,y)=>{for(const q of[0,2.3])bar(f.p(u,y+q,.05),f.p(u,y+q,.95),.022,blk);for(const s of[-1,1])add(new THREE.PlaneGeometry(.7,2.2),banM,...f.p(u+s*.012,y+1.15,.55),{ry:f.ry+s*Math.PI/2})};
 const hsh=(i,k,s)=>{const v=Math.sin(i*127.1+k*311.7+s*74.7)*43758.5453;return v-Math.floor(v)};
 const arcPts=(r,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[r*Math.cos(a),r*Math.sin(a)]});
 // segmental-arched stone head, 3.1 wide over a 2.1 opening
 const SEG=[[-1.55,0],...arcPts(2.109,Math.PI/2+.521,Math.PI/2-.521,10).map(p=>[p[0],p[1]-1.829]),[1.55,0],[1.55,.8],[-1.55,.8]];
 const RING=(R,r)=>[...arcPts(R,0,Math.PI,20),...arcPts(r,Math.PI,0,20)];

 // bronze-and-glass double doors in a dark reveal, with a transom over
 const door=(f,u,y,w,h)=>{wb(f,w,h,.05,dark,u,y,.02);const lw=w/2-.06;for(const s of[-1,1]){wb(f,lw,2.35,.06,brz,u+s*(lw/2+.02),y+.02,.07);wb(f,lw-.34,1.6,.03,dgl,u+s*(lw/2+.02),y+.52,.12);wb(f,.035,.45,.05,alu,u+s*.11,y+.95,.13)}wb(f,w,.12,.1,brz,u,y+2.4,.07);wb(f,w-.16,h-2.66,.03,lob,u,y+2.58,.07);for(const s of[-1,1])wb(f,.08,h,.1,brz,u+s*(w/2-.04),y,.07)};
 const lantern=(f,u,y)=>far(120,()=>{wb(f,.05,.05,.24,blk,u,y+.42);box(.2,.36,.2,lant,...f.p(u,y,.26),{ry:f.ry});box(.27,.05,.27,blk,...f.p(u,y+.36,.26),{ry:f.ry});box(.24,.04,.24,blk,...f.p(u,y-.04,.26),{ry:f.ry});add(new THREE.ConeGeometry(.17,.14,4),blk,...f.p(u,y+.48,.26),{ry:f.ry+Math.PI/4})});
 const numeral=(f,u,y,o,t,col)=>t&&far(90,()=>lines([t],t.length>4?2.5:.26*t.length+.2,.3,...f.p(u,y,o),f.ro,t.length>4?190:620,{color:col||'#3a2c18',shade:col?'#0006':'#fff3',font:'Arial,Helvetica,sans-serif',weight:'700'}));
 const entrance=(b,F)=>{const f=F.f,u=F.eu,y=F.fl,g=F.g;
  if(F.ent==='vest'){ // the iron-and-glass vestibule at the back of the light court
   const w=Math.min(3.2,f.len-1.6),d=1.8,h=2.8,y0=g;wb(f,w,h+.5,.05,dark,u,y0,.02);
   for(const s of[-1,1]){box(.1,h,.1,brz,...f.p(u+s*w/2,y0,d-.05),{ry:f.ry});box(.05,h-.6,d-.1,dgl,...f.p(u+s*w/2,y0+.45,d/2),{ry:f.ry});box(.1,.45,d,brz,...f.p(u+s*w/2,y0,d/2),{ry:f.ry});
    wb(f,w/2-.65,h-.6,.04,dgl,u+s*(w/4+.325),y0+.45,d-.06);wb(f,w/2-.65,.45,.08,brz,u+s*(w/4+.325),y0,d-.08);wb(f,.08,h,.08,brz,u+s*.62,y0,d-.08);
    wb(f,.56,2.15,.06,brz,u+s*.29,y0+.02,d-.07);wb(f,.4,1.5,.03,dgl,u+s*.29,y0+.45,d-.02);wb(f,.03,.4,.05,alu,u+s*.07,y0+.95,d)}
   wb(f,w+.1,.12,.12,brz,u,y0+2.2,d-.08);wb(f,1.16,.22,.03,lob,u,y0+2.32,d-.05);wb(f,w+.3,.34,.14,brz,u,y0+h-.34,d-.08);
   box(w+.7,.1,d+.5,brz,...f.p(u,y0+h,d/2+.1),{ry:f.ry});box(w+.3,.1,d+.1,dgl,...f.p(u,y0+h+.1,d/2+.1),{ry:f.ry});
   far(120,()=>{for(const s of[-1,1])bar(f.p(u+s*(w/2+.2),y0+h+.1,d+.2),f.p(u+s*(w/2+.2),y0+h+1.5,.05),.02,blk);box(.24,.3,.24,lant,...f.p(u,y0+h-.32,d/2),{ry:f.ry})});
   numeral(f,u,y0+h-.17,d+.07,F.num,'#e2cf9a');
   for(const s of[-1,1])addSolid([f.p(u+s*w/2-.06,0,0),f.p(u+s*w/2+.06,0,0),f.p(u+s*w/2+.06,0,d),f.p(u+s*w/2-.06,0,d)].map(q=>[q[0],q[2]]),y0-1,y0+h);return}
  if(F.ent==='seg'){door(f,u,y,2.1,3.4);
   far(300,()=>{for(const s of[-1,1]){wb(f,.5,3,.3,cream,u+s*1.3,y);wb(f,.62,.24,.36,cream,u+s*1.3,y);wb(f,.6,.16,.36,cream,u+s*1.3,y+2.84)}
    prism(SEG,.34,cream,...f.p(u,y+3,.17),{ry:f.ro});wb(f,3.7,.12,.52,cream,u,y+3.92);wb(f,3.4,.12,.42,cream,u,y+3.8)});
   far(140,()=>{wb(f,.46,.66,.46,cream,u,y+3.1);for(const s of[-1,1]){wb(f,.3,.5,.5,cream,u+s*1.45,y+3.3);sphere(.13,cream,...f.p(u+s*.85,y+3.5,.36))}});
   for(const s of[-1,1])lantern(f,u+s*2.05,y+1.9);numeral(f,u,y+3.55,.47,F.num)}
  if(F.ent==='arch2'){ // an arch two storeys high: doors below, an iron-barred fanlight above
   wb(f,2.7,4.3,.05,dark,u,y,.02);prism(arcPts(1.35,0,Math.PI,16),.05,dark,...f.p(u,y+4.3,.045),{ry:f.ro});door(f,u,y,2.3,3.2);wb(f,2.5,1.06,.08,brz,u,y+3.2,.06);far(140,()=>{wb(f,2.2,.05,.03,alu,u,y+3.3,.14);wb(f,2.2,.05,.03,alu,u,y+4.1,.14)});prism(arcPts(1.2,0,Math.PI,16),.03,lob,...f.p(u,y+4.3,.1),{ry:f.ro});
   far(300,()=>{for(const s of[-1,1]){wb(f,.72,4.3,.3,cream,u+s*1.71,y);wb(f,.84,.3,.38,cream,u+s*1.71,y);wb(f,.84,.18,.38,cream,u+s*1.71,y+4.12)}
    prism(RING(2.07,1.35),.3,cream,...f.p(u,y+4.3,.15),{ry:f.ro});wb(f,.5,.95,.44,cream,u,y+5.5);wb(f,4.9,.16,.5,cream,u,y+6.52);wb(f,4.6,.14,.4,cream,u,y+6.38)});
   far(140,()=>{for(let i=1;i<6;i++){const a=i*Math.PI/6;bar(f.p(u,y+4.3,.14),f.p(u-Math.cos(a)*1.25,y+4.3+Math.sin(a)*1.25,.14),.02,blk)}wb(f,2.5,.07,.07,blk,u,y+4.26,.1);
    for(let k=0;k<7;k++)for(const s of[-1,1])wb(f,.74,.04,.31,limeD,u+s*1.71,y+.6+k*.56);for(const s of[-1,1]){wb(f,.3,.55,.5,cream,u+s*2.05,y+5.85);wb(f,.26,.3,.36,cream,u+s*2.05,y+5.6)}});
   for(const s of[-1,1])lantern(f,u+s*2.45,y+2.1);numeral(f,u,y+3.72,.15,F.num,'#e2cf9a')}
  if(F.ent==='tuscan'){door(f,u,y,1.9,3.0);for(const s of[-1,1])wb(f,1.2,3.1,.05,lime,u+s*1.52,y);
   far(300,()=>{for(const s of[-1,1]){wb(f,.46,.46,.46,cream,u+s*1.25,y,.2);cyl(.185,.21,2.5,cream,...f.p(u+s*1.25,y+.46,.43),16);wb(f,.46,.12,.46,cream,u+s*1.25,y+2.96,.2);cyl(.24,.19,.1,cream,...f.p(u+s*1.25,y+2.88,.43),16);wb(f,.42,3.08,.12,cream,u+s*1.25,y)}
    wb(f,3.2,.5,.72,cream,u,y+3.08);wb(f,3.5,.12,.86,cream,u,y+3.58);wb(f,3.3,.1,.78,cream,u,y+3.5);wb(f,2.6,.34,.1,cream,u,y+3.7)});
   for(const s of[-1,1])lantern(f,u+s*1.95,y+2.0);numeral(f,u,y+3.33,.73,F.num)}
  // stoop cheek walls, stepping down with the stairs
  const rs=F.ramp?(f.t[0]>0?1:-1):0;
  far(300,()=>{for(const s of[-1,1]){if(s===rs)continue;const uu=u+s*(SW/2+.17);box(.34,y+.5-(g-.4),1.1,cream,...f.p(uu,g-.4,.55),{ry:f.ry});box(.34,y-.05-(g-.4),1.1,cream,...f.p(uu,g-.4,1.65),{ry:f.ry});box(.42,.1,1.14,cream,...f.p(uu,y+.5,.55),{ry:f.ry});box(.42,.1,1.14,cream,...f.p(uu,y-.05,1.65),{ry:f.ry});box(.46,g+.85-(g-.4),.46,cream,...f.p(uu,g-.4,2.42),{ry:f.ry});box(.54,.1,.54,cream,...f.p(uu,g+.85,2.42),{ry:f.ry})}});
  far(120,()=>{for(const s of[-1,1])tube([f.p(u+s*(SW/2-.25),y+.9,.1),f.p(u+s*(SW/2-.25),y+.9,1),f.p(u+s*(SW/2-.25),g+.9,2.2),f.p(u+s*(SW/2-.25),g+.05,2.2)],.022,alu,6)});
  const c=f.p(u+SW/2+.17,0,1.3),e=f.p(u-SW/2-.17,0,1.3);for(const q of rs>0?[e]:rs<0?[c]:[c,e])solid(q[0]-.25-Math.abs(f.n[0])*1.2,q[0]+.25+Math.abs(f.n[0])*1.2,q[2]-.25-Math.abs(f.n[1])*1.2,q[2]+.25+Math.abs(f.n[1])*1.2,g-1,y+.6);
  if(F.flag)banner(f,u+(F.ent==='tuscan'?3.6:4.1),b.L+4.6)};

 // ---- dress each street front
 for(const b of BLD)for(const F of b.F){const f=F.f,L=b.L,fh=b.fh,H=b.top-L,n=Math.max(1,Math.floor(f.len/b.bay)),bw=f.len/n,bs=b.B*fh+.6,sill=k=>L+.75+(k+.2)*fh,U=i=>(i+.5)*bw,S=b.S,mid=f.len/2;
  if(F.ent)entrance(b,F);if(F.plain)continue;
  far(320,()=>{
   wb(f,f.len+.3,.18,.18,cream,mid,L+bs-.02);wb(f,f.len+.5,.2,.32,cream,mid,L+bs+.16);              // cornice of the limestone base
   wb(f,f.len+.3,.26,.2,cream,mid,sill(S-1)-.5);                                                     // sill course under the attic storey
   if(b.B>1)wb(f,f.len+.2,.2,.14,cream,mid,sill(b.B+1)-.48);                                         // band over the transitional storey
   const c=F.nocorn?0:b.corn,y=L+H,cM=b.cu?copper:cream;
   if(c===1){wb(f,f.len+.2,.8,.14,cM,mid,y-1.5);wb(f,f.len+.5,.3,1,cM,mid,y-.62);wb(f,f.len+.7,.16,1.14,cM,mid,y-.32);wb(f,f.len+.3,.18,.4,cM,mid,y-.16);for(let q=.3;q<f.len;q+=bw/3)wb(f,.26,.62,.8,cM,q,y-1.24)}
   else if(c===2){wb(f,f.len+.2,.5,.12,tin,mid,y-1.1);wb(f,f.len+.4,.42,.6,tin,mid,y-.62);wb(f,f.len+.6,.14,.72,tin,mid,y-.2)}
   else wb(f,f.len+.1,.2,.14,cream,mid,y-.1);
   if(F.pil)for(let i=0;i<=n;i++){const u=Math.max(.3,Math.min(f.len-.3,i*bw));wb(f,.56,bs-.9,.14,cream,u,L+.5);wb(f,.66,.3,.2,cream,u,L+.5);wb(f,.68,.22,.22,cream,u,L+bs-.42)}
   if(F.full){wb(f,f.len,.2,1,cream,mid,L+bs+.36);wb(f,f.len,.14,.2,cream,mid,L+bs+1.3,.84);for(let i=0;i<=n;i++){const u=Math.max(.2,Math.min(f.len-.2,i*bw));wb(f,.3,.95,.3,cream,u,L+bs+.5,.74);wb(f,.3,.5,.8,cream,u,L+bs-.1)}}
   if(F.gable){const w=bw*2.6;wb(f,w,2.3,.5,cream,mid,y-.1);prism([[-w/2-.3,0],[w/2+.3,0],[w/2+.3,.35],[.9,1.75],[.9,.9],[-.9,.9],[-.9,1.75],[-w/2-.3,.35]],.6,cream,...f.p(mid,y+2.2,.3),{ry:f.ro});wb(f,w+.6,.2,.75,cream,mid,y+2.05);lathe([[.001,0],[.3,0],[.22,.12],[.1,.3],[.26,.6],[.3,.85],[.16,1.1],[.001,1.3]],cream,...f.p(mid,y+3.1,.3),12);for(const s of[-1,1])wb(f,.5,2.3,.6,cream,mid+s*(w/2-.25),y-.1)}
   if(F.ped){const w=bw*3;prism([[-w/2,0],[w/2,0],[0,1.5]],.5,tin,...f.p(mid,y-.06,.25),{ry:f.ro})}
   if(F.arc||F.fire){const N=F.fire===2?[n>>2,n-(n>>2)]:[n/2];for(const q of N){const u=q*bw,w=bw*2-.2,y0=L+bs+.5,y1=sill(S-2)+.62*fh+.3;for(const s of[-1,1])wb(f,.34,y1-y0,.12,cream,u+s*w/2,y0);prism([[-w/2-.17,0],...arcPts(w/2-.17,Math.PI,0,12).map(p=>[p[0],p[1]*.35]),[w/2+.17,0],[w/2+.17,1],[-w/2-.17,1]],.14,cream,...f.p(u,y1,.07),{ry:f.ro})}}
  });
  far(150,()=>{
   // balconettes: a stone shelf on two brackets with an iron front
   for(const k of F.bal||[])for(let i=0;i<n;i++){if((i+k)%2&&!(n%2&&i===n>>1))continue;const u=U(i),w=Math.min(bw*.72,2.6),y=sill(k)-.34;wb(f,w,.12,.5,cream,u,y);for(const s of[-1,1])wb(f,.14,.3,.36,cream,u+s*(w/2-.2),y-.3);pan(f,u-w/2,u+w/2,y+.12,.72,.46,gridM,.8);ret(f,u-w/2+.02,0,.46,y+.12,.72,gridM,.8);ret(f,u+w/2-.02,0,.46,y+.12,.72,gridM,.8)}
   if(F.full)pan(f,0,f.len,L+bs+.56,.76,.84,gridM,.8);
   // window air conditioners, as found
   for(let k=1;k<S;k++)for(let i=0;i<n;i++)if(hsh(i,k,b.n)<.13&&!(F.bal||[]).includes(k)){wb(f,.6,.4,.36,acM,U(i),sill(k)+.02);wb(f,.56,.3,.02,blk,U(i),sill(k)+.07,.36)}
   // fire escapes: slatted iron landings with a railing, and ladders between
   if(F.fire){const N=F.fire===2?[n>>2,n-(n>>2)]:[n/2];for(const q of N){const u=q*bw,w=bw*2-.9;for(let k=1;k<S;k++){const y=sill(k)-.3;flat(f,u-w/2,u+w/2,.05,.95,y,slatM,.5);pan(f,u-w/2,u+w/2,y,.9,.95,gridM,.8);ret(f,u-w/2,.05,.95,y,.9,gridM,.8);ret(f,u+w/2,.05,.95,y,.9,gridM,.8);for(const s of[-1,1])wb(f,.05,.05,.95,blk,u+s*w/2,y-.05,.02);if(k<S-1){const s=k%2?1:-1;for(const e of[-.2,.2])bar(f.p(u+s*(w/2-.5)+e,y,.75),f.p(u+s*(w/2-1.6)+e,y+fh,.3),.02,blk)}}
     for(const e of[-.2,.2])bar(f.p(u-w/2+.6+e,sill(1)-.3,.9),f.p(u-w/2+.6+e,sill(1)-.3-2.2,.9),.02,blk)}}
  });
  // the areaway in front: a stone kerb carrying an iron railing, stepping down with the street, open at the stoop
  if(!F.shop)far(170,()=>{const o=1.5,h=F.tall?1.75:1.05,se=f.t[0]>0?1:-1,rl=F.ramp?RAMP.x1-RAMP.x0+1.6:0,segs=(F.ent?[[.15,F.eu-SW/2-.42],[F.eu+SW/2+.42,f.len-.15]]:[[.15,f.len-.15]]).map((q,i)=>F.ramp&&(se>0?i===1:i===0)?(se>0?[q[0]+rl,q[1]]:[q[0],q[1]-rl]):q);
   for(const[u0,u1]of segs){const m=Math.max(1,Math.round((u1-u0)/2.6)),du=(u1-u0)/m;for(let i=0;i<m;i++){const ua=u0+i*du,q=f.p(ua+du/2,0,o),y=groundAt(q[0],q[2]).h;wb(f,du+.02,.5,.3,limeD,ua+du/2,y-.2,o-.15);pan(f,ua,ua+du,y+.3,h,o,fenceM);wb(f,.1,h+.42,.1,blk,ua,y+.1,o-.05);add(new THREE.SphereGeometry(.075,8,6),blk,...f.p(ua,y+h+.56,o))}
    for(const ue of[u0,u1]){const q=f.p(ue,0,o),y=groundAt(q[0],q[2]).h;wb(f,.1,h+.42,.1,blk,ue,y+.1,o-.05);if(ue<1||ue>f.len-1){box(.3,.5,o,limeD,...f.p(ue,y-.2,o/2),{ry:f.ry});ret(f,ue,0,o,y+.3,h,fenceM)}}
    const A=f.p(u0,0,o),B=f.p(u1,0,o);const nx=f.n[0]*.12,nz=f.n[1]*.12;addSolid([[A[0]-nx,A[2]-nz],[B[0]-nx,B[2]-nz],[B[0]+nx,B[2]+nz],[A[0]+nx,A[2]+nz]],groundAt(A[0],A[2]).h-3,groundAt(A[0],A[2]).h+h)}});
 }

 const gy=(x,z)=>groundAt(x,z).h;
 // ---- 620's level walk: a concrete platform along the wall with a pipe rail on the street side
 {const{F,x0,x1}=RAMP,y=F.fl,z=22.25;box(x1-x0,.9,1.3,concrete,(x0+x1)/2,y-.9,z);far(150,()=>{for(const q of[1,.55])bar([x0+.1,y+.92*q,21.62],[x1-1.5,y+.92*q,21.62],.022,alu);for(let x=x0+.1;x<x1-1.4;x+=1.5)bar([x,y,21.62],[x,y+.92,21.62],.022,alu)});solid(x0,x1-1.5,21.56,21.68,y-1,y+1)}

 // ---- Casa Hispanica (Thomas Nash, 1905-06, built for the Delta Phi fraternity): a limestone town house between the apartment blocks
 {const{R,f,L,fl,T,W}=CASA,c=W/2,yc=L+14.5,bk=[.3,.2,.15];
  for(let i=0;i<R.length;i++){const a=R[i],e=R[(i+1)%R.length];if(a[1]<23&&e[1]<23)continue;fwall(a,e,L-10,T,{L,H:T-L,kind:0,color:bk,seed:5,fh:3.6,bay:2.6})}
  addSolid(R,L-11,T);froof(R.map(p=>[p[0],Math.max(p[1],25.5)]),T-.25,{seed:5});
  wb(f,W,15.5,.4,cream,c,L-1,-.4);
  // rusticated ground storey on a half basement
  wb(f,W+.06,1.25,.1,limeD,c,L-.3);wb(f,W+.1,.14,.16,cream,c,L+.95);
  far(260,()=>{for(let k=0;k<10;k++)wb(f,W,.34,.05,cream,c,L+1.14+k*.385);});
  wb(f,W+.2,.3,.26,cream,c,L+4.95);wb(f,W+.1,.12,.18,cream,c,L+4.83);
  const win=(u,y,w,h,o=.06)=>{wb(f,w,h,.04,glass,u,y,o);far(140,()=>{wb(f,w,.05,.03,blk,u,y+h*.5,o+.04);wb(f,.05,h,.03,blk,u,y,o+.04);for(const s of[-1,1])wb(f,.06,h,.05,blk,u+s*(w/2-.03),y,o+.03);wb(f,w,.06,.05,blk,u,y+h-.06,o+.03);wb(f,w,.06,.05,blk,u,y,o+.03)})};
  for(const s of[-1,1]){const u=c+s*2.55;wb(f,1.3,2.5,.06,limeD,u,fl+.75,.01);win(u,fl+.9,1.0,2.2,.07);far(200,()=>{wb(f,1.5,.14,.16,cream,u,fl+.76);wb(f,.3,.5,.14,cream,u,fl+3.1)});
   wb(f,.9,.5,.04,glass,u,L+.2,.1);far(110,()=>pan(f,u-.45,u+.45,L+.2,.5,.16,gridM,.5))}
  // the door, under a hood on consoles
  door(f,c,fl,1.5,3.0);
  far(260,()=>{for(const s of[-1,1]){wb(f,.3,3.0,.14,cream,c+s*.9,fl);wb(f,.26,.55,.36,cream,c+s*.98,fl+2.75)}wb(f,2.5,.2,.16,cream,c,fl+3.0);wb(f,2.7,.16,.55,cream,c,fl+3.3);wb(f,2.5,.1,.45,cream,c,fl+3.2)});
  numeral(f,c,fl+3.08,.17,'612');for(const s of[-1,1])lantern(f,c+s*1.42,fl+1.9);
  // the tall first floor: a Palladian window between Doric columns
  const y2=L+5.5;wb(f,4.6,.16,.3,cream,c,y2-.16);
  wb(f,1.5,2.5,.04,glass,c,y2,.06);prism(arcPts(.75,0,Math.PI,16),.04,glass,...f.p(c,y2+2.5,.08),{ry:f.ro});
  for(const s of[-1,1]){win(c+s*1.45,y2,.8,2.3);
   far(300,()=>{for(const q of[.92,1.98]){const u=c+s*q;wb(f,.34,.14,.34,cream,u,y2);cyl(.13,.15,2.0,cream,...f.p(u,y2+.14,.17),14);wb(f,.36,.12,.36,cream,u,y2+2.18);cyl(.17,.135,.06,cream,...f.p(u,y2+2.12,.17),14)}
    wb(f,1.5,.24,.34,cream,c+s*1.45,y2+2.3);wb(f,1.62,.1,.42,cream,c+s*1.45,y2+2.54)})}
  far(300,()=>{prism(RING(.98,.75),.22,cream,...f.p(c,y2+2.64,.11),{ry:f.ro});wb(f,.3,.5,.3,cream,c,y2+3.3);
   far(140,()=>{wb(f,.05,2.5,.03,blk,c,y2,.1);wb(f,1.5,.05,.03,blk,c,y2+2.5,.1);wb(f,1.5,.05,.03,blk,c,y2+1.25,.1);for(const a of[.6,Math.PI/2,Math.PI-.6])bar(f.p(c,y2+2.52,.11),f.p(c+Math.cos(a)*.74,y2+2.52+Math.sin(a)*.74,.11),.018,blk);pan(f,c-.75,c+.75,y2,.8,.2,gridM,.75)});
   // second floor: three windows between pilasters, then the heavy cornice
   const y3=L+9.6;wb(f,W+.1,.22,.2,cream,c,y3-.1);
   for(const q of[-3.55,-1.15,1.15,3.55]){const u=Math.max(.25,Math.min(W-.25,c+q));wb(f,.42,3.25,.1,cream,u,y3+.12);wb(f,.5,.16,.14,cream,u,y3+3.37);wb(f,.5,.14,.14,cream,u,y3+.12)}
   wb(f,W,.5,.1,cream,c,y3+3.55);for(let u=.2;u<W;u+=.52)wb(f,.2,.24,.5,cream,u,y3+4.02);wb(f,W+.3,.3,.8,cream,c,y3+4.26);wb(f,W+.44,.2,.92,cream,c,y3+4.56);wb(f,W+.2,.14,.4,cream,c,yc-.1)});
  for(const q of[-2.35,0,2.35]){win(c+q,L+10.35,1.1,2.1);far(200,()=>{wb(f,1.36,.12,.14,cream,c+q,L+10.23);wb(f,1.36,.16,.12,cream,c+q,L+12.45)})}
  // slate mansard: three dormers, the middle one pedimented, two bull's-eyes above, iron cresting on the ridge
  prism([[-.45,0],[-.9,.25],[-2.45,5],[-2.75,5],[-2.75,0]],W,slate,...f.p(c,yc,0),{ry:f.ro-Math.PI/2});
  for(const q of[-2.35,0,2.35]){const u=c+q;box(1.3,2.1,1.5,cream,...f.p(u,yc+.2,-1.3),{ry:f.ry});wb(f,.8,1.45,.04,glass,u,yc+.5,-.55);
   far(200,()=>{wb(f,.05,1.45,.03,blk,u,yc+.5,-.52);wb(f,.8,.05,.03,blk,u,yc+1.2,-.52);if(q)wb(f,1.5,.14,.3,cream,u,yc+2.3,-.65);else{prism([[-.85,0],[.85,0],[0,.55]],.3,cream,...f.p(u,yc+2.3,-.42),{ry:f.ro});wb(f,1.6,.1,.34,cream,u,yc+2.22,-.6)}})}
  far(260,()=>{for(const s of[-1,1]){add(new THREE.CylinderGeometry(.42,.42,.6,16).rotateX(Math.PI/2),tin,...f.p(c+s*1.18,yc+3.7,-1.8),{ry:f.ro});add(new THREE.CylinderGeometry(.3,.3,.04,16).rotateX(Math.PI/2),glass,...f.p(c+s*1.18,yc+3.7,-1.49),{ry:f.ro})}
   wb(f,W,.12,.4,tin,c,yc+5,-2.8);pan(f,0,W,yc+5.1,.45,-2.6,gridM,.8)});
  // stoop of eight steps between stone cheeks, and the areaways either side behind iron railings on stone newels
  far(300,()=>{for(const s of[-1,1]){const u=c+s*1.47;box(.34,2.0,1.0,cream,...f.p(u,L-.3,.5),{ry:f.ry});box(.42,.1,1.04,cream,...f.p(u,L+1.7,.5),{ry:f.ry});box(.34,1.5,2.4,cream,...f.p(u,L-.3,2.2),{ry:f.ry,rx:0});box(.42,.1,2.44,cream,...f.p(u,L+1.2,2.2),{ry:f.ry});box(.5,1.5,.5,cream,...f.p(u,L-.3,3.62),{ry:f.ry});box(.6,.12,.6,cream,...f.p(u,L+1.2,3.62),{ry:f.ry});sphere(.2,cream,...f.p(u,L+1.5,3.62))}});
  far(120,()=>{for(const s of[-1,1])tube([f.p(c+s*1.05,fl+.9,.1),f.p(c+s*1.05,fl+.9,1),f.p(c+s*1.05,L+.9,3.3),f.p(c+s*1.05,L+.05,3.3)],.022,blk,6)});
  for(const s of[-1,1]){const q=f.p(c+s*1.47,0,1.9);solid(q[0]-.2,q[0]+.2,q[2]-1.9,q[2]+1.9,L-1,L+1.9)}
  far(170,()=>{for(const[u0,u1]of[[.12,c-1.72],[c+1.72,W-.12]]){wb(f,u1-u0,.5,.3,limeD,(u0+u1)/2,L-.2,1.35);pan(f,u0,u1,L+.3,1.05,1.5,fenceM);const ue=u0<1?u0:u1;box(.3,.5,1.5,limeD,...f.p(ue,L-.2,.75),{ry:f.ry});ret(f,ue,0,1.5,L+.3,1.05,fenceM);box(.36,1.5,.36,cream,...f.p(ue,L-.2,1.5),{ry:f.ry});box(.44,.1,.44,cream,...f.p(ue,L+1.3,1.5),{ry:f.ry});
    const A=f.p(u0,0,1.5),B=f.p(u1,0,1.5);solid(Math.min(A[0],B[0]),Math.max(A[0],B[0]),A[2]-.12,A[2]+.12,L-2,L+1.4)}});
 }

 // ---- the Interchurch Center's foot on Claremont: polished granite base, and the glazed doorway at 61 Claremont under a flat canopy
 {const x=-239.6,rg=limeD;for(const[z0,z1]of[[-296.3,-275.2],[-269.2,-247.6]]){const y=Math.min(gy(x+.3,z0),gy(x+.3,z1));box(.14,1.9,z1-z0,rg,x+.07,y-.6,(z0+z1)/2)}
  const y=gy(x+.6,-272.2),z=-272.2;box(.1,3.4,6,dark,x+.05,y,z);for(const q of[-2,0,2]){box(.06,2.5,1.7,dgl,x+.14,y+.1,z+q);box(.08,2.7,.08,alu,x+.14,y,z+q-.95);box(.08,2.7,.08,alu,x+.14,y,z+q+.95)}box(.1,.12,6,alu,x+.14,y+2.62,z);box(.06,.6,5.8,lob,x+.13,y+2.76,z);
  box(2.6,.22,6.6,alu,x+1.3,y+3.4,z);solid(x-.1,x+.15,-296.3,-247.6,y-3,y+4)}

 // ---- the nursery playground on Tompkins Hall's roof: rubber surface, high mesh fence, a climbing dome
 {const y=28-.88,x0=-246.6,x1=-239.4,z0=-102,z1=-77.2,meshM=ironM((g,W,H)=>{g.strokeStyle='#3a3733';g.lineWidth=5;for(let i=-8;i<16;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+H,H);g.moveTo(i*32,0);g.lineTo(i*32-H,H);g.stroke()}g.fillStyle='#3a3733';g.fillRect(0,0,W,10);g.fillRect(0,H-8,W,8);g.fillRect(0,0,8,H)});
  box(x1-x0,.05,z1-z0,roofK,(x0+x1)/2,y,(z0+z1)/2);const strip0=(a,b,c,d)=>{const w=Math.hypot(c-a,d-b),g=new THREE.PlaneGeometry(w,3.2),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*w/2.4);add(g,meshM,(a+c)/2,y+.85+1.6,(b+d)/2,{ry:Math.atan2(-(d-b),c-a),noShadow:true})};
  far(600,()=>{strip0(x0,z0,x1,z0);strip0(x1,z0,x1,z1);strip0(x1,z1,x0,z1);strip0(x0,z1,x0,z0)});
  far(300,()=>{const cx=-243.4,cz=-88,r=2.1;for(let i=0;i<6;i++){const a=i*Math.PI/3;tube([...Array(7).keys()].map(k=>{const t=k/6*Math.PI/2;return[cx+Math.cos(a)*r*Math.cos(t),y+.05+r*Math.sin(t),cz+Math.sin(a)*r*Math.cos(t)]}),.025,alu,5)}
   for(const t of[0,.5,1.0]){const rr=r*Math.cos(t);tube([...Array(13).keys()].map(k=>[cx+Math.cos(k*Math.PI/6)*rr,y+.05+r*Math.sin(t),cz+Math.sin(k*Math.PI/6)*rr]),.022,alu,5)}
   box(1.6,.5,1.6,wood,-243,y+.05,-97);{const cv=flat1('#3f79a8',.7,0,'cv');for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])cyl(.04,.04,2.3,alu,-243.6+i*1.2,y,-80.6+j*1.1,6);prism([[-1.4,0],[1.4,0],[0,.6]],2.5,cv,-243.6,y+2.3,-80.6)}})}

 // ---- street furniture
 const strip=(x0,z0,x1,z1,y,h,m,per=1)=>{const w=Math.hypot(x1-x0,z1-z0),g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*w/per);add(g,m,(x0+x1)/2,y+h/2,(z0+z1)/2,{ry:Math.atan2(-(z1-z0),x1-x0),noShadow:true})};
 // yellow centre lines, laid on the roadway
 yel.polygonOffset=true;yel.polygonOffsetFactor=-3;yel.polygonOffsetUnits=-3;
 // the drawn ground is the 5 m grid cut into triangles, which can stand a few centimetres above the smooth height: take the highest of the three readings
 const gyT=(x,z)=>{const x0=Math.floor(x/5)*5,z0=Math.floor(z/5)*5,u=(x-x0)/5,v=(z-z0)/5,a=gy(x0,z0),b=gy(x0+5,z0),c=gy(x0,z0+5),d=gy(x0+5,z0+5);
  return Math.max(gy(x,z),u>v?a+(b-a)*u+(d-b)*v:a+(d-c)*u+(c-a)*v,u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v))};
 const ribbon=(P,w,m,lift=.03)=>{const pos=[],idx=[];let k=0;for(let s=0;s<P.length-1;s++){const a=P[s],b=P[s+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(len/.625)),nx=-(b[1]-a[1])/len*w/2,nz=(b[0]-a[0])/len*w/2;
   for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;pos.push(x-nx,gyT(x-nx,z-nz)+lift,z-nz,x+nx,gyT(x+nx,z+nz)+lift,z+nz);if(i<n)idx.push(k,k+1,k+2,k+1,k+3,k+2);k+=2}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(g,m,0,0,0,{noShadow:true})};
 for(const d of[-.1,.1]){ribbon([[-226.75+d,-296],[-226.75+d,-249]],.11,yel);ribbon([[-226.75+d,-229],[-226.75+d,-13]],.11,yel);ribbon([[-212,-312.5+d],[-158,-312.5+d]],.11,yel);ribbon([[-270,-312.5+d],[-241,-312.5+d]],.11,yel)}
 for(const[x0,x1]of[[-221.2,-219.4],[-214.2,-166.4],[-270,-239]]){ribbon([[x0,4.7],[x1,4.7]],.12,yel);ribbon([[x0,8.1],[x1,8.1]],.12,yel)}ribbon([[-221.2,4.7],[-221.2,8.1]],.12,yel);ribbon([[-239,4.7],[-239,8.1]],.12,yel);
 for(let x=-211.4;x<-169;x+=5.25)ribbon([[x,4.7],[x+3.1,8.1]],.12,yel);for(let x=-268.8;x<-242;x+=5.25)ribbon([[x,4.7],[x+3.1,8.1]],.12,yel);
 // white markings west of x -240, where the painted ground is too coarse to hold a line
 {const wh=flat1('#b9bab6',.85,0,'wl'),w=(q,...P)=>P.forEach(p=>ribbon(p,q,wh,.032));w(.12,[[-256.7,-3],[-256.7,1.1],[-239,1.1]],[[-270,11.3],[-240,11.3]],[[-245.7,11.3],[-245.7,15.7]],[[-269.4,-4.05],[-257.6,-4.05]]);w(.22,[[-244.6,15.4],[-242.3,11.5]],[[-242.4,15.4],[-240.1,11.5]]);w(.5,[[-242.25,8.3],[-242.25,11.2]]);w(.75,[[-256.8,-10.4],[-251,-10]]);for(let x=-269.4;x<-257.5;x+=1.8)w(.45,[[x,-4.2],[x+3.5,-7.3]]);
  const m=new THREE.MeshStandardMaterial({map:tex(256,256,g=>{g.fillStyle='#b9bab6';g.font='bold 104px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';g.scale(1,2.3);g.fillText('STOP',128,60,250)}),transparent:true,depthWrite:false,roughness:.85,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),G=new THREE.PlaneGeometry(2.6,2.6,5,5).rotateX(-Math.PI/2).rotateY(2.45),p=G.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,gyT(-250.2+p.getX(i),-15.3+p.getZ(i))+.035);add(G,m,-250.2,0,-15.3,{noShadow:true})}
 // granite kerbs, seen as a pale line along the roadway
 {const kerbM=flat1('#a3a29c',.8,0,'bskerb');kerbM.polygonOffset=true;kerbM.polygonOffsetFactor=-3;kerbM.polygonOffsetUnits=-3;
  for(const P of[[[-270,15.98],[-152,15.98]],[[-233.38,-296],[-233.38,-243.6]],[[-233.38,-232.2],[-233.38,-33]],[[-220.92,-297],[-220.92,-9]],[[-166,4.7],[-152,4.7]],[[-166,8.1],[-152,8.1]],[[-166,4.7],[-166,8.1]],[[-270,-303.42],[-240,-303.42]]])ribbon(P,.16,kerbM,.035)}
 // New York street lamps: a tapered steel pole, a davit arm over the roadway, a flat lamp head
 const poolM=new THREE.MeshBasicMaterial({map:tex(128,128,(g,W)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,232,196,.5)');r.addColorStop(.45,'rgba(255,228,188,.2)');r.addColorStop(1,'rgba(255,228,188,0)');g.fillStyle=r;g.fillRect(0,0,W,W)}),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 poolM.onBeforeRender=()=>{poolM.opacity=U.uNight.value*.26};
 const pool=(x,z,r)=>{const g=new THREE.PlaneGeometry(2*r,2*r,6,6).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,gyT(x+p.getX(i),z+p.getZ(i))+.07);add(g,poolM,x,0,z,{noShadow:true})};
 const lamp=(x,z,ry,R=11)=>{const y=gy(x,z),dx=Math.sin(ry),dz=Math.cos(ry);cyl(.15,.18,.7,zinc,x,y,z,8);cyl(.07,.1,8.2,zinc,x,y+.7,z,8);
  tube([[x,y+8.8,z],[x+dx*.2,y+9.35,z+dz*.2],[x+dx*1.1,y+9.7,z+dz*1.1],[x+dx*2.5,y+9.62,z+dz*2.5]],.045,zinc,6);box(.32,.13,.8,zinc,x+dx*2.8,y+9.55,z+dz*2.8,{ry});box(.24,.05,.5,lant,x+dx*2.85,y+9.51,z+dz*2.85,{ry});pool(x+dx*2.6,z+dz*2.6,R);solid(x-.2,x+.2,z-.2,z+.2,y-1,y+4)};
 for(const z of[-66,-104,-141,-186.4,-226])lamp(-233.9,z,Math.PI/2);for(const z of[-33,-84,-130,-176,-221,-268.4,-296])lamp(-220.4,z,-Math.PI/2);for(const x of[-254.4,-231.6,-196,-164])lamp(x,16.5,Math.PI,16);
 // stop signs and street-name blades
 const stopM=new THREE.MeshStandardMaterial({map:tex(128,128,(g,W)=>{g.fillStyle='#b01c16';g.fillRect(0,0,W,W);g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;g[i?'lineTo':'moveTo'](64+Math.cos(a)*61,64+Math.sin(a)*61)}g.closePath();g.stroke();g.fillStyle='#fff';g.font='bold 44px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('STOP',64,67)}),roughness:.5});
 const oct=new THREE.CircleGeometry(.4,8,Math.PI/8),post=(x,z,h=3)=>{const y=gy(x,z);cyl(.03,.03,h,green,x,y,z,6);return y};
 const stopSign=(x,z,ry)=>{const y=post(x,z,3.1);add(oct,stopM,x+Math.sin(ry)*.04,y+2.5,z+Math.cos(ry)*.04,{ry});add(oct,alu,x+Math.sin(ry)*.03,y+2.5,z+Math.cos(ry)*.03,{ry:ry+Math.PI});return y};
 const bladeM={},blade=(t,x,y,z,ry)=>{const m=bladeM[t]||(bladeM[t]=new THREE.MeshStandardMaterial({map:tex(256,48,(g,W,H)=>{g.fillStyle='#0b6b3f';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(2,2,W-4,H-4);g.fillStyle='#fff';g.font='600 30px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,H/2+2,W-16)}),roughness:.5}));
  far(160,()=>{for(const s of[0,Math.PI])add(new THREE.PlaneGeometry(.96,.18),m,x+Math.sin(ry+s)*.012,y,z+Math.cos(ry+s)*.012,{ry:ry+s})})};
 {let y=stopSign(-233.9,-12.6,Math.PI);blade('Claremont Av',-233.9,y+3.2,-12.6,Math.PI/2);blade('W 116 St',-233.9,y+3.42,-12.6,0);
  y=stopSign(-220.5,-227.2,0);blade('Claremont Av',-220.5,y+3.2,-227.2,Math.PI/2);blade('W 119 St',-220.5,y+3.42,-227.2,0);
  stopSign(-240.5,-244,-Math.PI/2);y=gy(-220.4,-296);blade('Claremont Av',-220.4,y+3.3,-296.12,Math.PI/2);blade('W 120 St',-220.28,y+3.52,-296,0);
  y=gy(-231.6,16.5);blade('W 116 St',-231.6,y+3.3,16.62,0);blade('Claremont Av',-231.72,y+3.52,16.5,Math.PI/2)}
 // hydrants, hoop bicycle racks, litter baskets
 far(160,()=>{for(const[x,z]of[[-233.9,-127],[-233.9,-214.6],[-200.6,16.5],[-249.6,16.5],[-220.4,-158]]){const y=gy(x,z);cyl(.14,.15,.08,hyB,x,y,z,10);cyl(.1,.115,.5,hyB,x,y+.08,z,10);cyl(.135,.135,.05,hyB,x,y+.56,z,10);add(new THREE.SphereGeometry(.12,10,6,0,7,0,Math.PI/2),hyS,x,y+.6,z);cyl(.03,.03,.07,hyS,x,y+.71,z,6);
   const ax=Math.abs(x+227)<9;for(const s of[-1,1])add(new THREE.CylinderGeometry(.05,.05,.1,8).rotateZ(Math.PI/2),hyS,x+(ax?0:s*.14),y+.42,z+(ax?s*.14:0),{ry:ax?Math.PI/2:0});solid(x-.15,x+.15,z-.15,z+.15,y-1,y+.8)}
  const hoop=new THREE.TorusGeometry(.4,.026,6,22);for(const[x,z,ry]of[[-243,16.7,0],[-241.5,16.7,0],[-240,16.7,0],[-262.4,16.7,0],[-260.9,16.7,0],[-176.2,16.7,0],[-174.7,16.7,0],[-234,-217.6,Math.PI/2],[-234,-219.1,Math.PI/2],[-234,-220.6,Math.PI/2]]){const y=gy(x,z);add(hoop,alu,x,y+.46,z,{ry:ry+Math.PI/2});cyl(.026,.026,.08,alu,x,y,z,6)}
  for(const[x,z]of[[-220.3,-5.4],[-229.6,16.8],[-220.4,-229.4],[-234,-246.2]]){const y=gy(x,z);add(new THREE.CylinderGeometry(.3,.24,.82,14,1,true),green,x,y+.43,z);cyl(.24,.24,.03,hyB,x,y+.02,z,14);add(new THREE.TorusGeometry(.3,.025,6,16).rotateX(Math.PI/2),green,x,y+.84,z);solid(x-.3,x+.3,z-.3,z+.3,y-1,y+.9)}});
 // iron tree guards on three sides of every pit
 far(110,()=>{for(const[x,z]of PITS){if(x>-218&&z<4)continue;const a=Math.abs(x+227)<9,hx=a?.75:1.3,hz=a?1.3:.75,y=gy(x,z);
   if(a){const s=x>-227?-1:1;strip(x-s*hx,z-hz,x-s*hx,z+hz,y,.5,gridM,.8);strip(x-hx,z-hz,x+hx,z-hz,y,.5,gridM,.8);strip(x-hx,z+hz,x+hx,z+hz,y,.5,gridM,.8)}
   else{strip(x-hx,z+hz,x+hx,z+hz,y,.5,gridM,.8);strip(x-hx,z-hz,x-hx,z+hz,y,.5,gridM,.8);strip(x+hx,z-hz,x+hx,z+hz,y,.5,gridM,.8)}}});
 // Columbia's guard booth in the areaway between Eton and Rugby Halls
 {const x=-238.3,z=-143.4,y=HCL(z);box(1.5,2.3,1.5,alu,x,y,z);box(1.7,.1,1.7,zinc,x,y+2.3,z);far(200,()=>{box(.04,.95,1.1,glass,x+.75,y+1.05,z);box(1.1,.95,.04,glass,x,y+1.05,z-.75);box(1.1,.95,.04,glass,x,y+1.05,z+.75);box(.04,2,.7,zinc,x-.75,y+.05,z);box(1.74,.06,1.74,zinc,x,y+.95,z)});solid(x-.75,x+.75,z-.75,z+.75,y-1,y+2.4)}
 // ---- the triangle where Claremont forks: a low iron fence round the planting, a street lamp with the college's banner, warning and stop signs
 {const T=[[-234.3,-9.3],[-234.3,-30],[-235.7,-32],[-239.9,-24.3],[-244.6,-16.6],[-249.4,-9.9]];
  far(170,()=>{for(let i=0;i<T.length;i++){const a=T[i],b=T[(i+1)%T.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.4));for(let k=0;k<n;k++){const P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=P(k/n),e=P((k+1)/n),y=gy((q[0]+e[0])/2,(q[1]+e[1])/2)-.03;strip(q[0],q[1],e[0],e[1],y,.85,fenceM);cyl(.035,.035,1,blk,q[0],y,q[1],6)}}});
  for(let i=0;i<T.length;i++){const a=T[i],b=T[(i+1)%T.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l*.06,nz=-(b[0]-a[0])/l*.06,y=gy((a[0]+b[0])/2,(a[1]+b[1])/2);addSolid([[a[0]-nx,a[1]-nz],[b[0]-nx,b[1]-nz],[b[0]+nx,b[1]+nz],[a[0]+nx,a[1]+nz]],y-1.5,y+1)}
  lamp(-243.7,-4.2,0,16);
  const flag=(x,z,s)=>far(300,()=>{const y=gy(x,z)+4.6;for(const q of[0,2.3])box(.9,.03,.03,blk,x+s*.5,y+q,z);for(const k of[0,Math.PI])add(new THREE.PlaneGeometry(.7,2.2),banM,x+s*.52,y+1.15,z+Math.cos(k)*.012,{ry:k})});flag(-243.7,-4.2,1);flag(-231.6,16.5,1);
  const warn=new THREE.MeshStandardMaterial({map:tex(128,128,g=>{g.fillStyle='#e9b200';g.fillRect(0,0,128,128);g.strokeStyle='#1c1a16';g.lineWidth=4;g.strokeRect(6,6,116,116);g.translate(64,64);g.rotate(-Math.PI/4);g.fillStyle='#1c1a16';g.beginPath();g.arc(4,-30,8,0,7);g.fill();g.lineWidth=9;g.lineCap='round';for(const L of[[[2,-18],[0,6],[14,32]],[[0,6],[-6,20],[-16,32]],[[2,-16],[16,-4],[22,6]],[[2,-16],[-12,-6],[-16,6]]]){g.beginPath();L.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.stroke()}}),roughness:.5});
  const ped=(x,z,ry)=>{const y=post(x,z,3.2),g=new THREE.PlaneGeometry(.76,.76).rotateZ(Math.PI/4);add(g,warn,x+Math.sin(ry)*.04,y+2.7,z+Math.cos(ry)*.04,{ry});add(g,alu,x+Math.sin(ry)*.03,y+2.7,z+Math.cos(ry)*.03,{ry:ry+Math.PI})};
  ped(-240.6,-3.9,Math.PI/2);ped(-219.2,16.5,-Math.PI/2);stopSign(-258.6,-10.6,2.5);
  // parking signs: red lettering on white, facing the kerb lane
  const pk=new THREE.MeshStandardMaterial({map:tex(128,192,(g,W,H)=>{g.fillStyle='#f2f1ec';g.fillRect(0,0,W,H);g.fillStyle='#b3221c';g.fillRect(6,6,W-12,H-12);g.fillStyle='#fff';g.textAlign='center';g.font='bold 27px Arial,Helvetica,sans-serif';g.fillText('NO',64,56);g.fillText('STANDING',64,92,108);g.fillText('ANYTIME',64,128,104);g.fillRect(24,152,80,6)}),roughness:.5}),pg=new THREE.PlaneGeometry(.31,.46);
  far(140,()=>{for(const[x,z,a]of[[-218.4,16.6,0],[-245.9,16.6,0],[-234,-247.9,Math.PI/2],[-220.3,-218.2,Math.PI/2]]){const y=post(x,z,2.9);for(const k of[0,Math.PI])add(pg,pk,x+Math.sin(a+k)*.035,y+2.45,z+Math.cos(a+k)*.035,{ry:a+k})}})}
 // ---- the Citi Bike dock on the north kerb of 116th Street near Broadway
 {const z=-1.9,bl=flat1('#1f4fa3',.4,.2,'cb'),y0=x=>gy(x,z),X=range(-172.6,-163.4,12);
  const D=mergeGeometries([new THREE.BoxGeometry(.18,.75,.32).translate(0,.4,0),new THREE.BoxGeometry(.78,.05,.9).translate(0,.03,.1)]);inst(D,zinc,X.map(x=>[x,y0(x),z]));inst(new THREE.BoxGeometry(.2,.1,.34),bl,X.map(x=>[x,y0(x)+.82,z]));
  const on=X.filter((_,i)=>[1,4,5,6,8,9,10].includes(i)),tb=(a,b,r=.022)=>{const A=new THREE.Vector3(0,...a),d=new THREE.Vector3(0,...b).sub(A),g=new THREE.CylinderGeometry(r,r,d.length(),6).toNonIndexed();g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()));return g.translate(0,a[0]+d.y/2,a[1]+d.z/2)};
  const frameG=mergeGeometries([tb([.335,.36],[1.07,.46],.03),tb([.34,.95],[.95,.42],.03),tb([.3,1],[.75,.48],.05),tb([.3,1],[.88,1.18],.03),tb([.33,1.52],[.3,1],.03),tb([.33,1.52],[.62,1.1],.02),new THREE.BoxGeometry(.09,.32,.5).toNonIndexed().translate(0,.55,1.52),new THREE.BoxGeometry(.05,.05,.52).toNonIndexed().translate(0,.72,.3)]);
  const trim=mergeGeometries([.36,1.52].map(z=>new THREE.TorusGeometry(.31,.024,6,20).rotateY(Math.PI/2).translate(0,.335,z)).concat([new THREE.BoxGeometry(.56,.03,.03).translate(0,1.05,.44),new THREE.BoxGeometry(.18,.07,.27).translate(0,.95,1.2),new THREE.BoxGeometry(.3,.02,.08).translate(0,.3,1)]));
  far(260,()=>{inst(frameG,bl,on.map(x=>[x,y0(x),z]));inst(trim,hyB,on.map(x=>[x,y0(x),z]))});
  const x=-161.9,y=y0(x);box(.42,1.9,.24,zinc,x,y,z);decal((g,W,H)=>{g.fillStyle='#1f4fa3';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='bold 40px Arial,Helvetica,sans-serif';g.textAlign='center';g.fillText('citi bike',W/2,60,W-16);g.fillRect(16,90,W-32,150);g.fillStyle='#cfd8cf';g.fillRect(22,96,W-44,138)},160,256,.38,.62,x,y+1.45,z+.135,0,{far:120});
  solid(-173,-161.6,z-.2,z+.2,y-1.5,y+1);for(const q of on)solid(q-.2,q+.2,z,z+1.8,y-1.5,y+1)}
 // ---- cars parked at the kerbs: saloons, sport-utilities and white vans, each a pressed body with wheel arches and a tapered glass cabin
 {const F3=a=>new THREE.Float32BufferAttribute(a,3);
  // side profile of the lower body with the arches cut out. P runs from the front sill over the top to the rear sill; W is where the wheels are.
  const lower=(P,W,r,w,b)=>{const s=new THREE.Shape(),bt=P[0][1];s.moveTo(...P[0]);for(const q of P.slice(1))s.lineTo(...q);for(const c of[-W,W]){const a=Math.asin((r-bt)/(r+.06));const d=(r+.06)*Math.cos(a);s.lineTo(c-d,bt);s.absarc(c,r,r+.06,Math.PI+a,-a,true)}s.closePath();
   const g=new THREE.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:9});g.translate(0,0,-(w-2*b)/2);g.rotateY(-Math.PI/2);return toCreasedNormals(g,.5)};
  // the cabin: [front, roof front, roof rear, rear] along the car, belt and roof heights, half-widths at each. Returns the painted shell and the glass laid just proud of it.
  const cabin=(U,yb,yr,hb,hr,posts)=>{const p=[],gl=[];const q=(o,a,b,c,d)=>o.push(...a,...b,...c,...a,...c,...d),V=(s,t,v,o=0)=>{const u0=U[0]+(U[1]-U[0])*v,u1=U[3]+(U[2]-U[3])*v;return[s*(hb+(hr-hb)*v+o),yb+(yr-yb)*v,u0+(u1-u0)*t]};
   for(const s of[-1,1]){const A=[V(s,0,0),V(s,1,0),V(s,1,1),V(s,0,1)];s>0?q(p,A[0],A[1],A[2],A[3]):q(p,A[3],A[2],A[1],A[0]);const T=[.035,...posts,.965];for(let i=0;i<T.length-1;i++){const a=T[i]+(i?.012:0),b=T[i+1]-.012,G=[V(s,a,.07,.012),V(s,b,.07,.012),V(s,b,.86,.012),V(s,a,.86,.012)];s>0?q(gl,...G):q(gl,G[3],G[2],G[1],G[0])}}
   for(const t of[0,1]){const e=t?-.015:.015,L=(o,v,k)=>{const L0=V(-1,t,v),R0=V(1,t,v);return[[L0[0]*k,L0[1]+o*.4,L0[2]+e*(o?1:0)],[R0[0]*k,R0[1]+o*.4,R0[2]+e*(o?1:0)]]};const[a,b]=L(0,0,1),[d,c]=L(0,1,1);t?q(p,b,a,d,c):q(p,a,b,c,d);const[a2,b2]=L(.02,.05,.92),[d2,c2]=L(.02,.93,.92);t?q(gl,b2,a2,d2,c2):q(gl,a2,b2,c2,d2)}
   const a=V(-1,0,1),b=V(1,0,1),c=V(1,1,1),d=V(-1,1,1);q(p,a,b,c,d);const mk=o=>{const g=new THREE.BufferGeometry();g.setAttribute('position',F3(o));g.computeVertexNormals();return g};return[mk(p),mk(gl)]};
  const strip2=(...g)=>mergeGeometries(g.map(q=>{const n=q.index?q.toNonIndexed():q;for(const k of Object.keys(n.attributes))if(k!=='position'&&k!=='normal')n.deleteAttribute(k);n.clearGroups();return n})),bx=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const make=o=>{const{P,W,r,w,L}=o,[sh,gl]=cabin(...o.cab),wh=(R,t,n,off)=>[-1,1].flatMap(s=>[-W,W].map(z=>new THREE.CylinderGeometry(R,R,t,n).rotateZ(Math.PI/2).translate(s*(w/2-off),r,z))),f=L/2,yb=o.cab[1];
   return{paint:strip2(lower(P,W,r,w,.07),sh,...[-1,1].map(s=>bx(.2,.13,.12,s*(w/2+.08),yb+.1,o.cab[0][0]-.32))),glass:gl,
    black:strip2(...wh(r,.23,18,.13),...[-1,1].flatMap(s=>[-W,W].flatMap(z=>[0,1,2,3,4].map(i=>new THREE.BoxGeometry(.012,r*.36,r*.15).translate(0,r*.42,0).rotateX(i*1.2566+z).translate(s*(w/2-.004),r,z)))),...[-1,1].flatMap(s=>o.seams.map(z=>bx(.012,yb-.42,.014,s*(w/2+.002),(yb+.36)/2,z))),...[-1,1].flatMap(s=>o.seams.slice(0,2).map(z=>bx(.03,.03,.16,s*(w/2+.008),yb-.12,z+.16))),bx(w-.12,.3,L-1.1,0,.2,0),bx(w*.5,.17,.04,0,o.gr,f-.015),bx(w*.78,.11,.05,0,.33,f-.03),bx(w*.7,.12,.05,0,.34,-f+.03),...[-1,1].map(s=>bx(.012,.014,L*.5,s*(w/2+.002),yb-.02,-.15))),
    metal:strip2(...wh(r*.66,.245,16,.13),bx(.5,.12,.02,0,.5,f+.012),bx(.5,.13,.02,0,o.pl,-f-.012)),hl:strip2(...[-1,1].map(s=>bx(.38,.14,.1,s*(w/2-.27),o.hy,f-.1))),tl:strip2(...[-1,1].map(s=>bx(.3,.17,.08,s*(w/2-.23),o.ty,-f+.045)))}};
  const K=[make({seams:[-.35,-1.2,.72],L:4.7,w:1.82,W:1.38,r:.33,gr:.6,pl:.72,hy:.68,ty:.84,P:[[2.2,.24],[2.32,.32],[2.35,.55],[2.28,.72],[2,.82],[1.05,.95],[-1.55,1.0],[-2.2,.98],[-2.33,.86],[-2.35,.5],[-2.28,.3],[-2.18,.24]],cab:[[1.15,.3,-1.0,-1.85],.94,1.44,.84,.6,[.5]]}),
   make({seams:[-.35,-1.25,.72],L:4.7,w:1.88,W:1.38,r:.37,gr:.78,pl:.9,hy:.86,ty:1.04,P:[[2.2,.3],[2.32,.4],[2.35,.72],[2.28,.92],[1.95,1.03],[1.15,1.1],[-2.2,1.14],[-2.32,1.0],[-2.35,.6],[-2.28,.38],[-2.18,.3]],cab:[[1.25,.5,-1.95,-2.28],1.08,1.7,.88,.68,[.38,.72]]}),
   make({seams:[.45,-.8,1.5],L:5.4,w:2.0,W:1.75,r:.36,gr:.76,pl:.8,hy:.8,ty:1.1,P:[[2.55,.3],[2.67,.4],[2.7,.75],[2.62,.98],[1.95,1.12],[-2.62,1.16],[-2.7,1.0],[-2.7,.5],[-2.62,.3]],cab:[[2.0,1.35,-2.6,-2.68],1.1,2.1,.95,.83,[.3]]})];
  // the van has no windows behind the doors
  {const g=K[2].glass,p=g.attributes.position,k=[];for(let i=0;i<p.count;i+=3){const z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;if(z>.4)for(let j=0;j<3;j++)k.push(p.getX(i+j),p.getY(i+j),p.getZ(i+j))}g.setAttribute('position',F3(k));g.deleteAttribute('normal');g.computeVertexNormals()}
  const C=[];for(let z=-292;z<-34;z+=5.9){const no=z>-261&&z<-227;if(hsh(z,1,3)>.16&&!no&&Math.abs(z+127)>4&&Math.abs(z+214.6)>4)C.push([-232.32,z,0]);if(hsh(z,2,5)>.2&&!(z>-250&&z<-222)&&Math.abs(z+158)>4&&Math.abs(z+214.8)>5.9)C.push([-221.98,z+2,Math.PI])}
  for(let x=-206;x<-158;x+=6)if(hsh(x,3,7)>.15&&Math.abs(x+200.6)>3)C.push([x,14.75,Math.PI/2]);for(let x=-267;x<-247;x+=6)if(hsh(x,3,7)>.15&&Math.abs(x+249.6)>3)C.push([x,14.75,Math.PI/2]);C.push([-253,.0,-Math.PI/2],[-245.5,-.6,-Math.PI/2],[-206,-1.7,-Math.PI/2],[-190,-1.7,-Math.PI/2]);
  const tyre=flat1('#23211f',.85,0,'bsty'),rim=flat1('#8b8e92',.35,.75,'bsrim'),hl=flat1('#dfe3e6',.15,.1,'bshl'),tl=flat1('#6d0d0a',.3,0,'bstl'),cg=flat1('#1d2022',.07,0,'bscg');
  const M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),one=new THREE.Vector3(1,1,1),cols=['#b9bcc0','#26272a','#3b4046','#e4e4e2','#5a1412','#1d2c44','#6b6e70','#2c332e','#7d8a93'],k=new THREE.Color();
  C.forEach((c,i)=>{const t=hsh(i,4,9);c[3]=t<.5?0:t<.965?1:2});
  K.forEach((G,t)=>{const N=C.map((c,i)=>[c,i]).filter(([c])=>c[3]===t),L=N.map(([c])=>[c[0],0,c[1]]);const ms=[inst(G.paint,carP,L),inst(G.glass,cg,L),inst(G.black,tyre,L),inst(G.metal,rim,L),inst(G.hl,hl,L),inst(G.tl,tl,L)];
   N.forEach(([[x,z,ry],i],j)=>{const dx=Math.sin(ry)*1.4,dz=Math.cos(ry)*1.4,yf=gyT(x+dx,z+dz),yb=gyT(x-dx,z-dz);M.compose(v.set(x,(yf+yb)/2,z),q.setFromEuler(e.set(-Math.atan2(yf-yb,2.8),ry,0,'YXZ')),one);for(const m of ms)m.setMatrixAt(j,M);ms[0].setColorAt(j,k.set(t===2?'#e8e8e4':cols[hsh(i,7,2)*cols.length|0]));solid(x-(Math.abs(dx)>.5?2.3:.9),x+(Math.abs(dx)>.5?2.3:.9),z-(Math.abs(dz)>.5?2.3:.9),z+(Math.abs(dz)>.5?2.3:.9),yb-1,yb+1.5)});
   for(const m of ms){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();if(m.instanceColor)m.instanceColor.needsUpdate=true}})}
}
