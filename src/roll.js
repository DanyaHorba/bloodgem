// Перекат: герой котиться крізь ворогів. Три заряди поспіль, потім вони повертаються по одному.
// P.rc_ дробове: ціла частина це готові заряди, решта це наскільки повернувся наступний. У збереження не пишеться.
/* n заряди; t секунд на заряд у бою; rest поза боєм; fl наскільки втеча сповільнює повернення, run наскільки перекат без бою її посилює; in кого герой прокотив, той ще мить не тримає його */
const RLC={n:3,t:2,rest:.45,fl:1,run:.2,in:.4};
const rlC=()=>P.rc_==null?(P.rc_=RLC.n):P.rc_,rlT=()=>RLC.t/(1+sf.dcd/100);
let rlF=false,rlFt=0,rlNo=0,rlUp=0;
// бій: поруч є ворог, який не спить
const rlFight=()=>{if(boss&&boss.hp>0&&S.tw==2)return true;for(const e of es)if(e.hp>0&&e.st!='idle'&&!e.sleep&&Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<16)return true;return false};
const dgR=dodge;dodge=function(){if(!P||DEMO)return dgR();const again=In.db>T;
 if(rlC()<1&&mode=='play'&&P.hp>0&&!P.leap&&!P.chg&&!(P.roll>0)){
  // натиснули трохи зарано: перекат спрацює сам, щойно заряд повернеться
  if(!again){if((1-P.rc_)*rlT()<.3&&P.fl_!==1)In.db=T+.35;rlNo=.3;SN.tick();if(!(S.p.rln_>1)){S.p.rln_=(S.p.rln_||0)+1;note('Перекати скінчилися. Вони повертаються по одному.','#e0c890')}}return}
 const r0=P.roll>0;dgR();if(!r0&&P.roll>0){P.rc_=Math.max(0,P.rc_-1);rlF=rlF||rlFight();if(rlF&&chArea()&&T-(P.ht_||-9)>1.3)P.fl_=Math.min(1,(P.fl_||0)+RLC.run)}};
/* --- кінець перекату всередині натовпу: ворогів розсуває, і вони ще мить не тримають героя --- */
function rlOut(){let n=0;for(const e of es){if(!wallE(e))continue;const x=e.x-P.x,y=e.y-P.y,d=Math.hypot(x,y)||.01,m=e.d.boss?e.r*.8+.27:e.r+.34;if(d>=m)continue;e.rg_=T+RLC.in;if(!e.d.boss&&e.d.v){const k=Math.min(8,(m-d)*11+2);e.kx=x/d*k;e.ky=y/d*k;n++}}if(n)puff(P.x,P.y,'#8a7a62',6,2.6,6)}
const stR=step;step=function(dt){const p=P,r0=P&&P.roll;stR(dt);if(!P||DEMO||!S||!S.a||P!==p&&P.rc_==null){return}
 if(r0>0&&P.roll<=0&&P.hp>0)rlOut();
 if((rlFt-=dt)<=0){rlFt=.2;rlF=rlFight()}
 const c=rlC();if(c<RLC.n&&P.roll<=0){P.rc_=Math.min(RLC.n,c+dt*(rlF?(1-RLC.fl*(P.fl_||0))/rlT():1/Math.min(RLC.rest,rlT())));if((P.rc_|0)>(c|0)){rlUp=.22;if(rlF&&c<1)SN.tick()}}};
/* --- вигляд: залізна планка з трьома жолобами, як смуга бадьорості --- */
const RLE=document.createElement('div');RLE.id='rl';RLE.innerHTML='<canvas width="98" height="17"></canvas><kbd>Пробіл</kbd>';$('hud').append(RLE);
let RLB=null,rlK='';const RLW=24,RLX=[19,45,71];
// підкладка: кований метал, заклепки, чобіт
function rlBack(){if(RLB)return RLB;const W=98,H=17,B=['.####....','.####....','.####....','.####....','.####....','.#####...','.#######.','.########','.########','.###.####'];
 return RLB=lvPx(W,H,(x,y)=>{const e=Math.min(x,y,W-1-x,H-1-y);if(e==0)return[0,0,0];if((x==1||x==W-2)&&(y==1||y==H-2))return[0,0,0];
  for(const a of RLX){const i=Math.min(x-a,a+RLW-1-x,y-4,12-y);if(i>=0)return i==0?[8,6,5]:[22,18,15];if(i==-1)return y>12||x>=a+RLW?[126,112,82]:[34,28,22]}
  const q=(B[y-3]||'')[x-5];if(q=='#'){const l=(B[y-3]||'')[x-6]!='#',u=(B[y-4]||'')[x-5]!='#';return y==12?[52,34,20]:l||u?[176,128,78]:[128,88,52]}
  if((B[y-4]||'')[x-6]=='#')return[20,16,13];
  let k=.72+(e==1?(y==1||x==1?.55:-.3):0)+(lvN(x,y,5,3)-.5)*.35+(hash(x,y)-.5)*.14;for(const a of[43,69])if(Math.hypot(x+.5-a-.5,y-2)<1)k=1.5;return lvMul([92,82,64],k)})}
// 0..1 на жолоб: порожній, повертається, готовий
function rlDraw(){const c=P?rlC():RLC.n,no=rlNo>0,up=rlUp>0,f=RLX.map((_,i)=>clamp(c-i,0,1)),k=f.map(v=>v>=1?99:v*(RLW-2)|0).join()+no+up;if(k===rlK)return;rlK=k;const x=RLE.firstChild.getContext('2d');x.clearRect(0,0,98,17);x.drawImage(rlBack(),0,0);
 RLX.forEach((a,i)=>{const v=f[i],w=v>=1?RLW-2:v*(RLW-2)|0,hot=up&&i==(c|0)-1,C=v>=1?hot?['#fff6c8','#f0e090','#d8c060']:['#e8d890','#a8963c','#5e5420']:['#6a5c38','#483e24','#2c2616'];
  if(w>0){x.fillStyle=C[1];x.fillRect(a+1,5,w,7);x.fillStyle=C[0];x.fillRect(a+1,5,w,2);x.fillStyle=C[2];x.fillRect(a+1,10,w,2);if(v<1){x.fillStyle='#b8a870';x.fillRect(a+w,5,1,7)}else{x.fillStyle=C[2];for(let q=4;q<RLW-3;q+=5)x.fillRect(a+1+q,7,1,3)}}
  if(no&&v<1){x.fillStyle='#b02018';x.fillRect(a,4,RLW,1);x.fillRect(a,12,RLW,1);x.fillRect(a,4,1,9);x.fillRect(a+RLW-1,4,1,9)}})}
const hdR=hud;hud=function(dt){hdR(dt);if(rlNo>0)rlNo-=dt;if(rlUp>0)rlUp-=dt;rlDraw()};
RLE.onmouseenter=()=>{if(S&&P)tip(`<h3>Перекат</h3><p>Герой прокочується крізь ворогів, і їхні удари його не дістають.</p><p>Три перекати поспіль, далі вони повертаються по одному.</p><p>У бою на один треба: ${+rlT().toFixed(1)} с</p><p>Поки тікаєш і не б’єшся, перекати не повертаються.</p>`,RLE)};RLE.onmouseleave=()=>$('tt').hidden=true;
