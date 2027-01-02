// Бої босів: у кожного свої ходи, фази й мить, коли він відкритий. Хто є в DU, той б'ється звідси, решта по-старому (bossAI інших файлів).
/* Хід це генератор: кожен yield віддає кадр і повертає dt. Поза e.da=[рух,кадр], куди дивиться e.fa (кут).
   duS: позначки ударів на землі (смуга, сектор), коло йде звичайним tel; duZ: колючки; duN: нитки Костоправа.
   Кожен удар має позначку й спосіб відійти кроком. Після великого удару бос відкритий: duOpen, шкода в півтора раза (e.vu). */
const DU={},DUP={tug:4,sl:7,run:6,jam:4,bw:8,bp:6};let duS=[],duZ=[],duN=[],duI=0;
for(const k in DUP)FR[k]=BFR[k]=DUP[k];
const duClr=()=>{duS=[];duZ=[];duN=[];pr_=pr_.filter(b=>b.k!='axe')},
 duA=e=>Math.atan2(e.ty,e.tx),duD=e=>Math.hypot(e.tx,e.ty),
 duAn=(e,a,i)=>{e.da=[a,i|0]},duF=(e,a)=>{e.fa=a},
 // скільки можна пройти від x,y під кутом a: до каменя чи краю арени
 duRun=(x,y,a,L)=>{const A=M.ar;let l=0;for(;l<L;l+=.25){const X=x+Math.cos(a)*(l+.5),Y=y+Math.sin(a)*(l+.5);if(sol(X,Y)||Math.hypot(X-A.x,Y-A.y)>A.R-1.2)break}return l},
 duIn=(s,x,y,p)=>{const X=x-s.x,Y=y-s.y,c=Math.cos(s.a),z=Math.sin(s.a);if(s.L){const u=X*c+Y*z;return u>-p&&u<s.L+p&&Math.abs(Y*c-X*z)<s.w+p}const d=Math.hypot(X,Y),w=Math.atan2(Y*c-X*z,X*c+Y*z);return d<s.r+p&&(d<.7||Math.abs(w)<s.h+p/d)};
function duHit(e,f,m){let h=0;if(f(P.x,P.y)){h=P.roll<=0&&!P.leap&&P.inv<=0;hurt(e.dm*m,e)}for(const a of al)if(a.hp>0&&f(a.x,a.y))hurtA(a,e.dm*m,e);return h}
// t секунд; f(частка,dt) щокадру
function*duW(t,f){let u=0;while(u<t){const dt=yield;u+=dt;if(f)f(Math.min(1,u/t),dt)}}
// замах із позначкою на землі; хто гине тут знову й знову, має більше часу
function*duWind(e,t,s,f){t/=thRl();if(s){s.t=s.m=t;s.id=duI++;duS.push(s)}yield*duW(t,f)}
function*duOpen(e,t,f){num(e.x,e.y,'відкритий!','#ffe060',1.4);yield*duW(t,(k,dt)=>{e.vu=T+.12;f(k,dt)});e.vu=0}
function duGo(e,k,dt){let x=e.tx,y=e.ty;if(!los(e.x,e.y,e.x+x,e.y+y)){const s=down(flow,e);if(s)[x,y]=s}const l=Math.hypot(x,y)||1;go(e,x/l,y/l,e.v*k,dt);e.fa=Math.atan2(y,x)}
// підійти на відстань r, але не довше t секунд
function*duNear(e,r,t,k,an){let u=0;while(duD(e)>r&&u<t){const dt=yield;u+=dt;duGo(e,k,dt);e.da=an?[an,(e.fr*.8|0)%8]:null}e.mv=0}
function duTel(e,x,y,r,t,m,c,s){if(!sol(x,y)&&Math.hypot(x-M.ar.x,y-M.ar.y)<M.ar.R)tel.push({x,y,r,t,m:t,d:e.dm*m,c,s})}
// осколки врозтіч, рівними проміжками
function duRay(e,x,y,n,v,c){const o=rnd(0,TAU);for(let i=0;i<n;i++)bullet({x,y,dm:e.dm,d:e.d},o+i*TAU/n,v,{c,d:e.dm*.55,r:.27,src:e})}
const duCut=(e,s,c)=>fx.push({k:'s',x:s.x,y:s.y,a:s.a,w:s.h,r:s.r,t:.3,m:.3,c,d:s.d||1});

/* --- виконавець --- */
function duPhase(e,D){const p=e.ph=(e.ph||0)+1,c=M.ar.c;e.hp=Math.max(e.hp,D.ph[p-1]*e.mx);duClr();tel=[];pr_=pr_.filter(b=>b.me);e.act=null;e.lp=null;e.jz=0;e.vu=0;e.da=null;e.fa=null;e.tr=2;e.mq=-1;
 S.p.fl=Math.min(S.p.flm,S.p.fl+1);S.p.ml=Math.min(S.p.mlm,S.p.ml+1);slow=.7;flash=.5;say(e,BSAY[e.k][1],'#ffb0a0',3);vox(e.k,6);
 for(let i=0;i<4;i++)later(i*.25,()=>{ring(e.x,e.y,3+i*2.4,c,.7);SN.boom()});fx.push({k:'u',x:e.x,y:e.y,c,t:1.9,m:1.9,s:4});e.mg=D.tr[p-1](e)}
const bsDu=bossAI;bossAI=function(e,dt,dx,dy,d,sl,dm){const D=DU[e.k];if(!D||DEMO||S.tw!=2)return bsDu(e,dt,dx,dy,d,sl,dm);
 const hz=e.hz;heartsTick(e,dt);if(hz&&!e.hz){e.mg=null;e.da=['die',2];duClr()}if(e.sn>0){e.sn-=dt;e.mv=0;return 1}
 e.tx=dx;e.ty=dy;e.mv=0;if(D.ph[e.ph||0]&&e.hp<=D.ph[e.ph||0]*e.mx&&!e.hz)duPhase(e,D);
 if(e.tr>0){e.tr-=dt;if(!calm&&Math.random()<.5)fx.push({k:'p',x:e.x+rnd(-1.4,1.4),y:e.y+rnd(-1.4,1.4),z:0,vx:0,vy:0,vz:rnd(90,190),c:M.ar.c,t:.8,b:3})}
 dt*=sl;for(const s of duS)s.t-=dt;duS=duS.filter(s=>s.t>-.02);
 if(!e.mg&&e.cd<=0){const q=D.q[Math.min(e.ph||0,D.q.length-1)];e.mq=(e.mq==null?-1:e.mq)+1;e.mg=D.mv[q[e.mq%q.length]](e);e.fa=duA(e)}
 if(!e.mg){e.da=null;return 0}
 if(e.mg.next(dt).done){e.mg=e.da=e.fa=null;e.jz=0;e.lp=null;e.cd=D.cd[Math.min(e.ph||0,D.cd.length-1)]/thRl()}
 if(e.fa!=null)e.dir=dirOf(Math.cos(e.fa),Math.sin(e.fa));return 1};
// фазу не перестрибнути одним ударом
const dieDu=die;die=function(e){const D=e&&!e.dead&&!DEMO&&S&&S.tw==2&&DU[e.k],h=D&&D.ph[e.ph||0];if(h){e.hp=h*e.mx;return}if(D)duClr();return dieDu.apply(this,arguments)};
const anDu=anim;anim=function(e){const a=e.da;if(!a)return anDu(e);if(DUP[a[0]]&&!(BS[e.k]&&BS[e.k].m[a[0]+'0_1']))return a[0]=='bw'||a[0]=='run'?['walk',a[1]%8]:['atk',Math.min(7,a[1])];return a};
const enDu=enter;enter=function(){duS=[];duZ=[];duN=[];return enDu.apply(this,arguments)};
const stDu=step;step=function(dt){stDu(dt);if(DEMO||!P||!S||mode!='play')return;if(!boss||boss.hp<=0||S.tw!=2||P.hp<=0){if(duS.length||duZ.length||duN.length)duClr();return}
 for(const z of duZ)z.t-=dt;if(duZ.length)duZ=duZ.filter(z=>z.t>0);
 if(!(P.dz_>T)&&P.roll<=0&&!P.leap&&duZ.some(z=>z.t<z.l&&Math.hypot(P.x-z.x,P.y-z.y)<z.r)){P.dz_=T+.6;puff(P.x,P.y,'#6a7a30',5,1.4);hurt(boss.dm*.32,boss)}
 for(const n of duN){n.t-=dt;if(n.on&&!(P.dz_>T)&&P.roll<=0&&!P.leap&&duIn(n,P.x,P.y,.22)){P.dz_=T+.7;n.t=0;AS.crk();puff(P.x,P.y,'#e8dcc0',10,2);hurt(boss.dm*.5,boss)}}if(duN.length)duN=duN.filter(n=>n.t>0)};

/* --- малюнок на землі --- */
function duPath(s,k){g.beginPath();const c=Math.cos(s.a),z=Math.sin(s.a),p=(u,v)=>{const[a,b]=iso(s.x+c*u-z*v,s.y+z*u+c*v);g.lineTo(a,b)};if(s.L){p(0,-s.w);p(s.L*k,-s.w);p(s.L*k,s.w);p(0,s.w)}else{p(0,0);for(let i=0;i<=14;i++){const w=s.h*(i/7-1);p(Math.cos(w)*s.r*k,Math.sin(w)*s.r*k)}}g.closePath()}
function duDraw(lit){for(const z of duZ)if(z.t<z.l){const B=BS.mb1,m=B&&B.m['thn'+z.i+'_0'],[a,b]=iso(z.x,z.y),u=Math.min(1,z.t*3,(z.l-z.t)*5);if(a<-50||a>LW+50||b<-50||b>LH+50)continue;ell(z.x,z.y,z.r,'rgba(20,24,8,'+.4*u+')');if(m){const h=m[3]*u|0;if(h>1)g.drawImage(B.im,m[0],m[1],m[2],h,a+m[4]|0,b+m[5]+m[3]-h|0,m[2],h)}else ell(z.x,z.y,z.r,'#8cc83c',1)}
 for(const s of duS){const k=clamp(1-s.t/s.m,0,1),c=s.c||'255,80,70';duPath(s,1);g.fillStyle=`rgba(${c},.2)`;g.fill();g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=3.4;g.stroke();g.strokeStyle=`rgba(${c},.95)`;g.lineWidth=1.4;g.stroke();duPath(s,k);g.fillStyle=`rgba(${c},.32)`;g.fill();if(s.st){const q=1.15+Math.sin(T*12)*.08;ell(s.st[0],s.st[1],q,'#ffe060',2)}}
 for(const n of duN){const k=n.on?1:clamp(n.u,0,1),c=Math.cos(n.a),z=Math.sin(n.a),al=Math.min(1,n.t*2),[a,b]=iso(n.x,n.y),[p,q]=iso(n.x+c*n.L*k,n.y+z*n.L*k),l=Math.hypot(p-a,q-b)||1,hot=n.hot?.5+.5*Math.sin(T*22):0;g.globalAlpha=al;
  for(const[w,h,C]of[[3,0,'rgba(0,0,0,.45)'],[5,13,'#1a140c'],[2.6,13,hot>.5?'#ffffff':'#d8ccb0']]){g.strokeStyle=C;g.lineWidth=w;g.beginPath();g.moveTo(a,b-h);g.quadraticCurveTo((a+p)/2,(b+q)/2-h+(n.hot?0:5)+Math.sin(T*3+n.a)*1.2,p,q-h);g.stroke()}
  const u=(p-a)/l,v=(q-b)/l;g.fillStyle='#b01c20';for(let i=12;i<l-4;i+=16){const s=i/l,X=a+u*i,Y=b+v*i-13+(n.hot?0:5)*2*s*(1-s);g.fillRect(X-1|0,Y-4|0,2,8)}
  if(!n.on){g.fillStyle='#fff';g.fillRect(p-2|0,q-15|0,5,3);lit(p,q-14,46,'#3affb0')}g.globalAlpha=1}}
const hdDu=heartsDraw;heartsDraw=function(lit){if(!DEMO&&(duS.length||duZ.length||duN.length))duDraw(lit);return hdDu(lit)};

/* --- Лісник: лісоруб, у якого застрягає сокира --- */
const MBC='150,200,60';
PRD.axe=(e,a,y,lit)=>{const B=BS.mb1,m=B&&B.m['axe'+(e.on?(T*18|0)%8:5)+'_0'];if(m)g.drawImage(B.im,m[0],m[1],m[2],m[3],a+m[4]|0,y+30+m[5]|0,m[2],m[3]);else{g.fillStyle='#c8ccd0';g.fillRect(a-8|0,y-8|0,16,16)}lit(a,y,56,'#d8d0b0')};
// сокира летить смугою s; кожен, кого зачепить, дістає раз за політ
function*mbFly(e,b,x,y,v){const h=new Set;b.on=1;for(;;){const dt=yield,X=x-b.x,Y=y-b.y,l=Math.hypot(X,Y),q=Math.min(l,v*dt);b.t=9;if(l<.3)break;b.x+=X/l*q;b.y+=Y/l*q;if(!calm&&Math.random()<dt*30)puff(b.x,b.y,'#8a7a5a',1,1);for(const o of[P,...al])if(!h.has(o)&&Math.hypot(o.x-b.x,o.y-b.y)<.85){if(o===P){if(P.roll<=0)h.add(o);hurt(e.dm*1.05,e)}else{h.add(o);hurtA(o,e.dm,e)}}}b.on=0}
DU.mb1={ph:[.5],cd:[.4,.25],q:[['axe','combo','roots','leap','combo'],['hunt','combo','roots','axe','hunt','leap']],
 tr:[function*(e){banner={t:2.4,a:'Ліс прокидається',b:'',c:1};AS.mb1g();AS.creak();yield*duW(2);heartsUp(e);yield*duW(.6)}],
 mv:{
  // два розмахи вбік і третій згори: він заганяє сокиру в землю
  *combo(e){yield*duNear(e,e.r+2.1,2.6,1.8);
   for(let i=0;i<2;i++){const a=duA(e),s={x:e.x+Math.cos(a)*.8,y:e.y+Math.sin(a)*.8,a,r:3.1,h:1.45,d:i?-1:1};duF(e,a);yield*duWind(e,i?.54:.68,s,(k,dt)=>{duAn(e,'sl',i?6-k*1.9:k*2.9);if(k>.55)move(e,Math.cos(a)*2.4*dt,Math.sin(a)*2.4*dt,.4)});SN.atk();duCut(e,s,'#d8e0c0');duHit(e,(x,y)=>duIn(s,x,y,0),1);yield*duW(.2,k=>duAn(e,'sl',i?3-k*3:3+k*3.9))}
   const a=duA(e),x=e.x+Math.cos(a)*2.1,y=e.y+Math.sin(a)*2.1;duF(e,a);tel.push({x,y,r:1.75,t:.9/thRl(),m:.9/thRl(),d:0,c:'255,80,70'});yield*duWind(e,.9,null,k=>duAn(e,'atk',k*3.9));
   SN.boom();AS.axe();fx.push({k:'q',s:'root',x,y,r:1.7,t:.5,m:.5});puff(x,y,'#7a6a4a',24,4,10);ring(x,y,2.2,'#c8b890',.35);duHit(e,(X,Y)=>Math.hypot(X-x,Y-y)<1.9,1.5);duRay(e,x,y,e.ph?11:8,5,'#b8c070');yield*duW(.16,()=>duAn(e,'atk',4));
   yield*duOpen(e,1.7,(k,dt)=>{duAn(e,'tug',(k*9|0)%4);if(Math.random()<dt*8)puff(x,y,'#6a5a3c',2,1,8)});AS.creak()},
  // кидок: сокира летить смугою, стирчить, а тоді вертається в руку навпростець
  *axe(e){const a=duA(e),L=duRun(e.x,e.y,a,12);duF(e,a);yield*duWind(e,.95,{x:e.x,y:e.y,a,L:L+.4,w:.75},k=>duAn(e,'atk',k*3.9));SN.atk();
   const b={me:1,mi:1,k:'axe',x:e.x,y:e.y,z:16,vx:0,vy:0,t:9,h:[],r:-9,c:'#b8b09a',pi:9};pr_.push(b);const f=mbFly(e,b,e.x+Math.cos(a)*L,e.y+Math.sin(a)*L,13);let u=0,o=0;
   // доки її нема, б'є лапою: слабко й коротко
   const fist=function*(){for(;;){yield*duNear(e,e.r+1.25,9,1.15,'bw');const w=duA(e),s={x:e.x,y:e.y,a:w,r:e.r+1.5,h:.8};duF(e,w);yield*duWind(e,.55,s,k=>duAn(e,'bp',k*3.4));SN.atk();duHit(e,(x,y)=>duIn(s,x,y,0),.5);yield*duW(.35,k=>duAn(e,'bp',4+k*1.9))}}();
   while(u<(e.ph?1.5:2.3)||!o){const dt=yield;u+=dt;if(!o&&f.next(dt).done){o=1;AS.axe();puff(b.x,b.y,'#7a6a4a',12,2.5)}else b.t=9;fist.next(dt)}duS=[];
   const w=Math.atan2(b.y-e.y,b.x-e.x),l=Math.hypot(b.x-e.x,b.y-e.y);e.mv=0;duF(e,w);AS.creak();yield*duWind(e,.85,{x:e.x,y:e.y,a:w,L:l,w:.75},k=>{duAn(e,'bp',2);b.t=9;b.z=16+k*10});
   const r=mbFly(e,b,e.x,e.y,15);while(!r.next(yield).done)duAn(e,'bp',2);b.t=0;AS.axe();yield*duW(.25,()=>duAn(e,'atk',0))},
  // коріння трьома смугами; у другій фазі на його місці росте колюччя
  *roots(e){const a=duA(e);duF(e,a);SN.boom();vox(e.k,2);for(const w of e.ph?[-.5,0,.5]:[-.38,0,.38])for(let i=1;i<11;i++){const x=e.x+Math.cos(a+w)*i*1.1,y=e.y+Math.sin(a+w)*i*1.1,t=(.62+i*.08)/thRl();if(!sol(x,y)){duTel(e,x,y,.76,t,1,MBC,'root');if(e.ph&&i>1&&i%2==0)duZ.push({x,y,r:.8,l:4.2,t:4.2+t,i:duI++%4})}}yield*duWind(e,.75,null,k=>duAn(e,'cast',k*4.9));yield*duW(.55,k=>duAn(e,'cast',5+k*2.6))},
  // стрибок: тінь показує, куди він упаде, коріння навколо лишає прохід
  *leap(e){let x=e.x+e.tx,y=e.y+e.ty,n=0;const A=M.ar,l=Math.hypot(x-A.x,y-A.y),R=A.R-2;if(l>R){x=A.x+(x-A.x)/l*R;y=A.y+(y-A.y)/l*R}while([[-.6,-.6],[.6,.6],[-.6,.6],[.6,-.6]].some(([u,v])=>sol(x+u,y+v))&&n++<30){x=mix(x,A.x,.1);y=mix(y,A.y,.1)}
   const d=.95/thRl(),x0=e.x,y0=e.y;duF(e,Math.atan2(y-y0,x-x0));tel.push({x,y,r:2.5,t:d+.4,m:d+.4,d:0,c:'255,80,70',big:1});yield*duW(.4,k=>duAn(e,'atk',k*2.9));SN.roll();e.lp=1;yield*duW(d,k=>{e.x=mix(x0,x,k);e.y=mix(y0,y,k);e.jz=Math.sin(k*PI)*150+1;duAn(e,'atk',3)});e.lp=null;e.jz=0;
   SN.boom();AS.kstep();puff(x,y,'#8a7050',30,6,12);ring(x,y,3,M.ar.c,.5);duHit(e,(X,Y)=>Math.hypot(X-x,Y-y)<2.5,1.4);const g_=duA(e)+rnd(-.6,.6);for(let i=0;i<13;i++){const w=i/13*TAU;if(Math.abs(Math.atan2(Math.sin(w-g_),Math.cos(w-g_)))>.6)duTel(e,x+Math.cos(w)*3.4,y+Math.sin(w)*3.4,.76,.65,.9,MBC,'root')}yield*duW(.7,()=>duAn(e,'atk',5))},
  // полювання: до трьох ривків рогами вперед; камінь на шляху зупиняє його надовго
  *hunt(e){if(!e.hn_){e.hn_=1;note('Стань перед каменем: він зачепиться рогами','#ffd080')}vox(e.k,2);
   for(let i=0;i<3;i++){const a=duA(e),L=duRun(e.x,e.y,a,11),X=e.x+Math.cos(a)*(L+1),Y=e.y+Math.sin(a)*(L+1),st=M.obj.find(o=>o.im=='menhir'&&Math.hypot(o.x-X,o.y-Y)<1.5);duF(e,a);
    yield*duWind(e,i?.6:.85,{x:e.x,y:e.y,a,L:L+1,w:1,st:st?[st.x,st.y]:0},(k,dt)=>{duAn(e,'run',(T*5|0)%2);if(Math.random()<dt*14)puff(e.x-Math.cos(a)*.6,e.y-Math.sin(a)*.6,'#7a6a4a',2,1.6,6)});SN.roll();
    let u=0,h=0,jam=0;while(u<L+.6){const dt=yield,q=13*dt,x=e.x,y=e.y;move(e,Math.cos(a)*q,Math.sin(a)*q,.4);const m=Math.hypot(e.x-x,e.y-y);u+=q;duAn(e,'run',(T*16|0)%6);e.mv=1;if(!h&&Math.hypot(P.x-e.x,P.y-e.y)<e.r+.55&&P.roll<=0){h=1;hurt(e.dm*1.15,e)}for(const z of al)if(Math.hypot(z.x-e.x,z.y-e.y)<e.r+.5)hurtA(z,e.dm*dt*4,e);if(!calm&&Math.random()<dt*40)puff(e.x,e.y,'#7a6a4a',2,1.5,6);if(m<q*.4&&dt>0){jam=st?1:0;break}}
    if(jam){SN.boom();AS.rock();puff(st.x,st.y,'#8a8a80',26,4,40);ring(e.x,e.y,2.6,'#ffe060',.5);yield*duOpen(e,2.3,k=>duAn(e,'jam',(k*12|0)%4));return}yield*duW(.14,()=>duAn(e,'run',1))}
   yield*duW(.5,()=>duAn(e,'idle',(T*7|0)%8))}}};

/* --- Костоправ: зшиває арену нитками між кістяними стовпами --- */
Object.assign(MOB,{arm2:{n:'Рука Костоправа',h:.55,d:.55,v:3.1,r:.34}});LOOK.arm2=LOOK.skel;BSC.arm2=30;UND.add('arm2');
const KPC='150,255,210',kpPil=()=>M.obj.filter(o=>o.im=='bonep'&&Math.hypot(o.x-M.ar.x,o.y-M.ar.y)<12);
// нитка проходить якнайближче до героя, але не повторює ту, що вже висить
function kpSeam(e){const p=kpPil();let b=null,bd=1e9;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const A=p[i],B=p[j],L=Math.hypot(B.x-A.x,B.y-A.y);if(L<11||duN.some(n=>n.p==i+'_'+j))continue;const a=Math.atan2(B.y-A.y,B.x-A.x),v=Math.abs((P.y-A.y)*Math.cos(a)-(P.x-A.x)*Math.sin(a))+rnd(0,2.4);if(v<bd){bd=v;b={x:A.x,y:A.y,a,L,p:i+'_'+j,t:11,u:0,w:0}}}if(b){duN.push(b);AS.turn()}return b}
function kpSlice(e,n,m){SN.zap();fx.push({k:'kps',x:n.x,y:n.y,a:n.a,L:n.L,t:.28,m:.28});duHit(e,(x,y)=>duIn({...n,w:.5},x,y,0),m)}
FXD.kps=(f,a,b,lit)=>{const[p,q]=iso(f.x+Math.cos(f.a)*f.L,f.y+Math.sin(f.a)*f.L),k=f.t/f.m;g.globalAlpha=k;for(const[w,c]of[[9*k,'#3affb0'],[3,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a,b-13);g.lineTo(p,q-13);g.stroke()}g.globalAlpha=1;lit((a+p)/2,(b+q)/2-10,150*k,'#3affb0')};
function kpArm(e){if(es.filter(z=>z.k=='arm2'&&z.hp>0).length>1||(e.an_=(e.an_||0)+1)>5)return;const w=rnd(0,TAU);let x=e.x+Math.cos(w)*1.6,y=e.y+Math.sin(w)*1.6;if(sol(x,y)){x=e.x;y=e.y}const m=mkMob({k:'arm2',x,y,lv:e.lv-3,el:0,pk:-2,id:null});m.sum=1;m.st='chase';m.cd=.8;m.ri=0;es.push(m);AS.bone1();AS.heap();puff(x,y,'#c9c0a4',14,2.4,40)}
DU.mb2={ph:[.6],cd:[.25,.15],q:[['sew','saw','hands','pull','saw','cage'],['sew','cage','saw','pull','spears','saw']],
 tr:[function*(e){banner={t:2.4,a:'Руки відпадають',b:'',c:1};yield*duW(.7);kpArm(e);yield*duW(.6);kpArm(e);yield*duW(.9)}],
 mv:{
  // шов: нитка тягнеться від стовпа до стовпа, спалахує й ріже по всій довжині, а тоді висить
  *sew(e){const N=e.ph?4:3,L=[];if(!e.hn_){e.hn_=1;note('Червона смуга: тут розріже нитка. Крізь натягнуту нитку перекочуйся','#a8ffe0')}duF(e,duA(e));vox(e.k,2);let c=0;const W=1.15/thRl();yield*duW(W+.42*(N-1),(k,dt)=>{c+=dt;duAn(e,'cast',Math.min(5,c*6));if(L.length<N&&c>=L.length*.42){const n=kpSeam(e);if(n){n.c=0;const s={x:n.x,y:n.y,a:n.a,L:n.L,w:.5,t:W,m:W,c:'255,80,70',id:duI++};duS.push(s);L.push(n)}else L.push(null)}for(const n of L)if(n&&!n.on){n.c+=dt;n.u=n.c/(W*.55);n.hot=n.c>W*.6;if(n.c>=W-.03){n.on=1;n.hot=0;kpSlice(e,n,1.1)}}});for(const n of L)if(n&&!n.on){n.on=1;n.hot=0;kpSlice(e,n,1.1)}duF(e,duA(e));for(let i=0;i<5;i++)bullet(e,e.fa+(i-2)*.26,6,{k:'bone',c:'#7affd0',d:e.dm*.6,r:.26});yield*duW(.35,k=>duAn(e,'cast',5+k*2.6))},
  // смикає всі нитки разом: вони ріжуть ще раз, рвуться, а він падає на коліна
  *pull(e){const L=duN.filter(n=>n.on);if(!L.length)return yield*DU.mb2.mv.hands(e);duF(e,duA(e));AS.soul();for(const n of L){n.hot=1;n.t=9;duS.push({x:n.x,y:n.y,a:n.a,L:n.L,w:.5,t:1.05/thRl(),m:1.05/thRl(),c:'255,80,70',id:duI++})}yield*duW(1.05/thRl(),k=>duAn(e,'cast',k*4.9));
   for(const n of L)if(duN.includes(n)){kpSlice(e,n,1.25);n.t=0}duRay(e,e.x,e.y,e.ph?16:11,4.6,'#7affd0');AS.crk();if(e.ph)kpArm(e);yield*duW(.2,()=>duAn(e,'cast',6));yield*duOpen(e,1.8,k=>duAn(e,'die',k<.12?1:k>.9?1:2))},
  // пилка: два косі розрізи з кроком, у другій фазі три
  *saw(e){yield*duNear(e,e.r+1.9,2.4,1.8);for(let i=0;i<(e.ph?3:2);i++){const a=duA(e),s={x:e.x+Math.cos(a)*.7,y:e.y+Math.sin(a)*.7,a,r:2.9,h:1.05,d:i%2?-1:1};duF(e,a);yield*duWind(e,i?.52:.66,s,(k,dt)=>{duAn(e,'atk',k*3.9);if(k>.5)move(e,Math.cos(a)*2.6*dt,Math.sin(a)*2.6*dt,.4)});SN.atk();duCut(e,s,'#d8fff0');duHit(e,(x,y)=>duIn(s,x,y,0),1);yield*duW(.24,k=>duAn(e,'atk',4+k*3.9))}},
  *cage(e){const g_=rnd(0,TAU),x=P.x,y=P.y;duF(e,duA(e));SN.boom();vox(e.k,2);for(let i=0;i<10;i++){const q=g_+i*TAU/12;duTel(e,x+Math.cos(q)*2.3,y+Math.sin(q)*2.3,.74,.8/thRl(),.9,KPC,'bone')}duTel(e,x,y,1.6,1.65/thRl(),1.3,KPC,'bone');yield*duWind(e,.7,null,k=>duAn(e,'cast',k*4.9));yield*duW(.6,k=>duAn(e,'cast',5+k*2.6))},
  *hands(e){duF(e,duA(e));for(let i=0;i<(e.ph?8:6);i++){SN.boom();duTel(e,P.x+(P.mv?P.lx*.8:0),P.y+(P.mv?P.ly*.8:0),1.1,.72/thRl(),.95,KPC,'bone');yield*duW(.3,()=>duAn(e,'cast',3+(T*7|0)%3))}yield*duW(.3,k=>duAn(e,'cast',5+k*2.6))},
  *spears(e){duF(e,duA(e));for(let k=0;k<3;k++){const w=rnd(0,TAU),X=P.x,Y=P.y;SN.boom();for(let i=-6;i<7;i++)duTel(e,X+Math.cos(w)*i,Y+Math.sin(w)*i,.62,.85/thRl(),.9,KPC,'bone');yield*duW(.5,()=>duAn(e,'cast',3+(T*7|0)%3))}yield*duW(.4,k=>duAn(e,'cast',5+k*2.6))}}};
