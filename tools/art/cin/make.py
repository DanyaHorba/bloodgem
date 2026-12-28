# Малює кат-сцени й складає їх у boss/<файл>.js:  python3 make.py intro [які кадри] [q=8 швидка чернетка]
import sys,os,subprocess,json,base64,io,hashlib,numpy as np,cv2
from PIL import Image
from dev import load,tone
D=os.path.dirname(os.path.abspath(__file__));O='/tmp/cin';W,H=640,360
def ren(s,spp,g=0xffff,t=0,fog=1,a=0,crop=None):
    src=open(f'{D}/{s}.c').read();key=hashlib.md5((src+''.join(open(f'{D}/{x}.h').read()for x in('godhead','fig','wood','flora','sun4','lordfig')if x+'.h"'in src)+(open(f'{D}/../lord/lord.c').read()if'lordfig.h'in src else'')).encode()).hexdigest()[:8]
    f=f'{O}/{s}_{g}_{t}_{fog}_{spp}_{a}_{"-".join(map(str,crop or[]))}_{key}.bin'
    if not os.path.exists(f):
        e={**os.environ,'CIN_A':str(a)}
        if crop:e['CIN_CROP']=' '.join(map(str,crop))
        subprocess.check_call(['bash',f'{D}/r.sh',s,str(W),str(H),str(spp),f+'.t',str(g),str(t),str(fog)],env=e);os.rename(f+'.t',f)
    return load(f)
u8=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8)
def den(a,h=7):return cv2.fastNlMeansDenoisingColored(u8(a)[...,::-1].copy(),None,h,h*1.3,5,15)[...,::-1].astype(np.float32)/255
def look(a,cl=.35,vig=.25,cont=1.,crop=None):
    # місцевий контраст і темні кути, як на старих мальованих заставках
    b=cv2.GaussianBlur(a,(0,0),9);a=np.clip(a+(a-b)*cl,0,1);s=cv2.GaussianBlur(a,(0,0),.8);a=np.clip(a+(a-s)*.45,0,1)
    a=np.clip((a-.5)*cont+.5,0,1);y,x=np.mgrid[-1:1:H*1j,-1:1:W*1j];x0,y0,x1,y1=crop or(0,0,W,H);y,x=y[y0:y1,x0:x1],x[y0:y1,x0:x1];r=(x*x*.8+y*y*.7);return a*(1-vig*np.clip(r-.25,0,1))[...,None]
def webp(a,q=82,al=None):
    im=Image.fromarray(u8(a)if al is None else np.dstack([u8(a),u8(al)]));b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,alpha_quality=80);return b.getvalue()
FIRE={'a1b','a2g','a3g','a4c','f2'}
def hot(x,p,s):
    # полум'я яскравіше за екран, тому стискання світла робить його білим: повертаємо жовте в серці й жар на кінчиках
    if s not in FIRE:return x
    r,g,b=p[...,0],p[...,1],p[...,2];k=np.clip((r-1.1)/1.1,0,1)*(r>2*b);u=np.clip((g/np.maximum(r,1e-3)-.22)/.28,0,1)
    return x*np.dstack([np.ones_like(k),1-k*(.56-.38*u),1-k*(.92-.24*u)]).astype(np.float32)
def passes(s,spp,ex=1,sat=1,h=7,cl=.35,vig=.25,**k):
    c=k.get('crop');P,al,de=ren(s,spp,**k);b=look(den(tone(P[0],ex,sat),h),cl,vig,crop=c);r=[b]
    for p in P[1:]:r.append(np.clip(hot(look(den(tone(P[0]+p,ex,sat),h),cl,vig,crop=c),p,s)-b-.004,0,1))
    return r,al,de
def under(p,al):
    # на краю предмета крізь пів пікселя видно небо: віднімаємо його, інакше довкола постатей світла облямівка
    m=(al<.004).astype(np.float32);S=None
    for s in(3,9,40):
        w=cv2.GaussianBlur(m,(0,0),s);q=cv2.GaussianBlur(p.astype(np.float32)*m[...,None],(0,0),s)/np.maximum(w,1e-6)[...,None];S=q if S is None else np.where((ok>.03)[...,None],S,q);ok=w if s==3 else np.maximum(ok,w)
    return np.clip((p-(1-al[...,None])*S)/np.maximum(al,.12)[...,None],0,None)
def cut(s,spp,g,ex=1,sat=1,h=7,cl=.3,**k): # передній шар із прозорістю
    P,al,de=ren(s,spp,g=g,fog=0,**k);al=np.clip(al,0,1);A=np.maximum(al,.02)[...,None];z=under(P[0],al);r=[look(den(tone(z,ex,sat),h),cl,0)]
    for p in P[1:]:r.append(np.clip(hot(look(den(tone(z+p/A,ex,sat),h),cl,0),p/A,s)-r[0],0,1)*al[...,None])
    return r,al
def fogstrip(w=512,h=192,seed=5):
    # безшовний туман: шум із потрібним спектром, розтягнутий уздовж
    r=np.random.default_rng(seed);fy=np.fft.fftfreq(h)[:,None]*h*1.9;fx=np.fft.fftfreq(w)[None]*w*.62;f=np.sqrt(fx*fx+fy*fy);f[0,0]=1
    a=np.fft.ifft2(np.fft.fft2(r.normal(size=(h,w)))*f**-1.75*(f>1.5)).real;a=(a-a.mean())/a.std();a=np.clip(a*.33+.28,0,1)*np.sin(np.linspace(0,np.pi,h))[:,None]**1.2
    return webp(np.ones((h,w,3)),30,a)
def feath(crop,m=9):
    x0,y0,x1,y1=crop;w,h=x1-x0,y1-y0;X=np.arange(w)+.5;Y=np.arange(h)+.5;f=lambda v,n,a,b:np.minimum(1 if a==0 else v/m,1 if b else(n-v)/m)+0*v
    r=np.clip(np.minimum(f(X,w,x0,x1==W)[None],f(Y,h,y0,y1==H)[:,None]),0,1);r[0]=r[-1]=0;return r # крайні рядки порожні, щоб сусідні кадри стовпчика не просвічували
def patch(s,spp,crop,fr,ex=1,sat=1,h=3,cl=.35,vig=.25,**k):
    # рух: той самий кадр, перемальований у прямокутнику crop для кількох фаз; fr перелік {'a':фаза} чи {'t':хід}
    R=[]
    for q in fr:
        P,al,de=ren(s,spp,crop=crop,**{**k,**q});L=lambda z:look(den(tone(z,ex,sat),h),cl,vig,crop=crop);b=L(P[0]);R.append([b]+[np.clip(hot(L(P[0]+p),p,s)-b-.004,0,1)for p in P[1:]])
    f=feath(crop);n=len(fr);S=[np.concatenate([r[i]for r in R])for i in range(len(R[0]))];F=np.concatenate([f]*n)
    return[(S[0],F)]+[x*F[...,None]for x in S[1:]]
def hole(img,crop):x0,y0,x1,y1=crop;img=img.copy();img[y0:y1,x0:x1]*=1-feath(crop)[...,None];return img
def cutan(s,spp,g,crop,fr,ex=1,sat=1,h=3,cl=.3,**k):
    # рух переднього шару з прозорістю
    R=[]
    for q in fr:
        P,al,de=ren(s,spp,g=g,fog=0,crop=crop,**{**k,**q});al=np.clip(al,0,1);al[0]=al[-1]=0;A=np.maximum(al,.02)[...,None];z=under(P[0],al);b=look(den(tone(z,ex,sat),h),cl,0,crop=crop);R.append([b,al]+[np.clip(look(den(tone(z+p/A,ex,sat),h),cl,0,crop=crop)-b,0,1)*al[...,None]for p in P[1:]])
    return[np.concatenate([r[i]for r in R])for i in range(len(R[0]))]
lp=lambda n:[{'a':round(i/n,4)}for i in range(n)]
st=lambda*t:[{'t':x}for x in t]
def intro(q):
    n=lambda s:max(3,int(s*q));o={}
    r,al,de=passes('i1',n(14),1.05,g=1,h=3);o['1']=webp(r[0]);S=cutan('i1',n(9),2,(0,84,640,360),lp(8),1.05);o['1n']=webp(S[0],74,S[1]);o['1f']=webp(S[2],62)
    S=patch('i1',n(10),(205,0,470,205),st(0,.25,.5,.75,1),1.05,g=1);o['1h']=webp(S[0][0],76,S[0][1])
    r,al,de=passes('i2',n(18),1.05,h=3,t=1);B,C=(140,30,340,310),(380,135,565,345);o['2'],o['2s'],o['2e']=webp(r[0]),webp(hole(hole(r[1],B),C)),webp(hole(r[2],B),75)
    S=patch('i2',n(12),B,st(1,.75,.5,.25,0),1.05);o['2a'],o['2as'],o['2ae']=webp(S[0][0],78,S[0][1]),webp(S[1],74),webp(S[2],74)
    S=patch('i2',n(12),C,[{'a':x['a'],'t':1}for x in lp(6)],1.05);o['2b'],o['2bs']=webp(S[0][0],78,S[0][1]),webp(S[1],78)
    r,al,de=passes('i3',n(14),1.15,g=1,h=3);o['3']=webp(r[0]);o['3w']=webp(r[1],70);S=cutan('i3',n(9),2,(0,170,640,360),lp(8),1.15);o['3n']=webp(S[0],70,S[1])
    r,al,de=passes('i4',n(14),1.05,t=0,h=3);o['4a']=webp(np.clip(r[0]+r[1],0,1),80);r,al,de=passes('i4',n(14),1.05,t=1,h=3);o['4f'],o['4r']=webp(np.clip(r[0]+r[1],0,1),80),webp(r[2],76)
    S=patch('i4',n(11),(205,20,440,290),st(0,.14,.3,.5,.75,1),1.05);o['4m']=webp(np.clip(S[0][0]+S[1],0,1),78,S[0][1])
    S=patch('i4',n(11),(205,20,440,290),[{'a':x,'t':1}for x in(-1,-.5,0,.5,1)],1.05);o['4g']=webp(np.clip(S[0][0]+S[1],0,1),78,S[0][1])
    for k,t in('5',0),('5d',1):r,al,de=passes('i5',n(14),1.0,t=t,h=3);o[k]=webp(r[0])
    r,al,de=passes('i6',n(16),1.1,t=0,h=3);o['6']=webp(np.clip(r[0]+r[1],0,1));r,al,de=passes('i6',n(16),1.1,t=1,h=3);o['6d'],o['6l'],o['6v']=webp(np.clip(r[0]+r[1],0,1)),webp(r[1],74),webp(r[2],74);B=(150,95,515,300)
    for k,t in('6a',0),('6b',1):S=patch('i6',n(9),B,[{'a':x['a'],'t':t}for x in lp(5)],1.1);o[k]=webp(np.clip(S[0][0]+S[1],0,1),74,S[0][1])
    r,al,de=passes('i7',n(16),1.05,h=3);B=(170,30,480,360);o['7'],o['7p'],o['7c']=webp(r[0]),webp(hole(r[1],B)),webp(hole(r[2],B),75)
    S=patch('i7',n(12),B,st(0,.1,.18,.4,.55,.7,.85,1),1.05);o['7a'],o['7ap'],o['7ac']=webp(S[0][0],76,S[0][1]),webp(S[1],72),webp(S[2],72)
    r,al,de=passes('i8',n(16),1.2,g=1,h=3);o['8']=webp(r[0]);r,al=cut('i8',n(12),2,1.2,h=3);o['8n']=webp(r[0],80,al)
    r,al,de=passes('i9',n(16),.72,g=1,h=3);o['9']=webp(r[0]);S=cutan('i9',n(12),2,(120,190,280,360),lp(8),.8);o['9n']=webp(S[0],80,S[1])
    P,al,de=ren('i9',n(8),g=4);m=np.clip(1.45-np.linspace(0,1,H)*2.1,0,1)[:,None];c=den(tone(P[0]/np.maximum(al,.05)[...,None],1),3);o['9g']=webp(c,70,cv2.GaussianBlur(al*m,(0,0),1.1)*.92);o['9e']=webp(tone(P[1],1),75)
    r,al,de=passes('i10',n(22),1.0,h=3,a=.12);o['0'],o['0r']=webp(r[0]),webp(r[2],78);o['0l']=webp(np.concatenate([passes('i10',n(12),1.0,h=3,a=a,crop=(0,40,640,360))[0][1]*(feath((0,40,640,360),30)*np.clip(np.arange(320)/130,0,1)[:,None]**1.5)[...,None]for a in(0,.2,.4,.6,.8,1)]),76)
    o['fg']=fogstrip();return o
def a1(q):
    n=lambda s:max(3,int(s*q));o={}
    r,al,de=passes('a1a',n(14),1.1,g=1,t=0);o['a']=webp(r[0]);o['ag']=webp(r[1],70);B=(150,45,505,275);S=patch('a1a',n(9),B,lp(8),1.1,g=1,t=0);o['aa']=webp(S[0][0],76,S[0][1]);r,al=cut('a1a',n(12),2,1.1,t=0);o['an']=webp(r[0],78,al)
    r,al,de=passes('a1a',n(14),1.0,g=1,t=1);o['b']=webp(r[0]);S=patch('a1a',n(14),(272,132,362,216),lp(10),1.0,g=1,t=1);o['ba']=webp(S[0][0],82,S[0][1]);r,al=cut('a1a',n(12),2,1.0,t=1);o['bn']=webp(r[0],78,al)
    r,al,de=passes('a1b',n(16),1.1,t=0);B=(100,85,560,360);o['c'],o['cl']=webp(r[0]),webp(hole(r[1],B));S=patch('a1b',n(9),B,lp(8),1.1,t=0);o['ca'],o['cal']=webp(S[0][0],74,S[0][1]),webp(S[1],66)
    r,al,de=passes('a1b',n(16),1.1,t=1);B=(60,195,580,360);o['d'],o['dl']=webp(r[0]),webp(hole(r[1],B));S=patch('a1b',n(9),B,lp(6),1.1,t=1);o['da'],o['dal']=webp(S[0][0],74,S[0][1]),webp(S[1],68)
    r,al,de=passes('a1c',n(16),1.0,t=0);B=(0,0,640,300);o['e'],o['el']=webp(r[0]),webp(hole(r[1],B));S=patch('a1c',n(9),B,lp(6),1.0,t=0);o['ea'],o['eal']=webp(S[0][0],72,S[0][1]),webp(S[1],66)
    r,al,de=passes('a1c',n(16),.85,t=1);o['f']=webp(r[0]);S=patch('a1c',n(12),(190,150,450,350),[{'a':x}for x in(0,.2,.4,.6,.8,1)],.85,t=1);o['fa']=webp(S[0][0],78,S[0][1])
    r,al,de=passes('a1c',n(16),1.0,t=2);o['g'],o['gl']=webp(r[0]),webp(r[1])
    o['h']=webp(np.concatenate([passes('a1d',n(12),1.0,t=t)[0][0]for t in(0,.2,.4,.6,.8)]),80);r,al,de=passes('a1d',n(16),1.0,t=1);o['i'],o['il']=webp(r[0]),webp(r[1])
    r,al,de=passes('a1e',n(16),1.1,a=0);B=(170,60,560,360);o['j'],o['jl']=webp(r[0]),webp(hole(r[1],B));S=patch('a1e',n(12),B,[{'a':x}for x in(0,.33,.67,1)],1.1);o['ja'],o['jal']=webp(S[0][0],76,S[0][1]),webp(S[1],74)
    r,al,de=passes('a1f',n(16),1.05,t=-1);B=(60,20,560,360);o['k']=webp(r[0]);S=patch('a1f',n(10),B,[{'a':round(i/9,3),'t':round(i/11,3)}for i in range(12)],1.05);o['ka'],o['kal']=webp(S[0][0],74,S[0][1]),webp(S[1],70);r2=passes('a1f',n(8),1.05,t=-1)[0][1];o['kl']=webp(hole(r2,B))
    o['fg']=fogstrip();return o
def sc(o,q,k,s,ex=1.,t=0,crop=None,fr=None,g=0xffff,n0=14,n1=9,only=0,near=0,vig=.25,q0=80,q1=74):
    # одна сцена: k місце, kl km kn окремі світла, ka рух, kal kam kan світла в русі, kf передній план
    n=lambda s:max(3,int(s*q));r,al,de=passes(s,n(n0),ex,t=t,h=3,g=g,vig=vig);o[k]=webp(r[0],q0)
    for i,x in enumerate(r[1:]):o[k+'lmn'[i]]=webp(hole(x,crop)if crop else x,72)
    if crop:
        S=patch(s,n(n1),crop,fr,ex,g=g,vig=vig,**({}if any('t'in x for x in fr)else{'t':t}))
        if not only:o[k+'a']=webp(S[0][0],q1,S[0][1])
        for i,x in enumerate(S[1:]):o[k+'a'+'lmn'[i]]=webp(x,q1-6)
    if near:r,al=cut(s,n(12),near,ex,h=3,t=t);o[k+'f']=webp(r[0],78,al)
def a2(q):
    o={};S=lambda*a,**k:sc(o,q,*a,**k)
    S('b0','a2a',1.0,0,(30,95,262,352),lp(6));S('b1','a2g',1.0,1,(285,195,445,305),lp(6));S('b2','a2f',1.0,2,g=1);bb(o,'b2s','a2f',q,2,2,1.0,14)
    S('b3','a2b',1.0,0,(245,70,440,285),lp(8));S('b4','a2b',.95,1);S('b5','a2c',.95,0);S('b6','a2c',1.0,1)
    S('b7','a2d',.9,0,(120,60,470,335),lp(4),n0=11,n1=7);B=(95,185,300,360);S('b8','a2e',1.0,0,B,lp(6))
    R=patch('a2e',max(3,int(9*q)),B,st(0,.25,.5,.75,1),1.0);o['b8t']=webp(R[0][0],76,R[0][1]);o['b8tl']=webp(R[1],70);o['b8tm']=webp(R[2],70)
    o['fg']=fogstrip();return o
def a3(q):
    o={};S=lambda*a,**k:sc(o,q,*a,**k)
    S('c0','a3a',1.0,0);S('c1','a3a',1.0,1);S('c2','a3a',1.0,2,(180,60,600,262),lp(5));S('c3','a3c',1.0,0,(200,100,450,262),st(0,.17,.33,.5,.67,.83,1))
    S('c4','a3d',1.0,0);S('c6','a3d',1.0,1);S('c5','a3e',1.05,0,(60,0,580,300),st(0,.2,.4,.6,.8,1))
    S('c7','a3f',1.2,0,(60,80,640,330),lp(6),n1=8);S('c8','a3f',1.0,1,(255,150,450,360),lp(6));S('c9','a3g',1.0,0,(240,175,440,335),lp(6))
    S('ca','a3h',1.15,0,(0,60,580,335),lp(5),only=1,n0=11,n1=6);S('cb','a3i',1.0,0,(100,0,560,310),st(0,.17,.33,.5,.67,.83,1));S('cc','a3b',1.0,0,(0,170,640,360),st(0,.2,.4,.6,.8,1))
    o['fg']=fogstrip();return o
def a4(q):
    o={};S=lambda*a,**k:sc(o,q,*a,**k);H=lambda*t:[{'a':x}for x in t]
    S('d0','a4a',1.0,0,(365,15,562,195),H(0,.25,.5,.75,1),g=1,near=2);S('d1','a4b',1.0,0,(90,0,350,212),st(0,.12,.3,.5,.75,1));S('de','a4b',1.0,1)
    S('d2','a4c',1.0,0,(200,190,445,285),lp(6));S('d8','a4c',.9,1,(200,190,445,285),lp(6));S('d3','a4d',1.0,0,(95,80,260,205),lp(6))
    S('d4','a4e',1.1,0,(0,0,235,300),lp(5),n1=8);S('d5','a4e',1.1,1,(0,0,640,335),lp(7),n1=8);S('d6','a4g',1.0,0,(125,140,310,315),lp(5));S('d7','a4g',1.05,1,(125,140,310,315),lp(5))
    S('d9','a4f',1.0,0,(140,80,420,340),st(0,.12,.3,.5,.75,1));S('df','a4f',1.0,1)
    o['fg']=fogstrip();return o
def bb(o,k,s,q,g,t=0,ex=1.,spp=12,n=0,only=None):
    # шар, обрізаний по предмету; куди його ставити, лежить у '_'
    P,al,de=ren(s,max(3,int(spp*q)),g=g,fog=0,t=t);al=np.clip(al,0,1);r,al=cut(s,max(3,int(spp*q)),g,ex,h=3,t=t);ys,xs=np.where(al>.02);x0,x1,y0,y1=max(0,xs.min()-1),min(W,xs.max()+2),max(0,ys.min()-1),min(H,ys.max()+2)
    o[k]=webp(r[0][y0:y1,x0:x1],80,al[y0:y1,x0:x1]);o.setdefault('_',{})[k]=[int(x0),int(y0),int(x1-x0),int(y1-y0)]
    if len(r)>1 and r[1][y0:y1,x0:x1].max()>.05:o[k+'l']=webp(r[1][y0:y1,x0:x1],72)
def fz(q):
    o={};P,al,de=ren('f1',max(4,int(18*q)));o['v1']=webp(look(den(tone(P[0],.95),4),.35,.45),80);o['v1g']=webp(np.clip(den(tone(P[1],1.),4)-.012,0,1),76);P,al,de=ren('f2',4,g=0);o['v2']=webp(look(den(tone(P[0],1.),3),.35,.35),80);P,al,de=ren('f3',4,g=0);o['v3']=webp(look(den(tone(P[0],1.),3),.35,.35),80)
    for i in range(7):bb(o,f'p{i}','f2',q,1<<i,0,1.1)
    for k,g in('n',1),('d',2),('f',4),('s',8):bb(o,k,'f3',q,g,0,1.05)
    bb(o,'t','f3',q,16,1,1.05,16)
    o['fg']=fogstrip();return o
if __name__=='__main__':
    nm=sys.argv[1];q=float(sys.argv[2])if len(sys.argv)>2 else 1.;o=globals()[nm](q)
    d=f'{O}/{nm}';os.makedirs(d,exist_ok=True)
    for k,b in o.items():
        if k!='_':open(f'{d}/{k}.webp','wb').write(b)
    s='cnPic("'+nm+'",'+json.dumps({k:b if k=='_'else'data:image/webp;base64,'+base64.b64encode(b).decode()for k,b in o.items()},separators=(',',':'))+');\n'
    open(f'{D}/../../../boss/c_{nm}.js','w').write(s);print(nm,len(s),{k:len(b)for k,b in o.items()})
