# Збирає src/ в один файл play.html:  python3 tools/build.py
# Сама ставить номер і час версії: у верхній блок src/news.js, у play.html і у version.json. Руками їх не писати.
import re,pathlib,json,hashlib,subprocess,datetime
R=pathlib.Path(__file__).resolve().parent.parent;D=R/'src'
rd=lambda n:(D/n).read_text(encoding='utf-8')
out=R/'play.html';h=rd('index.html')

# ---------- версія ----------
# Опублікована версія береться з origin/main (після git pull), тож скільки не збирай до push, номер зростає лише на один.
# Новий номер з'являється, коли змінився код, спрайти в boss/ або список змін. Те саме зібране двічі лишає і номер, і час.
def pub(f):
    for r in('origin/main','HEAD'):
        q=subprocess.run(['git','-C',str(R),'show',r+':'+f],capture_output=True)
        if q.returncode==0:return q.stdout.decode('utf-8')
def news(s):i=s.index('const NEWS=')+11;return s[:i],json.loads(s[i:].strip().rstrip(';'))
def version():
    top,L=news(rd('news.js'));vf=R/'version.json';key=lambda b:(b.get('n'),b.get('t'))
    was=json.loads(pub('version.json')or'null');here=json.loads(vf.read_text())if vf.exists()else{}
    old=news(pub('src/news.js'))[1]if was else[b for b in L if'n'in b and b['n']!=here.get('n')]
    if not was:was={'n':max((b['n']for b in old),default=0),'h':''}
    mine={key(b):b for b in L};done={key(b)for b in old}
    old=[mine.get(key(b),b)for b in old]                                  # правки в старих записах лишаються
    new,big=([l for b in L if key(b)not in done for l in b.get(k,[])]for k in'lg')  # усе, чого ще немає на сайті, іде в одну нову версію
    m=hashlib.sha1()
    for f in sorted([*D.glob('*.js'),*D.glob('*.css'),D/'index.html',*(R/'boss').glob('*')]):
        if f.is_file()and f.name!='news.js':m.update(f.name.encode()+b'\0'+f.read_bytes())
    # новий рядок до push і той самий рядок після push мають дати однаковий відбиток
    m.update(json.dumps([[l,g]for l,g in[(new,big),*((b['l'],b.get('g',[]))for b in old)]if l],ensure_ascii=False).encode());h=m.hexdigest()[:12]
    if h==was['h']:v={k:was[k]for k in'nth'}
    else:
        n=was['n']+1;t=here['t']if here.get('h')==h and here.get('n')==n else datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
        v={'n':n,'t':t,'h':h};old.insert(0,{'n':n,'t':t,'l':new,**({'g':big}if big else{})})
        if not new:print('УВАГА: у src/news.js немає рядка про цю зміну. Якщо гравець її помітить, додай (див. CLAUDE.md).')
    for b in old:
        assert all(len(l)==2 and all(l)for l in b['l']+b.get('g',[])),'news.js: кожен рядок має бути [українською, англійською]'
    J=lambda l:json.dumps(l,ensure_ascii=False)
    s=top+'[\n'+',\n'.join('{"n":%d,"t":"%s",'%(b['n'],b['t'])+('"g":%s,'%J(b['g'])if b.get('g')else'')+'"l":['+','.join('\n '+J(l)for l in b['l'])+']}'for b in old)+'\n];\n'
    if s!=rd('news.js'):(D/'news.js').write_text(s,encoding='utf-8')
    vf.write_text(json.dumps(v)+'\n');return v
ver=version()

# портрет для меню береться з уже зібраної гри, окремим файлом у src його немає
face=re.search(r'data:image/jpeg;base64,[A-Za-z0-9+/=]+(?=" ?[^>]*>)',out.read_text(encoding='utf-8'))
h=re.sub(r'<link[^>]*(googleapis|gstatic)[^>]*>','',h)
h=re.sub(r'<link[^>]*href="([\w.]+\.css)"[^>]*>',lambda m:'<style>'+re.sub(r'@import[^;]*googleapis[^;]*;','',rd(m[1]))+'</style>',h)
h=re.sub(r'<script src="([\w.]+\.js)"></script>',lambda m:'<script>'+rd(m[1]).replace('</script','<\\/script')+'</script>',h)
if '<!doctype' not in h.lower():h='<!DOCTYPE html>\n<html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'+h
if 'src="dev.jpg"' in h:
    if not face:raise SystemExit('Не знайшла портрета в play.html')
    h=h.replace('src="dev.jpg"','src="'+face[0]+'"')
assert '7'+'291' not in h
out.write_text(h,encoding='utf-8');print('play.html',len(h),'версія',ver['n'],ver['t'])
