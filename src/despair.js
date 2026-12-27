// Відчай: просте кільце культу. Кожне дає власну здібність на F і змінює звичайний удар.
SLOT.ds='Відчай';DIM.ds=[2,2];RAR.push(['відчай','#8ac4ff']);
// fHs: зараз працює сила на F, звуків не дає (hush.js)
let fHs=0;const fHush=f=>{const q=fHs,n=pr_.length,m=al.length;fHs=1;try{return f()}finally{fHs=q;for(let i=n;i<pr_.length;i++)pr_[i].hs=1;for(let i=m;i<al.length;i++)al[i].hs=1}};
const dR=(x,y,r,m,o)=>{area(x,y,r,m,{gm:1,...o})},dX=(x,y,r,c,t)=>fx.push({k:'x',x,y,r,c,t:t||.45,m:t||.45}),dAt=(tx,ty,q)=>clip(tx,ty,q||9);
const dShot=(a,v,m,o)=>{shoot(a,v,m,{pi:0,ds:1,...o})};
const DSP={
 axe:{n:'Голодна сокира',g:'arc',c:'#ff7a4a',co:24,s:{dmg:8,ls:.6}},
 sword:{n:'Рій мечів',g:'swords',c:'#d8e4ff',co:22,s:{crit:5,as:6}},
 great:{n:'Меч велета',g:'sword',c:'#ffd060',co:34,s:{dmg:14,life:20}},
 fire:{n:'Вогняний дракон',g:'flame',c:'#ff7a2a',co:28,s:{burn:14,dmg:6}},
 ice:{n:'Подих зими',g:'snow',c:'#7ad0ff',co:28,s:{slow:14,arm:10}},
 bolt:{n:'Гнів неба',g:'bolts',c:'#a0b4ff',co:26,s:{chain:14,mreg:1.5}},
 skull:{n:'Хор черепів',g:'skulls',c:'#8affa0',co:26,s:{min:14,mana:20}},
 blood:{n:'Кривава жнива',g:'blood',c:'#ff2a48',co:30,s:{ls:1.4,life:16}},
 shade:{n:'Чужа тінь',g:'leap',c:'#b070ff',co:20,s:{dod:4,crit:5}},
 star:{n:'Падіння зорі',g:'meteor',c:'#ffb84a',co:36,s:{aoe:16,burn:10}},
 storm:{n:'Око бурі',g:'orb',c:'#5ae0ff',co:30,s:{mana:24,as:6}},
 thorn:{n:'Сад шипів',g:'leaf',c:'#8ac83c',co:26,s:{thorn:60,reg:1.2}},
 plague:{n:'Чумне дихання',g:'poison',c:'#a0d040',co:28,s:{burn:16,min:8}},
 hammer:{n:'Молоти суду',g:'hammer',c:'#ffe9a8',co:26,s:{arm:14,dmg:6}},
 knives:{n:'Тисяча зірок',g:'knives',c:'#ff8ac0',co:22,s:{as:8,cm:16}},
 pack:{n:'Дика зграя',g:'paw',c:'#c8a070',co:32,s:{min:18,spd:5}},
 time:{n:'Зупинений час',g:'eye',c:'#70e0d0',co:40,s:{cdr:10,spd:6}},
 beam:{n:'Погляд короля',g:'sun',c:'#ff3a5a',co:32,s:{crit:4,cm:22}}};
const near_=(x,y,r)=>{let b=null;for(const e of es)if(e.hp>0&&!e.sleep){const d=Math.hypot(e.x-x,e.y-y);if(d<r){r=d;b=e}}return b};
const sky_=(x,y,m)=>{fx.push({k:'z',x:x-9,y:y-9,x2:x,y2:y,t:.22,m:.22},{k:'x',x,y,r:1.1,c:'#a0b4ff',t:.35,m:.35});SN.zap();shake=Math.max(shake,.1);area(x,y,1.2,m,{el:'l',gm:1})};
const ham_=(a,m)=>{pr_.push({me:1,ds:1,x:P.x,y:P.y,z:24,vx:1,vy:1,ham:{a,x:P.x,y:P.y,t:0},mul:m,el:'h',t:3,h:[],r:.45,pi:40,k:'ham',c:'#ffe9a8'});SN.atk()};
const wolf_=(t,m,mx)=>{const w=al.filter(z=>z.id=='dsw');if(w.length>=mx)w[0].hp=0;const h=sf.life*.5;al.push({id:'dsw',ttl:t,k:'pet',x:P.x+rnd(-1,1),y:P.y+rnd(-1,1),hp:h,mx:h,m,d:{},st:'chase',mv:0,fr:0,sd:rnd(0,9),dir:P.dir,v:6,r:.4,cd:.2,t:0,hit:0,gm:1});ring(P.x,P.y,1.4,'#c8a070',.4)};
const DSK=Object.keys(DSP),ROM=['','','II','III','IV','V'],DS0={bar:['axe','sword','great'],pal:['great','hammer','sword'],ama:['fire','ice','bolt'],sor:['fire','ice','bolt'],nec:['skull','blood','plague'],dru:['pack','thorn','storm'],asa:['knives','shade','sword'],spe:['axe','sword','bolt']};
// ступені I-V: сила дії (GMP5) й властивості (GST5). Перші три як були, далі приріст менший, щоб бої лишалися важкими
const GMP5=[1,1.32,1.64,1.8,1.95],GST5=[1,1.45,1.9,2.1,2.3];
const mkDs=(k,t)=>{const D=DSP[k];t=t||1;return{sl:'ds',ds:k,t,r:5,il:t*4,b:0,s:Object.fromEntries(Object.entries(D.s).map(([a,v])=>[a,+(v*(GST5[t-1]||1)).toFixed(1)])),n:D.n+(t>1?' '+ROM[t]:''),w:2,h:2,id:Math.random().toString(36).slice(2,9)}};
const dsNew=lv=>mkDs(DSK[Math.random()*DSK.length|0],Math.random()<clamp((lv-8)*.03,0,.4)?2:1),dsM=i=>(i=i||S.p.eq.ds)?GMP5[(i.t||1)-1]||1:1;
const DSI={};var dsIcon=function(k,big){const id=k+(big?'b':'');if(DSI[id])return DSI[id];const n=big?96:52,D=DSP[k],o=cnv(n,n),x=o.getContext('2d'),im=new ImageData(n,n),q=hx(D.c),R=n*.46;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=(i+.5-n/2)/R,Y=(j+.5-n/2)/R,d=Math.hypot(X,Y),p=(j*n+i)*4;if(d>1)continue;let c;if(d>.86){const l=.55+(-X-Y)*.42+hash(i,j)*.1;c=[190*l,150*l,80*l]}else{const z=Math.sqrt(1-d*d/.75),w=.5+.5*Math.sin(X*5+Y*3+Math.sin(Y*7+X*2)*1.6),l=.12+.42*w*z+.55*Math.pow(Math.max(0,1-Math.hypot(X+.32,Y+.36)*2.6),2);c=q.map(v=>v*l+Math.pow(Math.max(0,1-Math.hypot(X+.34,Y+.4)*4),2)*200)}for(let h=0;h<3;h++)im.data[p+h]=Q(Math.min(255,c[h]),i,j);im.data[p+3]=255}x.putImageData(im,0,0);const G=F(GL[D.g]('#fff4d8'),n*.62|0,n*.62|0,n*.62/48);x.shadowColor='#000';x.shadowBlur=3;x.drawImage(G,n*.19,n*.19);return DSI[id]=o.toDataURL()};
// запас відчаю: наповнюється ударами, вбивствами й раною
const dsAdd=v=>{if(P)P.de=Math.min(100,(P.de||0)+v)};
function castDs(tx,ty){const i=S.p.eq.ds;if(!i){need1('На F поки нічого немає. Таку силу дає дух.');return false}if(P.hp<=0||P.roll>0||P.leap||P.chg||P.dcd>0)return false;const D=DSP[i.ds];if(P.de<D.co&&!S.p.inf){need1('Замало відчаю. Бий ворогів, і він повернеться.');return false}if(!S.p.inf)P.de-=D.co;const a=Math.atan2(ty-P.y,tx-P.x);P.dcd=.28;P.spin=0;P.an='cast';P.at=P.atm=.24;P.dir=dirOf(tx-P.x,ty-P.y);fx.push({k:'h',x:P.x,y:P.y,z:28,c:D.c,s:2.6,a:0,t:.25,m:.25},{k:'u',x:P.x,y:P.y,c:D.c,t:.45,m:.45,s:.9});P.ht_=T;fHush(()=>dqOn(()=>D.f(a,tx,ty,dsM(i)*DQB(i.ds,0))));return true}
// постійне правило з другого гнізда працює в gempow.js
function dsAtk(){}
// третє гніздо: сила вмикається сама, коли справджується умова
const TRG={crit:['коли завдаєш критичного удару',7],hurt:['коли тебе поранили',8],kill:['за кожні вісім убитих ворогів',4],low:['коли лишається мало здоров’я',18],roll:['після перекату',5]},DTR={axe:'kill',sword:'crit',great:'low',fire:'kill',ice:'hurt',bolt:'crit',skull:'kill',blood:'low',shade:'roll',star:'crit',storm:'hurt',thorn:'hurt',plague:'kill',hammer:'hurt',knives:'roll',pack:'low',time:'low',beam:'crit'};
function dsTrg(w,x,y,force){if(w=='crit')dqC=1;const i=S.p.eq.d3;if(!i||P.hp<=0)return;if(!force&&(DTR[i.ds]!=w||(P.tc||0)>T||w=='crit'&&dqG))return;P.tc=T+TRG[DTR[i.ds]][1];const D=DSP[i.ds];if(x==null){const e=near_(P.x,P.y,9);x=e?e.x:P.x+P.lx*3;y=e?e.y:P.y+P.ly*3}const a=Math.atan2(y-P.y,x-P.x);later(w=='roll'?.45:.05,()=>{if(P.hp<=0)return;ring(P.x,P.y,2.4,D.c,.45);fx.push({k:'u',x:P.x,y:P.y,c:D.c,t:.5,m:.5,s:1});fHush(()=>dqOn(()=>D.f(a,x,y,dsM(i)*DQB(i.ds,2),1)))})}
const SLT=['d2','d3','ds'],rnOpen=k=>k=='ds'||!!S.p.eq[k]||(S.p.op||[]).includes(k),d2S=i=>Object.fromEntries(Object.entries(i.s).map(([a,v])=>[a,+(v*1.6).toFixed(1)]));
const dsBody=(i,D)=>`${demoC(i.ds)}<p>Самоцвіт Відчаю${i.t>1?', ступінь '+i.t:''}</p><p>1 гніздо, клавіша F</p><div class="pw" style="color:${D.c}">${D.t}</div><p>2 гніздо, діє завжди</p><div class="pw" style="color:${D.c}">${D.p}</div>${lines(d2S(i))}<p>3 гніздо, спрацьовує сам</p><div class="pw" style="color:${D.c}">${capF(TRG[DTR[i.ds]][0])}</div>`,capF=s=>s[0].toUpperCase()+s.slice(1)+'.';
const ringBody=()=>{const p=S.p,R=[['ds','1. Клавіша F',i=>DSP[i.ds].t],['d2','2. Діє завжди',i=>DSP[i.ds].p],['d3','3. Спрацьовує сам',i=>capF(TRG[DTR[i.ds]][0])]];return`<h3 style="color:#e8dcc0">Кільце Відчаю</h3>`+R.map(([k,n,f])=>{const i=p.eq[k];return`<p>${n}</p>`+(i?`<div class="pw" style="color:${DSP[i.ds].c}">${i.n}</div><p>${f(i)}</p>`:`<p class="ac">${rnOpen(k)?'Порожнє гніздо':'Дух відкриє його після боса, якщо обереш цю силу'}</p>`)}).join('')};
// вибір самоцвіту: клік показує силу, окрема кнопка вставляє
let fRing=null,fSl=1;
const fW=k=>fTy||'ds';
function dsSel(k){fRing=k;for(const b of $('fc').children)b.classList.toggle('on',b.dataset.f==k);{const w=fW(k);$('fdm').innerHTML=demoC(k,w=='d2'?2:w=='d3'?3:1)}const o=$('fok');o.hidden=false;o.textContent='Вставити в кільце: '+DSP[k].n+(fSl>3?' II':'');o.style.setProperty('--c',DSP[k].c);SN.ui()}
const dsTr=()=>Math.min(3,(fSl>3?2:1)+(self.BOT?0:S.df||0));
function dsPick(n){fSl=n||1;const p=S.p,own=['ds','d2','d3'].map(k=>p.eq[k]&&p.eq[k].ds);if(!p.rq||p.rq[0]!=fSl)p.rq=[fSl,...(fSl==1?DS0[p.cls]:DSK.filter(k=>!own.includes(k)).sort(()=>Math.random()-.5).slice(0,3))];
 $('feat').querySelector('h2').textContent=fSl==1?'Обери здібність':'Обери самоцвіт';$('feat').querySelector('p').textContent=fSl<2?'Його силу випускаєш ти сам клавішею F.':'Три різні сили. Забрати можна лише одну.';
 $('fc').innerHTML=p.rq.slice(1).map((k,i)=>{const D=DSP[k],w=fSl<2?'ds':SLT[i],q=mkDs(k,dsTr());return`<button data-f="${k}" style="--c:${D.c}">${fSl>1?`<em>${w=='d2'?'Пасивна':w=='d3'?'Спрацьовує сама':'Нова на F'}</em>`:''}<img alt="" src="${dsIcon(k,1)}"><b>${D.n}${q.t>1?' II':''}</b>${w=='d2'?`<span>${D.p}</span><small>${Object.entries(d2S(q)).map(([a,v])=>'+'+fmt(v)+ST[a][1]+' '+ST[a][0].toLowerCase()).join(', ')}</small>`:`<span>${D.t}</span><small>${w=='d3'?capF(TRG[DTR[k]][0]):'Клавіша F'}</small>`}</button>`}).join('');;
 $('fdm').innerHTML='<p class="fh">Натисни на самоцвіт, щоб побачити його силу.</p>';fRing=null;$('fok').hidden=true;$('feat').classList.add('dsf');show('feat');SN.know()}
function dsTake(){const k=fRing,p=S.p;if(!k||mode!='feat')return;const fT=fW(k);p.op=[...new Set([...(p.op||[]),fT])];fRing=null;p.rq=null;const i=mkDs(k,dsTr()),w=fT,old=p.eq[w];p.eq[w]=i;p.rg=1;p.rn=Math.max(p.rn||1,fSl);show('play');if(old&&!put(old))drop({k:'item',i:old},P.x,P.y);stats();save();dsGot(k,i.t,w);lvlUp();if(S.tw==3){cultOut(M);if(fSl==1)note('Портал у табір відкрито. Він за спиною духа.')}else if(old)note('Старий самоцвіт лежить у сумці.')}
function dsGot(k,t,w){banner=null;const D=DSP[k];SN.know();gain(D.c,`<i class="ry"></i><h3>Самоцвіт засяяв у кільці</h3><img class="ic rd" alt="" src="${ringIcon(1)}"><h2>${D.n}${t>1?' '+ROM[t]:''}</h2><div class="bx">${w=='d2'?D.p+'<br>Діє завжди':w=='d3'?D.t+'<br>'+capF('спрацьовує '+TRG[DTR[k]][0]):D.t+'<br>Клавіша: <kbd>F</kbd>'}</div>`,3.8)}
// скільки гнізд уже заслужено: перше одразу, далі за кожного вбитого боса
const ringNeed=()=>S.done?4:Math.min(4,S.a.n+1+(S.a.bd?1:0));let rgT=0;
setInterval(()=>{if(1||self.BOT||!S||!P||mode!='play'||DEMO||!S.p.rg||S.tw==3||AK.cur==TST||knT>0||KQ.length||boss||P.hp<=0||slow>0){rgT=0;return}if(ringNeed()<=(S.p.rn||1)||dr.some(d=>d.k=='dsg')){rgT=0;return}if(++rgT<5)return;rgT=0;shadeGive((S.p.rn||1)+1)},400);
