# Downloads the Wikimedia Commons photos used as reference for the landmarks into raw/ref and raw/street.
# The photos keep their own licenses, so they are not in this repo or its releases.
# Each folder gets a credits.txt with the author and license of every photo. Slow on purpose: Commons limits fast downloads.
import html,json,os,re,time,urllib.parse,urllib.request
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
H={'User-Agent':'columbia-cu-reference-photos/1.0'}
def get(u):
    for k in range(4):
        try:return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read()
        except Exception as e:err=e;time.sleep(8+6*k)
    print('failed:',u,err)
for d,T in json.load(open(os.path.join(ROOT,'data','photos.json'))).items():
    D=os.path.join(ROOT,'raw',d);os.makedirs(D,exist_ok=True);m={};w=960 if d=='ref' else 500
    for i in range(0,len(T),16):
        q=dict(action='query',format='json',titles='|'.join('File:'+t for t in T[i:i+16]),prop='imageinfo',iiprop='url|extmetadata',iiextmetadatafilter='Artist|LicenseShortName',iiurlwidth=w)
        for p in json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(q)) or '{}').get('query',{}).get('pages',{}).values():
            if 'imageinfo' in p:m[p['title'][5:]]=p['imageinfo'][0]
        time.sleep(4)
    with open(os.path.join(D,'credits.txt'),'w') as c:
        for i,t in enumerate(T):
            f=d[0]+'%02d.jpg'%i
            if t not in m:print('not found on Commons:',t);continue
            x=m[t].get('extmetadata',{});a=html.unescape(re.sub('<[^>]+>','',x.get('Artist',{}).get('value','unknown'))).strip()
            c.write(f"{f}  {t}  by {a}  {x.get('LicenseShortName',{}).get('value','unknown')}  {m[t]['descriptionurl']}\n")
            if os.path.exists(os.path.join(D,f)):continue
            b=get(m[t]['thumburl'])
            if b:open(os.path.join(D,f),'wb').write(b)
            time.sleep(4)
    print(d,len(m),'of',len(T))
