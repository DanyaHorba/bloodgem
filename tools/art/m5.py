from rig import hx
import c5,c5b,m3,c4,copy
from c5b import *
from m3 import sm,D,bend,rollx,atk3
from m4 import fall,gait
PAL=[{}]
GOOD=dict(mar=('#f4efe4','#b8aa98',.4,0,0,2,.010,12),nav=('#e8c878','#a07838',.35,.7,0,4,.01,14),nav2=('#5a8ac8','#2a4a80',.7,0,0,4,.012,16),cy=('#8adcff','#3a9ae0',.2,0,.9,5,.01,10),cy2=('#e8faff',None,.2,0,.98),fea5=('#f8f6f0','#c0c4d8',.6,0,0,8,.012,20),br=('#d8b060','#8a6428',.4,.7,0,4,.01,14),br2=('#e8c878','#a07838',.4,.7,0,4,.01,14),pus=('#8adcff','#3a9ae0',.2,0,.9,5,.01,10))
HND=dict(mar=('#5a1c22','#22080c',.4,.2,0,2,.014,12),mar2=('#8a5a4c','#3c1c18',.5,0,0,2,.016,12))
_g=c5b.g5
def g5(s):
    _g(s)
    for n,a in PAL[0].items():s.mat(n,*a)
c5.g5=g5;c5b.g5=g5
ST=['idle',.1];_p=c5.pose
def ps(a,u,O):return _p(ST[0],ST[1],O)
c5.pose=ps;c5b.pose=ps
def at(f,an,u):# постава для моделі
    ST[:]=[an,u];s=f();ST[:]=['idle',.1];return s
def hov(s,u,an,z=.06):S_=sin(u*TAU);return D(s,lambda p:A(p[0]+.05*S_*sm((.6-p[2])/.6),p[1]-(.2 if an=='walk' else 0)*sm((.7-p[2])/.7),p[2]+z*S_+z))
def wave(s,u,an,q=.10,x0=.35):S_=sin(u*TAU);return D(s,lambda p:A(p[0],p[1]-.12*q*S_*sm((abs(p[0])-x0)/.8),p[2]+q*S_*sm((abs(p[0])-x0)/.9)) if p[2]>.9 else p)
def hum5(f,an,u,fly=0):# лицар: ходить і б'є поставою
    if an=='die':return fall(at(f,'idle',.1),u,2.4)
    s=at(f,an if an!='cast' else 'atk',u);return s
def goth(f,an,u,h=1.0,lz=.05):# у шатах: пливе
    s=at(f,'idle',u if an=='idle' else .1)
    if an in('idle','walk'):hov(s,u,an,lz)
    if an=='atk':q=atk3(u,-.28,.45,.05);D(s,lambda p:bend(p,.3,h,q))
    if an=='cast':q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.16*q*sm((p[2]-h*.6)/.6)),p[1],p[2]+.14*q))
    if an=='die':k=sm(u);D(s,lambda p:bend(A(p[0]*(1+.15*k),p[1],p[2]*(1-.45*k)),.1,.8,1.0*k))
    return s
def m_hound(an,u):
    PAL[0]=HND;s=c5.hound();PAL[0]={}
    if an=='idle':wave(s,u,an,.08,.2)
    if an=='walk':D(s,lambda p:A(p[0],p[1]+(.20*cos(u*TAU+(pi if (p[0]>0)!=(p[1]>0) else 0))*sm((.55-p[2])/.5) if p[2]<.55 else 0),p[2]+.05*sin(2*u*TAU)+(.10*max(0,sin(u*TAU+(pi if (p[0]>0)!=(p[1]>0) else 0))) if p[2]<.4 else 0)))
    if an in('atk','cast'):q=atk3(u,-.22,.5,.05);D(s,lambda p:A(p[0],p[1]+q*sm((p[1]+.5)/1.0),p[2]+.25*sin(min(1,u*1.5)*pi)*sm((p[1]+.4)/.9)))
    if an=='die':fall(s,u,2.4,.2)
    return s
def m_star(an,u):
    s=c5.star();a=u*TAU/7*(1 if an in('idle','walk') else 2)
    def f(p,k=1):q=p-A(0,0,1.0);return A(q[0]*cos(a)-q[1]*sin(a),q[0]*sin(a)+q[1]*cos(a),q[2])*k+A(0,0,1.0+.05*sin(u*TAU))
    if an=='die':k=sm(u);D(s,lambda p:A(p[0]*(1+.5*k),p[1]*(1+.5*k),p[2]*(1-.88*k)))
    else:g=1+(.35*sin(min(1,u*1.2)*pi) if an in('atk','cast') else 0);D(s,lambda p:f(p,g))
    return s
def m_bellk(an,u):
    s=c5.bellk();S_=sin(u*TAU)
    if an in('idle','walk'):D(s,lambda p:A(p[0]+.08*S_*sm((1.2-p[2])/.7)*(abs(p[0])<.5),p[1],p[2]+.06*cos(u*TAU)+.5*S_*sm((abs(p[0])-.2)/1.0)))
    if an in('atk','cast'):q=sin(min(1,u*1.2)*pi);w=sin(u*TAU*2);D(s,lambda p:A(p[0]+.25*w*sm((1.3-p[2])/.7)*(abs(p[0])<.5),p[1],p[2]+.8*q*sm((abs(p[0])-.2)/1.0)))
    if an=='die':k=sm(u);D(s,lambda p:A(p[0]*(1-.2*k),p[1],p[2]*(1-.7*k)))
    return s
def angl(good):
    def f():
        PAL[0]=GOOD if good else {};s=c5.knight('mar','nav');PAL[0]={};O=dict(H=1.10,sp=.25,b=1.1,le=.05,hr=A(.40,.34,.80),hl=A(-.36,.32,.90),nh=.14,ax=nr(A(.1,.5,.9)));d=ps('idle',.1,O);j=J(d,O);cu,hd=j.cu,j.hd
        for g in(-1,1):wing(s,cu(g*.10,-.16,.05),g,1.15,.42,9,'fea5');wing(s,cu(g*.10,-.14,-.08),g,.8,-.05,6,'fea5')
        C=hd(0,-.08,.16);s.grp();s.t(C,A(0,1,.25),.25,.018,'go',.006)
        if good:s.grp();[s.c(C+A(cos(a)*.27,0,sin(a)*.27),C+A(cos(a)*.40,-.02,sin(a)*.40),.02,.004,'go',.005) for a in np.linspace(0,TAU,13)[:-1]]
        else:s.grp();[s.chain(spl([hd(g*.07,.0,.13),hd(g*.20,-.02,.24),hd(g*.22,.04,.42)],4),.035,.006,'br2',.01) for g in(-1,1)];brot(s,cu(.55,-.3,.3),.18,3);brot(s,cu(-.5,-.3,.1),.16,5)
        return s
    return f
def m_ang(good):
    def f(an,u):s=hum5(angl(good),an,u);return s if an=='die' else wave(s,u*(1 if an!='atk' else .5),an,.34,.30)
    return f
def mirk():# Лицар Тисячі Дзеркал
    s=c5.mirr();O=dict(H=1.10,sp=.25,b=1.1,le=.05,hr=A(.40,.34,.80),hl=A(-.36,.32,.90),nh=.14,ax=nr(A(.1,.5,.9)));d=ps('idle',.1,O);j=J(d,O);cu,hd,pel,ch=j.cu,j.hd,j.pel,j.ch
    C=cu(0,-.30,.12)
    for k,a in enumerate(np.linspace(-.35,pi+.35,9)):
        n=A(cos(a),0,sin(a));L=1.45 if k%2==0 else 1.12;c=C+n*L*.72;s.grp();s.c(C+n*.35,c+n*L*.42,.17,.05,'go2',.01,.18,(0,1,0));s.grp();s.c(C+n*.45+A(0,.05,0),c+n*L*.34+A(0,.05,0),.125,.03,'cy2' if k%3 else 'cy',.0,.10,(0,1,0));s.grp();s.c(C+n*.5+A(.0,.08,0),c+n*L*.1+A(.03,.08,.03),.010,.006,'nav',.003)
    s.grp();s.t(C,A(0,1,0),.40,.05,'go',.01)
    for g in(-1,1):
        for k in range(3):s.grp();s.c(cu(g*(.22+.08*k),.02,.22-.09*k),cu(g*(.46+.05*k),0,.14-.12*k),.15-.02*k,.09,'irn' if k%2 else 'nav',.02);s.t(cu(g*(.43+.05*k),.02,.15-.12*k),cu.d(g,0,-.2),.10,.012,'go',.005)
        s.grp();[s.c(cu(g*(.28+.07*k),-.03,.26),cu(g*(.36+.13*k),-.08,.62-.07*k),.045,.004,'cy2',.008,.4) for k in range(3)];chain_(s,[cu(g*.24,.24,.0),ch(g*.22,.44,-.18),pel(g*.05,.38,.02)],.024)
    H=hd(0,-.01,.13);s.grp();s.t(H,A(0,-.1,1),.13,.022,'go',.006);[s.c(H+A(sin(a)*.13,cos(a)*.12,0),H+A(sin(a)*.18,cos(a)*.14,.30 if k%2==0 else .16),.030,.004,'cy2' if k%2==0 else 'go',.006,.6) for k,a in enumerate(np.linspace(-2.4,2.4,9))]
    for k in range(7):a=(k-3)*.28;p=pel(sin(a)*.26,.02-cos(a)*.24,-.02);s.grp();s.chain(spl([p,p+A(sin(a)*.12,-.12,-.4),p+A(sin(a)*.25,-.22,-.78)],5),.09,.03,'vel' if k%2 else 'nav2',.02)
    return s
def m_lord(an,u):
    s=at(c5b.lord,'idle',.1);S_=sin(u*TAU);w=lambda p,q:A(p[0],p[1]-.2*q*sm((abs(p[0])-.8)/1.4),p[2]+q*sm((abs(p[0])-.7)/1.6)) if p[1]<.12 and abs(p[0])>.6 and p[2]>.7 else p
    ls=lambda p,q:A(p[0]+q*.10*sin(p[0]*3+u*TAU)*sm((.9-p[2])/.9),p[1]+q*.10*cos(p[0]*4+u*TAU)*sm((.9-p[2])/.9),p[2])
    if an=='idle':D(s,lambda p:ls(w(p,.14*S_),.8))
    if an=='walk':D(s,lambda p:ls(w(A(p[0],p[1],p[2]+.05*sin(2*u*TAU)),.18*S_),2.2))
    if an=='atk':q=atk3(u,.55,-.50,0);r=atk3(u,-.25,.45,.05);D(s,lambda p:(lambda p:A(p[0]*(1-.25*max(0,-q)*sm((p[2]-1.0)/.8)*(abs(p[0])>.6)),p[1]+(.9*max(0,-q) if abs(p[0])>.6 and p[1]>.1 and p[2]>.8 else 0),p[2]+(q*.8 if abs(p[0])>.75 and p[1]>.1 and p[2]>1.0 else 0)))(bend(w(p,.4*q),.8,1.6,r*.6)))
    if an=='cast':q=sin(min(1,u*1.15)*pi);D(s,lambda p:w(A(p[0]*(1+.10*q*(p[2]>1)),p[1],p[2]+.12*q),.62*q))
    if an=='die':k=sm(u);D(s,lambda p:bend(w(A(p[0]*(1+.12*k),p[1],p[2]*(1-.42*k)),-1.1*k),.2,1.0,.8*k))
    return s
GLS=dict(cy2=('#c4d4e4','#46586e',.08,1,.22,5,.004,6))
def pal(P,f,*a):PAL[0]=P;s=f(*a);PAL[0]={};return s
MOD5=dict(knight=(lambda an,u:hum5(c5.knight,an,u),46),hound=(m_hound,48),star=(m_star,44),mourn=(lambda an,u:goth(c5.mourn,an,u),47),mirr=(lambda an,u:pal(GLS,hum5,c5.mirr,an,u),46),bellk=(m_bellk,44),anb=(m_ang(0),46),ang=(m_ang(1),46),
 seraf=(lambda an,u:goth(c5b.seraf2,an,u,1.2,.04),58),warden=(lambda an,u:goth(c5b.warden2,an,u,1.3,.02),74),mirk=(lambda an,u:pal(GLS,goth,mirk,an,u,1.0,.02) if an!='atk' else pal(GLS,at,mirk,'atk',u),84),lord=(m_lord,60))
_mt=S.mat
def mat(s,name,c,c2=None,ro=.7,me=0,em=0,bt=0,ba=0,bs=10):
    if name in s.mi:s.m[s.mi[name]]=hx(c)+hx(c2 or c)+[ro,me,em,bt,ba,bs]
    else:_mt(s,name,c,c2,ro,me,em,bt,ba,bs)
S.mat=mat
