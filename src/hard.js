// Вороги стають стіною, а боси б'ються по-справжньому: частіше, сильніше й зі своїми снарядами.
/* --- крізь ворогів не пройти: ні кроком, ні бігом; лише перекатом (roll.js). Прислужники, люди таборів і «прорив» (chase.js) не заважають --- */
const wallE=e=>e.hp>0&&!e.sleep&&!(e.bu>0)&&!(e.dv>0)&&!(e.rz_>.3)&&!e.lp&&!(e.ri>0)&&!(e.jz>30);
const mvH=move;move=function(o,dx,dy,r,fly){if(o!==P||DEMO||fly||!P||P.roll>0||P.leap||P.gh_>T||!es.length||S.p.god&&self.GHOST)return mvH(o,dx,dy,r,fly);
 for(let k=0;k<3;k++)for(const e of es){const ax=e.x-P.x,ay=e.y-P.y;if(ax>4||ax<-4||ay>4||ay<-4||!wallE(e)||e.rg_>T)continue;const m=e.d.boss?e.r*.8+.27:e.r+.34,d=Math.hypot(ax,ay)||.01,X=ax-dx,Y=ay-dy,n=Math.hypot(X,Y);if(n>=m||n>=d)continue;
  // лишаємо тільки ковзання вздовж ворога
  const ux=ax/d,uy=ay/d,q=dx*ux+dy*uy,lim=Math.max(0,d-m);if(q>lim){dx-=ux*(q-lim);dy-=uy*(q-lim)}}
 return mvH(o,dx,dy,r,fly)};
/* --- зграя обходить і бере в кільце --- */
const goH=go;go=function(e,x,y,v,dt){if(!DEMO&&P&&!e.d.boss&&e.d.ai!='r'&&!e.d.fly){const d=Math.hypot(P.x-e.x,P.y-e.y);if(d<5&&d>e.r+.6){for(const z of es){if(z==e||z.hp<=0||z.st=='idle')continue;const a=z.x-e.x,b=z.y-e.y,l=Math.hypot(a,b);if(l<(e.r+z.r)*1.35&&(a*x+b*y)/(l||1)>.55&&Math.hypot(P.x-z.x,P.y-z.y)<d){const s=(e.sd*10|0)&1?1:-1,c=Math.cos(1.05),q=Math.sin(1.05)*s;[x,y]=[x*c-y*q,x*q+y*c];v*=1.12;break}}}}return goH(e,x,y,v,dt)};
/* --- боси --- */
const HB={dm:1.45,mob:1.12};// темп босів і сила залпів: THR у threat.js
const mkH=mkMob;mkMob=function(m){const e=mkH(m);if(!DEMO){if(e.d.boss)e.dm*=S&&S.a&&S.a.n<3&&S.tw!=8?1.25:HB.dm;else if(!['knot','orb4','bud','hrt'].includes(e.k)){if(S&&S.a&&S.a.n>2){e.dm*=HB.mob;e.v*=1.06}else e.dm*=.86}}return e};
const HP_={mb1:['fan','rain','ring'],mb2:['ring','seek','cross'],king:['spiral','wall','fan','cross'],grimar:['wall','fan','split'],mord:['ring','ring2','cross'],stuj:['spiral','split','wall','seek'],toad:['split','rain','fan'],blekota:['cross','seek','ring2'],poloz:['wall','rain','split','fan'],scarab:['ring','split','rain'],blind:['seek','cross','spiral'],keeper:['wall','ring2','split','spiral'],klu:['ring','wall','split'],mirk:['cross','seek','ring2'],pus:['wall','spiral','ring2'],lord:['ring2','seek','wall','spiral']},HC={mb1:'#b8f040',mb2:'#7affd0',king:'#ff5a7a',grimar:'#8ad8ff',mord:'#ffd070',stuj:'#d8f0ff',toad:'#ffb040',blekota:'#ffb0c0',poloz:'#ff8a40',scarab:'#ff7a50',blind:'#ff5a58',keeper:'#ffb070',klu:'#ffc050',mirk:'#d8ecff',pus:'#ff5a48',lord:'#c2ee3a'};
function volley(e,k,ph){const c=HC[e.k]||'#ff6a50',D=e.dm*thI(THR.bd,thA()),A=M.ar||{x:e.x,y:e.y,R:16},o=(q,x)=>({c:x||c,d:D,r:.28,...q}),aim=()=>Math.atan2(P.y-e.y,P.x-e.x),ok=()=>e.hp>0&&!(e.tr>0)&&mode=='play'&&pr_.length<170;SN.atk();
 // кожен візерунок має прогалину: від нього можна ухилитися
 if(k=='ring'||k=='ring2')for(let q=0;q<(k=='ring'?1+ph:2+ph);q++)later(q*.55,()=>{if(!ok())return;const n=22,g_=Math.random()*n|0;for(let i=0;i<n;i++){const w=(i-g_+n)%n;if(w<4||w>=11&&w<14)continue;bullet(e,i*TAU/n,k=='ring'?4:3.3+q*.5,o())}});
 if(k=='fan')for(let q=0;q<2+ph;q++)later(q*.38,()=>{if(!ok())return;const a=aim();for(let i=-2;i<=2;i++)bullet(e,a+i*.24+(q&1)*.12,6.2,o({r:.26}))});
 if(k=='spiral'){const s=Math.random()<.5?1:-1,a0=rnd(0,TAU);for(let q=0;q<16+ph*8;q++)later(q*.09,()=>{if(ok())for(let i=0;i<2;i++)bullet(e,a0+s*q*.33+i*PI,4.2,o())})}
 if(k=='cross')for(let q=0;q<7+ph*3;q++)later(q*.2,()=>{if(ok())for(let i=0;i<4;i++)bullet(e,i*PI/2+q*.13,5,o())});
 if(k=='seek')for(let q=0;q<3+ph;q++)later(q*.4,()=>{if(ok())bullet(e,aim()+rnd(-1.4,1.4),3.2,o({r:.38,t:4.6,d:D*1.4,fn:(b,dt)=>{const a=Math.atan2(P.y-b.y,P.x-b.x),z=Math.atan2(b.vy,b.vx),n=z+clamp(((a-z+PI*3)%TAU)-PI,-1.25*dt,1.25*dt);b.vx=Math.cos(n)*3.7;b.vy=Math.sin(n)*3.7}}))});
 if(k=='split')for(let q=0;q<2+ph;q++)later(q*.6,()=>{if(ok())bullet(e,aim()+(q-1)*.35,5,o({r:.42,d:D*1.4,t:4,fn:(b,dt)=>{b.gg=(b.gg||0)+dt;if(b.gg>.85&&!b.bb){b.bb=1;b.t=0;ring(b.x,b.y,1.2,c,.3);const X={x:b.x,y:b.y,dm:e.dm,d:e.d};for(let i=0;i<7;i++)bullet(X,i*TAU/7+q,3.6,o({t:2.2,r:.24}))}}}))});
 if(k=='wall'){const w=pick([0,PI/2,PI,-PI/2]),h=rnd(-A.R*.6,A.R*.6);for(let q=0;q<1+ph;q++)later(q*1.1,()=>{if(!ok())return;const g_=q?-h:h;for(let i=-A.R+1.5;i<A.R-1;i+=1.25){if(Math.abs(i-g_)<2.4)continue;const L=Math.sqrt(Math.max(1,A.R*A.R-i*i))-1.4,x=A.x-Math.cos(w)*L-Math.sin(w)*i,y=A.y-Math.sin(w)*L+Math.cos(w)*i;if(!sol(x,y))bullet({x,y,dm:e.dm,d:e.d},w,4.3,o({t:8}))}})}
 if(k=='rain')for(let q=0;q<8+ph*5;q++)later(q*.13,()=>{if(!ok())return;const n=q%3==0,x=n?P.x:A.x+rnd(-1,1)*A.R*.8,y=n?P.y:A.y+rnd(-1,1)*A.R*.8;if(!sol(x,y))tel.push({x,y,r:1.25,t:.85,m:.85,d:e.dm*.7,c:hx(c).join(',')})})}
const bsH=bossAI;bossAI=function(e,dt,dx,dy,d,sl,dm){const r=bsH(e,dt,dx,dy,d,sl,dm);if(DEMO||S.tw!=2||e.hp<=0)return r;const ph=e.ph?1:0;
 if(!e.act&&e.cd>.12&&!(e.stn>0)&&!(e.sn>0))e.cd-=dt*thRl()*thI(THR.bc,thA())*(1+ph*.3);
 if(e.tr>0||e.stn>0||e.sn>0||e.dv>0||e.gz>0||e.bm>0||e.sr>0||e.gu>0||e.sp3>0||e.hz||e.al&&e.al<.4||e.vu>T)return r;
 if((e.vq=(e.vq==null?S.a.n?1.3:2.4:e.vq)-dt)<=0){const L=HP_[e.k];if(L){e.vn=((e.vn==null?-1:e.vn)+1)%L.length;volley(e,L[e.vn],ph);e.vq=thI(THR.bq,thA())/thRl()*(ph?.78:1)*rnd(.9,1.15)}else e.vq=9}
 return r};

/* --- застряг і гинеш? смерть дає трохи міцності, доки не здолаєш боса цього краю --- */
const htH=hurt;hurt=function(d,src){return htH(DEMO||!S.a||!S.a.dt_?d:d*(1-Math.min(.7,S.a.dt_*.1)),src)};
let dtW=0;setInterval(()=>{if(!S||!P||DEMO||!S.a)return;if(S.a.bd){S.a.dt_=0;return}if(P.hp<=0){if(!dtW){dtW=1;S.a.dt_=(S.a.dt_||0)+1}}else{if(dtW&&S.a.dt_>1&&mode=='play')note('Кільце тримає тебе міцніше: шкода менша на '+Math.round(Math.min(.7,S.a.dt_*.1)*100)+'%','#c0a0ff');if(mode=='play')dtW=0}},200);

/* --- загинув на босі: встаєш на вході в його арену, бій ще не почато; вийти звідти можна лише тут --- */
const diedH=died;died=function(){const b=S.tw==2&&!S.a.bd&&!S.vs&&!DEMO,g0=S.p.gold;diedH.apply(this,arguments);if(!b||mode!='msg')return;lat.length=0; // відкладені удари й підмога зі старого бою не мають прийти в новий
 const rs=S.a.rs;S.tw=2;S.a.rs=null;save();msg($('mt').textContent,'Втрачено золота: '+(g0-S.p.gold)+'. Бос знову повен сил.',[['Встати перед босом',enter],['Вийти з арени',()=>{S.tw=0;S.a.rs=rs;save();enter()}],['У меню',menu]])};

/* --- жодних живих мерців: на півночі замість них крижані уламки й вовки --- */
const mkZ=mkMob;mkMob=function(m){if(m.k=='mrz'){const e=mkZ({...m,k:'sgol'});e.hp=e.mx=e.mx*1.8;e.dm*=1.15;return e}return mkZ(m.k=='sghl'?{...m,k:'iwolf'}:m)};BSC.sgol=35;
