// Дорога між місцями: дух відкриває портал, герой сам у нього стрибає. А між актами портал ламається.
let JG=null;QNR.jgt=2.4;const JT=[.35,1.05,1.75,2.2];// присів, розбіг, стрибок, портал зачинився
const qnW=qNear;qNear=function(o){return o.k=='jgt'?JG&&JG.st==1:qnW(o)};
// ice: портал на північ; f: що далі, коли герой уже в порталі
function jgOpen(sp,ice,f){if(!P||!M)return;if(JG){if(M.obj.includes(JG.o))return;JG=null}
 // місце шукаємо лише там, куди герой справді може дійти
 const F=new Int16Array(N*N).fill(-1);field(F,P.x,P.y,60);const ok=(x,y)=>!sol(x,y)&&!sol(x+.5,y+.5)&&!sol(x-.5,y-.5)&&F[(y|0)*N+(x|0)]>=0;let b=null,bd=1e9;for(let v=-7;v<=7;v+=.5)for(let u=-7;u<=7;u+=.5){const x=P.x+u,y=P.y+v,p=Math.hypot(u,v);if(p<1.9||p>7||!ok(x,y)||M.obj.some(o=>o!=sp&&!['seal','tp','jsky','drd'].includes(o.k)&&Math.hypot(o.x-x,o.y-y)<1.5))continue;const c=Math.abs(p-3)+Math.abs(Math.hypot(x-sp.x,y-sp.y)-2.6)*.7+(v>0?.4:0);if(c<bd){bd=c;b=[x,y]}}b=b||[P.x+.01,P.y-2];
 M.obj=M.obj.filter(o=>o.k!='tp');const o={k:'jgt',x:b[0],y:b[1],ice};M.obj.push(o);JG={o,sp,ice,f,st:0,t:0};kdDrone(58,2.6,.18);kdSnd(140,1900,2.1,.2);shake=.25;MB=null}
const jOnce=(k,t,f)=>{if(JG&&JG.t>=t&&!JG[k]){JG[k]=1;f()}},jC=()=>JG&&JG.o&&JG.o.ice==2&&S.a.n>7?['#3a0408','#d01c18','#ff6a50','#ffe0d8']:JG&&JG.o&&JG.o.ice==2?['#4a1206','#e8541a','#ffb060','#fff0d0']:JG&&(JG.ice||JG.o&&JG.o.ice)?['#0a2a5a','#2a80e0','#8ad8ff','#e8faff']:['#1c0a44','#6a38d8','#b890ff','#f4ecff'];
function jgJump(){if(!JG||JG.st!=1)return;JG.st=2;JG.t=0;JG.x=P.x;JG.y=P.y;P.goal=null;P.mv=0;P.spin=0;P.leap=null;P.roll=0;banner=null;document.body.classList.add('kd');SN.ui()}
const stJ=step;step=function(dt){stJ(dt);if(!JG||!P||DEMO||mode!='play')return;const O=JG,X=O.o.x,Y=O.o.y,c=jC();O.t+=dt;const t=O.t;
 if(!calm&&O.st<2&&fx.length<240)for(let i=0;i<2;i++){const a=rnd(0,TAU),r=rnd(2.4,5);fx.push({k:'kw',x:X+Math.cos(a)*r,y:Y+Math.sin(a)*r,X,Y,z:rnd(0,40),t:.7,m:.7,c:pick([c[1],c[2],c[3]]),w:rnd(2,5)})}
 if(O.st==0){jOnce('a',1.15,()=>{SN.zap();shake=.35;ring(X,Y,2.6,c[2],.6)});if(t>2){O.st=1;O.t=0;flash=.5;shake=.6;SN.boom();ring(X,Y,4.6,c[2],.8);shards(X,Y,[c[1],c[2],c[3]],calm?5:20,4,5);note('Портал відкрито. Стрибай!',c[2])}return}
 if(O.st==1){if(Math.hypot(P.x-X,P.y-Y)<1.05&&P.hp>0)jgJump();return}
 P.inv=1;P.goal=null;P.mv=0;const dx=X-O.x,dy=Y-O.y,l=Math.hypot(dx,dy)||1;P.dir=dirOf(dx,dy);
 if(t<JT[0]){P.xa={a:'pick',t:.6-t,m:.6};P.jz=0}
 else if(t<JT[1]){// відступає на крок і розганяється
  const u=(t-JT[0])/(JT[1]-JT[0]),v=u<.35?-u/.35*.7:mix(-.7,Math.max(0,l-1.9),(u-.35)/.65);P.x=O.x+dx/l*v;P.y=O.y+dy/l*v;P.fr+=dt*(u<.35?6:15);P.xa={a:'walk',t:.5-(P.fr%8)/16,m:.5};if(u>.35&&Math.random()<.6)puff(P.x,P.y,O.ice?'#cfe2f4':'#6a6280',1,1.4,8);if(sol(P.x,P.y)){P.x=O.x;P.y=O.y}O.jx=P.x;O.jy=P.y}
 else if(t<JT[2]){jOnce('j',JT[1],()=>{SN.atk();kdSnd(300,2600,.8,.26);puff(P.x,P.y,'#8a84a0',10,3,16)});const u=(t-JT[1])/(JT[2]-JT[1]),e=u*u*(3-2*u);P.x=mix(O.jx,X,e);P.y=mix(O.jy,Y,e);P.jz=Math.sin(Math.min(1,u*1.05)*PI*.78)*58;P.xa={a:'slam',t:.6*(1-u*.55),m:.6};O.u=u;if(u>.62){P.hid=1}if(!calm&&Math.random()<.7)fx.push({k:'p',x:P.x,y:P.y,z:P.jz+20,vx:0,vy:0,vz:rnd(-10,20),c:pick([c[2],c[3]]),t:.5,b:3})}
 else{P.hid=1;jOnce('z',JT[2],()=>{flash=1;shake=.8;SN.boom();SN.zap();ring(X,Y,5,c[2],.7)});if(t>JT[3]&&!O.tn){O.tn=1;document.body.classList.remove('kd');document.body.classList.add('kt');kdDrone(38,O.ice?5:2.8,.26);kdSnd(200,900,2.2,.2)}
  if(O.ice){jOnce('i1',JT[3]+1.3,()=>{shake=1;kdSnd(2600,200,.6,.3);SN.ice()});jOnce('i2',JT[3]+2.2,()=>{SN.boom();SN.ice();kdSnd(3200,90,1.6,.36)})}
  if(t>JT[3]+(O.ice?JL_:2.3))jgEnd()}};
const JL_=5.6;function jgEnd(){const f=JG.f;JG=null;KTC=KTT=null;document.body.classList.remove('kd','kt');if(M)M.obj=M.obj.filter(o=>o.k!='jgt');P.hid=0;P.jz=0;f()}
// політ: до лісу короткий; на північ довгий, з розривом зв'язку й назвою акту
const drJ=draw;draw=function(){if(JG&&JG.tn&&!DEMO){const u=JG.t-JT[3],ice=JG.ice;if(!ice){KTC=null;KTT=()=>{};kdTunnel(Math.min(2.45,u+.1));KTT=null;return}
  const br=clamp((u-1.3)/.9,0,1);KTC=br>.3?'#5ab0f0':null;KTT=()=>jgText(u);kdTunnel(u<2.6?u%1.7:1+(u-2.6)*.05);KTC=KTT=null;return}drJ()};
function jgText(u){const W=tx.width,H=tx.height,k=tx.k;q.textAlign='center';const line=(s,y,F,c,a,sh)=>{if(a<=0)return;q.globalAlpha=Math.min(1,a);q.font=`${F}px ${FNT}`;const x=W/2+(sh?rnd(-sh,sh)*k:0);q.lineWidth=F*.2;q.strokeStyle='#000';q.strokeText(tr(s),x,y);q.fillStyle=c;q.fillText(tr(s),x,y)};
 const win=(a,b)=>Math.min((u-a)*5,(b-u)*5);
 line('Тримайся мого голосу. Я поруч.',H*.2,24*k,'#d8c8ff',win(.15,1.25));line('Щось не так... я тебе не...',H*.2,24*k,'#c8b8ff',win(1.35,2.1),3);line('Не відпус',H*.2,24*k,'#a8c8ff',win(2.15,2.5),7);
 // зв'язок рветься: екран тріскає, наче лід
 if(u>2.2){const z=clamp((u-2.2)*4,0,1);q.globalAlpha=clamp((3.6-u)*1.2,0,1);q.strokeStyle='#e8f8ff';for(let i=0;i<13;i++){let a=i/13*TAU+hash(i,3)*.4,x=W/2,y=H/2;q.lineWidth=(3-i%3)*k;q.beginPath();q.moveTo(x,y);for(let j=0;j<8*z;j++){a+=(hash(i,j+9)-.5)*.7;const L=W*.09*(.6+hash(i,j+20));x+=Math.cos(a)*L;y+=Math.sin(a)*L*.7;q.lineTo(x,y)}q.stroke()}}
 if(u>2.7){const a=clamp((u-2.7)*2,0,1)*clamp((JL_-u)*2.4,0,1);q.globalAlpha=a*.3;q.fillStyle='#020610';q.fillRect(0,0,W,H);q.globalAlpha=a*.9;q.fillStyle='#fff';for(let i=0;i<60;i++){const X=(hash(i,1)*W+T*30*k*(1+hash(i,3)))%W,Y=(hash(i,2)*H+T*70*k*(1+hash(i,4)))%H,z=(1+hash(i,5)*2)*k;q.fillRect(X,Y,z,z)}}
 q.globalAlpha=1}
const ctJ=control;control=function(){if(JG&&JG.st>1){In.f=false;In.r=In.l=0;In.d=-1;In.fb=0;In.qb=null;return null}return ctJ()};
addEventListener('keydown',e=>{if(e.code=='Escape'&&JG&&JG.tn&&mode=='play'){JG.t=99;e.stopImmediatePropagation();e.preventDefault()}},true);
const enJ=enter;enter=function(){JG=null;KTC=KTT=null;document.body.classList.remove('kd','kt');return enJ.apply(this,arguments)};
const acJ=act;act=function(){if(near&&near.k=='jgt'){jgJump();return}return acJ()};
const glJ=goal_;goal_=function(){if(JG)return JG.st==1?JG.o:null;if(S.tw==7)return M.obj.find(o=>o.k=='went');return glJ()};
const ptJ=portal;portal=function(){if(JG){need1('Портал уже перед тобою');return}return ptJ()};
/* --- малюнок порталу: крізь нього видно, куди веде --- */
const JV={};function jView(ice){if(JV[ice])return JV[ice];const c=cnv(120,150),x=c.getContext('2d'),G=x.createLinearGradient(0,0,0,150);for(const[p,q]of ice==2?[[0,'#2a0a0a'],[.45,'#8a2a14'],[.75,'#e8782a'],[1,'#5a1a0c']]:ice?[[0,'#0a1a3c'],[.5,'#3a78b8'],[.75,'#a8d0ec'],[1,'#e8f4ff']]:[[0,'#0c0a1c'],[.45,'#2a3a40'],[.72,'#5a7a4a'],[1,'#2a3a20']])G.addColorStop(p,q);x.fillStyle=G;x.fillRect(0,0,120,150);const r=rng(ice?5:9);for(let L=0;L<3;L++)for(let i=0;i<9;i++){const X=r()*130-5,Y=96+L*16+r()*6,h=34+r()*26-L*4;x.fillStyle=ice==2?['#8a2c18','#5a1a10','#2c0c08'][L]:ice?['#5a8ab4','#35628c','#1c3c5c'][L]:['#33483a','#1f3024','#101a12'][L];x.beginPath();x.moveTo(X-9,Y);x.lineTo(X,Y-h);x.lineTo(X+9,Y);x.fill();if(ice==1){x.fillStyle='#e8f6ff';x.beginPath();x.moveTo(X-4,Y-h*.55);x.lineTo(X,Y-h);x.lineTo(X+3,Y-h*.6);x.fill()}}x.fillStyle=ice==2?'#3a120a':ice?'#dcecf8':'#1a2614';x.fillRect(0,132,120,18);return JV[ice]=c}
function jgPort(a,b,w,h,ice,al){if(w<.6)return;const c=ice==2?['#4a1206','#e8541a','#ffb060','#fff0d0']:ice?['#0a2a5a','#2a80e0','#8ad8ff','#e8faff']:['#1c0a44','#6a38d8','#b890ff','#f4ecff'],cy=b-h*.55,E=(rw,rh,j)=>{g.beginPath();for(let i=0;i<=44;i++){const v=i/44*TAU,r=1+Math.sin(v*5+T*4)*.025*j+Math.sin(v*9-T*6)*.018*j;g.lineTo(a+Math.cos(v)*rw*r,cy+Math.sin(v)*rh*r)}g.closePath()};
 g.save();g.globalAlpha=al;g.globalCompositeOperation='lighter';for(let i=4;i;i--){g.globalAlpha=al*.13;g.fillStyle=c[1];E(w*.5+i*5,h*.5+i*6,2);g.fill()}g.globalCompositeOperation='source-over';g.globalAlpha=al;
 g.save();E(w*.5,h*.5,1);g.clip();const im=jView(ice==2?2:ice?1:0),px=Math.sin(T*.5)*5;g.drawImage(im,a-60+px,cy-78,120,156);for(let i=0;i<18;i++){const u=(T*.35+hash(i,5))%1;g.fillStyle=ice?'#fff':'#a8e07a';g.globalAlpha=al*.8;g.fillRect(a+(hash(i,6)-.5)*w+Math.sin(T+i)*4|0,cy-h*.5+u*h|0,ice?2:1,2)}
 // закручене світло по краю
 for(let i=0;i<26;i++){const v=i/26*TAU+T*1.8,d=.72+.28*((T*.6+hash(i,8))%1);g.globalAlpha=al*(d-.6)*1.6;g.fillStyle=c[2];g.beginPath();g.ellipse(a+Math.cos(v)*w*.5*d,cy+Math.sin(v)*h*.5*d,5,2,v+PI/2,0,TAU);g.fill()}g.restore();
 for(const[lw,cc,A]of[[7,c[0],1],[4.5,c[1],1],[2.4,c[2],1],[1,c[3],1]]){g.globalAlpha=al*A;g.strokeStyle=cc;g.lineWidth=lw;E(w*.5,h*.5,1);g.stroke()}
 for(let i=0;i<9;i++){const v=i*.7+T*2.4,x=a+Math.cos(v)*w*.54,y=cy+Math.sin(v)*h*.53;g.fillStyle=c[3];g.fillRect(x-1|0,y-1|0,3,3)}g.restore();g.globalAlpha=1}
const qdJ=qDraw;qDraw=function(e,a,b,put,lit){
 if(e.k=='jsky'){const t=T-e.t,k=Math.min(1,t*5)*clamp((1.5-t)*2.4,0,1);if(k>0){jgPort(a,b-150,70*k,34*k,e.ice,k);lit(a,b-165,190*k,e.ice?'#8ad8ff':'#a070ff');lit(a,b-20,130*k,e.ice?'#8ad8ff':'#a070ff')}return 1}
 if(e.k!='jgt')return qdJ(e,a,b,put,lit);if(!JG)return 1;const O=JG,c=jC(),t=O.t;let w=0,h=0,k=1;
 if(O.st==0){// дух креслить у повітрі: коло на землі, промінь із долонь, щілина, що розходиться
  const u=clamp(t/2,0,1);g.save();g.globalAlpha=u;for(const[r,n,s]of[[1.9,12,1],[1.35,7,-1.6]]){ell(e.x,e.y,r*u,c[2],1.4);for(let i=0;i<n*u;i++){const v=i/n*TAU+T*s*.5,[x,y]=iso(e.x+Math.cos(v)*r*.86,e.y+Math.sin(v)*r*.86);g.fillStyle=c[3];g.fillRect(x-2|0,y-3|0,2+i%3,1);g.fillRect(x-1|0,y-3|0,1,5);if(i&1)g.fillRect(x-2|0,y+1|0,4,1)}}g.restore();
  const[p,q]=iso(O.sp.x,O.sp.y);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const y0=q-44,y1=b-62+Math.sin(T*5+i*1.3)*26*u;g.globalAlpha=.5*Math.min(1,t*2);g.strokeStyle=c[1+i%3];g.lineWidth=1+(i%2)*1.6;g.beginPath();g.moveTo(p+(i%2?9:-9),y0);for(let j=1;j<=9;j++){const z=j/9;g.lineTo(mix(p+(i%2?9:-9),a,z)+Math.sin(T*13+j*2+i)*5*(1-z),mix(y0,y1,z)-Math.sin(z*PI)*(18+i*5)+Math.cos(T*11+j+i)*4*(1-z))}g.stroke()}for(const s of[-9,9]){g.globalAlpha=.8;g.fillStyle=c[3];g.beginPath();g.arc(p+s,q-44,3+Math.sin(T*14)*1.2,0,TAU);g.fill()}g.restore();lit(p,q-44,90,c[2]);
  h=118*uE(t,.35,1.2);w=3+uE(t,1.2,2)*62+(t>1.2?Math.sin(T*30)*2:0);if(h<2)return 1;lit(a,b-60,60+200*u,c[1])}
 else{w=66+Math.sin(T*3)*2;h=120+Math.cos(T*2.3)*2;if(O.st==2&&t>JT[2]){const v=clamp((t-JT[2])/.42,0,1);w*=1-v;h*=1+v*.25;if(v>=1){lit(a,b-60,200*clamp(1-(t-JT[2]-.42)*4,0,1),c[2]);return 1}}lit(a,b-60,240+Math.sin(T*7)*14,c[1]);lit(a,b-20,150,c[2])}
 jgPort(a,b,w,h,e.ice,k);
 if(O.st==1){const[p,q]=iso(e.x,e.y);labels.push({x:a,y:b-134,s:'Стрибай у портал',c:e.ice?'#d8f4ff':'#e8dcff',o:e})}
 // героя затягує: меншає й тане у світлі
 if(O.st==2&&O.u>.62&&t<JT[2]+.05){const v=clamp((O.u-.62)/.38,0,1),im=frame(P.form||S.p.cls,'slam',4,P.dir),z=1-v*.72;g.save();g.globalAlpha=1-v*.5;g.translate(mix(iso(P.x,P.y)[0],a,v),b-P.jz*(1-v)-62*v+Math.sin(v*PI)*-6);g.rotate(v*.5);g.drawImage(im,-im.width*z/2,-im.oy*z*(1-v*.4),im.width*z,im.height*z);g.restore()}
 return 1};QNR.jsky=.01;
/* --- приземлення --- */
// після боса портал відкривається в кінці розмови; далі політ, глушина й дорога до табору пішки
function nxPort(){if(JG||!P||!M||S.tw!=2)return;const n=S.a.n,a3=n>5,sp=a3&&M.obj.find(o=>o.k=='npc'&&o.n=='tin')||{x:P.x,y:P.y};if(!a3)say(P,n==3?'Кільце тягне кудись далі...':'Знову тягне. Веди.','#cfe6ff',2.4);jgOpen(sp,0,()=>a2Go(n+1));if(JG)JG.o.ice=a3?2:1}
function jgLand(){const ice=A2()&&S.a.n==3;banner=null;P.x=M.start.x;P.y=M.start.y;M.obj.push({k:'jsky',x:P.x,y:P.y,t:T,ice:S.a.n>5?2:A2()?1:0});P.fall=ice?-.55:-.35;P.jz=300;P.jl=1;P.hid=1;flash=ice?.7:.5;xAn('roll',.62);save();MB=null;
 later(ice?.55:.35,()=>{if(P)P.hid=0});
 if(ice){later(1.25,()=>{puff(P.x,P.y,'#eaf4ff',calm?8:40,5,26);shards(P.x,P.y,['#d8ecff','#8ac0e8','#fff'],calm?4:16,5,6)});later(4.3,()=>say(P,'Де я?..','#e0f0ff',2));later(6.6,()=>S.tw==7&&say(P,'Що сталося?','#e0f0ff',2));later(9,()=>S.tw==7&&say(P,'Духу! Ти мене чуєш?','#d8c8ff',2.4));later(11.8,()=>S.tw==7&&say(P,'Тиша. Кільце холодне, як лід.','#cfe2ff',2.6));later(14.8,()=>{if(S.tw==7)banner={t:3.6,a:WLT[3][0],b:'Зв’язок із духом втрачено'}})}
 else{later(1,()=>puff(P.x,P.y,'#5a6a3a',calm?6:22,4,18));later(3.9,()=>{banner={t:3.4,a:WLT[S.a.n][0],b:WLT[S.a.n][1]};note(FEM.includes(S.p.cls)?'Портал зачинився. Далі сама.':'Портал зачинився. Далі сам.','#c0a0ff')})}}
// від'ємний час падіння: герой ще в небі, за порталом
const stL=step;step=function(dt){if(P&&P.fall!=null&&P.fall<0&&mode=='play'&&!DEMO){const f=P.fall;stL(dt);if(P&&P.fall!=null){P.jz=300;P.fall=Math.min(0,f+dt);P.fl2=0}return}stL(dt)};
/* --- коли дух відкриває портал --- */
const jgSp=()=>M.obj.find(o=>o.k=='npc'&&o.n=='tin');
let jgW=0;setInterval(()=>{if(self.BOT||!S||!P||DEMO||mode!='play'||S.tw!=3||JG||PK||KD||P.fall!=null||P.hp<=0||!S.p.rg){jgW=0;return}const sp=jgSp();if(!sp)return;
 if(a2Due()){M.obj=M.obj.filter(o=>o.k!='tp');if(!S.a.a2t||++jgW<3)return;if(!a2Rd()){a2Load();if(jgW%14==3)note('Дух готує портал: '+a2Pc()+'%','#c0a0ff');return}a2Load(()=>{if(JG||S.tw!=3||mode!='play'||!a2Due())return;jgOpen(sp,1,()=>a2Go(3))});return}
 const first=S.a.n==0&&!S.p.wk&&S.p.kd&&!S.a.sh.some(Boolean);if(!first&&!S.a.tpn||spWait()){if(first||S.a.tpn)M.obj=M.obj.filter(o=>o.k!='tp');jgW=0;return}
 if(++jgW<4)return;jgOpen(sp,0,()=>{S.p.wk=1;S.tw=7;S.a.tpn=0;S.a.ret=null;enter();jgLand()})},220);
// кінець першого акту: дух посилає на північ
function a2Talk(){if(S.a.a2t){tkOpen({sp:'tin',nm:NPC.tin.n,vx:'tin',l:[['b','Портал чекає. Ворота на північ довго не втримаю.']],bt:[['Іду',()=>{TK=null;show('play')}]]});return}
 tkOpen({sp:'tin',nm:NPC.tin.n,vx:'tin',l:[['b','Чуєш? Далеко на півночі б’ється ще одне серце.'],['h','Там теж усе гниє?'],['b','Ні. Там сто років зима. І там нічого не гниє.'],['h','Чому?'],['b','...'],['b','Не знаю. Мій погляд туди не сягає. Наче хтось зачинив двері зсередини.'],['h','А портал туди сягне?'],['b','Має. Тримайся мого голосу, поки летиш. Не губи його.',1]],bt:[['Відкривай портал',()=>{TK=null;show('play');S.a.a2t=1;save();a2Load()}]]})}
/* --- дорога снігом: у кожного краю своя --- */
function a2Wild(n){const r=rng(3100+n*17+(S.a.seed%97)),m=a2Base(n,r),sd=S.a.seed%2?1:-1,Y0=166,Y1=30,L=n-3;m.town=1;m.wd=n;m.cx=m.cy=-99;let ex,st,open;
 const px=y=>98+sd*(Math.sin((y-Y1)*.052)*26+Math.sin((y-Y1)*.13)*7);
 if(L==0){// мертвий берег: крижані поля, з'єднані вузькими перемичками, між вмерзлими кораблями
  open=1;const F=[];for(let i=0;i<8;i++){const y=mix(Y0,Y1,i/7),x=px(y);F.push([x,y]);m.dig(x,y,8+r()*4,1.6)}for(let i=0;i<7;i++)m.way(F[i],F[i+1],2.3,3);for(let i=1;i<7;i++){const s=i%2?1:-1,p=[clamp(F[i][0]+s*(24+r()*8),20,N-22),F[i][1]+(r()-.5)*8];m.dig(...p,6.5,1.4);m.way(F[i],p,2.1,3);m.add(i%3?'chest':'shrine',p[0],p[1]-2,{i:90+i});if(i%2)m.add('prop',(p[0]|0)+3,(p[1]|0)-3,{im:'rg'+i%5}),m.blk(p[0]+3,p[1]-3,1,1)}
  [[1,'ship10'],[3,'ship11'],[5,'ship00']].forEach(([i,im])=>{const x=F[i][0]+4|0,y=F[i][1]-5|0;m.dig(x,y,5.5,1);m.add('prop',x,y,{im,ht:1});for(let k=-4;k<=4;k++)m.blk(x-1+(im=='ship11'?-k*.4|0:k*.3|0),y-1+(im=='ship11'?k*.6|0:k*.3|0),3,3)});st=F[0];ex=F[7]}
 else if(L==1){// біла глушина: звивиста просіка, покинуті хати на галявинах
  open=2;for(let y=Y0;y>=Y1;y-=.6)m.dig(px(y)+Math.sin(y*.2)*5,y,2.7+Math.sin(y*.5)*.7,.9);for(let i=0;i<6;i++){const y=146-i*20,s=i%2?1:-1,b=[px(y)+Math.sin(y*.2)*5,y],p=[clamp(b[0]+s*(22+r()*10),20,N-22),y-6+r()*8];m.way(b,p,2,3);m.dig(...p,6.6,1);m.add('prop',p[0]-3,p[1]-3,{im:'hut'+(i&1),ht:1});m.blk(p[0]-5,p[1]-5,4,4);m.add(i%3==2?'shrine':'chest',p[0]+2,p[1],{i:90+i})}st=[px(Y0)+Math.sin(Y0*.2)*5,Y0];ex=[px(Y1)+Math.sin(Y1*.2)*5,Y1];m.dig(...ex,6,1);m.dig(...st,4.5,1)}
 else{// розбитий міст: довгі прогони й круглі вежі над прірвою
  open=0;const box=(x,y,w,h)=>{for(let j=-h;j<=h;j++)for(let i=-w;i<=w;i++)m.g[((y|0)+j)*N+(x|0)+i]=1};let x=98,y=170;st=[x,y];m.dig(x,y,5);let s=sd;for(let i=0;i<7;i++){const X=clamp(x+s*(i%2?34:20),24,N-26),Y=y-20,q=[x,y];for(let k=0;k<=20;k++){box(x,y-k,1,0);if(r()<.9)box(x+1,y-k,1+(k%7==3),0);if(r()<.9)box(x-1,y-k,1+(k%7==3),0)}y=Y;for(let k=Math.min(x,X);k<=Math.max(x,X);k++)box(k,y,0,2+(k%9==4));x=X;m.dig(x,y,6.4+r()*2,.5);for(const a of[-4,4]){m.add('prop',x+a,y-3,{im:'pillar',ht:1});m.blk(x+a,y-3,1,1)}m.add('braz',x,y+3.6,{c:2});if(i%2)m.add(i%3?'chest':'shrine',x+2,y-1,{i:90+i});if(i>0&&i<6){const p=[clamp(x+(x>98?14:-14),18,N-20),y];box((x+p[0])/2,y,8,1);m.dig(...p,4.6);m.add('chest',p[0],p[1]-1,{i:97+i})}s=-s}for(let k=0;k<=14;k++)box(x,y-k,2,0);y-=14;ex=[x,Math.max(16,y)];m.dig(...ex,6.4)}
 m.blk(ex[0]-1,ex[1]-3,3,2);m.add('went',ex[0],ex[1]-1.5,{n});for(const s of[-3.4,3.4])m.add('torch',ex[0]+s,ex[1]+1.5);m.start={x:(st[0]|0)+.5,y:(st[1]|0)+.5};m.ex={x:ex[0],y:ex[1]};
 for(let t=0,c=0;t<900&&c<17;t++){const x=12+r()*(N-24),y=20+r()*150;if(!m.g[(y|0)*N+(x|0)]||Math.hypot(x-ex[0],y-ex[1])<9)continue;c++;a2Pack(m,r,x,y,3+(r()*2|0),r()<.14,-1)}
 for(const o of m.mobs)o.id='w'+n+'_'+o.id;const o=a2Fin(m,r,open);o.obj=o.obj.filter(q=>q.k!='prop'||1);return o}
// прийшов до табору: далі вже сама локація
function a2In(){S.tw=0;const m=genArea(S.a.n,S.a.seed);S.a.rs=[m.cx+.5,m.cy+2.2];S.a.ret=null;save();enter();banner={t:3.6,a:AREA[S.a.n].n,b:AREA[S.a.n].t};SN.know()}
const qtJ=qText;qText=function(){return JG&&JG.st==1||S.tw==3&&(S.a.a2t&&a2Due())?'Стрибай у портал':S.tw==7?WLT[S.a.n][1]:S.tw==3&&a2Due()?'Поговори з духом':qtJ()};
const qkJ=qTrack;qTrack=function(){if(S&&P&&S.tw==7)return[{m:1,t:WLT[S.a.n][0],l:[{x:WLT[S.a.n][1]}]}];const R=qkJ();if(JG&&JG.st==1&&R[0])R[0].l=[{x:'Стрибай у портал'}];return R};
// у другому акті перезапуск після бою теж не губить самоцвіт
let a2Rz=0;setInterval(()=>{if(self.BOT||!S||!P||DEMO||!A2()||mode!='play'||!S.a.bd||S.done||S.tw!=2||P.hp<=0||JG||fx.some(f=>f.k=='hrt')){a2Rz=0;return}if(++a2Rz<34)return;a2Rz=0;S.a.pu==2?S.a.n>5?a3Fwd():S.a.n<5?nxPort():M.obj.some(o=>o.k=='a2x')?0:a2Exit():a2Spir()},300);
/* --- адмін: розділи --- */
let adT='Акт II';const tsJ=testP;testP=function(){tsJ();const box=$('mb'),B=[...box.children],p=S.p,re=f=>()=>{SN.ui();f();stats();save();testP()},mk=(s,f,c)=>{const b=document.createElement('button');b.textContent=s;if(c)b.style.color=c;b.onclick=f;return b},by=f=>B.filter(b=>f(b.textContent)),q=(n,o,tw)=>()=>{SN.ui();a2Load(()=>{a2New(n);Object.assign(S.a,o||{});S.p.acts=Math.max(1,p.acts||0);S.p.rg=S.p.pr=S.p.kd=S.p.wk=1;S.tw=tw||0;show('play');if(!tw)a2In();else enter()})};
 const old=t=>by(x=>x==tr(t)||x==t),T_={
 'Акт I':[...['Лісник','Костоправ','Ратмор'].map((s,i)=>{const b=old('Бос '+(i+1))[0];if(b){b.textContent=tr('Бос')+': '+tr(s);b.style.color='#ff9a8a'}return b}),...['Мертвий ліс','Катакомби','Цитадель'].flatMap(s=>old(s)),...[0,1,2].map(n=>mk(WLT[n][0],()=>{SN.ui();newArea(n);S.p.rg=S.p.pr=S.p.kd=S.p.wk=1;S.tw=7;show('play');enter();jgLand()})),...old('Безодня з духом'),...old('Сцена після короля'),mk('Перехід до другого акту',()=>{SN.ui();newArea(2);Object.assign(S.a,{sh:[1,1,1],bd:1,gd:1,pu:2,q:3});S.p.rg=S.p.pr=S.p.kd=S.p.wk=1;S.p.acts=Math.max(1,p.acts||0);S.done=1;S.tw=3;show('play');enter();P.x=56.5;P.y=58;later(.5,a2Talk)},'#bfe6ff')],
 'Акт II':[...['Гримар','Мордзвон','Стужара'].map((s,i)=>mk(tr('Бос')+': '+tr(s),q(i+3,{st:2},2),'#ff9a8a')),...[3,4,5].map(n=>mk(AREA[n].n,q(n),'#bfe6ff')),...[3,4,5].map(n=>mk(WLT[n][0],q(n,0,7),'#bfe6ff')),mk('Завдання виконано',()=>{SN.ui();if(!A2()){note('Спершу зайди в другий акт');return}Object.assign(S.a,{bn:[1,1,1],ib:[1,1,1],mr:[...MIRS],st:2});save();show('play');note('Бос чекає. Дорогу видно на мапі.')}),mk('Кінець акту',()=>{SN.ui();a2Load(()=>{a2New(5);S.a.bd=1;S.a.pu=2;S.tw=2;show('play');enter();cine('a2end',a2End)})})],
 'Сила':[...by(x=>x.includes(tr('Безсмертя'))),...by(x=>x.includes(tr('Найсильніша зброя'))),...by(x=>x.startsWith(tr('Нескінченні запаси'))),...by(x=>[tr('Усі вміння на 15'),tr('Вбити всіх поруч'),tr('Нова унікальна зброя')].includes(x)),...by(x=>x.startsWith(tr('Самоцвіт')+' ')||/^(Самоцвіт|Gem) \d/.test(x))],
 'Герой':[...by(x=>/^(Рівень|Level) \+/.test(x)),...by(x=>/\+5000/.test(x)),...by(x=>[tr('Забути всі вміння'),tr('Усі точки мапи')].includes(x)),...by(x=>x.startsWith(tr('Складність'))),...by(x=>x==tr('Скинути адміна'))]};
 $('mt').textContent=tr('Адмін');box.innerHTML='';const bar=document.createElement('div');bar.className='adt';for(const k in T_){const b=mk(k,()=>{SN.ui();adT=k;testP()});if(k==adT)b.className='on';bar.append(b)}box.append(bar);
 const pin=document.createElement('div');pin.className='adp';const g_=mk(tr('Безсмертя: '+(p.god?'так':'ні')),re(()=>p.god=!p.god),p.god?'#8aff8a':'');pin.append(g_,mk('Найсильніша зброя',()=>{SN.ui();admW()},'#ffe070'),mk('Грати далі',()=>{SN.ui();show('play')}));box.append(pin);
 for(const b of T_[adT])if(b&&!(adT=='Сила'&&(b.textContent.includes(tr('Безсмертя'))||b.textContent.includes(tr('Найсильніша зброя')))))box.append(b)};

// мапа дороги відкривається цілою: видно, де ти і де ціль
const omJ=openMap;openMap=function(){omJ();if(!S||!P||S.tw!=7||!M)return;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(M.g[y*N+x]){const u=x-y,v=x+y;a=Math.min(a,u);b=Math.max(b,u);c=Math.min(c,v);d=Math.max(d,v)}const u=(a+b)/2,v=(c+d)/2;MV_.x=(u+v)/2;MV_.y=(v-u)/2;MV_.z=Math.min(innerWidth*.8/(b-a),innerHeight*1.5/(d-c))};
