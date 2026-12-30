from kit import *
import m5,c5b
OUT={}
def pivz(L,c,a):rigid(L,raxis((0,0,1),a),c)
def box(s,a,b,w,m,q,n,k=.01):s.c(a,b,w,w,m,k,q,n)
# --- Ключник: двері в повітрі, замки клацають, він виходить / ключ повертається в ньому самому, він розчиняється навпіл
def dmat(s):# власні матеріали речей, щоб темнішала лише постать
    for k in('irn','go2','go','nav','void'):
        if 'd'+k not in s.mi:s.mi['d'+k]=len(s.m);s.m.append(list(s.m[s.mi[k]]))
def door(s,op,lk,dy=0.):# op 0..1 відчинено, lk скільки замків уже впало (0..3)
    dmat(s);Y=-.10+dy;W=.82;H_=2.75;N=A(0,1,0)
    for g in(-1,1):s.grp();s.c(A(g*(W+.10),Y,.10),A(g*(W+.10),Y,H_),.13,.13,'dirn',.01,.8,N);s.grp();[s.t(A(g*(W+.10),Y,z),A(0,0,1),.14,.03,'dgo',.01) for z in(.16,.95,1.8,H_-.05)]
    s.grp();P=[A(cos(a)*(W+.10),Y,H_+sin(a)*.62) for a in np.linspace(0,pi,9)];s.chain(P,.13,.13,'dirn',.02);s.grp();[s.c(P[i]*A(1,1,1),P[i]+A(cos(i/8*pi)*.22,0,.10+sin(i/8*pi)*.20),.045,.006,'dgo',.01) for i in range(1,8)]
    s.grp();s.c(A(-W-.18,Y,.05),A(W+.18,Y,.05),.10,.10,'dirn',.01,.9,N)
    s.grp()# чорнота в отворі
    for i in range(7):x=(i-3)*.26;s.c(A(x,Y-.10,.10),A(x,Y-.10,H_+.55*sqrt(max(0,1-(x/W)**2))),.16,.14,'dvoid',.01,.3,N)
    L=len(s.p)
    for g in(-1,1):# дві стулки
        n0=len(s.p);s.grp()
        for i in range(3):x=g*(.13+.265*i);top=H_+.50*sqrt(max(0,1-(x/(W+.05))**2));s.c(A(x,Y+.04,.16),A(x,Y+.04,top),.145,.135,'dnav',.004,.42,N)
        for z in(.55,1.40,2.25):s.grp();s.c(A(g*.06,Y+.11,z),A(g*.74,Y+.11,z),.060,.060,'dirn',.01,.5,N);[s.e(A(g*x,Y+.15,z),.026,'dgo',.0) for x in(.14,.40,.66)]
        s.grp();s.t(A(g*.14,Y+.17,1.15),N,.085,.018,'dgo',.01);a=-g*2.25*op;pivz(s.p[n0:],A(g*(W+.02),Y,0),a if 1 else 0)
    for i,z in enumerate((1.85,1.38,.92)):# навісні замки
        t=max(0,min(1,lk-i));n0=len(s.p)
        if t>=1 and lk>i+1.5:continue
        s.grp();s.c(A(0,Y+.24,z-.10),A(0,Y+.24,z-.20),.15,.14,'dgo2',.02,.5,N);s.grp();s.t(A(0,Y+.22,z+.04),N,.095,.028,'dirn',.01);s.grp();s.e(A(0,Y+.32,z-.14),.036,'cy',.0)
        if t>0:rigid(s.p[n0:],raxis((0,1,0),1.2*t),A(0,Y+.24,z),(.25*t*(1 if i%2 else -1),.35*t,-(z-.12)*t*t))
def klm():return m5.MOD5['warden'][0]('idle',0)
def kl_door(u):s=klm();s.p=[];door(s,0,u*3.,-.95);return s
def kl_emp(u):s=klm();s.p=[];door(s,1,9,-.95);return s
def kl_ent(u):
    s=klm();dmat(s);op=seg(u,0,.34);k=seg(u,.22,.80);cl=seg(u,.86,1)
    if u<.16:s.p=[]
    else:
        D(s,lambda p:A(p[0]*(.50+.50*k),p[1]*(.4+.6*k)-.34*(1-k)+1.05*sm((k-.3)/.7)*0,p[2]*(.72+.28*k)))
        for p in s.p:p[10]*=.72+.28*k;p[11]*=.72+.28*k
        b=.10*sin(k*pi*2);D(s,lambda p:bend(p,.3,1.6,.28*(1-k)+b*.4));tint(s,[m for m in s.mi if m not in('cy','go') and m[0]!='d'],'#0c0a10',1-seg(u,.2,.55),'#060508');glow(s,('cy',),1.2)
        for p in s.p:
            for i in(5,8):p[i]+=.95*seg(u,.34,.80)-.95
    door(s,op,9,-.95);return s
def kl_fin(u):
    s=klm();G=groups(s);KY=[p for p in s.p if 38<=p[1]<=43 or 0];a=seg(u,.02,.20)
    # великий ключ: береться сам, входить у шпару й повертається
    big=[g for g in G if any(has(s,p,'go','go2') for p in G[g]) and cen(G[g])[0]>.42 and max(max(p[6],p[9]) for p in G[g])>1.9 and min(min(p[6],p[9]) for p in G[g])<1.2]
    KEY=[p for g in big for p in G[g]];Ik={id(p) for p in KEY};op=seg(u,.40,.62);bot=seg(u,.70,.98)
    hole=A(0,.50,2.24)
    if KEY:
        E=[e for p in KEY for e in ends(p)];lo=min(E,key=lambda e:e[2]);hi=max(E,key=lambda e:e[2]);L=np.linalg.norm(hi-lo)
        q=seg(u,.0,.18);tn=seg(u,.22,.34)
        # ключ зменшується до замка: руків'я назовні, борідка всередину
        R0=raxis((1,0,0),-pi/2*q);rigid(KEY,R0,lo);c=lo;sc=1-.45*q;tg=lerp(lo,hole-A(0,.18*seg(u,.14,.2),0),q)
        for p in KEY:
            for i in(4,7):v=(A(*p[i:i+3])-lo)*sc+tg;p[i:i+3]=list(v)
            p[10]*=sc;p[11]*=sc;p[12]*=sc
        rigid(KEY,raxis((0,1,0),pi*.5*tn),tg)
        if u>.40:# випадає й лишається на підлозі
            f=seg(u,.40,.58);rigid(KEY,raxis((1,0,0),-.0),tg,(0,.55*f,0));zb=min(min(p[6]-p[10],p[9]-p[11]) for p in KEY)
            for p in KEY:
                for i in(6,9):p[i]-=zb*f*f
    REST=[p for p in s.p if id(p) not in Ik]
    s.mat('cut','#6a2228','#2c0c12',.7,0,.10,7,.010,14);s.mat('lit','#ffdf9a','#ffb040',.5,0,1.2);nv=[]
    if op>0:
        out=[];GR={}
        for p in REST:GR.setdefault(p[1],[]).append(p)
        for g_,L_ in GR.items():# ріжемо все по середині: від кожної половини відняли велику кулю з іншого боку
            lo_=min(min(p[4]-p[10],p[7]-p[11]) for p in L_);hi_=max(max(p[4]+p[10],p[7]+p[11]) for p in L_)
            for g in(-1,1):
                if (hi_ if g>0 else -lo_)<.01:continue
                for p in L_:c=list(p);c[1]=1000+g_*2+(g>0);out.append(c)
                if (lo_<0 if g>0 else hi_>0):out.append([0,1000+g_*2+(g>0),s.mi['cut'],1,-g*4.,0,1.4,-g*4.,0,1.4,4.,4.,.004,1,0,1,0])
        H={-1:[c for c in out if c[1]%2==0],1:[c for c in out if c[1]%2==1]}
        # груди-шафа: порожньо, полиці, гачки без ключів
        for g in(-1,1):
            n0=len(s.p);s.g=3000+g*100;zt=1.75
            s.grp();[s.c(A(g*.17,.02+dy,.45),A(g*.15,.02+dy,zt),.15,.13,'void',.03,.55,A(1,0,0)) for dy in(-.10,.08)]
            for z in(.75,1.1,1.42):s.grp();s.c(A(g*.05,-.14,z),A(g*.05,.16,z),.028,.028,'go2',.004);[s.t(A(g*.03,y,z-.06),A(1,0,0),.026,.007,'go',.002) for y in(-.10,0,.10)]
            H[g]+=s.p[n0:]
        for g in(-1,1):
            L_=H[g];hinge=A(g*.12,-.30,0);rigid(L_,raxis((0,0,1),-g*1.20*op),hinge,(g*.16*op,0,0))
            if bot>0:
                rigid(L_,raxis((g*0+.0,g*1.0,0),0),hinge);b2=bot*bot;rigid(L_,raxis((.45,g*.89,0),1.44*b2),A(g*.35,-.35,0));zb=min(min(p[6]-min(p[10],.12),p[9]-min(p[11],.12)) for p in L_ if not p[3])
                for p in L_:
                    for i in(6,9):p[i]-=min(0,zb)
        s.p=KEY+H[-1]+H[1]
    if u>.36:glow(s,('cy',),1-seg(u,.36,.6));tint(s,'cy','#1a0c10',seg(u,.5,.7))
    if .02<u<.4:glow(s,'cy',1+.8*seg(u,.2,.34))
    return s
OUT['klu']=dict(r='rm3',sc=74,door=(kl_door,8,0,11),emp=(kl_emp,1,0,11),ent=(kl_ent,12,1,11),fin=(kl_fin,16,1,12))
# --- Лицар Тисячі Дзеркал: виходить із дзеркала, решта тріскають / розлітається скалками
def mkn():return m5.MOD5['mirk'][0]('idle',0)
def frame(s,gl=1,dy=0,fr=1):# висока рама-скалка
    dmat(s);n0=len(s.p);N=A(0,1,0);P=[A(-.62,0,.12),A(-.80,0,1.35),A(-.52,0,2.55),A(.10,0,3.05),A(.66,0,2.45),A(.78,0,1.2),A(.56,0,.12),A(-.62,0,.12)]
    if gl:
        s.grp()
        for x0,z0,z1,w in((-.45,.35,2.3,.32),(0,.35,2.65,.34),(.42,.35,2.25,.32)):s.c(A(x0,0,z0),A(x0*.8,0,z1),w,w,'glas',.05,.10,N)
    if not fr:return
    s.grp();[s.c(P[i],P[i+1],.085,.085,'dgo',.02) for i in range(7)];s.grp();[s.c(P[i],P[i]+nr(P[i]-A(0,0,1.5))*A(1,1,1)*(.42 if i%2 else .28),.06,.004,'dgo2',.01) for i in range(1,7)]
    for p in s.p[n0:]:p[5]+=dy;p[8]+=dy
def mir_pos(u):# порожня рама-дзеркало; відображення додається окремим шаром
    a=mkn();a.p=[];a.mat('glas','#a8c8dc','#3a5878',.12,.6,.16,5,.004,30);frame(a);b=mkn();L=[]
    for p in b.p:
        for i in(4,7):p[i]*=.60;p[i+1]=.09+p[i+1]*.03;p[i+2]=.32+p[i+2]*.80
        p[10]*=.62;p[11]*=.62
    drop(b,lambda p:abs(p[4])>.62 or abs(p[7])>.62 or max(p[6],p[9])>2.62 or p[1] in());
    for k in b.mi:tint(b,k,'#7fa4bc',.55,'#1c3048')
    def crk(im,W,o,sc):return im
    return [(a,None),(b,clipm(a))]
def clipm(a):
    def f(im,W,oy,sc):
        im=im.copy();im[...,:3]=(im[...,:3]*.82+np.array([70,100,125])*.18).astype(np.uint8);return im
    return f
def mir_brk(u):# скло разом із відображенням розлітається, лишається рама
    a=mkn();a.p=[];frame(a,0);b=mir_pos(0)[1][0];b.mat('glas','#a8c8dc','#3a5878',.12,.6,.16,5,.004,30);frame(b,1,0,0)
    return [(a,None),(b,lambda im,W,o,sc:shards(clipm(0)(im,W,o,sc),W,o-int(.05*sc),sc,.16+.84*u,8,38))]
def mk_ent(u):
    s=mkn();dmat(s);k=seg(u,.0,.72);e=1-seg(u,.1,.6)
    for p in s.p:
        for i in(4,7):p[i]*=.58+.42*k;p[i+1]=(p[i+1])*(.10+.90*k)+1.0*seg(u,.1,.8)-1.0;p[i+2]=.32*(1-k)+p[i+2]*(.80+.20*k)
        p[10]*=.62+.38*k;p[11]*=.62+.38*k
    if u<.3:drop(s,lambda p:max(abs(p[4]),abs(p[7]))>.62+u*2)
    for m in s.mi:
        if m not in('dgo','dgo2'):tint(s,m,'#9cc4da',.75*e,'#2c4a66')
    fr_=seg(u,.80,1);n=len(s.p);s.mat('glas','#a8c8dc','#3a5878',.12,.6,.16,5,.004,30);frame(s,1,-1.0)
    return s
def shards(im,W2,oy,sc,u,sd=3,n=64):# картинка розколюється на скалки: спершу тріщини, тоді осипається
    h,w=im.shape[:2];a=im[...,3]>0;ys,xs=np.nonzero(a)
    if not len(xs):return im
    r=np.random.default_rng(sd);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();C=np.stack([r.uniform(x0,x1,n),r.uniform(y0,y1,n)],1);Y,X=np.mgrid[0:h,0:w];d=((X[...,None]-C[:,0])*1.25+(Y[...,None]-C[:,1])*.35)**2+((Y[...,None]-C[:,1])-.25*(X[...,None]-C[:,0]))**2;o=np.argsort(d,-1)[...,:2];g=o[...,0];d1=np.sqrt(np.take_along_axis(d,o,-1));ed=(d1[...,1]-d1[...,0])<sc*.022
    im=im.astype(float);gl=seg(u,.0,.22);c_=seg(u,.06,.24);cen0=np.array([(x0+x1)/2,y0+(y1-y0)*.45]);
    v=r.uniform(-1,1,n);sh=(1+.38*v*gl)[g][...,None];im[...,:3]=im[...,:3]*(1-.38*gl)*sh+np.array([150,190,215])*.38*gl*sh;R=np.hypot(X-cen0[0],Y-cen0[1])/(.62*(y1-y0))
    k=a&ed&(R<c_*1.6);im[k,:3]=[232,246,255] if gl<1 or 1 else 0
    im=im.clip(0,255).astype(np.uint8)
    t=(u-.28)/.72
    if t<=0:return im
    out=np.zeros_like(im);gy=oy+0
    for i in np.argsort(-C[:,1]):
        m=a&(g==i);yy,xx=np.nonzero(m)
        if len(yy)<6:continue
        dl=.30*(C[i,1]-y0)/(y1-y0)*0+.26*r.random();q=max(0,t*1.25-dl);cx,cy=xx.mean(),yy.mean();vx=(cx-cen0[0])*.9+r.uniform(-1,1)*sc*.35;vy=-sc*(.55+.6*r.random());gz=gy+sc*r.uniform(-.38,.55)*.8-sc*.02;ny=cy+vy*q+sc*4.6*q*q;land=ny>=gz
        if land:
            qq=(-vy+sqrt(max(0,vy*vy+4*sc*4.6*(gz-cy))))/(2*sc*4.6);nx=cx+vx*min(q,qq);ny=gz;fl=.34;an=r.uniform(-1,1)*1.6
        else:nx=cx+vx*q;fl=max(.25,abs(cos(q*r.uniform(5,9))));an=r.uniform(-1,1)*4*q
        cs,sn=cos(an),sin(an);rad=int(max(np.ptp(xx),np.ptp(yy))*.75+3);Y2,X2=np.mgrid[int(ny)-rad:int(ny)+rad+1,int(nx)-rad:int(nx)+rad+1];dx,dy=X2-nx,(Y2-ny)/fl;sx=np.round(cx+dx*cs+dy*sn).astype(int);sy=np.round(cy-dx*sn+dy*cs).astype(int);ok=(sx>=0)&(sx<w)&(sy>=0)&(sy<h)&(X2>=0)&(X2<w)&(Y2>=0)&(Y2<h);ok[ok]&=m[sy[ok],sx[ok]];out[Y2[ok],X2[ok]]=im[sy[ok],sx[ok]]
        if land:oy_=Y2[ok];ox_=X2[ok];out[oy_,ox_,:3]=(out[oy_,ox_,:3]*.8).astype(np.uint8)
    return out
def mk_fin(u):
    s=mkn();return [(s,lambda im,W,o,sc:shards(im,W,o,sc,u))]
OUT['mirk']=dict(r='rm3',sc=84,mir=(mir_pos,1,0,10),brk=(mir_brk,7,0,10),ent=(mk_ent,10,0,11),fin=(mk_fin,16,0,11))
