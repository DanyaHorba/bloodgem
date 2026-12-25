import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1440,'height':810});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/bloodgem/index.html')
  for i,(q,w) in enumerate([('top',2500),('rel',2500),('folk',1500),('shots',1500),('dev',1200)]):
   await pg.evaluate("q=>document.getElementById(q).scrollIntoView({behavior:'instant'})",q);await pg.wait_for_timeout(w);await pg.screenshot(path=f'/tmp/st{i}.jpg',type='jpeg')
  await pg.evaluate("document.getElementById('lg').click()");await pg.set_viewport_size({'width':390,'height':800})
  for i,q in enumerate(['top','rel','folk','dev']):
   await pg.evaluate("q=>document.getElementById(q).scrollIntoView({behavior:'instant'})",q);await pg.wait_for_timeout(1300);await pg.screenshot(path=f'/tmp/sm{i}.jpg',type='jpeg')
  print(await pg.evaluate("document.documentElement.scrollWidth"))
  await b.close()
asyncio.run(main())
