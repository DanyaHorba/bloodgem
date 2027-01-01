// Версія гри: рядок у меню й паузі, вікно зі змінами, недавніми й глобальними (news.js), перевірка, чи на сайті вже новіша.
// Рядок цілком лежить у #ver (index.html). Нове меню: перенести туди цей блок і поправити лише правило #ver у version.css.
// Номер і час ставить збірка (tools/build.py) у верхній блок NEWS і в version.json поруч із play.html.
const VER=NEWS[0],VRS={n:VER.n,at:0,ok:null,w:null,on:null},vrE=(a,b)=>LANG=='uk'?a:b;
const vrDay=d=>{const n=new Date,k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);return k==0?vrE('сьогодні','today'):k==1?vrE('вчора','yesterday'):d.toLocaleDateString(vrE('uk-UA','en-GB'),{day:'numeric',month:'long'})+(d.getFullYear()==n.getFullYear()?'':' '+d.getFullYear())};
const vrHr=d=>d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
const vrNew=()=>VRS.n>VER.n,vrTxt=()=>{const d=new Date(VER.t);return vrE('Версія ','Version ')+VER.n+vrE('. Оновлено ','. Updated ')+vrDay(d)+vrE(' о ',' at ')+vrHr(d)};
const vrUpT=()=>vrE(`Вийшла версія ${VRS.n}. Оновити`,`Version ${VRS.n} is out. Update`);
/* --- чи є новіша: крихітний version.json повз кеш. Без інтернету гра мовчить і працює далі --- */
function vrAsk(gap){const t=Date.now();if(VRS.w)return VRS.w;if(self.BOT||!/^http/.test(location.protocol)||t-VRS.at<gap)return Promise.resolve();VRS.at=t;
 const c=new AbortController(),k=setTimeout(()=>c.abort(),8000);
 return VRS.w=fetch('version.json?'+t,{cache:'no-store',credentials:'omit',signal:c.signal}).then(r=>r.ok?r.json():null).then(j=>{VRS.ok=!!(j&&j.n>0);if(VRS.ok)VRS.n=j.n}).catch(()=>{VRS.ok=false}).then(()=>{clearTimeout(k);VRS.w=null;vrShow()})}
// показувати лише там, де це не заважає: у меню, паузі й самому вікні
function vrShow(){const u=vrNew();$('vrb').textContent=vrTxt();$('vru').textContent=vrUpT();$('vru').hidden=!u;const p=$('vrp');if(p){p.textContent=u?vrUpT():vrTxt();p.classList.toggle('nw',u)}if(VRS.on&&$('vrs'))vrHead()}
/* --- вікно --- */
function vrOpen(back){msg('Версії гри','',[['Назад',()=>{VRS.on=null;back()}]]);VRS.on=back;$('mp').innerHTML='<div id="vrw"><div id="vrh"><div id="vrt" role="tablist"><button role="tab"></button><button role="tab"></button></div><div id="vrs" role="status"></div></div><div id="vrl" tabindex="0"></div></div>';[...$('vrt').children].forEach((b,i)=>b.onclick=()=>{SN.ui();vrTab(i)});vrTab(0);vrAsk(4000);vrHead();if(!GMP.on&&!$('tcw'))$('vrl').focus({preventScroll:true})}
function vrHead(){const s=$('vrs'),u=vrNew(),v=VER.n,n=VRS.n,P_=P&&S;s.className=u?'nw':'';s.textContent=u?vrE(`На сайті вже версія ${n}, а в тебе ${v}.${P_?' Герой збережеться.':''}`,`Version ${n} is out, you have ${v}.${P_?' Your hero will be saved.':''}`):vrE(`У тебе версія ${v}`,`You have version ${v}`)+(VRS.w?vrE('. Дивлюся, чи є новіша…','. Checking for a newer one…'):VRS.ok?vrE(', новішої немає.',', there is no newer one.'):vrE('. Без інтернету не видно, чи є новіша.','. Without internet the game cannot see if there is a newer one.'));
 let b=$('vrg');if(u&&!b){b=document.createElement('button');b.id='vrg';b.textContent='Оновити гру';b.onclick=()=>{SN.ui();vrUp()};$('mb').prepend(b)}}
// списки малюються лише тут, коли вікно відкрито. 0 недавні: останні двадцять версій з часом; 1 глобальні: найбільше за весь час
function vrTab(i){VRS.i=i;[...$('vrt').children].forEach((b,n)=>{b.textContent=n?vrE('Глобальні','Major'):vrE('Недавні','Recent');b.className=n==i?'on':'';b.setAttribute('aria-selected',n==i)});
 let day='',h='';for(const b of i?NEWS.filter(b=>b.g):NEWS.slice(0,20)){const d=new Date(b.t),k=vrDay(d);if(k!=day)h+=`${day?'</section>':''}<section><h3>${day=k}</h3>`;h+=`<article${b==VER?' class="on"':''}><time>${vrHr(d)}</time><div>${(i?b.g:b.l.length?b.l:[['Дрібні виправлення всередині гри.','Small fixes inside the game.']]).map(l=>`<p>${esc(vrE(...l))}</p>`).join('')}</div><b>${b.n}</b></article>`}
 const l=$('vrl');l.innerHTML=h+'</section>';l.className=i?'gl':'';l.scrollTop=0}
/* --- оновлення: спершу зберегти героя, тоді взяти свіжу сторінку повз кеш і відкрити її --- */
const vrTop=()=>TCP||self,vrUrl=v=>{const u=new URL(vrTop().location.href);u.searchParams.delete('v');if(v)u.searchParams.set('v',v);return u.href};
async function vrUp(){const back=VRS.on||menu,bad=t=>msg('Оновити гру',t,[['Спробувати ще раз',()=>{VRS.on=back;vrUp()}],['Назад',back]]);
 if(S&&P){save();if(!saved)return msg('Оновити гру','Браузер не дає зберегти героя, тому гра не оновлюється, щоб нічого не загубити.',[['Назад',back]])}
 VRS.on=null;msg('Оновлюю гру','Зачекай трохи, гра відкриється знову.',[]);const c=new AbortController(),k=setTimeout(()=>c.abort(),6e4);
 try{const r=await fetch(vrUrl().split('#')[0],{cache:'reload',signal:c.signal});if(!r.ok)throw 0;await r.text()}catch(e){bad('Нова версія не завантажилася. Перевір інтернет. Герой і ця версія нікуди не поділися.');return}finally{clearTimeout(k)}
 try{sessionStorage.setItem('vs_up',VRS.n)}catch(e){}vrTop().location.reload()}
// якщо після оновлення браузер однаково показав стару сторінку, один раз відкрити її за адресою, якої в кеші точно немає
{let w=0;try{w=+sessionStorage.getItem('vs_up');sessionStorage.removeItem('vs_up')}catch(e){}const v=/[?&]v=\d/.test(vrTop().location.search);
 if(w>VER.n&&!v)vrTop().location.replace(vrUrl(w));else if(v&&vrTop().history.replaceState)try{vrTop().history.replaceState(vrTop().history.state,'',vrUrl())}catch(e){}}
/* --- місця в грі --- */
$('vrb').onclick=()=>{SN.ui();vrOpen(menu)};$('vru').onclick=()=>{SN.ui();VRS.on=null;vrUp()};
const mnVr=menu;menu=function(){const r=mnVr.apply(this,arguments);VRS.on=null;if(mode=='menu'){vrShow();vrAsk(6e4)}return r};
const psVr=pause;pause=function(){psVr.apply(this,arguments);if(mode!='msg'||msgK!='p')return;const b=document.createElement('button');b.id='vrp';b.onclick=()=>{SN.ui();vrOpen(()=>{show('play');pause()})};$('mp').append(b);vrShow();vrAsk(6e4)};
const luVr=langUI;langUI=function(){luVr();if(vnOn())vnShow(vnL);if(VRS.on&&$('vrw')){vrTab(VRS.i);vrHead()}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)vrAsk(3e4)});addEventListener('online',()=>vrAsk(0));
setInterval(()=>{if(!document.hidden&&(mode=='menu'||mode=='msg'))vrAsk(18e4)},3e4);
const vrLs=()=>$('vrl')||$('vnl'),vrRoll=d=>{const l=vrLs(),y=l.scrollTop;l.scrollTop+=d;return l.scrollTop!=y};
addEventListener('keydown',e=>{const nw=vnOn();if(mode!='msg'||!nw&&!(VRS.on&&$('vrw')))return;const d={ArrowDown:70,ArrowUp:-70,PageDown:400,PageUp:-400,Home:-1e6,End:1e6}[e.code];if(d)vrRoll(d);else if(!nw&&(e.code=='ArrowLeft'||e.code=='ArrowRight')){SN.ui();vrTab(VRS.i^1)}else if(e.code=='Escape')$('mb').lastElementChild.click();else return;e.preventDefault();e.stopPropagation()},true);
// геймпад: вгору й вниз гортають список, а на його краю рамка йде далі; бічні кнопки міняють список
const vrGp=()=>VRS.on&&mode=='msg'&&$('vrw'),nvVr=gpNav;gpNav=function(x,y){if((vrGp()||vnOn())&&y&&(!GMP.f||!GMP.f.el||!GMP.f.el.closest('#vrt')||y>0)&&vrRoll(y*90))return;return nvVr(x,y)};
const tbVr=gpTab;gpTab=function(d){if(vrGp()){SN.ui();vrTab(VRS.i^1);return}return tbVr(d)};
/* --- «Що нового»: раз після оновлення, коли герой уже в грі й довкола спокійно. Рядки ті самі, що у вікні версій (news.js) --- */
const vnOn=()=>mode=='msg'&&$('vnl'),VNK='gc_seen';let vnT=0;// gc_seen: остання версія, про яку цей браузер уже розповів
if(!self.BOT)try{if(load(VNK)==null&&!Object.keys(localStorage).some(k=>/^(bloodgem|gemcrown)/.test(k)))store(VNK,VER.n)}catch(e){}// уперше в грі: для нового гравця тут усе нове
const vnNew=()=>{const s=load(VNK),L=NEWS.filter(b=>b.l.length);return(s==null?L.slice(0,1):L.filter(b=>b.n>s)).flatMap(b=>b.l)};
const vnCalm=()=>mode=='play'&&[0,1,7].includes(S.tw)&&!S.a.fin&&!(KD||PK||WG||JG||VG||ARX||TK||FZC||boss)&&P.hp>0&&!P.hid&&!P.esc&&!(P.xa&&P.xa.t>0)&&P.fall==null&&!(win>0)&&!banner&&!es.some(e=>e.hp>0&&!e.sleep&&e.st!='idle'&&Math.hypot(e.x-P.x,e.y-P.y)<14);
let vnL=[];// що показано зараз: зміна мови малює те саме вікно наново
function vnShow(L=vnNew()){const n=6,t=performance.now(),go=f=>()=>{if(performance.now()-t>450)f()},play=()=>show('play');vnL=L;store(VNK,VER.n);if(!L.length)return;
 msg(vrE('Що нового','What’s new'),'',[[vrE('Усі версії','All versions'),go(()=>vrOpen(play))],[vrE('Грати далі','Keep playing'),go(play)]]);
 $('mp').innerHTML=`<div id="vnw"><div id="vnh">${esc(vrTxt())}</div><div id="vnl"><ul>${L.slice(0,n).map(l=>`<li>${esc(vrE(...l))}</li>`).join('')}</ul>${L.length>n?`<p>${vrE(`І ще змін: ${L.length-n}. Усі вони у вікні «Усі версії».`,`And ${L.length-n} more in “All versions”.`)}</p>`:''}</div></div>`;
 if(!GMP.on&&!$('tcw'))setTimeout(()=>vnOn()&&$('mb').lastElementChild.focus({preventScroll:true}),450)}
if(!self.BOT)setInterval(()=>{if(!S||!P||DEMO||AK.cur==TST||load(VNK)==VER.n||!vnCalm()){vnT=0;return}if(++vnT>3){vnT=0;vnShow()}},500);
if(mode=='menu')menu();else vrShow();
