import json,io,base64,sys
from m3 import *
from multiprocessing import Pool
from PIL import Image
def P_(f):s=S();gm(s);s.mat('hut2_','#7a5e42','#463222',.9,0,0,1,.02,16);s.mat('ban','#4aa83a','#266a20',.8,0,0,4,.010,14);f(s);return s
def lump3(s,sd,ms):
    s.grp()
    for i in range(12):a=noise(i,sd)*TAU;q=.55*noise(i,sd+1);s.e(A(cos(a)*q,sin(a)*q,.12+.22*noise(i,sd+2)),.20+.10*noise(i,sd+3),ms[i%2],.10)
    for i in range(4):a=noise(i,sd+5)*TAU;flower(s,A(cos(a)*.5,sin(a)*.5,.45),A(cos(a),sin(a),.8),.16,6,'pink' if ms[0]=='leaf' else 'pet','gl2',.06)
def stmp(s,h=.5):s.grp();s.c(A(0,0,0),A(0,0,h),.44,.36,'root',.05);[s.chain([A(cos(a)*.3,sin(a)*.3,.3),A(cos(a)*.7,sin(a)*.7,.08),A(cos(a)*1.0,sin(a)*1.0,.0)],.14,.04,'root',.05) for a in np.linspace(0,TAU,7)[:-1]];s.grp();s.c(A(0,0,h),A(0,0,h+.03),.30,.30,'belly',.02,.4,(0,0,1))
def plant1(s):stmp(s);bigtree(s,0,0,1.5,.85,3,30)
def pod(s):
    s.grp();[s.chain(spl([A(cos(a)*.7,sin(a)*.7,0),A(cos(a)*.6,sin(a)*.6,.5),A(cos(a)*.25,sin(a)*.25,.95)],4),.09,.03,'root2',.02) for a in np.linspace(0,TAU,6)[:-1]];s.grp();s.e(A(0,0,.72),.30,'gl',.02);s.grp();s.c(A(0,0,.95),A(0,0,1.2),.12,.02,'leaf2',.03)
def tower(s):
    h=2.6;s.grp();[s.c(A(x*.62,y*.62,0),A(x*.5,y*.5,h),.13,.11,'hut2_',.01) for x in(-1,1) for y in(-1,1)];[s.c(A(-.6,y*.58,z),A(.6,y*.58,z+.6),.06,.06,'hut',.01) for y in(-1,1) for z in(.3,1.3)];[s.c(A(x*.58,-.6,z),A(x*.58,.6,z+.6),.06,.06,'hut',.01) for x in(-1,1) for z in(.3,1.3)];s.grp();s.c(A(-.35,0,h),A(.35,0,h),.72,.72,'hut',.02,.16,(0,0,1));s.grp();[s.c(A(cos(q)*.85,sin(q)*.85,h),A(cos(q)*.85,sin(q)*.85,h+.5),.07,.07,'hut2_',.01) for q in np.linspace(0,TAU,19)[:-1]];[s.c(A(x*.5,y*.5,h),A(x*.5,y*.5,h+1.3),.06,.06,'hut2_') for x in(-1,1) for y in(-1,1)];s.grp();[s.c(A(0,0,h+2.3),A(cos(q)*1.05,sin(q)*1.05,h+1.2),.06,.20,'leaf' if j%2 else 'leaf2',.04) for j,q in enumerate(np.linspace(0,TAU,17)[:-1])];s.grp();s.e(A(0,0,h+.7),.12,'gl')
    s.grp();[s.chain([A(x,.62,2.5),A(x,.66,1.7)],.07,.06,'ban',.02) for x in(-.18,-.06,.06,.18)]
def dpl(s):pal(s,[(x,0) for x in(-.42,-.14,.14,.42)],1.45,.15);[s.c(A(-.6,0,z),A(.6,0,z),.06,.06,'hut',.01) for z in(.5,1.1)]
def dplw(s):pal(s,[(0,y) for y in(-.42,-.14,.14,.42)],1.45,.15);[s.c(A(0,-.6,z),A(0,.6,z),.06,.06,'hut',.01) for z in(.5,1.1)]
def dgate(s):
    s.grp();[s.c(A(g*1.7,0,0),A(g*1.7,0,3.1),.30,.24,'root2',.03) for g in(-1,1)];s.c(A(-2.0,0,2.9),A(2.0,0,2.9),.24,.24,'root2',.03);[s.chain([A(g*1.0,0,3.0),A(g*1.4,.1,3.6),A(g*1.1,.1,4.2)],.12,.02,'bone',.02) for g in(-1,1)]
    for x in(-1.0,0,1.0):s.grp();[s.chain([A(x+q,.18,2.75),A(x+q,.20,2.0-.2*abs(q))],.09,.07,'ban',.02) for q in(-.24,-.08,.08,.24)]
    s.grp();[s.e(A(-1.9+3.8*i/18,.05,3.15+.15*noise(i,3)),.18,'leaf' if i%2 else 'leaf2',.05) for i in range(19)];s.grp();[s.e(A(g*1.7,.34,2.2),.12,'gl') for g in(-1,1)]
def rgate(s):# брама з коріння до Полоза
    for g in(-1,1):
        for k in range(4):P=spl([A(g*(2.3+.2*k),.3*k-.4,0),A(g*(2.0-.1*k),.2*k-.3,1.7),A(g*(1.5-.2*k),.1*k,3.2),A(g*.3,.1*k-.1,4.2+.2*k),A(-g*.9,0,4.5+.15*k)],5);s.grp();n=len(P);[s.c(P[i],P[i+1],.34-.24*i/n,.34-.24*(i+1)/n,'root' if k%2 else 'root2',.04) for i in range(n-1)];[s.c(P[i],P[i]+nr(A(g*.8,.5,cos(i)))*.5,.08,.005,'bone',.01) for i in range(3,n-3,4)]
        s.grp();s.chain(spl([A(g*2.1,.5,.1),A(g*1.8,.4,1.8),A(g*1.2,.3,3.3),A(g*.2,.3,4.2)],5),.07,.04,'gl',.02);[flower(s,A(g*(2.1-.25*i),.55,.8+.7*i),A(g*.2,1,.3),.34,6,('pink','petv','red')[i%3],'gl2',.12) for i in range(4)]
    h=F(A(0,.3,4.5),rot(-.35));s.grp();s.c(h(0,-.12,.02),h(0,.06,.03),.46,.38,'bone',.08);s.c(h(0,.10,0),h(0,.85,-.2),.27,.15,'bone',.08);[s.cut(h(g*.25,.26,.10),h(g*.38,.25,.12),.14,.11,'dark',.02) for g in(-1,1)];s.grp();[s.e(h(g*.25,.27,.10),.08,'gl') for g in(-1,1)]
def ggate(s):# теплиця Блекоти
    q=pglass()
    for p in q.p:p[2]={v:k for k,v in q.mi.items()}[p[2]]
    s.mat('iron','#4a5a50','#28322c',.5,1,0,3,.010,14);g0=s.g
    for p in q.p:
        a=list(p);a[1]+=g0+1;a[2]=s.mi[a[2]]
        for i in range(4,12):a[i]*=1.25
        s.p.append(a)
    s.g=g0+200
def bell3(s):
    belfry(s,A(0,0,-.6),2.0,.24);s.grp();[s.e(A(cos(i*2.1)*.9*noise(i,2),sin(i*2.1)*.8*noise(i,2),.04),.24,'moss',.10) for i in range(14)]
G=lambda f:(lambda:P_(f));RD=lambda f:(lambda:red(P_(f)));RR_=lambda f:(lambda:red(f()))
PR=dict(rt0=(lambda:red(streeS(1,5.0)),26,.6),rt1=(lambda:red(streeS(4,4.2)),26,.6),rt2=(lambda:red(streeS(7,4.7)),26,2.0),rt3=(lambda:red(streeS(11,3.9)),26,1.2),rl0=(RD(lambda s:lump3(s,1,('leaf','leaf2'))),27,.6),rl1=(RD(lambda s:lump3(s,5,('moss','leaf'))),27,.6),rl2=(RD(lambda s:lump3(s,9,('leaf2','moss'))),27,.6),
 gt0=(G(lambda s:bigtree(s,0,0,3.0,1.35,1,46)),27,.6),gt1=(G(lambda s:bigtree(s,0,0,2.5,1.15,4,40)),27,.6),gt2=(G(lambda s:bigtree(s,0,0,3.5,1.5,7,50)),27,.6),gl0=(G(lambda s:lump3(s,2,('leaf','leaf2'))),27,.6),gl1=(G(lambda s:lump3(s,7,('leaf2','moss'))),27,.6),btree=(G(lambda s:bigtree(s,0,0,7.0,4.0,1,110)),27,.6),
 thn0=(lambda:thorn(0),26,.6),thn1=(lambda:thorn(9),26,2.0),rfl0=(RR_(lambda:pfl(0)),25,.8),rfl1=(RR_(lambda:pfl(1)),25,.8),rfl2=(RR_(lambda:pfl(2)),25,.8),rms0=(RR_(lambda:pmush(0)),25,.8),rms1=(RR_(lambda:pmush(1)),25,.8),rhut0=(RR_(lambda:phut(0)),44,.3),rhut1=(RR_(lambda:phut(0,2)),44,1.2),dhut0=(lambda:phut(0),46,.3),dhut1=(lambda:phut(0,2),46,1.2),rbel=(RD(bell3),36,.6),rarc=(RR_(lambda:parch(0)),27,0),rarc1=(RR_(lambda:parch(1.2)),27,.6),
 pod=(RD(pod),30,.6),plt0=(RD(lambda s:stmp(s)),32,.6),plt1=(G(plant1),32,.6),dtow=(G(tower),27,.785),dpl=(G(dpl),28,.785),dplw=(G(dplw),28,.785),dgate=(G(dgate),27,1.57),rgate=(RD(rgate),27,1.57),ggate=(RD(ggate),27,.45))
def job(k):
    f,sc,dr=PR[k];W,H=720,640;r=R3(2);s=f();big=k in('btree','rgate','dtow','ggate','rarc','rarc1','dgate','rbel') or k[:2] in('rt','gt')
    if big:# глибина променя обмежена, тож велике рахуємо зменшеним
        s=scl(s,.5);sc*=2
    im=finish(r.go(s.text(W,H,W/2,int(H*.8),sc,dr),W,H));im=im.copy()
    if k[:2]=='rt':YY,XX=np.mgrid[0:H,0:W];im[(YY>int(H*.8)-4)&(((XX-W/2)/50)**2+((YY-int(H*.8)+4)/16)**2>1)]=0
    y,x=np.nonzero(im[...,3]);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;return k,im[y0:y1,x0:x1],int(x0-W/2),int(y0-int(H*.8))
if __name__=='__main__':
    with Pool(2) as p:O=p.map(job,sys.argv[1:] or list(PR),chunksize=1)
    O.sort(key=lambda o:-o[1].shape[0]);x=y=h=0;AW=1500;P=[]
    for o in O:
        a,b=o[1].shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        P.append((o,x,y));x+=b+1;h=max(h,a)
    at=np.zeros((y+h+1,AW,4),np.uint8);m={}
    for o,x,y in P:a,b=o[1].shape[:2];at[y:y+a,x:x+b]=o[1];m[o[0]]=[x,y,b,a,o[2],o[3]]
    im=Image.fromarray(at);b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6);json.dump([m,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()],open('/tmp/p3.json','w'));bg=Image.new('RGBA',im.size,(70,60,60,255));bg.alpha_composite(im);bg.convert('RGB').save('/tmp/p3.png');print(im.size,len(m),len(b.getvalue())//1024)
