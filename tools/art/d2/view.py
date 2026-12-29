# швидкий перегляд: python3 view.py out.png <items|world> масштаб px назва...
import sys,subprocess,struct,numpy as np
from PIL import Image
def rd(b):
    o=[];i=0
    while i<len(b):
        w,h=struct.unpack('ii',b[i:i+8]);i+=8;o.append(np.frombuffer(b[i:i+w*h*8],np.uint8).reshape(h,w,8));i+=w*h*8
    return o
if __name__=='__main__':
    out,ex,z,*a=sys.argv[1:];z=int(z);r=subprocess.run(['/tmp/'+ex,*a],capture_output=True);L=rd(r.stdout)
    W=int(sys.argv[0]!='' and 1500)//z;x=y=hh=0;P=[]
    for t in L:
        h,w=t.shape[:2]
        if x+w>W:x=0;y+=hh+4;hh=0
        P.append((x,y));x+=w+4;hh=max(hh,h)
    im=Image.new('RGB',(W,y+hh),(11,13,40) if ex=='items' else (60,58,44))
    for t,p in zip(L,P):s=Image.fromarray(t[:,:,:4].copy(),'RGBA');im.paste(s,p,s)
    im.resize((im.width*z,im.height*z),0).save(out);print(len(L),im.size,r.stderr.decode()[-300:])
