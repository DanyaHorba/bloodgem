from kit import *
import m3,c3
OUT={}
# --- Болотна жаба з селом на спині: прилітає одним стрибком / видихає всіх, хто в ній жив, а село лишається стояти
VIL=lambda p:p[1]>=24
def toadb(f=None):s=m3.m_toad('idle',0);return s
def sq(s,k,w=1.,ph=0):# присідає: тіло плющиться, село з'їжджає вниз разом зі спиною
    for p in s.p:
        for i in(4,7):
            z=p[i+2]
            if VIL(p):p[i+2]=z-1.12*k
            else:p[i]*=1+.26*k*w;p[i+1]*=1+.18*k*w;p[i+2]=z*(1-k)
        if not VIL(p):p[10]*=1-.35*max(0,k);p[11]*=1-.35*max(0,k)
    return s
def to_air(u):
    s=toadb();k=u
    def f(p):
        x,y,z=p
        if z<.45:q=1-z/.45;y-=(.55*q if y<.1 else -.25*q);z-=.22*q
        return bend(A(x*.94,y,z*1.08),.1,1.3,(-.34 if k<.5 else .16))
    return D(s,f)
def to_ent(u):
    s=toadb();k=key(u,0,.40,.18,.46,.45,-.12,.72,.06,1,0);b=key(u,0,.0,.2,.5,.5,-.4,.75,.15,1,0);sq(s,k)
    G=groups(s)
    for g,L in G.items():# хати підскакують
        if g>=24:h=.20*abs(sin(u*7+g*.9))*(1-u)**1.3*(1 if u>.08 else 0);[p.__setitem__(i,p[i]+h) for p in L for i in(6,9)]
    return s
def to_fin(u):
    s=toadb();pf=sin(pi*seg(u,0,.24))*(u<.24);k=.0+.80*seg(u,.20,.86);wb=.05*sin(u*46)*seg(u,.2,.3)*(1-seg(u,.7,.86))
    if pf:m3.fat(s,('belly','skin3'),1+.16*pf);D(s,lambda p:A(p[0]*(1+.10*pf),p[1],p[2]*(1+.06*pf)))
    sq(s,k+wb,1.25);t=seg(u,.3,.9);tint(s,('skin3',),'#6b5a4c',t*.75,'#3a2f28');tint(s,('belly',),'#7a6a58',t*.7,'#453a30');tint(s,('vine','leaf'),'#6f7a3c',t*.8,'#3c4a22');tint(s,('moss',),'#5f7434',t*.85,'#33431c')
    cl=seg(u,.5,.72);tint(s,'eye','#5c4d41',cl,'#5c4d41');drop(s,lambda p:p[1] in(14,20) and cl>.6);glow(s,'eye',1-cl);glow(s,'gl',1-seg(u,.35,.8));tint(s,'gl','#5a4a3e',seg(u,.55,.85))
    for g,L in groups(s).items():
        if 26<=g<=42:a=.05*sin(u*30+g)*(1-seg(u,.6,.9))*seg(u,.1,.3);rigid(L,raxis((1,.4,0),a),cen(L))
    return s
OUT['toad']=dict(r='rm3',sc=66,air=(to_air,2,0),ent=(to_ent,8,1,11),fin=(to_fin,14,1,11))
# --- Блекота: виходить із велетенської бруньки / в'яне, клітки відчиняються
def budp(s,op,h,wl=0,n=8,m='petv',R0=.42):# пелюстки: op 0 стулені, 1 розкриті
    for i in range(n):
        a=i/n*TAU+(.2 if i%2 else 0);r=A(cos(a),sin(a),0);t=A(-sin(a),cos(a),0);P=[]
        L=2.75*h*(1 if i%2 else .92)
        for j in range(8):
            q=j/7;cl=A(0,0,q*L)+r*(R0*sin(pi*min(1,q*.95+.12))*1.15);an=op*(.35+1.35*q);opn=r*(.30+L*.78*(1-cos(an))*.75+.30*q*op)+A(0,0,L*.62*sin(min(1.65,an+.0))*(1-.30*q)*(1-wl*.8));P.append(cl*(1-op)+opn*op+A(0,0,.02))
        s.grp()
        for j in range(7):
            q=(j+.5)/7;w=(.10+.30*sin(pi*min(1,q*.9+.10)))*(1-.35*wl);n_=nr(np.cross(t,P[j+1]-P[j]));w1=(.10+.30*sin(pi*min(1,(j+1.5)/7*.9+.10)))*(1-.35*wl);s.c(P[j],P[j+1],w,w1 if j<6 else .04,m,.03,.16,n_)
        s.grp();[s.c(P[j]+r*.02,P[j+1]+r*.02,.026,.018,'root2',.01) for j in range(6)]
def bk(u=0):return m3.m_blekota('idle',u)
def bl_ent(u):
    s=bk();e=seg(u,.52,.80);rise=seg(u,.0,.34);op=seg(u,.36,.66);wl=seg(u,.70,1)
    if u<.36:s.p=[]
    else:
        k=.52+.48*e;D(s,lambda p:bend(A(p[0]*(.55+.45*e),p[1]*(.6+.4*e),p[2]*k),.5,1.4,.55*(1-e)))
        for p in s.p:p[10]*=.72+.28*e;p[11]*=.72+.28*e
        glow(s,('gl','gl2'),seg(u,.6,.85))
    if wl<.97:
        s.mat('petv2','#b8a69a','#7a4a58',.7,0,0,7,.004,20);tint(s,('petv2',),'#4a2a22',wl*.85,'#2a1614');N=len(s.p);budp(s,op,max(.05,rise)*(1-.5*wl),wl,8,'petv2')
        if wl>0:
            for p in s.p[N:]:
                for i in(6,9):p[i]-=.55*wl
    return s
def bl_fin(u):
    s=bk();k=seg(u,.18,.80);G=groups(s);t=seg(u,.05,.75)
    for m_,c1_,c2_ in(('dress','#4a2a20','#26150f'),('dress2','#42281e','#22130e'),('petv','#6d5040','#3c2820'),('pet','#6a4c3c','#38241c'),('hair','#4a3a2e','#2a201a'),('pal','#8a7462','#574638'),('root','#3e2e24','#221812'),('pink','#7a4a34','#40261c')):tint(s,m_,c1_,t*.9,c2_)
    glow(s,('gl','gl2'),1-seg(u,.35,.8));tint(s,('gl','gl2'),'#3a2418',seg(u,.55,.85))
    fl=[g for g in G if g in(18,19,20,21) or g==37];ST=[g for g in G if g>=41 and g<=62 and cen(G[g])[0]<-.0]
    A0=set(fl)
    # посох із клітками падає вбік
    S_=[p for g,L in G.items() if 41<=g<=60 for p in L];I={id(p) for p in S_};F_=[p for p in s.p if has(s,p,'petv','pet') and p[1] not in(16,)];IF={id(p) for p in F_}
    for p in s.p:
        if id(p) in I:continue
        for i in(4,7):
            v=A(*p[i:i+3]);z=v[2];q=1-.30*k*min(1,z);kk=seg(u,.22,.88);r_=1+.30*kk*max(0,1-z/1.2);v=bend(A(v[0]*r_*(1-.10*kk),v[1]*r_*(1-.1*kk),z),.5,1.3,.75*sin(pi*min(1,kk*1.15)*.5)*(1-.5*kk),0);v[2]*=1-.80*kk;v[2]+=.03*sin(v[0]*9+v[1]*7)*kk;v[2]=max(.03,v[2]);p[i:i+3]=list(v)
        p[10]*=1-.30*k;p[11]*=1-.30*k
    qf=seg(u,.36,.60);rigid(S_,raxis((1,0,0),1.50*qf*qf-.05*sin(pi*seg(u,.60,.74))),min((e for p in S_ for e in ends(p)),key=lambda e:e[2]),(0,0,.05*qf))
    # пелюстки обличчя відпадають по одній
    gs=sorted({p[1] for p in F_})
    for n_,g in enumerate(gs):
        L=[p for p in G[g] if id(p) in IF];q=seg(u,.10+.055*n_,.34+.055*n_);a=n_*2.4;topple(L,q,(cos(a)*.75,.35+sin(a)*.55),n_,.01,1,.10)
    return s
OUT['blekota']=dict(r='rm3',sc=84,ent=(bl_ent,14,1,10),fin=(bl_fin,14,1,10))
# --- Полоз: іде попід землею й виривається / вигоряє зсередини від хвоста до голови
def pz_path(s):return [A(*p[4:7]) for p in s.p if p[1]==1]
def pz_ent(u):
    s=m3.m_poloz('idle',0);P=pz_path(s);z=key(u,0,-3.4,.28,-.4,.45,.35,.62,.10,1,0);st=key(u,0,1.45,.30,1.40,.50,1.18,.75,.95,1,1);r=key(u,0,.42,.30,.50,.62,.92,.80,1.05,1,1);tw=key(u,0,2.6,.35,1.4,.7,.15,1,0)
    def f(p):
        a=tw*(1-p[2]/3.4);x,y=p[0]*r,(p[1]+.15)*r-.15*r;return A(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),p[2]*st+z)
    D(s,f);glow(s,'gl',1+.8*(1-u));return s
def pz_fin(u):
    s=m3.m_poloz('idle',0);P=np.array(pz_path(s));n=len(P);nm={v:k for k,v in s.mi.items()}
    b=lerp(-.10,1.30,seg(u,.02,.70));W=seg(u,.0,.3)*(1-seg(u,.55,.7))
    s.mat('coal','#3a322e','#0c0a0a',1,0,0,1,.045,11);s.mat('emb','#ff9a34','#d8380c',.5,0,1.35,0,0,10);s.mat('emb2','#6a2412','#240c08',.9,0,.30,9,.03,14)
    keep=[]
    for p in s.p:
        c=(A(*p[4:7])+A(*p[7:10]))/2;i=int(np.argmin(((P-c)**2).sum(1)));t=1-i/n if P[0][2]>P[-1][2] else i/n;d=b-t;p.append(t)
        hd=p[1]>=52
        if d>.0:
            m=nm[p[2]]
            if m in('leaf','leaf2','vine','moss') and d>.05:continue
            p[2]=s.mi['emb' if d<.05 else 'emb2' if d<.14 else 'coal']
        keep.append(p)
    s.p=keep;C={}
    for p in s.p:
        t=p.pop();C.setdefault((int(t*17),p[1]>=52),[]).append(p)
        for i in(6,9):p[i]+=.10*W*sin(u*24+p[i]*3)*(p[i]>.6)
    if u>.62:# вугілля розсипається окремими шматками
        for (k,hd),L in C.items():
            tt=seg(u,.62+.10*noise(k,6),.84+.12*noise(k,6)) if not hd else seg(u,.70,.96)
            if tt<=0:continue
            for p in L:p[10]*=1-(.16 if hd else .30)*tt;p[11]*=1-(.16 if hd else .30)*tt
            c=cen(L);z0=min(min(p[6]-p[10],p[9]-p[11]) for p in L);d=A(c[0],c[1]+.15,0);d=d/(np.linalg.norm(d)+.2);a=(noise(k,3)-.5)*(1.0 if hd else 2.2)*tt;rigid(L,raxis((noise(k,4)-.5,noise(k,5)-.5,.3),a),c)
            z1=min(min(p[6]-p[10],p[9]-p[11]) for p in L);zt=lerp(z0,.0 if not hd else .22,tt*tt)-z1;o=d*(.10+.34*noise(k,7))*tt if not hd else A(.10,.35,0)*tt
            for p in L:
                for i in(4,7):p[i]+=o[0];p[i+1]+=o[1];p[i+2]+=zt
    return s
OUT['poloz']=dict(r='rm3',sc=68,ent=(pz_ent,12,1,12),fin=(pz_fin,16,1,11))
