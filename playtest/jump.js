// Меню стрибків плейтесту: «Одразу туди» й «Біля входу», правильні відповіді на екрані. Лише для цієї сторінки, у гру не йде.
(()=>{
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
let cls='bar',cur=load('jcur')??-1,busy=0;
const fresh=(n,o)=>{const p=newHero(cls),old=S&&S.p&&S.p.vl;Object.assign(p,{pr:1,kd:1,rg:1,rn:3,wk:1,chr:1,eh:1,lv:48,acts:4,frn:1,wd:1,qr:Object.fromEntries(RWK.map(k=>[k,2])),gold:500,at:[40,30,60,30],fl:9,flm:9,ml:9,mlm:9,fr:{q:4,b:[1,1,1],ch:[0,1],on:1}},o||{});const i=mkItem(40,3,'wp',cls);if(i){i.so=i.so||[];p.eq.wp=i}S={v:2,p,a:null};newArea(n);Object.assign(S.a,{q:3,qx:1,sqd:1,sg:1,sh:[1,1,1],bd:0,pu:0,hi:1,tk:1,st:0,inn:1,kn:1});if(!p.vl)p.vl={k:[0,0,0],bk:1};return p};
const V=(k,o)=>({vl:{k:[...k],bk:1,...o}}),K0=[0,0,0],K3=[1,1,1];
const at=(x,y,dx,dy)=>{P.x=x;P.y=y;P.dir=dirOf(dx||-1,dy||0);P.inv=3;flT=0;gfk=-1};
const near_=(o,r=1.7)=>{for(const q of[r,r+.8,r+1.6])for(let i=0;i<16;i++){const a=PI/2+(i%2?-1:1)*(i+1>>1)*TAU/16,x=o.x+Math.cos(a)*q,y=o.y+Math.sin(a)*q;if([-1,0,1].every(v=>[-1,0,1].every(u=>!sol(x+u*.4,y+v*.4))))return at(x,y,o.x-x,o.y-y)}at(o.x,o.y+r,0,-1)};
const obj=f=>M.obj.find(f),abyss=(n,p)=>{fresh(n,p);S.tw=3;if(n>2)S.a.abr=[0,0,0];enter()},frc=(p,f)=>{fresh(0,p);S.tw=1;enter();dzGoCamp(0);if(f)f()};
const camp_=(n,p,f)=>{fresh(n,p);S.tw=0;enter();const c=[M.cx+.5,M.cy+2.4];if(!sol(...c))at(...c,0,1);f&&f()};
const LD=n=>n<3?null:n<6?[a2Rd,a2Load,a2Pc]:n<9?[a3Rd,a3Load,a3Pc]:n<12?[a4Rd,a4Load,a4Pc]:[a5Rd,a5Load,a5Pc];
const L=[
 ['Прохід біля духа',0,()=>{abyss(0,V(K0));at(60.6,58.8,1,0)},()=>{fresh(0,V(K0));S.tw=1;enter();near_(obj(o=>o.sp)||obj(o=>o.k=='cool'))},'Увійди в портал до духа. Прохід праворуч'],
 ['Статуя в кінці проходу',0,()=>{abyss(0,V(K0));at(79.6,58.6,1,0)},()=>{abyss(0,V(K0));at(60.6,58.8,1,0)},'Статуя в кінці проходу ламається з десятого удару'],
 ['Чорний із статуї: «Вибачайся»',0,()=>{abyss(0,V(K0));at(80.4,58.8,1,0);vBrk()},()=>{abyss(0,V(K0));at(79.6,58.6,1,0)},'Удар статую десять разів'],
 ['Поламане місце: шифр із ключем і шестеро',0,()=>{abyss(0,V(K0));vGo(9,[79.5,58.6])},()=>{abyss(0,V(K0));at(79.6,58.6,1,0)},'Удар статую десять разів і говори з чорним'],
 ['За краєм першого табору',0,()=>{edge();vGo(10,[45.8,57])},()=>{edge();at(49,57.6)},'Іди вліво, у порожнє місце між двома вогнями'],
 ['Поле: герой висить, п’ять загадок',0,()=>{edge();S.a.vr=[1,45.8,57,0];S.tw=11;enter()},()=>{edge();vGo(10,[45.8,57])},'Підійди до чорного, що сидить, далі він сам'],
 ['Сєва: «Хто такий чорний силует?»',0,()=>frc(V([1,1,0],{w:2}),()=>sev(1)),()=>frc(V([1,1,0]),()=>sev(0)),'Заговори з Сєвою й тричі постав червоне питання'],
 ['Чорний протикає героя',0,()=>frc(V([1,1,0],{w:2}),()=>vGo(12,[DZC[0]+1.6,DZC[1]+1.8])),()=>frc(V([1,1,0],{w:2}),()=>sev(0)),'Постав Сєві червоне питання ще раз'],
 ['Темне поле: лопата, могила, уламок',0,()=>frc(V([1,1,0],{w:2}),()=>{S.a.vr=[7,DZC[0]+1.6,DZC[1]+1.8,1];S.tw=15;enter()}),null,''],
 ['Ворота',0,()=>frc(V(K3),()=>{at(DZC[0]+8.4,DZC[1]+3.4);vGo(13)}),()=>frc(V(K3),()=>at(DZC[0]+5.4,DZC[1]+2.6,1,0)),'Іди вправо, у порожнє місце за табором'],
 ['За воротами: правда',0,()=>frc(V(K3),()=>{at(DZC[0]+8.4,DZC[1]+3.4);vGo(14)}),()=>frc(V(K3),()=>{at(DZC[0]+8.4,DZC[1]+3.4);vGo(13);at(55,55.4,1,-1)}),'Підійди до воріт і відчини їх'],
 ['Ліс, де лежить пляшка Сєви',0,()=>frc(V(K3,{m:1,b:1}),()=>{S.a.vr=[7,DZC[0]-5.6,DZC[1]-2.2,1];S.tw=16;enter();at(V16B[0]+1.6,V16B[1]+1.4,-1,-1)}),()=>frc(V(K3,{m:1,b:1}),()=>{S.a.vr=[7,DZC[0]-5.6,DZC[1]-2.2,1];S.tw=16;enter();}),'Іди стежкою до галявини й підніми пляшку'],
 ['Книга із замазаним іменем',0,()=>frc(V(K0),()=>{at(DZC[0]-5,DZC[1]+4);later(.5,vBook)}),()=>frc(V(K0),()=>at(DZC[0]-4,DZC[1]+3)),'Книга лежить поруч'],
 ['Нові розмови з Сєвою',0,()=>frc(V(K3,{m:1,b:2}),()=>{const o=dzSv();o.m='idle';o.t=99;near_(o);later(.6,()=>dzTalk('frsev'))}),()=>frc(V(K3,{m:1,b:2}),()=>{const o=dzSv();o.m='idle';o.t=99;near_(o,2.6)}),'Заговори з Сєвою'],
 ['Руна з «Хто я?»',0,()=>{rune();panels(null,'inv')},()=>{rune();gain('#fff',`<i class="ry"></i><h3>Руна з «Хто я?»</h3><img class="ic" alt="" src="${dsIcon('nul',1)}"><h2>Чорна постать</h2>`,6)},'Відкрий сумку: руна стоїть серед інших']];
const sev=t=>{const o=dzSv();o.m='idle';o.t=99;near_(o,t?1.7:2.6);if(t)later(.6,()=>dzTalk('frsev'))};
const edge=()=>{fresh(0,V(K0));S.tw=1;enter()},rune=()=>{const p=fresh(0,V(K0));p.eq.ds=mkDs('nul',1);p.eq.d2=mkDs(DSK[0],1);p.eq.d3=mkDs(DSK[1],1);S.tw=1;enter()};
const hint=t=>{H.textContent=t;H.hidden=!t};
function go(i,en){if(busy)return;const q=L[i],d=(en=en&&q[3]?1:0,LD(q[1])),run=()=>{busy=0;box.hidden=true;hint('');try{panels(null,null);TK=null;VG=null;lat.length=0;q[en?3:2]();store('jcur',cur=i);if(en)hint(q[4]);if(mode!='play'&&mode!='pan'&&mode!='talk')show('play')}catch(e){console.error(e);hint('Помилка: '+e.message)}lab()};if(!d||d[0]())return run();busy=1;box.hidden=true;const t=setInterval(()=>hint('Завантажую акт: '+(d[2]?d[2]():0)+'%'),200);d[1](()=>{clearInterval(t);run()})}
/* --- вигляд --- */
const bar=el('div'),box=el('div'),A=el('div'),H=el('div');bar.id='jb';box.id='jx';A.id='ja';H.id='jh';box.hidden=A.hidden=H.hidden=true;
const b1=el('button','','Плейтест'),b2=el('button');bar.append(b1,b2);const lab=()=>{b2.textContent=cur+1<L.length?'Далі: '+(cur+2):'Спочатку'};lab();b1.onclick=()=>{box.hidden=!box.hidden};b2.onclick=()=>go(cur+1<L.length?cur+1:0,1);
const hd=el('div','jhd','<b>Плейтест. Збереження тут окремі, твоя гра не зміниться.</b>'),X=el('button','','Закрити');X.onclick=()=>box.hidden=true;hd.append(X);box.append(hd);
const cl=el('div','jcl');for(const k of CK){const b=el('button',k==cls?'on':'');b.textContent=CLS[k].n;b.onclick=()=>{cls=k;[...cl.children].forEach(c=>c.className=c==b?'on':'')};cl.append(b)}box.append(cl);
L.forEach((q,i)=>{const r=el('div','jr');r.append(el('span','',(i+1)+'. '+q[0]));const a=el('button','','Одразу туди'),b=el('button','','Біля входу');a.onclick=()=>go(i,0);b.onclick=()=>go(i,1);if(!q[3]){b.style.visibility='hidden'}r.append(a,b);box.append(r)});
document.body.append(bar,box,A,H);for(const e of[bar,box])for(const t of['pointerdown','mousedown','touchstart','touchmove','click','wheel'])e.addEventListener(t,v=>v.stopPropagation(),{passive:true});
// правильні відповіді видно одразу
setInterval(()=>{let t='';if(S&&S.p&&S.p.vl&&vT==9){const v=S.p.vl;if(v.h9==2&&!v.k[0]){const[x,y]=V9P[v9Q.indexOf(5)],[a,b]=iso(x,y),[c,d]=iso(P.x,P.y);t='Відповідь: торкнись того, що без тіні '+['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(b-d,a-c)/PI*4)+8)%8]}else t=v.k[0]?'':'Відповідь: ключ '+V9X[v9L()].k+'. '+v9D().join(' / ')}else if(S&&S.p&&S.p.vl&&vT==15&&!S.p.vl.k[2]&&!VG){t=M.dg>2?'Відповідь: забери уламок із руки':M.sp?'Відповідь: іди слідом крові вліво вгору й копай тричі':'Відповідь: лопата праворуч, біля сухого дерева'}else if(S&&S.p&&S.p.vl&&vT==11&&!S.p.vl.k[1]){const r=S.p.vl.r||0;if(V11[r])t='Відповідь на загадку '+(r+1)+': '+(V11[r].a.length==5?V11[r].a:+V11[r].a)}if(A.textContent!=t)A.textContent=t;A.hidden=!t;bar.classList.toggle('dn',mode=='play'||mode=='pan');if(vT&&!H.hidden)hint('')},250);
self.JMP={go,L,set:c=>cls=c};
// одразу відкрити список, без акаунтів і меню
const t0=setInterval(()=>{if(typeof S=='undefined'||!document.body)return;if(['menu','msg'].includes(mode)&&!P){clearInterval(t0);if(mode=='msg')menu();box.hidden=false}},200)})();
