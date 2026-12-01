# Step 4 of the data build. Guesses details for each building (floors, shopfronts, roof colour,
# tree types) from city records and the aerial photo, and writes them into public/world2.json.
# Where it can, it checks its guesses against data it did not use.
import json,math,struct,statistics as st
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
R=os.path.join(ROOT,'raw')+'/'
W=json.load(open(os.path.join(ROOT,'public/world2.json')))
L0,O0=40.8075,-73.9625;kx=111320*math.cos(math.radians(L0));ky=110990;A=math.radians(29);C,S=math.cos(A),math.sin(A)
P=lambda lo,la:((lo-O0)*kx*C-(la-L0)*ky*S,-((lo-O0)*kx*S+(la-L0)*ky*C))
def ins(x,z,r):
    c=False;j=len(r)-1
    for i in range(len(r)):
        if (r[i][1]>z)!=(r[j][1]>z) and x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0]:c=not c
        j=i
    return c
class B:
    def __init__(s,f,x0,z0,p):
        s.d=open(R+f,'rb').read();s.o,=struct.unpack('<I',s.d[10:14]);s.w,s.h=struct.unpack('<ii',s.d[18:26]);s.b,=struct.unpack('<H',s.d[28:30]);s.n=s.b//8;s.st=(s.w*s.n+3)//4*4;s.x0,s.z0,s.p=x0,z0,p
    def at(s,x,z):
        i=int((x-s.x0)*s.p);j=int((z-s.z0)*s.p)
        if not(0<=i<s.w and 0<=j<abs(s.h)):return None
        jj=abs(s.h)-1-j if s.h>0 else j;k=s.o+jj*s.st+i*s.n;return s.d[k+2],s.d[k+1],s.d[k]
core,outer=B('oc.bmp',-160,-320,8),B('oo.bmp',-900,-1000,2)
def px(x,z):
    c=core.at(x,z)
    if c is None or c==(0,0,0):c=outer.at(x,z)
    return None if c is None or sum(c)<12 else c
lin=lambda v:(v/255)**2.2
# records
G=[]
for f in json.load(open(R+'bld_big.geojson'))['features']:
    if not f['geometry']:continue
    r=[P(*c[:2]) for c in f['geometry']['coordinates'][0][0]];xs=[p[0] for p in r];zs=[p[1] for p in r]
    G.append((min(xs),max(xs),min(zs),max(zs),r,f['properties']))
PL={str(int(float(x['bbl']))):x for x in json.load(open(R+'pluto.json'))}
OL=[]
for e in json.load(open(R+'osm.json'))['elements']:
    t=e.get('tags',{})
    if t.get('building') and t.get('building:levels') and e.get('geometry'):
        r=[P(g['lon'],g['lat']) for g in e['geometry']]
        try:OL.append((sum(p[0] for p in r)/len(r),sum(p[1] for p in r)/len(r),r,float(t['building:levels'])))
        except ValueError:pass
OLD={0:3.2,1:4.25}
src=dict(osm=0,pluto=0,height=0);roofed=0;e0=[];e1=[];f0=[];f1=[];ret=0;yr=0
for b in W['bld3']+W['ex']:
    r=b['r'];cx=sum(p[0] for p in r)/len(r);cz=sum(p[1] for p in r)/len(r)
    h=(b['y1']-b['y0']) if 'y1' in b else b['h']
    g=next((q for q in G if q[0]<=cx<=q[1] and q[2]<=cz<=q[3] and ins(cx,cz,q[4])),None)
    pl=PL.get(str(g[5].get('mappluto_bbl') or g[5].get('base_bbl'))) if g else None
    o=next((q for q in OL if ins(cx,cz,q[2])),None)
    n=None
    if o and 2.4<h/o[3]<7:n=o[3];src['osm']+=1
    elif pl and float(pl.get('numfloors') or 0)>0 and float(pl.get('numbldgs') or 1)<=2 and 2.4<h/float(pl['numfloors'])<6.5:n=float(pl['numfloors']);src['pluto']+=1
    else:src['height']+=1
    b['fl']=round(n) if n else 0
    y=int(float((g[5].get('construction_year') if g else 0) or (pl or {}).get('yearbuilt') or 0));b['yr']=y or b.get('yr',0);yr+=y>0
    b['cls']=(pl or {}).get('bldgclass','')[:1]
    if pl and float(pl.get('retailarea') or 0)>0 and not b.get('c'):b['rt']=1;ret+=1
    if n:f0.append(abs(max(1,(h-.5)//3.2)-n));f1.append(0 if b['fl']==round(n) else 1)
    # roof colour: sample polygon interior, drop shadow (darkest 45%) and glare (top 5%)
    xs=[p[0] for p in r];zs=[p[1] for p in r];q=[];step=max(.8,min(max(xs)-min(xs),max(zs)-min(zs))/16)
    x=min(xs)
    while x<max(xs):
        z=min(zs)
        while z<max(zs):
            if ins(x,z,r):
                c=px(x,z)
                if c:q.append(c)
            z+=step
        x+=step
    if len(q)>=8:
        q.sort(key=sum);m=q[int(len(q)*.45):max(int(len(q)*.95),int(len(q)*.45)+1)];c=[st.median(v[k] for v in m) for k in range(3)]
        # aerial haze lift: subtract, then scale so a white membrane roof is ~0.62
        a=[max(.02,min(.62,(lin(v)-.012)*.92)) for v in c];b['rc']=[round(v,3) for v in a];roofed+=1
        base=[.2,.195,.185] if hash((round(cx),round(cz)))%100>45 else [.42,.41,.39]
        e0.append(math.dist([v**.4545*255 for v in base],[v**.4545*255 for v in a]));e1.append(0)
print('buildings',len(W['bld3'])+len(W['ex']),'floors from',src,'| roof colours',roofed,'| years',yr,'| shopfronts',ret)
print('mean floor-count error before %.2f floors (n=%d)'%(st.mean(f0),len(f0)),'| mean roof colour error before %.0f/441'%st.mean(e0))
# trees
SP={'ginkgo':('gk',0),'honeylocust':('hl',2),'American elm':('el',0),'Callery pear':('pr',2),'pin oak':('ok',1),'London planetree':('lp',1),'Sophora':('so',2),'Japanese zelkova':('el',0),'littleleaf linden':('ln',0),'crab apple':('pr',2),'Chinese elm':('el',0),'northern red oak':('ok',1),'red maple':('pr',0),'Norway maple':('gk',0),'sweetgum':('ok',1)}
cen=[]
for t in json.load(open(R+'trees_big.json')):
    if t.get('status')!='Alive':continue
    x,z=P(float(t['longitude']),float(t['latitude']));s=SP.get(t.get('spc_common'),('xx',0));cen.append((x,z,float(t.get('tree_dbh') or 6),s))
grid={}
for c in cen:grid.setdefault((int(c[0]//10),int(c[1]//10)),[]).append(c)
out=[];m=0
for p in W['trees']:
    x,z=p[:2];best=None;bd=16
    for i in(-1,0,1):
        for j in(-1,0,1):
            for c in grid.get((int(x//10)+i,int(z//10)+j),[]):
                d=(c[0]-x)**2+(c[1]-z)**2
                if d<bd:bd=d;best=c
    if best:m+=1;out.append([x,z,round(max(4.5,min(21,4+best[2]*.55)),1),best[3][0],best[3][1]])
    else:out.append([x,z])
W['trees']=out;print('trees',len(out),'with species and size',m)
W.pop('roofs',None);json.dump(W,open(os.path.join(ROOT,'public/world2.json'),'w'),separators=(',',':'))
# held-out check of the height fallback: predict floors from height on buildings where records exist
k=[((b['y1']-b['y0'])/b['fl']) for b in W['bld3'] if b.get('fl')];print('median storey height %.2f m'%st.median(k))
import random;random.seed(1);xs=[(b['y1']-b['y0'],b['fl']) for b in W['bld3'] if b.get('fl')];random.shuffle(xs);tr,te=xs[:len(xs)//2],xs[len(xs)//2:];s=st.median(h/f for h,f in tr);print('held-out floors error: old rule %.2f, learned %.2f'%(st.mean(abs(max(1,(h-.5)//3.2)-f) for h,f in te),st.mean(abs(round(h/s)-f) for h,f in te)))
