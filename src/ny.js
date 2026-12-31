// Новорічне свято (просив Даня 31 грудня 2026): сніг, прибраний табір друзів, ялинки, подарунок і Денис із бенгальським вогнем.
// Свято вмикається саме з 15 грудня до кінця 1 січня за годинником гравця, решту року все звичайне; Денис лишається завжди.
// Відкрита гра опівночі 2 січня теж скидає свято (nyStop у nyq.js), тому NYO не стала.
// Перевірка: ?ny=1 вмикає, ?ny=0 вимикає. У збереження йде лише S.p.ny: рік, за який герой уже забрав подарунок.
const nyQ=/[?&#]ny=(\d)/.exec(location.href),nyYear=()=>{const d=new Date;return d.getFullYear()+(d.getMonth()>5?1:0)},nyNight=()=>{const d=new Date,m=d.getMonth(),n=d.getDate();return m==11&&n==31||!m&&n==1};
let nyOn=()=>{const d=new Date,m=d.getMonth(),n=d.getDate();return m==11&&n>14||!m&&n<2},NYO=nyQ?nyQ[1]!='0':nyOn();
if(NYO){const s=document.createElement('script');s.src='boss/d2ny.js?r=1';document.head.append(s)}
let nyIn=0;// кадр малює святковий табір друзів
const nyHere=()=>NYO&&!DEMO&&!!M&&!!M.fr&&dzOn();
/* --- сніг на землі: пухкі латки лягають у ґрунт один раз (M.flt), стежки й вогонь лишаються протоптані --- */
const nyDrift=i=>gyFl('nys'+i,()=>gyPx(150,76,(u,v,X,y)=>{const d=Math.hypot(X-75,(y-38)*2)/75+(rnB(X*.9+i*61,y*1.8+i*17)-.5)*.8,n=rnB(X*2+i*40,y*4),f=rnN(X*3+i*9,y*5),l=.70+n*.30+(f-.5)*.12;if(d>.93)return;return[204*l,216*l,238*l,clamp((.93-d)*3.2+(f-.5)*.5,0,.95)]}));
function nyMake(m){const r=rng(2027),{g:G,wl,obj,flt}=m,[X0,Y0]=DZC,A=(k,x,y,o)=>obj.push({k,x:X0+x+.5,y:Y0+y+.5,...o}),wall=(x,y,v)=>{const i=(Y0+Math.round(y))*N+X0+Math.round(x);G[i]=v?0:1;wl[i]=v?4:0},
  dirt=[0,1,2].map(gyDirt),path=flt.filter(f=>dirt.includes(f.im)).map(f=>[f.x-X0-.5,f.y-Y0-.5]),wet=flt.filter(f=>f.o).map(f=>[f.x-X0-.5,f.y-Y0-.5,f.im.width/50]),off=(x,y,q)=>path.every(p=>Math.hypot(p[0]-x,p[1]-y)>q);
 // латки снігу лягають першими, ставок, місток і грядки поверх них
 const S_=[];for(let y=20;y<158;y++)for(let x=34;x<182;x++){const i=y*N+x;if(!G[i]&&!wl[i]||r()>.12)continue;const a=x-X0+r()-.5,b=y-Y0+r()-.5;if(Math.hypot(a,b)<3.6||!off(a,b,1.9)||wet.some(w=>w[2]>1&&Math.hypot(w[0]-a,w[1]-b)<w[2]*.8))continue;S_.push({im:nyDrift(r()*5|0),x:X0+a+.5,y:Y0+b+.5})}flt.unshift(...S_);
 // велика ялинка стоїть одразу за вогнем; колодязь на цей час переїжджає, смолоскип відсувається
 const w=obj.find(o=>o.im=='well');if(w){wall(-6.6,-6.2,0);w.x=X0+8.7;w.y=Y0-.9;wall(8.2,-1.4,1)}const t=obj.find(o=>o.k=='torch'&&Math.abs(o.x-X0+7.1)<.2);if(t){t.x-=1.6;t.y+=1}
 A('prop',-3.8,-5.4,{im:'ny_tree',kp:1,ht:1});for(const[x,y]of[[-4,-6],[-3,-6],[-4,-5],[-3,-5],[-5,-5]])wall(x,y,1);A('prop',-2.1,-7,{im:'ny_gifts',kp:1});wall(-2.1,-7,1);A('svy',-1.4,-5.4,{t:'ny',s:'Подарунок'});wall(-1.4,-5.4,1);A('svy',-5.8,15.2,{t:'nyd',s:'Сніговик'});
 // малі ялинки довкола галявин: не на стежках, не біля речей і не в смузі праворуч від вогню
 const L=[];for(const[a,b,R]of DZA)for(let k=0;k<9;k++){const q=k/9*TAU+a,x=a+Math.cos(q)*(R-1.7),y=b+Math.sin(q)*(R-1.7);if(x>6&&y>-2&&y<9||!off(x,y,2.4)||VBS.some(v=>Math.hypot(v[0]-x,v[1]-y)<2.6)||L.some(p=>Math.hypot(p[0]-x,p[1]-y)<5)||obj.some(o=>o.k!='svy'||o.t!='hen'?Math.hypot(o.x-X0-.5-x,o.y-Y0-.5-y)<2.5:0))continue;let ok=1;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++)if(!G[(Y0+Math.round(y)+v)*N+X0+Math.round(x)+u])ok=0;if(!ok)continue;L.push([x,y]);A('prop',x,y,{im:'ny_fir'+(L.length&1),kp:1,ht:1});wall(x,y,1)}}
const gfNy=genFr;genFr=function(){const m=gfNy();m.obj.push({k:'frn',n:'frden',s:DZN.frden,x:DZC[0]+7.7,y:DZC[1]+.9});if(NYO)nyMake(m);return m};
/* --- снігові шапки: той самий малюнок із білими верхами, рахується раз на малюнок --- */
const NYS=new WeakMap(),nyKey=k=>/^(gl_(?!lil)|tent|crates|hay|well|cart|anvil|dummy|rack|stash|torch|tuft|fern|r_|frsd|frsg)/.test(k);
const obNy=ob;ob=k=>{const c=obNy(k);return nyIn&&nyKey(k)?nyCap(c,3,NYR[k]):c};
const scNy=scene;scene=t=>{const s=scNy(t);if(!nyIn||t||!s.tr)return s;let q=NYS.get(s);if(!q){const f=L=>L.map(i=>nyCap(i,3,nyLf));NYS.set(s,q={...s,tr:f(s.tr),lo:f(s.lo)})}return q};
const drNy=draw;draw=function(){nyIn=nyHere();nyDr=1;try{nyUp.length=0;drNy.apply(this,arguments)}finally{nyIn=nyDr=0}};
// Сніг, феєрверк і сніжки лягають поверх темряви, але до crush: він віддає кадр відеокарті, і намальованого після нього на повній графіці не видно.
let nyDr=0,nyMn=null,nyTop_=null;const crNy=crush;crush=function(){if(nyDr&&!DEMO){for(const u of nyUp)nyBang(...u);if(nyTop_)nyTop_();nyAir()}else if(nyMn!=null&&NYO&&!calm)nySnow([260,150,80][GF.l],nyMn,[0,0]);return crNy.apply(this,arguments)};
// головне меню й вибір героя: той самий краєвид, лише зверху падає сніг
{const w=f=>function(t){nyMn=t;try{return f.apply(this,arguments)}finally{nyMn=null}};drawTitle=w(drawTitle);drawMenu=w(drawMenu)}
/* --- сніг у повітрі: густий у таборі друзів, звичайний просто неба, рідкий під дахом і під землею. Готові числа, лише прямокутники, тож видно на кожному рівні графіки --- */
const NYF=Array.from({length:320},(_,i)=>[hash(i,71),hash(i,72),hash(i,73),hash(i,74)*TAU]);
function nySnow(n,t=T,cm=cam){const W=LW+40,H=LH+40;g.fillStyle='#e4ecfa';for(let i=0;i<n;i++){const f=NYF[i],s=f[2],z=.55+s*.85,b=s>.86?3:s>.35?2:1;let x=(f[0]*W+t*-11*z-cm[0]*(.75+s*.45)+Math.sin(t*(.7+s*.6)+f[3])*11*z)%W,y=(f[1]*H+t*(24+s*30)-cm[1]*(.75+s*.45))%H;if(x<0)x+=W;if(y<0)y+=H;x=x-20|0;y=y-20|0;g.globalAlpha=.4+s*.45;if(b>2){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}else g.fillRect(x,y,b,b)}g.globalAlpha=1}
// Північ (3-5) на повній графіці вже має свій сніг, тому там додається менше. Безодня бога, фінал і сцени без снігу.
const nyK=()=>{const n=S.a.n,w=S.tw;if(vT||w==6||w>7||S.a.fin)return 0;if(w==3||w==4||M.tn!=null||w!=1&&w!=5&&w!=7&&[1,2,5,11,13].includes(n))return .2;return n>2&&n<6&&!GF.l&&!w?.3:.6},
 nyAir=()=>{if(!NYO||calm||!P||!S||!S.a||!M)return;const f=nyIn?1:nyK();if(f)nySnow(([320,170,80][GF.l]*f)|0)};
/* --- вогники на ялинках і гірлянди на будівлях --- */
const NYB=['#ff4a3a','#ffc83a','#5ad06a','#5aa8ff','#ff7ad0'],nyBulb=(x,y,i)=>{const on=calm||Math.sin(T*2.2+i*2.1)>-.45;g.fillStyle='#1a120c';g.fillRect(x-1|0,y-2|0,3,1);g.fillStyle=on?NYB[i%5]:'#5a3a34';g.fillRect(x-1|0,y-1|0,3,3);if(on){g.fillStyle='#fff6e0';g.fillRect(x|0,y-1|0,1,1)}return on};
// мотузка з лампочками через точки, зсув від підніжжя будівлі
const nyRope=(a,b,P_,lit)=>{let k=0;for(let j=1;j<P_.length;j++){const[x,y]=P_[j-1],[u,v]=P_[j],n=Math.max(3,Math.hypot(u-x,v-y)/9|0);g.fillStyle='#1a2a1c';for(let i=0;i<n*3;i++){const q=i/(n*3);g.fillRect(a+mix(x,u,q)|0,b+mix(y,v,q)+Math.sin(q*PI)*7|0,2,1)}for(let i=0;i<n;i++,k++){const q=(i+.5)/n,X=a+mix(x,u,q),Y=b+mix(y,v,q)+Math.sin(q*PI)*7+2;if(nyBulb(X,Y,k)&&k%3==1)lit(X|0,Y|0,30,NYB[k%5])}}};
const nyPt=(k,x,y,z)=>[(y-x)*.7071*k,((x+y)*.3536-z*.87)*k],NYH={gl_arc:[36,[.2,-1.9,2.42],[.2,-.7,2.5],[.2,.7,2.5],[.2,1.9,2.42]],gl_tav:[38,[-1.75,.9,2.2],[-.6,.9,2.2],[.6,.9,2.2],[1.75,.9,2.2]],gl_hut:[42,[-1.2,1.1,1.16],[0,1.1,1.16],[1.24,1.1,1.16]],gl_ban:[40,[-.94,.9,.94],[.96,.9,.94]],gl_stg:[40,[-1.36,-.66,1.9],[0,-.66,1.9],[1.36,-.66,1.9]]};
for(const k in NYH){const[q,...L]=NYH[k],R=L.map(p=>nyPt(q,...p)),f=PRL[k];PRL[k]=(a,b,lit)=>{if(f)f(a,b,lit);if(nyIn)nyRope(a,b,R,lit)}}
for(const k in NYL)PRL[k]=(a,b,lit)=>{const big=k=='ny_tree';for(const[x,y,i]of NYL[k]){if(i<0){const p=.6+.4*Math.sin(T*2);lit(a+x|0,b+y|0,96,'#ffd870');if(!calm&&GF.l<2){g.globalAlpha=.35+.4*p;g.fillStyle='#fff4c0';g.fillRect(a+x-9|0,b+y|0,19,1);g.fillRect(a+x|0,b+y-9|0,1,19);g.globalAlpha=1}}else if(nyBulb(a+x,b+y,i)&&i%(big?6:5)==2)lit(a+x|0,b+y|0,big?38:28,NYB[i%5])}if(big)lit(a,b-50,150,'#8a6a40')};
/* --- феєрверк: ракета злітає, розсипається й гасне. Екран не спалахує й не труситься --- */
const nyUp=[],nyTop=(f,b)=>Math.max(40,Math.min(f.h,b-f.r-26));// вибух не вище за край екрана
FXD.nyf=(f,a,b,lit)=>{nyUp.push([f,a,b]);const u=f.m-f.t,k=clamp((u-.7)/(f.m-.7),0,1);lit(a|0,b-nyTop(f,b)|0,u<.7?40:170*(1-k)+20|0,u<.7?'#ffc070':f.c)};
// самі іскри малюються поверх темряви, разом зі снігом
function nyBang(f,a,b){const u=f.m-f.t,h=nyTop(f,b),up=.7;if(u<up){const q=u/up,y=b-h*(1-(1-q)*(1-q)),x=a+Math.sin(q*5+f.s)*4;g.fillStyle='#ffe8b0';g.fillRect(x-1|0,y|0,2,5);g.fillStyle='#c87a30';for(let i=1;i<6;i++)g.fillRect(x+Math.sin(i*2+T*20)*2|0,y+4+i*4|0,1,2);return}
 const k=(u-up)/(f.m-up),n=GF.l>1?18:GF.l?34:58,o=1-Math.pow(1-k,3),y0=b-h;for(let i=0;i<n;i++){const w=i*2.39996+f.s,r=f.r*(.35+.65*Math.sqrt((i+.5)/n))*o,X=a+Math.cos(w)*r,Y=y0+Math.sin(w)*r*.9+k*k*34;g.globalAlpha=clamp((1-k)*2,0,1)*(k>.55&&(i+(T*14|0))%3==0?.35:1);g.fillStyle=k<.18?'#fff':i%3?f.c:f.c2;const z=k<.35?3:k<.7?2:1;g.fillRect(X|0,Y|0,z,z);if(GF.l<1&&k<.7){g.globalAlpha*=.4;g.fillRect(X-Math.cos(w)*4|0,Y-Math.sin(w)*4|0,1,1)}}g.globalAlpha=1}
const NYC=[['#ff5a4a','#ffd860'],['#5ab8ff','#e0f4ff'],['#7ae07a','#f4ffb0'],['#ffc83a','#ff7a3a'],['#e07aff','#ffd0f4']];
function nyFire(x,y,q=1){const c=pick(NYC),v=.05*q;fx.push({k:'nyf',x,y,t:2.4,m:2.4,c:c[0],c2:c[1],h:rnd(120,165),r:rnd(46,72),s:rnd(0,TAU)});kdSnd(500,2200,.55,v);later(.7,()=>{kdSnd(260,60,.5,v*3);later(.18,()=>kdSnd(3800,2400,.5,v*.7))})}
const nyShow=(x,y)=>{for(let i=0;i<6;i++)later(i*.42,()=>{if(M&&M.fr)nyFire(x+rnd(-3,3),y+rnd(-3,1))})};
/* --- подарунок: один на героя за зиму. Рідкісна річ до рівня місця, де зараз похід, і золото --- */
GYA.ny=o=>{const p=S.p,Y=nyYear();if(p.ny>=Y){note('Порожньо. Новий подарунок буде наступної зими.');return}p.ny=Y;const z=150+p.lv*15,i=mk2(lvA(Math.min(14,(S.vs?S.vs.a:S.a).n))+1,2,p.cls,0,rqSl());i.un=0;p.gold+=z;const at=!put(i);if(at)item(i,P.x,P.y);save();
 xAn('shout',.6);SN.lvl();ring(o.x,o.y,2.4,'#ffd860',.8);puff(o.x,o.y,'#ffe8a0',calm?6:22,2.4,40);nyShow(o.x,o.y);gain('#ffd060',`<i class="ry"></i><h3>З Новим роком!</h3><h2>Подарунок відкрито</h2><div class="bx"><b>${esc(tr(i.n))}</b><br>Золото: ${z}</div>`,4.4);if(at)note('Сумка повна, річ лежить біля тебе')};
GYD.ny=(e,a,b,put,lit,lb)=>{const on=!(S.p.ny>=nyYear());put(ob(on?'ny_gift':'ny_open'));if(on){lit(a,b-14,74,'#ffd070');if(!calm&&Math.random()<.06)fx.push({k:'p',x:e.x+rnd(-.5,.5),y:e.y+rnd(-.5,.5),z:8,vx:0,vy:0,vz:34,c:'#fff0b0',t:.8,b:2});lb(44+Math.sin(T*3)*2,e.s,'#ffd95e')}else lb(36,'Порожня коробка')};
const dgNy=dzGoCamp;dzGoCamp=function(){dgNy.apply(this,arguments);if(NYO)banner.b='З Новим роком!'};
/* --- Денис: до звичайної розмови додається феєрверк --- */
const dsNy=dzSay;dzSay=function(k,l,mn){return dsNy(k,l,k=='frden'&&!mn&&NYO?[['Запускай феєрверк!',()=>{dzByeF();const o=M.obj.find(o=>o.n==k);if(o){vox(k,3);nyShow(o.x-1,o.y-1)}}]]:mn)};
// кінчик бенгальського вогню в кожному з восьми кадрів (tools/art/friends.py, frden)
const NYT=[[-14,-70],[-21,-69],[-24,-68],[-21,-67],[-14,-67],[-7,-67],[-5,-68],[-7,-69]];
const qdNy=qDraw;qDraw=function(e,a,b,put,lit){const r=qdNy.apply(this,arguments);if(e.k=='frn'&&e.n=='frden'&&BS.frden){const[u,v]=NYT[(T*5+e.n.charCodeAt(3)|0)%8],x=a+u|0,y=b+v|0;g.fillStyle='#fff8dc';g.fillRect(x-1,y-1,3,3);if(!calm)for(let i=0;i<(GF.l>1?5:11);i++){const w=hash(i,T*18|0)*TAU,d=2+hash(i+9,T*18|0)*8;g.fillStyle=i&1?'#ffd870':'#fff4c8';g.fillRect(x+Math.cos(w)*d|0,y+Math.sin(w)*d|0,1,1)}lit(x,y,58,'#ffe0a0')}return r};
// у новорічну ніч над табором самі злітають поодинокі феєрверки
let nyT=4;const stNy=step;step=function(dt){stNy(dt);if(!P||DEMO||mode!='play'||calm||!nyHere()||!nyNight()||(nyT-=dt)>0)return;nyT=rnd(7,15);nyFire(P.x+rnd(-9,3),P.y+rnd(-9,3),.5)};
// малюнки готуються, поки браузер вільний
{const L=['ny_tree','ny_fir0','ny_fir1','ny_man','ny_gift','ny_gifts'];const w=()=>{const k=L.shift();if(!k)return;obNy(k);idle(w)},e=enter;enter=function(){const r=e.apply(this,arguments);if(NYO&&L.length&&!self.BOT&&!DEMO&&S&&S.a&&S.a.n<3)idle(w);return r}}
