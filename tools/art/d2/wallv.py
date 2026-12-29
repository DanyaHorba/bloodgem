import sys,subprocess;sys.path.insert(0,sys.path[0])
from view import rd
from PIL import Image
import numpy as np
def cut(t,h):# силует клітинки
    o=t[:,:,:4].copy();o[:,:,3]=0
    for x in range(32):
        q=x if x<16 else 31-x;y0=7-(q>>1);o[y0:8+(q>>1)+h,x,3]=255
    return o
R=lambda k,h,v,t=0:Image.fromarray(cut(rd(subprocess.run(['/tmp/wall',*map(str,(k,h,v,t))],capture_output=True).stdout)[0],h),'RGBA')
if __name__=='__main__':
    o=Image.new('RGB',(960,3*170),(24,22,22))
    for n,k in enumerate((1,2,5)):
        W=[R(k,50,v) for v in range(4)]+[R(k,50,0,1)];S=[R(k,11,v) for v in range(4)]
        for i in range(12):w=W[[0,1,0,2,0,3,1,4,0,3,2,0][i]];o.paste(w,(200-i*16,n*170+10+i*8),w)
        for i in range(12):w=W[[0,1,0,2,0,3,1,0,0,3,2,0][i]];o.paste(w,(200+i*16,n*170+10+i*8),w)
        for i in range(9):w=S[i%4];o.paste(w,(420+i*16,n*170+40+i*8),w)
        for i,w in enumerate(W):o.paste(w,(600+i*40,n*170+40),w)
    o.resize((1920,1020),0).save(sys.argv[1])
