# Нові люди таборів: кожен зі своєю постаттю й річчю. І велика арка для ритуалу.
import json,io,base64,sys,cv2
import m5
from m5 import *
from p5 import P_,bricks,HV,CA
from multiprocessing import Pool
from PIL import Image
def folk(c,an='idle',u=0):
    k=c.get('k',1);O=dict(H=c.get('H',1.1),sp=c.get('sp',.20),b=c.get('b',1.0),le=c.get('le',.05),nh=.14,hr=A(*c.get('hr',(.34,.32,1.05))),hl=A(*c.get('hl',(-.30,.20,.82))),ax=nr(A(.02,.06,1)));PAL[0]={};s=S();g4(s)
    for n,v in dict(c1=c['c1'],c2=c['c2'],skn=c.get('skn','#c08a64'),hai=c.get('hai','#5a3a22'),m1=c.get('m1','#8a6a40')).items():
        h=v.lstrip('#');d='#%02x%02x%02x'%tuple(int(int(h[i:i+2],16)*.55) for i in(0,2,4));s.mat(n,v,d,.85 if n!='m1' else .5,.0 if n!='m1' else c.get('me',.3),0,8 if n=='hai' else 4,.012,16)
    s.mat('mar2','#e0d8d0','#a098a0',.6,0,0,8,.012,18)
    d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;b=c.get('b',1.0);legs(s,j,'c2',dict(b=.85*b,joint='c2',boot='hut',trim='m1'))
    if c.get('gown',1):gown(s,d,pel,cu,'c1','c2',c.get('gw',.26),1,c.get('gl',.6))
    arms(s,j,'c1',dict(b=.82*b,joint='c1',glove='skn',trim='m1'));s.grp();s.c(pel(0,0,0),cu(0,0,0),.15*b,.17*b,'c1',.05)
    if c.get('belly'):s.grp();s.e(pel(0,.08,.12),.20*b,'c1',.08)
    s.grp();s.t(pel(0,0,.04),pel.d(0,.1,1),.165*b,.03,'hut',.01)
    if c.get('apron'):s.grp();s.c(cu(0,.14*b,-.05),pel(0,.19*b,-.35),.12,.15,'m1',.03,.25,(0,1,0))
    if c.get('scarf',1):s.grp();s.t(cu(0,.02,.12),cu.d(0,.15,1),.115,.045,'c2',.02);s.chain(spl([cu(.06,.12,.10),cu(.09,.19,-.05),cu(.08,.18,-.25)],4),.04,.025,'c2',.01)
    s.grp();s.c(hd(0,0,.04),hd(0,.03,-.05),.098*k,.08*k,'skn',.03);s.grp();s.e(hd(0,.108,-.012),.016*(1.4 if c.get('nose') else 1),'skn',.02);s.grp();[s.c(hd(g*.02,.108,.052),hd(g*.055,.092,.050),.011,.008,'hai',.004) for g in(-1,1)];s.grp();[s.e(hd(g*.036,.097,.026),.014,c.get('eye','dark')) for g in(-1,1)]
    B=c.get('beard')
    if B:s.grp();[s.chain(spl([hd(x,.07,-.05),hd(x*1.1,.12,-.13),hd(x*.6,.12,-.13-B)],4),.032,.010,'hai',.02) for x in np.linspace(-.07,.07,5)];s.chain([hd(-.05,.10,-.035),hd(0,.118,-.03),hd(.05,.10,-.035)],.018,.018,'hai',.01)
    hr=c.get('hair')
    if hr:s.grp();s.c(hd(0,-.02,.09),hd(0,-.05,.0),.105,.10,'hai',.03);s.cut(hd(0,.15,.0),hd(0,.14,-.05),.09,.08,'skn',.0) if 0 else 0
    if hr=='long':[s.chain(spl([hd(x,-.06,.05),hd(x*1.3,-.09,-.12),cu(x*1.2,-.16,-.12)],4),.04,.015,'hai',.02) for x in np.linspace(-.09,.09,6)]
    if hr=='tails':[s.chain(spl([hd(g*.09,-.02,.06),hd(g*.17,-.02,.04),hd(g*.18,.0,-.16)],4),.035,.015,'hai',.02) for g in(-1,1)]
    if hr=='bun':s.grp();s.e(hd(0,-.08,.17),.055,'hai')
    h=c.get('hat')
    if h=='hood':s.grp();s.c(hd(0,-.02,.10),hd(0,-.03,.02),.118,.125,'c2',.03);s.cut(hd(0,.16,.01),hd(0,.14,-.05),.085,.08,'dark',.02)
    if h=='wide':s.grp();s.c(hd(0,0,.115),hd(0,0,.135),.235,.225,'m1',.02,.14,(0,0,1));s.c(hd(0,0,.12),hd(0,-.01,.24),.105,.07,'m1',.02);s.t(hd(0,0,.14),hd.d(0,0,1),.103,.014,'c2')
    if h=='cap':s.grp();s.c(hd(0,-.01,.10),hd(0,-.02,.15),.112,.09,'m1',.03);s.t(hd(0,0,.09),hd.d(0,-.1,1),.108,.026,'c2',.01)
    if h=='fur':s.grp();s.c(hd(0,-.01,.10),hd(0,-.02,.17),.12,.10,'hai',.03);s.t(hd(0,0,.085),hd.d(0,-.1,1),.115,.045,'lin',.02)
    if h=='jest':s.grp();s.c(hd(0,-.01,.09),hd(0,-.02,.14),.113,.09,'c2',.03);[(s.chain(spl([hd(g*.05,-.01,.14),hd(g*.17,0,.24),hd(g*.26,.03,.13)],5),.055,.02,'c1' if g>0 else 'm1',.02),s.e(hd(g*.27,.03,.11),.028,'au')) for g in(-1,1)]
    if h=='chef':s.grp();s.c(hd(0,0,.09),hd(0,0,.17),.095,.10,'white',.02);[s.e(hd(cos(a)*.07,sin(a)*.06,.22),.065,'white',.03) for a in np.linspace(0,TAU,7)[:-1]]
    if h=='crown':s.grp();s.t(hd(0,0,.10),hd.d(0,-.1,1),.10,.02,'au');[s.c(hd(cos(a)*.10,sin(a)*.09,.10),hd(cos(a)*.12,sin(a)*.11,.19),.02,.003,'au') for a in np.linspace(0,TAU,9)[:-1]]
    if h=='leaf':s.grp();[s.c(hd(cos(a)*.08,sin(a)*.08,.10),hd(cos(a)*.20,sin(a)*.20,.13+.05*(i%2)),.045,.006,'c2',.01,.3,(0,0,1)) for i,a in enumerate(np.linspace(0,TAU,12)[:-1])]
    if h=='horn':[s.chain(spl([hd(g*.07,0,.12),hd(g*.18,-.02,.24),hd(g*.13,-.02,.38),hd(g*.24,0,.46)],5),.03,.008,'bo',.01) for g in(-1,1)]
    if h=='turb':[s.t(hd(0,-.01,.10+.035*i),hd.d(.15*(i%2),-.1,1),.112-.012*i,.033,'m1' if i%2 else 'c2',.02) for i in range(4)]
    if c.get('patch'):s.grp();s.c(hd(-.055,.095,.028),hd(-.02,.106,.026),.024,.024,'dark');s.t(hd(0,0,.045),hd.d(.2,0,1),.10,.008,'dark')
    if c.get('wing'):[wing(s,cu(g*.08,-.14,.02),g,c['wing'],.35,7,'white') for g in(-1,1)]
    H=j.arm[1][2];K=j.arm[-1][2];i=c.get('it');st=lambda a,b_,r=.024,m='hut':(s.grp(),s.c(H-A(0,0,a),H+A(0,0,b_),r,r*.9,m,.01))
    if i=='rod':st(.5,.3);s.chain(spl([H+A(0,0,.3),H+A(.1,.35,.8),H+A(.2,.9,1.0)],5),.02,.006,'hut');s.chain([H+A(.2,.9,1.0),H+A(.2,.9,.1)],.004,.004,'lin')
    if i=='candle':s.grp();s.c(H,H+A(0,0,.22),.035,.03,'white');s.e(H+A(0,0,.29),.035,'sun2')
    if i=='marot':st(.15,.42);s.e(H+A(0,0,.50),.075,'skn');s.c(H+A(0,0,.52),H+A(0,0,.66),.08,.01,'c2')
    if i=='shov':st(.95,.45);s.grp();s.c(H+A(0,0,.45),H+A(0,.02,.78),.12,.07,'stone2',.02,.25,(0,1,0))
    if i=='spear':st(.95,.75);s.c(H+A(0,0,.75),H+A(0,0,1.05),.055,.004,'bo',.01,.35)
    if i=='pick':st(.75,.35);s.grp();s.chain(spl([H+A(-.26,0,.24),H+A(0,0,.38),H+A(.26,0,.24)],5),.03,.02,'stone2')
    if i=='frog':s.grp();s.e(H+A(0,.05,.10),.10,'c2',.03);[s.e(H+A(g*.05,.10,.18),.032,'bo') for g in(-1,1)];[s.e(H+A(g*.05,.13,.185),.014,'dark') for g in(-1,1)]
    if i=='hive':s.grp();[s.t(H+A(0,.05,-.05+.07*q),A(0,0,1),.12-.018*abs(q-1.5),.045,'au2',.02) for q in range(5)]
    if i=='staff':st(.95,.50);s.grp();s.chain(spl([H+A(0,0,.5),H+A(.12,0,.68),H+A(-.05,0,.80),H+A(-.02,0,.62)],6),.03,.015,'hut')
    if i=='spy':s.grp();s.c(H,H+A(.05,.42,.12),.035,.055,'au');s.t(H+A(.05,.42,.12),A(.1,1,.3),.055,.014,'au2')
    if i=='wind':s.grp();C=H+A(.05,.12,.10);[s.c(C+A(*a),C+A(*b_),.028,.028,'hut') for a,b_ in(((-.22,0,-.28),(.22,0,-.28)),((-.22,0,.28),(.22,0,.28)),((-.22,0,-.28),(-.22,0,.28)),((.22,0,-.28),(.22,0,.28)),((0,0,-.28),(0,0,.28)),((-.22,0,0),(.22,0,0)))];s.grp();s.c(C-A(.1,.01,0),C+A(.1,-.01,0),.17,.17,'iris',.0,.08,(0,1,0))
    if i=='scr':s.grp();s.c(H+A(-.16,.05,0),H+A(.16,.05,0),.05,.05,'bo');s.grp();s.c(H+A(0,.09,-.05),H+A(0,.12,-.42),.14,.14,'white',.01,.12,(0,1,0))
    if i=='helm':s.grp();C=H+A(0,.12,.05);s.t(C,A(0,1,.1),.28,.03,'hut');[s.c(C,C+A(cos(a)*.38,0,sin(a)*.38),.018,.02,'hut') for a in np.linspace(0,TAU,9)[:-1]]
    if i=='cands':s.grp();s.c(H+A(-.26,.1,.04),H+A(.26,.1,.04),.09,.09,'au2',.01,.25,(0,0,1));[(s.c(H+A(x,.1,.05),H+A(x,.1,.22+.05*(q%2)),.028,.025,'white'),s.e(H+A(x,.1,.29+.05*(q%2)),.026,'sun2')) for q,x in enumerate((-.22,-.07,.08,.22))]
    if i=='pot':s.grp();s.c(H+A(0,.12,-.08),H+A(0,.12,.10),.17,.18,'stone2',.03);s.t(H+A(0,.12,.12),A(0,0,1),.17,.022,'stone');s.e(H+A(0,.12,.10),.13,'au2',.02);s.grp();s.c(H+A(.05,.12,.1),H+A(.22,.16,.5),.018,.018,'hut')
    if i=='hamm':st(.55,.25);s.grp();s.c(H+A(-.16,0,.30),H+A(.16,0,.30),.10,.10,'stone2',.01)
    if i=='keyr':s.grp();s.t(H+A(0,.05,-.10),A(1,.2,0),.12,.015,'au');[(s.c(H+A(.0,.05+.05*q,-.20),H+A(0,.05+.07*q,-.44),.016,.014,'au'),s.c(H+A(0,.05+.07*q,-.40),H+A(0,.12+.07*q,-.40),.014,.014,'au')) for q in(-1,0,1)]
    if i=='lant':s.grp();s.c(K+A(0,.02,-.12),K+A(0,.02,-.34),.07,.075,'sun2',.01);[s.t(K+A(0,.02,z),A(0,0,1),.08,.016,'stone2') for z in(-.10,-.36)]
    if c.get('small'):q=c['small'];D(s,lambda p:p*q if p[2]<1.05 else A(p[0]*q*1.22,p[1]*q*1.22,1.05*q+(p[2]-1.05)*q*1.12))
    return s
R=dict(
 nb0=dict(c1='#5a6a5a',c2='#3a4438',hai='#8a8478',beard=.12,hat='wide',m1='#8a7448',it='rod',le=.12,nose=1),
 nb1=dict(c1='#7a5a6a',c2='#4a3444',hai='#a8703a',hair='tails',it='candle',small=.72,scarf=0,skn='#e0b490'),
 nb2=dict(c1='#7a1c2a',c2='#c8a040',hai='#3a2418',hat='jest',m1='#3a4a8a',it='marot',le=.0,b=.9),
 nb3=dict(c1='#4a3a34',c2='#2a2422',hai='#1a1614',beard=.05,hat='cap',m1='#5a4434',it='shov',b=1.2,belly=1,gown=0,skn='#a07050'),
 nb4=dict(c1='#c8c0b4',c2='#7a8a9a',hai='#d8d0c8',hat='fur',it='spear',b=1.1,skn='#c89a78',beard=.08),
 nb5=dict(c1='#8ab0d0',c2='#d8e8f4',hai='#e8f0f8',hair='long',hat='crown',it='pick',b=.8,skn='#dcc8c0',gl=1),
 nb6=dict(c1='#4a6030',c2='#6a8a3a',hai='#7a8a4a',beard=.30,hat='leaf',it='frog',le=.18,skn='#9a9a6a'),
 nb7=dict(c1='#d8a840',c2='#5a3a1c',hai='#c8702a',hair='long',hat='wide',m1='#d8c08a',it='hive',b=.85,skn='#e0b088'),
 nb8=dict(c1='#6a5a34',c2='#5a7a34',hai='#6a4a24',hair='short',hat='horn',it='staff',small=.70,scarf=0,skn='#c89a70'),
 nb9=dict(c1='#3a4a6a',c2='#a04a34',hai='#d8d4cc',beard=.20,hat='cap',m1='#2a3450',it='spy',le=.14,skn='#a8704c',patch=1),
 nb10=dict(c1='#8a4a5a',c2='#d8a878',hai='#2a1a18',hat='turb',m1='#d8c8a0',it='wind',b=.95,skn='#9a6440',belly=1),
 nb11=dict(c1='#c8a878',c2='#6a2a34',hai='#e8e0d0',beard=.26,hat='hood',it='scr',le=.16,b=.85,skn='#8a5c3c'),
 nb12=dict(c1='#2a3a4a',c2='#b03028',hai='#c86a2a',beard=.16,hat='wide',m1='#2a2024',it='helm',b=1.25,belly=1,gown=0,skn='#c8906c'),
 nb13=dict(c1='#5a2a30',c2='#3a1a20',hai='#e8d8b8',hair='bun',it='cands',le=.14,b=.8,skn='#d8b498',gl=.9),
 nb14=dict(c1='#f0e8e0',c2='#d8b870',hai='#f0d890',hair='short',small=.68,wing=.62,scarf=0,skn='#ecc8a8',it='lant'),
 n5h=dict(c1='#8a5a40',c2='#e8dcc8',hai='#a04a28',hair='bun',hat='chef',m1='#e8e0d0',apron=1,it='pot',b=1.1,belly=1,skn='#dca880'),
 n5s=dict(c1='#7a7e88',c2='#5a1c24',hai='#3a3a40',hat='hood',m1='#c89a40',me=.8,it='hamm',b=1.3,gown=0,skn='#14080c',eye='sun2',apron=1),
 n5c=dict(c1='#3a2430',c2='#a02838',hai='#1c1218',hair='long',m1='#c8a040',it='keyr',b=.82,skn='#d8ac94',lant=1))
def ringa(on):# велика арка: кам'яне коло, дев'ять гнізд для сердець
    def f(s):
        C=A(0,0,2.75);rx,rz=1.72,2.28
        for i in range(40):
            a=i*TAU/40;p=C+A(cos(a)*rx,0,sin(a)*rz)
            if p[2]<.3:continue
            s.grp();n=nr(A(cos(a)/rx,0,sin(a)/rz));t=nr(np.cross(n,A(0,1,0)));s.c(p-t*.13,p+t*.13,.30+.05*noise(i,2),.29,'stone2' if i%2 else 'stone',.03)
        s.grp();P=[C+A(cos(a)*(rx-.22),.18,sin(a)*(rz-.22)) for a in np.linspace(-1.1,pi+1.1,31)];s.chain(P,.045,.045,'au',.01)
        for k in range(9):
            a=-.62+k*(pi+1.24)/8;p=C+A(cos(a)*(rx+.03),.30,sin(a)*(rz+.03));s.grp();s.t(p,A(0,1,0),.22,.05,'au',.01);s.e(p+A(0,-.02,0),.15,'cy' if on else 'br2',.01);n=nr(A(cos(a)/rx,0,sin(a)/rz));s.grp();s.c(p+n*.24,p+n*(.85 if k==4 else .60),.12,.008,'irn' if k%2 else 'bo',.02);[s.c(p+n*.2+A(0,-.1,0),p+n*.45+np.cross(n,A(0,1,0))*g*.22,.05,.006,'bo',.01) for g in(-1,1)]
        for g in(-1,1):s.grp();[s.c(A(g*(1.35+.28*k),.05,0),A(g*(1.35+.28*k),.05,.95-.22*k),.30,.26,'stone2' if k%2 else 'stone',.03) for k in range(3)];skul(s,A(g*1.55,.42,.85),.19);chain_(s,[C+A(g*1.5,.3,-1.0),C+A(g*2.1,.4,-1.8),A(g*2.5,.4,.15)],.045)
        s.grp();s.c(A(-1.3,.25,.06),A(1.3,.25,.06),.55,.55,'stone',.03,.25,(0,0,1));s.grp();s.c(A(-1.1,.75,.0),A(1.1,.75,.0),.38,.38,'stone2',.03,.25,(0,0,1))
    return f
def bowl(on):
    def f(s):
        s.grp();s.c(A(0,0,0),A(0,0,.16),.42,.34,'stone',.02);[s.chain(spl([A(cos(a)*.32,sin(a)*.32,.1),A(cos(a)*.16,sin(a)*.16,.5),A(cos(a)*.42,sin(a)*.42,.95)],5),.06,.03,'bo',.01) for a in(.5,2.6,4.7)];s.grp();s.c(A(0,0,.72),A(0,0,.95),.18,.42,'irn',.02);s.t(A(0,0,.96),A(0,0,1),.42,.04,'au')
        for k in range(3):a=k*TAU/3+.3;s.grp();s.e(A(cos(a)*.17,sin(a)*.17,1.06),.16,'cy' if on else 'br2',.05)
    return f
PRO=dict(rg50=(P_(ringa(0)),40,pi/2),rg51=(P_(ringa(1)),40,pi/2),bw50=(P_(bowl(0)),38,.785),bw51=(P_(bowl(1)),38,.785))
def job(a):
    k,i,d=a
    global RR
    try:RR
    except NameError:RR=R3(2)
    if k in PRO:f,sc,dr=PRO[k];W,H,oy=640,640,520;im=finish(RR.go(f().text(W,H,W/2,oy,sc,dr),W,H))
    else:sc=44;W=H=300;oy=234;im=finish(RR.go(folk(R[k],'idle',i/8).text(W,H,W/2,oy,sc,d*pi/4),W,H))
    im=im.copy();y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;return k,i,d,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy)
def atl(o,AW,q=86):
    o.sort(key=lambda f:-f[3].shape[0]);x=y=h=0;pl=[]
    for f in o:
        a,b=f[3].shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        pl.append((f,x,y));x+=b+1;h=max(h,a)
    at_=np.zeros((y+h+1,AW,4),np.uint8);m={}
    for f,x,y in pl:a,b=f[3].shape[:2];at_[y:y+a,x:x+b]=f[3];m[f[0] if f[0] in PRO else f'idle{f[1]}_{f[2]}']=[x,y,b,a,f[4],f[5]]
    im=Image.fromarray(at_);b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return m,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),at_
def port(k):
    c=R[k];sc=230*(1.25 if c.get('small') else 1);z=(1.62+(c.get('H',1.1)-1.1))*(c['small']*1.06 if c.get('small') else 1);W=180;dr=1.32;r=R3(3);im=finish(r.go(folk(c,'idle',.1).text(W,W,90,90+z*sc*.80,sc,dr),W,W));Y,X=np.mgrid[0:W,0:W];d=np.clip(1-np.hypot(X-80,Y-70)/130,0,1)[...,None];bg=(np.array([20,18,26])+np.array([90,72,60])*d**1.5).astype(np.uint8);r.p.kill()
    return np.where(im[...,3:]>0,im[...,:3],bg)
if __name__=='__main__':
    if sys.argv[1]=='pv':
        with Pool(2) as p:o=p.map(job,[(k,0,1) for k in R]+[(k,0,0) for k in PRO],chunksize=1)
        C=np.zeros((560,1500,3),np.uint8)+np.uint8([70,60,56]);x=0;y=130;h=0
        for f in o:
            a,b=f[3].shape[:2]
            if x+b>1500 or f[0]=='rg50':x=0;y=560
            t=C[y-a:y,x:x+b];t[f[3][...,3]>0]=f[3][...,:3][f[3][...,3]>0];x+=b+4
        L=np.hstack([cv2.resize(port(k),(82,82),interpolation=cv2.INTER_AREA) for k in R]);C[140:222,0:L.shape[1]]=L;Image.fromarray(C).save('/tmp/nb.png');sys.exit()
    with Pool(2) as p:o=p.map(job,[(k,i,d) for k in R for i in range(8) for d in(1,2)]+[(k,0,0) for k in PRO],chunksize=4)
    out=''
    from p5 import bossfr
    G_=[]
    for i,k in enumerate(('mb1','mb2','king','grimar','mord','stuj','toad','blekota','poloz','scarab','blind','keeper','klu','mirk')):
        q=bossfr(k);K=96/max(q.shape[0],q.shape[1]*.75);q=cv2.resize(q,None,fx=K,fy=K,interpolation=cv2.INTER_AREA).astype(np.float32);l=q[...,:3].mean(2,keepdims=True);q[...,:3]=np.clip(l*.95*np.array([.86,.95,1.12])+q[...,:3]*.22+26,0,255);q[...,3]=(q[...,3]>110)*255;q=q.astype(np.uint8);PRO[f'gho{i}']=0;G_.append((f'gho{i}',0,0,q,-q.shape[1]//2,-q.shape[0]))
    m,src,_=atl([f for f in o if f[0] in PRO]+G_,1000);out+="nbProps(%s,'%s');\n"%(json.dumps(m,separators=(',',':')),src)
    for k in R:
        m,src,_=atl([f for f in o if f[0]==k],900)
        for i in range(8):
            for a,b in((0,1),(3,2),(4,2),(5,2),(6,1),(7,1)):m[f'idle{i}_{a}']=m[f'idle{i}_{b}']
        fc='data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',port(k)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,86])[1]).decode();out+="bossSet('%s',%s,'%s','%s');\n"%(k,json.dumps(m,separators=(',',':')),src,fc)
    open('/home/claude/gc2/boss/nb.js','w').write(out);print(len(out)//1024)
