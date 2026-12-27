// Весперіт у небесному вимірі: той самий велетень, що в кат-сценах. Малюнок boss/vesper.js робить tools/art/lord.
// Спершу він спить згорблений, наче пагорб із рогами; розмова будить його, він підводиться, і лише тоді бій. Після смерті героя він уже стоїть.
BFR.rise=FR.rise=10;let LPH=0,LRI=null;
function lordSet(m,im,cr,face){let n=im.length+cr.length;const I=[],C=[],put=(L,i,u)=>{const q=new Image();q.onload=()=>{const c=cnr(q.width,q.height);c.getContext('2d').drawImage(q,0,0);L[i]=c;if(--n)return;
 // ph: наскільки світяться розломи в шкірі (подоби бою)
 for(let p=2;p>=0;p--)BS['lord'+(p||'')]={m,im:I,cr:C,ph:p};FB.l={};for(const f in FC)if(/^B?lord/.test(f))delete FC[f]};q.src=u};
 im.forEach((u,i)=>put(I,i,u));cr.forEach((u,i)=>put(C,i,u));if(face)FCE.lord=face}
// коли він падає, світло в розломах гасне
const lkL=(an,i)=>{const p=an=='die'?Math.min(LPH,i>4?0:i>2?1:2):LPH;return p?'lord'+p:'lord'},LDR=d=>bMir[d]==1?d:3;
const frLd=frame;frame=function(k,an,i,dir,tint,hit){if(k!='lord'||!BS.lord||!BS.lord.cr)return frLd(k,an,i,dir,tint,hit);return frLd(lkL(an,i),an,i,an=='rise'?LDR(dir):dir,tint,hit)};
/* --- очі й груди світяться: два готові кружечки світла, без обрахунку щокадру --- */
const spLd=sprite;sprite=function(k,an,i,dir,x,y,o){const im=spLd(k,an,i,dir,x,y,o);if(k!='lord'||!BS.lord||!BS.lord.cr||o&&o.rz>0)return im;
 if(an=='rise')dir=LDR(dir);const a_=BFR[an]?an:an=='shout'||an=='hurt'?'cast':'idle',q=BS.lord.m[a_+Math.max(0,Math.min(BFR[a_]-1,i|0))+'_'+bMir[dir]];if(!q)return im;
 const p=q[7],s=bFl[dir]?-1:1,[a,b]=iso(x,y),z=o&&o.z||0,al=(o&&o.a||1)*(an=='die'?Math.max(0,1-i/5):an=='rise'?[0,.35,.8][i]??1:1);if(al<=0)return im;
 g.save();g.globalCompositeOperation='lighter';const pu=.82+.18*Math.sin(T*5),G=(X,Y,r,c,v)=>{const l=glow(r,c);g.globalAlpha=Math.min(1,v*al);g.drawImage(l,Math.round(a+s*X-l.width/2),Math.round(b+Y-z-l.height/2))};
 for(const j of[0,3])if(p[j+2]){G(p[j],p[j+1],26,'#a8f020',.75*pu);if(GF.l<2){g.globalAlpha=.7*al*pu;g.fillStyle='#eaff9a';g.fillRect(Math.round(a+s*p[j])-6,Math.round(b+p[j+1]-z),12,1)}}
 if(p[8]&&an!='rise'){const v=.35+LPH*.28+Math.pow(Math.max(0,Math.sin(T*(2.6+LPH))),6)*.35;G(p[6],p[7],34+LPH*12,'#8ad018',v)}
 g.restore();return im};
/* --- сон і пробудження --- */
const lordZ=e=>e&&e.k=='lord'&&e.st=='idle'&&!self.BOT&&BS.lord&&BS.lord.cr,LRT=[0,.35,.8,1.25,1.6,1.9,2.15,2.4,2.75,3.1];
const anLd=anim;anim=function(e){if(lordZ(e)||e.k=='lord'&&e.up_&&e.tr>0){if(!LRI&&!S.a.tk)return['rise',0];if(!LRI&&TK&&TK.lo)return['rise',0];if(LRI){const t=T-LRI.t;if(t<3.4){let i=0;while(i<9&&t>LRT[i+1])i++;return['rise',i]}}}return anLd(e)};
function lordUp(){if(LRI)return;const e=es.find(z=>z.k=='lord');if(!e)return;LRI={t:T,a:0,e};kdDrone(38,4,.22);vox('lord',3)}
function lordTk(){const O=LRI,e=O&&O.e;if(!e||e.hp<=0)return;const t=T-O.t,on=(n,s,f)=>{if(t>=s&&O.a<n){O.a=n;f()}};
 on(1,.3,()=>SN.know&&SN.know());on(2,1.25,()=>{SN.boom();puff(e.x,e.y,'#5a6a2a',26,4,40);puff(e.x,e.y,'#4a4236',22,3.4,30)});on(3,1.9,()=>puff(e.x,e.y,'#6a5a40',24,4.5,70));if(t>3.4&&e.up_)e.up_=0;on(4,2.4,()=>{vox('lord',9);SN.boom();ring(e.x,e.y,4,'#a8e030',.7);ring(e.x,e.y,7,'#5a7a18',1);for(let i=0;i<(calm?6:26);i++){const a=rnd(0,TAU),v=rnd(1,5);fx.push({k:'p',x:e.x,y:e.y,z:rnd(60,190),vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(10,90),c:pick(['#5a7a22','#3a3226','#8a9a40','#c2ee3a']),t:rnd(.6,1.3),b:2})}})}
/* --- розмова: дух теж говорить (четвертий знак 't'), кнопка пропуску одразу веде до вибору --- */
DLG.lord=[['h','Тут порожньо. Лише пагорб із рогами.'],['b','Це не пагорб.',0,'t'],['b','П’ять тисяч років спав. І однаково хтось та й розбудить.'],['h','Вставай. А то проспиш власну смерть.'],['b','Ти розбив мої лати. Дякую. Вони тиснули.'],['h','У них ти був гарніший.'],['b','Люди різали людей на моїх вівтарях. Думали, я від того міцнішаю.'],['h','А хіба ні?'],['b','Ні. Я навіть не просив. Від тих ножів гнив лише ваш світ.'],['h','Поверни його, яким він був.'],['b','Я нічого не ламаю. Я просто порожній, і все падає в мене.'],['h','Тоді я тебе закрию.'],['b','Закрий. І подивися, що на мені трималося.'],['b','Спробуй. Разом зі своїм крилатим братом.']];
const LDJ=[['h','Може, ще поспиш? Років із тисячу.'],['b','...'],['b','Ні. Я виспався.',1]];
const lordBt=j=>[['Битися',()=>talkE(1)],...(j?[['Може, ще поспиш?',()=>{const e=TK.e;TK=null;tkOpen({e,sp:'lord',nm:e.d.n,vx:'lord',l:LDJ,lo:2,bt:lordBt(0),z:1})}]]:[]),['Ще мить',()=>talkE(0)]];
const tlLd=talkL;talkL=function(){const k=TK,L=k&&k.e&&k.e.k=='lord';if(L){if(!k.lo){k.lo=1;if(gMe())k.l=k.l.map(l=>[l[0],l[1].replace('Ти розбив ','Ти розбила '),...l.slice(2)]);k.bt=lordBt(1);LRI=null}const s=k.l[k.i][3]=='t';k.sp=k.vx=s?'tin':'lord';k.nm=s?NPC.tin.n:k.e.d.n;if(k.i>1||k.lo>1)lordUp()}const r=tlLd();lordSk();return r};
function lordSk(){let b=$('tks');if(!b){b=document.createElement('button');b.id='tks';b.textContent='Пропустити';b.onclick=e=>{e.stopPropagation();SN.ui();lordSkip()};$('tkx').append(b)}b.hidden=!(TK&&TK.lo==1&&$('tkb').hidden)}
function lordSkip(){const k=TK;if(!k||k.lo!=1||!$('tkb').hidden)return;k.i=k.l.length-1;talkL();k.t=99;$('tkt').textContent=tr(k.l[k.i][1]);talkBt()}
const tbLd=talkBt;talkBt=function(){const r=tbLd();lordSk();return r};
const tkLd=talkTick;talkTick=function(dt){tkLd(dt);if(!TK||!TK.lo)return;lordTk();
 // іскри, пил і кільця від пробудження живуть і під час розмови
 for(const f of fx)if(f.k=='p'){f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=160*dt;if(f.z<0)f.z=0}else if(f.k=='r')f.t-=dt;if(fx.length)fx=fx.filter(f=>f.t>0)};
const teLd=talkE;talkE=function(go){const e=TK&&TK.e&&TK.e.k=='lord'?TK.e:null;if(e)lordUp();const r=teLd(go);
 // бій обрали, поки він ще підводиться: спершу встане
 if(e&&go){const w=3.1-(T-LRI.t);if(w>.1){e.tr=w;e.up_=1}}return r};
const stLd=step;step=function(dt){stLd(dt);if(LRI&&S&&S.a&&S.a.n==15&&S.tw==2){lordTk();if(LRI.e&&T-LRI.t>4)LRI.e=null}
 // ударили здалеку, поки він спить або ще підводиться: теж спершу встане
 if(boss&&boss.k=='lord'&&!boss.z_&&!self.BOT){boss.z_=1;if(!S.a.tk)lordUp();const w=LRI?3.1-(T-LRI.t):0;if(w>.1&&!boss.up_){boss.tr=w;boss.up_=1}}
 if(boss&&boss.k=='lord'){const p=Math.min(2,boss.p5||0);if(p!=LPH){LPH=p;FB.l={};for(const f in FC)if(f.startsWith('Blord')&&!f.startsWith('B'+lkL()+(p?'':'i')))delete FC[f]}}};
const enLd=enter;enter=function(){LPH=0;LRI=null;return enLd.apply(this,arguments)};
if(self.gpStart){const g9=gpStart;gpStart=function(){if(mode=='talk'&&TK&&TK.lo==1){lordSkip();return}return g9()}}
