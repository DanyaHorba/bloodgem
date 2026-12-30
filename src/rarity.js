// Чотири рівні речей (просив Даня, «саме як Diablo 2»): звичайна, незвичайна, рідкісна, легендарна.
// i.r: 0 звичайна, 1 незвичайна, 2 рідкісна, 3 легендарна, 4 легендарна з набору (для гравця той самий рівень).
// Усі шанси тут: RQT рівень речі за джерелом [звичайна, незвичайна, рідкісна, легендарна] у відсотках, RQN як часто річ падає взагалі,
// RQS камені творення. З боса завжди рівно одна річ або камінь. Старі речі в сумках не перераховуються.
const RQT={mob:[56,42.2,1.7,.1],elite:[54,43.4,2.4,.2],ep:[50,44.3,5.2,.5],chest:[53,43.6,3.1,.3],boss:[0,32,60,8],quest:[53,38,8.4,.6],gift:[0,72,27,1],cat:[0,92.5,7,.5],cube:[0,90,9.6,.4]},
 RQN={mob:.012,elite:.16,ep:.55,bar:.02,chest:.42},RQS={elite:[.03,.002,0],ep:[.09,.014,.001],chest:[.03,.003,0],boss:[0,.12,.03],quest:[.12,.02,.002]};
const rqR=(k,min)=>{const t=RQT[k];let q=Math.random()*(t[0]+t[1]+t[2]+t[3]);for(let r=0;r<4;r++)if((q-=t[r])<0)return Math.max(r,min||0);return Math.max(1,min||0)},
 rqSt=k=>{const s=RQS[k];if(!s)return 0;let q=Math.random();for(let t=3;t>0;t--)if((q-=s[t-1])<0)return t;return 0};
const rqStone=t=>({sl:'ch',st:t,r:t,il:1,w:1,h:1,b:0,c:'x',s:{},n:RQC[t-1].n,id:Math.random().toString(36).slice(2,9)}),
 rqGear=(il,k)=>Math.random()<.09?mkCharm(il):mk2(il,rqR(k),S.p.cls,0,rqSl()),
 // порожнє місце на герої заповнюється скоріше: на початку гри речей менше, ніж було, тож хай вони будуть потрібні
 rqSl=()=>{const e=S.p.eq,L=Object.keys(RQK).filter(k=>k=='ri'?!e.r1&&!e.r2:!e[k]);return L.length&&Math.random()<.65?pick(L):null};
// що падає з ворога; бос без рідкісної речі не буває двічі поспіль (S.p.bw)
function rqLoot(e){const k=e.d.boss||e.k=='bear'?'boss':e.ep?'ep':e.el?'elite':'mob',lv=e.lv;
 if(k=='boss'){const s=rqSt(k);if(s){item(rqStone(s),e.x,e.y);return}const p=S.p,r=rqR(k,p.bw?2:1),h=r<2?hsDrop(k,lv):null;p.bw=r>1||h?0:1;item(h||mk2(lv,r,p.cls,0,rqSl()),e.x,e.y);return}
 if(Math.random()<RQN[k])item(hsDrop(k,lv)||rqGear(lv,k),e.x,e.y);const s=rqSt(k);if(s)item(rqStone(s),e.x,e.y)}
// завдання в локації (вузли, печатки, вартові): одна річ або камінь
function rqQuest(il,x,y){const s=rqSt('quest');item(s?rqStone(s):hsDrop('quest',il)||mk2(il,rqR('quest'),S.p.cls,0,rqSl()),x,y)}
function rqChest(il,x,y){if(Math.random()<RQN.chest)item(rqGear(il,'chest'),x,y);const s=rqSt('chest');if(s)item(rqStone(s),x,y)}

/* --- сила рівнів: кожен наступний справді кращий, на будь-якій локації --- */
const RQB={flat:[1,1.16,1.4,1.68],o:[1,1.25,1.5,1.8]},RQK={wp:['flat'],ar:['arm','life','dod','es'],of:['arm','life','as','crit','mana','dmg'],gl:['as','arm','dod','es'],be:['life','arm','dod','es'],bo:['spd','arm','dod','es'],ri:[],am:[]},
 RQG=['wp','of','ar','gl','bo','be'],RQX=new Set(['proj','blade','sk','trail','last','skull']);
UNI.push(['wp','Останнє слово',{dmg:30,crit:10,cm:50}],['wp','Нічна варта',{as:20,slow:25,dmg:20}],['of','Голос із колодязя',{mana:40,mreg:2,dmg:20}],['gl','Десять свідків',{crit:8,dmg:20,burn:30}],['bo','Утікач із шибениці',{spd:16,dod:6,life:35}],['be','Тугий зашморг',{dmg:22,crit:6,arm:20}],['ar','Шкура останнього вовка',{as:14,ls:1.6,life:45}]);
// рідкісна має власне ім'я, а під ним видно, що це за річ (i.bn)
const RQ1=['Жало','Кара','Попіл','Тінь','Клятва','Спрага','Слід','Шепіт','Гнів','Спокута','Вирок','Тягар'],RQ2=['сивого ворона','гіркого полину','порожнього трону','вовчої зими','глухої води','старого боргу','сорока ночей','забутих імен','чорного хліба','останнього дзвону','німої дзвіниці','сліпого поводиря'],
 rqNm=R=>RQ1[R()*RQ1.length|0]+' '+RQ2[R()*RQ2.length|0],
 rqBn=i=>RQG.includes(i.sl)?(i.sl=='wp'||i.sl=='of'?BASE[i.sl][i.c]:FMN[i.sl][i.f||0])[i.b]:BASE[i.sl][i.b];
const rqAdd=(i,k,v)=>{i.s[k]=+((i.s[k]||0)+v).toFixed(1)};
function rqAff(i,n,q,R){const has=new Set(Object.keys(i.s)),pool=AFF.filter(a=>!has.has(a[0])),L=[];for(let k=0;k<n&&pool.length;k++){const a=pool.splice(R()*pool.length|0,1)[0],v=a[1]*(1+i.il*.09)*(.8+R()*.4)*q*(1+.5*clamp(1-i.il/16,0,1));rqAdd(i,a[0],a[0]=='sk'?1:a[1]<2?Math.max(.1,v):Math.max(1,Math.round(v)));L.push(a)}return L}
function rqTh(i,k){const Z=THM[i.th];if(Z)for(const s in Z.s)rqAdd(i,s,Z.s[s]*(1+i.il*.07)*k)}
// один щабель угору. Так само складається й річ зі здобичі, і річ, яку підняли каменем: старе лишається, нове додається
function rqStep(i,R,u){const t=i.r+1,g=RQG.includes(i.sl),bn=rqBn(i),tail=i.anc?' «Печать»':'';for(const k of RQK[i.sl])if(i.s[k]>0){const m=k=='flat'?RQB.flat:RQB.o;i.s[k]=+(i.s[k]*m[t]/m[t-1]).toFixed(1)}
 if(g&&!i.th)i.th=THK[hs_(i.id)%THK.length];i.r=t;
 if(t==1){const L=rqAff(i,2,1.45,R);if(g){rqTh(i,.9);i.n=bn+' '+THM[i.th].n+tail}else i.n=bn+' '+L[0][2]}
 else if(t==2){for(const k in i.s)if(!RQK[i.sl].includes(k)&&!RQX.has(k)&&i.s[k]>0)i.s[k]=+(i.s[k]*1.15).toFixed(1);rqAff(i,2+(R()<.5),1.6,R);if(g)rqTh(i,.5);i.n=rqNm(R)+tail;i.bn=bn}
 else{let L=UNI.filter(x=>x[0]==i.sl);if(u)L=L.filter(x=>x[1]!=u);const q=L[R()*L.length|0],m=.95+i.il*.038;for(const k in q[2]){const v=q[2][k];if(v>0)rqAdd(i,k,RQX.has(k)?v:v*m*(k=='crit'||k=='spd'||k=='dod'||k=='as'||k=='cdr'?.75:1))}for(const k in i.s)if(k!='flat'&&!RQX.has(k)&&!RQK[i.sl].includes(k)&&i.s[k]>4)i.s[k]=Math.ceil(i.s[k]);i.n=q[1]+tail;i.bn=bn}
 return i}
const mkRq=mkItem;mkItem=function(il,r,slot,cls,R){R=R||Math.random;if(!(r>0))return mkRq(il,0,slot,cls,R);r=Math.min(3,r);const i=mkRq(il,0,slot,cls,R);if(!RQK[i.sl])return i;while(i.r<r)rqStep(i,R);
 if(i.so){const n=i.sl=='wp'?[0,1+(R()<.5),2,2+(R()<.4)][r]:[0,1,1+(R()<.3),2][r];i.so=Array(n).fill(null)}kbRoll(i,il,r,cls,R);return i};
// частина набору: легендарна, а друга й третя річ того ж набору дають ще. Коли одна вже є, наступна легендарна частіше з того ж набору
function rqSet(il,cls,R){const own=[...Object.values(S.p.eq),...S.p.bag,...HR.st].filter(i=>i&&i.set!=null),c=[];SETS_.forEach((s,n)=>{if(n<HS0)for(const k in s.p)if(!own.some(i=>i.set==n&&i.sl==k))c.push([n,k])});const a=c.filter(q=>own.some(i=>i.set==q[0]));if(!c.length||R()>(a.length?.6:.25))return null;
 const[n,k]=pick(a.length?a:c),i=mkItem(il,2,k,cls,R),d=SETS_[n].p[k];for(const z of RQK[k])if(i.s[z]>0){const m=z=='flat'?RQB.flat:RQB.o;i.s[z]=+(i.s[z]*m[3]/m[2]).toFixed(1)}for(const z in d[1])rqAdd(i,z,z=='sk'?1:d[1][z]*(1+il*.05));i.r=4;i.set=n;i.bn=rqBn(i);i.n=d[0];return i}
// рідкісну треба впізнати, як у Diablo 2; легендарна показує ім'я одразу, щойно впала
mk2=function(il,r,cls,shop,sl){const R=Math.random,i=r==3&&rqSet(il,cls,R)||mkItem(il,r,sl||null,cls);if(!shop&&i.r==2)i.un=1;return i};

/* --- камені творення: піднімають річ на один рівень --- */
const RQL=['звичайну','незвичайну','рідкісну','легендарну'],RQC=[{n:'Синій камінь творення',c:'#7fb4ff'},{n:'Золотий камінь творення',c:'#ffe14a'},{n:'Вогняний камінь творення',c:'#ff8a3a'}];
const rqCan=(i,t)=>isHs(i)?t==2&&hsUp(i):!!i&&!i.gem&&!i.un&&!i.st&&!i.qr&&!!RQK[i.sl]&&i.r==t-1&&i.rw==null&&i.set==null&&!i.sh&&!i.w4&&!i.adm&&!i.nz;
// чому саме цю річ не можна
const rqWhy=(i,t)=>isHs(i)?t==2?'Ця частина комплекту вже відповідає твоєму рівню':'Частину комплекту перековує лише золотий камінь':!i||i.gem||!RQK[i.sl]?'Цей камінь лише для зброї, обладунків і прикрас':i.un?'Спершу впізнай цю річ':i.rw!=null?'Рунне слово вже тримає цю річ':i.r>2||i.sh||i.w4||i.nz?'Ця річ уже легендарна':'Цей камінь піднімає лише '+RQL[t-1]+' річ';
const RQI={},rqIc=(t,big)=>{const q=(big?'B':'')+t;if(RQI[q])return RQI[q];if(big)IK=1.6;const m=['#46506a','#5e5230','#4a2a22'][t-1],c=['#8ec2ff','#ffe060','#ff9a40'][t-1],d=['#2c5ab0','#b08018','#c83c10'][t-1];
 const im=paint(1,1,(S,L,R,J,x)=>{S(['M9 5L16 2.6 21.6 8 23 17 18 25.4 9 26 4.6 18 5 10z','M14 2L21 6 24.4 14 21 23 14 26.4 6.6 23 3.6 14 7 6z','M14 1.4L18.4 7 24 9 22.4 17 24 23 14 26.6 4 23 5.6 17 4 9 9.6 7z'][t-1],m,{b:[3,1,25,27],t:TX.etch});
  const g=['M13 7L10 13 15.4 15.6 12 22','M14 6V22M8.4 10L14 15 19.6 10','M14 5.6V22.6M9 9.6L14 14.6 19 9.6M8.6 19.6L14 14.6 19.4 19.6'][t-1];L(g,'#0a0705',4.4);L(g,d,3);L(g,c,1.5);if(t>1)for(const[X,y]of t==2?[[14,4.4],[14,24]]:[[14,14.6],[7.4,21.6],[20.6,21.6]])R(X,y,t==2?.9:1.3,c)});IK=1;return RQI[q]=im.toDataURL()};
const icRq=icon;icon=function(i){return i&&i.st&&i.sl=='ch'?rqIc(i.st):icRq(i)};const bgRq=bigIc;bigIc=function(i){return i&&i.st&&i.sl=='ch'?rqIc(i.st,1):bgRq(i)};
const isSt=i=>!!i&&i.sl=='ch'&&i.st>0;
// підняти річ: усе, що в ній було, лишається
function rqRaise(i,s){const t=s.st;if(!rqCan(i,t))return false;const p=S.p;if(!where(s))return false;rm(s);const h=sf.life;if(isHs(i))hsForge(i);else rqStep(i,Math.random);if(!i.kb)kbRoll(i,i.il,i.r,p.cls,Math.random);stats();P.hp=Math.min(sf.life,P.hp+Math.max(0,sf.life-h));save();dots();return true}
function rqShow(i){const c=rcl(i);panels(null,null);show('play');xAn('cast',.6);SN.rare(i.r);for(let k=0;k<i.r;k++)later(.1+k*.14,()=>P&&ring(P.x,P.y,1.6+k*1.1,c,.6));if(!calm&&GF.l<2)for(let j=0;j<20;j++){const w=j/20*TAU;fx.push({k:'p',x:P.x+Math.cos(w)*2.2,y:P.y+Math.sin(w)*2.2,z:4,vx:-Math.cos(w)*2.8,vy:-Math.sin(w)*2.8,vz:90,c:j%3?c:'#fff',t:.8,b:3})}
 gainS(c,`<i class="ry"></i><h3>${isHs(i)?'Частину перековано, рівень '+i.il:'Річ стала '+['','незвичайною','рідкісною','легендарною'][i.r]}</h3><img class="ic${i.sl=='wp'?' wpn':''}" alt="" src="${bigIc(i)}"><h2>${i.n}</h2>`,5)}
/* вибір речі: працює мишею, пальцем і джойстиком */
function rqPick(s){const p=S.p,L=[...Object.values(p.eq),...p.bag].filter(i=>rqCan(i,s.st));if(!L.length){note('Немає речі, яку підняв би цей камінь','#ffd95e');return}SN.ui();
 msg(RQC[s.st-1].n,'Яку річ підняти? Усе, що в ній є, залишиться.',[...L.map(i=>[i.n,()=>rqAsk(i,s)]),['Назад',()=>rqBack()]]);$('mb').classList.add('rqb');[...$('mb').children].forEach((b,k)=>{const i=L[k];if(!i)return;const on=Object.values(p.eq).includes(i);b.innerHTML=`<img alt="" src="${icon(i)}"><span style="color:${rcl(i)}">${i.n}</span><small>${i.bn?i.bn+', ':''}рівень ${i.il}${on?', одягнено':''}</small>`})}
function rqAsk(i,s){msg(i.n,'',[[isHs(i)?'Перекувати':'Підняти річ',()=>{if(rqRaise(i,s))rqShow(i);else rqBack()}],['Назад',()=>rqPick(s)]]);$('mp').innerHTML=`<span class="rqa"><img alt="" src="${bigIc(i)}"><span>${isHs(i)?`<b>рівень ${i.il}</b> → <b style="color:${rcl(i)}">рівень ${hsTo(i)}</b>`:`<b style="color:${rcl(i)}">${RAR[i.r][0]}</b> → <b style="color:${RAR[i.r+1][1]}">${RAR[i.r+1][0]}</b>`}</span></span>`}
const rqBack=()=>{show('play');panels(null,'inv')};const mgRq=msg;msg=function(){$('mb').classList.remove('rqb');return mgRq.apply(this,arguments)};
addEventListener('contextmenu',e=>{if(!S||!P||D||SIDE.includes(PL))return;const h=pickI(e.target),i=h&&h.i;if(!isSt(i)||where(i)!='bag')return;e.preventDefault();e.stopImmediatePropagation();$('tt').hidden=true;rqPick(i)},true);
// камінь можна й просто перетягнути на річ
addEventListener('pointerup',e=>{const d=D;if(!d||!d.on||!isSt(d.i))return;const el=document.elementFromPoint(d.cx,d.cy),h=el&&pickI(el);if(!h||!h.i||h.i===d.i||h.i.gem||h.i.sl=='ch'||h.i.sl=='ds')return;D=null;$('ghost').hidden=$('mark').hidden=true;e.stopImmediatePropagation();if(rqRaise(h.i,d.i))rqShow(h.i);else{note(rqWhy(h.i,d.i.st),'#ffd95e');redraw()}},true);
addEventListener('pointermove',()=>{const d=D;if(!d||!d.on||!isSt(d.i)||d.rq)return;d.rq=1;for(const e of document.querySelectorAll('#inv .slot[data-e],#inv .it')){const h=pickI(e);if(h&&rqCan(h.i,d.i.st))e.classList.add('ok')}});
const bdRq=body_;body_=function(i,sm){if(isSt(i)){const C=RQC[i.st-1];return`${pic(i)}<h3 style="color:${C.c}">${C.n}</h3><p>Робить ${RQL[i.st-1]} річ <span style="color:${C.c}">${['незвичайною','рідкісною','легендарною'][i.st-1]}</span></p><p>Усе, що в речі є, залишиться</p>`}const h=bdRq(i,sm);return i&&!i.gem&&!i.un&&i.bn&&SLOT[i.sl]&&i.rw==null?h.replace('<p>'+SLOT[i.sl]+', ','<p>'+i.bn+', '):h};
const itRq=itTip;itTip=function(i,k,plain){if(!isSt(i))return itRq(i,k,plain);const c=where(i);return`<div class="cmp"><div>${body_(i)}${plain?'':`<p class="ac">Права кнопка: ${c!='bag'?'до сумки':PL=='shopp'?'продати за '+gp(i):PL=='stashp'?'до скрині':PL=='cubep'?'до куба':'підняти річ'}</p>`}</div></div>`};
/* куб: із менших каменів більший */
CUBE.unshift(['3 сині камені творення = золотий',l=>l.length==3&&l.every(i=>i.st==1),()=>rqStone(2)],['4 золоті камені творення = вогняний',l=>l.length==4&&l.every(i=>i.st==2),()=>rqStone(3)]);

/* --- коли падає рідкісна чи легендарна, це видно й чути --- */
// без дзвону (Даня просив тиші при підборі): важкий удар об землю й низький подих
SN.rare=r=>rich('rare',.3,(c,o,t)=>{sO(c,o,t,r>2?.9:.4,r>2?.7:.4,'sine',r>2?92:130,r>2?28:48);sN(c,o,t,.1,.24,'bandpass',2300,700,2);if(r>2){sN(c,o,t+.05,1.5,.13,'bandpass',260,1500,1.2);mChoir(c,o,t+.1,45,1.5,.1);mChoir(c,o,t+.1,52,1.5,.08)}});
{const g=SN.rare;SN.rare=(...a)=>{if(!fHs)return g(...a)}}
const rqGl=i=>i&&(isSt(i)?i.st>1?i.st:0:i.r>1&&i.r<5&&i.sl!='ds'?Math.min(3,i.r):0);
const spRq=step;step=function(dt){spRq(dt);if(DEMO||!P)return;for(const d of dr)if(d.k=='item'&&d.bk&&!d.rq){d.rq=1;const r=d.i.tk_?0:rqGl(d.i);if(!r||d.x!=d.x)continue;const c=rcl(d.i),x=d.x,y=d.y;SN.rare(r);ring(x,y,r>2?3.4:2,c,.6);if(r>2){flash=Math.max(flash,.22);later(.14,()=>ring(x,y,5,'#fff',.7));later(.3,()=>ring(x,y,2.4,c,.8));if(!calm)shards(x,y,[c,'#ffd9a0','#fff'],GF.l>1?6:18,2.4,3.4);fx.push({k:'u',x,y,c,t:1.3,m:1.3,s:2.2})}}};
// легендарна: високий стовп світла й коло на землі, видно з-за краю бою на кожному рівні графіки
const RQP={},rqPil=c=>RQP[c]||(RQP[c]=(()=>{const p=cnv(13,230),x=p.getContext('2d');for(let i=0;i<3;i++){const w=[13,7,3][i];x.fillStyle=i==2?'#fff3e0':c;for(let z=0;z<230;z+=5){x.globalAlpha=(1-z/230)*[.13,.22,.42][i];x.fillRect(6-(w>>1),225-z,w,5)}}return p})());
const ddRq=dropDraw;dropDraw=function(e,lit){const r=e.k=='item'&&e.t>FLT?rqGl(e.i):0;if(r>2){const[a,b]=iso(e.x,e.y),c=rcl(e.i),G=Math.min(1,(e.t-FLT)*3),H=230*G|0;if(H>1)g.drawImage(rqPil(c),0,230-H,13,H,a-6|0,b-H|0,13,H);g.globalAlpha=.5+Math.sin(T*3)*.2;ell(e.x,e.y,.85,c,1.5);if(!GF.l){g.globalAlpha=.35;ell(e.x,e.y,1.2+(T*.6%1)*.8,c,1)}g.globalAlpha=1;lit(a,b-40,120*G,c)}ddRq(e,lit)};
const mpRq=mapDraw;mapDraw=function(x,W,H,z,cx,cy,o){const r=mpRq.apply(this,arguments);if(r&&r.at)for(const d of dr){if(d.k!='item'||!(d.t>FLT)||d.x!=d.x)continue;const q=rqGl(d.i);if(!q)continue;const[p,s]=r.at(d.x,d.y);if(p<-10||s<-10||p>W+10||s>H+10)continue;const c=rcl(d.i);if(q>2)mHalo(x,c,(o&&o.r||6)*2.6,p,s);mGem(x,p,s,(o&&o.r||6)*(q>2?1.15:.9),c)}return r};
// підняв легендарну: маленька плашка збоку, гру не закриває. Викинуту самим гравцем річ другий раз не святкуємо
const gbRq=grab;grab=function(d){const i=d.k=='item'?d.i:null,x=gbRq(d);if(i&&!self.BOT&&d.x!=d.x&&!i.tk_){Object.defineProperty(i,'tk_',{value:1,enumerable:false,configurable:true});if(rqGl(i)>2)gainS(rcl(i),`<i class="ry"></i><h3>${isSt(i)?'Рідкісна знахідка':isHs(i)?'Частина комплекту':'Легендарна річ'}</h3><img class="ic${i.sl=='wp'?' wpn':''}" alt="" src="${bigIc(i)}"><h2>${i.n}</h2><div class="bx">${isSt(i)?'Робить рідкісну річ легендарною':isHs(i)?'«'+SETS_[i.set].n+'»: '+hsHas()+'/4':(i.bn||SLOT[i.sl])+', рівень '+i.il}</div>`,5)}return x};
const toRq=tossOut;tossOut=function(o){if(o.i&&!o.i.tk_)Object.defineProperty(o.i,'tk_',{value:1,enumerable:false,configurable:true});return toRq(o)};
{const s=document.createElement('style');s.textContent='#mb.rqb{width:min(880px,94vw);grid-template-columns:repeat(auto-fill,minmax(270px,1fr));max-height:56vh;overflow:auto;padding:4px}#mb.rqb button{background:#17130e;box-shadow:inset 0 0 0 1px #5a4f3a,0 0 0 2px #000;display:grid;grid-template-columns:46px 1fr;gap:0 10px;align-items:center;text-align:left;padding:6px 10px}#mb.rqb button:is(:hover,:focus-visible){background:#2a2318;box-shadow:inset 0 0 0 1px #c8a860,0 0 0 2px #000}#mb.rqb button:last-child{display:block;text-align:center}#mb.rqb img{grid-row:1/3;width:46px;height:46px;object-fit:contain;background:#0b1040}#mb.rqb small{font-size:inherit;color:#a89c80}.rqa{display:grid;justify-items:center;gap:12px;font-size:24px}.rqa img{height:120px;background:#0b1040;padding:8px;box-shadow:0 0 0 1px #000,0 0 0 2px #77736a}.rqa b{font-weight:400}';document.head.append(s)}
