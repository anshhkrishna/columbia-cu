// The hand-built landmarks now live in src/parts/, one file per place (low.js, butler.js, barnard-hall.js ...).
// This file only starts them. See src/parts/README.md.
import {loadParts as load,buildParts} from './parts/index.js';import {setLite} from './kit.js';
// lite: build the places without their close-up detail
export const loadParts=lite=>{setLite(lite);return load()};
// builds every part; returns a function to call each frame (it hides far-off detail)
export function buildLandmarks(scene,cam){const up=buildParts(scene);return cam?()=>up(cam):up}
// where the lift to the top of Riverside Church's tower lets you out
buildLandmarks.tower={x:-279,y:113.25,z:-396.6};
// the trees of College Walk; the four lawns in front of Low are open grass
export const CW=[];for(let x=-92;x<=118;x+=8.2)if(x<-40||x>57.4){CW.push([x,-.6]);CW.push([x,12.7])}
