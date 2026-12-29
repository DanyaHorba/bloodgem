# Напис Vesperith для меню: літери складено з кованих клинків, Т це меч. Власний малюнок, шрифту тут немає.
#   python3 tools/art/menu/title.py [перегляд.png]   пише src/title_art.js
import sys,math,io,base64,pathlib
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
rng=np.random.default_rng(7)
U=2.25;SS=3                       # пікселів на одиницю, запас для згладжування
def bez(P,t):
    P=np.array(P,float)
    while len(P)>1:P=[(1-t)*P[i]+t*P[i+1] for i in range(len(P)-1)];P=np.array(P)
    return P[0]
def blade(P,W,n=40,rough=.5,seed=0):   # крива P, ширина W уздовж неї
    ts=np.linspace(0,1,n);C=np.array([bez(P,t) for t in ts]);D=np.gradient(C,axis=0);D/=np.linalg.norm(D,axis=1)[:,None]+1e-9
    w=np.interp(ts,np.linspace(0,1,len(W)),W)/2;r=np.random.default_rng(seed+int(abs(C.sum())*7)%9973)
    j=lambda:nd.gaussian_filter1d(r.normal(0,1,n),1.1)*rough*np.minimum(1,w/3)
    N=np.stack([-D[:,1],D[:,0]],1);return np.concatenate([C+N*(w+j())[:,None],(C-N*(w+j())[:,None])[::-1]])
def stem(x,a=0,b=100,w=17,top=(-13,12),bot=(-12,13),spike=0,lean=0):
    L=[blade([(x+lean,a-2),(x+lean*.4,(a+b)/2),(x,b+1)],[w*1.18,w*.98,w*.86,w*.98,w*1.2])]
    if top:L+=[blade([(x+lean+top[0]-4,a-7),(x+lean+top[0]*.3,a+4),(x+lean+top[1]+3,a+1)],[0,6.5,9,7,0])]
    if bot:L+=[blade([(x+bot[0]-3,b+3),(x,b-4),(x+bot[1]+4,b+5)],[0,7,9,7,0])]
    if spike:L+=[blade([(x+1,b-14),(x+2,b+spike*.4),(x-4,b+spike)],[w*.95,w*.8,w*.42,0])]
    return L
def V():
    return [blade([(4,-26),(22,38),(47,122)],[25,24,21,15,0]),blade([(82,-22),(70,34),(46,120)],[13,13,13,11,0]),
            blade([(-18,-34),(6,-18),(27,-25)],[0,9,12,8,0]),blade([(64,-29),(82,-17),(104,-33)],[0,8,10,7,0])]
def E(low=0):
    return stem(12,w=18,bot=None,spike=0)+[blade([(6,4),(34,3),(52,-13)],[8,13,11,7,0]),blade([(47,-2),(46,8),(41,19)],[8,6,3,0]),
            blade([(14,49),(30,49),(43,42)],[9,10,8,0]),blade([(39,37),(39,48),(36,60)],[0,6,6,0]),
            blade([(4,97),(34,99),(56,84)],[8,14,12,8,0]),blade([(-6,104),(8,95),(20,97)],[0,8,8,4])]
def S():
    return [blade([(52,16),(44,-6),(20,-4),(5,8),(8,30),(26,46)],[0,9,13,17,18,17]),blade([(14,34),(34,50),(52,66),(46,92),(22,106),(0,88)],[15,19,20,17,12,0]),
            blade([(50,-9),(50,8),(45,26)],[0,9,7,0]),blade([(5,76),(4,92),(-5,110)],[0,8,9,0])]
def Pp():
    return stem(12,w=18,bot=(-12,8),spike=46)+[blade([(8,3),(46,-10),(66,26),(44,62),(14,55)],[9,14,19,17,11,5])]
def Rr():
    return stem(12,w=18)+[blade([(8,3),(46,-10),(64,24),(42,58),(14,51)],[9,14,18,16,11,5]),blade([(24,50),(44,66),(48,100),(74,122)],[11,17,17,12,0])]
def I():
    return stem(10,w=18)+[blade([(-7,53),(9,47),(26,55)],[0,6,8,6,0])]
def Tt():   # меч: навершя, руків'я, гарда замість перекладини, лезо
    r=[blade([(0,-6),(0,60),(0,146)],[19,18.5,17.5,16,13,0],rough=.35),blade([(-47,7),(-20,-10),(0,-6),(20,-10),(47,7)],[0,9,12,13,12,9,0],rough=.3),
       blade([(0,-40),(0,-8)],[9,8,9],rough=.2)]
    a=np.linspace(0,2*math.pi,26);r.append(np.stack([np.cos(a)*8.6,-47+np.sin(a)*8.6],1));return r
def H():
    return stem(12,w=18)+stem(60,w=17,spike=58,bot=(-9,11))+[blade([(14,53),(36,45),(62,50)],[10,10,9,11])]+[blade([(60,2),(72,-10),(88,-24)],[12,9,0])]
WORD=[(V,0,1.0),(E,86,1),(S,148,1),(Pp,212,1),(E,283,1),(Rr,346,1),(I,424,1),(Tt,480,1),(H,522,1)]
ox,oy=30,66;Wd,Hd=660,246
w,h=int(Wd*U),int(Hd*U)
def mask(shapes):
    im=Image.new('L',(w*SS,h*SS));d=ImageDraw.Draw(im)
    for p in shapes:d.polygon([((x+ox)*U*SS,(y+oy)*U*SS) for x,y in p],fill=255)
    return np.asarray(im.resize((w,h),Image.BOX),float)/255
def noise(sc,o=4,seed=0):
    r=np.random.default_rng(seed);a=np.zeros((h,w));amp=1;t=0
    for k in range(o):
        g=r.random((int(h/sc)+3,int(w/sc)+3));z=nd.zoom(g,(h/(g.shape[0]-2),w/(g.shape[1]-2)),order=1)[:h,:w];a+=z*amp;t+=amp;amp*=.5;sc=max(1.2,sc/2)
    return a/t
letters=[mask([p+np.array([dx,0]) for p in f()]) for f,dx,_ in WORD]
yy,xx=np.mgrid[0:h,0:w]
H_=np.zeros((h,w));M=np.zeros((h,w));sw=np.zeros((h,w))
chip=(noise(5,3,3)-.5)*2.6
for i,m in enumerate(letters):
    d=nd.distance_transform_edt(m>.5);dd=np.maximum(0,d+chip*(d<9));mx=np.minimum(dd,15)
    ht=mx*1.15+np.minimum(dd,4)*.8                      # грань, що сходиться до ребра, як у куваного клинка
    ht=nd.gaussian_filter(ht,.8)
    up=m*1.0
    if WORD[i][0] is Tt:sw=np.maximum(sw,m)
    H_=np.where(ht*up>H_,ht*up,H_);M=np.maximum(M,m)
n1=noise(16,4,11);n2=noise(4,2,12);H_=H_+(n1-.5)*3.4+(n2-.5)*1.1
# тріщини, крізь які видно жар
def ridge(sc,seed,wd):return np.clip(1-np.abs(noise(sc,3,seed)-.5)/wd,0,1)
y0=(oy)*U;y1=(oy+100)*U;v=(yy-y0)/(y1-y0)
crk=np.maximum(ridge(40,21,.020),ridge(26,25,.012)*np.clip((noise(40,2,26)-.5)*8,0,1))*np.clip((noise(60,2,27)-.40)*7,0,1)*np.clip((v-.16)*1.8,0,1)*(1-sw)*(nd.distance_transform_edt(M>.5)>1.5)
H_-=crk*5
gy,gx=np.gradient(H_);nz=1/np.sqrt(gx*gx+gy*gy+1);nx=-gx*nz;ny=-gy*nz
def lam(d,p=1):
    d=np.array(d,float);d/=np.linalg.norm(d);return np.clip(nx*d[0]+ny*d[1]+nz*d[2],0,None)**p
top=lam((-.45,-.75,.5));low=lam((.05,.95,.32));sky=lam((.6,-.5,.4))
sp=lam((-.35,-.6,.75),26)
r1=noise(26,4,31);rust=np.clip((r1-.46)*5,0,1)
# залізо кольору крові: угорі світле холодне ребро, унизу розжарене
base=np.stack([.50+r1*.24,.085+r1*.06,.075+r1*.04],-1);iron=np.stack([.40+r1*.18,.37+r1*.17,.38+r1*.16],-1)
k=np.clip(rust*.55+.45,0,1)[...,None];alb=base*k+iron*.55*(1-k);swk=sw[...,None];alb=alb*(1-swk)+(np.stack([.56+r1*.2,.55+r1*.2,.60+r1*.18],-1))*swk
hilt=(sw>.5)&(yy<(oy+4)*U);alb[hilt]=np.array([.50,.36,.17])*(.7+.6*r1[hilt][:,None]);gr=(sw>.5)&(yy<(oy-13)*U)&(yy>(oy-38)*U);alb[gr]=np.array([.26,.10,.07])*(.6+.9*((((yy+xx*.6)/7)%1)[gr][:,None]>.32))
gem=np.hypot(xx-(480+ox)*U,yy-(oy-47)*U)<4.4*U;alb[gem]=[1.15,.06,.08]
heat=np.clip((v-.34)/.75,0,1)**1.5
L=top[...,None]*np.array([1.45,1.28,1.18])+sky[...,None]*np.array([.30,.32,.46])+low[...,None]*np.array([1.9,.74,.22])*(.22+1.35*heat[...,None])+.10
C=alb*L+sp[...,None]*np.array([.75,.62,.55])*(.35+.65*(1-rust[...,None]))*(1-.5*heat[...,None])
C*=1.24*(1-.34*np.clip((v-.15)*1.2,0,.75))[...,None]
ed=nd.distance_transform_edt(M>.5);C*=np.clip(.45+ed/3.2,0,1)[...,None]
hot=np.clip(crk*1.1,0,1);hc=np.stack([np.ones_like(hot),.25+hot*.62,.04+hot*.38],-1);C=C*(1-hot[...,None])+hc*hot[...,None]*1.05
# чорний контур і тінь під літерами
out=nd.gaussian_filter((nd.distance_transform_edt(M<=.5)<4.6).astype(float),.7);sh=nd.shift(nd.gaussian_filter((nd.distance_transform_edt(M<=.5)<4).astype(float),2.2),(7,3),order=1)*.85
A=np.clip(np.maximum(np.maximum(M,out),sh),0,1);C=np.clip(C,0,1)*M[...,None]+np.array([.02,.006,.008])*(1-M[...,None])
gr_=rng.normal(0,.012,(h,w,1));rgb=np.clip(C+gr_*M[...,None],0,1)
q=22.;bay=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.47;rgb=np.clip(np.round(rgb*q+bay[yy%4,xx%4][...,None]*.8)/q,0,1)
img=Image.fromarray((np.dstack([rgb,A])*255).round().astype('uint8'),'RGBA')
# жар: окремий шар, що дихає
e=np.clip(hot*1.0+M*np.clip((v-.62)/.5,0,1)**2*.55*(low>.2),0,1);em=nd.gaussian_filter(e,1)*.8+nd.gaussian_filter(hot,5)*.9
glow=Image.fromarray((np.dstack([np.ones((h,w)),.42+.3*np.clip(em,0,1),.10+0*em,np.clip(em,0,1)*M])*255).round().astype('uint8'),'RGBA')
R=pathlib.Path(__file__).resolve().parents[3]
def enc(i,**k):
    b=io.BytesIO();i.save(b,'WEBP',method=6,**k);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
a=enc(img,quality=86,alpha_quality=90);g2=enc(glow.resize((w//2,h//2),Image.BOX),quality=60,alpha_quality=70)
js='// Напис Vesperith: малює tools/art/menu/title.py, руками не правити. k літери, g жар; y0, y1 верх і низ рядка, u пікселів на одиницю.\nconst NTL={w:%d,h:%d,y0:%d,y1:%d,k:"%s",g:"%s"};\n'%(w,h,y0,y1,a,g2)
if len(sys.argv)<3:(R/'src/title_art.js').write_text(js,encoding='utf-8')
if len(sys.argv)>1:
    b=Image.new('RGBA',(w,h),(26,10,10,255));b.alpha_composite(img);b.convert('RGB').save(sys.argv[1])
print(w,h,len(a),len(g2))
