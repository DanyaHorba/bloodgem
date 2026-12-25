import sys,json,io,base64
from m5 import *
from multiprocessing import Pool
from PIL import Image
AN=[('idle',8),('walk',8),('atk',8),('cast',8),('die',7)];DR=[0,1,2,6,7]
def job(a):
    k,an,i,m,d=a;f,sc=MOD5[k];W,H=int(sc*(9.4 if k=="lord" else 7.2 if k in("anb","ang") else 6.4)),int(sc*(8 if k=="lord" else 7.2 if k in("anb","ang") else 6.4));oy=int(H*.78);u=i/m if an in('idle','walk') else i/(m-1)
    global RR
    try:RR
    except NameError:RR=R3(2)
    im=finish(RR.go(f(an,u).text(W,H,W/2,oy,sc,d*pi/4),W,H));y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    return k,an,i,d,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy),(x0<1 or y0<1 or x1>W-1 or y1>H-1)
if __name__=='__main__':
    if sys.argv[1]=='pv':# попередній перегляд
        with Pool(2) as p:o=p.map(job,[(k,an,i,m,d) for k in sys.argv[2:] for an,i,m,d in(('idle',0,8,1),('walk',2,8,1),('atk',3,8,1),('atk',5,8,1),('cast',4,8,1),('die',3,7,1),('die',6,7,1),('idle',0,8,7))],chunksize=2)
        R_=[]
        for r in range(0,len(o),8):
            hh=max(f[4].shape[0] for f in o[r:r+8]);C=np.zeros((hh+4,1500,3),np.uint8)+np.uint8([70,60,56]);x=0
            for f in o[r:r+8]:
                q=f[4];a,b=q.shape[:2]
                if x+b<1500:t=C[hh-a:hh,x:x+b];t[q[...,3]>0]=q[...,:3][q[...,3]>0]
                x+=b+6
            R_.append(C)
        Image.fromarray(np.vstack(R_)).save('/tmp/pv5.png');print([f[:4] for f in o if f[7]]);sys.exit()
    for k in sys.argv[1:]:
        L=AN[:1] if k=="seraf" else AN;jobs=[(k,a,i,m,d) for a,m in L for i in range(m) for d in DR]
        with Pool(2) as p:o=p.map(job,jobs,chunksize=4)
        o.sort(key=lambda f:-f[4].shape[0]);AW=2400 if k in("lord","warden","mirk") else 1500;x=y=h=0;pl=[]
        for f in o:
            H,W=f[4].shape[:2]
            if x+W+1>AW:x=0;y+=h+1;h=0
            pl.append((f,x,y));x+=W+1;h=max(h,H)
        A_=np.zeros((y+h+1,AW,4),np.uint8);M={}
        for f,x,y in pl:H,W=f[4].shape[:2];A_[y:y+H,x:x+W]=f[4];M[f'{f[1]}{f[2]}_{f[3]}']=[x,y,W,H,f[5],f[6]]
        im=Image.fromarray(A_);b=io.BytesIO();im.save(b,'WEBP',quality=84,alpha_quality=100,method=6);open(f'/tmp/s5_{k}.js','w').write("bossSet('%s',%s,'data:image/webp;base64,%s');\n"%(k,json.dumps(M,separators=(',',':')),base64.b64encode(b.getvalue()).decode()));print(k,A_.shape,len(b.getvalue())//1024,'КБ',sum(f[7] for f in o),flush=True)
