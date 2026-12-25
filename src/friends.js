// Табір друзів на півночі першого акту, завдання про кубок і камінь шляхів: перенесення між пройденими місцями.
// Поки герой у гостях, S.a це тимчасове місце, а справжній похід чекає в S.vs. У збереження завжди йде справжній похід.
const DZN={frdan:'Данило',frdim:'Дмитро',frvov:'Вова',frsev:'Сєва'},DZC=[98,98],dzOn=()=>!!(S&&S.vs&&S.vs.fr),dzVis=()=>!!(S&&S.vs&&!S.vs.fr);
for(const k in DZN){LOOK[k]=LOOK.eld;BSC[k]=40;NPC[k]={n:DZN[k],t:''}}
Object.assign(VX,{frdan:[122,.2,.3,.085,.05],frdim:[96,.14,.36,.1,.12],frvov:[88,.1,.36,.12,.08],frsev:[134,.5,.32,.13,.3]});
(function dzGet(n){const go=()=>{const s=document.createElement('script');s.src='boss/friends.js';s.onerror=()=>n<6&&setTimeout(()=>dzGet(n+1),2500);document.head.append(s)};if(!self.BOT)setTimeout(go,n?0:1500)})(0);
const dzFr=frame;frame=function(k,an,i,dir,tint,hit){if(DZN[k]&&(!BS[k]||k!='frsev'))return BS[k]?dzFr(k,'idle',(T*5+k.charCodeAt(3)|0)%8,dir,tint,hit):dzFr(k,'idle',(i|0)%4,dir,tint,hit);return dzFr(k,an,i,dir,tint,hit)};
Object.defineProperty(WLT[0],0,{get:()=>dzOn()?'Табір друзів':'Лісова глушина'});
const dzP=()=>S.p.fr||(S.p.fr={q:0,b:[0,0,0],ch:[]}),dzQ=()=>S.p.fr?S.p.fr.q:0;
/* --- речі --- */
OBJ.frbt=()=>pr([[[-.02,0,.09],[.16,.05,.09],.085,.085,'#3f7a3a'],[[.2,.06,.09],[.33,.1,.09],.05,.032,'#5a9a50'],[[.06,.03,.1],[.1,.04,.1],.09,.09,'#d8cca0']],34,26,18,34);
OBJ.frcup=()=>pr([[[0,0,.03],[0,0,.07],.17,.15,'#6a4a2a'],[[0,0,.1],[0,0,.3],.05,.045,'#c88a2c'],[[0,0,.32],[0,0,.36],.11,.13,'#ffd25a'],[[0,0,.42],[0,0,.58],.17,.21,'#e8a83a'],...[-1,1].flatMap(s=>[[[s*.2,0,.56],[s*.32,0,.5],.032,.032,'#ffd870'],[[s*.32,0,.5],[s*.18,0,.38],.032,.032,'#ffd870']]),[[-.07,.17,.5],[-.05,.18,.54],.04,.03,'#fff4c8',0,1]],44,48,38,40,PI/2);
OBJ.frsg=()=>pr([[[0,0,0],[0,0,1.5],.085,.07,'#5a3c22'],[[-.55,.06,1.28],[.5,.06,1.28],.12,.12,'#8a6236'],[[.5,.06,1.28],[.78,.06,1.28],.12,.02,'#8a6236'],[[.45,.08,.94],[-.45,.08,.98],.1,.1,'#6e4c2a'],[[-.45,.08,.98],[-.68,.08,.99],.1,.02,'#6e4c2a'],...[-.3,-.05,.2].map(x=>[[x,.2,1.3],[x+.12,.2,1.26],.022,.022,'#e8d8a0'])],90,100,88,38,PI/2);
OBJ.frsd=()=>{const P=[[[0,0,0],[0,.02,1.25],.36,.3,'#5a5e6c'],[[0,.02,1.25],[.04,.02,2.1],.3,.13,'#6e7484'],[[-.3,.1,0],[-.3,.12,.3],.2,.14,'#484c58'],[[.34,.12,0],[.34,.12,.24],.19,.12,'#484c58']];return pr(P,70,110,98,38,PI/2)};
/* --- місцевість --- */
function genFr(){const r=rng(4242),g=new Uint8Array(N*N),wl=new Uint8Array(N*N),vf=new Uint8Array(N*N),obj=[],dec=[],mobs=[],[X0,Y0]=DZC,F=dzP(),
 dig=(X,Y,R)=>{for(let y=-R-1|0;y<=R+1;y++)for(let x=-R-1|0;x<=R+1;x++)if(Math.hypot(x,y)<=R+(r()-.5)*.7){const a=X+x|0,b=Y+y|0;if(a>3&&b>3&&a<N-4&&b<N-4)g[b*N+a]=1}},
 way=(P_,w)=>{for(let i=1;i<P_.length;i++){const[a,b]=P_[i-1],[c,d]=P_[i],n=Math.ceil(Math.hypot(c-a,d-b)/.6);for(let k=0;k<=n;k++)dig(mix(a,c,k/n)+Math.sin(k*.21+i)*1.2,mix(b,d,k/n)+Math.sin(k*.17+i*2)*.9,w+Math.sin(k*.3)*.5)}};
 // дорога з півдня, табір, лісова стежка на північний схід до галявини, два бічні закутки
 const TR=[[98,98],[112,90],[118,74],[134,68],[146,76],[160,64],[158,46]],BT=[[116,79],[141,72],[160,57]],GL=[158,41];
 way([[92,136],[96,122],[98,98]],3);dig(92,136,4.2);way(TR,2.7);dig(...GL,8.4);way([[118,74],[108,60],[110,50]],2.2);dig(110,48,5);way([[98,98],[80,92],[66,100],[58,90]],2.4);dig(57,89,5.6);for(const[x,y]of[[134,68],[146,76]])dig(x,y,5);
 for(let v=-13;v<=13;v++)for(let u=-13;u<=13;u++)if(Math.hypot(u,v)<11.4+Math.sin(Math.atan2(v,u)*5)*.6)g[(Y0+v)*N+X0+u]=1;
 const A=(k,x,y,o)=>obj.push({k,x:X0+x+.5,y:Y0+y+.5,...o}),B=(im,x,y,w=1,h=1)=>{A('prop',x,y,{im});for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=(Y0+Math.round(y)-(h>1?1:0)+j)*N+X0+Math.round(x)-(w>1?1:0)+i;g[q]=0;wl[q]=4}};
 A('cool',0,0,{i:0});A('stash',-2.6,3.4,{i:0});A('frn',-2.6,-2.8,{n:'frdan',s:DZN.frdan});A('frn',3.8,-1.8,{n:'frdim',s:DZN.frdim});A('frn',-5,1.2,{n:'frvov',s:DZN.frvov});A('frk',.8,-4.8,{});A('frw',6.4,3.2,{});
 for(const[im,x,y]of[['tent0',-7.4,-5],['tent1',7.4,-5.4],['tent2',-7.8,5.4],['tent1',5.6,8]])B(im,x,y,3,2);
 for(const[im,x,y]of[['crates',-4.4,-6.6],['hay',-9,1.4],['cart',9,-1.4],['pot',2.4,5.4],['dummy',-2.6,8.6],['rack',4.2,-7.4],['crates',-5.4,8],['well',-9.4,-2.4],['hay',8.6,5.4]])B(im,x,y);
 for(const[x,y]of[[-3.4,11],[2.4,11],[9.6,-5.4],[-10.2,-5.4],[9.8,2.4],[-6,-8.6],[2,-9.6],[-10,4]])A('torch',x,y);A('dog',2.4,2.6,{i:1});
 const st=[92.5,137.5];obj.push({k:'tp',x:st[0]-1.8,y:st[1]+.6,s:'Стежка до табору вигнанців',fb:1});
 obj.push({k:'chest',x:110.5,y:46.5,i:0},{k:'chest',x:55.5,y:87.5,i:1},{k:'shrine',x:58.5,y:91.5,i:0});
 if(F.q<3)BT.forEach(([x,y],i)=>obj.push({k:'frb',x:x+.5,y:y+.5,i,s:'Порожня пляшка'}));
 if(F.q<3)obj.push({k:'frs',x:GL[0]+.5,y:GL[1]+.5,s:'Сєва',m:'lie',t:0,fr:0,dir:1});else obj.push({k:'frs',x:X0+2.5,y:Y0+4.5,s:'Сєва',m:'idle',t:1,fr:0,dir:1});
 // звірі сидять уздовж стежки, у самому таборі й на дорозі до нього тихо
 let id=0;const lv=clamp(S.p.lv-1,lvA(0)+1,lvA(2)+3),pk=(X,Y,n,el)=>{for(let k=0;k<n;k++)for(let q=0;q<9;q++){const x=X+(r()-.5)*5,y=Y+(r()-.5)*5;if(!g[(y|0)*N+(x|0)]||!g[(y+.4|0)*N+(x+.4|0)])continue;mobs.push({id:'fr'+id++,pk:700+(X|0),k:['wolf','spid','wolf'][(id+k)%3],x,y,hx:x,hy:y,lv,el:el&&!k?1+(r()*ELITE.length|0):0});break}};
 pk(117,68,4);pk(134,68,5,1);pk(152,72,4);pk(160,60,3);pk(109,54,4);pk(68,98,4);pk(58,92,4,1);if(F.q<3)pk(GL[0]-1,GL[1]+4,6,1);
 for(let i=0;i<9;i++){const a=r()*TAU,q=1.2+r()*3;dec.push([GL[0]+.5+Math.cos(a)*q,GL[1]+.5+Math.sin(a)*q,'frbt',0])}for(let i=0;i<5;i++)dec.push([X0+3+r()*3,Y0+4+r()*4,'frbt',0]);
 for(let y=24;y<=154;y++)for(let x=40;x<=180;x++){const i=y*N+x;vf[i]=r()*6|0;if(g[i]||wl[i])continue;let nr=0;for(let b=-14;b<=14&&!nr;b+=2)for(let a=-14;a<=14&&!nr;a+=2)if(g[(y+b)*N+x+a])nr=1;if(!nr)continue;wl[i]=4;if(r()<.42)wl[i]=g[i-1]||g[i-N]||g[i-N-1]?1:2}
 for(let k=0;k<1500;k++){const y=28+r()*122,x=44+r()*132;if(g[(y|0)*N+(x|0)])dec.push([x,y,(q=>q<.5?'tuft':q<.72?'fern':q<.88?'flow':'rub')(r()),r()*3|0])}
 return{n:0,town:1,fld:1,fr:1,g,rooms:[],obj,mobs,vf,wl,lights:[],dec,start:{x:st[0],y:st[1]-1.3},ex:{x:X0,y:Y0},cx:X0,cy:Y0,car:0}}
/* --- вхід, вихід, місце для каменя --- */
const dzFree=(cx,cy,r0,d0)=>{let b=null,bd=1e9;for(let q=r0;q<=13;q+=.7)for(let i=0;i<28;i++){const x=cx+Math.cos(i*TAU/28)*q,y=cy+Math.sin(i*TAU/28)*q;if(![-1,0,1].every(v=>[-1,0,1].every(u=>!sol(x+u,y+v))))continue;let d=9;for(const o of M.obj)d=Math.min(d,Math.hypot(o.x-x,o.y-y));if(d<d0)continue;if(q<bd){bd=q;b=[x,y]}}return b},
 dzStone=()=>M.obj.find(o=>o.k=='frw'),dzUp=()=>S.p.acts>0;
const gtFr=genTown;genTown=function(){return dzOn()&&S.tw==7?genFr():gtFr.apply(this,arguments)};
// прислужники й чари переходять разом із героєм
function dzMove(f){const a=P?al.filter(z=>!z.tur&&z.id!='merc'):[],b=P?P.bf:{};panels(null,null);P.goal=null;const at=f();enter();P.bf=b;stats();const p=at&&at();if(p){P.x=p[0];P.y=p[1]}for(const z of a){z.x=P.x+rnd(-.5,.5);z.y=P.y+rnd(-.2,.5);z.st='chase';al.push(z)}for(const z of al)if(z.id=='merc'){z.x=P.x-.8;z.y=P.y+.5}P.inv=1.4;flT=0;gfk=-1;fogOpen();SN.zap();flash=.5;ring(P.x,P.y,2.4,'#6ac8ff',.7);fx.push({k:'u',x:P.x,y:P.y,c:'#6ac8ff',t:.9,m:.9,s:1.6});save()}
const dzKeep=()=>{if(!S.vs)S.vs={a:S.a,tw:S.tw,done:S.done,p:[P.x,P.y]};delete S.vs.fr;S.done=1},
 dzArea=(n,o)=>{const sd=(S.p.sd||{})[n];newArea(n);Object.assign(S.a,{seed:sd||1009+n*7919,q:3,qx:1,sqd:1,sg:1,sh:[1,1,1],bd:1,pu:2,gd:0,hi:1,tk:1,st:2,inn:1,kn:1,bn:[1,1,1],ib:[1,1,1],mr:n>2&&n<6?[...MIRS]:[1,1,1],ch3:[0,1,2],tw3:1,w3:[1,1,1],ph:1,fog:'1'.repeat(FG*FG),ch:Array.from({length:120},(_,i)=>i),wp:Array.from({length:40},(_,i)=>i)},o)},
 dzNear=o=>o?[o.x,o.y+1.7]:null;
// road: прийшов стежкою, інакше каменем
function dzGoCamp(road){dzMove(()=>{dzKeep();S.vs.fr=1;dzArea(0,{ch:dzP().ch});S.tw=7;return()=>road?[M.start.x,M.start.y]:dzNear(dzStone())});const F=dzP();banner={t:3.2,a:'Табір друзів',b:F.q?'Тут тобі раді':'Хтось палить вогонь на півночі'};F.on=1;save()}
function dzGoArea(n,tw){const go=()=>{if(!S||!P||mode!='play')return;dzMove(()=>{dzKeep();dzArea(n);S.tw=tw;if(!tw&&n>2){const m=genArea(n,S.a.seed);S.a.rs=[m.cx+.5,m.cy+2.4]}return()=>tw==2?null:dzNear(dzStone())});banner={t:3,a:tw==1?CMP[0]:tw==2?'Арена':AREA[n].n,b:tw==1?'Тут безпечно':tw==2?'Тут уже тихо':'Знайоме місце'}},
 L=n<3?null:n<6?[a2Rd,a2Load,a2Pc]:n<9?[a3Rd,a3Load,a3Pc]:[a4Rd,a4Load,a4Pc];if(!L||L[0]())return go();note('Камінь прокидається: '+L[2]()+'%','#8ad0ff');L[1](go)}
function dzBack(){if(!S.vs)return;const v=S.vs;dzMove(()=>{S.a=v.a;S.tw=v.tw;S.done=v.done;delete S.vs;if(!S.tw)S.a.rs=[...v.p];return()=>v.p});banner={t:2.6,a:placeN(),b:'Похід триває'}}
// без руху: коли гру закривають у меню просто з гостей
const dzDrop=()=>{if(S&&S.vs){const v=S.vs;S.a=v.a;S.tw=v.tw;S.done=v.done;if(!S.tw)S.a.rs=[...v.p];delete S.vs}};
const svFr=save;save=function(){const v=S&&S.vs;if(!v)return svFr.apply(this,arguments);const a=S.a,t=S.tw,d=S.done;S.a=v.a;S.tw=v.tw;S.done=v.done;delete S.vs;try{return svFr.apply(this,arguments)}finally{S.a=a;S.tw=t;S.done=d;S.vs=v}};
const mnFr=menu;menu=function(){dzDrop();return mnFr.apply(this,arguments)};const cmFr=camp;camp=function(){dzDrop();return cmFr.apply(this,arguments)};const akFr=akSet;akSet=function(){dzDrop();return akFr.apply(this,arguments)};
const enFr=enter;enter=function(){const x=enFr.apply(this,arguments);if(self.BOT||DEMO||!S||!P||!M)return x;const n=S.a.n;
 if(!S.vs){(S.p.sd=S.p.sd||{})[n]=S.a.seed}
 else{M.obj=M.obj.filter(o=>!(o.k=='npc'&&o.n=='tin')&&!(o.k=='tp'&&o.sp)&&o.k!='abp'&&o.k!='x_');if(S.tw==2){M.obj=M.obj.filter(o=>o.k!='portal');es=es.filter(e=>!e.d.boss);const C=M.ar||{x:P.x,y:P.y};M.obj.push({k:'tp',x:C.x,y:C.y-3,s:'Назад',fa:1})}}
 // камінь шляхів стоїть біля вогню кожного табору
 const f=M.obj.find(o=>o.k=='cool'&&!o.i);if(dzUp()&&f&&!dzStone()&&!S.a.esc&&n<14&&(S.vs?S.tw<2:S.tw==1||!S.tw&&n>2)){const b=dzFree(f.x,f.y,5.2,2.8)||dzFree(f.x,f.y,3.6,2.1);if(b)M.obj.push({k:'frw',x:b[0],y:b[1],s:'Камінь шляхів'})}
 // стежка до друзів починається в таборах першого акту
 if(S.tw==1&&n<3&&S.p.rg&&f){const b=dzFree(f.x,f.y,5.4,2.3);if(b)M.obj.push({k:'frg',x:b[0],y:b[1],s:'Стежка до друзів'});if(!S.p.frn&&!dzP().on){S.p.frn=1;later(7,()=>S.tw==1&&!S.vs&&note('З табору на північ веде стежка. Там теж горить вогонь.','#ffd95e'))}}
 return x};
/* --- камінь шляхів: вибір на карті світу --- */
const DZW=[74,78];let DZT=0;
const dzStory=f=>{const v=S.vs;if(!v)return f();const a=S.a,t=S.tw,d=S.done;S.a=v.a;S.tw=v.tw;S.done=v.done;try{return f()}finally{S.a=a;S.tw=t;S.done=d}};
let dzIdx=null;const wcFr=wCur;wCur=function(){return dzIdx!=null?dzIdx:wcFr()};
function dzNodes(){const sa=S.vs?S.vs.a:S.a,L=[],top=Math.min(12,Math.max(sa.n,S.p.acts*3)),cur=dzStory(wcFr);
 for(let i=0;i<=top;i++){const n=i-1;if(i==cur||n==sa.n)continue;L.push({i,x:WN[i][0],y:WN[i][1],s:WN[i][2],n:Math.max(0,n),tw:i?0:1})}
 L.push({i:-1,x:DZW[0],y:DZW[1],s:'Табір друзів',fr:1});if(S.vs)L.push({i:cur,x:WN[cur][0],y:WN[cur][1],s:WN[cur][2],back:1});const me=dzMe();return L.filter(o=>o.i!=me)}
const dzMe=()=>!S.vs?wcFr():S.vs.fr?-1:S.tw==1&&!S.a.n?0:S.a.n+1;
function dzOpen(){if(!dzUp()){note('Камінь холодний. Він прокинеться, коли перший акт буде позаду.','#a8c8e8');return}if(!calmNear()){need1('Поруч вороги. Спершу відбийся.');return}DZT=1;wOpen(()=>{DZT=0})}
function dzPick(o){DZT=0;wCb=null;show('play');if(o.back)return dzBack();if(o.fr)return dzGoCamp(0);if(o.tw)return dzGoArea(0,1);
 msg(WN[o.i][2],'',[['До табору й багаття',()=>{show('play');dzGoArea(o.n,0)}],['На арену боса',()=>{show('play');dzGoArea(o.n,2)}],['Лишитися тут',()=>show('play')]])}
const wdFr=wDraw;wDraw=function(){dzIdx=S.vs?dzMe():null;try{dzStory(wdFr)}finally{dzIdx=null}
 const c=$('wcv'),x=c.getContext('2d'),W=c.width,H=c.height,k=Math.max(W/WW,H/WH),ox=(W-WW*k)/2,oy=(H-WH*k)/2,at=(a,b)=>[ox+a*k,oy+b*k],t=(performance.now()-wT0)/1000,F=Math.max(17,k*7.2);if(!S.p.rg&&!DZT)return;
 const A=WN[1],[p,q]=at(...DZW);for(let z=2;z<14;z++){const u=z/15,v=1-u,[a,b]=at(v*v*A[0]+2*v*u*(A[0]+4)+u*u*DZW[0],v*v*A[1]+2*v*u*130+u*u*DZW[1]);x.fillStyle='#000a';x.fillRect(a-k*.8,b-k*.8,k*1.6,k*1.6);x.fillStyle='#e8c890';x.fillRect(a-k*.5,b-k*.5,k,k)}
 x.fillStyle='#120c08';x.beginPath();x.arc(p,q,k*6.6,0,TAU);x.fill();x.strokeStyle='#ffb050';x.lineWidth=k*.8;x.stroke();for(const[cc,w]of[['#ff8a2a',3],['#ffd860',1.6]]){x.fillStyle=cc;x.beginPath();x.moveTo(p,q-k*(w*1.6+Math.sin(t*9)*.5));x.quadraticCurveTo(p+k*w*1.2,q+k,p,q+k*3);x.quadraticCurveTo(p-k*w*1.2,q+k,p,q-k*w*1.6);x.fill()}
 x.textAlign='center';x.font=`${F}px ${FNT}`;x.lineWidth=F*.24;x.strokeStyle='#000';const lb=(s,a,b,cc)=>{x.strokeText(tr(s),a,b);x.fillStyle=cc;x.fillText(tr(s),a,b)};lb('Табір друзів',p,q+k*14.5,'#ffe0b0');
 if(S.vs&&S.vs.fr){const v=(t*1.1)%1;x.strokeStyle=`rgba(255,255,255,${1-v})`;x.lineWidth=k*.9;x.beginPath();x.arc(p,q,k*(8+v*9),0,TAU);x.stroke();x.lineWidth=F*.24;x.strokeStyle='#000';lb('Ти тут',p,q-k*12+Math.sin(t*4)*k,'#fff')}
 if(!DZT){c.style.cursor='';return}
 const L=dzNodes();let h=null,bd=k*13;for(const o of L){const[a,b]=at(o.x,o.y),d=Math.hypot(a-In.mx*W/innerWidth,b-In.my*H/innerHeight);if(d<bd){bd=d;h=o}}
 for(const o of L){const[a,b]=at(o.x,o.y),v=.5+.5*Math.sin(t*3+o.i);x.strokeStyle=o==h?'#fff':`rgba(110,200,255,${.55+.45*v})`;x.lineWidth=k*(o==h?1.8:1.2);x.beginPath();x.ellipse(a,b,k*(9.4+v),k*(10.4+v),0,0,TAU);x.stroke()}
 const s=tr(h?(h.back?'Повернутися: ':'Перенестись: ')+tr(h.s):'Обери місце на карті'),w=x.measureText(s).width;x.fillStyle='#000c';x.fillRect(W/2-w/2-k*5,H-k*15,w+k*10,k*11);x.fillStyle=h?'#fff':'#a8dcff';x.fillText(s,W/2,H-k*7.2);c.style.cursor=h?'pointer':'';DZT=h||1};
$('wcv').addEventListener('pointermove',e=>{In.mx=e.clientX;In.my=e.clientY});$('wcv').addEventListener('click',e=>{if(mode!='wmap'||!DZT)return;In.mx=e.clientX;In.my=e.clientY;wDraw();if(DZT&&DZT.s){SN.ui();dzPick(DZT)}});
/* --- поки герой у гостях, похід не рухається --- */
{const W=f=>function(){if(S&&S.vs)return;return f.apply(this,arguments)};a2Go=W(a2Go);pkGo=W(pkGo);pkFwd=W(pkFwd);jgOpen=W(jgOpen);a2Spir=W(a2Spir);nxPort=W(nxPort);a3Fwd=W(a3Fwd);victory=W(victory);shadeGive=W(shadeGive);nextArea=W(nextArea)}
const ptFr=portal;portal=function(){if(!S||!S.vs)return ptFr();if(mode!='play'||P.hp<=0||P.leap||P.chg)return;if(dzOn()){const d=Math.hypot(P.x-DZC[0],P.y-DZC[1]),v=S.vs;if(d<11){if(v.r){const[x,y]=v.r;v.r=null;wpGo(x,y)}else need1('Ти вже в таборі');return}v.r=[P.x,P.y];wpGo(DZC[0]+.5,DZC[1]+2);dzPull();return}if(S.tw==2){dzLeaveA();return}return ptFr()};
const dzLeaveA=()=>dzMove(()=>{const n=S.a.n;S.tw=0;if(n<3){const o=genArea(n,S.a.seed).obj.find(o=>o.k=='portal');S.a.rs=[o.x,o.y+2.4]}else{const o=genArea(n,S.a.seed).obj.find(o=>o.k=='a2g');S.a.rs=o?[o.x,o.y+4]:null}});
/* --- розмови --- */
const dzT=(u,e)=>u?LANG=='en'&&e?e:u:'…',dzByeF=()=>{TK=null;show('play')};
// у Сєви третє слово рядка це не переклад, а те, що він робить під час фрази
const dzL=(k,l)=>(l&&l.length?l:[['b','']]).map(([w,u,e])=>k=='frsev'&&w=='b'?[w,u||'…',e]:[w,dzT(u,e)]);
// час розмови: у Сєви 1 ліс, 2 вдома з кубком, 3 кубок повернуто; у решти 1 до повернення кубка, 2 потім
const dzTm=k=>k!='frsev'?dzQ()>3?2:1:dzQ()>3?3:dzHome()?2:1,dzVar=(q,t)=>Array.isArray(q[2])?q[2]:q[2][t]||q[2][0];
// Сєва завжди говорить російською: словник не чіпає ні його рядків, ні їхніх початків, поки текст друкується
const DZR=new Set();{const D=DZL.frsev,t=l=>l.forEach(q=>q[0]=='b'&&DZR.add(q[1]));[D.found,D.more,...D.camp].forEach(t);for(const q of D.ask)for(const v of Array.isArray(q[2])?[q[2]]:Object.values(q[2]))v.forEach(t);[...D.follow,...D.shout].forEach(q=>DZR.add(q[0]))}
const trFr=tr;tr=function(s){if(LANG!='uk'&&s&&typeof s=='string'){if(DZR.has(s))return s;const k=TK;if(k&&k.sp=='frsev'){const l=k.l[k.i];if(l&&l[0]=='b'&&l[1].startsWith(s))return s}}return trFr(s)};
// мішечок: набір вичерпується повністю, перш ніж щось повториться, і ніколи не дає те саме двічі поспіль
const DZB={},dzBag=(k,L)=>{if(!L.length)return null;const B=DZB[k]||(DZB[k]={u:[],z:null});let f=L.filter(x=>!B.u.includes(x));if(!f.length){B.u=[];f=L.filter(x=>x!=B.z);if(!f.length)f=L}const x=pick(f);B.u.push(x);return B.z=x},
 dzNow=n=>!n||n==(dzQ()>3?2:1);
// запитання, які вже ставили: S.p.fr.ak, ключ від тексту запитання й часу, значення скільки разів
const dzKey=(k,q)=>{let h=7;for(const c of k+q[0])h=h*31+c.charCodeAt(0)|0;return(h>>>0).toString(36)+(Array.isArray(q[2])?'':dzTm(k))},dzAk=()=>{const F=dzP();return F.ak||(F.ak={})};
let dzLt={};
// список тем: спершу головна дія (mn), далі запитання, наприкінці «Бувай»
function dzSay(k,l,mn){const t=dzTm(k),L=DZL[k].ask.filter(q=>!q[3]||q[3].includes(t)),A=dzAk(),n=q=>A[dzKey(k,q)]||0,
  bt=[...(mn||[]).map(b=>[b[0],b[1],'mn']),...L.map(q=>[dzT(q[0],q[1]),()=>{const c=n(q),V=dzVar(q,t);A[dzKey(k,q)]=c+1;save();dzLt.q=q;dzSay(k,V[c%V.length],mn)},n(q)?n(q)<dzVar(q,t).length?'hf':'dn':'nw']),...(mn&&mn[0][2]?[]:[['Бувай',dzByeF,'by']])];
 // рамка стає на головну дію, а без неї на перше ще не поставлене запитання після щойно поставленого
 const at=L.indexOf(dzLt.q),o=L.map((q,i)=>i).sort((a,b)=>(a<=at)-(b<=at)||a-b).find(i=>!n(L[i])),m=(mn||[]).length;
 dzLt={k,q:dzLt.q,t:performance.now()};tkOpen({sp:k,nm:DZN[k],vx:k,l:dzL(k,l),bt,dz:m?0:m+(o==null?0:o)})}
const dzTalk=k=>{const D=DZL[k],r=dzLt.k==k&&performance.now()-dzLt.t<4e4;dzLt.q=null;dzSay(k,r?D.more:dzBag(k,D.camp||[...(dzQ()>3?D.after:D.before),...D.any]))};
const btFr=talkBt;talkBt=function(){btFr();const k=TK,b=$('tkb'),on=!!k&&k.dz!=null;b.classList.toggle('dzl',on);$('tkx').classList.toggle('dzx',on);if(!on)return;const C=[...b.children];C.forEach((e,i)=>{e.className=k.bt[i][2]||'';e.id=i==k.dz?'tkg':''});b.scrollTop=0;C[k.dz].focus({preventScroll:true});C[k.dz].scrollIntoView({block:'nearest'})};
const tlFr=talkL;talkL=function(){tlFr();$('tkx').classList.remove('dzx');$('talk').classList.toggle('dzt',!!TK&&TK.dz!=null);const l=TK&&TK.l[TK.i];if(l&&TK.sp=='frsev'&&l[0]=='b'&&l[2])dzDo(l[2])};
const ttFr=talkTick;talkTick=function(dt){ttFr(dt);if(TK&&TK.sp=='frsev'){const o=dzSv()||svC;if(o)o.a=(o.a||0)+dt}};
// стрілками по списку тем
addEventListener('keydown',e=>{if(mode!='talk'||!TK||TK.dz==null||$('tkb').hidden)return;const d={ArrowDown:[0,1],KeyS:[0,1],ArrowUp:[0,-1],KeyW:[0,-1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[e.code];if(!d)return;e.preventDefault();
 const C=[...$('tkb').children],f=C.includes(document.activeElement)?document.activeElement:C[0],r=f.getBoundingClientRect();let b=null,bd=1e9;for(const c of C){if(c==f)continue;const q=c.getBoundingClientRect(),x=(q.left+q.right-r.left-r.right)/2,y=(q.top+q.bottom-r.top-r.bottom)/2,m=x*d[0]+y*d[1];if(d[0]?m<8||Math.abs(y)>4:m<8)continue;const v=d[0]?m:m*4+Math.max(0,Math.max(q.left-r.right,r.left-q.right))+Math.abs(x)*.2;if(v<bd){bd=v;b=c}}if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'});SN.tick()}});
// що робить Сєва посеред фрази
function dzDo(a){const o=dzSv()||svC;if(!o)return;const m={sway:'sway',hic:'sway',drink:'drink',fall:'fall',sleep:'fall',up:'up',stand:'idle'}[a];if(!m)return;if(m=='sway'&&o.m=='sway');else{o.m=m;o.a=0}o.t=1;if(a=='hic')dzHic();if(m=='fall'){puff(o.x,o.y,'#6a6048',8,2,8);SN.hit()}if(a=='sleep')say(o,'Хр-р...','#c8d8f0',2)}
const tkFr=talk;talk=function(k){if(!DZN[k])return tkFr(k);SN.ui();const F=dzP(),D=DZL[k];if(k!='frdan')return dzTalk(k);dzLt.q=null;
 if(F.q==0)return dzSay(k,D.start,[['Я знайду Сєву',()=>{dzByeF();F.q=1;save();qNote('Нове завдання',['Сєва поцупив кубок і зник у лісі','Іди за порожніми пляшками'])}]]);
 if(F.q==3)return dzHome()?dzSay(k,D.done,[['Тримай кубок',dzWin]]):dzSay(k,D.lead);
 return dzTalk(k)};
const dzSv=()=>M&&M.obj.find(o=>o.k=='frs'),dzHome=()=>{const o=dzSv();return!!o&&Math.hypot(o.x-DZC[0],o.y-DZC[1])<12};
function dzWin(){TK=null;show('play');const F=dzP(),p=S.p,g_=250+p.lv*20;F.q=4;p.gold+=g_;let t='Золото: '+g_;if(p.flm+p.mlm<12){p.flm++;p.fl=p.flm;t='Фляг здоров’я тепер на одну більше. '+t}save();const o=M.obj.find(o=>o.k=='frk');if(o){ring(o.x,o.y,2.6,'#ffd860',.8);puff(o.x,o.y,'#ffe8a0',20,2.4,40)}xAn('shout',.6);flash=.3;SN.lvl();gain('#ffd060',`<i class="ry"></i><h3>Завдання виконано</h3><h2>Кубок повернуто</h2><div class="bx">${t}</div>`,4.4)}
/* --- Сєва: хитається, п'є, падає, встає --- */
const dzHic=()=>{kdSnd(520,1100,.09,.1);vox('frsev',1)},dzCut=(o,q)=>{const s=dzT(q[0],q[1]);say(o,s,'#ffe9b0',1.8+s.length*.05)},dzCry=(o,l)=>{const q=Math.random()<.72&&dzBag(l==DZL.frsev.follow?'follow':'shout',l);if(q){dzCut(o,q);vox('frsev',4)}else{say(o,'Гик!','#d8f0a8',1.2);dzHic()}};
// Данило, Дмитро й Вова теж перемовляються біля вогню, по одному й не навперебій
let dzCt=5,dzCw=null;const dzChat=dt=>{if((dzCt-=dt)>0)return;dzCt=1.2;if(fx.some(f=>f.k=='t'&&f.o&&f.o.k&&/^fr[ns]$/.test(f.o.k)))return;const L=M.obj.filter(o=>o.k=='frn'&&Math.hypot(o.x-P.x,o.y-P.y)<9),o=pick(L.length>1?L.filter(o=>o!=dzCw):L);if(!o)return;const q=dzBag('c'+o.n,DZL[o.n].chat.filter(q=>dzNow(q[2])));if(!q)return;dzCw=o;dzCut(o,q);vox(o.n,3);dzCt=rnd(8,14)};
const dzPull=()=>{const o=dzSv();if(o&&o.fl){o.x=P.x-.9;o.y=P.y+.6}};
function dzSev(o,dt){o.t-=dt;o.a=(o.a||0)+dt;const d=Math.hypot(P.x-o.x,P.y-o.y),near_=d<11,set=(m,t)=>{o.m=m;o.t=t;o.a=0};
 if(o.sl!==0&&dzQ()<3){o.m='lie';if(!calm&&near_&&(o.z=(o.z||0)-dt)<=0){o.z=1.5;say(o,'Хр-р...','#c8d8f0',1.2)}return}
 if(!calm&&near_&&Math.random()<dt*2.2)fx.push({k:'p',x:o.x,y:o.y,z:o.m=='lie'?12:56,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:70,c:pick(['#e8f8c0','#fff','#c8e890']),t:rnd(.4,.8),b:2});
 if(near_&&(o.c=(o.c==null?3:o.c)-dt)<=0){o.c=rnd(5.5,10);dzCry(o,o.fl?DZL.frsev.follow:DZL.frsev.shout)}
 if(o.fl){// плентається за героєм, а в таборі відстає
  if(dzQ()==3&&Math.hypot(o.x-DZC[0],o.y-DZC[1])<8){o.fl=0;set('drink',1.8);note('Сєва вдома. Віднеси кубок Данилові.','#ffd95e');return}
  if(d>13||sol(o.x,o.y)){o.x=P.x;o.y=P.y;set('idle',.4)}
  if(d<1.9){if(o.m!='idle')set('idle',9);return}const s=los(o.x,o.y,P.x,P.y)?[P.x-o.x,P.y-o.y]:down(flow,o)||[P.x-o.x,P.y-o.y];o.m='walk';dzStep(o,Math.atan2(s[1],s[0]),d>5?5.4:3.4,dt);return}
 if(o.m=='walk'){const X=o.gx-o.x,Y=o.gy-o.y,l=Math.hypot(X,Y),a=o.x,b=o.y;dzStep(o,Math.atan2(Y,X),o.v,dt);if(l<.8||o.t<=0||Math.hypot(o.x-a,o.y-b)<o.v*dt*.2)set('idle',rnd(.6,1.8));return}
 if(o.t>0)return;
 if(o.m=='fall'){set('lie',rnd(2,4));return}if(o.m=='lie'){set('up',.8);return}
 const q=Math.random();if(q<.2&&o.m!='drink')set('drink',1.9);else if(q<.3&&o.m!='up'){set('fall',.6);puff(o.x,o.y,'#6a6048',8,2,8);if(near_)SN.hit()}
 else{for(let i=0;i<20;i++){const w=rnd(0,TAU),l=rnd(2.6,8),x=DZC[0]+.5+Math.cos(w)*l,y=DZC[1]+.5+Math.sin(w)*l;if(sol(x,y)||!los(o.x,o.y,x,y)||M.obj.some(z=>z!=o&&z.k!='torch'&&Math.hypot(z.x-x,z.y-y)<1.3))continue;o.gx=x;o.gy=y;o.v=Math.random()<.35?4:1.9;set('walk',6);return}set('idle',1)}}
function dzStep(o,a,v,dt){a+=Math.sin(T*2.6)*.62+Math.sin(T*1.1)*.3;const x=Math.cos(a)*v*dt,y=Math.sin(a)*v*dt;move(o,x,y,.25);o.dir=dirOf(x,y);o.fr=(o.fr||0)+dt*v*2.4}
const dzPose=o=>{const u=o.a||0;return o.m=='walk'?['walk',(o.fr|0)%8]:o.m=='sway'?['die',[0,1,2,1,0,0][(u*3.4|0)%6]]:o.m=='drink'?['cast',clamp(u/1.9*8|0,0,7)]:o.m=='fall'?['die',clamp(u/.6*7|0,0,6)]:o.m=='lie'?['die',6]:o.m=='up'?['die',clamp(6-u/.8*7|0,0,6)]:['idle',(T*6|0)%8]};
Object.assign(QNR,{frn:1.8,frs:1.9,frb:1.8,frw:2.1,frg:2,frk:.01});
const nrFr=qNear;qNear=function(o){return o.k=='frs'?!o.fl&&(dzQ()!=3||!M.obj.some(z=>z.n=='frdan'&&Math.hypot(z.x-P.x,z.y-P.y)<2.8)):o.k=='frb'?dzQ()==1&&!dzP().b[o.i]:o.k=='frw'||o.k=='frg'||o.k=='frn'?1:o.k=='frk'?0:nrFr(o)};
const acFr=act;act=function(){const o=near;if(!o)return acFr();
 if(o.k=='tp'&&o.fb){const v=S.vs;if(v.tw==1)dzBack();else dzGoArea(0,1);return}if(o.k=='tp'&&o.fa){dzLeaveA();return}
 if(S.vs&&o.k=='portal'){if(!S.tw)dzMove(()=>{S.tw=2;return null});return}
 if(o.k=='frn')return talk(o.n);if(o.k=='frg')return dzGoCamp(1);if(o.k=='frw')return dzOpen();
 if(o.k=='frb'){const F=dzP();F.b[o.i]=1;save();SN.know();puff(o.x,o.y,'#a8e080',10,2,14);const n=F.b.filter(Boolean).length;note(n>2?'Остання пляшка ще холодна. Він десь поруч.':'Порожня пляшка: '+n+' / 3. Слід веде далі.','#ffd95e');if(n>2){F.q=2;save()}return}
 if(o.k=='frs'){const F=dzP();if(F.q>2){if(!['lie','fall'].includes(o.m)){o.m='idle';o.t=1;o.dir=dirOf(P.x-o.x,P.y-o.y)}dzTalk('frsev');return}
  if(!F.q){note('Він міцно спить. Спитай про нього в таборі.','#ffd95e');return}if(!calmNear()||es.some(e=>e.hp>0&&Math.hypot(e.x-o.x,e.y-o.y)<8)){note('Спершу віджени від нього звірів.','#ff8a7a');return}
  o.sl=0;o.m='up';o.t=.8;o.a=0;P.goal=null;F.q=3;F.b=[1,1,1];save();o.fl=1;o.c=99;later(.9,()=>{if(!dzOn())return;o.m='idle';o.t=9;dzSay('frsev',DZL.frsev.found,[['Ходімо в табір',()=>{TK=null;show('play');o.c=2;SN.lvl();qNote('Кубок знайдено',['Сєва йде за тобою','Повернися до Данила (T)'])},1]])});return}
 return acFr()};
/* --- крок, мета, список завдань, музика --- */
const stFr=step;step=function(dt){stFr(dt);if(!P||DEMO||mode!='play'||P.hp<=0||!dzOn())return;const o=dzSv();if(o)dzSev(o,dt);dzChat(dt);
 // до вогню звірі не підходять: повертаються у свій ліс
 for(const e of es)if(e.hx!=null&&e.hp>0&&e.st!='idle'&&Math.hypot(e.x-DZC[0],e.y-DZC[1])<13.5){puff(e.x,e.y,'#4a4a3a',8,2.4,20);e.x=e.hx;e.y=e.hy;e.st='idle';e.mv=0;e.hp=e.mx}};
const dzGoal=()=>{const F=dzP(),n=k=>M.obj.find(o=>o.k=='frn'&&o.n==k);return F.q==0?n('frdan'):F.q==1?M.obj.find(o=>o.k=='frb'&&!F.b[o.i]):F.q==2?dzSv():F.q==3?n('frdan'):S.vs.tw==1?M.obj.find(o=>o.fb):dzStone()};
const glFr=goal_;goal_=function(){return S&&P&&M&&S.vs?dzOn()?dzGoal():S.tw==2?M.obj.find(o=>o.fa):dzStone()||null:glFr()};
const dzTx=()=>{const F=dzP(),n=F.b.filter(Boolean).length;return['Поговори з Данилом','Іди за пляшками: '+n+' / 3','Знайди Сєву',dzHome()?'Віднеси кубок Данилові':'Відведи Сєву в табір','Кубок на місці'][F.q]};
const qtFr=qText;qText=function(){return S&&S.vs?dzOn()?dzTx():'Камінь шляхів поверне назад':qtFr()};
const qkFr=qTrack;qTrack=function(){if(!S||!P||!S.vs)return qkFr();return dzOn()?[{m:1,t:dzQ()?'Кубок і Сєва':'Табір друзів',l:[{x:dzTx(),d:dzQ()>3}]}]:[{m:1,t:'У гостях',l:[{x:qText()}]}]};
const jrFr=journal;journal=function(){dzStory(jrFr);if(!dzQ())return;const e=$('mp').querySelector('.jl');if(e)e.insertAdjacentHTML('beforeend',`<div class="jq${dzQ()>3?' dn':' cu'}"><b>Кубок і Сєва</b><span>Сєва поцупив кубок і зник у лісі на півночі.</span><small>${dzQ()>3?'Виконано':''}</small></div>`)};
const mwFr=mWant;mWant=function(){return dzOn()&&P&&!['menu','sel','cine','pc'].includes(mode)?Math.hypot(P.x-DZC[0],P.y-DZC[1])<15?'camp':'a0':mwFr()};
const mpFr=mapDraw;mapDraw=function(x,W,H,z,cx,cy,o){const r=mpFr.apply(this,arguments);if(S&&S.vs||M&&dzStone())for(const w of M.obj){if(!(dzOn()&&(w.k=='frn'||w.k=='frs'&&dzQ()>1||w.k=='tp')||w.k=='frw'||w.k=='frg'))continue;const[p,q]=r.at(w.x,w.y);if(p<-20||q<-20||p>W+20||q>H+20)continue;mGem(x,p,q,o.r,w.k=='frw'?'#6ac8ff':w.k=='tp'||w.k=='frg'?'#c65cff':'#ffd27a',1);r.pts.push([p,q,w.s||'Камінь шляхів',null,null,0])}return r};
/* --- малюнок --- */
const qdFr=qDraw;qDraw=function(e,a,b,put,lit){const lb=(y,s,c)=>labels.push({x:a,y:b-y,s,c,o:e}),d=Math.hypot(e.x-P.x,e.y-P.y);
 if(e.k=='frs'){const[an,i]=dzPose(e);shd(e.x,e.y,e.m=='lie'?.7:.45);sprite('frsev',BS.frsev?an:'idle',BS.frsev?i:0,e.dir||1,e.x,e.y,{h:hov&&hov.o==e});lit(a,b-20,56,'#ffd27a');lb(e.m=='lie'?34:68,'Сєва','#d8cfb4');return 1}
 if(e.k=='frn'){shd(e.x,e.y,.5);sprite(e.n,'idle',0,2,e.x,e.y,{h:hov&&hov.o==e});lit(a,b-20,56,'#ffd27a');lb(e.n=='frvov'?72:66,e.s,'#d8cfb4');return 1}
 if(e.k=='frb'){const on=dzQ()==1&&!dzP().b[e.i];put(ob('frbt'));if(on){ell(e.x,e.y,.8+.08*Math.sin(T*4),'#a8e080',1.5);lit(a,b-8,70,'#a8e080');lb(26,'Порожня пляшка','#c8f0a0')}return 1}
 if(e.k=='frk'){const o=ob('crates');put(o);if(dzQ()>3){const c=ob('frcup');g.drawImage(c,a-c.width/2|0,b-c.oy-22|0);lit(a,b-34,80,'#ffd060');if(!calm&&Math.random()<.05)fx.push({k:'p',x:e.x,y:e.y,z:44,vx:0,vy:0,vz:30,c:'#fff0b0',t:.6,b:2})}return 1}
 if(e.k=='frg'){put(ob('frsg'));lit(a,b-40,80,'#ffc070');lb(72,'Стежка до друзів','#ffe0a8');return 1}
 if(e.k=='frw'){const on=dzUp(),v=.6+.4*Math.sin(T*2.2);if(on){for(const[r,w]of[[1.5,1.5],[1.2,1]])ell(e.x,e.y,r,`rgba(106,200,255,${.35+.3*v})`,w);for(let i=0;i<10;i++){const w=T*.5+i*TAU/10,[x,y]=iso(e.x+Math.cos(w)*1.35,e.y+Math.sin(w)*1.35);g.fillStyle=i&1?'#d8f4ff':'#6ac8ff';g.fillRect(x-1|0,y-2|0,2,4)}}put(ob('frsd'));
  g.save();g.globalAlpha=on?.55+.45*v:.35;g.fillStyle=on?'#a8e8ff':'#3a4454';for(const[x,y,w,h]of[[-1,-66,2,10],[-5,-62,10,2],[-1,-50,2,12],[-5,-47,4,2],[1,-42,5,2],[-4,-32,2,8],[2,-32,2,8],[-4,-30,8,2]])g.fillRect(a+x|0,b+y|0,w,h);g.restore();
  if(on){lit(a,b-44,140+20*v,'#6ac8ff');if(!calm&&Math.random()<.12)fx.push({k:'p',x:e.x+rnd(-1,1),y:e.y+rnd(-1,1),z:2,vx:0,vy:0,vz:60,c:'#8ad8ff',t:1,b:2})}else lit(a,b-30,40,'#5a6a80');if(d<8)lb(92,on?'Камінь шляхів':'Камінь шляхів спить',on?'#a8dcff':'#8a8a90');return 1}
 return qdFr(e,a,b,put,lit)};
