// Worker thread for skies: downloads one .hdr and decodes it (skydecode.js), then hands the pixels back without copying.
import {decode} from './skydecode.js';import {packedBytes} from './packed-data.js';
onmessage=async({data:{id,url,cap}})=>{try{const s=decode(new Uint8Array(await packedBytes(url)),cap);postMessage({id,s},[s.d.buffer])}catch(e){postMessage({id,err:String(e&&e.message||e)})}};
