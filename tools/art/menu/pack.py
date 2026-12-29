# png із bake.mjs -> boss/mn.js: f палаюче поле, l жар у тріщинах; v порожнеча, r0..r2 уламки замку, s уламок із мечем. [картинка, x, y] у клітинках 800x360.
import sys,io,json,base64,pathlib
from PIL import Image
D=pathlib.Path(sys.argv[1]);R=pathlib.Path(__file__).resolve().parents[3];o={}
for k in('f','l','v','s','r0','r1','r2'):
    i=Image.open(D/(k+'.png')).convert('RGBA');bx=i.getbbox();i=i.crop(bx);a=i.getextrema()[3][0]<255
    b=io.BytesIO();(i if a else i.convert('RGB')).save(b,'WEBP',method=6,quality=90 if k!='l' else 70,alpha_quality=100 if k!='l' else 60)
    o[k]=['data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),bx[0],bx[1]];print(k,i.size,len(b.getvalue()))
m=json.loads((D/'m.json').read_text())
o['fire']=[[x,w,round(y),next((n for n,c in enumerate(m['CH'])if c[0]<=x*2-320+w<c[1]),0)]for x,w,y,_ in m['fire']];o['ch']=[[c[2]/2,c[3]/2]for c in m['CH']]
(R/'boss/mn.js').write_text('// Краєвиди головного меню: малює tools/art/menu, руками не правити.\nmnPics('+json.dumps(o)+');\n')
