import subprocess,math,os,numpy as np
from math import sin,cos,pi
TAU=2*pi
A=lambda *v:np.array(v,float)
def hx(c):c=c.lstrip('#');return [(int(c[i:i+2],16)/255)**1.0 for i in(0,2,4)]
def key(u,*k):
    for i in range(2,len(k),2):
        if u<=k[i]:
            t=(u-k[i-2])/((k[i]-k[i-2]) or 1);t=t*t*(3-2*t);return k[i-1]+(k[i+1]-k[i-1])*t
    return k[-1]
def lerp(a,b,t):return a+(b-a)*t
def nr(v):
    l=np.linalg.norm(v);return v/l if l>1e-9 else A(0,0,1)
def rotz(v,a):c,s=cos(a),sin(a);return A(v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2])
def rotx(v,a):c,s=cos(a),sin(a);return A(v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c)
def roty(v,a):c,s=cos(a),sin(a);return A(v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c)
class F: # система координат: x право, y вперед, z вгору
    def __init__(s,o,R):s.o=np.array(o,float);s.R=np.array(R,float)
    def __call__(s,x,y,z):return s.o+s.R@A(x,y,z)
    def d(s,x,y,z):return s.R@A(x,y,z)
    def sub(s,o,rx=0,ry=0,rz=0):return F(s(*o),s.R@rot(rx,ry,rz))
def rot(rx=0,ry=0,rz=0):
    cx,sx,cy,sy,cz,sz=cos(rx),sin(rx),cos(ry),sin(ry),cos(rz),sin(rz)
    return np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])
def ik(a,b,l1,l2,pole):
    d=b-a;L=np.linalg.norm(d);mx=(l1+l2)*.995
    if L>mx:b=a+d/L*mx;d=b-a;L=mx
    L=max(L,abs(l1-l2)+.01);x=(l1*l1-l2*l2+L*L)/(2*L);h=math.sqrt(max(0,l1*l1-x*x));n=d/L;p=pole-n*np.dot(pole,n);return a+n*x+nr(p)*h,b
class S:
    def __init__(s):s.m=[];s.mi={};s.p=[];s.g=0
    def mat(s,name,c,c2=None,ro=.7,me=0,em=0,bt=0,ba=0,bs=10):
        s.mi[name]=len(s.m);s.m.append(hx(c)+hx(c2 or c)+[ro,me,em,bt,ba,bs])
    def grp(s):s.g+=1;return s.g
    def c(s,a,b,ra,rb,m,k=.03,q=1,n=(0,1,0),op=0,g=None,ty=0):s.p.append([ty,s.g if g is None else g,s.mi[m],op,*a,*b,max(ra,.002),max(rb,.002),k,q,*n])
    def e(s,a,r,m,k=.03,q=1,n=(0,1,0),op=0):s.c(a,a,r,r,m,k,q,n,op)
    def t(s,a,n,R,r,m,k=.02):s.c(a,a,R,r,m,k,1,n,0,None,2)
    def chain(s,pts,r0,r1,m,k=.03,q=1,n=(0,1,0)):
        N=len(pts)-1
        for i in range(N):s.c(pts[i],pts[i+1],lerp(r0,r1,i/N),lerp(r0,r1,(i+1)/N),m,k,q,n)
    def cut(s,a,b,ra,rb,m,k=.02,q=1,n=(0,1,0)):s.c(a,b,ra,rb,m,k,q,n,1)
    def text(s,W,H,ox,oy,sc,yaw):
        # групи мають іти підряд, вирізи після тіл
        P=sorted(s.p,key=lambda p:(p[1],p[3]))
        return f'F {W} {H} {ox} {oy} {sc} {yaw} 0 {len(s.m)} {len(P)}\n'+'\n'.join(' '.join(f'{x:.4f}' for x in m) for m in s.m)+'\n'+'\n'.join(' '.join(str(int(x)) if i<4 else f'{x:.4f}' for i,x in enumerate(p)) for p in P)+'\n'
D2=os.environ.get('D2')# вигляд у дусі Diablo 2: малює rmd.c, без сходинок кольору
def RMD(n):
    if not D2:return '/home/claude/boss/'+n
    b='/tmp/rmd'
    if not os.path.exists(b):subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-o',b,os.path.dirname(os.path.abspath(__file__))+'/rmd.c','-lm'])
    return b
class R:
    def __init__(s,ss=2):s.p=subprocess.Popen([RMD('rm'),str(ss)],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
    def go(s,t,W,H):
        s.p.stdin.write(t.encode());s.p.stdin.flush();return np.frombuffer(s.p.stdout.read(W*H*4),np.uint8).reshape(H,W,4).copy()
BY=np.array([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]).reshape(4,4)
def finish(im): # темний контур і сходинки кольору, як у решти гри
    a=im[...,3]>0;H,W=a.shape
    if D2:
        p=np.pad(a,1);r=p[1:-1,2:]&p[2:,1:-1];o=im.copy();o[...,:3]=(im[...,:3]*np.where(~r,.72,1.)[...,None]).astype(np.uint8);return o
    p=np.pad(a,1);r=p[1:-1,2:]&p[2:,1:-1];l=p[1:-1,:-2]&p[:-2,1:-1];e=np.where(~r,.42,np.where(~l,.66,1.));c=im[...,:3].astype(float)*e[...,None]
    b=np.tile(BY,(H//4+1,W//4+1))[:H,:W];c=np.clip(np.round((c+(b[...,None]-7.5)*.55)/7)*7,0,255);o=im.copy();o[...,:3]=c;return o
# --- скелет: усі рухи задані цілями рук і ніг, суглоби рахуються самі ---
def noise(i,j=0):
    x=sin(i*127.1+j*311.7)*43758.5453;return x-math.floor(x)
