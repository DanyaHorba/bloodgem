# Нові бойові пози босів для src/duel.js. Дописуються в готовий аркуш боса, тож гра малює їх, як звичайні.
# python3 duel.py pv mb1 [рух]  перегляд у /tmp/duel.png;  python3 duel.py sheet mb1 ...  переписує boss/*.js
from kit import *
import re,json,io,base64
from multiprocessing import Pool
from PIL import Image
import b1,b2
BD=os.path.join(A_,'..','..','boss/')
def bare(s):# Лісник без сокири
    L=[p for p in s.p if has(s,p,'iron','edge','rope') and p[6]>-9]
    Ax={g_of(p) for p in s.p if has(s,p,'iron','edge')};gi=Ax|{min(Ax)-1};drop(s,lambda p:g_of(p) in gi);return s
def mb1(w,i,n):
    d=b1.pose('idle',0);u=i/max(1,n-1);ph=i/n*TAU;q=lambda *k:key(u,*k)
    if w=='tug':# сокира в землі: смикає обома руками
        k=.5-.5*cos(ph);d.update(z=lerp(.66,.60,k),le=lerp(.95,.30,k),hp=lerp(.25,-.55,k),jaw=.1+.5*k,hr=A(.16,.86,.66),hl=A(-.06,.80,.80),ax=nr(A(-.10,.50,-.86)),fr=A(.34,.20,0),fl=A(-.34,-.22,0),gl=.5+.5*k,sw=.1*k)
    if w=='sl':# розмах упоперек: справа наліво; навпаки той самий рух задом наперед
        t=q(0,0,.34,.0,.72,1,1,1.12);a=lerp(-1.9,1.55,t);r=.74;d.update(tw=lerp(-.55,.62,t),z=.80,le=.46,hr=A(sin(-a)*r*.9+.12,max(.12,cos(a)*r)+.06,.88+.05*sin(pi*t)),ax=nr(A(sin(-a+.15),cos(a-.15)+.02,.02)),hl=A(-.60+.2*t,lerp(.50,-.05,t),.72),fr=A(.30,lerp(-.10,.26,t),0),fl=A(-.30,lerp(.28,-.14,t),0),hp=-.2,jaw=.35,sw=lerp(.10,-.10,t),gl=1.1)
    if w=='run':# роги вперед
        s_,c_=sin(ph),cos(ph);ft=lambda p:A(0,sin(p)*.50,max(0,cos(p))*.30);d.update(z=.70+.05*abs(c_),le=1.18,hp=1.02,jaw=.3,hr=A(.66,-.22-.12*s_,.62),hl=A(-.66,-.18+.12*s_,.58),ax=nr(A(.10,-.80,.35)),fr=A(.22,.08,0)+ft(ph),fl=A(-.22,.08,0)+ft(ph+pi),sw=.34+.05*s_,tw=.08*s_,gl=1.2)
    if w=='jam':# роги застрягли в камені: впирається й крутить головою
        s_=sin(ph);d.update(z=.66,le=1.16+.05*s_,hp=.98,hy=.16*s_,ro=.05*s_,jaw=.55,hr=A(.52,.72,.86+.05*s_),hl=A(-.50,.76,.90-.05*s_),ax=nr(A(.75,-.15,-.55)),fr=A(.30,-.36+.10*max(0,s_),.06*max(0,s_)),fl=A(-.30,-.20-.10*max(0,-s_),.06*max(0,-s_)),sw=.06*s_,tw=.06*s_,gl=.6)
    if w in('bw','bp'):
        d=b1.pose('walk' if w=='bw' else 'idle',i/n if w=='bw' else 0);d['hr']=A(.52,.34,.56)
        if w=='bw':d['hr']=d['hr']+A(0,-sin(ph)*.24,.02)
        else:# удар порожньою лапою
            d.update(hl=A(q(0,-.62,.45,-.74,.7,-.05,1,-.30),q(0,.40,.45,-.25,.7,.90,1,.62),q(0,.34,.45,1.20,.7,.62,1,.42)),tw=q(0,0,.45,.42,.7,-.45,1,-.2),le=q(0,.42,.45,.22,.7,.72,1,.55),jaw=.4,hp=-.2)
    s=posed(b1,d,b1.build,'walk' if w in('bw','run') else 'idle',i/n if w in('bw','run') else 0)
    return bare(s) if w in('bw','bp') else s
def axe(w,i,n):# сокира летить, крутячись пласком
    s=posed(b1,dict(b1.pose('idle',0),ax=A(0,1,0),hr=A(.3,.5,.8)),b1.build,'idle',0);Ax={g_of(p) for p in s.p if has(s,p,'iron','edge')};gi=Ax|{min(Ax)-1};drop(s,lambda p:g_of(p) not in gi)
    c=cen([p for p in s.p if has(s,p,'iron')]);R_=rot(.16,0,i/n*TAU)@rot(0,1.25,0);rigid(s.p,R_,c,A(0,0,.55)-c);return s
def thorn(w,i,n):# колюча плетениця, що лишилася від коріння
    s=b1.S();s.mat('bark','#4a3826','#281c12',.9,0,0,1,.02,26);s.mat('tip','#b09a68','#6a5430',.6,0,0,1,.006,30);s.mat('moss','#55682a','#2c3a18',.95,0,0,6,.012,20)
    for j in range(5):
        a=j*1.26+i*.7;r=.34+.16*noise(j,i);P=[A(cos(a)*r,sin(a)*r,-.05),A(cos(a+.5)*r*.8,sin(a+.5)*r*.8,.24+.16*noise(j,i+3)),A(cos(a+1.3)*r*.5,sin(a+1.3)*r*.5,.30+.2*noise(j,i+5)),A(cos(a+2.4)*r,sin(a+2.4)*r,.08),A(cos(a+2.8)*r*1.2,sin(a+2.8)*r*1.2,-.05)];Q=spl(P,3);s.grp();s.chain(Q,.052,.030,'bark',.02)
        for m,v in enumerate(Q[1:-1]):o=nr(A(sin(m*2.1+j),cos(m*1.7+j),.75));s.c(v,v+o*.15,.022,.003,'tip' if m%2 else 'bark',.006)
        if j%2:s.e(Q[5]+A(0,0,.03),.05,'moss',.03)
    return s
def arm(w,i,n):# відпала рука Костоправа: повзе на пальцях, передпліччя тягнеться ззаду
    s=S();s.mat('bone','#c0b48e','#857450',.55,0,0,2,.007,24);s.mat('boned','#9a8a66','#5c4e34',.7,0,0,2,.008,24);s.mat('robe','#33274a','#181026',.95,0,0,4,.018,18);s.mat('gold','#a8843a','#5c4420',.4,1,0,0,0,10);s.mat('edge','#d0d4dc','#a8acb8',.3,1,0,0,0,10)
    u=i/max(1,n-1);ph=i/n*TAU;up=0;k=0;fl=0
    if w=='walk':up=.05*abs(sin(ph));k=sin(ph)
    if w=='idle':k=.25*sin(ph)
    if w=='atk':up=key(u,0,0,.45,.34,.7,.02,1,0);k=key(u,0,0,.45,-1.2,.7,1.3,1,.4)
    if w=='die':fl=u
    z=.20+up;H=A(0,.20+.10*k*(w=='walk'),z*(1-fl)+.05*fl);W_=A(0,-.06,z*.9*(1-fl)+.05*fl+up*.5);E_=A(.05*k,-.62,.10*(1-fl)+.05*fl+(.10*abs(k) if w=='walk' else 0))
    s.grp();s.c(W_+A(.03,0,0),E_+A(.05,0,.02),.045,.055,'bone',.01);s.c(W_-A(.035,0,0),E_-A(.045,0,.01),.036,.046,'boned',.01);s.e(E_,.085,'bone',.03);s.e(E_+A(.05,-.05,.02),.06,'boned',.03);s.t(lerp(W_,E_,.35),nr(W_-E_),.075,.02,'gold',.008)
    s.grp()
    for j in range(5):a=j*1.25;b=E_+A(cos(a)*.05,-.04,sin(a)*.05);s.chain([b,b+A(cos(a)*.06,-.12,-.04+.02*k),b+A(cos(a)*.09,-.24-.06*noise(j),-.12+.02*j)],.05,.02,'robe',.03)
    s.grp();s.e(W_,.07,'bone',.03);s.c(W_,H,.062,.085,'bone',.03)
    for j in range(5):
        q=(j-2)/2;g=sin(ph+j*1.9) if w=='walk' else k*.6;s.grp();b=H+A(q*.10,.05-.03*abs(q),0);r=.26+.05*(1-abs(q));kn=b+A(q*.10,r*.55,.16*(1-fl)+.05*max(0,g));t=b+A(q*.20,r+.10*g,-H[2]+.015+(.12*max(0,g) if w=='walk' else 0)+(up if w=='atk' else 0));t[2]=max(.015,t[2]) if w!='atk' else max(.015,t[2])
        s.c(b,kn,.036,.028,'bone',.01);s.e(kn,.036,'boned',.012);s.c(kn,lerp(kn,t,.6),.027,.022,'bone',.01);s.c(lerp(kn,t,.6),t,.022,.005,'edge',.006)
    return s
# рух: (модель, кадрів, боків)
MV={'mb1':dict(tug=(mb1,4,5),sl=(mb1,7,5),run=(mb1,6,5),jam=(mb1,4,5),bw=(mb1,8,5),bp=(mb1,6,5),axe=(axe,8,1),thn=(thorn,4,1)),
 'arm2':dict(idle=(arm,4,5),walk=(arm,6,5),atk=(arm,6,5),die=(arm,4,5))}
SC=dict(mb1=67,arm2=62);DR=(0,1,2,6,7);RD=None
def shot(a):
    global RD
    RD=RD or RR('rm',2);k,w,i,d,cl=a;f,n,_=MV[k][w];sc=SC[k];W=int(sc*6);oy=int(W*.66);im=RD.img(f(w,i,n),W,W,oy,sc,d*pi/4,cl);y,x=np.where(im[...,3]>0);x0,x1,y0,y1=x.min(),x.max()+1,y.min(),y.max()+1
    assert x0>0 and y0>0 and x1<W and y1<W,a
    return w,i,d,im[y0:y1,x0:x1],int(x0-W//2),int(y0-oy)
if __name__=='__main__':
    tool('rm');m=sys.argv[1]
    if m=='pv':
        k=sys.argv[2];ws=sys.argv[3].split(',') if len(sys.argv)>3 else list(MV[k]);rows=[]
        with Pool(4) as p:F=p.map(shot,[(k,w,i,d,1) for w in ws for d in ((1,) if MV[k][w][2]>1 else (0,)) for i in range(MV[k][w][1])]+[(k,w,MV[k][w][1]//2,d,1) for w in ws if MV[k][w][2]>1 for d in(0,2,6,7)],chunksize=1)
        C=Image.new('RGB',(230*12,230*len(ws)),(62,56,46));X={w:0 for w in ws}
        for w,i,d,q,ox,oy in F:im=Image.fromarray(q);C.paste(im,(X[w]*(230 if k=='mb1' else 130)+115+ox,ws.index(w)*230+185+oy),im);X[w]+=1
        C.save('/tmp/duel.png');sys.exit()
    for k in sys.argv[2:]:
        with Pool(4) as p:F=p.map(shot,[(k,w,i,d,1) for w,(f,n,c) in MV[k].items() for i in range(n) for d in DR[:c]],chunksize=1)
        fn=BD+k+'.js';M={};al=[]
        if k!='arm2':
            m_=re.match(r"bossSet\('\w+',(\{.*?\}),'data:image/webp;base64,([^']+)'",open(fn).read());M0=json.loads(m_[1]);im=Image.open(io.BytesIO(base64.b64decode(m_[2]))).convert('RGBA');al=[(c,im.crop((v[0],v[1],v[0]+v[2],v[1]+v[3])),v[4],v[5]) for c,v in M0.items() if not re.match('(%s)\\d'%'|'.join(MV[k]),c)]
        al+=[(f'{w}{i}_{d}',Image.fromarray(q),ox,oy) for w,i,d,q,ox,oy in F];al.sort(key=lambda f:-f[1].height);AW=2400 if k!='arm2' else 1000;x=y=h=0
        for c,q,ox,oy in al:
            if x+q.width+1>AW:x=0;y+=h+1;h=0
            M[c]=[x,y,q.width,q.height,ox,oy];x+=q.width+1;h=max(h,q.height)
        O=Image.new('RGBA',(AW,y+h+1))
        for c,q,_,_ in al:O.paste(q,tuple(M[c][:2]))
        if k=='arm2':# гра чекає від істоти 8 кадрів кожного руху
            M={f'{a}{i}_{d}':M[f'{w}{i*MV[k][w][1]//n}_{d}'] for a,w,n in(('idle','idle',8),('walk','walk',8),('atk','atk',8),('cast','atk',8),('die','die',7)) for i in range(n) for d in DR}
        b=io.BytesIO();O.save(b,'WEBP',quality=84,alpha_quality=100,method=6);print(k,O.size,len(b.getvalue())*4//3//1024,'КБ')
        open(fn,'w').write("bossSet('%s',%s,'data:image/webp;base64,%s');\n"%(k,json.dumps(M,separators=(',',':')),base64.b64encode(b.getvalue()).decode()))
