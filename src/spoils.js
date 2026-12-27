// Здобич із босів: лежить, доки герой її підбере, а забуте на землі саме йде в сумку чи скриню
let LTO=null,LTB=0,LTQ=null,LTC=0,LTT=0,LTP=0;
const LTD=15,ltOn=()=>dr.filter(d=>d.bs&&d.x==d.x),
 // непідібране записане в героєві: перезавантаження сторінки його не з'їсть
 ltSync=()=>{if(S&&S.p&&LTO===S.p){const l=ltOn();if(l.length||S.p.lt)S.p.lt=l.map(d=>({k:d.k,i:d.i,g:d.g}))}};
const dieL=die;die=function(e){const b=e&&!e.dead&&!DEMO&&e.d&&(e.d.boss||e.k=='bear');if(b)LTB=1;try{return dieL.apply(this,arguments)}finally{if(b){LTB=0;save();if(e.d.boss)ltArm()}}};
const dropL=drop;drop=function(o){if(LTB&&(o.k=='item'||o.k=='gem'))o.bs=1;return dropL.apply(this,arguments)};
const saveL=save;save=function(){ltSync();return saveL.apply(this,arguments)};
function ltTake(L){const a=[];let st=0,sold=0;for(const d of L){if(!(d.k=='item'||d.k=='gem'))continue;const i=d.k=='item'?d.i:gemItem(d.g);if(!i)continue;a.push(d.k=='gem'?[tr(GEM[d.g.k].n),GEM[d.g.k].c]:[tr(nm(i)),rcl(i)]);if(put(i));else if(put(i,'stash'))st++;else{S.p.gold+=gp(i)||0;sold++}if(d.x!=null)d.x=NaN}
 if(!a.length)return;stats();gain('#ffd95e',`<i class="ry"></i><h3>Здобич із боса</h3>`+a.slice(0,5).map((i,n)=>knL(n,'',`<b style="color:${i[1]}">${i[0]}</b>`)).join('')+knL(Math.min(5,a.length),'',sold?'Сумка й скриня повні, решту продано за золото':st?'Сумка повна, решта лежить у скрині':'Усе вже в сумці'),3.6)}
// усе із землі до героя: золото в гаманець, речі в сумку
function ltAll(){const L=[...dr];for(const d of L){if(d.k=='gold')S.p.gold+=d.v;if(d.k!='heal'&&d.k!='dsg')flyIn(d)}dr=dr.filter(d=>d.k=='dsg');ltTake(L);save()}
// Після смерті боса йде відлік LTD секунд, потім починається сцена чи перехід. Відкрита сумка й пауза його спиняють (mode не play).
// Заговорити з духом або піти порталом можна й раніше.
const ltDo=()=>S.tw==2&&S.a.bd&&!S.a.pu&&!S.a.esc&&!S.vs&&!self.BOT&&!DEMO&&(bWait()||gWant()||A2()),ltArm=()=>{LTT=ltDo()?LTD:0;LTC=0;LTP=performance.now()};
function ltWait(f){LTQ=f;if(!(LTT>0))ltArm();if(!(LTT>0)){LTQ=null;f()}}
{const e=document.createElement('div');e.id='ltm';e.hidden=true;e.innerHTML='<b></b><span></span><i></i>';$('top').append(e);
let sh=0;const vis=v=>{if(v!=sh){sh=v;e.hidden=!v;document.body.classList.toggle('ltm',!!v)}};
setInterval(()=>{const w=performance.now(),dt=Math.min(.5,Math.max(0,(w-LTP)/1000));LTP=w;if(!(LTT>0)||!S||!P){vis(0);return}
 if(!ltDo()||PK||XB){LTT=0;LTQ=null;vis(0);return}
 vis(mode=='play'||mode=='pan'?1:0);pkW=0;a2Rz=0;if(mode!='play'||P.hp<=0)return;
 LTT-=dt;const c=LTC;LTC+=dt;if(c<1.8&&LTC>=1.8)for(const d of dr)if(d.k=='gold'){S.p.gold+=d.v;flyIn(d);d.x=NaN}
 const n=Math.max(0,Math.ceil(LTT));setT2(e.children[0],n);setT2(e.children[1],tr(ltOn().length?'Забирай здобич':'Залишилося'));e.classList.toggle('lo',n<6);e.children[2].style.transform=`scaleX(${Math.max(0,LTT/LTD).toFixed(3)})`;
 if(LTT<=0){LTT=0;vis(0);const f=LTQ;LTQ=null;if(f)f();if(!PK&&!XB&&mode=='play'&&ltDo()&&!A2())pkGo();else if(!f&&A2()&&ltDo())a2Spir()}},100);
function setT2(o,t){t+='';if(o.textContent!=t)o.textContent=t}}
const enterL=enter;enter=function(){const p=S.p,L=LTO===p?ltOn():p.lt||[];LTO=null;LTQ=null;LTT=0;const r=enterL.apply(this,arguments);LTO=S.p;ltArm();if(L.length&&p===S.p){if(S.tw==2&&S.a.bd&&!DEMO)for(const d of L)drop({k:d.k,i:d.i,g:d.g,bs:1},P.x,P.y);else ltTake(L);save()}return r};
