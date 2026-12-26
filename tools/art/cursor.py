# Курсор гри: латна рукавиця з витягнутим пальцем.  python3 tools/art/cursor.py [аркуш.png]
# Кожна пластина це конус або еліпсоїд зі справжніми нормалями; світло згори зліва, далі коротка палітра й темний обвід.
# Пише рядок CUA у src/cursor.js: літера на піксель, палітра поруч. Кінчик пальця завжди в пікселі TIP.
import sys,re,pathlib
import numpy as np
from PIL import Image
R=pathlib.Path(__file__).resolve().parents[2];W,H,Q,SE=28,30,10,.35
yy,xx=np.mgrid[0:H*Q,0:W*Q];xx=(xx+.5)/Q;yy=(yy+.5)/Q
L=np.array([-.55,-.62,.56]);L/=np.linalg.norm(L);HV=L+[0,0,1];HV/=np.linalg.norm(HV)
# палітри: від тіні до відблиску
ST=['#1d1c24','#373843','#5c5f6c','#878d98','#aeb5bd','#d6dbd9','#fffdf0']
BR=['#1f120a','#3e2411','#69401a','#9a6526','#c99440','#f0cf80']
RD=['#2a0408','#62080f','#a5141a','#e23a2a','#ffb38a']
LT=['#120c0a','#241812','#3a281c','#54402c']
PAL=['#08060a']+ST+BR+RD+LT;IX={'s':1,'b':1+len(ST),'r':1+len(ST)+len(BR),'l':1+len(ST)+len(BR)+len(RD)}
RMP=dict(s=ST,b=BR,r=RD,l=LT)
class Pic:
    def __init__(s):s.z=np.full(xx.shape,-1e9);s.m=np.zeros(xx.shape,int);s.v=np.zeros(xx.shape);s.id=np.zeros(xx.shape,int);s.n=0
    def put(s,z,nx,ny,nz,ok,mat,base=.0,amb=.16,sp=.55):
        s.n+=1;d=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1);h=np.clip(nx*HV[0]+ny*HV[1]+nz*HV[2],0,1)**18
        v=amb+d*.8+h*sp+base+.07;ok=ok&(z>s.z);s.z[ok]=z[ok];s.m[ok]=' sbrl'.index(mat);s.v[ok]=v[ok];s.id[ok]=s.n
    # пластина-конус від a до b; flat сплющує, lip піднімає нижній край, як у набірних лат
    def cone(s,a,b,ra,rb,mat='s',z=0,flat=1,lip=.5,ext=(0,0),**k):
        a=np.array(a,float);b=np.array(b,float);d=b-a;l=np.hypot(*d);u=d/l;t=(xx-a[0])*u[0]+(yy-a[1])*u[1];w=(xx-a[0])*-u[1]+(yy-a[1])*u[0]
        q=np.clip(t/l,0,1);r=ra+(rb-ra)*q+lip*q**3;over=np.where(t<0,-t,np.where(t>l,t-l,0));eq=np.where(t<0,ext[0],ext[1])
        rr=np.where(over>0,np.where(eq>0,r*np.sqrt(np.clip(1-(over/np.maximum(eq,1e-6))**2,0,1)),0),r);c=np.clip(w/np.maximum(rr,1e-6),-1,1);ok=(np.abs(w)<rr)
        nz=np.sqrt(1-c*c)*1+1e-6;tilt=np.where(t<0,-over/np.maximum(eq,1e-6),np.where(t>l,over/np.maximum(eq,1e-6),-(rb-ra)/l))
        nx=c*-u[1]+tilt*u[0]*.8;ny=c*u[0]+tilt*u[1]*.8;n=np.sqrt(nx*nx+ny*ny+nz*nz);s.put(z+nz*rr*flat,nx/n,ny/n,nz/n,ok,mat,**k)
    def ball(s,c,rx,ry,rot=0,mat='s',z=0,flat=1,**k):
        co,si=np.cos(rot),np.sin(rot);X=(xx-c[0])*co+(yy-c[1])*si;Y=-(xx-c[0])*si+(yy-c[1])*co;p=(X/rx)**2+(Y/ry)**2;ok=p<1;nz=np.sqrt(np.clip(1-p,0,1))+1e-6
        a=X/rx;b=Y/ry;nx=a*co-b*si;ny=a*si+b*co;n=np.sqrt(nx*nx+ny*ny+nz*nz);s.put(z+nz*min(rx,ry)*flat,nx/n,ny/n,nz/n,ok,mat,**k)
    def bake(s):
        out=np.zeros((H,W),int);ids=np.zeros((H,W),int);cov=np.zeros((H,W))
        for y in range(H):
            for x in range(W):
                S=np.s_[y*Q:y*Q+Q,x*Q:x*Q+Q];I=s.id[S];cov[y,x]=(I>0).mean()
                if cov[y,x]<.5:continue
                u,c=np.unique(I[I>0],return_counts=True);i=u[c.argmax()];ids[y,x]=i;k=I==i;m=' sbrl'[s.m[S][k][0]];n=len(RMP[m]);v=s.v[S][k].mean()
                out[y,x]=IX[m]+int(np.clip(round(v*(n-1)/1.12),0,n-1))
        # шов: пластина, на яку находить вища, темніша під самим краєм
        zz=np.array([[np.median(s.z[y*Q:y*Q+Q,x*Q:x*Q+Q])for x in range(W)]for y in range(H)]);g=out.copy()
        for y in range(H):
            for x in range(W):
                if not out[y,x]:continue
                lo=max(v for v in IX.values()if v<=out[y,x])
                if any(0<=y+b<H and 0<=x+a<W and ids[y+b,x+a]and ids[y+b,x+a]!=ids[y,x]and zz[y+b,x+a]>zz[y,x]+SE for a,b in((-1,0),(0,-1),(1,0),(0,1))):g[y,x]=max(lo,out[y,x]-2)
        out=g
        o=out.copy()
        for y in range(H):
            for x in range(W):
                if not out[y,x]:
                    if any(0<=y+b<H and 0<=x+a<W and out[y+b,x+a]for a,b in((1,0),(-1,0),(0,1),(0,-1))):o[y,x]=-1
        return np.where(o==-1,99,o),ids
def hand(st):
    p=Pic();pr=st=='press';g=st=='grab'
    # манжета й зап'ясток
    p.cone((18.2,20.0),(22.4,25.2),4.7,5.5,'s',z=-6,lip=.7)
    p.cone((21.8,24.3),(23.0,25.8),6.0,6.4,'b',z=-5,lip=0,base=.08)
    # зігнуті пальці: мізинець, підмізинний, середній
    F=[((22.9,16.0),2.2,-1.8),((20.5,12.7),2.45,-.9),((17.2,10.3),2.6,0)]
    for (x,y),r,z in F:
        p.ball((x,y),r,r*1.1,-.7,'s',z=z-1.2)
        p.ball((x-1.5,y+2.9),r*1.02,r*.95,-.7,'s',z=z)
    # тильний бік долоні: дві набірні пластини
    p.ball((18.6,20.2),4.9,5.0,-.75,'s',z=.2,flat=.8,sp=.3)
    p.ball((16.6,17.6),4.9,5.2,-.75,'s',z=.9,flat=.8,sp=.45)
    p.ball((17.5,18.5),2.5,2.5,0,'b',z=4.2,flat=.6,base=.05);p.ball((17.5,18.5),1.55,1.55,0,'r',z=6,flat=.6,base=.1)
    # великий палець
    p.cone((8.4,18.6),(12.4,20.8),1.7,2.5,'s',z=1.4,lip=.2,ext=(1.6,.6))
    # вказівний: три пластини, кожна верхня находить на нижню
    if not g:
        e=(1.1,1.5)if pr else(0,0);X=lambda x,y,q:(x+e[0]*q,y+e[1]*q)
        p.cone(X(10.4,10.6,.4),(13.8,14.8),2.6,3.0,'s',z=1.6,lip=.2,ext=(.4,1.2),base=.06)
        p.cone(X(10.0,10.3,.7),X(10.95,11.4,.6),2.75,2.85,'b',z=5,lip=0,base=.1)
        p.cone(X(6.8,6.6,1),X(10.8,11.2,.6),2.1,2.6,'s',z=2.6,lip=.5,ext=(.3,.4),base=.08)
        p.cone(X(6.2,6.0,1),X(7.1,7.1,1),2.25,2.35,'b',z=6,lip=0,base=.1)
        p.cone(X(2.5,1.8,1),X(7.1,7.1,1),.95,2.1,'s',z=3.6,lip=.5,ext=(1.0,.4),base=.07)
    else:
        p.ball((13.0,10.9),2.7,2.9,-.7,'s',z=.8);p.ball((11.6,13.7),2.6,2.6,-.7,'s',z=1.8)
    return p.bake()[0]
def rgb(h):return tuple(int(h[i:i+2],16)for i in(1,3,5))
def img(a,k=1):
    im=Image.new('RGBA',(W,H));px=im.load()
    for y in range(H):
        for x in range(W):
            v=a[y,x]
            if v:px[x,y]=(*rgb(PAL[0]if v==99 else PAL[v]),255)
    return im.resize((W*k,H*k),Image.NEAREST)
CH='.abcdefghijklmnopqrstuvwxyz'
def tip(a):
    # кінчик: найвищий лівий світлий піксель пальця
    y,x=min(((y,x)for y in range(H)for x in range(W)if a[y,x]and a[y,x]!=99),key=lambda p:p[0]+p[1]);return int(x),int(y)
if __name__=='__main__':
    A={s:hand(s)for s in('point','press','grab')};T={s:tip(a)for s,a in A.items()};T['grab']=(11,10);print(T)
    rows=lambda a:''.join('#'if v==99 else CH[v]for r in a for v in r)
    J=R/'src/cursor.js'
    if J.exists():
        t="const CUA={w:%d,h:%d,pal:'%s',%s};"%(W,H,''.join(c[1:]for c in PAL),','.join("%s:[%d,%d,'%s']"%(k,*T[k],rows(a))for k,a in A.items()))
        J.write_text(re.sub(r'const CUA=\{.*?\};',lambda m:t,J.read_text(encoding='utf-8'),count=1),encoding='utf-8')
    if len(sys.argv)>1:
        K=14;sh=Image.new('RGBA',(W*K*3+W*2+60,H*K+20),(70,74,66,255));x=10
        for s in A:sh.alpha_composite(img(A[s],K),(x,10));x+=W*K+10
        for i,s in enumerate(A):sh.alpha_composite(img(A[s],2),(x,10+i*70))
        sh.save(sys.argv[1])
