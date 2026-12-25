import asyncio,sys
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(2500)
  for i,n in enumerate(map(int,sys.argv[1:])):
   await pg.evaluate("""n=>{AK.cur='Т';const c=['nec','dru','bar','pal','sor'][n/3|0]||'ama';S={v:2,p:newHero(c),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:n/3|0,lv:20});newArea(0);if(n>2)a3New(n);S.tw=n>2?7:1;stats();enter();show('play');save();menu()}""",n)
   await pg.wait_for_timeout(1800);await pg.screenshot(path=f'/tmp/mn_{n}.jpg',type='jpeg',quality=80)
   await pg.evaluate("()=>{$('play').click()}");await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/ms_{n}.jpg',type='jpeg',quality=80);await pg.evaluate("()=>menu()")
  await b.close()
asyncio.run(main())
