from rig import *
# Спільна постать: пози задані цілями рук і ніг. sw: дворучна зброя, sp: ширина плечей
def base(ph):return dict(z=.90,y=0,x=0,le=.06,tw=0,ro=0,hp=0,hy=0,hr=A(.40,.24,.70),hl=A(-.40,.20,.72),fr=A(.15,-.06,0),fl=A(-.16,.10,0),ax=nr(A(.05,.55,-.83)),sw=0,gl=1,die=0,ph=ph)
def pose(an,u,o={}):
    ph=u*TAU;d=base(ph);b=sin(ph)
    d['hr']=o.get('hr',d['hr']).copy();d['hl']=o.get('hl',d['hl']).copy();d['ax']=o.get('ax',d['ax']).copy();d['le']=o.get('le',.06);hv=o.get('heavy',1)
    if an=='idle':d['z']+=b*.010;d['hr']+=A(0,0,b*.014);d['hl']+=A(0,.006*b,sin(ph+.7)*.018);d['hy']=sin(ph)*.10;d['gl']=1+.22*sin(ph*2);d['sw']=.03+sin(ph+1)*.03
    if an=='walk':
        def ft(p):return A(0,sin(p)*.30,max(0,cos(p))*.13)
        d['fr']=A(.13,0,0)+ft(ph);d['fl']=A(-.13,0,0)+ft(ph+pi);d['z']+=abs(cos(ph))*.035-.035;d['ro']=sin(ph)*.035;d['tw']=-sin(ph)*.16;d['le']+=.09;d['hr']+=A(0,-sin(ph)*.13,.02);d['hl']+=A(0,sin(ph)*.18,.02);d['sw']=.15+sin(ph*2)*.04
    if an=='atk':
        m=o.get('atk','over')
        if m=='over':
            d['hr']=A(key(u,0,d['hr'][0],.42,.26,.62,.10,1,.2),key(u,0,d['hr'][1],.42,-.12,.62,.62,1,.45),key(u,0,d['hr'][2],.42,1.86,.62,.86,1,.75));a=key(u,0,.6,.42,-.95,.62,1.75,1,1.9);d['ax']=nr(A(key(u,0,.05,.42,.25,.62,-.25,1,-.2),sin(a),cos(a)))
        else:
            a=key(u,0,-.6,.42,-1.9,.64,1.5,1,1.1);d['hr']=A(sin(-a)*.0+key(u,0,.4,.42,.62,.64,-.1,1,.1),key(u,0,.24,.42,-.1,.64,.55,1,.45),key(u,0,.7,.42,1.12,.64,.98,1,.8));d['ax']=nr(A(sin(-a),cos(a)*.95,.12))
        if o.get('two'):d['hl']=d['hr']-d['ax']*.15+A(-.05,.0,0)
        else:d['hl']=A(key(u,0,-.4,.42,-.3,.62,-.62,1,-.5),key(u,0,.2,.42,.5,.62,-.05,1,.1),key(u,0,.72,.42,1.1,.62,.85,1,.75))
        d['le']=key(u,0,.06,.42,-.14,.62,.42,1,.22);d['tw']=key(u,0,0,.42,-.5,.62,.42,1,.2);d['z']=key(u,0,.9,.42,.93,.62,.80,1,.86);d['fr']=A(.16,key(u,0,-.06,.45,-.15,.62,.02,1,0),0);d['fl']=A(-.16,key(u,0,.1,.45,.12,.62,.42,1,.3),key(u,0,0,.52,.08,.62,0));d['y']=key(u,0,0,.42,-.05,.62,.14,1,.08);d['sw']=key(u,0,.03,.42,-.05,.62,.22,1,.08);d['gl']=key(u,0,1,.42,1.5,1,1)
    if an=='cast':
        q=key(u,0,0,.45,1,.75,1,1,.35);s=sin(u*TAU*2)*.02*q;d['hl']=A(lerp(-.4,-.56,q),lerp(.2,.24,q),lerp(.72,1.52,q)+s);d['hr']=A(lerp(d['hr'][0],.50,q),lerp(d['hr'][1],.2,q),lerp(d['hr'][2],1.42,q)-s);d['ax']=nr(lerp(d['ax'],A(.12,.05,1),q));d['le']=lerp(.06,-.12,q);d['hp']=.35*q;d['z']=.9+.03*q;d['gl']=1+q*1.3;d['sw']=.03+.12*q
        if o.get('two') and 0:pass
    if an=='die':
        q=u;d['die']=u;d['z']=key(q,0,.9,.35,.52,.6,.46,1,.20);d['le']=key(q,0,.06,.35,.25,.6,.5,1,1.42);d['hp']=key(q,0,0,.6,-.4,1,-.1);d['fr']=A(.17,-.30*min(1,q*2),0);d['fl']=A(-.17,-.05-.3*max(0,q-.5),0);d['hr']=A(.42,key(q,0,.24,.5,.42,1,.85),key(q,0,.7,.5,.32,1,.07));d['hl']=A(-.42,key(q,0,.2,.5,.40,1,.9),key(q,0,.72,.5,.3,1,.07));d['ax']=nr(A(.75,.62,key(q,0,-.5,.5,-.1,1,0)));d['gl']=max(0,1.2-q*1.3);d['sw']=.05
    return d
class J: # усі суглоби у просторі моделі
    def __init__(s,d,o={}):
        H=o.get('H',1);sp=o.get('sp',.25);s.d=d;k=.45*H;s.pel=F(A(d['x'],d['y'],d['z']*H),rot(0,d['ro'],d['tw']*.35));s.ch=s.pel.sub((0,.01,.10*H),-d['le']*.5,0,d['tw']*.3);s.cu=s.ch.sub((0,.01,.26*H),-d['le']*.5,0,d['tw']*.35);s.nk=s.cu.sub((0,.01,.19*H),-d['le']*.1);s.hd=s.nk.sub((0,.03,o.get('nh',.12)*H),d['hp']+d['le']*.55,0,d['hy'])
        s.leg={};s.arm={};a1=o.get('a1',.31)*H;a2=o.get('a2',.30)*H
        for g,f in((1,d['fr']),(-1,d['fl'])):
            hip=s.pel(g*.105*o.get('b',1),0,-.02);an=A(f[0]*o.get('b',1),f[1]-.02,f[2]+.09);kn,an=ik(hip,an,k,k*.98,A(g*.12,1,.0));s.leg[g]=(hip,kn,an,A(an[0]+g*.015,an[1]+.15,an[2]-.035))
        for g,h in((1,d['hr']),(-1,d['hl'])):
            sh=s.cu(g*sp,-.01,.10);t=rotz(h*A(1,1,H),d['tw']*.6)+A(d['x'],d['y'],0);el,hn=ik(sh,t,a1,a2,A(g*.9,-.85,-.35));s.arm[g]=(sh,el,hn)
def cloth(s,m,top,bot,n,rows,r0,r1,wave=.03,k=.05,ph=0,rag=.1,floor=.05,seed=0):
    # полотно: смуги з хвилями, краї рвані. top(q),bot(q) задають лінії, q від -1 до 1
    s.grp()
    for i in range(n):
        q=(i/(n-1))*2-1;a=top(q);b=bot(q);b=b+(a-b)*noise(i,seed)*rag;pts=[]
        for j in range(rows+1):
            t=j/rows;p=a+(b-a)*t;f=sin(q*9+t*3+ph)*wave*t+(.02 if i%2 else -.02)*t;p=p+A(sin(i*2.1+j)*.008*t,f,0);p[2]=max(p[2],floor);pts.append(p)
        s.chain(pts,r0,r1,m,k)
def blade(s,H,ax,up,L,w,m,edge,g=1.0,th=.22,wav=0,tip=1,start=.1):
    n=nr(np.cross(ax,up));wd=nr(np.cross(n,ax));N=7
    for i in range(N):
        a=start+(L-start)*i/N;b=start+(L-start)*(i+1)/N;f=lambda t:w*(1-.35*t/L)*(1 if t<L*.9 else (L-t)/(L*.1)*.9+.1);o1=wd*sin(i*1.4)*wav;o2=wd*sin((i+1)*1.4)*wav;s.c(H+ax*a+o1,H+ax*b+o2,f(a),f(b),m,.01,th,n)
    s.c(H+ax*(start),H+ax*(L*.93),w*.30,w*.12,edge,.008,th*1.7,n)
def plate(s,a,b,r0,r1,m,trim=None,n=None,q=1,k=.02):
    s.c(a,b,r0,r1,m,k,q,n if n is not None else (0,1,0))
    if trim:
        ax=nr(b-a);s.t(a+ax*.004,ax,r0*(1.0),.012,trim,.008);s.t(b-ax*.004,ax,r1*1.0,.011,trim,.008)
def legs(s,j,m,o={}):
    b=o.get('b',1);t=o.get('trim');jm=o.get('joint',m);bt=o.get('boot',m)
    for g in(1,-1):
        h,k,a,to=j.leg[g];s.grp();s.c(h,k,.105*b,.078*b,jm,.03);s.c(k,a,.076*b,.055*b,jm,.03);s.grp();plate(s,lerp(h,k,.12),lerp(h,k,.80),.118*b,.092*b,m,t);s.grp();plate(s,lerp(k,a,.12),lerp(k,a,.92),.090*b,.066*b,m,t)
        s.grp();f=nr(A(g*.1,1,0));s.e(k+f*.035,.080*b,m,.02);s.c(k+f*.09,k+f*.15+A(0,0,.05),.032*b,.005,t or m,.02)
        s.grp()
        for i in range(4):s.c(lerp(a,to,i/4)+A(0,0,.012),lerp(a,to,(i+1)/4)+A(0,0,.004),(.066-.007*i)*b,(.060-.008*i)*b,bt,.006)
        s.c(to+A(0,.0,0),to+A(g*.005,.055,-.004),.034*b,.012,t or bt,.01)
def arms(s,j,m,o={}):
    b=o.get('b',1);t=o.get('trim');jm=o.get('joint',m);gm=o.get('glove',m)
    for g in(1,-1):
        S0,E,H=j.arm[g];s.grp();s.c(S0,E,.080*b,.062*b,jm,.03);s.c(E,H,.060*b,.046*b,jm,.03);s.grp();plate(s,lerp(S0,E,.30),lerp(S0,E,.86),.088*b,.074*b,m,t);s.grp();plate(s,lerp(E,H,.14),lerp(E,H,.88),.080*b,.058*b,m,t);s.grp();q=nr(E-lerp(S0,H,.5));s.e(E+q*.012,.070*b,m,.02);s.c(E+q*.05,E+q*.15,.034*b,.004,t or m,.02)
        ax=nr(H-E);f=j.d['ax'] if g>0 else o.get('lax');s.grp();s.e(H+ax*.02,.056*b,gm,.02)
        if f is not None:
            sd=nr(np.cross(f,ax))
            for i in range(4):c=H+f*(i-1.5)*.030*b+ax*.045;s.chain([c-sd*.035,c+ax*.035*b,c+sd*.04*b+ax*.01],.021*b,.017*b,gm,.008)
        else:
            sd=nr(np.cross(ax,A(0,0,1)));up=np.cross(sd,ax);cl=o.get('claw',0);sp=1.0 if j.d['gl']>1.2 else .4
            for i in range(4):
                c=H+sd*(i-1.5)*.030*b*g+ax*.05;f1=c+ax*.05*b+sd*(i-1.5)*.014*sp+up*.010;f2=f1+ax*.045*b-up*.022*(1.6-sp);s.chain([c,f1,f2],.020*b,.013*b,gm,.008)
                if cl:s.c(f2,f2+ax*cl-up*cl*.4,.012*b,.002,o.get('clawm',gm),.004)
            s.chain([H+up*.02,H+up*.055+ax*.03,H+up*.05+ax*.08],.020*b,.014*b,gm,.01)
def skull(s,h,m,dk,eye,r=1,jaw=.1,teeth=True):
    s.grp();s.c(h(0,-.035*r,.045*r),h(0,.02*r,.045*r),.098*r,.092*r,m,.03);s.c(h(0,.045*r,-.005*r),h(0,.055*r,-.045*r),.062*r,.050*r,m,.035)
    for g in(-1,1):s.c(h(g*.05*r,.075*r,.0),h(g*.075*r,.02*r,.0),.024*r,.020*r,m,.02);s.c(h(g*.022*r,.105*r,.050*r),h(g*.066*r,.080*r,.056*r),.017*r,.015*r,m,.015);s.cut(h(g*.040*r,.105*r,.022*r),h(g*.044*r,.120*r,.020*r),.027*r,.025*r,dk,.01)
    s.cut(h(0,.10*r,-.012*r),h(0,.125*r,-.020*r),.011*r,.015*r,dk,.006);s.grp();q=h.sub((0,.0,-.03*r),-jaw)
    for g in(-1,1):s.chain([q(g*.062*r,.0,0),q(g*.054*r,.045*r,-.055*r),q(g*.018*r,.092*r,-.062*r)],.018*r,.018*r,m,.02)
    if teeth:
        for i in range(-3,4):s.c(h(i*.0115*r,(.103-.002*i*i)*r,-.050*r),h(i*.0115*r,(.103-.002*i*i)*r,-.068*r),.0065*r,.004*r,m,.003);s.c(q(i*.011*r,(.093-.002*i*i)*r,-.046*r),q(i*.011*r,(.093-.002*i*i)*r,-.030*r),.006*r,.004*r,m,.003)
    s.grp()
    if eye:
        for g in(-1,1):s.e(h(g*.040*r,.094*r,.022*r),.0155*r,eye)
def crystal(s,a,d,L,r,m,k=.0):
    d=nr(d);u=nr(np.cross(d,A(.3,.5,.8)));s.c(a-d*r*.5,a+d*L*.55,r*.82,r,m,k,.72,u);s.c(a+d*L*.55,a+d*L,r,.003,m,k,.72,u)
