# Письмо на сувої: дев'ять знаків-сердець три на три, між ними дрібні рядки. Своя вигадана абетка. INK 512x256, SG: де котрий знак (u,v,половина розміру)
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
Q=4
def sig(d,cx,cy,r,rnd,w):# знак: стовбур, гілки, гачок і крапки
    L=lambda P:d.line([(cx+x*r,cy+y*r) for x,y in P],fill=255,width=w,joint='curve')
    k=rnd.integers(0,9999);R=np.random.default_rng(k);L([(0,-1),(0,1)])
    for i in range(R.integers(2,4)):
        y=R.uniform(-.8,.4);s=R.choice([-1,1]);x=R.uniform(.45,.9)*s;L([(0,y),(x,y+R.uniform(-.35,.45)),(x*R.uniform(.5,1.1),y+R.uniform(.5,.9))][:R.integers(2,4)])
    m=R.integers(0,3)
    if m==0:L([(-.6,.75),(0,1),(.6,.75)])
    if m==1:L([(-.55,-.7),(0,-1),(.55,-.7)])
    if m==2:L([(-.7,.1),(.7,-.1)])
    for i in range(2):
        a,b=R.uniform(-.9,.9),R.uniform(-.9,.9);e=w*.62;d.ellipse([cx+a*r-e,cy+b*r-e,cx+a*r+e,cy+b*r+e],fill=255)
SG=[(.5+(i%3-1)*.265,.235+(i//3)*.262,.088) for i in range(9)]
def ink():
    im=Image.new('L',(256*Q,512*Q));d=ImageDraw.Draw(im);R=np.random.default_rng(77)
    for i,(u,v,r) in enumerate(SG):
        cx,cy=u*256*Q,v*512*Q;sig(d,cx,cy,r*256*Q*1.22,R,int(9.5*Q))
    for v in (.085,.115,.355,.378,.617,.640,.880,.905):# дрібні рядки
        x=.15*256*Q
        while x<.85*256*Q:
            w=R.uniform(7,14)*Q;y=v*512*Q;h=6*Q
            d.line([(x,y-h*R.uniform(.3,1)),(x+w*.3,y+h*R.uniform(.2,1)),(x+w*.7,y-h*R.uniform(0,.9))],fill=225,width=int(2.8*Q));x+=w+R.uniform(1.5,6)*Q
    a=np.asarray(im.filter(ImageFilter.GaussianBlur(Q*.5)).resize((256,512),Image.BOX)).astype(float);n=R.normal(0,1,(64,32));n=np.asarray(Image.fromarray(n.astype(np.float32)).resize((256,512),Image.BICUBIC));return np.clip(a*(1.02-.16*np.abs(n)),0,255).astype(np.uint8)
if __name__=='__main__':ink().tofile('/tmp/ink.raw');Image.fromarray(ink()).save('/tmp/ink.png')
