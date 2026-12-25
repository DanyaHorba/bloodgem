import asyncio
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for n,tw in((6,0),(8,0),(9,0),(10,0),(11,0),(8,7),(11,7)):
   pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(1200)
   print(n,tw,await pg.evaluate("""async([n,tw])=>{AK.cur='Т';S={v:2,p:newHero('bar'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:n>8?3:2,lv:30});S.p.god=1;newArea(0);await new Promise(r=>a4Load(r));a3New(n);S.a.inn=1;if(tw){S.a.fin=1;S.a.bd=1;S.a.pu=2}S.tw=tw;if(!tw){const m=genArea(n,S.a.seed);S.a.rs=[m.cx+.5,m.cy+2.4]}stats();enter();show('play');const W=t=>new Promise(r=>setTimeout(r,t)),R=[];
    talk('tin');await W(100);R.push('табір:'+(TK?TK.bt.map(b=>b[0]):'')+(TK&&TK.bt.some(b=>b[0]=='Хто я?')));TK=null;show('play');let o=M.obj.find(o=>o.k=='abp');if(!o)return R+' НЕМА ПОРТАЛУ';R.push([Math.hypot(o.x-M.cx,o.y-M.cy)|0]);P.x=o.x;P.y=o.y+1.2;await W(400);near=o;act();await W(700);R.push('tw'+S.tw,placeN(),qText());await W(3000);talk('tin');await W(100);R.push(TK.bt.map(b=>b[0]).join('/'));if(n==9){window.HH=1;return R.join(' | ')}TK=null;show('play');near=M.obj.find(o=>o.k=='abp');R.push(!!near&&!sol(near.x,near.y));act();await W(500);R.push('tw'+S.tw,S.a.n,mode,JG);return R.join(' | ')}""",[n,tw]))
   if n==9:
    await pg.evaluate("TK.t=99;talkBt()");await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/ab.jpg',type='jpeg')
   await pg.close()
  await b.close()
asyncio.run(main())
