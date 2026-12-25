import asyncio,sys
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(1500)
  await pg.evaluate("""async()=>{AK.cur='Т';S={v:2,p:newHero('pal'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:4,lv:40});S.p.god=1;for(const f of[a2Load,a3Load,a4Load,a5Load])await new Promise(r=>f(r))}""")
  for n in map(int,sys.argv[1].split(',')):
   for v in range(int(sys.argv[2])):
    await pg.evaluate("""([n,v])=>{TK=null;n<3?newArea(n):a3New(n);S.a.seed=77;S.a.inn=1;S.a.st=1;S.a.kn=1;S.tw=0;const m=genArea(n,77);const q=m.obj.filter(o=>!['prop','torch','npc','cool'].includes(o.k)&&Math.hypot(o.x-(m.cx||0),o.y-(m.cy||0))>26);const t=m.mobs[(v*2+1)*(m.mobs.length/(2*3)|0)]||{x:m.start.x,y:m.start.y};S.a.rs=[t.x,t.y];stats();enter();es=[];show('play');banner=null;KQ=[];knT=0;P.inv=1e9}""",[n,v]);await pg.wait_for_timeout(1300);await pg.evaluate("es=[];TK=null;show('play')");await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'/tmp/t_{n:02d}_{v}.jpg',type='jpeg',quality=85)
  await b.close()
asyncio.run(main())
