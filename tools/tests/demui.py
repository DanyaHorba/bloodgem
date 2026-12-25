import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.on('console',lambda m:m.type=='warning' and print('W',m.text[:200]))
  await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(2500)
  print(await pg.evaluate("""async()=>{AK.cur='Т';S={v:2,p:newHero('nec'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:0,lv:20});newArea(0);S.tw=1;stats();enter();show('play');$('tt').innerHTML='<canvas id="dmc" data-id="nec20" data-sl="1"></canvas>';$('tt').hidden=true;gsUI(0);gsSel('d2',GPO.nec[4]);await new Promise(r=>setTimeout(r,1200));const c=$('fdm').querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,DW,DH).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>60)n++;return n}"""))
  await b.close()
asyncio.run(main())
