from kit import *
import b1,b2,b3,hum
OUT={}
# --- Лісник-упир: стояв сухим деревом із сокирою в стовбурі / проростає і стає тихим деревом
def tree1():
    d=b1.pose('idle',0);d.update(z=1.0,le=-.05,hp=-1.0,jaw=0,gl=0,sw=0,hr=A(.20,.30,.72),hl=A(-.62,-.02,1.95),ax=nr(A(-.12,.25,.96)),fr=A(.10,.02,0),fl=A(-.10,-.02,0),tw=-.25);return d
def roots(s,q,sd=0,L=1.0,m='barkd',n=11):
    for i in range(n):
        a=i/n*TAU+sd;l=q*L*(.55+.5*noise(i,sd+1))
        if l<.06:continue
        P=[A(cos(a)*.12,sin(a)*.10,.16),A(cos(a+.1)*(.16+l*.4),sin(a+.1)*(.14+l*.38),.075),A(cos(a+.35*sin(i))*(.18+l*.75),sin(a+.35*sin(i))*(.16+l*.7),.03),A(cos(a+.5*sin(i))*(.2+l),sin(a+.5*sin(i))*(.18+l*.95),-.02)]
        s.grp();s.chain(spl(P,3),.085,.012,m if i%2 else 'bark',.03)
def mb1_ent(u):
    a=tree1();b=b1.pose('idle',0);w=lambda x,y:seg(u,x,y);d=cp(b)
    for k in b:
        t={'hl':w(.42,.86),'hr':w(.55,.92),'ax':w(.55,.92),'hp':w(.22,.52),'z':w(.6,1),'le':w(.5,1),'jaw':w(.3,.5),'fr':w(.62,.95),'fl':w(.7,1),'gl':w(.24,.44),'tw':w(.4,.9)}.get(k,w(.3,1));d[k]=a[k]+(b[k]-a[k])*t
    if .42<u<.86:d['hl']=d['hl']+A(-.30*sin(pi*w(.42,.86)),.12*sin(pi*w(.42,.86)),0)
    if .3<u<.75:d['jaw']+=.55*sin(pi*(u-.3)/.45)
    s=posed(b1,d,b1.build,'idle',0);e=w(.2,.34);glow(s,'eye',e*1.0)
    if e<.05:tint(s,'eye','#0e0a06',1)
    dry=1-w(.25,.8);tint(s,('moss','mossd'),'#4a4630',dry*.65,'#25231a');tint(s,('bone','capw'),'#7c705a',dry*.6,'#4a4030')
    roots(s,1-w(.5,.92),0)
    k=1-w(.36,.62)# сухі гілки на піднятій руці обсипаються
    if k>.05:
        el,H_=ik(A(-.3,0,1.45),d['hl']+A(0,0,0),.46,.46,A(-1.2,-.8,-.25))
        s.grp()
        for i in range(8):t=.25+.1*i;b0=lerp(el,H_,t);a_=i*2.1;s.chain([b0,b0+A(cos(a_)*.16,sin(a_)*.12,.20)*k,b0+A(cos(a_+.4)*.24,sin(a_)*.16,.42)*k],.026,.004,'barkd',.02)
    return s
def mb1_fin(u):
    b=b1.pose('idle',0);w=lambda x,y:seg(u,x,y);k=cp(b);k.update(z=.52,le=.75,hp=.1,jaw=.5,hr=A(.62,.42,.22),hl=A(-.6,.45,.16),ax=nr(A(.93,.36,-.06)),fr=A(.26,-.30,0),fl=A(-.30,-.20,0),gl=.5)
    e=cp(k);e.update(z=.50,le=.02,hp=-.75,jaw=.05,hr=A(.86,.16,1.62),hl=A(-.80,.08,1.78),gl=0,ax=k['ax'],tw=.12)
    d=mixd(b,k,w(0,.3));d=mixd(d,e,w(.36,.86));d['ax']=nr(d['ax']);d['gl']=lerp(1.5,0,w(.1,.62));d['die']=0
    s=posed(b1,d,b1.build,'idle',0)
    # сокира лежить там, де впала
    if u>.3:
        L=[p for p in s.p if has(s,p,'iron','edge','rope')]
        G={g_of(p) for p in L};hx_=[p for p in s.p if g_of(p) in G and not has(s,p,'bone')];
        s0=posed(b1,k,b1.build,'idle',0);Ax=[p for p in s0.p if has(s0,p,'iron','edge')]
        gi={g_of(p) for p in Ax}|{min(g_of(p) for p in Ax)-1};drop(s,lambda p:g_of(p) in gi);s.p+=[p for p in s0.p if g_of(p) in gi]
    t=w(.42,.95);glow(s,'eye',1-w(.25,.5))
    if u>.42:tint(s,'eye','#120e08',1)
    tint(s,('moss',),'#5f7e34',t,'#36501e');tint(s,('mossd',),'#46602a',t,'#25381a');tint(s,('bone','capw'),'#6e6246',t*.75,'#4a3e2a');tint(s,('horn',),'#5c4630',t*.8,'#382a1c')
    roots(s,w(.34,.8),0,1.25)
    # нове гілля з рогів і рук, на ньому листя й білий цвіт
    s.mat('leafn','#6d9040','#3f5c24',.7,0,0,8,.008,18);s.mat('bloom','#efe8d6','#c8bca0',.7,0,0,5,.004,20)
    if t>.02:
        H_=A(0,.04,1.62) if u>.8 else None
        L=[p for p in s.p if has(s,p,'horn') and p[10]>.008];tips=sorted((ends(p)[1] for p in L if ends(p)[1][2]>1.0),key=lambda v:-v[2])
        pts=[];[pts.append(v) for v in tips if all(np.linalg.norm(v-q)>.16 for q in pts)];pts=pts[:12]
        for i,v in enumerate(pts):
            g=t*(.30+.30*noise(i,4));o=nr(A(v[0]*.9+.25*sin(i*2),v[1]*.5+.2*cos(i*3),.55));m1=v+o*g*.5+A(.05*sin(i),0,0);m2=v+o*g+A(0,0,.10*g);s.grp();s.chain([v,m1,m2],.024*t+.004,.005,'barkd',.02)
            sd=nr(np.cross(o,A(.2,.3,1)));s.chain([m1,m1+(sd+o)*g*.35],.012,.004,'barkd',.01);s.chain([m1,m1-(sd-o)*g*.3],.012,.004,'barkd',.01)
            lf=seg(u,.6,.96)
            if lf>.03:
                for j in range(7):a_=j*2.4+i;c=lerp(m1,m2,noise(j,i))+(sd*cos(a_)+A(0,0,1)*sin(a_)*.7)*g*.32;leafp(s,c,A(cos(a_),sin(a_),.5),.12*lf,.045*lf,'leafn')
                if i%2==0:
                    for j in range(3):a_=j*2.1+i;s.grp();c=m2+A(cos(a_)*.07,sin(a_)*.07,.03*j);[s.e(c+A(cos(q)*.022,sin(q)*.022,0),.020*lf,'bloom',.006) for q in(0,1.57,3.14,4.71)]
        for q in(1,-1):
            h=e['hr'] if q>0 else e['hl'];h=rotz(h,e['tw']*.6)*1.0
            for i in range(3):
                v=h+A(0,0,.02);g=t*(.34+.2*noise(i,q+7));o=nr(A(q*.5+.4*sin(i*2.2),.3*cos(i*2),.9));m1=v+o*g*.5;m2=v+o*g+A(q*.05,0,.05);s.grp();s.chain([v,m1,m2],.04*t+.004,.006,'barkd',.02)
                lf=seg(u,.62,.98)
                if lf>.03:
                    for j in range(6):a_=j*2.4+i;leafp(s,lerp(m1,m2,noise(j,i+3))+A(cos(a_),sin(a_),.3)*.06,A(cos(a_),sin(a_),.5),.12*lf,.045*lf,'leafn')
    return s
OUT['mb1']=dict(r='rm',sc=67,ent=(mb1_ent,13,1),fin=(mb1_fin,14,1))
# --- Костоправ: купа кісток складає сама себе / шви лопають, руки відпадають одна по одній
CL=('robe','robe2','ap','blood','st')
def isb(s,L):return not any(has(s,p,*CL,'soul') for p in L)
def mb2_ent(u):
    s=b2.build('idle',0);G=groups(s);B=[]
    for g,L in G.items():
        if isb(s,L):B.append((cen(L)[2],g,L))
    B.sort(key=lambda b:b[0]);n=len(B);w=seg(u,.02,.34);so=seg(u,.72,.86);glow(s,'soul',so);glow(s,'eye',seg(u,.84,.95))
    if u<.86:tint(s,'eye','#0a0c0c',1)
    if so<.04:drop(s,lambda p:has(s,p,'soul'))
    # ряса здіймається з підлоги, ніби її хтось підняв за комір
    def f(p):k=w;return A(p[0]*(1.5-.5*k)+.1*(1-k)*sin(p[2]*9),p[1]*(1.5-.5*k)+.1*(1-k)*cos(p[2]*7),.04+p[2]*(.07+.93*k))
    D(s,f,lambda p:has(s,p,*CL))
    for j,(z,g,L) in enumerate(B):
        t0=.10+.62*j/n;t=seg(u,t0,t0+.20)
        if t>=1:continue
        a=j*2.4;r=.35+.75*noise(j,2);c=cen(L);S0=S();topple(L,1,(cos(a)*r-c[0]*.6,sin(a)*r*.8-c[1]*.6),j,0.)
        # назад у тіло по дузі
        L1=[p[:] for p in L];T0=b2.build('idle',0)if 0 else None;PST.setdefault('b',{})
        o=PST['b'].get(g)
        if o is None:o=PST['b'][g]=[p[:] for p in b2.build('idle',0).p if p[1]==g]
        for p,q in zip(L,o):
            for i in range(4,10):p[i]+=(q[i]-p[i])*t
            v=nr(A(*p[14:17])*(1-t)+A(*q[14:17])*t+A(0,0,1e-5));p[14:17]=list(v)
            h=.34*sin(pi*t);p[6]+=h;p[9]+=h
    return s
PST={}
def mb2_fin(u):
    k=hum.pose('idle',0,b2.O);e=cp(k);e.update(le=.42,z=.74,hp=.55,hr=A(.44,.34,.46),hl=A(-.42,.36,.42),ax=nr(A(.25,.35,-.9)));d=mixd(k,e,seg(u,.05,.4));d['ax']=nr(d['ax']);d['die']=0;d['gl']=1+.6*seg(u,0,.2)-1.4*seg(u,.45,.62)
    s=posed(b2,d,b2.build,'idle',0);G=groups(s);gs=sorted(G)
    glow(s,('soul',),max(0,1-seg(u,.46,.6)));glow(s,'eye',1-seg(u,.5,.62))
    if u>.6:tint(s,'eye','#0a0c0c',1);drop(s,lambda p:has(s,p,'soul'))
    # руки за спиною: шість пар груп (кістка, обруч)
    A6=[]
    for i,g in enumerate(gs):
        L=G[g]
        if isb(s,L) and any(has(s,p,'boned') and abs(p[10]-.043)<1e-3 for p in L):A6.append((g,gs[i+1]))
    order=[4,1,3,0,5,2]
    for n_,j in enumerate(order[:len(A6)]):
        a,b=A6[j];L=G[a]+G[b];c=cen(L);t0=.06+.075*n_;topple(L,seg(u,t0,t0+.2)**1.0,(c[0]*.35+.1*cos(n_*2),c[1]*.3+.12*sin(n_*3)),n_+3)
        G.pop(a);G.pop(b)
    # далі сиплеться решта, череп останнім
    R=[(g,L) for g,L in G.items() if isb(s,L)];R.sort(key=lambda q:cen(q[1])[2]);n=len(R);SW=None
    for j,(g,L) in enumerate(R):
        c=cen(L);sk=any(has(s,p,'eye','gold') and p[6]>1.2 for p in L);t0=.50+.18*(j/n)+(.06 if sk else 0);t=min(1,max(0,(u-t0)/.24));a=j*2.4;r=.16+.42*noise(j,5)
        if any(has(s,p,'iron') and p[10]>.08 for p in L):topple(L,t,(.35,.40),2,0);continue
        topple(L,t,(cos(a)*r-c[0]*.35,sin(a)*r-c[1]*.35+(.42 if sk else 0)),j,.02 if not sk else .10,0 if sk else 1)
    w=seg(u,.52,.86)
    def f(p):return A(p[0]*(1+.55*w)+.10*w*sin(p[2]*9),p[1]*(1+.5*w)+.10*w*cos(p[2]*7),.035+p[2]*(1-.92*w))
    D(s,f,lambda p:has(s,p,*CL));return s
OUT['mb2']=dict(r='rm',sc=68,ent=(mb2_ent,16,1),fin=(mb2_fin,16,1))
# --- Ратмор: дрімає на троні, спираючись на меч, встає й іде килимом / стає на коліно й розсипається попелом: лишаються меч і корона
KO=dict(b3.O);KO['two']=1
def kpose(sit):
    i=hum.pose('idle',0,b3.O)
    if sit is None:return i
    d=cp(i);d.update(z=.62,y=-.10,le=.30,hp=-.55,sw=0,tw=0,hr=A(.06,.62,.98),ax=nr(A(0,.04,-1)),fr=A(.20,.50,0),fl=A(-.20,.46,0),gl=.55);d['le']+=.02*sin(sit);d['hp']+=.05*sin(sit-.5);return d
def king_s(d):s=posed(b3,d,b3.build,'idle',0);return s
def king_sit(u):
    d=kpose(u*TAU*.75);d['gl']=.45;s=king_s(d);glow(s,'eye',0.);tint(s,'eye','#1c0c0a',1);D(s,lambda p:A(p[0],max(p[1],-.44),p[2]) if p[2]<1.0 else p,lambda p:has(s,p,'cape'));return s
def king_ent(u):
    a=kpose(0);b=kpose(None);m=cp(b);m.update(z=.80,y=.18,le=.52,hp=-.3,hr=A(.10,.62,.98),ax=nr(A(0,.10,-1)),fr=A(.22,.34,0),fl=A(-.20,.10,0))
    r=cp(b);r.update(hr=A(.26,.42,1.05),ax=nr(A(-.2,.7,.55)),le=.04,hp=.05)
    d=mixd(a,m,seg(u,.12,.42));d=mixd(d,r,seg(u,.45,.74));d=mixd(d,b,seg(u,.76,1));d['ax']=nr(d['ax']);d['gl']=lerp(.45,1.5,seg(u,.0,.3))-.5*seg(u,.7,1)
    s=king_s(d);e=seg(u,.0,.14)
    if e<.1:tint(s,'eye','#1c0c0a',1)
    glow(s,'eye',e);k=1-seg(u,.15,.5);D(s,lambda p:A(p[0],lerp(p[1],max(p[1],-.44),k),p[2]) if p[2]<1.0 else p,lambda p:has(s,p,'cape'));return s
def king_thr(u):# високий трон під його зріст
    s=S();s.mat('wd','#4a3024','#24150f',.7,0,0,1,.010,16);s.mat('vel','#6a1622','#2e080e',.9,0,0,4,.010,20);s.mat('gold','#a8802e','#5e3e14',.35,1,0,3,.005,20);s.mat('dk','#1c1a20','#0e0c10',.8,0,0,4,.006,30);s.mat('cr','#ff2444','#c80c2c',.15,0,1.0,7,.012,22)
    bx=lambda a,b,w,h,m,n,k=.0:s.c(a,b,w,h,m,k,1,n)
    for g in(-1,1):
        s.grp();s.c(A(g*.50,-.42,0),A(g*.50,-.46,1.78),.075,.06,'wd',.01);s.c(A(g*.50,.16,0),A(g*.50,.16,.74),.075,.065,'wd',.01);s.c(A(g*.50,-.40,.74),A(g*.50,.20,.76),.06,.075,'wd',.02);s.grp();s.e(A(g*.50,.21,.78),.085,'gold',.01);s.grp();s.c(A(g*.50,-.46,1.76),A(g*.50,-.46,1.90),.085,.05,'gold',.01);s.c(A(g*.50,-.46,1.88),A(g*.50,-.46,2.20),.045,.004,'gold',.02)
        for z in(.30,.55):s.grp();s.t(A(g*.50,.16,z),A(0,0,1),.075,.014,'gold')
    s.grp()
    for i in range(9):q=(i-4)/4;h=2.02-.26*q*q;s.c(A(q*.42,-.46,.45),A(q*.42,-.47,h),.06,.05,'wd',.01);
    s.grp()
    for i in range(7):q=(i-3)/3;s.c(A(q*.33,-.40,.52),A(q*.33,-.41,1.72-.2*q*q),.055,.045,'vel',.03)
    s.grp();[s.c(A((i-4)/4*.42,-.46,2.0-.26*((i-4)/4)**2),A((i-4)/4*.47,-.47,2.0-.26*((i-4)/4)**2+(.42 if i==4 else .28 if i%2==0 else .16)),.042,.004,'gold',.02) for i in range(9)]
    s.grp();s.e(A(0,-.40,1.92),.075,'cr');s.grp();s.t(A(0,-.41,1.92),A(0,1,0),.095,.022,'gold')
    s.grp()
    for i in range(7):y=-.40+i*.10;s.c(A(-.42,y,.42),A(.42,y,.42),.08,.08,'wd',.02)
    s.grp();[s.c(A(-.36,-.34+i*.10,.52),A(.36,-.34+i*.10,.52),.065,.065,'vel',.05) for i in range(6)]
    s.grp();[s.c(A(-.46,.20,.08+i*.10),A(.46,.20,.08+i*.10),.055,.055,'wd',.01) for i in range(4)];s.grp();s.c(A(-.46,.23,.45),A(.46,.23,.45),.03,.03,'gold')
    s.grp();[s.c(A(-.74,-.52+i*.14,.03),A(.74,-.52+i*.14,.03),.08,.08,'dk',.02) for i in range(8)];s.grp();s.c(A(-.76,.52,.06),A(.76,.52,.06),.035,.035,'gold');return s
def king_fin(u):
    i=kpose(None);k=cp(i);k.update(z=.56,y=0,le=.34,hp=-.5,hr=A(.08,.62,.98),ax=nr(A(0,.06,-1)),fr=A(.22,.34,0),fl=A(-.20,-.34,0),sw=0);d=mixd(i,k,seg(u,0,.24));a0=d['ax']
    d['ax']=nr(A(lerp(i['ax'][0],0,seg(u,0,.24))+.55*sin(pi*seg(u,0,.24)),lerp(i['ax'][1],.06,seg(u,0,.24))+.5*sin(pi*seg(u,0,.24)),lerp(i['ax'][2],-1,seg(u,0,.24))));d['gl']=1+1.2*seg(u,.22,.34)
    s=king_s(d);G=groups(s);t=S();t.mi=s.mi;t.m=s.m
    hd=[g for g,L in G.items() if any(has(s,p,'gold') and p[0]==0 and p[10]<.0321 and abs(p[10]-.030)<1e-3 for p in L) and any(has(s,p,'cr') and abs(p[10]-.018)<1e-3 for p in L)]
    sw=[g for g,L in G.items() if any(has(s,p,'blade','edge') for p in L)];sw=set(sw)|{g-1 for g in sw}|{g-2 for g in sw}
    cr=[p for g in hd for p in G[g]];c=cen(cr);w=seg(u,.30,.50)
    topple(cr,w,(.62,.50),4,.0,0,.10)
    if w>0:rigid(cr,raxis((-.6,.8,0),1.15*sin(min(1,w)*pi/2)),cen(cr));z=min(min(p[6]-p[10],p[9]-p[11]) for p in cr);[p.__setitem__(j,p[j]-z*(w>=.99)) for p in cr for j in(6,9)]
    t.p=cr+[p for g in sw for p in G.get(g,[])]
    # кристали лускають і гаснуть
    b=S();b.mi=s.mi;b.m=[r[:] for r in s.m];ids={id(p) for p in t.p};b.p=[p for p in s.p if id(p) not in ids];q=seg(u,.30,.44)
    if q>0:
        for p in b.p:
            if has(b,p,'cr'):
                v=A(*p[4:7]);f=1-q;p[10]*=f;p[11]*=f
        glow(b,'eye',1-seg(u,.4,.5));glow(b,'cr',1-q)
    # купка попелу
    b.mat('ash','#4e4a48','#2c2a2a',.95,0,0,6,.03,16);k=seg(u,.52,1)
    if k>0:b.grp();[b.c(A(.5*(noise(i,1)-.5)*1.5*k,(noise(i,2)-.5)*1.1*k,-.04),A(.5*(noise(i,1)-.5)*1.2*k,(noise(i,2)-.5)*.9*k,.02+.07*k*noise(i,5)),.16*k,.10*k,'ash',.08) for i in range(14)]
    A1=[p for p in b.p if has(b,p,'ash')];b2_=S();b2_.mi=b.mi;b2_.m=b.m;b2_.p=A1;b.p=[p for p in b.p if not has(b,p,'ash')];K=seg(u,.40,.97) if u>.4 else 0
    return [(b2_,None),(b,(lambda im,W,o,sc:ash(im,W,o,sc,(u-.36)/.64,1.75,-.45)) if u>.36 else None),(t,None)]
OUT['king']=dict(r='rm',sc=74,sit=(king_sit,4,1,9,pi/2),ent=(king_ent,9,1,9,pi/2),thr=(king_thr,1,1,9,pi/2),fin=(king_fin,16,1))
