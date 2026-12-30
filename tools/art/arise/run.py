# python3 run.py pv бос [ent|fin] [крок]  перегляд у /tmp/arise.png;  python3 run.py sheet бос...  аркуші в boss/x_бос.js
import sys,json,io,base64,importlib
from multiprocessing import Pool
from PIL import Image
import kit;from kit import *
OUT={}
for m in('act1','act2','act3','act4','act5'):
    if os.path.exists(H+f'/{m}.py'):OUT.update(importlib.import_module(m).OUT)
# скільки кадрів у якому русі: 9-10 на секунду, як у бою
for k,c in OUT.items():
    for w,(m,q) in dict(ent=(14,1.55),fin=(26,1.7)).items():
        if w in c:n=int(c[w][1]*q+.5);c[w]=(c[w][0],n)+c[w][2:]
for k,w,n in(('king','ent',15),('toad','ent',12),('blind','eye',12),('blind','ent',8),('klu','door',12),('mirk','brk',10)):c=OUT[k];c[w]=(c[w][0],n)+c[w][2:]
R_={}
def job(a):
    k,w,i,n,ss=a;c=OUT[k];r=R_.setdefault((c['r'],ss),None) or R_.__setitem__((c['r'],ss),RR(c['r'],ss)) or R_[(c['r'],ss)]
    f,N,cl=c[w][:3];z=c[w][3] if len(c[w])>3 else 9;yaw=c[w][4] if len(c[w])>4 else pi/4;sc=c['sc'];W=int(sc*z);Hh=int(sc*z);oy=int(Hh*.74);u=i/max(1,N-1)
    s=f(u);im=None
    for q in(s if isinstance(s,list) else [s]):# шари: (модель, обробка картинки)
        q,ps=q if isinstance(q,tuple) else (q,None)
        if not q.p:continue
        o=r.img(q,W,Hh,oy,sc,yaw,cl)
        if ps:o=ps(o,W//2,oy,sc)
        if im is None:im=o
        else:m=o[...,3]>0;im[m]=o[m]
    if im is None:im=np.zeros((Hh,W,4),np.uint8)
    y,x=np.where(im[...,3]>0)
    if not len(x):return k,w,i,np.zeros((1,1,4),np.uint8),0,0,0
    x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    return k,w,i,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy),int(x0<1 or y0<1 or x1>W-1 or y1>Hh-1)
if __name__=='__main__':
    m=sys.argv[1]
    if m=='pv':
        k=sys.argv[2];w=sys.argv[3];st=int(sys.argv[4]) if len(sys.argv)>4 else 1;N=OUT[k][w][1];tool(OUT[k]['r'])
        with Pool(4) as p:o=p.map(job,[(k,w,i,N,1) for i in range(0,N,st)],chunksize=1)
        x0=min(f[4] for f in o);x1=max(f[4]+f[3].shape[1] for f in o);y0=min(f[5] for f in o);y1=max(f[5]+f[3].shape[0] for f in o);cw,ch=x1-x0+4,y1-y0+4;cols=max(1,min(len(o),1900//cw))
        C=np.zeros((ch*((len(o)+cols-1)//cols),cw*cols,3),np.uint8)+np.uint8([62,56,46])
        for j,f in enumerate(o):q=f[3];Y=j//cols*ch+f[5]-y0;X=j%cols*cw+f[4]-x0;t=C[Y:Y+q.shape[0],X:X+q.shape[1]];a=q[...,3:]/255.;t[:]=(t*(1-a)+q[...,:3]*a).astype(np.uint8)
        Image.fromarray(C).save(f'/tmp/arise_{k}_{w}.png');print(C.shape,[f[2] for f in o if f[6]]);sys.exit()
    if m=='sheet':
        BD=os.path.join(A_,'..','..','boss')
        for k in(sys.argv[2:] or OUT):
            tool(OUT[k]['r']);ss=3 if OUT[k]['r']=='rmd' else 2;J=[(k,w,i,c[1],ss) for w,c in OUT[k].items() if isinstance(c,tuple) for i in range(c[1])]
            with Pool(4) as p:o=p.map(job,J,chunksize=1)
            uq={};F=[];ref={}
            for f in o:
                h=f[3].tobytes()+bytes(str(f[3].shape),'utf8');n=f[1]+str(f[2])
                if h in uq:ref[n]=(uq[h],f[4],f[5])
                else:uq[h]=n;F.append((n,f))
            F.sort(key=lambda a:-a[1][3].shape[0]);W=max(1024,max(a[1][3].shape[1] for a in F)+2);A_t=sum(a[1][3].shape[0]*a[1][3].shape[1] for a in F);W=max(W,min(2040,int((A_t*1.1)**.5)+60));x=y=1;rh=0;M={}
            for n,f in F:
                h,w=f[3].shape[:2]
                if x+w+1>W:x=1;y+=rh+1;rh=0
                M[n]=[x,y,w,h,f[4],f[5]];x+=w+1;rh=max(rh,h)
            for n,(q,ox,oy) in ref.items():M[n]=M[q][:4]+[ox,oy]
            C=np.zeros((y+rh+1,W,4),np.uint8)
            for n,f in F:x,y_,w,h=M[n][:4];C[y_:y_+h,x:x+w]=f[3]
            b=io.BytesIO();Image.fromarray(C).save(b,'WEBP',quality=88,alpha_quality=100,method=6);t="ariseSet('%s',%s,'data:image/webp;base64,%s');\n"%(k,json.dumps(M,separators=(',',':')),base64.b64encode(b.getvalue()).decode());open(BD+f'/x_{k}.js','w').write(t);print(k,C.shape,len(t)//1024,'KB',[f[1]+str(f[2]) for f in o if f[6]],flush=True)
