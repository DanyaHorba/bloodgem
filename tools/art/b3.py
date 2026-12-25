from hum import *
# КОРОЛЬ ВЕЛДАН: іржавий обладунок із золотом, багряні кристали крізь груди, хутряна мантія, дворучний меч
O=dict(nh=.165,H=1.10,sp=.285,b=1.3,two=1,hr=A(.20,.40,.80),hl=A(.06,.38,.62),ax=nr(A(-.42,.22,.86)),le=.12,atk='over',a1=.34,a2=.33)
C=dict(pl='#4c4652',pl2='#2a2630',gold='#b4862e',gold2='#6e4a16',cr='#ff2444',cr2='#c80c2c',cape='#6a1220',cape2='#380810',fur='#8e8270',fur2='#4a4238',beard='#b8b2ac',beard2='#7c766e',skin='#7c7470',eye='#ff3020',blade='#9a8a92',edge='#ff5068',gem=1.05)
def build(an,u,C=C,O=O,ex=None):
    s=S();s.mat('pl',C['pl'],C['pl2'],.45,1,0,3,.015,15);s.mat('dk','#1c1a20','#100e12',.8,0,0,4,.006,40);s.mat('gold',C['gold'],C['gold2'],.35,1,0,3,.005,20);s.mat('cr',C['cr'],C['cr2'],.15,0,C['gem'],7,.012,22);s.mat('cape',C['cape'],C['cape2'],.95,0,0,4,.016,16);s.mat('fur',C['fur'],C['fur2'],.95,0,0,6,.030,26);s.mat('beard',C['beard'],C['beard2'],.8,0,0,8,.014,34);s.mat('skin',C['skin'],'#4e4642',.75,0,0,5,.008,26);s.mat('eye',C['eye'],None,.3,0,1.6);s.mat('dark','#080608',None,.9);s.mat('blade',C['blade'],'#5c4c56',.3,1,0,3,.005,18);s.mat('edge',C['edge'],None,.2,0,.95);s.mat('lea','#4a2e1e','#2c1a10',.8,0,0,5,.008,26)
    d=pose(an,u,O)
    if an in('idle','walk'):d['hl']=d['hr']-d['ax']*.20
    if an=='cast':d['hl']=d['hl'];
    j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;ph=d['ph'] if an in('idle','walk') else u*4;gl=d['gl'];dy=d['die']
    legs(s,j,'pl',dict(b=1.32,trim='gold',joint='dk',boot='pl'))
    s.grp();s.c(pel(-.09,0,0),pel(.09,0,0),.150,.150,'dk',.05);s.c(pel(0,0,.05),cu(0,0,.0),.155,.19,'dk',.05)
    s.grp();s.c(cu(-.10,.025,.06),cu(.10,.025,.06),.200,.200,'pl',.05,.92,cu.d(0,1,0));s.c(cu(0,.04,-.05),ch(0,.03,.09),.175,.150,'pl',.05) # кіраса
    for i in range(3):s.t(ch(0,.02,.10-.052*i),ch.d(0,.12,1),.150+.006*i,.019,'pl',.02)
    s.grp()
    for g in(-1,1):s.chain([cu(g*.02,.225,-.13),cu(g*.12,.215,-.04),cu(g*.20,.15,.08),cu(g*.17,.12,.20)],.014,.012,'gold',.006)
    s.chain([cu(0,.225,-.14),pel(0,.175,.08)],.016,.014,'gold',.006)
    # кристали, що прорвали груди й плече
    s.grp()
    for (x,z,dx,dz,L,r) in((0,.05,0,.1,.26,.050),(.05,.09,.5,.5,.24,.036),(-.06,.02,-.6,.1,.22,.034),(.03,-.03,.3,-.6,.17,.030),(-.03,.12,-.35,.8,.22,.030),(.09,.02,.9,.0,.17,.024),(-.09,.10,-.9,.5,.15,.022)):crystal(s,cu(x,.17,z),cu.d(dx,.75,dz),L*(1+.12*(gl-1)),r,'cr')
    s.grp()
    for i in range(8):a=i*.785;p=cu(cos(a)*.07,.21,.05+sin(a)*.07);s.chain([p,p+cu.d(cos(a)*.06,-.005,sin(a)*.05),p+cu.d(cos(a+.4)*.13,-.03,sin(a+.4)*.10)],.008,.003,'cr',.002)
    # спідниця з пластин і паски
    for i in range(9):
        a=-1.9+i*.475;b=pel(sin(a)*.165,cos(a)*.150,.03);L=.30-.05*abs(sin(a));e=b+A(sin(a)*.10,cos(a)*.09-d['sw']*.4,-L);n=A(sin(a),cos(a),.3);s.grp();s.c(b,e,.062,.050,'pl' if i%2==0 else 'cape',.01,.30,n);s.c(e+A(0,0,.012),e,.046,.040,'gold',.008,.42,n)
    s.grp();s.t(pel(0,0,.055),pel.d(0,.06,1),.178,.030,'lea',.01);s.grp();s.e(pel(0,.200,.05),.058,'gold',.01,.5,pel.d(0,1,0));s.e(pel(0,.225,.05),.028,'cr')
    # наплічники трьома шарами з шипами
    for g in(1,-1):
        b=cu.sub((g*.285,-.01,.155),0,g*.42,0)
        for i in range(3):s.grp();q=.160-.014*i;c=b(g*(.018+.040*i),0,.03-.062*i);s.c(c+b.d(0,-.045,0),c+b.d(0,.045,0),q,q,'pl',.02,.62,b.d(g*.25,0,1));s.t(c-b.d(-g*.012,0,.016),b.d(g*.25,0,1),q*.98,.013,'gold',.006)
        s.grp()
        if g>0:
            for (x,y,L,r) in((.03,-.03,.30,.046),(.09,.05,.24,.036),(-.03,.05,.22,.032),(.12,-.06,.19,.030),(.0,-.10,.20,.028)):crystal(s,b(x,y,.10),b.d(x*3+.15,y*3-.1,1),L,r,'cr')
        else:
            for i in range(3):s.chain([b(-(.0+.055*i),0,.11),b(-(.04+.075*i),-.03,.21-.02*i),b(-(.05+.10*i),-.02,.32-.04*i)],.034,.003,'gold',.01)
    arms(s,j,'pl',dict(b=1.28,trim='gold',joint='dk',glove='pl',lax=d['ax'] if an!='cast' and not dy else None,claw=.05,clawm='pl'))
    # мантія з хутром
    w=.34
    def ct(q):return cu(q*w,-.10-.05*(1-q*q),.17)
    def cb(q):
        b=A(d['x']+q*.50,d['y']-.40-d['sw']*1.9-.10*(1-abs(q)),.04)
        return b if not dy else lerp(b,A(q*.55,-.75,.05),min(1,dy*1.2))
    cloth(s,'cape',ct,cb,17,6,.058,.046,.045,.05,ph,.17,.04,3)
    s.grp()
    for i in range(17):
        a=-2.55+i*.32;r=.27;p=cu(sin(a)*r*1.05,-cos(a)*r*.62+.0,.205-.03*cos(a)+(.02 if i%2 else 0));p=cu(sin(a)*.29,-.02-cos(a)*.17,.185);s.e(p,.066+.012*noise(i),'fur',.05)
    # меч
    H=j.arm[1][2]+nr(j.arm[1][2]-j.arm[1][1])*.05;ax=d['ax'];up=nr(A(0,1,0)-ax*ax[1]) if abs(ax[1])<.93 else nr(A(0,0,1)-ax*ax[2]);n=nr(np.cross(ax,up))
    s.grp();s.c(H-ax*.30,H+ax*.10,.021,.021,'lea',.004);s.grp();s.e(H-ax*.33,.040,'gold');s.e(H-ax*.33,.047,'cr',0,.4,n)
    s.chain([H+ax*.12-up*.19-ax*.03,H+ax*.11-up*.09,H+ax*.12,H+ax*.11+up*.09,H+ax*.12+up*.19-ax*.03],.024,.024,'gold',.01);s.e(H+ax*.12,.045,'gold',.01)
    s.grp();blade(s,H,ax,up,1.32,.074,'blade','edge',start=.14);
    for i in range(6):
        for q in(-1,1):t=.34+i*.14+(.05 if q>0 else 0);s.c(H+ax*t+up*q*.055,H+ax*(t+.05)+up*q*.115,.018,.002,'blade',.01,.3,n)
    # голова: шолом-корона, борода, очі
    s.grp();s.c(nk(0,0,-.02),hd(0,0,-.03),.075,.070,'dk',.02)
    if C.get('face',1):
        s.grp();s.c(hd(0,-.02,.04),hd(0,.02,.03),.105,.098,'skin',.03);s.c(hd(0,.06,-.03),hd(0,.065,-.05),.062,.05,'skin',.03);s.c(hd(0,.10,.045),hd(0,.128,-.005),.014,.021,'skin',.012)
        for g in(-1,1):s.c(hd(g*.02,.105,.052),hd(g*.07,.075,.062),.018,.014,'skin',.012);s.cut(hd(g*.042,.105,.024),hd(g*.046,.12,.022),.024,.021,'dark',.01)
    else:s.grp();s.c(hd(0,-.02,.04),hd(0,.03,.0),.108,.09,'dark',.03)
    s.grp();e_=1.3 if not C.get('face',1) else 1
    for g in(-1,1):s.e(hd(g*.042,.100,.024),.0145*e_,'eye')
    s.grp()
    if C.get('face',1):
        for i in range(11):
            a=(i-5)*.27;b=hd(sin(a)*.082,cos(a)*.082,-.035-.02*cos(a));L=.34-.055*abs(i-5);e=b+cu.d(sin(a)*.05,.075,-L*.55);s.chain([b,e,e+cu.d(-sin(a)*.05,-.0,-L*.45)],.034,.007,'beard',.022)
        for g in(-1,1):s.chain([hd(g*.012,.118,-.022),hd(g*.055,.112,-.045),hd(g*.085,.09,-.11)],.018,.006,'beard',.01)
    for i in range(11):a=pi/2+.55+i*(TAU-1.1-pi*.55)/10+pi*.27;b=hd(cos(a)*.095,sin(a)*.10-.01,.05);s.chain([b,b+hd.d(cos(a)*.03,sin(a)*.03,-.13),b+hd.d(cos(a)*.045,sin(a)*.05-.02,-.27-.04*noise(i))],.036,.012,'beard',.025)
    s.grp();s.t(hd(0,-.006,.085),hd.d(0,-.12,1),.112,.026,'gold',.012)
    for i in range(12):
        a=i/12*TAU+pi/2;b=hd(cos(a)*.116,sin(a)*.116-.006,.095);L=.185 if i%3==0 else .105;t=b+hd.d(cos(a)*.035,sin(a)*.035-.02,L)
        if not(i in C.get('br',(7,))):s.c(b,t,.030,.004,'gold',.016,.6,(cos(a),sin(a),0))
        if i%3==0:s.e(b+hd.d(cos(a)*.022,sin(a)*.022,.0),.018,'cr')
    if ex:ex(s,d,j,ph)
    return s
