// Finds every part in this folder, loads it, and hands its pieces to the rest of the app.
// A part is one .js file here. See README.md in this folder for what it may export.
import {begin,end,update,stats} from '../kit.js';import {slabs,PAINT,LEVEL} from '../ground.js';import {DROPS,STYLES} from '../city.js';import {PLACES,STOPS,TREES} from '../content.js';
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
export function buildParts(scene){for(const p of parts){if(typeof p.m.default!=='function')continue;begin(scene,p.name);const t=performance.now();try{p.m.default()}catch(e){console.error(`part ${p.name} failed while building:`,e);stats[p.name+'!']={error:String(e&&e.stack||e)}}const s=end();if(s)s.ms=Math.round(performance.now()-t)}return update}
