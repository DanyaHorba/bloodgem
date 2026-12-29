# Напис Vesperith у меню: самі многокутники, скол, рельєф і світло, потім клітинки того ж зерна, що й вогонь довкола них.
#   python3 tools/art/menu/title.py [A|B|C] [перегляд.png]   пише src/title_art.js; з переглядом лише картинку
# A розпечений камінь (вибрано 29 грудня), B сталь і кров, C попіл і жар: лишені, якщо Даня захоче змінити.
import sys,base64,io,json,pathlib
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
ar=sys.argv[1:];ST=ar.pop(0) if ar and ar[0] in 'ABC' else 'A';R=pathlib.Path(__file__).resolve().parents[3]
W,H=382,142;SS=4;w,h=W*SS,H*SS
def bez(P,t):
    P=np.array(P,float)
    while len(P)>1:P=(1-t)*P[:-1]+t*P[1:]
    return P[0]
def blade(P,Wd,n=40):
    ts=np.linspace(0,1,n);C=np.array([bez(P,t) for t in ts]);D=np.gradient(C,axis=0);D/=np.linalg.norm(D,axis=1)[:,None]+1e-9;q=np.interp(ts,np.linspace(0,1,len(Wd)),Wd)/2;N=np.stack([-D[:,1],D[:,0]],1)
    return np.concatenate([C+N*q[:,None],(C-N*q[:,None])[::-1]])
P=lambda *a:np.array(a,float)
if ST=='A':   # тесані брили з важкими клинами
    w0=25
    def stem(x,a=0,b=100):return[P((x-9,a-1),(x+w0+9,a+1),(x+w0+2,a+12),(x+w0-1,(a+b)/2),(x+w0+2,b-12),(x+w0+10,b+1),(x-10,b-1),(x-2,b-12),(x+1,(a+b)/2),(x-2,a+11))]
    G={'V':([P((-14,-12),(33,-10),(27,1),(47,66),(63,2),(55,-9),(95,-13),(84,3),(58,104),(45,121),(33,103),(-1,3))],0,88),
    'E':(stem(10)+[P((18,0),(63,-5),(61,30),(50,17),(24,17)),P((22,41),(42,41),(49,31),(50,69),(42,58),(22,58)),P((18,100),(65,106),(66,68),(53,83),(24,83))],0,70),
    'S':([blade([(56,14),(44,-4),(8,-4),(4,38),(34,50)],[23,24,26,27,28]),blade([(24,42),(64,54),(66,104),(20,106),(8,82)],[28,28,27,24,22]),P((50,-6),(63,-8),(62,34),(48,24)),P((-1,66),(14,76),(13,106),(-3,110))],0,70),
    'P':(stem(10)+[blade([(24,9),(66,-2),(78,34),(56,64),(24,56)],[19,23,29,24,17])],0,72),
    'R':(stem(10)+[blade([(24,9),(66,-2),(76,30),(54,58),(24,51)],[19,23,28,22,16]),P((30,50),(53,47),(66,84),(84,97),(74,107),(50,103),(42,86))],0,82),
    'I':(stem(10),0,44),
    'T':([P((25,4),(50,4),(48,50),(51,88),(60,101),(15,99),(24,88),(27,50))]+[P((-6,-4),(80,-6),(82,33),(69,17),(6,17),(-6,34))],0,78),
    'H':(stem(10)+stem(60,-8,112)+[P((30,41),(64,38),(64,57),(30,60))],0,108)}
    gap=1
elif ST=='B':   # леза: гострі кінці, жодної округлості
    def stem(x,a=0,b=100,q=24,t=0):return[P((x-10,a-9),(x+q+3,a+3),(x+q-2,a+(b-a)*.45),(x+q+3,b-7),(x+q*.36,b+(12 if not t else t)),(x-3,b-10),(x+2,a+(b-a)*.5),(x-1,a+10))]
    G={'V':([P((-18,-20),(24,-4),(47,62),(70,-6),(104,-24),(88,2),(50,128),(4,4))],0,90),
    'E':(stem(8)+[P((14,1),(50,1),(72,-13),(57,24),(48,17),(20,19)),P((18,41),(38,41),(56,33),(43,65),(36,58),(18,59)),P((12,83),(46,82),(70,66),(58,107),(14,100))],0,66),
    'S':([P((66,-10),(60,30),(46,19),(28,20),(33,34),(64,53),(62,86),(38,106),(8,102),(-7,113),(-1,70),(14,84),(36,85),(38,68),(6,46),(6,17),(26,-1),(50,1))],0,66),
    'P':(stem(8,0,100,24,36)+[P((14,1),(52,-3),(75,17),(74,42),(52,66),(18,68),(26,51),(44,48),(51,38),(51,26),(44,18),(20,20))],0,74),
    'R':(stem(8)+[P((14,1),(52,-3),(74,16),(73,37),(55,55),(72,84),(98,112),(58,104),(36,62),(20,62),(26,47),(44,44),(50,36),(50,26),(43,18),(20,20))],0,78),
    'I':(stem(8,0,100),0,40),
    'T':(stem(26,2,100,25,24)+[P((-14,-14),(12,0),(66,0),(92,-14),(78,30),(66,19),(12,19),(0,30))],0,78),
    'H':(stem(8)+stem(58,-6,104,25,34)+[P((26,42),(64,37),(64,56),(26,62))],0,100)}
    gap=3
else:   # гот: ламані стовпи з ромбами, наче обвуглені балки
    q=24
    def stem(x,a=0,b=100):return[P((x+1,a+10),(x+q-1,a+10),(x+q,b-10),(x,b-10)),P((x-9,a+7),(x+q*.45,a-8),(x+q+8,a+8),(x+q*.6,a+22)),P((x-8,b-9),(x+q*.4,b-22),(x+q+9,b-8),(x+q*.55,b+9))]
    G={'V':([P((-10,2),(10,-18),(33,-1),(27,14),(30,66),(48,88),(60,72),(62,18),(52,4),(72,-18),(93,0),(85,14),(84,76),(50,120),(6,82),(3,14))],0,92),
    'E':([P((4,24),(28,2),(56,-7),(70,12),(58,30),(44,14),(30,24),(29,42),(56,41),(63,50),(54,60),(29,60),(30,76),(46,86),(69,72),(66,90),(38,111),(4,84))],0,72),
    'S':([P((68,-9),(66,28),(50,18),(33,18),(30,30),(62,50),(68,64),(66,86),(38,110),(20,98),(-1,108),(3,68),(18,82),(38,86),(42,72),(12,54),(4,40),(6,18),(30,-5),(48,4))],0,72),
    'P':(stem(6,0,118)+[P((22,14),(48,-8),(74,12),(73,50),(50,70),(24,60),(30,48),(49,48),(50,24),(42,16),(30,24))],0,78),
    'R':(stem(6)+[P((22,14),(48,-8),(74,12),(72,40),(54,54),(74,88),(92,92),(70,112),(50,96),(34,60),(28,48),(48,42),(49,24),(42,16),(30,24))],0,86),
    'I':(stem(8),0,42),
    'T':(stem(28,4,100)+[P((-6,12),(14,-10),(38,2),(64,-10),(88,10),(74,28),(56,18),(24,18),(8,30))],0,82),
    'H':(stem(6)+stem(58,-8,112)+[P((26,40),(50,34),(66,44),(66,58),(48,54),(26,62))],0,104)}
    gap=1
def width(g):return G[g][2]
tot=sum(width(c)+gap for c in 'VESPERITH')
S=374/(tot+(16 if ST!='B' else 30));x0=(W-tot*S)/2+[4,5,4]['ABC'.index(ST)];SY=[.81,.75,.78]['ABC'.index(ST)];y0=[17,22,19]['ABC'.index(ST)]
M=np.zeros((h,w));ids=np.zeros((h,w),int);x=x0;rg=np.random.default_rng(5)
for i,c in enumerate('VESPERITH'):
    im=Image.new('L',(w,h));d=ImageDraw.Draw(im);dy=[0,2,-1,1,-1,1,-2,0,0][i];tl=[0,-.02,.02,0,.015,-.01,.02,-.015,0][i]
    for p in G[c][0]:d.polygon([((x+(a+tl*(b-50))*S)*SS,(y0+(b+dy)*SY)*SS) for a,b in p],fill=255)
    m=np.asarray(im,float)/255;ids[(m>.5)]=i+1;M=np.maximum(M,m);x+=(width(c)+gap)*S
yy,xx=np.mgrid[0:h,0:w]
def noise(sc,o=4,seed=0,ax=1):
    r=np.random.default_rng(seed);a=np.zeros((h,w));amp=1;t=0
    for k in range(o):
        g=r.random((int(h/sc)+4,int(w/(sc*ax))+4));z=nd.zoom(g,(h/(g.shape[0]-3),w/(g.shape[1]-3)),order=1)[:h,:w];a+=z*amp;t+=amp;amp*=.5;sc=max(2,sc/2)
    return a/t
# відбиті краї: великі сколи й дрібна зазубреність
d=nd.distance_transform_edt(M>.5);b1=noise(26,2,41);b2=noise(9,2,42);b3=noise(4,1,43)
er=np.clip((b1-.60)*70,0,15)*(1 if ST=='A' else .7 if ST=='C' else .45)+np.clip((b2-.52)*24,0,6)*(1 if ST!='B' else .6)+b3*2.2
M=(d>er).astype(float);M=nd.binary_opening(M>.5,iterations=2).astype(float);d=nd.distance_transform_edt(M>.5)
v=np.clip((yy/SS-y0)/(100*SY),-.3,1.5)
def ridge(sc,seed,wd):return np.clip(1-np.abs(noise(sc,3,seed)-.5)/wd,0,1)
def cell(sc,seed):
    r=np.random.default_rng(seed);n=int(w*h/(sc*sc));pt=np.stack([r.random(n)*h,r.random(n)*w],1)
    from scipy.spatial import cKDTree
    wx=(noise(18,3,seed+1)-.5)*sc*.9;q=np.stack([(yy+wx).ravel(),(xx-wx).ravel()],1);D,I=cKDTree(pt).query(q,k=2);return(D[:,1]-D[:,0]).reshape(h,w),(I[:,0]%97/97).reshape(h,w)
n1=noise(30,4,11);n2=noise(8,3,12);n3=noise(3.2,1,13)
if ST=='A':Ht=np.minimum(d,17)*1.25+(n1-.5)*30+(n2-.5)*8+(n3-.5)*2.2
elif ST=='B':Ht=np.minimum(d,60)*.80+(n1-.5)*12+(n2-.5)*7+(n3-.5)*2.5
else:
    ce,cv=cell(26,3);Ht=np.minimum(d,16)*1.1+np.minimum(ce,7)*1.5+cv*9+(n2-.5)*9+(n3-.5)*4
gz=nd.gaussian_filter(Ht,1.3);gy,gx=np.gradient(gz);nz=1/np.sqrt(gx*gx+gy*gy+1);nx=-gx*nz;ny=-gy*nz
def lam(a):a=np.array(a,float);a/=np.linalg.norm(a);return np.clip(nx*a[0]+ny*a[1]+nz*a[2],0,None)
top=lam((-.55,-.72,.42));low=lam((.10,.93,.36));side=lam((.8,-.25,.5));fl=np.clip(noise(40,3,61)*1.5-.35,0,1)
hx=lambda s:np.array([[int(c[i:i+2],16) for i in(1,3,5)] for c in s.split()],float)
def ramp(p,t):
    t=np.clip(t,0,1)*(len(p)-1);i=np.minimum(t.astype(int),len(p)-2);f=(t-i)[...,None];return p[i]*(1-f)+p[i+1]*f
heat=np.clip((v-.35)*1.35+(fl-.5)*.75,0,1)
if ST=='A':
    t=.03+top**1.25*.95+side*.12;C=ramp(hx('#050203 #150506 #2c0708 #4e0b0c #7a1412 #a52c20 #c96a44 #f0d8a8'),t);C+=low[...,None]*heat[...,None]*np.array([205,84,18])*.95
    k=ridge(70,21,.020)*(d>5)*np.clip((noise(80,2,27)-.36)*7,0,1);k=np.clip(k*1.5,0,1)*np.clip(v*1.5-.1,0,1)
elif ST=='B':
    t=.04+top*.86+side*.24;C=ramp(hx('#06070a #12151b #242a33 #3d4651 #616c78 #929ca6 #c8cfd2 #fbfaf0'),t)
    ru=np.clip((noise(22,4,31)-.52)*7,0,1)[...,None];C=C*(1-ru*.6)+ramp(hx('#120806 #2e140c #5a2a16 #8a4a26 #b87a48'),t)*ru*.6
    # кров тече зверху
    dr=nd.zoom(np.random.default_rng(77).random(W//3+3),(w)/(W//3),order=1)[:w];dr=np.clip(dr,0,1)**3.4;bl=np.clip((.02+(noise(60,2,78)-.5)*.35+dr*.85+(n2-.5)*.06-v)*26,0,1)[...,None]*(nd.gaussian_filter(M,1)>.6)[...,None]
    C=C*(1-bl)+ramp(hx('#0c0102 #250306 #45060a #6c0a0e #98141a #e0604c'),t*1.02+.03)*bl;C+=low[...,None]*heat[...,None]*np.array([190,86,22])*.8;k=np.zeros((h,w))
else:
    t=.06+top**1.1*.92+side*.16;C=ramp(hx('#060404 #15100e #2a201c #463730 #6e5a4c #a08a72 #dcc8a6'),t);k=np.clip(1-ce/3.6,0,1)*np.clip(heat*1.5+.10-(1-fl)*.3,0,1);C+=low[...,None]*heat[...,None]*np.array([225,80,14])*1.0
    rim=np.clip(1-d/5,0,1)*np.clip(heat*1.5-.1,0,1);k=np.maximum(k,rim*.75)
kk=np.clip(k,0,1)[...,None];C=C*(1-kk)+ramp(hx('#5a0c04 #b82c08 #f07818 #ffc850 #fff4c0'),np.clip(k*.55+heat*.4,0,1))*kk
C*=np.clip(.35+d/5,0,1)[...,None] if ST!='C' else 1
# у клітинки: контур, тінь, обмежені кольори
def dn(a):return a.reshape(H,SS,W,SS,-1).mean((1,3)).squeeze()
m=dn(M);c=dn(C*M[...,None])/np.maximum(m,1e-3)[...,None];m=m>.5
out=nd.binary_dilation(m,iterations=2)|np.roll(nd.binary_dilation(m,iterations=2),2,0)
bay=(np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])+.5)/16-.5
Y,X=np.mgrid[0:H,0:W];q=15;c=np.clip(np.round((c+bay[Y%4,X%4][...,None]*q*.85)/q)*q,0,255)
A=np.zeros((H,W,4),'uint8');A[out]=[6,2,3,255];A[m]=np.dstack([c,np.full((H,W),255)])[m].astype('uint8')
E=np.clip(dn(kk[...,0]*M),0,1)
if ar:
    bg=Image.new('RGBA',(W,H),(30,14,12,255));bg.alpha_composite(Image.fromarray(A));bg.resize((W*3,H*3),0).convert('RGB').save(ar[0]);sys.exit()
def url(a):
    f=io.BytesIO();Image.fromarray(a).save(f,'WEBP',lossless=True,quality=100,method=6,exact=False);return'data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()
g=np.dstack([np.full((H,W),255),110+np.round(E*6)*15,np.full((H,W),24),np.round(E*15)*17]).astype('uint8');g[g[...,3]==0]=0
# base: де стоять літери, cool: скільки вогонь холоне за крок, f0 і fa: язики поверх літер, fr: кольори «FULL RELEASE» згори вниз
V={'A':dict(cool=.088,f0=.62,fa=.85,fr='#ffecbe #f6be68 #d67830 #963416 #5c140c'),'B':dict(cool=.105,f0=.70,fa=.75,fr='#fafaf0 #c8ced2 #929ca6 #606a78 #462820'),'C':dict(cool=.060,f0=.42,fa=.95,fr='#fff6c8 #ffce60 #fa9628 #d85010 #821a08')}[ST]
V['fr']=[[int(c[i:i+2],16) for i in(1,3,5)] for c in V['fr'].split()]
(R/'src/title_art.js').write_text('// Напис Vesperith: малює tools/art/menu/title.py, руками не правити. k літери, g жар у тріщинах, решта для вогню в logo.js.\nconst NTL='+json.dumps(dict(w=W,h=H,base=int(round(y0+100*SY)),**V,k=url(A),g=url(g)),separators=(',',':'))+';\n',encoding='utf-8')
