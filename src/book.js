// Книга: історія, боси, вороги, герої й рунні слова. Сторінки складаються з даних гри, тому завжди збігаються з нею.
let bkI=0,bkBack='menu';
const bkP=(k,d,s)=>{const c=frame(k,'idle',0,d??1),b=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,x1=0,y0=c.height,y1=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(b[(y*c.width+x)*4+3]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const o=cnv(x1-x0+1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);return`<img alt="" src="${o.toDataURL()}" style="height:${s||96}px">`};
const BKB={mb1:'Тримає портал униз, до катакомб. Після удару згори сокира застрягає в землі: бий. Кинута сокира вертається тією ж дорогою. На половині здоров’я біжить рогами вперед: стань перед каменем, і він зачепиться.',mb2:'Зшиває арену нитками між стовпами. Червона смуга каже, де нитка розріже. Крізь натягнуту нитку перекочуйся. Коли смикне всі разом, падає на коліна: бий. Згодом у нього відпадають руки й повзуть самі.',king:'Спить на троні, доки не принесеш три осколки. Обрушує кривавий дощ, двічі кличе лицарів, а під кінець шаленіє.'};
const BOOK=[
 ()=>['Безкоронний король',`<p>${TALE.intro()[0].x}</p><p>${TALE.intro()[1].x}</p>`,'Розбита корона',`<p>${TALE.intro()[2].x}</p><p>${TALE.intro()[3].x}</p>`],
 ()=>['Боси',['mb1','mb2'].map(k=>`<div class="bke">${bkP(k,1,104)}<div><b>${MOB[k].n}</b><span>${BKB[k]}</span></div></div>`).join(''),'На троні',`<div class="bkk">${bkP('king',2,176)}<b>${MOB.king.n}</b></div><p>${BKB.king}</p>`],
 ()=>{const l=Object.keys(MOB).filter(k=>!MOB[k].boss),h=a=>'<div class="bkg">'+a.map(k=>`<div>${bkP(k,1,70)}<b>${MOB[k].n}</b></div>`).join('')+'</div>';return['Вороги',h(l.slice(0,6)),'Вороги',h(l.slice(6))+`<h3>Ватажки</h3><p>${ELITE.map(e=>`<i style="--e:${e[1]}">${e[0]}</i>`).join(' ')}</p><p>Ватажки світяться, мають учетверо більше здоров’я й кращу здобич.</p>`]},
 ()=>{const h=a=>a.map(k=>`<div class="bke bkh">${bkP(k,2,72)}<div><b>${CLS[k].n}</b><span>${CLS[k].t}</span></div></div>`).join('');return['Герої',h(CK.slice(0,CK.length>>1)),'Герої',h(CK.slice(CK.length>>1))]},
 ()=>{const n={wp:'зброя',ar:'обладунок',of:'ліва рука'},h=a=>a.map(w=>`<div class="bkw"><b>${w[2]}</b><span>${w[1].map(i=>RUN[i][0]).join(' + ')} (${n[w[0]]})</span></div>`).join('');return['Рунні слова',h(RWS.slice(0,6)),'Рунні слова',h(RWS.slice(6))+'<p>Встав руни в цьому порядку у звичайну річ, де рівно стільки гнізд.</p>']}];
function book(i){bkI=clamp(i,0,BOOK.length-1);const[a,b,c,d]=BOOK[bkI]();$('bkl').innerHTML=`<h3>${a}</h3>${b}`;$('bkr').innerHTML=`<h3>${c}</h3>${d}`;$('bkn').textContent=(bkI+1)+' / '+BOOK.length;$('bkp').disabled=!bkI;$('bkx').disabled=bkI==BOOK.length-1}
function openBook(){bkBack=P?'play':'menu';SN.drop();panels(null,null);show('book');book(0)}
const bkC=()=>{SN.ui();bkBack=='menu'?menu():show('play')};
$('bkp').onclick=()=>{SN.ui();book(bkI-1)};$('bkx').onclick=()=>{SN.ui();book(bkI+1)};$('bkc').onclick=bkC;
addEventListener('keydown',e=>{if(mode!='book')return;const c=e.code;if(!['Escape','ArrowLeft','ArrowRight','KeyA','KeyD','KeyF'].includes(c))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(c=='Escape'||c=='KeyF')bkC();else book(bkI+(c=='ArrowLeft'||c=='KeyA'?-1:1))},true);
// книжка в меню, поруч із портретом
{const o=ob('book');$('bkm').querySelector('img').src=o.toDataURL();$('bkm').onclick=openBook}
// текстури локацій готуються, поки гравець у меню
idle(()=>{scene(0);idle(()=>scene(1))});
