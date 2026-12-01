// Stitches aerial photo tiles into one image lined up with the model.
// Usage: node tools/warp.mjs zoom x0 z0 x1 z1 pixelsPerMetre out.png
import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire(process.env.PW||import.meta.url)(process.env.PW?'playwright-core':'playwright');
const [,,Z,x0,z0,x1,z1,ppm,out]=process.argv.map((v,i)=>i>1&&i<8?+v:v);const D=new URL('../raw/ortho/',import.meta.url).pathname;
const L0=40.8075,O0=-73.9625,kx=111320*Math.cos(L0*Math.PI/180),ky=110990,a=29*Math.PI/180,C=Math.cos(a),S=Math.sin(a),n=2**Z;
const px=(x,z)=>{const N=-z,e=x*C+N*S,no=-x*S+N*C,lo=O0+e/kx,la=L0+no/ky;return[(lo+180)/360*n*256,(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2*n*256]};
const o=px(x0,z0),ux=px(x1,z0),uz=px(x0,z1),W=(x1-x0)*ppm,H=(z1-z0)*ppm;
// tile px -> canvas px is the inverse of this affine
const A=(ux[0]-o[0])/W,B=(ux[1]-o[1])/W,c=(uz[0]-o[0])/H,d=(uz[1]-o[1])/H,det=A*d-B*c;
const T=[d/det,-B/det,-c/det,A/det,0,0];T[4]=-(T[0]*o[0]+T[2]*o[1]);T[5]=-(T[1]*o[0]+T[3]*o[1]);
const corners=[o,ux,uz,px(x1,z1)],mx=Math.min(...corners.map(p=>p[0])),Mx=Math.max(...corners.map(p=>p[0])),my=Math.min(...corners.map(p=>p[1])),My=Math.max(...corners.map(p=>p[1]));
const tiles=[];for(let i=Math.floor(mx/256);i<=Mx/256;i++)for(let j=Math.floor(my/256);j<=My/256;j++){const f=`${D}${Z}_${i}_${j}.jpg`;if(fs.existsSync(f))tiles.push([i,j,'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64')])}
const b=await chromium.launch({executablePath:process.env.CHROME||undefined});const p=await b.newPage();
const r=await p.evaluate(async({tiles,T,W,H,out})=>{const k=document.createElement('canvas');k.width=W;k.height=H;const g=k.getContext('2d');g.setTransform(...T);const bx=tiles[0][0],by=tiles[0][1];const ts=await Promise.all(tiles.map(t=>new Promise(r=>{const i=new Image;i.onload=()=>r([t[0],t[1],i]);i.onerror=()=>r(null);i.src=t[2]})));for(const t of ts)if(t)g.drawImage(t[2],t[0]*256,t[1]*256,256.6,256.6);return k.toDataURL('image/jpeg',.86)},{tiles,T,W,H});
fs.writeFileSync(out,Buffer.from(r.split(',')[1],'base64'));console.log(out,W,H,fs.statSync(out).size,tiles.length);await b.close();
