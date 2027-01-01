# Живі падіння лицарів у латах: 12 кадрів down у готовий аркуш, старі die вказують на них же.
# python3 topple.py pv [ключі] (перегляд /tmp/topple.png) або python3 topple.py sheet [ключі] (переписує boss/*.js)
import os,sys;os.environ['D2']='1';_H=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[_H,os.path.dirname(_H)]
import re,json,io,base64
from multiprocessing import Pool
import numpy as np
from PIL import Image
import foe,rig,c2,c4,c5,c5b,m3,m5,hum
from rig import A,key,nr,rotx,noise,lerp
from math import pi,sin,cos
B=os.path.join(_H,'../../../boss/');N=12
# k: файл, розмір, чиє pose підмінити, як падає: b навзнак, f на коліна й долілиць, c валиться, як статуя, і розколюється
K=dict(iknt=('a2',37,[c2],'b'),clay=('a4m',46,[c4],'c'),knight=('a5m',46,[c5,c5b],'f'),mirr=('a5m',46,[c5,c5b],'b'),anb=('a5m',46,[c5,c5b],'b'),warden=('a3m',46,[m3],'f'))
def mk(k):
    T=foe.table();return c2.iknight if k=='iknt' else m3.MOD['warden'][0] if k=='warden' else T[k][0]
def poser(how,u):
    def f(an,_u,O={}):
        d=hum.pose('idle',.1,O);hr,hl=d['hr'].copy(),d['hl'].copy();q=lambda *a:key(u,*a)
        if how=='b':# удар у груди: відкидає голову, руки злітають, коліна підламуються, тіло гепається на спину
            w=q(0,0,.25,1,1,1);d['le']=q(0,.06,.14,.30,.34,-.30,.62,-.10,1,-.02);d['hp']=q(0,0,.14,-.35,.34,.45,.62,-.25,.75,.2,1,.05);d['hy']=q(0,0,.5,.1,1,.55)
            d['z']=q(0,.9,.3,.74,.62,.80,1,.86);d['fr']=A(.17,q(0,-.06,.3,.16,.62,.10,1,.02),q(0,0,.45,.16,.62,.05,1,0));d['fl']=A(-.19,q(0,.10,.3,.28,.6,.30,1,.16),q(0,0,.5,.20,.68,.24,1,.10))
            d['hr']=lerp(hr,A(q(0,.45,.35,.75,1,.72),q(0,.4,.35,.42,.62,.30,1,.02),q(0,.9,.35,1.30,.62,1.45,1,1.12)),w);d['hl']=lerp(hl,A(q(0,-.45,.35,-.70,1,-.66),q(0,.4,.35,.45,.62,.28,1,.02),q(0,.8,.35,1.22,.62,1.30,1,.86)),w);d['ax']=nr(lerp(d['ax'],A(.75,.10,.65),w));d['tw']=q(0,0,.2,.28,.6,-.05,1,.06)
        elif how=='f':# осідає на коліна, мить тримається й падає долілиць
            w=q(0,0,.3,1,1,1);d['z']=q(0,.9,.12,.86,.38,.50,.54,.49,.80,.84,1,.88);d['le']=q(0,.06,.14,-.16,.38,.36,.54,.44,.80,-.12,1,.02);d['hp']=q(0,0,.38,-.55,.55,-.40,.8,.35,.9,-.05,1,.10);d['hy']=q(0,0,.55,.1,.8,.5,1,.75)
            d['fr']=A(.17,q(0,-.06,.38,-.42,.55,-.44,.8,-.12,1,-.02),0);d['fl']=A(-.18,q(0,.10,.38,-.30,.55,-.36,.8,-.20,1,-.10),q(0,0,.8,.03,1,.10))
            d['hr']=lerp(hr,A(q(0,.4,.38,.46,1,.60),q(0,.3,.38,.26,.55,.30,.72,.55,.84,.16,1,.10),q(0,.8,.38,.34,.55,.32,.78,1.15,1,1.28)),w);d['hl']=lerp(hl,A(q(0,-.4,.38,-.42,1,-.58),q(0,.3,.38,.26,.55,.34,.72,.50,.84,.12,1,.08),q(0,.8,.38,.50,.55,.45,.78,.85,1,.74)),w);d['ax']=nr(lerp(d['ax'],A(.55,q(0,.5,.5,.6,1,.06),q(0,.2,.5,-.3,.8,.5,1,.75)),w))
        else:# глина не гнеться
            d['tw']=q(0,0,.2,.12,1,.05)
        return d
    return f
def model(k,u):
    f=mk(k);_,_,ms,how=K[k];old=[(m,m.pose) for m in ms]
    for m in ms:m.pose=poser(how,u)
    try:s=f('idle',.1)
    finally:
        for m,p in old:m.pose=p
    if how=='f':
        a=pi/2*(key(max(u,.5),.50,0,.68,.34,.84,1) if u<.84 else key(u,.84,1,.90,.95,.97,1,1,1));pv=A(0,.14,0);sh=key(max(u,.5),.5,0,.85,1,1,1)
        m3.D(s,lambda p:pv+rotx(p-pv,-a)+A(0,-.62*sh,.13*sin(a)))
    else:
        a=pi/2*(key(u,0,0,.2,.05,.66,1) if u<.66 else key(u,.66,1,.76,.90,.88,1,1,1));a=a if how=='b' else -a*1.0
        if u<.66:a*=min(1,.25+u/.66*.75)
        pv=-.12 if how=='b' else .16;up=.10 if how=='b' else .12
        m3.D(s,lambda p:A(0,pv,0)+rotx(p-A(0,pv,0),a)+A(0,0,up*sin(min(a if how=='b' else -a,pi/2))))
    if how=='c' and u>.6:# розкол: шматки роз'їжджаються, кожна група тіла своїм боком
        k_=key(u,.6,0,1,1)
        for p in s.p:
            g=p[1];o=A((noise(g,1)-.5)*.62,(noise(g,2)-.35)*.55,.10*sin(min(1,k_*1.6)*pi)*noise(g,3))*k_
            for i in(4,7):p[i:i+3]=list(A(*p[i:i+3])+o)
    for p in s.p:
        for i,r in((6,10),(9,11)):p[i]=max(p[i],min(.5*p[r],.06)+.01)
    return s
R_=None
def shot(a):
    global R_
    if R_ is None:R_=rig.R(3)
    k,i,d,g=a;sc=K[k][1];W=int(sc*9);oy=int(W*.62);im=rig.finish(R_.go(model(k,i/(N-1)).text(W,W,W/2,oy,sc,d*pi/4),W,W));q=foe.GAIN.get(k,1)*g
    im[...,:3]=np.clip(255*(im[...,:3]/255.)**(1/q),0,255).astype(np.uint8);y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    assert x0>0 and y0>0 and x1<W and y1<W,(k,i,d)
    return i,d,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy)
def load(k):
    L=open(B+K[k][0]+'.js').read().split('\n');n=next(i for i,l in enumerate(L) if l.startswith(f"bossSet('{k}',"));m=re.match(r"bossSet\('\w+',(\{.*?\}),'data:image/webp;base64,([^']+)'(.*)$",L[n]);return L,n,json.loads(m[1]),Image.open(io.BytesIO(base64.b64decode(m[2]))).convert('RGBA'),m[3]
def gain(k):# наскільки старий аркуш світліший за нинішній малювальник
    _,_,M,im,_=load(k);r=rig.R(3);sc=K[k][1];W=int(sc*9);o=rig.finish(r.go(mk(k)('idle',0).text(W,W,W/2,int(W*.7),sc,pi/4),W,W));x,y,w,h=M['idle0_1'][:4];a=np.array(im.crop((x,y,x+w,y+h)));l=lambda q:np.log(q[...,:3][q[...,3]>128].mean()/255);return min(1.9,max(1,l(o)/l(a)/foe.GAIN.get(k,1)))
if __name__=='__main__':
    rig.RMD('rm');ks=sys.argv[2:] or list(K);rows=[]
    for k in ks:
        g=gain(k);pv=sys.argv[1]=='pv'
        with Pool(4) as p:F=p.map(shot,[(k,i,d,g) for d in((1,) if pv else (0,1,2,6,7)) for i in range(N)]+([(k,N-1,d,g) for d in(0,2,6,7)] if pv else []),chunksize=1)
        if pv:
            C=Image.new('RGB',(1900,170),(62,56,46));x=70
            for i,d,q,ox,oy in F:im=Image.fromarray(q);C.paste(im,(x+ox,120+oy),im);x+=118
            rows.append(C);print(k,round(g,2));continue
        L,n,M,im,tail=load(k);old=[(c,im.crop((v[0],v[1],v[0]+v[2],v[1]+v[3])),v[4],v[5]) for c,v in M.items() if not c.startswith(('die','down'))]
        al=old+[(f'down{i}_{d}',Image.fromarray(q),ox,oy) for i,d,q,ox,oy in F];al.sort(key=lambda f:-f[1].height);AW=1500;x=y=h=0;M={}
        for c,q,ox,oy in al:
            if x+q.width+1>AW:x=0;y+=h+1;h=0
            M[c]=[x,y,q.width,q.height,ox,oy];x+=q.width+1;h=max(h,q.height)
        O=Image.new('RGBA',(AW,y+h+1))
        for c,q,_,_ in al:O.paste(q,tuple(M[c][:2]))
        for d in(0,1,2,6,7):
            for i in range(7):M[f'die{i}_{d}']=M[f'down{round(i*(N-1)/6)}_{d}']
        b=io.BytesIO();O.save(b,'WEBP',quality=88,alpha_quality=100,method=6);print(k,im.size,O.size,len(L[n])//1024,'->',len(b.getvalue())*4//3//1024,'КБ')
        L[n]="bossSet('%s',%s,'data:image/webp;base64,%s'%s"%(k,json.dumps(M,separators=(',',':')),base64.b64encode(b.getvalue()).decode(),tail);open(B+K[k][0]+'.js','w').write('\n'.join(L))
    if rows:
        O=Image.new('RGB',(1900,170*len(rows)))
        for i,c in enumerate(rows):O.paste(c,(0,170*i))
        O.save('/tmp/topple.png')
