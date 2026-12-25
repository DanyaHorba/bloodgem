import asyncio,re,json
from playwright.async_api import async_playwright
L=set()
for f in ['folk.js','title.js','who.js','act4.js','act5.js','act3.js','way.js','act2.js','wild.js','field.js','map.js','ui.js','gemfx.js','friends.js']:
    s=re.sub(r'//[^\n]*','',open('/home/claude/gc2/'+f).read())
    for q in re.findall(r"'((?:[^'\\\n]|\\.)*)'",s):
        if re.search('[а-яіїєґА-ЯІЇЄҐ]',q) and '<' not in q and '${' not in q: L.add(q)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page();await pg.goto('file:///home/claude/gc2/index.html');await pg.wait_for_timeout(900)
  r=await pg.evaluate("L=>{setLang('en');return L.filter(t=>/[а-яіїєґ]/i.test(tr(t))).map(t=>[t,tr(t)])}",sorted(L));
  for a in r:print(a)
  await b.close()
asyncio.run(main())
