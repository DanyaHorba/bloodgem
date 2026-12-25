from c4 import *
import c4,m3
from m3 import sm,D,bend,rollx,fat,atk3
def fall(s,u,a=1.2,z=0):k=sm(u);return D(s,lambda p:rollx(A(p[0]*(1+.15*k),p[1]*(1+.12*k),p[2]*(1-.55*k)),a*k*.4,z))
def gait(s,u,x0,h=.16,l=.16):# ноги, що далі за x0 від осі, переступають хвилею
    def f(p):
        if abs(p[0])<x0 or p[2]>1.0:return p
        w=sm((abs(p[0])-x0)/.35);ph=u*TAU+(pi if p[0]>0 else 0)+round(p[1]*2.4)*pi
        return A(p[0],p[1]+l*w*cos(ph),p[2]+h*w*max(0,sin(ph)))
    return D(s,f)
def sk(n,an,u):return sick(n,lambda:c4.__dict__[n](an,u))()
def m_scarab(an,u):
    c4.BR[0]=u*TAU if an=='walk' else 0;s=sk('scarab','idle',0);c4.BR[0]=0
    if an=='idle':D(s,lambda p:A(p[0],p[1],p[2]+.02*sin(u*TAU)*(p[1]>-.2)))
    if an=='walk':gait(s,u,.55)
    if an=='atk':q=atk3(u,-.30,.55,.05);D(s,lambda p:A(p[0],p[1]+q*sm((p[1]+.6)/1.2),p[2]+(.35*sin(min(1,u*1.6)*pi) if p[1]>.3 else 0)))
    if an=='cast':q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.10*q*(p[1]<-.4)),p[1],p[2]*(1+.12*q*(p[1]<-.4))+.30*q*sm((p[1]-.2)/.6)))
    if an=='die':k=sm(u);D(s,lambda p:A(p[0]*(1+.10*k),p[1]+(.5*k if p[1]<-.2 else 0)*0,p[2]*(1-.45*k)) if p[1]>-.3 else A(p[0]+.9*k,p[1]-.4*k,p[2]*(1-.12*k)))
    return s
def m_blind(an,u):
    s=sk('blind','cast' if an in('atk','cast') else 'idle',u if an!='die' else 0);S_=sin(u*TAU)
    if an in('idle','walk'):D(s,lambda p:A(p[0]+.05*S_*sm((.5-p[2])/.5),p[1]-(.18 if an=='walk' else 0)*sm((.6-p[2])/.6),p[2]+.03*S_+.05))
    if an=='atk':q=atk3(u,-.25,.40,.05);D(s,lambda p:bend(p,.4,1.0,q))
    if an=='cast':q=sin(min(1,u*1.15)*pi);D(s,lambda p:A(p[0]*(1+.22*q*sm((p[2]-1.0)/.7)),p[1],p[2]+.16*q))
    if an=='die':k=sm(u);D(s,lambda p:bend(A(p[0]*(1+.2*k),p[1],p[2]*(1-.5*k)),.1,.7,.9*k))
    return s
def m_keeper(an,u):
    s=sk('keeper','idle',0);S_=sin(u*TAU);wing=lambda p,q:A(p[0],p[1]-.25*q*sm((abs(p[0])-.5)/1.2),p[2]+q*sm((abs(p[0])-.4)/1.4)) if p[2]>1.0 and abs(p[0])>.40 and p[1]<.3 else p
    if an=='idle':D(s,lambda p:wing(A(p[0],p[1],p[2]+.02*S_*(p[2]>.5)),.08*S_))
    if an=='walk':
        def f(p):
            q=wing(p,.12*S_)
            if q[2]<.6:ph=u*TAU+(pi if (q[0]>0)!=(q[1]>.2) else 0);w=sm((.6-q[2])/.4);q=A(q[0],q[1]+.22*w*cos(ph),q[2]+.24*w*max(0,sin(ph)))
            return A(q[0],q[1],q[2]+.03*sin(2*u*TAU)*(q[2]>.6))
        D(s,f)
    if an=='atk':q=atk3(u,.75,-.12,0);D(s,lambda p:A(p[0],p[1]+.35*max(0,atk3(u,-.3,1,0))*sm((p[1]-.1)/.8),p[2]+q*sm((p[1]-.1)/1.0)*(1 if p[0]>0 or p[2]>.7 else .25)))
    if an=='cast':q=sin(min(1,u*1.15)*pi);D(s,lambda p:wing(bend(p,.5,1.4,-.22*q) if p[1]>.1 and p[2]>.6 else p,.75*q))
    if an=='die':fall(s,u,.8)
    return s
def m_beetle(an,u):
    s=sk('beetle','idle',0)
    if an=='idle':D(s,lambda p:A(p[0],p[1],p[2]+.02*sin(u*TAU)))
    if an=='walk':gait(s,u,.22,.12,.13)
    if an=='atk':q=atk3(u,-.2,.35,.05);D(s,lambda p:A(p[0],p[1]+q,p[2]+.18*sin(min(1,u*1.5)*pi)*(p[1]>0)))
    if an=='cast':q=sin(u*pi);D(s,lambda p:A(p[0]*(1+.12*q),p[1],p[2]*(1+.2*q)))
    if an=='die':k=sm(u);D(s,lambda p:rollx(A(p[0]*(1-.25*k),p[1],p[2]),pi*k,.30))
    return s
def m_jackal(an,u):
    s=sick('jackal',lambda:c4.jackal(an if an in('idle','walk','atk') else 'idle',u if an!='die' else 0))()
    if an=='cast':D(s,lambda p:bend(p,.4,.8,-.35*sin(u*pi)) if p[1]>.1 else p)
    if an=='die':fall(s,u,2.6,.2)
    return s
def m_clay(an,u):return sk('clay',an if an!='cast' else 'atk',u) if an!='die' else fall(sk('clay','idle',0),u,2.4)
def m_worm(an,u):
    s=sk('worm','idle',0);S_=sin(u*TAU)
    if an=='idle':D(s,lambda p:A(p[0]+.08*S_*sm(p[2]/1.2),p[1],p[2]))
    if an=='walk':D(s,lambda p:A(p[0]+.16*sin(u*TAU+p[2]*3)*sm(p[2]),p[1]+.08*cos(u*TAU)*sm(p[2]),p[2]+.05*S_*sm(p[2])))
    if an=='atk':q=atk3(u,-.45,.75,.05);D(s,lambda p:bend(p,.2,1.0,q))
    if an=='cast':q=sin(u*pi);D(s,lambda p:bend(A(p[0]*(1+.2*q*sm(p[2]-.8)),p[1],p[2]*(1+.15*q)),.2,1.0,-.35*q))
    if an=='die':k=sm(u);D(s,lambda p:bend(A(p[0],p[1],p[2]*(1-.35*k)),.05,.6,1.35*k))
    return s
def m_vult(an,u):
    s=sk('vult','idle',0);f=lambda q,dz:(lambda p:A(p[0],p[1],p[2]+dz+q*sm((abs(p[0])-.1)/1.1)))
    S_=sin(u*TAU)
    if an=='idle':D(s,f(.42*S_,.05*cos(u*TAU)))
    if an=='walk':D(s,f(.62*S_,.06*cos(u*TAU)))
    if an=='atk':q=atk3(u,.7,-.5,.1);D(s,lambda p:A(p[0],p[1]+.5*max(0,atk3(u,-.3,1,0)),p[2]+q*sm((abs(p[0])-.1)/1.1)-.45*max(0,atk3(u,0,1,.1))))
    if an=='cast':D(s,f(.9*sin(u*pi),.1))
    if an=='die':k=sm(u);D(s,lambda p:A(p[0]*(1-.2*k),p[1],p[2]*(1-.86*k)+.05*k-.3*k*abs(p[0])*.3))
    return s
def m_eyef(an,u):
    s=sk('eyef','idle',0);S_=sin(u*TAU)
    if an in('idle','walk'):D(s,lambda p:A(p[0]+.10*sin(u*TAU+p[2]*5)*sm((.7-p[2])/.6),p[1]-(.2 if an=='walk' else 0)*sm((.7-p[2])/.6),p[2]+.05*S_))
    if an in('atk','cast'):q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.22*q),p[1]+.12*q,1+(p[2]-1)*(1+.22*q)) if p[2]>.6 else p)
    if an=='die':k=sm(u);D(s,lambda p:A(p[0]*(1+.4*k),p[1]*(1+.3*k),p[2]*(1-.82*k)))
    return s
# мале сонце: ціль першого завдання; печать третьої локації; оковартовий
def m_orb4(an,u):
    s=S();g4(s);c4.BR[0]=u*TAU*.125*0;ball4(s,A(0,0,.95),.78,3);k=sin(u*TAU)*.03 if an!='die' else 0
    for i in range(6):a=i*TAU/6;ten(s,[(cos(a)*1.25,sin(a)*1.1,-.05),(cos(a)*.95,sin(a)*.85,.25),(cos(a+.3)*.72,sin(a+.3)*.62,.75),(cos(a+.6)*.45,sin(a+.6)*.4,1.45)],.13,'rot' if i%2 else 'rot2')
    gr(s,A(.3,.62,1.25),.20,2,9);gr(s,A(-.45,.55,.55),.20,5,9);q=k+(.10*sin(u*pi) if an in('atk','cast') else 0)
    if q:D(s,lambda p:A(p[0]*(1+q),p[1]*(1+q),p[2]*(1+q)))
    if an=='die':fall(s,u,.5)
    return s
def nom(v,an='idle',u=0):# кочівники каравану
    O=dict(H=(1.12,1.10,1.10)[v],sp=(.20,.19,.25)[v],b=(1.0,.80,1.12)[v],le=(.10,.02,.05)[v],nh=.14,hr=(A(.34,.32,1.12),A(.26,.34,.92),A(.40,.30,.86))[v],hl=(A(-.30,.16,.80),A(-.26,.30,.86),A(-.34,.26,.78))[v],ax=nr(A(.02,.06,1)));s=S();g4(s);s.mat('c1',('#5a1a24','#c8a898','#3a2a30')[v],('#2a0a10','#8a6658','#1a1016')[v],.95,0,0,4,.014,14);s.mat('c2',('#c8a070','#7a2630','#7a3a24')[v],('#7a5030','#3c0e16','#3e1a10')[v],.9,0,0,4,.012,16);s.mat('skn',('#8a5c3c','#b0764c','#6e442c')[v],'#5a3620',.6,0,0,4,.006,18)
    d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;legs(s,j,'c1',dict(b=.85,joint='c1',boot='hut',trim='au2'));gown(s,d,pel,cu,'c1','c2',.30 if v!=2 else .24,1,.7);arms(s,j,'c1',dict(b=.82,joint='c1',glove='skn',trim='au2'))
    s.grp();s.c(pel(0,0,0),cu(0,0,0),.15,.17,'c1',.05);s.grp();[s.chain(spl([cu(g*.17,-.02,.08),cu(g*.04,.17,-.04),pel(-g*.12,.17,.02)],5),.045,.045,'c2',.02) for g in(-1,1)];s.t(pel(0,0,.04),pel.d(0,.1,1),.165,.03,'hut',.01)
    s.grp();s.c(hd(0,0,.04),hd(0,.03,-.05),.098,.08,'skn',.03);s.grp();s.e(hd(0,.108,-.012),.015,'skn',.02);s.grp();[s.c(hd(g*.02,.108,.052),hd(g*.055,.092,.050),.011,.008,'hut',.004) for g in(-1,1)];s.grp();[s.e(hd(g*.036,.097,.026),.014,'dark') for g in(-1,1)]
    s.grp();s.c(hd(0,-.02,.10),hd(0,-.03,.02),.118,.125,'c2',.03);s.cut(hd(0,.16,.01),hd(0,.14,-.05),.085,.08,'dark',.02);[s.t(hd(0,-.01,.10+.035*k),hd.d(.15*(k%2),-.1,1),.112-.012*k,.03,'c2',.02) for k in range(3)]
    if v!=1:s.grp();s.chain([hd(-.09,.05,-.085),hd(0,.092,-.10),hd(.09,.05,-.085)],.040,.040,'c2',.03)
    s.grp();s.chain(spl([hd(.06,-.10,.02),cu(.14,-.18,-.02),cu(.18,-.22,-.30)],5),.055,.02,'c2',.02)
    gr(s,j.arm[-1][2]+A(0,.05,.03),.05,v+1,5,A(0,.6,.6),0)# гниль уже на руках
    H=j.arm[1][2]
    if v==0:s.grp();s.c(H-A(0,0,1.05),H+A(0,0,.42),.026,.024,'hut',.01);ring(s,H+A(0,0,.60),.14,.030,.05)
    if v==1:s.grp();s.c(H-A(0,0,.85),H+A(0,0,.75),.02,.02,'hut');s.c(H+A(0,0,.75),H+A(0,0,1.02),.05,.004,'bo',.01,.35)
    if v==2:s.grp();s.c(H-A(0,0,.10),H+A(0,.02,.30),.024,.024,'hut');s.c(H+A(-.11,.02,.34),H+A(.13,.02,.34),.07,.07,'stone',.01);s.grp();s.c(pel(0,.18,.02),pel(0,.24,-.40),.14,.15,'hut',.02,.25,(0,1,0))
    return s
MOD=dict(scarab=(m_scarab,70),blind=(m_blind,72),keeper=(m_keeper,62),beetle=(m_beetle,46),jackal=(m_jackal,46),clay=(m_clay,46),worm=(m_worm,44),vult=(m_vult,42),eyef=(m_eyef,44),orb4=(m_orb4,44),km0=(lambda an,u:nom(0,an,u),44),km1=(lambda an,u:nom(1,an,u),44),km2=(lambda an,u:nom(2,an,u),44))
