#!/usr/bin/env python3
# Збирає аркуші: python3 pack.py items|ui|world  ->  boss/d2i.js, boss/d2u.js, boss/d2w.js
import sys,subprocess,io,base64,json,pathlib,numpy as np
from PIL import Image
D=pathlib.Path(__file__).resolve().parent;sys.path.insert(0,str(D));from view import rd
OUT=D.parents[2]/'boss'
def cc(n):subprocess.run(['gcc','-O3','-march=native','-ffast-math','-fopenmp',str(D/(n+'.c')),'-o','/tmp/'+n,'-lm'],check=True)
def b64(im,**k):b=io.BytesIO();im.save(b,'WEBP',method=6,**k);return'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def shelf(L,W):
    o={};x=y=h=0
    for k,(w,hh) in sorted(L.items(),key=lambda t:(-t[1][1],-t[1][0])):
        if x+w>W:x=0;y+=h+1;h=0
        o[k]=(x,y,w,hh);x+=w+1;h=max(h,hh)
    return o,y+h
def run(ex,a):return rd(subprocess.run(['/tmp/'+ex,*a],capture_output=True,check=True).stdout)
def items():
    cc('items');N=['ar','shield','gl','bo','be','ri','am','axe','mace','bow','staff','wand','sickle','spear','dagger','star','totem','quiver','orb','skull']
    A=[(f'{n}{b}',f'{n}:{b}:2:0') for n in N for b in range(3)]
    A+=[(f'charm{b}',f'charm:{b}:0') for b in range(3)]+[(f'rune{t}',f'rune:0:{t}') for t in range(12)]+[(f'gem{g}{b}',f'gem:{b}:0:{g}') for g in range(7) for b in range(5)]
    A+=[(f'rew{b}',f'rew:{b}:0:{g}') for b,g in enumerate([11,10,0,9,12])]+[(f'cre{b}',f'cre:{b}:0:{8+b}') for b in range(3)]+[(f'w4{b}',f'w4:{b}:0:10') for b in range(8)]+[('flask0','flask:0:0:13'),('flask1','flask:1:0:11'),('flask2','flask:1:0:8')]
    T=dict(zip([a for a,_ in A],run('items',['56',*[a for _,a in A]])));R,H=shelf({k:(t.shape[1],t.shape[0]) for k,t in T.items()},900)
    im=np.zeros((H,900,4),np.uint8);mk=np.zeros((H,900,3),np.uint8)
    for k,t in T.items():x,y,w,h=R[k];im[y:y+h,x:x+w]=t[:,:,:4];mk[y:y+h,x:x+w]=t[:,:,4:7]//32*32
    a=Image.fromarray(im,'RGBA');a.save('/tmp/d2i.png');(OUT/'d2i.js').write_text('d2Load("i",'+json.dumps({'s':b64(a,quality=90,alpha_quality=95),'m':b64(Image.fromarray(mk),lossless=True),'r':R},separators=(',',':'))+')')
def ui():
    cc('ui');o={n:b64(Image.fromarray(run('ui',[n])[0][:,:,:4].copy(),'RGBA'),**({'quality':88} if n in('stone','liq') else {'lossless':True})) for n in('stone','frame','boss','orb','glass','liq','btn','stick','knob')}
    (OUT/'d2u.js').write_text('d2Load("u",'+json.dumps(o,separators=(',',':'))+')')
def world():
    cc('world');L=[l.split() for l in subprocess.run(['/tmp/world','list'],capture_output=True,text=True).stdout.splitlines()]
    T=dict(zip([l[0] for l in L],run('world',[l[0] for l in L])));R,H=shelf({k:(t.shape[1],t.shape[0]) for k,t in T.items()},900);im=np.zeros((H,900,4),np.uint8)
    for k,t in T.items():
        x,y,w,h=R[k];t=t[:,:,:4].copy();t[:,:,3]=np.where(t[:,:,3]>=110,255,0);im[y:y+h,x:x+w]=t
    for l in L:R[l[0]]=[*R[l[0]],int(l[3])]
    cc('ground');G=np.concatenate([run('ground',[str(k)])[0][:,:,:3] for k in(0,1)]);
    a=Image.fromarray(im,'RGBA');a.save('/tmp/d2w.png');(OUT/'d2w.js').write_text('d2Load("w",'+json.dumps({'s':b64(a,quality=88,alpha_quality=100),'r':R,'g':b64(Image.fromarray(G),quality=88)},separators=(',',':'))+')')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]();print(n,(OUT/('d2'+{'items':'i','ui':'u','world':'w'}[n]+'.js')).stat().st_size//1024,'КБ')
