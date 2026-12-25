# Збирає src/ в один файл play.html:  python3 tools/build.py
import re,pathlib
R=pathlib.Path(__file__).resolve().parent.parent;D=R/'src'
rd=lambda n:(D/n).read_text(encoding='utf-8')
out=R/'play.html';h=rd('index.html')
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
out.write_text(h,encoding='utf-8');print('play.html',len(h))
