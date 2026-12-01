# Reads the ground height map raw/dem.tif. Used by bake2.py. h(x,z) gives the height.
import struct,math,json
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
d=open(os.path.join(ROOT,'raw/dem.tif'),'rb').read()
o=struct.unpack('<I',d[4:8])[0];n=struct.unpack('<H',d[o:o+2])[0];T={}
for i in range(n):
    t,ty,c,v=struct.unpack('<HHII',d[o+2+12*i:o+14+12*i]);T[t]=(ty,c,v)
W,H=T[256][2],T[257][2]
print({k:T[k] for k in T if k in(256,257,258,259,273,278,279,322,323,324)})
def arr(t):
    ty,c,v=T[t]
    if c==1:return [v]
    return list(struct.unpack('<%d%s'%(c,'I' if ty==4 else 'H'),d[v:v+c*(4 if ty==4 else 2)]))
img=[None]*H
if 322 in T:
    tw,th=T[322][2],T[323][2];off=arr(324);nx=-(-W//tw);rows=[[0.0]*W for _ in range(H)]
    for k,of in enumerate(off):
        tx,ty=k%nx,k//nx
        for y in range(th):
            Y=ty*th+y
            if Y>=H:break
            w=min(tw,W-tx*tw);rows[Y][tx*tw:tx*tw+w]=struct.unpack('<%df'%w,d[of+y*tw*4:of+y*tw*4+w*4])
else:
    so=arr(273);rps=T.get(278,(0,0,H))[2];rows=[]
    for y in range(H):
        of=so[y//rps]+(y%rps)*W*4;rows.append(struct.unpack('<%df'%W,d[of:of+W*4]))
w,s,e,nn=-73.9760,40.7990,-73.9490,40.8180
L0,O0=40.8075,-73.9625;kx=111320*math.cos(math.radians(L0));ky=110990;A=math.radians(29);C,S=math.cos(A),math.sin(A)
def h(x,z):
    N=-z;E=x*C+N*S;M=-x*S+N*C;lo=O0+E/kx;la=L0+M/ky;u=(lo-w)/(e-w)*W-.5;v=(nn-la)/(nn-s)*H-.5;i,j=int(u),int(v)
    if i<0 or j<0 or i>=W-1 or j>=H-1:return None
    f,g=u-i,v-j;return (rows[j][i]*(1-f)+rows[j][i+1]*f)*(1-g)+(rows[j+1][i]*(1-f)+rows[j+1][i+1]*f)*g-42
if __name__=='__main__':
    P=lambda n,l:print(n,' '.join('%g:%.1f'%(k,h(*p)) for k,p in l))
    P('x=10 z',[(z,(10,z)) for z in range(-165,112,3)])
    P('x=-5 z',[(z,(-5,z)) for z in range(-75,30,2)])
    P('CW x',[(x,(x,6)) for x in range(-150,180,6)])
    P('x=-40 z',[(z,(-40,z)) for z in range(-300,170,10)])
    P('x=55 z',[(z,(55,z)) for z in range(-300,170,10)])
    P('x=-114 z',[(z,(-114,z)) for z in range(-320,180,12)])
    P('x=134 z',[(z,(134,z)) for z in range(-320,180,12)])
    P('x=97 z',[(z,(97,z)) for z in range(-300,166,8)])
    P('x=-60 z',[(z,(-60,z)) for z in range(-300,166,8)])
    P('x=145 z',[(z,(145,z)) for z in range(-100,-20,6)])
    P('z=-20 x',[(x,(x,-20)) for x in range(-60,80,4)])
