import sys,importlib,json,base64,io
from rig import *
from multiprocessing import Pool
from PIL import Image
AN=[('idle',8),('walk',8),('atk',8),('cast',8),('die',7)];DR=[0,1,2,6,7]
def job(a):
    n,sc,an,i,m,d=a;mod=importlib.import_module(n);W,H=int(sc*4.4),int(sc*4.0);oy=int(H*.70);u=i/m if an in('idle','walk') else i/(m-1)
    global RR
    try:RR
    except NameError:RR=R(2)
    im=finish(RR.go(mod.build(an,u).text(W,H,W/2,oy,sc,d*pi/4),W,H));y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    return an,i,d,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy)
def face(n,sc,k):
    mod=importlib.import_module(n);s=mod.build('idle',.25);r=R(3);return finish(r.go(s.text(180,180,90+k[0],90+k[1],k[2],k[3]*pi/4),180,180))
if __name__=='__main__':
    n,key_,sc=sys.argv[1],sys.argv[2],float(sys.argv[3]);jobs=[(n,sc,a,i,m,d) for a,m in AN for i in range(m) for d in DR]
    with Pool(2) as p:o=p.map(job,jobs,chunksize=4)
    o.sort(key=lambda f:-f[3].shape[0]);AW=2400;x=y=h=0;pl=[]
    for f in o:
        H,W=f[3].shape[:2]
        if x+W+1>AW:x=0;y+=h+1;h=0
        pl.append((f,x,y));x+=W+1;h=max(h,H)
    A_=np.zeros((y+h+1,AW,4),np.uint8);M={}
    for f,x,y in pl:H,W=f[3].shape[:2];A_[y:y+H,x:x+W]=f[3];M[f'{f[0]}{f[1]}_{f[2]}']=[x,y,W,H,f[4],f[5]]
    im=Image.fromarray(A_);im.save(f'/home/claude/boss/{key_}.png');b=io.BytesIO();im.save(b,'WEBP',quality=84,alpha_quality=100,method=6,exact=False);L=io.BytesIO();q=im.convert('RGB').quantize(128,dither=0).convert('RGB');q.putalpha(im.getchannel('A'));q.save(L,'WEBP',lossless=True,method=6);print(key_,A_.shape,'з втратами',len(b.getvalue()),'палітра',len(L.getvalue()))
    open(f'/home/claude/boss/{key_}.webp','wb').write(b.getvalue());json.dump(M,open(f'/home/claude/boss/{key_}.json','w'),separators=(',',':'))
