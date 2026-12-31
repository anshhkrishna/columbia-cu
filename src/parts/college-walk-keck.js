// Charles Keck's two granite figures against the Broadway pylons: Science (north, 1925), a bare-chested man in a long cloak with
// a globe lettered SCIENCE on his left arm, and Letters (south, 1915), a gowned woman with short curls, an open book held against her breast, looking away to her right.
// Each is modelled as one solid: rounded volumes melted together, cloth folds pressed into the surface, then turned into a mesh.
// Units inside a figure are human size (1.83 m tall, facing +z, +x to their left); the stone ones stand 3.15 m.
import {THREE,sculpt,warm,geo,add,put,far,lines,M4,stone,groundAt} from '../kit.js';

const S=1.72,GX=-107,OUT=1.13,TOP=1.63;                       // scale; gate line; how far in front of it; top of the pedestal
const fg=stone(3,'#9d9485',{k:.6,bump:.5}),fgv=stone(3,'#a99f90',{k:.6,bump:.5});fgv.vertexColors=true;   // fgv takes the soot baked into the figures

const {PI}=Math;
const PIECES=L=>[[L,'body'],[L,'head'],[L,'hand',0],[L,'hand',1]];warm('keck',[...PIECES(0),...PIECES(1)]);

export default function build(){far(260,()=>{
 for(const L of[0,1]){const x=GX-OUT,z=L?14.8:-2,y=groundAt(GX-1.2,z).h+TOP,ry=-PI/2,p=M4(x,z,ry),W=v=>{const q=p(v[0]*S,0,v[2]*S);return[q[0],y+v[1]*S,q[2]]};
  // the figure is modelled in src/sculpt/keck.js, off the main thread: body, head and two hands. They are joined here, so the baked shading survives
  sculpt('keck',PIECES(L),R=>{const bits=[],piece=(g,[X,Y,Z],q)=>{bits.push(g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(X,Y,Z),q,new THREE.Vector3(S,S,S))))},eu=(a,b,c)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(a,b,c,'YXZ'));
   piece(geo(R[0]),W([0,0,0]),eu(0,ry,0));
   // heads: he looks out to his left, she down at the page
   piece(geo(R[1]),W([L?0:.006,L?1.692:1.7,L?.034:.02]),eu(L?.14:.05,ry+(L?-.5:.34),L?.03:-.02));
   for(const r of R.slice(2))piece(geo(r),W([0,0,0]),eu(0,ry,0));
   const g=new THREE.BufferGeometry(),A={position:[],normal:[],color:[]},I=[];let n=0;for(const b of bits){for(const k in A)for(const v of b.attributes[k].array)A[k].push(v);for(const i of b.index.array)I.push(i+n);n+=b.attributes.position.count}for(const k in A)g.setAttribute(k,new THREE.Float32BufferAttribute(A[k],3));g.setIndex(I);const m=new THREE.Mesh(g,fgv);m.castShadow=m.receiveShadow=true;m.name='college-walk-keck';put(m)});
  if(L){// the open book, its covers a finger thick, leaning back on her right hand
   const qy=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),ry),B=new THREE.BoxGeometry(1,1,1);for(const[cx,cz,w0,q]of[[-.205,.222,.215,-1],[-.025,.236,.155,1]])for(const[dw,hh,t,o]of[[0,.255,.012,0],[-.012,.24,.022,-.015]]){const c=add(B,fg,...W([cx,1.295,cz+o]),{s:[(w0+dw)*S,hh*S,t*S]});c.quaternion.copy(qy).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.12,q*.28,.05,'YXZ')))}}
  else{// the word runs round the globe
   const w=W([.185,1.19,.215]),e=lines(['SCIENCE'],.29,.085,w[0],w[1],w[2],ry+.35,360,{color:'#4c463d',shade:'#fff5'}),ph=1.75,th=.5;e.geometry=new THREE.SphereGeometry(.1045*S,24,6,PI/2-ph/2,ph,PI/2-th/2-.12,th)}}})}
