import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for c,ids in(('nec',['nec20','nec24','nec22','nec23']),('dru',['dru20','dru23'])):
   pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
   await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(2500)
   print(await pg.evaluate("""([c,ids])=>{AK.cur='Т';S={v:2,p:newHero(c),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:0,lv:12,ap:0});for(const i of ids)S.p.sk[i]=4;newArea(0);S.tw=0;S.a.inn=1;stats();enter();show('play');P.mp=999;S.p.inf=1;es=[];for(let i=0;i<9;i++)corp.push({k:'wolf',x:P.x+1+i%3*.4,y:P.y+(i/3|0)*.4,dir:1,age:1});window.R=[];let q=0;for(let r=0;r<4;r++)for(const i of ids)setTimeout(()=>{P.cd=0;P.sk={};cast(i,P.x+1,P.y+.5)},400+q++*500);return 1}""",[c,ids]))
   await pg.wait_for_timeout(7000);print(c,await pg.evaluate("al.map(a=>a.k+' '+Math.round(a.hp)+'/'+Math.round(a.mx)).join('; ')"));await pg.screenshot(path=f'/tmp/sum_{c}.png',clip={'x':340,'y':160,'width':600,'height':400})
  await b.close()
asyncio.run(main())
