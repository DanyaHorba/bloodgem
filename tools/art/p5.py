import json,io,base64,sys,re,cv2
import m5
from m5 import *
from multiprocessing import Pool
from PIL import Image
HV=dict(mar=('#f0e8dc','#b0a090',.4,0,0,2,.010,10),mar2=('#c8b8a8','#847468',.5,0,0,2,.012,10),nav=('#8a3040','#4a1420',.6,0,0,4,.012,12),stone=('#d8ccc0','#94867a',.7,0,0,2,.012,10),stone2=('#eee6da','#b0a294',.6,0,0,2,.012,10))
CA=dict(stone=('#3a1418','#16060a',.8,0,0,2,.014,10),stone2=('#5e2226','#280c10',.8,0,0,2,.016,10))
def P_(f,pal=CA):
    def g():
        PAL[0]=pal;s=S();c5b.g5(s);PAL[0]={};f(s);return s
    return g
def bricks(s,x0,x1,y,h,d=.30,m=('stone','stone2')):
    n=int((x1-x0)/.42);k=int(h/.34)
    for j in range(k):
        s.grp()
        for i in range(n+(j%2)):
            x=x0+(i+.5-(j%2)*.5)*(x1-x0)/n
            if noise(i,j+int(y*7))<.05:continue
            s.c(A(x-.12,y,j*.34+.17),A(x+.12,y,j*.34+.17),.19,.19,m[(i*3+j)%2],.03,d/.19,(0,1,0))
def tower(sd):
    def f(s):
        h=3.0+.8*noise(sd,1)
        for j in range(int(h/.4)):
            s.grp();[s.e(A(cos(a)*.92,sin(a)*.92,j*.4+.2),.30,'stone2' if (i+j)%3 else 'stone',.04) for i,a in enumerate(np.linspace(0,TAU,14)[:-1]+j*.24)]
        s.grp();s.c(A(0,0,h*.0),A(0,0,h),.86,.84,'stone',.02)
        if sd%2==0:s.grp();[s.c(A(cos(a)*1.0,sin(a)*1.0,h),A(cos(a)*1.0,sin(a)*1.0,h+.42),.19,.17,'stone2',.02) for a in np.linspace(0,TAU,9)[:-1]]
        else:s.grp();s.c(A(0,0,h),A(0,0,h+1.7),1.22,.03,'nav',.03);s.c(A(0,0,h+1.6),A(0,0,h+2.1),.05,.004,'go')
        for a,z in((.9,1.0),(2.0,1.9),(1.4,2.7)):
            if z<h:s.grp();s.c(A(cos(a)*1.02,sin(a)*1.02,z),A(cos(a)*1.02,sin(a)*1.02,z+.42),.13,.10,'cy',.01)
        brot(s,A(.7,.9,.2),.35,sd);brot(s,A(-.8,.6,h*.7),.26,sd+4)
    return f
def wall5(br):
    def f(s):
        h=1.9 if not br else 1.1;bricks(s,-1.6,1.6,0,h)
        if not br:s.grp();[s.c(A(x,0,h),A(x,0,h+.36),.20,.18,'stone2',.02) for x in(-1.4,-.7,0,.7,1.4)]
        s.grp();[s.c(A(x,.34,.05),A(x+.02,.38,.7+.3*noise(i,2)),.05,.02,'cy',.01) for i,x in enumerate((-.9,.1,.95))]
        brot(s,A(1.1,.35,.2),.26,3)
    return f
def ban5(s):
    s.grp();s.c(A(0,0,0),A(0,0,2.6),.055,.045,'irn');s.c(A(-.5,0,2.5),A(.5,0,2.5),.04,.04,'go');s.c(A(0,0,2.6),A(0,0,2.95),.08,.004,'go');s.grp();[s.c(A(x,.05,2.42),A(x*1.05,.07+.03*sin(i*2),1.05-.35*(1-abs(x)*1.6)-.2*(i%2)),.075,.06,'vel' if i%2 else 'nav2',.03,.35,(0,1,0)) for i,x in enumerate(np.linspace(-.42,.42,8))];s.grp();s.t(A(0,.13,1.85),A(0,1,0),.17,.025,'go',.005);[s.c(A(cos(a)*.18,.13,1.85+sin(a)*.18),A(cos(a)*.28,.13,1.85+sin(a)*.28),.02,.004,'go') for a in np.linspace(0,TAU,9)[:-1]]
def pil5(br):
    def f(s):
        h=2.6 if not br else 1.2;s.grp();s.c(A(0,0,0),A(0,0,.22),.46,.42,'stone2',.02);s.grp();[s.c(A(cos(a)*.22,sin(a)*.22,.2),A(cos(a)*.19,sin(a)*.19,h),.10,.09,'stone2' if i%2 else 'stone',.012) for i,a in enumerate(np.linspace(0,TAU,13)[:-1])];s.grp();s.t(A(0,0,.3),A(0,0,1),.33,.045,'go',.01)
        if not br:s.grp();s.c(A(0,0,h),A(0,0,h+.26),.30,.44,'stone2',.02);s.t(A(0,0,h+.05),A(0,0,1),.31,.035,'go');chain_(s,[A(.34,.2,h-.1),A(.1,.42,h-.9),A(-.32,.22,h-.2)],.028);skul(s,A(0,.40,h+.1),.12)
        else:brot(s,A(0,.1,h),.26,3)
    return f
def fen5(s):s.grp();[s.c(A(x,0,0),A(x,0,1.15+.12*(i%2)),.035,.03,'irn') for i,x in enumerate(np.linspace(-.9,.9,8))];s.c(A(-1,0,.3),A(1,0,.3),.03,.03,'irn');s.c(A(-1,0,.95),A(1,0,.95),.03,.03,'irn');s.grp();[s.c(A(x,0,1.15+.12*(i%2)),A(x,0,1.45+.12*(i%2)),.06,.004,'mar',.01) for i,x in enumerate(np.linspace(-.9,.9,8))]
def crys(m,sd,k=6):
    def f(s):
        s.mat('cr1',*m[0]);s.mat('cr2',*m[1])
        for i in range(k):
            a=i*2.4+sd;q=.10+.09*i;p=A(cos(a)*q,sin(a)*q,0);d=nr(A(cos(a)*.35,sin(a)*.3,1));L=(1.5-.19*i)*(1 if sd%2 else .72);s.grp();s.c(p,p+d*L*.72,.17-.014*i,.19-.016*i,'cr1' if i%2 else 'cr2',.0);s.c(p+d*L*.72,p+d*L,.19-.016*i,.01,'cr1' if i%2 else 'cr2',.0)
        s.grp();[s.e(A(cos(a)*.5,sin(a)*.45,.04),.15,'stone',.04) for a in np.linspace(0,TAU,9)[:-1]]
    return f
R_=[('#ff4038','#a00c14',.12,.1,.55,5,.004,8),('#c01c24','#50060c',.12,.2,.25,5,.004,8)];B_=[('#a8d8ff','#4a7ae0',.1,.1,.55,5,.004,8),('#e8f4ff','#8ab0e8',.1,.1,.3,5,.004,8)];G_=[('#ffe8a0','#c88a30',.1,.3,.5,5,.004,8),('#fff6d8','#d8a850',.1,.3,.3,5,.004,8)]
def gate5(s):# брама тронної вежі
    for g in(-1,1):
        for j in range(9):s.grp();[s.e(A(g*1.9+cos(a)*.52,sin(a)*.52,j*.42+.2),.26,'stone2' if (i+j)%3 else 'stone',.04) for i,a in enumerate(np.linspace(0,TAU,10)[:-1]+j*.3)]
        s.grp();s.c(A(g*1.9,0,0),A(g*1.9,0,3.8),.5,.48,'stone');s.grp();s.c(A(g*1.9,0,3.8),A(g*1.9,0,5.0),.80,.03,'nav',.03);skul(s,A(g*1.9,.60,2.7),.24)
        s.grp();[s.c(A(g*(1.35+.05*k),.55,3.2-.2*k),A(g*(1.35+.05*k),.60,1.4),.07,.05,'vel',.02,.4) for k in range(4)]
    s.grp();s.c(A(-1.5,0,3.25),A(1.5,0,3.25),.34,.34,'stone2',.03);s.grp();[s.c(A(x,.1,3.5),A(x,.05,4.1+.4*(1-abs(x))),.09,.004,'go',.01) for x in np.linspace(-1.2,1.2,7)];s.grp();s.c(A(0,-.1,.0),A(0,-.1,2.3),1.35,1.3,'void',.02,.3,(0,1,0));s.grp();s.t(A(0,.28,3.25),A(0,1,0),.30,.06,'go',.01);s.e(A(0,.30,3.25),.17,'cy')
def mir5(on):
    def f(s):
        PAL_=None;s.mat('gl5',*(('#d8e4f0','#4a5c78',.05,1,.3,5,.004,5) if on else ('#1a1420','#08060a',.3,.4,0,5,.02,9)));C=A(0,0,1.35);s.grp();s.c(A(0,0,0),A(0,0,.2),.55,.45,'stone2',.02);s.c(A(0,0,.2),A(0,0,.6),.12,.12,'go2');s.grp();s.c(C-A(0,.02,.62),C+A(0,-.02,.62),.44,.44,'gl5',.0,.14,(0,1,0));s.grp();P=[C+A(cos(a)*.52,0,sin(a)*(1.08)) for a in np.linspace(0,TAU,25)];s.chain(P,.085,.085,'go',.01);s.grp();[s.c(P[i],P[i]+(P[i]-C)*.32,.05,.006,'go' if i%2 else 'mar',.01) for i in range(0,24,2)];skul(s,C+A(0,.08,1.2),.17)
        if not on:s.grp();[s.chain([C+A(0,.09,.1),C+A(cos(a)*.25,.09,.1+sin(a)*.4),C+A(cos(a+.3)*.42,.09,sin(a+.3)*.8)],.014,.008,'mar',.003) for a in(.3,1.5,2.7,3.9,5.1)]
    return f
def alt5(on):
    def f(s):
        s.grp();s.c(A(0,0,0),A(0,0,.3),.75,.62,'stone2',.03);s.grp();s.c(A(0,0,.3),A(0,0,.95),.32,.46,'stone',.03);s.t(A(0,0,.95),A(0,0,1),.42,.05,'go');s.grp();H=A(0,0,1.32)
        s.e(H+A(-.09,0,.05),.19,'cy' if on else 'br2',.06);s.e(H+A(.10,.0,.08),.17,'cy' if on else 'br2',.06);s.c(H,H-A(-.03,0,.26),.18,.05,'cy' if on else 'br2',.06);s.grp();[s.chain(spl([A(cos(a)*.62,sin(a)*.55,.2),A(cos(a)*.60,sin(a)*.55,.95),A(cos(a)*.22,sin(a)*.2,1.62)],5),.05,.015,'br2' if not on else 'go2',.01) for a in np.linspace(0,TAU,7)[:-1]]
    return f
def key5(f_,d):
    def f(s):
        z=.62+.08*abs(sin(f_*TAU/4));s.mat('go',*(('#ffd060','#a86c20',.18,1,.15,3,.006,14)));C=A(0,-.30,z+.10);s.grp();s.t(C,A(1,0,.0),.26,.08,'go',.01);s.grp();s.c(C+A(0,.26,0),C+A(0,1.0,.05),.075,.07,'go',.01);[s.c(C+A(0,.98-.16*k,.05),C+A(0,.98-.16*k,-.25+.05*k),.055,.05,'go') for k in range(3)];s.grp();s.e(C+A(.0,.02,.0),.13,'mar',.01);[s.e(C+A(g*.10,.08,.02),.055,'void') for g in(-1,1)]
        for i,(g,y) in enumerate(((-1,0),(1,0),(-1,.45),(1,.45))):q=f_*TAU/4+(i in(1,2))*pi;s.grp();s.chain([A(g*.08,y-.2,z),A(g*.30,y-.2+.14*sin(q),z*.6),A(g*.30,y-.2+.24*sin(q),.03+.12*max(0,cos(q)))],.04,.022,'mar',.01)
    return f
def throne(s):
    s.grp();s.c(A(-.5,0,.3),A(.5,0,.3),.5,.5,'stone2',.03,.6,(0,0,1));s.grp();s.c(A(0,.1,.75),A(0,.12,.76),.55,.52,'vel',.03,.3,(0,0,1));s.grp();[s.c(A(x,-.42,.6),A(x*1.3,-.5,2.6+.9*(1-abs(x)*1.4)),.13,.02,'irn' if i%2 else 'nav',.02) for i,x in enumerate(np.linspace(-.6,.6,9))];[skul(s,A(g*.62,.35,1.05),.15) for g in(-1,1)];s.grp();s.t(A(0,-.36,2.2),A(0,1,0),.25,.04,'go');s.e(A(0,-.34,2.2),.13,'cy')
def tomb5(s):bricks(s,-.8,.8,0,.7);s.grp();s.c(A(-.6,0,.85),A(.6,0,.85),.35,.35,'stone2',.02,.4,(0,0,1));s.grp();[s.c(A(x,.1,.9),A(x,.1,1.15+.1*i%.2),.05,.045,'por') for i,x in enumerate((-.4,-.1,.2,.45))];s.grp();[s.e(A(x,.1,1.28),.045,'cy2') for x in(-.4,-.1,.2,.45)]
def harch(s):# небесна арка
    for g in(-1,1):s.grp();[s.c(A(g*1.7+cos(a)*.26,sin(a)*.26,.2),A(g*1.7+cos(a)*.22,sin(a)*.22,3.2),.11,.10,'stone2',.012) for a in np.linspace(0,TAU,12)[:-1]];s.c(A(g*1.7,0,0),A(g*1.7,0,.25),.52,.46,'stone',.02);s.t(A(g*1.7,0,3.2),A(0,0,1),.34,.07,'go');wing(s,A(g*1.75,-.05,3.3),g,1.0,.5,8,'mar')
    s.grp();s.chain([A(cos(a)*1.7,0,3.35+sin(a)*1.0) for a in np.linspace(0,pi,13)],.22,.22,'stone2',.03);s.grp();s.chain([A(cos(a)*1.7,.22,3.35+sin(a)*1.0) for a in np.linspace(0,pi,13)],.05,.05,'go',.01);s.grp();s.t(A(0,.1,4.75),A(0,1,0),.34,.05,'go');[s.c(A(cos(a)*.36,.1,4.75+sin(a)*.36),A(cos(a)*.62,.1,4.75+sin(a)*.62),.04,.005,'go') for a in np.linspace(0,TAU,13)[:-1]]
def hcol(br):
    def f(s):
        h=2.7 if not br else 1.1;s.grp();s.c(A(0,0,0),A(0,0,.2),.42,.36,'stone',.02);[s.c(A(cos(a)*.20,sin(a)*.20,.2),A(cos(a)*.17,sin(a)*.17,h),.09,.08,'stone2',.012) for a in np.linspace(0,TAU,13)[:-1]];s.grp();s.t(A(0,0,.26),A(0,0,1),.29,.04,'go')
        if not br:s.grp();s.c(A(0,0,h),A(0,0,h+.24),.26,.40,'stone2',.02);s.t(A(0,0,h+.05),A(0,0,1),.28,.03,'go')
        brot(s,A(.14,.24,.4),.2,4)
    return f
def hten(s):# руїна храму
    for x in(-1.5,-.5,.5,1.5):s.grp();s.c(A(x,0,0),A(x,0,2.2),.20,.17,'stone2',.02);s.t(A(x,0,2.2),A(0,0,1),.23,.05,'go')
    s.grp();s.c(A(-1.9,0,2.45),A(1.9,0,2.45),.26,.26,'stone',.03);s.grp();[s.c(A(-1.7+k*.28,0,2.7+k*.17),A(1.7-k*.28,0,2.7+k*.17),.14,.14,'stone2',.03) for k in range(6)];s.grp();s.e(A(0,.15,2.95),.18,'cy2');s.grp();s.c(A(-1.9,0,.05),A(1.9,0,.05),.42,.42,'stone',.03,.3,(0,0,1))
Q=.785;PR=dict(tw50=(P_(tower(0)),30,Q),tw51=(P_(tower(1)),30,Q),tw52=(P_(tower(4)),30,1.2),wl50=(P_(wall5(0)),32,Q),wl51=(P_(wall5(0)),32,2.356),wl52=(P_(wall5(1)),32,Q),wl53=(P_(wall5(1)),32,2.356),ban5=(P_(ban5),36,Q),ban6=(P_(ban5),36,2.356),pl50=(P_(pil5(0)),36,Q),pl51=(P_(pil5(1)),36,Q),fen5=(P_(fen5),34,Q),fen6=(P_(fen5),34,2.356),
 cr50=(P_(crys(R_,1)),32,.6),cr51=(P_(crys(R_,2)),32,.6),cr52=(P_(crys(R_,4,4)),32,.6),cr53=(P_(crys(B_,1)),36,.6),cr54=(P_(crys(B_,2)),36,.6),cr55=(P_(crys(G_,3)),34,.6),cr56=(P_(crys(G_,4,4)),34,.6),gt50=(P_(gate5),34,Q),mr50=(P_(mir5(1)),36,Q),mr51=(P_(mir5(0)),36,Q),al50=(P_(alt5(0)),36,Q),al51=(P_(alt5(1)),36,Q),thr5=(P_(throne),36,Q),tm50=(P_(tomb5),32,Q),
 hr50=(P_(harch,HV),36,Q),hr51=(P_(harch,HV),36,2.356),hc50=(P_(hcol(0),HV),38,Q),hc51=(P_(hcol(1),HV),38,Q),ht50=(P_(hten,HV),36,Q),ht51=(P_(hten,HV),36,2.356),an50=(lambda:pal(HV,c5.angel),36,.9),an51=(lambda:pal(HV,c5.angel),36,2.2),crs5=(lambda:pal({},c5b.cross5),34,.9))
for d in range(4):
    for f in range(4):PR[f'ky{d}{f}']=(P_(key5(f,d)),30,d*pi/2+pi/4)
def job(k):
    f,sc,dr=PR[k];W,H=720,640;r=R3(2);s=f();im=finish(r.go(s.text(W,H,W/2,int(H*.8),sc,dr),W,H)).copy();y,x=np.nonzero(im[...,3]);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1;return k,im[y0:y1,x0:x1],int(x0-W/2),int(y0-int(H*.8))
def bossfr(k):
    G='/home/claude/gc2/boss/';t=open(G+k+'.js').read();m=re.search(r"bossSet\('%s',(\{.*?\}),'data:image/webp;base64,([^']+)'"%k,t);j=json.loads(m[1]);im=np.array(Image.open(io.BytesIO(base64.b64decode(m[2]))).convert('RGBA'));x,y,w,h,_,_=j.get('idle0_1') or j['idle0_0'];return im[y:y+h,x:x+w]
if __name__=='__main__':
    L=sys.argv[1:] or list(PR)
    with Pool(2) as p:O=p.map(job,L,chunksize=1)
    if not sys.argv[1:]:
        c=[o for o in O if o[0]=='crs5'][0];O=[o for o in O if o[0]!='crs5']
        for i,k in enumerate(('mb1','mb2','king','grimar','mord','toad','blekota','poloz','scarab','blind','keeper')):
            q=bossfr(k);K=78/max(q.shape[0],q.shape[1]*.8);q=cv2.resize(q,None,fx=K,fy=K,interpolation=cv2.INTER_AREA);h,w=q.shape[:2];cv=np.zeros((150,190,4),np.uint8);X,Y=95,140
            def pa(im,x,y,fg):
                a=im[...,3:]/255.;a=(a>.5)*1.;y0=max(0,y);x0=max(0,x);s=im[y0-y:,x0-x:][:150-y0,:190-x0];a=a[y0-y:,x0-x:][:150-y0,:190-x0];t=cv[y0:y0+s.shape[0],x0:x0+s.shape[1]];rgb=s[...,:3]*(1-fg)+np.array([92,40,46])*fg;t[...,:3]=(t[...,:3]*(1-a)+rgb*a);t[...,3:]=np.maximum(t[...,3:],(a*255).astype(np.uint8))
            pa(c[1],X+c[2],Y+c[3],0);pa(q,X-w//2,Y-26-h,.38);y,x=np.nonzero(cv[...,3]);O.append((f'crx{i}',cv[y.min():y.max()+1,x.min():x.max()+1],int(x.min()-X),int(y.min()-Y)))
    O.sort(key=lambda o:-o[1].shape[0]);x=y=h=0;AW=1500;P=[]
    for o in O:
        a,b=o[1].shape[:2]
        if x+b+1>AW:x=0;y+=h+1;h=0
        P.append((o,x,y));x+=b+1;h=max(h,a)
    at_=np.zeros((y+h+1,AW,4),np.uint8);m={}
    for o,x,y in P:a,b=o[1].shape[:2];at_[y:y+a,x:x+b]=o[1];m[o[0]]=[x,y,b,a,o[2],o[3]]
    im=Image.fromarray(at_);b=io.BytesIO();im.save(b,'WEBP',quality=86,method=6)
    if not sys.argv[1:]:json.dump([m,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()],open('/tmp/p5.json','w'))
    bg=Image.new('RGBA',im.size,(96,60,54,255));bg.alpha_composite(im);bg.convert('RGB').save('/tmp/p5.png');print(im.size,len(m),len(b.getvalue())//1024)
