# Курсор гри: проста червона стрілка-скалка в барвах напису Vesperith.  python3 tools/art/cursor.py [аркуш.png]
# Червоне темнішає донизу й тліє біля краю, навколо тонкий світлий обідок і чорний обвід, як у літер логотипа.
# Пише рядок CUA у src/cursor.js: літера на піксель, по палітрі на стан (n звичайний, f над ворогом, u над річчю чи кнопкою).
import sys,re,pathlib
import numpy as np
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parents[2];W,H,Q=19,25,16
# вістря, лівий бік, виїмка, хвіст, правий бік
SHP=dict(point=[(2,1.2),(2,19.9),(6.4,15.9),(9.2,22.4),(12.9,20.9),(10.1,14.9),(16.2,14.9),(16.2,15)],
 press=[(3,2.2),(3,19.0),(7.0,15.4),(9.5,21.2),(12.6,19.9),(10.2,14.4),(15.4,14.4)])
TIP=dict(point=(2,2),press=(3,3))
# a обвід, b обідок на світлі, c обідок у тіні, d..i заливка від світлої до темної, j k жар
PAL=dict(n=['070304','ffe9d6','c2a090','ef6a50','dc3c32','c02222','a01419','7e0c12','5e080d','c8501c','f0a040'],
 f=['070304','fff0c4','d8a070','ffb45c','ff943c','f8702a','ea4e1e','d23618','b42212','ffb040','ffe48c'],
 u=['070304','ffd75e','d8a448','ef6a50','dc3c32','c02222','a01419','7e0c12','5e080d','d88a2c','ffc860'])
def art(s):
    im=Image.new('L',(W*Q,H*Q));ImageDraw.Draw(im).polygon([(x*Q,y*Q)for x,y in SHP[s]],fill=255)
    m=np.asarray(im).reshape(H,Q,W,Q).mean((1,3))>112;m=np.pad(m,2);o=np.full((H,W),'.')
    n=lambda y,x,L:[m[y+b,x+a]for a,b in L];X4=((1,0),(-1,0),(0,1),(0,-1));X8=X4+((1,1),(1,-1),(-1,1),(-1,-1))
    ys=[y for y in range(H)if m[y+2].any()];y0,y1=ys[0],ys[-1]
    for y in range(H):
        for x in range(W):
            if not m[y+2,x+2]:
                if any(n(y+2,x+2,X8)):o[y,x]='a'
                continue
            if not all(n(y+2,x+2,X4)):
                o[y,x]='b'if not(m[y+1,x+2]and m[y+2,x+1])or not m[y+2,x+3]and y<y0+12 else'c';continue
            t=(y-y0)/(y1-y0);v=t*6.4+((x+y)%2-.5)*.35;o[y,x]='defghi'[int(np.clip(v,0,5))]
            if t>.62 and(x*2+y)%5==0:o[y,x]='j'
            if t>.8:o[y,x]='jkj'[(x+y*2)%3]
    return o
def img(o,st='n',k=1):
    im=Image.new('RGBA',(W,H));px=im.load()
    for y in range(H):
        for x in range(W):
            if o[y,x]!='.':c=PAL[st][ord(o[y,x])-97];px[x,y]=(*[int(c[i:i+2],16)for i in(0,2,4)],255)
    return im.resize((W*k,H*k),Image.NEAREST)
if __name__=='__main__':
    A={s:art(s)for s in SHP};J=R/'src/cursor.js'
    t="const CUA={w:%d,h:%d,pal:{%s},%s};"%(W,H,','.join("%s:'%s'"%(k,''.join(p))for k,p in PAL.items()),','.join("%s:[%d,%d,'%s']"%(s,*TIP[s],''.join(a.ravel()))for s,a in A.items()))
    if '--dry'not in sys.argv:J.write_text(re.sub(r'const CUA=\{.*\};',lambda m:t,J.read_text(encoding='utf-8'),count=1),encoding='utf-8')
    if len(sys.argv)>1:
        K=18;V=[('point','n'),('point','f'),('point','u'),('press','n')];sh=Image.new('RGBA',((W*K+10)*4+60,H*K+20),(70,74,66,255))
        for i,(s,c)in enumerate(V):sh.alpha_composite(img(A[s],c,K),(10+i*(W*K+10),10));sh.alpha_composite(img(A[s],c,2),((W*K+10)*4+10,10+i*60))
        sh.save(sys.argv[1])
