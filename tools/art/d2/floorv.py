import sys,subprocess;sys.path.insert(0,sys.path[0])
from view import rd
from PIL import Image,ImageDraw
import numpy as np
K=[int(k) for k in sys.argv[2:]];W=640;o=Image.new('RGB',(W*3,330*((len(K)+2)//3)))
for n,k in enumerate(K):
    t=rd(subprocess.run(['/tmp/floor',str(k)] if k else ['/tmp/ground','0'],capture_output=True).stdout)[0][:,:,:3];im=Image.new('RGB',(W,328))
    m=Image.new('L',(32,16));d=ImageDraw.Draw(m)
    for y in range(16):
        h=y*2+2 if y<8 else(15-y)*2+2;d.rectangle((16-h,y,15+h,y),fill=255)
    for j in range(-30,50):
        for i in range(-30,50):
            X=(i-j)*16+W//2;Y=(i+j)*8-60
            if -32<X<W and -16<Y<328:a,b=i%16,j%16;im.paste(Image.fromarray(t[b*16:b*16+16,a*32:a*32+32].copy()),(X,Y),m)
    o.paste(im,(n%3*W,n//3*330))
o.save(sys.argv[1])
