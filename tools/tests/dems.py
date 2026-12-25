import asyncio,sys,base64
from playwright.async_api import async_playwright
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.on('console',lambda m:m.type=='warning' and print('W',m.text[:200]))
  await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('file:///home/claude/gc2/index.html#cpu');await pg.wait_for_timeout(2500)
  for c in sys.argv[2:]:
   d=await pg.evaluate("""async([c,n])=>{window.requestAnimationFrame=()=>0;AK.cur='Т';S={v:2,p:newHero(c),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,acts:4,lv:30,ap:0});newArea(0);if(n)a3New(n);S.tw=n?7:1;stats();enter();show('play');document.querySelectorAll('#dmc').forEach(e=>e.remove());const o=document.createElement('canvas');document.body.append(o);o.style.cssText='position:absolute;left:0;top:0;width:100px;height:100px;z-index:999';o.id='dmc';o.width=DW;o.height=DH;const X=o.getContext('2d',{willReadFrequently:true}),out=document.createElement('canvas');out.width=DW*7;out.height=DH*3;const Y=out.getContext('2d');let L='';
   GPO[c].forEach((k,q)=>{for(const sl of[1,2,3]){o.dataset.id=k;o.dataset.sl=sl;DM=null;let best=-1,bi;const tot=[];for(let i=0;i<58;i++){demoTick(.045);if(!o.dataset.id){L+=k+sl+' впав; ';break}const v=DM&&DM.v;if(!v)continue;const w=v.fx.length*2+v.pr_.length*3+v.al.length*4+v.fire.length*4+v.tel.length*2;tot.push(w);if(w>best){best=w;bi=X.getImageData(0,0,DW,DH)}}if(bi)Y.putImageData(bi,q*DW,(sl-1)*DH);Y.fillStyle='#fff';Y.fillText(k+' '+sl+' '+best,q*DW+6,(sl-1)*DH+12);if(best<6)L+=k+sl+' '+best+'; '}});return[L,out.toDataURL('image/png')]}""",[c,int(sys.argv[1])])
   print(c,d[0]);open(f'/tmp/dm_{c}.png','wb').write(base64.b64decode(d[1].split(',')[1]))
  await b.close()
asyncio.run(main())
