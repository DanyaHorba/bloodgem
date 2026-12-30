// Самоцвіти: у кожного класу своя сімка. Дає їх лише дух, і тип сили обираєш ти сам.
const GPO={bar:['axe','great','blood'],ama:['ice','star'],sor:['fire','storm','beam'],nec:['skull','plague'],pal:['hammer','sword'],dru:['pack','thorn'],asa:['knives','shade','time'],spe:['bolt'],alc:[],mnk:[]};
for(const[id,c,n,g,col,co,s]of[
 ["quak","bar","Гнів гори","quake","#c89050",30,{dmg:8,arm:12}],
 ["whir","bar","Сокирний вир","whirl","#ff9a5a",26,{as:7,aoe:8}],
 ["ance","bar","Дух предка","horn","#ffd8a0",34,{life:26,reg:1.4}],
 ["lava","bar","Кров вулкана","flame","#ff5a20",32,{burn:16,dmg:7}],
 ["hail","ama","Стальна злива","rain","#d8e0c8",28,{as:7,crit:3}],
 ["hunt","ama","Зграя соколів","wing","#e8c060",26,{crit:4,spd:4}],
 ["fros","ama","Крижаний град","ice","#90dcff",28,{slow:14,cm:14}],
 ["pier","ama","Стріла крізь світ","pierce","#c8ff90",30,{dmg:9,cm:18}],
 ["gale","ama","Подих вітру","leap","#b8f0e0",20,{spd:7,dod:4}],
 ["pyre","sor","Стовпи полум’я","flame","#ff9030",30,{burn:18,mana:14}],
 ["glac","sor","Льодовик","snow","#a0e8ff",34,{slow:18,arm:12}],
 ["arca","sor","Зоряна мапа","sun","#c890ff",32,{mana:26,cdr:8}],
 ["trid","sor","Триголовий промінь","sun","#ff70b0",34,{dmg:8,aoe:10}],
 ["bonc","nec","Кістяна тюрма","teeth","#e0d8b8",28,{arm:14,min:10}],
 ["legi","nec","Легіон","skulls","#a0ffc0",36,{min:22,life:12}],
 ["drai","nec","Чужі душі","curse","#d060ff",30,{ls:1.6,mana:16}],
 ["fogg","nec","Туман могил","poison","#80c090",28,{burn:12,slow:10}],
 ["lanc","nec","Кістяні списи","spear","#fff0c8",26,{dmg:8,crit:3}],
 ["dawn","pal","Світанок","sun","#fff0a0",32,{reg:1.8,life:16}],
 ["judg","pal","Вирок неба","bolts","#ffe060",30,{dmg:9,chain:10}],
 ["wall","pal","Стіна щитів","shield","#c0d0e8",28,{arm:20,thorn:50}],
 ["lani","pal","Списи світла","spear","#ffffd0",28,{crit:4,mana:12}],
 ["sera","pal","Крила серафима","wing","#ffe8b0",24,{spd:5,dod:3}],
 ["bear","dru","Ведмежа лють","claw","#c08050",34,{life:28,dmg:6}],
 ["torn","dru","Чотири вихори","whirl","#b0e0d0",28,{spd:5,chain:8}],
 ["spor","dru","Живі спори","poison","#b8e050",26,{burn:14,reg:1}],
 ["wood","dru","Кроки лісу","leaf","#70b040",30,{thorn:50,arm:10}],
 ["moon","dru","Око місяця","eye","#c0d0ff",32,{mana:20,crit:3}],
 ["veno","asa","Зміїне жало","poison","#90e060",24,{burn:14,crit:4}],
 ["twin","asa","Чотири двійники","swords","#b080e0",34,{as:6,dod:4}],
 ["smok","asa","Димова завіса","tele","#a0a0b8",26,{dod:6,spd:5}],
 ["exec","asa","Гільйотина","sword","#ff6080",32,{cm:26,dmg:7}],
 ["phal","spe","Фаланга","spear","#ffd070",30,{arm:14,dmg:6}],
 ["impa","spe","Ліс списів","pierce","#e8c890",28,{crit:4,aoe:10}],
 ["come","spe","Спис-комета","meteor","#ff9a50",34,{burn:10,cm:18}],
 ["volt","spe","Грозовий стрій","bolts","#90b8ff",28,{chain:14,as:5}],
 ["valk","spe","Валькірія","wing","#fff0d0",24,{spd:6,dod:3}],
 ["orbi","spe","Коло вістрів","arc","#ffe0a0",26,{thorn:40,reg:1}],
 ["kazn","alc","Перекинутий казан","cldr","#d0a050",32,{burn:14,aoe:8}],
 ["rtut","alc","Живе срібло","orb","#c8d4e0",26,{as:6,crit:3}],
 ["gsil","alc","Гримуча сіль","bolts","#fff0a0",30,{dmg:9,cm:14}],
 ["dyma","alc","Жовтий дим","poison","#e0c840",28,{slow:12,dod:4}],
 ["zhiv","alc","Жива вода","heart","#70d8c0",34,{reg:1.6,life:16}],
 ["fosf","alc","Білий фосфор","sun","#e8ffd0",30,{crit:4,burn:12}],
 ["homu","alc","Гомункул","golem","#e0a888",32,{min:16,life:12}],
 ["dzvn","mnk","Дзвін без язика","horn","#e8c070",30,{as:5,crit:3}],
 ["tysh","mnk","Тиша","eye","#c0c8d8",28,{cm:14,dod:3}],
 ["vidl","mnk","Відлуння","fist","#ffd890",30,{dmg:9,as:4}],
 ["brmy","mnk","Страж брами","golem","#a89880",34,{arm:16,life:10}],
 ["bosy","mnk","Босі кроки","boot","#ffa050",26,{spd:6,dmg:6}],
 ["svch","mnk","Сто свічок","flame","#ffc860",30,{burn:14,dmg:5}],
 ["hora","mnk","Подих гори","whirl","#a8d8e0",28,{aoe:9,dmg:6}]]){DSP[id]={n,g,c:col,co,s};DSK.push(id);GPO[c].push(id)}
for(const c in GPO)DS0[c]=GPO[c].slice(0,3);
/* --- вибір у духа: спершу тип сили, потім один самоцвіт із трьох --- */
const GTY=[['d2','Пасивна','Діє завжди, у кожного каменя по-своєму.','shield','#7ac0ff'],['ds','На кнопку F','Випускаєш сам, коли захочеш.','flame','#ff9a4a'],['d3','Сама спрацьовує','Вмикається від події, у кожного каменя своя.','bolt','#c8a0ff']];let fTy=null;
dsPick=function(n){fSl=n||1;const p=S.p,own=['ds','d2','d3'].map(k=>p.eq[k]&&p.eq[k].ds);if(!p.rq||p.rq[0]!=fSl||p.rq.length<4||p.rq.slice(1).some(k=>!DSP[k])){const L=GPO[p.cls].filter(k=>!own.includes(k)).sort(()=>Math.random()-.5);p.rq=[fSl,...L.slice(0,3)]}fTy=null;fRing=null;$('feat').classList.add('dsf');dsTypes()};
function dsTypes(){fTy=null;fRing=null;$('fok').hidden=true;$('feat').querySelector('h2').textContent='Яку силу хочеш?';$('feat').querySelector('p').textContent='Спершу обери, як вона працюватиме.';$('fc').innerHTML=GTY.map(([k,n,t,g,c])=>{const o=S.p.eq[k];return`<button data-ty="${k}" style="--c:${c}"><img alt="" src="${sIcon(g,c)}"><b>${n}</b><span>${t}</span><small>${o?'Зараз тут: '+o.n+'. Новий замінить його.':''}</small></button>`}).join('');$('fdm').innerHTML='';show('feat')}
function dsList(ty){fTy=ty;fRing=null;$('fok').hidden=true;const p=S.p,T_=GTY.find(g=>g[0]==ty);$('feat').querySelector('h2').textContent='Обери самоцвіт';$('feat').querySelector('p').textContent=T_[1]+'. '+T_[2];
 $('fc').innerHTML=p.rq.slice(1).map(k=>{const D=DSP[k],q=mkDs(k,dsTr());return`<button data-f="${k}" style="--c:${D.c}"><img alt="" src="${dsIcon(k,1)}"><b>${D.n}${q.t>1?' '+ROM[q.t]:''}</b>${ty=='d2'?`<span>${D.p}</span><small>${Object.entries(d2S(q)).map(([a,v])=>'+'+fmt(v)+ST[a][1]+' '+ST[a][0].toLowerCase()).join(', ')}</small>`:`<span>${D.t}</span><small>${ty=='d3'?capF(TRG[DTR[k]][0]):'Клавіша F'}</small>`}</button>`}).join('');
 $('fdm').innerHTML='<p class="fh">Натисни на самоцвіт, щоб побачити його силу.</p>';const b=document.createElement('button');b.textContent='Інший тип сили';b.id='fbk';b.onclick=()=>{SN.ui();dsTypes()};$('fdm').append(b)}
$('fc').addEventListener('click',e=>{const b=e.target.closest('[data-ty]');if(b){e.stopImmediatePropagation();SN.ui();dsList(b.dataset.ty)}},true);
// нічого з них більше не випадає з ворогів: тільки від духа
const dsGt=dsSel;dsSel=function(k){if(!fTy)fTy='ds';dsGt(k);const b=document.createElement('button');b.textContent='Інший тип сили';b.id='fbk';b.onclick=()=>{SN.ui();dsTypes()};$('fdm').append(b)};
