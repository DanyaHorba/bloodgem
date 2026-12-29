# Набір для портретів: будує голову, волосся, одяг з описів, переводить у підмальовок (sculpt.c) і пише пензлем (paint.c).
import numpy as np,subprocess,os,struct,tempfile
D_=os.path.dirname(os.path.abspath(__file__));SK,HA,CL,ME,LE,EY,GL,BO,FU,WO=range(10)
hx=lambda s:tuple((int(s[i:i+2],16)/255)**2.2 for i in(1,3,5)) if isinstance(s,str) else tuple(s)
def build():
    for n in('sculpt','paint'):
        b=f'/tmp/{n}';s=f'{D_}/{n}.c'
        if not os.path.exists(b) or os.path.getmtime(b)<os.path.getmtime(s):subprocess.run(['gcc','-Ofast','-march=native','-fopenmp',s,'-o',b,'-lm'],check=True)
class F:
    """Один портрет. Одиниця довжини 10 см: очі на y=0, підборіддя близько -1.15, тім'я 1.15; x праворуч на картинці, z до глядача."""
    def __init__(s,seed=1,**o):
        s.P=[];s.rn=np.random.RandomState(seed);s.seed=seed;s.sp=0;s.o=dict(yaw=.5,pitch=.0,roll=.0,byaw=.25,key=(-.6,.62,.55),kc=(2.5,2.05,1.55),rim=(.8,.25,-.55),rc=(.35,.5,.8),amb=(.20,.19,.24),fill=(.5,-.5,.5),fc=(.12,.08,.06),zoom=.625,cx=0.,cy=-.31,bg='#3a2a20',bg2='#120d0c',iris='#4a3420',neck=(0,-1.02,-.30));s.o.update(o);s.eyes=[((-.315,0,.66),(0,0,1)),((.315,0,.66),(0,0,1))];s.irr=.44;s.bags=1.;s.flush=1.;s.fx=[]
    def add(s,t,g,c,mat=SK,k=.02,op=0,dt=0,da=0,df=1,ax=(0,)*6,sp=None):
        g=list(map(float,g))+[0]*(20-len(g));s.P.append((t,op,s.sp if sp is None else sp,k,mat,*((-1,-1,-1) if c is None else hx(c)),dt,da,df,*g,*ax));return s
    def ell(s,c,r,col,rot=(0,0,0),**k):return s.add(0,(*c,*r,*rot),col,**k)
    def cap(s,a,b,ra,rb,col,flat=0,m=(0,0,1),**k):m=np.array(m,float);m/=np.linalg.norm(m)+1e-9;return s.add(1,(*a,*b,ra,rb,flat,*m),col,**k)
    def box(s,c,h,col,rot=(0,0,0),r=.03,**k):return s.add(2,(*c,*h,*rot,r),col,**k)
    def tor(s,c,R,r,col,rot=(0,0,0),sz=1,sy=1,**k):return s.add(3,(*c,R,r,*rot,0,sz,sy),col,**k)
    def shell(s,c,r,t,col,p1=(0,0,0,9),p2=(0,0,0,0),rot=(0,0,0),**k):return s.add(4,(*c,*r,*rot,t,*p1,*p2),col,**k)
    def brim(s,c,R,t,col,rot=(0,0,0),wave=0,ph=0,inn=0,droop=0,**k):return s.add(5,(*c,R,t,*rot,0,wave,ph,inn,droop),col,**k)
    def cut(s,t,g,k=.05,col=None,**q):return s.add(t,g,col,k=k,op=1,**q)
    def curve(s,P,ra,rb,col,n=8,rm=None,**k):# гладка нитка з кількох капсул
        P=np.array(P,float);m=len(P);Q=[]
        for i in range(m-1):
            a,b,c,d=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,m-1)]
            for t in np.linspace(0,1,max(2,n//(m-1)),endpoint=False):Q.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
        Q.append(P[-1]);N=len(Q)-1
        def R(t):return ra+(rb-ra)*t if rm is None else (ra+(rm-ra)*np.sin(t*np.pi/1.0) if t<.5 else rb+(rm-rb)*np.sin(t*np.pi/1.0))
        for i in range(N):s.cap(Q[i],Q[i+1],R(i/N),R((i+1)/N),col,**k)
        return s
    # ---- голова ----
    def head(s,skin='#c08a68',w=1,jaw=1,chin=1,chinl=0,cheek=1,hollow=0,fat=0,brow=1,browy=0,nl=0,nw=1,hump=0,tip=0,bulb=1,nbend=0,mw=1,lip=1,smile=0,smirk=0,mo=0,eo=(1,1),es=1,tilt=0,gaze=(0,0),age=0,lipc=None,bq=(0,0),ear=1,teeth=1,sclera='#d9cdb8',sad=0,forehead=0,neck=1,fem=0,mdn=0,kid=0,bags=None,flush=1.):
        s.sp=0;S=lambda *a,**k:s.ell(*a,skin,mat=SK,**k)
        s.flush=flush;s.bags=bags if bags is not None else 0 if kid else .5 if fem else 1.
        if fem and age<.6 and not kid:nw*=.86;nl-=.07;es*=1.10;lip*=1.32;jaw*=.86;chin*=.84;brow*=.55;bulb*=.84;fm=1
        else:fm=0
        s.fm=fm
        s.skin=skin;s.age=age;s.fh=forehead;s.hw=w
        s.cap((0,-.75,-.20),(0,-2.0,-.55),.43*neck,.50*neck,skin,k=.1)
        S((0,.30+forehead*.03,-.04),(.765*w,.86+forehead*.05,.955),k=.05)
        S((0,.12,.18),(.70*w,.50,.72),k=.18)
        S((0,-.40,.22),((.585+.05*fat-.03*fm)*w,.70,.60),k=.2)
        for g in(-1,1):
            s.cap((g*.50*jaw*w,-.70,.02),(g*.17*chin,-1.02-chinl*.5,.66),.14+.07*fat,.12+.02*fat,skin,k=.2)
            S((g*.455*w,-.26,.50),(.215,.115+.02*cheek,.185+.02*cheek),k=.24);S((g*(.50-.035*fm)*w,-.44,.10),(.185-.02*fm,.44,.44),k=.22)
            if hollow:s.cut(0,(g*.735*w,-.60,.48,.10+.04*hollow,.26,.24,0,0,g*.2),k=.24+.16*hollow)
            if fat>.3:S((g*.42*w,-.52,.55),(.22,.24,.2),k=.18)
        S((0,-1.02-chinl,.735),(.185*chin,.135,.135),k=.14)
        if fat>.55:S((0,-1.16,.30),(.40,.20,.36),k=.16)
        # надбрів'я й очниці
        for i,g in enumerate((-1,1)):
            up=bq[i]
            s.cap((g*.10,.17+browy-.03*brow+up*.02-sad*-.05,.83),(g*.50*w,.17+browy+up*.05-sad*.05,.62),.075+.028*brow,.065,skin,k=.13)
            s.cut(0,(g*.315*w,-.02,.90+.045*kid+.022*fm,.235,.150,.20,0,g*.2,0),k=.13)
        if hump or True:
            z0=.845
            s.cap((0,.10,z0-.03),(nbend*.4,-.20,.985+hump*.06),.070*(.7+.3*nw),.075*(.6+.4*nw)+hump*.02,skin,k=.09)
            s.cap((nbend*.4,-.20,.985+hump*.06),(nbend,-.405-nl-tip*.0,1.075+nl*.25-.035*fm),.075*(.6+.4*nw)+hump*.02,.095*bulb,skin,k=.06)
            S((nbend,-.425-nl-tip*.05,1.075+nl*.2-.035*fm),(.112*bulb,.098*bulb,.105*bulb),k=.05)
            for g in(-1,1):
                S((nbend+g*.118*nw,-.455-nl,.955),(.075*(.5+.5*nw),.072,.095),k=.05)
                s.cut(0,(nbend+g*.062*nw,-.530-nl,1.005,.045,.034,.055,.4,0,g*.5),k=.02,col='#2a100c')
        # рот
        my=-.725-mdn;zz=.885
        S((0,my,.68),(.33*mw,.24,.225),k=.14)
        L=lipc or tuple(np.array(hx(skin))*np.array([.80,.46-.10*fm,.42-.06*fm]))
        cL,cR=smile*.075+smirk*.07,smile*.075-smirk*.03
        yl=lambda t:(cL if t<0 else cR)*abs(t)**1.6+(-sad*.05*abs(t)**1.6)
        pt=lambda t,dy,dz:(t*.30*mw,my+yl(t)+dy,zz-.165*abs(t)**2.0+dz)
        up_,lo_=.030*lip,.044*lip
        for t0,t1 in((-1,-.55),(-.55,-.12),(-.12,.12),(.12,.55),(.55,1)):
            f=lambda t:1-abs(t)**2*.82
            s.cap(pt(t0,.032*lip+mo*.05,.006),pt(t1,.032*lip+mo*.05-(0.012 if abs(t1)<.2 and abs(t0)<.2 else 0),.006),up_*f(t0)+.006,up_*f(t1)+.006,L,k=.025)
            s.cap(pt(t0,-.040*lip-mo*.10*(1-t0*t0),.0),pt(t1,-.040*lip-mo*.10*(1-t1*t1),.0),lo_*f(t0)+.004,lo_*f(t1)+.004,L,k=.03)
        s.cut(0,(0,my-.135-mo*.1,.93,.19*mw,.038,.07),k=.07)# ямка під губою
        for t0,t1 in((-1.05,-.5),(-.5,0),(0,.5),(.5,1.05)):
            h=lambda t:.015+mo*.060*(1-min(1,abs(t))**2)
            a,b=pt(t0,-mo*.03*(1-min(1,t0*t0)),.047),pt(t1,-mo*.03*(1-min(1,t1*t1)),.047);s.add(1,(*a,*b,h(t0),h(t1),0,0,0,1),'#260c0a',k=.012,op=1)
        if mo>.25 and teeth:s.ell((0,my+.022+max(cL,cR)*.30,.790),(.215*mw,.050,.125),'#d2c6a4',mat=BO,k=.0)
        # складки
        ag=age
        if (ag>0 or smile>.3) and not kid:
            a_=max(ag,smile*.55)
            for g,cc in((-1,cL),(1,cR)):
                s.add(1,(g*.175*nw,-.43-nl,.93,g*(.36*mw),my+.02+cc,.72,.012,.020,0,0,0,1),None,k=.055+.02*a_,op=1) if a_>.12 else None
                if a_>.4:s.add(1,(g*(.30*mw),my-.05+cc*.5,.78,g*(.29),my-.27,.72,.008,.012,0,0,0,1),None,k=.05,op=1)
        if ag>.35:
            for j,yy in enumerate((.40,.52,.64)[:1+int(ag*2.6)]):
                pts=[(-.42*w,yy-.02,.76),(-.2,yy+.02,.885),(.0,yy,.925),(.22,yy+.025,.88),(.42*w,yy-.01,.76)]
                for a,b in zip(pts,pts[1:]):s.add(1,(*a,*b,.008,.008,0,0,0,1),None,k=.030*ag+.012,op=1)
            for g in(-1,1):
                s.add(1,(g*.17,-.16,.80,g*.40,-.20,.72,.007,.007,0,0,0,1),None,k=.04*ag+.01,op=1)# мішки
                for dy in(.03,-.05):s.add(1,(g*.52*w,dy*.4,.56,g*.63*w,dy*1.5,.44,.006,.006,0,0,0,1),None,k=.025,op=1)
        if brow>1.15 or ag>.5:
            for g in(-1,1):s.add(1,(g*.050,.16,.90,g*.065,.30,.90,.007,.004,0,0,0,1),None,k=.035,op=1)
        # очі
        E=.150*es
        for i,g in enumerate((-1,1)):
            c=np.array((g*.315*w,-.005,.665));s.ell(c,(E,E,E),sclera,mat=EY,k=0)
            gd=np.array((gaze[0]*.55,gaze[1]*.45-.02,1.));s.eyes[i]=(tuple(c),tuple(gd))
            o=eo[i];a,b=.10+.40*o+gaze[1]*.12,.10+.26*o
            if o<=.05:a,b=-.12,.14
            tl=g*(.10+tilt)
            R=E+.024
            def pn(e,sg):# площина краю повіки
                n=np.array((0,-np.cos(e),np.sin(e))) if sg>0 else np.array((0,np.cos(e),np.sin(e)));ct,st=np.cos(tl),np.sin(tl);return(n[0]*ct-n[1]*st,n[0]*st+n[1]*ct,n[2],0)
            s.shell(c,(R*1.03,R,R),.021,skin,p1=pn(a,1),mat=SK,k=.035);s.shell(c,(R*1.03,R,R),.018,skin,p1=pn(b,-1),mat=SK,k=.035)
            # тінь від вій
            s.shell(c,(R*1.035,R*1.01,R*1.01),.013,'#1c100c',p1=pn(a-.02,1),p2=tuple(-np.array(pn(a+.115+.10*fem,1)[:3]))+(0.0,),mat=CL,k=.006)
            if ear:
                e=np.array((g*.775*w,-.13,-.08));s.ell(e,(.055,.30*ear,.18*ear),skin,rot=(.15,g*-.45,g*-.10),k=.04);s.cut(0,(e[0]+g*.05,-.10,-.02,.05,.19*ear,.10*ear,.15,g*-.45,0),k=.05)
                q=[(e[0]+g*.02,-.02,.05),(e[0]+g*.05,.13*ear,.02),(e[0]+g*.075,.15*ear,-.12),(e[0]+g*.085,-.02,-.20),(e[0]+g*.05,-.26*ear,-.11)]
                s.curve(q,.022,.026,skin,n=10,k=.02);s.cap((e[0]+g*.06,.03,-.06),(e[0]+g*.05,-.20,-.05),.018,.022,skin,k=.03)
                s.ell((g*.765*w,-.37,-.03),(.045,.075,.07),skin,k=.04)
        return s
    def brows(s,col,th=1,a=(0,0),up=(0,0),l=1,n=9,w=1,dy=0):# a: нахил усередину (злість +), up: підняті
        s.sp=0
        for i,g in enumerate((-1,1)):
            for j in range(n):
                t=j/(n-1);x=g*(.11+.40*l*t)*w;y=.185+dy+.035*getattr(s,'fm',0)+up[i]*.06+.055*np.sin(t*2.4)-a[i]*.09*(1-t)+a[i]*.03*t-.05*t*t;qz=1-(x/(.78*w))**2-((y-.30)/.87)**2;z=-.04+.955*max(qz,.05)**.5+(.035 if y<.26 else .012)
                r=(.034 if t<.7 else .034*(1-(t-.7)*2.2))*th;s.cap((x,y-.012,z),(x+g*.085,y+.030-.05*t,z-.03-.10*t),r,r*.55,col,mat=HA,k=.02,dt=1,da=.012,df=16)
        return s
    # ---- волосся ----
    def scalp(s,col,hy=.66,sy=-.02,c=(0,.33,-.07),r=(.80,.875,.985),o=(0,1.15,-.35),a=(0,1,.15),da=.05,df=9,zs=.16,zf=.80,t=.05,**k):# шапка волосся: hy чоло, sy скроня
        s.sp=0;fh=getattr(s,'fh',0);c=(c[0],c[1]+fh*.03,c[2]);r=(r[0]*max(1,getattr(s,'hw',1)),r[1]+fh*.05,r[2]);n=np.array((-(zf-zs),hy-sy));n/=np.linalg.norm(n);h=n[0]*(hy-c[1])+n[1]*(zf-c[2])
        return s.shell(c,r,t,col,p1=(0,n[0],n[1],h),mat=HA,k=.03,dt=1,da=da,df=df,ax=(*o,*a))
    def lock(s,P,ra,rb,col,n=6,da=.03,df=14,rm=None,**k):s.curve(P,ra,rb,col,n=n,rm=rm,mat=HA,k=k.pop('k',.03),dt=1,da=da,df=df,**k);return s
    def beard(s,col,l=.5,w=1,full=1,n=26,mus=1,point=0,wav=.05,c0=None,chin=1,y0=-.62):# борода окремими пасмами
        s.sp=0;R=s.rn
        for j in range(n):
            t=(j+.5)/n*2-1;t+=R.uniform(-.05,.05);x=np.sign(t)*abs(t)**.85*.655*w;z=.80-.60*abs(t)**2.1;y=-.92+.42*abs(t)**1.7
            if abs(t)>full:continue
            L=l*(1-.55*abs(t)**1.5)*R.uniform(.82,1.12);e=(x*(1-point*.75)+R.uniform(-wav,wav),y-L-.05,z+.05-.10*L)
            m=((x*1.05+e[0])/2+R.uniform(-wav,wav)*.7,(y+e[1])/2,z+.09)
            s.lock([(x*.98,y+.10,z-.02),m,e],.085,.018,c0 if c0 and R.rand()<.35 else col,n=4,da=.030,df=12,k=.035)
        if full>.8:
            for g in(-1,1):
                for q in range(4):
                    u=q/3;s.lock([(g*(.725-.02*u)*w,.12-.22*u,.10+.08*u),(g*(.655-.02*u)*w,-.32-.16*u,.18+.12*u),(g*(.60-.05*u)*w,-.68-.1*u,.24+.15*u)],.085,.085,col,n=3,da=.025,k=.04)
        for j in range(9):# під губою
            t=(j-4)/4;s.lock([(t*.26,-.885,.86-.10*t*t),(t*.27,-1.02,.86-.12*t*t),(t*.25,-1.12,.83-.12*t*t)],.05,.035,col,n=2,da=.02,k=.04)
        if mus:s.must(col,mus)
        return s
    def must(s,col,k_=1,l=1,up=0,y=-.60,n=5):
        s.sp=0
        for g in(-1,1):
            for q in range(n):
                u=q/(n-1);s.lock([(g*(.02+.02*u),y+.035-.045*u,.965-.0*u),(g*(.14+.05*u)*l,y-.01-.05*u,.945),(g*(.28+.05*u)*l,y-.10-.05*u+up*.10,.83),(g*(.36+.04*u)*l,y-.20-.06*u+up*.30,.74)],.036*k_,.012,col,n=6,da=.016,df=18,k=.022)
        return s
    def fringe(s,col,hy=.66,sy=-.02,l=.22,n=16,c0=None,side=0,r=.05,w=1,up=.20,span=1.):# пасма по лінії чола, щоб волосся не сиділо шапкою
        s.sp=0;R=s.rn
        for j in range(n):
            t=((j+.5)/n*2-1+R.uniform(-.04,.04))*span;a=abs(t);x=np.sign(t)*np.sin(min(1,a)*1.45)*.76*w;y=hy+(sy-hy)*a**2.2;z=.86*np.cos(min(1,a)*1.36)+.03
            L=l*R.uniform(.6,1.25);dx=side*L*.9+np.sign(t)*L*.25*a+R.uniform(-.05,.05)
            s.lock([(x*.90,y+up,z*(1-up*.8)-.02),(x*1.0,y+.05,z+.035),(x+dx,y-L*.75,z+.02-.05*a)],r,.008,c0 if c0 and R.rand()<.4 else col,n=4,da=.022,df=16,k=.03)
        return s
    def long(s,col,l=1.5,n=6,c0=None,out=0,w=1,top=.35,r=.11,z=.05,wav=.06,side=(-1,1)):# довге волосся обабіч
        s.sp=0;R=s.rn
        for g in side:
            for q in range(n):
                u=q/max(1,n-1);x=g*(.72+.05*u)*w;zz=z+.22-.62*u;L=l*R.uniform(.85,1.1)
                s.lock([(x*.93,top+.05,zz),(g*(.84+.06*u+out*.4)*w+R.uniform(-wav,wav),top-L*.45,zz+R.uniform(-wav,wav)),(g*(.80+.06*u+out)*w+R.uniform(-wav,wav),top-L,zz+.05+R.uniform(-wav,wav))],r,r*.4,c0 if c0 and R.rand()<.4 else col,n=6,da=.035,rm=r*1.15)
        return s
    def braid(s,P,r,col,c0=None,n=9,end=None):
        P=np.array(P,float);T=np.linspace(0,1,n+1);m=len(P)-1;f=lambda t:P[min(m-1,int(t*m))]*(1-(t*m-min(m-1,int(t*m))))+P[min(m-1,int(t*m))+1]*(t*m-min(m-1,int(t*m)))
        for i in range(n):
            a,b=f(T[i]),f(T[i+1]);d=.45*r*(1 if i%2 else -1);k=1-.35*i/n;s.cap(a+np.array((d,0,.3*r)),b+np.array((-d,0,.1*r)),r*k,r*.8*k,col if i%2 or not c0 else c0,mat=HA,k=.02,dt=1,da=.02,df=16)
        if end:s.cap(f(.97),f(1.0)+np.array((0,-.03,0)),r*.8,r*.8,end,mat=CL,k=.01);s.lock([f(1.),f(1.)+np.array((0,-.1,0)),f(1.)+np.array((.01,-.24,.02))],r*.6,.01,col,n=2)
        return s
    def hood(s,col,r=(.99,1.08,1.14),c=(0,.22,-.10),hy=.62,sy=-.55,zs=.42,zf=.86,t=.05,low=.95,da=.05,lip=.055,mat=CL,df=2.6,dt=2):# каптур з краєм
        s.sp=0;n=np.array((-(zf-zs),hy-sy));n/=np.linalg.norm(n);h=n[0]*(hy-c[1])+n[1]*(zf-c[2])
        s.shell(c,r,t,col,p1=(0,n[0],n[1],h),p2=(0,-1,0,low),mat=mat,k=.0,dt=dt,da=da,df=df)
        if lip:# підігнутий край
            Q=[]
            for a in np.linspace(-1,1,15):
                y=hy-c[1]-(hy-sy)*(1.5*a*a*.95);z=(h-n[0]*y)/n[1];q=1-(y/r[1])**2-(z/r[2])**2
                if q>.0 and y>-low:Q.append((np.sign(a)*r[0]*q**.5 if abs(a)>.03 else 0,y+c[1],z+c[2]))
            Q=[q for q in Q if abs(q[0])>.02 or q[1]>.3]
            if len(Q)>3:
                Q.sort(key=lambda p:np.arctan2(p[0],p[1]-c[1]));s.curve(Q,lip,lip,col,n=24,mat=mat,k=.03)
        return s
    def scarf(s,col,y=-1.42,R=.62,r=.17,rot=(.30,0,0),z=-.22,da=.07,mat=CL,df=3.2,c0=None,n=2,dt=2):
        s.sp=1
        for i in range(n):s.tor((0,y-.15*i,z+.05*i),R+.07*i,r,c0 if c0 and i%2 else col,rot=(rot[0]+.08*i,rot[1],rot[2]+(.12 if i%2 else -.05)),sz=1.02,mat=mat,k=.03,dt=dt,da=da,df=df)
        return s
    def fur(s,col,y=-1.45,R=.66,r=.20,z=-.25,rot=(.28,0,0),c0=None,n=46):
        s.sp=1;s.tor((0,y,z),R,r,col,rot=rot,mat=FU,dt=3,da=.10,df=6);RR=s.rn
        for i in range(n):
            a=RR.uniform(-.35,np.pi+.35);u=RR.uniform(-.9,.9);x,zz=np.cos(a)*R,np.sin(a)*R*1.0;yy=y+r*np.sin(u)-zz*np.sin(rot[0]);o=np.array((x*(1+r*np.cos(u)/R),yy,z+zz*(1+r*np.cos(u)/R)));d=np.array((np.cos(a)*.6,-.55+u*.4,np.sin(a)*.6))*RR.uniform(.12,.24)
            s.lock([o*1.0,o+d*.6,o+d+np.array((0,-.03,0))],.055,.008,c0 if c0 and i%2 else col,n=2,da=.012,k=.03)
        return s
    # ---- запис і мазки ----
    def data(s,W):
        o=s.o;f=lambda *a:' '.join('%.5g'%x for x in a)
        L=[str(W),f(o['zoom'],o['cx'],o['cy']),f(o['pitch'],o['yaw'],o['roll']),f(*o['neck']) if 0 else '0 0 0',f(0,o['byaw'],0),f(*o['key'],*o['kc']),f(*o['rim'],*o['rc']),f(*o['amb']),f(*o['fill'],*o['fc'])]
        for c,g in s.eyes:L.append(f(*c,*g))
        L+=[f(*hx(o['iris']),s.irr,s.bags,s.flush),str(len(s.P))]
        for p in s.P:L.append('%d %d %d %.5g %d '%p[:5]+f(*p[5:8])+' %d '%p[8]+f(*p[9:]))
        return '\n'.join(L).encode()
    def sculpt(s,W=540):
        r=subprocess.run(['/tmp/sculpt'],input=s.data(W),capture_output=True);assert r.returncode==0,(r.returncode,r.stderr);return np.frombuffer(r.stdout,np.float32).reshape(W,W,10).copy()
def bl(a,r):
    k=max(1,int(r*3));x=np.arange(-k,k+1);g=np.exp(-x*x/(2*r*r));g/=g.sum()
    if a.ndim==2:a=a[...,None];q=1
    else:q=0
    p=np.pad(a,((k,k),(0,0),(0,0)),'edge');b=sum(g[i]*p[i:i+a.shape[0]] for i in range(2*k+1));p=np.pad(b,((0,0),(k,k),(0,0)),'edge');b=sum(g[i]*p[:,i:i+a.shape[1]] for i in range(2*k+1));return b[...,0] if q else b
def noise(W,f,rn):
    n=int(f)+3;a=rn.rand(n,n).astype(np.float32);u=np.linspace(0,f,W,endpoint=False);i=u.astype(int);t=u-i;t=t*t*(3-2*t);r=a[i]*(1-t[:,None])+a[i+1]*t[:,None];return r[:,i]*(1-t)+r[:,i+1]*t
def tone(c,ex=1.):c=np.maximum(c*ex,0);c=c*(1+c/9)/(1+c*.62);return np.clip(c,0,1)**(1/2.2)
def comp(s,W=540,raw=False):
    """підмальовок + тло + темні лінії там, де форма заходить за форму; повертає картину для пензля"""
    o=s.o;a=s.sculpt(W);t=a[...,3];m=(t<50).astype(np.float32);c=tone(a[...,:3],o.get('ex',1.));gm=a[...,4]==GL;c[gm]=np.clip(a[...,:3][gm],0,1.1)
    rn=np.random.RandomState(s.seed+50);yy,xx=np.mgrid[0:W,0:W].astype(np.float32)/W
    lx=-1 if o['key'][0]<0 else 1
    d=np.clip(1-np.hypot((xx-(.5-lx*.20))*1.0,(yy-.42)*.95)/.62,0,1);nz=.55*noise(W,4,rn)+.3*noise(W,9,rn)+.15*noise(W,22,rn);d=np.clip(d*1.05+(nz-.5)*.75*(.35+d),0,1)
    A=np.array([x**(1/2.2) for x in hx(o['bg2'])]);B=np.array([x**(1/2.2) for x in hx(o['bg'])]);bg=A+(B-A)*d[...,None]
    ma=bl(m,W/540*.8);c=np.where((m>0)[...,None],c,0);cc=bl(c,W/540*.8)/np.maximum(bl(m,W/540*.8),1e-3)[...,None];c=np.where((m>0)[...,None],c,cc)
    img=bg*(1-ma[...,None])+c*ma[...,None]
    # лінія: глибина різко стрибає
    tt=np.where(m>0,t,t[m>0].max()+.5);k=max(1,W//270);g=np.zeros_like(tt)
    for dx,dy in((k,0),(0,k)):g=np.maximum(g,np.abs(np.roll(tt,(dy,dx),(0,1))-np.roll(tt,(-dy,-dx),(0,1))))
    ln=bl(np.clip((g-.055)/.16,0,1),W/540*1.1);L=img.mean(2);img=img*(1-.50*ln[...,None]*np.clip(1.25-L*.7,0,1)[...,None])
    # тінь від тіла вниз, краї губляться
    vg=np.clip((np.hypot((xx-.5)*1.0,(yy-.44)*1.0)-.36)/.42,0,1)**1.3;img*=(1-.62*vg)[...,None];img*=(1-.35*np.clip((yy-.80)/.2,0,1))[...,None]
    fl=a[...,5:7];fine=a[...,7];fw=a[...,8]
    for f in s.fx:img=f(img,a,W) 
    I=np.zeros((W,W,8),np.float32);I[...,:3]=img;I[...,3:5]=fl;I[...,5]=fw;I[...,6]=fine;I[...,7]=1-m
    return I
def paint(I,seed=1,lv=1.):
    W=I.shape[0];r=subprocess.run(['/tmp/paint',str(seed),str(lv)],input=struct.pack('i',W)+I.astype(np.float32).tobytes(),capture_output=True);assert r.returncode==0,r.stderr;return np.frombuffer(r.stdout,np.float32).reshape(W,W,3).copy()
def shrink(a,n):
    k=a.shape[0]//n;return a[:n*k,:n*k].reshape(n,k,n,k,-1).mean((1,3))
def finish(s,W=720,n=180,lv=1.,mix=.0):
    I=comp(s,W);p=paint(I,s.seed,lv);q=shrink(p,n);b=bl(q,1.1);q=q+(q-b)*.55# різкість мазка
    # фарба: теплі світла, холодні тіні, трохи приглушено, шорсткість полотна
    L=(q*[.3,.55,.15]).sum(2,keepdims=True);q=L+(q-L)*s.o.get('sat',.95);q=np.clip(q,0,1);q=q+np.array([.020,.006,-.022])*(L-.35)*1.4
    q=np.clip((q-.012)*1.03,0,1);rn=np.random.RandomState(s.seed+9);q+=(rn.rand(n,n,1)-.5)*.022;return (np.clip(q,0,1)*255+.5).astype(np.uint8)

def headpos(s,a,W,sp=0):# де на голові (sp 0) чи на тілі (1) лежить кожна точка картинки
    o=s.o;yy,xx=np.mgrid[0:W,0:W].astype(np.float32);u=((xx+.5)/W-.5)*2/o['zoom']+o['cx'];v=-((yy+.5)/W-.5)*2/o['zoom']+o['cy'];d=np.stack([u,v,np.full_like(u,-9.5)],-1);d/=np.linalg.norm(d,axis=-1,keepdims=True);p=np.array([0,0,9.5])+d*a[...,3:4]
    x,y,z=(o['pitch'],o['yaw'],o['roll']) if sp==0 else (0,o['byaw'],0);A,B,C,D,E,G=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    R=np.array([[E*C,E*D*B-G*A,E*D*A+G*B],[G*C,G*D*B+E*A,G*D*A-E*B],[-D,C*B,C*A]]);return p@R
def decal(s,T,x0,x1,y0,y1,col,zmin=.3,sp=0,curve=None):# напис чи знак, що лежить на формі; T маска 0..1
    T=np.asarray(T,np.float32);c=np.array([x**(1/2.2) for x in hx(col)])
    def f(img,a,W):
        p=headpos(s,a,W,sp);x=p[...,0] if curve is None else np.arctan2(p[...,0],p[...,2]-curve[1])*curve[0];u=(x-x0)/(x1-x0)*T.shape[1];v=(y1-p[...,1])/(y1-y0)*T.shape[0]
        ok=(u>=0)&(v>=0)&(u<T.shape[1])&(v<T.shape[0])&(p[...,2]>zmin)&(a[...,3]<50);m=np.where(ok,T[np.clip(v,0,T.shape[0]-1).astype(int),np.clip(u,0,T.shape[1]-1).astype(int)],0)[...,None];L=img.mean(2,keepdims=True)
        a[...,7]=np.where(ok,1,a[...,7]);return img*(1-m)+c*(.45+.7*L)*m
    s.fx.append(f)
