#!/usr/bin/env python3
# Збирає аркуші: python3 pack.py items|ui|world|camp  ->  boss/d2i.js, d2u.js, d2w.js, d2c.js
import sys,subprocess,io,base64,json,pathlib,numpy as np
from PIL import Image
D=pathlib.Path(__file__).resolve().parent;sys.path.insert(0,str(D));from view import rd
D_=D;OUT=D.parents[2]/'boss'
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
    cc('items');N=['ar','shield','gl','bo','be','ri','am','axe','mace','bow','staff','wand','sickle','spear','dagger','star','totem','quiver','orb','skull','sling','retort','wraps','beads']
    A=[(f'{n}{b}',f'{n}:{b}:2:0') for n in N for b in range(3)]
    # одяг за родом: 3-5 ухилення, 6-8 щит, ar9 кіраса; шкірянка береться зі шкіряної куртки
    A+=[(f'{n}{b}',f'{n}:{b}:2:0') for n in('ar','gl','bo','be') for b in range(3,9) if (n,b)!=('ar',4)]+[('ar9','ar:9:2:0')]
    A+=[(f'charm{b}',f'charm:{b}:0') for b in range(3)]+[(f'rune{t}',f'rune:0:{t}') for t in range(12)]+[(f'gem{g}{b}',f'gem:{b}:0:{g}') for g in range(7) for b in range(5)]
    A+=[(f'rew{b}',f'rew:{b}:0:{g}') for b,g in enumerate([11,10,0,9,12])]+[(f'cre{b}',f'cre:{b}:0:{8+b}') for b in range(3)]+[(f'w4{b}',f'w4:{b}:0:10') for b in range(8)]+[('w48','w4a:0:0:10'),('w49','w4b:0:0:10')]+[('flask0','flask:0:0:13'),('flask1','flask:1:0:11'),('flask2','flask:1:0:8')]
    T=dict(zip([a for a,_ in A],run('items',['56',*[a for _,a in A]])));R,H=shelf({k:(t.shape[1],t.shape[0]) for k,t in T.items()},900)
    im=np.zeros((H,900,4),np.uint8);mk=np.zeros((H,900,3),np.uint8)
    for k,t in T.items():x,y,w,h=R[k];im[y:y+h,x:x+w]=t[:,:,:4];mk[y:y+h,x:x+w]=t[:,:,4:7]//32*32
    a=Image.fromarray(im,'RGBA');a.save('/tmp/d2i.png');(OUT/'d2i.js').write_text('d2Load("i",'+json.dumps({'s':b64(a,quality=90,alpha_quality=95),'m':b64(Image.fromarray(mk),lossless=True),'r':R},separators=(',',':'))+')')
# частини комплектів (sets.h): десять героїв по чотири, номер комірки = герой*4 + частина (src/sets.js)
SZ='s23 s22 s21 s22 s22 s22 s22 s11 s22 s23 s11 s11 s22 s23 s21 s11 s23 s22 s22 s11 s23 s22 s22 s11 s22 s22 s22 s11 s22 s23 s21 s22 s22 s22 s21 s11 s23 s21 s22 s22'.split()
def sets():
    cc('items');T={f'set{n}':t for n,t in enumerate(run('items',['56',*[f'{k}:{n}:2:0' for n,k in enumerate(SZ)]]))};R,H=shelf({k:(t.shape[1],t.shape[0]) for k,t in T.items()},700);im=np.zeros((H,700,4),np.uint8)
    for k,t in T.items():x,y,w,h=R[k];im[y:y+h,x:x+w]=t[:,:,:4]
    a=Image.fromarray(im,'RGBA');a.save('/tmp/d2s.png');out('s',{'s':b64(a,quality=90,alpha_quality=95),'r':R})
def ui():
    cc('ui');o={n:b64(Image.fromarray(run('ui',[n])[0][:,:,:4].copy(),'RGBA'),**({'quality':88} if n in('stone','liq') else {'lossless':True})) for n in('stone','frame','boss','orb','glass','liq','btn','stick','knob')}
    (OUT/'d2u.js').write_text('d2Load("u",'+json.dumps(o,separators=(',',':'))+')')
def lit(t,k):t=t.copy();c=t[:,:,:3].astype(float)/255;t[:,:,:3]=np.clip((1-(1-np.clip(c,0,1))**k)*255,0,255);return t # світліше, та білого не випалює
def caps(keys,spp='36',D=None):
    from capsbin import enc
    cc('caps');D=D or json.loads((D_/'caps.json').read_text());r=subprocess.run(['/tmp/caps',spp],input=enc(D,keys),capture_output=True,check=True).stdout
    return {k:(t[:,:,:4].copy(),round(D[k]['oy0'])) for k,t in zip(keys,rd(r))}
def atlas(T,W=1000):# лише видима частина кожного малюнка, довкола неї його повний розмір
    B={}
    for k,(t,oy) in T.items():
        t[:,:,3]=np.where(t[:,:,3]>=110,255,0);ys,xs=np.where(t[:,:,3])
        if not len(ys):print('порожній',k);continue
        B[k]=(t[ys.min():ys.max()+1,xs.min():xs.max()+1],xs.min(),ys.min(),t.shape[1],t.shape[0],oy)
    R,H=shelf({k:(b[0].shape[1],b[0].shape[0]) for k,b in B.items()},W);im=np.zeros((H,W,4),np.uint8)
    for k,b in B.items():x,y,w,h=R[k];im[y:y+h,x:x+w]=b[0]
    return Image.fromarray(im,'RGBA'),{k:[*R[k],*map(int,b[1:])] for k,b in B.items()}
def floors(K):
    cc('floor');cc('ground');return {str(k):b64(Image.fromarray(lit(run('ground',[k[1:]])[0][:,:,:3],1.12)) if str(k)[0]=='g' else Image.fromarray(lit(run('floor',[str(k)])[0][:,:,:3],1.22 if k<3 else 1.2 if k in(6,8) else 1.12 if k in(9,10,11,30,31,32) else 1.)),quality=86) for k in K}
def grass(m):g=lit(run('ground',['0'])[0][:,:,:3],1.15).astype(float)*m;return b64(Image.fromarray(np.clip(g,0,255).astype(np.uint8)),quality=86)
# акти II-V: декорації малює tools/art/props.py, p3.py, p4.py, p5.py зі змінною D2=1 (rmd.c), тут лише складаємо: 'a2'..'a5'
AF={2:[3,4,5],3:[6,7,8,17,4],4:[9,10,11,18],5:[30,31,32,33]}
def act(a):
    if a==2:m=json.load(open('/tmp/a2/a_props.json'));im='data:image/webp;base64,'+base64.b64encode(open('/tmp/a2/a_props.webp','rb').read()).decode()
    else:m,im=json.load(open(f'/tmp/p{a}.json'))
    f=floors(AF[a])
    if a==3:f['16']=grass([.74,1.04,.70])
    if a==5:f['34']=grass([.92,1.06,.78])
    o={'s':im,'q':m,'f':f}
    if a==2:o['w']={'5':walls(5)}
    out(f'a{a}',o)
def a2():act(2)
def a3():act(3)
def a4():act(4)
def a5():act(5)
def walls(k):# чотири високі, з факелом, чотири низькі: один рядок 288 на 66
    import wallv;cc('wall');o=Image.new('RGBA',(288,66))
    for i,a in enumerate([(50,0),(50,1),(50,2),(50,3),(50,0,1),(11,0),(11,1),(11,2),(11,3)]):o.paste(Image.fromarray(lit(np.array(wallv.R(k,*a)),1.08 if k<3 else 1.),'RGBA'),(i*32,0))
    return b64(o,quality=90,alpha_quality=100)
CAMP=('tw_','gl_','tsail','sv','tyb','tyl','frb','frc','frs')
def out(n,o):(OUT/f'd2{n}.js').write_text(f'd2Load("{n}",'+json.dumps(o,separators=(',',':'))+')')
def world():
    cc('world');L=[l.split() for l in subprocess.run(['/tmp/world','list'],capture_output=True,text=True).stdout.splitlines()]
    T={l[0]:(lit(t[:,:,:4],1.45 if l[0][:3]=='pal' else .82 if l[0][:4]=='d2lo' else 1.15),int(l[3])) for l,t in zip(L,run('world',[l[0] for l in L]))};D=json.loads((D_/'caps.json').read_text())
    T.update(caps([k for k in D if k not in T and not k.startswith(CAMP)]));a,R=atlas(T);a.save('/tmp/d2w.png');out('w',{'s':b64(a,quality=86,alpha_quality=100),'r':R,'f':floors(['g0','g1',1,2]),'w':{'1':walls(1),'2':walls(2)}})
def camp():D=json.loads((D_/'caps.json').read_text());a,R=atlas(caps([k for k in D if k.startswith(CAMP)]));a.save('/tmp/d2c.png');out('c',{'s':b64(a,quality=86,alpha_quality=100),'r':R})
def ny():# новорічні декорації (src/ny_art.js): опис капсулами знімає tools/art/d2/ny.js у /tmp/ny.json
    subprocess.run(['node',str(D/'ny.js')],check=True);D_J=json.loads(pathlib.Path('/tmp/ny.json').read_text());a,R=atlas(caps(list(D_J),D=D_J),600);a.save('/tmp/d2ny.png');(OUT/'d2ny.js').write_text('d2Load("c",'+json.dumps({'s':b64(a,quality=88,alpha_quality=100),'r':R},separators=(',',':'))+')')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]();print(n,(OUT/('d2'+({'items':'i','sets':'s','ui':'u','world':'w','camp':'c','ny':'ny'}|{f'a{i}':f'a{i}' for i in(2,3,4,5)}|{})[n]+'.js')).stat().st_size//1024,'КБ')
