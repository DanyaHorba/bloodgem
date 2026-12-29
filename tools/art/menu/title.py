# Напис Vesperith у меню. Літери шрифту Mire (Metal Mania, OFL) з src/font.css, ті самі розмір і кольори, що були завжди;
# скрипт лише робить із рівної заливки кований метал: скошений край під світло згори ліворуч, вм'ятини, щербини, чорний контур без «наліпки».
#   python3 tools/art/menu/title.py [перегляд.png]   пише src/title_art.js; з переглядом лише картинку
import sys,re,io,json,base64,pathlib
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
from fontTools.ttLib import TTFont
R=pathlib.Path(__file__).resolve().parents[3]
css=(R/'src/font.css').read_text(encoding='utf-8');css=css[css.index('font-family:Mire'):]
t=TTFont(io.BytesIO(base64.b64decode(re.search(r'base64,([^)"\']+)',css).group(1))));t.flavor=None;buf=io.BytesIO();t.save(buf);buf.seek(0)
SS=2;F0=300;F=F0*SS;font=ImageFont.truetype(buf,F);tw=font.getlength('Vesperith')
W0,H0=int(np.ceil(tw/SS+F0*.5)),int(np.ceil(F0*1.62));w,h=W0*SS,H0*SS;by=h-F*.425
im=Image.new('L',(w,h));ImageDraw.Draw(im).text((w/2-tw/2,by),'Vesperith',font=font,fill=255,anchor='ls');M0=np.asarray(im)>127
yy,xx=np.mgrid[0:h,0:w]
def noise(sc,o=4,seed=0):
    r=np.random.default_rng(seed);a=np.zeros((h,w));amp=1;s=0
    for k in range(o):
        g=r.random((int(h/sc)+4,int(w/sc)+4));a+=nd.zoom(g,(h/(g.shape[0]-3),w/(g.shape[1]-3)),order=1)[:h,:w]*amp;s+=amp;amp*=.5;sc=max(2,sc/2)
    return a/s
# щербини: рідкі, різні на кожній літері, форму не міняють
M0=nd.distance_transform_edt(~M0)<F*.005;d=nd.distance_transform_edt(M0);er=np.clip((noise(F*.075,2,5)-.735)*F*.22,0,F*.020)
M=nd.binary_opening(d>er,iterations=2);lb,k=nd.label(M);sz=nd.sum(M,lb,range(k+1));M=sz[lb]>F*F*.01;d=nd.distance_transform_edt(M)
bv=F*(.024+(noise(F*.09,2,14)-.5)*.022);e=np.clip(nd.gaussian_filter(d,1.5)/bv,0,1)
# пласке лице з кількома ударами молота, скіс рівний і гострий
Ht=bv*.95*e+(noise(F*.17,1,11)-.5)*F*.030+(noise(F*.06,2,12)-.5)*F*.008+(noise(F*.007,1,13)-.5)*F*.0014
Ht=nd.gaussian_filter(Ht,1.1);gy,gx=np.gradient(Ht);nz=1/np.sqrt(gx*gx+gy*gy+1);nx,ny=-gx*nz,-gy*nz
def lam(*a):a=np.array(a,float);a/=np.linalg.norm(a);return np.clip(nx*a[0]+ny*a[1]+nz*a[2],0,None)
key=lam(-.45,-.70,.55);flat=.55/np.linalg.norm([.45,.70,.55]);low=lam(.25,.90,.35)
# кольори старої назви, лише межі між ними нерівні
v=(yy-(by-F*.82))/(F*.94)+(noise(F*.20,3,21)-.5)*.17
ps=[0,.16,.42,.70,1];cs=np.array([[255,217,196],[240,106,76],[179,18,26],[92,6,12],[28,2,4]],float)
C=np.stack([np.interp(v,ps,cs[:,i]) for i in range(3)],-1)
sh=np.clip(key/flat,0,2);C=C*np.clip(.02+.98*sh**1.15,0,1.45)[...,None]
sp=(np.clip((key-.74)/.16,0,1)*np.clip(1.5-e*1.5,0,1)*np.clip(1.3-v,.35,1))[...,None];C=C*(1-sp*.8)+np.array([255,214,188])*sp*.8
C+=low[...,None]*np.clip((v-.45)*1.5,0,1)[...,None]*np.array([150,44,8])*.55
pit=np.clip((noise(F*.020,2,31)-.80)*12,0,1)*(d>F*.012);C*=(1-pit*.5)[...,None]
# контур: тонший за старий, донизу важчий, край рваний
o=nd.distance_transform_edt(~M);rg=F*(.026+(noise(F*.05,3,41)-.5)*.018);sd=nd.shift(o,(F*.022,F*.008),order=1,cval=1e3)
al=np.maximum(np.clip(rg-o+1,0,2)/2,np.clip(rg-sd+1,0,2)/2);A=np.dstack([np.full((h,w),5.),np.full((h,w),1.),np.full((h,w),3.)])
m=nd.gaussian_filter(M.astype(float),.8)[...,None];rgb=np.clip(C,0,255)*m+A*(1-m);al=np.maximum(al,m[...,0])
out=np.dstack([rgb,al*255]);out=out.reshape(H0,SS,W0,SS,4).mean((1,3)).round().clip(0,255).astype('uint8');out[out[...,3]==0]=0;img=Image.fromarray(out)
if len(sys.argv)>1:
    bg=Image.new('RGBA',img.size,(34,12,14,255));bg.alpha_composite(img);bg.convert('RGB').save(sys.argv[1]);sys.exit()
f=io.BytesIO();img.save(f,'WEBP',quality=90,alpha_quality=90,method=6)
(R/'src/title_art.js').write_text('// Напис Vesperith: малює tools/art/menu/title.py, руками не правити. Розміри в частках F, як у logo.js.\nconst NTL='+json.dumps(dict(w=W0,h=H0,F=F0,k='data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode()),separators=(',',':'))+';\n',encoding='utf-8');print(W0,H0,len(f.getvalue()))
