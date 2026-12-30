// Джойстик. Кнопки в бою натискають ті самі клавіші, що й людина, тому сцени й приголомшення діють на нього так само.
// У меню джойстик водить рамкою й посилає справжні події миші, тож панелі працюють без змін.
const GMP={on:false,ps:false,id:-1,b:[],h:{},ui:null,mv:0,f:null,cx:'',t0:0,rp:0,rd:'',grp:0,free:0,kb:null,nx:0,ref:[0,0,0,0]};
const GPN=[['A','✖\uFE0E'],['B','○'],['X','□'],['Y','△'],['LB','L1'],['RB','R1'],['LT','L2'],['RT','R2'],['View','Share'],['Menu','Options'],['L3','L3'],['R3','R3'],['↑','↑'],['↓','↓'],['←','←'],['→','→']],gpB=i=>GPN[i][GMP.ps?1:0];
const GPK={0:'KeyG',1:'Space',2:'KeyQ',3:'KeyE',4:'KeyV',5:'KeyR',8:'KeyI',10:'Tab',11:'KeyF',12:'KeyB',13:'KeyT',14:'Digit1',15:'Digit2',17:'KeyM'};
const gpDz=(x,y)=>{const l=Math.hypot(x,y);if(l<.25)return[0,0];const k=Math.min(1,(l-.25)/.7)/l;return[x*k,y*k]};
const gpKey=(c,d)=>{document.body.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,bubbles:true,cancelable:true}));if(c=='Escape')fsE=[]};
const gpEv=(el,t,x,y,o)=>el.dispatchEvent(new (/^pointer/.test(t)?PointerEvent:t=='wheel'?WheelEvent:MouseEvent)(t,{bubbles:!/enter$|leave$/.test(t),cancelable:true,clientX:x,clientY:y,button:0,...(/^pointer/.test(t)?{pointerId:1,pointerType:'mouse',isPrimary:true}:{}),...o}));

/* --- підписи кнопок --- */
const GPH={'ЛКМ':7,'ПКМ':6,'Права кнопка':6,Q:2,E:3,R:5,V:4,B:12,F:11,1:14,2:15,K:8,P:8,C:8,'Пробіл':1},GPX={T:13,G:0,E:0,K:8,M:17,P:8,C:8};
const gpL=c=>c=='M'?gpB(10)+', '+gpB(9):gpB(GPX[c]);
const GPT={uk:[
 [/^Натисни K, щоб вивчити вміння, P.*$/,()=>`Натисни ${gpB(8)}, щоб витратити очки. ${gpB(4)} і ${gpB(5)} гортають сторінки.`],
 [/^Точку відкрито\. Натисни M, щоб переноситись/,()=>'Точку відкрито. Переноситись можна з великої мапи'],
 [/([Нн])атисни ([TKGE])(?!\p{L})/gu,(m,a,c)=>`${a}атисни ${gpL(c)}`],[/\(([TGE])\)/g,(m,c)=>`(${gpL(c)})`],[/ \([JN]\)/g,()=>''],
 [/([Кк])лавіша F/g,(m,k)=>(k=='К'?'К':'к')+'нопка '+gpB(11)],[/клавіші F/g,()=>'кнопці '+gpB(11)],[/клавішею F/g,()=>'кнопкою '+gpB(11)],[/кнопку F/g,()=>'кнопку '+gpB(11)],[/^Клавіша: /,()=>'Кнопка: '],
 [/^Клік по синьому вогню.*$/,()=>`${gpB(0)}: перенестись до синього вогню. Правий стік: рухати мапу. ${gpB(6)} і ${gpB(7)}: масштаб.`],
 [/^Тягни мишкою, коліщатко: масштаб\. Клік по далекому.*$/,()=>`${gpB(0)}: взяти весь шлях до вузла. ${gpB(2)}: повернути вузол. ${gpB(6)} і ${gpB(7)}: масштаб. ${gpB(3)}: кнопки внизу.`],
 [/^Клік: вивчити\. Тягни.*$/,()=>`${gpB(0)}: вивчити. ${gpB(2)}: зробити сильним ударом. ${gpB(3)}: поставити на кнопку.`],
 [/^Щоб продати річ.*$/,()=>`Щоб продати річ із сумки, обери її й натисни ${gpB(2)}.`],
 [/Права кнопка: /g,()=>gpB(2)+': '],[/Клік: взяти/g,()=>gpB(0)+': взяти'],[/Клік або пробіл: далі/g,()=>gpB(0)+': далі'],[/натисни, щоб відкрити/g,()=>gpB(0)+', щоб відкрити'],
 [/Ходи клавішами WASD, бий лівою кнопкою/,()=>`Ходи лівим стіком, бий кнопкою ${gpB(7)}`],[/^Перетягни (на|руну на|самоцвіт на) річ із порожнім гніздом/,()=>`Візьми кнопкою ${gpB(0)} і поклади на річ із порожнім гніздом`],
 [/^Shift додає/,()=>gpB(2)+' додає'],[/стоїть на кнопках миші/,()=>`стоїть на ${gpB(7)} або ${gpB(6)}`]],
en:[
 [/^Press K to learn a skill, P.*$/,()=>`Press ${gpB(8)} to spend your points. ${gpB(4)} and ${gpB(5)} turn the pages.`],
 [/^Waypoint opened\. Press M to travel/,()=>'Waypoint opened. Travel from the big map'],
 [/([Pp])ress ([TKGE])\b/g,(m,a,c)=>`${a}ress ${gpL(c)}`],[/\(([TGE])\)/g,(m,c)=>`(${gpL(c)})`],[/ \([JN]\)/g,()=>''],
 [/([Tt])he F key/g,(m,a)=>`${a}he ${gpB(11)} button`],[/^Key: /,()=>'Button: '],
 [/^Click a blue flame.*$/,()=>`${gpB(0)}: travel to a blue flame. Right stick: move the map. ${gpB(6)} and ${gpB(7)}: zoom.`],
 [/^Drag with the mouse, wheel: zoom\..*$/,()=>`${gpB(0)}: take the whole path to a node. ${gpB(2)}: return a node. ${gpB(6)} and ${gpB(7)}: zoom. ${gpB(3)}: buttons below.`],
 [/^Click to learn\. Drag.*$/,()=>`${gpB(0)}: learn. ${gpB(2)}: make it the main skill. ${gpB(3)}: put it on a button.`],
 [/^To sell an item, drag.*$/,()=>`To sell an item from the bag, choose it and press ${gpB(2)}.`],
 [/Right[- ]click: /g,()=>gpB(2)+': '],[/Click to take/g,()=>gpB(0)+': take'],[/Click or Space: next/g,()=>gpB(0)+': next'],[/click to open/g,()=>gpB(0)+' to open'],
 [/Walk with WASD, attack with the left button/,()=>`Walk with the left stick, attack with ${gpB(7)}`],[/^Drag (onto|the rune onto|the gem onto) an item with an empty socket/,()=>`Take it with ${gpB(0)} and put it on an item with an empty socket`],
 [/^Shift adds/,()=>gpB(2)+' adds'],[/sits on the mouse buttons/,()=>`sits on ${gpB(7)} or ${gpB(6)}`]]};
const GPC=new Map(),gpTr=s=>{let r=GPC.get(s);if(r==null){r=s;for(const[a,f]of GPT[LANG=='uk'?'uk':'en'])r=r.replace(a,f);if(GPC.size>3000)GPC.clear();GPC.set(s,r)}return r};
const trGp=tr;tr=function(s){const r=trGp(s);return GMP.on&&r&&typeof r=='string'?gpTr(r):r};
const lnGp=lNode;lNode=function(n){const p=n.nodeType==3&&n.parentNode;if(!p||p.nodeName!='KBD'&&!(p.nodeName=='EM'&&p.parentNode&&p.parentNode.classList.contains('rs')))return lnGp(n);if(p.closest('.gpx'))return;
 const o=LO.get(n),b=o&&n.data===o.t?o.b:n.data,t=GMP.on&&GPH[b]!=null?gpB(GPH[b]):trGp(b);LO.set(n,{b,t,l:LANG});if(n.data!==t)n.data=t};
function gpText(){GPC.clear();const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const o=LO.get(n);if(o)o.l=''}$('hwd').innerHTML=(GMP.on?'<kbd class="gpx">L</kbd>':'<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>')+' <span>ходити</span>';lNode(document.body)}
const gpHelp=()=>{const n=i=>GMP.on?gpB(i):GPN[i][0]==GPN[i][1]?GPN[i][0]:GPN[i][0]+' / '+GPN[i][1];return[['L','ходити, лівий стік'],['R','цілитися, правий стік'],[n(7),'звичайний удар'],[n(6),'сильне вміння'],[n(2),'вміння 1'],[n(3),'вміння 2'],[n(5),'вміння 3'],[n(4),'вміння 4'],['↑','вміння 5'],['R3','Відчай, сила кільця'],[n(1),'перекат крізь ворогів, утримуй: біг'],[n(0),'підняти, говорити, відчинити'],['←','фляга здоров’я'],['→','фляга мани'],['↓','портал у табір'],['L3','прозора мапа'],[n(8),'сумка, а далі сторінки: '+n(4)+', '+n(5)],[n(9),'пауза']]};
const msGp=msg;msg=function(t,p,bs){if(t!='Керування'||p!=HELP)return msGp(t,p,bs);
 const kb=()=>{msGp(t,p,[['Джойстик',pd],...bs])},pd=()=>{msGp(t,'',[['Миша й клавіатура',kb],...bs]);$('mp').innerHTML='<span class="gpl gpx">'+gpHelp().map(([k,s])=>`<span><kbd>${k}</kbd><span>${s}</span></span>`).join('')+'</span>'};GMP.on?pd():kb()};

/* --- рамка, підказки, підпис біля героя --- */
const gpM=(id,h)=>{const e=document.createElement('div');e.id=id;e.hidden=true;e.className='gpx';e.innerHTML=h||'';document.body.append(e);return e},gpF=gpM('gpf'),gpS=gpM('gph'),gpP=gpM('gpn','<kbd></kbd> <span></span>'),gpO=gpM('gpk'),gpR=gpM('gpr');
let gpSk='';function gpHint(L){const k=L.map(a=>a.join('|')).join()+LANG;if(k==gpSk){gpS.hidden=!L.length;return}gpSk=k;gpS.innerHTML=L.map(([b,s])=>`<span><kbd>${b}</kbd> <span>${s}</span></span>`).join('');gpS.hidden=!L.length}
const gpCar=()=>D&&D.on?'i':SD&&SD.on?'s':'';
function gpHints(){const A=gpB(0),B=gpB(1),X=gpB(2),Y=gpB(3),LR=gpB(4)+' '+gpB(5),Z=gpB(6)+' '+gpB(7),c=gpCar(),f=GMP.f,d=f&&f.el?f.el.dataset:{};if(GMP.kb)return[[A,'літера'],[X,'стерти'],[Y,'мова'],[gpB(9),'готово'],[B,'закрити']];
 if(c)return[[A,'покласти'],...(c=='i'?[[Y,'викинути']]:[]),[B,'скасувати']];if(mode=='cine')return[[A,'далі'],[gpB(9),'пропустити']];if(mode=='talk')return $('tkb').hidden?[]:[[A,'обрати']];
 if(mode=='pan'){const L=[];if(!$('pick').hidden)return[[A,'обрати'],[B,'назад']];if(d.k!=null)L.push([A,'купити']);else if(d.b||d.e){L.push([A,'взяти'],[X,d.e?'зняти':PL=='shopp'?'продати':PL=='stashp'||PL=='cubep'?'перекласти':'одягти'])}else if(d.s)L.push([A,'вивчити'],[X,'на '+gpB(6)],[Y,'на кнопку']);else if(d.a)L.push([A,'додати'],[X,'додати п’ять']);else L.push([A,'обрати']);if(PR=='inv'&&!d.s)L.push([Y,'скласти']);return[...L,[LR,SIDE.includes(PL)?'інший бік':'сторінки'],[B,'закрити']]}
 if(mode=='fate')return GMP.grp?[[A,'обрати'],[Y,'до древа'],[B,'закрити']]:[[A,'взяти'],[X,'повернути'],[Y,'кнопки'],[Z,'масштаб'],[LR,'сторінки'],[B,'закрити']];if(mode=='map')return[[A,'перенестись'],[Z,'масштаб'],[LR,'сторінки'],[B,'закрити']];if(mode=='book')return[[LR,'сторінки'],[B,'закрити']];
 const L=[[A,'обрати']];if(mode=='msg'&&document.querySelector('.jl,#vrt'))L.push([LR,'сторінки']);if(mode!='menu'&&mode!='feat'&&!(mode=='msg'&&$('mb').children.length<1))L.push([B,'назад']);if(mode=='menu'&&sound&&(!AC||AC.state!='running'))L.push(['Enter','увімкнути звук']);return L}

// у панелях підказка стає у вільне місце між ними
function gpSp(){let l='',w='',y='';if(mode=='pan'){const a=PL?$(PL).getBoundingClientRect().right:0,b=PR?$(PR).getBoundingClientRect().left:innerWidth;if(b-a>220){l=(a+b)/2+'px';w=b-a-16+'px'}else{const q=$(PL||PR).getBoundingClientRect().bottom;if(q+116<innerHeight)y=q+'px'}}if(gpS.style.top!=y)gpS.style.top=y;if(gpS.style.left!=l)gpS.style.left=l;if(gpS.style.maxWidth!=w)gpS.style.maxWidth=w;document.body.classList.toggle('gpp',mode=='pan')}

// підказка до речі чи вміння не закриває саму рамку
function gpTp(){const t=$('tt'),el=GMP.te;if(!GMP.on||!el||t.hidden||!el.isConnected)return;const r=el.getBoundingClientRect(),y=parseFloat(gpS.style.top);if(y&&t.getBoundingClientRect().bottom>y-3)t.style.top=Math.max(6,y-4-t.offsetHeight)+'px';const q=t.getBoundingClientRect();if(q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top){const x=r.right+10+q.width<innerWidth-6?r.right+10:r.left-10-q.width;if(x>=6)t.style.left=x+'px'}}
const tpGp=tip;tip=function(h,el,side){tpGp(h,el,side);GMP.te=el;gpTp()};

/* --- бій --- */
let gpG=null;
function gpFace(){const k=sc/dp,[a,b]=iso(P.x,P.y),x=(P.lx-P.ly)*16,y=(P.lx+P.ly)*8,l=Math.hypot(x,y)||1;return[a*k,b*k,x/l,y/l,k]}
function gpAim(rx,ry,id=GMP.b[6]?S.p.b.r:In.d>=0?S.p.b.q[In.d]:'atk'){const m=Math.hypot(rx,ry),[a,b,fx_,fy_,k]=gpFace(),dx=m?rx/m:fx_,dy=m?ry/m:fy_,K=!id||id=='atk'?null:SKL[id],ml=isMel(K),R=ml?reach()+(m?1.4:2.4):9.5,hz=boss&&boss.hz;let t=null,bc=1e9;
 for(const e of es){if(e.hp<=0||e.sleep||e.tr>0||e.lp)continue;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d-e.r>R)continue;const[p,q]=iso(e.x,e.y);if(p<4||p>LW-4||q+e.top/2<4||q>LH)continue;const vx=p*k-a,vy=q*k-b,l=Math.hypot(vx,vy)||1,w=Math.acos(clamp((vx*dx+vy*dy)/l,-1,1));if(m&&w>(d<1.8?.75:.42))continue;if(!los(P.x,P.y,e.x,e.y))continue;
  const c=(m?w*6+d*.25:d+w*1.1+(e.st=='idle'?3:0))-(e==gpG?m?.6:1.2:0)+(hz&&e==boss?20:0);if(c<bc){bc=c;t=e}}
 gpG=t;if(t){const[p,q]=iso(t.x,t.y);In.mx=p*k;In.my=(q+t.top/2)*k}else{const r=(m?50+m*105:90)*k;In.mx=clamp(a+dx*r,4,innerWidth-4);In.my=clamp(b+dy*r,4,innerHeight-4)}
 gpR.hidden=!(m&&!t);if(m&&!t)gpR.style.transform=`translate(${In.mx|0}px,${In.my|0}px)`}
const GPW={npc:'Говорити',merch:'Говорити',frn:'Говорити',frs:'Говорити',svo:'Говорити',svt:'Говорити',svh:'Тягнути',svb:'Зірвати',chest:'Відчинити',stash:'Відчинити',book:'Читати',gate:'Зайти',tp:'Зайти',portal:'Зайти',frg:'Зайти',jgt:'Зайти',abp:'Зайти'};
function gpObj(){let o=null,bd=2.6,w='';if(!KD&&!PK&&!WG&&P.hp>0){for(const d of dr)if(d.k=='item'||d.k=='gem'){const l=Math.hypot(d.x-P.x,d.y-P.y);if(l<bd){bd=l;o=d}}if(o)w='Підняти';else if(near){o=near;w=near.k=='fzo'?['Бар’єр','','','Вогнище','Печать'][near.i]:GPW[near.k]||'Торкнутися'}}return[o,w]}
function gpNear(){const[o,w]=gpObj();gpP.hidden=!o;if(!o)return;const[a,b]=iso(o.x,o.y),k=sc/dp,s=gpP.lastChild;if(gpP.w!=w+LANG+gpB(0)){gpP.w=w+LANG+gpB(0);gpP.firstChild.textContent=gpB(0);s.textContent=w}gpP.style.transform=`translate(${a*k|0}px,${b*k+14|0}px) translateX(-50%)`}
function gpRel(){for(const i in GMP.h){const c=GMP.h[i];delete GMP.h[i];gpKey(c,0)}In.l=In.r=0;In.sh=0;if(GMP.mv){GMP.mv=0;kd()}gpP.hidden=gpR.hidden=true;gpG=null}
function gpPlay(b,e,a){for(const i in GPK){if(e[i]&&!GMP.h[i]){if(i==1&&!a[0]&&!a[1]){const[x,y,u,v,k]=gpFace();In.mx=x+u*90*k;In.my=y+v*90*k}GMP.h[i]=GPK[i];gpKey(GPK[i],1);if(gpUi())return}else if(!b[i]&&GMP.h[i]){delete GMP.h[i];gpKey(GPK[i],0)}}
 if(e[9]){gpKey('Escape',1);gpKey('Escape',0);if(gpUi())return}if(!S||!P)return;
 if(a[0]||a[1]){In.x=a[0]/2;In.y=a[1];GMP.mv=1}else if(GMP.mv){GMP.mv=0;kd()}
 In.l=b[7]?1:0;In.r=b[6]?1:0;if(e[7]){In.la=T+.25;P.goal=null}if(b[6]||b[7])P.goal=null;In.sh=b[7]||In.la>T?1:0;gpAim(a[2],a[3]);gpNear();gpF.hidden=true;gpS.hidden=true}

/* --- меню: куди може стати рамка --- */
const gpUi=()=>mode!='play'||!!NZ_z||!$('pick').hidden;
const GPQ='button:not([disabled]):not(.x),[data-b],[data-e],[data-c],input,textarea,[role=button]';
const gpVis=e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!='hidden'};
const gpId=e=>e.id||Object.entries(e.dataset).filter(a=>a[0]!='n').join()||e.textContent;
const gpEl=e=>({el:e,k:gpId(e),p:()=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}});
const gpNodes={fate:()=>{const FN=fTree(fcl());return FN.map(n=>({k:'n'+n.id,n,c:$('fcv'),p:()=>[innerWidth/2+(n.x-fv.x)*fv.z*2,innerHeight/2+(n.y-fv.y)*fv.z*2,[18,34,48,60,60][n.k]*fv.z*2+8,[18,34,48,60,60][n.k]*fv.z*2+8]}))},
 map:()=>(MV_.pts||[]).filter(p=>p[3]).map(p=>({k:'m'+p[3].x+','+p[3].y,o:p[3],c:$('mcv'),p:()=>{const q=(MV_.pts||[]).find(q=>q[3]&&q[3].x==p[3].x&&q[3].y==p[3].y)||p;return[q[0],q[1],34,34]}})),
 wmap:()=>!DZT?[]:dzNodes().map(o=>({k:'w'+o.i,c:$('wcv'),w:1,p:()=>{const W=innerWidth,H=innerHeight,k=Math.max(W/WW,H/WH);return[(W-WW*k)/2+o.x*k,(H-WH*k)/2+o.y*k,k*22,k*22]}})),
 sel:()=>CK.map((c,i)=>({k:'h'+c,h:c,p:()=>{const q=HX_[i].p||[0,0],k=sc/dp;return[q[0]*k,(q[1]-26)*k,44*k,62*k]}}))};
function gpPts(){const L=[],add=(r,s)=>{for(const e of(typeof r=='string'?$(r):r).querySelectorAll(s||GPQ))if(gpVis(e))L.push(gpEl(e))};if(GMP.kb){add(gpO);return L}if(NZ_z){add(nzE);return L}if(mode=='cine')return L;const c=gpCar();
 if(c=='s'){add('hud','#sl,#sr,#q .sk');return L}
 if(c){add(document,'.slot.ok,.sock.ok,.rs.ok');for(const G of document.querySelectorAll('.pan .grid')){if(!gpVis(G))continue;const q=G.dataset.g,i=D.i;for(let y=0;y+i.h<=CT[q][1];y++)for(let x=0;x+i.w<=CT[q][0];x++)L.push({k:q+x+','+y,g:1,p:()=>{const r=G.getBoundingClientRect(),z=r.width/CT[q][0];return[r.left+(x+i.w/2)*z,r.top+(y+i.h/2)*z,i.w*z,i.h*z]}})}return L}
 if(!$('pick').hidden){add('pick');return L}
 if(mode=='pan'){for(const p of PANS)if(!$(p).hidden)add(p);if(PL=='char'&&!S.p.ap)add('char','.at');add('hud','#sl,#sr,#q .sk,#mn button');if(S.p.rg)add('hud','#ds');return L}
 if(mode=='fate'){if(GMP.grp){add('fate');return L}return gpNodes.fate()}
 if(gpNodes[mode])L.push(...gpNodes[mode]());if(mode=='talk'){if(!$('tkb').hidden)add('tkb');return L}if(SCR.includes(mode))add(mode);if(L.some(p=>p.c)&&(mode=='map'||mode=='wmap'))return L.filter(p=>p.k!='mpc'&&p.k!='wcl');if(mode=='menu')add(document,'#lgb');return L}
const gpCtx=()=>[mode,PL,PR,$('pick').hidden,gpCar(),!!GMP.kb,GMP.grp,mode=='msg'?$('mt').textContent+!!document.querySelector('#mp input'):'',mode=='talk'?$('tkb').hidden+'':mode=='map'?!!(MV_.pts||[]).length:'',NZ_z?NZ_z.i:'',mode=='feat'?$('feat').querySelector('h2').textContent:''].join('|');
function gpDef(L){const by=q=>{const e=[...document.querySelectorAll(q)].find(gpVis);return e&&L.find(p=>p.el==e)};if(GMP.kb||NZ_z)return L[0];if(gpCar()=='s')return L.find(p=>p.k=='sr');if(gpCar())return null;
 if(mode=='menu')return by('#cont')||by('#play');if(mode=='sel')return L.find(p=>p.h==sel);if(mode=='fate'&&!GMP.grp)return L[0];if(mode=='msg')return $('mt').textContent==tr('Завантаження')||$('mt').textContent=='Завантаження'?null:by('#mp input')||by('#mp [data-ak]:not(.ts)')||by('#mb button');
 if(mode=='pan')return!$('pick').hidden?L[0]:PL=='shopp'?by('.ware'):PL=='char'?by('#cha button:not([disabled])')||by('.at'):PR=='tree'?by('.nd.can .sk')||by('#trb .sk'):by('#bag .it')||by('#doll [data-e]');if(mode=='map'){const q=L.filter(p=>p.c);return q.length?gpClose(q,{x:innerWidth/2,y:innerHeight/2}):L[0]};return mode=='talk'&&by('#tkg')||L[0]}
function gpFocus(f,q){const o=GMP.f;GMP.f=f;if(!f){gpF.hidden=true;return}if(f.el&&f.el.scrollIntoView)f.el.scrollIntoView({block:'nearest',inline:'nearest'});const[x,y]=f.p();f.x=x;f.y=y;In.mx=x;In.my=y;if(!q)SN.tick();
 if(f.h){if(sel!=f.h){sel=f.h;sure=0;cls()}}
 if(gpCar()){gpEv(document.body,'pointermove',x,y);return}
 const a=o&&o.el&&o.el.isConnected?o.el:null,b=f.el;if(a&&a!=b)for(let e=a;e&&e!=document.body&&!(b&&e.contains(b));e=e.parentNode)gpEv(e,'mouseleave',x,y);if(!b||!a)$('tt').hidden=true;
 if(b){const up=[];for(let e=b;e&&e!=document.body&&!(a&&a!=b&&e.contains(a));e=e.parentNode)up.unshift(e);for(const e of up)gpEv(e,'mouseenter',x,y);gpEv(b,'mouseover',x,y)}else if(f.c)gpEv(f.c,'pointermove',x,y)}
function gpKeep(){const c=gpCtx(),f=GMP.f;if(c!=GMP.cx){const fresh=GMP.cx.split('|')[0]!=c.split('|')[0]||!f;GMP.cx=c;const L=gpPts();GMP.free=0;const d=gpDef(L);if(d||fresh){gpFocus(d||null,1);return}gpFocus(f?gpClose(L,f):null,1);return}
 if(!f)return;if(f.el&&(!f.el.isConnected||f.el.disabled||!gpVis(f.el))||f.g&&gpCar()!='i'){const L=gpPts();gpFocus(L.find(p=>p.k==f.k)||gpClose(L,f),1)}}
const gpClose=(L,f)=>{let b=null,bd=1e9;for(const p of L){const[x,y]=p.p(),d=Math.hypot(x-f.x,y-f.y);if(d<bd){bd=d;b=p}}return b};
function gpNav(dx,dy){const L=gpPts();if(!L.length)return;let f=GMP.f;if(!f){gpFocus(gpDef(L)||L[0]);return}if(GMP.free){GMP.free=0;gpFocus(gpClose(L,{x:innerWidth/2,y:innerHeight/2}));return}
 const[x,y,w,h]=f.p();let b=null,bc=1e9,wr=null,wc=1e9;for(const p of L){if(p.k==f.k&&(!p.el||p.el==f.el))continue;const[u,v,W,H]=p.p(),al=(u-x)*dx+(v-y)*dy,pr=Math.abs((u-x)*dy)+Math.abs((v-y)*dx),gp=Math.max(0,pr-(dx?h+H:w+W)/2),ed=Math.max(0,al-(dx?w+W:h+H)/2);
  if(al>4&&(al>pr*.35||ed>0)){const c=ed+gp*2.4+pr*.35+al*.15;if(c<bc){bc=c;b=p}}else if(al<-4){const c=gp*6+pr+al;if(c<wc){wc=c;wr=p}}}
 if(!b&&dy&&(mode=='msg'||mode=='menu'||mode=='talk'||NZ_z))b=wr;if(b)gpFocus(b)}
function gpDrop(){if(D){dispatchEvent(new PointerEvent('pointercancel'))}if(SD){SD=null;$('ghost').hidden=true;$('hud').classList.remove('dropz')}}
const gpClick=(e,o)=>{const[x,y]=gpEl(e).p();gpEv(e,'pointerdown',x,y);if(e.isConnected)gpEv(e,'pointerup',x,y);if(e.isConnected)gpEv(e,'click',x,y,o)};
const gpTake=e=>{const[x,y]=gpEl(e).p();gpEv(e,'pointerdown',x,y);if(D||SD){gpEv(document.body,'pointermove',x+9,y);gpEv(document.body,'pointermove',x,y)}};
function gpA(){if(NZ_z&&!NZ_z.l[NZ_z.i].q){nzN();return}if(mode=='cine'){cNext();return}if(mode=='talk'&&$('tkb').hidden){talkN();return}const f=GMP.f;if(!f)return;const[x,y]=f.p(),d=f.el&&f.el.dataset;
 if(gpCar()){gpEv(document.body,'pointermove',x,y);gpEv(document.body,'pointerup',x,y);return}if(GMP.kb){gpKbA(f.el);return}
 if(f.h){$('hgo').click();return}if(f.w){gpEv(f.c,'click',x,y);return}if(f.c){gpEv(f.c,'pointerdown',x,y);gpEv(f.c,'pointerup',x,y);return}
 if(/INPUT|TEXTAREA/.test(f.el.tagName)){if(!f.el.readOnly)gpKb(f.el);return}if(f.el.id=='ds'){panels(null,null);f.el.click();return}
 if((d.b||d.e||d.c)&&f.el.closest('.pan')){gpTake(f.el);return}if(f.el.classList.contains('at'))return;gpClick(f.el)}
function gpXb(){const f=GMP.f;if(GMP.kb){gpKbDo('del');return}if(!f||gpCar())return;const[x,y]=f.p(),d=f.el&&f.el.dataset;if(f.n){gpEv(f.c,'contextmenu',x,y,{button:2});return}if(!d||mode!='pan')return;if(d.a!=null&&f.el.closest('#cha'))gpEv(f.el,'click',x,y,{shiftKey:true});else if(d.b||d.e||d.c||d.s)gpEv(f.el,'contextmenu',x,y,{button:2})}
function gpY(){const f=GMP.f;if(GMP.kb){gpKbDo('lang');return}if(gpCar()=='i'){for(const[u,v]of[[.5,.4],[.2,.4],[.8,.4],[.5,.12],[.5,.75]]){const x=innerWidth*u,y=innerHeight*v,e=document.elementFromPoint(x,y);if(e&&e.id=='c'){gpEv(document.body,'pointermove',x,y);gpEv(document.body,'pointerup',x,y);return}}return}
 if(mode=='fate'){GMP.grp=GMP.grp?0:1;return}if(mode!='pan'||gpCar()||!$('pick').hidden)return;const e=f&&f.el;if(e&&(e.dataset.s&&S.p.sk[e.dataset.s]&&SKL[e.dataset.s].k!='pas'||/^(sl|sr|q\d)$/.test(e.id))){gpTake(e);return}if(e&&e.dataset.s){note(S.p.sk[e.dataset.s]?'Це вміння діє само':'Спершу вивчи це вміння');return}if(PR=='inv')$('tidy').click()}
const gpBk=/^(Назад|Back|Ні, лишити|No, keep it|Вирішу пізніше|Decide later|Лишити тут|Keep them here|Лишитися тут|Stay here|Грати далі|Keep playing|Continue|Закрити|Close)$/;
function gpBack(){if(GMP.kb){gpKbDo('ok');return}if(gpCar()){gpDrop();return}if(!$('pick').hidden){$('pick').hidden=true;$('tt').hidden=true;return}if(NZ_z||mode=='cine'||mode=='menu')return;if(mode=='sel'){$('hback').click();return}if(mode=='pan'){SN.ui();panels(null,null);return}if(mode=='feat'){if($('fbk'))$('fbk').click();return}
 if(mode=='msg'){if(msgK=='p'){show('play');return}const b=[...$('mb').children].reverse().find(b=>gpBk.test(b.textContent.trim()));if(b)b.click();return}gpKey('Escape',1);gpKey('Escape',0)}
function gpStart(){if(GMP.kb){gpKbDo('ok');return}if(FZC){fzSkip();return}if(mode=='menu'){const b=$('cont').hidden?$('play'):$('cont');b.click()}else if(mode=='cine')$('cskip').click();else if(['pan','map','fate','wmap','book'].includes(mode)||mode=='msg'&&msgK=='p')gpBack()}
const GPG=[()=>tog('l','char'),()=>tog('r','tree'),()=>fate(),()=>tog('r','inv'),()=>openMap(),()=>journal()];
function gpTab(d){if(GMP.kb||gpCar()||NZ_z||!$('pick').hidden)return;if(mode=='book'){book(bkI+d);SN.ui();return}if(mode=='pan'&&SIDE.includes(PL)){const L=gpPts(),o=GMP.f&&GMP.f.el&&$(PL).contains(GMP.f.el)?'inv':PL,p=L.find(p=>p.el&&$(o).contains(p.el));if(p)gpFocus(p);return}
 const i=mode=='pan'?PL=='char'?0:PR=='tree'?1:3:mode=='fate'?2:mode=='map'?4:mode=='msg'&&document.querySelector('.jl')?5:-1;if(i<0)return;GMP.grp=0;if(mode=='pan')panels(null,null);else show('play');SN.ui();GPG[(i+d+6)%6]()}

/* --- літери для імені й пароля --- */
const GPA=[['1234567890','йцукенгшщзхї','фівапролджє','ячсмитьбюґ_-'],['1234567890','qwertyuiop','asdfghjkl','zxcvbnm_-']];
function gpKb(el){GMP.kb={el,up:0,l:LANG=='en'?1:0};gpKbR()}
function gpKbR(){const K=GMP.kb,v=K.el.type=='password'?'•'.repeat(K.el.value.length):K.el.value;gpO.innerHTML=`<p></p>`+GPA[K.l].map(r=>'<div>'+[...r].map(c=>{const z=K.up?c.toUpperCase():c;return`<button data-gc="${z}">${z}</button>`}).join('')+'</div>').join('')+`<div><button data-gd="up">${K.up?'абв':'АБВ'}</button><button data-gd="lang">${K.l?'Українські':'Латинські'}</button><button data-gd="sp">Пробіл</button><button data-gd="del">Стерти</button><button data-gd="ok">Готово</button></div>`;gpO.firstChild.textContent=v||'…';gpO.hidden=false}
function gpKbA(e){if(e.dataset.gd)gpKbDo(e.dataset.gd);else gpKbIn(GMP.kb.el.value+e.dataset.gc)}
function gpKbIn(v){const e=GMP.kb.el;if(e.maxLength>0)v=v.slice(0,e.maxLength);e.value=v;gpEvIn(e);SN.ui();gpKbR()}const gpEvIn=e=>e.dispatchEvent(new Event('input',{bubbles:true}));
function gpKbDo(a){const K=GMP.kb;if(a=='del')gpKbIn([...K.el.value].slice(0,-1).join(''));else if(a=='sp')gpKbIn(K.el.value+' ');else if(a=='up'){K.up^=1;gpKbR()}else if(a=='lang'){K.l^=1;gpKbR()}else{GMP.kb=null;gpO.hidden=true;SN.ui();const L=gpPts(),i=L.findIndex(p=>p.el==K.el);GMP.cx=gpCtx();gpFocus(L[i+1]||L[i]||null)}}

/* --- меню: опитування --- */
let gpZt=0;function gpMenu(b,e,a,n){if(GMP.kb&&!GMP.kb.el.isConnected){GMP.kb=null;gpO.hidden=true}if(mode!='fate')GMP.grp=0;gpP.hidden=gpR.hidden=true;gpKeep();
 const lx=a[0],ly=a[1];let d='';if(b[12]||ly<-.5&&-ly>=Math.abs(lx))d='u';else if(b[13]||ly>.5&&ly>=Math.abs(lx))d='d';else if(b[14]||lx<-.5)d='l';else if(b[15]||lx>.5)d='r';
 if(d&&(d!=GMP.rd&&GMP.rd!='x'||n>GMP.rp)){GMP.rp=n+(d!=GMP.rd?360:gpCar()?80:120);GMP.rd=d;if(!(mode=='talk'&&$('tkb').hidden)&&mode!='cine')gpNav(d=='l'?-1:d=='r'?1:0,d=='u'?-1:d=='d'?1:0)}else if(!d)GMP.rd='';
 if(n-GMP.t0>150){if(e[0])gpA();else if(e[1])gpBack();else if(e[2])gpXb();else if(e[3])gpY();else if(e[4])gpTab(-1);else if(e[5])gpTab(1);else if(e[9])gpStart();else if(e[8]&&!GMP.kb&&(mode=='pan'||mode=='fate'||mode=='map'))gpBack();else if(e[17]&&mode=='map')gpBack()}
 if(!gpUi())return;const z=mode=='map'?$('mcv'):mode=='fate'?$('fcv'):null,rx=a[2],ry=a[3];
 if(z&&(b[6]||b[7])&&n>gpZt){gpZt=n+70;gpEv(z,'wheel',innerWidth/2,innerHeight/2,{deltaY:b[7]?-1:1})}
 if(rx||ry){if(mode=='map'){const q=MV_.z,u=-rx*13,v=-ry*13;GMP.free=1;MV_.x=clamp(MV_.x-(u/q+v*2/q)/2,0,N);MV_.y=clamp(MV_.y-(v*2/q-u/q)/2,0,N)}else if(mode=='fate'){GMP.free=1;fv.x=clamp(fv.x+rx*9/fv.z,-1100,1100);fv.y=clamp(fv.y+ry*9/fv.z,-1100,1100);$('tt').hidden=true}
  else{let s=GMP.f&&GMP.f.el;const ok=q=>q.scrollHeight>q.clientHeight+2&&/auto|scroll/.test(getComputedStyle(q).overflowY);while(s&&s!=document.body&&!ok(s))s=s.parentNode;if(!s||s==document.body)s=SCR.includes(mode)?[$(mode),...$(mode).querySelectorAll('*')].find(ok):null;if(s)s.scrollTop+=ry*15}}
 gpKeep();const f=GMP.f;if(f&&f.n&&!GMP.free&&(Math.abs(f.n.x-fv.x)+Math.abs(f.n.y-fv.y))>1){fv.x=mix(fv.x,f.n.x,.22);fv.y=mix(fv.y,f.n.y,.22);const[x,y]=f.p();gpEv(f.c,'pointermove',x,y)}
 if(f&&f.o&&!GMP.free&&mode=='map'){const[x,y]=f.p();if(x<90||y<90||x>innerWidth-90||y>innerHeight-120){MV_.x=mix(MV_.x,f.o.x,.14);MV_.y=mix(MV_.y,f.o.y,.14)}}
 if(f&&!GMP.free&&!(mode=='talk'&&$('tkb').hidden)){const[x,y,w,h]=f.p();f.x=x;f.y=y;In.mx=x;In.my=y;gpF.hidden=!!f.h||gpCar()=='i';gpF.style.cssText=`left:${x-w/2|0}px;top:${y-h/2|0}px;width:${w|0}px;height:${h|0}px`}else gpF.hidden=true;gpS.className='gpx'+(mode=='pan'||mode=='map'?' up':mode=='sel'?' rt':'');gpHint(gpHints());gpSp();gpTp()}

/* --- стан джойстика --- */
function gpSet(on){if(GMP.on==on)return;if(!on){gpRel();gpDrop();if(GMP.kb){GMP.kb=null;gpO.hidden=true}for(const e of[gpF,gpS,gpP,gpR])e.hidden=true;$('tt').hidden=true;GMP.f=null;GMP.cx='';GMP.grp=0}GMP.on=on;GMP.ui=null;document.body.classList.toggle('gp',on);gpText()}
const GPM=[1,2,0,3,4,5,6,7,8,9,10,11];
function gpNorm(g){const ps=/054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(g.id),raw=g.mapping!='standard'&&ps&&g.buttons.length>12,v=[];for(let i=0;i<18;i++){const q=g.buttons[raw?i<12?GPM[i]:i==17?13:99:i],x=q?Math.max(q.value||0,q.pressed?1:0):0;v.push(x>(GMP.b[i]?.2:.35))}
 const A=g.axes;if(g.mapping!='standard'&&A.length>9&&Math.abs(A[9])<=1.01){const h=Math.round((A[9]+1)*3.5);if(h==7||h<2)v[12]=true;if(h>0&&h<4)v[15]=true;if(h>2&&h<6)v[13]=true;if(h>4&&h<8)v[14]=true}
 return{ps,b:v,r:[A[0]||0,A[1]||0,A[2]||0,A[raw&&A.length>5?5:3]||0]}}
function gpRead(){let L=[];try{L=[...navigator.getGamepads()].filter(g=>g&&g.connected&&g.buttons.length>=4&&g.axes.length>=2)}catch(e){}if(!L.length)return null;const c=L.find(g=>g.index==GMP.id),o=L.find(g=>g!=c&&g.buttons.some(q=>q.pressed));const g=o||c||L[0];if(g.index!=GMP.id){GMP.id=g.index;GMP.b=[];GMP.ref=[...g.axes].slice(0,4)}return gpNorm(g)}
function gpTick(n){if(self.BOT)return;const g=gpRead();if(!g){if(GMP.id>=0){GMP.id=-1;GMP.b=[];if(GMP.on){gpSet(false);if(mode=='play'){note('Джойстик від’єднано');pause()}}}return}
 const e=g.b.map((v,i)=>v&&!GMP.b[i]),r=g.r;GMP.b=g.b;if(!GMP.on){if(!e.some(Boolean)&&!r.some((v,i)=>Math.abs(v)>.5&&Math.abs(v-(GMP.ref[i]||0))>.35))return;GMP.ps=g.ps;gpSet(true);if(gpUi()){GMP.t0=n;e.fill(false)}}
 if(GMP.ps!=g.ps){GMP.ps=g.ps;gpText()}const u=gpUi(),a=[...gpDz(r[0],r[1]),...gpDz(r[2],r[3])];if(u!=GMP.ui){gpRel();GMP.ui=u;GMP.t0=n;GMP.rd=u&&(a[0]||a[1]||g.b[12]||g.b[13]||g.b[14]||g.b[15])?'x':'';if(u)GMP.rp=n+400;else{GMP.f=null;GMP.cx='';$('tt').hidden=true;document.body.classList.remove('gpp')}}
 if(ARX&&!u){if(e[0]||e[1]||e[9])arSkip()}else u?gpMenu(g.b,e,a,n):gpPlay(g.b,e,a);GMP.r=r}
const lpGp=loop;loop=function(t){try{gpTick(performance.now())}catch(e){console.error(e)}lpGp(t)};
// миша або клавіатура одразу забирає керування назад
{const off=()=>{if(GMP.on){GMP.ref=[...(GMP.r||[0,0,0,0])];gpSet(false)}};let m=null;for(const t of['keydown','pointerdown','wheel'])addEventListener(t,e=>{if(e.isTrusted)off()},{capture:true,passive:true});addEventListener('pointermove',e=>{if(!e.isTrusted||!GMP.on){return}if(!m||performance.now()-m[2]>400)m=[e.clientX,e.clientY,performance.now()];if(Math.hypot(e.clientX-m[0],e.clientY-m[1])>8){m=null;off()}},true)}
