# Кривавий замок: усе багряне, залізо, кістка й старе золото
import c5;from c5 import *
def g5(s):
    g4(s)
    for n,a in dict(mar=('#d8c4b4','#7a5a50',.45,0,0,2,.014,12),mar2=('#a07868','#4a2820',.5,0,0,2,.016,12),nav=('#74121c','#2c040a',.32,.6,0,4,.014,14),nav2=('#a01824','#40060e',.7,0,0,4,.016,16),go=('#e8b050','#8a4a1c',.22,1,0,3,.008,14),go2=('#a87434','#4a2410',.3,1,0,3,.010,14),cy=('#ff3a30','#c00810',.2,0,.9,5,.01,10),cy2=('#ffe0c0',None,.2,0,.98),br=('#26060a','#0a0103',.4,.2,0,5,.022,12),br2=('#4c0c14','#1a0408',.36,.3,0,5,.018,14),por=('#e8d4c4','#a07c70',.25,0,.05,5,.005,20),vel=('#8a1420','#3a060c',.7,0,0,4,.014,16),void=('#020000',None,1),pus=('#ff3a30','#c00810',.2,0,.9,5,.01,10),rot=('#26060a','#0a0103',.4,.2,0,5,.022,12),rot2=('#4c0c14','#1a0408',.36,.3,0,5,.018,14),fea5=('#b81c28','#400810',.6,0,0,8,.014,20),irn=('#4a4048','#1c161c',.3,.9,0,4,.012,16)).items():s.mat(n,*a)
c5.g5=g5
def chain_(s,P,r=.035):
    P=spl(P,14);s.grp()
    for i in range(0,len(P)-1,1):
        d=nr(P[i+1]-P[i]);u=nr(np.cross(d,A(.2,1,.1)));s.t((P[i]+P[i+1])/2,u if i%2 else nr(np.cross(d,u)),r*1.5,r*.45,'irn',.004)
def blade(s,H,v,L,w=.16):
    v=nr(v);u=nr(np.cross(v,A(0,1,0)));s.grp();s.c(H+v*.2,H+v*L,w,.01,'irn',.01,.22,(0,1,0));s.grp();s.c(H+v*.3+A(0,.045,0),H+v*L*.86+A(0,.02,0),.035,.008,'cy',.006)
    s.grp();[s.c(H+v*(.35+k*.24),H+v*(.22+k*.24)+u*g*(w+.14-.012*k),.05,.006,'irn',.01,.4,(0,1,0)) for k in range(int(L/.3)) for g in(-1,1)];s.grp();s.c(H+v*.18-u*.34,H+v*.18+u*.34,.055,.055,'go2',.01);[s.e(H+v*.18+u*g*.36,.075,'cy',.01) for g in(-1,1)];s.c(H-v*.38,H+v*.18,.045,.045,'br2');s.e(H-v*.42,.08,'go',.01)
def skul(s,p,r):
    s.grp();s.e(p,r,'mar',.01);s.c(p+A(0,r*.3,-r*.7),p+A(0,r*.35,-r*1.15),r*.55,r*.4,'mar',.02);s.grp();[s.e(p+A(g*r*.38,r*.82,-r*.05),r*.27,'void') for g in(-1,1)]
def lord():# останній бос: велетень у порожніх латах, чотири руки, крила з лез, вінець
    O=dict(H=1.5,sp=.46,b=1.5,le=.10,hr=A(.86,.42,.62),hl=A(-.90,.40,.66),a1=.44,a2=.44,nh=.12);s=c5.hollow();d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,hd=j.pel,j.ch,j.cu,j.hd
    for g in(-1,1):
        # крила: кістка й леза
        for L,up,n in((2.3,.55,13),(1.9,.05,10)):
            b=cu(g*.22,-.34,.05);P=spl([b,b+A(g*L*.30,-.35,L*(.35+up)),b+A(g*L*.72,-.55,L*(.42+up)),b+A(g*L*1.02,-.5,L*(.10+up*.8))],7);s.grp();s.chain(P,.13,.035,'br2',.03);[s.c(P[i],P[i]+A(g*.05,.02,.26),.045,.004,'mar',.01) for i in range(3,len(P),3)]
            for i in range(n):
                t=(i+1)/n;p=P[min(len(P)-1,int(t*(len(P)-1)))];l=L*(.42+.42*t);v=nr(A(g*(.10+.7*t),-.04,-1+.5*t));s.grp();s.c(p,p+v*l,.085,.008,'irn' if i%3 else 'nav',.01,.25,(0,1,0));s.c(p+v*l*.55+A(0,.03,0),p+v*l*.96+A(0,.02,0),.028,.006,'cy',.004)
        # друга пара рук із мечами
        a=cu(g*.50,-.06,-.12);e=a+A(g*.62,.10,.10);h=e+A(g*.36,.40,.42);s.grp();s.chain(spl([a,(a+e)/2+A(0,0,.12),e],5),.17,.13,'nav',.03);s.chain(spl([e,(e+h)/2+A(g*.05,0,0),h],5),.14,.09,'nav',.03);s.grp();s.e(e,.17,'irn',.02);s.c(e,e+A(g*.34,-.05,.10),.09,.006,'mar',.01);s.t((e+h)/2,h-e,.14,.03,'go',.01);s.t(e*.25+h*.75,h-e,.12,.025,'go',.01);s.grp();s.e(h,.12,'br2',.02);blade(s,h,A(g*.22,.05,1),1.95,.17)
        # наплічники в три шари
        for k in range(4):s.grp();s.c(cu(g*(.40+.10*k),.02,.30-.11*k),cu(g*(.70+.05*k),.02,.20-.13*k),.20-.02*k,.13-.015*k,'nav2' if k%2 else 'irn',.02);s.t(cu(g*(.66+.05*k),.03,.21-.13*k),cu.d(g,0,-.2),.13-.012*k,.016,'go',.006)
        skul(s,cu(g*.56,.24,.16),.13)
        [s.chain(spl([hd(g*(.17+.02*k),.02,.05-.03*k),hd(g*(.42+.05*k),.06,.10-.16*k),hd(g*(.56+.03*k),.10,.36-.30*k)],6),.055-.006*k,.006,'mar',.01) for k in range(3)]
        chain_(s,[cu(g*.42,.30,-.02),ch(g*.44,.52,-.10),pel(g*.26,.52,.05)]);chain_(s,[cu(g*.30,.32,.06),ch(g*.20,.60,-.24),pel(g*.05,.56,.02)])
    # пояс із черепів і роздертий плащ спереду
    for k in range(7):a=(k-3)*.36;skul(s,pel(sin(a)*.42,.20+cos(a)*.24,.02),.085)
    for k in range(9):
        a=(k-4)*.22;p=pel(sin(a)*.44,.16+cos(a)*.26,-.10);L=.62+.34*noise(k,3);s.grp();s.chain(spl([p,p+A(sin(a)*.10,.09,-L*.5),p+A(sin(a)*.22,.05,-L)],6),.095,.018,'vel' if k%2 else 'nav',.02)
        if k%2:s.grp();s.chain([p+A(0,.09,-.12),p+A(sin(a)*.08,.13,-L*.4)],.014,.01,'go',.004)
    # шипи й золоті обручі на щупальцях, високий вінець
    for i in range(17):
        a=(i-8)*.24
        for q in(.45,.7,.9):p=A(sin(a)*(.24+.95*q),.02-.1*cos(a)+.4*q*noise(i,2),1.0-q*.95);s.grp();s.c(p,p+A(sin(a)*.10,.26,.10),.05,.004,'mar2',.01)
    H=hd(0,-.02,.30);s.grp();s.t(H,A(0,-.1,1),.235,.045,'go',.01)
    for k,a in enumerate(np.linspace(-2.7,2.7,13)):h=.62 if k==6 else .42 if k%2==0 else .24;s.grp();s.c(H+A(sin(a)*.23,cos(a)*.21,0),H+A(sin(a)*.34,cos(a)*.26-.05,h),.045,.004,'go' if k%2==0 else 'mar',.01,.6);s.e(H+A(sin(a)*.24,cos(a)*.235,.02),.028,'cy',.004)
    C=(ch(0,.02,.16)+cu(0,.02,-.02))/2;s.grp();s.e(C+A(0,.16,0),.15,'cy',.03);s.e(C+A(0,.22,.03),.07,'cy2',.02);[s.chain(spl([C+A(cos(a)*.12,.18,sin(a)*.12),C+A(cos(a+.3)*.26,.24,sin(a+.3)*.26),C+A(cos(a)*.38,.20,sin(a)*.38)],5),.020,.008,'cy',.004) for a in np.linspace(0,TAU,10)[:-1]];return s
def warden2():
    s=c5.warden();O=dict(H=1.36,sp=.34,b=1.25,le=.04,hr=A(.52,.34,.98),hl=A(-.56,.30,.98),nh=.12,ax=nr(A(.05,.1,1)));d=pose('idle',.1,O);j=J(d,O);pel,ch,cu=j.pel,j.ch,j.cu
    for g in(-1,1):
        for k in range(3):s.grp();s.c(cu(g*(.32+.08*k),.02,.22-.10*k),cu(g*(.58+.04*k),0,.12-.13*k),.17-.02*k,.11,'irn' if k%2 else 'nav',.02);s.t(cu(g*(.55+.04*k),.02,.13-.13*k),cu.d(g,0,-.2),.115,.014,'go',.006)
        chain_(s,[cu(g*.30,.28,.02),ch(g*.28,.46,-.2),pel(g*.06,.42,.02)],.03);chain_(s,[cu(g*.52,.05,-.1),A(g*.80,.25,.95),pel(g*.34,.30,-.35)],.03)
        s.grp();[s.c(cu(g*(.40+.08*k),-.05,.30),cu(g*(.52+.15*k),-.12,.74-.08*k),.05,.004,'mar',.01) for k in range(4)]
    s.grp();[s.c(ch(0,.24,.12-.12*k)-A(.2-.03*k,0,0),ch(0,.24,.12-.12*k)+A(.2-.03*k,0,0),.045,.045,'irn',.01) for k in range(3)];s.grp();s.e(ch(0,.30,.05),.07,'cy',.01);[skul(s,pel(sin(a)*.32,.14+cos(a)*.2,.02),.07) for a in np.linspace(-1,1,5)]
    for k in range(7):a=(k-3)*.26;p=pel(sin(a)*.36,.14+cos(a)*.22,-.1);s.grp();s.chain(spl([p,p+A(sin(a)*.1,.08,-.35),p+A(sin(a)*.18,.05,-.62-.2*noise(k,4))],5),.08,.016,'vel' if k%2 else 'nav2',.02)
    return s
def seraf2():
    s=c5.seraf();O=dict(H=1.24,sp=.18,b=.66,le=-.02,hr=A(.58,.32,1.20),hl=A(-.60,.26,1.36),nh=.13,ax=nr(A(.05,.1,1)));d=pose('idle',.1,O);j=J(d,O);pel,ch,cu=j.pel,j.ch,j.cu;s.grp();s.c(ch(0,.02,0),cu(0,.02,-.02),.165,.20,'go2',.03);[s.t(ch(0,.02,.02+.08*k),A(0,0,1),.175+.01*k,.012,'go',.005) for k in range(3)];s.grp();s.e(ch(0,.21,.14),.05,'cy',.01);[s.c(ch(0,.20,.14),ch(cos(a)*.17,.17,.14+sin(a)*.17),.016,.003,'go',.004) for a in np.linspace(0,TAU,13)[:-1]]
    for g in(-1,1):s.grp();[s.c(cu(g*(.16+.05*k),0,.08-.05*k),cu(g*(.32+.05*k),0,.10-.08*k),.09,.03,'go' if k%2 else 'go2',.01,.5) for k in range(3)];chain_(s,[cu(g*.24,.1,0),pel(g*.34,.24,.1),pel(g*.12,.28,-.02)],.018)
    return s
AC=dict(warden=(warden2,150,1.25),seraf=(seraf2,150,1.35),lord=(lord,150,1.35),knight=(knight,130,1.05),hound=(hound,126,.8),star=(star,126,1.0),mourn=(mourn,130,1.15),mirr=(mirr,130,1.15),bellk=(bellk,124,1.1),cross=(cross5,90,1.35),angel=(angel,90,1.05),colm=(lambda:colm(0),72,.8))
def job(n):
    import base64
    f,sc,dr=AC[n];W,H=1500,1240;r=R3(3);im=finish(r.go(f().text(W,H,W/2,H*.84,sc,dr),W,H));ys,xs=np.nonzero(im[...,3]);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;q=im[y0:y1,x0:x1];print(n,q.shape,flush=True)
    return n,['data:image/png;base64,'+base64.b64encode(cv2.imencode('.png',cv2.cvtColor(q,cv2.COLOR_RGBA2BGRA))[1]).decode(),int(x0-W/2),int(y0-H*.84)]
if __name__=='__main__':
    import json,sys,os,time
    t=time.time();L=sys.argv[1:] or list(AC);F='/tmp/sp5b.json';DD=json.load(open(F)) if os.path.exists(F) else {}
    for n in L:
        k,v=job(n);DD[k]=v;json.dump(DD,open(F,'w'));import base64;open(f'/tmp/b_{n}.png','wb').write(base64.b64decode(v[0].split(',')[1]))
    print(time.time()-t)
