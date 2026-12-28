# Краєвид сторінки Vesperith II: python3 site2.py (спершу r.sh v2 720 405 40 /tmp/cin/v2L.bin 0xff 0 і r.sh v2 300 600 44 /tmp/cin/v2P.bin 0xff 1) -> img/v2/{l,p}{0,1}.webp, 0 холод, 1 заграва
import os,sys,numpy as np,cv2
from PIL import Image
from dev import load,tone
D=os.path.dirname(os.path.abspath(__file__))+'/../../../img/v2/';BY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])
def den(a,h):return cv2.fastNlMeansDenoisingColored((np.clip(a,0,1)*255+.5).astype(np.uint8)[...,::-1].copy(),None,h,h*1.3,5,15)[...,::-1].astype(np.float32)/255
def look(a,h):
    a=den(a,h);b=cv2.GaussianBlur(a,(0,0),9);a=np.clip(a+(a-b)*.40,0,1);b=cv2.GaussianBlur(a,(0,0),.8);a=np.clip(a+(a-b)*.35,0,1);hh,w=a.shape[:2]
    a=a*255+(np.tile(BY,(hh//4+1,w//4+1))[:hh,:w,None]-7.5)*.38;return np.clip(np.round(a/5)*5,0,255).astype(np.uint8)
for n in sys.argv[1:]or'lp':
    P,_,DE=load(f'/tmp/cin/v2{n.upper()}.bin');c=P[0].copy();L=c.mean(-1);k=np.minimum(1,.16/np.maximum(L,1e-4))**.8;k[:int(len(k)*.55)]=1;c*=k[...,None] # один відблиск на кризі засліплював
    y=np.linspace(0,1,len(c))[:,None,None];sky=(P[0].mean(-1)>=0)[...,None]*np.clip((.50-y)/.06,0,1);dk=(DE>85)[...,None];c*=1-.42*sky*dk # темніше небо, щоб літери читалися
    w=P[1]*(.55 if n=='p' else .8)*np.array([1.05,.92,.85],np.float32)
    for i,a in enumerate((tone(c,.66,1.02)*np.array([.92,1.02,1.05]),tone(c*.42+w,.62,1.05))):
        im=Image.fromarray(look(a,2.2));im.save(D+f'{n}{i}.webp',quality=84,method=6);im.save(f'/tmp/cin/s_{n}{i}.png');print(n,i,os.path.getsize(D+f'{n}{i}.webp'))
