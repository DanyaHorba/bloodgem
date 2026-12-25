from hum import *
ICE=('ice','#a8dcf8','#5aa4dc')
def mats(s,**k):
    s.mat('ice','#a4d8f6','#4a94d0',.12,1,.10,7,.012,16);s.mat('iceg','#6ac8ff','#2a8ae8',.12,0,.95,7,.01,18);s.mat('snow','#dce8f4','#a4b8d0',.9,0,0,6,.022,22);s.mat('dark','#070a10',None,.9);s.mat('eye','#1cb4ff',None,.3,0,.85);s.mat('pal','#a8bcd4','#7c94b4',.55,0,0,5,.004,24);s.mat('iron','#5c6470','#343a44',.45,1,0,3,.010,14);s.mat('gold','#b8923c','#6e5018',.35,1,0,3,.005,20);s.mat('silv','#b8c6d8','#76869c',.3,1,0,3,.004,20);s.mat('skin','#7c98b0','#54708c',.6,0,0,5,.007,24);s.mat('bone','#c4c0b0','#88826e',.6,0,0,2,.008,22);s.mat('lea','#4a3426','#2a1c14',.85,0,0,5,.008,24);s.mat('fur','#c8d4e2','#8494aa',.95,0,0,8,.034,40);s.mat('coat','#1f3350','#0f1a2e',.9,0,0,4,.014,18);s.mat('coat2','#2e4a70','#182840',.9,0,0,4,.012,20);s.mat('dress','#8ab4e0','#466ca8',.55,0,0,4,.010,14);s.mat('dress2','#d4e6fa','#8cb0dc',.5,0,0,4,.010,14);s.mat('wood','#5c4632','#33261a',.9,0,0,1,.02,26);s.mat('hair','#dcecfc','#9cbce4',.6,0,0,8,.014,36);s.mat('rust','#7a4a30','#4a2a1c',.7,1,0,3,.014,16);s.mat('bronze','#7c6a44','#40543c',.45,1,0,3,.012,12)
def spikes(s,f,L,m='ice'):
    for (x,y,z,dx,dy,dz,l,r) in L:crystal(s,f(x,y,z),f.d(dx,dy,dz),l,r,m)
def captain(an,u):
    O=dict(H=1.14,sp=.27,b=1.25,le=.14,hr=A(.46,.26,.86),hl=A(-.42,.26,.70),ax=nr(A(.10,.30,.95)),nh=.15);s=S();mats(s);d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    legs(s,j,'lea',dict(b=1.2,joint='coat',boot='lea'));s.grp();s.c(pel(-.08,0,0),pel(.08,0,0),.15,.15,'coat',.05);s.c(pel(0,0,.05),cu(0,.02,-.02),.165,.215,'coat',.06);s.c(cu(-.12,0,.08),cu(.12,0,.08),.195,.195,'coat',.05)
    s.grp()
    for g in(-1,1):s.chain([cu(g*.03,.20,.14),cu(g*.075,.205,.0),ch(g*.07,.18,.02),pel(g*.07,.17,-.05)],.034,.03,'coat2',.02,.6);[s.e(cu(g*.10,.205-.01*i,.08-.085*i),.017,'gold') for i in range(4)]
    def tp(q):a=q*2.7;return pel(-sin(a)*.17,-cos(a)*.145,.06)
    def bt(q):a=q*2.7;return A(d['x']-sin(a)*.36,d['y']-cos(a)*.36-d['sw'],.30)
    cloth(s,'coat',tp,bt,19,4,.05,.036,.03,.045,1,.22,.05,1);s.grp();s.t(pel(0,0,.05),pel.d(0,.05,1),.175,.028,'lea',.01);s.e(pel(0,.2,.05),.05,'gold',.01,.5)
    for g in(1,-1):s.grp();s.c(cu(g*.27,-.0,.17),cu(g*.33,0,.12),.125,.12,'coat2',.03);s.t(cu(g*.29,0,.165),cu.d(g*.5,0,1),.115,.02,'gold',.008);[s.c(cu(g*(.36)+.0,.05*i,.11),cu(g*.385,.055*i,.02),.018,.008,'gold',.004) for i in(-2,-1,0,1,2)]
    arms(s,j,'coat',dict(b=1.15,joint='coat',glove='lea',trim=None))
    s.grp();spikes(s,cu,[(-.30,-.02,.22,-.5,-.1,1,.36,.07),(-.38,.03,.16,-1,.2,.7,.30,.055),(-.22,-.10,.24,-.2,-.6,1,.30,.055),(-.33,.10,.12,-.6,.9,.5,.24,.05),(-.12,-.16,.20,.1,-.8,.8,.26,.05),(.30,-.08,.22,.4,-.4,1,.20,.04)]);spikes(s,pel,[(-.17,.05,-.16,-.7,.4,-.2,.2,.045),(-.13,.14,-.3,-.2,.8,-.1,.18,.04)])
    S0,E,H=j.arm[-1];s.grp();[crystal(s,lerp(E,H,.1+i*.28),nr(A(-.6,.3*sin(i*2),.6*cos(i*2))),.17,.042,'ice') for i in range(4)]
    s.grp();s.c(hd(0,-.02,.03),hd(0,.02,.02),.10,.095,'skin',.03);s.c(hd(0,.10,.03),hd(0,.13,-.01),.016,.024,'skin',.012);[s.cut(hd(g*.042,.105,.022),hd(g*.045,.12,.02),.022,.02,'dark',.01) for g in(-1,1)];s.grp();[s.e(hd(g*.042,.098,.022),.0145,'eye') for g in(-1,1)];s.grp()
    for i in range(11):a=(i-5)*.28;b=hd(sin(a)*.082,cos(a)*.082,-.04);L=.33-.045*abs(i-5);s.c(b,b+cu.d(sin(a)*.05,.07,-L),.032,.003,'ice',.012)
    s.grp();s.c(hd(0,-.01,.10),hd(0,-.01,.17),.115,.10,'coat',.03);
    for i in range(3):a=pi/2+i*TAU/3;b=a+TAU/3;P=[hd(cos(t)*(.27 if k in(0,2) else .15),sin(t)*(.24 if k in(0,2) else .13)-.01,.13+(.0 if k in(0,2) else .10)) for k,t in((0,a),(1,(a+b)/2),(2,b))];s.chain(P,.038,.038,'coat',.03);s.chain([p+A(0,0,.035) for p in P],.012,.012,'gold',.006);s.c(hd(0,0,.12),P[1],.09,.05,'coat',.04)
    s.e(hd(0,.13,.21),.03,'silv',.01)
    H=j.arm[1][2];ax=d['ax'];sd=A(1,0,0);sd=nr(sd-ax*np.dot(sd,ax));s.grp();s.c(H-ax*.62,H+ax*.66,.036,.036,'rust',.01);s.t(H-ax*.70,nr(np.cross(ax,sd)),.07,.020,'rust',.008);s.c(H-ax*.5-sd*.17,H-ax*.5+sd*.17,.028,.028,'rust',.01)
    for g in(-1,1):s.chain([H+ax*.70,H+ax*.66+sd*g*.18,H+ax*.52+sd*g*.32,H+ax*.36+sd*g*.36],.046,.026,'rust',.02);s.c(H+ax*.40+sd*g*.35,H+ax*.26+sd*g*.36,.075,.004,'rust',.02,.5,np.cross(ax,sd));s.c(H+ax*.62+sd*g*.2,H+ax*.80+sd*g*.26,.03,.003,'ice',.0)
    s.e(H+ax*.72,.06,'rust',.02)
    for i in range(14):t=i/13;p=H-ax*.70+A(-.10-.45*t,.12*sin(t*5),-.12-.60*t+.35*t*t);p[2]=max(p[2],.03);s.grp();s.t(p,nr(A(sin(i*1.6),cos(i*1.6),.3)),.028,.011,'rust')
    return s
def bellman(an,u):
    O=dict(H=1.20,sp=.33,b=1.55,le=.34,hr=A(.60,.30,.70),hl=A(-.62,.34,.52),ax=nr(A(.12,.55,.80)),a1=.38,a2=.38,nh=.10);s=S();mats(s);s.mat('robe','#3c4658','#1c222e',.95,0,0,4,.018,16);d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    s.grp();s.c(pel(-.12,0,0),pel(.12,0,0),.2,.2,'robe',.06);s.c(pel(0,0,.05),cu(0,.0,.0),.23,.29,'robe',.08);s.c(cu(-.2,-.05,.10),cu(.2,-.05,.10),.25,.25,'robe',.06);s.e(ch(0,.12,.0),.21,'skin',.08)
    def tp(q):a=q*pi;return pel(sin(a)*.21,cos(a)*.19,.02)
    def bt(q):a=q*pi;return A(d['x']+sin(a)*.42,d['y']+cos(a)*.38-d['sw'],.12)
    cloth(s,'robe',tp,bt,21,4,.055,.042,.03,.05,1,.25,.04,1)
    for g in(1,-1):
        f=A(g*.19,.08,0);s.grp();s.c(f+A(0,-.05,.08),f+A(g*.02,.14,.05),.085,.06,'lea',.02)
    for q in range(3):s.grp();[s.t(lerp(cu(-.30,.16,.16-.02*q),pel(.26,.17,.12+.02*q),t) if q%2==0 else lerp(cu(.30,.16,.16),pel(-.26,.17,.10),t),nr(A(sin(i*1.57),.4,cos(i*1.57))),.034,.012,'iron') for i,t in enumerate(np.linspace(0,1,12))]
    arms(s,j,'skin',dict(b=1.5,joint='skin',glove='skin',claw=0));
    for g in(1,-1):S0,E,H=j.arm[g];s.grp();plate(s,lerp(E,H,.2),lerp(E,H,.85),.105,.082,'iron','gold');s.grp();s.c(cu(g*.30,-.03,.16),cu(g*.40,-.03,.12),.17,.15,'fur',.04)
    # дзвін замість голови
    B=nk.sub((0,.10,.36),.35,0,.0);s.grp()
    prof=[(.34,.0),(.31,.05),(.25,.13),(.215,.23),(.20,.33),(.17,.40),(.08,.44)]
    for i in range(len(prof)-1):
        (r0,z0),(r1,z1)=prof[i],prof[i+1]
        for k in range(20):a=k/20*TAU;b=(k+1)/20*TAU;s.c(B(cos(a)*r0*.92,sin(a)*r0*.92,z0-.28),B(cos(a)*r1*.92,sin(a)*r1*.92,z1-.28),.055,.055,'bronze',.05)
    s.t(B(0,0,-.275),B.d(0,0,1),.325,.030,'gold',.02);s.t(B(0,0,-.06),B.d(0,0,1),.243,.018,'gold',.01);s.t(B(0,0,.05),B.d(0,0,1),.232,.013,'gold',.01);s.t(B(0,0,.24),B.d(1,0,0),.07,.026,'iron',.01)
    s.cut(B(0,.22,-.10),B(.03,.32,-.26),.016,.03,'dark',.01);s.cut(B(0,.22,-.10),B(-.05,.30,.06),.014,.006,'dark',.01)
    for g in(-1,1):s.cut(B(g*.05,.24,-.035),B(g*.15,.21,.03),.030,.020,'dark',.01)
    s.grp();[s.c(B(g*.065,.215,-.026),B(g*.13,.195,.018),.017,.011,'eye') for g in(-1,1)];s.c(B(0,.16,-.13),B(.02,.22,-.24),.02,.03,'iceg');s.grp();s.c(B(0,0,.0),B(0,.02,-.36),.022,.022,'iron',.01);s.e(B(0,.02,-.38),.06,'iron',.01);s.grp()
    for i in range(16):a=i/16*TAU;s.c(B(cos(a)*.325,sin(a)*.325,-.28),B(cos(a)*.33,sin(a)*.33,-.28)+A(0,0,-.10-.16*noise(i,2)),.026,.002,'ice',.01)
    spikes(s,cu,[(-.28,-.14,.26,-.4,-.6,1,.30,.06),(.24,-.18,.26,.4,-.7,1,.34,.065),(0,-.24,.22,0,-1,.8,.32,.06),(-.1,-.22,.10,-.3,-1,.2,.26,.05)])
    H=j.arm[1][2];ax=d['ax'];n=nr(np.cross(ax,A(1,0,0)));s.grp();s.c(H-ax*.55,H+ax*.70,.036,.04,'wood',.01);s.grp();s.c(H+ax*.80-n*.24,H+ax*.80+n*.24,.135,.135,'iron',.01);[s.t(H+ax*.80+n*q,n,.137,.022,'gold',.008) for q in(-.22,0,.22)];[s.c(H+ax*.80+n*g*.24,H+ax*.80+n*g*.42,.07,.004,'ice') for g in(-1,1)]
    return s
def gown(s,d,pel,cu,m1,m2,R=.46,seed=1,tr=.0):
    def tp(q):a=q*pi;return pel(-sin(a)*.105,-cos(a)*.085,.10)
    def bt(q):a=q*pi;k=1+tr*max(0,cos(a));return A(d['x']-sin(a)*R*(1+.25*max(0,cos(a))*tr),d['y']-cos(a)*R*.86*k-d['sw'],.03)
    cloth(s,m1,tp,bt,27,6,.042,.046,.03,.05,1,.05,.025,seed)
    def tp2(q):a=q*2.5;return pel(-sin(a)*.115,-cos(a)*.095,.11)
    def bt2(q):a=q*2.5;return A(d['x']-sin(a)*R*.74,d['y']-cos(a)*R*.66-d['sw'],.36)
    cloth(s,m2,tp2,bt2,19,4,.034,.022,.024,.04,2,.35,.04,seed+3)
def lady(s,j,m,o={}):
    pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;s.grp();s.c(pel(0,0,.06),ch(0,0,.10),.105,.088,m,.05);s.c(ch(0,0,.10),cu(0,.01,.05),.088,.125,m,.05);[s.e(cu(g*.062,.085,.045),.066,m,.04) for g in(-1,1)];s.grp();s.c(cu(-.13,0,.14),cu(.13,0,.14),.062,.062,'pal',.05);s.c(cu(0,.02,.12),nk(0,.0,.04),.075,.044,'pal',.05);s.c(nk(0,0,0),hd(0,0,-.02),.044,.042,'pal',.03)
    s.grp();s.c(hd(0,-.015,.05),hd(0,.012,.035),.094,.086,'pal',.03);s.c(hd(0,.035,-.01),hd(0,.056,-.062),.066,.030,'pal',.04);s.c(hd(0,.092,.03),hd(0,.112,.0),.009,.014,'pal',.012);[s.cut(hd(g*.036,.093,.026),hd(g*.040,.108,.026),.0165,.015,'dark',.012) for g in(-1,1)];s.c(hd(-.018,.093,-.035),hd(.018,.093,-.035),.009,.009,o.get('lip','coat'),.006);s.grp();[s.e(hd(g*.036,.086,.026),.0125,'eye') for g in(-1,1)]
def crown(s,hd,n,L,m='ice',r=.10,z=.09):
    s.grp();s.t(hd(0,-.01,z),hd.d(0,-.12,1),r,.014,'silv',.008)
    for i in range(n):a=i/n*TAU+pi/2;c=.55+.45*max(0,sin(a));b=hd(cos(a)*r,sin(a)*r-.01,z);crystal(s,b,hd.d(cos(a)*.35,sin(a)*.25-.08,1),L*c*(1 if i%2==0 else .6),.026,m)
    s.e(hd(0,r-.004,z+.01),.024,'iceg')
def queen(an,u):
    O=dict(H=1.26,sp=.165,b=.62,le=-.02,hr=A(.13,.34,.92),hl=A(-.13,.34,.92),a1=.30,a2=.29,nh=.135);s=S();mats(s);d=pose(an,u,O);d['hr']=A(.10,.33,.90);d['hl']=A(-.10,.33,.90);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    gown(s,d,pel,cu,'dress','dress2',.46,1,.9);lady(s,j,'dress');arms(s,j,'dress2',dict(b=.60,joint='pal',glove='pal',claw=.03,clawm='ice'))
    s.grp();[s.c(pel(-sin(a)*.115,-cos(a)*.095,.12),pel(-sin(a)*.16,-cos(a)*.14,.0),.024,.010,'silv',.012) for a in np.linspace(0,TAU,16)]
    s.grp()
    for i in range(13):a=(i-6)*.27;b=cu(sin(a)*.15,-.07-.03*cos(a),.13);crystal(s,b,cu.d(sin(a)*.9,-.45,.95),.30-.02*abs(i-6)*(i%2+1)*.7,.026,'ice')
    s.grp()
    for i in range(13):a=(i-6)*.30;b=hd(sin(a)*.088,-.03-cos(a)*.055,.05);s.chain([b,b+hd.d(sin(a)*.03,-.05,-.18),cu(sin(a)*.17,-.13-.03*cos(a),-.02),pel(sin(a)*.20,-.20-.04*cos(a)-d['sw'],.05-.10*noise(i))],.040,.010,'hair',.03)
    crown(s,hd,15,.36)
    H=(j.arm[1][2]+j.arm[-1][2])/2+A(0,.06,.09);s.grp();crystal(s,H-A(0,0,.02),A(.05,.0,1),.17,.062,'iceg');crystal(s,H,A(-.7,.2,.7),.11,.035,'iceg');crystal(s,H,A(.7,.1,.6),.10,.033,'iceg');s.grp()
    for i in range(9):a=i*.7;r=.30+.09*(i%3);p=H+A(cos(a)*r,sin(a)*r*.7,-.16+.13*(i%4));s.grp();crystal(s,p,A(cos(a),sin(a),1.4),.085,.018,'iceg' if i%3==0 else 'ice')
    def ct(q):return cu(q*.17,-.10,.14)
    def cb(q):return A(d['x']+q*.58,d['y']-1.02+.12*q*q,.035)
    cloth(s,'dress2',ct,cb,15,7,.036,.050,.03,.05,2,.08,.03,6)
    return s
def spiderq(an,u):
    O=dict(H=1.08,sp=.165,b=.62,le=.0,hr=A(.46,.30,.98),hl=A(-.46,.30,.92),a1=.30,a2=.30,nh=.135);s=S();mats(s);d=pose(an,u,O);d['z']=1.18;d['y']=.12;d['hr'][2]=1.42;d['hl'][2]=1.30;d['gl']=1.4;O['H']=1.0;j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    lady(s,j,'dress');arms(s,j,'dress2',dict(b=.62,joint='pal',glove='ice',claw=.10,clawm='ice'));B=A(0,-.02,1.02);s.grp();s.c(B+A(0,.10,.08),B+A(0,-.18,.0),.17,.21,'ice',.05);s.c(B+A(0,-.30,.05),B+A(0,-.74,.20),.24,.33,'ice',.06);s.c(B+A(0,-.74,.20),B+A(0,-1.06,.10),.30,.05,'ice',.06);s.grp();s.e(B+A(0,-.66,.26),.22,'iceg')
    s.grp()
    for i in range(16):a=i*2.4;r=.27;p=B+A(cos(a)*r,-.62+sin(a*1.7)*.28,.28+abs(sin(a))*.12);crystal(s,p,A(cos(a)*.8,-.4,1),.22+.10*noise(i),.05,'ice')
    for g in(-1,1):
        for i in range(4):
            y=.10-.13*i;r=B+A(g*.13,y,.02);k=B+A(g*(.52+.06*(i%2)),y*2.2+(.18 if i<2 else -.14),.42-.03*i);t=A(g*(.86+.05*(i%2)),y*3.6+(.30 if i==0 else .08 if i==1 else -.14 if i==2 else -.34),0);s.grp();s.c(r,k,.062,.042,'ice',.01,.8);s.e(k,.055,'silv',.01);s.c(k,lerp(k,t,.55),.048,.036,'ice',.01,.8);s.c(lerp(k,t,.55),t,.036,.004,'ice',.01);crystal(s,k,A(g*.5,0,1),.17,.032,'ice')
    s.grp();[s.c(pel(-sin(a)*.12,-cos(a)*.10,.10),pel(-sin(a)*.24,-cos(a)*.22,-.12-.08*noise(i)),.036,.008,'dress2',.02) for i,a in enumerate(np.linspace(0,TAU,20))]
    s.grp()
    for i in range(13):a=(i-6)*.30;b=hd(sin(a)*.088,-.03-cos(a)*.055,.05);s.chain([b,b+hd.d(sin(a)*.10,-.10,-.10),cu(sin(a)*.30,-.24,.02),cu(sin(a)*.42,-.34,-.20-.1*noise(i))],.038,.006,'hair',.03)
    crown(s,hd,15,.38);s.grp();crystal(s,cu(0,.12,.03),cu.d(0,.6,1),.12,.036,'iceg');return s
def blizz(an,u):
    O=dict(H=1.18,sp=.19,b=.62,le=.10,hr=A(.56,.22,1.22),hl=A(-.56,.22,1.16),a1=.34,a2=.33,nh=.13);s=S();mats(s);d=pose(an,u,O);
    if an!='die':d['z']=1.12+.03*sin(u*TAU)
    if an in('idle','walk'):d['hr'][2]=1.42+.05*sin(u*TAU);d['hl'][2]=1.36-.05*sin(u*TAU)
    fl_=1-.92*u if an=='die' else 1;ws=u*TAU if an!='die' else 0
    j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;s.grp();s.c(pel(0,0,.0),cu(0,0,.05),.115,.15,'fur',.05);s.c(cu(-.13,0,.12),cu(.13,0,.12),.085,.085,'fur',.05)
    for k,(R_,z,m,sd) in enumerate(((.44,.16,'snow',1),(.34,.46,'fur',2),(.27,.72,'dress2',4))):
        def tp(q):a=q*pi;return pel(-sin(a)*.12,-cos(a)*.10,.08-.02*k)
        def bt(q):a=q*pi;return A(sin(a+.8*k)*-R_*(1.5-.5*fl_),-cos(a+.8*k)*R_*.9-.14-.05*sin(ws+k)-d['sw']*.6,z*fl_+.03)
        cloth(s,m,tp,bt,19,5,.045,.018,.06,.045,k*2,.5,.04,sd)
    arms(s,j,'skin',dict(b=.62,joint='skin',glove='skin',claw=.09,clawm='ice'));S1=[]
    for g in(-1,1): # друга пара рук
        S0=cu(g*.15,-.02,.0);el,H=ik(S0,cu(g*.44,.36,-.20),.30,.30,A(g,-.4,-.7));s.grp();s.c(S0,el,.046,.036,'skin',.02);s.c(el,H,.036,.026,'skin',.02);ax=nr(H-el);sd=nr(np.cross(ax,A(0,0,1)));[s.chain([H+sd*q*.022,H+sd*q*.045+ax*.06,H+sd*q*.05+ax*.12-A(0,0,.05)],.013,.002,'ice',.006) for q in(-1.5,-.5,.5,1.5)];s.grp();[s.c(lerp(S0,el,.3+i*.2),lerp(S0,el,.3+i*.2)+A(0,-.02,-.16-.06*noise(i)),.032,.004,'fur',.02) for i in range(4)]
    s.grp();s.c(hd(0,-.015,.05),hd(0,.012,.035),.094,.086,'skin',.03);s.c(hd(0,.035,-.01),hd(0,.056,-.062),.060,.030,'skin',.04);[s.cut(hd(g*.038,.088,.026),hd(g*.046,.108,.02),.024,.022,'dark',.01) for g in(-1,1)];s.cut(hd(0,.09,-.045),hd(0,.10,-.07),.016,.022,'dark',.008);s.grp();[s.e(hd(g*.038,.084,.026),.013,'eye') for g in(-1,1)];s.grp()
    for i in range(19):a=(i-9)*.23;b=hd(sin(a)*.09,-.03-cos(a)*.06,.07);w=.5+.5*noise(i,3);s.chain([b,b+hd.d(sin(a)*.18,-.10,.10*w),b+hd.d(sin(a)*.42,-.22,.08*w-.05),b+hd.d(sin(a)*.62,-.40,-.16*w+.10)],.040,.004,'hair',.03)
    for g in(-1,1):
        s.grp();p=[hd(g*.06,-.0,.13),hd(g*.16,-.03,.26),hd(g*.27,.0,.38),hd(g*.30,.05,.54)];s.chain(p,.030,.005,'ice',.01);[s.c(p[k],p[k]+hd.d(g*x,.03,z),.020,.002,'ice',.01) for k,x,z in((1,.12,.10),(1,-.05,.16),(2,.13,.08),(2,-.05,.18))]
    for i in range(12):a=i*.9;r=.5+.1*(i%3);s.grp();crystal(s,A(cos(a)*r,sin(a)*r,.45+.10*i),A(cos(a),sin(a),.8),.09,.018,'iceg' if i%3==0 else 'ice')
    return s
def beast(s,d,o):
    an,u=o.get('an','idle'),o.get('u',0);P_=u*TAU;W_=an=='walk';at=key(u,0,0,.4,-.6,.62,1,1,.2) if an=='atk' else 0;dd=u if an=='die' else 0
    # чотирилапий: o: тіло, шерсть, ріст
    k=o['k'];h=o['h']*(1-.62*dd)+(.02*sin(P_*2) if W_ else .012*sin(P_))*k;m=o['m'];L=o['L'];hh=h+at*.10*k*(1 if at<0 else .4)+(.22*k if an=='cast' else 0)*sin(min(1,u*1.4)*pi)*(an=='cast');s.grp();s.c(A(0,-L*.5,h),A(0,L*.32,hh*1.06),.20*k,.27*k,m,.08);s.c(A(0,L*.32,hh*1.06),A(0,L*.62,hh*1.12),.26*k,.18*k,m,.08);s.e(A(0,L*.12,h*1.22),.19*k,m,.08)
    for x,y,ph in((1,.36,0),(-1,.36,2.4),(1,-.46,3.4),(-1,-.46,5.6)):
        f=A(x*(.17+.22*dd)*k,L*y*1.1+(.07 if ph in(0,3.4) else -.07)+(.20*k*sin(P_+ph) if W_ else 0)+(.16*k*max(0,at) if y>0 else 0),(max(0,cos(P_+ph))*.10*k if W_ else 0)+(.18*k*max(0,-at)+.22*k*max(0,at)*(1-u) if y>0 and x>0 else 0));t=A(x*.16*k,L*y,h*.92+((hh-h)*.7 if y>0 else 0));kn,an=ik(t,f+A(0,-.02,.10*k),h*.50,h*.50,A(x*.15,1 if y>0 else 1,0) if y<0 else A(x*.2,-1,0));s.grp();s.c(t,kn,.135*k,.085*k,m,.05);s.c(kn,an,.082*k,.062*k,m,.04);s.c(an,f+A(0,.05*k,.035*k),.065*k,.07*k,m,.03)
        for q in(-1,0,1):s.c(f+A(q*.042*k,.10*k,.03*k),f+A(q*.05*k,.19*k,.004),.024*k,.003,'ice',.005)
    s.grp()
    for i in range(22):a=noise(i,1)*pi-pi/2;y=(noise(i,2)-.5)*L*1.3;r=.22*k;b=A(sin(a)*r,y,h*1.02+cos(a)*r*.6);s.c(b,b+A(sin(a)*.06*k,-.14*k,-.05*k-.07*k*abs(sin(a))),.055*k,.006,m,.03)
    s.hz=h-o['h'];return A(0,L*.62+.12*k*max(0,at),hh*1.12-.10*k*max(0,at)-.1*dd)
def bear(an,u):
    s=S();mats(s);n=beast(s,None,dict(k=1.55,h=.70,m='fur',L=1.05,an=an,u=u));h=F(n+A(0,.18,-.02),rot(-.25));s.grp();s.c(n,h(0,.0,0),.26,.21,'fur',.08);s.c(h(0,.02,.0),h(0,.12,-.01),.20,.17,'fur',.05);s.c(h(0,.14,-.03),h(0,.34,-.07),.115,.085,'fur',.05);[s.e(h(g*.15,-.03,.16),.062,'fur',.03) for g in(-1,1)];s.e(h(0,.41,-.03),.036,'dark',.02);s.cut(h(0,.24,-.13),h(0,.42,-.15),.045,.035,'dark',.02);s.grp();s.c(h(0,.10,-.17),h(0,.33,-.21),.085,.05,'fur',.03);s.grp();[s.e(h(g*.10,.21,.075),.026,'eye') for g in(-1,1)]
    s.grp();[s.chain([h(g*.085,.33,-.10),h(g*.13,.43,-.20),h(g*.12,.54,-.16)],.036,.004,'ice',.01) for g in(-1,1)];[s.c(h(x,.37-abs(x)*.6,-.11),h(x,.38-abs(x)*.6,-.17),.013,.003,'bone') for x in(-.05,-.02,.02,.05)];s.grp()
    for i in range(30):t=i/29;a=(noise(i,5)-.5)*1.5;y=.62-1.35*t;crystal(s,A(sin(a)*.32,y,1.0+cos(a)*.13-.05*t+s.hz),A(sin(a)*1.1,-.55,1),(.52-.30*abs(t-.32))*(.55+.45*noise(i,6)),.075,'ice')
    s.grp();s.e(A(0,.20,.92+s.hz),.17,'iceg');return s
def wolf(an,u):
    s=S();mats(s);n=beast(s,None,dict(k=.80,h=.56,m='fur',L=.82,an=an,u=u));h=F(n+A(0,.14,.08),rot(-.12));s.grp();s.c(n,h(0,0,0),.15,.11,'fur',.06);s.c(h(0,0,.0),h(0,.06,.0),.105,.09,'fur',.04);s.c(h(0,.08,-.015),h(0,.25,-.045),.060,.036,'fur',.03);[s.c(h(g*.06,-.02,.08),h(g*.085,-.05,.21),.036,.005,'fur',.02) for g in(-1,1)];s.e(h(0,.285,-.03),.020,'dark',.01);s.grp();s.c(h(0,.05,-.09),h(0,.21,-.115),.042,.022,'fur',.02);s.grp();[s.e(h(g*.056,.115,.045),.018,'eye') for g in(-1,1)];s.grp();[s.c(h(g*.026,.22-.04*i,-.06),h(g*.026,.22-.04*i,-.095),.009,.002,'ice') for g in(-1,1) for i in range(3)]
    s.grp();_t=.08*sin(u*TAU);s.chain([A(0,-.44,.60+s.hz),A(_t*.5,-.62,.56+s.hz),A(_t,-.80,.42+s.hz*.8),A(_t*1.6,-.88,.30+s.hz*.6)],.07,.02,'fur',.03);s.grp()
    for i in range(16):t=i/15;a=(noise(i,5)-.5)*1.3;crystal(s,A(sin(a)*.15,.46-.85*t,.72+cos(a)*.06+s.hz),A(sin(a),-.7,1),.24*(.5+.5*noise(i,6)),.032,'ice')
    return s
def frozen(an,u):
    O=dict(H=.98,sp=.20,b=.9,le=.30,hr=A(.34,.42,.98),hl=A(-.30,.44,.86),nh=.11);s=S();mats(s);d=pose(an,u,O);
    if an in('idle','walk'):d['hr'][2]=1.06;d['hl'][2]=.92
    j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;legs(s,j,'coat',dict(b=.85,joint='skin',boot='lea'));s.grp();s.c(pel(0,0,0),cu(0,0,.02),.125,.155,'coat',.05);s.c(cu(-.1,0,.1),cu(.1,0,.1),.105,.105,'coat',.04);arms(s,j,'skin',dict(b=.85,joint='skin',glove='skin',claw=.03,clawm='ice'));s.grp();s.c(cu(0,0,.18),hd(0,0,0),.055,.055,'skin',.03);skull(s,hd,'skin','dark','eye',1.08,.45)
    s.grp();spikes(s,cu,[(-.16,-.02,.18,-.6,-.2,1,.28,.06),(-.22,.05,.10,-1,.3,.5,.22,.05),(-.08,-.12,.18,-.1,-.8,1,.26,.05),(.05,.14,.0,.2,1,.1,.15,.06),(-.06,.15,-.06,-.4,1,-.1,.15,.055),(.17,-.08,.16,.5,-.6,.9,.18,.04)]);spikes(s,hd,[(-.07,-.03,.10,-.5,-.2,1,.17,.042),(-.02,-.06,.12,-.1,-.5,1,.15,.036)]);[crystal(s,lerp(*j.leg[1][1:3],t),A(.7,.3,.3),.13,.036,'ice') for t in(.2,.5,.8)];s.grp();[s.c(cu(x,.10,-.12),cu(x*1.2,.14,-.34-.1*noise(i)),.04,.006,'snow',.02) for i,x in enumerate((-.12,-.05,.03,.10))];return s
def iknight(an,u):
    O=dict(H=1.05,sp=.25,b=1.1,le=.08,nh=.15,hr=A(.42,.26,.74),hl=A(-.30,.36,.86),ax=nr(A(.05,.35,.93)));s=S();mats(s);d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;legs(s,j,'iron',dict(b=1.12,trim='silv',joint='coat',boot='iron'));arms(s,j,'iron',dict(b=1.08,trim='silv',joint='coat',glove='iron',lax=A(0,0,1)));s.grp();s.c(pel(-.07,0,0),pel(.07,0,0),.13,.13,'coat',.04);s.c(pel(0,0,.04),cu(0,0,0),.135,.165,'coat',.05);s.grp();s.c(cu(-.08,.02,.05),cu(.08,.02,.05),.175,.175,'iron',.05);s.c(cu(0,.04,-.05),ch(0,.03,.08),.155,.13,'iron',.04);s.t(cu(0,.02,-.08),cu.d(0,.1,1),.165,.014,'silv',.01)
    for g in(1,-1):b=cu.sub((g*.25,0,.14),0,g*.4,0);s.grp();[(s.c(b(g*(.035*i),-.03,.03-.05*i),b(g*(.035*i),.03,.03-.05*i),.13-.012*i,.13-.012*i,'iron',.02,.6,b.d(g*.2,0,1))) for i in range(3)];crystal(s,b(0,0,.08),b.d(g*.4,-.1,1),.24,.05,'ice');crystal(s,b(g*.06,.03,.06),b.d(g*.9,.2,1),.17,.038,'ice')
    s.grp();s.c(hd(0,-.01,.05),hd(0,.0,-.03),.112,.105,'iron',.03);s.c(hd(0,.06,.02),hd(0,.09,-.06),.07,.04,'iron',.03);s.cut(hd(-.07,.11,.03),hd(.07,.11,.03),.013,.013,'dark',.006);s.grp();[s.e(hd(g*.035,.088,.03),.016,'eye') for g in(-1,1)];s.grp();[crystal(s,hd(0,.05-.05*i,.14-.012*i),hd.d(0,-.5,1),.20-.02*i,.030,'ice') for i in range(5)]
    def ct(q):return cu(q*.24,-.12,.15)
    def cb(q):return A(q*.36,-.46,.12)
    cloth(s,'coat2',ct,cb,13,5,.045,.034,.035,.045,1,.3,.05,3);H=j.arm[1][2];ax=d['ax'];up=nr(A(0,1,0)-ax*ax[1]);n=np.cross(ax,up);s.grp();s.c(H-ax*.16,H+ax*.10,.018,.018,'lea');s.c(H+ax*.10-up*.14,H+ax*.10+up*.14,.022,.022,'silv',.01);s.grp();blade(s,H,ax,up,.98,.058,'ice','iceg',start=.12)
    H=j.arm[-1][2]+A(0,.06,0);s.grp();s.c(H+A(0,.02,.16),H+A(0,.02,-.12),.20,.15,'ice',.04,.26,(0,1,.05));s.c(H+A(0,.02,-.12),H+A(0,.02,-.32),.15,.02,'ice',.04,.26,(0,1,.05));s.e(H+A(0,.06,.04),.055,'iceg',.01);return s
def golemi(an,u):
    O=dict(H=1.12,sp=.36,b=1.9,le=.22,hr=A(.62,.30,.46),hl=A(-.64,.36,.60),a1=.40,a2=.42,nh=.06);s=S();mats(s);d=pose(an,u,O);d['fr'][0]=.13;d['fl'][0]=-.13;j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;s.grp();s.c(pel(0,0,0),cu(0,0,0),.20,.27,'ice',.05);s.c(cu(-.22,0,.08),cu(.22,0,.08),.25,.25,'ice',.05);s.grp();s.e(cu(0,.12,.0),.20,'iceg')
    for g in(1,-1):
        h,k,a,to=j.leg[g];s.grp();s.c(h,k,.15,.12,'ice',.03);s.c(k,a,.13,.16,'ice',.03);s.c(a,to,.16,.13,'snow',.03);S0,E,H=j.arm[g];s.grp();s.c(S0,E,.15,.12,'ice',.03);s.c(E,H,.14,.19,'ice',.03);s.c(H,H+nr(H-E)*.10,.20,.17,'snow',.04);s.grp()
        for i in range(8):p=lerp(E,H,.1+i*.12);a_=i*1.9;crystal(s,p,A(g*abs(cos(a_)),sin(a_)*.8,.7*cos(a_*1.3)),.22,.055,'ice')
        for i in range(6):a_=i*.9;crystal(s,cu(g*(.24+.05*i%.2),-.05+.05*sin(a_),.24),cu.d(g*(.3+.2*i),-.4+.3*sin(a_),1),.36-.03*i,.075,'ice')
    s.grp();s.c(hd(0,.03,.06),hd(0,.09,.02),.13,.11,'ice',.03);s.c(hd(0,.10,-.04),hd(0,.12,-.05),.09,.08,'ice',.03);[s.cut(hd(g*.03,.19,.035),hd(g*.10,.17,.075),.024,.016,'dark',.01) for g in(-1,1)];s.grp();[s.c(hd(g*.04,.175,.042),hd(g*.09,.16,.068),.013,.009,'eye') for g in(-1,1)];s.grp();[s.e(cu(-.2+.1*i,-.12,.28+.03*sin(i*2)),.13,'snow',.06) for i in range(5)];return s
def ghoul(an,u):
    O=dict(H=1.10,sp=.20,b=.62,le=.62,hr=A(.40,.62,.36),hl=A(-.38,.56,.66),a1=.42,a2=.42,nh=.12);s=S();mats(s);s.mat('pale','#a8b8c8','#6c8098',.6,0,0,5,.010,20);d=pose(an,u,O);
    if an!='die':d['z']-=.16;d['hp']=.25
    j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    for g in(1,-1):h,k,a,to=j.leg[g];s.grp();s.c(h,k,.075,.045,'pale',.03);s.c(k,a,.048,.032,'pale',.03);s.c(a,to,.036,.03,'pale',.02);[s.c(to+A(q*.025,-.02,0),to+A(q*.045,.07,-.02),.017,.002,'ice',.006) for q in(-1,0,1)]
    s.grp();s.c(pel(0,0,0),ch(0,0,.1),.10,.082,'pale',.05);s.c(ch(0,0,.1),cu(0,0,.05),.085,.135,'pale',.05);s.c(cu(-.12,0,.1),cu(.12,0,.1),.07,.07,'pale',.04)
    for i in range(5):
        for g in(-1,1):s.chain([cu(g*.03,-.10,.08-i*.05),cu(g*.135,-.02,.06-i*.05),cu(g*.05,.12,.03-i*.05)],.015,.010,'pale',.012)
    s.grp();[crystal(s,lerp(pel(0,-.09,0),cu(0,-.13,.16),i/8),cu.d(0,-1,.35),.20+.05*sin(i),.030,'ice') for i in range(9)];arms(s,j,'pale',dict(b=.66,joint='pale',glove='pale',claw=.15,clawm='ice'));s.grp();s.c(cu(0,.0,.14),hd(0,0,0),.05,.05,'pale',.03);skull(s,hd,'pale','dark','eye',1.12,.7);s.grp();[s.c(hd(sin(a)*.08,-.04-cos(a)*.05,.09),hd(sin(a)*.16,-.20,-.16-.1*noise(i)),.026,.003,'hair',.02) for i,a in enumerate(np.linspace(-1.3,1.3,9))];return s
def wyrm(an,u):
    fw=(.42*sin(u*TAU) if an in('idle','walk') else .55*sin(u*TAU*1.5) if an!='die' else -.5*u);dz=-.62*u if an=='die' else .05*cos(u*TAU);dy=key(u,0,0,.4,-.12,.62,.25,1,0) if an=='atk' else 0
    s=S();mats(s);s.mat('scale','#6c9cc8','#30548c',.35,1,0,2,.014,16);p=[q+A(0,dy*i/6,dz) for i,q in enumerate([A(0,-1.05,.55),A(.10,-.80,.62),A(-.05,-.52,.72),A(0,-.20,.92),A(0,.10,1.08),A(0,.34,1.26),A(0,.52,1.42)])];r=[.02,.05,.085,.15,.17,.115,.09];s.grp();[s.c(p[i],p[i+1],r[i],r[i+1],'scale',.06) for i in range(6)];h=F(p[-1]+A(0,.06,.02),rot(-.35));s.grp();s.c(h(0,-.02,.0),h(0,.08,.0),.10,.085,'scale',.04);s.c(h(0,.10,-.01),h(0,.30,-.04),.060,.034,'scale',.03);s.grp();s.c(h(0,.05,-.08),h(0,.26,-.16),.042,.022,'scale',.02);s.grp();[s.e(h(g*.062,.09,.035),.016,'eye') for g in(-1,1)];s.grp();[s.chain([h(g*.06,-.03,.07),h(g*.11,-.14,.16),h(g*.12,-.28,.18)],.030,.003,'ice',.01) for g in(-1,1)];[s.c(h(g*.028,.27-.05*i,-.06),h(g*.028,.27-.05*i,-.10),.009,.002,'ice') for g in(-1,1) for i in range(4)];s.grp();[crystal(s,lerp(p[1+i//3],p[2+i//3],(i%3)/3)+A(0,-.02,r[2+i//3]*.7),A(0,-.7,1),.15+.05*(i%2),.028,'ice') for i in range(14)]
    for g in(-1,1):
        s0=A(g*.13,.02,1.10+dz);el=A(g*.50,-.12,1.52+dz+fw*.45);tp=[A(g*1.15,.10,1.62+dz+fw),A(g*1.12,-.36,1.22+dz+fw*1.1),A(g*.86,-.60,1.0+dz+fw*.8),A(g*.45,-.62,.92+dz+fw*.4)];s.grp();s.c(s0,el,.05,.036,'scale',.02)
        for t in tp:s.c(el,t,.026,.006,'scale',.02)
        s.grp();q=tp+[A(g*.12,-.35,.92+dz)]
        for i in range(4):
            for k in range(7):a=lerp(q[i],q[i+1],k/7);a=lerp(a,el,.10*sin(k/7*pi));s.c(lerp(el,a,.12),a,.012,.012,'iceg' if 0 else 'ice',.035,1)
    for g in(-1,1):s.grp();s.chain([A(g*.08,.08,.98+dz),A(g*.13,.16,.80+dz),A(g*.12,.10,.66+dz)],.055,.024,'scale',.02);[s.c(A(g*.12,.10,.66+dz),A(g*(.12+.04*q),.18,.56+dz),.016,.002,'ice',.006) for q in(-1,0,1)]
    return s
ALL=dict(captain=captain,bear=bear,bellman=bellman,blizz=blizz,queen=queen,spiderq=spiderq,frozen=frozen,wolf=wolf,iknight=iknight,golemi=golemi,ghoul=ghoul,wyrm=wyrm)
if __name__=='__main__':
    import sys,cv2
    r=R(2);o=[];sc=100;W,H=400,360;ks=sys.argv[1].split(',') if len(sys.argv)>1 else list(ALL)
    for k in ks:
        for dr in(1,):
            im=finish(r.go(ALL[k]('idle',.12).text(W,H,W/2,H*.80,sc,dr*pi/4*(1.15)),W,H));bg=np.full((H,W,3),(66,62,58),np.uint8);o.append(np.where(im[...,3:]>0,im[...,:3],bg)[...,::-1])
    while len(o)%4:o.append(np.zeros_like(o[0]))
    im=np.vstack([np.hstack(o[i:i+4]) for i in range(0,len(o),4)]);cv2.imwrite('/tmp/c2.png',cv2.resize(im,None,fx=1.25,fy=1.25,interpolation=0))
