# Портрети друзів для розмов: намальовані кривими й плямами світла, без фотографій і без 3D-голови.
# Полотно 90x90 точок, малюється у 8 разів більшим, далі зводиться до обмеженої палітри з шаховим переходом, як портрети початку 2000-х.
#   python3 ports.py pv   усі чотири у /tmp/s/ports.png      python3 ports.py   вписує їх у boss/friends.js
import sys,os,io,re,base64,numpy as np,cv2
from PIL import Image
Q=8;W=90;N=W*Q;YY,XX=np.mgrid[0:N,0:N].astype(np.float32);YY=(YY+.5)/Q;XX=(XX+.5)/Q
hx=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],np.float32)
def spl(P,closed=False,n=14):# гладка крива через точки (Катмулл-Ром)
    P=np.array(P,np.float32);m=len(P);o=[]
    for i in range(m if closed else m-1):
        g=lambda k:P[k%m] if closed else P[min(max(k,0),m-1)]
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:o.append(P[-1])
    return np.array(o)
def area(P,smooth=True):
    m=np.zeros((N,N),np.uint8);cv2.fillPoly(m,[np.round((spl(P,True) if smooth else np.array(P,np.float32))*Q*16).astype(np.int32)],255,cv2.LINE_AA,4);return m.astype(np.float32)/255
def line(P,w0,w1=None,wm=None):# мазок змінної товщини
    w1=w0 if w1 is None else w1;S=spl(P);m=np.zeros((N,N),np.uint8);n=len(S)
    for i in range(n-1):
        t=i/max(1,n-2);w=w0+(w1-w0)*t if wm is None else (w0+(wm-w0)*t*2 if t<.5 else wm+(w1-wm)*(t*2-1));a,b=S[i]*Q*16,S[i+1]*Q*16
        cv2.line(m,(int(a[0]),int(a[1])),(int(b[0]),int(b[1])),255,max(1,int(round(w*Q))),cv2.LINE_AA,4)
    return m.astype(np.float32)/255
def G(cx,cy,sx,sy=None,rot=0):# м'яка пляма
    sy=sy or sx;c,s=np.cos(rot),np.sin(rot);x,y=XX-cx,YY-cy;return np.exp(-((x*c+y*s)/sx)**2-((-x*s+y*c)/sy)**2)
blur=lambda m,r:cv2.GaussianBlur(m,(0,0),r*Q)
class Pic:
    def __init__(s,seed=1):s.c=np.zeros((N,N,3),np.float32);s.pal=[];s.rn=np.random.RandomState(seed)
    def ramp(s,L,R):R=np.array([hx(r) for r in R]);s.pal+=list(R);L=np.clip(L,0,1)*(len(R)-1);i=np.minimum(L.astype(int),len(R)-2);t=(L-i)[...,None];return R[i]*(1-t)+R[i+1]*t
    def put(s,m,L,R):
        if np.isscalar(L):L=np.full((N,N),L,np.float32)
        s.c=s.c*(1-m[...,None])+s.ramp(L,R)*m[...,None]
    def flat(s,m,c):s.pal.append(hx(c));s.c=s.c*(1-m[...,None])+hx(c)*m[...,None]
    def dark(s,m,k):s.c*=(1-m*k)[...,None]
    def glow(s,m,c,k):s.c+=(hx(c)-s.c)*(m*k)[...,None]
    def out(s,ncol=40):
        im=cv2.resize(np.clip(s.c,0,255),(W,W),interpolation=cv2.INTER_AREA)
        # палітра з самого малюнка, шаховий перехід ледь помітний
        z=im.reshape(-1,3).astype(np.float32);cv2.setRNGSeed(3);_,_,C=cv2.kmeans(z,ncol,None,(3,30,.5),3,cv2.KMEANS_PP_CENTERS)
        b=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])[np.arange(W)[:,None]%4,np.arange(W)[None]%4][...,None]/16-.47
        z=(im+b*(4+7*np.clip(im.mean(2,keepdims=True)/90,0,1))).reshape(-1,3);k=((z[:,None]-C[None])**2).sum(2).argmin(1);return C[k].reshape(W,W,3).round().astype(np.uint8)
LX,LY=-.55,-.62
def vol(m,r,k=1):# об'єм плоскої плями: світло зліва згори
    h=blur(m,r);gx=cv2.Sobel(h,cv2.CV_32F,1,0)*Q;gy=cv2.Sobel(h,cv2.CV_32F,0,1)*Q;return (gx*-LX*-1+gy*-LY*-1)*-r*.16*k
SK=['#26120f','#54291f','#824a38','#a96b51','#c78c70','#dcaa8e','#ecc7ac','#f8e0ca']
def back(p,c0='#0c0a10',c1='#3a2418',c2='#7a4a24',x=30,y=36):
    d=np.clip(1-np.hypot(XX-x,(YY-y)*.95)/62,0,1);p.c=p.ramp(d**1.5*.95,[c0,'#1a1214',c1,c2])
def head(p,F,skin=SK,red=0,base=.60):
    """F: скроня, вилиця, щелепа (півширини), y очей, y низу підборіддя, півширина підборіддя"""
    cx=45;te,ck,jw,ey,ch,cw=F;ju=ch-9
    P=[(cx-te,ey-14),(cx-te-.4,ey-5),(cx-ck,ey+5),(cx-jw,ju),(cx-cw,ch-1.6),(cx,ch),(cx+cw,ch-1.6),(cx+jw,ju),(cx+ck,ey+5),(cx+te+.4,ey-5),(cx+te,ey-14),(cx+te*.6,ey-24),(cx,ey-27),(cx-te*.6,ey-24)]
    m=area(P);nx=(XX-cx)/(ck+3);L=base-.30*np.clip(nx,-1,1)*.75-.26*np.abs(nx)**3
    L+=.15*G(cx-5,ey-13,11,7)-.10*G(cx,ey-22,20,5)                                   # чоло
    for g in(-1,1):L+=-.20*G(cx+g*9.6,ey-1.4,6.2,3.0)+(.15 if g<0 else .06)*G(cx+g*12.5,ey+8,5,3.4,g*-.4)-.12*G(cx+g*(jw-3),ju-2,3.8,8,g*.35)
    L+=-.13*G(cx,ch-5.2,9,1.6)+.11*G(cx-1,ch-2.6,5,1.8)
    return m,L,(cx,ey,ch,jw,ck,te)
def nose(p,L,cx,ny,ey,w=1.):# ny низ носа
    L=L+.19*G(cx-1.1,(ey+ny)/2-1,1.5,7)+.20*G(cx-.9,ny-2.6,2.3,1.9)-.20*G(cx+3.0*w,(ey+ny)/2+1,1.6,6)-.13*G(cx+4.6*w,ny-1.2,2.2,2.2)-.24*G(cx+.5,ny+1.5,4.4*w,1.1)
    for g in(-1,1):L=L-.30*G(cx+g*2.5*w,ny+.1,1.15,.65)-.10*G(cx+g*4.6*w,ny-.8,.8,1.7)
    return L
def eye(p,x,y,w,iris,lid=.0,open_=1.5,g=1,line_='#1c0e0c'):
    """око: білок, райдужка, повіки; lid 0..1 приспущена повіка"""
    U=open_*(1-lid);m=area([(x-w,y+.2),(x-w*.4,y-U),(x+w*.35,y-U*1.02),(x+w,y),(x+w*.3,y+open_*.75),(x-w*.4,y+open_*.78)])
    p.put(m,.72-.35*np.clip((y-YY)/2+.4,0,1),['#4a3430','#8c7a74','#c8beb4','#efe8dc']);ir=area([(x+np.cos(a)*1.75,y-.15+np.sin(a)*1.75) for a in np.linspace(0,6.283,12,endpoint=False)])*m
    p.put(ir,.55+.3*np.clip((YY-y)/1.6,-1,1),iris);p.flat(area([(x+np.cos(a)*.82,y-.15+np.sin(a)*.82) for a in np.linspace(0,6.283,10,endpoint=False)])*m,'#0c0606');p.flat(G(x-.75,y-.95,.42)*(m>.3),'#ffffff')
    p.flat(line([(x-w-.2,y+.3),(x-w*.4,y-U-.15),(x+w*.35,y-U-.2),(x+w+.3,y-.1)],.55,.7,1.05),line_)
    p.dark(line([(x-w*.8,y+open_*.6),(x,y+open_+.1),(x+w*.8,y+open_*.55)],.5),.42);p.dark(line([(x-w,y-U-1.0),(x,y-U-1.75),(x+w+.2,y-U-1.0)],.55),.38)
def strands(p,L_,R,w0,w1,rnj=.12):# волосся пасмами: кожне темніє до низу й має свій відтінок
    for P,l in L_:p.put(line(P,w0,w1),l+(p.rn.rand()-.5)*2*rnj,R)
def ear(p,x,y,g,skin=SK,l=.5):p.put(area([(x,y-5),(x+g*2.6,y-5.4),(x+g*3.2,y-1),(x+g*1.8,y+4),(x-g*.3,y+5)]),l-.25*G(x+g*1.4,y-1,1.2,2.6),skin)
def neck(p,cx,y,w,L=.42,skin=SK):m=area([(cx-w,y-12),(cx-w,y+4),(cx-w-3,y+14),(cx+w+3,y+14),(cx+w,y+4),(cx+w,y-12)]);p.put(m,L-.20*np.clip((XX-cx)/w,-1,1)-.34*G(cx+1,y-3,w*1.25,7),skin)
def torso(p,R,top=74,w=39,l=.5):
    m=area([(45-w,W+6),(45-w+1,top+10),(45-w*.62,top+3.6),(45-14,top-1),(45+14,top-1),(45+w*.62,top+3.6),(45+w-1,top+10),(45+w,W+6)]);p.put(m,l+vol(m,4,1.3)-.16*(XX-45)/40-.10*np.clip((YY-top)/20,0,1),R);return m
def rim(p,m,c,k=.75,w=1.3):# тепле світло вогню по правому краю
    e=np.clip(m-np.roll(m,(-int(w*Q*.35),-int(w*Q)),(0,1)),0,1);p.glow(e*(XX>45),c,k)
def smile(p,cx,y,w,up,R,teeth=0,op=1.6,side=0):
    if teeth:
        a=[(cx-w,y-up),(cx-w*.5,y+.2),(cx,y+.8),(cx+w*.5,y+.2),(cx+w,y-up-side)];b=[(cx+w*.55,y+op*.95),(cx,y+op*1.5),(cx-w*.55,y+op*.95)];m=area(a+b);p.flat(m,'#3a100e');t=area([(q[0]*.93+cx*.07,q[1]+.15) for q in a]+[(cx+w*.5,y+op*.62),(cx,y+op*1.02),(cx-w*.5,y+op*.62)]);p.put(t,.8-.4*np.abs(XX-cx)/w,['#8a7a6c','#d8ccba','#f8f2e4'])
        p.put(line([(cx-w*.62,y+op*1.15),(cx,y+op*1.95),(cx+w*.62,y+op*1.15)],.7,.7,1.5),.62-.2*(XX-cx)/w,R)
        p.put(line([(cx-w,y-up-.3),(cx-w*.45,y-.35),(cx,y-.0),(cx+w*.45,y-.35),(cx+w,y-up-.3-side)],.5,.5,1.0),.35,R)
    else:
        p.put(area([(cx-w,y-up),(cx-w*.35,y-1.35),(cx,y-.95),(cx+w*.35,y-1.35),(cx+w,y-up-side),(cx+w*.4,y+.35),(cx,y+.5),(cx-w*.4,y+.35)]),.40-.12*(XX-cx)/w,R);p.put(area([(cx-w*.82,y-up*.3),(cx,y+.3),(cx+w*.82,y-up*.3-side*.5),(cx+w*.4,y+1.9),(cx,y+2.2),(cx-w*.4,y+1.9)]),.62-.15*(XX-cx)/w+.2*G(cx-1,y+1.2,2,.6),R)
        p.flat(line([(cx-w-.4,y-up-.3),(cx-w*.45,y+.1),(cx,y+.35),(cx+w*.45,y+.1),(cx+w+.4,y-up-.3-side)],.55,.55,.85),'#4a1a16')
    for g in(-1,1):p.dark(G(cx+g*(w+1.1),y-up-.2-(side if g>0 else 0),1.1,1.5),.30)
LIP=['#4a1c18','#8a4038','#b4645a','#d08a7c','#e8b0a0']
def specs(p,ey,R,x0=9.6,w=7.6,h=4.6,th=.75,shape=.8,tilt=0,tint=None):
    for g in(-1,1):
        cx=45+g*x0;P=[(cx-w,ey-h*.78),(cx-w*.6,ey-h),(cx+w*.6,ey-h),(cx+w,ey-h*.78),(cx+w*.94,ey+h*.55),(cx+w*.5,ey+h),(cx-w*.5,ey+h),(cx-w*.94,ey+h*.55)];m=area(P)
        p.glow(m,tint or '#c8dcec',.10);gl=area([(cx-w*.75,ey-h),(cx-w*.15,ey-h),(cx-w*.75,ey+h*.9),(cx-w*1.3,ey+h*.9)],False)*m;p.glow(gl,'#ffffff',.20)
        p.dark(np.roll(line(P+[P[0]],th),(int(.9*Q),int(.5*Q)),(0,1)),.28);p.put(line(P+[P[0]],th),.55-.4*(YY-ey)/h-.02*(XX-45),R);p.put(line([(45+g*(x0+w-.2),ey-h*.6),(45+g*20.2,ey-2.2)],th*1.1,th*.8),.4,R)
    p.put(line([(45-x0+w-.2,ey-1.6),(45,ey-2.6),(45+x0-w+.2,ey-1.6)],th*1.1),.7,R)
# ---------- четверо ----------
def seva():
    p=Pic(5);back(p,'#07090e','#1c2636','#38506a',26,30);cx,ey=45,43;H=['#2e2010','#6a4c22','#a07a3c','#cca45a','#ecca84','#fbeab8']
    J=['#07090e','#10151f','#1b2230','#2a3446','#40506a'];neck(p,cx,70,8.4);tr=torso(p,J,76,38,.46)
    p.put(area([(32,76),(38,80.5),(45,82),(52,80.5),(58,76),(52,79),(45,79.6),(38,79)]),.5,['#3a4048','#6a727c','#9aa4ae'])
    for g in(-1,1):p.put(area([(45+g*8,82),(45+g*17,79),(45+g*19.5,72),(45+g*14,68.5),(45+g*11,73.5)]),.60-.2*(g>0)+vol(area([(45+g*8,82),(45+g*17,79),(45+g*19.5,72),(45+g*14,68.5),(45+g*11,73.5)]),1.6),J)
    p.dark(line([(37,81),(45,84.5),(53,81)],1),.5);[p.put(line([(45+g*4,83),(45+g*5,87),(45+g*4.6,91)],.9),.8,J) for g in(-1,1)]
    # задня частина зачіски
    p.put(area([(26,42),(24,30),(28,18),(38,11),(52,10.5),(62,17),(66,29),(64.5,42),(60,46),(30,46)]),.22+.12*(45-XX)/20,H)
    [ear(p,45+g*18.4,ey+4,g,l=.55 if g<0 else .4) for g in(-1,1)]
    m,L,_=head(p,(17.8,18.2,14.2,ey,70.5,6.2),base=.62);L=nose(p,L,cx,55.5,ey,.95)
    for g in(-1,1):L=L-.17*G(cx+g*8.6,58.2,1.0,4.2,g*-.55)+.10*G(cx+g*11.5,54.4,3.6,2.6)
    p.put(m,L,SK);rim(p,m,'#ff9a50',.55)
    # рум'янець людини, якій уже досить
    for g in(-1,1):p.glow(G(cx+g*11,53.2,4.6,3.0)*m,'#d8443a',.42)
    p.glow(G(cx-.2,53.2,3,2.3)*m,'#d84838',.42)
    for g in(-1,1):eye(p,cx+g*9.0,ey+.8,3.5,['#1c3040','#3a6a88','#7ab0c8'],.42,1.75)
    for g in(-1,1):p.put(line([(cx+g*4.8,ey-5.0+(g>0)*-.5),(cx+g*9,ey-6.7+(g>0)*-1),(cx+g*14.2,ey-5.0+(g>0)*-.6)],1.5,.8,1.5),.40,['#4a3014','#7a5426','#a8803e'])
    # щетина
    st=G(cx,66,10,6)*m+.5*G(cx,59.0,7,1.4);p.glow(np.clip(st,0,1)*(.6+.4*p.rn.rand(W,W).repeat(Q,0).repeat(Q,1)),'#7a4e28',.60);smile(p,cx,60.8,8.0,1.9,LIP,1,2.6,.5)
    specs(p,ey+1.2,['#3a3e48','#7a808c','#c4ccd8'],9.4,7.4,4.7,.7)
    # чуб: пасма від проділу, скуйовджені
    s=[]
    for i in range(11):x=28+i*3.3;s.append(([(x+3,24),(x+(i-5)*.35,14.5+abs(i-5)*.75),(x-2.4+(i-5)*.95,17+abs(i-5)*.8)],.55))
    p.put(area([(27.2,38),(26,27),(31,17.5),(41,12.5),(54,13),(62.5,20.5),(64.2,31),(63,38),(60.4,30),(55,25.4),(47,27.2),(40,24.2),(33,27.5),(29.4,32)]),.52-.012*(XX-38)-.010*(YY-18)+.10*np.sin(XX*1.3+YY*.35),H)
    for i,(a,b,c,l) in enumerate([((42,13.5),(33,16),(27.6,27),.72),((44,13),(36,18),(31,29.5),.86),((46,13),(40,19),(36.4,28.6),.92),((47,13),(46,20),(42.2,28),.80),((48,13),(52,19),(48.6,28.4),.74),((50,13.5),(57,19),(55.4,27.4),.62),((52,14),(61,21),(61.6,31.5),.46),((45,13),(38,17),(33.6,25),.6),((49,13),(54,17),(59,26),.55),((44,14),(43,20),(39,25.6),.98),((50,14),(50,19),(52,26),.88)]):p.put(line([a,b,c],2.5,.55,2.1),l+.05*np.sin(YY*1.7),H)
    for P,w,l in[([(36,20),(38,11.6),(47,8.6),(56,10.4)],4.6,.80),([(40,19),(45,12.6),(54,11),(62,15)],4.2,.66),([(31,24),(32,15.4),(39,10.6),(46,10.4)],3.8,.92),([(44,19),(51,14.6),(59,15.4),(65.4,21)],3.6,.52),([(29,29),(27.6,21.4),(31.4,15.4)],3.0,.74),([(60,20),(64.6,25),(65.2,33)],3.0,.40),([(35,22),(40,15.6),(48,13.4)],2.2,1.0),([(42,22),(49,17),(57,18)],2.2,.84),([(48,24),(55,20.6),(61,23.6)],2.2,.70),([(33,27),(35,20.6),(41,17.4)],2.0,.94),
      ([(34,12.4),(30,9.6),(26.6,11)],1.5,.7),([(43,9.4),(41,5.8),(37.4,5.4)],1.5,.86),([(55,10.4),(60.4,7.6),(64,9.8)],1.5,.62),([(64,19),(68,19.6),(69,23.4)],1.4,.46),([(28,22),(24.4,22.6),(23.6,26.6)],1.4,.6)]:p.dark(np.roll(line(P,w,.5,w*.9),int(.7*Q),0),.22);p.put(line(P,w,.5,w*.9),l+.10*np.sin((XX*.8+YY)*1.5),H)
    return p
def vova():
    p=Pic(8);back(p,'#080c0a','#1c2a1c','#48602e',58,30);cx,ey=45,43;H=['#0c0807','#22150f','#3c261a','#5c3c28','#80583a','#a47a54']
    K=['#4e5260','#7c8292','#a6acba','#ccd0da','#eceef2'];neck(p,cx,71,10.6);tr=torso(p,K,75.5,42,.66)
    p.put(line([(31.5,75.5),(37,80.6),(45,82.4),(53,80.6),(58.5,75.5)],2.3),.62-.012*(XX-45),K);p.dark(line([(32,77.8),(37.6,82.6),(45,84.4),(52.6,82.6),(58,77.8)],.6),.35)
    for P in([(22,79),(20,84),(21,92)],[(68,79),(70,84),(69,92)]):p.dark(np.roll(line(P,6.4),int(.8*Q),1),.4);p.put(line(P,5.6),.5+.35*np.sin(XX*1.6),['#08080c','#14141a','#24242e','#3a3a48'])
    p.put(area([(26,42),(24.4,31),(27,20),(35,13),(47,10.6),(58,13.6),(65,21),(66,32),(64.4,42),(60,44),(30,44)]),.24,H)
    [ear(p,45+g*19.4,ey+4,g,l=.55 if g<0 else .38) for g in(-1,1)]
    m,L,_=head(p,(18.6,19.4,16.6,ey,71.0,8.4),base=.61);L=nose(p,L,cx,55.6,ey,1.08);p.put(m,L,SK);rim(p,m,'#ffa860',.5)
    for g in(-1,1):eye(p,cx+g*9.2,ey+.8,3.6,['#1c0e08','#4a2c18','#7a5030'],.20,1.7)
    for g in(-1,1):p.put(line([(cx+g*4.4,ey-5.2),(cx+g*9.4,ey-6.5),(cx+g*15.4,ey-4.6)],1.9,.8,2.0),.38,H)
    # легка борода: підборіддя, вуса, смужка по щелепі
    b=np.clip(1.15*G(cx,68.2,9.5,4.4)+.9*G(cx,64.6,2.2,1.6)+.75*G(cx-5.4,59.0,4.2,1.1,-.25)+.75*G(cx+5.4,59.0,4.2,1.1,.25)+sum(.62*G(cx+g*13.6,63,2.6,7,g*.42) for g in(-1,1)),0,1)*m
    gr=.72+.28*(p.rn.rand(W,W).repeat(Q,0).repeat(Q,1));p.glow(b*gr,'#3e2418',.88)
    smile(p,cx,62.0,6.2,.25,LIP,0);specs(p,ey+1.0,['#120c0a','#4a3020','#9a6a3c','#d8a868'],9.6,8.1,4.5,.95)
    # коротке об'ємне волосся хвилями, скроні коротші
    p.put(area([(26.8,38),(26,28),(29.5,19),(38,13),(49,11.4),(59,15),(64,23),(64.2,38),(62.4,32),(60.6,26.4),(54,23.8),(46,25.2),(38,23.4),(31,26.6),(28.6,32)]),.42-.010*(XX-38)-.006*(YY-16),H)
    for i,(x,y,r,l) in enumerate([(31,22,4,.62),(35.5,18.4,4.4,.80),(41,16,4.6,.92),(47,15,4.6,.82),(53,16.4,4.4,.66),(58.4,19.6,4,.5),(62,24.5,3.2,.36),(29.6,27,2.6,.45),(38.6,21.6,3.6,.66),(45,20.6,3.8,.72),(51.4,21,3.6,.56),(57,23.6,3,.42),(33.6,24,2.8,.52)]):
        a=.5*np.sin(i*2.1)-.5
        for k in range(3):q=r*(1-.26*k);p.put(line([(x-np.cos(a)*q,y+q*.45+k*.5),(x-q*.2,y-q*.62+k*.8),(x+np.cos(a)*q,y+q*.25+k*.6)],.6,.5,1.35),l-.17*k,H)
    return p
def dima():
    p=Pic(9);back(p,'#0c0808','#38201a','#8a5a30',30,34);cx,ey=45,43;H=['#050406','#0e0b0d','#1c1618','#302628','#4c3e3e','#6c5a56']
    B=['#24060e','#460e1c','#6c182a','#92283a','#b8485a'];neck(p,cx,72,13);tr=torso(p,B,75,45,.52)
    # комір поло
    for g in(-1,1):C=area([(45+g*13.4,71.6),(45+g*17.4,75.6),(45+g*10.6,84.4),(45+g*2,79.8)]);p.dark(np.roll(C,int(1.1*Q),0),.5);p.put(C,.74-.2*(g>0)+vol(C,1.4),B)
    p.dark(line([(45,80),(45.2,91)],.8),.6);[p.flat(G(45.4,y,.75),'#d8a0a0') for y in(84.4,)]
    p.put(area([(27,40),(26,30),(28,21),(36,15.4),(46,13.6),(56,15.6),(63,21.6),(64.4,31),(63.4,40),(58,42),(32,42)]),.22,H)
    [ear(p,45+g*20.0,ey+4,g,l=.55 if g<0 else .38) for g in(-1,1)]
    m,L,_=head(p,(19.0,20.0,18.4,ey,72.6,10.4),base=.61);L=nose(p,L,cx,55.6,ey,1.18);p.put(m,L,SK);rim(p,m,'#ffa050',.5)
    for g in(-1,1):eye(p,cx+g*9.3,ey+.9,3.7,['#140a06','#3a2214','#6a4426'],.12,1.75)
    for g in(-1,1):p.put(line([(cx+g*3.8,ey-4.4),(cx+g*9.4,ey-6.0),(cx+g*16.2,ey-4.2)],2.5,.9,2.7),.30-.0*g,H)
    # повна борода
    bd=area([(26.0,48),(28.4,56),(33.6,59.0),(38,57.6),(45,58.4),(52,57.6),(56.4,59.0),(61.6,56),(64.0,48),(64.6,58),(62,67),(55.6,74.6),(45,77.4),(34.4,74.6),(28,67),(25.4,58)]);bl=.36-.014*(XX-38)+.16*G(38,66,7,6)-.10*G(45,75,14,3);p.put(bd,bl,H)
    for i in range(120):
        a=p.rn.rand()*3.3-1.65;r=.72+.30*p.rn.rand();x=45+np.sin(a)*19*r;y=56.5+np.cos(a)*20*r
        if y<57:continue
        p.put(line([(x,y),(x+np.sin(a)*1.0,y+1.5),(x+np.sin(a)*1.2,y+3.0)],.65,.3)*np.clip(blur(bd,.6)*1.6,0,1),.42-.012*(x-38)+.32*(p.rn.rand()-.4),H)
    p.put(line([(35.6,61.4),(40,58.6),(45,58.0),(50,58.6),(54.4,61.4)],2.3,2.3,3.0),.36,H);[p.put(line([(45+g*1,57.4),(45+g*5,58.4),(45+g*9,61.2)],.7,.4),.7,H) for g in(-1,1)]
    smile(p,cx,62.6,5.6,.5,LIP,0)
    # коротка стрижка з піднятим чубом
    p.put(area([(27.0,39),(26.4,30),(28.6,22),(35,16.4),(45,14.4),(55,16.2),(61.8,22),(63.8,30),(63.2,39),(61.6,32),(59.4,26.6),(56.8,23.4),(51,24.6),(45,23.0),(38,24.4),(33.6,23.6),(30.6,27),(28.4,33)]),.34-.008*(XX-38),H)
    for i in range(30):t=i/29;x=30.6+t*29.6;y=23.2-5.0*np.sin(t*3.14)+p.rn.rand()*2.4;k=(t-.42)*4;p.put(line([(x,y),(x+k*.5,y-3.0),(x+k*1.2+p.rn.rand()-.5,y-5.2-1.6*p.rn.rand())],1.7,.45),.72-.40*t+.18*(p.rn.rand()-.5),H)
    # тризуб на грудях
    T=np.clip(sum(line(P,w) for P,w in(([(62.6,79.4),(62.6,85.6)],1),([(71.4,79.4),(71.4,85.6)],1),([(67,77.6),(67,88.4)],1.1),([(62.6,85.6),(71.4,85.6)],1),([(64.6,85.4),(65.2,82.6),(66.6,80.8)],.8),([(69.4,85.4),(68.8,82.6),(67.4,80.8)],.8))),0,1);p.dark(np.roll(T,int(.8*Q),0),.4);p.flat(T,'#f4ece4')
    return p
F35={'З':'110001010001110','С':'011100100100011','У':'101101011001110','-':'000000111000000','К':'101101110101101','О':'010101101101010','Т':'111010010010010','И':'10011001101111011001',' ':'0'*15}
def danya():
    p=Pic(12);back(p,'#0a080c','#34201c','#94602c',28,32);cx,ey=45,45;H=['#0e0705','#28140e','#46241a','#683828','#8e5238','#b67650']
    J=['#0c0a10','#1a161e','#2a242e','#3e3642','#5a5060'];neck(p,cx,73,9.4);tr=torso(p,J,78,42,.48)
    hb=area([(22,80),(24,71),(30,66.6),(60,66.6),(66,71),(68,80),(58,85),(45,87),(32,85)]);p.put(hb,.42+vol(hb,2.6,1.2),J);p.put(area([(31,70),(59,70),(57,78),(50,82.4),(45,83.4),(40,82.4),(33,78)]),.12,J);neck(p,cx,70,9,.36)
    for g in(-1,1):C=area([(45+g*12,69.6),(45+g*18.6,67.6),(45+g*21.6,73),(45+g*17,81),(45+g*5,86),(45+g*1,83.6),(45+g*9.4,78.6)]);p.put(C,.62-.2*(g>0)+vol(C,1.9,1.3),J)
    for g in(-1,1):p.put(line([(45+g*7,83.6),(45+g*8.4,87),(45+g*7.6,92)],1.1),.9-.2*(g>0),['#3a3440','#6e6672','#a89ea8'])
    # велика кучерява шапка волосся ззаду
    p.put(area([(22.0,52),(17.4,41),(17.6,28),(24,16),(35,9),(47,6.6),(59,10),(68,19),(72.6,31),(72.4,43),(68,52),(60,52),(30,52)]),.16,H)
    def curls(P,sd,lo):
        for i,(x,y,r) in enumerate(P):
            l=lo+.62*np.clip(1-(np.hypot(x-34,(y-14))/40),0,1)+(p.rn.rand()-.5)*.18;a0=p.rn.rand()*6.28;T=[(x+np.cos(a0+t)*r*(1-.10*t),y+np.sin(a0+t)*r*.9*(1-.10*t)) for t in np.linspace(0,4.6,7)];p.dark(np.roll(line(T,r*.95),int(.7*Q),0),.42);p.put(line(T,r*.50,.45,r*.66),l+.16*np.clip((y-YY)/r,-1,1),H)
    pts=[]
    for i in range(84):
        t=(i+.5)/84;a=i*2.39996;r=t**.5;x=45+np.cos(a)*27*r;y=30+np.sin(a)*23*r
        if y>33 and abs(x-45)<17.5:continue
        pts.append((x,y,2.8+p.rn.rand()*1.2))
    curls(pts,1,.24)
    [ear(p,45+g*18.4,ey+6,g,l=.58 if g<0 else .42) for g in(-1,1)]
    m,L,_=head(p,(17.8,18.8,16.0,ey,73.4,8.2),base=.66);L=nose(p,L,cx,59.6,ey+2,1.02)
    for g in(-1,1):L=L-.07*G(cx+g*10,62.6,.9,3.2,g*-.5)+.10*G(cx+g*11.6,58.6,4,2.8)
    p.put(m,L,SK);rim(p,m,'#ffa860',.5)
    for g in(-1,1):p.glow(G(cx+g*11.6,59.4,4,2.6)*m,'#e0705a',.24)
    smile(p,cx+.2,66.6,8.0,2.3,['#5a2420','#9a4c44','#c4746a','#dc9c8e','#f0c0b0'],0,side=.5)
    # чуб над чолом
    p.put(area([(24,42),(23,30),(27,18),(36,12),(47,10),(58,13),(66,20),(68,31),(66,42),(63,37),(59,34),(52,33),(46,34),(39,33.4),(31,34.6),(27,38)]),.14,H);C_=[(45+np.cos(i*2.39996)*21.5*((i+.5)/38)**.5,21.4+np.sin(i*2.39996)*11.8*((i+.5)/38)**.5,3.0+p.rn.rand()*1.1) for i in range(38)];curls(C_,3,.18)
    curls([(29,33,2.4),(33,30.6,2.6),(37.6,32,2.5),(42,30.4,2.7),(46.6,32,2.5),(51,30.4,2.6),(55.4,32.4,2.5),(60,31.4,2.5),(27.2,38,2.1),(62.6,37,2.1),(35.4,28,2.6),(44.4,27.2,2.7),(53,27.6,2.6)],2,.20)
    # котячі вушка
    for g in(-1,1):
        E=[(45+g*10.5,20.5),(45+g*21.5,6.0),(45+g*26,24.6)] if g>0 else [(45-10.5,20.5),(45-21.5,6.0),(45-26,24.6)]
        O=area([E[0],((E[0][0]+E[1][0])/2-g*.9,(E[0][1]+E[1][1])/2-1.0),E[1],((E[2][0]+E[1][0])/2+g*1.2,(E[2][1]+E[1][1])/2),E[2],((E[0][0]+E[2][0])/2,(E[0][1]+E[2][1])/2+1.6)]);p.dark(np.roll(O,(int(1.2*Q),int(.6*Q)),(0,1)),.55)
        TL=['#04201f','#0a4040','#12686a','#1c9696','#4cc8c0'];p.put(O,.55-.18*(g>0)+vol(O,1.5,1.2),TL);c=np.mean(E,0);I=area([tuple(c+(np.array(q)-c)*.52+(0,.8)) for q in E]);p.put(I,.18+.02*(YY-10),TL)
    # широкі жовто-зелені окуляри
    y0,y1=ey-7.6,ey+9.4;V=[(18.4,y0+.6),(32,y0-.4),(58,y0-.4),(71.6,y0+.6),(72,ey+3),(70,y1-1.4),(58,y1+.2),(51,y1-1.6),(47.6,ey+4.4),(45,ey+3.4),(42.4,ey+4.4),(39,y1-1.6),(32,y1+.2),(20,y1-1.4),(18,ey+3)];m=area(V)
    for g in(-1,1):eye(p,cx+g*9.4,ey+3.9,3.7,['#1c120a','#4a3018','#7a5a30'],.10,2.0);p.put(line([(cx+g*4.6,ey-.4),(cx+g*9.6,ey-1.2),(cx+g*15,ey+.4)],1.4,.8,1.5),.3,H)
    g_=np.clip((XX-18)/54,0,1);v=p.ramp(.25+.6*np.abs(g_-.42)+.02*(ey-YY),['#d8e04a','#a8d83c','#6cc040','#2c9a58']);a_=m*np.clip(.80-.30*(YY-ey+1)/6,.50,.80);p.c=p.c*(1-a_)[...,None]+v*a_[...,None];p.glow(area([(24,y0),(30,y0),(25,y1),(19,y1)],False)*m,'#ffffff',.22)
    p.dark(np.roll(line(V+[V[0]],1.2),int(.9*Q),0)*(1-m),.4);p.put(line(V+[V[0]],1.35),.62-.03*(YY-ey),['#063a44','#0e6a78','#1ca4b0','#6ce0e0'])
    p.txt=('ЗСУ - КОТИКИ',ey-5.0);return p
def fin(p):
    im=p.out()
    if getattr(p,'txt',0):# літери ставляться точка в точку, інакше на такому розмірі їх не прочитати
        s,y=p.txt;y=int(round(y));w=sum(2 if c==' ' else len(F35[c])//5+1 for c in s)-1;x=45-w//2
        for c in s:
            if c==' ':x+=2;continue
            k=len(F35[c])//5
            for i,b in enumerate(F35[c]):
                if b=='1':im[y+i//k,x+i%k]=(18,58,30)
            x+=k+1
    return im
ALL=dict(frdan=danya,frdim=dima,frvov=vova,frsev=seva)
if __name__=='__main__':
    P={k:fin(f()) for k,f in ALL.items()}
    if sys.argv[1:2]==['pv']:os.makedirs('/tmp/s',exist_ok=True);Image.fromarray(np.hstack([cv2.resize(P[k],None,fx=5,fy=5,interpolation=0) for k in('frsev','frvov','frdim','frdan')])).save('/tmp/s/ports.png');sys.exit()
    R_=os.path.dirname(os.path.abspath(__file__))+'/../../';webp=lambda a:(lambda b:(Image.fromarray(a).save(b,'WEBP',lossless=True,method=6),b.getvalue())[1])(io.BytesIO());o=open(R_+'boss/friends.js').read()
    for k in P:o,n=re.subn(r"(bossSet\('%s',.*,')data:image/webp;base64,[A-Za-z0-9+/=]+('\);)"%k,lambda m:m[1]+'data:image/webp;base64,'+base64.b64encode(webp(P[k])).decode()+m[2],o);assert n==1
    open(R_+'boss/friends.js','w').write(o);open(R_+'img/w/danya.webp','wb').write(webp(P['frdan'].repeat(2,0).repeat(2,1)))
