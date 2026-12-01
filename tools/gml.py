# Step 2 of the data build. Reads the NYC 3D building model (raw/da13.gml) and writes raw/gml.json.
import re,json,math
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
# EPSG:2263 -> lon/lat
a=6378137.0;f=1/298.257222101;e=math.sqrt(2*f-f*f);r=math.radians
def m(p):return math.cos(p)/math.sqrt(1-(e*math.sin(p))**2)
def t(p):return math.tan(math.pi/4-p/2)/((1-e*math.sin(p))/(1+e*math.sin(p)))**(e/2)
p0,p1,p2=r(40+10/60),r(40+40/60),r(41+2/60);n=(math.log(m(p1))-math.log(m(p2)))/(math.log(t(p1))-math.log(t(p2)));F=m(p1)/(n*t(p1)**n);r0=a*F*t(p0)**n;FT=1200/3937
def inv(X,Y):
    x=X*FT-300000;y=Y*FT;rr=math.hypot(x,r0-y);th=math.atan2(x,r0-y);T=(rr/(a*F))**(1/n);p=math.pi/2-2*math.atan(T)
    for _ in range(6):p=math.pi/2-2*math.atan(T*((1-e*math.sin(p))/(1+e*math.sin(p)))**(e/2))
    return -74+math.degrees(th/n),math.degrees(p)
L0,O0=40.8075,-73.9625;kx=111320*math.cos(r(L0));ky=110990;A=r(29);C,S=math.cos(A),math.sin(A)
def loc(X,Y,Z):
    lo,la=inv(X,Y);E=(lo-O0)*kx;N=(la-L0)*ky;return [round(E*C-N*S,2),round(Z*FT-42,2),round(-(E*S+N*C),2)]
out={};cur=None;typ=None;inr=False
for ln in open(os.path.join(ROOT,'raw/da13.gml'),errors='ignore'):
    if '<bldg:Building ' in ln:cur=None;pend=True;faces=[]
    elif 'RoofSurface' in ln and '</' not in ln:typ='r'
    elif 'WallSurface' in ln and '</' not in ln:typ='w'
    elif 'GroundSurface' in ln and '</' not in ln:typ='g'
    elif 'gml:interior' in ln:inr='</' not in ln
    elif '<gml:name>Bldg' in ln:name=ln.strip()[10:-11];cur=name
    elif 'posList>' in ln:
        v=re.search(r'>([^<]*)<',ln).group(1).split();X,Y=float(v[0]),float(v[1])
        if 990800<X<996800 and 229000<Y<237000 and cur:
            P=[loc(float(v[i]),float(v[i+1]),float(v[i+2])) for i in range(0,len(v)-3,3)]
            out.setdefault(cur,[]).append((typ+('i' if inr else ''),P))
print(len(out))
json.dump(out,open(os.path.join(ROOT,'raw/gml.json'),'w'))
w=json.load(open(os.path.join(ROOT,'raw/world.json')))['bld']
def ins(x,z,R):
    c=False;j=len(R)-1
    for i in range(len(R)):
        if (R[i][1]>z)!=(R[j][1]>z) and x<(R[j][0]-R[i][0])*(z-R[i][1])/(R[j][1]-R[i][1])+R[i][0]:c=not c
        j=i
    return c
for N in ['Low Memorial Library','Butler Library',"Saint Paul's Chapel",'Earl Hall','Riverside Church','General Grant National Memorial','Cathedral of Saint John the Divine','Hamilton Hall','Philosophy Hall','Havemeyer Hall','Pupin Hall','Alfred Lerner Hall','Uris Hall','Avery Hall','Kent Hall','Northwest Corner Building','Milbank Hall']:
    for b in [b for b in w if b.get('n')==N]:
        for k,fs in out.items():
            xs=[p[0] for t,P in fs for p in P];zs=[p[2] for t,P in fs for p in P];ys=[p[1] for t,P in fs for p in P]
            if ins(sum(xs)/len(xs),sum(zs)/len(zs),b['r']) and len(fs)>4:
                R=b['r'];print(N,k,'faces',len(fs),'roof',sum(t=='r' for t,_ in fs),'holes',sum('i' in t for t,_ in fs),'y',min(ys),max(ys),'x',min(xs),max(xs),'z',min(zs),max(zs),'| nyc x',min(p[0] for p in R),max(p[0] for p in R),'z',min(p[1] for p in R),max(p[1] for p in R))
