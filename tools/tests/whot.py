import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for mode,n,tw in(('win',9,0),('lose',9,0),('win',2,3)):
   pg=await b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(1200)
   await pg.evaluate("""([n,tw])=>{A4R=7;A3R=7;for(const q of[...A4F,...A3F])BS[q]=BS[q]||{m:{},im:null};frame=(f=>function(){try{return f.apply(this,arguments)}catch(e){return {width:20,height:40,oy:36,top:4}}})(frame);AK.cur='Т';S={v:2,p:newHero('bar'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:n>2?3:1,lv:30});S.p.god=1;newArea(n);if(n>2)a3New(n);S.a.inn=1;S.tw=tw;if(n==2){S.done=1;S.a.bd=1;S.a.pu=2}const m=tw?null:genArea(n,S.a.seed);if(m)S.a.rs=[m.cx+.5,m.cy+2.4];stats();enter();show('play');draw=()=>{};whoGo()}""",[n,tw])
   await pg.wait_for_timeout(5000);r=[]
   for i in range(4):await pg.wait_for_timeout(600);await pg.keyboard.press('Space')
   await pg.wait_for_timeout(500);r.append(await pg.evaluate("[S.tw,NZ_z&&1,es.length]"));await pg.evaluate("P.y=28;P.x=wPx(28)+.5;P.hp=sf.life");await pg.wait_for_timeout(900)
   for i in range(2):await pg.wait_for_timeout(600);await pg.keyboard.press('Space')
   for i in range(5):
    await pg.wait_for_timeout(2900)
    await pg.evaluate("""w=>{const N=NZ_z;if(!N||!N.l[N.i].q)return;const a=N.l[N.i].a[0];const b=[...document.querySelectorAll('#nz button')].find(b=>(b.textContent==tr(a))==w);b&&b.click()}""",mode=='win')
   for i in range(5):await pg.wait_for_timeout(500);await pg.keyboard.press('Space')
   await pg.wait_for_timeout(2600);r.append(await pg.evaluate("[S.tw,S.p.wd,mode,TK&&TK.l.length,S.p.bag.map(i=>i.n),document.body.className]"));print(mode,n,r);await pg.close()
  await b.close()
asyncio.run(main())
