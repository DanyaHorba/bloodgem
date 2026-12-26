# Курсор гри: коване залізне вістря, що дивиться вгору ліворуч. Малюнок власний.
#   python3 tools/art/cursor.py [номер 1..4]   пише рядок CUA у src/cursor.js; у грі номер 4, його обрав Даня
# Кожна грань це полігон з рівнем світла біля вістря й на кінці, далі світлі ребра й кілька щербин.
import sys,re,pathlib
import numpy as np
from PIL import Image,ImageDraw
Q=16;W,H=24,24
IRON=['16151a','292830','424149','605f68','85848d','aeabac','d8d3c8','f7f1e2']
hx=lambda h:np.array([int(h[i:i+2],16)for i in(0,2,4)],float)
def mask(P):
    im=Image.new('L',(W*Q,H*Q));ImageDraw.Draw(im).polygon([(x*Q,y*Q)for x,y in P],fill=255);return np.asarray(im)>0
# F: список (полігон, рівень біля вістря, рівень на кінці, вага зношеності); підсвічені краї: (a,b,рівень)
def draw(F,E,wear=(),pal=IRON,ax=(.707,.707),L=20):
    lv=np.full((H*Q,W*Q),np.nan);yy,xx=np.mgrid[0:H*Q,0:W*Q]/Q;t=np.clip((xx*ax[0]+yy*ax[1])/L,0,1)
    for P,a,b in F:m=mask(P);lv[m]=(a+(b-a)*t)[m]
    c=(~np.isnan(lv)).reshape(H,Q,W,Q).mean((1,3));v=np.nanmean(np.where(np.isnan(lv),np.nan,lv).transpose(0,1).reshape(H,Q,W,Q).transpose(0,2,1,3).reshape(H,W,-1),2)
    on=c>.5;v=np.where(on,v,0)
    for a,b,l in E:
        a=np.array(a,float);b=np.array(b,float);n=int(np.hypot(*(b-a))*3)
        for k in range(n+1):
            x,y=a+(b-a)*k/n;x=int(x);y=int(y)
            if 0<=y<H and 0<=x<W and on[y,x]:v[y,x]=l if not callable(l) else l(k/n)
    for x,y,d in wear:
        if on[y,x]:v[y,x]+=d
    o=Image.new('RGBA',(W,H));p=o.load()
    for y in range(H):
        for x in range(W):
            if on[y,x]:p[x,y]=(*map(int,hx(pal[int(np.clip(round(v[y,x]),0,7))])),255)
            elif any(0<=y+b<H and 0<=x+a<W and on[y+b,x+a]for a,b in((1,0),(-1,0),(0,1),(0,-1))):p[x,y]=(6,5,7,255)
    return o
T=(1.6,1.6)
def p1():  # гранене вістря з виїмкою
    A,N,B=(5.2,18.4),(9.4,9.4),(18.4,5.2)
    return draw([((T,A,N),3.0,1.8),((T,N,B),4.6,3.2)],[(T,B,6),(T,(9,9),5.6),((4.6,17),(9,9.6),2.8)],[(4,8,1),(5,12,1),(8,6,-1),(12,5,-1),(3,5,1)])
def p2():  # ковані крила з вигином і коротким черешком
    a=[(1.6,1.6),(3.4,7.2),(4.4,12.2),(4.2,17.6),(7.6,13.6),(9.8,11.6)];b=[(1.6,1.6),(7.2,3.4),(12.2,4.4),(17.6,4.2),(13.6,7.6),(11.6,9.8)]
    tg=[(9.2,10.8),(10.8,9.2),(16.6,15.2),(15.2,16.6)]
    return draw([(tg,3.4,2.4),([(9.2,10.8),(10,10),(16,16),(15.2,16.6)],2.2,1.6),(a+[(10.4,10.4)],3.1,2.0),(b+[(10.4,10.4)],4.8,3.4)],[((1.6,1.6),(7.2,3.6),6.6),((7.2,3.6),(12.2,4.6),6),((12.2,4.6),(17,4.4),5),(T,(10,10),5.6)],[(4,9,1),(5,13,1),(10,6,-1)])
def p3():  # пряма кована стрілка з хвостом, грань посередині
    t=(2,1.4);A,N,B=(2,18.0),(6.4,14.2),(14.4,13.2);tl=[(6.0,13.4),(9.0,12.6),(12.2,19.2),(9.4,20.4)]
    return draw([(tl,3.6,2.2),([(6.0,13.4),(7.4,13.0),(10.6,19.8),(9.4,20.4)],2.4,1.2),((t,A,N,(7.2,13.4)),4.6,3.0),((t,(7.2,13.4),B),3.3,2.0)],[((2.1,2),(2.1,17),6),((2.6,2.6),(7.2,13),5.4)],[(3,9,-1),(4,13,-1),(7,8,1)],ax=(.35,.94))
def p4():  # вузький уламок клинка
    A,N,B=(4.0,15.4),(12.4,12.4),(15.4,4.0);
    s=[(1.6,1.6),(3.6,8.6),(7.4,14.6),(10.2,12.8),(11.0,11.0)];r=[(1.6,1.6),(8.6,3.6),(14.6,7.4),(12.8,10.2),(11.0,11.0)];tg=[(9.6,11.8),(11.8,9.6),(17.6,16.2),(16.2,17.6)]
    return draw([(tg,3.2,2.2),([(9.6,11.8),(10.7,10.7),(16.9,16.9),(16.2,17.6)],2,1.4),(s,3.0,1.9),(r,4.7,3.2)],[(T,(8.6,3.7),6.4),((8.6,3.7),(14.4,7.4),5.2),(T,(10.6,10.6),5.8)],[(5,9,1),(6,12,1),(10,6,-1)])
P=[p2,p1,p3,p4];TIP=[(2,2),(2,2),(2,2),(2,2)]
rgb=lambda h:[int(h[i:i+2],16)for i in(0,2,4)]
# інше світло на тому самому залізі, лише на світлих гранях
def lit(c,q):return[''.join('%02x'%round(a+(b-a)*q*max(0,i-2)/5)for a,b in zip(rgb(h),c))for i,h in enumerate(IRON)]
PAL=dict(n=['060507']+IRON,f=['060507']+lit((255,90,40),.30),u=['060507']+lit((255,232,170),.38))
if __name__=='__main__':
    n=int(sys.argv[1])if len(sys.argv)>1 else 4;im=P[n-1]();b=im.getbbox();im=im.crop((1,1,b[2]+(b[2]-1)%2,b[3]+(b[3]-1)%2));w,h=im.size;K={tuple(rgb(c)):chr(97+i)for i,c in enumerate(PAL['n'])}
    rows=''.join(K[im.getpixel((x,y))[:3]]if im.getpixel((x,y))[3]else'.'for y in range(h)for x in range(w));tx,ty=TIP[n-1][0]-1,TIP[n-1][1]-1
    # press: те саме вістря, відсунуте на піксель, ніби тицьнуло
    t="const CUA={w:%d,h:%d,pal:{%s},point:[%d,%d,'%s'],press:[%d,%d,0]};"%(w,h,','.join("%s:'%s'"%(k,''.join(p))for k,p in PAL.items()),tx,ty,rows,tx-1,ty-1)
    J=pathlib.Path(__file__).resolve().parents[2]/'src/cursor.js';J.write_text(re.sub(r'const CUA=\{.*\};',lambda m:t,J.read_text(encoding='utf-8'),count=1),encoding='utf-8');print(w,h,tx,ty)
