// Після короля: зал наприкінці світу. Герой у ланцюгах, перед ним той, від кого гниє світ.
LOOK.god=['rotking',82,{b:1.35,skin:'#2c5aa0',cl:'#0e1a38',cm:.6,ar:'#1a3468',am:1,leg:'#0e1a38',lm:.7,boot:'#0a1228',gl:'#1c3a74',gm:1,skirt:'#10204a',he:'hair',hc:'#bfe4ff',long:1,beard:'#bfe4ff',wp:'sword',wl:1.5,wc:'#7ad4ff',pau:'#2a4c8c',spk:'#a8e0ff',cape:'#0a1430',eye:'#c8f4ff',r3:'#1c4aa0',r1:'#2a90ff',r2:'#c0ecff',horn:'#8ab8e0'}];VX.god=[48,.1,.6,.15,.42];
let GS=null,XB=null;const GHR=[57.5,57.5],GGD=[53.9,53.9],GPL=[[55.1,59.5],[59.5,55.1]];
function genGod(){const r=rng(666),g=new Uint8Array(N*N),wl=new Uint8Array(N*N),vf=new Uint8Array(N*N),obj=[],dec=[],C=56;for(let y=-15;y<=15;y++)for(let x=-15;x<=15;x++){const a=Math.atan2(y,x);if(Math.hypot(x,y)<9.4+Math.sin(a*5)*1.1+Math.sin(a*3+2)*.9)g[(C+y)*N+C+x]=1}for(const[X,Y,q]of[[-14,5,1.8],[6,-14,2],[14,6,1.7],[4,14,2.2],[-13,-9,1.6]])for(let y=-3;y<4;y++)for(let x=-3;x<4;x++)if(Math.hypot(x,y)<q)g[(C+Y+y)*N+C+X+x]=1;
 for(let i=0;i<N*N;i++)vf[i]=r()*6|0;obj.push({k:'god',x:GGD[0],y:GGD[1]});for(const[x,y]of[[-7,0],[0,-7],[-5.6,-4],[-4,-5.6]]){const k=(C+Math.round(y))*N+C+Math.round(x);g[k]=0;wl[k]=4;obj.push({k:'prop',im:'colm',x:C+x+.5,y:C+y+.5})}for(const[x,y]of GPL)obj.push({k:'prop',im:'colm',x,y,ch:1});for(const[x,y]of[[-6,3],[3,-6],[7,1],[1,7]])obj.push({k:'braz',x:C+x,y:C+y,c:1});
 for(let k=0;k<60;k++){const a=r()*TAU,d=2+r()*7;dec.push([C+.5+Math.cos(a)*d,C+.5+Math.sin(a)*d,r()<.5?'rub':'bones',r()*3|0])}return{n:1,town:1,abs:1,g,rooms:[],obj,mobs:[],vf,wl,lights:[],dec,start:{x:GHR[0],y:GHR[1]-1.3},ex:{x:C,y:C},car:0}}
const gtG=genTown;genTown=function(){return S.tw==6?genGod():gtG()};QNR.god=.01;
const enG=enter;enter=function(){GS=null;XB=null;document.body.classList.remove('gd');const r=enG.apply(this,arguments);if(S.tw==6){P.x=GHR[0];P.y=GHR[1];P.dir=dirOf(-1,-1);banner=null;fx=[];document.body.classList.add('gd');GS={st:0,t:0};flash=1.2;xAn('wake',2.6);kdDrone(36,5,.24)}return r};
// вибух у тронній залі
function godGo(){if(XB||S.a.gd||self.BOT)return;XB={t:0};P.goal=null;P.mv=0;banner=null;pr_=[];tel=[];document.body.classList.add('kd');kdDrone(50,3,.24);kdSnd(80,3200,2,.3)}
const gOn=(O,k,t,f)=>{if(O.t>=t&&!O[k]){O[k]=1;f()}},gMe=()=>FEM.includes(S.p.cls),gSay=(x,t)=>say(P,x,'#e8f2ff',t||2.2);
const gLoot=()=>{for(const d of[...dr]){if(d.k=='gold')S.p.gold+=d.v;else if(d.k=='item'){if(!put(d.i))S.p.gold+=gp(d.i)}else if(d.k=='gem')put(gemItem(d.g))}dr=[]};
const stG=step;step=function(dt){stG(dt);if(!P||DEMO||mode!='play')return;
 if(XB){const O=XB;O.t+=dt;P.inv=1;P.goal=null;P.mv=0;if(Math.random()<.8){const a=rnd(0,TAU),r=rnd(4,9);fx.push({k:'kw',x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,X:P.x-1.5,Y:P.y-1.5,z:rnd(0,60),t:.6,m:.6,c:pick(['#7ad4ff','#fff','#3a78e0']),w:rnd(2,6)})}shake=Math.max(shake,.1+O.t*.12);gOn(O,'a',.2,()=>{gLoot();gSay('Щось не так...',1.5)});gOn(O,'s',.9,()=>xAn('hurt',.5));for(let i=0;i<6;i++)gOn(O,'x'+i,1+i*.16,()=>{const a=rnd(0,TAU),r=rnd(1,4),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;fx.push({k:'x',x,y,r:rnd(1.6,3),c:'#6ab8ff',t:.5,m:.5});SN.boom();puff(x,y,'#a8d8ff',10,4,20)});gOn(O,'z',2,()=>{flash=1.6;shake=1;SN.boom();fx.push({k:'x',x:P.x,y:P.y,r:9,c:'#c8ecff',t:.7,m:.7})});
  if(O.t>2.35){XB=null;document.body.classList.remove('kd');S.tw=6;S.a.ret=null;enter();save()}return}
 if(!GS||S.tw!=6)return;const O=GS;O.t+=dt;P.x=GHR[0];P.y=GHR[1];P.inv=1;P.goal=null;P.mv=0;
 if(O.st==0){if(O.t>2.6)gBound();gOn(O,'a',1.9,()=>{O.eye=T;vox('god',4);shake=.25});gOn(O,'b',2.7,()=>gSay('Що?.. Ланцюги?',1.6));gOn(O,'c',3.7,()=>{O.up=T;flash=.5;shake=.6;SN.boom();kdDrone(41,4,.22);ring(GGD[0],GGD[1],5,'#4aa8ff',.9)});if(O.t>5.4)gTalk1()}
 else if(O.st==1||O.st==3){gBound();if(O.t>.15&&!TK)O.st==1?gCurse():gLeave()}
 else if(O.st==2){gBound();const t=O.t;gOn(O,'a',.1,()=>{vox('god',9);say({x:GGD[0],y:GGD[1]-.1},'Гний вічно.','#7ad4ff',2.6);kdSnd(200,1800,3,.24)});
  if(t>.5&&t<3.5)for(let i=0;i<(calm?1:4)&&fx.length<290;i++)fx.push({k:'kw',x:GGD[0]+rnd(-1,1),y:GGD[1]+rnd(-1,1),X:P.x,Y:P.y,z:rnd(60,120),t:.55,m:.55,c:pick(['#4aa8ff','#a8f040','#c8ecff','#2a4c8c','#7ac020']),w:rnd(3,8)});if(t>1&&t<3.6){shake=Math.max(shake,.08+t*.05);P.xa={a:'hurt',t:.3,m:.6}}gOn(O,'b',1.4,()=>gSay('А-а-а!',1.2));
  gOn(O,'c',3.6,()=>{flash=.9;shake=.8;SN.boom();S.p.crs=1;ring(P.x,P.y,3.4,'#a8f040',.7);fx.push({k:'u',x:P.x,y:P.y,c:'#7ac020',t:1.4,m:1.4,s:2.4})});gOn(O,'d',4.7,()=>{SN.ice();shards(P.x,P.y,['#a8f040','#4a7a20','#c8ecff'],calm?6:22,4,5);ring(P.x,P.y,2,'#fff',.4)});gOn(O,'e',5.5,()=>gSay('...І це все?',1.8));if(t>7.4)gTalk2()}
 else if(O.st==4){const t=O.t;if(t<2.6)gBound();gOn(O,'a',.1,()=>{O.go=T;vox('god',5);kdSnd(1800,120,2,.2)});if(t<2)for(let i=0;i<2;i++)puff(GGD[0]+rnd(-1,1),GGD[1]+rnd(-1,1),pick(['#4aa8ff','#c8ecff','#1a3468']),2,2,90);
  gOn(O,'b',2.6,()=>{O.fr=1;SN.boom();SN.hit();shake=.7;for(const[x,y]of GPL)shards(x,y,['#8a94a8','#5a6478'],8,4,4);shards(P.x,P.y,['#8a94a8','#5a6478'],12,4,4)});gOn(O,'c',3,()=>gSay('Побачимося.',1.2));
  if(t>4){GS=null;document.body.classList.remove('gd');S.a.gd=1;PK={t:PE[4]-.02,o:{x:P.x-.5,y:P.y-.5},x:P.x,y:P.y,a:1,b:1,c:1,d:1,e:1,f:1};flash=1.2;shake=.9;SN.boom();document.body.classList.add('kd')}}};
const gBound=()=>{P.dir=dirOf(-1,-1);if(!P.xa||P.xa.a!='hurt')P.xa={a:'shout',t:.36,m:.6}};
const gTk=(l,bt,nm)=>{GS.t=0;tkOpen({sp:'god',nm:nm||'???',vx:'god',l,bt})},gEnd=f=>()=>{TK=null;show('play');f()};
function gTalk1(){GS.st=1;gTk([['h','Де я? Чому я не можу поворухнутися?'],['b','Не смикайся. Ці ланцюги тримали й сильніших за тебе.'],['b',gMe()?'Ти дуже далеко зайшла.':'Ти дуже далеко зайшов.'],['b',gMe()?'Ти повинна померти.':'Ти повинен померти.',1]],[['Хто ти?',()=>{TK=null;show('play');GS.st=1;gTk([['b','Той, від кого гниє твій світ.'],['b','Знати більше тобі вже не треба.']],[['Відпусти мене',gEnd(gCurse)]])}],['Відпусти мене',gEnd(gCurse)]])}
function gCurse(){for(const k of['a','b','c','d','e'])GS[k]=0;GS.st=2;GS.t=0}
function gTalk2(){for(const k of['a','b','c','d','e'])GS[k]=0;GS.st=3;gTk([['b','Що? Ти маєш гнити. Усі гниють.'],['h','А я нічого не відчуваю.'],['b',gMe()?'Ти хто така?':'Ти хто такий?',1],['b','...Дивно. Моє прокляття на тебе не діє.'],['b','Ну гаразд. Бувай.'],['b','Сподіваюся, ти помреш дорогою до мене.'],['h','Не дочекаєшся.']],[['Як тебе звати?',()=>{TK=null;show('play');GS.st=3;gTk([['b','Пустодраг. Запам’ятай, як звати твою смерть.'],['b','Ти не виживеш.',1]],[['Подивимося',gEnd(gLeave)]],'Пустодраг')}]])}
function gLeave(){for(const k of['a','b','c','d','e'])GS[k]=0;GS.st=4;GS.t=0}
const ctG=control;control=function(){if(XB||GS){In.f=false;In.r=In.l=0;In.d=-1;In.fb=0;In.qb=null;return null}return ctG()};
/* --- малюнок: велетень у синьому вогні й ланцюги --- */
const qdG=qDraw;qDraw=function(e,a,b,put,lit){if(e.k!='god')return qdG(e,a,b,put,lit);const O=GS;if(!O)return 1;const up=O.up?Math.min(1,(T-O.up)/.7):0,go=O.go?clamp((T-O.go)/2.2,0,1):0,al=up*(1-go),br=Math.sin(T*1.3)*2,yy=b-go*30;
 g.save();g.globalCompositeOperation='lighter';if(up)for(let i=0;i<13;i++){const x=a+(i-6)*17,h=(120+Math.sin(T*3+i*1.7)*30+hash(i,2)*60)*al,w=13+Math.sin(T*5+i)*3;for(const[k,c]of[[1,'#0c2a70'],[.66,'#2a70e0'],[.34,'#a8e4ff']]){g.globalAlpha=.34*al;g.fillStyle=c;g.beginPath();g.moveTo(x-w*k,b+4);g.quadraticCurveTo(x-w*k+Math.sin(T*6+i)*6,b-h*k*.5,x+Math.sin(T*4+i)*9,b-h*k);g.quadraticCurveTo(x+w*k,b-h*k*.5,x+w*k,b+4);g.fill()}}g.restore();lit(a,b-80,260*al+20,'#4a9aff');lit(a,b-30,120*al+10,'#a8e4ff');
 if(al>0){const cu=O.st==2&&O.t<4.4,im=frame('god',cu?'cast':'idle',cu?Math.min(6,O.t*4|0):(T*7|0)%8,1);g.globalAlpha=al;g.drawImage(im,a-im.width/2|0,yy-im.oy+br*.5|0);g.globalAlpha=1}
 // очі світяться ще до того, як видно його самого
 if(O.eye&&!go){const k=Math.min(1,(T-O.eye)/.5),h=yy-119;if(up<1)for(const s of[-1,1]){g.globalAlpha=k*(1-up);g.fillStyle='#c8f4ff';g.fillRect(a+s*4-2|0,h+14|0,4,3);lit(a+s*6,h+14,50*k,'#6ac8ff')}g.globalAlpha=1}
 return 1};
QNR.gch=.01;const qdH2=qDraw;qDraw=function(e,a,b,put,lit){if(e.k!='gch')return qdH2(e,a,b,put,lit);if(!GS||GS.fr||GS.st==0&&GS.t<2.2)return 1;const[p,r]=iso(P.x,P.y),j=GS.st==2?rnd(-1.5,1.5):0;GPL.forEach(([x,y],i)=>{const[c,d]=iso(x,y),s=i?1:-1,X0=c,Y0=d-58,X1=p+s*15,Y1=r-46+j,n=15;for(let k=0;k<=n;k++){const u=k/n,X=mix(X0,X1,u),Y=mix(Y0,Y1,u)+Math.sin(u*PI)*(9+Math.sin(T*2+i)*1.5);g.fillStyle='#05070c';g.fillRect(X-3|0,Y-3|0,k&1?7:5,k&1?5:7);g.fillStyle=k&1?'#9aa8c0':'#6a7890';g.fillRect(X-2|0,Y-2|0,k&1?5:3,k&1?3:5);g.fillStyle='#e0ecff';g.fillRect(X-2|0,Y-2|0,1,1)}g.fillStyle='#05070c';g.fillRect(X1-4|0,Y1-4|0,8,9);g.fillStyle='#7ad4ff';g.fillRect(X1-3|0,Y1-3|0,6,2);g.fillStyle='#8a98b0';g.fillRect(X1-3|0,Y1-1|0,6,4)});return 1};
const gg0=genGod;genGod=function(){const m=gg0();m.obj.push({k:'gch',x:GHR[0]+.2,y:GHR[1]+.2});return m};
/* --- зв'язка: король → вибух → він → дух --- */
const gWant=()=>!self.BOT&&S&&S.a&&S.a.n==2&&S.a.bd&&!S.a.gd;
const pkG=pkGo;pkGo=function(to){if(!to&&(S.tw==6||XB))return;if(!to&&gWant()){godGo();return}return pkG(to)};
const vcG=victory;victory=function(){vcG();if(gWant()&&S.tw==2)godGo()};
const bTG=bTalk;bTalk=function(){if(S.a.n==2&&S.a.gd&&!SHL.g){SHL.g=1;SHL[4]=[['b','Я встиг тебе впіймати. Він бачив тебе, а ти дихаєш.'],['h','Він наклав на мене прокляття. Я нічого не відчуваю.'],['b','І не відчуєш. Саме тому я чекав на тебе.'],...SHL[4]]}return bTG()};
const tpG=testP;testP=function(){tpG();const b=document.createElement('button');b.textContent='Сцена після короля';b.onclick=()=>{SN.ui();newArea(2);S.a.sh=[1,1,1];S.a.bd=1;S.done=1;S.tw=6;show('play');enter()};$('mb').children[0].after(b)};

// головного не видно в обличчя: лише голос і напис
const tkL0=talkL;talkL=function(){tkL0();const h=TK&&TK.sp=='god'&&TK.l[TK.i][0]=='b';$('talk').classList.toggle('nof',!!h)};
