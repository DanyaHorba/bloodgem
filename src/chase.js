// Повз ворогів не пробігти: погоня, стіна з тіл, короткий стан і замкнені цілі, поки поруч є вороги.
/* --- погоня: P.fl_ росте від 0 до 1, коли герой тікає й не б'ється, і спадає від кожного влучання --- */
const CH={im:5,im0:7,st:.55,st0:.4,sq:1.5,sqc:6};let chX=0,chY=0,chVx=0,chVy=0,chL=0,chN=0,chSq=0,chLk=0;
// хто справді може дістати героя: живий, не спить, і до нього є дорога
const chFlow=e=>flow[(e.y|0)*N+(e.x|0)],chOk=e=>e.hp>0&&!e.sleep&&!e.d.boss&&!['bud','orb4','hrt'].includes(e.k),chArea=()=>S&&P&&S.a&&[0,4,5,7].includes(S.tw)&&!chCamp();
// у таборі й біля багаття спокійно: ні погоні, ні стану, ні замків
let chCt=-1,chCv=false,chCm=null;function chCamp(){if(chCt==T&&chCm==M)return chCv;chCt=T;chCm=M;return chCv=chCamp_()}
function chCamp_(){if(M.cx>0&&Math.hypot(P.x-M.cx,P.y-M.cy)<11)return true;for(const o of M.obj)if(o.k=='cool'&&Math.hypot(P.x-o.x,P.y-o.y)<4)return true;return false}
const htC=hit;hit=function(e,m,o){const h=e&&e.hp,r=htC(e,m,o);if(P&&!DEMO&&e&&e.hp<h){P.ht_=T;P.fl_=Math.max(0,(P.fl_||0)-(e.hp<=0?1:.4))}return r};
function chFlee(dt){let n=0,b=null,bd=99;for(const e of es)if(e.st!='idle'&&chOk(e)){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<15){n++;if(d<bd){bd=d;b=e}}}
 const v=Math.hypot(chVx,chVy),F=P.fl_||0;if(!n){P.fl_=Math.max(0,F-dt*.5);return}
 const to=v>1&&((b.x-P.x)*chVx+(b.y-P.y)*chVy)/(bd*v||1)>.45,q=T-(P.ht_||-9);
 // іти на ворога чи відступити на кілька кроків можна спокійно; довго бігти без жодного удару ні
 P.fl_=clamp(F+(v>1.6&&q>(to?2.6:1.3)?dt/(S.a.n||S.p.lv>2?1:1.6):-dt/1.4),0,A3C||A4C?.45:1);// з ношею бігти можна: так задумано

 if(P.fl_>=1&&!(S.p.chn>1)&&T>chN){chN=T+20;S.p.chn=(S.p.chn||0)+1;note('Від ворогів не втечеш. Бийся!','#ff9a7a')}}
// переслідувач наздоганяє, а той, хто попереду, стає поперек дороги
const goC=go;go=function(e,x,y,v,dt){const F=!DEMO&&P&&P.fl_>.05&&chArea()&&!e.d.boss&&e.d.v?P.fl_:0;if(!F)return goC(e,x,y,v,dt);
 const ps=Math.hypot(chVx,chVy),w=Math.min(Math.max(e.v,ps*1.2),e.v*2.2+2.4);v*=mix(1,w/(e.v||1),F);
 if(e.d.ai!='r'&&ps>1.2){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,L=Math.min(1,d/6.5)*F,ah=-(dx*chVx+dy*chVy)/(d*ps)>.35,s=ah?(((e.sd*97|0)%5)-2)*.7*Math.min(1,d/3):0,X=P.x+chVx*L-chVy/ps*s,Y=P.y+chVy*L+chVx/ps*s;
  if(d>1.3&&!sol(X,Y)&&los(e.x,e.y,X,Y)){const a=X-e.x,b=Y-e.y,l=Math.hypot(a,b);if(l>.2){x=a/l;y=b/l}}}
 return goC(e,x,y,v,dt)};
// стрільці б'ють на випередження по тому, хто біжить
const blC=bullet;bullet=function(e,a,v,o){if(!DEMO&&P&&P.fl_>.4&&chArea()&&e.d&&e.d.ai=='r'&&!e.d.boss){const d=Math.hypot(P.x-e.x,P.y-e.y);if(Math.abs(Math.atan2(P.y-e.y,P.x-e.x)-a)<.06){v*=1+.4*P.fl_;const t=Math.min(1,d/v);a=Math.atan2(P.y+chVy*t*.85-e.y,P.x+chVx*t*.85-e.x)}}return blC(e,a,v,o)};
/* --- ривок навздогін: червоне коло попереджає, перекат рятує, влучання станить --- */
function chLunge(e,dt){const L=e.lu;if(e.sn>0||e.fz>0||e.hp<=0){e.lu=null;if(e.st=='hit')e.st='chase';return}
 e.st='hit';e.t=.2;L.t-=dt;if(L.w>0){L.w-=dt;e.mv=0;if(L.w<=0){const X=P.x+chVx*.22,Y=P.y+chVy*.22,l=Math.hypot(X-e.x,Y-e.y)||1;L.x=(X-e.x)/l;L.y=(Y-e.y)/l;L.t=Math.min(.42,l/12.5+.08);e.dir=dirOf(L.x,L.y);SN.atk()}return}
 const d=Math.hypot(P.x-e.x,P.y-e.y);if(d>e.r+.42)move(e,L.x*12.5*dt,L.y*12.5*dt,.25,e.d.fly);e.mv=1;e.fr+=dt*18;
 if(d<e.r+.75){const h=P.hp;hurt(e.dm*.5,e);if(P.hp<h)stunP(e);L.t=0}if(L.t<=0){e.lu=null;e.st='chase';e.cd=.5;e.lc=T+rnd(2.4,3.8)}}
function chTry(e){if(e.lu||P.fl_<.5||T<chL||e.st!='chase'||T<(e.lc||0)||e.d.ai=='r'||!e.d.v||e.jp||e.bu>0||e.fl_>0||e.lz_>0||e.sn>0||e.fz>0||e.ri>0)return;const d=Math.hypot(P.x-e.x,P.y-e.y);if(d<1.4||d>5||!los(e.x,e.y,P.x,P.y))return;
 chL=T+(S.a.n?.5:.9);e.lu={w:.34,t:1};e.st='hit';e.t=.3;ring(e.x,e.y,e.r+.7,'#ff5a40',.34)}
/* --- стан. Один на всіх ворогів: після нього герой кілька секунд стійкий, скільки б їх не було --- */
const stunned=()=>P&&P.sn_>T;
function stunP(e){if(!P||DEMO||!chArea()||S.tw==5||P.hp<=0||P.im_>T||P.st4>T||P.roll>0||P.leap||P.hp<sf.life*.25)return false;const n0=!S.a.n&&S.p.lv<6;
 P.sn_=T+(n0?CH.st0:CH.st);P.im_=P.sn_+(n0?CH.im0:CH.im);P.goal=null;P.spin=0;P.chg=null;P.vx=P.vy=0;P.fl_=Math.min(P.fl_||0,.5);xAn('hurt',.5);SN.boom();shake=Math.max(shake,.25);fx.push({k:'stc',x:P.x,y:P.y,t:P.sn_-T,m:P.sn_-T});
 if(!(S.p.stn_>2)){S.p.stn_=(S.p.stn_||0)+1;note('Приголомшено! Після цього кілька секунд тебе не станять.','#ffe09a')}return true}
// зірочки над головою, а потім тонке коло стійкості під ногами
FXD.stc=()=>{if(!stunned())return;const[a,b]=iso(P.x,P.y);for(let i=0;i<4;i++){const w=T*7+i*PI/2,x=a+Math.cos(w)*13|0,y=b-52+Math.sin(w)*5|0;g.fillStyle='#1a1004';g.fillRect(x-3,y-1,7,3);g.fillRect(x-1,y-3,3,7);g.fillStyle=i&1?'#ffe070':'#fff6d0';g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5)}};
const huC=hurt;hurt=function(d,src){if(DEMO||!P)return huC(d,src);if(stunned())d*=.4;const h=P.hp,r=huC(d,src);
 // важкі вороги й ватажки можуть приголомшити і звичайним ударом
 if(P.hp<h&&src&&src.d&&!src.lu&&!src.d.boss&&src.st=='hit'&&(src.el||src.d.r>=.45||src.d.h>=1.6)&&Math.hypot(src.x-P.x,src.y-P.y)<src.r+1.3&&(S.a.n||S.p.lv>2)&&Math.random()<.2)stunP(src);return r};
const ctC=control;control=function(){if(stunned()){In.f=false;In.d=-1;In.fb=0;In.qb=null;In.la=0;P.goal=null;return null}return ctC()};
const dgC=dodge;dodge=function(){if(P&&!DEMO&&stunned())return;const r0=P&&P.roll;dgC();
 // у втечі перекат не можна повторювати без упину
 if(P&&!DEMO&&P.roll>0&&!(r0>0)&&chArea())P.rcd+=.85*(P.fl_||0)};
/* --- прорив: якщо вороги затисли з усіх боків, герой за півтори секунди розштовхує їх --- */
function chSqz(dt,mv,st){let n=0;if(st&&mv<dt*1.1&&P.roll<=0&&!stunned())for(const e of es)if(wallE(e)&&!e.d.boss&&Math.hypot(e.x-P.x,e.y-P.y)<e.r+.6)n++;chSq=n?chSq+dt:Math.max(0,chSq-dt*2);
 if(chSq<CH.sq||P.sq_>T)return;chSq=0;P.sq_=T+CH.sqc;P.gh_=T+.7;ring(P.x,P.y,2.2,'#ffe9a8',.4);puff(P.x,P.y,'#8a7a62',14,3.4,10);SN.boom();shake=Math.max(shake,.2);for(const e of es)if(e.hp>0&&!e.d.boss&&!e.sleep){const x=e.x-P.x,y=e.y-P.y,l=Math.hypot(x,y)||.01;if(l<2){e.kx=x/l*9;e.ky=y/l*9;e.sn=Math.max(e.sn||0,.4);e.lu=null}}}
/* --- цілі, скрині й виходи замкнені, поки поруч живі вороги --- */
const LKO=new Set(['shard','den','bell','cage','alt','portal','went','chest','fgt','a2b','a2i','a2m','a2g','a3s','a3t','a4m','a4n','a5m','a5a']);
function foesO(o){const L=[];if(!P||!Number.isFinite(o.x))return L;for(const e of es){if(!chOk(e)||e.k=='knot')continue;const f=chFlow(e);if(f<0||f>17)continue;const a=Math.hypot(e.x-P.x,e.y-P.y),b=Math.hypot(e.x-o.x,e.y-o.y);if(b<(e.d.v?7:4)||e.st!='idle'&&e.d.v&&a<9)L.push(e)}return L}
function lockO(o,h){if(DEMO||self.BOT||!chArea()||!LKO.has(o.k)||P.lk_>T)return 0;const n=foesO(o).length;if(n&&h&&mode=='play'){chLk=T+.3;need1('Спершу здолай ворогів поруч: '+n)}return n}
const nrC=qNear;qNear=function(o){const r=nrC(o);return r&&LKO.has(o.k)&&lockO(o,Math.hypot(o.x-P.x,o.y-P.y)<2.4)?0:r};
const gbC=a5Grab;a5Grab=function(o){if(!(o.im>T)&&chArea()){const n=foesO(o).filter(e=>e.st!='idle').length;if(n){need1('Спершу здолай ворогів поруч: '+n);o.im=T+.8;return}}return gbC(o)};
// стрілка веде до найближчого з них
const glC=goal_;goal_=function(){const o=glC();if(!o||o.hp!=null||!P||!S||!chArea()||!LKO.has(o.k)||Math.hypot(o.x-P.x,o.y-P.y)>7||!lockO(o))return o;let b=null,d=1e9;for(const e of foesO(o)){const l=Math.hypot(e.x-P.x,e.y-P.y);if(l<d){d=l;b=e}}return b||o};
/* --- усе разом --- */
let chTk=0,chH=0;const stC=step;step=function(dt){if(!P||DEMO||!S||!S.a)return stC(dt);const p=P,x=P.x,y=P.y,h=P.hp;stC(dt);if(P!==p){chVx=chVy=chSq=0;return}if(P.hp<=0||mode!='play')return;
 const mx_=P.x-x,my_=P.y-y,mv=Math.hypot(mx_,my_),k=Math.min(1,dt*7);if(mv<1.2){chVx=mix(chVx,mx_/dt,k);chVy=mix(chVy,my_/dt,k)}
 if(P.hp<h||T-(P.ht_||-9)<.1)chH=T;if(!chArea()){P.fl_=0;return}
 chSqz(dt,mv,In.wv||In.x||In.y||P.goal);chFlee(dt);
 for(const e of es)if(e.lu)chLunge(e,dt);else if(P.fl_>.5&&e.hp>0&&!e.d.boss)chTry(e);
 // біг і втечу чути здалеку; хто женеться, той не губить слід
 if((chTk-=dt)<=0){chTk=.25;const loud=P.run>1.42||P.fl_>.6||P.roll>0;for(const e of es){if(!chOk(e))continue;if(e.st=='idle'){if(loud&&Math.hypot(e.x-P.x,e.y-P.y)<10.5){const f=chFlow(e);if(f>=0&&f<17)wake(e)}}else e.hu=P.fl_>.3?1:0}}
 // запобіжник: якщо ворога не дістати, замок за чверть хвилини відпускає
 if(chLk>T&&T-chH>15){P.lk_=T+12;chH=T}else if(!(chLk>T))chH=Math.max(chH,T-12)};
