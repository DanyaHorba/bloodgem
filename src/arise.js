// Поява і смерть босів: кожен виходить на арену по-своєму й помирає по-своєму (просив Даня 30 грудня: «перше, друге точно»).
// Кадри з тих самих моделей, що й у бою, малює tools/art/arise (python3 run.py sheet бос) у boss/x_<бос>.js. Весперіт і гнилий король мають свої сцени, тут їх нема.
// Поява (ARX) грає один раз, перед першою розмовою (S.a.be), її можна пропустити; герой у цей час стоїть і невразливий, екран не трясеться.
// Смерть грає мертве тіло (corp.bx): здобич, досвід, відлік і портал лишаються, як були, бо їх робить die() у game.js.
const ARN=['mb1','mb2','king','grimar','mord','stuj','toad','blekota','poloz','scarab','blind','keeper','klu','mirk'],ARS={},ARSC={mb1:67,mb2:68,king:74,grimar:88,mord:84,stuj:84,toad:66,blekota:84,poloz:68,scarab:70,blind:72,keeper:62,klu:74,mirk:84};
let ARD=0,ARDT=0,ARO=null;// темрява зараз і куди вона йде; ARO малює те, що світиться крізь темряву
// аркуш лежить стисненим, розпаковується на арені й забувається після неї
function ariseSet(k,m,u){const s=ARS[k]=ARS[k]||{};s.m=m;s.u=shSrc(u);s.n={};for(const q in m){const f=q.replace(/\d+$/,''),i=+q.slice(f.length);s.n[f]=Math.max(s.n[f]||0,i+1)}if(s.w)arOpen(k)}
const arLoad=k=>{const s=ARS[k]=ARS[k]||{};if(s.q)return;s.q=1;s.f=0;const e=document.createElement('script');e.src='boss/x_'+k+'.js';e.onerror=()=>{s.q=0;s.f=1};document.head.append(e)};
function arOpen(k){const s=ARS[k]=ARS[k]||{};s.w=1;if(!s.m)return arLoad(k);if(s.c||s.o)return;s.o=1;const e=shImg(s,()=>{const go=()=>{s.o=0;if(!s.w)return;const c=cnr(e.width,e.height);c.getContext('2d').drawImage(e,0,0);s.c=c};e.decode?e.decode().then(go,go):go()})}
const arFree=x=>{for(const k in ARS)if(k!=x){const s=ARS[k];s.w=0;if(s.c){s.c.width=s.c.height=0;s.c=null}}for(const i in ARG)delete ARG[i]};
const arN=(k,f)=>ARS[k]&&ARS[k].n&&ARS[k].n[f]||1,
 // кадр руху f, що йде від часу a до b
 arI=(k,f,t,a,b)=>clamp((t-a)/(b-a)*arN(k,f)|0,0,arN(k,f)-1),
 arS=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)};
// один кадр: x,y місце на землі; fl дзеркально (дивиться вниз ліворуч); o: dx,dy пікселі, a прозорість, cut скільки знизу сховано
function arP(k,f,i,x,y,fl,o){const s=ARS[k],m=s&&s.c&&s.m[f+i];if(!m)return;o=o||{};const[a,b]=iso(x,y),[u,v,w,h,ox,oy]=m,X=Math.round(a+(o.dx||0)),Y=Math.round(b+(o.dy||0)),H=h-(o.cut||0);if(H<=0)return;g.imageSmoothingEnabled=false;if(o.a!=null)g.globalAlpha=o.a;if(fl){g.save();g.translate(X,0);g.scale(-1,1);g.drawImage(s.c,u,v,w,H,ox,Y+oy,w,H);g.restore()}else g.drawImage(s.c,u,v,w,H,X+ox,Y+oy,w,H);g.globalAlpha=1}
// те саме, але йде в землю по власній лінії підніжжя L (точки кадру зліва направо), а не по рівній горизонталі
function arL(k,f,i,x,y,fl,q,L){const s=ARS[k],m=s&&s.c&&s.m[f+i];if(!m)return;const[a,b]=iso(x,y),w=m[2],h=m[3],d=Math.round(h*q);g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(a),Math.round(b));if(fl)g.scale(-1,1);g.beginPath();g.moveTo(m[4],m[5]-9);for(const p of L)g.lineTo(m[4]+Math.min(p[0],w),m[5]+p[1]);g.lineTo(m[4]+w,m[5]-9);g.clip();g.drawImage(s.c,m[0],m[1],w,h,m[4],m[5]+d,w,h);g.restore()}
const ARK=[[0,277],[16,290],[28,283],[128,218],[136,222],[180,222]];
const arQ=n=>Math.ceil(n*(calm?.35:GF.l>1?.3:GF.l?.6:1)),
 // порошинки: n штук навколо x,y на висоті z
 arB=(x,y,z,n,c,o)=>{o=o||{};n=arQ(n);for(let i=0;i<n&&fx.length<260;i++){const a=rnd(0,TAU),v=rnd(0,o.v==null?1.6:o.v),r=rnd(0,o.r||.2);fx.push({k:'p',x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,z:Math.max(0,z+rnd(-1,1)*(o.h||0)),vx:Math.cos(a)*v+(o.vx||0),vy:Math.sin(a)*v+(o.vy||0),vz:rnd(o.z0||0,o.z1==null?60:o.z1),c:Array.isArray(c)?pick(c):c,t:rnd(o.t||.6,(o.t||.6)*1.7),b:o.b||2})}},
 // іскри, що летять угору повільно: тяжіння гри їх не чіпає
 arR=(dt,q)=>!calm&&Math.random()<dt*q*(GF.l>1?.4:1);
/* --- звуки: у кожного свої --- */
// ARV вирівнює гучність: виміряно на записі, тихі звуки підняті до рівня решти гри
const ARV={snow1:5,whirl:6,petr:6,coal:4.5,eye:2.6,eyex:2.6,legs:2.4,fire:4,drip:2,roll:4,creak:3,bird:2,kids:1.8,icef:2,water:2.6,wilt:2.4,bud:2.4,shim:2,hiss:2.2,crk:1.4,home:1.6,gale2:2,soul:1.6,chain:1.3,kfin:1.8,leaf:1.5,whine:1.8,dig:1.8,snore:1.8,brk:1.5,gale:2,bone1:1.5,keyin:1.6,ding:1.4},
 arV=(n,gap,f)=>()=>rich('ar'+n,gap,(c,o,t)=>{if(ARV[n]){const q=c.createGain();q.gain.value=ARV[n];q.connect(o);o=q}f(c,o,t)}),arRep=(n,f)=>{for(let i=0;i<n;i++)f(i)},
 arTik=(c,o,t,f,v,d)=>{sO(c,o,t,d||.07,v,'triangle',f,f*.72);sN(c,o,t,.03,v*.6,'highpass',2600,4200)},
 arBone=(c,o,t,v)=>{const f=620+Math.random()*760;sO(c,o,t,.055,v,'triangle',f,f*.6);sO(c,o,t,.03,v*.5,'square',f*1.9,f);sN(c,o,t,.03,v*.4,'bandpass',2400,1500,3)},
 arWood=(c,o,t,v)=>{sN(c,o,t,.05,v,'bandpass',1500,600,2);sN(c,o,t,.18,v*.7,'lowpass',900,120);sO(c,o,t,.12,v*.7,'triangle',190,70)},
 arThud=(c,o,t,v,f)=>{sO(c,o,t,.42,v,'sine',f||92,28);sN(c,o,t,.26,v*.6,'lowpass',620,80)},
 arIce=(c,o,t,v)=>{sN(c,o,t,.05,v,'highpass',3400,1800);sO(c,o,t,.10,v*.35,'triangle',1500+Math.random()*900,700);sN(c,o,t+.02,.24,v*.5,'bandpass',2600,900,2)},
 arGlas=(c,o,t,v)=>{const f=2100+Math.random()*2600;sO(c,o,t,.30,v,'sine',f,f*.985);sO(c,o,t,.16,v*.6,'sine',f*1.51,f*1.5);sN(c,o,t,.02,v,'highpass',5200,6400)},
 arClank=(c,o,t,v,f)=>{f=f||310;for(const[r,a,d]of[[1,1,.5],[1.47,.7,.34],[2.09,.55,.26],[3.31,.3,.14]])sO(c,o,t,d,v*a*.6,'triangle',f*r,f*r*.97);sN(c,o,t,.05,v*.7,'highpass',2400,3600)},
 arRoar=(c,o,t,d,f0,f1,v)=>lkGrowl(c,o,t,d,f0,f1,v),
 arWind=(c,o,t,d,v,f0,f1)=>{const n=c.createBufferSource(),f=c.createBiquadFilter(),q=c.createGain();n.buffer=mNoise(c);n.loop=true;f.type='bandpass';f.Q.value=3.2;f.frequency.setValueAtTime(f0,t);f.frequency.linearRampToValueAtTime(f1,t+d*.6);f.frequency.linearRampToValueAtTime(f0*.8,t+d);q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+d*.45);q.gain.linearRampToValueAtTime(0,t+d);n.connect(f).connect(q).connect(o);n.start(t,Math.random());n.stop(t+d+.05)};
const AS={
 creak:arV('creak',.2,(c,o,t)=>arRep(9,i=>arWood(c,o,t+i*.11+Math.random()*.07,.10+.05*Math.random()))),
 axe:arV('axe',.3,(c,o,t)=>{arWood(c,o,t,.5);arClank(c,o,t+.02,.22,420)}),
 mb1g:arV('mb1g',.5,(c,o,t)=>arRoar(c,o,t,1.5,58,30,.34)),
 leaf:arV('leaf',.4,(c,o,t)=>{arWind(c,o,t,1.8,.20,2600,4200);mBell(c,o,t+.5,74,.05);mBell(c,o,t+.9,78,.05);mBell(c,o,t+1.4,81,.06)}),
 bones:arV('bones',.4,(c,o,t)=>arRep(24,i=>arBone(c,o,t+1.7*Math.pow(i/24,.62)+Math.random()*.03,.14+.10*i/24))),
 bone1:arV('bone1',.05,(c,o,t)=>{arBone(c,o,t,.3);arBone(c,o,t+.09,.2)}),
 heap:arV('heap',.3,(c,o,t)=>{arRep(20,i=>arBone(c,o,t+Math.random()*.55,.22));arThud(c,o,t+.12,.28,120)}),
 soul:arV('soul',.5,(c,o,t)=>{mChoir(c,o,t,57,1.6,.08);mChoir(c,o,t+.1,64,1.4,.05);sO(c,o,t,1.2,.10,'sine',420,900)}),
 crown:arV('crown',.3,(c,o,t)=>arRep(6,i=>arClank(c,o,t+[0,.26,.44,.57,.66,.73][i],.30*Math.pow(.74,i),980))),
 fire:arV('fire',.2,(c,o,t)=>{sN(c,o,t,.5,.30,'lowpass',300,1500);sN(c,o,t+.08,.7,.16,'bandpass',900,400,1.4)}),
 kup:arV('kup',.5,(c,o,t)=>{arClank(c,o,t,.24,180);sN(c,o,t+.35,.8,.16,'bandpass',2200,4600,4);mBell(c,o,t+.4,45,.16);for(const m of[45,52,57])mChoir(c,o,t+.2,m,1.6,.05)}),
 kstep:arV('kstep',.1,(c,o,t)=>{arThud(c,o,t,.30,80);arClank(c,o,t+.03,.07,240)}),
 kfin:arV('kfin',.5,(c,o,t)=>{for(const[m,d]of[[57,0],[53,.9],[50,1.8]]){mChoir(c,o,t+d,m,1.1,.09);mChoir(c,o,t+d,m-12,1.1,.06)}arWind(c,o,t+.6,2.4,.10,700,1900)}),
 chain:arV('chain',.08,(c,o,t)=>arRep(5,i=>arClank(c,o,t+i*.045+Math.random()*.02,.10,700+Math.random()*500))),
 anch:arV('anch',.4,(c,o,t)=>{arClank(c,o,t,.42,130);arThud(c,o,t,.5,80);arRep(7,i=>arIce(c,o,t+.03+i*.06*Math.random()*2,.26))}),
 whirl:arV('whirl',.3,(c,o,t)=>{arRep(4,i=>sN(c,o,t+i*.12,.13,.10+.05*i,'bandpass',500,1700,2.4))}),
 rip:arV('rip',.3,(c,o,t)=>{arRep(9,i=>arIce(c,o,t+i*.035,.24));arClank(c,o,t+.1,.24,150)}),
 water:arV('water',.3,(c,o,t)=>{sN(c,o,t,.7,.34,'lowpass',1100,200);sN(c,o,t+.05,.5,.16,'bandpass',1800,500,1.6);arRep(6,i=>sO(c,o,t+.3+i*.17+Math.random()*.08,.10,.10,'sine',190+Math.random()*140,480))}),
 ship:arV('ship',.4,(c,o,t)=>{mBell(c,o,t,69,.16);mBell(c,o,t+.42,69,.13)}),
 icef:arV('icef',.4,(c,o,t)=>arRep(16,i=>arIce(c,o,t+i*.055+Math.random()*.03,.12))),
 bell:arV('bell',.4,(c,o,t)=>{mBell(c,o,t,33,.42);mBell(c,o,t,45,.22);mBell(c,o,t+.01,48.2,.10);arClank(c,o,t,.16,146);arThud(c,o,t,.4,70)}),
 bell2:arV('bell2',.4,(c,o,t)=>{mBell(c,o,t,31,.30);mBell(c,o,t,43,.10);arThud(c,o,t,.34,60)}),
 kids:arV('kids',.05,(c,o,t)=>mBell(c,o,t,pick([81,84,86,88,91]),.035)),
 snow1:arV('snow1',.05,(c,o,t)=>{sN(c,o,t,.07,.10,'bandpass',1500,900,1.4);sN(c,o,t+.05,.07,.07,'bandpass',1200,800,1.4)}),
 gale:arV('gale',.5,(c,o,t)=>{arWind(c,o,t,2.5,.42,380,1500);arWind(c,o,t+.2,2.3,.22,900,2700);mChoir(c,o,t+1.5,69,1.1,.05)}),
 gale2:arV('gale2',.5,(c,o,t)=>{arWind(c,o,t,2.6,.26,1300,420);mChoir(c,o,t,64,1.6,.07);mChoir(c,o,t+.8,61,1.6,.06)}),
 drip:arV('drip',.05,(c,o,t)=>{const f=700+Math.random()*700;sO(c,o,t,.07,.13,'sine',f,f*1.9);sN(c,o,t,.02,.05,'highpass',3000,4000)}),
 kva:arV('kva',.3,(c,o,t)=>{for(const[d,f,v]of[[0,74,.42],[.27,60,.5]])for(let i=0;i<7;i++)sO(c,o,t+d+i*.026,.04,v*(1-i*.08),'sawtooth',f*(1+i*.05),f*.8);sN(c,o,t,.5,.10,'bandpass',500,260,3)}),
 land:arV('land',.4,(c,o,t)=>{arThud(c,o,t,.75,74);arRep(8,i=>arWood(c,o,t+.05+Math.random()*.3,.16));mBell(c,o,t+.16,76,.06);mBell(c,o,t+.44,76,.04)}),
 hiss:arV('hiss',.5,(c,o,t)=>{sN(c,o,t,2.4,.30,'bandpass',900,260,1.1);arRep(12,i=>sO(c,o,t+i*.18+Math.random()*.06,.09,.12*(1-i/14),'sawtooth',96-i*3,60))}),
 home:arV('home',.5,(c,o,t)=>{for(const[m,d]of[[64,0],[67,.3],[71,.6],[76,1]])mBell(c,o,t+d,m,.05)}),
 bud:arV('bud',.5,(c,o,t)=>{arRep(7,i=>sN(c,o,t+i*.16,.22,.12,'bandpass',420+i*70,900,2.6));mChoir(c,o,t+.9,62,1.6,.06);mChoir(c,o,t+1.2,69,1.4,.05)}),
 wilt:arV('wilt',.5,(c,o,t)=>{mChoir(c,o,t,65,1.2,.07);mChoir(c,o,t+.9,60,1.3,.06);arRep(9,i=>sN(c,o,t+.3+i*.22,.16,.08,'highpass',2200,3400))}),
 bird:arV('bird',.05,(c,o,t)=>{const f=1900+Math.random()*900;arRep(3,i=>sO(c,o,t+i*.09,.07,.10,'sine',f*(1+.12*i),f*(1.35+.1*i)))}),
 dig:arV('dig',.3,(c,o,t)=>{sN(c,o,t,.6,.34,'lowpass',240,90);sO(c,o,t,.55,.24,'sawtooth',46,34)}),
 burst:arV('burst',.5,(c,o,t)=>{arThud(c,o,t,.7,84);sN(c,o,t,.8,.4,'lowpass',1700,120);arRoar(c,o,t+.12,1.3,128,52,.36);arRep(8,i=>arWood(c,o,t+Math.random()*.4,.12))}),
 burn:arV('burn',.5,(c,o,t)=>{sN(c,o,t,2.6,.20,'lowpass',420,1300);arRep(34,i=>sN(c,o,t+Math.random()*2.6,.02,.16+.14*Math.random(),'highpass',1800+Math.random()*2400,2600));arRoar(c,o,t+.2,1.5,104,30,.24)}),
 coal:arV('coal',.4,(c,o,t)=>arRep(18,i=>{sN(c,o,t+Math.random()*.6,.05,.20,'bandpass',900+Math.random()*1200,500,2.2)})),
 roll:arV('roll',.3,(c,o,t)=>{sN(c,o,t,.42,.32,'lowpass',190,120);sN(c,o,t,.42,.08,'highpass',3200,2200)}),
 legs:arV('legs',.06,(c,o,t)=>{arTik(c,o,t,900,.10);arTik(c,o,t+.05,760,.08)}),
 sunup:arV('sunup',.5,(c,o,t)=>{mBell(c,o,t,57,.14);mBell(c,o,t+.02,64,.09);sO(c,o,t,1,.12,'triangle',170,520)}),
 whine:arV('whine',.5,(c,o,t)=>{sO(c,o,t,.85,.16,'sawtooth',110,620);sN(c,o,t,.85,.18,'bandpass',500,3400,3);arRep(8,i=>arIce(c,o,t+i*.1,.09))}),
 pop:arV('pop',.4,(c,o,t)=>{arThud(c,o,t,.8,110);sN(c,o,t,.7,.5,'lowpass',2600,120);arRep(16,i=>arBone(c,o,t+.12+Math.random()*.8,.12))}),
 eye:arV('eye',.04,(c,o,t)=>{sN(c,o,t,.05,.16,'bandpass',1100,2300,5);sO(c,o,t+.01,.06,.12,'sine',260,520)}),
 eyex:arV('eyex',.04,(c,o,t)=>{sN(c,o,t,.06,.14,'bandpass',2100,700,5);sO(c,o,t,.07,.12,'sine',430,190)}),
 dread:arV('dread',.5,(c,o,t)=>{for(const m of[37,38,49])mChoir(c,o,t,m,2.6,.09);sO(c,o,t,2.6,.20,'sine',41,36)}),
 halo:arV('halo',.4,(c,o,t)=>{arClank(c,o,t,.30,520);arRep(7,i=>arClank(c,o,t+.5+[0,.2,.36,.48,.57,.64,.69][i],.13,600))}),
 snore:arV('snore',.5,(c,o,t)=>{sN(c,o,t,1.0,.26,'lowpass',120,420);sO(c,o,t,.9,.20,'sawtooth',34,46);sN(c,o,t+1.0,.5,.10,'lowpass',500,140)}),
 stone:arV('stone',.4,(c,o,t)=>{sN(c,o,t,1.3,.40,'lowpass',260,700);arRep(9,i=>arThud(c,o,t+i*.12,.16,120));arRoar(c,o,t+.35,1.6,72,33,.42)}),
 petr:arV('petr',.4,(c,o,t)=>arRep(20,i=>sN(c,o,t+i*.045,.05,.16,'bandpass',700+Math.random()*1500,400,3))),
 rock:arV('rock',.06,(c,o,t)=>{arThud(c,o,t,.5,70+Math.random()*50);sN(c,o,t,.3,.26,'bandpass',480,180,1.6)}),
 lock:arV('lock',.1,(c,o,t)=>{arClank(c,o,t,.26,520);arClank(c,o,t+.10,.18,390);arThud(c,o,t+.22,.2,130)}),
 door:arV('door',.4,(c,o,t)=>{arThud(c,o,t,.36,62);for(const m of[41,48])mChoir(c,o,t+.2,m,1.5,.08)}),
 keyin:arV('keyin',.2,(c,o,t)=>{sN(c,o,t,.16,.18,'bandpass',2600,1800,4);arClank(c,o,t+.14,.2,880)}),
 turn:arV('turn',.3,(c,o,t)=>{arRep(3,i=>arTik(c,o,t+i*.11,520-i*50,.32,.09));arClank(c,o,t+.36,.34,210);arThud(c,o,t+.37,.3,90)}),
 ding:arV('ding',.3,(c,o,t)=>arRep(5,i=>arClank(c,o,t+[0,.18,.31,.40,.46][i],.20*Math.pow(.7,i),1500))),
 fall2:arV('fall2',.2,(c,o,t)=>{arThud(c,o,t,.5,84);arClank(c,o,t+.02,.16,260);arRep(6,i=>arTik(c,o,t+.05+Math.random()*.25,1500,.06))}),
 shim:arV('shim',.4,(c,o,t)=>arRep(10,i=>sO(c,o,t+i*.07,.7,.035,'sine',1200+i*170,1210+i*170))),
 crk:arV('crk',.06,(c,o,t)=>{sN(c,o,t,.05,.34,'highpass',2800,5200);arGlas(c,o,t+.02,.07)}),
 brk:arV('brk',.08,(c,o,t)=>{sN(c,o,t,.28,.34,'highpass',2600,5200);arRep(8,i=>arGlas(c,o,t+.02+Math.random()*.45,.06))}),
 shat:arV('shat',.5,(c,o,t)=>{sN(c,o,t,.5,.5,'highpass',1800,5000);arThud(c,o,t,.4,150);arRep(26,i=>arGlas(c,o,t+.03+Math.pow(Math.random(),1.5)*1.7,.055))})};
/* --- хто як виходить. E секунд; ev: що коли стається; d малює, коли звичайного боса ще нема; o.x,o.y місце боса --- */
const arH=(x,y,k)=>hash(x*7.13+k,y*3.7+k*1.9);
const arG=(a,b,rx,ry,c,al)=>{g.globalAlpha=al==null?1:al;g.fillStyle=c;g.beginPath();g.ellipse(a,b,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);g.fill();g.globalAlpha=1};
// рвана пляма на землі: ополонка, калюжа, яма
const arBlob=(a,b,rx,ry,c,sd,q)=>{g.fillStyle=c;g.beginPath();const n=18;for(let i=0;i<n;i++){const w=i/n*TAU,r=1+(hash(i,sd)-.5)*(q||.3);g.lineTo(Math.round(a+Math.cos(w)*rx*r),Math.round(b+Math.sin(w)*ry*r))}g.fill()};
// ополонка й калюжа: рахуються по пікселях зі шумом, як і плями в rich.js. q 0..1 наскільки розрослися, z 0..1 наскільки затягло кригою
const ARG={},arN2=(x,y)=>rnB(x,y);
function arGr(k,q,z){q=Math.round(q*14);z=Math.round((z||0)*12);if(q<1)return null;const id=k+q+'_'+z;if(ARG[id])return ARG[id];rnT();const W=248,H=124,c=cnv(W,H),x=c.getContext('2d'),I=x.createImageData(W,H),d=I.data,Q=q/14,Z=z/12,R=(k=='hole'?.66:.78)*Q;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=(i-W/2+.5)/(W/2),v=(j-H/2+.5)/(H/2),r=Math.hypot(u,v),w=Math.atan2(v,u),n=arN2(i*2.2+40,j*4.4+9),b=arN2(Math.cos(w)*46+200,Math.sin(w)*46+120),o=(j*W+i)*4;let C=0,a=255,l;
  if(k=='hole'){const e=R*(.90+.26*(b-.5))-r;// e>0 вода
   if(e>0){const th=Math.min(1,e*9);l=.35+n*.5;C=[8+10*l,20+22*l,34+30*l];if(e<.05&&v<0){C=[42+n*50,78+n*60,104+n*60]}/* зріз криги з дальнього боку */else if(e<.018)C=[120,160,186];
     if(Z>0){const g=R*(1-Z)*(.9+.5*(n-.5)),f=r-g;if(f>0){const s=.55+n*.7-(f<.03?.25:0)+(arN2(i*7,j*13)>.72?.16:0);C=[104*s+18,150*s+20,180*s+22];const cr=Math.abs(Math.sin(w*3.5+n*2.2))<.05&&r<R*.8;if(cr)C=[206,232,244]}}}
   else{const f=-e,ed=.05+.10*b;if(f<ed){const s=.62+.5*n+(v>0?.12:-.06)-(f<.012?.35:0);C=[196*s,220*s,236*s];a=f>ed*.6&&arN2(i*9,j*17)>.5?0:255}/* наламана крига */
    else{const k_=Math.abs(((w/TAU*9+b*.7)%1+1)%1-.5),L=.10+.16*b;if(k_<.018/(r+.1)*.5&&f<ed+L*Q){C=[30,48,72];a=170}else continue}}}
  else{const e=R*(.86+.46*(b-.5)+.10*(n-.5))-r;if(e<0)continue;const s=arN2(i*1.3+7,j*3.4+70),hl=s>.66&&s<.70;C=[46+40*n,82+52*n,108+56*n];a=e<.03?150:176;if(e<.022)C=[22,40,58];else if(e<.045&&v<0)C=[150,190,212];if(hl){C=[196,226,240];a=210}}
  d[o]=C[0];d[o+1]=C[1];d[o+2]=C[2];d[o+3]=a}
 x.putImageData(I,0,0);return ARG[id]=c}
const arGd=(k,a,b,q,z)=>{const c=arGr(k,q,z);if(c)g.drawImage(c,a-c.width/2|0,b-c.height/2|0)};
const arFlame=(x,y,q,lit,c,p)=>{const[a,b]=iso(x,y);if(a<-60||a>LW+60||b<-60||b>LH+90)return;flame(a,b-20,6+10*q,T+x,8,p);lit(a,b-24,40+70*q,c||'#ff9a40')};
const AE={
 mb1:{E:3.3,ev:[[.75,()=>AS.creak()],[1.25,o=>{AS.mb1g();arB(o.x,o.y,60,12,['#5a4a30','#3a2c1c'],{r:.5,h:30,z1:10,t:.7})}],[1.9,o=>{AS.creak();arB(o.x,o.y,90,16,['#6a5434','#40301c','#54603a'],{r:.8,h:26,z1:20,t:.8})}],[2.35,()=>AS.axe()],[2.75,o=>{ring(o.x,o.y,2.6,'#8a7a50',.5);arB(o.x,o.y,4,18,'#5a4a34',{r:.6,v:2.4,z1:46});AS.kstep()}]],
  d(t,o,a,b,lit){arP('mb1','ent',arI('mb1','ent',t,.8,3),o.x,o.y,1);if(t>1.2)lit(a,b-70,60*arS(1.2,1.6,t),'#c8e050')}},
 mb2:{E:3.2,ev:[[.35,()=>AS.bones()],[2.2,()=>AS.soul()],[2.35,o=>arB(o.x,o.y,50,18,['#3affb0','#a8ffe0'],{r:.5,h:30,v:1,z0:30,z1:80})]],
  st(o,dt,t){if(t>.2&&t<1.9&&arR(dt,30)){const w=rnd(0,TAU),r=rnd(2.4,4.4);fx.push({k:'p',x:o.x+Math.cos(w)*r,y:o.y+Math.sin(w)*r,z:rnd(2,14),vx:-Math.cos(w)*r*1.7,vy:-Math.sin(w)*r*1.7,vz:rnd(50,90),c:pick(['#d8ccb0','#a89c80','#8a7e64']),t:.55,b:3})}},
  d(t,o,a,b,lit){arP('mb2','ent',arI('mb2','ent',t,.25,2.7),o.x,o.y,1);lit(a,b-60,30+60*arS(2,2.5,t),'#3affb0')}},
 // король спить на троні; вогні спалахують ряд за рядом, він устає й сам сходить до гостя
 king:{E:4.7,f(t,o){const q=arS(2.15,4.15,t);const w=arTrn();return[w.x,mix(w.y+1,o.y,q)]},ev:[[.5,()=>AS.fire()],[.75,()=>AS.fire()],[1,()=>AS.fire()],[1.25,()=>{AS.fire();AS.kup()}],[4.25,()=>AS.kstep()]],
  st(o,dt,t){if(t>2.2&&t<4.15){const n=(t-2.2)*2.6|0;if(n!=o.sn){o.sn=n;AS.kstep()}}},
  d(t,o,a,b,lit){const{x:X,y:Y}=arTrn();for(let i=0;i<4;i++){const q=arS(.45+i*.25,.75+i*.25,t);if(q>0)for(const s of[-1,1])arBr(X+s*2.6,Y+2.2+i*2.6,q,lit)}
   if(t<2.2){const[c,e]=iso(X,Y);lit(c,e-60,110,'#7a6e60');lit(c,e-70,70*arS(1.1,1.5,t),'#ff5a6a');arP('king',t<1.15?'sit':'ent',t<1.15?(t*2.4|0)%arN('king','sit'):arI('king','ent',t,1.15,2.2),X,Y,0)}
   else{const q=arS(2.15,4.15,t),y=mix(Y+1.1,o.y,q),w=t<4.15?['walk',(t*9|0)%8]:['idle',0],[c,e]=iso(X,y);shd(X,y,1);lit(c,e-105,135,'#7a6e60');lit(c,e-45,125,'#5a5046');sprite('king',w[0],w[1],t<4.15?dirOf(0,1):o.dir,X,y,{})}return 1}},
 // спершу якір, потім капітан: іде по власному ланцюгу
 grimar:{E:3.9,ev:[[.35,()=>AS.whirl()],[.95,o=>{AS.anch();ring(o.x,o.y+.6,2.4,'#bfe6ff',.45);arB(o.x,o.y+.6,4,34,['#e8f6ff','#9ac8e8','#5a88b0'],{r:.4,v:4.4,z0:30,z1:130,b:3})}],[3.12,o=>{AS.rip();arB(o.x,o.y+.6,4,26,['#e8f6ff','#9ac8e8'],{r:.4,v:3,z0:40,z1:120,b:3})}]],
  st(o,dt,t){if(t>1.2&&t<2.6){const n=t*3.4|0;if(n!=o.sn){o.sn=n;AS.chain()}}if(t<2.6&&arR(dt,24))fx.push({k:'p',x:o.x+rnd(-3,3),y:o.y-rnd(3,8),z:rnd(4,30),vx:rnd(-.4,.4),vy:rnd(.3,1),vz:rnd(20,40),c:'#a8bccc',t:rnd(.6,1.1),b:3})},
  d(t,o,a,b,lit){const k='grimar',ax=-38,ay=19,[c0,e0]=[a+ax,b+ay];// де впав якір
   const y=o.y-7.4*(1-arS(1.05,2.55,t)),[u,v]=iso(o.x,y);
   if(t<.95){const q=clamp((t-.25)/.7,0,1);if(q>0){arG(c0,e0,26*q,12*q,'#04080e',.45*q);const w=1-q;arP(k,'anf',(t*22|0)%8,o.x,o.y,1,{dx:ax+w*330,dy:ay-w*165-Math.sin(q*PI)*120+40*w});arCh(u,v-70,c0+w*330,e0-w*165-Math.sin(q*PI)*120-50)}return 1}
   const im=arI(k,'ent',t,2.62,3.8);
   if(t<2.62){const al=arS(1,1.7,t);arP(k,'ans',0,o.x,o.y,1,{dx:ax,dy:ay});lit(c0,e0-20,60,'#8ac8f0');arCh(u-16,v-78,c0+30,e0-84,6);if(al>0){g.globalAlpha=al;shd(o.x,y,1);arP(k,'hau',(t*8|0)%6,o.x,y,1,{a:al});g.globalAlpha=1;lit(u,v-60,120*al,'#6a88a0')}}
   else arP(k,'ent',im,o.x,o.y,1);
   if(!GF.l){for(let i=0;i<3;i++){const q=glow(150,'#7a94a8');g.globalAlpha=.22*(1-arS(2.4,3.6,t));g.drawImage(q,u-150+Math.sin(T*.5+i*2)*60|0,v-150+i*22|0)}g.globalAlpha=1}}},
 // безголовий стоїть на колінах, дзвін падає йому на плечі
 mord:{E:3.7,ev:[[1.15,o=>{AS.bell();for(let i=0;i<3;i++)later(i*.16,()=>ring(o.x,o.y,3+i*2.4,'#ffe0a0',.8));arB(o.x,o.y,90,30,['#ffffff','#d8e8f4'],{r:.6,v:2.6,z0:-10,z1:50,b:3})}],[2.95,o=>{AS.bell2();ring(o.x,o.y,4,'#ffe0a0',.7)}]],
  d(t,o,a,b,lit){const k='mord';if(t<1.15){arP(k,'bow',(t*4|0)%3,o.x,o.y,1);const q=clamp((t-.55)/.6,0,1);if(q>0)arP(k,'bel',0,o.x,o.y,1,{dx:-26,dy:15-49-360*(1-q*q)});lit(a,b-40,90,'#5a6a80')}else{arP(k,'ent',arI(k,'ent',t,1.15,3.4),o.x,o.y,1);lit(a,b-90,110*arS(1.3,1.8,t),'#6ad0ff')}}},
 stuj:{E:3.1,ev:[[.1,()=>AS.gale()],[2.1,o=>{ring(o.x,o.y,4,'#dff2ff',.7);AS.icef();arB(o.x,o.y,60,24,['#ffffff','#bfe0f4'],{r:.5,v:4,z0:0,z1:60,h:30})}]],
  st(o,dt,t){if(t<2.3)for(let i=arQ(3);i--;)if(Math.random()<dt*30){const w=T*7+i*2.1,z=rnd(0,130),r=(.5+z/110)*(1.2-.4*arS(0,2,t));fx.push({k:'p',x:o.x+Math.cos(w)*r,y:o.y+Math.sin(w)*r,z,vx:-Math.sin(w)*6,vy:Math.cos(w)*6,vz:rnd(60,110),c:pick(['#ffffff','#d8e8f4','#a8c4d8']),t:rnd(.3,.5),b:rnd(2,4)|0})}},
  d(t,o,a,b,lit){if(t>.35)arP('stuj','ent',arI('stuj','ent',t,.35,2.7),o.x,o.y,1,{dy:-2*Math.sin(T*3)*arS(2,2.7,t)|0});lit(a,b-60,110,'#a8d0f0')}},
 // здалеку одним стрибком
 toad:{E:2.8,ev:[[.05,()=>AS.kva()],[1.3,o=>{AS.land();ring(o.x,o.y,5,'#b08a50',.6);ring(o.x,o.y,3,'#e0c080',.4);arB(o.x,o.y,3,44,['#6a5230','#8a7040','#4a4424'],{r:1.3,v:5,z0:20,z1:90,b:3})}],[2.2,()=>AS.kva()]],
  d(t,o,a,b,lit){const k='toad';if(t<1.3){const q=clamp((t-.35)/.95,0,1);if(q<=0)return;const y=o.y-15*(1-q),z=Math.sin(q*PI)*190+(1-q)*60,[c,e]=iso(o.x,y);arG(a,b,20+44*q,9+20*q,'#060804',.15+.4*q);arP(k,'air',q<.5?0:1,o.x,y,1,{dy:-z});lit(c,e-z-40,120,'#7a6e50')}else{shd(o.x,o.y,2);arP(k,'ent',arI(k,'ent',t,1.3,2.25),o.x,o.y,1);lit(a,b-60,130,'#8a7a50')}}},
 blekota:{E:3.7,ev:[[.1,()=>AS.dig()],[.55,o=>{AS.bud();arB(o.x,o.y,2,20,['#4a3020','#6a4a30'],{r:.8,v:1.6,z1:50})}],[2,o=>arB(o.x,o.y,60,26,['#ffb0a0','#ff8a60','#ffe0c0'],{r:.7,v:2.2,z0:20,z1:90,h:20,t:.9})],[2.9,()=>{AS.bird();later(.25,()=>AS.bird())}]],
  d(t,o,a,b,lit){arP('blekota','ent',arI('blekota','ent',t,.4,3.4),o.x,o.y,1);lit(a,b-50,60+60*arS(1.7,2.5,t),'#ff9a60')}},
 // горб біжить по колу під землею, тоді він виривається посередині
 poloz:{E:3.6,f(t,o){return t<1.75?arMd(o,t):[o.x,o.y]},ev:[[1.95,o=>{AS.burst();ring(o.x,o.y,5,'#ff8a30',.6);arB(o.x,o.y,6,60,['#4a3020','#6a4a30','#2c1c14'],{r:.8,v:4.4,z0:60,z1:190,b:4,t:.8});arB(o.x,o.y,10,20,['#ff9a34','#ffd070'],{r:.5,v:3,z0:80,z1:180})}]],
  st(o,dt,t){if(t>.1&&t<1.9){const[x,y]=arMd(o,t),n=t*3|0;if(n!=o.sn){o.sn=n;AS.dig()}arB(x,y,2,2,['#5a3c26','#3a261a','#7a5434'],{r:.5,v:1.2,z0:20,z1:70,b:3});(o.tr=o.tr||[]).push([x,y])}},
  d(t,o,a,b,lit){const n=(o.tr||[]).length;for(let i=0;i<n;i+=3){const[c,e]=iso(...o.tr[i]),q=1-arS(2.4,3.5,t);if(q>0){g.globalAlpha=.6*q;arBlob(c,e,17,7,'#1c120c',i,.5);g.globalAlpha=1}}
   if(t<1.95&&t>.1){const[c,e]=iso(...arMd(o,t)),h=17+3*Math.sin(t*30);arG(c,e,31,13,'#1a100a',.7);arBlob(c,e-h*.35,26,h*.75,'#4a3020',3,.25);arBlob(c-5,e-h*.6,15,h*.4,'#6e4a2e',5,.3);for(let i=0;i<4;i++){g.fillStyle='#ff9a34';g.fillRect(c-12+i*7|0,e-h*.4+hash(i,2)*6|0,3,1)}lit(c,e-8,46,'#ff8a30')}
   if(t>=1.95){const q=1-arS(2.6,3.5,t);if(q>0){g.globalAlpha=q;arBlob(a,b,58,26,'#140c08',9,.3);g.globalAlpha=1}shd(o.x,o.y,1.6);arP('poloz','ent',arI('poloz','ent',t,1.95,3.3),o.x,o.y,1);lit(a,b-60,130,'#ff9a50')}}},
 // котить сонце задом наперед, як справжній гнойовик, тоді розвертається
 scarab:{E:3.3,f(t,o){return[o.x,o.y-10*(1-clamp(t/1.9,0,1))]},ev:[[2.45,o=>{AS.sunup();ring(o.x,o.y,5,'#ffb050',.7);arB(o.x,o.y,60,24,['#ffd070','#ff9a40'],{r:.8,v:3,z0:20,z1:90,h:20})}]],
  st(o,dt,t){if(t<1.95){const y=o.y-10*(1-clamp(t/1.9,0,1)),n=t*3.2|0;if(n!=o.sn){o.sn=n;AS.roll();AS.legs()}arB(o.x,y,2,2,['#c8a068','#a07c4c'],{r:1.1,v:1,z0:8,z1:44,b:3})}},
  d(t,o,a,b,lit){const y=o.y-10*(1-clamp(t/1.9,0,1)),[c,e]=iso(o.x,y);for(let i=0;i<14;i++){const z=o.y-10+i*.75;if(z>y)break;const[p,q]=iso(o.x+(i&1?.5:-.5),z);arG(p,q,13,5,'#5a4020',.35*(1-arS(2.6,3.3,t)))}
   const w=t<1.95?['walk',(t*9|0)%8,7]:t<2.12?['idle',0,0]:t<2.3?['idle',0,1]:t<3.05?['cast',clamp((t-2.3)/.75*7|0,0,6),2]:['idle',0,o.dir];shd(o.x,y,2);lit(c,e-70,150,'#ffb060');lit(c,e-30,110,'#7a5a38');sprite('scarab',w[0],w[1],w[2],o.x,y,{});return 1}},
 // темно; очі розплющуються по одному, тоді видно її
 blind:{E:3.7,dk(t){return .93*arS(.1,.5,t)*(1-arS(2.5,3.4,t))},ev:[[.05,()=>AS.dread()]],
  st(o,dt,t){const n=arI('blind','eye',t,.55,2.3);if(t>.6&&n!=o.sn){o.sn=n;AS.eye()}},
  ov(t,o){const[a,b]=iso(o.x,o.y);if(t<2.3){const bl=t>1.9&&t<1.98;if(!bl&&t>.55)arP('blind','eye',arI('blind','eye',t,.55,2.2),o.x,o.y,1)}else if(t<3.4){arP('blind','ent',arI('blind','ent',t,2.3,3.3),o.x,o.y,1)}},
  d(t,o,a,b,lit){if(t>=2.3)arP('blind','ent',arI('blind','ent',t,2.3,3.3),o.x,o.y,1);lit(a,b-90,100*arS(2.3,3.2,t),'#ff6a5a')}},
 // спить під піском, доки не почує кроків
 keeper:{E:4,ev:[[.1,()=>AS.snore()],[1.75,()=>AS.petr()],[2.1,o=>{AS.stone();ring(o.x,o.y,5,'#d8b070',.7);arB(o.x,o.y,20,54,['#c8a068','#e0c080','#a07c4c'],{r:1.8,v:3.4,z0:20,z1:110,h:20,b:3,t:.9})}]],
  st(o,dt,t){if(t>1&&t<1.6)arB(o.x-.9,o.y+1.5,8,1,'#d8b47a',{r:.1,v:.4,vy:1.6,z1:16});if(t>2.1&&t<3.2)arB(o.x,o.y,70,2,['#c8a068','#e0c080'],{r:1.8,v:.5,z1:4,h:30,b:3})},
  d(t,o,a,b,lit){const N=arN('keeper','ent'),h=N*.42|0;arP('keeper','ent',t<1.7?(t/1.7*h|0):h+clamp((t-1.7)/1.9*(N-h)|0,0,N-h-1),o.x,o.y,1);lit(a,b-60,150,'#b08a58');if(t>2)lit(a,b-100,70*arS(2,2.4,t),'#ff6a5a')}},
 klu:{E:4.1,ev:[[.55,()=>AS.lock()],[.95,()=>AS.lock()],[1.35,()=>AS.lock()],[1.85,()=>{AS.door();vCreak(1.3,.09,92)}],[3.2,()=>AS.kstep()],[3.55,o=>{AS.dig();arB(o.x,o.y-.95,2,22,['#3a3444','#6a5a70'],{r:.9,v:1.4,z1:44})}]],
  d(t,o,a,b,lit){const k='klu';if(t<.4){g.globalAlpha=1;arL(k,'door',0,o.x,o.y,1,1-arS(0,.4,t),ARK)}else if(t<1.8)arP(k,'door',arI(k,'door',t,.5,1.7),o.x,o.y,1);else if(t<3.45)arP(k,'ent',arI(k,'ent',t,1.8,3.4),o.x,o.y,1);else{arL(k,'emp',0,o.x,o.y,1,arS(3.45,4.05,t),ARK);shd(o.x,o.y,1.2);sprite(k,'idle',0,o.dir,o.x,o.y,{})}lit(a,b-70,140,'#7a6e60');lit(a,b-90,60,'#ff6a70')}},
 mirk:{E:3.9,ev:[[.05,()=>AS.shim()],[.95,()=>AS.brk()],[1.25,()=>AS.brk()],[1.55,()=>AS.brk()],[1.85,()=>AS.brk()],[2,()=>AS.shim()],[3.2,()=>AS.brk()]],
  d(t,o,a,b,lit){const k='mirk',P_=[[-3.6,-.4],[3.6,-.4],[-2,-2.6],[2,-2.6]];
   P_.map((p,i)=>[p[0]+p[1],p,i]).sort((u,v)=>u[0]-v[0]).forEach(([,p,i])=>{const c=.95+i*.3,x=o.x+p[0],y=o.y+p[1],q=arS(i*.06,.5+i*.06,t);if(t<c)arP(k,'mir',0,x,y,1,{a:q});else arP(k,'brk',arI(k,'brk',t,c,c+.65),x,y,1,{a:1-arS(3.2,3.9,t)});const[u,v]=iso(x,y);lit(u,v-50,50*q,'#8ab8e0')});
   if(t<1.95){const q=arS(.3,.8,t),dx=60,dy=-30;arP(k,'mir',0,o.x,o.y,1,{a:q,dx,dy})}else if(t<3.2)arP(k,'ent',arI(k,'ent',t,1.95,3.15),o.x,o.y,1);else{arP(k,'brk',arI(k,'brk',t,3.2,3.75),o.x,o.y,1,{dx:60,dy:-30,a:1-arS(3.55,3.9,t)});shd(o.x,o.y,1);sprite(k,'idle',0,o.dir,o.x,o.y,{})}lit(a,b-80,140,'#8a9ab0')}}};
const arTrn=()=>M.obj.find(o=>o.k=='throne')||{x:74.5,y:58.5};
// високий трон із того ж рендера, що й сам король
function arThr(e){if(!ARS.king||!ARS.king.c)return 0;const[a,b]=iso(e.x,e.y);if(a<-120||a>LW+120||b<-20||b>LH+240)return 1;arP('king','thr',0,e.x,e.y,0);return 1}
const arMd=(o,t)=>{const q=clamp((t-.1)/1.75,0,1),w=-2.2+q*5.4,r=6.4*(1-Math.pow(q,3));return[o.x+Math.cos(w)*r,o.y+Math.sin(w)*r*.9]};
// ланцюг провисає між двома точками екрана
function arCh(x0,y0,x1,y1,s){const l=Math.hypot(x1-x0,y1-y0),n=Math.min(70,l/6|0);for(let i=0;i<=n;i++){const q=i/n,x=x0+(x1-x0)*q|0,y=y0+(y1-y0)*q+Math.sin(q*PI)*(s||14)|0;g.fillStyle='#160c08';g.fillRect(x-2,y-2,i&1?5:4,i&1?4:5);g.fillStyle=i&1?'#8a5438':'#b8764c';g.fillRect(x-1,y-1,i&1?3:2,i&1?2:3)}}
// жаровня біля килима
function arBr(x,y,q,lit){const[a,b]=iso(x,y);if(a<-60||a>LW+60||b<-20||b>LH+90)return;arG(a,b,11,5,'#000',.45);g.fillStyle='#120e10';g.fillRect(a-2|0,b-22|0,5,22);g.fillRect(a-10|0,b-29|0,21,9);g.fillStyle='#4a3c34';g.fillRect(a-1|0,b-21|0,2,20);g.fillRect(a-9|0,b-28|0,19,5);g.fillStyle='#8a6a40';g.fillRect(a-9|0,b-28|0,19,1);if(q>.02){flame(a,b-26,5+11*q,T+x*3,9);lit(a,b-34,40+90*q,'#ff8a3a')}}
/* --- хто як помирає. D секунд до останнього кадру; c.age іде сам --- */
const AF={
 mb1:{D:3.5,a:.1,ev:[[.75,()=>AS.axe()],[1.15,()=>{AS.creak();AS.mb1g()}],[2.1,o=>{AS.leaf();arB(o.x,o.y,120,20,['#7a9a44','#9ab85a','#efe8d6'],{r:1,h:26,v:1,z1:20,t:1})}]],st(o,dt,t){if(t>2.6&&arR(dt,2.2))arB(o.x,o.y,120,1,['#efe8d6','#efe8d6','#8aa850'],{r:1.2,h:22,v:.5,z1:0,t:1.1})},l:'#5a6834'},
 mb2:{D:3.1,ev:[[.3,()=>AS.bone1()],[.55,()=>AS.bone1()],[.8,()=>AS.bone1()],[1.05,()=>AS.bone1()],[1.3,()=>AS.bone1()],[1.55,()=>AS.bone1()],[1.75,()=>AS.soul()],[1.95,()=>AS.heap()],[2.6,()=>AS.crown()]],st(o,dt,t){if(t>.9&&t<3.6&&arR(dt,10)){const a=rnd(0,TAU);fx.push({k:'sp',x:o.x+Math.cos(a)*rnd(0,1),y:o.y+Math.sin(a)*rnd(0,1),z:rnd(10,40),t:1.5,m:1.5,c:'#3affb0',w:rnd(0,TAU)})}},l:'#1c6a50'},
 king:{D:3.7,ev:[[.35,()=>{AS.kstep();AS.kfin()}],[1.05,()=>AS.crown()]],st(o,dt,t){if(t>1.3&&t<3.5&&arR(dt,40))fx.push({k:'sp',x:o.x+rnd(-.7,.7),y:o.y+rnd(-.7,.7),z:mix(120,14,arS(1.2,3.3,t)),t:rnd(.8,1.5),m:1.5,c:pick(['#ffb050','#ff7a2a','#8a8078']),w:rnd(0,TAU)})},l:'#7a4626'},
 grimar:{D:4.2,g(t,o,a,b){arGd('hole',a,b+3,arS(.1,.9,t),arS(3.1,4.2,t))},
  ev:[[.12,o=>{AS.anch();arB(o.x,o.y,3,30,['#e8f6ff','#9ac8e8'],{r:1.2,v:3,z0:30,z1:100,b:3})}],[.6,o=>{AS.water();arB(o.x,o.y,4,20,['#9ac8e8','#5a88b0'],{r:.6,v:2,z0:40,z1:110})}],[1.15,()=>AS.ship()],[1.9,()=>AS.water()],[3.25,()=>AS.icef()]],st(o,dt,t){if(t>2&&t<3.4&&arR(dt,14))arB(o.x,o.y,2,1,'#cfe6f4',{r:.5,v:.3,z0:10,z1:34,t:.3})},l:'#3a5e78'},
 // дитячі сліди сходяться до нього з усіх боків
 mord:{D:4,ev:[[.4,()=>{AS.fall2()}],[2.75,o=>{AS.bell2();ring(o.x,o.y,2.6,'#ffe0a0',.6);arB(o.x,o.y,4,26,['#ffffff','#d8e8f4'],{r:.8,v:2.4,z0:10,z1:50,b:3})}]],
  st(o,dt,t){const n=t>.3&&t<2.6?(t-.3)*7|0:-1;if(n>=0&&n!=o.sn){o.sn=n;AS.snow1();if(n%2==0)AS.kids()}},
  g(t,o){for(let j=0;j<7;j++){const w=j/7*TAU+.5+hash(j,3)*.5,t0=.25+hash(j,9)*.55,L=9;for(let i=0;i<L;i++){const q=t-t0-i*.19;if(q<0)break;const r=5.6-i*.5,z=w+Math.sin(i*.6+j)*.10,s=i&1?.13:-.13,[a,b]=iso(o.x+Math.cos(z)*r-Math.sin(z)*s,o.y+Math.sin(z)*r+Math.cos(z)*s);const ux=-(Math.cos(z)-Math.sin(z)),uy=-(Math.cos(z)+Math.sin(z))*.5,l=Math.hypot(ux,uy)||1,X=ux/l,Y=uy/l;g.globalAlpha=Math.min(1,q*6);for(const[k,w,h]of[[-2,3,2],[0,3,2],[2,4,3]]){const p=Math.round(a+X*k),m=Math.round(b+Y*k);g.fillStyle='rgba(240,248,255,.5)';g.fillRect(p-(w>>1),m,w,h);g.fillStyle='rgba(26,38,62,.62)';g.fillRect(p-(w>>1),m-1,w,h)}}}g.globalAlpha=1},l:'#6a583a'},
 stuj:{D:3.4,ev:[[.05,()=>AS.gale2()],[2.7,()=>{AS.crk();later(.12,()=>AS.crk())}]],st(o,dt,t){const n=t>.8?(t*(t<3?5:1.2))|0:0;if(n&&n!=o.sn&&t<6){o.sn=n;AS.drip();arB(o.x+rnd(-.7,.7),o.y+rnd(-.5,.5),t<2?50:3,2,'#bfe0f4',{r:.1,v:.4,z1:26,t:.4})}if(t<2.4&&arR(dt,14))arB(o.x,o.y,60,1,['#ffffff','#a8c4d8'],{r:.7,h:50,v:.6,z1:0,t:.8})},
  g(t,o,a,b){arGd('pud',a,b,arS(.7,3.2,t))},l:'#4a6878'},
 // видихає всіх, кого ковтнув; хати стоять цілі, і в них світиться
 toad:{D:3.8,ev:[[.05,()=>AS.kva()],[.95,()=>AS.hiss()],[2.9,()=>AS.home()]],st(o,dt,t){if(t>.95&&t<3.1&&(o.wp=(o.wp||0)+dt)>.13){o.wp=0;const s=o.fl?1:0;fx.push({k:'sp',x:o.x+(s?0:1.4)+rnd(-.4,.4),y:o.y+(s?1.5:.2)+rnd(-.3,.3),z:rnd(18,30),t:rnd(1.8,2.8),m:2.8,c:'#ffe08a',w:rnd(0,TAU),big:1})}if(t>3.4&&arR(dt,3))fx.push({k:'sp',x:o.x+.2,y:o.y-.6,z:150,t:1.6,m:1.6,c:'#8a8480',w:rnd(0,TAU)})},l:'#6a5430'},
 blekota:{D:3.5,ev:[[.05,()=>AS.wilt()],[1.75,o=>{AS.keyin();for(let i=0;i<3;i++)later(i*.28,()=>{AS.bird();fx.push({k:'sp',x:o.x+.4,y:o.y-.8,z:110,t:3.4,m:3.4,c:'#ffc060',w:i*2.1,big:2})})}],[2,()=>AS.bone1()]],st(o,dt,t){if(t<2.6&&arR(dt,12))arB(o.x,o.y,120,1,['#c8b0a0','#8a5a48','#6d5040'],{r:.6,h:20,v:.9,z1:4,t:1})},l:'#6a3e28'},
 poloz:{D:3.7,ev:[[.1,()=>AS.burn()],[2.35,()=>AS.coal()],[2.7,()=>AS.coal()]],st(o,dt,t){if(t>.3&&t<3&&arR(dt,42))fx.push({k:'sp',x:o.x+rnd(-1.3,1.3),y:o.y+rnd(-1.1,1.1),z:rnd(10,60),t:rnd(.8,1.6),m:1.6,c:pick(['#ffb050','#ff7a2a','#ffe0a0']),w:rnd(0,TAU)});if(t>2.6&&t<8&&arR(dt,5))fx.push({k:'sp',x:o.x+rnd(-1,1),y:o.y+rnd(-.8,.8),z:10,t:1.8,m:1.8,c:'#6a6460',w:rnd(0,TAU)})},l:'#7a3a16'},
 // сонце лопає, і на мить темніє вся арена
 scarab:{D:3.1,dk:t=>.62*arS(1,1.4,t)*(1-arS(2.4,3.4,t)),ev:[[.05,()=>AS.whine()],[.86,o=>{AS.pop();flash=Math.max(flash,.3);ring(o.x,o.y-1,6,'#ffd070',.7);arB(o.x,o.y-1,70,60,['#ffe0a0','#ffb050','#ff7a3a'],{r:.8,h:30,v:6,z0:-10,z1:130,b:3,t:.7})}],[1.65,()=>AS.rock()],[2.2,()=>AS.legs()],[2.45,()=>AS.legs()],[2.75,()=>AS.legs()]],gl(t,o,a,b,lit){const q=arS(0,.8,t)*(1-arS(.86,1.2,t));if(q>0){lit(a+(o.fl?20:-20),b-95,60+150*q,'#ffd080');if(!GF.l&&!calm){g.globalCompositeOperation='lighter';g.globalAlpha=.5*q;const z=glow(110,'#ffb060');g.drawImage(z,a+(o.fl?44:-44)-110|0,b-88-77|0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}},l:'#7a4826'},
 blind:{D:3.9,dk:t=>.72*arS(.2,1.9,t)*(1-arS(2.6,3.9,t)),ov(t,o,c){arCq(c,.35+.65*arS(2.4,3.6,t))},ev:[[.05,()=>AS.dread()],[2.55,()=>AS.halo()]],st(o,dt,t){const n=t>.1&&t<2?(t-.1)*5.8|0:-1;if(n>=0&&n!=o.sn){o.sn=n;AS.eyex()}},l:'#5a2c2a'},
 // камінь до каменя: єдиний, від кого лишаються брили
 keeper:{D:3.4,ev:[[.05,()=>AS.petr()],[.5,()=>AS.petr()],...[1.1,1.45,1.8,2,2.2,2.45,2.7,2.95].map((q,i)=>[q,o=>{AS.rock();arB(o.x+[1.6,-1.6,.9,-.9,0,.4,-.4,0][i],o.y+[-.6,-.6,-.4,-.4,0,.9,.9,1.4][i],4,i>5?18:11,['#a89a88','#7a6e60','#c8b898'],{r:.6,v:2,z0:10,z1:56,b:3})}])],l:'#54483a'},
 klu:{D:3.8,ev:[[.55,()=>AS.keyin()],[1.05,()=>AS.turn()],[1.55,()=>vCreak(1,.10,84)],[2.05,()=>AS.ding()],[3.35,o=>{AS.fall2();arB(o.x,o.y,3,24,['#6a5a50','#8a7a68'],{r:1.6,v:1.6,z1:40})}],[3.55,()=>AS.fall2()]],l:'#6a4a44'},
 mirk:{D:2.7,ev:[[.18,()=>AS.crk()],[.3,()=>AS.crk()],[.42,()=>AS.crk()],[.55,()=>AS.crk()],[.76,o=>{AS.shat();ring(o.x,o.y,4,'#dff2ff',.5);arB(o.x,o.y,70,36,['#ffffff','#bfe0f4','#ff9a9a'],{r:.6,h:40,v:4,z0:-10,z1:70})}]],l:'#46586a'}};
// мертве тіло: c.bx {k,fl,x,y}
function arDie(e){const k=e.k,s=ARS[k];if(e!==boss||!AF[k]||self.BOT||DEMO||S.tw!=2||!s||!s.c)return 0;return{k,fl:[3,4,5].includes(e.dir)?1:0,x:e.x,y:e.y,n:0,F:AF[k]}}
function arEv(o,E,t){while(o.n<E.length&&t>=E[o.n][0])E[o.n++][1](o)}
const arCq=(c,al)=>{const o=c.bx,F=o.F;arP(o.k,'fin',arI(o.k,'fin',c.age,F.a||.05,F.D),o.x,o.y,o.fl,al<1?{a:al}:0)};
function arCorp(c,lit){const o=c.bx,[a,b]=iso(o.x,o.y);if(!ARS[o.k]||!ARS[o.k].c)return 0;if(a<-260||a>LW+260||b<-60||b>LH+330)return 1;const F=o.F,t=c.age,q=1-.55*arS(F.D,F.D+2,t);if(F.g)F.g(t,o,a,b);arCq(c,1);if(F.gl)F.gl(t,o,a,b,lit);lit(a,b-60,140*q,'#544c42');lit(a,b-30,84*q,F.l);return 1}
// поки він помирає, портал ще не світиться
const arBusy=()=>corp.some(c=>c.bx&&c.age<c.bx.F.D+.2);
// світлячок душі, жарина чи дим: пливе вгору, хитаючись
function arSp(f,lit){const[a,b]=iso(f.x,f.y),q=1-f.t/f.m,u=f.m-f.t,x=a+Math.sin(f.w+u*2.6)*(8+u*(f.big>1?26:7)),y=b-f.z-u*(f.big?34:26)-(f.big>1?u*u*9:0),s=f.big?3:2;if(x<0||x>LW||y<0||y>LH)return;g.globalAlpha=Math.min(1,u*5)*(1-q*q);g.fillStyle=f.c;g.fillRect(x-s/2|0,y-s/2|0,s,s);if(f.big){g.fillStyle='#fff';g.fillRect(x|0,y|0,1,1);if(!GF.l){g.globalAlpha*=.4;const z=glow(12,f.c);g.drawImage(z,x-12|0,y-8|0)}lit(x,y,26*(1-q),f.c)}g.globalAlpha=1}
FXD.sp=(f,a,b,lit)=>arSp(f,lit);
/* --- хід --- */
const arVis=v=>{const b=$('arsk');if(b&&b.hidden==v)b.hidden=!v};
function arEnd(sk){const o=ARX;if(!o)return;ARX=null;ARDT=0;if(sk)ARD=0;gyCam=null;o.e.ar=0;arVis(false);if(P)P.inv=Math.max(P.inv,1);if(mode!='play'||!S||S.tw!=2)return;talkB();if(TK&&TK.e===o.e&&!sk)TK.z=1}
function arSkip(){if(ARX&&ARX.t>.12&&mode=='play'){SN.ui();arEnd(1)}}
function arBegin(){if(self.BOT||DEMO||!S||!S.a||S.tw!=2||S.a.bd||!P||P.hp<=0)return;const e=es.find(e=>e.d.boss),k=e&&e.k;if(!k||!AF[k])return;arOpen(k);if(S.a.tk||S.a.be||!AE[k]||e.st!='idle')return;ARX={e,k,t:-.75,w:0,n:0,x:e.x,y:e.y,dir:dirOf(P.x-e.x,P.y-e.y),D:AE[k],sn:-1};e.ar=1;P.goal=null;P.mv=0}
function arStep(dt){const o=ARX;if(!o)return;if(o.e.hp<=0||!es.includes(o.e)||S.tw!=2||P.hp<=0){ARX=null;gyCam=null;ARDT=0;arVis(false);return}
 if(o.t<0){o.t+=dt;if(o.t<0)return;if(!(ARS[o.k]||{}).c){o.w+=dt;o.t=-1e-6;if(o.w>1.8||(ARS[o.k]||{}).f)arEnd(1);return}S.a.be=1;for(const f of['walk','idle'])for(let i=0;i<8;i++)if(BS[o.k])later(i*.05,()=>ARX&&frame(o.k,f,f=='idle'?0:i,o.k=='scarab'&&f=='walk'?7:o.dir))}
 else o.t+=dt;
 const D=o.D,t=o.t;arVis(true);arEv(o,D.ev,t);if(!ARX)return;if(D.st)D.st(o,dt,t);ARDT=D.dk?D.dk(t):0;if(D.dk)ARD=ARDT;
 const k=arS(0,.8,t),[fx_,fy_]=D.f?D.f(t,o):[o.x,o.y],v=-74/16*k;gyCam=[(fx_-P.x)*.72*k+v,(fy_-P.y)*.72*k+v];if(t>=D.E)arEnd()}
// бос під час появи: малюється замість звичайного
function arDraw(e,lit){const o=ARX;if(!o||o.e!==e)return 0;if(o.t<=0||!ARS[o.k]||!ARS[o.k].c)return 1;const[a,b]=iso(o.x,o.y);if(!o.D.d(o.t,o,a,b,lit)){lit(a,b-105,150,'#80766a');lit(a,b-45,135,'#5e564c')}return 1}
const stAr=step;step=function(dt){stAr(dt);if(!S||!P||DEMO)return;if(mode=='play'){arStep(dt);let dk=ARX?ARDT:0;for(const c of corp)if(c.bx){const o=c.bx;arEv(o,o.F.ev,c.age);if(o.F.st)o.F.st(o,dt,c.age);if(o.F.dk)dk=Math.max(dk,o.F.dk(c.age))}ARD=dk}};
const tbAr=talkB;talkB=function(){if(ARX)return;return tbAr.apply(this,arguments)};
const hiAr=hit;hit=function(e){if(e&&e.ar)return;return hiAr.apply(this,arguments)};
const wkAr=wake;wake=function(e){if(ARX&&e&&(e.ar||e.d&&e.d.boss))return;return wkAr.apply(this,arguments)};
const enAr=enter;enter=function(){ARX=null;gyCam=null;ARD=ARDT=0;arVis(false);const r=enAr.apply(this,arguments);if(!S||!S.a||DEMO)return r;const n=S.a.n,k=ARN[n];arFree(S.tw==2?k:0);if(S.tw==2){arBegin()}else if(k&&!self.BOT)setTimeout(()=>{if(S&&S.a&&S.a.n==n)arLoad(k)},6e3);return r};
// темрява лягає на готовий кадр, а те, що світиться саме, малюється поверх неї
{const c0=crush;crush=function(){if(ARD>.01&&!DEMO&&P&&S&&S.tw==2&&(mode=='play'||mode=='pan')){g.globalAlpha=Math.min(1,ARD);g.fillStyle='#030206';g.fillRect(0,0,LW,LH);g.globalAlpha=1;if(ARX&&ARX.D.ov&&ARX.t>0)ARX.D.ov(ARX.t,ARX);for(const c of corp)if(c.bx&&c.bx.F.ov)c.bx.F.ov(c.age,c.bx,c)}return c0.apply(this,arguments)}}
{const b=document.createElement('button');b.id='arsk';b.hidden=true;b.textContent='Пропустити';b.onclick=e=>{e.stopPropagation();arSkip()};document.body.append(b)}
