# Lists or pulls single files out of a big zip on the web without downloading all of it.
# Usage: python3 tools/zipls.py URL  [name-in-zip out-file]
import urllib.request,zipfile,io,sys,shutil
class R(io.RawIOBase):
    def __init__(s,u):
        s.u=u;s.p=0;s.n=int(urllib.request.urlopen(urllib.request.Request(u,method='HEAD')).headers['Content-Length'])
    def seekable(s):return True
    def readable(s):return True
    def tell(s):return s.p
    def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
    def readinto(s,b):
        if s.p>=s.n:return 0
        e=min(s.p+len(b),s.n)-1;d=urllib.request.urlopen(urllib.request.Request(s.u,headers={'Range':f'bytes={s.p}-{e}'})).read();b[:len(d)]=d;s.p+=len(d);return len(d)
z=zipfile.ZipFile(io.BufferedReader(R(sys.argv[1]),1<<22))
if len(sys.argv)<3:
    for i in z.infolist():print(i.file_size,i.compress_size,i.filename)
else:
    with z.open(sys.argv[2]) as f,open(sys.argv[3],'wb') as o:shutil.copyfileobj(f,o,1<<22)
