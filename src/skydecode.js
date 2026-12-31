// Reads a Radiance .hdr sky into float pixels, the way three's HDRLoader does, and takes the two measurements the
// lighting needs. Pure maths with no imports, so it runs on a worker thread (skywork.js) and the page never waits for it.
// Returns {w,h,d,bi,mean}: d is RGBA float32 with every value limited to cap, bi the index of the brightest pixel
// (the sun or the moon), mean the average brightness with each pixel counted as at most 6.
export function decode(b,cap){
 const head=String.fromCharCode.apply(null,b.subarray(0,Math.min(b.length,2048))),m=/\n\n-Y (\d+) \+X (\d+)\n/.exec(head);if(!m||head.slice(0,2)!=='#?')throw new Error('not a Radiance .hdr file');
 const h=+m[1],w=+m[2],n=w*h;let p=m.index+m[0].length,px;
 if(w<8||w>0x7fff||b[p]!==2||b[p+1]!==2||(b[p+2]&0x80))px=b.subarray(p,p+n*4);   // stored flat
 else{px=new Uint8Array(n*4);const row=new Uint8Array(w*4);   // each row stored as four runs: all the reds, greens, blues, then exponents
  for(let y=0,o=0;y<h;y++){if(b[p]!==2||b[p+1]!==2||((b[p+2]<<8)|b[p+3])!==w)throw new Error('bad .hdr row');p+=4;
   for(let q=0;q<w*4;){let c=b[p++];if(c>128){c-=128;row.fill(b[p++],q,q+c)}else{row.set(b.subarray(p,p+c),q);p+=c}if(!c)throw new Error('bad .hdr run');q+=c}
   for(let i=0;i<w;i++,o+=4){px[o]=row[i];px[o+1]=row[i+w];px[o+2]=row[i+2*w];px[o+3]=row[i+3*w]}}}
 const d=new Float32Array(n*4),S=new Float64Array(256);for(let e=0;e<256;e++)S[e]=Math.pow(2,e-128)/255;
 let bi=0,bv=0,sum=0;for(let i=0;i<n*4;i+=4){const s=S[px[i+3]],r=Math.fround(px[i]*s),g=Math.fround(px[i+1]*s),u=Math.fround(px[i+2]*s),v=r+g+u;if(v>bv){bv=v;bi=i/4}sum+=Math.min(v/3,6);d[i]=Math.min(r,cap);d[i+1]=Math.min(g,cap);d[i+2]=Math.min(u,cap);d[i+3]=1}
 return{w,h,d,bi,mean:sum/n}}
