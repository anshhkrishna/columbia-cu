// One worker thread: runs a sculpture's maths and hands the arrays back without copying them. Started by kit.js sculpt().
import {SCULPT} from './index.js';
onmessage=e=>{const{id,name,a}=e.data;try{const r=SCULPT[name](...a);postMessage({id,r},Object.values(r).map(v=>v.buffer))}catch(err){postMessage({id,err:String(err&&err.stack||err)})}};
