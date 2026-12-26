# Курсор гри: мала темна латна рука, що вказує вгору ліворуч.  python3 tools/art/cursor.py [аркуш.png]
# Малюнок власний, зліплений з пластин і дочищений руками. # обвід, 0..6 сталь від тіні до відблиску.
# Пише рядок CUA у src/cursor.js: літера на піксель, по палітрі на стан (n звичайний, f над ворогом, u над річчю чи кнопкою).
import sys,re,pathlib
from PIL import Image
R=pathlib.Path(__file__).resolve().parents[2]
ART='''
.##................
#65##..............
#6543#.............
.#5543#............
.#45543#.##.......
..#34540#54#......
...#321243322##...
...#30444300441#..
....#3444321231#..
.....#3443243044#.
....##2333543142#.
...#541125432111#.
...#5455443211012#
....#234332111043#
.....#2201111144#.
......####0014##..
.........#044#....
.........#33#.....
..........##......
'''.strip('\n').split('\n')
W,H=max(map(len,ART)),len(ART);ART=[r.ljust(W,'.')for r in ART]
ST=['19191e','32333a','50525a','757981','9ea2a7','c8cac6','f0eee2'];rgb=lambda h:[int(h[i:i+2],16)for i in(0,2,4)]
# інше світло на тій самій сталі: q скільки, і лише на світлих площинах
def lit(c,q):return[''.join('%02x'%round(a+(b-a)*q*max(0,i-2)/4)for a,b in zip(rgb(h),c))for i,h in enumerate(ST)]
PAL=dict(n=['070608']+ST,f=['070608']+lit((255,90,40),.26),u=['070608']+lit((255,236,180),.34))
rows=''.join('.'if c=='.'else 'a'if c=='#'else chr(98+int(c))for r in ART for c in r)
def img(st='n',k=1):
    im=Image.new('RGBA',(W,H))
    for i,c in enumerate(rows):
        if c!='.':im.putpixel((i%W,i//W),(*rgb(PAL[st][ord(c)-97]),255))
    return im.resize((W*k,H*k),Image.NEAREST)
if __name__=='__main__':
    # press: та сама рука, відсунута на піксель, ніби тицьнула
    J=R/'src/cursor.js';t="const CUA={w:%d,h:%d,pal:{%s},point:[1,1,'%s'],press:[0,0,0]};"%(W,H,','.join("%s:'%s'"%(k,''.join(p))for k,p in PAL.items()),rows)
    J.write_text(re.sub(r'const CUA=\{.*\};',lambda m:t,J.read_text(encoding='utf-8'),count=1),encoding='utf-8')
    if len(sys.argv)>1:
        K=22;s=Image.new('RGBA',((W*K+10)*3+70,H*K+10),(62,62,56,255))
        for i,q in enumerate('nfu'):s.alpha_composite(img(q,K),(i*(W*K+10),5));s.alpha_composite(img(q,2),((W*K+10)*3+10,10+i*60))
        s.save(sys.argv[1])
