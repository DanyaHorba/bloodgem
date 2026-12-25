# Третій акт, Green Fever: усе не гниє, а росте. Моделі для показу.
from c2 import *
class R3(R):
    def __init__(s,ss=2):s.p=subprocess.Popen(['/home/claude/boss/rm3',str(ss)],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
def gm(s):
    mats(s)
    s.mat('skin3','#66743c','#343f20',.45,0,0,5,.022,11);s.mat('belly','#c8c48a','#8a8a52',.4,0,0,5,.012,12);s.mat('moss','#5e8a2c','#33521a',.95,0,0,6,.034,14);s.mat('gl','#b8ff3a','#5ad018',.25,0,.9,5,.01,12);s.mat('gl2','#e8ff8a',None,.3,0,.95);s.mat('eye','#ffb020','#ff7a10',.2,0,.9);s.mat('dark','#0a0c06',None,.9)
    s.mat('root','#6a4e32','#33241a',.9,0,0,1,.040,9);s.mat('root2','#83643e','#46321f',.9,0,0,1,.034,11);s.mat('vine','#4a7a2a','#2a4a18',.8,0,0,1,.02,16);s.mat('leaf','#6cb032','#38701c',.6,0,0,8,.010,18);s.mat('leaf2','#8ac83e','#4a8a24',.55,0,0,8,.010,18)
    s.mat('pet','#e8dca8','#b89a5a',.55,0,0,8,.012,20);s.mat('petv','#5a1e4a','#2e0e28',.55,0,0,8,.012,20);s.mat('pink','#e0508a','#8a2a5a',.5,0,0,8,.012,18);s.mat('red','#c83a3a','#7a1c24',.45,0,0,5,.012,18);s.mat('bone','#d8d0b0','#968a68',.6,0,0,2,.010,18)
    s.mat('hut','#6a5138','#3a2b1e',.9,0,0,1,.02,18);s.mat('thatch','#a08a4a','#5e5028',.95,0,0,8,.03,18);s.mat('win','#ffc85a',None,.4,0,.95);s.mat('robe','#3e5a34','#20301c',.9,0,0,4,.014,16);s.mat('robe2','#c8cca0','#80885a',.85,0,0,4,.012,16);s.mat('glass','#9ae0b0','#4aa070',.1,1,.25);s.mat('pal','#c0c89a','#8a946a',.55,0,0,5,.004,24);s.mat('hair','#3a6a24','#1e3c14',.7,0,0,8,.014,30);s.mat('coat','#4a5a36','#28321e',.9,0,0,4,.014,18)
    s.mat('cap','#7c2230','#3c0e1c',.4,0,0,5,.012,10);s.mat('stem','#a89c78','#5c5340',.8,0,0,8,.014,14);s.mat('chit','#c89a1c','#5a3a0c',.25,1,0,3,.006,14);s.mat('chit2','#2a2414','#14100a',.3,1,0,3,.006,14);s.mat('wing','#7a9a58','#4e7040',.25,1,.0,8,.006,30);s.mat('hide','#5a4a34','#2e2519',.95,0,0,8,.034,26)
def petal(s,a,d,n,L,w,m,k=.015,q=.16,curl=.0):
    d=nr(d);n=nr(n-d*np.dot(n,d));p=a;g=6
    for i in range(g):
        t=i/g;t2=(i+1)/g;f=lambda t:w*(sin(pi*min(1,.14+t*.86))**.7);a1=a+d*L*t+n*curl*L*t*t;a2=a+d*L*t2+n*curl*L*t2*t2;s.c(a1,a2,f(t),f(t2)*.98 if t2<1 else w*.18,m,k,q,n)
def flower(s,c,ax,R,n,m,mc,w=None,curl=-.25,cr=.22,off=0):
    ax=nr(ax);u=nr(np.cross(ax,A(.31,.77,.12)));v=np.cross(ax,u);s.grp()
    for i in range(n):a=i/n*TAU+off;d=u*cos(a)+v*sin(a);petal(s,c,d+ax*.25,ax,R,w or R*.42,m,curl=curl)
    s.grp();s.e(c+ax*R*.05,R*cr,mc,.02)
def hut(s,P,sc,rz,lit=1,tow=0):
    f=F(P,rot(0,0,rz));w,d,h=.5*sc,.38*sc,.42*sc;s.grp();r=.055*sc
    for i in range(int(h/(r*1.6))+1):
        z=i*r*1.7
        for g in(-1,1):s.c(f(-w,g*d,z),f(w,g*d,z),r,r,'hut',.008);s.c(f(g*w,-d,z),f(g*w,d,z),r,r,'hut',.008)
    s.grp();H=h+.42*sc
    for i in range(13):
        x=-w*1.2+2.4*w*i/12
        for g in(-1,1):s.c(f(x,0,H),f(x,g*d*1.45,h-.02*sc),.055*sc,.07*sc,'thatch',.03,.6,f.d(0,g*.6,.8))
    s.grp();s.c(f(-w*1.22,0,H+.02*sc),f(w*1.22,0,H+.02*sc),.05*sc,.05*sc,'moss',.02)
    if lit:s.grp();[s.c(f(x,g*(d+.03*sc),h*.42),f(x,g*(d+.03*sc),h*.72),.062*sc,.062*sc,'win',.005,.5,f.d(0,1,0)) for x in(-.22*sc,.22*sc) for g in(-1,1)];s.e(f(w+.03*sc,0,h*.55),.07*sc,'win',.005)
def belfry(s,P,sc,le=0):
    f=F(P,rot(le*.4,le,.3));s.grp()
    for i in range(12):z=i*.13*sc;[s.c(f(a[0]*.24*sc,a[1]*.24*sc,z),f(b[0]*.24*sc,b[1]*.24*sc,z),.055*sc,.055*sc,'hut',.01) for a,b in(((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1)))]
    s.grp();[s.c(f(x*.24*sc,y*.24*sc,1.5*sc),f(x*.24*sc,y*.24*sc,1.95*sc),.045*sc,.045*sc,'hut',.01) for x in(-1,1) for y in(-1,1)];s.grp();s.c(f(0,0,1.82*sc),f(0,0,1.62*sc),.06*sc,.13*sc,'bronze',.02);s.grp()
    for i in range(16):a=i/16*TAU;s.c(f(0,0,2.75*sc),f(cos(a)*.40*sc,sin(a)*.40*sc,1.93*sc),.025*sc,.075*sc,'thatch',.03)
    s.e(f(0,0,2.8*sc),.05*sc,'gold');s.grp();[s.c(f(x*.0,g*.27*sc,.8*sc),f(0,g*.27*sc,1.0*sc),.07*sc,.07*sc,'win',.005,.5,f.d(0,1,0)) for x in(0,) for g in(-1,1)]
def toad(an,u):# Жабород: ковтнув ціле село, щоб гниль його не дістала
    s=S();gm(s);b=.03*sin(u*TAU);s.grp();s.c(A(-.22,-.34,.74),A(.22,-.34,.74),.66,.66,'skin3',.12);s.c(A(-.30,.30,.70+b),A(.30,.30,.70+b),.54,.54,'skin3',.14);s.c(A(-.24,.74,.82+b),A(.24,.74,.82+b),.36,.36,'skin3',.12)
    # рот на всю голову
    for i in range(14):
        a=(i-6.5)*.20;p=A(sin(a)*.62,.52+cos(a)*.60,.72+b+.05*abs(sin(a))**2);a2=a+.2;p2=A(sin(a2)*.62,.52+cos(a2)*.60,.72+b+.05*abs(sin(a2))**2);s.cut(p,p2,.050-.0035*abs(i-6.5),.050-.0035*abs(i-6.5),'dark',.02)
    s.grp()
    for i in range(19):a=(i-9)*.145;x=sin(a);y=cos(a);p=A(x*.60,.52+y*.585,.775+b+.05*x*x);s.c(p,p+A(x*.02,y*.03,-.075-.035*(i%3)),.022,.003,'bone',.004)
    for i in range(16):a=(i-7.5)*.165;x=sin(a);y=cos(a);p=A(x*.585,.52+y*.57,.665+b+.05*x*x);s.c(p,p+A(x*.02,y*.03,.055+.02*(i%2)),.018,.003,'bone',.004)
    for i in range(7):a=(i-3)*.33;p=A(sin(a)*.60,.53+cos(a)*.59,.70+b);s.grp();s.chain([p,p+A(sin(a)*.03,.03,-.12-.1*noise(i,3)),p+A(sin(a)*.03,.03,-.20-.24*noise(i,3))],.012,.006,'gl',.01)
    s.grp()# горловий міхур: крізь нього видно вогники села
    s.e(A(0,.62,.40+b*2),.42,'belly',.10);s.c(A(-.3,.45,.42),A(.3,.45,.42),.36,.36,'belly',.1);s.grp();[s.e(A(sin(k*2.1)*.28,.93+.07*cos(k*3.3)-.05*abs(sin(k*2.1)),.34+.16*cos(k*1.7)+b*2),.030+.014*(k%3),'win',.01) for k in range(9)]
    for g in(-1,1):# очі
        s.grp();s.e(A(g*.36,.62,1.16+b),.19,'skin3',.05);s.grp();s.e(A(g*.40,.70,1.20+b),.145,'eye',.01);s.grp();s.c(A(g*.42,.838,1.16+b),A(g*.42,.838,1.25+b),.022,.022,'dark',.01);s.grp();s.c(A(g*.20,.76,1.24+b),A(g*.56,.68,1.38+b),.075,.070,'skin3',.03);s.c(A(g*.18,.80,1.22+b),A(g*.38,.80,1.33+b),.045,.05,'skin3',.03)
        # лапи
        s.grp();s.c(A(g*.55,.42,.62),A(g*.86,.52,.36),.20,.13,'skin3',.05);s.c(A(g*.86,.52,.36),A(g*.80,.82,.08),.13,.09,'skin3',.05);[s.c(A(g*.80,.82,.07),A(g*(.80+.17*q),1.10-.05*abs(q),.03),.06,.035,'skin3',.03) for q in(-1.2,-.4,.4,1.2)];[s.e(A(g*(.80+.17*q),1.12-.05*abs(q),.04),.05,'belly',.01) for q in(-1.2,-.4,.4,1.2)]
        s.grp();s.c(A(g*.55,-.50,.62),A(g*1.02,-.10,.62),.32,.24,'skin3',.08);s.c(A(g*1.02,-.10,.62),A(g*.92,-.62,.16),.20,.11,'skin3',.06);s.c(A(g*.92,-.62,.14),A(g*1.08,-.10,.07),.11,.07,'skin3',.04);[s.c(A(g*1.08,-.10,.07),A(g*(1.10+.16*q),.20-.04*abs(q),.03),.055,.03,'skin3',.03) for q in(-1,0,1)]
    s.grp()# бородавки, що світяться
    for i in range(34):
        a=noise(i,1)*TAU;v=noise(i,2);x=cos(a)*.62*(.6+.5*v);y=-.25+sin(a)*.62;z=.74+.52*(1-.35*v*v)
        d=nr(A(x,y+.25,(z-.7)));p=A(0,-.25,.74)+A(d[0]*.84,d[1]*.68,d[2]*.67);s.e(p,.05+.05*noise(i,3),'gl' if i%4==0 else 'moss' if i%2 else 'skin3',.03)
    s.grp()
    for i in range(46):a=noise(i,5)*TAU;q=noise(i,6)**.5*.62;p=A(cos(a)*q*1.1,-.36+sin(a)*q*.8,1.36-.42*q*q);s.e(p,.11,'moss',.06)
    hut(s,A(-.42,-.18,1.26),.62,.35);hut(s,A(.40,-.42,1.26),.66,-.45);hut(s,A(-.24,-.74,1.20),.52,1.2);belfry(s,A(.06,-.26,1.28),.66,.12)
    for i in range(12):a=i*2.4;p=A(cos(a)*.60,-.30+sin(a)*.48,1.24);s.grp();s.chain([p,p+A(cos(a)*.22,sin(a)*.18,-.10),p+A(cos(a)*.30,sin(a)*.26,-.42-.2*noise(i,8))],.022,.010,'vine',.01);petal(s,p+A(cos(a)*.30,sin(a)*.26,-.40),A(cos(a)*.4,sin(a)*.4,-1),A(cos(a),sin(a),.2),.16,.05,'leaf')
    return s
def blekota(an,u):# Блекота: лікарка з квіткою замість обличчя
    O=dict(H=1.24,sp=.17,b=.60,le=.0,hr=A(.62,.16,1.02),hl=A(-.44,.46,1.16),a1=.33,a2=.32,nh=.135,ax=nr(A(.10,.02,1)));s=S();gm(s);s.mat('dress','#4a6a3a','#263a1e',.85,0,0,4,.012,16);s.mat('dress2','#c8cca0','#80885a',.8,0,0,4,.010,16);d=pose(an,u,O)
    if an=='idle':d['hr']=O['hr'].copy();d['hl']=O['hl'].copy();d['ax']=O['ax']
    j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;gown(s,d,pel,cu,'dress','dress2',.50,2,.5);lady(s,j,'dress',dict(lip='red'));arms(s,j,'dress',dict(b=.62,joint='pal',glove='pal',claw=.07,clawm='petv'))
    s.grp()# коріння замість подолу
    for i in range(22):a=i/22*TAU;r=.46;p=A(cos(a)*.40,sin(a)*.36,.22);s.chain([p,p+A(cos(a)*.14,sin(a)*.14,-.14),p+A(cos(a)*(.30+.2*noise(i)),sin(a)*(.30+.2*noise(i)),-.19),p+A(cos(a+.3)*(.46+.25*noise(i)),sin(a+.3)*(.44+.25*noise(i)),-.20)],.042,.008,'root',.02)
    # маківка: блекота, п'ять пелюсток із темними жилами; видно лише усмішку
    c=hd(0,.075,.062);ax=hd.d(.0,1,.32);U=nr(np.cross(ax,A(0,0,1)));V=np.cross(U,ax);s.grp()
    for i in range(5):a=i/5*TAU+pi/2;D=U*cos(a)+V*sin(a);L=.50 if sin(a)>-.3 else .30;petal(s,c+D*.03,D+ax*.22,ax,L,.20 if L>.4 else .13,'pet',curl=-.22)
    s.grp()
    for i in range(5):
        a0=i/5*TAU+pi/2;L=.50 if sin(a0)>-.3 else .30
        for q in(-2,-1,0,1,2):
            a=a0+q*.16;D=U*cos(a)+V*sin(a);n=nr(D+ax*.22);P=[c+D*.03+n*L*t-ax*.22*L*t*t+ax*.052 for t in(.1,.35,.6,.80-.08*abs(q))];s.chain(P,.015,.005,'petv',.004)
    s.grp();s.e(c+ax*.03,.082,'petv',.03);s.grp();[s.c(c+ax*.06+(U*cos(i*1.26)+V*sin(i*1.26))*.03,c+ax*.17+(U*cos(i*1.26)+V*sin(i*1.26))*.075,.009,.009,'gl',.005) for i in range(5)];[s.e(c+ax*.18+(U*cos(i*1.26)+V*sin(i*1.26))*.078,.021,'gl2',.005) for i in range(5)]
    s.grp()# волосся з ліан
    for i in range(17):a=(i-8)*.25;b=hd(sin(a)*.088,-.03-cos(a)*.06,.05);s.chain([b,b+hd.d(sin(a)*.08,-.07,-.12),cu(sin(a)*.24,-.18,.0),pel(sin(a)*.30,-.26,.0-.22*noise(i))],.034,.010,'hair',.02)
    for i in range(9):a=(i-4)*.42;flower(s,cu(sin(a)*.20,-.15-.03*cos(a),.12-.05*(i%2)),cu.d(sin(a),-.6,.7),.085,5,'petv' if i%2 else 'pet','gl')
    # скляні дзвони на спині, у кожному щось росте
    for (x,y,z,q) in((-.26,-.20,.40,.17),(.24,-.22,.46,.19),(0,-.28,.66,.21)):
        B=cu(x,y,z);s.grp();s.c(cu(x*.4,-.10,.05),B-A(0,0,q*.9),.03,.03,'root2',.02);s.t(B-A(0,0,q*.75),A(0,0,1),q*.82,.022,'gold',.01);s.c(B-A(0,0,q*.8),B-A(0,0,q*.9),q*.8,q*.7,'root',.02);s.grp()
        for i in range(8):a=i/8*TAU;s.chain([B+A(cos(a)*q*.80,sin(a)*q*.80,-q*.7),B+A(cos(a)*q*.92,sin(a)*q*.92,q*.1),B+A(cos(a)*q*.55,sin(a)*q*.55,q*.75),B+A(0,0,q*.98)],.010,.008,'gold',.005)
        flower(s,B-A(0,0,q*.05),A(.1,.6,.8),q*.62,6,'gl','gl2');s.grp();s.c(B-A(0,0,q*.8),B,.018,.014,'vine')
    H=j.arm[1][2];ax=d['ax'];s.grp();s.c(H-ax*.95,H+ax*.78,.026,.024,'root2',.01);top=H+ax*.80;s.grp();s.chain([top,top+A(.06,.02,.16),top+A(.24,.02,.20),top+A(.32,.02,.06)],.030,.010,'root2',.01)
    for i,(x,l) in enumerate(((.12,.18),(.22,.26),(.31,.12))):p=top+A(x,.05,.18-.04*i);s.grp();s.c(p,p-A(0,0,l),.006,.006,'gold');s.grp();s.c(p-A(0,0,l+.03),p-A(0,0,l+.10),.030,.046,('gl','red','gl')[i],.01)
    H=j.arm[-1][2]+A(0,.03,.07);flower(s,H+A(0,0,.05),A(0,.3,1),.15,6,'pink','gl2',curl=.3);return s
def spl(P,n):
    P=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]];o=[]
    for i in range(1,len(P)-2):
        for k in range(n):t=k/n;a,b,c,d=P[i-1:i+3];o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[P[-2]]
def poloz(an,u):# Полоз: перший корінь, який бог пустив у землю
    s=S();gm(s);w=sin(u*TAU)*.04;P=spl([A(1.15,-.95,.06),A(.55,-1.20,.13),A(-.45,-1.05,.20),A(-1.00,-.35,.24),A(-.60,.38,.26),A(.25,.42,.28),A(.72,-.10,.36),A(.36,-.58,.62),A(-.20,-.52,1.02),A(-.22,-.12,1.52),A(0+w,.10,1.92),A(0+w,.30,2.12)],9);n=len(P)
    def rad(t):return .05+.27*min(1,t*3.2)*(1-.42*max(0,t-.72)/.28)
    T=[nr(P[min(i+1,n-1)]-P[max(i-1,0)]) for i in range(n)];N=[];q=nr(np.cross(T[0],A(0,0,1)))
    for t in T:q=nr(q-t*np.dot(q,t));N.append(q)
    s.grp()
    for i in range(n-1):s.c(P[i],P[i+1],rad(i/n)*.74,rad((i+1)/n)*.74,'gl',.02)
    for k in range(6):# сплетені корені, між ними світиться сік
        s.grp();tw=5.2
        for i in range(n-1):
            f=lambda i:P[i]+(N[i]*cos(k/6*TAU+i/n*TAU*tw)+np.cross(T[i],N[i])*sin(k/6*TAU+i/n*TAU*tw))*rad(i/n)*.72
            s.c(f(i),f(i+1),rad(i/n)*.345,rad((i+1)/n)*.345,'root' if k%2 else 'root2',.012)
    for i in range(6,n-6,2):# гребінь із листя й шипів
        t=i/n;up=nr(A(0,0,1)-T[i]*T[i][2]) if abs(T[i][2])<.8 else nr(A(0,-1,.2)-T[i]*np.dot(A(0,-1,.2),T[i]));b=P[i]+up*rad(t)*1.0;s.grp();s.c(b,b+up*(.20+.10*noise(i))-T[i]*.12,.045,.004,'bone' if i%6==0 else 'vine',.01);sd=np.cross(up,T[i])
        if i%4==0:[petal(s,b+sd*g*.05,up*.6+sd*g-T[i]*.5,up,.24,.07,'leaf' if g>0 else 'leaf2') for g in(-1,1)]
    s.grp();[s.e(P[i]+N[i]*rad(i/n)*.95*(1 if i%2 else -1),.05+.03*noise(i,2),'moss',.02) for i in range(4,n-8)]
    # каптур, як у кобри: ребра й листя
    C=P[-10];h0=A(0+w,.10,1.72)
    for g in(-1,1):
        for i in range(6):a=.15+i*.30;L=.62-.07*abs(i-2);b=h0+A(0,-.02,.18-.10*i);e=b+A(g*L*cos(a*.55),.10,.18*cos(a*1.3));s.grp();s.chain([b,b+A(g*L*.5,.02,.14),e],.034,.008,'bone',.01);petal(s,b+A(g*.08,-.03,0),e-b,A(0,1,.1),L*1.02,.13,'leaf' if i%2 else 'leaf2',curl=.05)
    # голова: рогатий череп
    h=F(A(w,.42,2.16),rot(-.30));s.grp();s.c(h(0,-.12,.02),h(0,.06,.03),.20,.17,'bone',.05);s.c(h(0,.10,.0),h(0,.50,-.08),.125,.070,'bone',.05);s.c(h(-.07,.14,.09),h(.07,.14,.09),.06,.06,'bone',.04);[s.cut(h(g*.105,.13,.045),h(g*.17,.12,.055),.062,.05,'dark',.02) for g in(-1,1)];[s.cut(h(g*.03,.52,-.045),h(g*.035,.56,-.06),.022,.02,'dark',.01) for g in(-1,1)];s.grp();[s.e(h(g*.105,.13,.045),.040,'gl2',.01) for g in(-1,1)]
    s.grp();s.c(h(0,.02,-.14),h(0,.40,-.30),.085,.045,'bone',.03);s.grp();[s.c(h(g*(.085-.03*i/5),.18+.06*i,-.075-.01*i),h(g*(.085-.03*i/5),.20+.06*i,-.15-.03*(i%2)-.01*i),.016,.002,'bone') for g in(-1,1) for i in range(6)];s.grp();s.chain([h(0,.10,-.16),h(0,.38,-.20),h(.05,.62,-.26),h(.12,.74,-.20)],.030,.008,'gl',.01)
    for g in(-1,1):# роги-гілки
        p=[h(g*.13,-.08,.16),h(g*.36,-.22,.36),h(g*.58,-.20,.66),h(g*.56,-.02,.98),h(g*.44,.10,1.16)];s.grp();s.chain(p,.060,.014,'root2',.02);
        for k,x,y,z in((1,.18,.18,.16),(2,.22,-.05,.20),(3,.16,.14,.16),(2,-.16,.12,.24)):e=p[k]+A(g*x,y,z);s.c(p[k],e,.034,.008,'root2',.01);[petal(s,e,A(g*cos(q),sin(q)*.6,.5),A(0,.4,1),.15,.05,'leaf2' if q>2 else 'leaf') for q in(0,1.6,3.1)]
    s.grp();[s.chain([h(sin(a)*.10,.02+cos(a)*.03,-.20),h(sin(a)*.14,.06,-.40),h(sin(a)*.12,.04,-.60-.2*noise(i))],.020,.005,'moss',.01) for i,a in enumerate(np.linspace(-1.4,1.4,8))];return s
def bloom(an,u):# Квітун: людина, що розквітла. Усміхається.
    O=dict(H=.98,sp=.19,b=.8,le=.16,hr=A(.40,.26,.86),hl=A(-.36,.34,1.02),nh=.12);s=S();gm(s);d=pose(an,u,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;legs(s,j,'hide',dict(b=.8,joint='pal',boot='root'));s.grp();s.c(pel(0,0,0),cu(0,0,.02),.12,.15,'robe2',.05);s.c(cu(-.1,0,.1),cu(.1,0,.1),.10,.10,'robe2',.04);arms(s,j,'pal',dict(b=.8,joint='pal',glove='pal'));s.grp();s.c(cu(0,0,.16),hd(0,0,0),.05,.05,'pal',.03);s.c(hd(0,-.01,.05),hd(0,.02,.0),.10,.085,'pal',.04);s.cut(hd(-.045,.095,-.035),hd(.045,.095,-.035),.012,.012,'dark',.004)
    flower(s,hd(0,.03,.10),hd.d(0,.75,.8),.30,9,'pink','gl2',.085,-.1,.24);flower(s,hd(0,.04,.12),hd.d(0,.75,.8),.18,7,'red','gl',.05,.3,.3)
    s.grp();[s.chain([cu(sin(i)*.12,.13,.10-.07*i),cu(sin(i)*.2,.19,.02-.07*i),cu(sin(i*2)*.16,.17,-.12-.07*i)],.020,.008,'vine',.01) for i in range(4)];flower(s,cu(.10,.16,.04),cu.d(.2,1,.2),.10,6,'pink','gl2');flower(s,cu(-.09,.15,-.12),cu.d(-.2,1,.1),.075,6,'pet','gl');flower(s,j.arm[1][1],A(1,.1,.5),.085,6,'pink','gl2')
    for g in(1,-1):S0,E,H=j.arm[g];s.grp();s.chain([S0,lerp(S0,E,.5)+A(.05*g,.05,0),E+A(0,.06,0),lerp(E,H,.5)-A(0,.05,0),H],.018,.012,'vine',.01);[petal(s,lerp(E,H,.3+.3*i),A(g,.3,.6),A(0,1,0),.12,.04,'leaf') for i in range(3)]
    return s
def spitter(an,u):# Плюйка
    s=S();gm(s);s.grp();s.c(A(0,-.18,.30),A(0,.12,.36),.28,.27,'skin3',.08);s.c(A(-.08,.30,.40),A(.08,.30,.40),.18,.18,'skin3',.08)
    for i in range(8):a=(i-3.5)*.3;s.cut(A(sin(a)*.26,.24+cos(a)*.25,.37),A(sin(a+.3)*.26,.24+cos(a+.3)*.25,.37),.016,.016,'dark',.01)
    s.grp();s.e(A(0,.32,.23),.19,'gl',.04)
    for g in(-1,1):s.grp();s.e(A(g*.16,.30,.56),.085,'skin3',.03);s.grp();s.e(A(g*.185,.335,.58),.066,'eye',.01);s.grp();s.c(A(g*.20,.398,.56),A(g*.20,.398,.60),.012,.012,'dark',.005);s.grp();s.c(A(g*.22,.14,.26),A(g*.36,.24,.13),.08,.05,'skin3',.03);s.c(A(g*.36,.24,.13),A(g*.34,.38,.03),.05,.03,'skin3',.02);[s.c(A(g*.34,.38,.03),A(g*(.34+.07*q),.48,.02),.022,.014,'skin3',.01) for q in(-1,0,1)];s.grp();s.c(A(g*.22,-.24,.26),A(g*.42,-.02,.28),.14,.10,'skin3',.04);s.c(A(g*.42,-.02,.26),A(g*.38,-.28,.06),.08,.045,'skin3',.03);s.c(A(g*.38,-.28,.05),A(g*.46,.0,.03),.045,.03,'skin3',.02)
    s.grp();[s.e(A(sin(i*2.4)*.18,-.20+.18*cos(i*2.4)+.02*i,.54+.02*sin(i)),.035+.03*noise(i),'gl' if i%3==0 else 'moss',.02) for i in range(12)];return s
def trap(an,u):# Душилиця: живий капкан
    s=S();gm(s);s.grp();P=spl([A(0,-.10,0),A(.10,-.20,.35),A(-.02,-.24,.75),A(0,-.06,1.08),A(0,.12,1.18)],5);[s.c(P[i],P[i+1],.13-.05*i/len(P),.13-.05*(i+1)/len(P),'vine',.02) for i in range(len(P)-1)]
    for g,m in((1,'leaf2'),(-1,'leaf')):# щелепи
        f=F(A(0,.12,1.20),rot(.55 if g>0 else -.42));s.grp()
        for x in np.linspace(-1,1,9):petal(s,f(x*.05,0,0),f.d(x*.55,1,0),f.d(0,0,g),.60-.14*abs(x),.11,m,curl=.18)
        s.grp()
        for x in np.linspace(-1,1,7):petal(s,f(x*.05,.03,-.035*g),f.d(x*.52,1,0),f.d(0,0,g),.48-.12*abs(x),.09,'red',curl=.18)
        s.grp()
        for x in np.linspace(-1,1,11):L=.60-.14*abs(x);b=f(x*.05,0,0)+nr(f.d(x*.55,1,0))*L*.96+f.d(0,0,g*.18*L);s.c(b,b+f.d(x*.06,.05,-g*.20),.018,.002,'bone')
    s.grp();s.chain([A(0,.18,1.18),A(.02,.44,1.16),A(-.05,.70,1.06),A(.04,.86,1.12)],.035,.012,'pink',.01)
    for i in range(7):a=i*.9+.3;p=A(cos(a)*.10,sin(a)*.10-.08,.03);petal(s,p,A(cos(a),sin(a),.55),A(0,0,1),.55,.13,'leaf' if i%2 else 'leaf2',curl=-.35)
    for i in range(5):a=i*1.26+.6;s.grp();p=A(0,-.1,.1);s.chain([p,A(cos(a)*.35,sin(a)*.35,.32),A(cos(a)*.62,sin(a)*.62,.12+.2*noise(i)),A(cos(a+.4)*.85,sin(a+.4)*.85,.08+.4*noise(i))],.045,.010,'vine',.01)
    return s
def hornet(an,u):# Шершень
    s=S();gm(s);z=1.05;fw=.5*sin(u*TAU*2+.6);s.grp();s.c(A(0,.0,z),A(0,.16,z+.05),.15,.13,'chit2',.03);s.grp();s.c(A(0,.32,z+.03),A(0,.36,z-.02),.105,.09,'chit',.03);s.grp();[s.e(A(g*.075,.385,z+.045),.050,'red',.01) for g in(-1,1)];s.grp();[s.chain([A(g*.03,.43,z+.10),A(g*.10,.56,z+.20),A(g*.16,.70,z+.18)],.012,.006,'chit2',.005) for g in(-1,1)];[s.chain([A(g*.05,.42,z-.08),A(g*.07,.50,z-.12),A(g*.01,.53,z-.15)],.018,.006,'chit2',.005) for g in(-1,1)]
    P=[A(0,-.10,z-.01),A(0,-.22,z-.03),A(0,-.36,z-.09),A(0,-.50,z-.19),A(0,-.62,z-.32),A(0,-.69,z-.45)];r=[.06,.14,.17,.15,.10,.04]
    for i in range(5):s.grp();s.c(P[i],P[i+1],r[i],r[i+1],'chit' if i%2 else 'chit2',.01)
    s.grp();s.c(P[-1],P[-1]+A(0,.03,-.22),.026,.002,'gl');s.grp();s.e(A(0,-.40,z-.16),.15,'gl',.01)
    for g in(-1,1):
        for k,(L,y,q) in enumerate(((.78,.10,0),(.55,-.02,-.35))):petal(s,A(g*.08,y,z+.13),A(g,-.35+q,.45+fw*.4),A(0,.3,1),L,.13,'wing',q=.06)
        for i in range(3):s.grp();b=A(g*.09,.16-.10*i,z-.10);s.chain([b,b+A(g*.20,.05-.06*i,-.04),b+A(g*.24,.06-.10*i,-.24),b+A(g*.20,.10-.12*i,-.34)],.020,.006,'chit2',.006)
    return s
def boar(an,u):# Мохоріг
    s=S();gm(s);s.mat('fur','#5a4a34','#2e2519',.95,0,0,8,.034,26);s.mat('ice','#3a3226','#1c1812',.5,0,0,2,.006,18);n=beast(s,None,dict(k=1.20,h=.62,m='fur',L=.95,an=an,u=u));h=F(n+A(0,.14,-.06),rot(-.30));s.grp();s.c(n,h(0,.02,0),.24,.19,'fur',.07);s.c(h(0,.05,0),h(0,.34,-.06),.17,.105,'fur',.05);s.c(h(0,.36,-.06),h(0,.40,-.065),.095,.09,'belly',.02);[s.c(h(g*.12,-.02,.12),h(g*.24,-.10,.22),.05,.01,'fur',.02) for g in(-1,1)];s.grp();[s.e(h(g*.115,.14,.07),.026,'gl2') for g in(-1,1)];s.grp();[s.e(h(g*.035,.452,-.06),.020,'dark') for g in(-1,1)]
    for g in(-1,1):s.grp();s.chain([h(g*.09,.28,-.11),h(g*.24,.36,-.12),h(g*.30,.46,.0),h(g*.26,.50,.16)],.045,.006,'bone',.01);s.grp();s.chain([h(g*.10,.02,.15),h(g*.28,-.08,.34),h(g*.34,.02,.56)],.055,.010,'root2',.01);s.chain([h(g*.28,-.08,.34),h(g*.44,.02,.40)],.030,.006,'root2',.01);[petal(s,h(g*.34,.02,.55),A(g*cos(q),sin(q),.5),A(0,.4,1),.13,.045,'leaf2') for q in(0,1.7,3.2)]
    s.grp()
    for i in range(44):t=noise(i,3);a=(noise(i,4)-.5)*2.0;s.e(A(sin(a)*.30,.52-1.15*t,.76+cos(a)*.16+s.hz),.07+.05*noise(i,5),'moss',.05)
    for i in range(6):p=A(.24*sin(i*2.2),.36-.17*i,.98+s.hz);s.grp();s.c(p-A(0,0,.05),p+A(0,0,.09+.05*(i%3)),.022,.018,'stem');s.grp();q=p+A(0,0,.10+.05*(i%3));s.c(q,q+A(0,0,.03),.075,.030,'cap' if i%2 else 'gl',.02)
    return s
def shroom(an,u):# Спорник
    O=dict(H=1.02,sp=.34,b=1.6,le=.12,hr=A(.60,.24,.50),hl=A(-.60,.32,.62),a1=.36,a2=.36,nh=.02);s=S();gm(s);d=pose(an,u,O);d['fr'][0]=.13;d['fl'][0]=-.13;j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;s.grp();s.c(pel(0,0,-.05),cu(0,0,.05),.27,.24,'stem',.08);s.c(cu(0,0,.05),hd(0,.02,.05),.24,.20,'stem',.08);[s.cut(hd(g*.085,.23,-.10),hd(g*.10,.30,-.11),.055,.04,'dark',.01) for g in(-1,1)];s.cut(hd(-.10,.25,-.26),hd(.10,.25,-.26),.035,.035,'dark',.01);s.grp();[s.e(hd(g*.088,.235,-.10),.036,'gl') for g in(-1,1)]
    for g in(1,-1):h,k,a,to=j.leg[g];s.grp();s.c(h,k,.14,.12,'stem',.04);s.c(k,a,.12,.15,'stem',.04);s.c(a,to,.15,.12,'moss',.04);S0,E,H=j.arm[g];s.grp();s.c(S0,E,.11,.09,'stem',.03);s.c(E,H,.09,.13,'stem',.03);s.e(H+nr(H-E)*.06,.17,'stem',.04);s.grp();[s.e(lerp(E,H,.3+.25*i)+A(g*.09,.04,.02),.05,'gl' if i%2 else 'cap',.01) for i in range(3)]
    c=hd(0,-.05,.17);s.grp();[s.c(hd(sin(a)*.42,cos(a)*.42,.10),hd(sin(a)*.46,cos(a)*.46,-.16-.22*noise(i,4)),.05,.006,'cap',.02) for i,a in enumerate(np.linspace(0,TAU,22))]
    for i in range(24):a=i/24*TAU;s.chain([c+A(0,0,.40),c+A(cos(a)*.30,sin(a)*.30,.34),c+A(cos(a)*.52,sin(a)*.52,.14),c+A(cos(a)*.58,sin(a)*.58,.0)],.13,.07,'cap',.05)
    s.grp()
    for i in range(30):a=i/30*TAU;s.c(c+A(cos(a)*.16,sin(a)*.16,.03),c+A(cos(a)*.54,sin(a)*.54,.0),.022,.022,'gl' if i%3==0 else 'stem',.01)
    s.grp()
    for i in range(18):a=i*2.4;q=(i/18)**.5*.46;s.e(c+A(cos(a)*q,sin(a)*q,.50-.72*q*q),.045+.03*noise(i),'belly',.02)
    for x,y,z in((.30,-.10,.16),(-.28,-.12,.10),(.12,-.24,.02)):p=cu(x,y,z);s.grp();s.c(p,p+A(x*.3,y*.3,.16),.04,.035,'stem');s.grp();q=p+A(x*.3,y*.3,.17);s.c(q,q+A(0,0,.05),.13,.05,'cap',.03)
    return s
# --- природа й будівлі для сцен ---
def ptree(sd=1,h=5.2):
    s=S();gm(s);s.grp();P=spl([A(0,0,-.1),A(.10,.05,1.4),A(-.12,0,2.9),A(.10,0,4.2),A(.05,0,h)],5);n=len(P)
    for i in range(n-1):s.c(P[i],P[i+1],.62-.30*i/n+.35*max(0,1-i/3),.62-.30*(i+1)/n+.35*max(0,1-(i+1)/3),'root',.08)
    for i in range(9):a=i*.72+sd;s.chain([A(cos(a)*.35,sin(a)*.35,.9),A(cos(a)*.85,sin(a)*.8,.35),A(cos(a)*(1.5+.4*noise(i,sd)),sin(a)*1.4,.04)],.22,.05,'root',.10)
    for i in range(40):a=noise(i,sd)*TAU;z=noise(i,sd+1)*3.6;s.e(P[int(z/h*n)]+A(cos(a)*.55,sin(a)*.55,0),.12,'moss',.06)
    for i in range(7):a=i*.9+sd*2;z=2.8+.32*i;b=P[min(n-1,int(z/h*n))];e=b+A(cos(a)*1.3,sin(a)*1.1,.7);s.grp();s.chain([b,lerp(b,e,.5)+A(0,0,.05),e],.16,.05,'root',.04);s.grp();[s.e(e+A(cos(k*2.4)*.55*noise(k,i),sin(k*2.4)*.55*noise(k,i),.35*noise(k,i+3)),.26,'leaf' if k%2 else 'moss',.10) for k in range(10)];s.chain([e,e+A(.05,0,-.7),e+A(-.05,.0,-1.3-noise(i,sd))],.03,.012,'vine',.01)
    s.grp();[s.e(P[-1]+A(cos(k*2.4)*1.0*noise(k,9),sin(k*2.4)*noise(k,9),.5*noise(k,8)),.40,'leaf' if k%2 else 'moss',.12) for k in range(16)]
    for i in range(5):a=i*1.3;p=A(cos(a)*.72,sin(a)*.70,.55+.22*i);s.grp();s.c(p,p+A(cos(a)*.10,sin(a)*.10,.03),.20,.16,'cap' if i%2 else 'gl',.02,.35,(0,0,1))
    return s
def phut(tw=0,sd=0):
    s=S();gm(s);(belfry(s,A(0,0,0),1.3,.10) if tw else hut(s,A(0,0,0),1.7,.5+sd*.5));s.grp()
    for i in range(16):a=noise(i,sd)*TAU;p=A(cos(a)*.75,sin(a)*.6,.5+.6*noise(i,3));s.chain([p,p+A(.05,.05,-.25),p+A(-.04,.08,-.6)],.035,.012,'vine',.01);petal(s,p,A(cos(a),sin(a),.6),A(0,0,1),.24,.08,'leaf2')
    return s
def parch(sd=0):# велетенський корінь-арка з хатою на ньому
    s=S();gm(s);P=spl([A(-.1,-2.6,-.2),A(0,-2.0,1.2),A(.1,-.7,2.3),A(0,.7,2.4),A(0,1.9,1.4),A(.1,2.6,-.2)],6);n=len(P)
    for k in range(3):s.grp();[s.c(P[i]+A(cos(k*2.1+i*.35)*.20,0,sin(k*2.1+i*.35)*.20),P[i+1]+A(cos(k*2.1+(i+1)*.35)*.20,0,sin(k*2.1+(i+1)*.35)*.20),.24,.24,'root' if k else 'root2',.03) for i in range(n-1)]
    s.grp();[s.e(P[i]+A(.2*sin(i),0,.33),.16,'moss',.08) for i in range(3,n-3)];hut(s,A(.05,.05,2.62),1.0,.2+sd)
    for i in range(12):p=P[3+i*2 if 3+i*2<n else -4]-A(0,0,.2);s.grp();s.chain([p,p-A(.05,.03,.5),p-A(0,.05,.9+.6*noise(i,sd))],.035,.010,'vine',.01);petal(s,p-A(0,.05,.8),A(.2,.2,-1),A(1,0,.2),.28,.08,'leaf2')
    return s
def pglass():# рама старої теплиці
    s=S();gm(s);s.mat('iron','#4a5a50','#28322c',.5,1,0,3,.010,14);R_=1.7
    for k in range(4):
        x=-1.5+k*1.0;s.grp();P=[A(x,cos(a)*R_,1.2+sin(a)*R_) for a in np.linspace(0,pi,15)];s.chain([A(x,R_,0)]+P+[A(x,-R_,0)],.055,.055,'iron',.01)
    s.grp()
    for a in np.linspace(0,pi,7):s.c(A(-1.5,cos(a)*R_,1.2+sin(a)*R_),A(1.5,cos(a)*R_,1.2+sin(a)*R_),.035,.035,'iron',.01)
    for g in(-1,1):s.c(A(-1.5,g*R_,.55),A(1.5,g*R_,.55),.035,.035,'iron',.01)
    for i in range(16):a=noise(i,2)*pi;k=int(noise(i,5)*3);p=A(-1.5+k,cos(a)*R_,1.2+sin(a)*R_);s.grp();s.chain([p,p+A(.12,.08,-.35),p+A(.05,.15,-.9*noise(i,7)-.3)],.035,.010,'vine',.01);[petal(s,p+A(.06*q,.08,-.15*q),A(cos(q*2+i),sin(q*2+i),.3),A(0,0,1),.26,.09,'leaf' if q%2 else 'leaf2') for q in range(3)]
    for i in range(6):a=.5+i*.42;flower(s,A(-1.5+(i%4),cos(a)*R_,1.25+sin(a)*R_),A(.8,cos(a),sin(a)),.26,6,'pink' if i%2 else 'pet','gl')
    return s
def pfl(sd=0):# велетенська квітка
    s=S();gm(s);s.grp();P=spl([A(0,0,0),A(.12,0,.6),A(-.06,0,1.3),A(.05,.05,1.9)],5);[s.c(P[i],P[i+1],.09,.08,'vine',.02) for i in range(len(P)-1)];flower(s,P[-1],A(.7,.35,.75) if sd else A(.6,-.4,.8),.75,7,('pink','pet','petv')[sd%3],'gl',.26,-.2,.24)
    for i in range(6):a=i*1.05+sd;petal(s,A(0,0,.05),A(cos(a),sin(a),.8),A(0,0,1),.95,.18,'leaf' if i%2 else 'leaf2',curl=-.4)
    return s
def pmush(sd=0):
    s=S();gm(s)
    for i,(x,y,h,w) in enumerate(((0,0,1.5,.62),(.55,.35,.9,.42),(-.5,.45,.62,.36),(.2,-.7,.75,.38),(.5,.85,.42,.26))):
        s.grp();s.c(A(x,y,0),A(x*1.1,y,h),.10*w/.4,.07*w/.4,'stem',.02);c=A(x*1.1,y,h);s.grp();[s.chain([c+A(0,0,w*.55),c+A(cos(a)*w*.62,sin(a)*w*.62,w*.38),c+A(cos(a)*w,sin(a)*w,0)],.10*w/.4,.05*w/.4,'gl' if (i+sd)%3==1 else 'cap',.05) for a in np.linspace(0,TAU,15)[:-1]]
    return s
def turtle(an='idle',u=0):# Стара Луска: пагорб, що виявився живим
    s=S();gm(s);s.mat('shell','#5c5a34','#33321c',.8,0,0,7,.030,7);s.mat('tsk','#7e8258','#4a4e30',.65,0,0,7,.010,13);s.grp();s.c(A(0,-.35,.72),A(0,.35,.72),1.02,1.02,'shell',.05,.62,(0,0,1));s.grp()
    for i in range(22):a=i/22*TAU;s.c(A(cos(a)*1.02,sin(a)*1.34,.52),A(cos(a)*1.20,sin(a)*1.54,.40),.17,.10,'shell',.04)
    for i in range(70):a=noise(i,1)*TAU;q=noise(i,2)**.5;s.e(A(cos(a)*q*.86,sin(a)*q*1.18,.74+.60*(1-q*q)**.5),.15,'moss' if i%3 else 'leaf',.07)
    s.grp();s.c(A(0,1.0,.60),A(0,1.55,.98),.30,.22,'tsk',.08);s.c(A(0,1.55,.98),A(0,1.95,1.12),.22,.24,'tsk',.08);s.c(A(0,1.95,1.12),A(0,2.12,1.08),.25,.21,'tsk',.08);s.c(A(0,2.16,1.05),A(0,2.36,.98),.17,.045,'bone',.05,.8,(1,0,0));s.c(A(0,2.12,1.0),A(0,2.24,.92),.17,.08,'tsk',.05);s.cut(A(-.23,2.02,.99),A(0,2.40,.93),.018,.018,'dark',.01);s.cut(A(.23,2.02,.99),A(0,2.40,.93),.018,.018,'dark',.01);[s.t(A(0,1.12+.10*k,.68+.069*k),A(0,.82,.56),.285-.012*k,.022,'tsk',.02) for k in range(5)]
    for g in(-1,1):
        s.grp();s.e(A(g*.205,2.08,1.17),.062,'eye',.01);s.grp();s.c(A(g*.228,2.128,1.15),A(g*.228,2.128,1.19),.012,.012,'dark',.01);s.grp();s.c(A(g*.17,2.10,1.235),A(g*.235,2.02,1.215),.038,.040,'tsk',.03);s.grp();[s.chain([A(g*.10*k,2.10,.86),A(g*.11*k,2.12,.70-.06*k)],.022,.004,'moss',.01) for k in(.3,1,1.6)]
        for y in(.95,-1.0):s.grp();s.c(A(g*.85,y,.48),A(g*1.36,y*1.18,.34),.30,.25,'tsk',.08);s.c(A(g*1.36,y*1.18,.34),A(g*1.42,y*1.24,.10),.25,.27,'tsk',.06);s.grp();[s.c(A(g*(1.42+.10*q),y*1.24+.20,.10),A(g*(1.42+.13*q),y*1.24+.36,.04),.05,.02,'bone',.01) for q in(-1,0,1)]
    hut(s,A(-.38,-.30,1.24),.72,.5);hut(s,A(.40,-.52,1.20),.66,-.4);hut(s,A(.38,.42,1.18),.56,.9);belfry(s,A(-.10,-.80,1.16),.48,0);s.grp();[s.c(A(-.22+.09*cos(q),.36+.09*sin(q),1.30),A(-.22,.36,1.44),.03,.02,'root') for q in(0,1.3,2.6,3.9,5.2)];s.grp();s.c(A(-.22,.36,1.40),A(-.22,.36,1.62),.10,.01,'win',.02)
    for x,y,h in((.78,-.02,.9),(-.86,.30,.8),(-.62,-.86,1.0)):s.grp();b=A(x,y,1.0);s.chain([b,b+A(.05,0,h*.5),b+A(0,.03,h)],.06,.03,'root',.02);s.grp();[s.e(b+A(.30*cos(k*2.4)*noise(k,3),.30*sin(k*2.4)*noise(k,4),h+.25*noise(k,5)),.17,'leaf' if k%2 else 'moss',.08) for k in range(9)]
    return s
def bloomc(an='idle',u=0):# крупно: усмішка й квіти замість очей
    O=dict(H=1.0,sp=.20,b=.8,le=.10,hr=A(.34,.44,1.10),hl=A(-.40,.26,.86),nh=.12);s=S();gm(s);d=pose('idle',.1,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;hd=hd.sub((0,0,.02),.52,.10);s.grp();s.c(pel(0,0,0),cu(0,0,.02),.13,.165,'robe2',.05);s.c(cu(-.13,0,.1),cu(.13,0,.1),.11,.11,'robe2',.04);arms(s,j,'pal',dict(b=.8,joint='pal',glove='pal'));s.grp();s.c(cu(0,0,.16),hd(0,0,0),.05,.05,'pal',.03);s.c(hd(0,-.015,.05),hd(0,.012,.035),.098,.090,'pal',.03);s.c(hd(0,.035,-.01),hd(0,.056,-.062),.070,.036,'pal',.04);s.c(hd(0,.096,.02),hd(0,.114,-.005),.011,.015,'pal',.012)
    P=[hd(x,.104-abs(x)*.55,-.052+abs(x)*.42) for x in(-.058,-.03,0,.03,.058)]
    for a,b in zip(P[:-1],P[1:]):s.cut(a,b,.0085,.0085,'dark',.004)
    s.grp();[s.c(hd(x,.100-abs(x)*.5,-.044+abs(x)*.42),hd(x,.100-abs(x)*.5,-.056+abs(x)*.42),.006,.005,'bone') for x in(-.036,-.024,-.012,0,.012,.024,.036)]
    for g in(-1,1):flower(s,hd(g*.038,.092,.030),hd.d(g*.35,1,.12),.062,6,'pink','gl2',.030,.25,.26)
    for i in range(11):a=(i-5)*.40;flower(s,hd(sin(a)*.115,-.065,.045+cos(a)*.110),hd.d(sin(a)*.9,.25,cos(a)),.072+.022*(i%2),6,('pink','pet','red')[i%3],'gl',.04,-.15)
    s.grp();[s.chain([cu(sin(i)*.14,.15,.10-.07*i),cu(sin(i)*.22,.20,.02-.07*i),cu(sin(i*2)*.18,.18,-.12-.07*i)],.018,.008,'vine',.01) for i in range(5)];flower(s,cu(.09,.17,.02),cu.d(.2,1,.2),.11,6,'pink','gl2');flower(s,cu(-.12,.16,-.08),cu.d(-.2,1,.1),.09,6,'pet','gl');[petal(s,cu(g*.18,.10,.14),A(g,.5,.7),A(0,0,1),.17,.05,'leaf2') for g in(-1,1)];return s
def hand3(an='idle',u=0):# рука героя: квітка пробує прорости й сохне
    s=S();gm(s);s.mat('sk','#c89a78','#9a6c50',.6,0,0,5,.004,24);s.mat('br','#7a4a26','#44260f',.7,0,0,5,.008,20);s.mat('dry','#8a7a5a','#4e4230',.95,0,0,8,.012,20);s.grp();s.c(A(0,-1.5,.72),A(0,-.55,.80),.27,.20,'br',.03);[s.t(A(0,y,.78+.03*y),A(0,1,.05),.245-.02*k,.026,'gold',.01) for k,y in enumerate((-1.2,-.9,-.6))];s.grp();s.c(A(0,-.55,.80),A(0,-.30,.82),.15,.15,'sk',.04);s.c(A(-.10,-.12,.82),A(.10,-.12,.82),.16,.16,'sk',.05);s.c(A(-.13,.10,.82),A(.13,.10,.82),.115,.115,'sk',.05)
    for i in range(4):x=-.17+.115*i;L=(.80,.92,.88,.70)[i];s.grp();P=[A(x,.12,.84),A(x*1.2,.12+.42*L,.93),A(x*1.28,.12+.72*L,.86),A(x*1.3,.12+.92*L,.74)];s.chain(P,.066,.050,'sk',.02);s.grp();s.c(P[3]+A(0,-.02,.03),P[3]+A(0,.02,.02),.034,.03,'bone',.01,.5,(0,.3,1))
    s.grp();s.chain([A(.16,-.18,.80),A(.36,.06,.80),A(.42,.30,.78)],.080,.055,'sk',.04);x=-.17+.115*2;s.grp();s.t(A(x*1.08,.26,.875),A(.05,1,.2),.072,.024,'silv',.006);s.grp();s.c(A(x*1.08,.26,.95),A(x*1.08,.26,.99),.045,.020,'gl2' if 0 else 'win',.01)
    for i,(a,b) in enumerate((((-.16,-1.0,.98),(-.30,-.6,1.02)),((.10,-.7,1.0),(.16,-.3,1.0)),((-.10,-.35,.98),(-.05,-.02,1.0)))):s.grp();a=A(*a);b=A(*b);s.chain([a,lerp(a,b,.5)+A(.05,0,.10),b],.028,.012,'dry',.01);flower(s,b+A(0,0,.10),A(.4*(i-1),-.3,1),.17,6,'dry','dry',.075,-1.1,.25)
    flower(s,A(-.02,-.10,1.10),A(.15,.35,1),.22,7,'pink','gl',.09,-.55,.25);s.grp();s.c(A(-.02,-.12,.95),A(-.02,-.10,1.10),.02,.02,'vine');return s
def face3():# велика голова квітуна
    s=S();gm(s);s.mat('fs','#c8c0a0','#93906c',.5,0,0,5,.010,7);s.mat('lip','#a85a68','#74384a',.45,0,0,5,.008,9);s.mat('mouth','#1a0c10',None,.9);K=4.6;f=F(A(0,.12,1.42),rot(.80,0,.05));h=lambda x,y,z:f(x*K,y*K,z*K);d=f.d;s.grp()
    s.c(h(0,-.02,.05),h(0,.012,.035),.098*K,.088*K,'fs',.12);s.c(h(0,.035,-.012),h(0,.056,-.068),.068*K,.034*K,'fs',.18);[s.e(h(g*.048,.058,-.012),.036*K,'fs',.12) for g in(-1,1)];s.c(h(-.05,.082,.052),h(.05,.082,.052),.020*K,.020*K,'fs',.10);s.c(h(0,.095,.034),h(0,.118,-.004),.010*K,.016*K,'fs',.06);[s.e(h(g*.014,.104,-.006),.011*K,'fs',.04) for g in(-1,1)];[s.cut(h(g*.040,.105,.026),h(g*.040,.125,.026),.021*K,.021*K,'mouth',.03) for g in(-1,1)]
    X=np.linspace(-.050,.050,11);P=[h(x,.104-abs(x)*.70-(x*x)*2.0,-.056+(abs(x)*20)**1.8*.030) for x in X];[s.cut(a,b,.0105*K*(1-abs(i-4.5)/9),.0105*K*(1-abs(i-3.5)/9),'mouth',.02) for i,(a,b) in enumerate(zip(P[:-1],P[1:]))]
    s.grp();[s.c(h(x,.0985-abs(x)*.70-x*x*2,-.0478+(abs(x)*20)**1.8*.029),h(x,.0985-abs(x)*.70-x*x*2,-.0570+(abs(x)*20)**1.8*.029),.0042*K,.0036*K,'bone',.005) for x in np.linspace(-.036,.036,9)]
    s.grp();s.c(h(0,-.03,-.03),A(0,-.05,.55),.052*K,.062*K,'fs',.10);s.c(A(-.75,-.05,.30),A(.75,-.05,.30),.34,.34,'robe2',.15);s.c(A(0,-.05,.45),A(0,0,-.3),.42,.62,'robe2',.15)
    for g in(-1,1):flower(s,h(g*.040,.098,.026),d(g*.30,1,.05),.30,6,'pink','gl2',.13,.12,.26);s.grp();s.chain([h(g*.040,.10,.010),h(g*.050,.090,-.012),h(g*.062,.070,-.035),h(g*.055,.050,-.070)],.045,.018,'vine',.02);petal(s,h(g*.060,.074,-.030),d(g*1,.3,-.4),d(0,1,.2),.20,.07,'leaf2')
    for i in range(13):a=(i-6)*.36;flower(s,h(sin(a)*.112,-.050,.042+cos(a)*.108),d(sin(a)*.9,.35,cos(a)),.34+.10*(i%2),6,('pink','pet','red')[i%3],'gl',.15,-.15)
    for i in range(7):x=-.9+.3*i;s.grp();b=A(x,.22,.52-.12*abs(x));s.chain([b,b+A(.10,.12,.10),b+A(.05,.18,-.25)],.05,.02,'vine',.02);[petal(s,b+A(.05*q,.12,0),A(q,.5,.5),A(0,.4,1),.32,.10,'leaf' if q>0 else 'leaf2') for q in(-1,1)]
    flower(s,A(-.55,.30,.42),A(-.2,1,.6),.34,6,'pet','gl');flower(s,A(.62,.28,.36),A(.3,1,.6),.28,6,'pink','gl2');return s
def girl3():# дівчина з однією квіткою
    s=S();gm(s);s.mat('fs','#e0b08c','#c08a68',.5,0,0,5,.003,14);s.mat('lip','#c05a58','#98403e',.4,0,0,5,.004,12);s.mat('mouth','#2a1210',None,.9);s.mat('wh','#f4f0e6',None,.25);s.mat('iris','#4a7a4a','#2e5230',.2);s.mat('hr','#8a5a30','#54341a',.6,0,0,8,.022,12);s.mat('sh','#e8e0cc','#b8ac90',.85,0,0,4,.012,10);s.mat('emb','#c83a3a','#8a2424',.8,0,0,4,.01,12);s.mat('und','#a0c878','#80a858',.4,0,.12);K=4.6;f=F(A(0,.12,1.42),rot(.62,.06,.10));h=lambda x,y,z:f(x*K,y*K,z*K);d=f.d;s.grp()
    s.c(h(0,-.02,.05),h(0,.012,.035),.098*K,.088*K,'fs',.12);s.c(h(0,.035,-.012),h(0,.052,-.066),.070*K,.030*K,'fs',.20);[s.e(h(g*.046,.062,-.014),.034*K,'fs',.12) for g in(-1,1)];s.c(h(0,.095,.030),h(0,.110,.002),.008*K,.012*K,'fs',.06);[s.e(h(g*.010,.101,.000),.008*K,'fs',.03) for g in(-1,1)]
    for g in(-1,1):s.cut(h(g*.026,.108,.026),h(g*.052,.102,.027),.0135*K,.0125*K,'fs',.03)
    for g in(-1,1):s.e(h(g*.098,-.005,.01),.024*K,'fs',.03)
    for g in(-1,1):
        s.grp();s.e(h(g*.039,.076,.026),.024*K,'wh',.0);s.grp();s.e(h(g*.039,.0905,.026),.0115*K,'iris');s.grp();s.e(h(g*.039,.0965,.026),.0065*K,'mouth');s.e(h(g*.039-.004,.1010,.031),.0025*K,'wh')
        s.grp();P=[h(g*(.039+x),.0985-abs(x)*.30,.0385-(x*22)**2*.012) for x in(-.022,-.011,0,.011,.022)];s.chain(P,.0042*K,.0042*K,'mouth',.01);s.grp();P=[h(g*(.040+x),.098-abs(x)*.35-max(0,x)*.2,.062-(x*18)**2*.010+.004+x*.02) for x in(-.024,-.010,.006,.022,.032)];s.chain(P,.0048*K,.0025*K,'hr',.02)
    s.grp();P=[h(x,.0955-abs(x)*.42-x*x*3,-.050+(abs(x)*30)**1.8*.0225) for x in np.linspace(-.038,.038,9)];s.chain([p+d(0,0,.010) for p in P],.0044*K,.0026*K,'lip',.02);s.chain([p-d(0,-.002,.012) for p in P[2:-2]],.0050*K,.0040*K,'lip',.02);s.grp();s.chain([p+d(0,.0045*K,0) for p in P],.0024*K,.0016*K,'mouth',.01)
    s.grp();s.c(h(0,-.03,-.03),A(0,-.05,.50),.044*K,.048*K,'fs',.10);s.grp();s.c(A(-.62,-.08,.26),A(.62,-.08,.26),.30,.30,'sh',.15);s.c(A(0,-.05,.40),A(0,0,-.3),.40,.62,'sh',.15);s.grp();s.t(A(0,.0,.50),A(0,.25,1),.26,.045,'emb',.02);[s.e(A(sin(a)*.30,.05+cos(a)*.42,.34-.03*abs(sin(a))),.030,'emb',.01) for a in np.linspace(-1.2,1.2,11)]
    s.grp()# волосся: проділ і дві коси
    s.e(h(0,-.040,.058),.112*K,'hr',.05)
    for i in range(27):
        a=(i-13)*.235;x=sin(a);b=h(x*.022,.030*cos(a)-.01,.150);q=h(x*.106,.050*cos(a)-.025,.082+.024*abs(cos(a)));w=h((1 if x>0 else -1)*.112,-.035-.01*(i%3),-.005-.012*(i%4));s.chain([b,lerp(b,q,.55)+d(x*.022*K,.006*K,.010*K),q,w],.105,.075,'hr',.05)
    for i in range(12):a=i/12*TAU;s.c(h(cos(a)*.05,-.075,.05+sin(a)*.05),h(cos(a)*.06,-.08,-.02),.20,.16,'hr',.06)
    for g in(-1,1):
        B=[h(g*.112,-.03,-.012),h(g*.120,-.005,-.075),A(g*.60,.34,.45),A(g*.58,.52,.02),A(g*.56,.56,-.35)];B=spl(B,4)
        for k in range(3):s.grp();s.chain([p+A(cos(k*2.1+j*1.1)*.065,sin(k*2.1+j*1.1)*.05,0) for j,p in enumerate(B)],.085,.065,'hr',.02)
    # одна квітка біля скроні й тоненька жилка під шкірою
    flower(s,h(-.090,.055,.078),d(-.75,.8,.45),.40,6,'pink','gl2',.17,.1,.24);[petal(s,h(-.088,.05,.07),d(-.4,.3,v),d(-.6,.8,.2),.36,.11,'leaf2' if v>0 else 'leaf') for v in(-1,.9)]
    s.grp();s.chain([h(-.088,.066,.056),h(-.084,.074,.030),h(-.076,.086,.002),h(-.066,.097,-.018),h(-.058,.097,-.042)],.024,.010,'gl',.02);s.chain([h(-.076,.086,.002),h(-.086,.072,-.014),h(-.084,.064,-.036)],.016,.006,'gl',.02);return s
def bark3():# кора зблизька: у щілинах світиться зелена жилка
    s=S();gm(s);s.grp()
    for i in range(15):a=(i-7)*.21;x=sin(a)*1.5;y=cos(a)*1.1-1.0;s.chain([A(x*1.12,y+.05*sin(i*2),-1.5),A(x+.04*sin(i),y+.07*sin(i*3),-.4),A(x*.97+.05*sin(i*2),y+.06*sin(i*5),.6),A(x+.03*sin(i*4),y,1.7),A(x*.98,y,2.9)],.23,.22,'root' if i%3 else 'root2',.05)
    s.grp();V=[A(-.55,.16,-1.4),A(-.42,.30,-.8),A(-.50,.32,-.2),A(-.20,.36,.35),A(-.02,.38,.85),A(-.16,.36,1.4),A(.10,.36,2.0),A(.04,.34,2.8)];s.chain(spl(V,4),.022,.014,'gl',.01)
    for a,b,c in((2,(.05,.36,.1),(.45,.32,.45)),(3,(-.55,.32,.7),(-.85,.22,1.15)),(4,(.35,.36,1.1),(.62,.28,1.6)),(5,(-.5,.32,1.8),(-.72,.25,2.4)),(1,(-.05,.34,-.6),(.30,.32,-.95))):s.chain(spl([V[a],A(*b),A(*c)],4),.014,.006,'gl',.01)
    for i in range(26):p=A(-1.3+2.6*noise(i,2),.16+.10*noise(i,3),-1.2+3.8*noise(i,4));p[1]=.34-.22*(p[0]/1.4)**2;s.e(p,.09+.05*noise(i,5),'moss',.05) if abs(p[0]+.2)>.45 else None
    flower(s,A(.02,.46,.86),A(-.2,1,.35),.30,6,'pink','gl2',.13,.1,.26);[petal(s,A(.0,.42,.84),A(x,.3,z),A(0,1,.2),.30,.09,'leaf2') for x,z in((-1,-.3),(1,-.4))];flower(s,A(.50,.40,.47),A(.4,1,.2),.14,5,'pink','gl2');return s
def sick(s):# та сама природа, але хвора
    s.mat('root','#3e3036','#1c141c',.9,0,0,1,.040,9);s.mat('root2','#4c3a3e','#261a22',.9,0,0,1,.034,11);s.mat('leaf','#8c9a26','#4a4a16',.6,0,0,8,.010,18);s.mat('leaf2','#b0b030','#5e5a1a',.55,0,0,8,.010,18);s.mat('moss','#7a3a66','#3a1a38',.95,0,0,6,.034,14)
def streeS(sd=1,h=5.2):
    s=ptree(sd,h)
    for k in range(4):# товсті жили по стовбуру
        a=.25+k*.62;P=[A(cos(a+.25*sin(j*1.3+k))*(.98-.07*j+.45*max(0,1-j/2)),sin(a+.25*sin(j*1.3+k))*(.92-.07*j+.45*max(0,1-j/2)),.05+j*.62) for j in range(7)];s.grp();s.chain(spl(P,3),.070,.028,'gl',.02)
    for i in range(9):a=noise(i,sd)*2.2-.1;z=.5+3.0*noise(i,sd+3);R_=.80-.06*z;flower(s,A(cos(a)*R_,sin(a)*R_,z),A(cos(a),sin(a),.3),.30+.16*noise(i,5),6,('pink','petv','red')[i%3],'gl',.13)
    for i in range(7):a=noise(i,sd+6)*2.2;z=.4+2.6*noise(i,sd+8);s.grp();s.e(A(cos(a)*.80,sin(a)*.76,z),.12+.10*noise(i,9),'gl',.05)
    return s
def bark2():
    s=bark3()
    for P in([(-1.05,.10,-1.4),(-.95,.22,-.6),(-1.10,.10,.3),(-.85,.25,1.2),(-1.0,.18,2.6)],[(.75,.24,-1.4),(.95,.16,-.4),(.70,.28,.5),(1.0,.14,1.5),(.80,.22,2.7)],[(-.62,.31,-1.4),(-.44,.33,-.8),(-.52,.34,-.2),(-.22,.37,.35),(-.02,.39,.85),(-.16,.37,1.4),(.10,.37,2.0),(.04,.35,2.8)]):s.grp();s.chain(spl([A(*p) for p in P],4),.085,.055,'gl',.02)
    for i in range(16):x=-1.15+2.3*noise(i,2);z=-1.1+3.4*noise(i,3);flower(s,A(x,.50-.26*(x/1.3)**2,z),A(x*.5,1,.2),.17+.17*noise(i,4),(5,6,7)[i%3],('pink','petv','red','pet')[i%4],'gl2',.08)
    for i in range(18):x=-1.2+2.4*noise(i,7);s.grp();s.e(A(x,.36-.24*(x/1.3)**2,-1.1+3.4*noise(i,8)),.07+.08*noise(i,9),'gl',.04)
    return s
def girlN():
    s=girl3();pi_=s.mi['pink'];g2=s.mi['gl2'];l1=s.mi['leaf'];l2=s.mi['leaf2'];gl=s.mi['gl'];s.p=[p for p in s.p if p[2] not in(pi_,g2,l1,l2,gl)];return s
def ov(s,name,c,c2=None,ro=None,em=None):# перефарбувати вже зібрану модель
    if name in s.mi:
        m=s.m[s.mi[name]];m[0:3]=hx(c);m[3:6]=hx(c2 or c)
        if ro is not None:m[6]=ro
        if em is not None:m[8]=em
def red(s):# гарячка: усе жовтогаряче й червоне
    for n,a,b in(('leaf','#c23a18','#6e160c'),('leaf2','#e8661c','#8e2a10'),('moss','#a82c1a','#561010'),('vine','#7a2418','#3a0e0c'),('root','#40282a','#1c1012'),('root2','#583634','#2a1819'),('gl','#ff5e0c','#e02404'),('gl2','#ffe296',None),('pink','#ff6a3a','#a82414'),('petv','#5a0e1c','#2c0610'),('red','#d82a1c','#76100e'),('pet','#f0d0a0','#c07a48'),('cap','#b02414','#560c0a'),('glass','#e8a070','#9a4a28'),('skin3','#7a4636','#3e1e1a'),('belly','#e0a868','#9a5a34'),('wing','#c06a3a','#7a3218'),('dress','#6e2420','#350e10'),('hair','#8a2416','#430e0c'),('robe2','#b89a7a','#6e4c3a'),('thatch','#8a6a3c','#4a3220')):ov(s,n,a,b)
    return s
def sred(f):return lambda *a:red(f(*a))
def druid(v=0):
    O=dict(H=1.05,sp=.20,b=.8,le=.02,hr=A(.40,.34,1.00),hl=A(-.34,.40,.86) if v!=1 else A(-.50,.30,1.42),ax=nr(A(.06,.10,1)),nh=.13);s=S();gm(s);s.mat('robe','#3c6a34','#1e3a1a',.9,0,0,4,.014,16);s.mat('dress','#4a7a3c','#284a22',.9,0,0,4,.014,16);s.mat('dress2','#7a5a38','#46301c',.9,0,0,4,.012,16);s.mat('sk','#d8a884','#a87654',.55,0,0,5,.004,22);s.mat('br','#8a7a66' if v==0 else '#6a3e20','#544434' if v==0 else '#3a2010',.8,0,0,8,.014,26)
    d=pose('idle',.1+.3*v,O);j=J(d,O);pel,ch,cu,nk,hd=j.pel,j.ch,j.cu,j.nk,j.hd;gown(s,d,pel,cu,'dress','dress2',.34,v+2,.2);s.grp();s.c(pel(0,0,.02),cu(0,0,.05),.13,.16,'dress',.05);s.c(cu(-.12,0,.11),cu(.12,0,.11),.10,.10,'dress',.04);arms(s,j,'dress',dict(b=.8,joint='sk',glove='sk'))
    def ct(q):return cu(q*.20,-.10,.16)
    def cb(q):return A(q*.38,-.42,.14)
    cloth(s,'robe',ct,cb,15,5,.05,.04,.035,.05,1,.25,.05,3+v);s.grp();[s.e(cu(g*.20,.0,.17),.10,'moss',.04) for g in(-1,1)];[petal(s,cu(g*(.16+.05*i),-.02,.20),A(g*(.4+.3*i),-.2,.8-.2*i),A(0,1,0),.17,.05,'leaf' if i%2 else 'leaf2') for g in(-1,1) for i in range(3)]
    s.grp();s.c(hd(0,-.015,.05),hd(0,.012,.035),.092,.084,'sk',.03);s.c(hd(0,.035,-.01),hd(0,.054,-.06),.062,.030,'sk',.04);s.c(hd(0,.094,.02),hd(0,.112,-.004),.009,.014,'sk',.012);s.grp();[s.e(hd(g*.034,.090,.024),.011,'dark') for g in(-1,1)]
    if v==0:s.grp();[s.chain([hd(sin(a)*.070,.06+.03*cos(a),-.045),hd(sin(a)*.075,.10,-.13),hd(sin(a)*.05,.10,-.24-.05*cos(a))],.030,.006,'br',.02) for a in np.linspace(-1.3,1.3,9)]
    s.grp();[s.chain([hd(sin(a)*.05,.02-.02*cos(a),.13),hd(sin(a)*.108,-.02-.05*abs(cos(a)),.06),hd(sin(a)*.115,-.06,-.08),cu(sin(a)*.14,-.08,.08)],.045,.022,'br' if v!=2 else 'robe',.03) for a in np.linspace(-2.2,2.2,13)];s.grp();s.t(hd(0,-.01,.085),hd.d(0,-.15,1),.104,.012,'gold',.01)
    if v==2:s.grp();s.c(hd(0,-.05,.06),hd(0,-.02,.10),.125,.115,'robe',.04);s.cut(hd(0,.10,.0),hd(0,.16,-.02),.085,.09,'dark',.02);s.grp();[s.e(hd(g*.034,.082,.024),.014,'gl') for g in(-1,1)]
    if v==1:s.grp();[petal(s,hd(sin(q)*.112,-.02+cos(q)*.10,.075),A(sin(q),cos(q),.7),A(0,0,1),.10,.04,'leaf' if i%2 else 'leaf2') for i,q in enumerate(np.linspace(0,TAU,15)[:-1])];s.grp();[s.chain([hd(g*.10,.02,-.02),cu(g*.16,.12,.05),cu(g*.15,.16,-.16)],.034,.022,'br',.01) for g in(-1,1)]
    for g in((-1,1) if v!=1 else ()):p=[hd(g*.065,-.02,.13),hd(g*.13,-.05,.24),hd(g*.21,-.02,.33),hd(g*.21,.04,.44)];s.grp();s.chain(p,.022,.007,'bone',.01);[s.c(p[k],p[k]+hd.d(g*x,.03,z),.014,.003,'bone',.008) for k,x,z in((1,.09,.05),(2,.09,.06))]
    H=j.arm[1][2];ax=d['ax'];s.grp();s.c(H-ax*.90,H+ax*.55,.024,.026,'root2',.01);t=H+ax*.55;[s.chain([t,t+A(cos(a)*.10,sin(a)*.10,.10),t+A(cos(a)*.08,sin(a)*.08,.22),t+A(0,0,.30)],.018,.010,'root2',.01) for a in(0,2.1,4.2)];s.grp();s.e(t+A(0,0,.15),.060,'gl',.0);[petal(s,t+A(0,0,.02),A(cos(a),sin(a),.4),A(0,0,1),.14,.05,'leaf2') for a in(1,3,5)]
    if v==1:H=j.arm[-1][2]+A(0,.02,.10);s.grp();s.e(H,.055,'gl');[s.e(H+A(cos(a)*.13,sin(a)*.10,.05*sin(a*2)),.018,'gl2') for a in np.linspace(0,TAU,7)]
    return s
def pal(s,P,h,r=.13):# частокіл
    s.grp()
    for i,p in enumerate(P):q=h*(1+.10*noise(i,3));s.c(A(p[0],p[1],0),A(p[0],p[1],q),r,r*.95,'hut' if i%3 else 'hut2_',.01);s.c(A(p[0],p[1],q),A(p[0],p[1],q+.28),r*.9,.01,'hut',.01)
def fort():# великий аванпост: частокіл, вежі, брама й живе дерево посередині
    s=S();gm(s);s.mat('hut2_','#7a5e42','#463222',.9,0,0,1,.02,16);s.mat('ban','#4aa83a','#266a20',.8,0,0,4,.010,14);RX,RY=2.55,2.55;N=66;P=[(cos(i/N*TAU)*RX,sin(i/N*TAU)*RY) for i in range(N)];gate=1.15*pi/4;gate=pi/4*1.0
    dg=lambda a:abs((a-gate+pi)%TAU-pi);pal(s,[p for i,p in enumerate(P) if dg(i/N*TAU)>.19],1.15);s.grp();s.c(A(0,0,-.10),A(0,0,.0),2.5,2.5,'moss',.05,.05,(0,0,1))
    s.grp();[s.c(A(cos(a)*(RX-.02),sin(a)*(RY-.02),z),A(cos(a+TAU/40)*(RX-.02),sin(a+TAU/40)*(RY-.02),z),.05,.05,'hut',.01) for a in np.linspace(0,TAU,41)[:-1] for z in(.45,.9) if dg(a+TAU/80)>.22]
    for a in(gate-.27,gate+.27,gate+1.35,gate-1.35,gate+2.5,gate-2.5):# вежі
        c=A(cos(a)*RX,sin(a)*RY,0);h=1.75;s.grp();[s.c(c+A(x*.24,y*.24,0),c+A(x*.20,y*.20,h),.065,.06,'hut2_',.01) for x in(-1,1) for y in(-1,1)];[s.c(c+A(-.24,y*.24,z),c+A(.24,y*.24,z+.25),.035,.035,'hut',.01) for y in(-1,1) for z in(.3,.9)];s.grp();s.c(c+A(-.18,0,h),c+A(.18,0,h),.30,.30,'hut',.02,.22,(0,0,1));[s.c(c+A(cos(q)*.36,sin(q)*.36,h),c+A(cos(q)*.36,sin(q)*.36,h+.24),.035,.035,'hut2_',.01) for q in np.linspace(0,TAU,13)[:-1]];[s.c(c+A(x*.24,y*.24,h),c+A(x*.24,y*.24,h+.62),.03,.03,'hut2_') for x in(-1,1) for y in(-1,1)];s.grp()
        for q in np.linspace(0,TAU,17)[:-1]:s.c(c+A(0,0,h+1.05),c+A(cos(q)*.48,sin(q)*.48,h+.56),.03,.085,'leaf' if int(q*8)%2 else 'leaf2',.03)
        s.grp();s.e(c+A(0,0,h+.30),.075,'gl')
    g0=A(cos(gate)*RX,sin(gate)*RY,0);n=A(cos(gate),sin(gate),0);t=A(-sin(gate),cos(gate),0);s.grp();[s.c(g0+t*x+n*.02,g0+t*x+n*.02+A(0,0,1.25),.10,.10,'hut2_',.01) for x in np.linspace(-.36,.36,6)];[s.c(g0-t*.44+n*.12+A(0,0,z),g0+t*.44+n*.12+A(0,0,z),.045,.045,'iron',.01) for z in(.3,.75,1.1)];s.grp();s.c(g0-t*.62+A(0,0,1.45),g0+t*.62+A(0,0,1.45),.11,.11,'root2',.02);[s.chain([g0+t*x*g+n*.05+A(0,0,1.5),g0+t*(x+.12)*g+n*.12+A(0,0,1.85),g0+t*(x+.02)*g+n*.12+A(0,0,2.1)],.045,.010,'bone',.01) for g in(-1,1) for x in(.12,)]
    for x in(-.30,.30):s.grp();[s.chain([g0+t*(x+q)+n*.17+A(0,0,1.42),g0+t*(x+q)+n*.18+A(0,0,1.0+.06*abs(q)*10)],.035,.030,'ban',.02) for q in(-.09,-.03,.03,.09)]
    # живе дерево: корона над усім аванпостом
    s.grp();T=spl([A(-.35,-.35,0),A(-.30,-.38,1.2),A(-.38,-.30,2.3),A(-.35,-.35,3.1)],5);[s.c(T[i],T[i+1],.46-.24*i/len(T),.46-.24*(i+1)/len(T),'root2',.06) for i in range(len(T)-1)];[s.chain([A(-.35+cos(a)*.25,-.35+sin(a)*.25,.7),A(-.35+cos(a)*.7,-.35+sin(a)*.7,.22),A(-.35+cos(a)*1.15,-.35+sin(a)*1.15,.04)],.16,.05,'root2',.06) for a in np.linspace(0,TAU,9)[:-1]];s.grp()
    for k in range(60):a=k*2.4;q=(k/60)**.5;s.e(A(-.35+cos(a)*1.45*q,-.35+sin(a)*1.45*q,3.55-.85*q*q+.15*noise(k,2)),.36,'leaf' if k%3 else 'leaf2',.14)
    s.grp();[s.e(A(-.35+cos(k*2.4)*1.2*noise(k,4),-.35+sin(k*2.4)*1.2*noise(k,4),2.75-.5*noise(k,5)),.045,'gl2') for k in range(16)]
    for x,y,sc,r in((1.15,-.55,.95,.5),(-.55,1.25,.95,-.4),(.45,-1.65,.85,1.0),(-1.65,.45,.85,.1),(1.25,.65,.7,.8)):hut(s,A(x,y,0),sc,r)
    s.grp();s.c(A(.75,.60,.05),A(.75,.60,.40),.14,.01,'win',.02);return s
def icecl(sd=0):
    s=S();gm(s);s.mat('ice','#a4d8f6','#4a94d0',.12,1,.10,7,.012,16)
    for i in range(16):a=noise(i,sd)*TAU;q=noise(i,sd+1)*.8;s.grp();crystal(s,A(cos(a)*q,sin(a)*q*.7,0),A(cos(a)*.5*q,sin(a)*.4*q,1),(1.5-.9*q)*(.5+.6*noise(i,sd+2)),.13,'ice')
    s.grp();[s.e(A(cos(i*.8)*.9*noise(i,5),sin(i*.8)*.7*noise(i,5),.02),.22,'snow',.1) for i in range(12)];return s
def thorn(sd=0):# колюча стіна гарячки
    s=S();gm(s)
    for i in range(9):
        a=noise(i,sd)*TAU;x=-1.5+3*noise(i,sd+1);P=spl([A(x,0,0),A(x+cos(a)*.7,.2*sin(a),1.0+noise(i,3)),A(x+cos(a)*1.5,.3,1.9+.8*noise(i,4)),A(x+cos(a)*1.0,.3,2.9+.8*noise(i,5)),A(x-cos(a)*.3,.2,2.5)],5);s.grp();n=len(P);[s.c(P[k],P[k+1],.17-.13*k/n,.17-.13*(k+1)/n,'root',.02) for k in range(n-1)];[s.c(P[k],P[k]+nr(A(sin(k*2+i),.6,cos(k*1.7+i)))*.32,.05,.003,'bone') for k in range(2,n-1,2)];s.grp();s.chain([p+A(0,.10,0) for p in P],.045,.015,'gl',.01)
        [petal(s,P[k],A(sin(k+i),.4,cos(k*1.3)),A(0,1,.2),.40,.12,'leaf' if k%2 else 'leaf2') for k in range(1,n,3)]
    for i in range(7):x=-1.6+3.2*noise(i,sd+7);flower(s,A(x,.45,.4+2.0*noise(i,sd+8)),A(.2*x,1,.3),.38,6,('pink','petv','red')[i%3],'gl',.17)
    return red(s)
def bigtree(s,x,y,h,R,sd=0,n=46):
    s.grp();T=spl([A(x,y,-.05),A(x+.06,y,h*.35),A(x-.06,y+.04,h*.7),A(x,y,h)],4);m=len(T);w=.17*R+.12
    for i in range(m-1):s.c(T[i],T[i+1],w*(1-.5*i/m),w*(1-.5*(i+1)/m),'root2',.05)
    [s.chain([A(x+cos(a)*w*.6,y+sin(a)*w*.6,h*.22),A(x+cos(a)*w*2.4,y+sin(a)*w*2.4,.04)],w*.4,.04,'root2',.05) for a in np.linspace(0,TAU,7)[:-1]];s.grp()
    for k in range(n):a=k*2.4+sd;q=(k/n)**.5;s.e(A(x+cos(a)*R*q,y+sin(a)*R*q,h+R*.42*(1-1.5*q*q)+.12*noise(k,sd)),R*.27,'leaf' if (k+sd)%3 else 'leaf2',.12)
def bigfort():# велика жива земля друїдів за частоколом
    s=S();gm(s);s.mat('hut2_','#7a5e42','#463222',.9,0,0,1,.02,16);s.mat('ban','#4aa83a','#266a20',.8,0,0,4,.010,14);s.mat('grass','#5aa038','#2e6a22',.95,0,0,6,.03,10);s.mat('wat','#5ab8e0','#2470a8',.12,1,.06,7,.010,8);s.mat('path','#b09468','#7a6242',.95,0,0,6,.02,12)
    R=5.2;N=128;g=pi/4;dg=lambda a:abs((a-g+pi)%TAU-pi);pal(s,[(cos(i/N*TAU)*R,sin(i/N*TAU)*R) for i in range(N) if dg(i/N*TAU)>.12],1.05,.14)
    s.grp();s.c(A(0,0,-.10),A(0,0,0),5.1,5.1,'grass',.05,.05,(0,0,1))
    n=A(cos(g),sin(g),0);t=A(-sin(g),cos(g),0);W=lambda f,l,z=0:n*f+t*l+A(0,0,z)# f до брами, l вбік
    s.grp();P=spl([W(5.0,0),W(3.4,.2),W(1.9,-.2),W(.9,.3)],6);[s.c(a+A(0,0,-.02),b+A(0,0,-.02),.34,.34,'path',.05,.10,(0,0,1)) for a,b in zip(P[:-1],P[1:])]
    s.grp();P=spl([W(-2.6,4.2),W(-.6,3.1),W(1.4,3.0),W(2.6,2.2)],6);[s.c(a+A(0,0,-.01),b+A(0,0,-.01),.26,.26+.03*k,'wat',.05,.12,(0,0,1)) for k,(a,b) in enumerate(zip(P[:-1],P[1:]))];s.c(W(2.6,2.2,-.01),W(2.75,2.1,-.01),.80,.80,'wat',.05,.12,(0,0,1))
    for k in range(11):# вежі
        a=g+(.21 if k==0 else -.21 if k==10 else 0)+ (0 if k in(0,10) else TAU*k/10.);c=A(cos(a)*R,sin(a)*R,0);h=1.65;s.grp();[s.c(c+A(x*.26,y*.26,0),c+A(x*.22,y*.22,h),.08,.07,'hut2_',.01) for x in(-1,1) for y in(-1,1)];s.grp();s.c(c+A(-.2,0,h),c+A(.2,0,h),.34,.34,'hut',.02,.22,(0,0,1));[s.c(c+A(x*.26,y*.26,h),c+A(x*.26,y*.26,h+.62),.035,.035,'hut2_') for x in(-1,1) for y in(-1,1)];s.grp();[s.c(c+A(0,0,h+1.15),c+A(cos(q)*.52,sin(q)*.52,h+.56),.04,.11,'leaf' if j%2 else 'leaf2',.03) for j,q in enumerate(np.linspace(0,TAU,15)[:-1])];s.grp();s.e(c+A(0,0,h+.3),.08,'gl')
    g0=n*R;s.grp();[s.c(g0+t*x,g0+t*x+A(0,0,1.2),.12,.12,'hut2_',.01) for x in np.linspace(-.5,.5,6)];s.grp();s.c(g0-t*.75+A(0,0,1.45),g0+t*.75+A(0,0,1.45),.13,.13,'root2',.02)
    for x in(-.35,.35):s.grp();[s.chain([g0+t*(x+q)+n*.17+A(0,0,1.40),g0+t*(x+q)+n*.18+A(0,0,.95)],.04,.035,'ban',.02) for q in(-.10,-.03,.03,.10)]
    bigtree(s,*W(-1.3,0)[:2],3.6,1.85,1,60)# серце лісу
    for f,l,h,r,sd in((-3.6,-1.6,2.0,.95,2),(-3.7,1.4,2.1,1.0,3),(-1.7,-3.6,1.7,.85,4),(.6,-4.0,1.5,.75,5),(-.4,4.2,1.6,.80,6),(1.3,4.1,1.3,.65,7),(2.6,-3.3,1.2,.62,8),(-2.8,3.2,1.8,.85,9),(3.4,-1.9,.95,.50,10)):bigtree(s,*W(f,l)[:2],h,r,sd,26)
    for i,(f,l,sc) in enumerate(((1.0,-1.5,1.15),(2.3,-1.1,1.0),(1.5,-2.8,1.0),(.0,-2.6,1.05),(3.3,.9,.95),(1.4,1.3,1.1),(.2,1.9,1.0),(-.9,2.5,.95),(-2.6,-2.6,1.0),(3.9,-.8,.8))):hut(s,W(f,l),sc,g+(.4,-.3,.9,.1,1.3,-.5,.6,.0,.8,.3)[i])
    s.grp();s.c(W(2.0,.25,.03),W(2.0,.25,.36),.16,.01,'win',.02)
    for i in range(26):a=noise(i,41)*TAU;q=1.5+3.2*noise(i,42);s.grp();s.e(A(cos(a)*q,sin(a)*q,.05),.12+.08*noise(i,43),'leaf2' if i%2 else 'leaf',.05)
    return s
def stump(an='idle',u=.1):# Корчун: оживлений пень
    s=S();gm(s);b=.04*sin(u*TAU);C=A(0,0,.62+b);s.grp();s.c(A(0,0,.45+b),A(0,0,1.35+b),.44,.36,'root',.06)
    for i in range(15):a=i/15*TAU;h=.18+.42*noise(i,3);s.c(A(cos(a)*.34,sin(a)*.34,1.05+b),A(cos(a)*.40,sin(a)*.40,1.38+h+b),.11,.02,'root',.04)
    s.cut(A(0,0,1.36+b),A(0,0,1.8+b),.26,.30,'dark',.03)
    for i in range(9):a=i/9*TAU+.2;l=.10*sin(u*TAU+i*2);s.grp();s.chain(spl([A(cos(a)*.30,sin(a)*.30,.62+b),A(cos(a)*.72,sin(a)*.72,.55+l),A(cos(a)*.98,sin(a)*.98,.16),A(cos(a+.2)*1.22,sin(a+.2)*1.22,.03)],3),.135,.03,'root2',.05)
    for g_ in(-1,1):s.grp();P=[A(g_*.36,.05,1.08+b),A(g_*.86,.20,1.32),A(g_*1.02,.58,1.00),A(g_*.88,.90,.78)];s.chain(spl(P,3),.13,.06,'root',.04);[s.chain([P[3],P[3]+A(q*.14,.16,-.02),P[3]+A(q*.20,.26,-.22)],.045,.006,'bone',.02) for q in(-1,0,1)]
    s.grp();[s.chain([A(g_*.27,.33,1.21+b),A(g_*.10,.41,1.07+b)],.055,.030,'gl2',.01) for g_ in(-1,1)];s.grp();s.chain(spl([A(-.25,.36,.70+b),A(-.10,.44,.84+b),A(.10,.44,.84+b),A(.25,.36,.70+b)],4),.075,.065,'gl',.02);s.grp();[s.c(A(x,.47-.2*x*x,.93-2.6*x*x+b),A(x,.49-.2*x*x,.77-2.6*x*x+b),.034,.004,'bone') for x in(-.18,-.07,.04,.15)]
    for i in range(10):a=noise(i,6)*TAU;s.grp();s.chain([A(cos(a)*.40,sin(a)*.40,1.4+b),A(cos(a+.2)*.44,sin(a+.2)*.44,1.0+b),A(cos(a)*.46,sin(a)*.46,.6+b)],.028,.012,'gl',.01)
    for i in range(3):p=A(-.38+.05*i,.10-.16*i,.62+.25*i+b);s.grp();s.c(p,p+A(-.08,0,.03),.17,.13,'cap',.02,.35,(0,0,1))
    for i in range(7):a=i*.9;s.grp();s.chain([A(cos(a)*.38,sin(a)*.38,1.5+b),A(cos(a)*.55,sin(a)*.55,1.9+b)],.035,.012,'root2',.01);[petal(s,A(cos(a)*.55,sin(a)*.55,1.86+b),A(cos(a+q),sin(a+q),.5),A(0,0,1),.24,.08,'leaf' if i%2 else 'leaf2') for q in(-.8,0,.8)]
    return s
def scl(s,k):
    s.p=[tuple(x*k if 4<=i<=12 else x for i,x in enumerate(p)) for p in s.p]
    for m in s.m:m[9]*=k;m[10]*=1;m[11]/=k
    return s
ALL3X=dict(turtle=turtle,bloomc=bloomc,hand3=hand3)
PR3=dict(ts0=lambda:streeS(1),ts1=lambda:streeS(4,4.4),tree0=lambda:ptree(1),tree1=lambda:ptree(4,4.4),hut=lambda:phut(0),hut2=lambda:phut(0,2),bel=lambda:phut(1),arch=lambda:parch(0),arch2=lambda:parch(1.2),glass=pglass,fl0=lambda:pfl(0),fl1=lambda:pfl(1),fl2=lambda:pfl(2),mush=lambda:pmush(0),mush2=lambda:pmush(1))
ALL3=dict(toad=toad,blekota=blekota,poloz=poloz,bloom=bloom,spitter=spitter,trap=trap,hornet=hornet,boar=boar,shroom=shroom)
if __name__=='__main__':
    import sys,cv2,time
    r=R3(2);ks=sys.argv[1].split(',');W,H=640,600;o=[];SC=dict(toad=170,blekota=175,poloz=150,spitter=330,hornet=250,trap=230,boar=210)
    for k in ks:
        t=time.time();im=finish(r.go(ALL3[k]('idle',.12).text(W,H,W/2,H*(.88 if k not in('spitter','hornet','boar') else .78),SC.get(k,240),1.15*pi/4),W,H));print(k,round(time.time()-t,1));cv2.imwrite(f'/tmp/m3_{k}.png',cv2.cvtColor(im,cv2.COLOR_RGBA2BGRA));o.append(np.where(im[...,3:]>0,im[...,:3],np.uint8([52,60,50]))[...,::-1])
    while len(o)%3:o.append(np.zeros_like(o[0]))
    cv2.imwrite('/tmp/c3.png',np.vstack([np.hstack(o[i:i+3]) for i in range(0,len(o),3)]))
