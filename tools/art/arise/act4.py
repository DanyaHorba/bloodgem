from kit import *
import m4,m5
import c2;_c=c2.crystal;import foes;c2.crystal=_c# саме звідти нинішні куля, виразки й камінь четвертого акту
OUT={}
SK=lambda s:s.mat('sand2','#b08a58','#7a5a38',.95,0,0,2,.02,18)
# --- Скарабей: сонце тріскає й розлітається, жук лишається на спині
def sc_fin(u):
    s=m4.m_scarab('idle',0);G=groups(s);B=[];K=[]
    for g,L in G.items():
        for p in L:(B if g<=153 or g>=173 and cen(L)[1]<-.25 else K).append(p)
    C=A(0,-1.05,1.22);w=sin(u*60)*.05*seg(u,0,.1)*(u<.26);s.mat('hot','#ffe2a0','#ff9a40',.4,0,1.7,0,0,10);crk=seg(u,.02,.26)
    if u<.30:
        glow(s,'sun',1+2.2*crk);[p.__setitem__(i,p[i]+w*(1 if i in(4,7) else 0)) for p in B for i in(4,7)]
        for p in B:# шкаралуща відходить від кулі, з-під неї б'є світло
            c=(A(*p[4:7])+A(*p[7:10]))/2-C;n_=np.linalg.norm(c)
            if n_>.6 and not has(s,p,'sun'):o=c/n_*(.16*crk*noise(p[1]+int(c[0]*7),2));[p.__setitem__(i,p[i]+o[(i-4)%3]) for i in range(4,10)]
    else:
        q=seg(u,.28,.62) if u<.62 else 1;t=(u-.28)/.40
        cells={}
        for p in B:
            if has(s,p,'sun'):continue
            c=(A(*p[4:7])+A(*p[7:10]))/2-C;k_=(int(round(c[0]*1.7)),int(round(c[1]*1.7)),int(round(c[2]*1.7)));cells.setdefault(k_,[]).append(p)
        drop(s,lambda p:has(s,p,'sun') and p[1]==1)
        for j,(k_,L) in enumerate(sorted(cells.items())):
            if noise(j,8)<.30 and t>.25:
                I0={id(p) for p in L};drop(s,lambda p:id(p) in I0);continue
            c=cen(L)-C;d=nr(A(c[0]*1.5,min(c[1],.05)-.15,abs(c[2])*.35+.05));sp=.7+1.3*noise(j,2);tt=min(1,t*(1.0+.3*noise(j,3)));hz=max(0,1-(1-tt)**1.0);z0=min(min(p[6]-p[10],p[9]-p[11]) for p in L);a=2.6*(noise(j,5)-.3)*tt
            rigid(L,raxis((d[1],-d[0],.2),a),cen(L));z1=min(min(p[6]-p[10],p[9]-p[11]) for p in L);h=(z0)*(1-hz*hz)+1.1*sp*4*hz*(1-hz)*.45
            for p in L:
                for i in(4,7):p[i]+=d[0]*sp*hz*1.1;p[i+1]+=d[1]*sp*hz*1.1;p[i+2]+=max(0,h)-z1-.02
    # жук: підкидає, перевертає на спину, лапи стискаються
    f=seg(u,.28,.56);I={id(p) for p in K}
    if f>0:
        R_=raxis((.12,1,0),pi*.96*f);rigid(K,R_,(0,.55,.50),(.10*f,.62*f,.75*sin(pi*f)));zb=min(min(p[6]-p[10],p[9]-p[11]) for p in K);dz=-min(0,zb)-max(0,zb)*(f>.96);cu_=seg(u,.62,.98);tr=(1-seg(u,.75,.95))*seg(u,.5,.6)
        for p in K:
            for i in(6,9):p[i]+=dz
            for i in(4,7):
                z=p[i+2];r=abs(p[i]-.1)
                if r>.55:k=seg(r,.55,1.4);p[i]=lerp(p[i],p[i]*.45,cu_*k)+.05*sin(u*70+p[i+1]*5)*tr*k;p[i+2]=z+cu_*k*.55
    glow(s,('sun2','pus'),1-seg(u,.5,.9)*.85)
    return s
OUT['scarab']=dict(r='rmd',sc=70,fin=(sc_fin,16,1,13))
# --- Сліпа: в темряві по одному розплющуються очі, тоді видно її / очі заплющуються по одному
EG=[(28,31),(32,35),(36,39),(40,43),(44,47),(48,51),(52,55),(56,59),(60,63),(64,68),(69,73)]
def lids(s,o):# o[i] 0 заплющене, 1 розплющене
    G=groups(s)
    s.mat('lid','#7d6a60','#4a3a38',.8,0,0,7,.004,30);n=len(EG)
    for i,(a,b) in enumerate(EG):
        e=[p for p in G.get(a,[]) if has(s,p,'white')]
        if not e:continue
        c=cen(e);r=e[0][10]
        if o[i]<.12:
            for p in e:p[2]=s.mi['lid']
            drop(s,lambda p:a<p[1]<=a+2 and has(s,p,'iris','dark'));s.grp();s.c(c+A(-r*.8,r*.72,0),c+A(r*.8,r*.72,0),r*.12,r*.12,'dark',.01)
        elif o[i]<.8:
            for g in(1,-1):s.grp();h=r*(.35+.65*o[i])*g;s.c(c+A(0,-r*.02,h+g*r*.18),c+A(0,r*.10,h+g*r*.18),r*1.02,r*1.0,'lid',.01,.55,A(0,.2,1))
    return s
ORD=[4,1,7,2,9,5,0,8,3,6,10]
def bd_eyes(u):# самі лише очі: u відкриває по черзі
    s=m4.m_blind('idle',0);o=[seg(u,.02+.07*ORD.index(i),.16+.07*ORD.index(i)) for i in range(11)];keep=set()
    for i,(a,b) in enumerate(EG):
        if o[i]>.02:keep|=set(range(a,a+3))
    drop(s,lambda p:not(p[1] in keep and has(s,p,'white','iris','dark')));n0=set(id(p) for p in s.p);
    for i,(a,b) in enumerate(EG):
        L=[p for p in s.p if a<=p[1]<=a+2]
        if L:
            c=cen([p for p in L if has(s,p,'white')]);k=.25+.75*o[i]
            for p in L:
                for j in range(4,10):p[j]=c[(j-4)%3]+(p[j]-c[(j-4)%3])*k
                p[10]*=k;p[11]*=k
    return s
def bd_ent(u):
    s=m4.m_blind('idle',0);w=1-seg(u,.05,.95)
    for k in s.mi:
        if k not in('white','iris','lid'):tint(s,k,'#0b080c',w,'#050306')
    glow(s,('sun','pus','eye','red','au','au2'),1-w);h=.35*(1-seg(u,0,.7));return s
def bd_fin(u):
    s=m4.m_blind('idle',0);g0=max(p[1] for p in s.p);o=[1-seg(u,.0+.045*ORD.index(i),.07+.045*ORD.index(i)) for i in range(11)];lids(s,o);k=seg(u,.46,.90);G=groups(s)
    HL=[p for p in s.p if (p[1]==27 or 28<=p[1]<=63) or (has(s,p,'lid') or has(s,p,'dark') and p[1]>g0) and p[6]>1.35 and p[5]<.1 and abs(p[4])<.78 or has(s,p,'sk') and (p[6]+p[9])/2>1.9 and (p[5]+p[8])/2<.1 and p[1]>16];
    # руки з очима опускаються, тіло осідає в сукню
    I={id(p) for p in HL}
    for p in s.p:
        if id(p) in I:continue
        for i in(4,7):
            x,y,z=p[i:i+3];q=k*(1-.0);ar=seg(abs(x),.42,.8)*(z>.7);z2=z-ar*(.55*seg(u,.36,.6));r=1+.42*q*max(0,1-z/1.3);x2=x*r;y2=y*r;zz=z2*(1-.86*q)
            p[i:i+3]=[x2,y2+.12*q*z,max(.02,zz)+.03*sin(x*11+y*8)*q]
        p[10]*=1-.30*k;p[11]*=1-.30*k
    # німб падає й котиться
    f=seg(u,.50,.74);c=cen(HL);r0=min(min(p[6]-p[10],p[9]-p[11]) for p in HL)
    if f>0:
        drop_=-(r0)*f*f;rigid(HL,np.eye(3),c,(0,0,drop_+.22*abs(sin(pi*seg(u,.74,.82)))*(u>.74)));t2=seg(u,.80,.98);c=cen(HL);base=A(c[0],c[1]-.1,0);rigid(HL,raxis((1,.15,0),1.42*t2*t2),base)
        zb=min(min(p[6]-p[10],p[9]-p[11]) for p in HL)
        for p in HL:
            for i in(6,9):p[i]-=min(0,zb+.10)
    g=1-seg(u,.4,.8);glow(s,('sun','pus','eye','red'),g);w=seg(u,.5,.95);tint(s,('viol','lin'),'#4a3a3c',w*.5,'#2a2024');tint(s,('pal','sk'),'#4c4244',w*.6,'#2c2428');return s
OUT['blind']=dict(r='rmd',sc=72,eye=(bd_eyes,8,0),ent=(bd_ent,5,0),fin=(bd_fin,16,1,10))
# --- Сфінкс: спить під піском, прокидається / кам'яніє й розвалюється брилами
def kp(d=0,shut=0):
    s=m4.m_keeper('idle',0);G=groups(s);hd=[p for p in s.p if 8<=p[1]<=30 and (p[5]+p[8])/2>.15 and (p[6]+p[9])/2>.95]
    if d:rigid(hd,raxis((1,0,0),-d),(0,.45,1.15),(0,.05*d,-.25*d))
    if shut:tint(s,('white','iris'),'#5c4a40',shut,'#3a2c28');glow(s,'iris',1-shut);tint(s,'dark','#4a3a34',shut*.6)
    return s
def kp_ent(u):
    k=seg(u,.42,.80);d=key(u,0,1.0,.40,.92,.52,.55,.75,-.18,1,0);s=kp(d,1-seg(u,.40,.44));z=-1.05*(1-seg(u,.44,.78))+(.05*sin(u*TAU*2.5)*(u<.4));wg=1-seg(u,.50,.82);fl_=.30*sin(pi*seg(u,.62,.96))
    for p in s.p:
        for i in(4,7):
            x=p[i];q=seg(abs(x),.55,2.4)
            if q>0 and p[i+2]>.5:p[i+2]+=-(.9*wg)*q*(p[i+2]-.4)*.55+fl_*q;p[i]*=1-.30*wg*q
            p[i+2]+=z
    SK(s);h=1-seg(u,.44,.74)
    if h>.02:# піщаний горб, що осипається
        s.grp()
        for i in range(60):a=noise(i,1)*TAU;r=sqrt(noise(i,2));s.e(A(cos(a)*r*2.0,sin(a)*r*1.55-.1,(.58*(1-r**1.7)+.10*noise(i,6))*h-.24),.34,'sand2',.24)
    t=1-seg(u,.5,.95);tint(s,('stone','stone2'),'#a5845a',t*.6,'#745638');return s
def kp_fin(u):
    s=kp(.0);w=seg(u,0,.28)
    for k_ in list(s.mi):
        if k_ not in('dark',):tint(s,k_,'#8d8172' if k_ not in('rot','rot2','pus') else '#6d6256',w*.88,'#50483f' if k_ not in('rot','rot2','pus') else '#3b342d')
    glow(s,('sun','sun2','pus','iris','red'),1-w);r=np.random.default_rng(7);S0=[A(0,.75,1.75),A(0,.45,1.15),A(.3,-.1,1.0),A(-.3,-.1,1.0),A(0,-.8,.8),A(.45,.9,.4),A(-.45,.9,.4),A(.35,1.4,.2),A(-.35,1.4,.2),A(.7,-1.0,.4),A(-.7,-1.0,.4),A(1.0,-.4,1.5),A(-1.0,-.4,1.5),A(1.7,-.6,1.7),A(-1.7,-.6,1.7),A(2.35,-.7,1.7),A(-2.35,-.7,1.7),A(0,-1.7,.4)]
    C={}
    for p in s.p:c=(A(*p[4:7])+A(*p[7:10]))/2;j=int(np.argmin([((c-q)**2).sum() for q in S0]));C.setdefault(j,[]).append(p)
    st={0:.70,1:.62,2:.56,3:.50,4:.58,5:.66,6:.60,7:.74,8:.72,9:.66,10:.62,11:.40,12:.34,13:.36,14:.30,15:.32,16:.26,17:.7}
    gp=seg(u,.18,.4)*.045
    for j,L in C.items():
        q=S0[j];o=nr(A(q[0],q[1]*.6,.1));
        for p in L:# щілини між брилами
            for i in range(4,10):p[i]+=o[(i-4)%3]*gp*(1 if j%2 else .5)
        t=seg(u,st[j],st[j]+.20);dst={0:(.75,1.0)}.get(j,(q[0]*.22+(noise(j,2)-.5)*.3,q[1]*.12+(noise(j,3)-.5)*.3))
        if t>0:
            c=cen(L);E=min(min(p[6]-min(p[10],.22),p[9]-min(p[11],.22)) for p in L);rigid(L,raxis((noise(j,4)-.5,noise(j,5)-.5,.4*(noise(j,6)-.5)),(1.5 if j not in(0,) else 1.1)*t*(1 if j%2 else -1)*(.35+.5*noise(j,7))),c);z1=min(min(p[6]-min(p[10],.22),p[9]-min(p[11],.22)) for p in L);z=lerp(E,.0 if j not in(1,2,3,4) else .0,t*t)-z1
            for p in L:
                for i in(4,7):p[i]+=dst[0]*t;p[i+1]+=dst[1]*t;p[i+2]+=z
    return s
OUT['keeper']=dict(r='rmd',sc=62,ent=(kp_ent,14,1,13),fin=(kp_fin,16,1,13))
