# Справжня гра без прапорця BOT: ті самі портали, розмови й таймери; час прискорений
import asyncio,sys,re
from playwright.async_api import async_playwright
INIT="""window.__iv=[];const _si=setInterval;window.setInterval=(f,ms)=>{const o={f,ms,t:0};__iv.push(o);return __iv.length+1e6};const _ci=clearInterval;window.clearInterval=i=>{if(i>1e6)__iv[i-1e6-1]={f(){},ms:1e9,t:0};else _ci(i)};window.__raf=requestAnimationFrame;window.requestAnimationFrame=()=>0;window.__pn=performance.now.bind(performance);window.__sim=0;performance.now=()=>__sim*1000;"""
s=open('bot2.py').read();BOT0=re.search(r'BOT=r"""(.*?)"""',s,re.S)[1]
spend=re.search(r'const spend=.*?stats\(\)\};\n',BOT0,re.S)[0];bt=re.search(r'const BT=\{.*?\};',BOT0)[0]
BOT="""window.run4=async(aN_,maxMin,log,nw)=>{const D=1/30,N0=maxMin*60*30;"""+spend+bt+"""BT.dru=0;BT.asa=0;BT.spe=0;BT.alc=0;BT.mnk=0;let id0=0,idS='';let lx=0,ly=0,stuck=0,deaths=0,lv0=S.p.lv,ups=[],lt=0,cx=0,cy=0,okT=0,sig='',sigT=0,wo=null,wt=0,bossT=0,gone=0,seenB=0,lastG='';
 const L=t=>log.push((__sim/60).toFixed(1)+'хв рів'+S.p.lv+' '+t);
 for(let it=0;it<N0;it++){__sim+=D;for(const o of __iv){o.t+=D*1000;if(o.t>=o.ms){o.t=0;try{o.f()}catch(e){L('ТАЙМЕР '+e.message);return log}}}
  if(it%600==0)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});
  if(it%30==0){for(let k=0;k<3;k++)knTick()}
  if(S.p.lv>lv0){ups.push(__sim-lt);lt=__sim;lv0=S.p.lv}
  const sg=S.a.n+'/'+S.tw+'/'+(S.a.st||0)+'/'+(S.a.q||0)+'/'+(S.a.sh||[]).join('')+(S.a.bn||[]).join('')+(S.a.ib||[]).join('')+(S.a.mr||[]).join('')+(S.a.bd||0)+(S.a.pu||0)+(S.a.ph||0)+(S.a.w3||[]).join('')+(S.a.ft||0)+[S.a.nt,S.a.nk,S.a.np|0,S.a.na,S.a.ate,S.a.cg,S.a.cp2|0,S.a.ak,S.a.sg,S.a.sw,S.a.sq,S.a.lp,S.a.pa,S.a.nm,S.a.hl,S.a.bk,S.a.qz].join()+S.p.kills+(A5G?A5G.k*20|0:'')+(A5Z?A5Z.st:'')+(boss?(boss.hp/boss.mx*20|0):'');if(sg!=sig){sig=sg;sigT=__sim}else if(__sim-sigT>240){L('ЗАСТРЯГ '+placeN()+' | '+qText()+' | mode '+mode+' JG '+(JG?JG.st:'-')+' '+[P.x|0,P.y|0]+' g '+JSON.stringify((goal_()||{}).k));return log}
  if(mode=='cine'){cNext();cNext();continue}
  if(mode=='feat'){if(document.querySelector('.gls button')){const b=document.querySelectorAll('.gls button');if(!b.length){L('НЕМА САМОЦВІТІВ');return log}b[Math.random()*b.length|0].click();$('fok').click();L('самоцвіт '+S.p.gs.length)}else{const b=$('fc').querySelector('button');if(!b){L('ПОРОЖНІЙ ВИБІР');return log}b.click();if(!$('fok').hidden)$('fok').click()}continue}
  if(mode=='talk'){if(!TK){show('play');continue}if($('tkb').hidden){TK.i<TK.l.length-1?(TK.i++,talkL()):talkBt()}else{const b=$('tkb').querySelectorAll('button');(b[TK.bi||0]||b[0]).click()}continue}
  if(mode=='wmap'){wClose();continue}if(mode=='pan'){panels(null,null);continue}
  if(mode=='msg'){if($('mt').textContent=='Ти загинув'){deaths++;L('смерть '+deaths+' '+placeN()+(boss?' бос':''));if(deaths>25){L('ЗАБАГАТО СМЕРТЕЙ');return log}$('mb').querySelector('button').click();continue}if(/кличе|не гниє/.test($('mt').textContent)){L('КІНЕЦЬ ГРИ смертей '+deaths+' підйомів '+ups.length+' сер.'+(ups.reduce((a,b)=>a+b,0)/Math.max(1,ups.length)/60).toFixed(1)+'хв');return log}const b=$('mb').querySelector('button');if(b)b.click();else show('play');continue}
  if(S.p.q1&&self.T1BI==null)self.T1BI=Math.random()<.5?S.p.q1.g:(S.p.q1.g+1)%3; /* зрадник: половина походів називає не того */
  if(mode!='play'){show('play');continue}
  if(S.a.n+'/'+S.tw!=lastG){lastG=S.a.n+'/'+S.tw;L('→ '+placeN())}
  if(aN_>=50&&(S.a.n!=N0_||S.done&&S.a.n!=5||S.a.fin)){L('АКТ ПРОЙДЕНО далі '+placeN());return log}if(aN_<5&&S.a.n==aN_*3&&S.tw==7){L('АКТ ПРОЙДЕНО смертей '+deaths+' підйомів '+ups.length+' сер.'+(ups.reduce((a,b)=>a+b,0)/Math.max(1,ups.length)/60).toFixed(1)+'хв');return log}
  {const g_=goal_(),en=es.some(e=>e.hp>0&&(e.st!='idle'||e.kn!=null||e.fd)&&Math.hypot(e.x-P.x,e.y-P.y)<12);if(!g_&&!en&&P.hp>0){if(!id0){id0=__sim;idS=placeN()+' tw'+S.tw+' бос '+(S.a.bd||0)+' | '+qText()+' | '+(qTrack()[0]||{l:[]}).l.map(q=>q.x).join(' / ')}}else{if(id0&&__sim-id0>4)L('ОЧІКУВАННЯ '+(__sim-id0).toFixed(1)+'с '+idS);id0=0}}
  if(it%180==0){spend();for(const i of[...S.p.bag]){i.un=0;if(i.sl=='ch')continue;if(isR(i)||i.gem){sell(i);continue}if(better(i))equip(i);else sell(i)}stats()}
  for(const d of dr)if((d.k=='item'||d.k=='gem')&&Math.hypot(d.x-P.x,d.y-P.y)<2)grab(d);
  if(P.fall!=null||KD||PK||JG&&JG.st!=1||typeof qq!='undefined'&&qq()&&qq().stop&&qq().stop()){In.wv=null;step(D);continue}
  // бос має бути на арені й видимий
  if(S.tw==2&&M.ar&&!S.a.bd){const b=es.find(e=>e.d.boss&&e.hp>0);if(!b){gone+=D;if(gone>3){L('БОС ЗНИК');return log}}else{gone=0;if(b.al&&b.al<.3)seenB+=D;if(!isFinite(b.x)||Math.hypot(b.x-M.ar.x,b.y-M.ar.y)>M.ar.R+3){L('БОС ПОЗА АРЕНОЮ '+b.k);return log}}}
  const nb=near;let busy=es.some(e=>e.hp>0&&e.st!='idle'&&e.d.d>0&&Math.hypot(e.x-P.x,e.y-P.y)<5);if(nb&&it%10==0&&!(busy&&nb.k!='jgt'&&nb.k!='a3p')&&(['npc','a2g','a2b','a2i','a2m','a3s','a3p','a3t','a3w','a4m','a4n','a4r','g5','g5b','a5m','a5a','a5s','jgt','went','gate','portal','tp','den','bell','cage','alt','book','ntc','sgt','qo'].includes(nb.k)&&nb==goT||nb.k=='chest'&&!S.a.ch.includes(nb.i))){act();if(mode!='play')continue}
  if(S.tw==0&&S.a.n==9&&it%50==0){const o=M.obj.find(o=>o.k=='a4b'&&!o.dn&&Math.hypot(o.x-P.x,o.y-P.y)<9),h=o&&M.obj.find(q=>q.k=='a4h'&&q.i==o.i);if(h&&S.a.st==1){const l=Math.hypot(h.x-o.x,h.y-o.y)||1,X=o.x-(h.x-o.x)/l*1.4,Y=o.y-(h.y-o.y)/l*1.4;if(!sol(X,Y)&&Math.hypot(o.vx,o.vy)<2){P.x=X;P.y=Y;near=o;act();L_b=(self.L_b||0)+1}}}
  let e=null,bd=9;for(const z of es)if(z.hp>0&&!z.sleep&&(z.st!='idle'||z.kn!=null||z.fd)){const d=Math.hypot(z.x-P.x,z.y-P.y),f=flow[(z.y|0)*N+(z.x|0)];if(d<bd&&f>=0&&f<14){bd=d;e=z}}if(it%2400>1900&&!boss)e=null;
  let v=null;var goT=null;goT=goal_();if(!goT&&S.tw==1)goT=M.obj.find(o=>o.k==(spWait()?'tp':'gate'));if(!goT&&S.tw==0&&S.a.n<3)goT=M.obj.find(o=>o.k=='portal');if(!goT&&S.tw==2&&!S.a.bd)goT=M.ar&&{x:M.ar.x,y:M.ar.y-1};if(S.tw==4&&S.a.qv!=2){const L_=es.filter(e=>e.hp>0).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));goT=L_[0]?{x:L_[0].x,y:L_[0].y}:M.obj.find(o=>o.k=='tp')}
  if(S.tw==0&&/Повернися|\\(T\\)/.test(qText()+JSON.stringify(qTrack()))&&!busy&&Math.hypot(P.x-(M.cx||-99),P.y-(M.cy||-99))>30&&it%60==0){portal();if(S.a.n<3){const t=M.obj.find(o=>o.k=='tp');if(t){P.x=t.x;P.y=t.y+.8}}}
  if(e){const mel=isMel(null),ids=Object.keys(S.p.sk).filter(i=>S.p.sk[i]&&SKL[i]&&!['pas','tele','whirl'].includes(SKL[i].k)&&(SKL[i].k!='aura'||!S.p.au)&&(SKL[i].k!='buff'||!(P.bf[i]>0))&&(SKL[i].k!='sum'||al.filter(a=>a.id==i).length<2)&&(!isMel(SKL[i])||bd<2)&&(SKL[i].k!='nova'||bd<3)),LS=los(P.x,P.y,e.x,e.y);
   if(LS&&P.cd<=0&&!(nw&&it%90<30)){const id=Math.random()<.7&&ids.length?ids[Math.random()*ids.length|0]:'atk';if(!cast(id,e.x,e.y)&&(!mel||bd<e.r+1.8))cast('atk',e.x,e.y)}if(LS&&S.p.eq.ds&&!nw&&P.de>=DSP[S.p.eq.ds.ds].co&&P.dcd<=0&&Math.random()<.04&&bd<7)castDs(e.x,e.y);
   const R=mel?e.r+1:5;if(!LS||bd>R)v=steer(e.x,e.y);else if(bd<R*.55)v=[(P.x-e.x)/bd,(P.y-e.y)/bd]}
  else if(goT){v=steer(goT.x,goT.y+(goT.k=='went'||goT.k=='jgt'?.2:.9));if(goT.k=='gate'||goT.k=='tp'||goT.k=='portal'||goT.k=='jgt'||goT.k=='a3x'||goT.k=='went')v=steer(goT.x,goT.y+.3)||v}
  // людина ухиляється не завжди: пів секунди реакції
  if(!nw)for(const t of tel){const d=Math.hypot(P.x-t.x,P.y-t.y);if(d<t.r+.2&&t.m-t.t>.33&&t.t<.5&&(t.x*7+t.y*3|0)%4){v=[(P.x-t.x||.3)/(d||1),(P.y-t.y||.2)/(d||1)];if(t.t<.2&&Math.random()<.07){P.lx=v[0];P.ly=v[1];P.mv=1;dodge()}}}
  if(!nw)for(const b of pr_){if(b.me)continue;const x=P.x-b.x,y=P.y-b.y,l=Math.hypot(x,y);if(l>2.6||(x*b.vx+y*b.vy)<=0)continue;const q=Math.hypot(b.vx,b.vy)||1,sd=(x*b.vy-y*b.vx)/q;if(Math.abs(sd)<.75){const g=sd>0?1:-1;v=[b.vy/q*g,-b.vx/q*g];if(l<1.4&&Math.random()<.12){P.lx=v[0];P.ly=v[1];P.mv=1;dodge()}break}}
  if(P.hp<sf.life*(nw?.25:.45)&&!(P.heal>0))flask(0);if(P.mp<sf.mana*.2&&!(P.hm>0))flask(1);In.wv=v;In.l=In.r=0;P.goal=null;hov=null;
  if(it%60==0){if(Math.hypot(P.x-lx,P.y-ly)<.25&&goT&&!e){if(++stuck>2){const w=Math.random()*TAU;for(let q=0;q<14;q++)move(P,Math.cos(w)*.12,Math.sin(w)*.12,.27)}}else stuck=0;lx=P.x;ly=P.y}
  step(D)}L('ЧАС ВИЙШОВ '+placeN()+' | '+qText()+' смертей '+deaths);return log}"""
async def one(b,act,k,mx,nw=0):
   pg=await b.new_page();pg.set_default_timeout(0);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.add_init_script(INIT);await pg.goto('file:///home/claude/bal4/index.html');await pg.wait_for_timeout(400);await pg.evaluate('()=>{'+BOT+'}')
   r=await pg.evaluate("""async([act,k,mx,nw])=>{warm=()=>{};A2R=3;A3R=7;A4R=7;A5R=1;for(const q of[...A2F,...A3F,...A4F,...A5F])BS[q]={m:{},im:null};a2Load=cb=>cb&&cb();a3Load=cb=>cb&&cb();a4Load=cb=>cb&&cb();a5Load=cb=>cb&&cb();frame=()=>({width:20,height:40,oy:36,top:4});talkB_=1;AK.cur='Т';S={v:2,p:newHero(k),a:null};S.p.pr=1;const l=[];const gear=lv=>{S.p.lv=lv;S.p.pt=lv+3;S.p.ap=lv*4+8;S.p.flm=5;S.p.mlm=4;for(let i=0;i<45;i++){const q=mk2(lv,Math.random()<.25?2:1,k);q.un=0;if(better(q))equip(q)}S.p.bag=[];const G=GPO[k];S.p.gs=G.slice(0,act>=50?act/10-4|0:Math.min(act,3)*3-2).map(q=>({k:q,t:1}));S.p.eq.ds=mkDs(G[0],1);S.p.eq.d2=mkDs(G[1],1);S.p.eq.d3=mkDs(G[2],1);stats()};
    try{if(act>=50){const st=act%10,n=act/10-5|0;Object.assign(S.p,{kd:1,rg:1,wk:1,acts:n>8?3:n>5?2:n>2?1:0});gear(n>8?1+n*3:8+n*3);n<3?newArea(n):n<6?a2New(n):a3New(n);Object.assign(S.a,{q:3,sh:[1,1,1],gd:1,bn:[1,1,1],st:2,tk:1,inn:1,bd:1});S.tw=st>=3&&st<7&&n<3?3:2;if(st==9||st==7){S.a.bd=st==7?1:0;S.a.gd=0;if(st==7)S.tw=6}else if(st%3==1)S.a.pu=1;if(st%3==2){S.a.pu=2;S.a.gt=n+1}if(st==6){S.a.pu=1;S.a.gt=n+1}self.N0_=n;save();go_()}else if(act==5){Object.assign(S.p,{kd:1,rg:1,wk:1,acts:4});gear(35);S.p.gs=GPO[k].slice(0,11).map(q=>({k:q,t:1}));a3New(11);Object.assign(S.a,{bd:1,pu:2,fin:1,ft:2});S.tw=7;enter();show('play');const o=M.obj.find(o=>o.k=='g5');P.x=o.x;P.y=o.y+2}else if(act==4){Object.assign(S.p,{kd:1,rg:1,wk:1,acts:2});gear(28);a3New(8);Object.assign(S.a,{bd:1,pu:2,fin:1,ft:1});S.tw=7;enter();show('play');P.x=M.obj.find(o=>o.n=='tin').x;P.y=M.obj.find(o=>o.n=='tin').y+1.5;talk('tin')}else if(act==1){newArea(0);go_()}else{Object.assign(S.p,{kd:1,rg:1,wk:1,acts:act-1});gear(act==2?14:21);if(act==2){newArea(2);Object.assign(S.a,{sh:[1,1,1],bd:1,gd:1,pu:2,q:3});S.done=1;S.tw=3;enter();P.x=56.5;P.y=58;show('play');a2Talk()}else{a2New(5);S.a.bd=1;S.a.pu=2;S.tw=2;enter();cine('a2end',a2End)}}return await run4(act,mx,l,nw)}catch(e){return[...l,'ПОМИЛКА '+e.stack.slice(0,400)]}}""",[act,k,mx,nw]);await pg.close();return r,er[:2]
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');Q=[q.split(':') for q in sys.argv[3:]]
  async def w():
   while Q:
    a,k,*z=Q.pop(0)
    r,e=await one(b,int(a),k,int(sys.argv[2]),len(z));print(a,k,'НОВАЧОК' if z else '','\n   '.join([''] + (r if sys.argv[1]=='v' else [x for x in r if re.search('[А-ЯІЇЄ]{4}|самоцвіт',x)][-9:])),e or '',flush=True)
  await asyncio.gather(w(),w());await b.close()
asyncio.run(main())
