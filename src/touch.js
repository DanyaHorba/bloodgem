// Гра пальцями на телефоні, лежачи. Працює лише коли TCH (index.html): на комп'ютері цей файл нічого не робить.
// У бою ліва половина екрана це стік, праворуч кнопки. Вони натискають ті самі клавіші, що й клавіатура (gpKey), а стік і удар пишуть в In,
// як у gamepad.js, тож усі заборони з control і dodge діють і тут. У вікнах дотик по речі показує підказку з кнопками замість правої кнопки миші.
const TC={st:null,bt:new Map(),pin:new Map(),pr:new Map(),sk:null,sh:null,dir:null,tap:null,sup:0,u:null,cx:'',rot:false,near:null,w:'',cl:0,el:null,hist:0};
const tcOn=()=>TCH&&!GMP.on,tcFs=()=>matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches||navigator.standalone===true,tcIos=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;

/* --- слова: замість клавіш і миші те, що видно на екрані --- */
const TCT={uk:[
 [/^Натисни K, щоб вивчити вміння, P.*$/,'Нові очки витрачай угорі: Уміння, Доля й Герой.'],[/^Точку відкрито\. Натисни M, щоб переноситись/,'Точку відкрито. Переноситись можна з мапи'],
 [/([Нн])атисни T(?!\p{L})/gu,'$1атисни «Портал»'],[/([Нн])атисни G(?!\p{L})/gu,'$1атисни кнопку дії'],[/([Нн])атисни E(?!\p{L})/gu,'$1атисни кнопку дії'],[/([Нн])атисни K(?!\p{L})/gu,'$1атисни «Уміння»'],
 [/ \([TGEJNM]\)/g,''],[/([Кк])лавіша F/g,(m,k)=>(k=='К'?'К':'к')+'нопка персня'],[/клавіші F/g,'кнопці персня'],[/клавішею F/g,'кнопкою персня'],[/кнопку F/g,'кнопку персня'],[/^Клавіша: $/,'Кнопка з самоцвітом праворуч, над умінням'],[/^На F поки нічого немає\. /,'У кнопці персня поки порожньо. '],
 [/^Клік по синьому вогню.*$/,'Торкнись синього вогню, щоб перенестись. Тягни мапу пальцем, двома пальцями міняй масштаб.'],
 [/^Тягни мишкою, коліщатко: масштаб\. Клік по далекому.*$/,'Торкнись вузла, щоб прочитати й узяти. Тягни пальцем, двома пальцями міняй масштаб.'],
 [/^Клік: вивчити\. Тягни.*$/,'Торкнись уміння, щоб прочитати, вивчити чи поставити на кнопку.'],[/^Щоб продати річ.*$/,'Щоб продати річ із сумки, торкнись її.'],
 [/Клік або пробіл: далі/g,'Торкнись: далі'],[/натисни, щоб відкрити/g,'торкнись, щоб відкрити'],[/Права кнопка: випити/g,'Торкнись: випити'],
 [/Ходи клавішами WASD, бий лівою кнопкою/,'Ходи лівим пальцем, бий правим'],[/^Shift додає одразу п’ять\.$/,'Утримуй +, щоб додати одразу п’ять.'],[/стоїть на кнопках миші/,'стоїть на великих кнопках'],[/^Для дуже слабких комп’ютерів:/,'Для слабких телефонів:'],[/^Перевір у налаштуваннях браузера.*$/,'Тоді краще брати найлегшу графіку.']],
en:[
 [/^Press K to learn a skill, P.*$/,'Spend new points at the top: Skills, Fate and Hero.'],[/^Waypoint opened\. Press M to travel/,'Waypoint opened. Travel from the map'],
 [/([Pp])ress T\b/g,'$1ress Portal'],[/([Pp])ress [GE]\b/g,'$1ress the action button'],[/([Pp])ress K\b/g,'$1ress Skills'],[/ \([TGEJNM]\)/g,''],[/([Tt])he F key/g,'$1he ring button'],[/^Key: $/,'The button with the gem is on the right, above the skills'],[/^There is nothing on F yet\. /,'The ring button is empty yet. '],
 [/^Click a blue flame.*$/,'Tap a blue flame to travel to it. Drag the map with a finger, pinch to zoom.'],[/^Drag with the mouse, wheel: zoom\..*$/,'Tap a node to read and take it. Drag with a finger, pinch to zoom.'],
 [/^Click to learn\. Drag.*$/,'Tap a skill to read it, learn it or put it on a button.'],[/^To sell an item, drag.*$/,'To sell an item from the bag, tap it.'],
 [/Click or Space: next/g,'Tap: next'],[/^Click a gem/,'Tap a gem'],[/click to open/g,'tap to open'],[/Walk with WASD, attack with the left button/,'Walk with the left finger, attack with the right'],[/^Shift adds.*$/,'Hold + to add five at once.'],[/sits on the mouse buttons/,'sits on the big buttons'],[/^For very weak computers:/,'For weak phones:'],[/^Check .*hardware acceleration.*$/,'The lightest graphics is the better choice then.']]};
const TCC=new Map(),trTc=tr;tr=function(s){const r=trTc(s);if(!tcOn()||!r||typeof r!='string')return r;const k=LANG+r;let v=TCC.get(k);if(v==null){v=r;for(const[a,b]of TCT[LANG=='uk'?'uk':'en'])v=v.replace(a,b);if(TCC.size>3000)TCC.clear();TCC.set(k,v)}return v};

if(TCH)(()=>{const B=document.body;B.classList.add('tc');if(tcIos)B.classList.add('ios');
/* --- вигляд: кована залізна оправа, стік із набалдашником; усе малює код, у крупних пікселях --- */
const ring=(W,r0,dark)=>lvPx(W,W,(x,y)=>{const c=(W-1)/2,a=x-c,b=y-c,R=W/2-.5,r=Math.hypot(a,b)/R;if(r>1)return;if(r<r0-.035)return dark;if(r<r0||r>.965)return[8,7,6,255];
 const m=(r0+.98)/2,l=(-a*.6-b*.8)/(r*R)*(r>m?1:-1),w=Math.atan2(b,a),n=Math.abs((w/(PI/4)+8.5)%1-.5),riv=n<.075;let k=.72+l*.42+(lvN(x,y,4,7)-.5)*.35+(hash(x,y)-.5)*.14;if(riv)k=r<m?.4:1.45;else if(n<.12)k*=.5;let q=lvMul([96,90,82],k);if(lvN(x,y,5,23)>.72&&!riv)q=[q[0]*1.2|0,q[1]*.82|0,q[2]*.62|0];return[...q.map(v=>Math.round(v/8)*8),255]});
const knob=lvPx(40,40,(x,y)=>{const a=x-19.5,b=y-19.5,r=Math.hypot(a,b)/19.8;if(r>1)return;if(r>.93)return[8,7,6,255];const z=Math.sqrt(1-r*r*.96),l=clamp((-a*.5-b*.75)/20+z*.62,0,1.3);let k=.28+l*.85+(lvN(x,y,3,9)-.5)*.3+(hash(x,y)-.5)*.12;if(r>.7&&r<.77)k*=.42;if(r<.3){const t=r<.24?l:.2;return[...lvMul([150,26,24],.35+t*1.1),255]}let q=lvMul([112,104,92],k);if(lvN(x,y,4,31)>.7)q=[q[0]*1.15|0,q[1]*.82|0,q[2]*.62|0];return[...q.map(v=>Math.round(v/8)*8),255]});
const R=(k,c)=>root.style.setProperty(k,`url(${c.toDataURL()})`);R('--tcr',ring(44,.8));R('--tcs',ring(76,.88,[6,6,8,96]));R('--tck',knob);
const mk=(id,t,h)=>{const e=document.createElement(t||'div');e.id=id;e.innerHTML=h||'';return e};
const W=mk('tcw','div','<div id="tcs"><i></i></div><button id="tcg" hidden></button><button id="tcr" aria-label="Перекат"><canvas width="22" height="22"></canvas><u><s></s><s></s><s></s></u></button>');B.append(W);
// чобіт на кнопці перекату: той самий, що на планці перекатів
{const x=$('tcr').firstChild.getContext('2d'),A=['.####....','.####....','.####....','.####....','.####....','.#####...','.#######.','.########','.########','.###.####'];A.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='#')return;const l=r[i-1]!='#',u=(A[j-1]||'')[i]!='#';x.fillStyle=j==9?'#34221a':l||u?'#d8a468':'#9a6a3e';x.fillRect(i*2+3,j*2+1,2,2)}));x.fillStyle='#b8a888';for(const[a,b,w]of[[0,5,3],[0,11,2],[0,17,3]])x.fillRect(a,b,w,1)}
const bT=mk('bT','button','Портал');$('mn').append(bT);bT.onclick=()=>{if(performance.now()<(TC.pl||0))return;panels(null,null);portal();TC.pl=performance.now()+900};
// одна кнопка «Закрити» на всі вікна, у куті, де в бою мапа
const cl=mk('tcx','button','Закрити');cl.onclick=()=>{SN.ui();panels(null,null)};B.append(cl);
const rot=mk('tcrot','div','<div><canvas width="64" height="64"></canvas><b>Поверни телефон боком</b></div>');rot.hidden=true;B.append(rot);
{const x=rot.querySelector('canvas').getContext('2d');x.imageSmoothingEnabled=false;const f=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};f('#5a544a',4,18,56,30);f('#8a8070',4,18,56,2);f('#000',7,21,50,24);f('#3a0c0c',9,23,46,20);f('#e0a040',30,29,4,10);f('#ffe0a0',31,31,2,6);f('#c8501c',28,33,8,6);f('#c9a856',22,6,20,3);f('#c9a856',40,3,3,9);f('#c9a856',43,5,2,5);f('#c9a856',22,55,20,3);f('#c9a856',21,52,3,9);f('#c9a856',19,54,2,5)}

/* --- екран: поворот, розмір, повний екран --- */
const fit=()=>{root.style.setProperty('--ih',innerHeight+'px');const r=innerHeight>innerWidth*1.05;if(r!=TC.rot){TC.rot=r;rot.hidden=!r;if(r&&mode=='play')pause()}};addEventListener('resize',fit);fit();
// виріз екрана й смужка внизу iPhone: відступи рахує зовнішня сторінка
self.tcEdge=()=>{if(TCP)TCP.tcA.forEach((v,i)=>root.style.setProperty('--'+'lrb'[i],v+'px'));size()};tcEdge();
const lpT=loop;loop=function(t){if(TC.rot){pv=t;requestAnimationFrame(loop);return}try{tick()}catch(e){console.error(e)}lpT(t)};
for(const n of['gesturestart','gesturechange','dblclick'])addEventListener(n,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||e.target==cv||e.target.closest&&e.target.closest('#fcv,#mcv,#wcv,#hud,#tcw,.it,.slot'))e.preventDefault()},{passive:false});
document.addEventListener('focusout',()=>setTimeout(()=>{scrollTo(0,0);if(TCP){TCP.scrollTo(0,0);TCP.tcFit()}},300));
const canFs=!!FSD.documentElement.requestFullscreen&&!tcIos,how=()=>{const back=P?()=>{show('play');pause()}:menu;msg('На весь екран','',[['Назад',back]]);$('mp').innerHTML=(tcIos?['Safari не вміє розгортати гру на весь екран, але іконка вміє.','У меню сторінки торкнись «Поширити», далі «На Початковий екран», «Відкрити як вебпрограму» й «Додати».','Потім відкривай гру тією іконкою. Герої там свої: щоб перенести їх, увійди в той самий акаунт у хмарі.']:['Цей браузер не вміє розгортати гру.']).map(s=>`<span class="gfl">${s}</span>`).join('')};
if(!canFs){const f0=fsTog;$('fsb').onclick=()=>{SN.ui();how()};TC.how=how}
const fsHide=()=>{$('fsb').hidden=tcFs()};fsHide();
// на Android гра сама стає на весь екран від першої кнопки в меню; хто вийшов через меню, того не чіпаємо
addEventListener('click',e=>{if(!canFs||tcFs()||inFs()||load('gc_fs')===0)return;const b=e.target.closest&&e.target.closest('#cont,#play,#hgo');if(b)fsOn()},true);
// жест «назад» із краю екрана не викидає з гри, а закриває вікно або ставить паузу
addEventListener('pointerup',()=>{if(mode!='menu'&&!(history.state&&history.state.vs)&&navigator.userActivation&&navigator.userActivation.isActive)try{history.pushState({vs:1},'')}catch(e){}});
addEventListener('popstate',()=>{if(mode=='play')pause();else if(P&&(mode=='pan'||mode=='map'||mode=='fate'||mode=='book'||mode=='wmap'))gpBack()});

/* --- бій --- */
const QS=['q0','q1','q2','q3','q4'],BTQ='#sl,#sr,#q .sk,#ds,#p1,#p2,#tcr,#tcg',key={ds:'KeyF',p1:'Digit1',p2:'Digit2',tcr:'Space',tcg:'KeyG'},keyOf=id=>key[id]||(id[0]=='q'?QK[+id[1]]:'');
const skOf=id=>id=='sl'?S.p.b.l:id=='sr'?S.p.b.r:id[0]=='q'?S.p.b.q[+id[1]]:null,inPlay=()=>mode=='play'&&P&&!NZ_z&&$('pick').hidden;
// приціл, рівно два режими. OPT.aim 0 «авто», як від початку: натиснув, гра бере найближчого ворога; потягнув кнопку вбік, б'є в той бік і чіпляється за ворога, що там стоїть.
// 1 «квадратик»: потягнув кнопку, то водиш квадратик, і удар летить рівно туди, без прилипання; велика кнопка б'є, поки тягнеш, уміння летить, коли відпустиш.
// Просто натиснув, то удар по найближчому ворогу, а квадратик лишається, де був. Його місце відносно героя (TC.av) міняє лише потяг, хода ні.
// Повернув палець на середину кнопки вміння, то передумав. Чутливість OPT.sn: 1..9, 5 як було від початку.
// Квадратик (gpR, той самий, що в джойстика) видно завжди, коли є куди бити. Стрілок та інших прикрас Даня не хоче.
OPT.aim=load('gc_aim2')===1?1:0;const AW=['nova','buff','aura','whirl'],RNG_=Object.keys(SKL).find(k=>SKL[k].k=='bolt'),idA=id=>!id?'atk':id=='ds'?RNG_:skOf(id)||'atk',kndA=id=>{const i=idA(id);return i=='atk'?isMel(null)?'melee':'bolt':SKL[i].na?'buff':SKL[i].k};
OPT.sn=clamp(load('gc_sens')|0||5,1,9);const snK=()=>2**((OPT.sn-5)/2.5);
// [напрям, відстань]: палець на 90 пікселів убік веде квадратик на 155, це і є середня чутливість
const pull=b=>{const l=Math.hypot(b.dx,b.dy);return l>24?[b.dx/l,b.dy/l,l*snK()*155/90]:null},faceA=()=>{const f=gpFace();return[f[2],f[3],90]};
const spotA=v=>{const[a,b,,,k]=gpFace();return[clamp(a+v[0]*v[2]*k,8,innerWidth-8),clamp(b+v[1]*v[2]*k,8,innerHeight-8)]};
function aim(){let a=null,h=null;for(const b of TC.bt.values()){if(b.id=='tcg'||b.id=='tcr'||b.id[0]=='p')continue;if(b.ch)h=b;else if(!a||b.t>a.t)a=b}const z=TC.sh,on=z||a;let v=null,q;
 if(OPT.aim){const s=on||h,u=!s||AW.includes(kndA(s.id))?null:z?z.v:pull(s)||(s.far&&!s.ch?TC.av:null);if(u&&s==a)TC.av=u;v=on?u:null;q=spotA(u||(TC.av=TC.av||faceA()));if(v){In.mx=q[0];In.my=q[1]}else gpAim(0,0,on?idA(on.id):'atk')}
 else{let x=0,y=0;if(a){const l=Math.hypot(a.dx,a.dy),m=l*snK();if(l>26){x=a.dx/l*Math.min(1,m/90);y=a.dy/l*Math.min(1,m/90)}}gpAim(x,y,idA(a?a.id:'sl'));q=a||gpG?[In.mx,In.my]:null}
 TC.dir=on?v:null;if(!on&&!h&&S.tw==1)q=null;gpR.hidden=!q;if(q)gpR.style.transform=`translate(${q[0]|0}px,${q[1]|0}px)`}
{const c=control;control=function(){if(TC.dir&&!DEMO)hov=null;return c()}}
function stick(){const s=TC.st;if(!s)return[0,0];const l=Math.hypot(s.dx,s.dy);return l<9?[0,0]:[s.dx/l,s.dy/l]}
function press_(id,e,el){const b={id,t:performance.now(),x:e.clientX,y:e.clientY,dx:0,dy:0,el};if(id=='ds'&&!S.p.eq.ds&&S.p.gs&&S.p.gs.length&&!boss){SN.ui();gsUI(1);return}TC.bt.set(e.pointerId,b);el.classList.add('dn');if(OPT.aim&&(id=='ds'&&S.p.eq.ds||id=='sr'||id[0]=='q')&&!AW.includes(kndA(id))){b.ch=1;return}const s=stick();if(s[0]||s[1]){In.x=s[0]/2;In.y=s[1]}aim();
 if(id=='sl'){P.goal=null;if(OPT.aim)b.wt=b.t+130;else{In.l=1;In.sh=1;In.la=T+.25}}else if(id=='sr'){In.r=1;P.goal=null}else{if(id=='tcr'&&!s[0]&&!s[1]){const[x,y,u,v,k]=gpFace();In.mx=x+u*90*k;In.my=y+v*90*k}gpKey(keyOf(id),1)}}
// відпустив уміння в ручному прицілі: постріл пам'ятаємо, доки герой не закінчить попередній удар
function shoot(b){const v=pull(b);if(!v&&b.far)return;if(v)TC.av=v;TC.sh={id:b.id,v,t:performance.now()+420,cd:P.cd||0};aim();if(b.id!='sr'){gpKey(keyOf(b.id),1);gpKey(keyOf(b.id),0)}}
// у «квадратику» велика кнопка чекає 0,13 с, чи не потягнуть її (b.wt), щоб перший удар не пішов у найближчого замість квадратика
function free(i,no){const b=TC.bt.get(i);if(!b)return;TC.bt.delete(i);b.el.classList.remove('dn');if(b.ch){if(!no&&inPlay())shoot(b);return}if(b.id=='sl'){In.l=0;const n=performance.now();if(b.wt&&!no&&inPlay()){if(pull(b)){if((P.cd||0)>(TC.cd||0))TC.lc=n;if(!(TC.lc>b.t))TC.sh={id:'sl',v:TC.av=pull(b),t:n+420,cd:P.cd||0}}else if(n<b.wt){In.la=T+.3;In.sh=1}}}else if(b.id=='sr')In.r=0;else gpKey(keyOf(b.id),0)}
function rel(){for(const i of[...TC.bt.keys()])free(i,1);TC.st=null;TC.sh=TC.dir=null;TC.tap=null;In.l=In.r=0;In.sh=0;if(P){In.x=In.y=0}gpR.hidden=true;stickDraw()}
const S0=$('tcs'),K0=S0.firstChild;function stickDraw(){const s=TC.st;S0.classList.toggle('on',!!s);S0.style.transform=s?`translate(${s.x-S0.offsetLeft-S0.offsetWidth/2}px,${s.y-S0.offsetTop-S0.offsetHeight/2}px)`:'';if(s){const l=Math.hypot(s.dx,s.dy)||1,m=Math.min(l,52);K0.style.transform=`translate(${s.dx/l*m}px,${s.dy/l*m}px)`}else K0.style.transform=''}
let rcK='';
function tick(){const u=inPlay()&&tcOn(),pn=mode=='pan'?(PL||'')+' '+(PR||''):'',c=mode+pn+u+(TC.u!=null&&GMP.on);if(c!=TC.cx){TC.cx=c;B.dataset.m=mode;B.dataset.p=pn;B.classList.toggle('tcp',u);if(!u)rel();if(mode!='pan'&&mode!='fate')TC.el=null;tcMark()}
 if(!u)return;{const c=P.cd||0;if(c>(TC.cd||0))TC.lc=performance.now();TC.cd=c}const s=stick();if(s[0]||s[1]){In.x=s[0]/2;In.y=s[1];TC.mv=1}else if(TC.mv){TC.mv=0;kd()}let l=0,r=0;for(const b of TC.bt.values()){if(b.id=='sl'&&!(b.wt>performance.now()&&!pull(b)))l=1;if(b.id=='sr'&&!b.ch)r=1}{const z=TC.sh;if(z){const c=P.cd||0;if(performance.now()>z.t||c>z.cd||z.id=='ds'&&!(In.fb>T))TC.sh=null;else{z.cd=c;if(z.id=='sr')r=1;if(z.id=='sl')l=1}}}In.l=l;In.r=r;In.sh=l||In.la>T?1:0;if(l||r)P.goal=null;aim();
 const[o,w]=gpObj();if(o!=TC.near||w!=TC.w||TC.ln!=LANG){TC.near=o;TC.w=w;TC.ln=LANG;const g=$('tcg');g.hidden=!o;g.textContent=w}
 const n=rlC(),k=(n|0)+'/'+((n%1)*8|0);if(k!=rcK){rcK=k;$('tcr').classList.toggle('off',n<1);[...$('tcr').lastChild.children].forEach((e,i)=>e.style.setProperty('--f',clamp(n-i,0,1)))}}
/* --- пальці на полі бою --- */
const eat=e=>{e.stopImmediatePropagation();if(e.cancelable)e.preventDefault();TC.sup=performance.now()+450};
// дотик до людини, речі чи ворога діє як клік мишею; навколо пальця шукаємо з запасом
function poke(x,y){for(const[a,b]of[[0,0],[0,-14],[0,14],[-14,0],[14,0],[-20,-20],[20,-20],[20,20],[-20,20]]){In.mx=x+a;In.my=y+b;hover();if(!hov)continue;if(hov.hp>0)P.goal={e:hov};else if(hov.d)P.goal={d:hov.d};else if(hov.o)P.goal={o:hov.o};else continue;SN.tick();return}}
// Кнопки не чекають на click браузера: його немає, коли на склі вже лежить інший палець (стік), а Safari не шле його й тоді, коли палець ледь здригнувся.
// Кнопки екрана бою спрацьовують від відпускання пальця одразу, решта кнопок за мить, якщо браузер сам не впорався. Зайвий click після цього гаситься.
const HB='#mn button,#tcx,#mm,#obq,#gfo button,#adm,#tcf',near_=(x,y)=>{let r=null,d=15;if(y<80)for(const b of $('mn').children){const q=b.getBoundingClientRect();if(!q.width)continue;const l=Math.hypot(Math.max(q.left-x,0,x-q.right),Math.max(q.top-y,0,y-q.bottom));if(l<d){d=l;r=b}}return r};
// Табір на телефоні будується й пів секунди, тож click браузера може прийти аж після переходу: гасимо його за дотиком, а не лише за часом (live, до наступного дотику)
function hit(q){if(!q.el.isConnected||q.el.disabled||!q.el.getClientRects().length)return;const k=TC.sk={live:1,t:0,x:q.x,y:q.y};q.el.click();k.t=performance.now()+450}
addEventListener('click',e=>{if(!e.isTrusted||!e.target.closest)return;const k=TC.sk;if(k&&(k.live&&e.detail||performance.now()<k.t&&Math.hypot(e.clientX-k.x,e.clientY-k.y)<40)){e.stopImmediatePropagation();e.preventDefault();return}TC.nc=e.target.closest('button');TC.nt=performance.now()},true);
addEventListener('pointerdown',e=>{const t=e.target;TC.pt=e.pointerType;if(TC.sk)TC.sk.live=0;if(!t.closest)return;if(!$('tt').hidden&&!t.closest('#tt')&&!t.closest('#pick')){TC.old=TC.el;tipOff()}else TC.old=null;
 // перший палець на склі: усе, що лишилося від загублених дотиків, прибрати
 if(e.pointerType=='touch'&&e.isPrimary){TC.pin.clear();for(const q of TC.pr.values())q.el.classList.remove('dn');TC.pr.clear();TC.pz=null;if(TC.bt.size||TC.st)rel()}
 if(e.pointerType=='touch')TC.pin.set(e.pointerId,[e.clientX,e.clientY]);
 if(e.pointerType=='touch'){const h=(mode=='play'||mode=='pan')&&!GMP.on?t.closest(HB)||(t==cv?near_(e.clientX,e.clientY):null):null,el=h||t.closest('button');if(el&&!t.closest(BTQ)){TC.pr.set(e.pointerId,{el,h,x:e.clientX,y:e.clientY,t:performance.now()});if(h){h.classList.add('dn');e.stopImmediatePropagation();return}}}
 if(mode=='sel'&&t==cv){eat(e);In.mx=e.clientX;In.my=e.clientY;setTimeout(()=>{if(mode=='sel'&&mh&&mh!=sel){sel=mh;sure=0;SN.ui();cls()}},60);return}
 if((mode=='map'||mode=='fate')&&(t.id=='mcv'||t.id=='fcv')&&TC.pin.size>1){eat(e);mDr=null;fd=null;TC.pz=pinch();return}
 if(!inPlay()||GMP.on)return;const b=t.closest(BTQ);if(b){eat(e);try{b.setPointerCapture(e.pointerId)}catch(_){}press_(b.id,e,b);return}
 if(t!=cv||e.pointerType=='mouse'&&e.isTrusted)return;eat(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
 TC.tap={i:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};if(e.clientX<innerWidth*.46&&!TC.st){TC.st={i:e.pointerId,x:clamp(e.clientX,70,innerWidth),y:Math.min(e.clientY,innerHeight-66),dx:0,dy:0};stickDraw()}},true);
addEventListener('pointermove',e=>{if(TC.pin.has(e.pointerId))TC.pin.set(e.pointerId,[e.clientX,e.clientY]);
 if(TC.pz&&TC.pin.size>1){eat(e);const p=pinch(),z=p[0]/TC.pz[0];if(z>1.12||z<.89){const c=mode=='map'?$('mcv'):$('fcv');gpEv(c,'wheel',p[1],p[2],{deltaY:z>1?-1:1});TC.pz[0]*=z>1?1.15:.87}return}
 const s=TC.st,b=TC.bt.get(e.pointerId);if(b){b.dx=e.clientX-b.x;b.dy=e.clientY-b.y;if(Math.hypot(b.dx,b.dy)>40)b.far=1;eat(e);return}
 if(s&&s.i==e.pointerId){let a=e.clientX-s.x,c=e.clientY-s.y,l=Math.hypot(a,c);if(l>78){s.x+=a/l*(l-78);s.y+=c/l*(l-78);a=e.clientX-s.x;c=e.clientY-s.y}s.dx=a;s.dy=c;stickDraw();eat(e);if(TC.tap&&TC.tap.i==s.i&&Math.hypot(e.clientX-TC.tap.x,e.clientY-TC.tap.y)>14)TC.tap=null;return}
 if(inPlay()&&e.pointerType!='mouse'&&!GMP.on)eat(e)},true);
const up=e=>{const q=TC.pr.get(e.pointerId);if(q){TC.pr.delete(e.pointerId);q.el.classList.remove('dn');const l=Math.hypot(e.clientX-q.x,e.clientY-q.y),ms=performance.now()-q.t,u=e.type=='pointerup';if(q.h){TC.pin.delete(e.pointerId);eat(e);if(u?l<36:l<20&&ms<500)hit(q);return}if(u&&l<16&&ms<700)setTimeout(()=>{if(!(TC.nc==q.el&&TC.nt>=q.t)&&performance.now()>(TC.sup5||0))hit(q)},90)}
 const two=TC.pz;TC.pin.delete(e.pointerId);if(two){if(TC.pin.size<1)TC.pz=null;eat(e);return}
 if(TC.bt.has(e.pointerId)){free(e.pointerId,e.type!='pointerup');eat(e);return}const s=TC.st,p=TC.tap;if(s&&s.i==e.pointerId){TC.st=null;stickDraw();eat(e)}
 if(p&&p.i==e.pointerId){TC.tap=null;eat(e);if(e.type=='pointerup'&&inPlay()&&performance.now()-p.t<280&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<16)poke(e.clientX,e.clientY);return}
 if(e.type=='pointerup'&&e.isTrusted!==false&&e.pointerType!='mouse')lift(e)};
addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);addEventListener('blur',rel);document.addEventListener('visibilitychange',()=>{rel();TC.pin.clear();TC.pz=null});
addEventListener('click',e=>{if(!e.isTrusted||!e.target.closest)return;if(performance.now()<TC.sup&&(e.target==cv||e.target.closest(BTQ))){e.stopImmediatePropagation();e.preventDefault()}},true);
const pinch=()=>{const[a,b]=[...TC.pin.values()];return[Math.hypot(a[0]-b[0],a[1]-b[1])||1,(a[0]+b[0])/2,(a[1]+b[1])/2]};

/* --- вікна: підказка від дотику й кнопки в ній --- */
function tipOff(){$('tt').hidden=true;TC.el=null;tcMark()}
function tcMark(){for(const e of document.querySelectorAll('.tcm'))e.classList.remove('tcm');if(TC.el&&TC.el.isConnected)TC.el.classList.add('tcm')}
const mid=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
const same_=el=>{if(el.isConnected)return el;const d=el.dataset,k=['b','e','c','s','k','d'].find(k=>d[k]!=null);return k&&document.querySelector(`.pan [data-${k}="${CSS.escape(d[k])}"]`)};
const act_=(t,f,c)=>{const b=document.createElement('button');b.textContent=t;if(c)b.className=c;b.onclick=e=>{e.stopPropagation();f()};return b};
// що можна зробити з річчю, вмінням чи товаром
function acts(el){const L=[],d=el.dataset||{},g=(o)=>()=>{const n=same_(el);tipOff();if(!n)return;const[x,y]=mid(n);gpEv(n,o||'contextmenu',x,y,{button:o?0:2})};
 for(const p of $('tt').querySelectorAll('.ac')){const m=/^Права кнопка: (.)(.*)$/.exec(p.textContent),q=/^Клік: взяти(.*)$/.exec(p.textContent);if(m&&TC.fn)L.push([m[1].toUpperCase()+m[2],TC.fn[1]]);else if(q&&TC.fn)L.push(['Взяти'+q[1],TC.fn[0],'go']);else if(m)L.push([m[1].toUpperCase()+m[2],g(),'go']);else continue;p.remove()}
 if(d.k!=null&&el.closest('#shc')){const o=S.a.shop[d.k];L.push(['Купити за '+o.p,()=>{tipOff();TC.pass=1;gpEv(same_(el)||el,'click',0,0);TC.pass=0},S.p.gold<o.p?'no':'go'])}
 const h=el.closest('#inv,#cubep,#stashp')&&pickI(el);if(h&&h.i&&!h.i.qr)L.push(['Викинути',()=>{tipOff();const f=gpFace();In.mx=f[0]+f[2]*90;In.my=f[1]+f[3]*90;D={...pickI(same_(el)||el),on:1,x:0,y:0,cx:-9,cy:-9};if(D.i)endDrag();else D=null}]);
 if(d.s&&el.closest('#trb')){const id=d.s,K=SKL[id],p=S.p;if(canL(K)===true&&p.pt>0&&(p.sk[id]||0)<20)L.push([p.sk[id]?'Підняти рівень':'Вивчити',()=>{learn(id);const n=$('trb').querySelector(`[data-s="${id}"]`);TC.el=n;tcMark();if(n)look(n)},'go']);if(p.sk[id]&&K.k!='pas')L.push(['На кнопку',()=>slotsFor(id)])}
 return L}
// вибір кнопки для вміння: великий набір місць, як вони стоять праворуч у бою
function slotsFor(id){const t=$('tt'),b=S.p.b,L=[['r',b.r,'Сильна'],...b.q.map((x,i)=>[i,x,''+(i+1)]),['l',b.l,'Удар']];let r=t.querySelector('.tcsl');if(r){r.remove();return}r=document.createElement('div');r.className='tcsl';for(const[s,x,n]of L){const e=act_('',()=>{bind(s,id);tipOff()});e.innerHTML=(x?`<img alt="" src="${sImg(x)}">`:'')+`<small>${n}</small>`;r.append(e)}t.append(r);place(t)}
const place=t=>{const r=t.getBoundingClientRect(),h=innerHeight;if(r.bottom>h-6)t.style.top=Math.max(6,h-6-r.height)+'px'};
const tpT=tip;tip=function(a,b,c){tpT(a,b,c);if(!tcOn())return;const t=$('tt'),el=b&&b.dataset?b:null;TC.el=el;const L=mode=='pan'||mode=='fate'&&TC.fn||mode=='feat'?acts(el||document.body):[];for(const p of t.querySelectorAll('.ac'))if(/^Права кнопка/.test(p.textContent))p.remove();
 t.classList.toggle('tca',!!L.length);if(L.length){const d=document.createElement('div');d.className='tcb';for(const l of L)d.append(act_(...l));t.append(d)}t.style.left=t.style.top='0px';tpPos(t,b,c);tcMark()};
// місце підказки: збоку від речі, щоб палець і сама річ її не закривали
function tpPos(t,b,c){const r=b.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight,W=innerWidth,H=innerHeight,p=b.closest&&b.closest('.pan')&&mode=='pan'?b.closest('.pan').getBoundingClientRect():null;let x=r.right+14+w<W-8?r.right+14:r.left-14-w,y=r.top+r.height/2-h/2;if(p){const L=p.left-10-w,R=p.right+10;if(L>6&&b.closest('.pr'))x=L;else if(R+w<W-6&&b.closest('.pl'))x=R}if(x<6)x=r.left+r.width/2<W/2?W-w-8:8;t.style.left=clamp(x,6,Math.max(6,W-w-6))+'px';t.style.top=clamp(y,6,Math.max(6,H-h-6))+'px'}
// показати підказку: ті самі події, що й від наведення мишею
function look(el){const[x,y]=mid(el);for(let e=el;e&&e!=B;e=e.parentNode)gpEv(e,'mouseenter',x,y);gpEv(el,'mouseover',x,y)}
const LOOK_='.it,.slot[data-e],.rs,.sock,.ware,#trb .sk,.at,#rl';
function lift(e){const t=document.elementFromPoint(e.clientX,e.clientY);TC.hld&&clearTimeout(TC.hld);if(!t||!t.closest)return;if(mode=='pan'&&!(D&&D.on)&&!(SD&&SD.on)){const n=t.closest(LOOK_);if(n&&!t.closest('.at button')){TC.fn=null;if(n!=TC.old)setTimeout(()=>{if(mode=='pan'&&n.isConnected)look(n)},0)}}}
// після дотику браузер шле ще й вигадані рухи миші, вони ховали б підказку
for(const n of['mouseover','mouseout','mouseenter','mouseleave'])addEventListener(n,e=>{if(e.isTrusted&&(mode=='pan'||mode=='play')&&TC.pt=='touch')e.stopImmediatePropagation()},true);
// клік по товару купував би, а по вмінню вчив би наосліп: спершу підказка, далі кнопка в ній
for(const id of['shc','trb'])$(id).addEventListener('click',e=>{if(!tcOn()||TC.pass)return;e.stopImmediatePropagation()},true);
// утримати плюс: одразу п'ять
$('cha').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const i=b.dataset.a;TC.hld=setTimeout(()=>{const n=$('cha').querySelector(`[data-a="${i}"]`);if(n&&!n.disabled){gpEv(n,'click',0,0,{shiftKey:true});TC.sup5=performance.now()+600}},480)});
$('cha').addEventListener('click',e=>{if(e.isTrusted&&performance.now()<(TC.sup5||0)){e.stopImmediatePropagation();TC.sup5=0}},true);
/* --- доля й мапа: дотик бере найближчий вузол, а не лише точне влучання --- */
$('fcv').addEventListener('pointerup',e=>{if(!e.isTrusted||e.pointerType=='mouse'||!tcOn())return;const d=fd;e.stopImmediatePropagation();fd=null;if(!d||d.m){return}
 let n=-1,bd=34;const FN=fTree(fcl()),pos=a=>[innerWidth/2+(a.x-fv.x)*fv.z*2,innerHeight/2+(a.y-fv.y)*fv.z*2];for(const a of FN){const[x,y]=pos(a),l=Math.hypot(x-e.clientX,y-e.clientY)-[9,17,24,30][a.k]*fv.z*2;if(l<bd){bd=l;n=a.id}}
 if(n<0){fh=-1;fp=[];TC.fn=null;tipOff();return}fh=n;fp=FN[n].k!=3?fPath(n)||[]:[];const[x,y]=pos(FN[n]);const go=(t,b)=>()=>{const[x,y]=pos(FN[n]);TC.fn=null;tipOff();if(b)gpEv($('fcv'),'contextmenu',x,y,{button:2});else{gpEv($('fcv'),'pointerdown',x,y);gpEv($('fcv'),'pointerup',x,y)}fh=-1;fp=[];tipOff()};TC.fn=[go(0),go(0,1)];fTip(x,y)},true);
addEventListener('pointerleave',e=>{if(e.isTrusted&&e.pointerType!='mouse'&&tcOn()&&e.target==$('fcv'))e.stopImmediatePropagation()},true);
$('mcv').addEventListener('pointerup',e=>{if(!e.isTrusted||e.pointerType=='mouse'||!mDr||mDr.m)return;let h=null,bd=46;for(const p of MV_.pts||[]){const l=Math.hypot(p[0]-e.clientX,p[1]-e.clientY);if(p[3]&&l<bd){bd=l;h=p}}if(!h)return;e.stopImmediatePropagation();mDr=null;gpEv($('mcv'),'pointerdown',h[0],h[1]);gpEv($('mcv'),'pointerup',h[0],h[1])},true);
const ftT=fate;fate=function(){ftT();if(mode=='fate'&&tcOn()){fv.z=.62;TC.fn=null}};$('bF').onclick=()=>{SN.ui();fate()};
/* --- вікна по одному: на телефоні два поруч не стають, крім крамниці, скрині й куба --- */
const pnT=panels;panels=function(l,r){if(tcOn()&&l&&r&&!SIDE.includes(l)){if(l!=PL)r=null;else l=null}pnT(l,r);if(!l&&!r)TC.el=null};
$('mm').addEventListener('click',()=>{if(mode=='play')openMap()});$('obq').addEventListener('click',()=>{if(mode=='play'){SN.ui();journal()}});
// річ на землі під прицілом не відкриває свою картку: вона закривала б бій
{const h=hud;hud=function(dt){const v=hov;if(mode=='play'&&tcOn()&&v&&v.hp==null)hov=null;h(dt);hov=v}}
/* --- керування: що де на екрані --- */
const HLP=[['Лівий палець','ходити: торкнись ліворуч і тягни'],['Велика кнопка','звичайний удар, утримуй'],['Кнопки довкола','вміння, які ти поставив'],['Приціл','сам: гра бере найближчого ворога'],['Чобіт','перекат крізь ворогів, три поспіль'],['Кнопка з самоцвітом','сила персня: бий ворогів, доки не засвітиться, і тисни'],['Фляги','здоров’я й мана'],['Дотик','підняти річ, заговорити, відчинити'],['Мапа вгорі','велика мапа з телепортами'],['Завдання вгорі','журнал']];
// вибір прицілу й чутливість: у паузі, поруч із «Грати далі», і в «Керуванні»
const AIMT=['натисни кнопку, і гра вдарить найближчого ворога. Потягни її, і вдарить у той бік','просто натисни, і герой вдарить найближчого ворога. Потягни кнопку, і удар полетить рівно у квадратик. Квадратик стоїть там, де ти його лишив'];
// f перемальовує вікно; чутливість міняється на місці
function aimUi(f){const b=document.createElement('button'),d=document.createElement('div'),t=document.createElement('span');b.className='aimb';b.textContent='Приціл: '+(OPT.aim?'квадратик':'авто');b.onclick=()=>{SN.ui();OPT.aim=OPT.aim?0:1;store('gc_aim2',OPT.aim);f()};
 const w=()=>{t.innerHTML='<i>Чутливість</i> <b>'+OPT.sn+'</b>'},k=(c,n)=>{const e=document.createElement('button');e.textContent=c;e.setAttribute('aria-label',n<0?'Менша чутливість':'Більша чутливість');e.onclick=()=>{SN.ui();OPT.sn=clamp(OPT.sn+n,1,9);store('gc_sens',OPT.sn);w()};return e};d.className='sns';w();d.append(k('−',-1),t,k('+',1));return[b,d]}
const msT=msg;msg=function(t,p,bs){if(!tcOn())return msT(t,p,bs);if(t=='Керування'&&p==HELP){msT(t,'',bs);$('mb').prepend(...aimUi(()=>msg(t,p,bs)));$('mp').innerHTML='<span class="tch">'+HLP.map(([a,b])=>[a,a=='Приціл'?AIMT[OPT.aim]:b]).map(([a,b])=>`<b>${a}</b><span>${b}</span>`).join('')+'</span>';return}
 if(t=='Пауза')bs=bs.filter(b=>!/^Ліва кнопка/.test(b[0])&&!(tcFs()&&/повн|весь екран/.test(b[0]))).map(b=>!canFs&&b[0]=='На весь екран'?[b[0],how]:b);msT(t,p,bs);if(t=='Пауза')$('mb').children[0].after(...aimUi(()=>{show('play');pause();$('mp').textContent=capF(AIMT[OPT.aim])}))};
/* --- перстень: на кнопці сам самоцвіт, над нею слово, що з нею зараз; перший раз підказка поруч --- */
const F_=mk('tcf','button','<b>Сила персня</b><i></i><span>Торкнись самоцвіту, коли він світиться. Силу дають удари по ворогах.</span>');F_.hidden=true;F_.onclick=()=>{store('gc_tcf',1);TC.tf=1;F_.hidden=true};B.append(F_);TC.tf=load('gc_tcf');let dsK='',dsP=0;
{const h=hud;hud=function(dt){h(dt);if(mode!='play'||!P||DEMO)return;const p=S.p,e=$('ds'),i=p.eq.ds;if(e.k&&e.tk!==e.k&&p.rg){e.tk=e.k;dsK='';if(i)e.children[0].src=dsIcon(i.ds,1,i.t);const u=document.createElement('u');u.innerHTML='<b>Перстень</b> <span></span>';e.append(u,document.createElement('s'))}
 const u=e.querySelector('u');if(!u)return;const n=i?Math.min(100,(P.de||0)/DSP[i.ds].co*100|0):-1,k=n+'';if(k!=dsK){dsK=k;u.lastChild.textContent=n<0?'порожній':n>99?'готовий':n+'%';if(n<0)e.classList.remove('rdy')}
 if(i&&P.dsx!==dsP){if(dsP!==0&&P.dsx>T&&!TC.tf){TC.tf=1;store('gc_tcf',1)}dsP=P.dsx}
 const w=!!i&&!TC.tf&&tcOn()&&!P.esc&&!FZ();if(F_.hidden==w){F_.hidden=!w;if(w)F_.children[1].textContent=DSP[i.ds].n}}}
gpText();$('hwd').innerHTML='<span>Торкнись тут і тягни, щоб іти</span>';const gtT=gpText;gpText=function(){gtT();if(!GMP.on)$('hwd').innerHTML='<span>Торкнись тут і тягни, щоб іти</span>'};
size();if(!P&&mode=='menu')menu()})();
