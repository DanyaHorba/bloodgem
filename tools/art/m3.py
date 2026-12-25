from c3 import *
from c2 import *
from hum import *
import c3
def sm(x):x=max(0,min(1,x));return x*x*(3-2*x)
def D(s,f):
    for p in s.p:
        a=f(A(*p[4:7]));b=f(A(*p[7:10]));p[4:7]=list(a);p[7:10]=list(b)
    return s
def bend(p,z0,h,ang,y0=0):# усе вище z0 нахиляється вперед
    q=sm((p[2]-z0)/h)*ang
    if not q:return p
    y,z=p[1]-y0,p[2]-z0;return A(p[0],y0+y*cos(q)+z*sin(q),z0+z*cos(q)-y*sin(q))
def rollx(p,a,z0=0):x,z=p[0],p[2]-z0;return A(x*cos(a)+z*sin(a),p[1],z0+z*cos(a)-x*sin(a))
def fat(s,ms,k):
    I=[s.mi[m] for m in ms if m in s.mi]
    for p in s.p:
        if p[2] in I:p[10]*=k;p[11]*=k
def atk3(u,a,b,c):return key(u,0,0,.42,a,.62,b,1,c)
def m_toad(an,u):
    s=c3.toad('idle',u if an=='idle' else .1);red(s);S_=sin(u*TAU)
    if an=='walk':h=max(0,S_);D(s,lambda p:bend(A(p[0],p[1]+.10*S_*(p[2]<.2),p[2]+h*.26*(.35+.65*sm(p[2]/.6))),.1,1.2,-.12*S_))
    if an=='atk':q=atk3(u,-.16,.40,.05);y=atk3(u,-.14,.42,.1);D(s,lambda p:bend(A(p[0],p[1]+y*(.3+.7*sm(p[2])),p[2]*(1-.12*(u<.42)*sm(u/.4))),.15,1.1,q))
    if an=='cast':q=sin(min(1,u*1.25)*pi);fat(s,('belly',),1+.30*q);D(s,lambda p:bend(p,.2,1.2,-.26*q))
    if an=='die':k=sm(u);D(s,lambda p:rollx(A(p[0]*(1+.22*k),p[1]*(1+.10*k),p[2]*(1-.52*k)),.34*k))
    return s
def m_blekota(an,u):return red(c3.blekota(an,u))
def m_poloz(an,u):
    s=c3.poloz('idle',u);red(s);P_=u*TAU
    if an=='walk':D(s,lambda p:A(p[0]+.10*sin(P_+p[2]*2.4)*(p[2]>.5)+.05*sin(P_+p[1]*3),p[1]+.05*cos(P_+p[0]*3),p[2]))
    if an=='idle':D(s,lambda p:A(p[0]+.05*sin(P_+p[2]*2)*sm((p[2]-.4)/1.2),p[1],p[2]))
    if an=='atk':q=atk3(u,-.42,1.05,.2);D(s,lambda p:bend(p,.55,1.3,q,-.4))
    if an=='cast':q=sin(min(1,u*1.2)*pi);D(s,lambda p:bend(A(p[0]*(1+.18*q*sm((p[2]-1)/1)),p[1],p[2]+.34*q*sm((p[2]-.3)/1.3)),.6,1.4,-.30*q,-.4))
    if an=='die':k=sm(u);D(s,lambda p:rollx(bend(A(p[0],p[1],p[2]*(1-.12*k)),.4,1.1,1.42*k,-.45),.5*k*sm((p[2]-.3)),.3))
    return s
def m_stump(an,u):
    s=c3.stump('idle',u if an in('idle','walk') else .1);red(s);P_=u*TAU
    arm=lambda p:abs(p[0])>.48 and p[2]>.62 or p[1]>.5 and p[2]>.4
    if an=='walk':D(s,lambda p:rollx(A(p[0]+.06*sin(P_+p[1]*4)*(p[2]<.5),p[1]+.12*sin(P_+p[0]*3.5)*(p[2]<.3),p[2]+.03*abs(sin(P_))),.10*sin(P_)*sm(p[2])))
    if an=='atk':
        q=atk3(u,1.25,-.75,-.2);b=atk3(u,-.16,.42,.1)
        def f(p):
            if arm(p) and p[2]>.45:y,z=p[1],p[2]-1.05;p=A(p[0]*.92,y*cos(q)-z*sin(q)*.3,1.05+z*cos(q)+y*sin(q)*1.05)
            return bend(p,.3,1.1,b)
        D(s,f)
    if an=='cast':q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.18*q),p[1],p[2]+(.55*q if arm(p) and p[2]>.45 else .06*q)))
    if an=='die':k=sm(u);D(s,lambda p:bend(A(p[0]*(1+.18*k),p[1],p[2]*(1-.45*k)),.1,.8,1.15*k));fat(s,('gl','gl2'),1-.8*k)
    return s
def m_trap(an,u):
    s=c3.trap('idle',u);red(s);P_=u*TAU
    if an in('idle','walk'):D(s,lambda p:A(p[0]+.07*sin(P_+p[2]*2)*sm(p[2]),p[1]+.05*cos(P_)*sm(p[2]),p[2]+.03*sin(P_*2)*sm(p[2])))
    if an=='atk':q=atk3(u,-.65,1.0,.15);D(s,lambda p:bend(p,.25,.8,q,-.15))
    if an=='cast':q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.15*q),p[1],p[2]*(1+.24*q)))
    if an=='die':k=sm(u);D(s,lambda p:rollx(bend(A(p[0],p[1],p[2]*(1-.3*k)),.1,.7,1.35*k,-.1),.6*k*sm(p[2]),0))
    return s
def m_hornet(an,u):
    s=c3.hornet('idle',u if an!='die' else .2);red(s);ov(s,'chit','#e8901c','#8a4408');ov(s,'chit2','#2a1410','#120808');P_=u*TAU
    def rot_(p,a):y,z=p[1],p[2]-1.05;return A(p[0],y*cos(a)+z*sin(a),1.05+z*cos(a)-y*sin(a))
    if an in('idle','walk'):D(s,lambda p:rot_(A(p[0],p[1],p[2]+.07*sin(P_)),.22*(an=='walk')))
    if an=='atk':q=atk3(u,.35,-1.0,-.1);y=atk3(u,-.2,.45,0);D(s,lambda p:A(0,y,-.1*abs(q))+rot_(p,q))
    if an=='cast':q=sin(u*pi);D(s,lambda p:A(0,0,.25*q)+rot_(p,-.4*q))
    if an=='die':k=u*u;D(s,lambda p:(lambda r:A(r[0],r[1],max(.03,r[2]-.88*k)))(A(*rollx(p,2.2*k,1.05))))
    return s
def m_spitter(an,u):
    s=c3.spitter('idle',u);red(s);S_=sin(u*TAU)
    if an=='idle':fat(s,('gl',),1+.08*S_)
    if an=='walk':h=max(0,S_);D(s,lambda p:A(p[0],p[1]+.08*S_,p[2]+h*.22*(.5+.5*sm(p[2]/.3))))
    if an in('atk','cast'):q=sin(min(1,u*1.4)*pi);fat(s,('gl',),1+.5*max(0,q)*(u<.62)-.25*(u>=.62));b=atk3(u,-.35,.35,0);D(s,lambda p:bend(p,.05,.5,b))
    if an=='die':k=sm(u);D(s,lambda p:rollx(A(p[0]*(1+.15*k),p[1],p[2]*(1-.35*k)),2.5*k,.25*(1-.2*k)));D(s,lambda p:A(p[0],p[1],max(.02,p[2])))
    return s
def m_boar(an,u):return red(c3.boar(an,u))
def m_shroom(an,u):return red(c3.shroom(an,u))
def m_warden(an,u):# Вартовий кореня
    O=dict(H=1.22,sp=.25,b=1.35,le=.10,atk='over',nh=.12);s=S();gm(s);s.mat('bark','#4a3230','#24161a',.9,0,0,1,.040,9);d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    legs(s,j,'root',dict(b=1.3,joint='root2',boot='bark'));s.grp();s.c(pel(0,0,0),cu(0,0,.02),.21,.27,'bark',.06);s.c(cu(-.20,0,.12),cu(.20,0,.12),.20,.20,'bark',.05);arms(s,j,'root',dict(b=1.3,joint='root2',glove='bark'))
    s.grp();[s.chain([cu(sin(a)*.24,cos(a)*.24,.22),cu(sin(a+.3)*.27,cos(a+.3)*.27,-.05),pel(sin(a+.6)*.24,cos(a+.6)*.24,.0)],.050,.03,'root2',.02) for a in np.linspace(0,TAU,10)[:-1]];s.grp();s.e(cu(0,.20,.05),.11,'gl',.02);[s.chain([cu(0,.24,.05),cu(sin(a)*.14,.27,.05+cos(a)*.12),cu(sin(a)*.24,.20,.05+cos(a)*.22)],.022,.010,'gl',.01) for a in np.linspace(0,TAU,7)[:-1]]
    for g in(-1,1):s.grp();[s.c(cu(g*(.26+.05*i),-.04+.05*i,.18),cu(g*(.40+.10*i),-.10+.06*i,.44-.08*i),.07,.008,'bark',.02) for i in range(3)];[petal(s,cu(g*(.24+.06*i),.02,.20),A(g*(.6+.2*i),-.1,.6-.2*i),A(0,0,1),.24,.08,'leaf' if i%2 else 'leaf2') for i in range(3)]
    s.grp();s.c(hd(0,-.04,.02),hd(0,.05,.03),.12,.10,'bone',.04);s.c(hd(0,.06,.0),hd(0,.24,-.06),.075,.045,'bone',.04);[s.cut(hd(g*.06,.10,.03),hd(g*.10,.11,.035),.036,.03,'dark',.01) for g in(-1,1)];s.grp();[s.e(hd(g*.065,.10,.03),.024,'gl2') for g in(-1,1)]
    for g in(-1,1):p=[hd(g*.08,-.03,.12),hd(g*.24,-.10,.26),hd(g*.36,-.06,.44),hd(g*.32,.06,.62)];s.grp();s.chain(p,.038,.010,'root2',.01);[s.c(p[k],p[k]+A(g*x,y,z),.022,.004,'root2',.01) for k,x,y,z in((1,.12,.10,.10),(2,.14,-.02,.12),(2,-.10,.08,.14))]
    H=j.arm[1][2];ax=d['ax'];s.grp();s.c(H-ax*.34,H+ax*.70,.040,.050,'root2',.02);t=H+ax*.80;s.grp();s.e(t,.17,'bark',.04);s.c(t,t+ax*.22,.18,.13,'bark',.04);U=nr(np.cross(ax,A(.3,.2,1)));V=np.cross(ax,U)
    for i in range(12):a=i*2.4;D_=U*cos(a)+V*sin(a);b=t+ax*(.24*noise(i));s.c(b+D_*.12,b+D_*.30,.045,.004,'bone',.01)
    s.grp();[s.e(t+ax*.1+(U*cos(i*1.57)+V*sin(i*1.57))*.165,.05,'gl',.01) for i in range(4)];return red(s)
def m_knot(an,u):# вузол кореня: серце, оплетене корінням
    s=S();gm(s);P_=u*TAU;b=1+.10*sin(P_)*(an!='die');s.grp();s.e(A(0,0,.62),.40*b,'gl',.05);s.e(A(0,0,.95),.26*b,'gl',.10)
    for i in range(11):a=i/11*TAU;w=.05*sin(P_+i);P=spl([A(cos(a)*1.15,sin(a)*1.05,.02),A(cos(a+.15)*.75,sin(a+.15)*.70,.22+w),A(cos(a+.5)*.50*b,sin(a+.5)*.48*b,.62),A(cos(a+1.1)*.32*b,sin(a+1.1)*.30*b,1.05),A(cos(a+1.6)*(.12+.24*noise(i,3)),sin(a+1.6)*.2,1.40+.35*noise(i,2)+w)],4);s.grp();n=len(P);[s.c(P[k],P[k+1],.15-.12*k/n,.15-.12*(k+1)/n,'root' if i%2 else 'root2',.03) for k in range(n-1)];[s.c(P[k],P[k]+nr(A(cos(a+k),sin(a+k),.6))*.22,.035,.003,'bone',.01) for k in range(4,n-2,4)]
    for i in range(7):a=i*.9;flower(s,A(cos(a)*.66,sin(a)*.62,.34+.5*noise(i,5)),A(cos(a),sin(a),.4),.17,6,('pink','petv','red')[i%3],'gl2',.08)
    if an=='atk' or an=='cast':q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.14*q),p[1]*(1+.14*q),p[2]*(1+.18*q)))
    if an=='die':k=sm(u);fat(s,('gl','gl2'),1-.92*k);D(s,lambda p:A(p[0]*(1+.12*k),p[1]*(1+.12*k),p[2]*(1-.62*k)));ov(s,'root','#2e2426','#141014')
    return red(s)
def m_bud(an,u):# лікувальна квітка Блекоти
    s=S();gm(s);P_=u*TAU;o=.35+.12*sin(P_) if an!='die' else .35+1.2*sm(u);z=.72
    s.grp();s.chain(spl([A(0,0,0),A(.10,.04,.3),A(-.02,0,z)],5),.08,.05,'vine',.02)
    for i in range(6):a=i/6*TAU;petal(s,A(cos(a)*.05,sin(a)*.05,.04),A(cos(a),sin(a),.35),A(0,0,1),.42,.12,'leaf' if i%2 else 'leaf2',curl=-.3)
    for r,L,m in((0,.52,'pet'),(.5,.40,'red')):
        for i in range(6):a=(i+r)/6*TAU;petal(s,A(cos(a)*.05,sin(a)*.05,z),A(cos(a)*o,sin(a)*o,.85),A(-cos(a),-sin(a),.5),L,.16,m,curl=.12)
    s.grp();s.e(A(0,0,z+.14),.12+.03*sin(P_),'gl2',.02)
    if an=='die':k=sm(u);D(s,lambda p:bend(A(p[0],p[1],p[2]*(1-.35*k)),.1,.6,1.3*k))
    return red(s)
def dn(v):
    def f(an,u):return druid_(v,u)
    return f
def druid_(v,u):
    # дихання: кінці посоха й плеч ледь гойдаються
    s=druid(v);q=sin(u*TAU);return D(s,lambda p:A(p[0]+.012*q*sm(p[2]),p[1],p[2]+.016*q*sm((p[2]-.5)/.6)))
def smith3(an,u):
    s=druid(1);ov(s,'robe','#6a4a2a','#3a2614');ov(s,'dress','#8a5a34','#4e3018');return s
MOD=dict(toad=(m_toad,66),blekota=(m_blekota,84),poloz=(m_poloz,68),stump=(m_stump,35),trap=(m_trap,42),hornet=(m_hornet,44),spitter=(m_spitter,62),boar3=(m_boar,42),shroom=(m_shroom,36),warden=(m_warden,46),knot=(m_knot,46),bud=(m_bud,46),dn0=(dn(0),28),dn1=(dn(1),28),dn2=(dn(2),28))
