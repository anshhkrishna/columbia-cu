// Finds every part in this folder, loads it, and hands its pieces to the rest of the app.
// A part is one .js file here. See README.md in this folder for what it may export.
import * as THREE from 'three';import {begin,end,update,stats,LAMPS} from '../kit.js';import {slabs,PAINT,LEVEL} from '../ground.js';import {DROPS,STYLES,solids,addSolid,hush} from '../city.js';
import LATE from './late.json';import {PLACES,STOPS,TREES} from '../content.js';
const mods=import.meta.glob(['./*.js','!./index.js']);
export const parts=[];
// ?parts=low,butler loads only those; ?noparts loads none (handy while working on one)
export async function loadParts(){const q=new URLSearchParams(location.search),only=q.get('parts')?.split(','),names=Object.keys(mods).map(f=>f.slice(2,-3)).filter(n=>!n.startsWith('_')&&!q.has('noparts')&&(!only||only.includes(n))).sort();
 const got=await Promise.all(names.map(n=>mods[`./${n}.js`]().then(m=>({name:n,m}),e=>{console.error(`part ${n} did not load:`,e);stats[n]={error:String(e&&e.message||e)};return null})));
 for(const p of got){if(!p)continue;parts.push(p);const m=p.m;try{
   if(m.slabs)for(const s of m.slabs)slabs.push({ax:'z',steps:0,y1:s.y0,...s});
   if(m.level)LEVEL.push(...m.level);if(m.paint)PAINT.push(m.paint);if(m.drop)DROPS.push(...m.drop);if(m.photo)STYLES.push(...m.photo);
   if(m.places)PLACES.push(...m.places);if(m.stops)STOPS.push(...m.stops);if(m.trees)TREES.push(...m.trees)}catch(e){console.error(`part ${p.name}:`,e)}}
 if(typeof window!=='undefined')window.__parts=stats;return parts}
// ---- building. A place far from where the visit starts is built after the Enter button appears (buildNext), nearest first.
// What it would have registered while building, the shapes you bump into and its lamps, cannot wait:
// the trees, the people and the lamplight are worked out from them at the start. Those come from late.json instead, a record
// of what each place registered, written by `node tools/late.mjs`. A place with no record there is simply built at the start.
// Run the tool again after changing a place's collision, lamps, slabs or size; the console says so when a record is out of date.
const one=(scene,p)=>{begin(scene,p.name);const t=performance.now();try{p.m.default()}catch(e){console.error(`part ${p.name} failed while building:`,e);stats[p.name+'!']={error:String(e&&e.stack||e)}}const s=end();if(s)s.ms=Math.round(performance.now()-t)};
// ?record: note what each place registers, for tools/late.mjs (which leaves out a place that adds slabs while it builds)
const REC=typeof location!=='undefined'&&new URLSearchParams(location.search).has('record');
export const waiting=[];
// near(x,z,r): is a place centred on (x,z), r metres across the half-diagonal, close enough to build now? Leave it out to build everything.
export function buildParts(scene,near){for(const p of parts){if(typeof p.m.default!=='function')continue;const L=LATE.parts[p.name];
  if(L&&near&&!REC&&!near(L.c[0],L.c[1],L.r)){for(const s of L.solids)addSolid(s[0],s[1],s[2]);LAMPS.push(...L.lamps);waiting.push(p);continue}
  const a=[solids.length,LAMPS.length,slabs.length],n=scene.children.length;one(scene,p);
  if(REC){const b=new THREE.Box3();for(const o of scene.children.slice(n))b.expandByObject(o);
   (window.__late=window.__late||{})[p.name]=b.isEmpty()?null:{c:[(b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2],r:Math.hypot(b.max.x-b.min.x,b.max.z-b.min.z)/2,solids:solids.slice(a[0]).map(s=>[s.r,s.y0,s.y1]),lamps:LAMPS.slice(a[1]),slabs:slabs.slice(a[2])}}}
 return update}
// builds the waiting place nearest (x,z) and returns the objects it added to the scene
export function buildNext(scene,x,z){if(!waiting.length)return[];let k=0,best=1/0;waiting.forEach((p,i)=>{const L=LATE.parts[p.name],d=Math.hypot(L.c[0]-x,L.c[1]-z)-L.r;if(d<best){best=d;k=i}});
 const p=waiting.splice(k,1)[0],L=LATE.parts[p.name],a=[0,LAMPS.length,slabs.length],n=scene.children.length;hush(true);one(scene,p);a[0]=hush(false);const nl=LAMPS.length-a[1];LAMPS.length=a[1];
 if(import.meta.env.DEV&&(a[0]!==L.solids.length||nl!==L.lamps.length||slabs.length!==a[2]))console.warn(`part ${p.name}: src/parts/late.json is out of date. Run: node tools/late.mjs`);
 return scene.children.slice(n)}
