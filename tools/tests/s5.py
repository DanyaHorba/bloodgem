# скрини четвертого акту зі справжньою графікою: python3 s4.py ім'я:код ...
import asyncio,sys
from playwright.async_api import async_playwright
SH=dict(
 camp="q4(9,{},0)",sea="q4(9,{st:1},0);tp('a4b',2,2)",city="q4(10,{st:1},0);tp('a4m',2,2)",tomb="q4(11,{st:1},0);tp('a4n',2,4)",altar="q4(11,{st:1,mr:[1,0,0]},0);tp('a4r',1,4)",
 wild="q4(9,{},7)",eye="q4(9,{},7);A4E.st=2;A4E.t=4.4;A4E.o=1;",g9="q4(9,{st:2},0);tp('a2g',1,5)",g10="q4(10,{st:2},0);tp('a2g',1,6)",g11="q4(11,{st:2},0);tp('a2g',1,6)",street="q4(10,{st:1},0);P.x=98;P.y=100",
 who="q4(9,{},0);whoGo()",nul="q4(9,{},0);S.a.wt=0;S.a.wp4=[P.x,P.y];S.tw=8;enter()",b9="q4(9,{st:2},2)",b10="q4(10,{st:2},2)",b11="q4(11,{st:2},2)",calm="q4(11,{bd:1,pu:2,fin:1},7)",hall="q4(11,{st:1},0);P.x=98.5;P.y=112")
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for a in sys.argv[1:]:
   k,cls,*w=(a+'@').split('@');pg=await b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print(k,'ПОМИЛКА',str(e)[:400]))
   await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(1500)
   await pg.evaluate("""async([c,k])=>{AK.cur='Т';S={v:2,p:newHero(k||'bar'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:3,lv:30});S.p.god=1;newArea(0);window.tp=(q,x,y)=>{const o=M.obj.find(o=>o.k==q);P.x=o.x+x;P.y=o.y+y;for(let i=0;i<30&&sol(P.x,P.y);i++){P.x+=.3}};window.q4=(n,o,tw)=>{a3New(n);S.a.m4=null;Object.assign(S.a,o,{inn:1});S.tw=tw;if(!tw){const m=genArea(n,S.a.seed);S.a.rs=[m.cx+.5,m.cy+2.4]}stats();enter();show('play');banner=null};stats();
     await new Promise(r=>a4Load(r));if(window.a5Load||typeof a5Load=='function')await new Promise(r=>a5Load(r));window.eval(c);knT=0;KQ=[]}""",[SH.get(k,k),cls])
   await pg.wait_for_timeout(int(w[0]) if w and w[0] else 1500);await pg.evaluate('c=>{window.eval(c)}',w[1] if len(w)>1 else '0');await pg.wait_for_timeout(int(w[2]) if len(w)>2 and w[2] else 10);await pg.screenshot(path='/tmp/q5_'+(('w'+str(sys.argv.index(a))) if '(' in k else k)+'.jpg',type='jpeg',quality=88);await pg.close()
  await b.close()
asyncio.run(main())
