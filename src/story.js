// Сюжет: сцени складені з ігрових фігур, текст друкується знизу.
const FEM=['ama','sor','asa','spe'],WHO=Object.fromEntries(['bar','ama','sor','nec','dru','asa','pal','spe','alc','mnk'].map(k=>[k,FEM.includes(k)?'Та гниль тебе не взяла. З усіх, кого привели, вижила лише ти. І прокинулася сама, посеред лісу.':'Та гниль тебе не взяла. З усіх, кого привели, вижив лише ти. І прокинувся сам, посеред лісу.']));
const TALE={
 intro:()=>[
  {s:'g1',x:'П’ять тисяч років тому люди здолали бога. Але вбити його не змогли.',w:8},
  {s:'gs',x:'Тоді дух приспав його особливим сувоєм. Рівно на п’ять тисяч років.',w:8},
  {s:'g2',x:'Він спав під землею, і всі забули, що він там.',w:6.4},
  {s:'g3',x:'П’ять тисяч років минуло. Він прокинувся.',w:6.6},
  {s:'g4',x:'Гниль розповзається від нього. Частина світу вже мертва, решта ще тримається.',w:8.6},
  {s:'g5',x:'Його слуги віддають людей гнилі. Думають, що бог від цих ритуалів міцнішає, та від них лише дужче гниє світ.',w:10.5},
  {s:'g6',x:'Один такий ритуал провели й над тобою. Він мав тебе вбити.',w:9},
  {s:'g7',x:WHO[S&&S.p?S.p.cls:sel],w:9},
  {s:'v9',x:'Цього разу ніякого сну. Убий його до кінця, щоб він більше ніколи не прокинувся.',w:8.4},
  {s:'v8',x:'Vesperith',w:3.6,c:1}],
 d0:()=>[{s:'forest',x:'Лісник просив пробачення в дерев. Тепер у лісі тихо, і вперше за рік десь озвався птах.'}],
 d1:()=>[{s:'crypt',x:'Вода в катакомбах спадає. Мертві лягають назад, кожен на своє місце.'}],
 a0:()=>[{s:'forest',x:'Мертвий ліс. Тут упали перші осколки корони. Птахів немає, а ті, хто ходить між деревами, давно мали б лежати в землі. Лісник стереже портал униз.'}],
 a1:()=>[{s:'crypt',x:'Під лісом лежать королівські катакомби. Коли король відмовився вмирати, вода піднялася, і предки прокинулися разом з нею. Костоправ складає з них нову армію.'}],
 a2:()=>[{s:'hall',x:'Цитадель. За цими стінами чутно, як б’ється серце, але це не серце короля. Збери останні осколки, і він відчує тебе. Він чекав на корону дуже довго.'}],
 end:()=>[
  {s:'fall',x:'Меч Ратмора падає на камінь. Уперше за сто років король бачить світанок. «Дякую», каже він і розсипається на порох.'},
  {s:'whole',x:'Осколки сходяться, і корона знову ціла. На ній проступають літери. Це ім’я короля.'},
  {s:'gem2',x:'Але на троні лишився камінь. Він теплий. Він б’ється. І тепер він шепоче твоє ім’я.'},
  {s:'gem',x:'А далеко на півночі, під кригою, відгукнулося ще одне серце. Там сто років не тане сніг. І там нічого не гниє.',blue:1},
  {s:'whole',x:'Той, хто розсилає ці камені, так і не показався. До нього ще дуже далеко.'}]};
// опис сцен: t місце, a дійові особи [хто, поза, кадр, x, y, напрям], l світло [x, y, радіус, колір], o предмети
const SCN={
 eyes:{t:2,am:[7,5,10],a:[['dan','idle',0,0,34,2]],l:[[0,-26,64,'#ff1838']],th:1},
 dania:{t:2,am:[22,14,26],a:[['dan','idle',0,0,40,2],['knig','die',6,-84,50,1],['pal','die',6,78,54,3],['sor','die',6,-30,74,0]],l:[[0,-30,190,'#c01838'],[0,20,120,'#5a2080']],th:1,w:2},
 stones:{t:2,am:[16,12,24],a:[['dan','cast',3,0,46,2]],gs:[[-70,-26,1,[214,16,34]],[0,-74,1,[30,110,230]],[70,-26,1,[70,20,96]]],l:[[-70,-26,110,'#ff2038'],[0,-74,110,'#2a80ff'],[70,-26,90,'#8030b0'],[0,20,90,'#a02040']]},
 burn:{t:0,am:[60,14,16],a:[['dan','atk',2,0,24,2],['ama','die',6,-60,44,1],['dru','die',6,64,50,3],['bar','die',6,10,72,0]],o:[['grave',-100,16],['grave',104,14],['bones',-34,60],['bones',40,38]],l:[[0,-20,260,'#ff3018'],[-90,20,130,'#ff7a20'],[90,20,130,'#ff7a20']],f2:1,w:2},
 gold:{t:2,am:[150,130,100],a:[['king','idle',0,0,36,2],['knig','idle',0,-86,18,1],['knig','idle',1,86,18,3],['pal','idle',0,-58,54,0],['sor','idle',1,58,54,4]],l:[[0,-40,230,'#ffd27a'],[0,30,260,'#a08050']],th:1},
 gem:{t:1,am:[40,40,60],a:[['king','idle',0,-46,16,0],['cult','cast',2,52,6,3],['cult','idle',1,74,34,4]],g:[8,-8,1.5],l:[[8,-20,210,'#ff2038'],[-46,0,70,'#a08060']]},
 mad:{t:2,am:[70,26,30],a:[['king','atk',2,0,38,2],['knig','die',6,-62,34,1],['ama','die',6,54,40,3],['pal','die',6,-8,72,2],['cult','cast',2,-96,10,1],['cult','cast',2,96,10,3]],g:[34,-30,.8],l:[[0,-30,260,'#ff3040']],th:1},
 broken:{t:2,am:[44,40,56],a:[['sor','die',6,-40,34,1],['king','idle',0,14,34,2]],sh:[[-70,30],[40,48],[86,16],[-20,58],[-108,8]],l:[[10,-30,130,'#a02030'],[-60,30,90,'#ff4060'],[60,34,90,'#ff4060']],th:1},
 hero:{t:0,am:[60,66,92],a:[['HERO','idle',0,0,14,2]],o:[['bones',-70,30],['grave',-104,6],['grave',96,12],['bones',62,40],['bones',-24,52]],l:[[0,-10,200,'#ffd27a'],[0,-30,70,'#ffe9a8']]},
 forest:{t:0,am:[50,60,90],a:[['mb1','idle',0,30,2,3],['zomb','walk',2,-62,26,0],['wolf','walk',3,-96,48,0],['zomb','walk',5,92,36,3]],o:[['grave',-30,-2],['bones',10,54]],l:[[30,-20,170,'#8a9a50'],[-70,20,120,'#6a80b0']]},
 crypt:{t:1,am:[42,56,72],a:[['mb2','idle',0,16,2,2],['skel','walk',2,-60,24,1],['skel','walk',5,-88,42,0],['drown','walk',1,80,30,3],['bone','idle',1,-34,48,1]],l:[[16,-30,180,'#50d0a0'],[-70,20,120,'#5a80a0']]},
 hall:{t:2,am:[62,36,40],a:[['king','idle',0,0,34,2],['knig','idle',0,-60,20,1],['knig','idle',1,60,20,3],['garg','idle',2,-104,40,0],['garg','idle',0,104,40,4]],l:[[0,-30,170,'#d03040'],[-60,20,100,'#ff8a3a'],[60,20,100,'#ff8a3a']],th:1},
 fall:{t:2,am:[120,100,90],a:[['king','die',6,0,20,2],['HERO','idle',0,-66,30,0]],l:[[0,0,280,'#ffd8a0']],th:1},
 whole:{t:0,am:[150,140,110],a:[['HERO','idle',0,0,14,2]],l:[[0,-60,320,'#ffe0a0']],w:1},
 gem2:{t:2,am:[30,22,30],a:[],g:[0,-34,1.2],l:[[0,-40,200,'#ff2038']],th:1},
 title:{t:2,am:[42,28,36],a:[['knig','idle',0,-74,6,1],['knig','idle',1,74,6,3],['knig','idle',2,-112,34,1],['knig','idle',3,112,34,3]],g:[0,-40,1.35],l:[[0,-40,230,'#ff2038'],[-150,-20,110,'#ff8a3a'],[150,-20,110,'#ff8a3a']],th:1,f:[[-150,-6],[150,-6]]}};
const SBG={};
function backdrop(t,W,H){const id=t+'_'+W+'_'+H;if(SBG[id])return SBG[id];const c=cnv(W,H),x=c.getContext('2d'),s=scene(t),cx=W/2|0,cy=H*.5|0;x.fillStyle=TH[t].bg;x.fillRect(0,0,W,H);const r=rng(5+t);
 if(t){// зала: дві стіни сходяться за троном
  const n=Math.ceil(W/32)+8,oy=cy-46;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const X=cx+(a-b)*16-16,Y=oy+(a+b)*8;if(X<-32||X>W||Y>H)continue;x.drawImage(s.f[(b&15)*16+(a&15)],X,Y);if(t==2&&Math.abs(a-b)<2)x.drawImage(s.cd[(a-b+1)*4+(a+b&3)],X,Y)}
  for(let k=n;k>=0;k--)for(const[a,b]of k?[[-1,k],[k,-1]]:[[-1,-1],[0,-1],[-1,0]]){const X=cx+(a-b)*16-16,Y=oy+(a+b)*8,im=s.w[(k*3+(a<0?1:0))&3];x.drawImage(im,X,Y-im.height+16);x.drawImage(im,X,Y-im.height+16-34)}
  for(let k=0;k<=n;k++)for(const[a,b]of k?[[-1,k],[k,-1]]:[[-1,-1]]){const X=cx+(a-b)*16-16,Y=oy+(a+b)*8,im=s.w[(k*3+(a<0?1:0))&3];x.drawImage(im,X,Y-im.height+16)}}
 else{for(let a=-50;a<70;a++)for(let b=-50;b<70;b++){const X=(a-b)*16+cx-16,Y=(a+b)*8+cy-8;if(X>-32&&X<W&&Y>cy-44&&Y<H)x.drawImage(s.f[(b&15)*16+(a&15)],X,Y)}const tr=[];for(let i=0;i<W/8;i++)tr.push([r()*W,cy-40+r()*26,r()*s.tr.length|0]);tr.sort((a,b)=>a[1]-b[1]);for(const[a,b,k]of tr)x.drawImage(s.tr[k],a-s.tr[k].width/2|0,b-s.tr[k].oy|0)}
 return SBG[id]=c}
function stage(id,t,z,u){const D0=SCN[id];if(D0.draw){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;const D=D0.draw(g,LW,LH,u||0,t);g.globalAlpha=1;return D}const D=D0.fn?{...D0,...D0.fn(u||0)}:D0,W=LW,H=LH,cx=W/2|0,cy=(H*.5|0)+(z||0);if(calm)t=1;cam=[0,0];g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,W,H);g.drawImage(backdrop(D.t,W,H),0,z||0);if(D.rt)ritDraw(cx,cy+16,D.rt,t);
 const L=[];if(D.th)L.push([-24,()=>{const im=ob('throne');g.drawImage(im,cx-im.width/2|0,cy-2-im.oy|0)}]);for(const[k,x,y]of D.o||[])L.push([y,()=>{const im=ob(k);g.drawImage(im,cx+x-im.width/2|0,cy+y-im.oy|0)}]);for(const[x,y]of D.sh||[])L.push([y,()=>{const im=ob('shard');g.drawImage(im,cx+x-im.width/2|0,cy+y-im.oy+Math.sin(t*2+x)*2|0)}]);
 for(const[k,an,i,x,y,d,O]of D.a)L.push([y,()=>{const k2=k=='HERO'?(S?S.p.cls:sel):k,f=frame(k2,an,O?i:an=='idle'?(t*2.4+i|0)%4:an=='walk'?(t*7+i|0)%8:i,d);g.fillStyle='rgba(0,0,0,.45)';if(an!='die'){g.beginPath();g.ellipse(cx+x+3,cy+y,f.width*.17,f.width*.07,0,0,TAU);g.fill()}g.drawImage(f,cx+x-f.width/2|0,cy+y-f.oy|0)}]);L.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
 for(const[x,y]of D.f||[]){g.fillStyle='#2a2622';g.fillRect(cx+x-2,cy+y,5,30);g.fillStyle='#4a4038';g.fillRect(cx+x-8,cy+y-3,17,5);flame(cx+x,cy+y-4,14,t+x,10)}
 const beat=Math.pow(Math.max(0,Math.sin(t*2.6)),6)+Math.pow(Math.max(0,Math.sin(t*2.6-.7)),6)*.6;
 for(const[x,y,q,GC]of[...(D.g?[[...D.g,[214,16,34]]]:[]),...(D.gs||[])]){const X=cx+x,Y=cy+y+Math.sin(t*1.3)*3,R=(15+beat*2.5)*q,pt=(a,k)=>[X+Math.cos(a)*R*.78*k,Y+Math.sin(a)*R*k],N8=8;for(let i=0;i<N8;i++){const a=i/N8*TAU+PI/8,b=a+TAU/N8,sh=[.55,.4,.34,.5,.85,1.35,1.2,.8][i];g.fillStyle=`rgb(${GC.map(v=>Math.min(255,v*sh+beat*30)|0)})`;g.beginPath();g.moveTo(X,Y);g.lineTo(...pt(a,1));g.lineTo(...pt(b,1));g.fill()}g.fillStyle=`rgb(${GC.map(v=>Math.min(255,v*1.08+14+beat*50)|0)})`;g.beginPath();for(let i=0;i<N8;i++)g.lineTo(...pt(i/N8*TAU+PI/8,.52));g.fill();g.fillStyle='#ffd8d0';g.fillRect(X-R*.3|0,Y-R*.42|0,Math.ceil(R*.2),Math.ceil(R*.2));for(let i=0;i<16;i++){const p=(t*.35+hash(i,7))%1;g.fillStyle=`rgb(${GC.map(v=>Math.min(255,v*(i&1?1.2:.7)+(i&1?50:0))|0)})`;g.fillRect(X+Math.sin(i*2.4+t)*R*(1+p*2)|0,Y+R-p*80|0,1+(i&1),1+(i&1))}}
 for(const[x,y,z]of D.ff||[])flame(cx+x,cy+y,z,t+x,16);if(D.cr)cr_(cx+D.cr[0],cy+D.cr[1],D.cr[2]);if(D.sl){const[x,h,k]=D.sl;g.strokeStyle='#fff';g.lineWidth=5*(1-k)+1;g.beginPath();g.arc(cx+x*.4,cy+h,34,x<0?2.2:-.9,x<0?4:.9);g.stroke()}if(D.f2)for(const[x,y,z]of[[-120,30,26],[-78,8,18],[84,6,18],[124,32,26],[-40,-10,12],[46,-12,12],[-160,54,30],[162,56,30]])flame(cx+x,cy+y,z,t+x,16);if(D.w)for(let i=0;i<30;i++){const p=(t*.12+hash(i,3))%1;g.fillStyle=D.w==2?'#ff4a40':'#fff0c0';g.fillRect(hash(i,9)*W+Math.sin(t+i)*8|0,H*(1-p)|0,1,1)}
 dg.globalCompositeOperation='source-over';dg.fillStyle=`rgb(${D.am})`;dg.fillRect(0,0,W,H);dg.globalCompositeOperation='lighter';for(const[x,y,r,c]of D.l){const R=Math.max(8,Math.round((r+(D.g?beat*22:Math.sin(t*8+x)*3))/8)*8),i=glow(R,c);dg.drawImage(i,cx+x-R|0,cy+y-i.height/2|0)}g.globalCompositeOperation='multiply';g.drawImage(dark,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=.14;g.drawImage(dark,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';return D}
let CN=null;function cine(id,cb){CN={id,s:0,w:0,l:TALE[id](),i:0,t:0,cb};show('cine');slide()}
function slide(){CN.t=0;CN.s=0;CN.w=0;if(CN.id=='intro'&&typeof fan=='function')fan(CN.l[CN.i].c?[['d',0,0],['d',.02,0],['c',0,38],['c',0,50],['c',0,57],['b',.05,62]]:CN.i>1?[['d',0,0],['d',.16,0]]:[['b',0,CN.i?69:74]],CN.l[CN.i].c?1:.4);CN.vn=0;$('cx').textContent='';$('cine').classList.toggle('big',!!CN.l[CN.i].c);$('cine').classList.toggle('full',CN.id=='intro'||!!SCN[CN.l[CN.i].s].draw);$('cx').className=CN.l[CN.i].v=='dan'?'dn':''}
function cNext(){if(!CN)return;const n=tr(CN.l[CN.i].x).length;if(CN.t*44<n){CN.t=99;return}if(++CN.i>=CN.l.length)cEnd();else slide()}
function cEnd(){const c=CN;CN=null;if(c)c.cb()}
function drawCine(dt){const c=CN;if(!c)return;c.t+=dt;c.s+=dt;if(c.id=='intro'){if(c.t*44>=tr(c.l[c.i].x).length&&c.s>c.l[c.i].w){cNext();if(!CN)return}}const s=c.l[c.i],X=tr(s.x),x=X.slice(0,Math.floor(c.t*44));if($('cx').textContent!=x){$('cx').textContent=x;if(c.t<90&&x.length>=(c.vn||0)&&x.length<X.length){c.vn=x.length+16;vox(CN.l[CN.i].v||'nar',3)}}{const z0=SCN[s.s].draw?0:SCN[s.s].fn?-Math.round(LH*.04):-Math.round(LH*.08)+Math.round(Math.min(c.t,8));const D=stage(s.s,performance.now()/1000,z0,c.s);if(D&&D.z){const k=D.z,w=LW/k,h=LH/k,sx=D.qk&&!calm?rnd(-D.qk,D.qk):0,sy=D.qk&&!calm?rnd(-D.qk,D.qk):0;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;g.drawImage(cv,clamp(LW/2+(D.px||0)-w/2+sx,0,LW-w),clamp(LH*.5+z0+(D.py||0)-h/2+sy,0,LH-h),w,h,0,0,LW,LH)}if(D&&D.fl>0){g.globalAlpha=Math.min(1,D.fl);g.fillStyle='#fff4d8';g.fillRect(0,0,LW,LH);g.globalAlpha=1}}const a=1-Math.min(1,c.t*1.6);if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,LW,LH)}g.fillStyle='#000';if(c.id!='intro'&&!SCN[s.s].draw)g.fillRect(0,0,LW,LH*.07|0);else{g.fillRect(0,0,LW,LH*.055|0);g.fillRect(0,LH*.945|0,LW,LH)}crush();txClr()}
$('cine').onclick=cNext;$('cskip').onclick=e=>{e.stopPropagation();cEnd()};
addEventListener('keydown',e=>{if(mode!='cine')return;if(e.code=='Escape'){if(!e.repeat&&!(CN&&CN.id=='fzk'&&!CN.i&&CN.t<1.2))cEnd()}else if(e.code=='Space'||e.code=='Enter'){e.preventDefault();if(!e.repeat)cNext()}});
