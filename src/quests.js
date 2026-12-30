// Нові завдання актів II-V. Одне на локацію, опис лежить у QQ[n] (сам акт у queen.js, yasna.js, eyes.js, retrn.js).
// Діють лише там, де newArea поставила S.a.qv=2; хто був посеред локації, догрює старе з actN.js.
// QQ[n]: {t назва, j рядок журналу, txt() що робити, goal(), near(o), act(o), draw(e,a,b,put,lit), tick(dt), gen(m) змінити карту, den() внутрішнє місце (S.tw=4), go() після входу, talk(k), dlg розмова з босом}
// Предмети завдання: 'qo' (можна натиснути, підпис o.s) і 'qp' (лише малюнок). Стан лежить у S.a, рішення, що згадаються пізніше, у S.p.q2.
const QQ={},qq=()=>S&&S.a&&S.a.qv==2&&S.a.n>2&&!S.vs&&!self.BOT&&!DEMO&&!S.a.fin?QQ[S.a.n]||null:null,q2S=()=>S.p.q2||(S.p.q2={});
QNR.qo=2.2;QNR.qp=.01;
const naQQ=newArea;newArea=function(n){naQQ(n);if(QQ[n]&&!S.vs&&!self.BOT&&!DEMO)S.a.qv=2};
const qqPl=()=>{const q=qq();return q&&q.pl?tq(q.pl):''};
const qqO=(m,k,id,x,y,o)=>{const q={k,id,x,y,hd:k=='qp'?1:0,...o};m.obj.push(q);return q},qqF=id=>M.obj.find(o=>(o.k=='qo'||o.k=='qp')&&o.id==id),qqNr=L=>{let b=null,d=1e9;for(const o of L){const l=Math.hypot(o.x-P.x,o.y-P.y);if(l<d){d=l;b=o}}return b};
// завдання зроблено: досвід за коротшу дорогу, очко вміння й золото, далі бос
function qqWin(t,s,xpk){const p=S.p,i=S.a.n-3;S.a.st=2;(p.qd2=p.qd2||[])[S.a.n]=1;p.pt+=1;const G=600+i*300;p.gold+=G;SN.know();flash=.4;save();gain('#c8f060',`<i class="ry"></i><h3>${tr('Завдання виконано')}</h3><h2>${tq(qq().t)}</h2><div class="bx">${tq(t)}</div><div class="bx">${tq(['Очко вміння й золото: ','Skill point and gold: '])}${G}</div>`,5.4);later(.5,()=>{xp(need(p.lv)*(xpk||.8));rqQuest(lvA(S.a.n)+2,P.x,P.y);dots()});if(s)later(5.6,()=>note(tq(s),'#ffd95e'))}
const gaQQ=genArea;genArea=function(n,seed){const m=gaQQ(n,seed),q=qq();if(!q||n!==S.a.n||seed!==S.a.seed)return m;const A=m.obj.filter(o=>['a2b','a2i','a3s','a4h','a4n','a5m'].includes(o.k)).map(o=>[o.x,o.y]);if(A.length)m.sva=A;if(q.gen)q.gen(m);return m};
const gdQQ=genDen;genDen=function(){const q=qq();return q&&q.den?q.den():gdQQ()};
const enQQ=enter;enter=function(){const q0=qq();if(q0&&q0.pre)q0.pre();const r=enQQ.apply(this,arguments),q=qq();if(q&&q.go)q.go();return r};
const stQQ=step;step=function(dt){stQQ(dt);if(QBK&&mode!='book')QBK=null;const q=qq();if(!q||!P||P.hp<=0||mode!='play'||win)return;if(q.tick)q.tick(dt);if(es.some(e=>e.fd))fdTick(dt)};
const qnQQ=qNear;qNear=function(o){const z=qq();if(z&&z.near2){const r=z.near2(o);if(r!=null)return r}if(o.k=='qo'){const q=qq();return q&&q.near?q.near(o):0}if(o.k=='qp')return 0;return qnQQ(o)};
const acQQ=act;act=function(){const q=qq(),o=near;if(q&&o){if(o.k=='qo'){if(qNear(o))q.act(o);return}if(q.act&&o.k!='npc'&&q.act(o))return}return acQQ()};
const tkQQ=talk;talk=function(k){const q=qq();if(q&&q.talk&&q.talk(k))return;return tkQQ(k)};
const qtQQ=qText;qText=function(){const q=qq();if(!q||S.a.st!=1||S.tw==2||S.tw==7||S.tw==3)return qtQQ();return tq(q.txt())};
const qkQQ=qTrack;qTrack=function(){const q=qq();if(!q||!P||S.a.st!=1||S.tw==2||S.tw==7||S.tw==3||JG&&JG.st==1)return qkQQ();return[{m:1,t:tq(q.t),l:[{x:tq(q.txt())},...(q.sub?q.sub().map(s=>Array.isArray(s)?{x:tq(s)}:s):[])]}]};
const glQQ=goal_;goal_=function(){const q=qq();if(!q||!P||!M||S.a.st!=1||S.tw!=0&&S.tw!=4)return glQQ();return q.goal()||null};
const ptQQ=portal;portal=function(){const q=qq();if(q&&S.tw==4){if(mode=='play'&&P.hp>0)q.leave?q.leave():qqOut();return}return ptQQ()};
// хтось іде слідом героя: H слід, qFol веде одного до точки сліду
const qTrl=H=>{const h=H[0];if(!h||Math.hypot(h[0]-P.x,h[1]-P.y)>.4){H.unshift([P.x,P.y]);if(H.length>40)H.pop()}},qFol=(k,t,dt,v)=>{if(!t)return;const x=t[0]-k.x,y=t[1]-k.y,l=Math.hypot(x,y);if(l<.35){k.an='idle';return}const m=Math.min(l,(l>4?v*1.3:v)*dt);k.x+=x/l*m;k.y+=y/l*m;k.an='walk';k.fr=(k.fr||0)+dt*11;k.d=dirOf(x,y)};
const qqIn=()=>{S.a.den=[P.x,P.y+.3];fdOut(300,1);later(.35,()=>{S.tw=4;enter()})},qqOut=()=>{fdOut(300,1);later(.35,()=>{S.tw=0;S.a.rs=S.a.den;enter()})};
// перезавантаження гри всередині: місця без коштів на вихід немає, тож повертаємо до входу
const qdQQ=qDraw;qDraw=function(e,a,b,put,lit){const z=qq();if(z&&z.draw2&&z.draw2(e,a,b,put,lit))return 1;if(e.k!='qo'&&e.k!='qp')return qdQQ(e,a,b,put,lit);const q=qq();if(!q)return 1;if(e.lk){if(!e.nsh)shd(e.x,e.y,e.sh||.42);sprite(e.lk,e.an||'idle',e.an=='walk'?(e.fr|0)%8:(T*2.4+(e.w||0)|0)%4,e.d==null?2:e.d,e.x,e.y,{t:e.tn,a:e.al})}if(e.im)put(ob(e.im));if(q.draw)q.draw(e,a,b,put,lit);if(e.k=='qo'&&e.s&&Math.hypot(e.x-P.x,e.y-P.y)<(e.ls||9)&&(e.lb||qNear(e)))labels.push({x:a,y:b-(e.lh||70),s:tq(e.s),c:e.c||'#ffe0a0',o:e});return 1};
// журнал: нові назви там, де грали нове
const jrQQ=journal;journal=function(){jrQQ();if(!S||S.a.n<3)return;const i=S.a.n>11?S.a.n-12:S.a.n%3,B=[...$('mp').querySelectorAll('.jq')].reverse(),d=S.p.qd2||[];for(let k=0;k<=i;k++){const n=S.a.n-i+k,q=QQ[n],e=B[k*2];if(!q||!e||!(d[n]||n==S.a.n&&S.a.qv==2))continue;e.querySelector('b').textContent=tq(q.t);e.querySelector('span').textContent=tq(q.j)}};
// бос говорить інакше, якщо завдання нове; q.dlg() може додати й свій вибір
const tbQQ=talkB;talkB=function(){const q=qq();if(!q||!q.dlg||S.tw!=2||S.a.bd||mode!='play'||P.hp<=0||S.a.tk)return tbQQ();const e=es.find(e=>e.d.boss);if(!e||e.st!='idle')return;S.a.tk=1;const d=q.dlg(e);tkOpen({e,sp:e.k,nm:e.d.n,vx:e.k,l:d.l.map(([w,x])=>[w,tq(x)]),bt:[...(d.bt||[]).map(([n,f])=>[tq(n),f]),['Битися',()=>talkE(1)],['Ще мить',()=>talkE(0)]]})};
// корабельна книга й інші записи: той самий вигляд, що в книги гри, але зі своїми сторінками
let QBK=null;const bkQQ=book;book=function(i){if(!QBK)return bkQQ(i);bkI=clamp(i,0,QBK.length-1);const[a,b,c,d]=QBK[bkI].map(tq);$('bkl').innerHTML=`<h3>${a}</h3>${b}`;$('bkr').innerHTML=`<h3>${c}</h3>${d}`;$('bkn').textContent=(bkI+1)+' / '+QBK.length;$('bkp').disabled=!bkI;$('bkx').disabled=bkI==QBK.length-1};
const qBook=L=>{QBK=L;bkBack='play';SN.drop();panels(null,null);show('book');book(0)},obQQ=openBook;openBook=function(){QBK=null;return obQQ()};
/* --- власні підлоги: 40 палуба, 41 нутро Жаборода --- */
TH[40]={bg:'#04070f',amb:[74,82,108],fog:'#060a14'};TH[41]={bg:'#120406',amb:[128,82,78],fog:'#1c0808'};
const srQQ=surf;surf=function(t,u,v){if(t!=40&&t!=41)return srQQ(t,u,v);const f=fb(u*5,v*5,80,14),n=fb(u*1.5,v*1.5,24,3);
 if(t==40){const X=u*2.4,r=Math.floor(X),q=X-r,j=Math.floor(v*.5+hash(r,7)*3),e=v*.5+hash(r,7)*3-j,s=hash(r%32+9,j%32+3),gr=fb(u*14,v*1.1,40,21),gap=Math.min(q,1-q)<.06||Math.min(e,1-e)<.02;let c=mx3([62,46,34],[104,80,58],s*.6+gr*.5);if(gap)c=[22,16,14];const w=Math.abs(q-.5)<.06&&(e<.06||e>.94);if(w)c=[34,32,34];const sn=sm(.52,.74,fb(u*.8+3,v*.8,13,22)+f*.08);c=mx3(c,[196,212,232],sn*.8);return[gap?.1:.42+gr*.14+sn*.2,c,0]}
 const k=vor(u*.9,v*.9,14,6),r=1-sm(.02,.16,k[0]),w=.5+.5*Math.sin((u+v)*2.2+n*5);let c=mx3([104,34,36],[176,82,74],w*.6+f*.3);c=mx3(c,[70,16,24],r*.8);c=mx3(c,[226,150,120],sm(.86,1,w)*.4);return[.3+w*.32-r*.25+f*.1,c,r<.2?.6:.3]};
const scQQ=scene;scene=function(t){if(t!=40&&t!=41)return scQQ(t);if(SETS[t])return SETS[t];const L=t==40?['q_rail','q_rail','q_rail','q_rail']:['q_fold0','q_fold1','q_fold2','q_fold0'];return SETS[t]={f:floorSet(t),c:null,cd:null,tr:(t==40?['q_rail']:['q_fold1','q_fold3']).map(ob),lo:L.map(ob)}};
RVD[40]=['#16304e','#4a7aa8'];RVD[41]=['#3a0a10','#7a2a28'];RAF[40]=['#a8c8ec',.12];RAF[41]=['#a04a44',.14];
OBJ.q_rail=()=>pr([[[0,0,0],[0,0,.62],.07,.07,'#4a3424'],[[0,0,.62],[0,0,.7],.1,.08,'#6a4c34'],[[-.5,0,.5],[.5,0,.5],.05,.05,'#5a402c'],[[0,-.5,.5],[0,.5,.5],.05,.05,'#5a402c'],[[0,0,.7],[0,0,.73],.09,.07,'#d8e4f4']],44,52,38,40);
for(let i=0;i<4;i++)OBJ['q_fold'+i]=()=>pr(Array.from({length:6},(_,k)=>{const a=k/6*TAU+i,h=[.5,.8,.6,2.1][i]*(.7+hash(i,k)*.6);return[[Math.cos(a)*.34,Math.sin(a)*.34,0],[Math.cos(a)*.16,Math.sin(a)*.16,h],.3,.14,['#8a3438','#a04a46','#6a2028'][k%3]]}),70,120,104,34);
