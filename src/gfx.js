// Графіка для слабких комп'ютерів. GF.l (view.js): 0 повна, 1 легка, 2 найлегша; GF.cap межа 30 кадрів, GF.fps лічильник.
// Легка прибирає туман, безодню, сніг і попіл у повітрі, дим, тіні натовпу й зведення кольорів, а написи малює на тій самій канві.
// Найлегша ще й світло, детальну землю, дрібниці під ногами, дві третини іскор. Попередження про удари, вороги, здобич і хід гри однакові всюди.
const gfN=['повна','легка','найлегша'];
/* --- найлегша: готові овали замість обведення щокадру --- */
const GFO=new Map(),gfOval=(k,r)=>{r=Math.max(1,Math.round(r*20));const id=k+r;let c=GFO.get(id);if(c)return c;r/=20;const s=k=='s',rx=s?r*19:r*22.6,ry=s?r*8:r*11.3;c=cnv(Math.ceil(rx+3)*2,Math.ceil(ry+4)*2);const x=c.getContext('2d');x.beginPath();x.ellipse(c.width/2,c.height/2,rx,ry,s?-.12:0,0,TAU);x.fillStyle=s?'rgba(0,0,0,.5)':'rgba(255,255,255,.13)';x.fill();if(!s){x.strokeStyle='rgba(255,255,255,.72)';x.lineWidth=1.4;x.stroke()}if(GFO.size>300)GFO.clear();GFO.set(id,c);return c};
// замість світла одна готова темрява: біля героя видно все, далі сутінок кольору краю, але ворогів видно й там
let gfDK='',gfDC=null;function gfDark(n,Th){RLG=[];const m=Th.amb,lum=(m[0]*.3+m[1]*.6+m[2]*.1)/255;if(lum>.9)return;const id=LW+'_'+LH+'_'+m;if(id!=gfDK){gfDK=id;gfDC=cnv(LW,LH);const x=gfDC.getContext('2d'),c=m.map(v=>v*.16|0).join(),k=1-lum,X=LW/2,Y=(LH-PAN*dp/sc*.8)/2+14,G=x.createRadialGradient(X,Y,LH*.18,X,Y,LW*.62);G.addColorStop(0,`rgba(${c},${.2*k})`);G.addColorStop(.45,`rgba(${c},${.42*k})`);G.addColorStop(1,`rgba(${c},${.74*k})`);x.fillStyle=G;x.fillRect(0,0,LW,LH)}g.drawImage(gfDC,0,0)}
/* --- написи --- */
// шар написів на весь екран: порожній не чистимо й ховаємо, бо навіть прозорий він коштує часу
let gfTd=1,gfTe=0,gfTv=1;function gfText(){const u=labels.length||SAY.length||flash>0||RW.fd>0||OPT.num&&nums.length;if(u||gfTd){q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,tx.width,tx.height)}gfTd=u;gfTe=u?0:gfTe+1;if(gfTe>30)gfTw=0}
let gfTw=1;const gfTx=()=>{if(gfTw!=gfTv){gfTv=gfTw;tx.style.visibility=gfTw?'':'hidden'}gfTw=1};
// найлегша: кожен напис один раз стає маленькою картинкою
const GFT=new Map(),gfWord=(s,z,c,bg)=>{const id=s+z+c+bg;let o=GFT.get(id);if(o)return o;const f=`${z}px ${FNT}`;q.font=f;const w=Math.ceil(q.measureText(s).width)+(bg?6:4),h=z+(bg?3:5);o=cnv(w,h);const x=o.getContext('2d');x.font=f;x.textAlign='center';x.textBaseline='middle';if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}else{x.lineWidth=2.4;x.lineJoin='round';x.strokeStyle='#000';x.strokeText(s,w/2,h/2)}x.fillStyle=c;x.fillText(s,w/2,h/2+(bg?.5:0));if(GFT.size>500)GFT.clear();GFT.set(id,o);return o};
function gfWrite(){if(gfTd){q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,tx.width,tx.height);gfTd=0}gfTw=0;const k=sc/dp*tx.k,z=Math.max(8,Math.round(18*dp/sc)),B=Math.round(z*1.3),fgt=es.some(e=>e.hp>0&&e.st!='idle'&&!e.sleep&&Math.abs(e.x-P.x)<7&&Math.abs(e.y-P.y)<7);
 for(const l of labels){l.s=tr(l.s);const o=gfWord(l.s,z,l.c,l==hov?'rgba(60,50,90,.95)':'rgba(0,0,0,.78)'),w=o.width/2,h=o.height/2;let y=l.y;for(let i=0;i<9;i++){const m=labels.find(m=>m!=l&&m.gw&&m.done==T&&Math.abs(m.x-l.x)<m.gw+w&&Math.abs(m.gy-y)<h*2);if(!m)break;y=m.gy-h*2-1}l.gw=w;l.gy=y;l.done=T;l.X=l.x*k;l.Y=y*k;l.W=w*k;l.H=h*k;g.globalAlpha=l.d&&!(l.d.i&&l.d.i.r>1)&&l!=hov&&fgt?.4:1;g.drawImage(o,l.x-w|0,y-h|0)}
 if(SAY.length>1)sayUp(o=>gfWord(tr(o[2]),B,o[3]).width,B+3);
 for(const[x,y,t,c,a]of SAY){const o=gfWord(tr(t),B,c);g.globalAlpha=a;g.drawImage(o,x-o.width/2|0,y-o.height/2|0)}
 if(OPT.num)for(const n of nums){const[a,b]=iso(n.x,n.y),o=gfWord(tr(''+n.s),n.z>1.2?B+2:z,n.c);g.globalAlpha=Math.min(1,n.t*3);g.drawImage(o,a-o.width/2|0,b-n.h-o.height/2|0)}
 if(flash>0){g.globalAlpha=(calm?.25:.6)*flash*flash;g.fillStyle='#fff6d8';g.fillRect(0,0,LW,LH)}g.globalAlpha=1}
/* --- темп: межа кадрів, лічильник, одна підказка --- */
gfSkip=d=>{if(GF.cap&&d<30)return true;return GF.l>1&&d<(['play','cine','talk'].includes(mode)?0:['pan','map','fate','wmap','feat'].includes(mode)?30:P&&mode=='msg'?90:47)};
const gfE=(id,h)=>{const e=document.createElement('div');e.id=id;e.hidden=true;e.innerHTML=h||'';document.body.append(e);return e},gfC=gfE('fps'),gfA=gfE('gfo');
const GFM={n:0,t:0,b:0,an:0,at:0};
// лічильник бере справжній час між намальованими кадрами
function gfTick(){const t=performance.now();GFM.n++;if(!GFM.t||document.hidden){GFM.t=t;GFM.n=0}else if(t-GFM.t>500){if(GF.fps)gfC.textContent='FPS '+Math.round(GFM.n*1000/(t-GFM.t));GFM.t=t;GFM.n=0}
 // десять секунд гри, повільніших за 28 кадрів, двічі поспіль: сказати про легшу графіку один раз на все життя
 if(mode!='play'||document.hidden||t-GFM.l>400||GF.l>1||GF.ask){GFM.l=t;GFM.an=GFM.at=0;return}GFM.at+=t-(GFM.l||t);GFM.l=t;GFM.an++;if(GFM.at<1e4)return;const f=GFM.an*1000/GFM.at;GFM.an=GFM.at=0;if(f>=(GF.cap?24:28)){GFM.b=0;return}if(++GFM.b>1)gfAsk()}
GF.ask=load('gc_gfxo')===1;
function gfAsk(){GF.ask=true;store('gc_gfxo',1);gfA.innerHTML='<span>Гра пригальмовує. Увімкнути найлегшу графіку?</span><button>Увімкнути</button><button>Ні</button>';const[a,b]=gfA.querySelectorAll('button'),off=()=>{gfA.hidden=true};a.onclick=()=>{SN.ui();off();gfSet(2);note('Змінити можна в меню: Графіка')};b.onclick=()=>{SN.ui();off()};gfA.hidden=false;setTimeout(off,25e3)}
const lpGf=loop;loop=function(t){const p=pv;FB.t=0;FB.m=mode=='play'?GF.l>1?2:5:1e9;lpGf(t);if(pv!==p){gfTick();gfHid();gfTx()}};
// у найлегшій панель оновлюється десять разів на секунду
let gfH=0;const hdGf=hud;hud=function(dt){if(GF.l&&mode=='play'){if((gfH+=dt)<(GF.l>1?.1:.05))return;dt=gfH;gfH=0}hdGf(dt)};
/* --- вибір --- */
function gfSet(l){GF.l=l;store('gc_gfx',l);gfBody();if(M){RFC.delete(M);RW.seen.delete(M)}FLC={m:null,c:new Map()};FGR.k=0;gfTd=1}
const gfBody=()=>{document.body.classList.toggle('lo',GF.l>1);gfHid()},gfHid=()=>{const h=!GF.fps||mode!='play'&&mode!='pan';if(gfC.hidden!=h)gfC.hidden=h};gfBody();
// хто малює: якщо браузер відмовив у відеокарті, усе рахує процесор
let gfWho=null;const gfGpu=()=>{if(gfWho)return gfWho;let n='',G=GPU_&&GPU_.G,o=null;try{if(!G){o=document.createElement('canvas').getContext('webgl');G=o}const I=G&&G.getExtension('WEBGL_debug_renderer_info');n=G?String(I?G.getParameter(I.UNMASKED_RENDERER_WEBGL):G.getParameter(G.RENDERER)):''}catch(e){}if(o){const x=o.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
 const m=/ANGLE \([^,]*, ?([^,]*?)( Direct3D.*| \(0x.*|,.*|\))/.exec(n);return gfWho={g:!!GPU_,n:(m?m[1]:n).replace(/[<>&]/g,'').slice(0,60),s:!G||/swiftshader|llvmpipe|software|basic render/i.test(n)}};
const GFD=['Усе світло, туман, тіні й детальна земля.','Без туману, снігу, диму й тіней натовпу, кольори простіші. Світло лишається.','Для дуже слабких комп’ютерів: проста земля, без світла й тіней, менше іскор. Вороги, удари й здобич ті самі.'];
function gfMenu(back){const re=()=>gfMenu(back),w=gfGpu();msg('Графіка','',[...['Повна графіка','Легка графіка','Найлегша графіка'].map((s,i)=>[GF.l==i?s.split(' ')[0]+' (обрано)':s,()=>{gfSet(i);re()}]),['Лічильник FPS: '+(GF.fps?'так':'ні'),()=>{GF.fps=GF.fps?0:1;store('gc_fps',GF.fps);gfBody();re()}],['Не більше 30 кадрів: '+(GF.cap?'так':'ні'),()=>{GF.cap=GF.cap?0:1;store('gc_cap',GF.cap);re()}],['Назад',back]]);
 $('mb').children[GF.l].classList.add('gfon');const L=[GFD[GF.l],w.g?'Гру малює відеокарта.':'Гру малює процесор, а не відеокарта.'];if(!w.g)L.push(w.s?'Перевір у налаштуваннях браузера, чи ввімкнене апаратне прискорення.':'Браузер вважає відеокарту заслабкою.');$('mp').innerHTML=L.map(s=>`<span class="gfl">${s}</span>`).join('')+(w.n&&(w.g||!w.s)?`<span class="gfl gfx_">${w.n}</span>`:'')}
const msGf=msg;msg=function(t,p,bs){if(t=='Пауза'&&bs.length>4){const i=bs.findIndex(b=>b[0]=='Керування');bs=[...bs];bs.splice(i<0?bs.length-1:i,0,['Графіка: '+gfN[GF.l],()=>gfMenu(()=>{show('play');pause()})])}return msGf(t,p,bs)};
$('mgf').onclick=()=>{SN.ui();gfMenu(menu)};
