// Комплекти: у кожного героя свій, по чотири речі. Дві й три речі трохи допомагають, усі чотири міняють те, як герой б'ється.
// У SETS_ (loot.js) перші три набори старі й діють для всіх. Комплекти йдуть далі: номер HS0 + місце героя в CK, їхні бонуси рахує цей файл, лише для свого героя.
// Картинки в boss/d2s.js (tools/art/d2/sets.h): комірка set{герой*4+частина}. Баланс: HSD (речі й бонуси), HSK (сила цілого), HSR (як часто падають).
const HS0=3;
/* p: [місце, назва, рядок, стати в одиницях AFF, рівні вмінь, множник статів: підібраний так, щоб річ стояла між рідкісною й легендарною]; b: бонуси за 2 і 3 речі; t: що робить цілий комплект */
const HSD={
 bar:{n:'Кривавий карб',t:'Половина кожної рани стає боргом і витікає поволі. Бий ворогів, і борг зникне, а прощений борг ударить усіх довкола.',b:[{life:16,arm:10},{ls:1,sk:1}],p:[
  ['ar','Кожух боржника','На споді хтось рахував зими. Останню не дорахував.',{life:1.4,str:1.4,dmg:1.3,vit:1},{Tbar1:1},1.6],
  ['gl','Руки лихваря','Беруть охоче, віддають лише кулаком.',{dmg:1.7,str:1.4,crit:1,as:1},{bar03:2},1.9],
  ['be','Пояс із карбами','Кожен карб чийсь борг. Вільного місця майже не лишилося.',{dmg:1.6,life:1.3,crit:.9,str:1},{bar13:2},1.7],
  ['bo','Чоботи, що прийшли самі','Уранці стояли біля порога. Власника так і не знайшли.',{str:1.4,dmg:1.2,life:1,spd:.8},{bar02:2},2.1]]},
 ama:{n:'Журавлиний ключ',t:'Твої стріли лишаються лежати на землі, до десяти. Перекат кличе їх назад, і вони летять до тебе крізь ворогів.',b:[{as:6,spd:4},{dod:3,sk:1}],p:[
  ['of','Сагайдак повернень','Скільки не вистріляй, до ранку знову повний.',{life:1.4,dmg:1.15,dex:1,as:.6},{Tama0:1},1.95],
  ['gl','Пальці тятиви','Пам’ятають кожен постріл, навіть той, що мимо.',{as:1.1,life:1.5,arm:1,dex:.9},{ama22:2},2.2],
  ['bo','Болотні ходаки','Сліди від них затягує за мить.',{spd:1.2,life:1.6,arm:1,dex:.8},{ama21:2},2.25],
  ['am','Журавлине горло','Журавлі восени летять геть. Ці щоразу вертаються.',{life:1.4,dmg:1.15,cm:1,dex:.8},{Tama1:1},1.8]]},
 sor:{n:'Три негоди',t:'Три різні бойові закляття поспіль, і на ворогів падають вогонь, лід і блискавка. Частина мани вертається.',b:[{mana:14,dmg:6},{cdr:6,sk:1}],p:[
  ['of','Куля трьох негод','Усередині завжди погано, зате щоразу по-різному.',{dmg:1.8,ene:1.4,as:.9,crit:.9},{Tsor0:1},1.85],
  ['ar','Мантія негоди','Сохне лише тоді, коли надворі дощ.',{dmg:1.4,ene:1.3,life:1.2,mana:1.1},{Tsor1:1},1.5],
  ['ri','Перстень без пальця','Знайшли на снігу. Сліди вели тільки туди.',{dmg:1.9,ene:1.4,as:1,life:1},{sor23:2},1.45],
  ['am','Крапля, що не впала','Висить уже сорок років. Під нею ніхто не стоїть.',{dmg:1.8,crit:1,ene:1.3,mana:1.1},{Tsor2:1},1.85]]},
 nec:{n:'Поминальний стіл',t:'Кожен живий слуга бере на себе десяту частину твоєї рани, разом до половини. Полеглий розлітається кістками, а його дух б’ється ще шість секунд.',b:[{life:12,min:10},{mreg:1.4,sk:1}],p:[
  ['of','Той, хто сидів скраю','Прийшов останнім, пішов першим. Свічку забрав із собою.',{min:1.7,dmg:1.8,ene:1.4,as:1},{Tnec2:1},1.55],
  ['ar','Ряса господаря столу','Господар годує всіх. Сам не їв ні разу.',{dmg:1.6,life:1.4,ene:1.3,min:1.3},{Tnec1:1},1.2],
  ['be','Рушник із труни','Вишитий на весілля. До весілля не дожили обоє.',{min:1.8,dmg:1.6,life:1.1,crit:.7},{nec21:2},1.5],
  ['ri','Перстень на двох','Другий, хто його носить, під землею.',{dmg:2.1,min:1.8,ene:1.4,crit:.9},{nec20:2},1.4]]},
 pal:{n:'Дві присяги',t:'Горять одразу дві аури, друга слабша. Увімкни одну, а потім ще одну.',b:[{arm:12,life:12},{as:5,sk:1}],p:[
  ['ar','Панцир першої присяги','Перша присяга була людям.',{life:1.4,str:1.3,dmg:1.3,arm:1.1},{Tpal2:1},2],
  ['of','Щит другої присяги','Другу він дав тому, про кого не розповідав.',{dmg:1.5,str:1.3,arm:1.2,life:1.1},{Tpal1:1},1.8],
  ['gl','Складені долоні','Двом панам не служать. Він служив, і обидва ним пишалися.',{dmg:1.7,as:1.3,str:1.3,crit:.9},{Tpal0:1},1.9],
  ['am','Язик старого дзвону','Дзвін переплавили, а язик сховали. Він досі гуде перед бідою.',{dmg:1.8,str:1.3,as:1,life:1.1},{pal11:2},1.55]]},
 dru:{n:'Скинута шкура',t:'Зміни подобу, і стара шкура лишиться битися поруч дев’ять секунд.',b:[{life:14,as:5},{cdr:5,sk:1}],p:[
  ['ar','Третя шкура','Першу дала мати, другу ліс. Про третю він мовчав.',{life:1.5,vit:1.1,dmg:1.4,ene:1.1},{Tdru0:1},1.95],
  ['gl','Кігті навиворіт','Дряпають того, хто носить. Решту теж.',{dmg:1.6,as:1.2,crit:.9,life:.8},{dru01:2},1.95],
  ['bo','Слід, що йде назад','Мисливці дійшли по ньому до власного дому.',{ene:1.3,dmg:1.2,life:1.1,spd:1},{dru02:2},2.15],
  ['am','Молочний зуб','Вовчий чи дитячий, уже не розібрати.',{dmg:1.9,ene:1.4,life:1,crit:.9},{dru00:2},1.4]]},
 asa:{n:'Сьомий стібок',t:'Кожен твій удар лишає на ворогові стібок, до семи. Пройди крізь нього перекатом, ривком чи тінню, і нитка вирве всі разом: ворог удруге дістане чверть твоїх ударів.',b:[{crit:4,spd:4},{as:7,sk:1}],p:[
  ['of','Котушка без кінця','Нитка веде кудись униз. Тягнути не радять.',{dmg:1.2,life:1.4,dex:.9,as:.9},{Tasa0:1},1.85],
  ['gl','Наперстки швачки','Вона шила савани. Замовлень ніколи не бракувало.',{as:1.2,life:1.5,arm:1.1,crit:.5},{asa22:2},2.2],
  ['bo','Тихі підошви','Скрипнули лише раз. Почути було вже нікому.',{spd:1.2,life:1.5,arm:1,dex:.8},{asa02:2},2.3],
  ['ri','Вушко голки','Крізь нього видно того, хто стоїть за спиною.',{dmg:1.3,life:1.4,cm:.9,reg:.9},{Tasa2:1},1.6]]},
 spe:{n:'Межа вістря',t:'Удар самим вістрям, на всю довжину списа або здалеку, дужчий до третини. Ворога, що підійшов упритул, щит відкидає сам.',b:[{arm:10,crit:3},{aoe:7,sk:1}],p:[
  ['of','Щит межі','Далі цього щита ще ніхто не проходив.',{dmg:1.6,str:1.3,arm:1.3,life:1},{Tspe2:1},1.8],
  ['ar','Нагрудник з однією діркою','Діра спереду. Ззаду цілий.',{life:1.6,str:1.3,dmg:1.2,arm:1.1},{spe20:2},1.7],
  ['be','Пояс прикордонниці','На пряжці стерта назва країни, якої вже немає.',{dmg:1.6,crit:.9,life:1.3,as:.6},{Tspe0:1},1.65],
  ['bo','Чоботи, що не відступали','Підошви стерті лише з носка.',{str:1.4,dmg:1.2,spd:.8,life:1.2},{Tspe1:1},1.9]]},
 alc:{n:'Останній рецепт',t:'Кожна суміш спрацьовує двічі: за мить іще раз, удвічі слабше.',b:[{mana:12,aoe:6},{dmg:8,sk:1}],p:[
  ['of','Осад на дні','Він так і не дізнався, що вийшло. Пробувати не радив нікому.',{dmg:1.7,ene:1.4,mana:1.1,as:.8},{Talc0:1},1.7],
  ['gl','Обпалені пальці','Рукавиці цілі. Обпалено того, хто їх носив.',{dmg:1.6,as:1.1,crit:.9,ene:1},{alc13:2},1.85],
  ['be','Пояс на дванадцять пляшок','Одинадцять повні. Дванадцятої краще не торкатися.',{dmg:1.5,life:1.3,ene:1.2,crit:.6},{Talc2:1},1.55],
  ['am','Корок від першої пляшки','Перша вдалася з першого разу. Відтоді він намагається повторити.',{dmg:1.8,ene:1.4,crit:1,life:1},{alc20:2},1.5]]},
 mnk:{n:'Мовчазна обітниця',t:'Коли віддаєш вервицю, половина намистин лишається, а саме вміння відновлюється вдвічі швидше.',b:[{life:14,as:5},{dmg:8,sk:1}],p:[
  ['ar','Ряса мовчальника','Рот зашито на каптурі. Той, хто носив, казав, що так тепліше.',{life:1.7,arm:1,dex:1.4,dmg:.9},{Tmnk1:1},1.9],
  ['be','Вузол обітниці','Розв’язати можна лише раз.',{dex:1.5,dmg:1.3,life:1.1,as:.6},{mnk14:2},1.55],
  ['of','Вервиця без однієї намистини','Він знає, яку саме загубив. І де.',{dmg:1.7,crit:1.2,as:.8,dex:1},{Tmnk0:1},1.7],
  ['bo','Взуття, якого немає','Старійшина сказав, що воно дуже зручне.',{dex:1.5,dmg:1.2,spd:.8,life:1.1},{Tmnk2:1},1.9]]}};
CK.forEach(c=>{const D=HSD[c],p={};for(const q of D.p)p[q[0]]=[q[1],{}];SETS_.push({n:D.n,h:c,p,b:[]})});
const isHs=i=>!!i&&i.set>=HS0,hsC=i=>CK[i.set-HS0],hsIx=c=>HS0+CK.indexOf(c),hsK=i=>HSD[hsC(i)].p.findIndex(q=>q[0]==i.sl),hsCol='#62d06c',hsAff=Object.fromEntries(AFF.map(a=>[a[0],a[1]]));
// річ комплекту залежить лише від рівня: дві однакові завжди рівні, тож золотий камінь може перерахувати її наново
function hsMake(c,k,il){const[sl,n,,s,kb,hsAm]=HSD[c].p[k],i=mkRq(il,0,sl,c,()=>.5);if(sl=='ri'||sl=='am')i.s={};for(const z of RQK[sl])if(i.s[z]>0)i.s[z]=+(i.s[z]*(z=='flat'?RQB.flat:RQB.o)[3]).toFixed(1);
 for(const z in s){const v=hsAff[z]*(1+il*.09)*s[z]*hsAm*(1+.4*clamp(1-il/16,0,1));rqAdd(i,z,hsAff[z]<2?Math.max(.1,v):Math.max(1,Math.round(v)))}
 delete i.th;delete i.un;i.kb={...kb};if(i.so||sl=='ar'||sl=='of')i.so=[null];i.r=4;i.set=hsIx(c);i.n=n;i.id=Math.random().toString(36).slice(2,9);return i}
// перекувати під теперішнє місце: ім'я, гнізда й каміння лишаються
const hsTo=i=>Math.max(i.il,lvA(S.a.n)+3),hsUp=i=>isHs(i)&&!!S&&!!S.a&&hsTo(i)>i.il+1;
function hsForge(i){const o=hsMake(hsC(i),hsK(i),hsTo(i));i.s=o.s;i.il=o.il;i.b=o.b}

/* --- де чия частина --- */
const hsAll=()=>[...Object.values(S.p.eq),...S.p.bag,...(S.p.cube||[]),...HR.st].filter(isHs),
 hsWh=k=>{const n=hsIx(S.p.cls),sl=HSD[S.p.cls].p[k][0],f=i=>isHs(i)&&i.set==n&&i.sl==sl,b=L=>L.filter(f).sort((a,b)=>b.il-a.il)[0];let i=b(Object.values(S.p.eq));if(i)return[i,'одягнено',2];if(i=b(S.p.bag))return[i,'у сумці',1];if(i=b(HR.st))return[i,'у скрині',1];if(i=b(S.p.cube||[]))return[i,'у кубі',1];return[null,'ще не знайдено',0]},
 hsHas=()=>[0,1,2,3].filter(k=>hsWh(k)[2]).length;
/* --- як падають: лише свої й лише ті, яких ще немає. Місце беруть у незвичайних речей, рідкісних і легендарних не меншає.
   Стовпці: акти I-II, акти III-V, Кошмар, Пекло. S.p.hc росте, поки частини не падають, і підвищує шанс --- */
const HSR={boss:[0,.28,.24,.45],ep:[0,.006,.008,.014],quest:[0,.01,.012,.02]};
function hsDrop(k,il){if(!HSR[k]||!S||DEMO)return null;const p=S.p,z=S.df?S.df+1:S.a.n<6?0:1,c=HSR[k][z];if(!c)return null;
 const L=[0,1,2,3].filter(q=>!hsWh(q)[2]&&!dr.some(d=>d.k=='item'&&isHs(d.i)&&d.x==d.x&&d.i.set==hsIx(p.cls)&&d.i.sl==HSD[p.cls].p[q][0]));if(!L.length)return null;
 if(Math.random()>=c*(1+(p.hc||0)*.08)){if(k=='boss')p.hc=(p.hc||0)+1;return null}p.hc=0;return hsMake(p.cls,pick(L),il)}

/* --- бонуси --- */
let hsN=0,hsF=false;const hsMul=(s,k)=>{const o={};for(const z in s)o[z]=z=='sk'?s[z]:+(s[z]*k).toFixed(1);return o};
const hsBon=(c,n,il)=>hsMul(HSD[c].b[n],.7+il*.03),HSK={au2:.35,blast:1.1,arrow:.55,drop:.35,burst:.9,ghost:.6,skin:1.6,pull:.25,tip:.33};
const stHs=stats;stats=function(){if(!S||!S.p)return stHs.apply(this,arguments);const p=S.p,W=hsWorn(p),L=[];hsN=W.length;hsF=hsN>3;if(p.a2&&(!hsF||!p.sk[p.a2]||p.a2==p.au))p.a2=null;if(hsN>1){const il=W.reduce((a,i)=>a+i.il,0)/hsN;for(let b=0;b<Math.min(2,hsN-1);b++)L.push({sl:'ch',s:hsBon(p.cls,b,il)})}
 if(p.a2)L.push({sl:'ch',s:hsMul(SKL[p.a2].s,(.6+slv(p.a2)*.5)*HSK.au2)});if(!L.length)return stHs.apply(this,arguments);const b=p.bag;p.bag=[...b,...L];try{return stHs.apply(this,arguments)}finally{p.bag=b}};
const hsWorn=p=>{const n=hsIx(p.cls),o={};for(const k in p.eq){const i=p.eq[k];if(i&&i.set===n&&(!o[i.sl]||i.il>o[i.sl].il))o[i.sl]=i}return Object.values(o)};

/* --- сили цілих комплектів. z = P.hz, пам'ять на час локації. Їхня шкода йде з позначкою gm: не живить самоцвіт і не запускає інших сил --- */
const hsNum=(x,y,s,c)=>num(x,y,s,c,1.2);
// мірка сили героя: його найкращий бойовий удар. Так сила комплекту росте разом із уміннями
const hsCr=()=>1+sf.crit*sf.cm/1e4,hsB=()=>{let b=1;for(const id in S.p.sk){const K=SKL[id];if(S.p.sk[id]&&K&&K.m&&(['melee','bolt','nova','aoe','rain','chain','orb','whirl','leap','charge'].includes(K.k)||K.k=='x'&&K.tr<3))b=Math.max(b,mulOf(K)/(1+(K.cd||0)))}return b};
const HSP={
 bar:{// борг: рана ділиться навпіл, друга половина витікає; удари прощають борг
  hurt(d,src,f,z){const h=P.hp,r=f(d*.5,src),l=h-P.hp;if(P.hp>0&&l>0){z.d=(z.d||0)+l;z.r=z.d/4.5}return r},
  hit(e,d,o,z){if(!(z.d>0)||z.n>T)return;z.n=T+.09;const q=Math.min(z.d,sf.life*.03);z.d-=q;z.p=(z.p||0)+q;if(z.p>sf.life*.14||z.d<=0&&z.p>sf.life*.05){const m=Math.min(1.5,z.p/sf.life*7)*hsB()*HSK.blast;z.p=0;hsV('hsb',.5,P.x,P.y,{r:2.7});SN.boom();dR(P.x,P.y,2.7,m,{kb:3})}},
  tick(dt,z){if(z.d>0){const q=Math.min(z.d,z.r*dt);z.d-=q;P.hp=Math.max(1,P.hp-q);if(z.d<.5)z.d=0}}},
 ama:{// стріли лишаються лежати, перекат кличе їх назад
  pre:()=>pr_.filter(b=>b.me&&!b.mi&&!b.ds&&b.k=='arrow'),
  post(A,dt,z){const L=z.a||(z.a=[]);for(const b of A)if(!pr_.includes(b)){let x=b.x,y=b.y,n=0;const l=dqD(P,x,y);/* стріла падає не далі, ніж за дев'ять кроків */if(l>9){x=P.x+(x-P.x)/l*9;y=P.y+(y-P.y)/l*9}while(sol(x,y)&&n++<20){x-=b.vx*.02;y-=b.vy*.02}if(n<20){L.push({x,y,m:b.mul*HSK.arrow,w:Math.atan2(b.vy,b.vx),t:T+16,q:T});if(L.length>10)L.shift()}}while(L.length&&L[0].t<T)L.shift()},
  roll(z){const L=(z.a||[]).filter(a=>dqD(P,a.x,a.y)<14);if(!L.length)return;z.a=z.a.filter(a=>!L.includes(a));SN.atk();L.forEach((a,i)=>dqL(i*.035,()=>{const w=Math.atan2(P.y-a.y,P.x-a.x);dShot(w,17,a.m,{k:'arrow',c:'#d8f0ff',pi:99,r:.55,t:1.6,fn:b=>{const X=P.x-b.x,Y=P.y-b.y,l=Math.hypot(X,Y)||1;if(l<.6){b.t=0;return}b.vx=X/l*17;b.vy=Y/l*17}});const b=pr_[pr_.length-1];b.x=a.x;b.y=a.y}))}},
 sor:{// три різні бойові закляття поспіль
  cast(id,K,x,y,z){if(!K||!['bolt','nova','aoe','rain','chain','orb'].includes(K.k))return;const L=(z.l||[]).filter(q=>q[1]>T-7&&q[0]!=id);L.push([id,T]);z.l=L;if(L.length<3)return;const E=dqF(x,y,5).sort((a,b)=>dqD(a,x,y)-dqD(b,x,y));if(!E.length){const e=dqNr(P.x,P.y,9);if(!e){L.shift();return}E.push(e)}const m=Math.max(...L.map(q=>mulOf(SKL[q[0]])/(1+(SKL[q[0]].cd||0)*.4)))*HSK.drop;z.l=[];P.mp=Math.min(sf.mana,P.mp+sf.mana*.12);
   [['f','#ff8a2a'],['c','#8ad8ff'],['l','#ffe45a']].forEach(([el,c],i)=>{const e=E[i%Math.min(3,E.length)];dqL(.1+i*.16,()=>hsV('hsd',.3,e.x,e.y,{c,el}));dqL(.4+i*.16,()=>{const[X,Y]=[e.x,e.y];el=='f'?SN.fire():el=='c'?SN.ice():SN.zap();dX(X,Y,1.6,c,.4);if(!calm&&GF.l<2)shards(X,Y,[c,'#fff'],5,2.4);dR(X,Y,1.5,m,{el,fz:el=='c'?.8:0})})})}},
 nec:{// слуги ділять рану, полеглий розлітається й лишає духа
  srv:()=>al.filter(a=>a.hp>0&&SKL[a.id]&&!a.tur),
  hurt(d,src,f,z){const L=HSP.nec.srv().slice(0,5);if(!L.length)return f(d,src);const k=L.length*.1,h=P.hp,r=f(d*(1-k),src),l=h-P.hp;if(l>0){const q=l/(1-k)*.1;for(const a of L){a.hp-=q;a.hit=.1;if(GF.l<2)dqV('dqj',.25,P.x,P.y,{x2:a.x,y2:a.y,c:'#a8e0b0'})}}return r},
  pre:z=>{z.m=M;return HSP.nec.srv()},
  post(A,dt,z){if(z.m!=M)return;for(const a of A)if(!al.includes(a)&&!(a.ttl<=0)&&!a.nb){SN.boom();puff(a.x,a.y,'#d8ceb0',14,5,16);if(GF.l<2)shards(a.x,a.y,['#e8dcc0','#b8a888'],7,3);ring(a.x,a.y,2.2,'#a8e0b0',.4);dqOn(()=>dR(a.x,a.y,2.2,a.m*HSK.burst,{kb:2}));hsPet('hsg','spir',a.x,a.y,6,a.m*HSK.ghost,4,'#a8e0b0')}},
  after(id,K){if(K&&(K.k=='sum'||K.k=='x'))for(const a of al)if(a.hp<=0)a.nb=1}},
 pal:{// друга аура: нова стає першою, попередня другою; ще раз натиснута перша гасне
  aura(id,old,z){const p=S.p;if(p.au==null){p.au=p.a2||null;p.a2=null}else if(old&&old!=id)p.a2=old;stats();save()},
  mul(e){const a=S.p.a2&&SKL[S.p.a2];return a&&a.amp&&dqD(e,P.x,P.y)<5?1+(a.amp+a.al*slv(a.id))*HSK.au2/100:1},
  tick(dt,z){const a=S.p.a2&&SKL[S.p.a2];if(a&&a.dm&&(z.t=(z.t||0)-dt)<=0){z.t=.5;const m=a.dm*(1+.17*(slv(a.id)-1))*HSK.au2;for(const e of es)if(e.hp>0&&!e.sleep&&e.st!='idle'&&dqD(e,P.x,P.y)<3.4+e.r){hit(e,m,{dot:1,el:a.el});if(a.el=='c')e.sl=1}}}},
 dru:{// стара шкура
  form(old,z){if(z.t>T)return;z.t=T+5;ring(P.x,P.y,1.4,'#c8a868',.4);puff(P.x,P.y,'#7a6a4a',12,3,30);hsPet('hsk',old||'dru',P.x,P.y,9,hsB()*hsCr()*HSK.skin*(old=='bear'?1.2:1),2,'#d8c090')}},
 asa:{// стібки
  hit(e,d,o,z){const h=e.hs_&&e.hs_.t>T?e.hs_:e.hs_={n:0,d:0};h.d+=d;h.t=T+7;if(e.hsn>T)return;e.hsn=T+.12;h.n=Math.min(7,h.n+1);h.t=T+7},
  tick(dt,z){const x=z.x==null?P.x:z.x,y=z.y==null?P.y:z.y,l=dqD(P,x,y);z.x=P.x;z.y=P.y;if(z.t>T||!(P.roll>0||P.chg||l>1.4&&l<12))return;const L=es.filter(e=>e.hp>0&&e.hs_&&e.hs_.t>T&&e.hs_.n);if(!L.some(e=>dqSeg(e,x,y,P.x,P.y)<e.r+.7))return;z.t=T+.9;SN.atk();
   for(const e of L)if(dqD(e,P.x,P.y)<9){const n=e.hs_.n,m=e.hs_.d*HSK.pull/power();e.hs_=null;hsV('hst',.35,e.x,e.y,{x2:P.x,y2:P.y,n});dqOn(()=>dqH(e,m,{mi:1}));if(e.hp>0)hsNum(e.x,e.y,'×'+n,'#ff9aa8')}}},
 spe:{// вістря й межа
  mul(e,o){const d=dqD(e,P.x,P.y)-e.r,k=hsW?clamp((d-.9)/1.1,0,1):clamp((d-2.5)/3.5,0,1);if(k>.75&&!(e.hsn>T)){e.hsn=T+.25;if(GF.l<2)hsV('hsp',.22,e.x,e.y,{a:Math.atan2(e.y-P.y,e.x-P.x)})}return 1+HSK.tip*k},
  hurt(d,src,f,z){if(src&&src.d&&src.d.boss&&!(z.t>T)&&dqD(P,src.x,src.y)<src.r+2.2){z.t=T+5;hsV('hsw',.4,P.x,P.y,{});SN.hit();d*=.55}return f(d,src)},
  tick(dt,z){if(z.t>T)return;const L=es.filter(e=>e.hp>0&&!e.sleep&&!e.d.boss&&e.st!='idle'&&dqD(e,P.x,P.y)<e.r+.95);if(!L.length)return;z.t=T+4;hsV('hsw',.4,P.x,P.y,{});SN.hit();dqOn(()=>dR(P.x,P.y,1.7,hsB()*.3,{kb:8,st:.35}))}},
 alc:{},mnk:{}};// суміш двічі: alReact у alch.js; половина вервиці: mnUse у monk.js
let hsW=0;const swHs=swing;swing=function(){hsW=1;try{return swHs.apply(this,arguments)}finally{hsW=0}};
const hsV=(k,t,x,y,o)=>dqV(k,t,x,y,o),
 // помічник комплекту: тінь слуги або шкура
 hsPet=(id,k,x,y,t,m,mx,tn)=>{const L=al.filter(a=>a.id==id&&a.hp>0);if(L.length>=mx)L[0].hp=0;const h=sf.life*.8;if(sol(x,y)){x=P.x;y=P.y}al.push({id,ttl:t,k,x,y,hp:h,mx:h,m,d:{},st:'chase',mv:0,fr:0,sd:rnd(0,9),dir:P.dir,v:5.8,r:.4,cd:.15,t:0,hit:0,gm:1,gh:.75,tn,rgd:k=='spir'||k=='dru'})};
const hsOn=()=>hsF&&P&&!DEMO&&S&&P.hp>0?HSP[S.p.cls]:null,hsZ=()=>P.hz||(P.hz={});
const huHs=hurt;hurt=function(d,src){const H=hsOn();if(!H||!H.hurt||S.p.god||P.inv>0||P.roll>.05||P.leap||win)return huHs.apply(this,arguments);return H.hurt(d,src,huHs,hsZ())};
const htHs=hit;hit=function(e,m,o){const H=hsOn();if(!H||!H.hit&&!H.mul||!e||!(e.hp>0)||dqG||o&&(o.gm||o.mi||o.dot))return htHs.apply(this,arguments);if(H.mul)m*=H.mul(e,o||{});const h=e.hp,r=htHs.call(this,e,m,o);if(H.hit&&h>e.hp&&P)dqOn(()=>H.hit(e,h-e.hp,o||{},hsZ()));return r};
const dgHs=dodge;dodge=function(){const r=P&&P.roll>0,v=dgHs.apply(this,arguments),H=hsOn();if(H&&H.roll&&!r&&P.roll>0)H.roll(hsZ());return v};
let hsI=0,hsA=0;const caHs=cast;cast=function(id,x,y){if(hsI){if(id=='atk')hsA=1;return caHs.apply(this,arguments)}const H=hsOn();if(!H||!(H.cast||H.after||H.aura||H.form))return caHs.apply(this,arguments);const K=id=='atk'?null:SKL[id],au=S.p.au,f0=P.form,p=P;hsI=1;hsA=0;let ok;try{ok=caHs.apply(this,arguments)}finally{hsI=0}if(!ok||P!==p||hsA)return ok;
 if(H.cast)H.cast(id,K,x,y,hsZ());if(H.after)H.after(id,K);if(H.aura&&K&&K.k=='aura')H.aura(id,au,hsZ());if(H.form&&K&&K.form&&K.form!=f0)H.form(f0,hsZ());return ok};
const spHs=step;step=function(dt){const H=hsOn(),p=P,z=H&&hsZ(),A=H&&H.pre&&mode=='play'?H.pre(z):null;spHs(dt);if(!H||P!==p||!hsOn()||mode!='play')return;if(A)H.post(A,dt,z);if(H.tick)H.tick(dt,z);
 // позначки сили живуть одним постійним малюнком
 const f=P.hf||(P.hf={k:'hsv',t:1,m:1});f.t=1;f.x=P.x;f.y=P.y;if(!fx.includes(f))fx.push(f)};

/* --- вигляд: дрібні позначки в тому ж пікселі, що й решта --- */
const hsR=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
FXG.hsv=()=>{const z=P&&P.hz,c=S.p.cls;if(!z||!hsF)return;
 if(c=='ama')for(const a of z.a||[]){const[x,y]=iso(a.x,a.y),[p,q]=iso(a.x+Math.cos(a.w)*.55,a.y+Math.sin(a.w)*.55),al=Math.min(1,(a.t-T)*.7);dqLn(3,'#120c06',al*.8,[[x,y],[p,q]]);dqLn(1.5,'#a88454',al,[[x,y],[p,q]]);g.globalAlpha=al;hsR(p-1,q-1,3,2,'#dfe8ee');hsR(x-1,y-1,3,2,'#c8d8e0');if(GF.l<1&&(T*2+a.q)%3<.12)hsR(p,q-3,1,5,'#fff');g.globalAlpha=1}
 if(c=='pal'&&S.p.a2){const k=SKL[S.p.a2].col,r=1.32+Math.sin(T*2.2)*.05;ell(P.x,P.y,r,k,1.5);if(GF.l<2)for(let i=0;i<6;i++){const w=-T*.6+i*TAU/6,[x,y]=iso(P.x+Math.cos(w)*r,P.y+Math.sin(w)*r);hsR(x-1,y-1,3,2,k)}}};
FXD.hsv=(f,a,b)=>{const z=P&&P.hz,c=S.p.cls;if(!z||!hsF)return;
 if(c=='bar'&&z.d>sf.life*.02){const n=Math.min(6,1+(z.d/sf.life*14|0)),y=b-72;for(let i=0;i<n;i++){const x=a-n*3+i*6;if(i==4)continue;hsR(x-1,y-1,4,10,'#140404');hsR(x,y,2,8,'#d02c20')}if(n>4){dqLn(3.5,'#140404',1,[[a-n*3-2,y+7],[a-n*3+21,y]]);dqLn(1.8,'#ff6a50',1,[[a-n*3-2,y+7],[a-n*3+21,y]])}}
 if(c=='sor'&&z.l){const L=z.l.filter(q=>q[1]>T-7);L.forEach((q,i)=>{const k=SKL[q[0]].col,x=a-8+i*8,y=b-72;hsR(x-2,y-1,5,5,'#0a0806');hsR(x-1,y,3,3,k)})}
 if(c=='asa')for(const e of es){const h=e.hs_;if(!h||!(h.t>T)||e.hp<=0||Math.abs(e.x-P.x)>14)continue;const[x,y]=iso(e.x,e.y),Y=y+(e.top||-50)-9;for(let i=0;i<h.n;i++){const X=x-h.n*2.5+i*5;hsR(X-1,Y-1,4,7,'#12060a');hsR(X,Y+(i&1),2,4,h.n>6?'#ff5a6c':'#e8dcd0')}}};
// удар прощеного боргу
FXD.hsb=(f,a,b,lit)=>{const k=1-f.t/f.m,r=f.r*22.6*Math.sin(Math.min(1,k*1.6)*PI/2);g.globalAlpha=1-k;for(let i=0;i<10;i++){const w=i*TAU/10+.3,c=Math.cos(w),s=Math.sin(w)*.5,x=a+c*r,y=b-8+s*r;dqLn(5*(1-k)+1,'#2a0606',1-k,[[a+c*r*.55,b-8+s*r*.55],[x,y]]);dqLn(2.5*(1-k)+.5,i%2?'#e03424':'#ff8a60',1-k,[[a+c*r*.6,b-8+s*r*.6],[x,y]])}lit(a,b-10,90*(1-k)+4,'#e03020')};
// крапля негоди падає зверху
FXD.hsd=(f,a,b,lit)=>{const y=b-10-(f.t/f.m)*210;if(f.el=='l'){const p=[[a+8,y-70],[a-5,y-44],[a+5,y-24],[a,y]];dqLn(5,'#6a5a10',.7,p);dqLn(2,'#fff6c0',1,p)}else{pg('#0c0808',[a,y-34],[a+8,y-6],[a,y+4],[a-8,y-6]);pg(f.c,[a,y-29],[a+6,y-6],[a,y+2],[a-6,y-6]);pg('#fff',[a-1,y-16],[a+2,y-5],[a-3,y-4])}lit(a,y,60,f.c)};
// нитка вириває стібки
FXD.hst=(f,a,b)=>{const[p,q]=iso(P.x,P.y),k=1-f.t/f.m,n=f.n;for(let i=0;i<n;i++){const w=i*2.4,x=a+Math.cos(w)*9,y=b-24+Math.sin(w)*12;dqLn(1.2,i%2?'#e8dcd0':'#ff5a6c',1-k,[[mix(x,p,k),mix(y,q-22,k)],[mix(x,p,Math.min(1,k+.35)),mix(y,q-22,Math.min(1,k+.35))-Math.sin(k*PI)*10]])}};
FXD.hsp=(f,a,b)=>{const k=1-f.t/f.m,[p,q]=iso(f.x+Math.cos(f.a)*.7,f.y+Math.sin(f.a)*.7),dx=p-a,dy=q-b;dqLn(4*(1-k),'#fff2c8',1-k,[[a-dx*.6,b-24-dy*.6],[a+dx*(1+k),b-24+dy*(1+k)]])};
FXD.hsw=(f,a0,b0,lit)=>{const[a,b]=iso(P.x,P.y),k=1-f.t/f.m,r=14+k*22;for(let i=0;i<3;i++)dqLn(4-i,['#1a1408','#a8864a','#fff0c0'][i],1-k,Array.from({length:13},(_,j)=>{const w=j/12*TAU;return[a+Math.cos(w)*r,b-16+Math.sin(w)*r*.62]}));lit(a,b-16,50*(1-k)+4,'#e8c880')};

/* --- підказка до речі --- */
const hsLn=s=>Object.keys(s).map(k=>'+'+fmt(s[k])+ST[k][1]+' '+ST[k][0].toLowerCase()).join(', ');
const rcHs=rcl;/* колір комплекту стоїть у rcl (loot.js) */
function hsBody(i,sm){const c=hsC(i),D=HSD[c],me=S&&S.p&&S.p.cls==c,on=new Set(me?hsWorn(S.p).map(x=>x.sl):[]),n=on.size;return`<div class="set"><b>Комплект «${D.n}»: ${CLS[c].n}</b><div class="hs4">${D.p.map(q=>`<div class="${on.has(q[0])?'g':''}">${q[1]}</div>`).join('')}</div>${sm?'':D.b.map((b,k)=>`<div class="${n>k+1?'g':'dim'}">${k+2} речі: ${hsLn(hsMul(b,.7+i.il*.03))}</div>`).join('')+`<div class="${n>3?'g':'dim'}">4 речі: ${D.t}</div>`}</div>`}
const bdHs=body_;body_=function(i,sm){if(isSt(i)&&i.st==2)return bdHs(i,sm)+'<p>А частину комплекту перековує під твій рівень</p>';if(!isHs(i))return bdHs(i,sm);const h=bdHs(i,sm);return h.replace(RAR[4][0],'частина комплекту')+(sm?'':`<p class="hsl">${HSD[hsC(i)].p[hsK(i)][2]}</p>`)+hsBody(i,sm)};
// річ комплекту цінніша, коли є й інші: зелена стрілка й «Продати зайве» не мають розбирати комплект
const scHs=(i,v)=>{if(!isHs(i)||!S||!S.p||S.p.cls!=hsC(i))return v;const n=new Set([...Object.values(S.p.eq),...S.p.bag].filter(x=>isHs(x)&&x.set==i.set).map(x=>x.sl)).size;return v*(n>3?1.6:n>2?1.3:n>1?1.15:1)};

/* --- вікно комплекту: що є, чого бракує, що вже діє --- */
function hsWin(){const c=S.p.cls,D=HSD[c],n=hsWorn(S.p).length,W=[0,1,2,3].map(hsWh),il=n?hsWorn(S.p).reduce((a,i)=>a+i.il,0)/n:lvA(S.a.n)+3;
 msg('Комплект «'+D.n+'»','',[['Назад',rqBack]]);const g_=hsWh,row=(k,t)=>`<div class="${n>=k?'on':''}"><b>${k} речі</b><span>${t}</span><em>${n>=k?'діє':''}</em></div>`;
 $('mp').innerHTML=`<span class="hsw"><span class="hsg">${D.p.map((q,k)=>{const[i,t,s]=W[k];return`<span class="hs${s}"><i><img alt="" src="${bigIc(i||{sl:q[0],set:hsIx(c),c,r:4,b:2})}"></i><b>${q[1]}</b><small>${SLOT[q[0]]}${i?', рівень '+i.il:''}</small><em>${t}</em><q>${q[2]}</q></span>`}).join('')}</span><span class="hsb">${D.b.map((b,k)=>row(k+2,hsLn(hsMul(b,.7+il*.03)))).join('')}${row(4,D.t)}</span><small class="hsf">${W.every(w=>w[2])?'Золотий камінь творення перековує частину під твій рівень.':'Частини зрідка лишають боси, починаючи з третього акту. У Кошмарі частіше, у Пеклі найчастіше.'}</small></span>`}
{const b=document.createElement('button');b.id='hsbt';$('tidy').parentNode.append(b);b.onclick=()=>{SN.ui();hsWin()};const a=drawInv;drawInv=function(){a.apply(this,arguments);b.textContent='Комплект '+hsHas()+'/4';b.classList.toggle('ful',hsF)}}
// адмін: увесь комплект одразу
const tsHs=testP;testP=function(){tsHs.apply(this,arguments);if(adT!='Сила')return;const b=document.createElement('button');b.textContent='Увесь комплект героя';b.style.color=hsCol;b.onclick=()=>{SN.ui();const p=S.p;HSD[p.cls].p.forEach((q,k)=>{const i=hsMake(p.cls,k,Math.max(8,lvA(S.a.n)+3)),s=q[0]=='ri'?'r1':q[0],o=p.eq[s];p.eq[s]=i;if(o&&!isHs(o))put(o)});stats();save();testP()};$('mb').append(b)};
{const s=document.createElement('style');s.textContent=`#tt .hs4{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;margin:2px 0 4px}.tc #tt :is(.hs4,.hsl),.tc #tt .pic:has(~.set .hs4){display:none}#tt .hsl{color:#a89c80;font-style:italic}#hsbt{color:${hsCol}}#hsbt.ful{color:#a8ffb0}
#mp:has(.hsw){max-width:none;width:min(940px,96vw);max-height:none}.hsw{display:grid;gap:12px;text-align:center;line-height:1.12}.hsg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.hsg>span{display:grid;grid-template-rows:118px auto auto auto 1fr;gap:3px;justify-items:center;font-size:18px}.hsg i{display:grid;place-items:center;width:100%;height:118px;background:radial-gradient(#0e1440,#060818);box-shadow:inset 0 0 0 1px #000,0 0 0 1px #000,0 0 0 2px #6c675e}.hsg .hs2 i,.hsg .hs1 i{box-shadow:inset 0 0 0 1px #000,0 0 0 1px #000,0 0 0 2px #3a9048}.hsg img{max-width:88%;height:106px;object-fit:contain}.hsg .hs0 img{filter:brightness(0) opacity(.75) drop-shadow(0 0 1px #5a6488)}.hsg b{font-weight:400;color:${hsCol};font-size:20px}.hsg .hs0 b{color:#a89c80}.hsg small,.hsg em{font-style:normal;color:#a89c80;font-size:18px}.hsg .hs2 em{color:#a8ffb0}.hsg .hs1 em{color:#ffe070}.hsg q{quotes:none;color:#8f8570;font-style:italic}
.hsb{display:grid;gap:3px;text-align:left;font-size:19px}.hsb div{display:grid;grid-template-columns:74px 1fr 44px;gap:10px;padding:5px 9px;background:#0008;color:#8a8068}.hsb b,.hsb em{font-weight:400;font-style:normal}.hsb .on{color:#d8f0d0;box-shadow:inset 2px 0 ${hsCol}}.hsb .on b,.hsb .on em{color:${hsCol}}.hsf{color:#a89c80;font-size:18px}
@media(max-height:745px){#tt .pic.q4{padding:5px 18px;margin-bottom:4px}#tt .pic.q4 img{max-height:74px}body:not(.tc) #tt :is(.hs4,.hsl){display:none}}
@media(max-height:620px){.hsw{gap:7px}.hsg>span{grid-template-rows:74px auto auto auto}.hsg i{height:74px}.hsg img{height:66px}.hsg q{display:none}.hsg b{font-size:18px}.hsb{font-size:18px}.hsb div{padding:3px 8px}}`;document.head.append(s)}
