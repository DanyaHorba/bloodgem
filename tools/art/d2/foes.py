# Перемальовані вороги (d2/foe.py). Правило Дані: дух Diablo 2, жодних гумових тіл, кульок і чистих яскравих кольорів.
from c3 import *
from c2 import *
from hum import *
import c2,c3,c4,c5,c5b,m3,m4,m5
from m3 import sm,D,bend,rollx,atk3,ov,red
Z=A(0,0,1)
def fm(s):
    gm(s);M=s.mat
    M('flesh','#6e6a4e','#34361f',.6,0,0,5,.014,16);M('meat','#5c2a22','#26100e',.45,0,0,5,.014,18);M('cloth','#4a3c2c','#211a14',.95,0,0,4,.014,18);M('nail','#8a7c5c','#4a4030',.5,0,0,2,.004,20);M('mossd','#55632c','#2a3418',.95,0,0,6,.030,16)
    M('teeth','#c8bc98','#8a7c5c',.5,0,0,2,.004,20);M('blk','#0a0807',None,.9);M('eyel','#e8c060',None,.3,0,.8)
def limb(s,a,b,r0,r1,r2,m,k=.03,t=.42):c=lerp(a,b,t);s.c(a,c,r0,r1,m,k);s.c(c,b,r1,r2,m,k)
def fleg(s,j,m,b=1,foot=None,claw='nail'):# жива нога: стегно, литка, стопа з пальцями
    for g in(1,-1):
        h,k,a,to=j.leg[g];s.grp();limb(s,h,k,.085*b,.098*b,.060*b,m);s.c(k+A(0,.02,0),k+A(0,.03,-.03),.056*b,.05*b,m,.02);bk=nr(np.cross(k-a,A(1,0,0)));q=lerp(k,a,.32)+A(0,-.02*b,0);s.c(k,q,.055*b,.066*b,m,.03);s.c(q,a,.066*b,.036*b,m,.03)
        s.c(a,to+A(0,-.02,.0),.042*b,.040*b,foot or m,.02)
        for i in(-1,0,1):s.c(to+A(i*.030*b,-.02,.0),to+A(i*.045*b,.055*b,-.012),.022*b,.012*b,foot or m,.012);s.c(to+A(i*.045*b,.055*b,-.010),to+A(i*.050*b,.095*b,-.022),.010*b,.002,claw,.003)
def farm(s,j,m,b=1,claw=.05,cm='nail',hand=None):# жива рука з кистю
    for g in(1,-1):
        S0,E,H=j.arm[g];s.grp();s.e(S0,.092*b,m,.04);limb(s,S0,E,.072*b,.080*b,.050*b,m);limb(s,E,H,.054*b,.066*b,.034*b,m,.03,.3);ax=nr(H-E);sd=nr(np.cross(ax,Z));up=np.cross(sd,ax);hm=hand or m;s.c(H,H+ax*.055*b,.040*b,.046*b,hm,.02)
        for i in range(4):c=H+ax*.06*b+sd*(i-1.5)*.027*b*g;f1=c+ax*.055*b+sd*(i-1.5)*.016+up*.012;f2=f1+ax*.040*b-up*.035;s.chain([c,f1,f2],.019*b,.012*b,hm,.007);s.c(f2,f2+ax*claw*.7-up*claw*.7,.011*b,.0015,cm,.003)
        t=H+up*.02+ax*.02-sd*.045*b*g;s.chain([t,t+ax*.04*b-sd*.03*b*g,t+ax*.075*b-sd*.025*b*g-up*.02],.019*b,.011*b,hm,.01)
def ribs(s,cu,m,n=5,w=.135,bk=-.09,fr=.12,g_=(1,)):
    for g in g_:
        s.grp();[s.chain(spl([cu(g*.02,bk,.07-i*.052),cu(g*w,-.01,.05-i*.055),cu(g*(.035+.008*i),fr,.02-i*.055)],3),.013,.009,m,.008) for i in range(n)]
def rags(s,d,pel,m,L=.42,n=17,R=.17,seed=2,z=.05,rag=.55):
    def tp(q):a=q*pi;return pel(-sin(a)*.125,-cos(a)*.105,z)
    def bt(q):a=q*pi;b=pel(-sin(a)*R,-cos(a)*R*.9,z-L);return A(b[0],b[1]-d['sw'],max(.05,b[2]))
    cloth(s,m,tp,bt,n,4,.034,.022,.02,.03,1,rag,.05,seed)
def weed(s,p,L,m,sd=0,out=A(0,0,0)):P=[p,p+out*.5+A(.02*sin(sd),0,-L*.4),p+out*.7+A(-.02*sin(sd*2),.02,-L*.75),p+out*.6+A(.015,.0,-L)];s.chain(P,.017,.004,m,.008)
# ---------- перший акт ----------
def mohlak(an,u):# Мохлак: напіврозкладений мрець, порослий мохом
    O=dict(H=1.0,sp=.205,b=.95,le=.40,hr=A(.32,.46,.86),hl=A(-.30,.40,.62),nh=.10);s=S();fm(s);d=pose(an,u,O);d['hy']+=.25;j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd
    fleg(s,j,'flesh',.92);s.grp();s.c(pel(0,0,.0),ch(0,-.01,.05),.120,.088,'flesh',.05);s.c(ch(0,-.01,.05),cu(0,-.01,.02),.090,.145,'flesh',.05);s.c(cu(-.13,-.02,.09),cu(.13,-.02,.09),.080,.080,'flesh',.05);s.c(cu(0,.0,.12),hd(0,-.03,-.03),.062,.050,'flesh',.04);s.cut(ch(.05,.12,.10),cu(.06,.15,-.06),.052,.060,'meat',.02)
    ribs(s,cu,'bone',4,.128,-.05,.115);farm(s,j,'flesh',.92,.06);skull(s,hd,'flesh','blk','eyel',1.10,.50)
    s.grp();[s.chain([hd(sin(a)*.085,-.02-cos(a)*.055,.085),hd(sin(a)*.125,-.08-cos(a)*.05,.0),hd(sin(a)*.12,-.09,-.12-.10*noise(i))],.024,.004,'mossd',.012) for i,a in enumerate(np.linspace(-1.5,1.5,9))]
    s.grp()
    for i in range(20):a=noise(i,2)*pi-pi/2;z=noise(i,3);p=cu(sin(a)*.17,-.085-.05*cos(a),.16-.34*z);s.c(p,p+A(.03*(noise(i,6)-.5),-.01,-.05),.045+.03*noise(i,4),.018,'mossd',.03)
    [weed(s,cu(x,-.05-.05*(i%2),.12),.22+.16*noise(i,8),'mossd',i,A(x*.25,-.05,0)) for i,x in enumerate((-.24,-.17,-.09,.10,.18,.25))]
    s.grp();[s.chain([cu(x,-.12,.10),cu(x*1.5,-.24,.24),cu(x*1.3+.05,-.27,.36)],.020,.004,'root2',.006) for x in(-.12,.09)]
    rags(s,d,pel,'cloth',.40,17,.155,2);E,H=j.arm[-1][1:];s.grp();s.t(lerp(E,H,.55),nr(H-E),.054,.016,'cloth',.01);s.t(lerp(E,H,.68),nr(H-E),.050,.014,'cloth',.01);return s
def tvan(an,u):# Твань: роздутий утопленик у водоростях
    O=dict(H=1.10,sp=.27,b=1.35,le=.24,hr=A(.48,.36,.70),hl=A(-.48,.34,.62),a1=.33,a2=.32,nh=.07);s=S();fm(s);s.mat('flesh','#5e7670','#26383a',.32,0,0,5,.016,12);s.mat('sac','#8a9080','#4c5a50',.28,0,0,5,.014,12);s.mat('eyew','#d8dcc8',None,.3,0,.55);s.mat('kelp','#3a4426','#171e12',.45,0,0,8,.010,18)
    d=pose(an,u,O);j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd;br=1+.035*sin(u*TAU)+(.16*sin(min(1,u*1.2)*pi) if an=='cast' else 0);fleg(s,j,'flesh',1.35)
    s.grp();s.c(pel(0,-.02,0),pel(0,.0,.08),.18,.20,'flesh',.06);s.c(pel(0,.09,.02),ch(0,.10,.06),.205*br,.225*br,'sac',.06);s.c(ch(0,0,.1),cu(0,-.01,.02),.20,.205,'flesh',.07);s.c(cu(-.18,-.02,.08),cu(.18,-.02,.08),.125,.125,'flesh',.06);s.c(cu(0,0,.12),hd(0,-.02,-.02),.125,.095,'flesh',.05);[s.c(cu(g*.10,.15,-.02),cu(g*.11,.17,-.09),.075,.06,'flesh',.04) for g in(-1,1)]
    s.cut(pel(-.17,.27*br,.10),pel(.15,.29*br,.16),.013,.013,'meat',.02);s.cut(ch(.03,.31*br,.13),pel(.0,.30*br,.0),.012,.010,'meat',.015);s.grp();[s.c(pel(-.13+.055*i,.285*br+.01,.075+.012*i),pel(-.13+.055*i+.01,.285*br+.01,.135+.012*i),.008,.007,'cloth',.003) for i in range(6)]
    farm(s,j,'flesh',1.30,.05);skull(s,hd,'flesh','blk','eyew',1.18,.55)
    s.grp();s.c(hd(-.06,.08,-.07),hd(.06,.08,-.07),.05,.05,'flesh',.03);[s.c(hd(x,.12,-.07),hd(x*1.2,.15,-.20-.05*noise(i)),.010,.003,'kelp',.004) for i,x in enumerate((-.04,-.01,.03))]
    s.grp()
    for i in range(17):a=(i-8)*.36;b=cu(sin(a)*.25,-.03-cos(a)*.16,.17);weed(s,b,.30+.34*noise(i,3),'kelp',i,A(sin(a)*.12,-cos(a)*.10,0))
    [weed(s,hd(sin(a)*.10,-.02-cos(a)*.08,.09),.24+.12*noise(i,5),'kelp',i,A(sin(a)*.09,-cos(a)*.08,0)) for i,a in enumerate(np.linspace(-1.9,1.9,11))]
    for g in(1,-1):E,H=j.arm[g][1:];s.grp();[weed(s,lerp(E,H,.1+.22*i),.14+.10*noise(i,g+3),'kelp',i) for i in range(4)]
    s.grp()# мушлі, що приросли до плеча й боку
    for i in range(11):a=i*2.4;r=.03+.10*(i/11)**.5;p=cu(.22+cos(a)*r,.05+.03*sin(a),.16+sin(a)*r*.7);n=nr(A(.4+cos(a)*.3,.5,.7));s.c(p-n*.02,p+n*.030,.034-.010*noise(i),.014,'bone',.004);s.cut(p+n*.022,p+n*.05,.008,.010,'blk',.002)
    rags(s,d,pel,'cloth',.30,17,.225,5,.0);return s
def serce(an,u):# Серце гнилі: б'ється на корінні
    s=S();fm(s);s.mat('hrt','#6e221e','#260c0c',.30,0,0,5,.016,10);s.mat('root','#4a3a28','#1e1610',.9,0,0,1,.034,9);s.mat('root2','#54422c','#2a2016',.9,0,0,1,.030,11);s.mat('fat','#5e4a2c','#2c2014',.45,0,0,5,.012,12);s.mat('vein','#3a1426','#170810',.35,0,0,5,.006,16);s.mat('gl','#c8c040','#6a7a1c',.3,0,.7,5,.01,12)
    b=1+.07*max(0,sin(u*TAU))**2+.03*sin(u*TAU*2) if an!='die' else 1;q=lambda x,y,z:A(x*b,y*b,.62+(z-.62)*b)
    s.grp();s.c(q(.10,.02,.42),q(.02,.0,.78),.20,.37,'hrt',.10);s.c(q(-.17,.05,.90),q(-.20,.0,1.02),.24,.19,'hrt',.08);s.c(q(.17,-.02,.92),q(.21,-.02,1.04),.23,.17,'hrt',.08);s.cut(q(-.05,.42,1.05),q(.16,.38,.55),.030,.018,'vein',.04)
    for P,r in(([(.02,-.02,1.05),(.02,-.04,1.32),(-.14,-.02,1.50),(-.32,.04,1.48)],.105),([(.16,.02,1.08),(.24,.05,1.32),(.36,.08,1.44)],.080),([(-.18,-.06,1.10),(-.27,-.12,1.26)],.072)):
        P=spl([q(*p) for p in P],4);e=P[-1];dr=nr(P[-1]-P[-2]);s.grp();s.chain(P,r,r*.82,'hrt',.03);s.t(e,dr,r*.72,r*.24,'fat',.01);s.cut(e-dr*.03,e+dr*.10,r*.58,r*.62,'blk',.01)
    s.grp();[s.e(q(sin(a)*.24,cos(a)*.235,1.05+.07*sin(a*3)),.060+.035*noise(i),'fat',.09) for i,a in enumerate(np.linspace(-2.6,2.6,22)) if noise(i,7)>.42]
    for i,P in enumerate(([(.02,.36,1.0),(.08,.40,.78),(.12,.33,.52),(.10,.20,.34)],[(.08,.39,.80),(.24,.30,.74),(.31,.16,.62)],[(.10,.36,.62),(-.06,.33,.52),(-.12,.22,.42)],[(-.16,.30,.98),(-.27,.22,.80),(-.24,.18,.60),(-.10,.18,.40)],[(.30,.14,1.0),(.36,.05,.80),(.30,.05,.58)])):s.grp();s.chain(spl([q(*p) for p in P],4),.024,.008,'vein',.012)
    s.grp();[s.e(q(x,y,z),r,'gl',.02) for x,y,z,r in((-.22,.27,.70,.040),(-.17,.31,.64,.028),(-.25,.24,.64,.022),(.27,.20,.86,.030))]
    for i in range(10):a=i/10*TAU+.2;L=.75+.35*noise(i,3);P=spl([A(cos(a)*.10,sin(a)*.10,.62),A(cos(a+.2)*.30,sin(a+.2)*.28,.34),A(cos(a+.4)*.52,sin(a+.4)*.50,.10),A(cos(a+.5)*L,sin(a+.5)*L,-.01)],4);s.grp();s.chain(P,.085,.012,'root',.02);k=P[len(P)//2+1];s.chain([k,k+A(cos(a+1.2)*.16,sin(a+1.2)*.16,-.05),k+A(cos(a+1.1)*.30,sin(a+1.1)*.28,-.12)],.034,.005,'root2',.012)
    if an in('atk','cast'):w=sin(min(1,u*1.2)*pi)*.10;D(s,lambda p:A(p[0]*(1+w),p[1]*(1+w),p[2]*(1+w)))
    if an=='die':k=sm(u);D(s,lambda p:A(p[0]*(1+.30*k),p[1]*(1+.30*k),p[2]*(1-.70*k)))
    return s
def batw(s,sh,g,fl,m,bm,R=1.0,bk=0):# шкіряне крило: пальці й провисла перетинка
    el=sh+A(g*.34,-.14,.34+fl*.35)*R;wr=el+A(g*.26,.06,.20+fl*.45)*R;tp=[wr+A(g*.62,-.02,-.10+fl*.55)*R,wr+A(g*.48,-.16,-.52+fl*.30)*R,wr+A(g*.16,-.26,-.74+fl*.10)*R];rt=sh+A(g*.02,-.12,-.42)*R
    s.grp();s.c(sh,el,.058*R,.040*R,bm,.02);s.c(el,wr,.042*R,.030*R,bm,.02);s.chain([wr,wr+A(g*.02,.06,.10)*R,wr+A(g*.03,.12,.12)*R],.022*R,.003,'horn',.006);[s.chain([wr,lerp(wr,t,.5)+A(0,-.03,.04)*R,t],.022*R,.006,bm,.008) for t in tp];s.grp()
    F_=[(wr,tp[0]),(wr,tp[1]),(wr,tp[2]),(el,rt)]
    for i in range(3):
        (a0,a1),(b0,b1)=F_[i],F_[i+1];N=8
        for k in range(N+1):
            t=k/N;q=lerp(a0,b0,t);e=lerp(a1,b1,t);e=lerp(e,q,.24*sin(t*pi));mid=lerp(q,e,.5)+A(0,-.05*sin(t*pi),0)*R;w=np.linalg.norm(a1-b1)/N*.72;s.c(q,mid,.014*R,w*.55+.008,m,.02,.22,A(.15*g,1,.25));s.c(mid,e,w*.55+.008,w*.75,m,.02,.16,A(.15*g,1,.25))
def garg(an,u):# Гаргуйля: ожилий камінь
    fl=.55*sin(u*TAU) if an in('idle','walk') else (key(u,0,.2,.42,.9,.62,-.7,1,.1) if an=='atk' else .8*sin(u*pi) if an=='cast' else .2-.9*u)
    O=dict(H=1.02,sp=.215,b=1.0,le=.46,hr=A(.36,.42,.74),hl=A(-.34,.40,.66),nh=.09);s=S();fm(s);s.mat('st','#686068','#2c2830',.7,0,0,2,.014,14);s.mat('st2','#4a424a','#1e1a20',.7,0,0,2,.012,14);s.mat('mem','#4a3434','#1e1416',.6,0,0,5,.008,14);s.mat('horn','#8a7c64','#3c3226',.45,0,0,2,.006,16);s.mat('eyel','#ff7a24',None,.3,0,.9)
    d=pose(an,u,O);
    if an!='die':d['z']-=.06
    j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd
    for g in(1,-1):# лапа з п'ятою вгорі
        h,k,a,to=j.leg[g];hk=a+A(0,-.13,.13);s.grp();limb(s,h,k,.095,.108,.058,'st');limb(s,k,hk,.056,.064,.034,'st',.03,.3);s.c(hk,to+A(0,-.06,.02),.034,.036,'st2',.02);s.c(hk,hk+A(0,-.07,.05),.020,.002,'horn',.01)
        for i in(-1,0,1):e=to+A(i*.055,.045,-.005);s.c(to+A(i*.02,-.06,.015),e,.030,.020,'st2',.012);s.c(e,e+A(i*.012,.07,-.025),.016,.002,'horn',.004)
    s.grp();s.c(pel(0,0,0),ch(0,0,.06),.115,.095,'st',.05);s.c(ch(0,0,.06),cu(0,.01,.0),.10,.165,'st',.05);s.c(cu(-.13,-.01,.08),cu(.13,-.01,.08),.100,.100,'st',.05);[s.c(cu(g*.065,.12,.04),cu(g*.075,.115,-.03),.070,.055,'st',.03) for g in(-1,1)];s.c(cu(0,.02,.12),hd(0,-.03,.0),.085,.070,'st',.04)
    s.grp();[s.c(lerp(pel(0,-.11,.0),cu(0,-.14,.14),i/6),lerp(pel(0,-.11,.0),cu(0,-.14,.14),i/6)+cu.d(0,-.09,.05),.026,.003,'horn',.012) for i in range(7)];farm(s,j,'st',1.0,.09,'horn','st2')
    s.grp();s.c(hd(0,-.03,.04),hd(0,.03,.03),.092,.084,'st',.03);s.c(hd(0,.06,.0),hd(0,.17,-.03),.060,.040,'st',.03);s.c(hd(-.055,.085,.055),hd(.055,.085,.055),.026,.026,'st2',.015);s.cut(hd(0,.09,-.055),hd(0,.24,-.065),.034,.024,'blk',.01);[s.cut(hd(g*.042,.100,.022),hd(g*.05,.125,.018),.020,.018,'blk',.008) for g in(-1,1)];s.grp();s.c(hd(0,.03,-.085),hd(0,.155,-.105),.046,.026,'st2',.02)
    s.grp();[s.c(hd(g*(.018+.012*i),.185-.028*i,-.050),hd(g*(.018+.012*i),.185-.028*i,-.085),.0075,.0015,'teeth') for g in(-1,1) for i in range(3)];s.grp();[s.e(hd(g*.044,.095,.022),.0135,'eyel') for g in(-1,1)]
    for g in(-1,1):s.grp();s.chain(spl([hd(g*.055,-.03,.09),hd(g*.14,-.09,.17),hd(g*.17,-.20,.19),hd(g*.13,-.28,.13)],4),.032,.004,'horn',.006);s.grp();s.c(hd(g*.085,-.02,.02),hd(g*.19,-.08,.07),.032,.004,'st2',.01,.4,(0,1,0));batw(s,cu(g*.11,-.11,.10),g,fl,'mem','st2',.92)
    s.grp();w=.10*sin(u*TAU);s.chain(spl([pel(0,-.09,-.02),pel(w,-.26,-.18),pel(-w,-.46,-.22),pel(w,-.66,-.06)],4),.050,.010,'st2',.02);e=pel(w,-.66,-.06);s.c(e,e+A(0,-.13,.08),.035,.003,'horn',.01,.4);return s
# ---------- другий акт ----------
def cold(s):s.mat('ice','#6f93a8','#26404f',.16,0,.0,7,.012,9);s.mat('iceg','#4aa0c8','#1c5a80',.12,0,.75,7,.01,18);s.mat('snow','#b4bcc0','#76828c',.9,0,0,6,.022,22);s.mat('rock','#4c525a','#20242a',.8,0,0,2,.026,9);s.mat('fur','#8e9296','#4e5258',.95,0,0,8,.016,46);return s
def bx(s,a,b,w,h,m,n,tp=1.,k=.0):s.c(a,b,w,h,m,k,tp,n,0,None,3)# граний брус
def shard(s,a,d,L,r,m,i=0):# гранчастий кристал з навскісним вістрям
    d=nr(d);n=nr(np.cross(d,A(.3+noise(i,1),.5,.8)));w=np.cross(d,n);c=a+d*L*.52;bx(s,a-d*r*.5,c,r,r*.78,m,n,.92);bx(s,c,a+d*L+n*r*.25,r*.92,r*.72,m,n,.06)
def chunk(s,a,b,w,m,i=0):# брила: кілька граних кусків, складених криво
    d=nr(b-a);L=np.linalg.norm(b-a);n=nr(np.cross(d,A(noise(i,1)-.5,noise(i,2)-.5,noise(i,3)+.2)));u=np.cross(d,n);s.grp()
    bx(s,a-d*w*.25,b+d*w*.25,w*.90,w*.80,m,n,.80);s.grp();t=nr(d+n*.35);bx(s,lerp(a,b,.30)+u*w*.42-t*w*.5,lerp(a,b,.62)+u*w*.36+t*w*.4,w*.62,w*.58,m,nr(n+u*.6),.70);s.grp();t=nr(d-u*.40);bx(s,lerp(a,b,.55)-u*w*.40+n*w*.25-t*w*.5,lerp(a,b,.85)-u*w*.36+n*w*.25+t*w*.4,w*.55,w*.52,m,nr(n-u*.8),.72)
def ledovyk(an,u):# Льодовик: брили криги й каменю, скуті морозом
    O=dict(H=1.12,sp=.36,b=1.9,le=.26,hr=A(.60,.32,.44),hl=A(-.62,.38,.56),a1=.40,a2=.42,nh=.04);s=S();mats(s);cold(s);d=pose(an,u,O);d['fr'][0]=.13;d['fl'][0]=-.13;j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd
    s.grp();s.c(pel(0,0,.05),cu(0,.02,.05),.13,.17,'iceg',.05)
    for i,(x,y,z,x2,y2,z2,w,m) in enumerate(((-.14,.0,.0,.14,.02,.02,.15,'rock'),(-.12,.06,.14,-.05,.10,.30,.13,'ice'),(.13,.05,.13,.08,.09,.30,.13,'rock'),(0,-.10,.10,0,-.14,.36,.17,'rock'))):chunk(s,pel(x,y,z),pel(x2,y2,z2),w,m,i)
    for i,(x,y,z,x2,y2,z2,w,m) in enumerate(((-.10,.13,.08,-.20,.10,.20,.165,'ice'),(.12,.13,.05,.20,.09,.19,.160,'ice'),(-.28,-.02,.12,-.44,-.02,.20,.175,'rock'),(.28,-.02,.12,.45,-.02,.18,.180,'ice'),(-.10,-.16,.12,.12,-.18,.18,.20,'rock'),(0,.18,-.10,.02,.16,-.02,.09,'rock'))):chunk(s,cu(x,y,z),cu(x2,y2,z2),w,m,i+7)
    for g in(1,-1):
        h,k,a,to=j.leg[g];chunk(s,lerp(h,k,.10),lerp(h,k,.80),.130,'rock',20+g);chunk(s,lerp(k,a,.05),lerp(k,a,.80),.120,'ice',24+g);chunk(s,a+A(0,-.05,-.01),to+A(0,.02,.01),.115,'rock',28+g)
        S0,E,H=j.arm[g];chunk(s,lerp(S0,E,.25),lerp(S0,E,.90),.115,'rock',31+g);chunk(s,lerp(E,H,.08),lerp(E,H,.62),.125,'ice',35+g);ax=nr(H-E);chunk(s,lerp(E,H,.72),H+ax*.12,.175,'ice',39+g);s.grp()
        for i in range(6):a_=i*1.05;q=nr(np.cross(ax,A(.2,.5,1)));v=np.cross(ax,q);n=q*cos(a_)+v*sin(a_);shard(s,H+n*.08,nr(n+ax*.6),.24+.12*noise(i,g+4),.048,'ice',i)
        s.grp()
        for i in range(7):a_=i*.8;shard(s,cu(g*(.20+.045*i),-.10+.06*sin(a_*2),.24),cu.d(g*(.15+.16*i),-.5+.2*sin(a_),1),(.42-.045*i)*(.7+.5*noise(i,9)),.066,'ice',i)
    chunk(s,hd(-.03,-.01,.04),hd(.03,.04,.08),.115,'rock',50);chunk(s,hd(-.02,.08,-.05),hd(.02,.10,-.045),.080,'ice',52);s.grp();s.c(hd(-.09,.12,.09),hd(.09,.12,.09),.030,.030,'rock',.01);s.grp();[s.c(hd(g*.030,.145,.045),hd(g*.072,.130,.055),.013,.010,'eye') for g in(-1,1)];s.grp();[shard(s,hd(-.05+.05*i,-.03,.12),hd.d(-.3+.3*i,-.5,1),.16,.036,'ice',i) for i in range(3)]
    s.grp();[s.c(cu(x,-.08,.29),cu(x+.05,-.10,.29),.060,.045,'snow',.05,.45,Z) for x in(-.34,-.2,-.06,.1,.26,.38)];return s
def spike(s,a,d,L,r,m,k=0):# тонша скалка: майже вся вістря
    i=int(abs(a[0]*50+a[1]*31)*7);d=nr(d+A(noise(i,2)-.5,noise(i,3)-.5,0)*.35);L*=.75+.4*noise(i,4);r*=.62+.35*noise(i,5);n=nr(np.cross(d,A(.3+noise(i,1),.5,.8)));w=np.cross(d,n);c=a+d*L*.22;bx(s,a-d*r*.5,c,r*.95,r*.72,m,n,1.05);bx(s,c,a+d*L+(n*(noise(i,6)-.5)+w*(noise(i,7)-.5))*r,r,r*.75,m,n,.05)
c2.crystal=spike
def wolfc(an,u):s=cold(c2.wolf(an,u));s.mat('fur','#6c7178','#32363c',.95,0,0,8,.018,34);return s
def bearc(an,u):return cold(c2.bear(an,u))
# ---------- третій акт ----------
def plyuyka(an,u):# Плюйка: жаба з обвислим волом
    s=c3.spitter('idle',u);red(s);s.mat('skin3','#5c4636','#2a1c18',.40,0,0,5,.020,10);s.mat('sac','#86503a','#46221c',.26,0,.04,5,.012,12);s.mat('vein','#4a1a1a','#240c0e',.4,0,0,5,.004,16);s.mat('eye','#7a5c22','#4a3412',.15,0,.18);s.mat('wart','#7a4a30','#3a1e18',.35,0,0,5,.008,14);s.mat('tip','#d8b060',None,.3,0,.35)
    for p in s.p:
        if p[2]==s.mi['gl']:p[2]=s.mi['sac'] if p[10]>.15 else s.mi['wart']
        elif p[2]==s.mi['moss']:p[2]=s.mi['wart'];p[10]*=.8;p[11]*=.8
    s.grp();[s.chain(spl([A(x*.4,.36,.40),A(x,.46+.02*abs(x),.30),A(x*1.1,.47,.20),A(x*.5,.44,.10)],3),.012,.005,'vein',.008) for x in(-.13,-.05,.05,.13)]
    s.grp();[s.e(A(sin(i*2.4)*.20,-.22+.20*cos(i*1.7),.545+.010*sin(i*3)),.022,'wart',.01) for i in range(6)]
    s.grp();[s.c(A(x,-.40+.09*k,.55+.05*k-.02*k*k),A(x*1.4,-.44+.09*k,.62+.05*k-.02*k*k),.030,.004,'wart',.015) for k in range(4) for x in(-.05,.05)]
    S_=sin(u*TAU);fat_=lambda k:m3.fat(s,('sac',),k)
    if an=='idle':fat_(1+.08*S_)
    if an=='walk':h=max(0,S_);D(s,lambda p:A(p[0],p[1]+.08*S_,p[2]+h*.22*(.5+.5*sm(p[2]/.3))))
    if an in('atk','cast'):q=sin(min(1,u*1.4)*pi);fat_(1+.42*max(0,q)*(u<.62)-.25*(u>=.62));b=atk3(u,-.35,.35,0);D(s,lambda p:bend(p,.05,.5,b))
    if an=='die':k=sm(u);D(s,lambda p:rollx(A(p[0]*(1+.15*k),p[1],p[2]*(1-.35*k)),2.5*k,.25*(1-.2*k)));D(s,lambda p:A(p[0],p[1],max(.02,p[2])))
    return s
def shelf(s,p,d,r,m='cap',e='rim'):# гриб-трутовик: півколо на корі
    d=nr(d*A(1,1,.0)+A(0,0,.10));s.grp();s.c(p,p+d*r*.55,r*.55,r*.80,m,.03,.26,Z);s.c(p-Z*r*.12,p+d*r*.60-Z*r*.12,r*.50,r*.74,e,.02,.14,Z)
def spornyk(an,u):# Спорник: труп, що проріс грибницею
    O=dict(H=1.05,sp=.21,b=1.05,le=.34,hr=A(.40,.40,.62),hl=A(-.38,.36,.76),a1=.34,a2=.34,nh=.09);s=S();fm(s);s.mat('flesh','#7a6e58','#3c3226',.8,0,0,1,.018,14);s.mat('cap','#6e3224','#2c1310',.55,0,0,5,.016,10);s.mat('rim','#a08a64','#5a4830',.8,0,0,8,.008,22);s.mat('myc','#a89c80','#5c523e',.8,0,0,8,.008,22);s.mat('scab','#8e7a5c','#54442e',.8,0,0,5,.006,14)
    d=pose(an,u,O);j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd;fleg(s,j,'flesh',1.05);s.grp();s.c(pel(0,0,0),ch(0,0,.08),.125,.110,'flesh',.05);s.c(ch(0,0,.08),cu(0,-.01,.02),.110,.150,'flesh',.05);s.c(cu(-.13,-.02,.09),cu(.13,-.02,.09),.088,.088,'flesh',.05);s.c(cu(0,0,.10),hd(0,0,.02),.085,.075,'flesh',.04);farm(s,j,'flesh',1.05,.07,'rim')
    ribs(s,cu,'myc',4,.135,-.06,.12,(-1,));s.grp();[s.chain([cu(sin(a)*.10,.10+.02*cos(a),.02),ch(sin(a+.5)*.13,.13,.05),pel(sin(a+.9)*.12,.12,-.02)],.014,.006,'myc',.01) for a in np.linspace(-1.2,1.2,6)]
    skull(s,hd,'flesh','blk','eyel',1.0,.75)# обличчя під шапкою
    c=hd.sub((0,-.05,.135),-.16,.10);n=26;s.grp()# шапка: рвані краї, пластинки знизу
    for i in range(n):a=i/n*TAU;k=1+.30*(noise(i,3)-.5);dz=.10*noise(i,4);s.chain([c(0,0,.17),c(cos(a)*.13,sin(a)*.13,.150),c(cos(a)*.27*k,sin(a)*.27*k,.055),c(cos(a)*.345*k,sin(a)*.345*k,-.055-dz)],.055,.022,'cap',.035)
    s.grp();[s.c(c(cos(a)*.06,sin(a)*.06,.03),c(cos(a)*.31,sin(a)*.31,-.05),.012,.016,'rim',.006,.5) for a in np.linspace(0,TAU,29)[:-1]]
    s.grp()
    for i in range(15):a=i*2.4;q=.05+.25*(i/15)**.6;s.c(c(cos(a)*q,sin(a)*q,.198-1.25*q*q),c(cos(a)*q*1.08,sin(a)*q*1.08,.192-1.25*q*q),.020+.018*noise(i),.014,'scab',.02,.5,c.d(0,0,1))
    s.grp();[s.chain([c(cos(a)*.32,sin(a)*.32,-.07),c(cos(a)*.33,sin(a)*.33,-.16-.10*noise(i,6))],.008,.002,'myc',.004) for i,a in enumerate(np.linspace(.3,TAU,13))]
    for x,y,z,r in((-.22,-.02,.17,.15),(-.25,.02,.05,.11),(.21,-.06,.13,.12),(.05,-.15,.02,.14),(-.08,-.16,-.10,.11)):shelf(s,cu(x*.8,y*.8,z),cu.d(x,y,0),r)
    K=j.leg[1];shelf(s,lerp(K[0],K[1],.55)+A(.06,.02,0),A(1,.3,0),.09);E,H=j.arm[1][1:];shelf(s,lerp(E,H,.2),A(1,-.2,0),.08);s.grp();[s.c(cu(x,y,.17),cu(x*1.15,y*1.3,.25+.06*noise(i)),.014,.012,'myc',.006) for i,(x,y) in enumerate(((.10,-.08),(.15,-.05),(.13,-.12)))];s.grp();[s.c(cu(x*1.15,y*1.3,.25+.06*noise(i)),cu(x*1.17,y*1.32,.28+.06*noise(i)),.040,.012,'cap',.01) for i,(x,y) in enumerate(((.10,-.08),(.15,-.05),(.13,-.12)))]
    rags(s,d,pel,'cloth',.30,15,.16,4);return s
def vuzol(an,u):# Вузол кореня: скручене коріння стискає тліюче серце
    s=S();fm(s);red(s);s.mat('root','#4e3a2e','#1e1412',.95,0,0,1,.050,8);s.mat('root2','#5e4836','#2a1c16',.95,0,0,1,.042,10);s.mat('core','#d85a20','#6a1a08',.3,0,.75,5,.03,9);s.mat('crust','#3a1814','#180a0a',.6,0,0,5,.03,10);P_=u*TAU;b=1+.07*sin(P_)*(an!='die')
    s.grp();s.e(A(0,0,.58),.47*b,'core',.05);s.e(A(.02,0,1.0),.33*b,'core',.10);s.grp();[s.c(A(cos(i*2.4)*.40*b,sin(i*2.4)*.40*b,.34+.055*i),A(cos(i*2.4+.4)*.38*b,sin(i*2.4+.4)*.38*b,.42+.055*i),.09,.07,'crust',.04,.55,A(cos(i*2.4),sin(i*2.4),.1)) for i in range(12)]
    for i in range(10):
        a=i/10*TAU+.35*noise(i,1);L=.95+.40*noise(i,6);w=.04*sin(P_+i);tw=1.0+.7*noise(i,7);T=1.10+.55*noise(i,2);R0=.056+.042*noise(i,8)
        P=spl([A(cos(a-.25)*L,sin(a-.25)*L*.95,-.04),A(cos(a-.05)*L*.74,sin(a-.05)*L*.70,.09+.05*noise(i,9)),A(cos(a+.2)*.52,sin(a+.2)*.49,.30+w),A(cos(a+.2+tw*.4)*.40*b,sin(a+.2+tw*.4)*.38*b,.66),A(cos(a+.2+tw*.8)*.27*b,sin(a+.2+tw*.8)*.26*b,.66+T*.35),A(cos(a+.2+tw)*(.10+.20*noise(i,3)),sin(a+.2+tw)*(.10+.18*noise(i,4)),.60+T*.70+w)],4);n=len(P);s.grp();g=lambda t:R0*(.22+1.0*sin(pi*min(1,.015+t*.84))**.8)*(1+.22*sin(i*3+t*17))
        [s.c(P[k],P[k+1],g(k/n),g((k+1)/n),'root' if i%2 else 'root2',.03) for k in range(n-1)]
        for k,q in((2,1),(4,-1),(n-7,1)):e=P[k];o=nr(A(cos(a+q*.9),sin(a+q*.9),.15 if k<6 else .5));s.chain([e,e+o*.13+A(0,0,-.02),e+o*.26+A(0,0,-.09 if k<6 else .06)],.030,.004,'root2',.02)
    s.grp();[s.c(A(cos(a)*.36,sin(a)*.34,z),A(cos(a)*.54,sin(a)*.51,z+.10),.030,.003,'bone',.01) for a,z in((.5,.62),(1.5,.80),(2.4,.56),(3.6,.74),(5.2,.68),(1.1,.40))]
    if an in('atk','cast'):q=sin(min(1,u*1.2)*pi);D(s,lambda p:A(p[0]*(1+.14*q),p[1]*(1+.14*q),p[2]*(1+.18*q)))
    if an=='die':k=sm(u);m3.fat(s,('core',),1-.85*k);D(s,lambda p:A(p[0]*(1+.12*k),p[1]*(1+.12*k),p[2]*(1-.62*k)))
    return s
# ---------- четвертий акт ----------
_g4=c4.g4
def g4(s):# та сама палітра, але гній тьмяний, а не лампочки
    _g4(s);s.mat('pus','#a8482c','#5a1814',.22,0,.16,5,.010,12);s.mat('pus2','#d09a5a','#8a4a2a',.25,0,.25);s.mat('sun','#b83418','#4e0c08',.3,0,.55,5,.03,9);s.mat('sun2','#e08a5a',None,.3,0,.6);s.mat('rot','#3e1a18','#180a0a',.35,0,0,5,.018,11);s.mat('rot2','#5a2822','#280f0e',.40,0,0,5,.018,12);s.mat('chi','#2a2226','#0e0b0e',.30,.55,0,3,.008,12);s.mat('chi2','#4a3428','#1c1210',.38,.35,0,2,.010,12);s.mat('blk0','#080607',None,.9);s.mat('white','#8e8268','#64543e',.2,0,0,5,.004,12);s.mat('iris','#8a2a16','#340e08',.2,0,.22);s.mat('dark','#080607',None,.9)
def gr(s,p,r,sd=0,n=9,up=A(0,.5,.7),drip=1):# виразка: набряк, кратери, кілька нагноєнь і патьоки
    up=nr(up);u1=nr(np.cross(up,A(.3,.1,1)));u2=np.cross(up,u1);s.grp();pt=lambda a,q:p+(u1*cos(a)+u2*sin(a))*q-up*q*q/r*.45
    s.c(p-up*r*.42,p-up*r*.22,r*.66,r*.60,'rot',.05,.62,up)
    for i in range(n):a=i*2.4+sd;q=r*(.25+.70*noise(i,sd));s.c(pt(a,q)-up*r*.10,pt(a,q),r*(.20+.14*noise(i,sd+4)),r*.13,'rot2' if i%3 else 'rot',.045)
    for i in range(3):a=i*2.2+sd*1.7;q=r*.55*noise(i,sd+8);c=pt(a,q);s.cut(c+up*r*.16,c+up*r*.34,r*.13,r*.15,'pus',.012)
    s.grp();[s.e(pt(i*2.6+sd,r*.62),r*(.085+.05*noise(i,sd+9)),'pus2' if i==0 else 'pus',.01) for i in range(3)]
    if drip:
        for i in range(3):b=p+(u1*(i-1)*.5+A(0,.03,0))*r;s.grp();s.chain([b,b+A(.02,.02,-r*.7),b+A(0,.01,-r*(1.1+.8*noise(i,sd)))],r*.085,r*.02,'pus' if i==1 else 'rot',.01)
def ten(s,P,r,m='rot'):# щупальце: тоншає до кінця, жили й присоски
    P=spl([A(*p) for p in P],6);n=len(P);s.grp();[s.c(P[i],P[i+1],r*(1-.86*i/n)*(1+.10*sin(i*2.1)),r*(1-.86*(i+1)/n)*(1+.10*sin(i*2.1+2.1)),m,.02) for i in range(n-1)];s.grp();[s.e(P[i]+A(0,r*.55,r*.35)*(1-.8*i/n),r*.20*(1-.6*i/n),'pus',.02) for i in range(2,n-2,3)]
def ball4(s,C,R,sd=0):# куля: спечені плити, черепи, ребра й кістки, у щілинах жар
    s.grp();s.e(C,R*.90,'sun',.02)
    N=110 if R>.85 else 70
    for i in range(N):
        z=1-2*(i+.5)/N;a=i*2.39996;q=(1-z*z)**.5;n=rotx(A(q*cos(a),q*sin(a),z),c4.BR[0])
        if noise(i,sd)<.07:continue
        t=nr(np.cross(n,A(noise(i,3)-.5,noise(i,4)-.5,.4)));w=R*(.14+.05*noise(i,sd+1));s.grp();L=R*(.11+.10*noise(i,5));k=nr(n+t*.35*(noise(i,6)-.5));bx(s,C+n*R*.88-t*L,C+n*R*.88+t*L,R*(.075+.05*noise(i,7)),w,'chi' if i%4==0 else 'stone' if i%2 else 'stone2',k,.82)
    for i in range(30):
        z=1-2*(i+.5)/30;a=i*2.39996+1;q=(1-z*z)**.5;n=rotx(A(q*cos(a),q*sin(a),z),c4.BR[0]);t=nr(np.cross(n,A(noise(i,3)-.5,noise(i,4)-.5,.4)));p=C+n*R*.96
        if i%3==0:
            up=nr(t);x=np.cross(n,up);skull(s,F(p-n*.02*R,np.column_stack([x,n,up])),'bo','blk0',None,R*1.35,.35,False)
        elif i%3==1:
            s.grp()
            for o in(0,1) if noise(i)>.4 else(0,):v=nr(t+np.cross(n,t)*(o*1.1-.3));c=p+n*.02*R+np.cross(n,v)*o*.09*R;s.c(c-v*.20*R,c+v*.20*R,.024*R,.021*R,'bo',.012);[s.e(c+v*.20*R*g+np.cross(n,v)*.020*R*h,.030*R,'bo',.012) for g in(-1,1) for h in(-1,1)]
        else:
            v=np.cross(n,t);s.grp();[s.chain([p+t*(.05*k-.08)*R-v*.13*R-n*.03*R,p+t*(.05*k-.08)*R+n*.05*R,p+t*(.05*k-.07)*R+v*.13*R-n*.03*R],.014*R,.010*R,'bo',.006) for k in range(4)]
def leg6(s,b,k,f,r,m='chi',sp='chi2'):# членистонога лапа з шипами
    s.grp();s.c(b,k,r*1.15,r*.72,m,.015);s.grp();t=lerp(k,f,.62);s.c(k,t,r*.78,r*.42,m,.012);s.grp();s.c(t,f,r*.42,r*.06,sp,.008);s.grp();[s.c(lerp(k,t,q),lerp(k,t,q)+nr(A((k-b)[0],0,.35))*r*1.5,r*.24,.002,sp,.006) for q in(.25,.55,.85)]
def beetle(an='idle',u=0):# скарабей-трупожер
    s=S();g4(s);s.grp();s.c(A(0,-.34,.30),A(0,.02,.32),.20,.25,'chi2',.05,.72,Z);s.grp();s.c(A(-.05,.17,.35),A(.05,.17,.35),.21,.21,'chi',.04,.70,Z)
    for g in(-1,1):# надкрила з борознами
        s.grp();s.c(A(g*.105,-.36,.36),A(g*.115,.00,.43),.145,.165,'chi',.03,.62,A(g*.45,-.1,1));[s.cut(A(g*(.055+.062*k),-.50,.42),A(g*(.055+.062*k),.06,.600-.035*k*k),.008,.008,'blk0',.008) for k in range(4)]
        for y,z,o in((.20,.28,.10),(-.02,.30,-.02),(-.24,.28,-.16)):leg6(s,A(g*.19,y,z),A(g*.42,y+o,.47),A(g*.60,y+o*1.6,.0),.050)
        s.grp();s.chain(spl([A(g*.06,.42,.24),A(g*.17,.56,.25),A(g*.15,.70,.21),A(g*.04,.77,.19)],4),.036,.006,'chi2',.01);s.grp();s.e(A(g*.105,.385,.335),.026,'sun2',.004);s.grp();s.chain([A(g*.09,.40,.36),A(g*.20,.50,.46),A(g*.26,.62,.42)],.010,.004,'chi2',.004)
    s.grp();s.c(A(-.05,.33,.30),A(.05,.33,.30),.115,.115,'chi',.03,.75,Z);s.grp();s.chain(spl([A(0,.40,.36),A(0,.50,.50),A(0,.48,.64)],4),.034,.004,'chi2',.01);s.grp();[s.c(A(-.13+.052*i,.33,.48-.012*(i-2.5)**2),A(-.14+.056*i,.38,.53-.012*(i-2.5)**2),.017,.003,'chi2',.006) for i in range(6)];return s
def worm(an='idle',u=0):# піщаний черв: панцирні кільця внапуск
    s=S();g4(s);s.mat('hid','#7a5a40','#38241a',.55,0,0,5,.014,14);s.mat('pl','#4e3026','#1e110e',.42,.15,0,2,.014,11);s.mat('gum','#6e2622','#2c0e0e',.25,0,0,5,.010,14)
    P=spl([A(0,-.35,-.1),A(.10,-.30,.5),A(.06,-.10,1.0),A(-.04,.22,1.25),A(-.06,.50,1.18)],4);n=len(P);s.grp();s.chain(P,.26,.17,'hid',.03)
    for i in range(n-1):
        a,b=P[i],P[i+1];d=nr(b-a);q=nr(np.cross(d,A(1,0,0)));q=q if q[1]<0 or(q[2]>0 and abs(q[1])<.5) else -q;r=.285-.095*i/n+.014*(i%2);s.grp();c=a-q*(-.022);s.c(c-d*.015,lerp(a,b,1.05)+q*.012,r*1.05,r*.90,'pl' if i%3 else 'hid',.02)
        v=np.cross(d,q);s.grp();[s.c(a+(q*cos(w)+v*sin(w))*r*.98+d*.05,a+(q*cos(w)+v*sin(w))*r*1.26-d*.03,.026,.003,'chi2',.01) for w in((-.9,0,.9) if i%2 else(-.45,.45))]
    d=nr(P[-1]-P[-2]);C=P[-1];q1=nr(np.cross(d,Z));q2=np.cross(q1,d);s.grp();s.c(C-d*.04,C+d*.06,.185,.200,'gum',.03);s.cut(C+d*.05,C+d*.30,.10,.17,'blk0',.03)
    for r,L,z,k in((.165,.085,.06,15),(.115,.07,.01,11)):s.grp();[s.c(C+d*z+(q1*cos(a)+q2*sin(a))*r,C+d*(z+L)+(q1*cos(a)+q2*sin(a))*r*.55,.016,.002,'bo',.004) for a in np.linspace(0,TAU,k)[:-1]]
    for a in(.785,2.356,3.927,5.498):o=q1*cos(a)+q2*sin(a);s.grp();s.chain(spl([C+o*.17,C+d*.15+o*.30,C+d*.34+o*.24,C+d*.44+o*.09],4),.050,.005,'chi2',.012)
    return s
def eyef(an='idle',u=0):# Зіркач: вирване око на нервах
    s=S();g4(s);s.mat('ball','#988a6c','#6a5442',.18,0,0,5,.004,10);s.mat('iris','#7a2a14','#2e0c08',.2,0,.22,8,.004,24);s.mat('lid','#6a3a30','#2c1614',.45,0,0,5,.020,12);s.mat('vein','#8a201a','#4a100e',.3,0,0,5,.002,16);C=A(0,.02,1.0);d=nr(A(0,1,.30));x=A(1,0,0);z=np.cross(x,d)
    s.grp();s.e(C,.300,'ball',.01);s.c(C+d*.17,C+d*.215,.150,.130,'iris',.012);s.grp();s.c(C+d*.325+z*.055,C+d*.325-z*.055,.030,.030,'blk0',.004)
    for i in range(11):a=i*.62+.3;o=x*cos(a)+z*sin(a);s.grp();P=[C+nr(d*(.15-.1*noise(i))+o)*.302,C+nr(d*.75+o*(1+.0*i)+np.cross(d,o)*.25*sin(i*3))*.303,C+nr(d*1.35+o*.95+np.cross(d,o)*.35*sin(i*3))*.302];s.chain(P,.0085,.003,'vein',.003)
    # м'ясисті повіки, рвані краї
    for g,e in((1,.92),(-1,1.00)):
        s.grp()
        for a in np.linspace(-1.35,1.35,9):
            f=lambda q:C+nr(d*cos(q)+(z*g*cos(a)+x*sin(a))*sin(q))*.315;s.chain([f(2.2),f(1.55),f(e+.30*abs(a)/1.35)],.105,.034+.02*abs(sin(a*7)),'lid',.05)
        s.grp();[s.c(C+nr(d*cos(e+.36*abs(a)/1.35)+(z*g*cos(a)+x*sin(a))*sin(e+.36*abs(a)/1.35))*.335,C+nr(d*1.2*cos(e)+(z*g*cos(a)+x*sin(a))*sin(e))*.47,.015,.002,'bo',.006) for a in np.linspace(-1.1,1.1,7)]
    s.grp();[s.c(C-d*.20+x*q*.12+z*w*.12,C-d*.34+x*q*.10+z*w*.08,.13,.07,'lid',.05) for q,w in((-1,.6),(1,.5),(0,-.8),(0,1))]
    for k in range(9):a=(k-4)*.30;b=C+A(sin(a)*.20,-.14,-.22);w=.07*sin(k*2+u*0);L=.55+.30*noise(k,2);s.grp();s.chain(spl([b,b+A(sin(a)*.14+w,-.02,-L*.35),b+A(sin(a)*.10-w,.02,-L*.70),b+A(sin(a)*.24+w,.04,-L)],4),.034,.004,'lid' if k%2 else 'vein',.01)
    return s
def orb4(an,u):# Мертве сонце
    s=S();g4(s);c4.BR[0]=0;ball4(s,A(0,0,.95),.74,3)
    for i in range(7):a=i*TAU/7+.2;k=1.05+.35*noise(i,3);ten(s,[(cos(a+.7)*.35,sin(a+.7)*.32,1.45),(cos(a+.35)*.74,sin(a+.35)*.66,.98),(cos(a+.1)*.82,sin(a+.1)*.74,.42),(cos(a)*k,sin(a)*k*.92,.05),(cos(a-.18)*k*1.35,sin(a-.18)*k*1.22,-.02)],.125,'rot' if i%2 else 'rot2')
    q=sin(u*TAU)*.02*(an!='die')+(.09*sin(u*pi) if an in('atk','cast') else 0)
    if q:D(s,lambda p:A(p[0]*(1+q),p[1]*(1+q),p[2]*(1+q)))
    if an=='die':m3.fat(s,('sun',),1-.35*sm(u));m4.fall(s,u,.5)
    return s
# ---------- п'ятий акт ----------
def fwing(s,b,g,L,up,n=9,m='fw',bk=-.35,m2='fw2'):# пташине крило: кістка, махові, другорядні й покривні пера внапуск
    P=spl([b,b+A(g*L*.30,bk*.5,L*(.26+up)),b+A(g*L*.68,bk,L*(.34+up)),b+A(g*L*.98,bk,L*(.12+up*.8))],6);N=len(P);at=lambda t:lerp(P[int(min(N-2,t*(N-1)))],P[int(min(N-2,t*(N-1)))+1],min(1,t*(N-1)-int(min(N-2,t*(N-1)))))
    s.grp();s.chain(P,.052*L,.018*L,m2,.02)
    for ly,(cnt,l0,l1,w,y,mm) in enumerate(((n+5,.42,.86,.060,.0,m),(n+3,.24,.40,.052,.022,m2),(n+4,.11,.17,.044,.040,m))):
        for i in range(cnt):
            t=.06+.94*i/(cnt-1);p=at(t)+A(0,y,0);d=nr(A(g*(.02+.95*t**1.6),-.06,-1+.55*t**2));l=L*(l0+(l1-l0)*t)*(.92+.16*noise(i,ly));nn=nr(A(g*.18*(1 if i%2 else .6),1,.12));e=p+d*l+A(0,-.05,0)*l;c=lerp(p,e,.62);s.grp();s.c(p,c,w*L*.55,w*L,mm if(i+ly)%5 else m2,.006,.16,nn);s.c(c,e,w*L,w*L*.18,mm if(i+ly)%5 else m2,.006,.16,nn)
def f5(s):
    c5.g5(s);s.mat('fw','#4e1a1e','#1e0a0e',.75,0,0,8,.006,24);s.mat('fw2','#2c1418','#10080a',.8,0,0,8,.006,24);s.mat('shr','#5c1e24','#240a0e',.95,0,0,4,.012,16);s.mat('shr2','#3a1218','#160608',.95,0,0,4,.012,16);s.mat('skn5','#9a8a78','#5a4a40',.6,0,0,5,.006,18);s.mat('blk0','#050304',None,.95);s.mat('brz','#7a5a30','#33200e',.38,1,0,3,.008,12);s.mat('brz2','#4a3a24','#1e140c',.5,.8,0,3,.012,10);s.mat('ember','#c84a2a','#6a1a10',.3,0,.55);s.mat('mrb','#665650','#34282a',.5,0,0,2,.012,10);s.mat('mrb2','#5e3c38','#2a1614',.5,0,0,2,.014,11)
def mourn():# Плакальниця: згорблена жінка під саваном, долоні закривають обличчя
    O=dict(H=1.06,sp=.155,b=.70,le=.50,hr=A(.05,.40,1.17),hl=A(-.05,.40,1.17),nh=.10,a1=.30,a2=.27);s=S();f5(s);d=c5.pose('idle',.1,O);d['hp']+=.35;j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd
    s.grp();s.c(pel(0,0,-.05),ch(0,0,.1),.12,.10,'shr2',.05);s.c(ch(0,0,.1),cu(0,0,.08),.10,.13,'shr2',.05);s.e(hd(0,.01,.02),.095,'blk0',.02)
    def ring_(f,z,rx,ry):return lambda q:f(-sin(q*pi)*rx,-cos(q*pi)*ry,z)
    def flo(R,yb=-.10):return lambda q:A(-sin(q*pi)*R*(1+.10*sin(q*17)),yb-cos(q*pi)*R*(1.05 if abs(q)>.5 else 1.25),.02)
    cloth(s,'shr2',ring_(pel,.12,.12,.11),flo(.36),23,6,.040,.030,.045,.028,1,.04,.015,3);cloth(s,'shr',ring_(ch,.10,.135,.125),flo(.27),17,5,.034,.018,.05,.018,2,.55,.10,7)
    farm(s,j,'skn5',.62,.05,'blk0')
    for g in(1,-1):S0,E,H=j.arm[g];s.grp();s.c(S0,lerp(E,H,.25),.085,.080,'shr',.04);[s.chain([lerp(S0,E,.55+.15*i),lerp(S0,E,.55+.15*i)+A(g*.02,-.02,-.20),lerp(S0,E,.6+.15*i)+A(g*.03,-.03,-.34-.14*noise(i,g+3))],.040,.008,'shr',.02) for i in range(4)]
    # саван: каптур, що спадає на плечі й спину
    s.grp()
    for i,q in enumerate(np.linspace(-1,1,19)):
        a=q*2.25;x,y=-sin(a),-cos(a);b=cu(x*.23,y*.17-.02,.05-.10*noise(i,2));e=b+A(x*.05,y*.07-.02,-.30-.38*noise(i,3)*(1 if abs(q)<.8 else .5));s.chain([hd(x*.02,y*.03-.02,.135),hd(x*.105,y*.105-.01,.075),hd(x*.118,y*.120-.01,-.045),b,e],.040,.016,'shr',.024)
    s.grp();[s.chain([hd(g*.018,.155,-.02-.03*k),hd(g*.026,.165,-.14-.04*k)],.008,.003,'ember',.004) for g in(-1,1) for k in range(2)];s.grp();[s.c(hd(sin(a)*.115,-.01+cos(a)*.09,.085),hd(sin(a)*.150,-.03+cos(a)*.10,.20+.06*cos(a*3)),.016,.003,'blk0',.006) for a in np.linspace(-1.5,1.5,7)];return s
def hound5(an,u):# Мармуровий пес: розколотий камінь, у тріщинах жар
    s=S();f5(s);fl=.10*sin(u*TAU);n=c2.beast(s,None,dict(k=.95,h=.62,m='mrb',L=.92,an=an,u=u));s.mat('ice','#3a2a26','#181010',.5,0,0,2,.004,18)
    M=s.mi['mrb'];K=[p for p in s.p if p[2]==M]
    for p in K[-22:]:p[2]=s.mi['mrb2'];p[10]*=.7
    h=F(n+A(0,.12,.05),rot(-.18));s.grp();s.c(n,h(0,0,0),.165,.120,'mrb',.05);s.c(h(0,-.02,.02),h(0,.06,.01),.118,.100,'mrb',.03);s.c(h(0,.08,.0),h(0,.27,-.035),.070,.050,'mrb',.03);s.c(h(-.06,.10,.065),h(.06,.10,.065),.030,.030,'mrb2',.015);s.cut(h(0,.13,-.050),h(0,.36,-.065),.040,.030,'blk0',.01);[s.cut(h(g*.052,.135,.036),h(g*.065,.16,.034),.022,.020,'blk0',.008) for g in(-1,1)];s.grp();s.c(h(0,.03,-.10),h(0,.24,-.115),.055,.032,'mrb2',.02)
    s.grp();[s.c(h(g*(.030),.27-.045*i,-.055),h(g*.030,.27-.045*i,-.100),.011,.002,'skn5') for g in(-1,1) for i in range(4)];s.grp();[s.e(h(g*.054,.132,.036),.016,'ember') for g in(-1,1)];[(s.grp(),bx(s,h(g*.075,-.02,.08),h(g*.115,-.10,.23),.034,.018,'mrb2',A(1,0,0),.12)) for g in(-1,1)]
    s.grp();[s.chain([A(g*(.255+.01*i),.34-.24*i,.80+s.hz),A(g*.275,.30-.24*i,.68+s.hz),A(g*.24,.36-.24*i,.56+s.hz)],.012,.007,'ember',.004) for i in range(4) for g in(-1,1)]
    s.grp()
    for i in range(9):t=i/8;bx(s,A(.02*sin(i*3),.44-.86*t,.80+s.hz),A(.05*sin(i*3),.34-.88*t,(1.06-.10*abs(t-.3)+.05*noise(i))+s.hz),.055,.030,'mrb2',A(0,1,0),.15)
    s.grp();w=.09*sin(u*TAU);s.chain(spl([A(0,-.44,.66+s.hz),A(w*.6,-.66,.70+s.hz),A(w,-.86,.62+s.hz*.8)],4),.050,.020,'mrb2',.02);e=A(w,-.86,.62+s.hz*.8);[s.c(e,e+A(x,-.12,z),.022,.003,'mrb2',.01) for x,z in((-.07,.05),(.0,.10),(.07,.03))];return s
def bellk():# Дзвонокрил: тріснутий бойовий дзвін з личиною
    s=S();f5(s);C=A(0,0,1.02);s.grp();P=[(-.30,.335),(-.22,.285),(-.02,.235),(.18,.205),(.29,.145),(.33,.05)];[s.c(C+A(0,0,a[0]),C+A(0,0,b[0]),a[1],b[1],'brz',.03) for a,b in zip(P,P[1:])];s.cut(C+A(0,0,-.60),C+A(0,0,-.16),.40,.215,'blk0',.01)
    s.cut(C+A(.20,.26,-.40),C+A(.10,.27,.02),.022,.008,'blk0',.01);s.grp();[s.t(C+A(0,0,z),Z,r,w,'brz2',.008) for z,r,w in((-.27,.335,.024),(-.12,.268,.013),(.12,.222,.013),(.17,.212,.009))]
    s.grp();s.t(C+A(0,0,.40),A(0,1,0),.065,.022,'brz2',.01);s.c(C+A(0,0,.30),C+A(0,0,.36),.055,.030,'brz2',.01)
    # личина на боці
    f=F(C+A(0,.225,.02),rot(.10));s.grp();s.c(f(-.075,.0,.075),f(.075,.0,.075),.034,.034,'brz2',.02);s.c(f(0,.02,.05),f(0,.055,-.03),.020,.028,'brz2',.015);[s.c(f(g*.075,.0,-.03),f(g*.05,.02,-.10),.034,.024,'brz2',.02) for g in(-1,1)];[s.cut(f(g*.055,.03,.030),f(g*.060,.08,.030),.028,.026,'blk0',.008) for g in(-1,1)];s.grp();[s.e(f(g*.055,.020,.028),.013,'ember') for g in(-1,1)];s.grp();s.c(f(-.045,.028,-.085),f(.045,.028,-.085),.020,.020,'blk0',.01)
    s.grp();s.c(C-A(0,0,.10),C-A(0,-.02,.40),.018,.024,'brz2',.01);s.e(C-A(0,-.02,.44),.062,'brz2',.02);s.grp();[s.chain([C+A(cos(a)*.31,sin(a)*.31,-.30),C+A(cos(a)*.33,sin(a)*.33,-.46),C+A(cos(a)*.30,sin(a)*.30,-.60-.14*noise(i))],.012,.005,'brz2',.004) for i,a in enumerate((.4,2.6,3.9,5.3))]
    [fwing(s,C+A(g*.16,-.05,.14),g,.90,.26,8,'fw',-.30) for g in(-1,1)];return s
def m_mirr(an,u):# Дзеркальник: чорна сталь із темно-червоною емаллю
    PAL={'nav2':('#3a3236','#141014',.34,1,0,3,.008,12),'br':('#5a1a1c','#220a0c',.40,.7,0,3,.010,12),'br2':('#7a5a34','#36240f',.36,1,0,3,.008,12),'nav':('#2a1a1c','#0e0808',.6,0,0,4,.01,14),'cy':('#8a969c','#3a4248',.15,1,0,3,.003,12),'cy2':('#8fa0a8','#38444c',.06,1,.05,5,.004,6),'go':('#7e6236','#35220e',.34,1,0,3,.010,12),'go2':('#5e4826','#28180a',.4,1,0,3,.010,12),'rot':('#2a1214','#100608',.45,0,0,5,.016,12),'rot2':('#3a1a1a','#180a0a',.45,0,0,5,.016,12)}
    m5.PAL[0]=PAL;s=m5.hum5(c5.mirr,an,u);m5.PAL[0]={};return s
def anb(an,u):# Багряний ангел: ті самі лати, справжні пера
    PAL={'mar':('#8a8078','#443c38',.36,1,0,3,.008,12),'nav':('#4a181c','#1c0a0c',.6,0,0,4,.012,14),'nav2':('#5c1e22','#220a0e',.8,0,0,4,.012,16),'cy':('#a8a4a0','#4a4442',.2,1,.0,3,.003,12),'go':('#7e6236','#35220e',.34,1,0,3,.010,12),'go2':('#5e4826','#28180a',.4,1,0,3,.010,12),'fw':('#5a1c20','#220a0e',.75,0,0,8,.006,24),'fw2':('#301418','#12080a',.8,0,0,8,.006,24)}
    W0=m5.wing
    def w_(s,b,g,L,up,n=9,m='fw',bk=-.35):
        for k in PAL:s.mat(k,*PAL[k])
        fwing(s,b,g,L*.95,up*.72,n,'fw',bk)
    m5.wing=w_
    try:s=m5.hum5(m5.angl(False),an,u)
    finally:m5.wing=W0;m5.PAL[0]={}
    return s if an=='die' else m5.wave(s,u*(1 if an!='atk' else .5),an,.30,.30)
c5.mourn=mourn;c5.bellk=bellk
for M_ in(c4,m4):M_.gr=gr;M_.ten=ten;M_.ball4=ball4;M_.g4=g4
c4.beetle=beetle;c4.worm=worm;c4.eyef=eyef
for k in('beetle','worm','eyef'):c4.RT.pop(k,None)
MODF=dict(zomb=(mohlak,33),drown=(tvan,38),hrt=(serce,38),garg=(garg,34),igol=(ledovyk,45),iwolf=(wolfc,40),bear=(bearc,62),spitter=(plyuyka,62),shroom=(spornyk,40),knot=(vuzol,46),orb4=(orb4,44),mourn=(lambda an,u:m5.goth(mourn,an,u),47),hound=(hound5,48),bellk=(m5.m_bellk,44),mirr=(m_mirr,46),anb=(anb,46))
