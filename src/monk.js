// Монах (клас mnk): голі руки й серія. Самі вміння стоять у skills.js і newsk.js, тут їхня дія NSK, намистини та вигляд.
// P.mb намистини серії (до MNN), P.mbt час останнього влучання, P.mbx до цієї миті удари їх не додають. Важкий удар ворога забирає половину (рішення Дані).
const MNN=20,MNK={jab:.21,oath:.0015,ward:.003,keep:2.5,echo:.34,spark:.27},mnMe=()=>!!P&&!!S&&S.p.cls=='mnk',mnB=()=>P.mb||0;
const mnAdd=n=>{const b=mnB(),q=Math.min(MNN,b+n);P.mb=q;P.mbt=T;if((q/5|0)!=(b/5|0)){stats();if(q>b&&!DEMO)ring(P.x,P.y,.9+q*.03,'#ffd890',.3)}
 if(q==MNN&&b<MNN&&w4('mnk')&&!(P.m4>T)){P.m4=T+4;SN.boom();dqV('nkwv',.5,P.x,P.y,{r:3.4,c:'#ffd070'});dqOn(()=>dR(P.x,P.y,3.4,1.5,{kb:3,st:.4}))}};
// витратити всю вервицю; комплект лишає половину
const mnUse=()=>{if(DEMO&&!mnB())P.mb=MNN;const n=mnB();P.mb=hsF&&!DEMO?n>>1:0;P.mbt=T;stats();return n};
const mnNeed=()=>DEMO||mnB()>4||nkNo('Спершу набери бодай п’ять намистин');
const mnDir=e=>Math.atan2(e.y-P.y,e.x-P.x);
// один удар руки: коротке віяло перед собою
const mnJab=(a,m,o,R)=>{R=R||reach()+.15;const s=P.mh=-(P.mh||1);dqV('mnj',.17,P.x,P.y,{a:a+s*.12,r:R,d:s});for(const e of dqF(P.x,P.y,R))if(nkAng(mnDir(e),a)<.8||dqD(e,P.x,P.y)<.7)nkH(e,m,o)};
// відкладена дія, що не переживе героя
const mnL=(t,f)=>{const p=P;later(t,()=>{if(P===p&&P.hp>0)f()})};

/* --- серія слухає кожен удар --- */
// звичайний удар довшає з кожними п'ятьма намистинами; без мани вміння саме кличе cast('atk'), тоді mnAt===T
let mnAt=-1;const caMn=cast;cast=function(id,x,y){const ok=caMn(id,x,y);if(!ok||!mnMe()||P.hp<=0)return ok;if(id=='atk'){const a=Math.atan2(y-P.y,x-P.x);mnAt=T;for(let i=1;i<=(mnB()/5|0);i++)mnL(i*.055,()=>mnJab(a,MNK.jab));return ok}
 const K=SKL[id];if(mnAt==T)return ok;if(K.m&&!K.sp&&P.mbl!=id)mnAdd(2);P.mbl=id;if(K.k=='charge')P.mbt=T+1;if(K.sp&&hsF&&!DEMO)P.sk[id]/=2;return ok};
const htMn=hit;hit=function(e,m,o){if(!e||!(e.hp>0)||!mnMe())return htMn.apply(this,arguments);const h=e.hp,oa=alL('mnk14');if(oa)m*=1+mnB()*MNK.oath*(oa+4);htMn.call(this,e,m,o);
 if(!(e.hp<h)||dqG||o&&(o.dot||o.mi||o.gm||o.ch)||P.mbh==T)return;P.mbh=T;if(!(P.mbx>T))mnAdd(1);
 const z=nkZ('mnk22'),sp=alL('mnk23');if(z){const q=dqNr(e.x,e.y,3.6,b=>b==e);if(q){dqV('mne',.24,e.x,e.y,{x2:q.x,y2:q.y});dqL(.09,()=>{if(q.hp>0)hit(q,m*MNK.echo*(1+z.l*.02),{gm:1})})}}
 if(sp&&mnB()>9&&!(P.mbs>T)){P.mbs=T+.3;dqOn(()=>jump(e,MNK.spark*(1+sp*.09),2,[e]))}};
const huMn=hurt;hurt=function(d,src){if(!mnMe())return huMn.apply(this,arguments);const h=P.hp+(P.es||0),oa=alL('mnk14');if(oa)d*=1-Math.min(.35,mnB()*MNK.ward*(1+oa*.12));const r=huMn.call(this,d,src);
 if(P&&mnB()&&h-P.hp-(P.es||0)>sf.life*.08&&(!src||src.hv_||src.d&&src.d.boss)&&!nkZ('mnk13')){P.mb=mnB()>>1;stats();if(!DEMO)num(P.x,P.y,'серію збито','#ffb070',1);shards(P.x,P.y,['#8a5a34','#d8a860'],6,2,3)}return r};
const saMn=stats;stats=function(){const o=saMn.apply(this,arguments);if(mnMe())o.as+=6*(mnB()/5|0);return o};
const stMn=step;step=function(dt){const r=stMn(dt);if(!mnMe())return r;if(nkZ('mnk13'))P.mbt=Math.max(P.mbt||0,T);if(mnB()&&T-P.mbt>MNK.keep+Math.min(2,alL('mnk10')*.1)&&!DEMO&&!(P.mbd>T)){P.mbd=T+.32;if(--P.mb%5==4)stats()}
 const f=P.mbf||(P.mbf={k:'mnb',t:1,m:1});f.t=1;f.x=P.x;f.y=P.y;if(!fx.includes(f)&&mnB())fx.push(f);return r};

/* --- кулаки --- */
NSK.fist=(K,lv,m,a)=>{const R=reach()+1.5,x=P.x+Math.cos(a)*R,y=P.y+Math.sin(a)*R;dqV('mnf',.24,P.x,P.y,{a,r:R});SN.hit();for(const e of dqF(P.x,P.y,R))if(nkAng(mnDir(e),a)<1.3&&dqSeg(e,P.x,P.y,x,y)<e.r+.45)nkH(e,m,{kb:2});return true};
NSK.palms=(K,lv,m,a)=>{const n=4+(mnB()/4|0);for(let i=0;i<n;i++)mnL(i*.05,()=>{if(i%2)SN.atk();mnJab(a+(i%3-1)*.18,m)});return true};
NSK.sweep=(K,lv,m,a)=>{const r=K.r*(1+sf.aoe/200);dqV('s',.3,P.x,P.y,{a,w:PI,r,c:'#d8b888',d:1});puff(P.x,P.y,'#8a7458',calm?5:16,4,4);nkA(P.x,P.y,r,m,{st:.75});return true};
NSK.last=(K,lv,m,a,tx,ty)=>{if(!mnNeed())return false;const n=mnUse(),e=nkAim(tx,ty,2.4,nkHit,1),X=e?e.x:P.x+Math.cos(a)*1.3,Y=e?e.y:P.y+Math.sin(a)*1.3,q=m*n/MNN;P.mbx=T+.3;SN.boom();dqV('mnx',.6,X,Y,{r:1.4+n*.09});dqV('mnf',.3,P.x,P.y,{a:e?mnDir(e):a,r:2.4});for(const o of dqF(X,Y,1.3+n*.07))nkH(o,o==e?q:q*.5,{kb:3+n*.2,st:.3+n*.03});return true};

/* --- дихання --- */
NSK.exhale=(K,lv)=>{if(P.hp>=sf.life&&!DEMO)return nkNo('Ти й так цілий');if(!mnNeed())return false;const n=mnUse();dqHeal(n*(.011+.0005*lv));dqV('mne',.4,P.x+.01,P.y,{x2:P.x,y2:P.y,h:1});dqV('u',.8,P.x,P.y,{c:'#ffe0a8',s:1.2});SN.drop();return true};
NSK.hold=(K,lv)=>{const z=nkAdd(K.id,{t:K.t+Math.min(3,lv*.15)});nkF('mno',z);mnAdd(3);SN.cast();return true};

/* --- дух --- */
NSK.echo=(K,lv)=>{const z=nkAdd(K.id,{t:K.t,l:lv});nkF('mno',z,{c:'#b8d0ff'});SN.cast();return true};
NSK.hand=(K,lv,m,a,tx,ty)=>{const[x,y]=nkAt(tx,ty,7),r=K.r*(1+sf.aoe/250);dqV('mnh',1.5,x,y);SN.boom();puff(x,y,'#7a6a56',12,3,10);nkA(x,y,r,m*.3,{});
 dqAdd({t:.95,fn:(z,dt)=>{for(const e of dqF(x,y,r))if(nkOk(e)){e.rt_=T+.12;e.sn=Math.max(e.sn,.12);const d=dqD(e,x,y);if(d>.4)move(e,(x-e.x)/d*3*dt,(y-e.y)/d*3*dt,.25,e.d.fly)}}});mnL(.95,()=>{SN.boom();puff(x,y,'#a8957a',14,3.4,14);if(!calm)shards(x,y,['#a89878','#6a5a48'],8,3,4);nkA(x,y,r,m,{st:.4})});return true};

/* --- особливі --- */
NSK.snatch=(K,lv,m,a,tx,ty,L)=>{const on=e=>nkHit(e)&&(e.st=='wind'||e.act),e=nkAim(tx,ty,2.7,on,1)||nkAim(tx,ty,2.7,nkHit,1);if(!e)return nkNo('Підійди до ворога впритул');const w=on(e)||DEMO;dqV('mnf',.24,P.x,P.y,{a:mnDir(e),r:2.2});SN.hit();
 if(w){nkSn('clang');dqV('nkbu',.3,e.x,e.y);if(e.d.boss)e.cu={...(e.cu||{}),weak:Math.max(30,e.cu&&e.cu.weak||0),t:Math.max(3,e.cu&&e.cu.t||0),c:'#ffd890'};else{if(e.tl_)tel=tel.filter(t=>t!=e.tl_);e.st='chase';e.lu=null;e.cd=Math.max(e.cd,1)}mnAdd(5);if(!DEMO)num(P.x,P.y,'перехоплено','#ffe0a0',1.1);if(L>4)nkA(e.x,e.y,2.2,m*.4,{st:.7},e);if(L>9)mnL(.02,()=>{P.sk[K.id]=.4})}
 nkH(e,m*(w?1:.45),{st:w?1:.2,kb:w?2:0});return true};
NSK.scat=(K,lv,m,a,tx,ty,L)=>{if(!mnNeed())return false;const n=mnUse();P.mbx=T+1;SN.atk();for(let i=0;i<n;i++)shoot(a+i*TAU/n,11,m*.2,{k:'bead',c:'#d8a050',ho:1,pi:L>4?3:1,r:.36,t:L>4?1:.7});
 mnL(.95,()=>{SN.drop();mnAdd(Math.round((n-mnB())*(L>9?.75:.5)))});return true};

/* --- підказки --- */
const MNI={mnk10:l=>['Серія тримається довше на '+fmt(Math.min(2,l*.1))+' с'],mnk11:l=>['Кожна намистина лікує '+fmt(1.1+.05*l)+'% здоров’я'],mnk14:l=>['Кожна намистина: +'+fmt(.15*(l+4))+'% шкоди','Повна вервиця гасить '+Math.round(Math.min(35,6*(1+l*.12)))+'% шкоди'],mnk22:l=>['Луна б’є на '+Math.round(34*(1+l*.02))+'% сили удару'],mnk23:l=>['Іскра: '+Math.round(27*(1+l*.09))+'% шкоди']};
{const a=skInfo;skInfo=function(K,l){const o=a(K,l);if(MNI[K.id])o.push(...MNI[K.id](l));return o}}

/* ================= вигляд ================= */
// вервиця кружляє біля пояса; повна світиться
FXD.mnb=(f,a0,b0,lit)=>{const n=mnB();if(!n)return;const[a,b]=dqHe(),F=n==MNN,o=T-P.mbt>MNK.keep-.6?.55+.45*Math.sin(T*22):1,at=i=>{const w=T*(F?1.5:.7)+i*TAU/MNN;return[a+Math.cos(w)*18,b-17+Math.sin(w)*7.5,Math.sin(w)<-.3]};dqLn(1,'#2a160a',.75,Array.from({length:n},(_,i)=>at(i)));for(let i=0;i<n;i++){const[x,y,up]=at(i),q=(up?.6:1)*(i>n-3?o:1),r=i%5?1:2;C2(x,y,r+1,'#140a04',q);C2(x,y,r,F?'#ffc050':i%5?'#a4683a':'#d8a848',q);g.globalAlpha=q;g.fillStyle=F?'#fff6d0':'#e8c08c';g.fillRect((x|0)-1,(y|0)-1,1,1)}g.globalAlpha=1;if(F)lit(a,b-18,70+Math.sin(T*6)*6,'#ffb850')};
// удар кулака: змах повітря вздовж руки й дуга там, де влучило
const mnWd=(f,H,c)=>{const k=1-f.t/f.m,[a,b]=iso(f.x,f.y),[p,q]=iso(f.x+Math.cos(f.a)*f.r,f.y+Math.sin(f.a)*f.r),u=Math.min(1,k*2.4),o=Math.min(1,f.t/f.m*1.8),l=Math.hypot(p-a,q-b)||1,ux=(p-a)/l,uy=(q-b)/l,X=mix(a,p,u*.92),Y=mix(b,q,u*.92)-23,at=(d,s)=>[X+ux*d-uy*s,Y+uy*d+ux*s];g.globalAlpha=o*.75;for(const[s,w,L]of[[0,H*.34,.8],[-H*.62,H*.16,.5],[H*.62,H*.16,.55]])pg(s?c[0]:c[1],at(-l*L*u,s),at(-2,s-w),at(0,s),at(-2,s+w));for(const[w,h,d]of[[H*.5,c[0],-2],[H*.22,c[2],0]])dqLn(w,h,o,[at(d-H*.5,-H),at(d+H*.12,-H*.5),at(d+H*.3,0),at(d+H*.12,H*.5),at(d-H*.5,H)])};
FXD.mnj=f=>mnWd(f,6,['#a8895c','#e0c088','#fff4d8']);
FXD.mnf=(f,a,b,lit)=>{mnWd(f,11,['#8a6a48','#c8a878','#fff0cc']);lit(a,b-22,54,'#ffd8a0')};
// відгомін: удар повторюється на сусідові; h: видих, намистини згасають у тебе в грудях
FXD.mne=(f,a,b,lit)=>{const k=1-f.t/f.m,[p,q]=iso(f.x2,f.y2);if(f.h){for(let i=0;i<10;i++){const w=i*TAU/10+k*3,r=26*(1-k);C2(a+Math.cos(w)*r,b-22+Math.sin(w)*r*.5,3*(1-k*.6)|0,i%2?'#e0b050':'#fff0c0',.9)}lit(a,b-22,70,'#ffd890');return}for(let i=0;i<4;i++){const u=clamp(k*1.5-i*.12,0,1);dqLn(2.4-i*.4,i?'#6a88c0':'#d8e8ff',(1-k)*(1-i*.2),[[mix(a,p,u)-6,mix(b,q,u)-30],[mix(a,p,u)+3,mix(b,q,u)-23],[mix(a,p,u)-6,mix(b,q,u)-14]])}lit(p,q-20,40,'#90b0ff')};
FXG.mno=f=>{dqO(f);const o=dqA(f);g.globalAlpha=o*.8;for(let i=0;i<3;i++){const p=(T*.8+i/3)%1;g.globalAlpha=o*(1-p)*.8;ell(P.x,P.y,.5+p*.8,f.c||'#ffd890',1.6)}g.globalAlpha=1};
// сто восьмий удар: земля тріскає променями, над нею розходиться кільце пилу
FXG.mnx=(f,a,b)=>{const k=1-f.t/f.m;g.globalAlpha=1-k*k;for(let i=0;i<11;i++){const w=i*TAU/11+f.x,r=f.r*(.55+hash(i,6)*.5)*Math.min(1,k*6),m=w+(hash(i,2)-.5)*.5,p=iso(f.x+Math.cos(m)*r*.5,f.y+Math.sin(m)*r*.5),q=iso(f.x+Math.cos(w)*r,f.y+Math.sin(w)*r);dqLn(3.4,'#0c0705',1-k*k,[[a,b],p,q]);dqLn(1.2,k<.4?'#ffb850':'#6a4a2c',1-k*k,[[a,b],p,q])}g.globalAlpha=1};
FXD.mnx=(f,a,b,lit)=>{const k=1-f.t/f.m,R=f.r*24*Math.sin(Math.min(1,k*1.7)*PI/2),o=1-k;for(let i=0;i<(GF.l>1?8:18);i++){const w=i*2.4,s=(5+i%4*2)*(1-k*.4);C2(a+Math.cos(w)*R,b-6-Math.sin(k*PI)*(6+i%5*4)+Math.sin(w)*R*.5,s|0,i%3?'#5c4a38':'#94795a',o*.75)}if(k<.35)for(let i=0;i<9;i++){const w=i*TAU/9+.2,q=k/.35;dqLn(4*(1-q)+.6,i%2?'#fff4d0':'#ffc060',1-q,[[a+Math.cos(w)*R*.3,b-22+Math.sin(w)*R*.2],[a+Math.cos(w)*R*1.1,b-22+Math.sin(w)*R*.7]])}lit(a,b-20,f.r*60*o+8,'#ffc070')};
// кам'яна долоня: постать hand (art.js), виростає розкрита й стискається
FXD.mnh=(f,a,b)=>{const u=f.m-f.t,im=frame('mnha','atk',clamp((u-.6)/.35*7|0,0,7),1),h=clamp(Math.min(u*7,f.t*5),0,1);g.save();g.beginPath();g.rect(a-60,b-140,120,146);g.clip();g.drawImage(im,Math.round(a-im.width/2),Math.round(b-im.oy+(1-h)*70));g.restore();for(let i=0;i<7;i++)C2(a+(i-3)*8,b+3+(i%2)*3,5-(i%3),i%2?'#4a3c2e':'#6e5a44',h)};
// вісім поз руки готуються наперед, інакше на слабкому пристрої вона не встигла б стиснутися
{const w=warm;warm=ks=>{w(ks);if(mnMe())for(let i=0;i<8;i++)WQ.push(['mnha','atk',i,1])}}
PRD.bead=(e,a,y,lit)=>{const l=Math.hypot(e.vx,e.vy)||1,ux=(e.vx-e.vy)/l,uy=(e.vx+e.vy)/l*.5;for(let i=4;i;i--)C2(a-ux*i*5,y-uy*i*5,i>2?1:2,'#c07830',.6-i*.11);C2(a,y,4,'#1a0c04',1);C2(a,y,3,'#b87434',1);g.fillStyle='#ffe8b0';g.fillRect(a-2|0,y-2|0,2,2);lit(a,y,20,'#ffb050')};
// далека долоня: відбиток руки зі стисненого повітря
PRD.palm=(e,a,y,lit)=>{const l=Math.hypot(e.vx,e.vy)||1,ux=(e.vx-e.vy)/l,uy=(e.vx+e.vy)/l*.5;for(let i=4;i;i--)dqLn(5-i,'#c8a878',.5-i*.1,[[a-ux*i*8-uy*9,y-uy*i*8+ux*9],[a-ux*(i*8-4),y-uy*(i*8-4)],[a-ux*i*8+uy*9,y-uy*i*8-ux*9]]);pR(e,a,y,()=>{for(const[c,o]of[['#3a2210',1.6],['#e8cc98',0]]){pg(c,[-7-o,-6-o],[2+o,-7-o],[3+o,6+o],[-7-o,5+o]);for(let i=0;i<4;i++){g.fillStyle=c;g.fillRect(2-o,-7+i*3.5-o*.6,8+(i%3?2:0)+o*2,2.4+o)}pg(c,[-5-o,5],[1+o,5],[4+o,11+o],[0-o,11+o])}g.fillStyle='#fff8e0';g.fillRect(-5,-4,6,2)});lit(a,y,46,'#ffd8a0')};
/* --- значки --- */
{const ar=(x,y,r,a,b,n,w,c,m,e)=>Array.from({length:n},(_,i)=>{const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;return[x+Math.cos(p)*r,y+Math.sin(p)*r,x+Math.cos(q)*r,y+Math.sin(q)*r,w,w,c,m||0,e||0]}),SKN_='#c08a60',W_='#d8ccb0',
 // долоня пальцями вгору й кулак збоку
 pm=(x,y,s,c)=>[[x,y+4*s,x,y+9*s,8*s,7*s,c],...[-6,-2,2,6].map((d,i)=>[x+d*s,y,x+d*1.25*s,y-(i%3?14:11)*s,2.2*s,1.8*s,c]),[x+7*s,y+7*s,x+13*s,y-1*s,2.4*s,1.9*s,c]],
 fs=(x,y,s,c)=>[[x-3*s,y,x+3*s,y+1*s,8*s,8*s,c],...[-6,-2,2,6].map(d=>[x+8*s,y+d*s,x+10*s,y+d*s,2.3*s,2.3*s,c]),[x-15*s,y+2*s,x-8*s,y+1*s,5*s,6*s,W_],[x-13*s,y-4*s,x-10*s,y+7*s,.8*s,.8*s,'#8a7a5c'],[x-9*s,y-5*s,x-6*s,y+7*s,.8*s,.8*s,'#8a7a5c']],
 bd=(x,y,r,n,c,k)=>Array.from({length:n},(_,i)=>{const w=i*TAU/n-PI/2;return[x+Math.cos(w)*r,y+Math.sin(w)*r,x+Math.cos(w)*r,y+Math.sin(w)*r,k||2.6,k||2.6,i%5?c:'#e8b850',.4]});
const IC={
 mfst:c=>[...fs(22,24,1.15,SKN_),...[-9,0,9].map(d=>[39,24+d,45,24+d*1.4,1.2,.4,'#ffe8b0',0,1])],
 mrain:c=>[...pm(13,30,.62,SKN_),...pm(35,30,.62,SKN_),...pm(24,20,.72,'#e0b088')],
 mswp:c=>[[14,10,20,22,4.4,4,'#7a5434'],[20,22,36,33,3.8,3,SKN_],[36,33,42,31,2.6,2,SKN_],...ar(22,30,17,.3,2.9,10,1.5,'#ffe0a0',0,1),[10,43,38,43,1.4,1.4,'#6a5a44']],
 mkne:c=>[[12,14,25,18,5,4.6,'#7a5434'],[25,18,37,15,4.6,3.8,'#7a5434'],[37,15,33,31,3.6,2.8,SKN_],[33,31,38,35,2.4,1.8,SKN_],...[22,29,36].map((y,i)=>[4,y,18-i*2,y,1.3,.4,'#ffe0a0',0,1])],
 m108:c=>[...bd(24,24,18,15,'#a86a34',2.4),...fs(24,24,.72,SKN_),...[0,1,2,3].map(i=>[24+Math.cos(i*PI/2+.8)*8,24+Math.sin(i*PI/2+.8)*8,24+Math.cos(i*PI/2+.8)*13,24+Math.sin(i*PI/2+.8)*13,1.2,.5,'#fff0c0',0,1])],
 mbrt:c=>[...[0,1,2].flatMap(i=>ar(20+i*3,13+i*11,8-i,-PI*.9,PI*.35,9,2-i*.2,['#e8f0f0','#b8ccd0','#88a0a8'][i],.2)),[8,13,13,9,1.6,.6,'#fff',0,1]],
 mexh:c=>[[24,40,14,27,4,8,'#c02a34',.3],[24,40,34,27,4,8,'#c02a34',.3],[14,24,24,28,7,6,'#c02a34',.3],[34,24,24,28,7,6,'#c02a34',.3],[15,23,16,22,1.8,1.5,'#ffb0a0',0,1],...bd(24,27,19,12,'#a86a34',1.9)],
 mstp:c=>[[21,20,24,32,6.4,5,SKN_],...[0,1,2,3,4].map(i=>[15+i*3.6,13-Math.sin(i*.8+.4)*3,15+i*3.6,12-Math.sin(i*.8+.4)*3,2-i*.12,2-i*.12,SKN_]),[24,36,24,37,4.6,4.4,SKN_],...ar(24,42,15,PI*1.05,PI*1.95,9,1.1,'#a8d8ff',0,1)],
 mhld:c=>[...ar(24,24,15,0,TAU,16,2.2,'#e0b050',.7),[17,14,31,14,1.8,1.8,'#d8ccb0'],[17,34,31,34,1.8,1.8,'#d8ccb0'],[18,16,24,23,1.2,1.2,'#d8ccb0'],[30,16,24,23,1.2,1.2,'#d8ccb0'],[24,25,18,32,1.2,1.2,'#d8ccb0'],[24,25,30,32,1.2,1.2,'#d8ccb0'],[24,18,24,20,3,1,'#ffe0a0',0,1]],
 moth:c=>[...bd(24,21,14,13,'#8a5a34',3),[24,37,24,40,3,2.4,'#e8b850',.7],[24,41,20,46,1,1.2,'#a82a22'],[24,41,24,47,1,1.2,'#a82a22'],[24,41,28,46,1,1.2,'#a82a22']],
 mplm:c=>[...pm(28,25,.95,'#e8cc98'),...[16,24,32].map((y,i)=>[3,y,13+i%2*3,y,1.4,.5,'#ffe8b0',0,1])],
 mstm:c=>[[21,4,23,22,5.4,5,'#7a5434'],[23,24,24,29,5,4.6,SKN_],[24,31,34,33,4,3,SKN_],...ar(26,36,16,.15,PI-.15,10,1.5,'#d8b070',.4),[26,37,18,45,1.2,.6,'#ffd080',0,1],[26,37,28,46,1.2,.6,'#ffd080',0,1],[26,37,38,43,1.2,.6,'#ffd080',0,1]],
 mech:c=>[...fs(16,24,.72,SKN_),...ar(24,24,9,-.8,.8,6,1.8,'#d8e8ff',0,1),...ar(24,24,14,-.8,.8,8,1.4,'#90b0f0',0,1),...ar(24,24,19,-.8,.8,9,1,'#6080c0',0,1)],
 mspk:c=>[...fs(17,30,.8,SKN_),[27,20,32,13,1.2,1,'#c0e0ff',0,1],[32,13,31,9,1,1,'#c0e0ff',0,1],[31,9,39,3,1,.4,'#fff',0,1],[29,26,37,24,1.2,1,'#c0e0ff',0,1],[37,24,38,20,1,1,'#c0e0ff',0,1],[38,20,45,18,1,.4,'#fff',0,1]],
 mhnd:c=>[...pm(23,24,1.05,'#8a8070'),[14,24,20,30,.8,.8,'#3a342c'],[20,30,18,36,.8,.6,'#3a342c'],[28,20,31,28,.8,.6,'#3a342c'],[6,42,42,42,3.4,3.4,'#5a4a38'],[12,38,12,38,3,3,'#6e5a44'],[36,38,36,38,3,3,'#6e5a44']],
 msnt:c=>[[42,6,26,22,1.6,3.4,'#b8c0cc',1],[44,4,42,6,1,1.6,'#e8f0f8',1],...pm(19,27,.9,c),[30,14,36,20,1.2,.4,'#fff4c8',0,1],[22,8,26,14,1.2,.4,'#fff4c8',0,1]],
 mscv:c=>[...bd(24,24,9,7,'#a86a34',2.4),...[0,1,2,3,4,5,6,7].flatMap(i=>{const w=i*PI/4+.3,x=Math.cos(w),y=Math.sin(w);return[[24+x*12,24+y*12,24+x*17,24+y*17,.4,1.2,'#ffc060',0,1],[24+x*19,24+y*19,24+x*19,24+y*19,2.3,2.3,'#e8b850',.4]]})]};
for(const k in IC)GL[k]=c=>IC[k](c).map(l=>[l[0],48-l[1],l[2],48-l[3],...l.slice(4)])}
