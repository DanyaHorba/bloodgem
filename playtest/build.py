# Збирає сторінку плейтесту:  python3 playtest/build.py  ->  playtest.html
# Гру, її номер версії й список змін не чіпає: бере вже зібраний play.html і додає до нього код секрету й меню стрибків.
import pathlib,base64,io
from PIL import Image
R=pathlib.Path(__file__).resolve().parent.parent;D=R/'playtest';rd=lambda n:(D/n).read_text(encoding='utf-8')
h=(R/'play.html').read_text(encoding='utf-8')
def one(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
esc=lambda s:s.replace('</script','<\\/script')
one('<title>Vesperith</title>','<title>Vesperith, тест</title><meta name="robots" content="noindex,nofollow,noarchive"><script>'+esc(rd('shim.js'))+'</script>')
one('const clCan=()=>','const clCan=()=>false&&')
for t in('<link rel="manifest" href="play.webmanifest">',):one(t,'')
i=h.index('<meta name="claude:search"');h=h[:i]+h[h.index('>',i)+1:]
im=Image.open(D/'nul.png').convert('RGBA');ic=[]
for box in((114,58,166,110),(112,56,168,112)):
    b=io.BytesIO();im.crop(box).resize((box[2]-box[0])*2 if 0 else (208 if box[0]==114 else 224,)*2,0).save(b,'PNG',optimize=True);ic.append('data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
css='<style>'+rd('veil.css')+rd('jump.css')+'</style>'
js='<script>const VNI='+repr(ic)+';\n'+esc(rd('stab.js')+rd('veil.js'))+'</script>\n<script>'+esc(rd('jump.js'))+'</script>'
i=h.index('</head><body>\n<canvas id="c"');h=h[:i]+css+h[i:]
i=h.rindex('</body>');h=h[:i]+js+'\n'+h[i:]
(R/'playtest.html').write_text(h,encoding='utf-8');print('playtest.html',len(h))
