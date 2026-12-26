# робить bot4.json (бот із tools/tests/bot4.py) для camp.js і stat.js: python3 ext.py
import ast,re,json,os
D=os.path.dirname(os.path.abspath(__file__));os.chdir(D+'/..')
t=ast.parse(open('bot4.py').read());env={'re':re,'open':open}
for n in t.body:
    if isinstance(n,ast.Assign): exec(compile(ast.Module([n],[]),'x','exec'),env)
setup=[c.value for c in ast.walk(t) if isinstance(c,ast.Constant) and isinstance(c.value,str) and c.value.startswith('async([act,k,mx,nw])')][0]
json.dump({'BOT':env['BOT'],'SET':setup},open(D+'/bot4.json','w'),ensure_ascii=False)
