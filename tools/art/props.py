import json,cv2,sys
from c2 import *
import random
from math import sqrt
def base(s):
    mats(s);s.mat('hull','#4a3a30','#241a18',.9,0,0,1,.030,14);s.mat('hull2','#5e4a3a','#33261f',.9,0,0,1,.026,16);s.mat('sail','#8c98ac','#4c5870',.95,0,0,4,.02,10);s.mat('stone','#5a6478','#2c3448',.9,0,0,3,.03,10);s.mat('stone2','#6e7890','#3a4460',.9,0,0,3,.03,10);s.mat('log','#5a4432','#2e2018',.95,0,0,1,.02,18);s.mat('hide','#7c6a58','#463a32',.95,0,0,4,.02,14);s.mat('fire','#ffa040',None,.3,0,1.4);s.mat('win','#ffb858',None,.3,0,1.2);s.mat('pal1','#7ab4e4','#2c5c9c',.18,1,.05,7,.010,10);s.mat('needle','#24403c','#101e24',.95,0,0,5,.02,30);s.mat('red','#8a2430','#4a1018',.9,0,0,4,.012,16)
def snowcap(s,p,r,n,sd=1):
    q=random.Random(sd)
    for i in range(n):a=q.random()*TAU;d=q.random()**.5*r;s.e(A(p[0]+cos(a)*d,p[1]+sin(a)*d,p[2]+q.random()*.05),.10+.10*q.random(),'snow',.08)
def ship(v=0,sail=1):
    s=S();base(s);q=random.Random(5+v);L=4.6
    def w(u):return 1.25*max(0,1-abs(u)**(2.4 if u<0 else 3.2))**.55
    def pt(g,u,j):f=.34+.66*min(1,j/4);lift=.55*max(0,u)**3+.32*max(0,-u)**3;return A(u*L,g*w(u)*f,-.1+.30*j+lift*(.3+j/6))
    U=np.linspace(-.98,.98,13)
    for g in(-1,1):
        for j in range(7):
            if v and j>3:us=[u for u in U if u<.35 or q.random()<.5]
            else:us=list(U)
            s.grp();P=[pt(g,u,j) for u in us]
            for a,b in zip(P[:-1],P[1:]):
                if np.linalg.norm(b-a)<1.2:s.c(a,b,.17,.17,'hull' if j%2 else 'hull2',.02)
        s.grp();s.chain([pt(g,u,7.0)+A(0,0,.0) for u in U if not v or u<.3],.09,.09,'hull2',.02);[s.c(pt(g,u,6.4),pt(g,u,7.6),.05,.05,'hull2',.01) for u in U[1:-1] if not v or u<.3]
    s.grp()
    for u in np.linspace(-.86,.80 if not v else .3,20):s.c(A(u*L,-w(u)*.9,1.62),A(u*L,w(u)*.9,1.62),.10,.10,'log',.02)
    # корма
    s.grp();
    for z in(2.0,2.3,2.6,2.9):s.c(A(-.96*L,-.85,z),A(-.96*L,.85,z),.15,.15,'hull2',.02);[s.c(A(-.96*L,g*.88,z),A(-.55*L,g*1.02,z),.15,.15,'hull',.02) for g in(-1,1)];s.c(A(-.55*L,-.95,z),A(-.55*L,.95,z),.15,.15,'hull',.02)
    s.grp();[s.c(A(x*L,-.9,3.08),A(x*L,.9,3.08),.12,.12,'log',.02) for x in np.linspace(-.95,-.55,8)]
    for i in range(3):s.grp();s.c(A((-.88+.12*i)*L,1.10,2.35),A((-.88+.12*i)*L,1.10,2.62),.13,.13,'win',.01)
    s.grp();s.c(A(.92*L,0,2.3),A(1.38*L,0,3.2),.11,.05,'log',.02)
    M=[(-.42,5.4),(.08,6.6),(.55,5.2)]
    for k,(u,h) in enumerate(M):
        if v and k==2:h=2.8
        s.grp();s.c(A(u*L,0,1.4),A(u*L+.1,0,h),.14,.07,'log',.02)
        for m,z in enumerate((.52,.80)):
            if v and (k==2 or m==1 and k==0):continue
            z=1.5+(h-1.5)*z;wd=1.55-.45*m;s.grp();s.c(A(u*L+.05,-wd,z),A(u*L+.05,wd,z+.05*(k-1)),.065,.065,'log',.02)
            if sail:
                n=int(wd*2/.17)
                s.grp()
                for i in range(n):
                    y=-wd+.08+i*.17;l=(.95-.2*m)*(.35+.65*noise(i+k*30,m+v*9));b=A(u*L+.05,y,z-.05);s.chain([b,b+A(.16*sin(i*.3+1),0,-l*.5),b+A(.10,0,-l)],.085,.05,'sail',.05)
            s.grp();[s.e(A(u*L+.05,y,z+.08),.07,'snow',.05) for y in np.linspace(-wd,wd,12)]
    # лід і сніг
    s.grp();
    for i in range(60):
        a=i/60*TAU;x=cos(a)*L*1.08;y=sin(a)*(w(cos(a))+.35);crystal(s,A(x,y,-.1),A(cos(a)*.5,sin(a)*.9,1),.45+.7*noise(i,3),.13,'ice')
    s.grp()
    for g in(-1,1):
        for i in range(46):u=-.95+1.85*i/46;
        for i in range(46):
            u=-.95+1.85*i/46
            if v and u>.3:continue
            p=pt(g,u,7.05);s.c(p,p+A(0,g*.03,-.15-.5*noise(i,g+4)),.05,.004,'ice',.02);s.e(p+A(0,0,.09),.08,'snow',.05)
    for i in range(26):s.e(A((-.5+1.2*q.random())*L,(q.random()-.5)*1.5,1.72),.14,'snow',.1)
    return s
def tower():
    s=S();base(s);h=5.6;w=1.05
    for j in range(20):
        z=.14+j*.28;t=1-.12*j/20
        for k,(a,b) in enumerate((((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1)))):
            s.grp();a=A(*a,0)*w*t+A(0,0,z);b=A(*b,0)*w*t+A(0,0,z);n=4;o=.5*(j%2)
            for i in range(n):p=lerp(a,b,(i+.08+o*.5)/(n+o*.5));e=lerp(a,b,min(1,(i+.92+o*.5)/(n+o*.5)));s.c(p,e,.16,.16,'stone' if noise(i+j*7,k)>.4 else 'stone2',.02)
    s.grp();[s.c(A(-w*1.1,y,h),A(w*1.1,y,h),.13,.13,'log',.03) for y in np.linspace(-w*1.1,w*1.1,9)]
    for x in(-1,1):
        for y in(-1,1):s.grp();s.c(A(x*w*.92,y*w*.92,h),A(x*w*.92,y*w*.92,h+1.7),.12,.12,'log',.02)
    s.grp()
    for i in range(18):a=i/18*TAU;s.c(A(0,0,h+3.3),A(cos(a)*1.55,sin(a)*1.55,h+1.65),.05,.20,'log',.05)
    s.grp()
    for i in range(40):a=i*2.4;t=.15+.8*noise(i);s.e(A(cos(a)*1.5*t,sin(a)*1.5*t,h+3.38-1.62*t),.19,'snow',.12)
    s.grp();[s.c(A(cos(a)*1.55,sin(a)*1.55,h+1.62),A(cos(a)*1.56,sin(a)*1.56,h+1.45-.5*noise(i,2)),.05,.004,'ice') for i,a in enumerate(np.linspace(0,TAU,30))]
    s.grp()
    for r,z in((.52,.55),(.46,.72),(.36,.98),(.30,1.2),(.16,1.36)):
        for k in range(12):a=k/12*TAU;b=(k+1)/12*TAU;s.c(A(cos(a)*r,sin(a)*r,h+z),A(cos(b)*r,sin(b)*r,h+z),.09,.09,'bronze',.09)
    s.grp();s.e(A(0,0,h+.42),.12,'iron');s.grp();s.c(A(w*.96,.0,.1),A(w*.96,0,.95),.34,.34,'dark',.02);s.c(A(0,w*.96,2.9),A(0,w*.96,3.2),.15,.15,'win');s.c(A(w*.92,0,3.9),A(w*.92,0,4.2),.13,.13,'win')
    s.grp()
    for i in range(34):a=i/34*TAU;crystal(s,A(cos(a)*1.45,sin(a)*1.45,-.1),A(cos(a),sin(a),1.5),.4+.6*noise(i,5),.13,'ice')
    for i in range(24):a=i/24*TAU;s.e(A(cos(a)*1.5,sin(a)*1.5,.04),.25,'snow',.15)
    return s
def beacon():
    s=S();base(s);s.grp();[s.c(A(cos(a)*.6,sin(a)*.6,0),A(cos(a)*.1,sin(a)*.1,1.7),.09,.07,'log') for a in(.4,2.5,4.6)];s.c(A(0,0,1.2),A(0,0,2.5),.10,.09,'log',.02);s.t(A(0,0,1.0),A(0,0,1),.30,.04,'hide',.02)
    s.grp();s.t(A(0,0,2.55),A(0,0,1),.24,.045,'rust',.02);s.t(A(0,0,3.0),A(0,0,1),.42,.045,'rust',.02);[s.c(A(cos(a)*.24,sin(a)*.24,2.55),A(cos(a)*.43,sin(a)*.43,3.06),.03,.03,'rust') for a in np.linspace(0,TAU,9)];s.c(A(0,0,2.45),A(0,0,2.55),.22,.22,'rust',.02);s.grp();[s.c(A(cos(a)*.2,sin(a)*.2,2.8),A(-cos(a)*.2,-sin(a)*.2,3.05),.06,.06,'hull') for a in(0,1,2.1)]
    s.grp();snowcap(s,(0,0,.02),.9,22);[crystal(s,A(cos(a)*.7,sin(a)*.7,-.05),A(cos(a),sin(a),1.6),.45,.09,'ice') for a in(.9,2.0,3.3,5.4)];return s
def icebl():
    s=frozen('cast',.4);base(s);s.grp()
    for i in range(26):a=i*2.4;r=.18+.38*noise(i);crystal(s,A(cos(a)*r,sin(a)*r,-.1),A(cos(a)*.45,sin(a)*.45,1.6),.7+.75*noise(i,4),.20,'ice')
    snowcap(s,(0,0,.03),.8,16);return s
def mirror():
    s=S();base(s);s.grp();[crystal(s,A(cos(a)*.42,sin(a)*.3,-.1),A(cos(a)*.5,sin(a)*.4,1),.55+.3*noise(i),.13,'ice') for i,a in enumerate(np.linspace(0,TAU,11))];s.c(A(0,0,0),A(0,0,.7),.12,.09,'silv',.02);c=A(0,0,1.62);n=A(0,1,.05)
    s.grp();s.t(c,n,.82,.075,'silv',.02);s.t(c,n,.70,.03,'gold',.01);s.grp();s.c(c-A(0,.03,.0),c+A(0,.03,0),.72,.72,'iceg',.0,.10,(0,1,.05));s.grp()
    for i in range(11):a=pi*(.05+.9*i/10);crystal(s,c+A(cos(a)*.82,0,sin(a)*.82),A(cos(a),0,sin(a)),.30+.28*sin(a),.06,'ice')
    return s
def door():
    s=S();base(s);w=1.75;h=4.2
    for g in(-1,1):
        for j in range(13):s.grp();s.c(A(g*(w+.2),-.35,.2+j*.34),A(g*(w+.2),.35,.2+j*.34),.30,.30,'pal1' if j%2 else 'ice',.02);
        s.grp();[crystal(s,A(g*(w+.2+.3*noise(i)),.3*(noise(i,2)-.5),4.2+.1*i),A(g*.3,0,1),1.1+.8*noise(i,3),.16,'ice') for i in range(5)]
        s.grp();s.c(A(g*(w+.2),.45,2.2),A(g*(w+.2),.45,2.5),.12,.12,'iceg')
    for i in range(12):a=i/12*pi;b=(i+1)/12*pi;s.grp();s.c(A(cos(a)*(w+.2),0,h+sin(a)*1.1),A(cos(b)*(w+.2),0,h+sin(b)*1.1),.32,.32,'pal1' if i%2 else 'ice',.02)
    s.grp();[crystal(s,A(x,0,h+1.25-abs(x)*.25),A(x*.25,0,1),1.5-abs(x)*.6,.15,'ice') for x in np.linspace(-1.3,1.3,9)]
    for i in range(12):x=-w+.15+i*(2*w-.3)/11;s.grp();s.c(A(x,0,.1),A(x,0,h+sqrt(max(0,1-(x/(w+.1))**2))*.95),.165,.165,'pal1',.01);
    s.grp();[s.c(A(-w,.16,z),A(w,.16,z),.07,.07,'silv',.01) for z in(1.1,2.5,3.9)];s.grp();s.t(A(0,.24,2.5),A(0,1,0),.42,.07,'silv',.01);s.e(A(0,.24,2.5),.25,'iceg')
    s.grp();[crystal(s,A(x,.3,-.1),A(x*.1,.5,1),.6+.6*noise(int(x*9+40)),.13,'ice') for x in np.linspace(-1.7,1.7,12)];return s
def pillar():
    s=S();base(s);s.grp();[s.c(A(0,0,.1+i*.12),A(0,0,.12+i*.12),.55-.06*i,.55-.06*i,'pal1',.02) for i in range(3)]
    s.grp();[s.c(A(cos(a)*.22,sin(a)*.22,.3),A(cos(a+.9)*.22,sin(a+.9)*.22,4.2),.13,.13,'ice',.03) for a in np.linspace(0,TAU,7)[:-1]];s.grp();[s.c(A(0,0,4.2+i*.14),A(0,0,4.22+i*.14),.36+.08*i,.36+.08*i,'pal1',.02) for i in range(3)];s.grp();[crystal(s,A(cos(a)*.55,sin(a)*.55,-.05),A(cos(a),sin(a),1),.5,.10,'ice') for a in np.linspace(0,TAU,8)];s.c(A(0,0,2.2),A(0,0,2.4),.30,.30,'iceg',.02);return s
def stat():
    s=ghoul('walk',.3);O=s;t=iknight('walk',.2);base(t);return t
def cradle():
    s=S();base(s);s.grp()
    for g in(-1,1):s.chain([A(g*.62,-.5,.35),A(g*.62,-.25,.08),A(g*.62,0,.02),A(g*.62,.25,.08),A(g*.62,.5,.35)],.06,.06,'silv',.02)
    for i in range(9):a=(-.5+i/8)*2.4;s.grp();s.c(A(-.62,sin(a)*.42,.72-cos(a)*.38),A(.62,sin(a)*.42,.72-cos(a)*.38),.07,.07,'pal1',.01)
    for g in(-1,1):s.grp();s.c(A(g*.66,0,.62),A(g*.70,0,.95),.36,.30,'ice',.03,.2,(1,0,0));[crystal(s,A(g*.70,y,1.1),A(g*.2,y,1),.42-.3*abs(y),.05,'ice') for y in(-.25,-.12,0,.12,.25)]
    s.grp();s.c(A(-.35,0,.62),A(.4,0,.64),.24,.26,'fur',.05);s.e(A(.42,0,.80),.13,'iceg');snowcap(s,(0,0,.0),.8,14);return s
def yurt():
    s=S();base(s);s.grp()
    for i in range(26):a=i/26*TAU;s.chain([A(cos(a)*1.45,sin(a)*1.45,.05),A(cos(a)*1.4,sin(a)*1.4,.9),A(cos(a)*.85,sin(a)*.85,1.65),A(cos(a)*.18,sin(a)*.18,1.95)],.20,.14,'hide' if i%3 else 'lea',.06)
    s.grp();s.t(A(0,0,.75),A(0,0,1),1.55,.05,'log',.02);s.grp();s.c(A(1.0,1.05,.1),A(1.0,1.05,.9),.36,.32,'dark',.02);s.grp();s.c(A(1.12,1.18,.2),A(1.12,1.18,.7),.13,.13,'win');s.grp()
    for i in range(30):a=i*2.4;t=noise(i)*.9;s.e(A(cos(a)*t,sin(a)*t,2.0-.35*t*t),.17,'snow',.12)
    for i in range(18):a=i/18*TAU;s.e(A(cos(a)*1.65,sin(a)*1.65,.02),.22,'snow',.12)
    return s
def hut():
    s=S();base(s);W_,D_,h=1.7,1.35,1.5
    for j in range(7):
        z=.14+j*.22;s.grp();[s.c(A(-W_-.15,g*D_,z),A(W_+.15,g*D_,z),.12,.12,'log',.01) for g in(-1,1)];s.grp();[s.c(A(g*W_,-D_-.15,z+.1),A(g*W_,D_+.15,z+.1),.12,.12,'hull2',.01) for g in(-1,1)]
    for g in(-1,1):
        s.grp();[s.c(A(-W_-.35+i*.245,g*(D_+.4),h-.0),A(-W_-.35+i*.245,0,h+1.35),.13,.13,'log',.03) for i in range(17)]
    s.grp()
    for i in range(80):x=(noise(i,1)-.5)*2*(W_+.35);y=(noise(i,2)-.5)*2*(D_+.35);s.e(A(x,y,h+1.45-1.0*abs(y)),.24,'snow',.18)
    s.grp();s.c(A(W_+.04,-.1,.2),A(W_+.04,-.1,.95),.30,.30,'dark',.02);s.grp();s.c(A(.3,D_+.06,.85),A(.3,D_+.06,.95),.2,.2,'win',.0);s.grp();s.c(A(-.9,-.3,2.2),A(-.9,-.3,3.3),.22,.20,'stone',.03);snowcap(s,(-.9,-.3,3.45),.15,5);s.grp()
    for i in range(30):a=i/30*TAU;s.e(A(cos(a)*2.05,sin(a)*1.7,.03),.27,'snow',.15)
    [s.c(A(x,D_+.45,h-.02),A(x,D_+.46,h-.15-.35*noise(int(x*20+60))),.04,.004,'ice') for x in np.linspace(-W_,W_,20)];return s
def ridge(sd):
    s=S();base(s);s.grp();q=random.Random(sd)
    for i in range(16):a=q.random()*TAU;r=q.random()*.75;h=(1.5-r)*(.7+.9*q.random());crystal(s,A(cos(a)*r,sin(a)*r,-.15),A(cos(a)*.35*r+q.random()*.3-.15,sin(a)*.35*r,1),h,.22+.1*q.random(),'ice')
    snowcap(s,(0,0,.02),1.0,16,sd);return s
def bump(sd):
    s=S();base(s);s.grp();q=random.Random(sd)
    for i in range(9):a=q.random()*TAU;r=q.random()*.5;s.e(A(cos(a)*r,sin(a)*r,.08),.22+.18*q.random(),'snow',.2)
    [crystal(s,A((q.random()-.5)*.8,(q.random()-.5)*.8,0),A(q.random()-.5,q.random()-.5,1),.4+.3*q.random(),.10,'ice') for i in range(2)];return s
def spine(sd):
    s=S();base(s);q=random.Random(sd);h=3.0+q.random()*1.2;s.grp();s.c(A(0,0,0),A(0,0,h),.12,.03,'log')
    for i in range(9):
        z=.6+i*(h-.6)/9;l=(1-i/9.6)*1.05
        for k in range(9):
            a=k/9*TAU+i*.5;s.grp() if k==0 else 0;e=A(cos(a)*l,sin(a)*l,z-.28*l);s.c(A(0,0,z+.12),e,.09,.12,'needle',.06);s.e(lerp(A(0,0,z+.12),e,.75)+A(0,0,.10),.13 if noise(k+i*9,sd)>.35 else .02,'snow',.10)
    snowcap(s,(0,0,.0),.55,9,sd);return s
def dead(sd):
    s=S();base(s);q=random.Random(sd);s.grp()
    def br(p,a,e,l,w,d):
        b=p+A(cos(a)*cos(e),sin(a)*cos(e),sin(e))*l;s.c(p,b,w,w*.66,'hull',.03);s.c(p+A(0,0,w*.9),b+A(0,0,w*.6),w*.55,w*.35,'snow',.02) if e<1.1 else 0
        if d>3:return
        for i in range(3 if d<1 else 2):br(b,a+(q.random()-.5)*2.4+(i-.5)*1.4,min(1.5,max(-.1,e+(q.random()-.62)*.9)),l*(.6+.25*q.random()),w*.6,d+1)
    br(A(0,0,0),0,1.48,1.15,.17,0);snowcap(s,(0,0,.0),.5,8,sd);return s
PR=dict(ship0=(ship,dict(v=0),27),ship1=(ship,dict(v=1),27),tower=(tower,{},27),beacon=(beacon,{},27),icebl=(icebl,{},27),mir=(mirror,{},27),door=(door,{},27),pillar=(pillar,{},27),cradle=(cradle,{},27),yurt=(yurt,{},27),hut=(hut,{},27))
for i in range(5):PR[f'rg{i}']=(ridge,dict(sd=i+3),25)
for i in range(3):PR[f'bm{i}']=(bump,dict(sd=i+3),25)
for i in range(4):PR[f'sp{i}']=(spine,dict(sd=i+3),25)
for i in range(3):PR[f'dt{i}']=(dead,dict(sd=i+5),25)
DR=dict(ship0=[0,2.2],ship1=[.5,2.9],mir=[pi/4,3*pi/4,5*pi/4,7*pi/4],door=[pi/2],yurt=[.3],hut=[.2,1.7],icebl=[.8,2.2])
if __name__=='__main__':
    import pickle,os
    from multiprocessing import Pool
    names=[(n,j) for n in PR for j in range(len(DR.get(n,[0])))]
    if len(sys.argv)>1 and sys.argv[1]=='one':names=[(sys.argv[2],int(sys.argv[3]))]
    r=R(2);O=[]
    if len(sys.argv)>1 and sys.argv[1]=='one':PR={names[0][0]:PR[names[0][0]]};only=names[0][1]
    else:
        O=[pickle.load(open('/tmp/pp/'+f,'rb')) for f in os.listdir('/tmp/pp')];PR={}
    for n,(f,k,sc) in PR.items():
        for j,d in enumerate(DR.get(n,[.6])):
            if j!=only:continue
            W=H=420 if n.startswith('ship') else 330 if n in('tower','door','hut') else 200;s=f(**k)
            im=finish(r.go(s.text(W,H,W/2,int(H*.72) if H>200 else int(H*.8),sc,d),W,H));oy=int(H*.72) if H>200 else int(H*.8);ys,xs=np.nonzero(im[...,3]);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;O.append((n+(str(j) if n in DR else ''),im[y0:y1,x0:x1],int(x0-W/2),int(y0-oy)))
    if len(sys.argv)>1 and sys.argv[1]=='one':pickle.dump(O[0],open(f'/tmp/pp/{O[0][0]}','wb'));print(O[0][0],O[0][1].shape,flush=True);sys.exit()
    O.sort(key=lambda o:-o[1].shape[0]);x=y=h=0;AW=1500;P=[]
    for o in O:
        a,b=o[1].shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        P.append((o,x,y));x+=b+1;h=max(h,a)
    at=np.zeros((y+h+1,AW,4),np.uint8);m={}
    for o,x,y in P:a,b=o[1].shape[:2];at[y:y+a,x:x+b]=o[1];m[o[0]]=[x,y,b,a,o[2],o[3]]
    from PIL import Image
    im=Image.fromarray(at);im.save('a_props.png');im.save('a_props.webp','WEBP',quality=86,method=6);json.dump(m,open('a_props.json','w'));bg=Image.new('RGBA',im.size,(60,70,88,255));bg.alpha_composite(im);bg.convert('RGB').save('/tmp/props.png');print(im.size,len(m))
