// Рухи й предмети: удари серіями, ковтки, кидки, уламки, речі, що летять дугою.
const xAn=(a,t,lk)=>{if(P)P.xa={a,t,m:t,lk}};// lk: доки рух не скінчиться, герой не слухає керування
// три різні удари поспіль; хто б'є рідше, починає серію спочатку
function plAn(an,K,id){const c=S.p.cls;
 if(!K){if(c=='ama'&&!P.form)return an;if(T-(P.cbt||-9)>1.2)P.cb=0;P.cbt=T;const n=P.cb=(P.cb||0)+1;return isMel()?['atk','atk2','slam'][(n-1)%3]:n%2?'atk':'atk2'}
 if(K.k=='melee')return(K.kb||0)>3||(K.w||0)>4?'slam':(P.cb=(P.cb||0)+1)%2?'atk2':'atk';
 if(K.k=='buff')return'shout';if(K.k=='leap'||K.k=='charge')return'slam';
 if(K.k=='bolt'&&['spin','spear','bomb','axe','star','ham'].includes(SHP[id]))return'thr';if(K.k=='sum'&&K.tur)return'thr';return an}
/* --- уламки, сліди, речі в польоті --- */
function shards(x,y,cs,n,z,v){if(calm)n=n/3|0;for(let i=0;i<n&&fx.length<300;i++){const a=rnd(0,TAU),w=rnd(.8,v||3.4);fx.push({k:'sd',x,y,z:rnd(4,22),vx:Math.cos(a)*w,vy:Math.sin(a)*w,vz:rnd(60,170),r:rnd(0,6),vr:rnd(-14,14),w:rnd(z*.6,z*1.7),h:rnd(1.4,z*.7),c:cs[i%cs.length],t:rnd(.9,1.6),m:1})}}
function flyIn(d){if(DEMO||!P||fx.length>260)return;let im=null;if(d.k=='item'){im=d.i.im||ITI(d.i)}else if(d.k=='gem')im=gCan(d.g.k);fx.push({k:'fy',x:d.x,y:d.y,im,w:d.k=='gem'?12:0,c:d.k=='item'?rcl(d.i):d.k=='gem'?GEM[d.g.k].c:'#ffd95e',t:.3,m:.3});if(!P.mv&&P.at<=0)xAn('pick',.34)}
// викинути річ із сумки: герой жбурляє її вбік
function tossOut(o){const x=P.x,y=P.y,w=toWorld(In.mx,In.my),a=Math.atan2(w[1]-y,w[0]-x);let X=x,Y=y;for(let r=2.4;r>.4;r-=.3)if(!sol(x+Math.cos(a)*r,y+Math.sin(a)*r)&&los(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r)){X=x+Math.cos(a)*r;Y=y+Math.sin(a)*r;break}drop(o,X,Y);o.x0=x;o.y0=y;o.t=-.12;P.dir=dirOf(Math.cos(a),Math.sin(a));xAn('thr',.42);SN.roll()}
const FLT=.52;
function fxStep(dt){for(const f of fx){if(f.k=='sd'||f.k=='bt'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=430*dt;f.r+=(f.vr||13)*dt;if(f.z<0){if(f.k=='bt'){f.t=0;shards(f.x,f.y,[f.c,'#dfe8f0','#9ab0c0'],7,2.4,2);puff(f.x,f.y,f.c,5,1.4,6);continue}f.z=0;f.vz=Math.abs(f.vz)>50?-f.vz*.42:0;f.vx*=.5;f.vy*=.5;f.vr*=.4}}}
 for(const d of dr){if(d.bk||d.t<FLT||d.k=='gold')continue;d.bk=1;puff(d.x,d.y,'#7a6a56',4,1.2,5);if(d.k=='item'&&d.i.r>1){const c=RAR[d.i.r][1];ring(d.x,d.y,1.3,c,.45);shards(d.x,d.y,[c,'#fff'],6,2,2)}}
 for(const e of es)if(e.ri>0){e.ri-=dt;if(!calm&&Math.random()<.5)puff(e.x,e.y,M.n?'#5a5248':'#4a3a26',2,2,6)}}
const panAn=dt=>{fxStep(dt);for(const d of dr)d.t+=dt;if(P.xa)P.xa.t-=dt};
const stepA=step;step=function(dt){stepA(dt);if(!P)return;fxStep(dt);if(P.xa&&P.xa.t>0){P.xa.t-=dt;if(P.mv||P.at>0||P.roll>0)P.xa.t=0}
 // курява з-під ніг
 if(P.mv&&P.hp>0&&!calm&&!P.leap){const s=(P.fr|0)%8;if(s!=P.fs){P.fs=s;if(s==1||s==5)puff(P.x-P.lx*.2,P.y-P.ly*.2,M.n==1?'#5a6a70':M.n?'#5e5654':'#5a4c38',2,.8,3)}}
 escTick(dt)};
const FXD={
 sd(f,a,b){g.globalAlpha=Math.min(1,f.t*3);g.fillStyle='rgba(0,0,0,.4)';if(f.z>2)g.fillRect(a-1|0,b|0,3,1);g.save();g.translate(a|0,b-f.z|0);g.rotate(f.r);g.fillStyle=f.c;g.fillRect(-f.w/2,-f.h/2,f.w,f.h);g.restore();g.globalAlpha=1},
 bt(f,a,b){g.save();g.translate(a|0,b-f.z|0);g.rotate(f.r);g.fillStyle='#0a0808';g.fillRect(-4,-5,8,10);g.fillStyle=f.c;g.fillRect(-3,-2,6,6);g.fillStyle='#dfe8f0';g.fillRect(-1,-5,3,3);g.fillRect(-2,-1,1,3);g.restore()},
 fy(f,a,b,lit){const k=1-f.t/f.m,[p,q]=iso(P.x,P.y),X=mix(a,p,k),Y=mix(b-8,q-26,k)-Math.sin(k*PI)*22,s=1-k*.6;if(f.im){const w=(f.w||f.im.w)*s,h=(f.w||f.im.h)*s;if(f.w||f.im.complete){g.save();g.translate(X|0,Y|0);g.rotate(k*5);g.drawImage(f.im,-w/2,-h/2,w,h);g.restore()}}for(let i=1;i<5;i++){const u=Math.max(0,k-i*.07);g.globalAlpha=.7-i*.14;g.fillStyle=f.c;g.fillRect(mix(a,p,u)|0,mix(b-8,q-26,u)-Math.sin(u*PI)*22|0,3,3)}g.globalAlpha=1;lit(X,Y,40,f.c)},
 // ланцюг Тюремника
 ch(f,a,b,lit){const o=f.o,[p,q]=iso(o.x,o.y),n=Math.max(4,Math.hypot(p-a,q-b)/7|0),k=1-f.t/f.m,u1=Math.min(1,k*5);for(let i=0;i<=n*u1;i++){const u=i/n,X=mix(p,a,u),Y=mix(q-34,b-22,u)+Math.sin(u*PI)*10*(1-k);g.fillStyle='#08070a';g.fillRect(X-3|0,Y-2|0,7,5);g.fillStyle=i%2?'#a8b0bc':'#5a606c';g.fillRect(X-2|0,Y-1|0,i%2?5:3,i%2?2:3)}lit(a,b-20,50,'#ff5030')},
 // ґрати, що падають зверху
 gt(f,a,b,lit){const k=1-f.t/f.m,z=Math.max(0,1-k*9)*190;g.save();g.translate(a|0,b-z|0);for(let i=-4;i<5;i++){const x=i*11,y=f.s*i*5.5;g.fillStyle='#060508';g.fillRect(x-3,y-92,7,96);g.fillStyle='#6a707c';g.fillRect(x-2,y-92,3,94);g.fillStyle='#b8c0cc';g.fillRect(x-2,y-92,1,94);g.fillStyle='#d8dce4';g.fillRect(x-1,y+2,2,4)}for(const h of[-80,-48,-16])for(let i=-4;i<4;i++){g.fillStyle='#060508';g.fillRect(i*11,h+f.s*i*5.5,12,6);g.fillStyle='#7a808c';g.fillRect(i*11,h+1+f.s*i*5.5,12,3)}g.restore();lit(a,b-40,90,'#c0503a')}};
/* --- речі на землі --- */
function dropDraw(e,lit){const u=clamp(e.t/FLT,0,1),x=mix(e.x0==null?e.x:e.x0,e.x,e.t<FLT?u:1),y=mix(e.y0==null?e.y:e.y0,e.y,e.t<FLT?u:1),[a,b]=iso(e.t<FLT?x:e.x,e.t<FLT?y:e.y),fl=e.t<FLT,q=(e.t-FLT)/.24,h=fl?Math.sin(u*PI)*40+(1-u)*14:q<1?Math.sin(q*PI)*8:0,r=fl?(1-u)*e.r0*2.4:0,dn=!fl;if(e.t<0)return;
 if(h>1){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(a-5|0,b-1|0,10,3)}
 const put=(im,w,H,oy)=>{if(!r){g.drawImage(im,a-w/2|0,b-oy-h|0,w,H);return}g.save();g.translate(a|0,b-oy+H/2-h|0);g.rotate(r);g.drawImage(im,-w/2,-H/2,w,H);g.restore()};
 if(e.k=='gem'){const c=GEM[e.g.k].c;put(gCan(e.g.k),12,12,13);lit(a,b-6-h,dn?26:44,c);if(dn){glint(a,b-9,e,'#fff');labels.push({x:a,y:b-16,s:GEM[e.g.k].n,c,d:e})}return}
 if(e.k=='dsg'){gemBig(e,a,b,h,lit);return}
 if(e.k=='item'){const im=e.i.im||(e.i.im=null,ITI(e.i)),c=RAR[e.i.r]&&(e.i.set>2?rcl(e.i):RAR[e.i.r][1]);if(e.i.r>1){if(fl)for(let i=0;i<3&&!calm;i++){g.fillStyle=c;g.globalAlpha=.6-i*.18;g.fillRect(a+rnd(-7,7)|0,b-h-8+rnd(-7,7)|0,3,3)}else{const G=Math.min(1,(e.t-FLT)*2.4),H=(e.i.r>2?120:74)*G;for(let z=0;z<H;z+=3){g.globalAlpha=(1-z/H)*(.34+Math.sin(T*4+z*.1)*.07);g.fillStyle=c;g.fillRect(a-3|0,b-z|0,6,3);g.fillStyle='#fff';g.fillRect(a-1|0,b-z|0,2,3)}lit(a,b-20,70*G,c);for(let i=0;i<4;i++){const p=(T*.6+i/4)%1;g.globalAlpha=1-p;g.fillStyle=c;g.fillRect(a+Math.sin(i*2.6+T*2)*9|0,b-p*46|0,2,2)}}g.globalAlpha=1}
  if(im)put(im,im.w,im.h,im.h*.75);if(e.i.r>1)lit(a,b-6-h,34,c);if(dn){if(e.i.r>0)glint(a,b-im.h*.4,e,'#fff');labels.push({x:a,y:b-Math.max(18,im.h*.75+5),s:nm(e.i),c:rcl(e.i),d:e})}return}
 if(e.k=='gold'&&e.t<.75){for(let i=0;i<6;i++){const w=i*TAU/6+(e.r0||1),z=clamp(e.t/(.42+i*.05),0,1),q=clamp((e.t-(.42+i*.05))/.14,0,1),X=mix(iso(e.x0,e.y0)[0],a,z)+Math.cos(w)*9*z,Y=mix(iso(e.x0,e.y0)[1],b,z)+Math.sin(w)*4*z-Math.sin(z*PI)*(26+i*4)-(q<1?Math.sin(q*PI)*4:0),s=Math.abs(Math.sin(e.t*16+i));g.fillStyle='#4a3208';g.fillRect(X-2|0,Y-2|0,5,4);g.fillStyle=s>.5?'#ffe680':'#c89020';g.fillRect(X-s*2|0,Y-2|0,1+s*3|0,3)}lit(a,b-10,34,'#ffd060');return}
 const im=ob(e.k);g.drawImage(im,a-im.width/2|0,b-im.oy-h|0);if(e.k=='gold')glint(a,b-5,e,'#fff8d0')}
// блимання на речі, раз на кілька секунд у кожної свій час
function glint(a,b,e,c){const t=(T*.55+(e.r0||0)*3.1)%1;if(t>.16)return;const k=Math.sin(t/.16*PI)*5|0,x=a+(e.r0>0?4:-4)|0;g.fillStyle=c;g.fillRect(x-k,b|0,k*2+1,1);g.fillRect(x,b-k|0,1,k*2+1);g.fillRect(x-1,b-1|0,3,3)}
// скриня: здригається, кришка відлітає, зсередини б'є світло
function chestDraw(e,a,b,put,lit){const op=S.a.ch.includes(e.i),t=e.ot!=null?T-e.ot:9;if(!op){put(ob('chest'));glint(a+4,b-12,{r0:e.i+1.3},'#ffe9a0');if(Math.hypot(e.x-P.x,e.y-P.y)<11){const nr=near==e;labels.push({x:a,y:b-36,s:nr?'Скриня: натисни, щоб відкрити':'Скриня',c:nr?'#fff0c0':'#ffd870',o:e});if(nr)ell(e.x,e.y,.9+Math.sin(T*5)*.05,'#ffd860',1.5)}return}if(t<.12){put(ob('chest'),t*40);return}put(ob('open'),t<.34?Math.sin((t-.12)/.22*PI)*5:0);if(!e.op1&&t<1){e.op1=1;shards(e.x,e.y,['#ffd860','#c8a040','#6b4828'],calm?4:12,2.4,2.6);ring(e.x,e.y,1.7,'#ffd860',.5)}if(t<1.8){const k=1-t/1.8,H=86*k;for(let z=0;z<H;z+=2){const w=5+z*.2;g.globalAlpha=(1-z/H)*.42*k;g.fillStyle=z%4?'#ffe08a':'#fff4c8';g.fillRect(a-w|0,b-14-z|0,w*2|0,2)}g.globalAlpha=1;lit(a,b-22,130*k,'#ffd070')}}
// люди в таборі зайняті справами
function npcAn(e){const id=[(T*2.6+e.x|0)%4],s=T+e.x*1.7;if(calm)return['idle',id[0]];
 if(e.n=='smith'){const t=s%1.25,i=clamp(t/.8*8|0,0,7);if(t<.8){if(i==5&&e.hk!=(s/1.25|0)){e.hk=s/1.25|0;shards(e.x+.55,e.y+.35,['#ffd860','#ff8a2a','#fff4c0'],5,1.8,2.2)}return['slam',i]}}
 if(e.n=='capt'){const t=s%3.6;if(t<.6)return['atk',t/.6*8|0];if(t<1.2)return['atk2',(t-.6)/.6*8|0]}
 if(e.n=='heal'||e.n=='eld'){const t=s%6;if(t<1.1){if(e.n=='heal'&&Math.random()<.12)fx.push({k:'p',x:e.x+rnd(-.4,.4),y:e.y+rnd(-.4,.4),z:36,vx:0,vy:0,vz:60,c:'#7affb0',t:.6,b:2});return['cast',Math.min(6,t/1.1*7|0)]}}
 if(e.n=='chron'){const t=s%5;if(t<.9)return['pick',Math.min(5,t/.9*6|0)]}
 return['idle',id[0]]}
/* --- самоцвіт, що випадає з боса --- */
let GBC=null;function gemBig(e,a,b,h,lit){const w=T*2.2,c=['#ff5a78','#7ac0ff','#ffd860','#a0e060','#c080ff'][(T*1.5|0)%5],y=b-22-h-(e.t>FLT?Math.sin(T*2.4)*4:0),R=11;if(e.t>FLT){for(let z=0;z<150;z+=3){g.globalAlpha=(1-z/150)*.4;g.fillStyle=c;g.fillRect(a-5|0,b-z|0,10,3);g.fillStyle='#fff';g.fillRect(a-1|0,b-z|0,3,3)}g.globalAlpha=1;ell(e.x,e.y,1+Math.sin(T*3)*.1,c,2);if(!calm&&Math.random()<.4)fx.push({k:'p',x:e.x+rnd(-.7,.7),y:e.y+rnd(-.7,.7),z:4,vx:0,vy:0,vz:110,c,t:.7,b:2})}
 for(let i=0;i<6;i++){const p=w+i*TAU/6,q=p+TAU/6,m=Math.sin((p+q)/2);if(m<-.2)continue;const X=a+Math.cos(p)*R*.8,Z=a+Math.cos(q)*R*.8;for(const[t,l]of[[-R*1.3,.75],[R*1.5,.45]]){g.fillStyle=hexL(c,l+m*.4);g.beginPath();g.moveTo(X,y);g.lineTo(Z,y);g.lineTo(a,y+t);g.fill()}}g.fillStyle='#fff';g.fillRect(a-3|0,y-6|0,2,2);lit(a,y,120,c);if(e.t>FLT)labels.push({x:a,y:b-46,s:HRT[S.a.n],c:'#fff0c0',d:e})}
const hexL=(c,l)=>'rgb('+hx(c).map(v=>Math.min(255,v*l*1.3)|0).join()+')';
function gemTake(d){d.x=NaN;SN.know();flash=.35;ring(P.x,P.y,3,'#fff',.6);xAn('shout',.6);const n=Math.min(4,(S.p.rn||1)+1);later(.6,()=>{if(P&&P.hp>0&&mode=='play'&&ringNeed()>(S.p.rn||1))shadeGive(n)})}
setInterval(()=>{if(!S||!P||DEMO||mode!='play'||P.hp<=0)return;const d=dr.find(d=>d.k=='dsg'&&d.t>.7&&Math.hypot(d.x-P.x,d.y-P.y)<1.3);if(d)gemTake(d)},120);
const grabA=grab;grab=function(d){if(d.k=='dsg')return gemTake(d);if(d.t<FLT&&!self.BOT)return;return grabA(d)};
/* --- утеча, якої немає: Тюремник відпускає лише на словах --- */
function escAsk(e){S.a.esc=1;save();tkOpen({nf:1,sp:'knig',nm:'Тюремник',vx:'king',l:[['b','Стій. Ти вже ледве дихаєш.'],['b','Я сторожу це місце сто років і втомився від крику. Двері за твоєю спиною відчинені.'],['b','Іди. Я відвернуся.']],bt:[['Втекти',()=>{TK=null;show('play');P.esc={t:0,e,p:0};P.goal=null}],['Лишитися й битися',()=>{TK=null;show('play');say(e,'Дурний. Зате чесний.','#ffb0a0',2.6);P.hp=Math.min(sf.life,P.hp+sf.life*.4);P.inv=1;buff=Math.max(buff,20);xAn('shout',.6);ring(P.x,P.y,3,'#ffd95e',.6);fx.push({k:'u',x:P.x,y:P.y,c:'#ffd95e',t:.8,m:.8,s:1.6});SN.lvl();note('Ти не відступив: здоров’я повернулося, а удари стали сильнішими.','#ffd95e')}]]})}
function escTick(dt){if(self.BOT||DEMO)return;const X=P.esc;if(!X){if(S.tw||S.a.n!=2||S.a.esc||P.hp<=0||mode!='play'||P.hp>sf.life*.38||P.leap||P.chg||P.roll>0)return;const e=es.find(e=>e.id=='warden'&&e.hp>0&&e.st!='idle'&&Math.hypot(e.x-P.x,e.y-P.y)<9);if(e)escAsk(e);return}
 if(P.hp<=0){P.esc=null;In.wv=null;return}X.t+=dt;P.inv=.3;fx=fx.filter(f=>f.k!='t'||f.o!=P);pr_=pr_.filter(b=>b.me);tel=[];for(const e of es)if(e.hp>0&&Math.hypot(e.x-P.x,e.y-P.y)<16){e.fz=0;e.sn=Math.max(e.sn,.2);e.act=null}const E=X.e;
 if(X.p==0){let a=Math.atan2(P.y-E.y,P.x-E.x),v=null;for(const q of[0,.5,-.5,1,-1,1.6,-1.6])if(!sol(P.x+Math.cos(a+q)*1.3,P.y+Math.sin(a+q)*1.3)){v=[Math.cos(a+q),Math.sin(a+q)];break}In.wv=v;if(X.t>1.15||!v){X.p=1;X.t=0;In.wv=null;const w=v||[Math.cos(a),Math.sin(a)];fx.push({k:'gt',x:P.x+w[0]*1.3,y:P.y+w[1]*1.3,s:w[0]*w[1]>0||Math.abs(w[0])>Math.abs(w[1])?-1:1,t:6,m:6});shake=.7;SN.boom();puff(P.x+w[0],P.y+w[1],'#8a8078',16,3,10);xAn('hurt',.5)}}
 else if(X.p==1){In.wv=null;P.goal=null;P.mv=0;if(X.t>.7&&!X.a){X.a=1;E.dir=dirOf(P.x-E.x,P.y-E.y);P.dir=dirOf(E.x-P.x,E.y-P.y);say(E,'Ти нікуди не йдеш.','#ff8a7a',2.2);vox('king',5)}if(X.t>1.9&&!X.b){X.b=1;fx.push({k:'ch',x:P.x,y:P.y,o:E,t:3,m:3});X.c=fx[fx.length-1];SN.hit();shake=.3;xAn('hurt',1)}if(X.b){const d=Math.hypot(E.x-P.x,E.y-P.y);if(d>1.3&&X.t>2.2){move(P,(E.x-P.x)/d*6*dt,(E.y-P.y)/d*6*dt,.27)}X.c.x=P.x;X.c.y=P.y;if(X.t>3.1&&!X.d){X.d=1;say(E,'Ти лишаєшся тут.','#ff8a7a',3)}if(X.t>3.6&&!X.f){X.f=1;E.st='wind';E.t=E.wm=.5;E.sn=0}if(X.t>4.1){fx.push({k:'x',x:P.x,y:P.y,r:2,c:'#ff4030',t:.5,m:.5});shake=.6;flash=.4;SN.boom();P.esc=null;P.hp=0;P.trap=1;puff(P.x,P.y,'#7a1016',34,4);deadT=2.2;SN.die()}}}}
const ctlA=control;control=function(){if(P.esc){In.f=false;In.r=In.l=0;In.d=-1;In.fb=0;In.qb=null;return P.esc.p==0?In.wv:null}return ctlA()};
const diedA=died;died=function(){const t=P&&P.trap;diedA();if(t)$('mt').textContent='Ти лишився тут'};
/* --- портрети в розмовах --- */
const FCE={};function face(k){if(FCE[k])return FCE[k];const[sh,,L]=LOOK[k],big=['treant','boner','rotking'].includes(sh),s=big?92:140,n=90,pr=SH[sh]({...L,wp:0,sh:0,dual:0,wing:0},'idle',.25),h=pr.hd,C=(a,b,r,R,c,e)=>pr.push([[a[0],h[1]+a[1],h[2]+a[2]],[b[0],h[1]+b[1],h[2]+b[2]],r,R,c,0,e?1:0]);
 // обличчя зблизька: білки, брови, ніс і рот
 if(sh=='human'&&!L.bone&&L.he!='skull'&&!L.snout){const bw=L.beard||L.hc||'#2a1a12';for(const q of[-1,1]){if(!L.eye){C([q*.043,.114,.004],[q*.05,.111,.004],.021,.019,'#d8d0c0');C([q*.043,.131,.003],[q*.043,.132,.003],.0115,.0115,k=='spir'?'#eaffff':'#22160e',k=='spir')}C([q*.02,.126,.034],[q*.072,.108,.043],.01,.008,bw)}C([0,.122,.004],[0,.146,-.032],.012,.019,L.skin);if(!L.beard)C([-.026,.114,-.068],[.026,.114,-.068],.009,.009,'#5e2620')}
 const c=render(pr,PI/2*.74,n,n+130,n/2,n/2+(h[2]*.94-(big?.02:.14))*s,s,{}),o=cnv(n,n),x=o.getContext('2d'),G=x.createRadialGradient(n*.42,n*.36,4,n/2,n/2,n*.72);G.addColorStop(0,big?'#4a1c20':'#4a3c34');G.addColorStop(1,'#0c0a0c');x.fillStyle=G;x.fillRect(0,0,n,n);x.drawImage(c,0,0);return FCE[k]=o.toDataURL()}
