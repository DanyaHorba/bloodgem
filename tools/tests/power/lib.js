// спільне: герой свого рівня з речами, які справді падають, і полігон із нерухомими цілями
const {load}=require('../threat/h.js'),fs=require('fs');
exports.open=function(src){
const J=JSON.parse(fs.readFileSync(__dirname+'/../threat/bot4.json','utf8'));const bt=J.BOT.match(/const BT=\{.*?\};/)[0],sp=J.BOT.match(/const spend=[\s\S]*?stats\(\)\};\n/)[0].replace(/let g=0;while\(p\.pt>0[\s\S]*?learn\(pk\)\}/,'');
const g=load(src||__dirname+'/../../../src');if(g.errs.length)console.log(g.errs);const r=c=>g.run(c,'b');
r(`warm=()=>{};save=()=>{};for(const k of['a2Load','a3Load','a4Load','a5Load'])try{eval(k+'=cb=>cb&&cb()')}catch(e){}A2R=3;A3R=7;A4R=7;A5R=1;for(const q of[...A2F,...A3F,...A4F,...A5F])BS[q]={m:{},im:null};frame=()=>({width:20,height:40,oy:36,top:4});AK.cur='Т';OPT.num=0;
surf=()=>[.5,[60,60,60],0];scene=()=>({});talkB_=1;
let sd_=1;const seed=n=>{sd_=n};Math.random=()=>{sd_=(sd_+0x6D2B79F5)|0;let t=Math.imul(sd_^sd_>>>15,1|sd_);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
var mkSpend=()=>{${bt}BT.dru=0;BT.asa=0;BT.spe=0;let id0=0;${sp};return spend};
// герой свого рівня з речами, які справді випадають; саме вміння ще не вивчене
var setB=(k,lv,n)=>{seed(lv*977+11);S={v:2,p:newHero(k),a:null};P=null;boss=null;Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,chr:1,lv,ap:lv*4,acts:n/3|0,sk:{}});n<3?newArea(n):n<6?a2New(n):a3New(n);S.tw=2;S.a.tk=1;
 stats();for(let i=0;i<26;i++){const q=mk2(lv,Math.random()<.12?2:Math.random()<.6?1:0,k);q.un=0;stats();if(better(q))equip(q)}S.p.bag=[];enter();mode='play';es=[];al=[];tel=[];pr_=[];fire=[];boss=null;M.obj=[];lat.length=0;try{mkSpend()()}catch(e){self.SE=e.stack}stats()};
var PT=(lv)=>lv+2;
// 60% очок у вміння (до 20), решта в те саме древо
var build=(id,lv)=>{const K=SKL[id],p=S.p;p.sk={};p.au=null;let n=PT(lv);const base=p.cls+K.tr;if(lv<K.rq)return 0;for(let i=0;i<K.i;i++){p.sk[base+i]=1;n--}if(n<1)return 0;const q=Math.max(1,Math.min(20,Math.round(PT(lv)*.6)));p.sk[id]=Math.min(q,n);n-=p.sk[id];let c=[4,3,2,1,0].filter(i=>i!=K.i&&lv>=REQ[i]);for(let g=0;n>0&&g<200;g++){const j=base+c[g%c.length];if(!p.sk[j])for(let i=0;i<+j.slice(-1);i++)if(!p.sk[base+i]&&n>0){p.sk[base+i]=1;n--}if((p.sk[j]||0)<20&&n>0){p.sk[j]=(p.sk[j]||0)+1;n--}}P.bf={};stats();return 1};
// Алхімік і Монах б'ють не одним умінням, а їхньою в'язкою: порядок, у якому розумний гравець тисне вивчене
var ROT={alc:(x,y,id)=>{const p=S.p.sk,L=(P.pu||[]).filter(z=>z.k!='v'&&z.t>0),ks=new Set(L.map(z=>z.k)),rd=i=>p[i]>0&&!(P.sk[i]>0)&&P.mp>=costOf(SKL[i]);
  if(rd('alc12')&&cast('alc12',x,y))return 1;if(L.length>2&&ks.size>1&&rd('alc22')&&cast('alc22',x,y))return 1;if(rd('alc04')&&(L.length||!(p.alc20>0))&&cast('alc04',x,y))return 1;if(L.length>2&&rd('alc20')&&cast('alc20',x,y))return 1;if(rd('alc03')&&cast('alc03',x,y))return 1;
  const F=['alc00','alc01','alc02'].filter(i=>p[i]>0).sort((a,b)=>(b==id)-(a==id)||p[b]-p[a]).slice(0,2);P.rt_=(P.rt_||0)+1;const f=F[P.rt_%F.length];return f&&rd(f)?cast(f,x,y):cast('atk',x,y)},
 // Монах: луна й подих одразу, повна вервиця йде в удар, решту вмінь по черзі
 mnk:(x,y,id)=>{const p=S.p.sk,b=P.mb||0,rd=i=>p[i]>0&&!(P.sk[i]>0)&&P.mp>=costOf(SKL[i]);for(const i of['mnk22'])if(rd(i)&&cast(i,x,y))return 1;if(b>13)for(const i of['mnk04','mnk31'])if(rd(i)&&cast(i,x,y))return 1;for(const i of['mnk24','mnk21','mnk30'])if(rd(i)&&cast(i,x,y))return 1;
  const F=['mnk00','mnk01','mnk02','mnk20'].filter(i=>p[i]>0).sort((a,b)=>(b==id)-(a==id)||p[b]-p[a]).slice(0,2);P.rt_=(P.rt_||0)+1;const f=F[P.rt_%F.length];return f&&rd(f)?cast(f,x,y):cast('atk',x,y)}};
var sim=(id,n,cnt,sec,o)=>{o=o||{};const A=M.ar,K=id=='atk'?null:SKL[id];seed(5);es=[];al=[];tel=[];pr_=[];fire=[];nums=[];corp=[];boss=null;lat.length=0;strk=0;P.ru=null;P.sk={};P.bf={};S.p.au=null;P.x=A.x;P.y=A.y;P.hp=sf.life;P.spin=0;P.leap=null;P.chg=null;P.pu=[];P.ge=[];P.cb=null;P.roll=0;P.cd=0;P.hm=0;buff=0;stats();P.mp=sf.mana;
 const L=lvA(n),ml=!K?isMel(null):['melee','whirl','leap','charge'].includes(K.k)||K.mel||K.form||['aura','buff','sum'].includes(K.k)&&isMel(null)||K.k=='bolt'&&K.gfx!==0&&SHP[id]=='ham',near=K&&K.k=='nova',D0=ml?(cnt>1?.9:0):near?1.6:4.5;
 for(let i=0;i<cnt;i++){const e=mkMob(cnt>1?{k:AREA[n].m[0][0],lv:L,el:0,pk:1,x:0,y:0,id:null}:{k:AREA[n].mb,lv:L+2,el:0,pk:1,x:0,y:0,id:null});const a=i*TAU/6;if(cnt>1){e.x=P.x+D0+.3+Math.cos(a)*1.15;e.y=P.y+Math.sin(a)*1.15;if(ml||near){const b=(i-2.5)*.55;e.x=P.x+Math.cos(b)*1.35;e.y=P.y+Math.sin(b)*1.35}}else{e.x=P.x+(ml?e.r+.75:near?e.r+1.2:D0);e.y=P.y}e.st='chase';e.hp=e.mx=1e9;e.x0=e.x;e.y0=e.y;es.push(e)}
 let used=0,fl=0,casts=0;const pre=[];if(o.pre)pre.push(...o.pre);const sums=o.sums||[];const dt=1/30;
 for(let t=0;t<sec;t+=dt){for(const e of es){e.fz=9;e.x=e.x0;e.y=e.y0;e.kx=e.ky=0}P.hp=Math.min(P.hp,sf.life);P.inv=9;In.wv=null;In.l=In.r=0;P.goal=null;if(!P.leap&&!P.chg&&!(P.spin>0)){P.x=A.x;P.y=A.y}
  if(P.mp<sf.mana*.2&&!(P.hm>0)&&fl<Math.ceil(sec/12)){fl++;P.hm=2.6}
  const tx=es.reduce((a,e)=>a+e.x,0)/cnt,ty=es.reduce((a,e)=>a+e.y,0)/cnt;
  if(P.cd<=0){let did=0;if(o.nu&&!(P.sk[o.nu]>0)&&P.mp>=costOf(SKL[o.nu])){const B=SKL[o.nu];if(B.corpse&&corp.length<2)corp.push({k:AREA[n].m[0][0],x:P.x+2,y:P.y+.5,age:0});/* ближні вміння: крок до зграї на мить удару */if(['throw','steal','season','corpse','parry','wall'].includes(B.x)){P.x=es[0].x-es[0].r-.9;P.y=es[0].y}did=cast(o.nu,tx,ty);if(did)casts++}
for(const b of pre){const B=SKL[b];if(B.k=='buff'&&!(P.bf[b]>.5)||B.k=='aura'&&S.p.au!=b||B.k=='curse'&&!es[0].cu){did=cast(b,tx,ty);if(did)break}}
   if(!did)for(const b of sums){const B=SKL[b],m=al.filter(a=>a.id==b&&!(a.ttl<1)),c=Math.floor((B.n||1)+(B.nl||0)*(slv(b)-1));if(m.length<c){if(B.corpse&&!corp.length)corp.push({k:'wolf',x:P.x+1,y:P.y,age:0});did=cast(b,tx,ty);if(did)break}}
   if(!did){if(!K)cast('atk',tx,ty);else if(K.k=='x'&&ROT[K.cls]){if(ROT[K.cls](tx,ty,id))casts++}else if(K.k=='sum'){const m=al.filter(a=>a.id==id&&!(a.ttl<1)),c=Math.floor((K.n||1)+(K.nl||0)*(slv(id)-1));if(K.corpse&&!corp.length)corp.push({k:'wolf',x:P.x+1,y:P.y,age:0});if(m.length<c)cast(id,tx,ty);else cast('atk',tx,ty)}
    else if(K.k=='aura'||K.k=='buff'){if(K.k=='aura'?S.p.au!=id:!(P.bf[id]>.5))cast(id,tx,ty);else cast('atk',tx,ty)}
    else{if(K.k=='corpse'&&!corp.length)corp.push({k:'wolf',x:tx,y:ty,age:0});if(cast(id,tx,ty))casts++}}}
  step(dt);mode='play'}
 for(let q=0;q<45;q++){for(const e of es){e.fz=9;e.x=e.x0;e.y=e.y0}P.cd=9;P.inv=9;step(dt)}
 const d=es.map(e=>1e9-e.hp);return{d:d.reduce((a,b)=>a+b,0)/sec,casts,mp:P.mp/sf.mana}}`);

r(`
// силует бою з готовою розкладкою очок: main тримає удар, решта вивченого (посилення, аура, прокляття, прислужники) підтримується
var pres=()=>{const p=S.p,o=[];let au=null,fm=null;for(const id in p.sk){const K=SKL[id];if(!p.sk[id])continue;if(K.k=='buff'){if(K.form){if(!fm||p.sk[id]>p.sk[fm])fm=id}else o.push(id)}else if(K.k=='curse')o.push(id);else if(K.k=='aura'){if(!au||p.sk[id]>p.sk[au])au=id}}if(fm)o.unshift(fm);if(au)o.push(au);return o};
var fight=(main,n,sec,nu)=>{const sums=Object.keys(S.p.sk).filter(i=>S.p.sk[i]>0&&SKL[i].k=='sum'&&i!=main);const o={pre:pres().filter(i=>i!=main),sums,nu},L=lvA(n);const bh=mkMob({k:AREA[n].mb,lv:L+2,el:0,pk:1,x:0,y:0,id:null}).mx,mh=mkMob({k:AREA[n].m[0][0],lv:L,el:0,pk:1,x:0,y:0,id:null}).mx;const a=sim(main,n,1,sec,o),b=sim(main,n,6,sec,o);return{s:a.d/bh*100,p:b.d/6/mh,mp:a.mp}};
`);
return{g,r}};
