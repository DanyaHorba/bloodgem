// Сєва в актах II-V: по одній зустрічі на локацію, завжди осторонь дороги, ніколи на арені, у таборі чи під час утечі.
// S.p.sv[сцена]: 0 ще не бачились, 1 розпочато, 9 завершено; S.p.sv.m вже знайомі поза табором; S.a.sv місця на цій мапі.
const SVR={3:'fish',4:'ice',6:'still',7:'lusya',9:'mir',11:'sarc',12:'sea5',13:'two',14:'guard'};
const svG=k=>S.p.sv&&S.p.sv[k]||0,svSet=(k,v)=>{(S.p.sv||(S.p.sv={}))[k]=v;save()};
// svC сам Сєва на мапі, svQ річ його сцени, svT двійник
let svC=null,svQ=null,svT=null,svB=[],svF=null,svDz=0;
for(const k in SVL){const o=SVL[k];(function f(v){if(Array.isArray(v)&&v[0]=='b'&&typeof v[1]=='string')DZR.add(v[1]);else if(v&&typeof v=='object')Object.values(v).forEach(f)})(o);for(const q of['cry','bom','hit','early','late','bar'])(o[q]||[]).forEach(s=>DZR.add(s));for(const q of['boot','foe','got'])if(o[q])DZR.add(o[q])}
/* --- речі --- */
OBJ.svkt=()=>pr([...[0,1,2].map(i=>[[Math.cos(i*2.1)*.52,Math.sin(i*2.1)*.52,0],[Math.cos(i*2.1)*.2,Math.sin(i*2.1)*.2,.44],.05,.045,'#3a2a1c']),[[0,0,.44],[0,0,.58],.26,.36,'#7a4424'],[[0,0,.58],[0,0,.78],.37,.33,'#a86030'],[[-.34,0,.8],[.34,0,.8],.05,.05,'#d08a48'],[[0,.05,.84],[0,.05,.98],.24,.12,'#c07a3c'],[[0,.05,1],[.12,.05,1.22],.06,.05,'#d89a58'],[[.12,.05,1.22],[.66,.05,1.18],.05,.05,'#d89a58'],[[.66,.05,1.18],[.9,.05,.86],.05,.045,'#d89a58'],[[.92,.05,.84],[.92,.05,.5],.13,.12,'#4a2e1c'],[[.92,.05,.42],[1.2,.1,.36],.12,.09,'#3a2214'],[[1.0,.05,0],[1.0,.05,.16],.19,.2,'#7a5630'],[[1.0,.05,.08],[1.0,.05,.1],.215,.215,'#3a3a40']],108,84,72,42,PI/2);
OBJ.svbr=()=>pr([[[-.95,0,0],[-.95,0,1.9],.06,.05,'#6a4626'],[[.95,0,0],[.95,0,1.9],.06,.05,'#6a4626'],[[-.95,.16,.12],[.95,.16,.12],.14,.14,'#6e4a28'],[[-.95,.16,.42],[.95,.16,.42],.15,.15,'#80562e'],[[-1.02,.2,.7],[1.02,.2,.7],.13,.13,'#a87440'],...[-.75,-.25,.25,.75].map((x,i)=>[[x-.12,.12,1.86],[x+.12,.12,1.86],.24,.24,i&1?'#e8d8b0':'#b03a28']),[[-.62,.1,.84],[-.62,.1,1.12],.2,.18,'#7a5228'],[[-.1,.22,.84],[-.1,.22,1.0],.07,.07,'#ffd070'],[[.16,.22,.84],[.16,.22,1.0],.07,.07,'#ffd070'],[[-.1,.22,1.02],[-.1,.22,1.05],.07,.06,'#fff8e0'],[[.16,.22,1.02],[.16,.22,1.05],.07,.06,'#fff8e0']],110,104,90,38,PI/2);
OBJ.svbo=()=>pr([[[-.5,0,.26],[.5,0,.26],.36,.36,'#7a5228'],[[-.3,0,.26],[-.26,0,.26],.39,.39,'#3a3a40'],[[.26,0,.26],[.3,0,.26],.39,.39,'#3a3a40'],[[0,0,.6],[0,0,1.9],.05,.04,'#5a3c22'],[[-.5,.02,1.7],[.5,.02,1.7],.04,.04,'#5a3c22'],...[1.55,1.3,1.05].map((z,i)=>[[-.42+i*.05,.05,z],[.42-i*.09,.05,z],.15,.15,i&1?'#c8b898':'#d8ccb0'])],92,110,92,40,PI/2);
OBJ.svpt=()=>{const c=cnr(32,20),x=c.getContext('2d'),R=(k,a,b,w,h)=>{x.fillStyle=k;x.fillRect(a,b,w,h)};R('#14100e',4,1,19,17);R('#14100e',2,14,23,5);R('#14100e',23,5,8,4);R('#5c6068',5,2,17,14);R('#7e838e',6,2,9,13);R('#a4aab6',8,3,3,11);R('#3c3f46',18,3,4,13);R('#4a4e56',5,2,17,2);R('#868c98',3,15,21,3);R('#b8bec8',5,15,7,1);R('#3a3d44',18,15,6,3);R('#4a3626',24,6,6,2);R('#2a2620',12,7,2,3);R('#2a2620',15,10,2,2);c.oy=19;return c};
OBJ.svby=()=>pr([[[0,0,0],[0,0,.3],.05,.04,'#4a3a20'],[[-.16,0,.26],[.02,.02,.4],.17,.2,'#3a5a2a'],[[.12,.02,.3],[.24,0,.42],.17,.15,'#48702e'],[[-.2,.16,.34],[-.19,.17,.36],.07,.07,'#e8202c'],[[.02,.22,.42],[.03,.23,.44],.075,.07,'#ff3a40'],[[.22,.17,.34],[.23,.18,.36],.07,.07,'#d81826'],[[-.02,.2,.24],[-.01,.21,.26],.06,.06,'#e8202c']],48,44,34,42,PI/2);
/* --- де він стоїть: осторонь стежки від табору до найближчої цілі, місце запам'ятовується --- */
const svOk=(x,y)=>[-1,0,1].every(v=>[-1,0,1].every(u=>!sol(x+u,y+v)));
function svSpots(r){const a=S.a;if(a.sv&&a.sv.r==r&&a.sv.p.length&&a.sv.p.every(q=>!sol(q[0],q[1])))return a.sv.p;
 const K={fish:'a2b',ice:'a2i',lusya:'a3s',mir:'a4h',sarc:'a4n',two:'a5m'}[r],L=(M.sva?M.sva.map(q=>[q[0],q[1]]):K?M.obj.filter(o=>o.k==K).map(o=>[o.x,o.y]):(M.a3K||M.a4K||[]).map(q=>[q[0]+.5,q[1]+.5]));if(!L.length||!(M.cx>0))return null;
 const F=new Int16Array(N*N);let c=null;for(let q=0;q<4&&!c;q+=.5)for(let i=0;i<8&&!c;i++){const x=M.cx+.5+Math.cos(i*PI/4)*q,y=M.cy+.5+Math.sin(i*PI/4)*q;if(!sol(x,y))c=[x,y]}if(!c)return null;field(F,c[0],c[1],9e3);
 const ex=[...M.obj.filter(o=>o.k=='a2g').map(o=>[o.x,o.y]),...L];let W=null;for(const q of L){let b=null,bd=1e9;for(let v=-3;v<4;v++)for(let u=-3;u<4;u++){const X=(q[0]|0)+u,Y=(q[1]|0)+v,f=F[Y*N+X];if(f>=0&&f<bd){bd=f;b={x:X+.5,y:Y+.5}}}if(!b)continue;const way=[];let o=b;for(let n=0;n<9e3&&o;n++){way.push([o.x,o.y]);const d=down(F,o);o=d&&{x:o.x+d[0],y:o.y+d[1]}}if(!W||way.length<W.length)W=way}
 if(!W)return null;W.reverse();const R0=S.a.n<6?17:35,i0=Math.max(0,W.findIndex(q=>Math.hypot(q[0]-M.cx,q[1]-M.cy)>R0)),n=W.length-1-i0,out=[],at=(f,sp)=>{let b=null;for(let g=0;g<=.5&&!b;g+=.05)for(const s of[1,-1]){const q=W[i0+clamp((f+g*s)*n|0,0,n)],z=dzFree(q[0],q[1],r=='ice'?1.4:2.3,2.5);if(!z||Math.hypot(z[0]-M.cx,z[1]-M.cy)<R0-2||ex.some(e=>Math.hypot(e[0]-z[0],e[1]-z[1])<6.5)||out.some(e=>Math.hypot(e[0]-z[0],e[1]-z[1])<sp)||F[(z[1]|0)*N+(z[0]|0)]<0)continue;b=z;break}return b};
 for(const f of r=='mir'?[.12,.42,.75]:[.5]){const z=at(f,9)||at(f,5.5);if(z)out.push([+z[0].toFixed(1),+z[1].toFixed(1)])}if(!out.length)return null;while(r=='mir'&&out.length<3)out.push([...out[out.length-1]]);
 // три ягоди ростуть недалеко від казана
 if(r=='still'){field(F,out[0][0],out[0][1],40);const g=rng(S.a.seed+77);for(const[lo,hi,sp]of[[12,28,10],[8,38,5]])for(let t=0;t<5e3&&out.length<4;t++){const x=out[0][0]+(g()-.5)*56,y=out[0][1]+(g()-.5)*56,f=x>3&&y>3&&x<N-3&&y<N-3?F[(y|0)*N+(x|0)]:-1;if(f<lo||f>hi||!svOk(x,y)||Math.hypot(x-M.cx,y-M.cy)<R0-6||out.some(q=>Math.hypot(q[0]-x,q[1]-y)<sp)||M.obj.some(o=>Math.hypot(o.x-x,o.y-y)<2))continue;out.push([+x.toFixed(1),+y.toFixed(1)])}}
 S.a.sv={r,p:out};return out}
const enSv=enter;enter=function(){svC=svQ=svT=svF=null;svB=[];svDz=0;const x=enSv.apply(this,arguments);if(!self.BOT&&!DEMO&&S&&P&&M&&S.a)svPut();return x};
function svPut(){const r=SVR[S.a.n];if(!r||S.tw!=0||dzOn()||S.a.esc||S.a.fin)return;const Z=svSpots(r);if(!Z)return;const st=svG(r),add=(k,x,y,o)=>{const q={k,x,y,r,...o};M.obj.push(q);return q},solid=(x,y)=>{const i=(y|0)*N+(x|0);M.g[i]=0;M.wl[i]=4},litter=(x,y,n)=>{for(let i=0;i<n;i++)M.dec.push([x+Math.cos(i*2.4+1)*(1.1+i*.2),y+Math.sin(i*2.4+1)*(1+i*.18),'frbt',0])};
 let[x,y]=Z[r=='mir'?Math.min(st==9?2:st,Z.length-1):0];
 if(r=='mir'&&svMir())svQ=add('svx',x,y,{});
 if(r=='still'){svQ=add('svx',x+.7,y-.9,{});solid(x+.7,y-.9);if(st==1)svBerr();litter(x-.4,y+.2,3)}
 if(r=='fish'){svQ=add('svh',x+1,y+.9,{});litter(x-.3,y-.2,4)}
 if(r=='lusya')svQ=add('svx',x+1.1,y-.7,{});
 if(r=='sarc'){svQ=add('svx',x,y,{});litter(x+.6,y+.6,2);add('svs',x+1.7,y-.8,{})}
 if(r=='sea5'){svQ=add('svx',x-.9,y-.9,{});solid(x-.9,y-.9)}
 if(r=='two'){svQ=add('svx',x+.1,y-1.4,{});if(st<9)svT=add('svt',x+1.3,y-.3,{s:'Сєва'})}
 if(r=='ice'&&st==9||r=='sea5')litter(x+.4,y+.4,2);
 svC=add('svo',x,y,{s:'Сєва',m:r=='lusya'?'lie':r=='two'?'sway':'idle',t:1,a:0,dir:1});
 // звірі обходять його десятою дорогою
 const A=AREA[S.a.n].m;es=es.filter(e=>e.d.boss||e.kn!=null||!A.some(q=>q[0]==e.k)||(r=='mir'?Z:[[x,y]]).every(q=>Math.hypot(e.x-q[0],e.y-q[1])>7.5))}
const svMir=()=>svG('mir')<Math.min(2,svZ()-1),svZ=()=>S.a.sv?S.a.sv.p.length:0;
function svBerr(){svB=[];const b=S.p.sv.b||(S.p.sv.b=[0,0,0]);S.a.sv.p.slice(1).forEach(([x,y],i)=>{if(!b[i]){const o={k:'svb',x,y,i,s:'Кислиця'};svB.push(o);M.obj.push(o)}})}
const svBn=()=>svZ()-1-svB.length,svBd=()=>svB.length==0;
/* --- розмова --- */
const svLn=l=>l.map(([w,u,e,z])=>w=='b'?[w,u,e||null,z]:[w,dzT(u,e)]),svBy=['Бувай',dzByeF],
 svSay=(l,bt)=>{P.dir=dirOf(svC.x-P.x,svC.y-P.y);tkOpen({sp:'frsev',nm:'Сєва',vx:'frsev',l:svLn(l),bt:(bt||[svBy]).map(([q,f])=>[Array.isArray(q)?dzT(...q):q,f])})};
// у розмові час стоїть, тому вигук друзів над головою прибирається одразу
const tkSv=tkOpen;tkOpen=function(o){fx=fx.filter(f=>f.k!='t'||!f.o||!['svo','frs','frn'].includes(f.o.k));return tkSv(o)};
// хто саме говорить, коли їх двоє
const tlSv=talkL;talkL=function(){tlSv();const l=TK&&TK.l[TK.i];if(l&&l[3]&&svC&&TK.sp=='frsev'&&l[0]=='b')$('tkn').textContent=l[3]=='b'?SVL.two.b:SVL.two.a};
// перше знайомство вставляється в розмову: at рядків сцени, потім знайомство, потім решта
const svIn=(l,at)=>{if(svG('m'))return l;svSet('m',1);const q=dzQ();return[...l.slice(0,at),...SVL.meet[q==0?0:q<3?1:q==3?2:3],...l.slice(at)]};
const svMore=(l,b)=>svSay(l||dzBag('svm'+svC.r,SVL[svC.r].more),b);
function svGift(t){const p=S.p,G=120+p.lv*20,o=svC;TK=null;show('play');p.gold+=G;item(mk2(lvA(S.a.n)+2,rqR('gift'),p.cls),o.x+.6,o.y+.8);SN.lvl();ring(o.x,o.y,2.4,'#ffd860',.7);puff(o.x,o.y,'#ffe8a0',14,2.4,40);svSet(o.r,9);dots();note((t||'Подарунок від Сєви')+'. Золото: +'+G,'#ffd95e')}
const svEnd=(l,t)=>svSay(l,[['Дякую',()=>svGift(t)]]);
function svHi(){SN.ui();const o=svC,r=o.r,D=SVL[r],st=svG(r),go=f=>()=>{TK=null;show('play');f()};if(!['lie','fall'].includes(o.m)){o.m='idle';o.t=1;o.a=0}o.dir=dirOf(P.x-o.x,P.y-o.y);o.c=rnd(6,9);
 if(st==9)return svMore();
 if(r=='fish')return st>1?svEnd(D.end):svSay(svIn(D.talk,1),[[D.go,()=>svSay(D.how,[['Зрозуміло',go(()=>{svSet('fish',1);svRod()})]])],svBy]);
 if(r=='ice')return svSay(svIn(D.talk,3),[['Чуєш? Бом.',()=>{bellBig();svEnd(D.bell)}]]);
 if(r=='still'){if(!st)return svSay(svIn(D.talk,1),[[D.go,go(()=>{(S.p.sv||(S.p.sv={})).b=[0,0,0];svSet('still',1);svBerr();qNote('Нове завдання',['Збери три ягоди кислиці для Сєви','Вони ростуть поруч, на болоті'])})],svBy]);
  if(!svBd())return svMore(dzBag('svw',D.wait));
  return svSay(D.end,[[D.sip,()=>{xAn('drink',.7);SN.drop();svDz=T+9;P.hp=sf.life;P.mp=sf.mana;buff=45;svEnd(D.sipT,'Світ трохи хитається, зате сил удвічі')}],[D.pour,()=>{svPour();svEnd(D.pourT)}],[D.self,()=>svEnd(D.selfT)]])}
 if(r=='lusya')return svSay(st?D.again:svIn(D.talk,2),[[D.pet,()=>{svQ.hc=T+.8;dzHic();puff(svQ.x,svQ.y,'#a8d060',12,2.4,30);svEnd(D.end,'Люся виплюнула щось блискуче')}],svBy]);
 if(r=='mir')return svSay(svIn(D.talk,2),[[D.water,()=>svEnd(D.end)]]);
 if(r=='sarc')return svSay(svIn(D.talk,1),[[D.out,()=>svEnd(D.end)]]);
 if(r=='sea5')return svSay(svIn(D.talk,1),[[D.crew,()=>svEnd(D.end)]]);
 if(r=='two')return svTwo(svIn(D.talk,0));
 if(r=='guard')return svPass(svIn(D.talk,0))}
function svTwo(l,w){const D=SVL.two,brk=x=>()=>{const t=svT,v=x=='wrong'?[D.wrong.slice(0,3),D.wrong.slice(3)]:[D.right.slice(0,1),D.right.slice(1)];svSay(v[0],[[x=='wrong'?'Обережно!':'Що з ним?',()=>{if(t){SN.ice();SN.boom();flash=.35;shards(t.x,t.y,['#e8f4ff','#a8c0d8','#fff'],calm?5:22,4,5);ring(t.x,t.y,2.6,'#d8e8ff',.6);M.obj=M.obj.filter(q=>q!=t);svT=null}svEnd(v[1],'Шматок дзеркала на щастя')}]])};
 svSay(l,[[D.qa,brk('right')],[D.qb,brk('wrong')],...(w?[]:[[D.qw,()=>svTwo(D.walk,1)]])])}
function svPass(l){const D=SVL.guard,on=q=>()=>svSay([...q,...D.after],[[D.pay,()=>{S.p.gold=Math.max(0,S.p.gold-1);SN.gold();svEnd([...D.payT,...D.end],'Здача від Сєви')}],[D.dan,()=>svEnd([...D.danT,...D.end])]]);svSay(l,[[D.p1,()=>svPass(D.no)],[D.p2,on(D.yes)],[D.p3,on(D.idk)]])}
// вилите в болото чути аж у Жаборода
function svPour(){const o=svQ;fx.push({k:'x',x:o.x,y:o.y,r:1.6,c:'#a8e060',t:.5,m:.5});ring(o.x,o.y,3,'#a8e060',.6);later(1.1,()=>{SN.boom();kdSnd(90,46,1.1,.4);for(let i=0;i<3;i++)later(i*.2,()=>ring(o.x,o.y,3+i*3,'#86b84a',.7));note(S.a.bd?'Болото гикнуло саме по собі.':'Десь на півночі гикнув хтось дуже великий.','#c8f0a0')})}
/* --- риболовля: чекати поплавця й тягнути вчасно; тричі --- */
function svRod(){svF={n:svF?svF.n:0,m:'wait',t:rnd(1.6,3)};note('Стій біля ополонки. Поплавець пірне, і тоді тягни (G).','#a8dcff')}
function svPull(){const f=svF,D=SVL.fish,o=svC,h=svQ;if(!f||f.m=='sp')return;xAn('cast',.4);
 if(f.m!='dip'){if(T<(f.lk||0))return;f.lk=T+.9;f.m='wait';f.t=rnd(1.8,3);dzCut(o,[dzBag('sve',D.early)]);vox('frsev',3);return}
 f.n++;SN.drop();SN.ice();puff(h.x,h.y,'#cfe8ff',14,2.4,40);ring(h.x,h.y,1.6,'#a8dcff',.4);f.m='sp';
 if(f.n==1){dzCut(o,[D.boot]);vox('frsev',4);note('Ти витягуєш старий чобіт.','#a8dcff');later(2.4,()=>{if(svF==f){f.m='wait';f.t=rnd(1.6,2.8)}});return}
 if(f.n==2){dzCut(o,[D.foe]);vox('frsev',5);note('Щось виплигнуло з ополонки!','#ff8a7a');for(const s of[-1,1])a2Rise(h.x+s*1.1,h.y+1.4,'sgol');later(1.2,()=>{if(svF==f){f.m='wait';f.t=rnd(1.6,2.8)}});return}
 f.got=1;svSet('fish',2);dzCut(o,[D.got]);vox('frsev',6);SN.lvl();flash=.25;o.m='up';o.a=0;o.t=1.6;later(1.7,()=>{if(svF!=f||mode!='play')return;svF=null;svEnd(D.end)})}
function svFish(dt){const f=svF,h=svQ;if(!f){if(svG('fish')==1&&Math.hypot(P.x-h.x,P.y-h.y)<2.6)svRod();return}if(f.got)return;
 if(Math.hypot(P.x-h.x,P.y-h.y)>4){svF={n:f.n,m:'wait',t:2};return}if(f.m=='sp'||!calmNear())return;
 if((f.t-=dt)>0)return;if(f.m=='wait'){f.m='dip';f.t=1.35;SN.drop();ring(h.x,h.y,1.1,'#ffe070',.4)}else{f.m='wait';f.t=rnd(1.6,3);dzCut(svC,[dzBag('svl',SVL.fish.late)]);vox('frsev',3)}}
/* --- крок --- */
// що робить сам: у кожній сцені свій набір, без походів, щоб не заважав
const SVM={fish:['idle','idle','drink'],ice:['sway','drink','fall','idle'],still:['sway','drink','idle','drink'],lusya:['lie'],mir:['sway','idle','fall'],sarc:['lie'],sea5:['sway','sway','drink'],two:['sway','drink','fall'],guard:['idle','idle','drink']};
function svLive(o,dt){o.t-=dt;o.a=(o.a||0)+dt;if(o.t>0)return;if(o.m=='fall'){o.m='lie';o.t=rnd(2,3.6)}else if(o.m=='lie'&&!SVM[o.r].includes('lie')){o.m='up';o.t=1.6}else{const m=pick(SVM[o.r]);o.m=m;o.t={idle:rnd(1.4,3),sway:rnd(1.8,3.4),drink:1.9,fall:.6,lie:4}[m]}o.a=0}
const svLock=()=>svC.r=='ice'&&svG('ice')<9&&!svC.op||svC.r=='sarc'&&!svG('sarc')&&!svQ.op;
const spSv=step;step=function(dt){const o=svC;spSv(dt);if(!P||DEMO||mode!='play'||P.hp<=0)return;
 if(svDz>T&&P.roll<=0&&!P.leap&&calmNear()){move(P,Math.sin(T*2.1)*.9*dt,Math.cos(T*1.7)*.9*dt,.27);if(!calm&&Math.random()<dt*3)fx.push({k:'p',x:P.x,y:P.y,z:54,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:50,c:pick(['#e8f8c0','#ffd0e0','#c8e890']),t:.8,b:3})}
 if(!o||o!==svC||S.tw!=0)return;const d=Math.hypot(P.x-o.x,P.y-o.y);if(d>24)return;const D=SVL[o.r],bar=o.r=='mir'&&svQ;if(!svLock()&&!bar)svLive(o,dt);if(d<9&&!S.a.sv.z){S.a.sv.z=1;if(!svLock()&&!bar&&!svG(o.r))note('Хтось поруч бурмоче до себе.','#ffe9b0')}
 if(o.r=='fish')svFish(dt);
 if(bar){if(d<15&&!o.cr){o.cr=1;dzCut(o,[D.bar[Math.min(svG('mir'),1)]]);vox('frsev',5)}if(d<4.6)svPoof();return}
 if(d<10&&!(svF&&svF.m!='wait')&&(o.c=(o.c==null?1.6:o.c)-dt)<=0){o.c=rnd(6.5,11);if(o.r=='sarc'&&svLock()||o.r=='ice'&&svLock()){say(o,'Хр-р...','#c8d8f0',1.4)}else if(o.r=='lusya'&&Math.random()<.4){svQ.hc=T+.5;say(svQ,D.hic,'#c8f090',1.2);dzHic()}else{dzCut(o,[dzBag('sv'+o.r,D.cry)]);vox('frsev',4)}}};
// шинок тане, коли до нього підійти
function svPoof(){const o=svC,D=SVL.mir,i=svG('mir'),X=o.x,Y=o.y;SN.zap();for(const s of[-1,0,1])puff(X+s*.7,Y,'#e8c890',calm?3:14,2.2,60);ring(X,Y,2.8,'#ffe0a0',.7);M.obj=M.obj.filter(q=>q!=svQ);svQ=null;svSet('mir',i+1);const Z=S.a.sv.p,[x,y]=Z[Math.min(i+1,Z.length-1)];o.x=x;o.y=y;o.cr=0;o.c=3;S.a.sv.z=0;if(svMir()){svQ={k:'svx',x,y,r:'mir'};M.obj.push(svQ)}later(.9,()=>{const g_=D.gone[Math.min(i,1)];say(P,dzT(...g_),'#ffe9b0',2.8);vox(hVox(),5)})}
// дзвін у лісі: Сєва відповідає
const blSv=bellBig;bellBig=function(){const r=blSv.apply(this,arguments);const o=svC;if(o&&P&&o.r=='ice'&&svG('ice')==9&&mode=='play'&&Math.hypot(o.x-P.x,o.y-P.y)<14)later(1.1,()=>{if(svC==o){dzCut(o,[dzBag('svbm',SVL.ice.bom)]);vox('frsev',4);o.c=8}});return r};
/* --- підійти й натиснути --- */
Object.assign(QNR,{svo:2.1,svh:2.4,svb:1.8,svt:1.9,svx:.01,svs:.01});
const nrSv=qNear;qNear=function(o){const k=o.k;if(k[0]!='s'||k[1]!='v')return nrSv(o);return k=='svo'?!(o.r=='mir'&&svQ)&&!(o.r=='fish'&&svG('fish')==1):k=='svh'?svG('fish')==1&&!!svF&&!svF.got:k=='svb'||k=='svt'?1:0};
const acSv=act;act=function(){const o=near;if(!o||o.k[0]!='s'||o.k[1]!='v')return acSv();if(!svC)return;if(!calmNear()){need1('Спершу розберися з ворогами. Сєва почекає.');return}
 if(o.k=='svh')return svPull();
 if(o.k=='svb'){M.obj=M.obj.filter(q=>q!=o);svB=svB.filter(q=>q!=o);S.p.sv.b[o.i]=1;save();SN.know();puff(o.x,o.y,'#ff5a50',10,2,20);note(svBd()?'Усі ягоди в тебе. Віднеси їх Сєві.':'Кислиця: '+svBn()+' / '+(svZ()-1),'#ffd95e');return}
 const s=svC;if(s.r=='ice'&&svLock()){const i=s.hn=(s.hn||0)+1;SN.ice();SN.hit();xAn('slam',.4);puff(s.x,s.y,'#d8f0ff',12,2.6,40);shards(s.x,s.y,['#d8ecff','#8ac0e8'],calm?2:6,3,4);dzCut(s,[SVL.ice.hit[i-1]]);vox('frsev',3);if(i>2){s.op=1;SN.boom();flash=.3;shards(s.x,s.y,['#d8ecff','#8ac0e8','#fff'],calm?6:22,5,6);s.m='fall';s.a=0;s.t=.6;s.hd=T+1.7;later(1.6,()=>{if(svC==s&&mode=='play'){s.m='up';s.a=0;s.t=.8;note('Це четвертий. Про нього Рута не казала.','#a8dcff');svHi()}})}return}
 if(s.hd>T)return;if(s.r=='sarc'&&svLock()){svQ.op=1;SN.boom();puff(s.x,s.y,'#c8a878',22,3,30);s.m='lie';later(.7,()=>{if(svC==s&&mode=='play')svHi()});return}
 if(s.r=='sarc'&&!svQ.op)svQ.op=1;return svHi()};
/* --- дрібне завдання під головним і значки на мапі --- */
const svTx=()=>!svC||S.tw!=0?'':svC.r=='fish'&&svG('fish')==1?'Витягни пляшку з ополонки: '+(svF?Math.min(svF.n,2):0)+' / 3':svC.r=='still'&&svG('still')==1?svBd()?'Віднеси ягоди Сєві':'Збери кислицю: '+svBn()+' / '+(svZ()-1):'';
const qkSv=qTrack;qTrack=function(){const R=qkSv(),x=S&&S.a&&P?svTx():'';return x?[...R,{t:'Сєва',l:[{x}]}]:R};
const mpSv=mapDraw;mapDraw=function(x,W,H,z,cx,cy,o){const r=mpSv.apply(this,arguments);if(!svC||S.tw!=0||!S.a.sv.z)return r;for(const w of[...(svC.r=='mir'&&svQ?[]:[svC]),...svB]){const[p,q]=r.at(w.x,w.y);if(p<-20||q<-20||p>W+20||q>H+20)continue;mGem(x,p,q,o.r,w.k=='svb'?'#ff5a50':'#ffd27a',1);r.pts.push([p,q,w.s,null,null,0])}return r};
/* --- малюнок: усе з готових картинок, без важких ефектів --- */
const svSp=(e,a,b,lit,o)=>{const[an,i]=dzPose(e);shd(e.x,e.y,e.m=='lie'?.7:.45);sprite('frsev',BS.frsev?an:'idle',BS.frsev?i:0,e.dir||1,e.x,e.y,{h:hov&&hov.o==e,...o});lit(a,b-20,58,'#ffd27a')};
const svD={
 svo(e,a,b,put,lit,lb){const r=e.r,st=svG(r);if(r=='mir'&&svQ){const v=.62+.2*Math.sin(T*2.3);g.globalAlpha=v;sprite('frsev','idle',(T*5|0)%8,1,e.x,e.y,{a:v});g.globalAlpha=1;return}
  if(r=='ice'&&st<9&&!e.op){shd(e.x,e.y,.8);put(ob('icebl0'));sprite('frsev','idle',0,1,e.x,e.y,{a:.5,z:3});lit(a,b-24,90,'#6ac8ff');lb(e,70,e.hn?'Хтось у кризі лається':'Людина в кризі','#a8dcff',9);return}
  if(r=='sarc'){if(!(st||svQ.op)){return}const im=frame('frsev','idle',(T*4|0)%8,1),h=30;g.drawImage(im,0,0,im.width,h,a-im.width/2|0,b-40|0,im.width,h);lit(a,b-26,60,'#ffd27a');lb(e,54,'Сєва','#d8cfb4');return}
  svSp(e,a,b,lit);if(r=='guard'){const p=ob('svpt'),up=['idle','drink'].includes(e.m);g.drawImage(p,a-p.width/2+(up?0:20)|0,b-p.oy-(up?47:0)|0)}lb(e,e.m=='lie'?34:r=='guard'?78:68,'Сєва','#d8cfb4')},
 svt(e,a,b,put,lit,lb){shd(e.x,e.y,.45);sprite('frsev','idle',0,1,e.x,e.y,{t:'#9ac0f0',h:hov&&hov.o==e});lit(a,b-30,80,'#b8d8ff');lb(e,68,'Сєва','#c8dcf4')},
 svh(e,a,b,put,lit,lb){ell(e.x,e.y,.92,'#a8c8dc');ell(e.x,e.y,.78,'#0a1c30');ell(e.x,e.y,.62+.05*Math.sin(T*2),'#1c4060',1);const f=svF,dip=f&&f.m=='dip',on=svG('fish')<9&&!(f&&f.got);if(!on)return;const[c,d]=iso(svC.x,svC.y),y=b-3+(dip?4:Math.sin(T*3)*1.2),hx=mix(c,a,.7)|0,hy=d-54;g.strokeStyle='#1a100a';g.lineWidth=3;g.beginPath();g.moveTo(c+5,d-24);g.lineTo(hx,hy);g.stroke();g.strokeStyle='#8a6236';g.lineWidth=1.4;g.stroke();g.strokeStyle='#d8e8f0';g.lineWidth=.8;g.beginPath();g.moveTo(hx,hy);g.lineTo(a,y-4);g.stroke();g.fillStyle='#fff';g.fillRect(a-2|0,y-5|0,4,3);g.fillStyle='#e82a28';g.fillRect(a-2|0,y-2|0,4,dip?1:3);if(dip){ell(e.x,e.y,.3+(1.35-f.t)*.4,'#d8f0ff',1.2);lit(a,b,90,'#ffe070')}if(svG('fish')==1)lb(e,dip?34:26,dip?'Тягни!':'Поплавець',dip?'#ffe070':'#a8dcff',5)},
 svb(e,a,b,put,lit,lb){ell(e.x,e.y,.8+.07*Math.sin(T*4),'#ff6a60',1.4);put(ob('svby'));lit(a,b-14,76,'#ff6a50');lb(e,44,'Кислиця','#ffb0a0',12)},
 svs(e,a,b,put){shd(e.x,e.y,.5);const im=st4('clay','atk',2,1);g.drawImage(im,a-im.width/2|0,b-im.oy|0);const p=ob('frbt');g.drawImage(p,a+14|0,b-10|0)},
 svx(e,a,b,put,lit,lb){const r=e.r;
  if(r=='still'){flame(a-4,b-3,9,T,8);put(ob('svkt'));flame(a+3,b-1,6,T+2,6);lit(a,b-20,110,'#ff9a4a');const st=svG('still');if(st==9||svBd()&&st)for(let i=0;i<4;i++){const p=(T*.4+i/4)%1,z=5+p*9;g.globalAlpha=.2*(1-p);g.fillStyle='#d8f0b0';g.fillRect(a-z/2+Math.sin(T+i)*4|0,b-52-p*30|0,z|0,z*.7|0)}g.globalAlpha=1}
  else if(r=='lusya'){const hc=e.hc>T,im=frame('trap',hc?'atk':'idle',hc?2:(T*3|0)%4,1);shd(e.x,e.y,.6);g.save();g.translate(a|0,b|0);g.rotate(Math.sin(T*1.6)*.13+(hc?Math.sin(T*40)*.05:0));g.drawImage(im,-im.width/2|0,-im.oy);g.restore();lit(a,b-24,70,'#c8f080');if(svG('lusya'))lb(e,72,'Люся','#c8f0a0',9);if(!calm&&Math.random()<.03)fx.push({k:'p',x:e.x,y:e.y,z:40,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:46,c:'#d8f8a0',t:1,b:3})}
  else if(r=='mir'){const v=.72+.18*Math.sin(T*2.3);g.globalAlpha=v;const c=ob('svbr');g.drawImage(c,a-c.width/2+Math.sin(T*3)*1.4|0,b-c.oy+12|0);g.globalAlpha=1;lit(a,b-30,170,'#ffc060');lb(e,104,'Шинок','#ffe0a0',16)}
  else if(r=='sarc'){const op=svG('sarc')||e.op;put(ob(op?'src1':'src0'));lit(a,b-20,70,'#ffc860');if(!op)lb(svC,48,'Саркофаг, що хропе','#ffe0a0',11)}
  else if(r=='sea5')put(ob('svbo'));
  else if(r=='two'){put(ob(svG('two')==9?'mr51':'mr50'));lit(a,b-46,90,'#c8dcff')}}};
const qdSv=qDraw;qDraw=function(e,a,b,put,lit){const k=e.k;if(k[0]!='s'||k[1]!='v'||!svD[k])return qdSv(e,a,b,put,lit);svD[k](e,a,b,put,lit,(o,y,s,c,far)=>{if(!far||Math.hypot(e.x-P.x,e.y-P.y)<far)labels.push({x:a,y:b-y,s,c,o})});return 1};
