from hum import *
# КОСТОПРАВ: кістяний хірург у рваній рясі, шість лап із гаками за спиною
O=dict(H=1.16,sp=.20,hr=A(.36,.34,.80),hl=A(-.34,.36,.92),ax=nr(A(.05,.35,.94)),a1=.33,a2=.34,le=.16)
def pose_(an,u):return pose(an,u,O)
def build(an,u):
    s=S();s.mat('bone','#c0b48e','#857450',.55,0,0,2,.007,24);s.mat('boned','#9a8a66','#5c4e34',.7,0,0,2,.008,24);s.mat('robe','#33274a','#181026',.95,0,0,4,.018,18);s.mat('robe2','#4a3764','#241a38',.95,0,0,4,.018,18);s.mat('ap','#7a5a42','#4a2e22',.7,0,0,5,.010,14);s.mat('blood','#6a1410','#3a0a08',.35,0,0,5,.006,18);s.mat('iron','#7c7c84','#4a4a52',.45,1,0,3,.006,18);s.mat('edge','#d0d4dc','#a8acb4',.25,1);s.mat('soul','#40f0c0','#18b890',.3,0,1.2,5,.008,20);s.mat('eye','#7affe0','#40ffd0',.3,0,1.6);s.mat('dark','#0a080c','#060408',.95);s.mat('gold','#a8843c','#6c4e1c',.4,1,0,3,.004,20);s.mat('st','#c8b890','#a89468',.9)
    d=pose_(an,u);d['gl']*=1;j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;ph=d['ph'];gl=d['gl'];dy=d['die']
    s.grp() # хребет
    for i in range(9):t=i/8;p=lerp(pel(0,-.05,.0),cu(0,-.05,.18),t);s.e(p,.040,'bone',.012);s.c(p,p+A(0,-.075,.02),.018,.006,'bone',.01)
    for i in range(6): # ребра
        z=.13-i*.052;w=.155-abs(i-2)*.013
        for g in(-1,1):s.chain([cu(0,-.055,z+.05),cu(g*w*.85,-.045,z+.045),cu(g*w,.05,z+.01),cu(g*w*.62,.130,z-.02),cu(g*.018,.150,z-.03)],.019,.014,'bone',.012)
    s.c(cu(0,.150,.12),cu(0,.150,-.10),.022,.014,'bone',.015)
    for g in(-1,1):s.chain([cu(0,.10,.155),cu(g*.10,.075,.17),cu(g*.20,-.0,.15)],.020,.024,'bone',.015);s.c(cu(g*.05,-.09,.13),cu(g*.13,-.08,.0),.045,.018,'boned',.02,.4,cu.d(0,1,0))
    if gl>.05:
        s.grp();r=.062*min(1.4,.75+gl*.25);s.e(cu(0,.02,.0),r,'soul')
        for i in range(6):a=i*1.05+ph;s.c(cu(0,.02,0),cu(cos(a)*.09,.02+sin(a*2)*.03,sin(a)*.10),.022,.004,'soul',.03)
    # ряса дзвоном, рвана знизу
    zf=.03 if not dy else .03
    def top(q):a=q*pi;return pel(sin(a)*.150,cos(a)*.115,.06)
    def bot(q):a=q*pi;R=.40+(.12*dy);return A(d['x']+sin(a)*R,d['y']+cos(a)*(R*.9)-d['sw']*1.1,zf)
    cloth(s,'robe',top,bot,21,5,.050,.036,.035,.045,ph if an in('idle','walk') else u*4,.20,.03,1)
    def top2(q):a=q*2.3;return pel(sin(a)*.165,cos(a)*.13,.075)
    def bot2(q):a=q*2.3;return pel(sin(a)*.27,cos(a)*.24-d['sw']*.5,-.40)
    cloth(s,'robe2',top2,bot2,13,3,.040,.022,.02,.035,1,.35,.03,2)
    # шкіряний фартух зі швами й плямами
    s.grp()
    for i in range(5):q=(i-2)/2;s.chain([ch(q*.10,.135,.06),pel(q*.13,.165,-.02),pel(q*.155,.235-d['sw']*.3,-.28),pel(q*.15,.285-d['sw']*.6,-.50-.04*noise(i,4))],.036,.028,'ap',.04,.75)
    for i,(x,z,r) in enumerate(((-.05,-.12,.05),(.07,-.26,.065),(-.02,-.36,.05),(.02,.0,.035))):s.e(pel(x,.205-z*.22,z),r,'blood',.05,.22,pel.d(0,1,.25))
    s.grp()
    for i in range(7):z=.02-i*.075;s.c(pel(-.022,.205-z*.22,z),pel(.026,.208-z*.22,z-.018),.007,.007,'st',.002)
    s.grp();s.t(pel(0,.0,.055),pel.d(0,.05,1),.168,.022,'ap',.01)
    for i in range(6): # інструменти на поясі
        a=-1.3+i*.52;b=pel(sin(a)*.185,cos(a)*.17,.05);L=.13+.05*(i%2);e=b+A(sin(a)*.02,cos(a)*.03,-L);s.grp();s.c(b,lerp(b,e,.45),.011,.010,'gold',.004);s.c(lerp(b,e,.45),e,.014 if i%2 else .008,.002,'edge',.004,.5,(cos(a),-sin(a),0))
    # плечі: черепи
    for g in(1,-1):
        f=cu.sub((g*.225,.0,.165),.0,g*.35,-g*.55);skull(s,f,'boned','dark',None,.92,.25);s.grp()
        for i in range(4):s.c(cu(g*(.15+i*.045),-.06,.19),cu(g*(.20+i*.075),-.15,.36-.03*i),.024,.003,'bone',.01)
    # лапи за спиною
    A0=key(u,0,0,.42,1,.62,-1,1,0) if an=='atk' else (key(u,0,0,.45,1,.75,1,1,.3) if an=='cast' else 0)
    for g in(-1,1):
        for i in range(3):
            w=sin(ph+i*1.3+(g>0)*.9)*.035 if an!='die' else 0;r=cu(g*.05,-.10,.12-i*.10);up=(.50-i*.27)+w+A0*(.16 if A0>0 else -.02);el=cu(g*(.44+i*.10+abs(A0)*.03),-.22+i*.05,up+.06);tp=cu(g*(.66+i*.09-(.22 if A0<0 else 0)),(.26+i*.06)+(.38 if A0<0 else -.12*A0),up-.34+(-.10 if A0<0 else .30*A0))
            if dy:el=lerp(el,A(g*(.45+i*.16),-.2+i*.25,.16),min(1,dy*1.3));tp=lerp(tp,A(g*(.72+i*.18),.1+i*.3,.04),min(1,dy*1.3))
            s.grp();m1=lerp(r,el,.5);s.c(r,m1,.036,.024,'bone',.015);s.c(m1,el,.024,.034,'bone',.015);s.e(el,.043,'boned',.02);s.c(el,el+nr(el-lerp(r,tp,.5))*.10,.022,.003,'bone',.015);w1=lerp(el,tp,.72);s.c(el,lerp(el,w1,.5),.030,.019,'bone',.012);s.c(lerp(el,w1,.5),w1,.019,.026,'bone',.012);s.grp();s.t(w1,nr(tp-el),.026,.010,'iron',.004)
            ax=nr(tp-el);sd=nr(np.cross(ax,A(0,0,1)));dn=nr(np.cross(sd,ax))*-1
            if i==0:s.chain([w1,w1+ax*.13-dn*.02,w1+ax*.24+dn*.03,w1+ax*.28+dn*.13,w1+ax*.22+dn*.21],.022,.004,'edge',.01,.45,sd)
            elif i==1:s.c(w1,w1+ax*.30,.040,.004,'edge',.004,.22,sd);s.c(w1,w1+ax*.06,.026,.022,'iron',.01)
            else:
                for q in(-1,0,1):s.chain([w1,w1+ax*.10+sd*q*.05,w1+ax*.19+sd*q*.045+dn*.05],.016,.003,'edge',.008)
    arms(s,j,'bone',dict(b=.62,joint='bone',glove='bone',claw=.06,clawm='bone',lax=None))
    for g in(1,-1): # рукави
        S0,E,H=j.arm[g];s.grp();a=nr(E-S0);s.c(S0,lerp(S0,E,.75),.082,.080,'robe',.03);e=lerp(S0,E,.8)
        for i in range(6):t=i*1.05;o=A(cos(t)*.06,sin(t)*.06,0);s.c(e+o*.8,e+o*1.2+A(0,-.02,-.10-.07*noise(i,g+3)),.032,.010,'robe',.02)
    # пилка-тесак із кісток
    H=j.arm[1][2]+nr(j.arm[1][2]-j.arm[1][1])*.05;ax=d['ax'];fw=nr(A(0,1,0)-ax*ax[1]) if abs(ax[1])<.9 else nr(A(0,0,-1)+ax*ax[2]);sd=np.cross(ax,fw);s.grp();s.c(H-ax*.20,H+ax*.24,.022,.026,'boned',.01);s.e(H-ax*.23,.038,'bone',.02)
    s.grp()
    for i in range(6):a=.24+i*.088;s.c(H+ax*a+fw*.055,H+ax*(a+.088)+fw*.06,.092,.095-.006*(i==5)*6,'iron',.01,.17,sd)
    for i in range(12):a=.21+i*.050;s.c(H+ax*a+fw*.13,H+ax*(a+.012)+fw*.205,.020,.002,'edge',.004,.4,sd)
    s.c(H+ax*.24-fw*.03,H+ax*.74-fw*.03,.026,.030,'bone',.01)
    # шия, череп із довгим дзьобом-маскою й кістяна корона
    s.grp()
    for i in range(3):s.e(lerp(cu(0,-.02,.2),hd(0,-.02,-.03),i/2),.037,'bone',.015)
    skull(s,hd,'bone','dark','eye',1.32,.12+.5*max(0,gl-1))
    s.grp()
    for i in range(9):a=(i-4)*.36;L=(.24-.022*abs(i-4))*(1 if i%2==0 else .72);b=hd(sin(a)*.115,-.02+cos(a)*.035,.135-.02*abs(sin(a)));s.c(b,b+hd.d(sin(a)*.12,-.05,L),.020,.003,'bone',.012)
    s.t(hd(0,-.005,.125),hd.d(0,.12,1),.118,.017,'gold',.006)
    for g in(-1,1):s.chain([hd(g*.11,-.03,.09),hd(g*.21,-.07,.12),hd(g*.28,.0,.05),hd(g*.27,.10,.0)],.034,.005,'boned',.02)
    def ct(q):return cu(q*.20,-.10,.17)
    def cb(q):return A(d['x']+q*.36,d['y']-.36-d['sw']*1.5-(.3*dy),.05)
    cloth(s,'robe',ct,cb,11,5,.045,.034,.03,.045,ph if an in('idle','walk') else u*3,.28,.04,5)
    return s
