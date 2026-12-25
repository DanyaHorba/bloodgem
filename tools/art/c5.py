# П'ятий акт: небесний острів. Мертвий мармур, холодне золото, синя гниль.
from c4 import *
import b4,cv2
def g5(s):
    g4(s);s.mat('mar','#d8d8e4','#8a88a4',.45,0,0,2,.012,12);s.mat('mar2','#a8a6c0','#5e5a7c',.5,0,0,2,.014,12);s.mat('nav','#2a2c58','#12122e',.5,0,0,4,.012,14);s.mat('nav2','#4a4484','#221e48',.8,0,0,4,.014,16);s.mat('go','#e8c060','#94682a',.22,1,0,3,.006,14);s.mat('go2','#b48a40','#5e401c',.3,1,0,3,.008,14);s.mat('cy','#6ac8ff','#1c6ae0',.2,0,.9,5,.01,10);s.mat('cy2','#d8f4ff',None,.2,0,.98);s.mat('br','#0c0e20','#04040c',.5,0,0,5,.02,12);s.mat('br2','#1c2450','#0a0c24',.45,0,0,5,.016,14);s.mat('por','#f0ecf4','#b8b0c8',.25,0,.05,5,.004,20);s.mat('vel','#c8c4e0','#7a749c',.8,0,0,4,.010,16);s.mat('void','#010104',None,1);s.mat('pus','#6ac8ff','#1c6ae0',.2,0,.9,5,.01,10);s.mat('rot','#0c0e20','#04040c',.45,0,0,5,.02,12);s.mat('rot2','#1c2450','#0a0c24',.45,0,0,5,.016,14);s.mat('fea5','#e4e0f0','#9a94b8',.7,0,0,8,.012,20)
def brot(s,p,r,sd=0,n=8):# синя гниль: чорні нарости з холодним світлом
    s.grp()
    for i in range(n):a=noise(i,sd)*TAU;q=r*.8*noise(i,sd+1);s.e(p+A(cos(a)*q,r*.3*noise(i,sd+4),sin(a)*q),r*(.32+.2*noise(i,sd+2)),'br' if i%3 else 'br2',.05)
    s.grp();[s.e(p+A((noise(i,sd+6)-.5)*r*1.5,r*.55,(noise(i,sd+7)-.5)*r*1.4),r*.15,'cy',.01) for i in range(3)]
def wing(s,b,g,L,up,n=9,m='fea5',bk=-.35):# крило: кістка й два ряди пір'я
    P=spl([b,b+A(g*L*.35,bk*.5,L*(.25+up)),b+A(g*L*.8,bk,L*(.30+up)),b+A(g*L*1.08,bk,L*(.05+up*.8))],6);s.grp();s.chain(P,.10*L/1.4,.03,m,.03)
    for i in range(n):
        t=(i+1)/n;p=P[min(len(P)-1,int(t*(len(P)-1)))];l=L*(.35+.55*t);d=nr(A(g*(.05+.75*t),-.05,-1+.45*t));s.grp() if i%3==0 else 0;s.c(p,p+d*l,.085*L/1.4,.02,m if i%4 else 'mar2',.012,.30,(0,1,0))
def key(s,o,ax,L,r=.05):
    ax=nr(ax);u=nr(np.cross(ax,A(0,1,0)));e=o+ax*L;s.grp();s.c(o,e,r,r,'go2',.01);s.t(o-ax*r*3.2,A(0,1,0),r*3.2,r*.9,'go',.01);[s.c(e-ax*(k*r*3),e-ax*(k*r*3)+u*r*(4.4-k*.9),r*.85,r*.75,'go',.01) for k in range(3)]
def warden():# Ключник: замість голови замкова шпара
    O=dict(H=1.36,sp=.34,b=1.25,le=.04,hr=A(.52,.34,.98),hl=A(-.56,.30,.98),nh=.12,ax=nr(A(.05,.1,1)));s=S();g5(s);d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    gown(s,d,pel,cu,'nav','nav2',.62,3,.5);s.grp();s.c(pel(0,0,.02),cu(0,0,0),.22,.30,'mar',.05);s.grp();[s.c(cu(g*.10,.24,.05),pel(g*.14,.24,.02),.10,.08,'mar2',.02,.4,(0,1,0)) for g in(-1,1)]
    arms(s,j,'mar',dict(b=1.35,joint='nav',glove='mar2',trim='go'));s.grp()
    for g in(-1,1):s.c(cu(g*.30,0,.12),cu(g*.52,-.02,.16),.21,.15,'mar',.04);s.grp();s.t(cu(g*.44,0,.14),cu.d(g,0,.2),.18,.025,'go',.01);[s.c(cu(g*(.34+.08*k),-.02,.28),cu(g*(.40+.12*k),-.06,.58-.08*k),.045,.008,'go',.01) for k in range(3)]
    H=hd(0,.02,.12);s.grp();s.c(H-A(0,.02,.16),H+A(0,-.02,.20),.21,.23,'go2',.02,.72,(0,1,0));s.t(H+A(0,.16,.05),A(0,1,0),.15,.03,'go',.01);s.grp();s.c(H+A(0,.17,.08),H+A(0,.20,.08),.075,.075,'cy',.01);s.c(H+A(0,.18,.06),H+A(0,.18,-.12),.030,.055,'cy',.01);s.grp();[s.c(H+A(sin(a)*.20,-.02,.18+.05*cos(a)),H+A(sin(a)*.42,-.06,.30+.36*cos(a)),.05,.012,'go',.01) for a in np.linspace(-1.2,1.2,7)]
    s.grp();s.t(H+A(0,-.22,.10),A(0,1,0),.62,.035,'go',.01);[key(s,H+A(cos(a)*.66,-.22,.10+sin(a)*.66),A(cos(a),0,sin(a)),.32,.026) for a in np.linspace(-.3,pi+.3,9)]
    R=j.arm[1][2];key(s,R+A(0,.03,1.05),A(.02,.03,-1),2.0,.075);s.grp();L_=j.arm[-1][2];s.t(L_+A(0,.04,-.16),A(1,.3,0),.17,.02,'go',.01);[key(s,L_+A((k-1.5)*.05,.05,-.36),A((k-1.5)*.35,.1,-1),.34,.024) for k in range(4)]
    s.grp();[s.chain(spl([cu(g*.4,.14,.05),A(g*.42,.42,1.0),pel(g*.20,.34,-.1)],7),.030,.030,'go2',.003) for g in(-1,1)];brot(s,pel(.22,.3,-.45),.26,2);brot(s,cu(-.42,.1,.22),.20,5);brot(s,pel(-.38,.32,-.75),.22,8);return s
def seraf():# Серафа: остання зоря з шістьма крилами й розбитим обличчям
    O=dict(H=1.24,sp=.18,b=.66,le=-.02,hr=A(.58,.32,1.20),hl=A(-.60,.26,1.36),nh=.13,ax=nr(A(.05,.1,1)));s=S();g5(s);d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    gown(s,d,pel,cu,'vel','por',.44,2,.7);lady(s,j,'por',dict(lip='mar2'));arms(s,j,'por',dict(b=.64,joint='go',glove='por',claw=.03,clawm='go'))
    s.grp();s.c(hd(0,.005,.04),hd(0,.03,-.05),.112,.075,'por',.03);[s.cut(hd(g*.040,.108,.03),hd(g*.055,.115,.025),.022,.018,'void',.01) for g in(-1,1)];s.cut(hd(.09,.07,.09),hd(.02,.10,.00),.055,.028,'void',.02);s.grp();s.e(hd(.055,.055,.045),.030,'cy2');s.grp();[s.chain([hd(-.045,.118,.0),hd(-.05,.112,-.05),hd(-.045,.10,-.12)],.007,.004,'cy',.003)]
    [wing(s,cu(g*.08,-.12,.05),g,L,up,11) for g in(-1,1) for L,up in((1.55,.42),(1.35,.02),(1.05,-.52))]
    C=hd(0,-.12,.10);s.grp();s.t(C,A(0,1,.1),.34,.022,'go',.008);[s.c(C+A(cos(a)*.36,0,sin(a)*.36),C+A(cos(a)*(.60 if k%2 else .46),0,sin(a)*(.60 if k%2 else .46)),.024,.004,'go',.006) for k,a in enumerate(np.linspace(0,TAU,17)[:-1])]
    [s.chain([hd(sin(a)*.09,-.05,.06),cu(sin(a)*.20,-.16,.05),cu(sin(a)*.30,-.22,-.45)],.036,.012,'por',.02) for a in np.linspace(-1.5,1.5,11)]
    H=j.arm[1][2];s.grp();s.c(H-A(0,0,1.15),H+A(0,0,.75),.022,.022,'go',.01);s.grp();s.c(H+A(0,0,.72),H+A(0,0,1.25),.075,.004,'cy',.01,.35);[s.c(H+A(0,0,.78),H+A(g*.24,0,.98),.035,.005,'go',.01) for g in(-1,1)];K=j.arm[-1][2];s.grp();s.e(K+A(0,.06,.18),.12,'cy2');[s.c(K+A(0,.06,.18),K+A(cos(a)*.34,.06,.18+sin(a)*.34),.03,.003,'cy',.01) for a in np.linspace(0,TAU,9)[:-1]]
    brot(s,pel(.25,.3,-.5),.22,3);brot(s,cu(.75,-.3,.65),.24,6);brot(s,cu(-1.0,-.35,.30),.22,9);return s
def hollow():# друга подоба: порожні лати розкрилися, усередині нічого, крім чорної діри
    O=dict(H=1.5,sp=.46,b=1.5,le=.10,hr=A(.86,.42,.62),hl=A(-.90,.40,.66),a1=.44,a2=.44,nh=.12);s=S();g5(s);d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd
    for i in range(17):a=(i-8)*.24;b=pel(sin(a)*.24,-.05-.1*cos(a),.1);e=A(sin(a)*(1.1+.5*noise(i)),-.1+.6*noise(i,2)-.3*cos(a),.03);ten(s,[tuple(b),tuple((b+e)/2+A(sin(a)*.25,.0,.15)),tuple(e),tuple(e+A(sin(a)*.4,.2,.02))],.13,'br' if i%2 else 'br2')
    C=(ch(0,.02,.16)+cu(0,.02,-.02))/2
    s.grp();s.c(C-A(0,.12,.02),C+A(0,-.10,.02),.40,.40,'void',.03);s.grp();s.t(C+A(0,.14,0),A(0,1,.05),.36,.028,'cy',.01);s.t(C+A(0,.17,0),A(0,1,.05),.27,.012,'cy2',.004)
    for g in(-1,1):
        for k in range(6):z=-.34+.15*k;w=.50-.03*abs(k-3);s.grp();s.chain(spl([C+A(g*.12,-.26,z+.10),C+A(g*w,-.10,z+.08),C+A(g*(w+.03),.22,z),C+A(g*(.30-.02*k),.46,z-.06)],5),.055,.018,'br2' if k%2 else 'nav',.01)
        s.grp();s.c(cu(g*.38,0,.16),cu(g*.66,-.04,.18),.27,.18,'nav',.05);[s.c(cu(g*(.44+.09*k),-.03,.36),cu(g*(.54+.16*k),-.10,.80-.10*k),.055,.006,'cy' if k%2 else 'mar2',.01) for k in range(4)];s.t(cu(g*.55,0,.16),cu.d(g,0,.2),.23,.025,'mar2',.01)
    arms(s,j,'nav',dict(b=1.7,joint='br2',glove='nav',trim='mar2',claw=.14,clawm='mar2'))
    # дев'ять порожніх гнізд для сердець
    for k in range(9):a=-pi/2+(k-4)*.62;p=C+A(cos(a)*.0+sin(a+pi/2)*.46,.34,-cos(a+pi/2)*.46+.02);s.grp();s.t(p,A(0,1,.1),.062,.020,'go2',.006);s.e(p,.036,'cy' if k in(0,4,7) else 'void',.002)
    H=hd(0,.04,.12);s.grp();s.c(H-A(0,0,.14),H+A(0,-.02,.10),.15,.19,'void',.02);s.grp();s.c(H+A(0,-.12,-.1),H+A(0,-.12,.14),.22,.23,'nav',.03,.7,(0,1,0));s.grp();[s.e(H+A(g*.065,.15,.02),.022,'cy2') for g in(-1,1)]
    s.grp();s.t(H+A(0,-.02,.18),A(0,-.1,1),.20,.03,'mar2',.01);[s.c(H+A(sin(a)*.20,cos(a)*.18-.02,.18),H+A(sin(a)*.27,cos(a)*.22-.04,.44+.12*(abs(a)<.3)),.036,.005,'mar',.01) for a in np.linspace(-2.6,2.6,11)]
    for g in(-1,1):
        P=spl([H+A(g*.16,-.06,.18),H+A(g*.46,-.12,.46),H+A(g*.56,-.14,.90),H+A(g*.40,-.10,1.28)],6);s.grp();s.chain(P,.065,.016,'br',.01);[s.c(P[i],P[i]+A(g*(.24 if i%4 else -.16),.02,.26),.036,.005,'br',.01) for i in range(3,len(P)-1,2)];s.grp();[s.e(P[i]+A(0,.05,0),.018,'cy') for i in range(2,len(P),3)]
    s.grp();s.t(H+A(0,-.30,.22),A(0,1,0),.86,.05,'br',.01);[s.c(H+A(cos(a)*.86,-.30,.22+sin(a)*.86),H+A(cos(a)*(1.14 if k%3==0 else .98),-.30,.22+sin(a)*(1.14 if k%3==0 else .98)),.045,.005,'br2',.01) for k,a in enumerate(np.linspace(0,TAU,31)[:-1])];s.grp();s.t(H+A(0,-.27,.22),A(0,1,0),.78,.012,'cy',.004)
    return s
def knight(m1='mar',m2='nav'):# порожній лицар
    O=dict(H=1.10,sp=.25,b=1.1,le=.05,hr=A(.40,.34,.80),hl=A(-.36,.32,.90),nh=.14,ax=nr(A(.1,.5,.9)));s=S();g5(s);d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;legs(s,j,m1,dict(b=1.1,joint=m2,boot=m1,trim='go'));arms(s,j,m1,dict(b=1.15,joint=m2,glove=m1,trim='go'));s.grp();s.c(pel(0,0,.02),ch(0,0,.1),.15,.16,m2,.04);s.grp();s.c(ch(0,0,.12),cu(0,0,.06),.18,.22,m1,.05);s.t(cu(0,0,.18),cu.d(0,0,1),.12,.025,'go',.01);[s.e(cu(g*.27,0,.13),.13,m1,.03) for g in(-1,1)]
    s.grp();s.c(hd(0,0,-.05),hd(0,-.01,.09),.10,.125,m1,.03);s.cut(hd(0,.13,.0),hd(0,.12,.05),.085,.07,'void',.01);s.grp();[s.e(hd(g*.035,.055,.03),.014,'cy2') for g in(-1,1)];s.grp();s.chain([hd(0,-.02,.20),hd(0,-.14,.30),hd(0,-.30,.22),hd(0,-.38,.02)],.05,.02,'nav2',.03)
    H=j.arm[1][2];b4_=nr(A(.1,.5,.9));s.grp();s.c(H,H+b4_*.95,.05,.006,'cy',.01,.3);s.c(H-b4_*.16,H,.025,.025,'go2');s.c(H-A(.13,0,-.03),H+A(.13,0,.03),.025,.025,'go');K=j.arm[-1][2];s.grp();s.c(K+A(0,.10,.30),K+A(0,.10,-.32),.24,.10,m2,.02,.25,(0,1,0));s.t(K+A(0,.14,.12),A(0,1,0),.14,.02,'go',.01);brot(s,cu(.2,.1,.22),.12,3,6);return s
def hound():# мармуровий пес
    s=S();g5(s);s.grp();s.c(A(0,-.42,.62),A(0,.34,.72),.24,.30,'mar',.08);s.grp();s.c(A(0,.34,.78),A(0,.62,1.02),.22,.17,'mar',.08);h=F(A(0,.72,1.06),rot(-.15));s.grp();s.c(h(0,0,0),h(0,.30,-.08),.17,.10,'mar',.05);s.c(h(0,.10,-.13),h(0,.30,-.18),.08,.05,'mar2',.03);[s.c(h(g*.10,-.06,.12),h(g*.16,-.14,.34),.06,.012,'mar2',.02) for g in(-1,1)];[s.e(h(g*.09,.16,.07),.03,'cy2') for g in(-1,1)];[s.c(h(g*.05,.30,-.10),h(g*.05,.32,-.19),.018,.003,'por') for g in(-1,1)]
    for g in(-1,1):
        for y in(-.42,.36):s.grp();s.c(A(g*.20,y,.62),A(g*.24,y-.06,.34),.13,.085,'mar',.04);s.c(A(g*.24,y-.06,.34),A(g*.24,y+.02,.06),.08,.07,'mar2',.03);s.e(A(g*.24,y+.08,.05),.085,'mar',.03)
        wing(s,A(g*.14,-.05,.88),g,.75,.45,6,'mar2',-.3)
    s.grp();s.chain(spl([A(0,-.6,.72),A(0,-.95,.95),A(.1,-1.0,1.25)],5),.06,.03,'mar2',.02);s.grp();[s.chain([A(.26,-.3+.1*i,.9),A(.31,-.2+.1*i,.7),A(.25,-.25+.1*i,.5)],.014,.01,'cy',.004) for i in range(0,6,2)];brot(s,A(.1,-.2,.95),.18,4);return s
def star():# Зоряник
    s=S();g5(s);C=A(0,0,1.0);s.grp();s.e(C,.24,'cy2',.02)
    for k in range(14):z=1-2*(k+.5)/14;a=k*2.4;q=(1-z*z)**.5;n=A(q*cos(a),q*sin(a),z);s.grp();s.c(C+n*.2,C+n*(.75 if k%2 else .52),.085,.004,'mar' if k%3 else 'go',.01,.5,nr(np.cross(n,A(.3,.2,1))))
    s.grp();s.t(C,A(.3,.2,1),.52,.018,'go2',.006);s.t(C,A(-.5,.3,1),.62,.012,'go',.006);return s
def mourn():# Плакальниця: лише покривало й сльози
    O=dict(H=1.18,sp=.16,b=.6,le=.12,hr=A(.16,.38,1.12),hl=A(-.16,.38,1.12),nh=.13);s=S();g5(s);d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;gown(s,d,pel,cu,'nav','nav2',.42,4,.6);arms(s,j,'nav',dict(b=.6,joint='por',glove='por',claw=.05,clawm='mar2'));s.grp();s.c(ch(0,0,0),cu(0,0,.1),.12,.15,'nav',.05)
    def tp(q):a=q*pi;return hd(-sin(a)*.11,-cos(a)*.10-.0,.13)
    def bt(q):a=q*pi;return A(-sin(a)*.40,-cos(a)*.42+.08,.55+.25*abs(sin(a*2)))
    cloth(s,'vel',tp,bt,25,6,.036,.040,.03,.04,1,.18,.05,2);s.grp();s.e(hd(0,0,.05),.125,'vel',.04);s.grp();[s.chain([hd(g*.045,.125,.02),hd(g*.055,.15,-.10),hd(g*.05,.17,-.30)],.013,.006,'cy',.004) for g in(-1,1)];s.grp();s.t(hd(0,0,.12),hd.d(0,-.1,1),.12,.012,'go',.005);return s
def mirr():# Дзеркальник: щит-дзеркало замість тулуба
    s=knight('nav2','br');C=A(0,.42,.88);s.grp();s.t(C,A(0,1,.05),.42,.05,'go',.01);s.grp();s.c(C-A(0,.02,0),C+A(0,.01,0),.40,.40,'cy2',.0,.10,(0,1,.05));s.grp();[s.c(C+A(cos(a)*.44,0,sin(a)*.44),C+A(cos(a)*.60,0,sin(a)*.60),.04,.006,'go',.01) for a in np.linspace(0,TAU,13)[:-1]];s.grp();[s.chain([C+A(-.25+.1*k,.05,.3-.05*k),C+A(-.05+.08*k,.06,.02),C+A(.1+.06*k,.05,-.28)],.008,.005,'nav',.003) for k in range(2)];return s
def bellk():# Дзвонокрил: дзвін із крильми
    s=S();g5(s);C=A(0,0,1.05);s.grp();P=[(.0,.44,.30),(.14,.36,.27),(.34,.26,.22),(.52,.12,.10)];[s.c(C+A(0,0,a[0]-.25),C+A(0,0,b[0]-.25),a[1],b[1],'go2',.03) for a,b in zip(P,P[1:])];s.grp();s.t(C+A(0,0,-.26),A(0,0,1),.43,.05,'go',.01);s.t(C+A(0,0,.02),A(0,0,1),.33,.02,'go',.01);s.grp();s.c(C-A(0,0,.2),C-A(0,0,.52),.05,.10,'cy',.03);s.grp();[s.e(C+A(g*.13,.31,-.04),.045,'cy2') for g in(-1,1)];[wing(s,C+A(g*.18,-.05,.1),g,.95,.32,8) for g in(-1,1)];brot(s,C+A(.18,.24,-.16),.14,3);return s
def colm(br=0):
    s=S();g5(s);h=2.8-br*1.3;s.grp();[s.c(A(cos(a)*.18,sin(a)*.18,.2),A(cos(a)*.15,sin(a)*.15,h),.085,.075,'mar',.012) for a in np.linspace(0,TAU,13)[:-1]];s.grp();s.c(A(0,0,0),A(0,0,.2),.34,.28,'mar2',.02);s.t(A(0,0,.24),A(0,0,1),.25,.04,'go2',.01)
    if not br:s.grp();s.c(A(0,0,h),A(0,0,h+.25),.24,.36,'mar',.02);s.t(A(0,0,h+.06),A(0,0,1),.27,.03,'go',.01);[s.t(A(g*.30,.1,h+.16),A(0,1,0),.09,.035,'mar2',.01) for g in(-1,1)]
    else:brot(s,A(0,.12,h),.24,3)
    brot(s,A(.12,.25,.25),.2,5);return s
def angel(br=0):# статуя з обламаними крильми
    s=S();g5(s);s.grp();s.c(A(0,0,0),A(0,0,.5),.42,.36,'mar2',.03);O=dict(H=1.05,sp=.17,b=.7,le=.05,hr=A(.10,.34,1.35),hl=A(-.10,.34,1.35),nh=.13);d=pose('idle',.1,O);d['z']+=.45;d['hr'][2]+=.35;d['hl'][2]+=.35;j=J(d,O);s.grp();[s.chain([j.pel(sin(a)*.1,cos(a)*.09,.05),A(sin(a)*.24,cos(a)*.22,.9),A(sin(a)*.32,cos(a)*.30,.5)],.06,.075,'mar',.03) for a in np.linspace(0,TAU,17)[:-1]];s.grp();s.c(j.pel(0,0,0),j.cu(0,0,.08),.13,.16,'mar',.05);arms(s,j,'mar',dict(b=.8,joint='mar',glove='mar'));s.grp();s.c(j.hd(0,0,.05),j.hd(0,.03,-.05),.11,.08,'mar',.03);[wing(s,j.cu(g*.08,-.12,.05),g,.95 if g>0 else .45,.3,8,'mar') for g in(-1,1)];brot(s,j.pel(.1,.24,-.3),.2,6);return s
def lamp5():s=S();g5(s);s.grp();s.c(A(0,0,0),A(0,0,1.5),.05,.035,'go2',.01);s.c(A(0,0,0),A(0,0,.1),.2,.12,'mar2',.02);s.grp();s.e(A(0,0,1.72),.11,'cy2');[s.chain(spl([A(0,0,1.5),A(cos(a)*.17,sin(a)*.17,1.7),A(0,0,1.95)],4),.018,.012,'go',.006) for a in np.linspace(0,TAU,6)[:-1]];return s
def cross5():# хрест для переможених
    s=S();g5(s);s.grp();s.c(A(0,0,0),A(0,0,3.3),.16,.13,'mar2',.02);s.c(A(-1.15,0,2.35),A(1.15,0,2.35),.13,.13,'mar2',.02);s.grp();[s.t(A(x,0,z),n,.17,.03,'go2',.01) for x,z,n in((0,.6,A(0,0,1)),(0,3.0,A(0,0,1)),(-.95,2.35,A(1,0,0)),(.95,2.35,A(1,0,0)))];return s
def arch(s):0
AC=dict(cross=(cross5,58,1.35),god=(lambda:b4.god('idle',.1),0,0),warden=(warden,96,1.25),seraf=(seraf,96,1.35),hollow=(hollow,84,1.35),knight=(knight,86,1.05),hound=(hound,84,.8),star=(star,84,1.0),mourn=(mourn,86,1.15),mirr=(mirr,86,1.15),bellk=(bellk,82,1.1),colm=(lambda:colm(0),46,.8),colb=(lambda:colm(1),46,.8),angel=(angel,58,1.05),lamp=(lamp5,50,.8));del AC['god']
def job5(n):
    import base64
    f,sc,dr=AC[n];W,H=900,760;r=R3(3);im=finish(r.go(f().text(W,H,W/2,H*.82,sc,dr),W,H));ys,xs=np.nonzero(im[...,3]);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;q=im[y0:y1,x0:x1]
    return n,['data:image/png;base64,'+base64.b64encode(cv2.imencode('.png',cv2.cvtColor(q,cv2.COLOR_RGBA2BGRA))[1]).decode(),int(x0-W/2),int(y0-H*.82)],q
if __name__=='__main__':
    import json,sys,os
    from multiprocessing import Pool
    L=sys.argv[1:] or list(AC);DD=json.load(open('/tmp/sp5.json')) if os.path.exists('/tmp/sp5.json') else {}
    with Pool(2) as p:o=p.map(job5,L,chunksize=1)
    for n,v,_ in o:DD[n]=v
    json.dump(DD,open('/tmp/sp5.json','w'));CC=np.zeros((1500,1900,3),np.uint8)+np.uint8([90,60,60]);x=y=h=0
    for n,_,im in o:
        a,b=im.shape[:2]
        if x+b>1900:x=0;y+=h+4;h=0
        if y+a>1500:break
        q=CC[y:y+a,x:x+b];q[im[...,3]>0]=im[...,2::-1][im[...,3]>0];x+=b+6;h=max(h,a)
    cv2.imwrite('/tmp/pr5.png',CC[:y+h])
