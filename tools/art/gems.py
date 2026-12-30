# Ограновані самоцвіти Відчаю: 56 каменів у п'яти ступенях, від грубого уламка до чистого каменю з іскрами.
#   python3 tools/art/gems.py [аркуш.png] [герой ...]   малює названих героїв (без імен усіх, решту бере з готового аркуша) і пише boss/gem.js (хвилина роботи)
# Аркуш: ряд на героя, у ряду сім самоцвітів по п'ять ступенів поспіль, комірка 56 на 56 (гра показує вдвічі більшою).
# Кожен камінь це опукле тіло з площин, крізь яке йдуть заломлені промені. Обрис від героя, колір і знак від самоцвіту: runes.py.
import sys,math,io,base64,pathlib,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent))
import runes as R
N=56;K=6;S=N*K;C=R.colors();HERO={k:c for c,l in R.ROW.items()for k in l.split()}
U=(np.arange(S)+.5)/S*2-1;X,Y=np.meshgrid(U,-U)
B4=np.tile(np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5,(N//4,N//4))[...,None]
_f=np.fft.rfftfreq(S)[None,:]**2+np.fft.fftfreq(S)[:,None]**2
for k in C:  # бліді кольори трохи насиченіші, інакше камінь сірий
    c=np.array(C[k],float);c/=c.max();C[k]=c**(1+1.6*max(0,.62-(1-c.min()))/.62)
def unit(v):v=np.asarray(v,float);return v/np.linalg.norm(v,axis=-1,keepdims=True)
def noise(r):
    o=np.zeros((S,S));a=1
    for q in(4,8,16,32,64):o+=a*np.asarray(Image.fromarray(r.random((q+1,q+1)).astype('f')).resize((S,S),Image.BICUBIC));a*=.55
    return(o-o.mean())/o.std()
def blur(a,s):return np.fft.irfft2(np.fft.rfft2(a)*np.exp(-2*(np.pi*s)**2*_f),(S,S))
def glyph(k,cx,cy,w,h,th):
    o=R.S;R.S=S
    try:return R.glyph(R.G[k],((cx-w/2+1)/2*S,(1-cy-h/2)/2*S,(cx+w/2+1)/2*S,(1-cy+h/2)/2*S),th*S/2)
    finally:R.S=o
def fin(rgb,al,lv=12):  # до рідного розміру, мала палітра, чорний контур
    a=al.reshape(N,K,N,K).mean((1,3));c=(rgb*al[...,None]).reshape(N,K,N,K,3).mean((1,3))/np.maximum(a,1e-3)[...,None]
    c=np.round((c.clip(0,255)+B4*lv*.8)/lv)*lv;A=a>.5;P=np.pad(A,1);O=(P[:-2,1:-1]|P[2:,1:-1]|P[1:-1,:-2]|P[1:-1,2:])&~A
    o=np.zeros((N,N,4));o[A,:3]=c[A];o[O,:3]=(8,5,9);o[A|O,3]=255;return Image.fromarray(o.clip(0,255).astype('uint8'))
def outline(h,r,j,sc):  # опуклий обрис від героя
    p=(np.array([((x-.5)*2,(.5-y)*2)for x,y in R.SH[h]]));p=(p+r.normal(0,j,p.shape))*sc;q=sorted(map(tuple,p));cr=lambda o,a,b:(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
    def half(q):
        s=[]
        for t in q:
            while len(s)>1 and cr(s[-2],s[-1],t)<=1e-9:s.pop()
            s.append(t)
        return s[:-1]
    return np.array(half(q)+half(q[::-1]))
def rot(ax,ay):
    a,b=math.radians(ax),math.radians(ay);return np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]])@np.array([[math.cos(b),0,math.sin(b)],[0,1,0],[-math.sin(b),0,math.cos(b)]])
def hit(n,d,o,v):  # де промінь входить в опукле тіло й де виходить
    a=v@n.T;z=np.abs(a)<1e-9;b=d-o@n.T;t=np.where(z,np.where(b<0,-np.inf,np.inf),b/np.where(z,1,a));tn=np.where(a<0,t,-np.inf);tx=np.where(a>0,t,np.inf);i=tn.argmax(1);j=tx.argmin(1);r=np.arange(len(o));return tn[r,i],i,tx[r,j],j
LT=unit([-.55,.68,.52])
def env(v):  # темна кімната з кількома вікнами
    l=.05+.22*np.clip(v[...,1]*.5+.5,0,1)**2
    for d,c,p in(((-.6,.62,.5),2.3,14),((.55,.5,.67),.9,18),((-.2,-.75,.63),.55,10),((.8,-.2,.55),.5,16),((-.85,-.1,.5),.8,20),((.1,.95,.3),1.2,22),((.35,-.3,-.88),.5,8),((-.4,.35,-.85),.6,9)):l=l+c*np.clip(v@unit(d),0,1)**p
    return l
def gem(k,L):
    h=HERO[k];r=np.random.default_rng(sum(map(ord,k))*17+3);q=(L-1)/4;l=L-1;col=C[k];sc=(.70,.78,.84,.89,.95)[l];p=outline(h,r,(.085,.05,.02,0,0)[l],sc)
    e=np.roll(p,-1,0)-p;n2=unit(np.stack([e[:,1],-e[:,0]],1));d2=(n2*p).sum(1);PL=[];DD=[];T=[];sn,cs=lambda a:math.sin(math.radians(a)),lambda a:math.cos(math.radians(a))
    def add(n,d,t):PL.append(n);DD.append(d);T.append(t)
    top=(.20,.24,.28,.30,.32)[l]
    for(nx,ny),d in zip(n2,d2):
        a=(38,40,40,42,42)[l]+(r.normal(0,9)if L==1 else 0);add((nx,ny,0),d,0);add((nx*sn(a),ny*sn(a),cs(a)),d*sn(a)+.02,1);add((nx*sn(47),ny*sn(47),-cs(47)),d*sn(47)+.03,2)
        if L>3:add((nx*sn(24),ny*sn(24),cs(24)),d*sn(24)*.80+top*cs(24)*.80,1)
    if L>2:
        for i,v in enumerate(p):m=unit(n2[i]+n2[i-1]);dv=(m*v).sum();add((m[0]*sn(34),m[1]*sn(34),cs(34)),dv*sn(34)*.93+.045,1);add((m[0]*sn(38),m[1]*sn(38),-cs(38)),dv*sn(38)*.9+.04,2)
    add((0,0,1),top,3);add((0,0,-1),.62,2)
    if L<3:  # сколи
        for _ in range(7 if L==1 else 4):w=r.uniform(0,2*math.pi);z=r.uniform(.15,.9);m=unit((math.cos(w),math.sin(w),z));add(m,max((np.array([*v,0.])*m).sum()for v in p)*r.uniform(.76,.93)+.03*z,1)
    M=rot(13,-11);n=np.array(PL,float)@M.T;D=np.array(DD,float);o=np.stack([X.ravel(),Y.ravel(),np.full(S*S,3.)],1);v=np.tile([0.,0,-1.],(S*S,1));tn,i,tx,_=hit(n,D,o,v);A=tn<tx;I=np.where(A)[0]
    P0=o[I]+v[I]*tn[I,None];nn=n[i[I]];eta=1/1.62;c=(-v[I]*nn).sum(1);w=unit(eta*v[I]+(eta*c-np.sqrt(1-eta*eta*(1-c*c)))[:,None]*nn);F=.05+.95*(1-c)**5;ref=v[I]+2*c[:,None]*nn
    out=np.zeros((len(I),3));thr=np.ones(len(I));pos=P0;path=np.zeros(len(I));dens=(1.5,1.75,1.9,2.0,2.1)[l];ab=np.maximum(col,.12)**.66;ab=ab*(1-.16*max(0,(ab@np.array([.3,.6,.1])-.62)/.3))
    for _ in range(6):
        _,_,t,j=hit(n,D,pos,w);t=np.maximum(t,1e-4);pos=pos+w*t[:,None];path+=t;nj=n[j];ca=(w*nj).sum(1);s2=1.62**2*(1-ca*ca);kr=np.where(s2>=1,1,.06+.94*(1-np.sqrt(np.maximum(1-np.minimum(s2,1),0)))**5)
        ex=unit(1.62*w+(np.sqrt(np.maximum(1-s2,0))-1.62*ca)[:,None]*nj);tr=ab[None]**(path*dens)[:,None];out+=tr*(thr*(1-kr)*env(ex))[:,None];thr=thr*kr;w=unit(w-2*ca[:,None]*nj);pos=pos-nj*1e-4
    out+=tr*thr[:,None]*.25;z=out*(.6,.85,1.1,1.5,2.1)[l]*255*1.15;sh=np.clip(nn@LT,0,1);cl=(.62,.36,.10,0,0)[l]
    z=z*(1-cl)+(col[None]*.62+.10)*(.18+.85*sh[:,None])*255*(1+noise(r).ravel()[I][:,None]*.13)*cl  # каламуть і матові злами
    z+=(np.minimum(np.clip(ref@LT,0,1)**38*(.35,.55,.9,1.1,1.2)[l],.5)*255+env(ref)*F*70)[:,None]+col[None]*255*(0,.03,.08,.13,.2)[l]*np.exp(-(P0[:,0]**2+(P0[:,1]+.05)**2)*3.2)[:,None]
    img=np.zeros((S*S,3));img[I]=z;img=img.reshape(S,S,3);am=A.reshape(S,S)*1.;fi=np.full(S*S,-1);fi[I]=i[I];fi=fi.reshape(S,S)
    ed=blur(((fi!=np.roll(fi,3,0))|(fi!=np.roll(fi,3,1)))*am,1.2);img+=ed[...,None]*(col*.55+.45)*255*(.10,.16,.24,.28,.3)[l]
    ctr=M@np.array([0,0,top]);g=glyph(k,ctr[0],ctr[1]+(.08 if h=='pal'else 0),(.62 if h not in('asa','spe','alc')else .50)*sc,(.80 if h!='pal'else .72)*sc,.085 if len(R.G[k])<60 else .072)*am;gl=(.35,.5,.68,.88,1)[l]
    img*=1-(blur(np.roll(np.roll(g,-5,0),-5,1),2)*(1-g)*(.65+.5*max(0,col.min()-.2)))[...,None];core=col*255*1.1+np.array([70,62,40.])*(.3+.7*q)+np.clip(blur(g,4)-.62,0,1)[...,None]*300*(.2+.8*q)
    img=img*(1-g[...,None]*gl)+core.clip(0,255)*(g*gl)[...,None];img+=(blur(g,11)*(1-g)*(.1+.42*q)*am)[...,None]*col*255
    for a,b,z in[(-.50,.62,.15),(.46,-.52,.11),(.56,.40,.10)][:(0,0,0,1,3)[l]]:  # іскри на гранях
        dx,dy=np.abs(X-a*sc),np.abs(Y-b*sc);s=np.maximum(np.clip(1-dx/z,0,1)*(dy<.022),np.clip(1-dy/z,0,1)*(dx<.022))+(np.hypot(dx,dy)<.045);img+=(s.clip(0,1)*am*255)[...,None]
    return fin(img.clip(0,255),am)
if __name__=='__main__':
    a=sys.argv[1:];out=next((x for x in a if x.endswith('.png')),None);H=[x for x in a if x in R.ROW]or list(R.ROW);old=None
    if len(H)<len(R.ROW):old=Image.open(io.BytesIO(base64.b64decode((R.R/'boss/gem.js').read_text().split('base64,')[1].split("'")[0]))).convert('RGBA')
    J=[(k,L)for h in H for k in R.ROW[h].split()for L in range(1,6)]
    with ProcessPoolExecutor()as e:T=list(e.map(gem,*zip(*J),chunksize=4))
    im=Image.new('RGBA',(35*N,len(R.ROW)*N))
    if old:im.paste(old,(0,0))
    for i,t in enumerate(T):im.paste(t,(i%35*N,list(R.ROW).index(H[i//35])*N))
    if out:b=Image.new('RGBA',im.size,(26,22,24,255));b.alpha_composite(im);b.convert('RGB').save(out)
    f=io.BytesIO();im.save(f,'WEBP',lossless=True,quality=100,method=6);(R.R/'boss/gem.js').write_text("gmLoad('data:image/webp;base64,"+base64.b64encode(f.getvalue()).decode()+"')\n");print(len(f.getvalue()))
