// Бій із Весперітом (`lord`): два життя по дві подоби, несправжня смерть і воскресіння, його власна музика (органний похід на 6/8, у другому житті 7/8) і голос.
// Вантажиться останнім: `die` тут зовнішній, тож перша смерть не дає ані здобичі, ані відліку, ані фіналу. Напади першого життя в act5.js (BM5), другого тут.
const LK2={h1:.5,h2:.65,nm:'Весперіт, Що Проковтнув Смерть',beat:[2.6,3.5,4.2,4.75,5.2,5.55],up:5.8,rt:2.3,end:8.7};
let LDO=null,LKZ=0,LKD=0,LKT=0,LSH=[];// LDO: він лежить і встає; LKD: темрява 0..1, LKT: куди вона йде; LSH: тіні
const lkOn=()=>S&&S.a&&S.a.n==15&&S.tw==2&&!DEMO,lkSec=e=>{e.l2=1;e.p5=2;e.ph=1;e.nm=LK2.nm;e.hp=e.mx=e.mx/LK2.h1*LK2.h2};
const mkLk=mkMob;mkMob=function(m){const e=mkLk(m);if(e.k=='lord'&&!DEMO)e.hp=e.mx*=LK2.h1;return e};
const LKS=BSAY.lord[3],enLk=enter;enter=function(){LDO=null;if(LKZ){LKZ=0;gyCam=null}LKD=LKT=0;LSH=[];const r=enLk.apply(this,arguments),e=lkOn()&&!S.a.bd&&es.find(z=>z.k=='lord');
 // хто вже підняв його з мертвих, той після власної смерті починає з другого життя
 BSAY.lord[3]=S&&S.a&&S.a.l2?'Я вже помирав сьогодні. Твоя черга.':LKS;if(e&&S.a.l2)lkSec(e);return r};
/* --- перша смерть несправжня --- */
const dieLk=die;die=function(e){if(!e||e.k!='lord'||e.dead||e.l2||!lkOn())return dieLk.apply(this,arguments);
 e.l2=1;e.hp=1;e.tr=9;e.act=null;e.st='chase';e.cd=1;e.bm=e.vo=e.bn=0;e.dh=e.lp=e.pu5=e.dk=null;e.jz=0;S.a.l2=1;LDO={t:0,a:0,e,w:0};pr_=pr_.filter(b=>b.me);tel=[];wvs.length=0;for(const z of es)if(z.sum)z.hp=0;banner=null;
 slow=1.7;flash=.7;say(e,'...','#ffe0b0',2);SN.lkFall();for(let i=0;i<9;i++)later(.1+i*.12,()=>{const a=rnd(0,TAU),q=rnd(0,2.2),x=e.x+Math.cos(a)*q,y=e.y+Math.sin(a)*q;fx.push({k:'x',x,y,r:rnd(1.1,2.2),c:'#c2ee3a',t:.5,m:.5});puff(x,y,'#8a9a40',7,4,20)});save()};
const lkNpc=()=>M.obj.find(o=>o.k=='npc'&&o.fw),lkSay=(s,t)=>{const o=lkNpc();if(o){say(o,s,'#d8c8ff',t||2.6);vox('tin',4)}};
function lkFall(dt){const O=LDO,e=O.e,L=LK2;O.t+=dt;const t=O.t,on=(n,s,f)=>{if(t>=s&&O.a<n){O.a=n;f()}};
 e.tr=1;e.mv=0;e.act=null;e.cd=1;if(t<L.up)e.hp=1;LKT=t<1.1?0:t<L.up+L.rt*.75?.8:0;
 on(1,2,()=>{e.p5=2;e.ph=1;lkSay('Тихо... Невже все?',2.4)});on(2,4.4,()=>lkSay('Ні. Слухай. Щось б’ється.',2.4));
 // пози для підйому печемо по одній, поки він лежить: жоден кадр не затинається
 if(t>2.3&&O.w<10&&t>2.3+O.w*.28){if(BS.lord&&BS.lord.cr)frame('lord','rise',O.w,1);O.w++}
 while((O.b|0)<L.beat.length&&t>=L.beat[O.b|0]){const n=O.b|0;O.b=n+1;SN.lkBeat(.55+n*.09);fx.push({k:'lkc',x:e.x,y:e.y,r:7+n*1.4,t:.62,m:.62});fx.push({k:'lkg',x:e.x,y:e.y,t:.5,m:.5,r:120+n*26})}
 on(3,L.up,()=>{SN.lkRise();fx.push({k:'u',x:e.x,y:e.y,c:'#a8e030',t:2.2,m:2.2,s:3});e.nm=L.nm});
 if(t>=L.up){const k=clamp((t-L.up)/L.rt,0,1),mx=O.mx||(O.mx=e.mx/L.h1*L.h2);e.mx=mx;e.hp=Math.max(1,mx*k*k*(3-2*k));if(Math.random()<dt*26){const a=rnd(0,TAU),r=rnd(3,7);fx.push({k:'p',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,z:4,vx:-Math.cos(a)*r*1.3,vy:-Math.sin(a)*r*1.3,vz:rnd(130,190),c:pick(['#c2ee3a','#5a7a22','#e8f8b0']),t:.8,b:3})}}
 on(4,L.up+L.rt-.1,()=>{flash=.8;SN.lkRoar(1);say(e,'Смерть теж упала в мене.','#d8ff80',3.4);banner={t:3.2,a:'Він проковтнув власну смерть',b:'',c:1};note('Краї осипаються. Тримайся середини','#d0f070');for(let i=0;i<4;i++)later(i*.16,()=>ring(e.x,e.y,4+i*3.2,'#c2ee3a',.8));for(let i=0;i<(calm?10:34);i++){const a=rnd(0,TAU),v=rnd(3,9);fx.push({k:'p',x:e.x,y:e.y,z:rnd(30,160),vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(20,130),c:pick(['#c2ee3a','#3a3226','#8a9a40','#1a1420']),t:rnd(.6,1.2),b:3})}
  // подих відкидає героя, але не ранить; перед другим життям дух наливає фляги
  const x=P.x-e.x,y=P.y-e.y,l=Math.hypot(x,y)||1;if(l<9)for(let q=0;q<12;q++)later(q*.02,()=>move(P,x/l*.3,y/l*.3,.27));const p=S.p;p.fl=Math.min(p.flm,p.fl+3);p.ml=Math.min(p.mlm,p.ml+2);A5E=1.6});
 if(t>L.end){e.hp=e.mx;e.tr=.05;e.cd=.5;e.mq=-1;LDO=null;LKT=0;save()}}
const anLk=anim;anim=function(e){const O=LDO;if(O&&e===O.e){const t=O.t,L=LK2;if(t<L.up)return['die',Math.min(6,t*6.4|0)];if(t<L.up+L.rt)return['rise',Math.min(9,(t-L.up)/L.rt*10|0)];return['cast',3+(T*8|0)%3]}
 if(e.k=='lord'&&(e.pu5||e.dk&&!e.dh))return['cast',2+(T*(e.pu5?5:9)|0)%3];return anLk(e)};
const hdLk=hud;hud=function(dt){const r=hdLk(dt),b=boss&&boss.k=='lord';if(b&&LDO&&LDO.t<LK2.up)$('nm').hidden=true;$('nm').classList.toggle('lk1',!!b&&!boss.l2);$('nm').classList.toggle('lk2',!!b&&!!boss.l2);return r};
{const s=document.createElement('style');s.textContent='#nm.boss.kg.lk1::before{left:50%}#nm.boss.kg.lk2::before{left:40%}#nm.boss.kg.lk1::after,#nm.boss.kg.lk2::after{display:none}#nm.lk2{box-shadow:0 0 0 2px #000,0 0 0 4px #7a9a24,0 0 0 6px #000,0 0 26px rgba(168,224,48,.35)}';document.head.append(s)}
/* --- напади другого життя ---
   pulse5: стає й б'ється його серце, від кожного удару дві хвилі; shade5: тіні босів, що впали в нього; dark5: гасне світло, він кидається з темряви */
QNR.lks=.001;
function lordAct(e,a,f){const ok=()=>e.hp>0&&!(e.tr>0)&&mode=='play';
 if(a=='pulse5'){e.pu5={n:f>2?4:3,t:.75,f};note('Його серце б’ється. Перекочуйся крізь хвилі!','#d0f070');return 1}
 if(a=='dark5'){e.dk={n:f>2?4:3,t:.8};LKT=.93;SN.lkDark();note('Стеж за очима!','#d0f070');return 1}
 if(a=='shade5'){const L=['mirk','klu','pus'],n=f>2?3:2,o=e.sh5=(e.sh5||0)+1;if(!S.a.sh5){S.a.sh5=1;note('Тіні тих, хто впав у нього','#d0f070')}for(let i=0;i<n;i++)later(i*(f>2?.85:1),()=>ok()&&lkShade(e,L[(o+i)%3]));e.st='chase';e.cd=f>2?1.6:1.8;return 1}}
const lkIn=(x,y,m)=>{const A=M.ar,l=Math.hypot(x-A.x,y-A.y),R=Math.min(A.R,M.rr||99)-(m||2.2);return l>R?[A.x+(x-A.x)/l*R,A.y+(y-A.y)/l*R]:[x,y]};
function lkShade(e,k){const w=rnd(0,TAU),q=k=='mirk'?7:k=='klu'?4.2:4.8,[x,y]=lkIn(P.x+Math.cos(w)*q,P.y+Math.sin(w)*q),o={k:'lks',s:k,x,y,t:0,e,dir:dirOf(P.x-x,P.y-y),tmp:1};M.obj.push(o);LSH.push(o);SN.lkShade();puff(x,y,'#5a7a22',calm?6:18,2.6,60);ring(x,y,1.8,'#a8e030',.5);
 if(k=='mirk'){o.a=Math.atan2(P.y-y,P.x-x);for(let i=1;i<14;i++)tel.push({x:x+Math.cos(o.a)*i*.95,y:y+Math.sin(o.a)*i*.95,r:.9,t:.8,m:.8,d:0,c:'190,240,60'})}
 if(k=='klu')for(let i=0;i<7;i++){const v=i*TAU/6,r=i<6?2.35:0,X=P.x+Math.cos(v)*r,Y=P.y+Math.sin(v)*r,t=.9+(i<6?i*.05:0);if(!sol(X,Y)){tel.push({x:X,y:Y,r:1.15,t,m:t,d:e.dm*.8,c:'255,180,60'});fx.push({k:'ky5',x:X,y:Y,t,m:t})}}
 if(k=='pus')tel.push({x,y,r:2.3,t:.95,m:.95,d:e.dm*.9,c:'255,70,50',big:1})}
function lkShades(dt){for(const o of [...LSH]){o.t+=dt;const e=o.e,t=o.t,go=()=>e.hp>0&&!(e.tr>0);if(o.s=='mirk'&&t>.8&&t<1.55){o.x+=Math.cos(o.a)*17*dt;o.y+=Math.sin(o.a)*17*dt;if(!o.h&&go()&&Math.hypot(P.x-o.x,P.y-o.y)<1.05&&P.roll<=0){o.h=1;hurt(e.dm,e)}if(Math.random()<dt*24)puff(o.x,o.y,'#a8e030',2,1.6,30)}
  if(o.s=='pus'&&t>.95&&!o.w){o.w=1;if(go())for(let q=0;q<2;q++)later(q*.42,()=>go()&&wave_(o.x,o.y,5.4,10,e.dm*.65,'#ff6a50'))}
  if(t>1.75||e.hp<=0||LDO){LSH.splice(LSH.indexOf(o),1);const i=M.obj.indexOf(o);if(i>=0)M.obj.splice(i,1);puff(o.x,o.y,'#3a4a1a',calm?4:12,2,70)}}}
const qdLk=qDraw;qDraw=function(e,a,b,put,lit){if(e.k!='lks')return qdLk(e,a,b,put,lit);const t=e.t,al=.68*clamp(t*4,0,1)*clamp((1.75-t)*3,0,1);if(al<=0||!BS[e.s]&&!LOOK[e.s])return 1;const hit=t>(e.s=='klu'?.7:.8),an=e.s=='mirk'&&hit?'walk':'atk',i=an=='walk'?(t*18|0)%8:hit?Math.min(7,4+(t-.8)*12|0):Math.min(3,t*4.4|0);
 sprite(e.s,an,i,e.dir,e.x,e.y,{a:al,t:'#9ad02a'});lit(a,b-50,120,'#7aa81e');return 1};
// викликає bossAI в act5.js перед усім іншим; повертає 1, коли хід зроблено тут
function lordRun(e,dt,d){if(LDO&&LDO.e===e){e.mv=0;return 1}if(!e.l2)return 0;
 if((e.pu5||e.dk)&&e.tr>0){e.pu5=e.dk=null;LKT=0}
 if(e.pu5){const U=e.pu5;e.vq=Math.max(e.vq||0,1);e.mv=0;U.t-=dt;if(!U.p&&U.t<.5&&U.n>0){U.p=1;fx.push({k:'lkc',x:e.x,y:e.y,r:4.5,t:.5,m:.5})}
  if(U.t<=0){if(U.n--<=0){e.pu5=null;e.cd=.6;return 1}U.t=U.n?U.f>2?1.12:1.3:.7;U.p=0;SN.lkBeat(1);fx.push({k:'lkg',x:e.x,y:e.y,t:.45,m:.45,r:230});const c='#c2ee3a';wave_(e.x,e.y,6.4,18,e.dm*.7,c);later(.3,()=>{if(e.hp>0&&!(e.tr>0))wave_(e.x,e.y,6.4,18,e.dm*.7,'#f0f4c8')});
   if(U.f>2){const n=14,g_=Math.random()*n|0,o=rnd(0,1);for(let i=0;i<n;i++)if((i-g_+n)%n>3)bullet(e,(i+o)*TAU/n,3.9,{c,d:e.dm*.4,r:.27,t:5})}}return 1}
 if(e.dk){const K=e.dk;e.vq=Math.max(e.vq||0,1);if(e.dh)return 0;e.mv=0;K.t-=dt;if(K.t>0)return 1;
  if(K.n--<=0){e.dk=null;LKT=0;e.cd=.9;return 1}
  // зникає й стає деінде, завжди обличчям до глядача: видно лише очі, потім кидок просто на героя
  puff(e.x,e.y,'#1a1420',calm?6:16,3,60);const w=PI*1.25+rnd(-1.2,1.2);let[x,y]=lkIn(P.x+Math.cos(w)*7,P.y+Math.sin(w)*7,2.6);if(Math.hypot(P.x-x,P.y-y)<4)[x,y]=lkIn(P.x-Math.cos(w)*7,P.y-Math.sin(w)*7,2.6);e.x=x;e.y=y;puff(x,y,'#1a1420',calm?6:16,3,60);SN.lkWh();
  const a=Math.atan2(P.y-y,P.x-x),W=K.n?.78:.95;e.dir=dirOf(P.x-x,P.y-y);e.dn_=1;e.dh={a,t:W+.62,g:.62,k:1};for(let i=1;i<11;i++){const X=x+Math.cos(a)*i*.95,Y=y+Math.sin(a)*i*.95;tel.push({x:X,y:Y,r:.95,t:W,m:W,d:0,c:'255,60,50'});if(i%3==1)fx.push({k:'lkg',x:X,y:Y,t:W,m:W,r:74,c:'#ff5040'})}later(W,()=>SN.lkSwing());K.t=.28;return 1}
 return 0}
// кільце, що стискається до нього, і спалах світла
FXD.lkc=(f,a,b,lit)=>{const k=f.t/f.m,R=f.r*k+.3;g.globalAlpha=Math.min(1,(1-k)*3);ell(f.x,f.y,R,'#c2ee3a',3);ell(f.x,f.y,R*1.12,'#5a7a22',2);for(let i=0;i<10;i++){const w=i*TAU/10+f.r,[p,q]=iso(f.x+Math.cos(w)*R*1.3,f.y+Math.sin(w)*R*1.3);g.fillStyle=i%2?'#e8f8b0':'#a8e030';g.fillRect(p-1|0,q-6-k*22|0,3,3)}g.globalAlpha=1};
FXD.lkg=(f,a,b,lit)=>lit(a,b-20,Math.round(f.r*(f.c?1:Math.sin(Math.min(1,f.t/f.m)*PI/2))/16)*16||16,f.c||'#9ad02a');
/* --- темрява: гасне світло навколо, герой, він і червоні смуги світяться самі --- */
const abLk=ambL;ambL=function(Th){const v=abLk(Th);if(LKD<.01)return v;const k=1-LKD*.9;return v.map((c,i)=>c*(i==1?k*1.04:k)|0)};
let LKV=null;const gfLk=gfDark;gfDark=function(n,Th){gfLk(n,Th);if(LKD<.02)return;const id=LW+'_'+LH;if(!LKV||LKV.id!=id){LKV=cnv(LW,LH);LKV.id=id;const x=LKV.getContext('2d'),X=LW/2,Y=(LH-PAN*dp/sc*.8)/2+14,G=x.createRadialGradient(X,Y,LH*.14,X,Y,LW*.4);G.addColorStop(0,'rgba(4,4,8,.1)');G.addColorStop(.5,'rgba(4,4,8,.62)');G.addColorStop(1,'rgba(4,4,8,.92)');x.fillStyle=G;x.fillRect(0,0,LW,LH)}g.globalAlpha=Math.min(1,LKD*1.05);g.drawImage(LKV,0,0);g.globalAlpha=1};
// очі видно й крізь темряву: місця очей лишає sprite у vesper.js
const crLk=crush;crush=function(){if(LKD>.15&&LEY&&LEY.t===T){g.save();g.globalCompositeOperation='lighter';for(const[r,c,v]of[[26,'#7ab018',.55],[11,'#e8ffa0',1]]){const l=glow(r,c);g.globalAlpha=v*Math.min(1,LKD*1.2);for(let i=0;i<LEY.length;i+=2)g.drawImage(l,Math.round(LEY[i]-l.width/2),Math.round(LEY[i+1]-l.height/2))}g.restore()}return crLk.apply(this,arguments)};
const stLk=step;step=function(dt){stLk(dt);if(!S||!P||!lkOn()){LKD=LKT=0;return}if(LDO)lkFall(dt);
 // поки він лежить і встає, камера підходить до нього: здалеку воскресіння теж видно
 if(LDO||LKZ){const e=LDO?LDO.e:boss,w=LDO&&LDO.t>.9&&LDO.t<LK2.end-.5?1:0;LKZ=e?clamp(LKZ+(w-LKZ>0?1:-1)*dt*1.1,0,1):0;if(LKZ>0&&e){const x=e.x-P.x,y=e.y-P.y,l=Math.hypot(x,y)||1,k=LKZ*LKZ*(3-2*LKZ)*Math.max(0,Math.min(l*.8,l-2.5,10))/l;gyCam=[x*k,y*k]}else gyCam=null}
 if(LSH.length)lkShades(dt);if(!boss)LKT=0;LKD+=clamp(LKT-LKD,-dt*1.6,dt*1.6);const e=boss;
 // важкі кроки
 if(e&&e.k=='lord'&&e.mv&&!e.dh&&!(e.tr>0)){const f=(e.fr|0)%8;if(f!=e.sf5){if(f==1||f==5)SN.lkStep();e.sf5=f}}};
/* --- його звуки --- */
const lkF=(c,o,fr,q,v)=>{const f=c.createBiquadFilter(),h=c.createGain();f.type='bandpass';f.frequency.value=fr;f.Q.value=q;h.gain.value=v;f.connect(h).connect(o);return f};
// рик: пилка, що падає, розірвана тремтінням, крізь горло з трьох голосних
function lkGrowl(c,o,t,d,f0,f1,v){const g_=c.createGain(),am=c.createGain(),lf=c.createOscillator(),lg=c.createGain();g_.gain.setValueAtTime(0,t);g_.gain.linearRampToValueAtTime(v,t+d*.12);g_.gain.setValueAtTime(v,t+d*.55);g_.gain.exponentialRampToValueAtTime(.0001,t+d);am.gain.value=.6;lf.type='triangle';lf.frequency.setValueAtTime(31,t);lf.frequency.linearRampToValueAtTime(17,t+d);lg.gain.value=.4;lf.connect(lg).connect(am.gain);am.connect(g_).connect(o);
 const F=[lkF(c,am,310,2.2,1.5),lkF(c,am,720,3,1.1),lkF(c,am,1750,4,.5)];F[0].frequency.linearRampToValueAtTime(190,t+d);F[1].frequency.setValueAtTime(980,t+.01);F[1].frequency.linearRampToValueAtTime(420,t+d);for(const[r,ty]of[[1,'sawtooth'],[1.013,'sawtooth'],[.5,'square'],[1.498,'sawtooth']]){const s=c.createOscillator();s.type=ty;s.frequency.setValueAtTime(f0*r,t);s.frequency.linearRampToValueAtTime(f0*r*1.18,t+d*.15);s.frequency.exponentialRampToValueAtTime(f1*r,t+d);for(const f of F)s.connect(f);s.start(t);s.stop(t+d+.05)}
 const n=c.createBufferSource();n.buffer=mNoise(c);n.loop=true;const h=c.createGain();h.gain.value=.5;n.connect(h);for(const f of F)h.connect(f);n.start(t,Math.random());n.stop(t+d+.05);lf.start(t);lf.stop(t+d+.05)}
SN.lkRoar=v=>rich('lkr',.5,(c,o,t)=>{lkGrowl(c,o,t,v?2.6:1.7,v?92:78,34,v?.62:.42);sO(c,o,t,v?1.6:1,.45,'sine',70,24);if(v){sN(c,o,t,1.4,.6,'lowpass',1400,70);for(const m of[38,45,50,51,57,62])mChoir(c,o,t,m,2.4,.06);mBell(c,o,t,38,.2);mBell(c,o,t,50.4,.1)}});
SN.lkFall=()=>rich('lkf',.5,(c,o,t)=>{lkGrowl(c,o,t,2.4,64,22,.45);for(const[d,v]of[[.75,.4],[.98,.6],[1.12,.3]]){sO(c,o,t+d,.8,v,'sine',95,24);sN(c,o,t+d,.5,v*.6,'lowpass',900,70)}for(let i=0;i<7;i++)mBell(c,o,t+1+i*.09+Math.random()*.05,64+Math.random()*26,.05);mBell(c,o,t+1.5,38,.22)});
SN.lkBeat=v=>rich('lkb',.2,(c,o,t)=>{for(const[d,f,k]of[[0,64,1],[.27,52,.72]]){sO(c,o,t+d,.3,v*k,'sine',f,30);sO(c,o,t+d,.09,v*k*.5,'triangle',f*2.2,48);sN(c,o,t+d,.12,v*k*.35,'lowpass',240,60)}});
SN.lkRise=()=>rich('lkri',.5,(c,o,t)=>{const D=2.2,n=c.createBufferSource(),f=c.createBiquadFilter(),q=c.createGain();n.buffer=mNoise(c);n.loop=true;f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(140,t);f.frequency.exponentialRampToValueAtTime(3200,t+D);q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(.55,t+D-.03);q.gain.linearRampToValueAtTime(0,t+D);n.connect(f).connect(q).connect(o);n.start(t);n.stop(t+D+.05);
 for(const[m,k]of[[38,1],[45,.8],[50,.8],[51,.5],[57,.5]]){const s=c.createOscillator(),h=c.createGain(),l=c.createBiquadFilter();s.type='sawtooth';s.frequency.setValueAtTime(MHz(m-12),t);s.frequency.exponentialRampToValueAtTime(MHz(m),t+D);l.type='lowpass';l.frequency.setValueAtTime(200,t);l.frequency.exponentialRampToValueAtTime(2400,t+D);h.gain.setValueAtTime(.0001,t);h.gain.exponentialRampToValueAtTime(.13*k,t+D-.05);h.gain.linearRampToValueAtTime(0,t+D);s.connect(l).connect(h).connect(o);s.start(t);s.stop(t+D+.05)}
 for(let i=0;i<9;i++)mDrum(c,o,t+D*(1-Math.pow(1-i/9,1.7)),.2+i*.07,i%2)});
SN.lkStep=()=>rich('lks',.16,(c,o,t)=>{sO(c,o,t,.26,.42,'sine',72,30);sN(c,o,t,.12,.2,'lowpass',420,90);mBell(c,o,t+.02,86+Math.random()*5,.012)});
SN.lkSwing=()=>rich('lkw',.12,(c,o,t)=>{sN(c,o,t,.42,.8,'bandpass',240,1500,1.2);sO(c,o,t,.4,.3,'sawtooth',58,34);sN(c,o,t+.18,.3,.2,'highpass',2600,5200)});
SN.lkWh=()=>rich('lkh',.2,(c,o,t)=>{sN(c,o,t,.7,.9,'bandpass',2400,500,5);sN(c,o,t+.12,.6,.8,'bandpass',900,1900,7)});
SN.lkDark=()=>rich('lkd',.5,(c,o,t)=>{sO(c,o,t,1.8,.5,'sine',80,26);sN(c,o,t,1.5,.4,'lowpass',2600,60);mChoir(c,o,t,38,2,.12);mChoir(c,o,t,39,2,.09)});
SN.lkShade=()=>rich('lkq',.25,(c,o,t)=>{sN(c,o,t,.8,.24,'bandpass',500,1700,4);mChoir(c,o,t,57+[0,1,6][Math.random()*3|0],.8,.11);mBell(c,o,t,63,.07)});
/* --- його музика: орган, чоловічий хор і дзвін. У першому житті мелодія падає донизу, у другому та сама йде вгору --- */
const LKM={ // e: восьма в секундах; ch: [бас, три голоси органа]; ml: мелодія
 lk1:{e:.212,q:6,ch:[[26,50,53,57],[26,50,53,57],[22,46,53,58],[25,45,52,57],[31,50,55,58],[27,51,55,58],[21,49,52,55],[26,50,53,57]],ml:[[74,0,0,73,0,69],[70,0,0,69,0,65],[67,0,65,62,0,58],[61,0,0,64,0,57],[74,0,0,75,0,70],[70,0,0,67,0,63],[69,0,67,64,0,61],[62,0,0,0,0,0]]},
 lk2:{e:.162,q:6},
 lk3:{e:.158,q:7,ch:[[26,50,53,57],[34,50,53,58],[31,50,55,58],[33,49,52,57],[34,50,53,58],[27,51,55,58],[33,49,55,57],[26,50,53,57]],ml:[[62,0,63,65,0,69,0],[70,0,69,73,0,74,0],[67,0,70,74,0,75,0],[73,0,76,79,0,81,0],[74,0,77,81,0,82,0],[79,0,75,82,0,87,0],[85,0,81,79,0,76,0],[86,0,0,81,0,85,0]]},
 lk4:{e:.144,q:7,up:2},lk0:{e:.3,q:8}};
LKM.lk2={...LKM.lk1,...LKM.lk2};LKM.lk4={...LKM.lk3,...LKM.lk4};for(const k in LKM)TRK[k]={b:30/LKM[k].e,n:8,ch:LKM.lk1.ch,ml:LKM.lk1.ml,al:[],pad:0,cho:0,mv:0,av:0};
const LKW=new WeakMap();// орган: труби зведено в одну хвилю
function mOrg(c,o,t,m,d,v){let w=LKW.get(c);if(!w){const r=new Float32Array(17),i=new Float32Array(17);[0,.55,1,.18,.72,.05,.34,0,.5,0,.1,0,.16,0,0,0,.22].forEach((a,n)=>i[n]=a);w=c.createPeriodicWave(r,i);LKW.set(c,w)}const g_=c.createGain();g_.gain.setValueAtTime(0,t);g_.gain.linearRampToValueAtTime(v,t+.022);g_.gain.setValueAtTime(v,t+d*.86);g_.gain.linearRampToValueAtTime(0,t+d+.05);g_.connect(o);for(const q of d<.2?[0]:[-4,5]){const s=c.createOscillator();s.setPeriodicWave(w);s.frequency.value=MHz(m-12);s.detune.value=q;s.connect(g_);s.start(t);s.stop(t+d+.07)}}
// хор викрикує одним видихом
function mHa(c,o,t,ms,v,d=.24){const g_=c.createGain();g_.gain.setValueAtTime(0,t);g_.gain.linearRampToValueAtTime(v,t+.014);g_.gain.exponentialRampToValueAtTime(.0001,t+d);g_.connect(o);const F=[lkF(c,g_,760,4,1.6),lkF(c,g_,1180,6,1),lkF(c,g_,2700,8,.3)];for(const m of ms)for(const q of ms.length>2?[0]:[-11,8]){const s=c.createOscillator();s.type='sawtooth';s.frequency.setValueAtTime(MHz(m)*1.03,t);s.frequency.exponentialRampToValueAtTime(MHz(m)*.97,t+d);s.detune.value=q;for(const f of F)s.connect(f);s.start(t);s.stop(t+d+.02)}sN(c,o,t,.09,v*.5,'bandpass',1500,900,1)}
function mLord(c,o,k,i,t){if(k=='lk0')return;const K=LKM[k],e=K.e,q=K.q,s=i%q,br=i/q|0,b=br%8,rd=(br/8|0)%4,U=K.up||0,ch=K.ch[b].map(v=>v+U),m0=K.ml[b][s],m=m0&&m0+U,B=e*q;
 if(q==6){const two=k=='lk2';
  // похід на шість: важкий перший крок, два легкі органні зітхання
  if(!s){mOrg(c,o,t,ch[0]+12,B*.96,.1);mDrum(c,o,t,two?.62:.5);if(b%4==0)mBell(c,o,t,38,.2);if(rd||two)for(const n of[ch[1]-12,ch[3]-12])mChoir(c,o,t,n,B*.95,.055)}
  if(s==3)mDrum(c,o,t,two?.4:.24);if(two?s%3:s==2||s==4||s==5&&b%2)for(const n of ch.slice(1))mOrg(c,o,t,n,e*(two?.55:.8),.034);
  if(m){const l=(s==0?2.8:s==3?1.9:1)*e;mOrg(c,o,t,m,l,.075);if(rd%2||two){mStr(c,o,t,m-12,l*1.15,.1);if(!two)mChoir(c,o,t,m-12,l,.07)}}
  if(two){mStr(c,o,t,ch[0]+12+[0,12,0,7,12,6][s],e*.85,.1);if(s==5||s==2&&b%2)mDrum(c,o,t,.3,1);if(s==0&&b%2==0)mHa(c,o,t,[ch[1],ch[3]],.12)}return}
 // сім восьмих, 3+2+2: орган біжить угору, серце б'є в такт, хор викрикує
 const four=k=='lk4',A=s==0||s==3||s==5,ar=[1,2,3,1,3,2,3][s],up=[0,0,12,12,0,12,12][s];
 if(!s){mOrg(c,o,t,ch[0]+12,B*.97,.1);for(const n of[ch[1]-12,ch[2]])mChoir(c,o,t,n,B*.96,four?.075:.06);if(b%4==0)mBell(c,o,t,38+U,.22);if(four&&rd%2)mChoir(c,o,t,ch[3]+12,B*.96,.06)}
 if(A){mDrum(c,o,t,s?.44:.66);sO(c,o,t,e*1.5,s?.26:.36,'sine',62,31)}else mDrum(c,o,t,four?.3:.2,1);
 if(s==0&&b%2==0||s==5&&b%4==3)mHa(c,o,t,[ch[1],ch[2],ch[3]],four?.16:.13);
 mOrg(c,o,t,ch[ar]+up,e*.62,.04);if(four){mOrg(c,o,t+e/2,ch[ar%3+1]+up,e*.42,.032);if(s==3||s==6)mDrum(c,o,t+e/2,.26,1);if(!s)mBell(c,o,t,93,.02)}
 mStr(c,o,t,ch[0]+(s%2?12:0)+(s==6?1:0),e*.9,.12);
 if(m&&rd!=0){const l=e*(s==0||s==3?1.9:1.3);mStr(c,o,t,m,l,.11);mStr(c,o,t,m-12,l,.11);if(rd>1||four)mOrg(c,o,t,m+(rd==3?12:0),l*.8,.05)}else if(m&&s!=2)mOrg(c,o,t,m,e*1.7,.07)}
const msLk=mStep;mStep=function(c,o,k,i,t,hot){return LKM[k]?mLord(c,o,k,i,t):msLk(c,o,k,i,t,hot)};
const mwLk=mWant;mWant=function(){const b=boss;return lkOn()&&P&&b&&b.k=='lord'&&['play','msg','pan','talk'].includes(mode)?LDO&&LDO.a<4?'lk0':'lk'+Math.min(4,1+(b.p5||0)):mwLk()};
// край острова падає разом з усім, що на ньому лежало: кістки, вогні й камені не висять у повітрі
const crbLk=a5Crumb;a5Crumb=function(st,min){if(!lkOn()||!M||!M.ar)return crbLk(st,min);const on=o=>M.g[(o.y|0)*N+(o.x|0)],K=o=>o.k=='prop'||o.k=='torch',L=M.obj.filter(o=>K(o)&&on(o)),D=M.dec.filter(o=>M.g[(o[1]|0)*N+(o[0]|0)]);crbLk(st,min);
 const x=new Set(L.filter(o=>!on(o)));if(x.size)M.obj=M.obj.filter(o=>!x.has(o));const y=new Set(D.filter(o=>!M.g[(o[1]|0)*N+(o[0]|0)]));if(y.size)M.dec=M.dec.filter(o=>!y.has(o))};
