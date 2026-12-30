// Загроза: скільки здоров'я знімає удар і як тиснуть вороги. Вся складність бою в одному місці.
/* THR.k одне число на всю гру: 1 як задумано, .8 легше, 1.2 важче.
   n, b: у скільки разів сильніші удари ворогів і босів, за локаціями 0-15 (S.a.n). Здоров'я ворогів тут не чіпаємо.
   soft: від цієї частки здоров'я сильніший удар росте вдвічі повільніше; max, bmax: більше за один удар ніхто не зніме.
   cd: як швидко ворог замахується знову; hv, hw: сила й довжина важкого замаху з червоним колом; cl: поправка героя за актами; bc, bq, bd: темп босів, пауза між їхніми залпами й сила снаряда залпу */
const THR={k:1,
 n:[2.6,2.9,2,1.6,1.4,1.4,1.6,1.32,1.2,1.2,1.16,1.16,1.3,1.3,1.22,1.25],
 b:[4.2,3.7,2.9,2,1.75,1.7,1.5,1.4,1.2,1.35,1.2,1.05,1.55,1.45,1.35,1.2],
 soft:.32,max:.46,bmax:.55,cd:[.9,.8,.75,.7],hv:1.6,hw:.72,gap:.2,
 cl:{nec:[.86,.82,1.12,1.15,1.15,1.1],dru:[1.1,1.15,1.22,1.22,1.22,1],ama:[1,1,1.1,1.1,1.1,1.1],spe:[.92,.88,.94,.94,.94,.94],alc:[1,1,1.05,1.05,1.05,1.05],mnk:[1,1,1,1,1,1]},
 bc:[.9,1.1,1.3,1.6,1.6],bq:[2.5,2.1,1.9,1.6,1.5],bd:[.5,.55,.6,.6,.6]};
const thA=()=>Math.min(4,S.a.n/3|0),thI=(L,i)=>L[Math.min(L.length-1,i)];
// хто багато разів гине на тому самому босі, тому бос дає більше часу (менша шкода: dt_ у hard.js)
const thRl=()=>1-Math.min(.5,(S.a.dt_||0)*.07);
// у вступі, у «Хто я?» і в сценах усе як було
const thOn=()=>!DEMO&&S&&S.a&&P&&S.tw!=8&&S.tw!=6;
function thMul(src){const n=Math.min(15,S.a.n),B=src&&src.d?src.d.boss:S.tw==2;let m=(B?THR.b:THR.n)[n];
 // перші рівні вчать: сила росте разом із героєм
 if(!n&&!B)m=mix(1.15,m,clamp((S.p.lv-1)/5,0,1));return m*THR.k*((THR.cl[S.p.cls]||[])[n/3|0]||1)}
// коло важкого удару живе рівно стільки, скільки замах, навіть коли ворог уповільнений (thMob)
// викликає hurt у game.js, коли броня вже порахована: d це здоров'я, яке зніме удар
function thHit(d,src){if(!thOn())return d;const B=src&&src.d?src.d.boss:S.tw==2;let s=d*thMul(src)*(src&&src.hv_?THR.hv:1)/sf.life;if(s>THR.soft)s=THR.soft+(s-THR.soft)*.5;s=Math.min(s,B?THR.bmax:THR.max);
 // після важкого удару є мить отямитися: два великі удари не зливаються в один
 // вихор і ривок боса ранять щомиті, поки торкаються: їм теж довша перерва
 P.ig_=s>.2||B&&src&&(src.wh>0||src.dash>0)?.42:.2;return s*sf.life}
/* --- замах: зграя б'є по черзі, а не разом; ближні ступають за тим, хто задкує; кремезні й ватажки мають важкий удар із червоним колом --- */
let thL=0;const thBig=e=>e.el||e.ep||e.d.r>=.45||e.d.h>=1.6;
function thWind(e){e.ws_=1;if(e.d.ai=='r')return;const big=thBig(e)&&(S.a.n||S.p.lv>3);
 if(big&&(e.hc_=(e.hc_==null?e.sd*7|0:e.hc_)+1)%2==0){e.hv_=1;e.t=e.wm=THR.hw;tel.push(e.tl_={x:e.x,y:e.y,r:e.r+1,t:THR.hw,m:THR.hw,d:0,c:'255,80,70'})}
 const l=T+e.t;if(l<thL+THR.gap&&l>thL-THR.gap){const q=Math.min(.45,thL+THR.gap-l);e.t+=q;e.wm+=q;if(e.hv_)e.tl_.t=e.tl_.m=e.t}thL=Math.max(thL,T+e.t)}
function thMob(e,dt){const w=e.st=='wind';if(w){if(e.tl_&&e.ws_)e.tl_.t=clamp(e.t,.001,e.tl_.m);if(!e.ws_)thWind(e);else if(!e.hv_&&e.d.ai!='r'&&e.t<.2&&!(e.rt_>T)){const x=P.x-e.x,y=P.y-e.y,d=Math.hypot(x,y)||1;if(d>e.r+.6&&d<e.r+2.1)move(e,x/d*4.4*dt,y/d*4.4*dt,.25,e.d.fly)}}
 else{if(e.ws_){e.ws_=0;e.hv_=0;e.tl_=null}if(e.st=='hit'&&!e.lu)e.wh_=1;else if(e.wh_){e.wh_=0;if(e.cd>.3)e.cd*=thI(THR.cd,thA())}}}
/* --- кроком зграя швидше скорочує відстань, а стрільці через раз цілять туди, куди герой іде --- */
const goT_=go;go=function(e,x,y,v,dt){if(thOn()&&S.a.n&&!e.d.boss&&!e.sum&&(P.fl_||0)<.5){const d=Math.abs(P.x-e.x)+Math.abs(P.y-e.y);if(d>3.4&&d<14)v*=1.14}return goT_(e,x,y,v,dt)};
const blT=bullet;bullet=function(e,a,v,o){if(thOn()&&e.d&&e.d.ai=='r'&&!e.d.boss&&!(P.fl_>.4)&&(S.a.n||S.p.lv>4)&&(e.sh_=(e.sh_||0)+1)%2==0){const d=Math.hypot(P.x-e.x,P.y-e.y);if(Math.abs(Math.atan2(P.y-e.y,P.x-e.x)-a)<.06&&Math.hypot(chVx,chVy)>1.5){const t=Math.min(.9,d/v);a=Math.atan2(P.y+chVy*t*.8-e.y,P.x+chVx*t*.8-e.x)}}return blT(e,a,v,o)};
const stT=step;step=function(dt){const h=P&&P.hp;stT(dt);if(!P||!thOn()||mode!='play')return;if(P.hp<=0)return;for(const e of es)if(e.hp>0&&!e.d.boss&&e.st!='idle')thMob(e,dt)};
/* --- мало здоров'я: серце б'ється, краї темніють. Хто вбив, той світиться --- */
// бос упав: ані хвиля, ані калюжа, ані обмін останніми ударами вже не вб'ють героя, інакше гра губила портал після перемоги
const diT=die;die=function(e){const b=S&&S.a&&S.a.bd,r=diT(e);if(e&&e.d&&e.d.boss&&P&&!b&&thOn()&&S.tw==2&&S.a.bd){P.bw_=T+8;wvs.length=0;if(P.hp<=0){P.hp=1;deadT=0}}return r};
const huT=hurt;hurt=function(d,src){if(P&&P.bw_>T&&S.tw==2)return;const h=P&&P.hp,r=huT(d,src);if(thOn()&&h>0&&P.hp<=0&&src&&isFinite(src.x)){ring(src.x,src.y,(src.r||.5)+1,'#ff3020',1.4);ring(src.x,src.y,(src.r||.5)+.5,'#ffb0a0',1.2)}return r};
const THE=document.createElement('div');THE.id='low';THE.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .25s;background:radial-gradient(ellipse at center,transparent 52%,rgba(120,0,6,.55) 100%)';$('hud').before(THE);
let thB=0,thO=0;const hdT=hud;hud=function(dt){hdT(dt);const k=P&&S&&!DEMO&&mode=='play'&&P.hp>0?P.hp/sf.life:1;let o=0;if(k<.35){thB-=dt||.016;if(thB<=0){thB=.55+k;beep('hb',62,40,.13,'sine',.22);later(.17,()=>beep('hb2',54,36,.13,'sine',.16))}o=thB>.35+k?1:.6}else thB=0;if(o!=thO){thO=o;THE.style.opacity=o}};
