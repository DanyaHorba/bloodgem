# Спільне для появ і смертей босів: ті самі моделі, що в бою, лише з новими позами, частинами й речами.
# Модель нижче рівня землі ховається (мітка G), тож постать може виринати й тонути по-справжньому.
import os,sys,subprocess
H=os.path.dirname(os.path.abspath(__file__));A_=os.path.dirname(H);sys.path[:0]=[A_,A_+'/d2']
import types;sys.modules.setdefault('cv2',types.ModuleType('cv2'))
import rig,numpy as np
from rig import *
from math import *
B='/tmp/arise_'
def tool(n):# малювальник із мітки: rm (акти I, II), rm3 (III, V), rmd (IV)
    b=B+n
    if not os.path.exists(b) or os.path.getmtime(b)<os.path.getmtime(A_+f'/{n}.c'):
        t=open(A_+f'/{n}.c').read();k='V q=sub(o0,mul(V_dir,t));const P*p=&pr[mi]';assert k in t
        t=t.replace(k,'V q=sub(o0,mul(V_dir,t));if(tag[0]==\'G\'&&q.z<.03f*(vn(v3(q.x*5,q.y*5,3))-.5f))continue;const P*p=&pr[mi]').replace('#define NM 96','#define NM 160').replace('2048','6000')
        open(b+'.c','w').write(t);subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-o',b,b+'.c','-lm'])
    return b
class RR(rig.R):
    def __init__(s,n,ss=2):s.p=subprocess.Popen([tool(n),str(ss)],stdin=subprocess.PIPE,stdout=subprocess.PIPE);s.d2=n=='rmd'
    def img(s,S_,W,Hh,oy,sc,yaw,clip):
        t=S_.text(W,Hh,W/2,oy,sc,yaw)
        if clip:t='G'+t[1:]
        im=s.go(t,W,Hh);o=rig.D2;rig.D2='1' if s.d2 else None
        try:return rig.finish(im)
        finally:rig.D2=o
def sm(x):x=max(0,min(1,x));return x*x*(3-2*x)
def seg(u,a,b):return sm((u-a)/(b-a))
def posed(mod,d,f,*a):# модель із власною позою замість готового руху
    o=mod.pose;mod.pose=lambda *z,**k:d
    try:return f(*a)
    finally:mod.pose=o
def cp(d):return {k:(v.copy() if hasattr(v,'copy') else v) for k,v in d.items()}
def mixd(a,b,t):return {k:(a[k]+(b[k]-a[k])*t) for k in a}
def g_of(p):return p[1]
def ends(p):return A(*p[4:7]),A(*p[7:10])
def cen(L):c=[(A(*p[4:7])+A(*p[7:10]))/2 for p in L];return sum(c)/len(c)
def D(s,f,sel=None):
    for p in s.p:
        if sel and not sel(p):continue
        a,b=ends(p);p[4:7]=list(f(a));p[7:10]=list(f(b))
    return s
def rigid(L,R,piv,o=(0,0,0)):# жорсткий поворот шматка разом із площинами
    R=np.asarray(R);piv=A(*piv);o=A(*o)
    for p in L:
        for i in(4,7):p[i:i+3]=list(R@(A(*p[i:i+3])-piv)+piv+o)
        p[14:17]=list(R@A(*p[14:17]))
def groups(s):
    G={}
    for p in s.p:G.setdefault(p[1],[]).append(p)
    return G
def has(s,p,*m):return any(s.mi.get(k)==p[2] for k in m)
def drop(s,f):s.p=[p for p in s.p if not f(p)]
def tint(s,m,c,t,c2=None):
    for k in ([m] if isinstance(m,str) else m):
        if k not in s.mi:continue
        r=s.m[s.mi[k]];a=hx(c);b=hx(c2 or c)
        for i in range(3):r[i]+=(a[i]-r[i])*t;r[3+i]+=(b[i]-r[3+i])*t
def glow(s,m,k):
    for n in ([m] if isinstance(m,str) else m):
        if n in s.mi:s.m[s.mi[n]][8]*=k
def bend(p,z0,h,ang,y0=0):
    q=sm((p[2]-z0)/h)*ang
    if not q:return p
    y,z=p[1]-y0,p[2]-z0;return A(p[0],y0+y*cos(q)+z*sin(q),z0+z*cos(q)-y*sin(q))
def spl(P,n):
    o=[];N=len(P)
    for i in range(N-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(N-1,i+2)]
        for j in range(n):t=j/n;o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[P[-1]]
def leafp(s,a,d,L,w,m,q=.2):d=nr(d);n=nr(np.cross(d,A(.3,.2,.9)));s.c(a,a+d*L*.5,w*.35,w,m,.0,q,n);s.c(a+d*L*.5,a+d*L,w,w*.12,m,.0,q,n)

def raxis(v,a):# поворот навколо осі
    v=nr(A(*v));c,s=cos(a),sin(a);K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)*c+s*K+(1-c)*np.outer(v,v)
def topple(L,t,o=(0,0),sd=0,zf=0.,lay=1,h=0):# шматок падає й лягає: t 0..1, o куди відлітає, h підскок
    if t<=0 or not L:return
    E=[e for p in L for e in ends(p)];c=sum(E)/len(E);far=max(E,key=lambda e:np.linalg.norm(e-c));ax=far-c;l=np.linalg.norm(ax);z0=min(min(p[6]-p[10],p[9]-p[11]) for p in L)
    f=min(1,t*1.12);Rm=np.eye(3)
    if l>.05 and lay:
        ax=ax/l;hz=A(ax[0]+.3*cos(sd*2.3),ax[1]+.3*sin(sd*1.7),0);hz=nr(hz);n=np.cross(ax,hz);an=math.acos(max(-1,min(1,float(np.dot(ax,hz)))))
        if np.linalg.norm(n)>1e-4:Rm=raxis(n,an*f*f)
    Rm=raxis((.2*cos(sd),.2*sin(sd),1),f*(1.6*noise(sd,3)-.8))@Rm
    rigid(L,Rm,c);z1=min(min(p[6]-p[10],p[9]-p[11]) for p in L);k=t*t;zt=z0*(1-k)+zf*k+h*sin(pi*min(1,t))*(1-k*.0)-z1
    for p in L:
        for i in(4,7):p[i]+=o[0]*t;p[i+1]+=o[1]*t;p[i+2]+=zt
def ash(im,W2,oy,sc,k,top,bot,sd=1,c=((255,214,120),(222,92,30),(70,40,34))):# розсипається згори донизу: k 0..1
    h,w=im.shape[:2];Y,X=np.mgrid[0:h,0:w];r=np.random.default_rng(sd);n=np.zeros((h,w))
    for s_,a in((14,.5),(6,.3),(3,.2)):
        g=r.random((h//s_+3,w//s_+3));fy,fx=Y/s_,X/s_;iy,ix=fy.astype(int),fx.astype(int);u,v=fx-ix,fy-iy;u=u*u*(3-2*u);v=v*v*(3-2*v)
        n+=a*((g[iy,ix]*(1-u)+g[iy,ix+1]*u)*(1-v)+(g[iy+1,ix]*(1-u)+g[iy+1,ix+1]*u)*v)
    z=(oy-Y)/sc;q=(top-z)/(top-bot)*.72+n*.56-k*1.3
    a=im[...,3]>0;im=im.copy();im[a&(q<0),3]=0;m=a&(q>=0)
    for lo,hi,cc in((0,.02,c[0]),(.02,.05,c[1]),(.05,.12,c[2])):
        e=m&(q>=lo)&(q<hi)
        if k>0:im[e,:3]=(im[e,:3]*.25+np.array(cc)*.75).astype(np.uint8)
    e=m&(q>=.12)&(q<.34)
    if k>0:im[e,:3]=(im[e,:3]*.55+np.array((58,52,50))*.45*(im[e,:3].mean(1,keepdims=True)/90)).clip(0,255).astype(np.uint8)
    return im
