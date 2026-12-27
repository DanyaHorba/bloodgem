// Здобич із босів: лежить, доки герой її підбере, а забуте на землі саме йде в сумку чи скриню
let LTO=null,LTB=0,LTQ=null,LTC=0;
const LTM=25,ltOn=()=>dr.filter(d=>d.bs&&d.x==d.x),ltBusy=()=>LTC<LTM/.15&&ltOn().length>0,
 // непідібране записане в героєві: перезавантаження сторінки його не з'їсть
 ltSync=()=>{if(S&&S.p&&LTO===S.p){const l=ltOn();if(l.length||S.p.lt)S.p.lt=l.map(d=>({k:d.k,i:d.i,g:d.g}))}};
const dieL=die;die=function(e){const b=e&&!e.dead&&!DEMO&&e.d&&(e.d.boss||e.k=='bear');if(b){LTB=1;LTC=0}try{return dieL.apply(this,arguments)}finally{if(b){LTB=0;save()}}};
const dropL=drop;drop=function(o){if(LTB&&(o.k=='item'||o.k=='gem'))o.bs=1;return dropL.apply(this,arguments)};
const saveL=save;save=function(){ltSync();return saveL.apply(this,arguments)};
function ltTake(L){const a=[];let st=0,sold=0;for(const d of L){if(!(d.k=='item'||d.k=='gem'))continue;const i=d.k=='item'?d.i:gemItem(d.g);if(!i)continue;a.push(d.k=='gem'?[tr(GEM[d.g.k].n),GEM[d.g.k].c]:[tr(nm(i)),rcl(i)]);if(put(i));else if(put(i,'stash'))st++;else{S.p.gold+=gp(i)||0;sold++}if(d.x!=null)d.x=NaN}
 if(!a.length)return;stats();gain('#ffd95e',`<i class="ry"></i><h3>Здобич із боса</h3>`+a.slice(0,5).map((i,n)=>knL(n,'',`<b style="color:${i[1]}">${i[0]}</b>`)).join('')+knL(Math.min(5,a.length),'',sold?'Сумка й скриня повні, решту продано за золото':st?'Сумка повна, решта лежить у скрині':'Усе вже в сумці'),3.6)}
// усе із землі до героя: золото в гаманець, речі в сумку
function ltAll(){const L=[...dr];for(const d of L){if(d.k=='gold')S.p.gold+=d.v;if(d.k!='heal'&&d.k!='dsg')flyIn(d)}dr=dr.filter(d=>d.k=='dsg');ltTake(L);save()}
function ltWait(f){LTQ=f;LTC=0}
setInterval(()=>{if(!S||!P||DEMO||mode!='play'||P.hp<=0||win>0||slow>0)return;LTC++;const b=ltBusy();if(b){pkW=0;a2Rz=0}if(!LTQ)return;if(LTC==9&&b)note('Забирай здобич. Дух зачекає.','#ffd95e');if(LTC==12)for(const d of dr)if(d.k=='gold'){S.p.gold+=d.v;flyIn(d);d.x=NaN}if(LTC>12&&!b){const f=LTQ;LTQ=null;f()}},150);
const enterL=enter;enter=function(){const p=S.p,L=LTO===p?ltOn():p.lt||[];LTO=null;LTQ=null;const r=enterL.apply(this,arguments);LTO=S.p;LTC=0;if(L.length&&p===S.p){if(S.tw==2&&S.a.bd&&!DEMO)for(const d of L)drop({k:d.k,i:d.i,g:d.g,bs:1},P.x,P.y);else ltTake(L);save()}return r};
