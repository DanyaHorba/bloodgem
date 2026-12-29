# Боси: портрет лишається той самий (їхній вигляд обраний), але переписаний тим самим пензлем, що й люди.
import re,io,base64,os
from kit import *
from PIL import Image
KS='mb1 mb2 king grimar mord stuj toad blekota poloz scarab blind keeper klu mirk vesper'.split()
def src(k):
    s=open(D_+f'/../../../boss/{k}.js',encoding='latin1').read();m=re.findall(r"data:image/webp;base64,([A-Za-z0-9+/=]+)",s)[-1];im=Image.open(io.BytesIO(base64.b64decode(m))).convert('RGB');assert im.size==(180,180),(k,im.size);return im
def over(k,seed=5):
    a=np.array(src(k).resize((720,720),Image.LANCZOS)).astype(np.float32)/255;yy,xx=np.mgrid[0:720,0:720].astype(np.float32)/720
    L=a.mean(2,keepdims=True);b=bl(a,30);a=np.clip(a+(a-b)*.25,0,1);a=L+(a-L)*.88;d=np.clip((np.hypot(xx-.5,(yy-.46))-.34)/.42,0,1)**1.3;a*=(1-.60*d)[...,None]
    I=np.zeros((720,720,8),np.float32);I[...,:3]=a*.92;g=np.abs(np.gradient(bl(a.mean(2),2))[0])+np.abs(np.gradient(bl(a.mean(2),2))[1]);I[...,6]=np.clip(bl(g,8)*26,0,.55)
    q=shrink(paint(I,seed,1.),180);q=q+(q-bl(q,1.1))*.55;L=(q*[.3,.55,.15]).sum(2,keepdims=True);q=q+np.array([.020,.006,-.022])*(L-.35)*1.4;q+=(np.random.RandomState(9).rand(180,180,1)-.5)*.022;return (np.clip(q,0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    build();Z=[np.vstack([np.array(src(k)),over(k)]) for k in KS]
    Image.fromarray(np.vstack([np.hstack(Z[:8]),np.hstack(Z[8:]+[Z[0]*0])])).save('/tmp/over.png')
