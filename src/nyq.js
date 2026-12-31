// Новорічний квест «Новий рік запізнився» і шапки друзів. Репліки в ny_lines.js. Є лише під час свята (NYO з ny.js) і лише коли кубок уже повернуто.
// Хід у S.p.nq={y рік, s крок, g кому вже віддано, m скільки промахів}: 1 знайти сніговика, 2 подарунки, 3 бій сніжками, 4 бажання, 5 готово. Раз на героя за зиму.
const nq=()=>{const q=S&&S.p&&S.p.nq;return NYO&&q&&q.y==nyYear()?q:null},nqS=()=>{const q=nq();return q?q.s:0},nqOn=()=>NYO&&dzOn()&&dzQ()>3&&nqS()<5,nqT=a=>dzT(a[0],a[1]),nqP=n=>M.obj.find(o=>n=='frsev'?o.k=='frs':o.k=='frn'&&o.n==n),NQF=['frdan','frdim','frvov','frsev','frden'];
for(const L of[NQL.want.frsev,NQL.ok.frsev])L.forEach(l=>l[0]=='b'&&DZR.add(l[1]));for(const k in NQL.no.frsev)DZR.add(NQL.no.frsev[k][0]);DZR.add(NQL.hit.frsev.o[0]);DZR.add(NQL.hit.frsev.t[0]);for(const q of[...NQL.cnt.map(q=>q.slice(1)),...NQL.toast])if(q[0]=='frsev')DZR.add(q[1]);
VX.nyd=[90,.24,.42,.1,.24];LOOK.nyd=LOOK.eld;
let nqB=null,nqLk=0;// бій сніжками; відлік уже йде
const nqTk=(k,l,bt)=>tkOpen({sp:k,nm:k=='nyd'?'Дід Завірюха':DZN[k],vx:k,l:dzL(k,l),bt:bt.map(([n,f])=>[nqT(n),f]),dz:0});
/* --- Дід: спершу стоїть сніговиком на дальній галявині, а коли подарунки роздано, вже біля ялинки --- */
const nqMan=o=>{const[x,y]=nqS()>2?[-5.6,-1]:[-5.8,15.2],i=(DZC[1]+Math.round(y))*N+DZC[0]+Math.round(x);if(o.i){M.g[o.i]=1;M.wl[o.i]=0}o.i=i;o.x=DZC[0]+x+.5;o.y=DZC[1]+y+.5;if(Math.hypot(P.x-o.x,P.y-o.y)<1.2){P.x=o.x+1.4;P.y=o.y+.6;P.goal=null}o.s=nqS()>1?'Дід Завірюха':'Сніговик';M.g[i]=0;M.wl[i]=4},nqD=()=>M.obj.find(o=>o.t=='nyd');
GYD.nyd=(e,a,b,put,lit,lb)=>{put(ob('ny_man'));lit(a,b-30,nqOn()&&nqS()?84:40,'#a8c8ff');lb(96,e.s,nqOn()&&nqS()?'#ffd95e':'#d8cfb4')};
GYA.nyd=o=>{const s=nqS();SN.ui();if(nqLk)return;if(!nqOn()||!s){note(nqT(s>4?NQL.after:NQL.mute),'#d8cfb4');return}
 const q=nq(),go=f=>()=>{dzByeF();f&&f()};
 if(s==1)return nqTk('nyd',NQL.meet,[[NQL.take,go(()=>{q.s=2;o.s='Дід Завірюха';save();qNote(nqT(NQL.t),[nqT(NQL.q[2])+'0 / 5',nqT(NQL.book)])})],[NQL.book,()=>{q.s=2;o.s='Дід Завірюха';save();nqBook(0)}]]);
 if(s==2)return nqTk('nyd',NQL.wait,[[NQL.book,()=>nqBook(0)],[NQL.back,go()]]);
 if(s==3)return nqTk('nyd',[['b',...NQL.war.m[q.m?q.m<5?1:2:0]],...NQL.war.l],[[NQL.war.go,go(nqWar)],[NQL.war.no,go()]]);
 nqWish(NQL.wish)};
const nqBook=i=>{TK=null;const L=NQL.pages,me=i==L.length,[t,p]=me?[[CLS[S.p.cls].n,tr(CLS[S.p.cls].n)],NQL.me.map(s=>s.replace('%',S.p.kills|0))]:L[i];SN.tick();msg(nqT(t),nqT(p),[...(me?[]:[[nqT(NQL.next),()=>nqBook(i+1)]]),[nqT(NQL.shut),()=>show('play')]])};
/* --- подарунки --- */
const nqAsk=(k,l)=>dzSay(k,l,[[nqT(NQL.give),()=>nqPick(k)]]),
 nqPick=k=>{const q=nq(),L=Object.keys(NQL.g).filter(i=>!q.g.includes(NQL.g[i].to));nqTk(k,[['h',...NQL.sack]],[...L.map(i=>[NQL.g[i].n,()=>nqGive(k,i)]),[NQL.back,dzByeF]])},
 nqGive=(k,i)=>{const q=nq();if(NQL.g[i].to!=k){if(i!='me')q.m++;save();kdSnd(240,150,.2,.12);return nqAsk(k,[['b',...NQL.no[k][i]]])}
  q.g.push(k);const all=q.g.length>4;if(all)q.s=3;save();SN.lvl();nqTk(k,NQL.ok[k],[[NQL.yay,dzByeF]]);
  const o=nqP(k);if(o){ring(o.x,o.y,2,'#ffd860',.7);puff(o.x,o.y,'#ffe8a0',calm?5:16,2,36);later(.4,()=>M&&M.fr&&nyFire(o.x-1,o.y-1))}
  later(1.2,()=>{if(!nyHere())return;if(all){const d=nqD();if(d){puff(d.x,d.y,'#e8f2ff',12,2.4,30);nqMan(d);puff(d.x,d.y,'#e8f2ff',18,2.4,40)}qNote(nqT(NQL.t),[nqT(NQL.q[3])])}else note(nqT(NQL.q[2])+q.g.length+' / 5','#ffd95e')})};
const tkNq=talk;talk=function(k){const s=nqS();
 if(nqOn()&&DZN[k]){if(nqLk)return;if(!s&&k=='frdan'){SN.ui();dzLt.q=null;return dzSay(k,NQL.start,[[nqT(NQL.go),()=>{dzByeF();S.p.nq={y:nyYear(),s:1,g:[],m:0};save();qNote(nqT(NQL.t),[nqT(NQL.q[1])])}]])}
  if(s==2&&!nq().g.includes(k)){SN.ui();dzLt.q=null;return nqAsk(k,NQL.want[k])}}
 return tkNq(k)};
const acNq=act;act=function(){const o=near;if(nqB){if(o)nqThrow(o);return}if(nqLk)return;if(o&&o.k=='frs'&&nqOn()&&nqS()==2&&!nq().g.includes('frsev')){o.m='idle';o.t=1;o.a=0;o.dir=dirOf(P.x-o.x,P.y-o.y);return talk('frsev')}return acNq()};
/* --- бій сніжками: друзі кидають у білі кола, герой кидає, підійшовши ближче. Здоров'я ні в кого не меншає --- */
const nqPut=(k,x,y)=>{const o=nqP(k);if(!o)return;let b=null,bd=99;for(let r=0;r<5;r+=.5)for(let i=0;i<(r?14:1);i++){const X=DZC[0]+.5+x+Math.cos(i/14*TAU)*r,Y=DZC[1]+.5+y+Math.sin(i/14*TAU)*r;if([-.4,0,.4].some(u=>[-.4,0,.4].some(v=>sol(X+u,Y+v)))||M.obj.some(z=>z!=o&&Math.hypot(z.x-X,z.y-Y)<1.2))continue;if(r<bd){bd=r;b=[X,Y]}}if(!b)return;puff(o.x,o.y,'#e8f2ff',8,2,24);[o.x,o.y]=b;puff(o.x,o.y,'#e8f2ff',8,2,24);if(o.k=='frs'){o.m='idle';o.t=9;o.rt=null;o.dir=1}};
const NQH={frdan:3,frdim:3,frvov:4,frsev:1,frden:3};// скільки влучань витримує кожен
function nqWar(){nqB={hp:{},L:[],t:2.4,h:0,cd:0,im:0};for(const k of NQF)nqB.hp[k]=NQH[k];for(const[k,x,y]of[['frdan',-7,-4.6],['frdim',5.6,-7.4],['frvov',-7.4,3.6],['frsev',2.4,7],['frden',7.4,1]])nqPut(k,x,y);P.goal=null;SN.lvl();banner={t:2.6,a:nqT(NQL.war.a),b:nqT(NQL.war.b)};later(2.8,()=>nqB&&note(nqT(NQL.war.how),'#a8dcff'))}
const nqBall=(a,b,m,f)=>nqB.L.push({x:a.x,y:a.y,X:b.x,Y:b.y,t:0,m,f}),nqKey=o=>o.k=='frs'?'frsev':o.n,nqSnow=(x,y)=>{puff(x,y,'#f0f6ff',calm?5:14,2.2,30);kdSnd(900,260,.12,.14)},nqCry=(k,q)=>{const o=nqP(k);if(o){dzCut(o,q);vox(k,3)}};
function nqThrow(o){const B=nqB,k=nqKey(o);if(!B.hp[k]||T<B.cd)return;B.cd=T+.8;P.goal=null;P.dir=dirOf(o.x-P.x,o.y-P.y);xAn('slam',.35);kdSnd(300,900,.12,.1);
 nqBall(P,o,.34,()=>{if(!B.hp[k])return;const D=NQL.hit[k],i=NQH[k]-B.hp[k];B.hp[k]--;nqSnow(o.x,o.y);if(B.hp[k])return nqCry(k,D.d[i%D.d.length]);SN.hit();nqCry(k,D.o);if(o.k=='frs'){o.m='fall';o.t=.6;o.a=0}
  if(!NQF.some(k=>B.hp[k])){nqB=null;const q=nq();q.s=4;q.h=B.h;save();SN.lvl();ring(P.x,P.y,3,'#ffd860',.8);later(1.6,()=>{if(!nyHere())return;note(nqT(NQL.won[B.h?B.h<6?1:2:0]),'#ffd95e');nqRound()})}})}
const nqRound=()=>{for(const[k,x,y]of[['frdan',-2.6,-2.8],['frvov',-4.6,1.4],['frdim',2.6,-2.4],['frden',4.4,.2],['frsev',.4,3.4]])nqPut(k,x,y)};
function nqTick(dt){const B=nqB,A=NQF.filter(k=>B.hp[k]);if(!nyHere()||Math.hypot(P.x-DZC[0],P.y-DZC[1])>24){nqB=null;note(nqT(NQL.war.off),'#d8cfb4');return}dzCt=9;const sv=nqP('frsev');if(sv&&B.hp.frsev){sv.m='idle';sv.t=9;sv.c=9}
 for(const b of B.L){b.t+=dt;if(b.t>=b.m){b.x=NaN;b.f()}if(nqB!=B)return}B.L=B.L.filter(b=>b.t<b.m);
 // хто ближчий, той і ціль: кидати можна з чотирьох кроків
 near=null;let nl=4.4;for(const k of A){const o=nqP(k),l=o?Math.hypot(o.x-P.x,o.y-P.y):99;if(l<nl){nl=l;near=o}}
 const go=P.goal&&P.goal.o;if(go&&B.hp[nqKey(go)]&&Math.hypot(go.x-P.x,go.y-P.y)<4.4)near=go;// на кого натиснули, у того й летить
 const vx=(P.x-(B.x==null?P.x:B.x))/dt,vy=(P.y-(B.y==null?P.y:B.y))/dt;B.x=P.x;B.y=P.y;if((B.t-=dt)>0||!A.length)return;B.t=rnd(.38,.72)*(1.6-A.length*.12);
 const k=pick(A),o=nqP(k);if(!o)return;const u=Math.random()<.65?1:0,to={x:P.x+clamp(vx,-6,6)*u+rnd(-.5,.5),y:P.y+clamp(vy,-6,6)*u+rnd(-.5,.5)};if(Math.random()<.22)nqCry(k,NQL.hit[k].t);
 nqBall(o,to,1.05,()=>{nqSnow(to.x,to.y);if(Math.hypot(P.x-to.x,P.y-to.y)>.95||P.roll>0||T<B.im)return;B.h++;B.im=T+2.4;B.cd=Math.max(B.cd,T+.8);/* після влучання 2,4 с спокою, щоб завжди встигнути кинути у відповідь */P.goal=null;say(P,nqT(NQL.pfu),'#e8f2ff',.9);vox(hVox(),1)})}
const nqDraw=()=>{const B=nqB;if(!B)return;for(const b of B.L){const u=b.t/b.m;if(b.m>1){ell(b.X,b.Y,.95,`rgba(232,242,255,${.35+.5*u})`,1.5);ell(b.X,b.Y,.95*u,'rgba(232,242,255,.28)')}const[p,q]=iso(mix(b.x,b.X,u),mix(b.y,b.Y,u)),z=30*(1-u)+Math.sin(u*PI)*(b.m>1?70:22);g.fillStyle='#8aa0c0';g.fillRect(p-3|0,q-z-3|0,7,7);g.fillStyle='#fff';g.fillRect(p-3|0,q-z-3|0,5,5)}
 for(const k of NQF){const n=B.hp[k],o=nqP(k);if(!n||!o)continue;const[a,b]=iso(o.x,o.y);for(let i=0;i<n;i++){g.fillStyle='#1a2030';g.fillRect(a+(i-n/2)*9|0,b+7|0,8,8);g.fillStyle='#e8f2ff';g.fillRect(a+(i-n/2)*9+1|0,b+8|0,6,6)}if(o==near)ell(o.x,o.y,.8,T<B.cd?'#8a94a8':'#ffe070',1.5)}};
/* --- бажання, відлік і новий рік --- */
const nqWish=l=>nqTk('nyd',l,Object.keys(NQL.w).map(k=>[NQL.w[k],()=>k=='no'?nqWish(NQL.nope):(dzByeF(),nqMid(k))]));
function nqMid(w){nqLk=1;nqRound();const p=S.p,ok=()=>S&&S.p==p&&nyHere(),off=()=>{nqLk=0};
 for(const[n,k,a,b]of NQL.cnt)later((10-n)*1.15+.5,()=>{if(!ok())return off();dzCt=9;const sv=nqP('frsev');if(sv){sv.c=9;if(sv.m!='idle'){sv.m='idle';sv.a=0}sv.t=9}banner={t:1.1,a:String(n),b:nqT(NQL.cb)};nqCry(k,[a,b]);kdSnd(n>3?520:780,n>3?500:760,.3,.12)});
 later(12.2,()=>{nqLk=0;if(!ok())return;const q=nq(),z=300+p.lv*20,i=mkItem(lvA(Math.min(14,(S.vs?S.vs.a:S.a).n))+2,3,w,p.cls);q.s=5;p.gold+=z;const at=!put(i);if(at)item(i,P.x,P.y);save();
  xAn('shout',.6);SN.lvl();ring(P.x,P.y,3,'#ffd860',.9);for(let s=0;s<4;s++)later(s*1.6,()=>ok()&&nyShow(DZC[0]-1,DZC[1]-1));
  gain('#ffd060',`<i class="ry"></i><h3>З Новим роком!</h3><h2>${nqT(NQL.end)}</h2><div class="bx"><b>${esc(tr(i.n))}</b><br>${nqT(NQL.gold)}: ${z}</div>`,5);if(at)note(nqT(NQL.full));
  NQL.toast.forEach(([k,a,b],n)=>later(5+n*2.4,()=>{if(ok()){dzCt=9;nqCry(k,[a,b])}}));later(18,()=>{if(!ok())return;const d=nqD();if(d){d.s='Сніговик';puff(d.x,d.y,'#e8f2ff',18,2.4,40)}note(nqT(NQL.bye),'#a8dcff')})})}
/* --- крок, малюнок, мета й список завдань --- */
const stNq=step;step=function(dt){stNq(dt);if(nqB&&P&&mode=='play')nqTick(dt)};
let nqSd=null;const enNq=enter;enter=function(){nqB=null;nqLk=0;const r=enNq.apply(this,arguments);if(!NYO||self.BOT||DEMO||!S||!P||!M)return r;
 if(dzOn()){const d=nqD();if(d)nqMan(d);if(d&&nqS()>4)d.s='Сніговик';if(dzQ()<4)later(5,()=>dzOn()&&dzQ()<4&&note(nqT(NQL.need),'#a8dcff'))}
 // запрошення раз на відвідини гри: стежка й камінь є лише в тих, хто вже може ними піти
 else if(S.tw==1&&!S.vs&&nqS()<5&&M.obj.some(o=>o.k=='frg'||o.k=='frw'&&dzUp())&&nqSd!=S.p){nqSd=S.p;later(6,()=>S&&S.tw==1&&!S.vs&&mode=='play'&&note(nqT(NQL.call),'#a8dcff'))}return r};
nyTop_=()=>{if(nqB)nqDraw()};
const gpNq=gpObj;gpObj=function(){const r=gpNq();return nqB&&r[0]&&r[0]==near?[near,'Кинути']:r};
const nqGoal=()=>{const s=nqS();return nqB?near:!s?nqP('frdan'):s==2?NQF.filter(k=>!nq().g.includes(k)).map(nqP).filter(Boolean).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]:nqLk?null:nqD()};
const glNq=goal_;goal_=function(){return S&&P&&M&&nqOn()?nqGoal()||null:glNq()};
const nqTx=()=>{const s=nqS();return nqB?nqT(NQL.q[5])+NQF.filter(k=>!nqB.hp[k]).length+' / 5':nqT(NQL.q[s])+(s==2?nq().g.length+' / 5':'')};
const qkNq=qTrack;qTrack=function(){const L=qkNq();return nqOn()?[{m:1,t:nqT(NQL.t),l:[{x:nqTx(),d:0}]}]:L};const qtNq=qText;qText=function(){return nqOn()?nqTx():qtNq()};
/* --- новорічні шапки: окремий шар поверх готових постатей і портретів, лише в таборі друзів і лише у свято --- */
const NYP={};if(NYO&&!self.BOT){const s=document.createElement('script');s.src='boss/nyhat.js?r=3';document.head.append(s)}
const spNq=sprite;sprite=function(k,an,i,dir,x,y,o){const r=spNq.apply(this,arguments);if(nyIn&&DZN[k]&&BS[k]&&BS['nh_'+k])k=='frsev'?spNq('nh_'+k,an,i,dir,x,y,o):spNq('nh_'+k,'idle',(T*5+k.charCodeAt(3)|0)%8,dir,x,y,o);return r};
{const h=document.createElement('img');h.id='tkw';h.alt='';h.hidden=true;$('tkp').append(h);const t=talkL;talkL=function(){t();const k=TK&&TK.l[TK.i][0]=='b'&&TK.sp,on=NYO&&!!k&&NYP[k]&&dzOn()&&!(vAsk()||vEy14());h.hidden=!on;if(on)h.src=NYP[k]}}
/* --- опівночі 2 січня свято гасне й у вже відкритій грі. Відлік і розмову даємо закінчити, а табір друзів збирається наново без ялинок і ями в стінах, герой лишається там, де стояв --- */
function nyStop(){if(!NYO||nyQ||nyOn())return;const h=!!(S&&P&&M)&&nyHere();if(h&&(mode!='play'||nqLk||P.hp<=0))return;NYO=false;nqB=null;if(!h)return;
 const x=P.x,y=P.y;dzMove(()=>{dzKeep();S.vs.fr=1;dzArea(0,{ch:dzP().ch});S.tw=7;return()=>sol(x,y)?[M.start.x,M.start.y]:[x,y]});note(nqT(NQL.end2),'#a8dcff')}
if(!self.BOT)setInterval(nyStop,1000);
