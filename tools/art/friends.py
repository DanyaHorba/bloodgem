# Друзі з табору на півночі: Данило, Дмитро, Вова й Сєва. Ті самі постаті й трасувальник, що в nb.py.
# python3 friends.py pv     попередній перегляд у /tmp/fr.png
# python3 friends.py        пише boss/friends.js
import sys,json,io,base64,os,subprocess,cv2
from rig import *
from hum import pose,J
from c3 import spl
from m3 import sm,D
from multiprocessing import Pool
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));BIN='/tmp/rm3_fr'
class Rr(R):
    def __init__(s,ss=2):
        if not os.path.exists(BIN):subprocess.check_call(['gcc','-O3','-ffast-math','-o',BIN,HERE+'/rm3.c','-lm'])
        s.p=subprocess.Popen([BIN,str(ss)],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
def dk(v,k=.6):h=v.lstrip('#');return '#%02x%02x%02x'%tuple(int(int(h[i:i+2],16)*k) for i in(0,2,4))
def lean(p,a,z0=.05):# похитування всім тілом від ступнів
    q=a*sm((p[2]-z0)/1.5);x,z=p[0],p[2]-z0;return A(x*cos(q)+z*sin(q),p[1],z0+z*cos(q)-x*sin(q))
def guy(c,an='idle',u=0,tilt=0):
    b=c.get('b',1.);H=c.get('H',1.1);sp=c.get('sp',.205)*b**.5
    O=dict(H=H,sp=sp,le=c.get('le',.02),nh=.13,b=b,hr=A(*c['hr']),hl=A(*c['hl']),ax=nr(A(*c.get('ax',(.02,.3,1)))))
    pa=an if an in('idle','walk') else 'idle';d=pose(pa,u if an in('idle','walk') else .1,O);ph=u*TAU
    if an=='fall':# падіння: ті самі махи, що й у src/art.js
        q=ph*2;c=dict(c,it=None)
        for n,g,o in(('hr',1,0),('hl',-1,2.1)):t=2.05+sin(q+o)*1.05;w=.75+.35*cos(q+o+1);d[n]=A(g*(.24+.42*sin(w)),sin(t)*cos(w)*.50,1.30/1.1-cos(t)*cos(w)*.50)
        for n,g,o in(('fr',1,0),('fl',-1,2.5)):t=.42+sin(q+o)*.78;b_=.95+cos(q+o+.4)*.72;d[n]=A(g*.17,sin(t)*.44+sin(t-b_)*.43,max(-.1,.9-cos(t)*.44-cos(t-b_)*.43))
        d['le']=.12;d['hp']=-.1+.25*sin(q)
    if an=='hang':# висить на лівій руці, ноги шукають опору, пляшка лишається в правій
        q=ph;d['hl']=A(-.25,.06,1.92);d['hr']=A(.62,.12+.10*sin(q),1.05+.28*sin(q+1))
        for n,g,o in(('fr',1,0),('fl',-1,2.6)):t=.25+sin(q+o)*.62;b_=.70+cos(q+o+.4)*.55;d[n]=A(g*.15,sin(t)*.44+sin(t-b_)*.43,max(-.1,.9-cos(t)*.44-cos(t-b_)*.43))
        d['le']=.02;d['ro']=.10*sin(q)
    if an=='up':# підводиться сам: з боку сідає, спирається рукою об землю, тоді на коліно й на ноги
        K=lambda *v:key(u,*[x for t,y in zip((0,.14,.34,.5,.68,.84),v) for x in(t,y)],1,v[6])
        V=lambda *v:A(*[K(*[q[i] for q in v]) for i in range(3)])
        d['z']=K(.24,.23,.17,.27,.47,.72,.90);d['le']=K(.42,.34,.10,.72,.80,.40,.06);d['y']=K(0,0,-.05,.02,.02,0,0);d['ro']=K(0,0,.10,-.08,.10,-.06,0);d['hp']=K(.35,.30,.05,-.25,-.20,.10,0)
        d['fr']=V((.17,.40,0),(.17,.42,0),(.20,.52,0),(.20,.32,0),(.18,.18,0),(.16,.04,0),(.15,-.06,0));d['fl']=V((-.15,.26,0),(-.15,.28,0),(-.20,.36,0),(-.20,-.10,.02),(-.18,-.24,.02),(-.17,-.10,0),(-.16,.10,0))
        d['hl']=V((-.12,.42,.40),(-.36,.30,.10),(-.52,-.16,.05),(-.34,.46,.04),(-.24,.42,.20),(-.30,.24,.52),c['hl']);d['hr']=V((.26,.44,.36),(.30,.42,.40),(.46,.30,.42),(.56,.28,.62),(.58,.16,.92),(.50,.12,1.0),c['hr'])
    if an=='dn':# падає п'яний: хитнуло, підігнулися коліна, сів на них і завалився на бік; останній кадр такий, як перший в 'up'
        K=lambda *v:key(u,*[x for t,y in zip((0,.18,.38,.56,.74,.88),v) for x in(t,y)],1,v[6])
        V=lambda *v:A(*[K(*[q[i] for q in v]) for i in range(3)])
        d['z']=K(.90,.86,.55,.36,.25,.22,.24);d['le']=K(.06,-.10,.30,.22,.34,.40,.42);d['ro']=K(0,-.10,.06,.10,0,0,0);d['hp']=K(.05,-.15,.45,.55,.30,.45,.35);d['y']=K(0,-.03,.02,.02,0,0,0)
        d['fr']=V((.15,-.06,0),(.24,.16,0),(.18,-.14,.02),(.18,-.20,.02),(.18,.10,.01),(.17,.36,0),(.17,.40,0));d['fl']=V((-.16,.10,0),(-.20,-.10,0),(-.17,-.20,.02),(-.17,-.24,.02),(-.16,0,.01),(-.15,.22,0),(-.15,.26,0))
        d['hl']=V(c['hl'],(-.62,.10,1.20),(-.58,.26,.86),(-.44,.30,.52),(-.36,.42,.60),(-.20,.44,.46),(-.12,.42,.40));d['hr']=V(c['hr'],(.58,.24,1.18),(.62,.16,.80),(.52,.24,.44),(.44,.36,.30),(.30,.44,.32),(.26,.44,.36))
    if an=='cast' and c.get('it')=='bottle':q=sm(min(1,u*2.4))*(1-sm((u-.80)/.2));d['hr']=lerp(d['hr'],A(.13,.30,1.50),q);d['ax']=nr(lerp(d['ax'],A(-.25,-.62,.70),q));d['hp']=.34*q;d['le']=lerp(d['le'],-.12,q)
    if c.get('wild') and an=='idle':d['z']+=.035*abs(sin(ph));d['hr']=A(.42+.18*sin(ph),.10,1.88+.05*cos(ph));d['hl']=A(-.44,.16+.10*sin(ph),.84+.16*cos(ph));d['ax']=nr(A(.35*sin(ph),.1,1));d['ro']=.07*sin(ph)
    d['hp']+=tilt or .14
    j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;s=S();s.hn=j.arm[-1][2]
    M=lambda n,v,ro=.8,me=0,em=0,bt=4,ba=.008,bs=16,k=.62:s.mat(n,v,dk(v,k),ro,me,em,bt,ba,bs)
    M('top',c['top']);M('leg',c['leg']);M('skn',c.get('skn','#d8a284'),.6,bt=5,ba=.003,k=.8);M('hai',c['hai'],.7,bt=8,ba=.014,bs=20,k=.5);M('shoe',c.get('shoe','#26262c'),.6);M('sock',c.get('sock','#e8e6e0'));M('dark','#15110f',.5,bt=0,ba=0);M('rim',c.get('rim','#2a2624'),.4,.3,0,0,0);M('eyew','#e8e2da',.4,bt=0,ba=0,k=.9);M('lip','#a8685a',.6,bt=0,ba=0);h1,h2=[[int(c[q][i:i+2],16) for i in(1,3,5)] for q in('hai','skn')];M('stub','#%02x%02x%02x'%tuple(int(x*c.get('mix',.5)+y*(1-c.get('mix',.5))) for x,y in zip(h1,h2)),.8,bt=5,ba=.004,k=.8);M('lens','#a8c4d4',.15,bt=0,ba=0);M('white','#f4f2ee',.6,0,.35,0,0);M('trim',c.get('trim','#888888'))
    M('glass','#4a7a3c',.15,.2,0,0,0);M('lbl','#e8dcb0',.8,bt=0,ba=0);M('scr','#a8d8ff',.2,0,.9,0,0);M('phone','#1c1c22',.3,.5,0,0,0);M('cap','#24242b',.75,bt=0,ba=0);M('brm','#3a3a44',.5,bt=0,ba=0);M('shd','#120e10',.12,.2,0,0,0);M('spk','#fff0b0',.4,0,1,0,0)
    # ноги: шорти відкривають литки
    for g in(1,-1):
        h,k,a,to=j.leg[g];lb=b**.6;s.grp()
        if c.get('shorts'):
            s.c(lerp(h,k,.7),k,.070*lb,.064*lb,'skn',.03);s.c(k,a,.066*lb,.045*lb,'skn',.03);s.grp();s.c(h,lerp(h,k,1.0),.118*lb,.112*lb,'leg',.04)
            if c.get('stripe'):s.grp();s.c(h+A(g*.10*lb,0,-.02),k+A(g*.105*lb,0,.03),.014,.014,'trim',.004)
            s.grp();s.c(lerp(k,a,.72),a,.055*lb,.052*lb,'sock',.01)
        else:
            s.c(h,k,.112*lb,.090*lb,'leg',.05);s.c(k,a-A(0,0,.02),.090*lb,.082*lb,'leg',.05)
            if c.get('cargo'):s.grp();s.c(lerp(h,k,.62)+A(g*.075*lb,.0,0),lerp(h,k,.96)+A(g*.075*lb,0,0),.052,.052,'leg',.01)
        s.grp();[s.c(lerp(a,to,i/4)+A(0,0,.010),lerp(a,to,(i+1)/4)+A(0,0,.002),.064-.004*i,.060-.004*i,'shoe',.006) for i in range(4)]
    s.grp();s.c(pel(-.045*b,0,.02),pel(.045*b,0,.02),.135*b**.7,.135*b**.7,'leg',.05)
    # тулуб
    s.grp();w=.075*b;s.c(pel(-w*.75,0,.02),pel(w*.75,0,.02),.128*b**.6,.128*b**.6,'top',.10);s.c(ch(-w,0,.05),ch(w,0,.05),.130*b**.6,.130*b**.6,'top',.10);s.c(cu(-sp*.55,0,.03),cu(sp*.55,0,.03),.128*b**.5,.128*b**.5,'top',.10);s.c(cu(-sp*.75,-.01,.10),cu(sp*.75,-.01,.10),.082,.082,'top',.08)
    if c.get('baggy'):s.grp();s.t(pel(0,0,.0),pel.d(0,0,1),.140*b**.7,.040,'top',.03)
    # руки
    for g in(1,-1):
        S0,E,Hn=j.arm[g];ab=b**.6;sl=c.get('sleeve',1.);s.grp();s.c(S0,E,.062*ab,.052*ab,'skn' if sl<1 else 'top',.03);s.c(E,Hn,.052*ab,.038*ab,'skn' if sl<1 else 'top',.03);s.grp()
        if sl<1:s.c(S0,lerp(S0,E,sl),.084*ab,.082*ab,'top',.03)
        else:s.c(S0,E,.080*ab,.072*ab,'top',.03);s.c(E,lerp(E,Hn,.88),.072*ab,.056*ab,'top',.03)
        s.grp();s.e(Hn,.050*ab,'skn',.02);n=nr(Hn-E);s.c(Hn,Hn+n*.045,.044*ab,.034*ab,'skn',.02)
        if c.get('watch')==g:s.grp();s.t(lerp(E,Hn,.88),n,.046*ab,.014,'dark')
    # шия й голова
    s.grp();s.c(nk(0,-.01,-.06),hd(0,-.01,-.06),.052*b**.4,.050*b**.4,'skn',.02);fw=c.get('face',1.)
    s.grp();s.c(hd(0,-.005,.055),hd(0,.015,-.045),.102*fw,.080*fw,'skn',.04);[s.e(hd(g*.098*fw,-.01,.0),.022,'skn',.01) for g in(-1,1)];s.grp();s.c(hd(0,.100,.022),hd(0,.116,-.014),.012,.017,'skn',.012)
    s.grp();[s.c(hd(g*.020,.1035,.050),hd(g*.056,.0905,.051),.0085,.0065,'hai',.003) for g in(-1,1)];s.grp();[s.c(hd(g*.030,.0915,.024),hd(g*.046,.0855,.024),.0115,.0105,'eyew',.002) for g in(-1,1)];s.grp();[s.e(hd(g*.0375,.0985,.0235),.0088,'dark') for g in(-1,1)];s.grp();[s.c(hd(g*.022,.0985,.0335),hd(g*.054,.0885,.0315),.0085,.0075,'skn',.002) for g in(-1,1)];s.grp();s.c(hd(-.020,.0935,-.050),hd(.020,.0935,-.050),.0055,.0055,'lip',.002);s.c(hd(-.014,.0935,-.057),hd(.014,.0935,-.057),.0060,.0060,'lip',.004)
    if c.get('neck'):s.grp();s.t(nk(0,.0,-.035),nr(nk.d(0,.45,1)),.066,.008,'dark')
    if c.get('polo'):s.grp();[s.c(nk(g*.02,.075,-.105),nk(g*.075,.02,-.045),.026,.030,'top',.01) for g in(-1,1)];s.grp();s.c(cu(0,.128,.06),cu(0,.130,.13),.008,.008,'dark',.001)
    if c.get('crew'):s.grp();s.t(nk(0,.005,-.07),nr(nk.d(0,.35,1)),.074,.018,'top',.01)
    if c.get('hood'):s.grp();s.t(nk(0,-.03,-.055),nr(nk.d(0,.45,1)),.098,.044,'top',.02);s.e(cu(0,-.14,.12),.085,'top',.04)
    # тризуб на грудях
    if c.get('tryz'):
        T=lambda x,z:cu(sp*.52+x,.128*b**.5+.012,.045+z);s.grp()
        for P in([(-.050,.055),(-.050,-.030),(.050,-.030),(.050,.055)],[(0,.070),(0,-.055)],[(-.050,.0),(-.018,-.030)],[(.050,.0),(.018,-.030)]):s.chain([T(*p) for p in P],.0105,.0105,'white',.002)
    B=c.get('beard')
    if B:
        bm='hai' if B=='full' else 'stub';th=dict(full=.016,chin=.008,stub=.006)[B];s.grp();L=np.linspace(-1.5,1.5,15) if B!='chin' else np.linspace(-.62,.62,7)
        [s.c(hd(sin(a)*.082*fw,cos(a)*.066+.004,-.022-.040*cos(a)),hd(sin(a)*.060*fw,cos(a)*.060+.012,-.076-th*.8*cos(a)),.0095+th*.4,.011+th*.55,bm,.03) for a in L]
        s.chain(spl([hd(-.036,.090,-.052),hd(-.018,.100,-.036),hd(.018,.100,-.036),hd(.036,.090,-.052)],4),.0070+th*.25,.0070+th*.25,bm,.004)
        s.grp();s.c(hd(-.017,.1045+th*.45,-.050),hd(.017,.1045+th*.45,-.050),.0055,.0055,'lip',.002)
    if c.get('glasses'):
        s.grp();[s.t(hd(g*.039,.106,.024),nr(hd.d(g*.18,1,0)),.030,.0032,'rim') for g in(-1,1)];s.c(hd(-.012,.114,.032),hd(.012,.114,.032),.0032,.0032,'rim');[s.c(hd(g*.070,.100,.034),hd(g*.102,.0,.03),.0032,.0032,'rim') for g in(-1,1)]
    if c.get('shades'):# темні овальні окуляри
        s.grp();[s.c(hd(g*.026,.108,.026),hd(g*.054,.098,.027),.024,.022,'shd',.004) for g in(-1,1)];s.c(hd(-.014,.114,.032),hd(.014,.114,.032),.006,.006,'shd');[s.c(hd(g*.074,.092,.032),hd(g*.104,.0,.03),.006,.006,'shd') for g in(-1,1)];s.grp();[s.e(hd(g*.034-.008,.127,.036),.006,'eyew') for g in(-1,1)]
    if c.get('cap'):# кашкет із козирком
        s.grp();s.c(hd(0,-.014,.086),hd(0,-.024,.076),.108*fw,.110*fw,'cap',.03);s.c(hd(0,.0,.140),hd(0,-.02,.140),.062,.066,'cap',.05);s.grp();s.c(hd(-.036,.150,.070),hd(.036,.150,.070),.074,.074,'brm',.01,.22,nr(hd.d(0,-.12,1)));s.grp();s.e(hd(0,-.012,.219),.012,'cap')
    # зачіска
    hr=c['hair']
    if hr=='curly':
        s.grp();s.c(hd(0,-.045,.10),hd(0,-.06,.02),.120,.105,'hai',.05)
        for i in range(150):
            t=(i+.5)/150;z=1-1.42*t;a=i*2.39996;r=math.sqrt(max(0,1-z*z));x,y=sin(a)*r,cos(a)*r
            if y>.42 and z<.42:continue
            q=1+.10*noise(i,3);s.e(hd(x*.158*q,y*.146*q-.022,z*.140*q+.082),.029+.014*noise(i,5),'hai',.008)
    if hr=='short':
        s.grp();s.c(hd(0,-.022,.085),hd(0,-.035,.01),.106*fw,.100*fw,'hai',.03);s.c(hd(-.045,.045,.135),hd(.045,.045,.135),.040,.040,'hai',.04)
        for i in range(16):a=i*2.4;s.c(hd(sin(a)*.055,cos(a)*.06+.0,.14),hd(sin(a)*.085,cos(a)*.085+.02,.178+.02*noise(i)),.026,.012,'hai',.02)
    if hr=='wavy':
        s.grp();s.c(hd(0,-.022,.085),hd(0,-.035,.01),.106*fw,.100*fw,'hai',.03)
        for i in range(26):a=i*2.39996;t=(i+.5)/26;r=.092*t**.5;s.e(hd(sin(a)*r*1.02,cos(a)*r+.012,.165-.045*t),.034+.012*noise(i,7),'hai',.014)
    if hr=='messy':
        s.grp();s.c(hd(0,-.028,.080),hd(0,-.045,-.01),.108,.100,'hai',.03)
        for i in range(34):a=i*2.4;t=i/34;r=.045+.075*t;s.chain([hd(sin(a)*r*.8,cos(a)*r*.8-.01,.16-.05*t),hd(sin(a)*r*1.35,cos(a)*r*1.25+.008,.175-.07*t+.03*noise(i)),hd(sin(a)*r*1.65,cos(a)*r*1.35+.015,.135-.10*t+.045*noise(i,2))],.026,.007,'hai',.012)
    if c.get('hat'):# новорічна шапка: окремий шар, у грі лягає поверх готової постаті (python3 friends.py hats)
        f,z,y=c['hat'];M('red','#b01c20',.7,bt=6,ba=.006,k=.55);M('fur','#eef0f2',.9,0,.10,8,.012,k=.8);P=lambda x,b,h:hd(x*f,(b-.012)*f+y,z+h*f)
        s.grp();s.chain(spl([P(0,0,.055),P(-.006,-.006,.105),P(-.040,-.02,.150),P(-.098,-.030,.150),P(-.140,-.020,.105)],4),.098*f,.026*f,'red',.03)
        s.grp();s.t(P(0,.0,-.004),nr(hd.d(0,-.16,1)),.100*f,.031*f,'fur',.012);s.grp();s.e(P(-.156,-.010,.062),.046*f,'fur')
    if c.get('pack'):
        s.grp();s.c(cu(0,-.215,.05),pel(0,-.21,.12),.125,.135,'dark',.05,.8);[(s.grp(),s.chain(spl([cu(g*.115,-.12,.17),cu(g*.120,.02,.185),cu(g*.118,.125,.10),cu(g*.125,.135,-.06),cu(g*.16,.03,-.16)],4),.020,.020,'dark',.01)) for g in(-1,1)]
    Hn=j.arm[1][2];ax=nr(d['ax'])
    if c.get('it')=='bottle':s.grp();P=lambda t:Hn+ax*t+A(0,.03,0);s.c(P(-.10),P(.12),.050,.050,'glass',.02);s.c(P(.12),P(.27),.040,.018,'glass',.03);s.grp();s.t(P(.0),ax,.047,.022,'lbl')
    if c.get('it')=='spark':s.grp();s.c(Hn-ax*.05,Hn+ax*.34,.011,.009,'eyew',.004);s.grp();s.e(Hn+ax*.36,.026,'spk')
    if c.get('it')=='phone':s.grp();n=A(.0,1,.25);s.c(Hn+A(-.02,.045,-.03),Hn+A(-.02,.045,.13),.050,.050,'phone',.004,.25,n);s.grp();[s.e(Hn+A(-.04+.03*(i%2),.066,.115+.03*(i//2)-.02),.011,'scr' if i==0 else 'dark') for i in range(3)]
    dr=c.get('drunk',0)
    if dr and an=='idle':D(s,lambda p:lean(p,.13*sin(ph)*dr))
    if dr and an=='walk':D(s,lambda p:lean(p,.24*sin(ph)*dr)+A(0,.05*sin(ph*2)*sm(p[2]),0))
    if an=='fall':D(s,lambda p:(lambda y,z:A(p[0],y*cos(-ph)+z*sin(-ph),1.05+z*cos(-ph)-y*sin(-ph)))(p[1],p[2]-1.05))
    if an=='up':q=key(u,0,1.40,.14,1.16,.34,.16,.5,-.06,.68,.05,1,0);D(s,lambda p:A(p[0]*cos(q)+p[2]*sin(q)-.30*max(0,q),p[1],max(.02,p[2]*cos(q)-p[0]*sin(q)+.16*max(0,q))))
    if an=='dn':q=key(u,0,0,.18,-.16,.38,.10,.56,.26,.74,.86,.86,1.50,.93,1.34,1,1.40);D(s,lambda p:A(p[0]*cos(q)+p[2]*sin(q)-.30*max(0,q),p[1],max(.02,p[2]*cos(q)-p[0]*sin(q)+.16*max(0,q))))
    if an=='die':# падає на бік і засинає
        q=sm(u);D(s,lambda p:A(p[0]*cos(q*1.45)+p[2]*sin(q*1.45)-.55*q,p[1],max(.02,p[2]*cos(q*1.45)-p[0]*sin(q*1.45)+.16*q)))
    return s
F_=dict(
 frdan=dict(top='#dedbd4',leg='#44464c',shorts=1,sleeve=.62,hai='#33231c',hair='curly',skn='#d9a487',H=1.10,b=.98,hr=(.13,.33,1.12),hl=(-.33,.08,.66),it='phone',neck=1,shoe='#e4e2dc',crew=1),
 frdim=dict(top='#6d1828',leg='#33343b',sleeve=.60,hai='#1c1614',hair='short',skn='#d8a382',H=1.12,b=1.34,face=1.06,hr=(.46,.10,.66),hl=(-.46,.10,.66),beard='full',mix=1,polo=1,tryz=1,watch=1,shoe='#20222c'),
 frvov=dict(top='#eceef2',leg='#1d1d22',cargo=1,hai='#33241e',hair='wavy',skn='#dba68a',H=1.25,b=1.10,hr=(-.13,.235,1.02),hl=(.15,.275,.98),beard='chin',mix=.42,glasses=1,pack=1,crew=1,shoe='#1a1a1e',baggy=1),
 frsev=dict(top='#2b2f3e',leg='#202228',shorts=1,stripe=1,trim='#a8c020',hai='#c9a664',hair='messy',skn='#dca78c',H=1.16,b=.98,hr=(.36,.24,.86),hl=(-.40,.16,.74),glasses=1,rim='#8a8e98',hood=1,it='bottle',drunk=1,baggy=1,beard='chin',mix=.35,shoe='#d8d8d4'))
F_['frden']=dict(top='#1f2846',leg='#17181f',shorts=1,hai='#241a16',hair='',cap=1,shades=1,hood=1,skn='#dcab92',H=1.15,b=1.0,hr=(.30,.16,1.60),hl=(-.44,.16,.84),it='spark',wild=1,shoe='#dcdcd8')
# шапка: [розмір, висота, зсув уперед]
HT=dict(frdan=(1.52,.150,-.012),frdim=(1.12,.115,-.004),frvov=(1.20,.125,-.004),frsev=(1.26,.120,-.008),frden=(1.16,.165,-.012))
SC=32
def one(rr,k,an,u,d,sc=SC):W=int(sc*6.4);oy=int(W*.78);im=finish(rr.go(guy(F_[k],an,u).text(W,W,W/2,oy,sc,d*pi/4),W,W));y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;return im[y0:y1,x0:x1].copy(),int(x0-W//2),int(y0-oy)
def job(a):
    global RR
    try:RR
    except NameError:RR=Rr(3)
    k,an,i,m,d=a;return (k,an,i,d)+one(RR,k,an,i/m if an in('idle','walk') else i/((7 if an=='die' else m)-1),d)
def hj(a):# лише шапка: різниця між постаттю в шапці й без неї, тож усе, що її затуляє, лишається попереду
    global RR
    try:RR
    except NameError:RR=Rr(3)
    k,an,i,m,d=a;u=i/m if an in('idle','walk') else i/((7 if an=='die' else m)-1);W=int(SC*6.4);oy=int(W*.78);r=lambda c:finish(RR.go(guy(c,an,u).text(W,W,W/2,oy,SC,d*pi/4),W,W)).astype(int)
    A_,B_=r(F_[k]),r(dict(F_[k],hat=HT[k]));m=(B_[...,3]>0)&((np.abs(B_[...,:3]-A_[...,:3]).max(-1)>26)|(A_[...,3]==0));m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((2,2),np.uint8))>0
    n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=8);m&=np.isin(l,[j for j in range(1,n) if st[j,4]>5]);im=np.where(m[...,None],B_,0).astype(np.uint8);y,x=np.where(m)
    if not len(y):return (k,an,i,d,np.zeros((1,1,4),np.uint8),0,0)
    x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;return (k,an,i,d,im[y0:y1,x0:x1].copy(),int(x0-W//2),int(y0-oy))
def port(k):# портрет для розмови малюється окремо, пласко
    import ports;return ports.fin(ports.ALL[k]())
def jobs(k):
    L=[('idle',i,8,d) for i in range(8) for d in((1,2) if k!='frsev' else(0,1,2,6,7))]
    if k=='frsev':L+=[(an,i,m,d) for an,m in(('walk',8),('cast',8),('die',3),('up',10),('dn',10)) for i in range(m) for d in(0,1,2,6,7)]
    return [(k,)+x for x in L]
def fall():# python3 friends.py fall : Сєва падає, 24 кадри на оберт, boss/drop.js
    Rr(3).p.kill()# спершу збирається трасувальник, тоді працюють усі
    with Pool(4) as p:o=p.map(fj,range(32))# 24 падіння, 8 висить на руці
    AW=560;x=y=h=0;m=[];pl=[]
    for q,ox,oy,*hd_ in o:
        a,b=q.shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        m.append([x,y,b,a,ox,oy]+hd_);pl.append((q,x,y));x+=b+1;h=max(h,a)
    at=np.zeros((y+h,AW,4),np.uint8)
    for q,x,y in pl:at[y:y+q.shape[0],x:x+q.shape[1]]=q
    b=io.BytesIO();Image.fromarray(at).save(b,'WEBP',quality=88,method=6);Image.fromarray(at).save('/tmp/drop.png');open(HERE+'/../../boss/drop.js','w').write('airSet(%s,"data:image/webp;base64,%s");\n'%(json.dumps(m,separators=(',',':')),base64.b64encode(b.getvalue()).decode()));print(at.shape)
def fj(i):
    global RR
    try:RR
    except NameError:RR=Rr(3)
    sc=SC;W=int(sc*6.4);oy=int(W*.5+1.05*sc*.86);G_=guy(F_['frsev'],*(('fall',i/24) if i<24 else('hang',(i-24)/8)));im=finish(RR.go(G_.text(W,W,W/2,oy,sc,pi/4),W,W));y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;h=G_.hn;c=cos(pi/4)
    return (im[y0:y1,x0:x1].copy(),int(x0-W//2),int(y0-W//2))+((round((-h[0]*c+h[1]*c)*sc),round(((h[0]*c+h[1]*c)*.5-h[2]*.86)*sc+1.05*sc*.86)) if i>23 else ())
if __name__=='__main__':
    if sys.argv[1:2]==['fall']:fall();sys.exit()
    if sys.argv[1:2]==['mv']:# python3 friends.py mv up 10 : усі кадри руху Сєви в /tmp/mv.png
        an,m=sys.argv[2],int(sys.argv[3])
        with Pool(4) as p:o=p.map(job,[('frsev',an,i,m,d) for d in(1,7,2) for i in range(m)])
        C=np.zeros((360,m*66,3),np.uint8)+np.uint8([70,60,56])
        for n,f in enumerate(o):q=f[4];a,b=q.shape[:2];X=(n%m)*66+33+f[5];Y=100+110*(n//m)+f[6];C[max(0,Y):Y+a,max(0,X):X+b][q[max(0,-Y):,max(0,-X):,3]>0]=q[max(0,-Y):,max(0,-X):,:3][q[max(0,-Y):,max(0,-X):,3]>0]
        Image.fromarray(cv2.resize(C,None,fx=2.6,fy=2.6,interpolation=0)).save('/tmp/mv.png');sys.exit()
    if sys.argv[1:2]==['pv']:
        with Pool(4) as p:o=p.map(job,[(k,'idle',0,8,d) for k in F_ for d in(1,2)]+[('frsev',an,i,m,1) for an,i,m in(('walk',1,8),('walk',5,8),('cast',3,8),('die',3,7),('die',6,7))]);P=p.map(port,F_)
        C=np.zeros((110,820,3),np.uint8)+np.uint8([70,60,56]);x=6
        for f in o:q=f[4];a,b=q.shape[:2];t=C[100-a:100,x:x+b];t[q[...,3]>0]=q[...,:3][q[...,3]>0];x+=b+8
        C=cv2.resize(C,None,fx=2,fy=2,interpolation=0);Q=np.hstack(P);Z=np.zeros((90,1640,3),np.uint8);Z[:,:Q.shape[1]]=Q;Image.fromarray(np.vstack([C,Z])).save('/tmp/fr.png');sys.exit()
    if sys.argv[1:2]==['hats']:# python3 friends.py hats : шапки для постатей (bossSet 'nh_...') і портретів (NYP), boss/nyhat.js
        import ports;out='';Rr(3).p.kill()
        for k in HT:
            with Pool(4) as p:o=p.map(hj,jobs(k),chunksize=4)
            o.sort(key=lambda f:-f[4].shape[0]);AW=420;x=y=h=0;pl=[]
            for f in o:
                a,b=f[4].shape[:2]
                if x+b+1>AW:x=0;y+=h+1;h=0
                pl.append((f,x,y));x+=b+1;h=max(h,a)
            at=np.zeros((y+h+1,AW,4),np.uint8);m={}
            for f,x,y in pl:a,b=f[4].shape[:2];at[y:y+a,x:x+b]=f[4];m[f'{f[1]}{f[2]}_{f[3]}']=[x,y,b,a,f[5],f[6]]
            if k!='frsev':
                for i in range(8):
                    for a,b in((0,1),(6,1),(7,1)):m[f'idle{i}_{a}']=m[f'idle{i}_{b}']
            w=lambda im,**q:(lambda b:(Image.fromarray(im).save(b,'WEBP',method=6,**q),base64.b64encode(b.getvalue()).decode())[1])(io.BytesIO())
            out+="bossSet('nh_%s',%s,'data:image/webp;base64,%s');\nNYP.%s='data:image/webp;base64,%s';\n"%(k,json.dumps(m,separators=(',',':')),w(at,quality=90),k,w(ports.hat(k),lossless=True))
        open(HERE+'/../../boss/nyhat.js','w').write(out);print(len(out)//1024,'КБ');sys.exit()
    out=''
    only=sys.argv[2:] if sys.argv[1:2]==['add'] else None# python3 friends.py add frden : лише один друг, решту не чіпати
    for k in only or F_:
        with Pool(4) as p:o=p.map(job,jobs(k),chunksize=4)
        o.sort(key=lambda f:-f[4].shape[0]);AW=900;x=y=h=0;pl=[]
        for f in o:
            a,b=f[4].shape[:2]
            if x+b+1>AW:x=0;y+=h+1;h=0
            pl.append((f,x,y));x+=b+1;h=max(h,a)
        at=np.zeros((y+h+1,AW,4),np.uint8);m={}
        for f,x,y in pl:a,b=f[4].shape[:2];at[y:y+a,x:x+b]=f[4];m[f'{f[1]}{f[2]}_{f[3]}']=[x,y,b,a,f[5],f[6]]
        if k!='frsev':
            for i in range(8):
                for a,b in((0,1),(6,1),(7,1)):m[f'idle{i}_{a}']=m[f'idle{i}_{b}']
        b=io.BytesIO();Image.fromarray(at).save(b,'WEBP',quality=88,method=6);fc='data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',port(k)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,101])[1]).decode()
        out+="bossSet('%s',%s,'data:image/webp;base64,%s','%s');\n"%(k,json.dumps(m,separators=(',',':')),base64.b64encode(b.getvalue()).decode(),fc)
    if only:# портрети старі, їх обрав Даня: перемальовується лише постать
        o=open(HERE+'/../../boss/friends.js').read();fc={l.split("'")[1]:l.split("','")[-1] for l in o.splitlines()};out=''.join((l if l.split("'")[1] not in fc else l[:-len(l.split("','")[-1])]+fc[l.split("'")[1]])+'\n' for l in out.splitlines())
        out=''.join(l+'\n' for l in o.splitlines() if not any(l.startswith("bossSet('%s'"%k) for k in only))+out
    open(HERE+'/../../boss/friends.js','w').write(out);print(len(out)//1024,'КБ')
