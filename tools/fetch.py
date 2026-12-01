# Downloads the source data into raw/ from this repo's GitHub release and checks every file.
# Usage: python3 tools/fetch.py            the map data (about 75 MB)
#        python3 tools/fetch.py art people chosen packs
#        python3 tools/fetch.py all        everything (about 660 MB)
#        python3 tools/fetch.py list       show the packs
import gzip,hashlib,json,os,shutil,sys,tarfile,urllib.request
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo folder
RAW=os.path.join(ROOT,'raw')
M=json.load(open(os.path.join(ROOT,'data','manifest.json')))
packs=M['packs']
def sha(path):
    h=hashlib.sha256()
    with open(path,'rb') as f:
        for b in iter(lambda:f.read(1<<20),b''):h.update(b)
    return h.hexdigest()
def get(name):
    p=packs[name];dl=os.path.join(RAW,'.dl');os.makedirs(dl,exist_ok=True)
    path=os.path.join(dl,p['file'])
    if not(os.path.exists(path) and sha(path)==p['sha256']):
        url=M['base']+M['tag']+'/'+p['file']
        print('downloading',name,'%.0f MB'%(p['bytes']/1e6),flush=True)
        with urllib.request.urlopen(url,timeout=60) as r,open(path+'.part','wb') as o:shutil.copyfileobj(r,o,1<<20)
        if sha(path+'.part')!=p['sha256']:
            os.remove(path+'.part');sys.exit(name+': the download does not match the expected checksum. Try again.')
        os.replace(path+'.part',path)
    if p['file'].endswith('.tar.gz'):
        with tarfile.open(path) as t:
            t.extractall(RAW,filter='data') if hasattr(tarfile,'data_filter') else t.extractall(RAW)
    else:
        with gzip.open(path) as f,open(os.path.join(RAW,p['file'][:-3]),'wb') as o:shutil.copyfileobj(f,o,1<<20)
    os.remove(path);print('ready:',name,flush=True)
if __name__=='__main__':
    want=sys.argv[1:] or ['geo']
    if want==['list']:
        for k,p in packs.items():print('%-7s %4.0f MB  %s'%(k,p['bytes']/1e6,p['what']))
        sys.exit()
    if want==['all']:want=list(packs)
    for k in want:
        if k not in packs:sys.exit('no pack called '+k+'. Choose from: '+', '.join(packs))
    for k in want:get(k)
