# Напис стає полем відстаней для трасувальника: python3 font.py шрифт.woff2 текст вихід.sdf
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import distance_transform_edt as E
from fontTools.ttLib import TTFont
f=TTFont(sys.argv[1]);f.flavor=None;f.save('/tmp/cin/f.ttf');F=ImageFont.truetype('/tmp/cin/f.ttf',420)
b=F.getbbox(sys.argv[2]);W,H=b[2]-b[0]+240,b[3]-b[1]+240;I=Image.new('L',(W,H));ImageDraw.Draw(I).text((120-b[0],120-b[1]),sys.argv[2],font=F,fill=255)
a=np.array(I)>127;d=(E(~a)-E(a)).astype(np.float32);d=d[::3,::3]/3
with open(sys.argv[3],'wb')as o:o.write(np.array([d.shape[1],d.shape[0]],dtype=np.int32).tobytes());o.write(d.tobytes())
print(d.shape)
