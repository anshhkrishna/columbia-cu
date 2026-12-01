# Downloads NYC 2024 aerial photo tiles into raw/ortho/.
import math,urllib.request,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
from concurrent.futures import ThreadPoolExecutor as T
def tx(lo,la,z):
    n=2**z;return (lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
D=os.path.join(ROOT,'raw','ortho')+'/';os.makedirs(D,exist_ok=True)
def get(a):
    z,x,y=a;f=f'{D}{z}_{x}_{y}.jpg'
    if os.path.exists(f):return 0
    for _ in range(3):
        try:
            open(f,'wb').write(urllib.request.urlopen(f'https://tiles.arcgis.com/tiles/yG5s3afENB5iO9fj/arcgis/rest/services/NYC_Orthos_2024/MapServer/tile/{z}/{y}/{x}',timeout=20).read());return 1
        except Exception as e:err=e
    return str(err)
jobs=[]
for z,w,s,e,n in((20,-73.9660,40.8048,-73.9590,40.8108),(18,-73.9760,40.7990,-73.9490,40.8180)):
    x0,y0=tx(w,n,z);x1,y1=tx(e,s,z);print(z,int(x0),int(x1),int(y0),int(y1));jobs+=[(z,x,y) for x in range(int(x0),int(x1)+1) for y in range(int(y0),int(y1)+1)]
print(len(jobs))
with T(12) as t:r=list(t.map(get,jobs))
print(r.count(1),[q for q in r if isinstance(q,str)][:3])
