# Удар Сєви за воротами: замах, випад і підйом. Та сама постать, що в friends.py, лише інші руки й нахил.
# python3 stab.py pv    перегляд у /tmp/stab.png
# python3 stab.py       пише src/veil_art.js
import sys,json,io,base64
from friends import *
# ключі: u, права рука (вбік, вперед, вгору), ліва рука, нахил, голова
K_=dict(
 w=[(0,(.34,.12,.80),(-.36,.12,.78),.02,.10),(.35,(.42,-.10,.92),(-.34,.24,.90),-.05,.06),(.75,(.44,-.34,1.10),(-.28,.36,1.04),-.12,.02),(1,(.43,-.38,1.14),(-.26,.38,1.07),-.13,.0)],
 t=[(0,(.43,-.38,1.14),(-.26,.38,1.07),-.13,.0),(.4,(.30,.20,1.20),(-.36,.10,.98),.10,.06),(.75,(.12,.56,1.24),(-.42,-.14,.92),.24,.10),(1,(.10,.60,1.25),(-.43,-.18,.90),.26,.10)],
 l=[(0,(.10,.60,1.25),(-.43,-.18,.90),.26,.10),(.5,(.12,.54,1.44),(-.40,-.06,.86),.12,.0),(1,(.14,.46,1.62),(-.38,.04,.82),.02,-.12)],
 d=[(0,(.14,.46,1.62),(-.38,.04,.82),.02,-.12),(.5,(.12,.60,1.20),(-.42,-.10,.92),.22,.12),(1,(.12,.58,.86),(-.42,-.14,.96),.36,.24)])
N_=dict(w=9,t=6,l=7,d=5)
def key(k,u):
    L=K_[k]
    for a,b in zip(L,L[1:]):
        if u<=b[0]+1e-9:
            q=(u-a[0])/(b[0]-a[0]);q=q*q*(3-2*q) if k!='t' else q;f=lambda x,y:tuple(np.array(x)*(1-q)+np.array(y)*q) if isinstance(x,tuple) else x*(1-q)+y*q
            return [f(x,y) for x,y in zip(a[1:],b[1:])]
def body(k,u,mark=0):
    hr,hl,le,hp=key(k,u);c=dict(F_['frsev'],hr=hr,hl=hl,le=le,drunk=0,it=None);s=guy(c,'idle',0,tilt=hp+.001)
    if mark:s.mat('mk','#ff00ff','#ff00ff',1,0,3,0,0,0);s.grp();s.e(A(*hr),.075,'mk')
    return s
def sjob(a):
    k,i,d=a;global RR
    try:RR
    except NameError:RR=Rr(3)
    W=int(SC*7.4);oy=int(W*.74);g=lambda m:finish(RR.go(body(k,i/(N_[k]-1),m).text(W,W,W/2,oy,SC,d*pi/4),W,W));im=g(0);q=g(1);y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    m=(q[...,0].astype(int)-q[...,1]>70)&(q[...,2].astype(int)-q[...,1]>70)&(q[...,3]>0);my,mx=np.where(m);h=(float(mx.mean()-W/2),float(my.mean()-oy)) if len(mx)>5 else None
    return k,i,im[y0:y1,x0:x1].copy(),int(x0-W//2),int(y0-oy),h
if __name__=='__main__':
    dr=int(sys.argv[2]) if len(sys.argv)>2 else 1
    with Pool(4) as p:o=p.map(sjob,[(k,i,dr) for k in N_ for i in range(N_[k])])
    if sys.argv[1:2]==['pv']:
        C=np.zeros((230,1500,3),np.uint8)+np.uint8([70,60,56])
        for n,f in enumerate(o):
            q=f[2];a,b=q.shape[:2];X=30+(n%15)*96+f[3]+20;Y=90+(n//15)*105+f[4]-0;t=C[Y:Y+a,X:X+b];t[q[...,3]>0]=q[...,:3][q[...,3]>0]
            if f[5]:C[int(90+(n//15)*105+f[5][1]),int(50+(n%15)*96+f[5][0])]=(255,0,255)
        print([(f[0],f[1],f[5] and (round(f[5][0]),round(f[5][1]))) for f in o]);Image.fromarray(cv2.resize(C,None,fx=2,fy=2,interpolation=0)).save('/tmp/stab.png');sys.exit()
    AW=600;x=y=h=0;m={};pl=[]
    for f in o:
        a,b=f[2].shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        pl.append((f,x,y));x+=b+1;h=max(h,a)
    at=np.zeros((y+h+1,AW,4),np.uint8)
    for f,x,y in pl:a,b=f[2].shape[:2];at[y:y+a,x:x+b]=f[2];m[f'{f[0]}{f[1]}']=[x,y,b,a,f[3],f[4]]+([round(v) for v in f[5]] if f[5] else [0,-28])
    b=io.BytesIO();Image.fromarray(at).save(b,'PNG',optimize=True);out="// Удар Сєви, намальований наперед: tools/art/stab.py. w замах, t випад, l підйом, d удар об підлогу; останні два числа це кисть руки\nconst VSB={m:%s,im:new Image()};VSB.im.src='data:image/png;base64,%s';\n"%(json.dumps(m,separators=(',',':')),base64.b64encode(b.getvalue()).decode())
    F=HERE+'/../../src/veil_art.js';head=open(F).read().split('// Удар Сєви')[0];open(F,'w').write(head+out);print(len(out)//1024,'КБ')
