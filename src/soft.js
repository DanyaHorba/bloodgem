// М'які переходи: екран гасне перед стрибком в інше місце й повільно світлішає після нього, а худ на цей час схований.
const FD=document.createElement('div');FD.id='fd';document.body.append(FD);let fdOn=0,fdT=0,fdP=0;
function fdOut(ms,hold){fdOn=1;clearTimeout(fdT);FD.style.transition='opacity '+ms+'ms linear';FD.style.opacity=1;if(!hold)fdT=setTimeout(()=>fdIn(400),ms+1500)}// не лишиться чорним, навіть якщо щось пішло не так
function fdIn(ms){fdOn=0;clearTimeout(fdT);FD.style.transition='none';FD.style.opacity=1;void FD.offsetWidth;FD.style.transition='opacity '+ms+'ms ease-out';FD.style.opacity=0}
function fdOff(){fdOn=0;clearTimeout(fdT);FD.style.transition='none';FD.style.opacity=0}
const enSf=enter;enter=function(){const r=enSf.apply(this,arguments);if(!DEMO){fdIn(650);document.body.classList.add('pt');clearTimeout(fdP);fdP=setTimeout(()=>document.body.classList.remove('pt'),900)}return r};
const shSf=show;show=function(m){const r=shSf.apply(this,arguments);if(fdOn&&m!='play'&&m!='pan')fdIn(500);return r};
const slSf=slide;slide=function(){const r=slSf.apply(this,arguments);if(CN&&CN.id=='fzk')fdIn(900);return r};
const stSf=step;step=function(dt){stSf(dt);if(DEMO||fdOn||mode!='play')return;if(JG&&JG.st>1&&JG.t>JT[3]+(JG.ice?JL_:2.3)-.36||PK&&PK.t>PE[5]-.36)fdOut(330)};
/* щойно перейшов в інше місце: друге натискання тієї ж кнопки не кидає назад */
let NVT=-1;const nvOk=()=>self.BOT||DEMO||T>=NVT||NVT-T>2;
{const e0=enter;enter=function(){const r=e0.apply(this,arguments);NVT=T+.8;
 // на дорозі ще небезпечно: після перезапуску напис каже, де герой і куди йти
 if(S&&S.tw==7&&M&&M.mobs&&M.mobs.length&&banner&&/^Тут безпечно/.test(banner.b)){const q=qTrack()[0];banner={t:3.2,a:q&&q.t||placeN(),b:qText()}}if(fzOn())banner=null;return r};const w0=wpGo;wpGo=function(){const r=w0.apply(this,arguments);NVT=T+.8;return r};
 const a0=act;act=function(){if(nvOk())return a0.apply(this,arguments)};const p0=portal;portal=function(){if(nvOk())return p0.apply(this,arguments)}}
// вихід у меню скасовує все відкладене: удари й сцени старого походу не наздоганяють іншого героя
{const m0=menu;menu=function(){lat.length=0;return m0.apply(this,arguments)}}
// поштовх, ривок чи прибуття інколи лишали героя краєм у стіні, і ходою звідти було не вийти, лише перекатом. Тепер його м'яко виставляє на найближче вільне місце
{const ov=(x,y)=>sol(x-.27,y-.27)||sol(x+.27,y-.27)||sol(x-.27,y+.27)||sol(x+.27,y+.27);let t0=-9;const s0=step;step=function(dt){s0(dt);if(!P||!M||!S||DEMO||mode!='play'||P.hid||P.roll>0||P.leap||P.chg||P.fall!=null||P.hp<=0||JG||PK||KD||GS||WG||VG||!ov(P.x,P.y))return;if(Math.abs(T-t0)<.12)return;t0=T;
 const c=sol(P.x,P.y);for(let r=.06;r<1.5;r+=.08)for(let i=0;i<16;i++){const a=i*PI/8,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(!ov(x,y)&&(c||los(P.x,P.y,x,y))){P.x=x;P.y=y;return}}}}
// стрілка в четвертому й п'ятому актах тримається однієї цілі (у другому й третьому це робить act3.js): інакше на півдорозі між двома рівно далекими вона стрибає й водить туди-назад
{let k0=null,s0='';const g0=goal_,D=o=>Math.hypot(o.x-P.x,o.y-P.y);goal_=function(){const c=g0();if(!S||!P||!M||S.tw||!c||c.hp!=null||!['a4b','a4m','a4e','a4n','a5k','a5m','a5a','a5b'].includes(c.k))return c;const a=S.a,s=[a.n,a.seed,a.bn,a.ib,a.mr,a.st].join('/');
 if(k0&&s0==s&&k0!=c&&k0.k==c.k&&M.obj.includes(k0)&&!(k0.k=='a4m'&&(a.m4||[])[k0.j]==k0.w)&&D(c)>9&&D(k0)<D(c)+45)return k0;k0=c;s0=s;return c}}
