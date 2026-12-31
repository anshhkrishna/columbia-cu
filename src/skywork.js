// Worker thread for skies: downloads one .hdr and decodes it (skydecode.js), then hands the pixels back without copying.
import {decode} from './skydecode.js';
onmessage=async({data:{id,url,cap}})=>{try{const r=await fetch(url);if(!r.ok)throw new Error(`${r.status} ${url}`);const s=decode(new Uint8Array(await r.arrayBuffer()),cap);postMessage({id,s},[s.d.buffer])}catch(e){postMessage({id,err:String(e&&e.message||e)})}};
