import sys,subprocess,json;sys.path.insert(0,sys.path[0])
from view import rd
from capsbin import enc
from PIL import Image
D=json.load(open('/home/claude/n/caps.json'));out=sys.argv[1];spp=sys.argv[2];K=sys.argv[3:]
r=subprocess.run(['/tmp/caps',spp],input=enc(D,K),capture_output=True);L=rd(r.stdout);print(len(L),r.returncode)
o=Image.new('RGB',(1700,1300),(74,70,58));x=y=h=0
for t in L:
    im=Image.fromarray(t[:,:,:4].copy(),'RGBA');z=2 if im.width<200 else 1.4;im=im.resize((int(im.width*z),int(im.height*z)),0)
    if x+im.width>1700:x=0;y+=h;h=0
    o.paste(im,(x,y),im);x+=im.width;h=max(h,im.height)
o.crop((0,0,1700,min(1300,y+h))).save(out)
