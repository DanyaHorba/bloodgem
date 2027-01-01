// Падіння людей: тіло справді падає, перекидається, махає руками й шукає ногами опору. Героя й духа малює той самий кістяк, що й у бою (art.js, рух fall),
// Сєву наперед малює tools/art/friends.py fall (boss/drop.js). airF дає кадр i з 24 на повний оберт, полотно квадратне, середина тіла в центрі.
let AIR={},AIRS=null;const AIRN=24;
function airSet(m,u){const i=new Image();i.onload=()=>{AIRS={m,i}};i.src=u}
// an: 'fall' перекидання, 'lift' тягне вгору, 'hang' і 'grip' тримається руками (h: де саме долоні, відносно середини кадру)
function airF(k,i,y,an){an=an||'fall';const n=an=='fall'?AIRN:FR[an],sv=k=='frsev'&&AIRS;i=((i%n)+n)%n|0;const id=k+an+i+'|'+y;if(AIR[id])return AIR[id];
 if(sv&&(an=='fall'||AIRS.m[AIRN])){const[x,Y,w,h,ox,oy,hx_,hy]=AIRS.m[an=='fall'?i:AIRN+i%8],c=cnv(110,110);c.getContext('2d').drawImage(AIRS.i,x,Y,w,h,55+ox,55+oy,w,h);c.h=[hx_||0,hy||0];return AIR[id]=c}
 const L=LOOK[k]||LOOK.tin;if(L[0]!='human')return null;const s=L[1],W=Math.ceil(s*4.1),P_=human(L[2],an,i/n),c=render(P_,y,W,W,W/2,W/2+s*.95*.86|0,s,{}),q=P_.hd2;if(q){const C=Math.cos(y),S_=Math.sin(y);c.h=[(-q[0]*S_+q[1]*C)*s,((q[0]*C+q[1]*S_)*.5-q[2]*.87)*s+s*.95*.86]}return AIR[id]=c}
/* --- вороги: людина в бою падає так само живо, як герой (рухи down і back з art.js), лицарі в латах мають свої кадри в аркуші --- */
// хто так падає: намальований кістяком і не з самих кісток; на найнижчій графіці лишається старе коротке падіння
function faK(k){const L=LOOK[k];return GF.l<2&&L&&L[0]=='human'&&!L[2].bone&&!BS[k]}
const faH=i=>GF.l||TCH?i|1:i;// на телефоні й на нижчій графіці кадрів удвічі менше: легше для пам'яті
// удар спереду кидає навзнак або ставить на коліна, удар ззаду валить долілиць
function faOf(e){const d=e.d;if(d.boss||!P||DEMO)return 0;if(BS[e.k])return GF.l<2&&BS[e.k].m.down0_1?'down':0;if(!faK(e.k))return 0;const w=(dirOf(P.x-e.x,P.y-e.y)-(e.dir||0)+8)%8;return(w<2||w>6)&&Math.random()<.68?'back':'down'}
const faI=c=>BS[c.k]?Math.min(11,c.age*13|0):faH(Math.min(19,c.age*(c.fa=='back'?23:21)|0));
// поки летить навзнак, тіло трохи відкидає від удару; коли гепається, глухий стук і пил
function faT(c,dt){if(c.fa=='back'&&c.age<.5){const l=Math.hypot(c.x-P.x,c.y-P.y)||1,v=dt*(1-c.age*2)*1.5,x=c.x+(c.x-P.x)/l*v,y=c.y+(c.y-P.y)/l*v;if(!sol(x,y)){c.x=x;c.y=y}}
 if(c.age<(BS[c.k]?.7:c.fa=='back'?.5:.72))return;c.fz=1;noise('fal',240,.13,.13,70);puff(c.x,c.y,'#4e443a',GF.l?2:5,1.6,10)}
// хто падає в кінці гри; напрям погляду й куди перекидається
const airL=()=>[[S.p.cls,1.35],['tin',2.0],['frsev',0]];
let AIRQ=null;function airWarm(){if(!AIRQ){AIRQ=[];for(const[k,y]of airL())if(k!='frsev'||AIRS)for(let i=0;i<AIRN;i++)AIRQ.push([k,i,y])}if(AIRQ.length)airF(...AIRQ.shift())}
/* --- портал: тягне, а людина впирається, чіпляється за край і зривається --- */
const airK=()=>P&&P.form||S.p.cls,AY={tin:2.0,frsev:0},airY=k=>AY[k]==null?1.35:AY[k];
// тіло в точці x,y: серединою або, якщо hg, саме долонями; z розмір. Звіряча подоба рухів людини не має, тож лишається своїм кадром
function airP(k,an,i,x,y,z,hg,c){const f=airF(k,i,airY(k),an);c=c||g;c.imageSmoothingEnabled=false;if(!f){const m=frame(k,'hurt',1,(T*10|0)%8);c.drawImage(m,x-m.width*z/2|0,y-m.oy*z*.6|0,m.width*z|0,m.height*z|0);return f}
 if(hg){x-=f.h[0]*z;y-=f.h[1]*z}c.drawImage(f,Math.round(x-f.width*z/2),Math.round(y-f.height*z/2),Math.round(f.width*z),Math.round(f.height*z));return[x,y]}
// усе, що знадобиться в польоті, малюється ще до стрибка, по кадру за раз
let AIRW=null;function airWarmP(tn){if(SLB.length<3){slab(SLB.length);return}const id=airK()+(tn?1:0);if(!AIRW||AIRW.id!=id){AIRW=[];AIRW.id=id;for(const k of tn?[airK(),'tin']:[airK()])for(const[a,n]of[['fall',AIRN],['hang',16],...(k=='tin'?[['lift',8]]:[['lift',8],['grip',16]])])for(let i=0;i<n;i++)AIRW.push([k,i,airY(k),a])}if(AIRW.length)airF(...AIRW.pop())}
const smq=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)};
// вхід у портал: x,y ноги; a,cy середина порталу; rm нижній край, за який хапаються; t від початку стрибка (JT у way.js)
function airSuck(k,x,y,a,cy,rm,t){const h=(LOOK[k]&&LOOK[k][1]||22)*.82;
 if(t<JT[1]){// груди тягне вперед і вгору, носки ще шкребуть землю; під кінець перевертає ногами до порталу
  const u=(t-JT[0])/(JT[1]-JT[0]),e=smq(.12,1,u),X=mix(x,a,e*e*.9)+Math.sin(t*31)*1.2,Y=mix(y-h,cy+6,e)-Math.sin(e*PI)*10;airP(k,u<.55?'lift':'fall',u<.55?t*15|0:(u-.55)/.45*8|0,X,Y,1);return}
 const s=JT[2]-.3;if(t<s){// долоні на краю, решту вже тягне всередину
  const u=(t-JT[1])/(s-JT[1]),o=u>.5,j=.6+u*1.8,sl=o?smq(.8,1,u)*5:0;airP(k,'grip',(t*13|0)%8+(o?8:0),a+(o?5:0)+Math.sin(t*47)*j,rm-4-sl+Math.cos(t*39)*j*.5,1,1);return}
 const u=clamp((t-s)/.32,0,1);airP(k,'fall',8+u*14|0,a+Math.sin(u*5)*8,mix(rm-34,cy,u),1-u*.9)}
// дух іде першим: його зриває одразу, він лише встигає простягти руку
function airSpir(x,y,a,cy,t){const u=clamp((t-.3)/.95,0,1);if(u>=1)return;const e=u*u;airP('tin',u<.4?'lift':'fall',u<.4?t*14|0:(u-.4)*30|0,mix(x,a,e)+Math.sin(t*23)*(1-u)*2,mix(y-26,cy,e)-Math.sin(u*PI)*24,1-smq(.6,1,u)*.85)}
/* --- тунель: кам'яні брили, об які б'ються й за які чіпляються --- */
const SLB=[];function slab(n){if(SLB[n])return SLB[n];const W=[92,76,54][n],H=[58,50,36][n],D=[17,15,11][n],c=cnv(W,H),x=c.getContext('2d'),I=x.createImageData(W,H),d=I.data,cx=W/2,cy=(H-D)/2,A=W/2-2,B=(H-D)/2-1,
  R=w=>.72+.28*vn(w/TAU*13,n*3.1,13,n+4)+.09*Math.sin(w*3+n*2)+.05*Math.sin(w*5+n),top=(X,Y)=>Math.hypot((X-cx)/A,(Y-cy)/B)<R(Math.atan2((Y-cy)/B,(X-cx)/A)+PI);
 for(let X=0;X<W;X++){let e=-1;for(let Y=0;Y<H;Y++){let l=-1;if(top(X,Y)){e=Y;const[q,id]=vor(X/27,Y/13,16,n+3),v=fb(X/9,Y/6,8,n+7);l=(q<.035?.42:q<.07?.60:.56+v*.46+id*.10)*(1-.16*(vn(X/5,Y/3,16,n+21)>.70));if(!top(X,Y-1)||!top(X-1,Y))l=1.12;else if(!top(X,Y+1))l=.9}else if(e>=0&&Y-e<=D*(.62+.42*hash(X>>2,n+9))){const q=(Y-e)/D;l=(.40-q*.26)*(.74+.5*hash(X>>1,(Y>>1)+n*7));if((X+(Y>>2))%13==0)l*=.6}if(l<0)continue;const i=(Y*W+X)*4;d[i]=l*138;d[i+1]=l*122;d[i+2]=l*156;d[i+3]=255}}
 x.putImageData(I,0,0);return SLB[n]=c}
let KTM=null,KM0=9;// KTM: свій годинник тіл, коли політ довгий; KM0: де були минулого кадру
const KMQ=[[-104,40],[92,-62]];// де вдаряється і де хапається, від середини тунелю
function airTun(u,cx,cy,H){const k=airK(),s=H/360,tn=JG&&JG.tin,v=u-KM0;KM0=u;const ev=t=>v>0&&v<.4&&u>=t&&u-v<t,B=(x,y)=>[cx+x*s,cy+y*s],[A,C]=KMQ,Z=2*s,
  st=(n,x,y,a,z)=>{const q=flRot('sl'+n,slab(n),a),w=q.width*z*s;g.drawImage(q,Math.round(cx+x*s-w/2),Math.round(cy+y*s-w/2),Math.round(w),Math.round(w))},
  hit=(x,y,n,p)=>{for(let i=0;i<n;i++){const q=(u-p)*1.5,w=hash(i,p*100|0)*TAU,r=(.3+hash(i,7))*q*150;if(q<0||q>1)return;const z=(1-q)*(3+hash(i,9)*4)*s;g.fillStyle=['#8a8296','#5a5266','#c8bcd8'][i%3];g.fillRect(cx+(x+Math.cos(w)*r)*s-z/2|0,cy+(y+Math.sin(w)*r*.7-q*60)*s|0,z+1|0,z+1|0)}};
 g.imageSmoothingEnabled=false;
 // дальні брили просто летять назустріч
 for(let i=0;i<(GF.l>1?2:4);i++){const q=(u*.62+hash(i,41))%1,w=hash(i,42)*TAU+.5;st(2,Math.cos(w)*(40+q*q*330),Math.sin(w)*(30+q*q*240),u*(1+hash(i,43))+i,.25+q*q*1.5)}
 // перша брила: герой гепається об неї боком, її відкидає в другий бік
 {const h=u-.5,x=h<0?A[0]-14:A[0]-14-h*130,y=h<0?A[1]+38+h*-h*760:A[1]+38+h*70-h*h*20;if(y<300&&x>-420)st(0,x,y,h<0?-.14:-.14-h*2.1,1.7)}
 // друга: на ній він висить, вона хилиться під вагою
 const gr=1,rl=1.72,w=u<gr?0:smq(gr,rl,u)*.5+(u>rl?(u-rl)*1.6:0),dn=u<gr?0:12*smq(gr,gr+.2,u),bx=C[0]+62,by=u<gr?C[1]+8+(gr-u)*(gr-u)*620:C[1]+8+dn-(u>rl?(u-rl)*210:0);
 // край брили, що ближчий до середини: саме там долоні
 const ex=bx-62*Math.cos(w)-2,ey=by+62*Math.sin(w)-4;
 if(by<330)st(0,bx,by,-w,1.7);
 if(ev(.5)){SN.hit();stSnd('crack',.5)}if(ev(gr))SN.drop();if(ev(rl)){stSnd('crack',.35);SN.atk()}
 // герой: де він і яким рухом
 let hx,hy,z=Z,an='fall',i,hg=0;
 if(u<.5){const q=u/.5;hx=mix(-10,A[0],q);hy=mix(-190,A[1],q*(.55+.45*q));z=Z*mix(1.5,1,q);i=3+u*26}
 else if(u<gr){const q=(u-.5)/(gr-.5);hx=mix(A[0],ex+4,q);hy=mix(A[1],ey+58,q)-Math.sin(q*PI)*74;i=16-q*16;if(q>.72){an='lift';i=u*16}}
 else if(u<rl){an='hang';hg=1;hx=ex;hy=ey;i=(u*15|0)%8+(u>1.36?8:0);if(u>1.6)hx-=(u-1.6)*30}
 else{const q=clamp((u-rl)/.7,0,1),e=q*q;hx=mix(ex-6,0,smq(0,1,q));hy=mix(ey+62,6,smq(0,1,q))+Math.sin(q*PI)*46;z=Z*mix(1,.10,e);i=(u-rl)*34+1}
 // дух: його кидає повз, він ловить героя за чобіт, і вдвох вони зриваються
 let sp=0;if(tn){const F=[hx-4,hy+96];if(u<1.2){const q=u/1.2;sp=[mix(120,F[0],smq(0,1,q)),mix(-230,F[1]+44,q)+Math.sin(q*PI)*30,'fall',u*21,0,Z*mix(1.4,1,q)]}else if(u<rl)sp=[F[0],F[1],'hang',(u*13|0)%8+(u>1.5?8:0),1,Z];else{const q=clamp((u-rl)/.62,0,1);sp=[mix(F[0],8,q)-Math.sin(q*PI)*60,mix(F[1]+44,4,q)+Math.sin(q*PI)*30,'fall',30-(u-rl)*28,0,Z*mix(1,.10,q*q)]}
  if(ev(1.2))SN.hit()}
 const D=(x,y,a,n,h,z_,k_)=>{const[p,q]=B(x,y);if(z_>.3*s)airP(k_,a,n|0,p,q,z_,h)};
 if(sp)D(sp[0],sp[1],sp[2],sp[3],sp[4],sp[5],'tin');D(hx,hy,an,i,hg,z,k);
 hit(A[0]-6,A[1]+22,GF.l>1?6:14,.5);hit(ex,ey,GF.l>1?3:7,gr);hit(ex,ey,GF.l>1?4:9,rl);g.globalAlpha=1}
