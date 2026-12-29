// Велике древо долі: зовнішнє коло, печаті зі своїми правилами, живе світло, пошук і підсумок.
const ZS={
 second:{n:'Друге серце',g:'heart',c:'#ff5068',d:'Смертельний удар не вбиває: ти лишаєшся з третиною здоров’я. Раз на 60 секунд.'},
 echo:{n:'Відлуння',g:'swords',c:'#c8d8ff',d:'Кожна четверта атака повторюється сама й задарма.'},
 storm:{n:'Грозовий крок',g:'bolt',c:'#ffe860',d:'Кожен перекат б’є блискавкою всіх довкола.'},
 giant:{n:'Вбивця велетнів',g:'hammer',c:'#ffa050',d:'Боси й ватажки отримують на 25% більше шкоди.'},
 edge:{n:'На межі',g:'flame',c:'#ff5a2a',d:'Коли здоров’я менше за 40%, уся твоя шкода більша на 40%.'},
 stone:{n:'Кам’яна шкура',g:'golem',c:'#c0b090',d:'Раз на 7 секунд удар ворога не завдає шкоди.'},
 frenzy:{n:'Сп’яніння боєм',g:'blood',c:'#ff3048',d:'Кожне вбивство дає +3% шкоди, аж до +30%. Минає за 5 секунд без убивств.'},
 frost:{n:'Крижаний подих',g:'snow',c:'#80d8ff',d:'Коли тебе ранили, усе довкола замерзає. Раз на 5 секунд.'},
 star:{n:'Зорепад',g:'meteor',c:'#ff9a40',d:'Кожен п’ятнадцятий удар кидає з неба палаючу зорю.'},
 reaper:{n:'Жнець',g:'skull',c:'#90ffb0',d:'Звичайні вороги, у яких менш як 15% здоров’я, гинуть одразу.'},
 blades:{n:'Тіні полеглих',g:'knives',c:'#c080ff',d:'Кожне третє вбивство випускає три клинки, що самі шукають ворогів.'},
 heir:{n:'Нащадок',g:'sun',c:'#ffe070',d:'Усі твої вміння стають на рівень вищими.',s:{sk:1}}};
const ZO=['second','edge','storm','stone','echo','frenzy','frost','giant','star','reaper','blades','heir'];
const FO=[['Сталева воля',{arm:30,life:26},'arm','life'],['Кров предків',{ls:1.6,reg:2.5},'reg','life'],['Блискавична рука',{as:14,crit:4},'as','crit'],['Без вагань',{dmg:20,spd:4},'dmg','cm'],['Глибина розуму',{mana:45,mreg:2,cdr:8},'mana','mreg'],['Подих стихій',{burn:20,slow:12,chain:12},'burn','aoe']];
const FK=[['Серце світу',{life:85,reg:4,arm:40,spd:-6}],['Безмежна лють',{dmg:42,as:12,crit:6,arm:-30}],['Око вічності',{aoe:32,cdr:16,mana:70,life:-25}]];
const fT0=fTree,FX2=new Set();
fTree=function(c){const FN=fT0(c);if(FX2.has(c))return FN;FX2.add(c);const W=TAU/3,D=PI/180;
 const add=(r,a,s,k,n,z)=>{FN.push({id:FN.length,x:Math.cos(a)*r,y:Math.sin(a)*r,s:typeof s=='string'?{[s]:FV[s]}:s||{},k:k||0,e:[],n,c,z});return FN.length-1},lk=(a,b)=>{if(a==b||FN[a].e.includes(b))return;FN[a].e.push(b);FN[b].e.push(a)};
 const N0=FN.length,at=(r,a)=>{const x=Math.cos(a)*r,y=Math.sin(a)*r;let b=0,bd=1e9;for(let i=0;i<N0;i++){const d=Math.hypot(FN[i].x-x,FN[i].y-y);if(d<bd){bd=d;b=i}}return b},seal=(r,a,i)=>{const z=ZO[i];return add(r,a,ZS[z].s,4,ZS[z].n,z)};
 const O=[];for(let k=0;k<36;k++)O.push(add(800,-PI/2+k*10*D,FS[c][Math.floor(((k+6)%36)/12)].split('|')[0].split(',')[k&1]));O.forEach((n,i)=>lk(n,O[(i+1)%36]));
 for(let i=0;i<3;i++){const A=i*W-PI/2,B=A+W/2,s=FS[c][i].split('|')[0].split(','),q=FS[c][(i+1)%3].split('|')[0].split(',');
  // пряма стежка між гілками до двох перших печатей
  let p=null;for(const[r,z]of[[165,s[0]],[235,q[0]],[305,s[1]]]){const n=add(r,B,z);if(p==null){lk(n,at(92,B-10*D));lk(n,at(92,B+10*D))}else lk(p,n);p=n}lk(p,at(372,B));
  const b1=add(432,B,q[1]);lk(at(372,B),b1);for(const d of[-1,1]){const n=add(488,B+d*8*D,d<0?s[0]:q[0]),z=seal(556,B+d*11*D,i*2+(d>0?1:0));lk(b1,n);lk(n,z)}
  p=b1;for(const[r,z]of[[520,s[0]],[600,q[0]],[672,s[1]],[738,q[1]]]){const n=add(r,B,z);lk(p,n);p=n}lk(p,O[i*12+6]);
  // зв'язки старих кінців із зовнішнім колом
  const k0=add(730,A,s[0]);lk(at(655,A),k0);lk(k0,O[i*12]);
  for(const d of[-1,1]){const an=A+d*30*D;let v=at(564,an);for(const r of[640,722]){const n=add(r,an,s[r&2?1:0]);lk(v,n);v=n}lk(v,O[(i*12+d*3+36)%36])}
  // зовнішні печаті за вирішальним вузлом
  const g0=add(862,A,s[1]);lk(O[i*12],g0);for(const d of[-1,1]){const z=seal(930,A+d*5.5*D,6+i*2+(d>0?1:0));lk(g0,z)}
  // зовнішні сузір'я
  for(const d of[0,1]){const F_=FO[i*2+d],an=A+(d?90:30)*D,cx=Math.cos(an)*945,cy=Math.sin(an)*945,m=add(945,an,F_[1],1,F_[0]),R=[];for(let k=0;k<10;k++){const t=an+PI+k*TAU/10,x=cx+Math.cos(t)*66,y=cy+Math.sin(t)*66;R.push(add(Math.hypot(x,y),Math.atan2(y,x),F_[2+(k&1)]))}R.forEach((v,k)=>lk(v,R[(k+1)%10]));const e=add(842,an,F_[2]);lk(O[(i*12+(d?9:3))%36],e);lk(e,R[0]);lk(m,R[5])}
  // край світу: наймогутніший вузол сектора
  p=O[i*12+6];for(const[r,z]of[[862,s[0]],[925,q[0]],[985,s[1]]]){const n=add(r,B,z);lk(p,n);p=n}lk(p,add(1055,B,FK[i][1],2,FK[i][0]))}
 return FN};
/* --- що роблять печаті --- */
let zL=-1,zP=null,zS=new Set();const zH=z=>{if(!S||!S.p.pv)return false;if(zP!==S.p.pv||zL!=S.p.pv.length){zP=S.p.pv;zL=zP.length;const FN=fTree(S.p.cls);zS=new Set(zP.map(n=>FN[n]&&FN[n].z).filter(Boolean))}return zS.has(z)};
const zMul=e=>{let m=1;if(zH('giant')&&(e.d.boss||e.el))m*=1.25;if(zH('edge')&&P.hp<sf.life*.4)m*=1.4;if(zH('frenzy')&&P.fzT>T)m*=1+.03*Math.min(10,P.fzN||0);return m};
const hitF=hit;hit=function(e,mul,o){if(DEMO||!P||!zS.size&&!zH('x'))return hitF(e,mul,o);hitF(e,mul*zMul(e),o);if(e.hp>0&&!e.d.boss&&!e.el&&!e.hz&&!e.sleep&&zH('reaper')&&e.hp<e.mx*.15){fx.push({k:'x',x:e.x,y:e.y,r:.8,c:'#90ffb0',t:.3,m:.3});e.hp=0;die(e)}
 if(zH('star')&&!(o&&(o.dot||o.zz))&&e.d&&(P.stN=(P.stN||0)+1)>=15){P.stN=0;fire.push({k:'met',x:e.x,y:e.y,r:1.9,t:.55,m:1.7,el:'f'})}};
const dieF=die;die=function(e){const f=!e.dead;dieF(e);if(!f||DEMO||!P)return;if(zH('frenzy')){P.fzN=P.fzT>T?Math.min(10,(P.fzN||0)+1):1;P.fzT=T+5}if(zH('blades')&&(P.blN=(P.blN||0)+1)%3==0)for(let i=0;i<3;i++){const a=rnd(0,TAU);shoot(a,9,.8,{k:'orb',c:'#c080ff',ho:1,el:'n',t:1.6,r:.35})}};
const hurtF=hurt;hurt=function(d,src){if(DEMO||!P||S.p.god||P.inv>0||P.roll>.05||P.leap||P.hp<=0||win)return hurtF(d,src);if(zH('stone')&&!(P.stT>T)){P.stT=T+7;P.inv=.25;ring(P.x,P.y,1.5,'#e0d0a8',.4);shards(P.x,P.y,['#a89878','#80705a','#d0c0a0'],8,3);num(P.x,P.y,'камінь!','#e0d0a8',1.2);return}
 if(zH('second')&&!(P.scT>T)){const q=d*(1-sf.arm/(sf.arm+mDm(lvA(S.a.n)+2)*7))*TOUGH[S.p.cls];if(q>=P.hp+(P.es||0)){P.scT=T+60;P.hp=sf.life*.34;P.inv=1.6;slow=Math.max(slow,.6);flash=Math.max(flash,.5);fx.push({k:'u',x:P.x,y:P.y,c:'#ff5068',t:1.2,m:1.2,s:2.4});ring(P.x,P.y,4,'#ff5068',.7);area(P.x,P.y,3.4,1.2,{kb:6});say(P,'Ще ні!','#ff8a98',1.6);SN.boom();return}}
 const h=P.hp;hurtF(d,src);if(P&&P.hp>0&&P.hp<h&&zH('frost')&&!(P.frT>T)){P.frT=T+5;ring(P.x,P.y,3.6,'#80d8ff',.5);SN.ice();for(const e of es)if(e.hp>0&&!e.sleep&&!e.d.boss&&Math.hypot(e.x-P.x,e.y-P.y)<3.6)e.fz=Math.max(e.fz||0,1.6)}};
const dodgeF=dodge;dodge=function(){const r=P&&P.roll>0;dodgeF();if(P&&!r&&P.roll>0&&zH('storm')){for(let i=0;i<8;i++){const a=i/8*TAU;fx.push({k:'z',x:P.x,y:P.y,x2:P.x+Math.cos(a)*2.8,y2:P.y+Math.sin(a)*2.8,t:.2,m:.2})}SN.zap();area(P.x,P.y,2.8,1,{el:'l',ch:1,zz:1})}};
let zEc=0;const castF=cast;cast=function(id,x,y){const ok=castF(id,x,y);if(ok&&!zEc&&P&&zH('echo')){const K=id=='atk'?null:SKL[id];if(!K||['melee','bolt','nova','aoe','rain','chain','orb'].includes(K.k)){if((P.ecN=(P.ecN||0)+1)>=4){P.ecN=0;later(.22,()=>{if(!P||P.hp<=0||P.leap||P.chg||P.spin>0||P.roll>0)return;const c=P.cd,m=P.mp,s={...P.sk};P.cd=0;P.sk={};P.mp=1e6;zEc=1;try{castF(id,x,y)}finally{zEc=0}P.cd=Math.max(c,.05);P.mp=m;P.sk=s;ring(P.x,P.y,1.4,'#c8d8ff',.35)})}}}return ok};
/* --- вигляд --- */
const fIc0=fIcon;fIcon=function(id,sz){const N_=fTree(fcl())[id];if(!N_.z)return fIc0(id,sz);const k='z'+N_.z+'_'+sz;if(fImg[k])return fImg[k];const Z=ZS[N_.z],s=N_.s;N_.s={_:1};const o=FG_._;FG_._=Z.g;FCL._=Z.c;fImg[k]=fIc0(id,sz);N_.s=s;delete fImg[N_.c+id+'_'+sz];return fImg[k]};
let fBu=[],fQ='',fBG=null;const FST=(()=>{const r=rng(91);return Array.from({length:170},()=>[r()*2400-1200,r()*2400-1200,r(),r()])})();
const nCol=a=>a.z?ZS[a.z].c:FCL[Object.keys(a.s)[0]]||'#e0c060',nTxt=a=>(tr(a.n||'')+' '+(a.z?tr(ZS[a.z].d):'')+' '+Object.keys(a.s).map(k=>ST[k]?tr(ST[k][0]):'').join(' ')).toLowerCase();
drawFate=function(t){const FN=fTree(fcl()),c=fScr(),x=c.getContext('2d'),W=c.width,H=c.height,z=fv.z,X=v=>W/2+(v-fv.x)*z,Y=v=>H/2+(v-fv.y)*z;x.imageSmoothingEnabled=false;x.globalAlpha=1;
 if(!fBG){fBG=cnv(256,256);const im=new ImageData(256,256);for(let y=0;y<256;y++)for(let u=0;u<256;u++){const n=fb(u/32,y/32,8,41)*.7+fb(u/8,y/8,32,44)*.3,i=(y*256+u)*4;im.data[i]=Q(8+n*20,u,y);im.data[i+1]=Q(7+n*17,u,y);im.data[i+2]=Q(14+n*34,u,y);im.data[i+3]=255}fBG.getContext('2d').putImageData(im,0,0)}
 const ox=((-fv.x*z*.6)%256+256)%256-256|0,oy=((-fv.y*z*.6)%256+256)%256-256|0;for(let a=ox;a<W;a+=256)for(let b=oy;b<H;b+=256)x.drawImage(fBG,a,b);
 x.globalCompositeOperation='lighter';FS[fcl()].forEach((k,i)=>{const A=i*TAU/3-PI/2+Math.sin(t*.2+i)*.05,q=FCL[k.split(',')[0]];for(const[r,R,o]of[[430,470,'40'],[900,430,'2c']]){const p=X(Math.cos(A)*r),y=Y(Math.sin(A)*r),G=x.createRadialGradient(p,y,0,p,y,R*z);G.addColorStop(0,q+o);G.addColorStop(1,q+'00');x.fillStyle=G;x.fillRect(p-R*z,y-R*z,R*z*2,R*z*2)}});
 for(const[a,b,r,s]of FST){const p=X(a*1.1+fv.x*.35),y=Y(b*1.1+fv.y*.35);if(p<0||y<0||p>W||y>H)continue;x.globalAlpha=.25+.55*Math.abs(Math.sin(t*(.5+s)+r*9));x.fillStyle=s>.7?'#ffe0a0':'#a8c0ff';const w=r>.85?2:1;x.fillRect(p|0,y|0,w,w)}x.globalAlpha=1;x.globalCompositeOperation='source-over';
 // обертові кола з рунами-засічками
 for(const[r,w,n,sp]of[[50,3,12,.12],[118,1,0,0],[372,2,48,-.02],[620,1,0,0],[800,3,72,.012],[1010,1,0,0],[1110,4,96,-.008]]){const q=r*z;x.strokeStyle='rgba(190,160,90,.26)';x.lineWidth=Math.max(1,w*z);x.beginPath();x.arc(X(0),Y(0),q,0,TAU);x.stroke();for(let i=0;i<n;i++){const a=i/n*TAU+t*sp,l=i%4?6:14;x.beginPath();x.moveTo(X(Math.cos(a)*(r+5)),Y(Math.sin(a)*(r+5)));x.lineTo(X(Math.cos(a)*(r+5+l)),Y(Math.sin(a)*(r+5+l)));x.stroke()}}
 const inP=new Set(fp),free=fPts(),ok=fp.length<=free,own=new Set([0,...S.p.pv]);let ln=0;
 for(const a of FN)for(const b of a.e)if(b>a.id){const B=FN[b],x0=X(a.x),y0=Y(a.y),x1=X(B.x),y1=Y(B.y);if(Math.max(x0,x1)<-9||Math.min(x0,x1)>W+9||Math.max(y0,y1)<-9||Math.min(y0,y1)>H+9)continue;const A=own.has(a.id),Z=own.has(b),on=A&&Z,pv=!on&&(inP.has(a.id)||A)&&(inP.has(b)||Z);const L=(w,s)=>{x.lineWidth=Math.max(1,w*Math.max(.5,z));x.strokeStyle=s;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke()};
  if(on){L(13,'rgba(255,150,30,.18)');L(7,'#1a0c02');L(4,'#ffb030');L(1.6,'#fff2c0');const u=(t*.9+ln++*.37)%1;x.fillStyle='#fff';const s=Math.max(2,4*z);x.fillRect(mix(x0,x1,u)-s/2|0,mix(y0,y1,u)-s/2|0,s,s)}else if(pv){L(8,ok?'rgba(120,170,255,.28)':'rgba(255,80,50,.25)');x.setLineDash([6*z+2,4*z+1]);x.lineDashOffset=-t*30;L(3,ok?'#c8dcff':'#e05a40');x.setLineDash([])}else{L(5,'#050507');L(2,A||Z?'#a08c5c':'#4c4a58')}}
 const qs=fQ.trim().toLowerCase();
 for(const a of FN){const px=X(a.x),py=Y(a.y),pu=Math.sin(t*2.2+a.id)*.5+.5,r=[9,18,27,32,25][a.k]*z;if(px<-60||px>W+60||py<-60||py>H+60)continue;const on=own.has(a.id),pv=inP.has(a.id),can=!on&&free>0&&a.e.some(n=>own.has(n)),c0=nCol(a),big=a.k==2||a.k==4,fnd=qs&&nTxt(a).includes(qs);
  if(on||big||fnd||a.k==3){const R=r*(on?2.3:1.9)+pu*4*z,G=x.createRadialGradient(px,py,r*.5,px,py,R);G.addColorStop(0,(fnd?'#ffffff':c0)+(on||fnd?'b0':'48'));G.addColorStop(1,c0+'00');x.globalCompositeOperation='lighter';x.fillStyle=G;x.fillRect(px-R,py-R,R*2,R*2);x.globalCompositeOperation='source-over'}
  if(can){x.globalAlpha=.35+.6*pu;x.strokeStyle='#ffe9a0';x.lineWidth=Math.max(1,2*z);x.beginPath();x.arc(px,py,r+(4+pu*3)*z,0,TAU);x.stroke();x.globalAlpha=1}
  const rc=on?'#ffd060':pv?ok?'#d8e4ff':'#e06050':can?'#d8c488':a.k==4?c0:a.k?'#948c78':'#5e5b68',poly=(n,q,o,f)=>{x.fillStyle=f;x.beginPath();for(let i=0;i<n;i++){const v=o+i*TAU/n,s=n>8&&i&1?q*.86:q;x.lineTo(px+Math.cos(v)*s,py+Math.sin(v)*s)}x.fill()};
  if(a.k==4){poly(6,r+9*z,t*.35,'#060408');poly(6,r+7*z,t*.35,rc);poly(6,r+5*z,-t*.35,'#0a0810');poly(6,r+3.5*z,-t*.35,rc);x.fillStyle='#070509';x.beginPath();x.arc(px,py,r+1,0,TAU);x.fill();for(let i=0;i<3;i++){const v=t*1.1+i*TAU/3;x.fillStyle=on?'#fff':c0;x.fillRect(px+Math.cos(v)*(r+13*z)-1|0,py+Math.sin(v)*(r+13*z)-1|0,2,2)}}
  else if(a.k==2){poly(16,r+10*z,t*.12,'#060408');poly(16,r+7.5*z,t*.12,rc);x.fillStyle='#070509';x.beginPath();x.arc(px,py,r+1.5,0,TAU);x.fill()}
  else{x.fillStyle='#050505';x.beginPath();x.arc(px,py,r+2.5,0,TAU);x.fill();x.fillStyle=rc;x.beginPath();x.arc(px,py,r+1.2,0,TAU);x.fill();if(a.k==1){x.fillStyle='#0a080c';x.beginPath();x.arc(px,py,r-.6,0,TAU);x.fill();for(let i=0;i<4;i++){const v=i*PI/2+PI/4;x.fillStyle=rc;x.fillRect(px+Math.cos(v)*(r+4*z)-z*2,py+Math.sin(v)*(r+4*z)-z*2,Math.max(1,z*4),Math.max(1,z*4))}}}
  if(a.k==0){x.fillStyle=on?c0:'#16141a';x.beginPath();x.arc(px,py,Math.max(.5,r-1.2),0,TAU);x.fill();x.fillStyle=c0;x.globalAlpha=on?1:.55;x.beginPath();x.arc(px,py,Math.max(1,r*.55),0,TAU);x.fill();x.globalAlpha=on?.95:.4;x.fillStyle='#fff';x.fillRect(px-r*.35|0,py-r*.4|0,Math.max(1,r*.28|0),Math.max(1,r*.28|0));x.globalAlpha=1}
  else{const d=Math.max(6,Math.round((r-1)*2/4)*4),im=fIcon(a.id,Math.min(48,d));if(!on&&a.k!=3)x.globalAlpha=big?.85:.65;x.drawImage(im,px-d/2|0,py-d/2|0,d,d);x.globalAlpha=1}
  if(a.id==fh||fnd){x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.arc(px,py,r+(a.k==4?12*z:5),0,TAU);x.stroke()}}
 // підписи великих вузлів
 if(z>.42){x.textAlign='center';const F=Math.round(clamp(13*z+5,9,16));x.font=`${F}px ${FNT}`;for(const a of FN)if(a.k==2||a.k==4||a.k==1&&z>.8){const px=X(a.x),py=Y(a.y)+[0,31,46,0,48][a.k]*z+F*.7;if(px<-60||px>W+60||py<0||py>H+20)continue;const s=tr(a.n);x.fillStyle='#000';for(const[u,v]of[[1,1],[-1,0],[1,0],[0,-1]])x.fillText(s,px+u|0,py+v|0);x.fillStyle=own.has(a.id)?'#ffe9a0':a.k==1?'#a8a294':nCol(a);x.fillText(s,px|0,py|0)}}
 fBu=fBu.filter(b=>t-b.t<b.d);x.globalCompositeOperation='lighter';for(const b of fBu){const k=Math.max(0,Math.min(1,(t-b.t)/b.d)),px=X(b.x),py=Y(b.y);if(t<b.t)continue;x.strokeStyle=b.c;x.globalAlpha=1-k;x.lineWidth=Math.max(1,5*(1-k)*z);x.beginPath();x.arc(px,py,b.r*z*(.2+k),0,TAU);x.stroke();for(let i=0;i<b.n;i++){const v=i/b.n*TAU+b.t,q=b.r*z*k*(1+(i%3)*.35);x.fillStyle=i%2?'#fff':b.c;x.fillRect(px+Math.cos(v)*q|0,py+Math.sin(v)*q|0,2,2)}}x.globalAlpha=1;x.globalCompositeOperation='source-over'};
const fTip0=fTip;fTip=function(cx,cy){const a=fTree(fcl())[fh];if(!a||!a.z&&a.k==3)return fTip0(cx,cy);const n=fp.length,Z=a.z&&ZS[a.z],h=`<h3 class="${a.k==2||Z?'r':''}">${a.n||'Крок долі'}</h3>${Z?`<p>Печать: міняє правила бою</p><div class="fz">${Z.d}</div>`:a.k==2?'<p>Вирішальний вузол: багато дає й багато забирає</p>'+lines(a.s):lines(a.s)}`+(fHas(a.id)?`<p>Уже твоє</p>${fRem(a.id)?`<p class="ac">Права кнопка: повернути очко за ${fRC()} золота</p>`:''}`:n<=fPts()?`<p class="ac">Клік: взяти${n>1?', очок: '+n:''}</p>`:`<div class="r">Потрібно очок: ${n}</div>`);tip(h,{getBoundingClientRect:()=>({left:cx-12,right:cx+12,top:cy-20,bottom:cy+12,width:24,height:32})},cx>innerWidth/2?'l':'r')};
// повернути один вузол, якщо решта лишається з'єднаною
const fRC=()=>10+S.p.lv*4,fRem=id=>{if(!S.p.pv.includes(id))return false;const FN=fTree(fcl()),L=new Set(S.p.pv);L.delete(id);const q=[0],s=new Set(q);for(let i=0;i<q.length;i++)for(const b of FN[q[i]].e)if(L.has(b)&&!s.has(b)){s.add(b);q.push(b)}return s.size==L.size+1};
$('fcv').addEventListener('contextmenu',e=>{e.preventDefault();const n=fAt(e.clientX,e.clientY);if(n<1||!fHas(n))return;if(!fRem(n)){note('Спершу поверни вузли, що йдуть далі');return}if(S.p.gold<fRC()){note('Бракує золота');return}S.p.gold-=fRC();S.p.pv=S.p.pv.filter(v=>v!=n);stats();SN.gold();save();fInfo();dots();const a=fTree(fcl())[n];fBu.push({x:a.x,y:a.y,t:fTm(),d:.5,r:40,n:10,c:'#8090b0'});fTip(e.clientX,e.clientY)});
let fPN=0,fTm=()=>performance.now()/1000;const fIn0=fInfo;fInfo=function(){fIn0();const FN=fTree(fcl()),p=S.p.pv,o={};for(const n of p)if(FN[n])for(const k in FN[n].s)o[k]=(o[k]||0)+FN[n].s[k];const zs=p.filter(n=>FN[n]&&FN[n].z).map(n=>ZS[FN[n].z]);
 $('fsm').innerHTML=`<h3>Твоя доля</h3><p>Вузлів: ${p.length} / ${FN.length-1}</p>`+(zs.length?zs.map(z=>`<div class="fz" style="--c:${z.c}"><b>${z.n}</b>${z.d}</div>`).join(''):'')+(Object.keys(o).length?lines(o):'<p>Візьми перший вузол біля центру</p>');
 if(p.length>fPN&&fPN>=0&&mode=='fate')p.slice(fPN).forEach((n,i)=>{const a=FN[n];if(a)fBu.push({x:a.x,y:a.y,t:fTm()+i*.07,d:a.k>1?1.3:.6,r:a.k>1?190:a.k?90:42,n:a.k>1?40:a.k?20:10,c:nCol(a)})});fPN=p.length};
const fate0=fate;fate=function(){if(S)fPN=S.p.pv.length;fate0();if(mode=='fate'){fv.z=Math.min(.95,innerHeight/2/620);fQ='';$('fse').value='';$('fse').placeholder=tr('Пошук: крит, броня…')}};$('bF').onclick=()=>{SN.ui();fate()};
$('fse').addEventListener('input',e=>fQ=e.target.value);for(const k of['keydown','keyup'])$('fse').addEventListener(k,e=>{if(e.code!='Escape')e.stopPropagation()});
$('fzo').onclick=()=>{SN.ui();fv={x:0,y:0,z:innerHeight/2/2560}};$('fzi').onclick=()=>{SN.ui();fv={x:0,y:0,z:.95}};
