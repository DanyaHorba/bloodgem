import sys,cv2
from c2 import *
r=R(2);W,H=620,640
SC=dict(bear=215,wolf=260,spiderq=175,wyrm=190,golemi=200,blizz=190,queen=195)
def one(k,dr=1.15*pi/4,an='idle',u=.12,sc=None):
    return finish(r.go(ALL[k](an,u).text(W,H,W/2,H*.86 if k not in('spiderq','bear','wolf') else H*.74,sc or SC.get(k,205),dr),W,H))
if __name__=='__main__':
    for k in sys.argv[1].split(','):
        im=one(k);cv2.imwrite(f'/tmp/L_{k}.png',cv2.cvtColor(im,cv2.COLOR_RGBA2BGRA))
