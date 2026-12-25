import json,io,base64,sys
from m4 import *
import c4
from multiprocessing import Pool
from PIL import Image
def P_(f):
    def g():s=S();g4(s);f(s);return s
    return g
def rarch(cl):# пара ребер велета над стежкою
    def f(s):
        for g in(-1,1):s.grp();s.chain(spl([A(g*.12,0,3.5),A(g*1.3,.05,3.3),A(g*2.0,.05,1.9),A(g*1.7,.05,-.1)],7),.21,.10,'bo',.03);gr(s,A(g*1.8,.12,.5),.16,3+g,6) if g>0 else 0
        s.grp();s.e(A(0,0,3.55),.36,'bo',.06);s.c(A(0,0,3.7),A(0,-.1,4.25),.14,.05,'bo',.05);[s.c(A(g*.2,0,3.55),A(g*.52,-.1,3.85),.10,.04,'bo',.04) for g in(-1,1)]
        if cl:
            s.grp();[s.c(A(x,.0,2.95-.16*x*x-.1*(i%2)),A(x,.10,2.2-.25*noise(i,4)-.12*x*x),.15,.10,'lin2' if i%3 else 'viol',.03,.3,(0,1,0)) for i,x in enumerate(np.linspace(-1.3,1.3,11))]
    return f
def rib1(sd):
    def f(s):
        s.grp();s.chain(spl([A(0,0,-.1),A(-.35,0,1.2),A(-.25,0,2.4+sd*.3),A(.35,0,3.2+sd*.5)],7),.22,.05,'bo',.03);gr(s,A(-.2,.1,.4),.18,sd+1,7)
    return f
def vert(s):
    s.grp();s.c(A(-.35,0,.32),A(.35,0,.32),.36,.36,'bo',.06);[s.c(A(0,0,.5),A(*p),.13,.05,'bo',.05) for p in((0,0,1.15),(0,.75,.55),(0,-.75,.55))]
def rottree(sd):# стовбур гнилі тягнеться вгору, до чорного сонця
    def f(s):
        h=3.2+noise(sd,1)*1.4
        for k in range(4):
            a=k*TAU/4+sd;ten(s,[(cos(a)*.85,sin(a)*.75,-.05),(cos(a)*.38,sin(a)*.34,.4),(cos(a+1)*.22,sin(a+1)*.2,h*.5),(cos(a+2)*.32,sin(a+2)*.26,h*(.8+.2*noise(k,sd)))],.17,'rot' if k%2 else 'rot2')
        for k in range(5):
            a=k*1.9+sd;z=h*(.45+.12*k);ten(s,[(0,0,z-.3),(cos(a)*.5,sin(a)*.4,z+.1),(cos(a)*.95,sin(a)*.7,z+.55),(cos(a+.5)*.9,sin(a+.5)*.7,z+1.0)],.075,'rot2' if k%2 else 'rot')
        for i in range(3):a=i*2.2+sd;gr(s,A(cos(a)*.2,.16+.1*sin(a),h*(.3+.24*i)),.24-.04*i,sd+i,9)
        if sd%3==0:eye4(s,A(.05,.42,h*.55),A(.1,1,.3),.17,'rot2')
    return f
def rlump(sd):
    def f(s):[gr(s,A(cos(i*2.1+sd)*.34,sin(i*2.1+sd)*.3,.14),.27-.05*i,sd+i,10,A(0,.2,1),0) for i in range(3)]
    return f
def rock4(sd):
    def f(s):
        for i in range(5):s.grp();a=i*1.3+sd;p=A(cos(a)*.42*noise(i,sd),sin(a)*.4*noise(i,sd+1),.1);s.c(p,p+A(.1*cos(a),0,.35*noise(i,sd+2)),.32,.20,'stone' if i%2 else 'stone2',.02)
        s.grp();gr(s,A(.2,.3,.25),.12,sd,6)
    return f
def house4(sd):# глинобитний дім із закладеними вікнами: місто, що не дивиться
    def f(s):
        w,d,h=1.0,1.0,1.5+.35*(sd%3);s.grp()
        for i in range(6):
            for j in range(6):
                if 0<i<5 and 0<j<5:continue
                x=-w+i*w*.4;y=-d+j*d*.4;s.c(A(x,y,0),A(x*.93,y*.93,h),.30,.28,'stone2',.22)
        s.grp();s.c(A(-.5,0,h),A(.5,0,h),.95,.95,'stone',.03,.12,(0,0,1));s.grp();[s.c(A(x,y,h),A(x,y,h+.34),.12,.02,'au2',.01) for x in(-.95,.95) for y in(-.95,.95)]
        s.grp();s.c(A(.0,1.14,.0),A(.0,1.12,.72),.27,.24,'dark',.01,.4,(0,1,0));s.grp();[s.c(A(-.24,1.24,.14+.2*k),A(.24,1.24,.16+.2*k),.10,.10,'stone',.01) for k in range(4)]
        for x,z in((-.62,1.05),(.62,1.0)):s.grp();s.c(A(x-.10,1.2,z),A(x+.10,1.2,z),.13,.13,'lin2',.01,.4,(0,1,0));s.grp();s.chain([A(x-.2,1.27,z+.08),A(x+.2,1.27,z-.08)],.03,.03,'rot2')
        for y,z in((-.4,1.0),(.45,1.05)):s.grp();s.c(A(1.2,y-.10,z),A(1.2,y+.10,z),.13,.13,'lin2',.01,.4,(1,0,0))
        gr(s,A(-.9,1.1,.2),.30,sd,10);gr(s,A(.8,.6,h+.1),.24,sd+3,9)
    return f
def pyr(s):# вхід у порожню могилу
    for k in range(6):
        q=2.9-.44*k;z=k*.55;s.grp()
        n=int(q/.42);[s.c(A(x,y,z),A(x,y,z+.42),.30,.29,'stone2' if k%2 else 'stone',.10) for i in range(-n,n+1) for x,y in((i*q/n,q),(q,i*q/n),(i*q/n,-q),(-q,i*q/n))]
    s.grp();s.c(A(0,0,2.9),A(0,0,4.1),.62,.05,'au',.02);s.grp()
    for g in(-1,1):s.c(A(g*.95,3.0,0),A(g*.80,2.9,1.75),.26,.22,'stone',.02)
    s.c(A(-1.1,3.0,1.85),A(1.1,3.0,1.85),.25,.25,'au2',.02);s.grp();s.c(A(0,2.95,0),A(0,2.9,1.35),.66,.60,'dark',.02,.5,(0,1,0));eye4(s,A(0,3.18,2.15),A(0,1,.2),.24,'stone2');gr(s,A(1.4,2.7,.6),.40,3,12);gr(s,A(-1.7,2.6,.3),.44,5,12);gr(s,A(.9,1.4,2.2),.32,6,10)
def cgate(s):# брама храму Амат
    for g in(-1,1):s.grp();s.c(A(g*1.7,0,0),A(g*1.45,0,3.4),.62,.46,'stone',.03);s.c(A(g*1.7,0,3.4),A(g*1.2,0,3.4),.52,.5,'stone2',.03);s.grp();[s.t(A(g*1.66,0,z),A(0,0,1),.62-.045*z,.05,'au',.01) for z in(.4,1.5,2.6)];eye4(s,A(g*1.58,.55,2.05),A(0,1,.1),.20,'stone2')
    s.grp();s.c(A(-1.2,0,2.9),A(1.2,0,2.9),.32,.32,'stone2',.03);s.grp();ring(s,A(0,.1,3.75),.55,.08,.2);[s.c(A(x,.2,2.75),A(x*1.02,.25,1.7-.3*noise(i,2)),.11,.08,'viol' if i%2 else 'lin',.02,.3,(0,1,0)) for i,x in enumerate(np.linspace(-1,1,9))];gr(s,A(1.9,.4,.4),.34,2,11);gr(s,A(-1.3,.5,3.2),.28,4,10)
def sund(s):# яма Скарабура: півкуля сонця в піску
    ball4(s,A(0,0,.35),1.55,2)
    for i in range(9):a=i*TAU/9;ten(s,[(cos(a)*2.3,sin(a)*2.2,-.05),(cos(a)*1.9,sin(a)*1.8,.32),(cos(a)*1.55,sin(a)*1.45,.8),(cos(a+.2)*1.2,sin(a+.2)*1.1,1.4)],.16,'rot' if i%2 else 'rot2')
def mir(on):
    def f(s):
        s.grp();s.c(A(0,0,0),A(0,0,.14),.46,.38,'stone',.02);s.c(A(0,0,.1),A(0,0,.62),.11,.09,'au2',.02);C=A(0,0,1.18)
        s.grp();s.t(C,A(0,1,0),.52,.07,'au',.01);s.grp();s.c(C-A(0,.02,0),C+A(0,.02,0),.50,.50,'sun' if on else 'white',.0,.10,(0,1,0));s.grp();[s.c(C+A(cos(a)*.55,0,sin(a)*.55),C+A(cos(a)*.74,0,sin(a)*.74),.05,.01,'au',.01) for a in np.linspace(0,TAU,13)[:-1]];s.grp();[s.c(A(g*.5,0,.55),A(g*.56,0,1.18),.05,.05,'au2',.01) for g in(-1,1)];s.c(A(-.5,0,.56),A(.5,0,.56),.05,.05,'au2',.01)
    return f
def seal(on):
    def f(s):
        s.grp();s.c(A(0,0,0),A(0,0,.35),.62,.5,'stone',.03);s.c(A(0,0,.3),A(0,0,1.9),.40,.32,'stone2',.03)
        if on:s.grp();s.c(A(0,0,1.9),A(0,0,2.0),.30,.05,'sun',.02);s.cut(A(0,.4,1.3),A(0,.4,1.35),.24,.22,'dark',.02);s.grp();s.e(A(0,.18,1.3),.14,'sun')
        else:eye4(s,A(0,.34,1.35),A(0,1,.15),.28,'rot2');gr(s,A(.25,.3,.7),.2,3,9);gr(s,A(-.2,.3,1.85),.18,6,8);[ten(s,[(cos(a)*.7,sin(a)*.6,0),(cos(a)*.42,sin(a)*.42,.6),(cos(a+.6)*.36,sin(a+.6)*.36,1.5)],.08) for a in(0,1.2,2.4,3.6,4.8)]
    return f
def sarc(op):
    def f(s):
        s.grp();s.c(A(0,-.7,.28),A(0,.7,.28),.44,.40,'stone2',.03);s.grp();P=(A(0,-.7,.62),A(0,.75,.62)) if not op else (A(.75,-.8,.18),A(.75,.6,.18));s.c(*P,.40,.32,'blk2',.03,.35,(0,0,1));s.grp();s.e(P[0]+A(0,.02,.12),.20,'au',.03);[s.t(P[0]+(P[1]-P[0])*t,A(0,1,0),.36,.05,'au',.01) for t in(.35,.6,.85)]
        if op:s.grp();s.c(A(0,-.6,.60),A(0,.6,.60),.28,.26,'dark',.02,.3,(0,0,1))
        gr(s,A(-.4,.5,.3),.18,2,8)
    return f
def fire4(s):s.grp();[s.c(A(cos(a)*.34,sin(a)*.34,.03),A(-cos(a)*.08,-sin(a)*.08,.26),.07,.05,'hut') for a in np.linspace(0,TAU,7)[:-1]];s.grp();[s.e(A(cos(a)*.52,sin(a)*.5,.05),.12,'stone',.02) for a in np.linspace(0,TAU,11)[:-1]]
def cart4(s):
    s.grp();[s.c(A(-.8,y,.55),A(.8,y,.55),.09,.09,'hut',.01) for y in np.linspace(-.42,.42,6)];[s.c(A(x,y,.55),A(x,y,1.0),.05,.05,'hut') for x in(-.78,.78) for y in(-.45,.45)];s.grp();[s.t(A(x,y*.62,.36),A(0,1,0),.32,.06,'hut',.01) for x in(-.45,.45) for y in(-1,1)];s.grp();[s.e(A(x,y,.82),.26,m,.05) for x,y,m in((-.4,.1,'lin2'),(.1,-.1,'viol'),(.45,.12,'lin'))]
def jars(s):
    for i,(x,y,h) in enumerate(((-.3,.1,.5),(.25,.25,.38),(.1,-.3,.62))):s.grp();s.c(A(x,y,.16),A(x,y,h*.7),.20,.18,'au2' if i%2 else 'stone2',.04);s.c(A(x,y,h*.7),A(x,y,h+.12),.10,.12,'stone2',.03)
def cloth4(s):# навіс між кістками
    s.grp();[s.c(A(x,y,0),A(x,y,1.7),.05,.05,'bo') for x in(-.9,.9) for y in(-.7,.7)];s.grp();[s.c(A(x,-.8,1.75-.25*(1-x*x)),A(x,.8,1.75-.25*(1-x*x)),.13,.13,'lin2' if i%4<2 else 'viol',.03,.25,(0,0,1)) for i,x in enumerate(np.linspace(-1,1,13))];s.grp();[s.c(A(-.5+.5*i,-.2,.14),A(-.3+.5*i,.3,.14),.16,.16,'hut' if i%2 else 'lin',.04) for i in range(3)]
Q=.785
PR=dict(rar0=(P_(rarch(0)),38,.785),rar1=(P_(rarch(1)),38,.785),rar2=(P_(rarch(0)),38,2.356),rar3=(P_(rarch(1)),38,2.356),rib0=(P_(rib1(0)),34,.5),rib1=(P_(rib1(1)),34,2.6),rib2=(P_(rib1(2)),34,-.9),vrt=(P_(vert),34,.7),
 rt40=(P_(rottree(3)),30,.6),rt41=(P_(rottree(5)),30,.6),rt42=(P_(rottree(8)),30,1.2),rt43=(P_(rottree(12)),30,.6),rl40=(P_(rlump(1)),30,.6),rl41=(P_(rlump(4)),30,.6),rk40=(P_(rock4(2)),30,.6),rk41=(P_(rock4(7)),30,1.4),
 obl4=(lambda:oblk(0),32,Q),obb4=(lambda:oblk(3,1),32,Q),hed4=(headst,46,.5),pil4=(lambda:pill(0),34,Q),pib4=(lambda:pill(1),34,Q),cor4=(crab,30,.8),cor5=(crab,24,2.4),tnt4=(tent,42,.8),tnt5=(tent,36,2.3),maw4=(maw,34,.8),hiv4=(hive,40,.8),
 hs40=(P_(house4(0)),36,Q),hs41=(P_(house4(1)),36,Q),hs42=(P_(house4(2)),36,Q),pyr4=(P_(pyr),36,Q),cgt4=(P_(cgate),36,Q),sun4=(P_(sund),34,.6),sea0=(P_(seal(0)),36,Q),sea1=(P_(seal(1)),36,Q),src0=(P_(sarc(0)),36,Q),src1=(P_(sarc(1)),36,Q),
 fir4=(P_(fire4),36,.6),crt4=(P_(cart4),36,.5),jar4=(P_(jars),36,.6),nav4=(P_(cloth4),38,.45),pos4=(lambda:(lambda s:(g4(s),D(m_clay('idle',0),lambda p:p)[0:0],s)[2])(S()) if 0 else m_clay('idle',0),44,.785))
for k in range(8):PR[f'mir{k}']=(P_(mir(0)),36,k*pi/4)
def sball(d,f):
    def g():s=S();g4(s);c4.BR[0]=f*TAU/8;ball4(s,A(0,0,.80),.72,4);c4.BR[0]=0;return s
    return g
for d in range(4):
    for f in range(8):PR[f'sb{d}{f}']=(sball(d,f),32,d*pi/4)
W_=dict(wbar=wbar,wama=wama,wsor=wsor,wnec=wnec,wpal=wpal,wdru=wdru,wasa=wasa,wspe=wspe)
del PR['pos4']
BIG='rar0 rar1 rar2 rar3 pyr4 cgt4 hs40 hs41 hs42 sun4 rt40 rt41 rt42 rt43 obl4 pil4'.split()
def job(k):
    f,sc,dr=PR[k];W,H=720,640;r=R3(2);s=f()
    if k in BIG:s=scl(s,.5);sc*=2
    im=finish(r.go(s.text(W,H,W/2,int(H*.8),sc,dr),W,H)).copy()
    y,x=np.nonzero(im[...,3]);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;return k,im[y0:y1,x0:x1],int(x0-W/2),int(y0-int(H*.8))
if __name__=='__main__':
    L=sys.argv[1:] or list(PR)
    with Pool(2) as p:O=p.map(job,L,chunksize=1)
    O.sort(key=lambda o:-o[1].shape[0]);x=y=h=0;AW=1500;P=[]
    for o in O:
        a,b=o[1].shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        P.append((o,x,y));x+=b+1;h=max(h,a)
    at=np.zeros((y+h+1,AW,4),np.uint8);m={}
    for o,x,y in P:a,b=o[1].shape[:2];at[y:y+a,x:x+b]=o[1];m[o[0]]=[x,y,b,a,o[2],o[3]]
    im=Image.fromarray(at);b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6)
    if not sys.argv[1:]:json.dump([m,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()],open('/tmp/p4.json','w'))
    bg=Image.new('RGBA',im.size,(96,40,44,255));bg.alpha_composite(im);bg.convert('RGB').save('/tmp/p4.png');print(im.size,len(m),len(b.getvalue())//1024)
