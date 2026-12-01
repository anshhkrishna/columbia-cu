# Last step of the data build. Applies the hand corrections in data/fixes.json to public/world2.json.
# Usage: python3 tools/fix.py                 apply
#        python3 tools/fix.py 40.8075 -73.96  show what the model has at a latitude and longitude
# The format of a fix is described in DATA.md. Applying twice changes nothing.
import json,math,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
OUT=os.path.join(ROOT,'public','world2.json')
L0,O0=40.8075,-73.9625;kx=111320*math.cos(math.radians(L0));ky=110990;A=math.radians(29);C,S=math.cos(A),math.sin(A)
def P(la,lo):e,n=(lo-O0)*kx,(la-L0)*ky;return e*C-n*S,-(e*S+n*C)
def ins(x,z,r):
    c=False;j=len(r)-1
    for i in range(len(r)):
        if (r[i][1]>z)!=(r[j][1]>z) and x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0]:c=not c
        j=i
    return c
def area(r):return abs(sum(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1] for i in range(len(r))))/2
def building(W,x,z):
    q=[b for b in W['bld3']+W['ex'] if ins(x,z,b['r'])]
    return min(q,key=lambda b:area(b['r'])) if q else None
def num(v):return isinstance(v,(int,float)) and not isinstance(v,bool)
CHECK={'fl':lambda v:type(v) is int and 1<=v<=120,'yr':lambda v:type(v) is int and 1600<=v<=2100,'rt':lambda v:v in(0,1) and type(v) is int,
 'cls':lambda v:isinstance(v,str) and len(v)<=1,'rc':lambda v:isinstance(v,list) and len(v)==3 and all(num(c) and 0<=c<=1 for c in v)}
SP={'xx','gk','hl','el','pr','ok','lp','so','ln'}
def apply(W,F):
    for i,f in enumerate(F):
        def bad(m):sys.exit('data/fixes.json, entry %d: %s'%(i,m))
        if not isinstance(f,dict):bad('must be an object')
        at=f.get('at')
        if not(isinstance(at,list) and len(at)==2 and all(map(num,at)) and 40.79<at[0]<40.83 and -73.99<at[1]<-73.94):bad('"at" must be [latitude, longitude] inside the model')
        if not f.get('source'):bad('needs a "source" (a link, or how you know)')
        x,z=P(*at);x,z=round(x,1),round(z,1);k=f.get('kind')
        if k=='building':
            s=f.get('set')
            if not(isinstance(s,dict) and s):bad('needs "set"')
            for a,v in s.items():
                if a not in CHECK or not CHECK[a](v):bad('cannot set %s to %r'%(a,v))
            b=building(W,x,z)
            if not b:bad('no building there')
            b.update(s)
        elif k=='tree-add':
            t=[x,z]
            if 'height' in f or 'species' in f:
                h,s=f.get('height'),f.get('species','xx')
                if not num(h) or not 2<=h<=40:bad('"height" must be 2 to 40 metres')
                if s not in SP:bad('"species" must be one of '+' '.join(sorted(SP)))
                # fourth value picks the species, the fifth its drawn shape
                t+=[h,s,next((q[4] for q in W['trees'] if len(q)>4 and q[3]==s),0)]
            if not any(math.hypot(q[0]-x,q[1]-z)<1 for q in W['trees']):W['trees'].append(t)
        elif k=='tree-remove':
            W['trees']=[q for q in W['trees'] if math.hypot(q[0]-x,q[1]-z)>=f.get('radius',2)]
        else:bad('"kind" must be building, tree-add or tree-remove')
if __name__=='__main__':
    W=json.load(open(OUT))
    if len(sys.argv)==3:
        la,lo=map(float,sys.argv[1:]);x,z=P(la,lo);b=building(W,x,z)
        print('x %.1f z %.1f'%(x,z));print('building',{k:v for k,v in b.items() if k not in('f','r')} if b else 'none')
        print('trees within 10 m',[q for q in W['trees'] if math.hypot(q[0]-x,q[1]-z)<10])
    else:
        F=json.load(open(os.path.join(ROOT,'data','fixes.json')));apply(W,F)
        with open(OUT,'w') as o:json.dump(W,o,separators=(',',':'))
        print(len(F),'fixes applied')
