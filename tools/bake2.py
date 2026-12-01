# Step 3 of the data build. Adds real ground heights (raw/dem.tif) and the 3D city model
# (raw/gml.json) to raw/world.json and writes the file the app loads: public/world2.json.
import json,math,sys
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
sys.path.insert(0,os.path.join(ROOT,'tools'))
import dem
W=json.load(open(os.path.join(ROOT,'raw/world.json')));G=json.load(open(os.path.join(ROOT,'raw/gml.json')))
X0,Z0,ST,NX,NZ=-1000,-1000,5,401,381
H=[]
for j in range(NZ):
    for i in range(NX):
        v=dem.h(X0+i*ST,Z0+j*ST)
        H.append(None if v is None else round(max(v,-41.5),1))
for j in range(NZ):
    last=None
    for i in range(NX):
        k=j*NX+i
        if H[k] is None:
            H[k]=last if last is not None else -20
        last=H[k]
W['hf']=dict(X0=X0,Z0=Z0,ST=ST,NX=NX,NZ=NZ,H=H)
def ins(x,z,R):
    c=False;j=len(R)-1
    for i in range(len(R)):
        if (R[i][1]>z)!=(R[j][1]>z) and x<(R[j][0]-R[i][0])*(z-R[i][1])/(R[j][1]-R[i][1])+R[i][0]:c=not c
        j=i
    return c
out=[];used=set()
bb=[(min(p[0] for p in b['r']),max(p[0] for p in b['r']),min(p[1] for p in b['r']),max(p[1] for p in b['r'])) for b in W['bld']]
def dist(p,q):return (p[0]-q[0])**2+(p[2]-q[2])**2
for k,fs in G.items():
    xs=[p[0] for t,P in fs for p in P];zs=[p[2] for t,P in fs for p in P];ys=[p[1] for t,P in fs for p in P]
    cx,cz=(min(xs)+max(xs))/2,(min(zs)+max(zs))/2
    if not(-900<cx<900 and -900<cz<880):continue
    if max(ys)-min(ys)<2:continue
    gr=[P for t,P in fs if t=='g']
    if not gr:continue
    g=max(gr,key=len)
    mi=None
    for i,b in enumerate(W['bld']):
        x0,x1,z0,z1=bb[i]
        if cx<x0-5 or cx>x1+5 or cz<z0-5 or cz>z1+5:continue
        mx,mz=sum(p[0] for p in g)/len(g),sum(p[2] for p in g)/len(g)
        n=sum(ins(p[0]*.8+mx*.2,p[2]*.8+mz*.2,b['r']) for p in g)/len(g)
        if n>.5:mi=i;break
    e=dict(f=[[ 'rwg'.index(t[0]), [round(c,1 if abs(cx)>330 or abs(cz)>480 else 2) for p in P for c in p]] for t,P in fs if t[0]!='g' and 'i' not in t],r=[[p[0],p[2]] for p in g],y0=min(ys),y1=max(ys))
    if mi is not None:
        b=W['bld'][mi];used.add(mi)
        if 'n' in b:e['n']=b['n']
        e['yr']=b['y']
    if -110<cx<130 and -298<cz<166:e['c']=1
    out.append(e)
# footprints with no 3D match (built after the 2014 survey)
ex=[b for i,b in enumerate(W['bld']) if i not in used]
W['bld3']=out;W['ex']=ex
print(len(out),'3d',len(ex),'extrude', [b.get('n') for b in ex if b.get('n')][:40], sum(len(b['f']) for b in out))
json.dump(W,open(os.path.join(ROOT,'public/world2.json'),'w'),separators=(',',':'))
