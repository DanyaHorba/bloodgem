from kit import *
import c2,hum
OUT={}
# --- Гримар: з туману вилітає якір, капітан іде, намотуючи ланцюг, і вириває якір із криги / сходить під лід останнім, честь віддавши; лишається капелюх
GO=dict(H=1.14,sp=.27,b=1.25,le=.14,hr=A(.46,.26,.86),hl=A(-.42,.26,.70),ax=nr(A(.10,.30,.95)),nh=.15)
def capt(d,anc=1):
    s=posed(c2,d,c2.captain,'idle',0);G=groups(s);r={g for g,L in G.items() if any(has(s,p,'rust') for p in L)}
    if not anc:drop(s,lambda p:p[1] in r)
    return s,r
def anchor(s,H,ax,k=1.):
    sd=A(1,0,0);sd=nr(sd-ax*np.dot(sd,ax));s.grp();s.c(H-ax*.62,H+ax*.66,.036,.036,'rust',.01);s.t(H-ax*.70,nr(np.cross(ax,sd)),.07,.020,'rust',.008);s.c(H-ax*.5-sd*.17,H-ax*.5+sd*.17,.028,.028,'rust',.01)
    for g in(-1,1):s.chain([H+ax*.70,H+ax*.66+sd*g*.18,H+ax*.52+sd*g*.32,H+ax*.36+sd*g*.36],.046,.026,'rust',.02);s.c(H+ax*.40+sd*g*.35,H+ax*.26+sd*g*.36,.075,.004,'rust',.02,.5,np.cross(ax,sd));s.c(H+ax*.62+sd*g*.2,H+ax*.80+sd*g*.26,.03,.003,'ice',.0)
    s.e(H+ax*.72,.06,'rust',.02)
def chips(s,c,k,n=9,R=.34,m='ice'):# битий лід навколо
    for i in range(n):a=i/n*TAU+.3;r=R*(.7+.5*noise(i,2));s.grp();c2.crystal(s,c+A(cos(a)*r,sin(a)*r,-.03),A(cos(a)*.8,sin(a)*.8,.9),(.16+.14*noise(i,3))*k,.055*k+.004,m)
AST=A(0,.62,.28),nr(A(0,.42,-.9))# як стримить якір: руків'я похилене до капітана
def gr_anf(u):s=S();c2.mats(s);anchor(s,A(0,0,1.1),A(0,cos(u*TAU*7/8),sin(u*TAU*7/8)));return s
def gr_ans(u):s=S();c2.mats(s);anchor(s,A(0,0,.42),AST[1]);chips(s,A(0,.34,0),1);return s
def gr_hau(u):# іде й перебирає ланцюг руками
    ph=u*TAU*5/6;d=hum.pose('walk',ph/TAU,GO);q=sin(ph);d['le']=.34;d['hr']=A(.16,.52+.16*q,.86+.05*q);d['hl']=A(-.14,.52-.16*q,.90-.05*q);d['ax']=nr(A(0,1,-.1));d['hp']=.05;s,_=capt(d,0)
    # витки ланцюга на плечі
    for k in range(3):
        for i in range(9):a=i/9*pi*1.25-.4;s.grp();s.t(A(-.25-.05*k+.0,-.02+.24*cos(a),1.12+.0+.30*sin(a)*(1.-.12*k)-.12*k),nr(A(cos(i*1.6),sin(i*1.6),.3)),.028,.011,'rust')
    return s
def gr_ent(u):# підійшов, ухопив і вирвав
    b=hum.pose('idle',0,GO);a=cp(b);a.update(z=.74,le=.62,hp=.1,hr=A(.10,.60,.70),hl=A(-.12,.56,.80),ax=AST[1].copy(),fr=A(.22,.22,0),fl=A(-.20,-.12,0))
    m=cp(b);m.update(z=.92,le=-.10,hr=A(.36,.20,1.34),hl=A(-.50,.30,1.0),ax=nr(A(.25,.55,.80)),fr=A(.22,.05,0),fl=A(-.20,-.1,0))
    q=seg(u,.30,.62);d=mixd(a,m,q);d=mixd(d,b,seg(u,.68,1));th=lerp(0,1,q)
    if q<1:
        a0=math.atan2(AST[1][2],AST[1][1]);a1=math.atan2(m['ax'][2],m['ax'][1]);t=q*q;w=a0+(a1-a0)*t;d['ax']=nr(A(.25*t,cos(w),sin(w)))
    d['ax']=nr(d['ax'])
    if u<.30:d['le']+=.12*sin(pi*u/.3);d['z']-=.05*sin(pi*u/.3)
    s,r=capt(d);chips(s,A(.05,.78,0),1-seg(u,.62,1));return s
def gr_fin(u):
    b=hum.pose('idle',0,GO);at=cp(b);at.update(z=.94,le=-.04,hp=.0,hr=A(.40,.12,.62),hl=A(-.36,.06,.56),fr=A(.12,.02,0),fl=A(-.12,.02,0),sw=0)
    sl=cp(at);sl['hr']=A(.28,.26,1.50);d=mixd(b,at,seg(u,.0,.16));d=mixd(d,sl,seg(u,.20,.32));s,r=capt(d);G=groups(s)
    # якір і ланцюг ідуть під воду першими
    L=[p for g in r for p in G[g]];q=seg(u,.04,.30)
    if q>0:
        c=cen(L);rigid(L,raxis((1,0,0),-1.0*q),c,(0,.10*q,0));[p.__setitem__(j,p[j]-2.6*q*q) for p in L for j in(6,9)]
    hat=[g for g,K in G.items() if any(has(s,p,'silv') for p in K)][0];HT=G[hat];k=seg(u,.30,.80);z=-2.35*(k**1.25)
    zb=min(p[6]-p[10] for p in HT);hz=max(z,.02-zb)
    for g,K in G.items():
        if g in r:continue
        for p in K:
            dz=hz if g==hat else z
            for j in(6,9):p[j]+=dz
    if hz>z:rigid(HT,raxis((1,.3,0),.22*sin(u*26)*(1-seg(u,.85,1))+.12),cen(HT),(.02,.10*seg(u,.6,.85),0))
    # ополонку малює гра під ним (arise.js)
    return s
OUT['grimar']=dict(r='rm',sc=88,anf=(gr_anf,8,0),ans=(gr_ans,1,1),hau=(gr_hau,6,0),ent=(gr_ent,10,1),fin=(gr_fin,18,1))
# --- Мордзвон: безголове тіло на колінах, на плечі падає дзвін / дзвін накриває його, наче сніг могилу
MO=dict(H=1.20,sp=.33,b=1.55,le=.34,hr=A(.60,.30,.70),hl=A(-.62,.34,.52),ax=nr(A(.12,.55,.80)),a1=.38,a2=.38,nh=.10)
def bellm(d):
    s=posed(c2,d,c2.bellman,'idle',0);g0=min(p[1] for p in s.p if has(s,p,'bronze'));B=[p for p in s.p if g0<=p[1]<=g0+2 or p[1]==g0+3 and has(s,p,'ice') and abs(p[10]-.026)<1e-4];return s,B
def ham_(s):
    H=max(g for g in {p[1] for p in s.p});return [p for p in s.p if p[1]>=H-1]
def neck(s,d):j=c2.J(d,MO);n=j.nk;s.grp();s.c(n(0,.02,-.05),n(0,.04,.06),.16,.12,'robe',.03);s.grp();s.t(n(0,.04,.07),n.d(0,.1,1),.115,.03,'iron',.01);s.grp();s.e(n(0,.04,.05),.10,'dark')
def mo_kn():d=hum.pose('idle',0,MO);d.update(z=.56,le=.42,hr=A(.40,.62,.86),hl=A(-.44,.44,.36),ax=nr(A(.0,.16,-1)),fr=A(.18,.30,0),fl=A(-.18,-.34,0),sw=0);return d
def mo_bow(u):d=mo_kn();d['z']+=.012*sin(u*TAU*2/3);d['le']+=.03*sin(u*TAU*2/3);s,B=bellm(d);I={id(p) for p in B};drop(s,lambda p:id(p) in I);neck(s,d);return s
def mo_bel(u):s,B=bellm(hum.pose('idle',0,MO));glow(s,'eye',0);tint(s,('eye','iceg'),'#0c0e12',1);c=cen([p for p in B if has(s,p,'bronze')]);j=c2.J(hum.pose('idle',0,MO),MO);Bf=j.nk.sub((0,.10,.36),.35,0,0);rigid(B,Bf.R.T,Bf.o);[p.__setitem__(i,p[i]-Bf.o[i-4 if i<7 else i-7]+(0,0,1.0)[i-4 if i<7 else i-7]) for p in B for i in range(4,10)];s.p=B;return s
def mo_ent(u):
    b=hum.pose('idle',0,MO);a=mo_kn();r=cp(b);r.update(hr=A(.56,.22,1.25),ax=nr(A(.2,.1,1)),le=.05,hl=A(-.66,.24,.9));d=mixd(a,r,seg(u,.36,.72));d=mixd(d,b,seg(u,.74,1))
    k=sin(pi*seg(u,0,.24))*(u<.24);d['z']-=.10*k;d['le']+=.20*k
    ax=mixd({'q':a['ax']},{'q':r['ax']},seg(u,.36,.72))['q'];w=seg(u,.36,.72);t0=math.atan2(a['ax'][2],a['ax'][1]);t1=math.atan2(r['ax'][2],r['ax'][1]);
    if w<1:t=t0+(t1-t0)*w;d['ax']=nr(A(.2*w,cos(t),sin(t)))
    d['ax']=nr(d['ax']);s,B=bellm(d);e=seg(u,.16,.36)
    if e<.05:tint(s,('eye','iceg'),'#0c0e12',1)
    glow(s,('eye','iceg'),e);w=.16*sin(u*30)*(1-seg(u,.0,.42));rigid(B,raxis((.3,1,0),w),cen(B));return s
def mo_fin(u):
    b=hum.pose('idle',0,MO);k=mo_kn();k.update(hr=A(.50,.46,.36),ax=nr(A(.75,.62,-.15)),hl=A(-.46,.46,.34),hp=0,le=.62);d=mixd(b,k,seg(u,0,.30));d['ax']=nr(d['ax']);s,B=bellm(d);I={id(p) for p in B};HM=ham_(s);J_={id(p) for p in HM}
    topple(HM,seg(u,.12,.34),(.42,.42),2,0)
    q=seg(u,.40,.86);c=cen(B);bz=min(p[6]-p[10] for p in B if has(s,p,'bronze','gold'));R0=raxis((1,0,0),(.35+.55*.35)*0+.0)
    j=c2.J(d,MO);Bf=j.nk.sub((0,.10,.36),.35,0,0)
    if q>0:# дзвін вирівнюється, більшає й сідає на сніг, накриваючи його
        ang=-math.asin(max(-1,min(1,Bf.R[1][2])));R_=raxis((1,0,0),-ang*0+math.atan2(Bf.R[1][2],Bf.R[2][2])*q);rigid(B,R_,Bf.o);sc=1+.62*q
        for p in B:
            for i in(4,7):v=(A(*p[i:i+3])-Bf.o)*sc+Bf.o*A(1-.9*q,1-.6*q,1);p[i:i+3]=list(v)
            p[10]*=sc;p[11]*=sc;p[12]*=sc
        zb=min(min(p[6],p[9]) for p in B if has(s,p,'bronze','gold'))-.05;tz=lerp(zb,0.0,q*q)
        for p in B:p[6]+=tz-zb;p[9]+=tz-zb
        drop(s,lambda p:id(p) in I and has(s,p,'ice') and q>.7);cy=0
        # тіло осідає під ним
        for p in s.p:
            if id(p) in I or id(p) in J_:continue
            for i in(4,7):p[i]*=1-.55*q;p[i+1]=lerp(p[i+1],Bf.o[1]*.4,.55*q);p[i+2]=p[i+2]*(1-.80*q)
            p[10]*=1-.35*q;p[11]*=1-.35*q
        if q>.93:drop(s,lambda p:id(p) not in I and id(p) not in J_)
    e=1-seg(u,.56,.92);glow(s,('eye','iceg'),e)
    if e<.05:tint(s,('eye','iceg'),'#0a0c10',1)
    n=seg(u,.70,1)# намело снігу
    if n>0:
        cb=cen(B);s.grp()
        for i in range(14):a=i/14*TAU+.2;r=.60+.10*noise(i,2);s.e(A(cb[0]+cos(a)*r,cb[1]+sin(a)*r,-.06),(.10+.10*noise(i,4))*n+.01,'snow',.10)
        s.grp();[s.e(A(cb[0]+x,cb[1]+y,z),.07*n+.004,'snow',.07) for x,y,z in((-.12,.16,.98),(.02,.10,1.05),(.12,.02,1.02))] if 0 else None
    return s
OUT['mord']=dict(r='rm',sc=84,bow=(mo_bow,3,1),bel=(mo_bel,1,0),ent=(mo_ent,11,1),fin=(mo_fin,16,1))
# --- Мати Стуж: завія скручується в постать / тане, лишаються калюжа й крижані роги
SO=dict(H=1.18,sp=.19,b=.62,le=.10,hr=A(.56,.22,1.42),hl=A(-.56,.22,1.36),a1=.34,a2=.33,nh=.13)
def st_(d):s=posed(c2,d,c2.blizz,'cast',0);return s
def st_ent(u):
    b=hum.pose('idle',0,SO);b['z']=1.15;c=cp(b);c.update(hr=A(.20,.10,1.95),hl=A(-.20,.10,1.95),le=-.1,hp=.4);o=cp(b);o.update(hr=A(.86,.10,1.52),hl=A(-.86,.10,1.50),le=-.18,hp=.35)
    d=mixd(c,o,seg(u,.45,.70));d=mixd(d,b,seg(u,.80,1));s=st_(d);k=seg(u,0,.62);tw=(1-k)*5.2+.0;h=.10+.90*seg(u,0,.55)
    def f(p):
        z=p[2];a=tw*(z*.9+.25)+u*4*(1-k);r=(.35+.65*k)+(1-k)*(.35+.55*max(0,1-z/1.0));x,y=p[0]*r,p[1]*r;return A(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z*h)
    D(s,f);w=1-seg(u,.42,.72);tint(s,('skin','hair','dress2','fur','ice','iceg'),'#dfe9f2',w,'#93a8bd');glow(s,('eye',),seg(u,.6,.75))
    if u<.6:tint(s,'eye','#c8d6e2',1);tint(s,'dark','#aebfce',1)
    G=groups(s)# бурульки прилітають по одній
    for g in range(23,36):
        q=seg(u,.40+.02*(g-23),.62+.02*(g-23))
        if g in G:
            c_=cen(G[g]);[p.__setitem__(i,p[i]+(c_[j%3]*1.0*(1-q) if j%3<2 else .5*(1-q))) for p in G[g] for j,i in enumerate(range(4,10))]
            if q<.05:drop(s,lambda p:p[1]==g)
    return s
def st_fin(u):
    b=hum.pose('idle',0,SO);b['z']=1.15;a=cp(b);a.update(hr=A(.24,.34,1.62),hl=A(-.22,.36,1.58),le=.16,hp=-.25);e=cp(b);e.update(hr=A(.60,.20,.62),hl=A(-.58,.24,.58),le=.40,hp=-.7)
    d=mixd(b,a,seg(u,0,.22));d=mixd(d,e,seg(u,.30,.72));s=st_(d);k=seg(u,.16,.86);G=groups(s);H_=[p for g in(22,23) if g in G for p in G[g]];I={id(p) for p in H_}
    w=seg(u,.10,.6);tint(s,('snow','fur','hair','dress2'),'#a9c4d6',w*.75,'#4f738c');tint(s,('skin',),'#8fb4c8',w*.6,'#3f6880')
    dz=2.42*k*k
    for p in s.p:
        if id(p) in I:continue
        for i in(4,7):
            z=p[i+2];q=max(0,1-z/1.3)*k;p[i]*=1+.55*q+.10*k*sin(z*7);p[i+1]*=1+.55*q;p[i+2]=z-dz+(.05*sin(p[i]*9+z*5)*k)
        p[10]*=1-.25*k;p[11]*=1-.25*k
    drop(s,lambda p:p[1]>=24 and noise(p[1],3)<k*1.3);glow(s,'eye',1-seg(u,.4,.7))
    for g,sd in((22,1),(23,4)):
        if g not in G:continue
        L=G[g];zb=min(min(p[6]-p[10],p[9]-p[11]) for p in L);z=max(-dz,.0-zb);[p.__setitem__(i,p[i]+z) for p in L for i in(6,9)]
        topple(L,seg(u,.74,.96),(.16*(1 if g==22 else -1),.12),sd,.02)
    if u>.72:tint(s,'eye','#4f738c',1)
    return s
OUT['stuj']=dict(r='rm',sc=84,ent=(st_ent,14,1),fin=(st_fin,16,1))
