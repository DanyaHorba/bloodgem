// Підсумки проходження: зала з кам'яною плитою, лічильники й печать, на якій випалюється оцінка (малюнок boss/res.js). Стоїть у кінцівці після напису, а за нею лише Сєва (`k0` в after.js).
/* --- лічильники: S.p.tl; f:1 рахує від початку дороги, 0 відколи з'явився лічильник (герой старший за нього) --- */
const rsNew=(f,p,b)=>p.tl={f,tb:b?p.time|0:0,kb:b?p.kills|0:0,df:S.df||0,d:0,bo:0,el:0,ev:0,mx:0,dg:0};
const rsT=()=>{if(!S||!S.p||DEMO)return null;return S.p.tl||rsNew(S.p.time<60&&S.p.kills<5?1:0,S.p)};
{ const diRs=died;died=function(){const t=rsT();if(t)t.d++;return diRs.apply(this,arguments)};
 const kiRs=die;die=function(e){const n=e.dead,r=kiRs.apply(this,arguments),t=!n&&e.dead&&!e.sum&&rsT();if(t){if(e.d&&e.d.boss)t.bo++;else if(e.el)t.el++}return r};
 const huRs=hurt;hurt=function(){const a=P&&P.pd,r=huRs.apply(this,arguments);if(P&&P.pd!==a&&P.pd>T){const t=rsT();if(t)t.ev++}return r};
 let dep=0;const hiRs=hit;hit=function(e){const h=e.hp;dep++;let r;try{r=hiRs.apply(this,arguments)}finally{dep--}if(!dep&&h>0){const d=h-Math.max(0,e.hp),t=d>0&&rsT();if(t){t.dg+=d;if(d>t.mx)t.mx=Math.round(d)}}return r};
 const naRs=newArea;newArea=function(n){const r=naRs.apply(this,arguments);if(!n&&S&&S.p&&S.p.tl&&(S.p.tl.df||0)!=(S.df||0)){rsNew(1,S.p,1);delete S.p.rs}return r}}
/* --- оцінка: смерті важать найбільше, далі час і вороги; складність додає --- */
const RSR=[['S',90],['A+',82],['A',72],['B',56],['C',36],['D',0]],
 RSN={S:['Легенда','Красиво. Повтори, я не смотрел.'],'A+':['Гроза богів','Чуть-чуть не хватило. Как мне до зарплаты.'],A:['Гордість табору','Нормально. Я бы даже трезвый так не смог.'],B:['Міцна рука','Жить будете. Ну, почти.'],C:['Упертість','Дошли же. А могли и не идти.'],D:['Дорога скінчилась','Главное, что весело было.']};
function rsCalc(p,df){const t=p.tl||{f:0,tb:0,kb:0,d:0},h=(p.time-t.tb)/3600,k=p.kills-t.kb,full=!!t.f,a=clamp((12-h)/7.5,0,1),b=clamp(k/2200,0,1),c=1/(1+t.d/9);
 let q=100*(full?a*.30+b*.25+c*.45:(a*.55+b*.45)*(t.d?mix(.75,1,c):1))+(df||0)*4;q=Math.min(q,full?100:89);
 return{v:1,df:df||0,s:Math.round(q),g:RSR.find(r=>q>=r[1])[0],full,t:Math.round(p.time-t.tb),k,lv:p.lv,d:t.d,bo:t.bo|0,ev:t.ev|0,mx:t.mx|0}}
function rsGet(){const p=S.p;if(p.rs&&p.rs.df==(S.df||0))return p.rs;if(p.kills<50)return{ex:1,df:0,s:93,g:'S',full:true,t:14280,k:2914,lv:48,d:2,bo:17,ev:143,mx:18640};const r=rsCalc(p,S.df);if(S.a&&S.a.ft)p.rs=r;return r}
const feRs=fzEnd;fzEnd=function(){const r=feRs.apply(this,arguments);if(S&&S.a&&S.a.ft&&!S.p.rs&&S.p.kills>=50){rsGet();save()}return r};
/* --- зала --- */
let RSIM=null,RSA=null;function resPic(u){const i=new Image();i.onload=()=>RSIM=i;i.src=u}
const rsLoad=()=>{if(RSIM||rsLoad.b)return;rsLoad.b=1;const s=document.createElement('script');s.src='boss/res.js';s.onerror=()=>{s.remove();rsLoad.b=0};document.head.append(s)};
const RSC=document.createElement('canvas');RSC.id='rsc';RSC.hidden=true;document.body.append(RSC);
const rsN=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,' '),rsTm=s=>{const h=s/3600|0,m=Math.round(s%3600/60);return h?h+' '+tr('год')+' '+m+' '+tr('хв'):m+' '+tr('хв')};
function rsOpen(){rsLoad();const r=rsGet(),un=(v,f)=>r.full?f||rsN:v?x=>rsN(x)+'+':()=>'—',L=[['Складність',0,()=>tr(DFN[r.df].replace(' складність',''))],['Час у дорозі',r.t,rsTm],['Рівень героя',r.lv,rsN],['Убито ворогів',r.k,rsN],['Загибелей',r.d,un(r.d)],['Здолано босів',r.bo,un(r.bo)],['Ухилень в останню мить',r.ev,un(r.ev)],['Найсильніший удар',r.mx,un(r.mx)]];
 RSA={r,L,u:0,n:0,tR:.9+L.length*.36+.75,sp:[],q:0,ow:r.full?'':'— і +: частину дороги гра ще не рахувала'};RSC.hidden=false}
const rsClose=()=>{RSC.hidden=true;RSA=null},rsEnd=()=>RSA.tR+2.6;
// середина 640x360 завжди на екрані, а стіна заповнює широкий
const rsS=(W,H)=>{const s=Math.min(W/640,H/360);return{s,x:(W-640*s)/2,y:(H-360*s)/2}};
SCN.k7={draw(x,W,H,u,t){x.fillStyle='#050308';x.fillRect(0,0,W,H);const A=RSA;if(!A)return;A.u=u;const{s,x:ox,y:oy}=rsS(W,H),l=GF.l,rnk=u-A.tR;x.save();x.imageSmoothingEnabled=false;x.translate(ox,oy);x.scale(s,s);
 if(RSIM){const z=Math.max(1,W/s/860,H/s/360);x.drawImage(RSIM,320-430*z,180-180*z,860*z,360*z)}
 const gl=(X,Y,R,c,a)=>{x.globalAlpha=a;x.drawImage(glow(64,c),X-R,Y-R,R*2,R*2)};
 // свічки біля п'єдесталу
 for(const[X,Y,h]of[[42,322,13],[52,328,9],[132,326,11],[142,320,15]]){x.globalAlpha=1;x.fillStyle='#b8a888';x.fillRect(X-2,Y-h,4,h);x.fillStyle='#e8dcc0';x.fillRect(X-2,Y-h,1,h);x.fillStyle='#5c5040';x.fillRect(X+1,Y-h,1,h);const f=Math.sin(t*9+X)*.5+Math.sin(t*5.3+X*2)*.5,b=Y-h-1;x.fillStyle='#ff8a2c';x.fillRect(X-1,b-4,2,4);x.fillRect(X-1+(f>.3?1:0),b-6-(f>0?1:0),1,2);x.fillStyle='#ffe9a8';x.fillRect(X-1,b-3,2,2);x.globalCompositeOperation='lighter';gl(X,b-3,20+f*2,'#ff8a34',.42);x.globalCompositeOperation='source-over'}
 // герой у ніші
 if(S&&P){const f=frame(S.p.cls,'idle',(t*2.6|0)%4,1),z=Math.max(1,Math.round(2.6*s))/s;x.globalCompositeOperation='lighter';gl(92,232,84,'#7a3c1c',.34+.05*Math.sin(t*3));x.globalCompositeOperation='source-over';x.globalAlpha=.5;x.fillStyle='#050208';x.beginPath();x.ellipse(92,294,26,7,0,0,TAU);x.fill();x.globalAlpha=clamp(u*1.6,0,1);x.drawImage(f,Math.round(92-f.width*z/2),Math.round(294-f.oy*z),f.width*z,f.height*z);x.globalAlpha=1}
 // печать розжарюється від удару й далі ледь дихає
 if(rnk>0){x.globalCompositeOperation='lighter';const h=Math.exp(-rnk*1.1),S_=A.r.g=='S'?'#ffb23c':'#ff5a20';gl(536,146,92+60*h,S_,Math.min(1,.30+.7*h+.05*Math.sin(t*4)));if(rnk<.5){x.globalAlpha=1-rnk*2;x.strokeStyle='#ffd9a0';x.lineWidth=2;x.beginPath();x.arc(536,146,40+rnk*230,0,TAU);x.stroke()}x.globalCompositeOperation='source-over';
  if(!A.hit){A.hit=1;for(let i=0;i<(l>1?14:l?30:56);i++){const w=Math.random()*TAU,v=60+Math.random()*190;A.sp.push([536+Math.cos(w)*30,146+Math.sin(w)*30,Math.cos(w)*v,Math.sin(w)*v-40,.5+Math.random()*.9,Math.random()])}A.lt=u}
  const d=Math.min(.05,Math.max(0,u-(A.lt||u)));A.lt=u;for(const p of A.sp){p[4]-=d;if(p[4]<=0)continue;p[3]+=260*d;p[0]+=p[2]*d;p[1]+=p[3]*d;x.globalAlpha=Math.min(1,p[4]*2);x.fillStyle=p[4]>.7?'#fff2c0':p[5]>.5?'#ffb04a':'#ff6a24';x.fillRect(p[0]|0,p[1]|0,p[4]>.5?2:1,p[4]>.5?2:1)}
  for(let i=0;i<(l>1?3:l?6:10);i++){const z=(t*.22+hash(i,91))%1;x.globalAlpha=(1-z)*.10*Math.min(1,rnk);x.fillStyle='#c8b8b0';const r=5+z*13;x.beginPath();x.ellipse(536-30+hash(i,92)*60+Math.sin(t+i)*5*z,140-z*84,r,r*.7,0,0,TAU);x.fill()}}
 for(let i=0;i<(l>1?6:l?12:22);i++){const z=.5+hash(i,3);x.globalAlpha=.2+.5*Math.abs(Math.sin(t*2+i));x.fillStyle=i%3?'#ff6a3c':'#ffc890';x.fillRect((hash(i,1)*640+Math.sin(t+i)*10)|0,((hash(i,2)*360-t*14*z)%360+360)%360|0,1,1)}
 x.globalAlpha=1;x.restore();rsText(u)}};
// написи окремим чітким полотном; коли все стало на місце, воно не перемальовується
function rsText(u){const A=RSA;if(u>A.tR+7&&A.done)return;const now=performance.now();if(now-A.q<(GF.l>1?90:30))return;A.q=now;const R=cv.getBoundingClientRect(),k=Math.min(GF.l>1?1:2,devicePixelRatio||1),W=Math.round(R.width*k),H=Math.round(R.height*k);if(RSC.width!=W||RSC.height!=H){RSC.width=W;RSC.height=H}Object.assign(RSC.style,{left:R.left+'px',top:R.top+'px',width:R.width+'px',height:R.height+'px'});
 const c=RSC.getContext('2d'),{s,x:ox,y:oy}=rsS(W,H),F=(z,f)=>`${Math.round(z*s)}px ${f||FNT}`,X=v=>ox+v*s,Y=v=>oy+v*s;c.clearRect(0,0,W,H);
 const T_=(txt,x,y,z,col,al,a,mw)=>{c.font=F(z);c.textAlign=al||'left';c.globalAlpha=a==null?1:a;const m=mw?mw*s:1e5;c.fillStyle='#0a0506';c.fillText(txt,X(x)+s*.9,Y(y)+s*.9,m);c.fillStyle=col;c.fillText(txt,X(x),Y(y),m)};
 const v=(t,d)=>clamp((u-t)/d,0,1);
 T_(tr('Підсумки'),322,60,24,'#e8b850','center',v(.3,.5));if(A.r.ex)T_(tr('приклад'),322,324,9,'#a89878','center',.9);
 A.L.forEach(([n,val,f],i)=>{const t=.9+i*.36,a=v(t,.18);if(a<=0)return;const y=97+i*25.5,e=1-Math.pow(1-v(t+.08,.42),3),dx=(1-a)*-8;T_(tr(n),217+dx,y,11.5,'#d2c4a6','left',a,132);const z=f(val*e);T_(z,428,y,14,z=='—'?'#8a8070':'#ffdc92','right',a,84);if(e>=1&&A.n<=i){A.n=i+1;SN.drop()}});
 if(A.ow)T_(tr(A.ow),322,300,8.5,'#a09480','center',v(A.tR-.5,.5),212);
 if(S&&S.p)T_(tr(CLS[S.p.cls].n),92,348,13,'#e8d4a0','center',v(.5,.6),120);
 // клеймо: летить на печать, б'є, холоне
 const e=u-A.tR,g=A.r.g,fz=g.length>1?84:104;if(e>-.28){if(e>=0&&!A.snd){A.snd=1;SN.boom();kdSnd(90,26,1.2,.3);kdSnd(1700,220,.7,.10);if(AC&&AC.state=='running'&&MUS.bus)for(const[d,m]of[[0,50],[.05,57],[.1,g=='S'?66:65],[.5,g=='S'?74:62]])mBell(AC,MUS.bus.I,AC.currentTime+.1+d,m+12,.05)}
  const q=clamp((e+.28)/.28,0,1),z=mix(2.6,1,q*q),lerpC=(a,b,t)=>a.map((p,i)=>Math.round(mix(p,b[i],t))),rgb=a=>'rgb('+a+')',end=g=='S'?[255,206,98]:g=='D'?[176,92,60]:[236,98,40],col=e<.5?lerpC([255,250,226],[255,190,90],clamp(e/.5,0,1)):lerpC([255,190,90],end,clamp((e-.5)/1.6,0,1));
  c.save();c.globalAlpha=q;c.translate(X(536),Y(146));c.scale(z,z);c.font=F(fz,'Mire');c.textAlign='center';c.lineJoin='round';const by=fz*.345*s;c.strokeStyle='#160605';c.lineWidth=fz*.10*s;c.strokeText(g,0,by);c.fillStyle='#4a1408';c.fillText(g,0,by+s*1.4);if(GF.l<2){c.shadowColor=rgb(col);c.shadowBlur=(e<0?6:6+16*Math.exp(-e*1.3))*s}{const G=c.createLinearGradient(0,by-fz*.7*s,0,by+fz*.05*s),d=clamp(e/1.6,0,1);G.addColorStop(0,rgb(lerpC(col,[255,244,214],.35)));G.addColorStop(.45,rgb(col));G.addColorStop(1,rgb(lerpC(col,[104,20,8],.62*d)));c.fillStyle=G}c.fillText(g,0,by);c.shadowBlur=0;c.lineWidth=fz*.012*s;c.strokeStyle='rgba(255,236,190,.55)';c.strokeText(g,0,by-s*.5);c.restore();
  // ім'я оцінки й слово від Сєви
  T_(tr(RSN[g][0]),536,264,18,g=='S'?'#ffd98a':'#f0b070','center',v(A.tR+.55,.5),190);const w=RSN[g][1],a=v(A.tR+1.2,.6);if(a>0){c.font=F(10);const L=[];let ln='';for(const o of('«'+w+'»').split(' ')){if(ln&&c.measureText(ln+' '+o).width>172*s){L.push(ln);ln=o}else ln=ln?ln+' '+o:o}L.push(ln);L.forEach((l,i)=>T_(l,536,284+i*13,10,'#d8cba8','center',a));T_(tr('Сєва'),536,284+L.length*13,9,'#a8946c','center',a)}}
 T_(tr('Клік або пробіл: далі'),536,348,8.5,'#8c8068','center',v(rsEnd(),.6)*.9);c.globalAlpha=1;if(u>A.tR+6)A.done=1}
/* --- місце в кінцівці --- */
const tkRs=TALE.fzk;TALE.fzk=()=>{rsLoad();return[...tkRs(),{s:'k7',x:''},{s:'k0',x:''}]};TALE.fzr=()=>[{s:'k7',x:''}];
const rsOn=()=>!!CN&&CN.l[CN.i]&&CN.l[CN.i].s=='k7';
const slRs=slide;slide=function(){const r=slRs.apply(this,arguments);if(rsOn()){$('cine').classList.add('nt');rsOpen()}else rsClose();return r};
const cnRs=cNext;cNext=function(){if(!rsOn())return cnRs.apply(this,arguments);if(CN.s<.5)return;if(CN.s<rsEnd()){CN.s=rsEnd();RSA.n=9;return}cEnd()};
const ceRs=cEnd;cEnd=function(){if(afN()==2){CN.i++;slide();return}if(rsOn()){if(CN.id=='fzk'){CN.i++;slide();return}rsClose();$('cine').classList.remove('nt')}return ceRs.apply(this,arguments)};
const mwRs=mWant;mWant=function(){return mode=='cine'&&rsOn()?'fin':mwRs()};
const rsShow=cb=>{rsLoad();let n=0;const h=setInterval(()=>{if(RSIM||++n>40){clearInterval(h);cine('fzr',cb)}},50)};
Object.values(RSN).forEach(r=>DZR.add(r[1]));
const tsRs=testP;testP=function(){tsRs();const box=$('mb');if(adT!='Акт V'||!box.querySelector('.adt'))return;const b=document.createElement('button');b.textContent=tr('Фінал: підсумки');b.style.color='#ffd98a';b.onclick=()=>{SN.ui();rsShow(()=>show('play'))};box.append(b)};
