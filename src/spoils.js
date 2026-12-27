// Здобич із босів: лежить 15 секунд, підбирає її лише сам герой, решта пропадає
let LTO=null,LTB=0,LTQ=null,LTC=0,LTT=0,LTP=0;
const LTD=15,ltOn=()=>dr.filter(d=>d.bs&&d.x==d.x),
 // непідібране записане в героєві: перезавантаження сторінки його не з'їсть
 ltSync=()=>{if(S&&S.p&&LTO===S.p){const l=ltOn();if(l.length||S.p.lt)S.p.lt=l.map(d=>({k:d.k,i:d.i,g:d.g}))}};
const dieL=die;die=function(e){const b=e&&!e.dead&&!DEMO&&e.d&&(e.d.boss||e.k=='bear');if(b)LTB=1;try{return dieL.apply(this,arguments)}finally{if(b){LTB=0;save();if(e.d.boss)ltArm()}}};
// здобич боса падає поруч із героєм, а не в провалля чи за край екрана
const dropL=drop;drop=function(o,x,y){if(LTB){if(o.k=='item'||o.k=='gem')o.bs=1;const l=Math.hypot(x-P.x,y-P.y);if(l>5||sol(x,y)){let k=Math.min(l,4)/(l||1);for(;k>.05&&sol(P.x+(x-P.x)*k,P.y+(y-P.y)*k);k*=.7);x=P.x+(x-P.x)*k;y=P.y+(y-P.y)*k}}return dropL.call(this,o,x,y)};
const saveL=save;save=function(){ltSync();return saveL.apply(this,arguments)};
// чого не підібрав, те лишилося позаду: само в сумку нічого не йде
function ltAll(){dr=dr.filter(d=>d.k=='dsg'||!['item','gem','gold','heal'].includes(d.k))}
function ltGone(){for(const d of dr)if(d.bs||d.k=='gold'){puff(d.x,d.y,d.k=='gold'?'#c9a030':'#8a8480',calm||GF.l>1?3:9,1.6,26);d.x=NaN}dr=dr.filter(d=>d.x==d.x);save()}
// Після смерті боса йде відлік LTD секунд, потім починається сцена чи перехід. Відкрита сумка й пауза його спиняють (mode не play).
// Заговорити з духом або піти порталом можна й раніше.
const ltDo=()=>S.tw==2&&S.a.bd&&!S.a.pu&&!S.a.esc&&!S.vs&&!self.BOT&&!DEMO&&(bWait()||gWant()||A2()),ltArm=()=>{LTT=ltDo()?LTD:0;LTC=0;LTP=performance.now()};
function ltWait(f){LTQ=f;if(!(LTT>0))ltArm();if(!(LTT>0)){LTQ=null;f()}}
{const e=document.createElement('div');e.id='ltm';e.hidden=true;e.innerHTML='<b></b><span></span><i></i>';$('top').append(e);
let sh=0;const vis=v=>{if(v!=sh){sh=v;e.hidden=!v;document.body.classList.toggle('ltm',!!v)}};
setInterval(()=>{const w=performance.now(),dt=Math.min(.5,Math.max(0,(w-LTP)/1000));LTP=w;if(!(LTT>0)||!S||!P){vis(0);return}
 if(!ltDo()||PK||XB){LTT=0;LTQ=null;vis(0);return}
 vis(mode=='play'||mode=='pan'?1:0);pkW=0;a2Rz=0;if(mode!='play'||P.hp<=0)return;
 LTT-=dt;LTC+=dt;
 const n=Math.max(0,Math.ceil(LTT));setT2(e.children[0],n);setT2(e.children[1],tr(ltOn().length?'Забирай, бо пропаде':'Залишилося'));e.classList.toggle('lo',n<6);e.children[2].style.transform=`scaleX(${Math.max(0,LTT/LTD).toFixed(3)})`;
 if(LTT<=0){LTT=0;vis(0);ltGone();const f=LTQ;LTQ=null;if(f)f();if(!PK&&!XB&&mode=='play'&&ltDo()&&!A2())pkGo();else if(!f&&A2()&&ltDo())a2Spir()}},100);
function setT2(o,t){t+='';if(o.textContent!=t)o.textContent=t}}
// після перезавантаження сторінки на арені здобич лежить далі, з інших переходів її не переносить
const enterL=enter;enter=function(){const p=S.p,L=LTO===p?[]:p.lt||[];LTO=null;LTQ=null;LTT=0;const r=enterL.apply(this,arguments);LTO=S.p;ltArm();if(p===S.p){if(LTT>0)for(const d of L)drop({k:d.k,i:d.i,g:d.g,bs:1},P.x,P.y);save()}return r};
