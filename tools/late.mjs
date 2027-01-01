// Writes src/parts/late.json: for every place that may be built after the start, where it is, how big, and what it
// registers while it builds (the shapes you bump into, its lamps, its walking surfaces). See buildParts in src/parts/index.js.
// Needs `npm run dev -- --port 5199` running. Usage: node tools/late.mjs
// A place is left out, and so always built at the start, when its code (or a helper file it imports) reads what other
// places registered (inside, solids, solidAt), models a sculpture on a worker thread (sculpt, warm), or adds walking
// surfaces while it builds (it then reads the ground heights they change).
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {createRequire} from 'module';
const {chromium}=createRequire(process.env.PW||import.meta.url)(process.env.PW?'playwright-core':'playwright');
const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),'../src/parts');
const reads=/\binside\(|\bsolids\b|\bsolidAt\b|\bsculpt\(|\bwarm\(/;
const early=(name,seen=new Set())=>{if(seen.has(name))return false;seen.add(name);const s=fs.readFileSync(path.join(dir,name+'.js'),'utf8');
 return reads.test(s)||[...s.matchAll(/from\s*'\.\/([\w-]+)\.js'/g)].some(m=>m[1]!=='index'&&early(m[1],seen))};
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:process.platform==='darwin'?['--use-angle=metal']:[]});const p=await b.newPage();p.setDefaultTimeout(240000);
p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('http://localhost:5199/?record&quality=full');await p.waitForFunction('window.__ms&&!document.querySelector("#go").disabled');
const got=await p.evaluate('window.__late');await b.close();
const num=v=>Math.round(v*1000)/1000,parts={};let kept=0,left=[];
for(const name of Object.keys(got).sort()){const g=got[name];if(!g||g.slabs.length||early(name)){left.push(name);continue}
 parts[name]={c:g.c.map(num),r:num(g.r),solids:g.solids,lamps:g.lamps};kept++}
fs.writeFileSync(path.join(dir,'late.json'),JSON.stringify({parts})+'\n');
console.log(`${kept} places may be built late; always at the start: ${left.join(', ')}`);
