# Весперіт у бою: python3 make.py -> boss/vesper.js (39 поз у п'яти напрямах, 10 кадрів пробудження, розломи окремо)
import pickle,subprocess,sys,io,json,base64,os,numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'../../..');X='/tmp/lord_x';SC=45;SS=sys.argv[1] if len(sys.argv)>1 else '3'
subprocess.run(f'gcc -O3 -march=native -ffast-math -fopenmp -w -o {X} {D}/lord.c -lm',shell=True,check=True)
BY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],float)
def finish(im):# темний контур і сходинки кольору, як у решти гри (rig.py)
    a=im[...,3]>0;H,W=a.shape;p=np.pad(a,1);r=p[1:-1,2:]&p[2:,1:-1];l=p[1:-1,:-2]&p[:-2,1:-1];e=np.where(~r,.42,np.where(~l,.66,1.));c=im[...,:3].astype(float)*e[...,None]
    b=np.tile(BY,(H//4+1,W//4+1))[:H,:W];c=np.clip(np.round((c+(b[...,None]-7.5)*.55)/7)*7,0,255);o=im.copy();o[...,:3]=c;return o
def sharp(im):# те саме, що rSpr у rich.js, але наперед: у грі нова поза коштує менше
    s=np.pad(im.astype(float),((1,1),(1,1),(0,0)));A=s[...,3]>40;c=s[1:-1,1:-1,:3];N=[(slice(1,-1),slice(0,-2)),(slice(1,-1),slice(2,None)),(slice(0,-2),slice(1,-1)),(slice(2,None),slice(1,-1))];a=[A[n] for n in N]
    eL=~a[0]|~a[2];eR=~a[1]|~a[3];k=np.where(eL&~eR,1.24,np.where(eR&~eL,.8,1.))[...,None];m=sum(x.astype(float) for x in a);n=sum(s[n][...,:3]*x[...,None] for n,x in zip(N,a));b=np.where(m[...,None]>0,n/np.maximum(m,1)[...,None],c)
    o=(c+(c-b)*(.95-c*.0026)+(c-112)*.10)*k+(eL&~eR)[...,None]*np.array([12,9,6.])+(eR&~eL)[...,None]*np.array([-2,0,9.]);q=im.copy();q[...,:3]=np.where((im[...,3]>40)[...,None],np.clip(o,0,255),im[...,:3]);return q
J=[(a,i,u,d) for a,L in(('idle',[i/8 for i in range(8)]),('walk',[i/8 for i in range(8)]),('atk',[i/7 for i in range(8)]),('cast',[i/7 for i in range(8)]),('die',[i/6 for i in range(7)])) for i,u in enumerate(L) for d in(0,1,2,6,7)]+[('rise',i,i/9,1) for i in range(10)]
def job(j):
    a,i,u,d=j;f=f'/tmp/l_{a}{i}_{d}.raw';q=subprocess.run([X,a,str(u),str(d),str(SC),f,SS],capture_output=True,text=True).stdout.split();q=[int(v) for v in q];W,H,OX,OY=q[-4:];b=np.fromfile(f,np.uint8).reshape(H,W,8);os.remove(f)
    im=sharp(finish(b[...,:4].copy()));g=b[...,4].copy();m=im[...,3]>0;y,x=np.where(m);x0,x1,y0,y1=x.min()&~1,x.max()+1,y.min()&~1,y.max()+1
    if x0<1 or y0<1 or x1>W-1 or y1>H-1:print('край',j)
    return a,i,d,im[y0:y1,x0:x1],g[y0:y1,x0:x1],int(x0-OX),int(y0-OY),q[:9]
def face():# портрет для розмови
    f='/tmp/l_face.raw';q=[int(v) for v in subprocess.run([X,'idle','.1','1','120',f,'2'],capture_output=True,text=True,env={**os.environ,'EL':'0','YW':'1.6'}).stdout.split()];W,H,OX,OY=q[-4:];b=np.fromfile(f,np.uint8).reshape(H,W,8);cx,cy=OX+q[15]+4,OY+q[16]-22;r=128;c=b[cy-r:cy+r,cx-r:cx+r];y,x=np.mgrid[0:2*r,0:2*r];v=np.clip(1-np.hypot(x-r*.85,y-r*.7)/(r*1.5),0,1)[...,None];g=v*np.array([66,60,38])+np.array([10,9,8]);m=c[...,3:4]>0;o=np.where(m,c[...,:3],g).astype(float);e=((c[...,5]>200)*255).astype(np.uint8);e=np.asarray(Image.fromarray(e).filter(ImageFilter.GaussianBlur(9))).astype(float)/255;o=np.clip(o*.92+e[...,None]*np.array([170,235,40])*1.5,0,255).astype(np.uint8);b=io.BytesIO();Image.fromarray(o).resize((180,180),Image.LANCZOS).save(b,'WEBP',quality=88);return b.getvalue()
FA=face();open('/tmp/lord_face.webp','wb').write(FA)
if 'face' in sys.argv:sys.exit()
from concurrent.futures import ThreadPoolExecutor as TP
os.environ['OMP_NUM_THREADS']='1'
if 'again' in sys.argv:# перескласти аркуші з готових кадрів, названі (die5_0) намалювати наново
    O=pickle.load(open('/tmp/lord_o.pkl','rb'));w=[j for j in J if f'{j[0]}{j[1]}_{j[3]}' in sys.argv]
    if w:
        with TP(4) as p_:N={f'{f[0]}{f[1]}_{f[2]}':f for f in p_.map(job,w)}
        O=[N.get(f'{f[0]}{f[1]}_{f[2]}',f) for f in O];pickle.dump(O,open('/tmp/lord_o.pkl','wb'))
else:
    with TP(4) as p_:O=list(p_.map(job,J));pickle.dump(O,open('/tmp/lord_o.pkl','wb'))
LUT=(255*(np.arange(256)/255)**.95+.5).astype(np.uint8)# трохи світліші тіні
for f in O:f[3][...,:3]=LUT[f[3][...,:3]]
O.sort(key=lambda f:-f[3].shape[0]);AW=2400;MX=4800
S=[[]];x=y=h=0
for f in O:
    H,W=f[3].shape[:2]
    if x+W+2>AW:x=0;y+=(h+3)&~1;h=0
    if y+H+2>MX:S.append([]);x=y=h=0
    S[-1].append((f,x,y));x+=(W+3)&~1;h=max(h,H)
M={};I=[];C=[]
for n,L in enumerate(S):
    HH=(max(y+f[3].shape[0] for f,x,y in L)+3)&~1;A=np.zeros((HH,AW,4),np.uint8);G=np.zeros((HH,AW),np.uint8)
    for f,x,y in L:H,W=f[3].shape[:2];A[y:y+H,x:x+W]=f[3];G[y:y+H,x:x+W]=f[4];M[f'{f[0]}{f[1]}_{f[2]}']=[x,y,W,H,f[5],f[6],n,f[7]]
    b=io.BytesIO();Image.fromarray(A).save(b,'WEBP',quality=86,alpha_quality=100,method=6);I.append(b.getvalue())
    g=np.asarray(Image.fromarray(G).resize((AW//2,HH//2),Image.BOX)).astype(float);q=np.zeros((HH//2,AW//2,4),np.uint8);q[...,0]=190;q[...,1]=255;q[...,2]=70;q[...,3]=np.where(g>26,np.minimum(255,g*1.5),0);b=io.BytesIO();Image.fromarray(q).save(b,'WEBP',quality=70,alpha_quality=60,method=6);C.append(b.getvalue());print(n,A.shape,len(I[-1])//1024,len(C[-1])//1024,'КБ')
u=lambda b:'data:image/webp;base64,'+base64.b64encode(b).decode();face=u(FA)
open(R+'/boss/vesper.js','w').write("lordSet(%s,%s,%s,'%s');\n"%(json.dumps(M,separators=(',',':')),json.dumps([u(b) for b in I]),json.dumps([u(b) for b in C]),face));print(os.path.getsize(R+'/boss/vesper.js')//1024,'КБ',len(M))
