# Сцена із сувоєм: король на троні, трон і його уламки, сувій із маскою вогню, каміння, пил. python3 make_thr.py [якість 2..4] -> boss/thr.js
import subprocess,sys,io,json,base64,os,numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'../../..');SS=sys.argv[1] if len(sys.argv)>1 else '3';SC=45;T='/tmp/thr/';os.makedirs(T,exist_ok=True);sys.path.insert(0,D);import runes9
src=open(D+'/make.py').read();exec(src[src.index('BY=np.array'):src.index("J=[(a,i,u,d)")])# finish, sharp: той самий вигляд, що в боса
for s,o in(('lord.c -DTHR','thx'),('scroll.c','scx'),('rock.c','rkx')):subprocess.run(f'gcc -O3 -march=native -ffast-math -fopenmp -w -o /tmp/{o} {D}/{s} -lm',shell=True,check=True)
LUT=(255*(np.arange(256)/255)**.95+.5).astype(np.uint8)
def run(an,u,**e):
    f=T+f'{an}{u}{"_".join(map(str,e.values()))}.raw';q=[int(v) for v in subprocess.run(['/tmp/thx',an,str(u),'3',str(SC),f,SS],capture_output=True,text=True,env={**os.environ,**{k:str(v) for k,v in e.items()}}).stdout.split()];W,H,OX,OY=q[-4:];b=np.fromfile(f,np.uint8).reshape(H,W,8);os.remove(f);return b,q,OX,OY
OUT={}
def put(k,im,ox,oy,q=88,**x):# вирізати порожнє й запам'ятати, де точка опори
    A=im[...,3]>0;y,xx=np.where(A);x0,x1,y0,y1=xx.min(),xx.max()+1,y.min(),y.max()+1;OUT[k]=(im[y0:y1,x0:x1],int(x0-ox),int(y0-oy),x)
fin=lambda b:(lambda i:(i.__setitem__((...,slice(0,3)),LUT[i[...,:3]]),i)[1])(sharp(finish(b[...,:4].copy())))
base,_,OX,OY=run('sit',0,KING=0);thr=fin(base);put('throne',thr,OX,OY)
def lit(**e):# скільки світла додає сувій або розлом: окремий шар, гра кладе його поверх
    b,*_=run('sit',0,KING=0,**e);d=np.clip(b[...,:3].astype(int)-base[...,:3],0,255);o=np.zeros(b.shape[:2]+(4,),np.uint8);o[...,:3]=d;o[...,3]=np.where((base[...,3]>0)&(d.max(-1)>7),255,0);return o
put('tg',lit(GLD=1),OX,OY);put('tr',lit(RED=1),OX,OY)
for i in range(1,6):b,*_=run('sit',0,KING=0,PART=i);put(f't{i}',fin(b),OX,OY)
J=[('sit',i,i/4,0,0) for i in range(4)]+[('hit',i,u,g,0) for i,(u,g) in enumerate(((.15,.5),(.30,.9),(.45,1.1),(.58,1),(.70,1.15),(.85,1),(1,1)))]+[('slack',i,u,g,0) for i,(u,g) in enumerate(((.3,.6),(.6,.25),(.85,0),(1,0)))]+[('wake',i,u,0,r) for i,(u,r) in enumerate(((.4,0),(.75,.1),(1,.25)))]+[('roar',i,u,0,r) for i,(u,r) in enumerate(((.2,.35),(.4,.5),(.55,.7),(.7,.9),(.85,1),(1,1)))]+[('hold',i,i/4,0,.9+.2*(i%2)) for i in range(4)]
def king(j):
    a,i,u,g,r=j;b,q,ox,oy=run(a,u,GLD=g,RED=r);al,*_=run('sit',0,KING=0,GLD=g,RED=r) if g or r else (base,0);im=fin(b);tp=b[...,5]>60;L=lambda z:z[...,:3].astype(float)@[.3,.59,.11]+6;ra=L(b)/L(al);sh=np.clip(1-ra,0,1)*(tp&(ra<.93));k=(b[...,3]>0)&~tp;o=np.zeros_like(im);o[k]=im[k];o[...,3]=np.where(k,255,(sh*255).astype(np.uint8));o[~k&(sh<.06)]=0
    c=np.where(k,b[...,4],0).astype(np.uint8);return a+str(i),o,c,ox,oy,q[:18]
CR={}
with ThreadPoolExecutor(2) as p:
    for k,o,c,ox,oy,q in p.map(king,J):
        put(k,o,ox,oy,e=[q[0],q[1],q[2],q[3],q[4],q[5],q[6],q[7],q[8],q[15],q[16]]);_,x,y,_=OUT[k];h,w=OUT[k][0].shape[:2];CR[k]=c[y+oy:y+oy+h,x+ox:x+ox+w]
# сувій
runes9.ink().tofile('/tmp/ink.raw');SW=34
def scr(u):o=[int(v) for v in subprocess.run(['/tmp/scx',str(u),str(SW),T+f's{u}.raw','/tmp/ink.raw'],capture_output=True,text=True).stdout.split()];return np.fromfile(T+f's{u}.raw',np.uint8).reshape(o[1],o[0],8),o[2],o[3]
for i,u in enumerate((0,.08,.18,.30,.43,.57,.70,.82,.92,1)):b,ox,oy=scr(u);put(f's{i}',b[...,:4].copy(),ox,oy)
b,ox,oy=scr(1);im,x0,y0,_=OUT['s9'];h,w=im.shape[:2];b=b[y0+oy:y0+oy+h,x0+ox:x0+ox+w];U=b[...,4]/255.;V=b[...,5]/255.;pg=b[...,6]>0;ink=runes9.ink();iv=np.where(pg,ink[(V*511).astype(int),(U*255).astype(int)],0)
R9=np.random.default_rng(5);n=sum(np.asarray(Image.fromarray(R9.normal(0,1,(max(2,h//s),max(2,w//s))).astype(np.float32)).resize((w,h),Image.BICUBIC))*s/14 for s in(14,7,4,2))
yy,xx=np.mgrid[:h,:w];d=np.minimum.reduce([np.hypot(xx-w*.80,yy-h*.98),np.hypot(xx-w*.16,yy-h*.70)*1.15,np.hypot(xx-w*.62,yy-h*.40)*1.5+18]);B=d/ d.max()+n*.075;B=(B-B[im[...,3]>0].min())/(np.ptp(B[im[...,3]>0]));B[~pg]=np.maximum(B[~pg],.80)
wi=np.zeros((h,w),np.uint8)
for i,(u,v,r) in enumerate(runes9.SG):wi[pg&(abs(U-u)<.125)&(abs(V-v)<.075)]=i+1# котрий знак
MK=np.dstack([iv,np.clip(B*254,1,254),np.where(pg|(im[...,3]==0),wi*20,240),np.full((h,w),255)]).astype(np.uint8)
OUT['sm']=(MK,x0,y0,{'g':[[float(np.where(wi==i+1)[1].mean()+x0),float(np.where(wi==i+1)[0].mean()+y0)] for i in range(9)]})
# дев'ять знаків окремо: летять до короля
I9=Image.fromarray(ink)
for i,(u,v,r) in enumerate(runes9.SG):
    c=I9.crop((int((u-.12)*256),int((v-.065)*512),int((u+.12)*256),int((v+.065)*512))).resize((18,20),Image.LANCZOS);a=np.asarray(c).astype(float);o=np.zeros((20,18,4),np.uint8);o[...,:3]=255;o[...,3]=np.clip(a*1.5-30,0,255);OUT[f'r{i}']=(o,-9,-10,{})
# каміння: сіре, тон дає гра. g: червоне світло знизу
for s in range(3):
    for i in range(8):
        for z,r in(('a',9),('b',20)):
            if z=='b' and i%2:continue
            f=T+'r.raw';W=int(subprocess.run(['/tmp/rkx',str(s*3+(1 if z=='a' else 2)),str(i/8),str(r),f],capture_output=True,text=True).stdout);k=np.fromfile(f,np.uint8).reshape(W,W,4);o=k.copy();o[...,1]=o[...,2]=o[...,0];put(f'k{z}{s}{i if z=="a" else i//2}',o,W//2,W//2)
# бік плити: шари каменю, 256x64, сірий
def fb(h,w,sc,sd,ax=1):
    G=np.random.default_rng(sd);a=np.zeros((h,w));m=1
    for s in sc:a+=m*np.asarray(Image.fromarray(np.pad(G.normal(0,1,(max(2,int(h/s/ax)),max(2,w//s))),((0,0),(0,1)),'wrap').astype(np.float32)).resize((w,h),Image.BICUBIC));m*=.6
    return a
y=np.arange(64)[:,None];rk=.50+.13*fb(64,256,(40,18,8,4),3,.35)+.05*fb(64,256,(3,2),8);jt=fb(64,256,(30,12),12,2)*2;lay=np.abs(((y+jt)%13)-6.5)/6.5;rk*=np.where(lay>.88,.55,1);rk=rk*(1.05-.55*y/64);OUT['side']=(np.dstack([np.clip(rk*255,8,235)]*3+[np.full((64,256),255.)]).astype(np.uint8),0,0,{})
# пил: 6 клубів
for i in range(6):
    s=56;yy,xx=np.mgrid[:s,:s]-s/2;r=np.hypot(xx,yy*1.25)/(s*.5);q=np.clip(1.05-r+fb(s,s,(18,9,5),40+i)*.23,0,1);sh=.62+.22*fb(s,s,(16,8,4),60+i)-.012*yy;o=np.zeros((s,s,4),np.uint8);o[...,:3]=np.clip(sh*200,40,235)[...,None];q=np.round(q*7)/7;o[...,3]=(q*150);o[o[...,3]<12]=0;put(f'd{i}',o,s//2,s//2)
# промінь із тріщини й жар під плитами
yy,xx=np.mgrid[:96,:40];a=np.clip(1-abs(xx-19.5)/(5+yy*.0+13*(1-yy/96)),0,1)*(yy/96)**1.7;o=np.zeros((96,40,4),np.uint8);o[...,:3]=255;o[...,3]=a*200;OUT['ray']=(o,-20,-95,{})
S=[];x=y=h=0;AW=2000;K=sorted(OUT,key=lambda k:-OUT[k][0].shape[0]);GN=lambda k:k in('side','ray') or k[0] in'dk';G=[k for k in K if k not in('sm','tg','tr') and not GN(k)]
def sheet(ks,AW):
    x=y=h=0;P={}
    for k in ks:
        H,W=OUT[k][0].shape[:2]
        if x+W+2>AW:x=0;y+=h+2;h=0
        P[k]=(x,y);x+=W+2;h=max(h,H)
    A=np.zeros((y+h,AW,4),np.uint8)
    for k,(a,b) in P.items():H,W=OUT[k][0].shape[:2];A[b:b+H,a:a+W]=OUT[k][0]
    return A,P
def enc(a,**q):b=io.BytesIO();Image.fromarray(a).save(b,'WEBP',method=6,**q);return'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
A,P=sheet(G,AW);M={k:[*P[k],OUT[k][0].shape[1],OUT[k][0].shape[0],OUT[k][1],OUT[k][2],*([OUT[k][3]['e']] if 'e' in OUT[k][3] else [])] for k in G}
C=np.zeros(A.shape[:2],np.uint8)
for k in CR:a,b=P[k];H,W=CR[k].shape;C[b:b+H,a:a+W]=CR[k]
H2,W2=C.shape[0]//2,C.shape[1]//2;c=np.asarray(Image.fromarray(C[:H2*2,:W2*2]).resize((W2,H2),Image.BOX)).astype(float);q=np.zeros((H2,W2,4),np.uint8);q[...,:3]=255;q[...,3]=np.where(c>26,np.minimum(255,c*1.5),0);ny=max(P[k][1]+CR[k].shape[0] for k in CR)//2+1;q=q[:ny]
B,Q=sheet(['tg','tr'],700);M2={k:[*Q[k],OUT[k][0].shape[1],OUT[k][0].shape[0],OUT[k][1],OUT[k][2]] for k in Q};GS,Q=sheet([k for k in K if GN(k)],420);M3={k:[*Q[k],OUT[k][0].shape[1],OUT[k][0].shape[0],OUT[k][1],OUT[k][2]] for k in Q};SG=[[round(z,1) for z in p] for p in OUT['sm'][3]['g']]
sm=enc(OUT['sm'][0],lossless=True);u=[enc(A,quality=86,alpha_quality=96),enc(q,quality=70,alpha_quality=60),enc(B,quality=80,alpha_quality=90),enc(GS,quality=88,alpha_quality=95)]
J=lambda v:json.dumps(v,separators=(',',':'));open(R+'/boss/rub.js','w').write('rubSet(%s,"%s");\n'%(J(M3),u[3]));open(R+'/boss/thr.js','w').write('thrSet(%s,%s,%s,"%s");\n'%(J(M),J(M2),J([OUT['sm'][1],OUT['sm'][2],SG]),'","'.join(u[:3]+[sm])));print(os.path.getsize(R+'/boss/thr.js')//1024,'КБ',A.shape,B.shape,[len(z)//1024 for z in u]);Image.fromarray(A).save('/tmp/thrA.png');Image.fromarray(B).save('/tmp/thrB.png')
