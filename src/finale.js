// Фінал: бога вбито, і світ гине слідом за ним. Усе грається, без сцен-картинок.
// S.a.fz: 0 дім, де майже нікого немає, портал в останню мить; 1 безодня, де дух давав завдання: печать згасла; 2 останній острів: бар'єр, розмова з духом і Сєвою.
// Далі бар'єр ламається (FZC, fzFin): портал не встигає, острів розсипається, усі троє падають (fzDrop), потім картини й кінець.
// S.a.fv=3 версія фіналу: хто пройшов версію 2, починає від острова, хто старішу, від дому. S.a.ft стає 1 після падіння, S.a.frw не дає нагороду вдруге.
// Нічого важкого в кадрі: земля обсипається шматками через flcStale. Бар'єр малюється лініями на всіх рівнях графіки.
const FZ=()=>a5Ph()?(S.a.fz|0)+1:0,FZN=['Дім','Безодня','Останній острів'],FZI=[98,98],FZR=7.2,FZA=[.3,4.55,2.5];
/* --- кольори: дім вигорілий, острів холодний --- */
Object.assign(TH,{35:{bg:'#0a0809',amb:[112,104,108],fog:'#141012'},38:{bg:'#05080f',amb:[112,122,142],fog:'#0c1622'}});
const srFz=surf;surf=function(t,u,v){if(t!=35&&t!=38)return srFz(t,u,v);const s=srFz(t==35?0:34,u,v),c=s[1],m=c[0]*.3+c[1]*.5+c[2]*.2;return[s[0],t==38?[m*.42+c[0]*.1+10,m*.6+c[1]*.2+12,m*.62+c[2]*.3+18]:c.map((q,i)=>mix(q,m*[1.04,.98,.98][i],.72)*.86),0]};
const scFz=scene;scene=function(t){if(t!=35&&t!=38)return scFz(t);if(SETS[t])return SETS[t];const D=[ob('nzt')];return SETS[t]={f:floorSet(t),c:null,cd:null,tr:D,lo:D}};
// підлога нових місць готується наперед по кілька плиток за кадр, щоб перехід не фризив
const FZF={},FZK=[35,1,38];let FZJ=null;function fzTile(t,tx,ty){const im=new ImageData(32,16);let wt=0;for(let y=0;y<16;y++){const hw=y<8?y*2+2:(15-y)*2+2;for(let x=16-hw;x<16+hw;x++){const X=(x-15.5)/16,Y=(y+.5)/8,u=(X+Y)/2+tx+GP,v=(Y-X)/2+ty+GP;let c;{const s=surf(t,u,v),e=.045,g=(surf(t,u+e,v)[0]-surf(t,u-e,v)[0])*1.5+(surf(t,u,v+e)[0]-surf(t,u,v-e)[0])*.45,l=clamp(1+g*1.35,.42,1.9);c=s[1].map(q=>q*l);if(s[2]==1){wt++;const gl=vn(u*2.4,v*5.5,38,81);if(gl>.74)c=c.map((q,i)=>q+[34,48,54][i])}else if(s[2]){const gl=sm(.62,.8,vn((u-v)*.7+20,(u+v)*.35,64,83));c=c.map(q=>q*(1+gl*.55))}}const i=(y*32+x)*4;for(let q=0;q<3;q++)im.data[i+q]=Q(c[q],x+(tx-ty)*16+256,y+(tx+ty)*8);im.data[i+3]=255}}const c=cnv(32,16);c.getContext('2d').putImageData(im,0,0);c.wt=wt>90;return c}
const fsFz=floorSet;floorSet=function(t,car){if(!car&&FZJ&&FZJ.t==t)while(!FZF[t])fzWarm(50);return!car&&FZF[t]||fsFz(t,car)};
let FZWT=0;function fzWarm(ms){const e=performance.now()+ms;while(performance.now()<e){if(!FZJ){const t=FZK.find(t=>!FZF[t]&&!SETS[t]);if(t==null)return;FZJ={t,o:Object.assign([],{wet:[]})}}const{t,o}=FZJ,i=o.length,c=fzTile(t,i%GP,i/GP|0);o.push(c);o.wet.push(c.wt);if(o.length==GP*GP){FZF[t]=o;FZJ=null}}}
/* --- карти --- */
const FZH=[57.5,64],FZG_=[58.5,50.5];
function fzHome(){const a=S.a,w=S.tw;let m;S.a={...a,n:0,ret:null};S.tw=1;try{m=genTown()}finally{S.a=a;S.tw=w}
 const C=56,r=rng(41),{g,wl}=m,ash=[],liv=[];for(const o of m.obj)if(['npc','merch','guard'].includes(o.k)&&o.n!='tin'){if(['eld','heal','smith'].includes(o.n)||o.k=='guard'&&liv.filter(q=>q.k=='guard').length<1&&o.y>C-8)liv.push(o);else ash.push([o.x,o.y])}
 // від табору лишилися земля, уламки частоколу й кілька речей, а з людей четверо
 const far=(o,d)=>[FZH,FZG_,[58,57]].every(p=>Math.hypot(o.x-p[0],o.y-p[1])>d);
 const keep=o=>o.k=='prop'&&far(o,3)&&(/^pal/.test(o.im)?r()<.3:/^(tent|cart|well|forge)/.test(o.im)?r()<.5:r()<.25);m.obj=m.obj.filter(keep);
 for(let i=0;i<N*N;i++){const x=i%N-C,y=(i/N|0)-C,b=Math.sin(Math.atan2(y,x)*9)*1.6;wl[i]=0;g[i]=Math.max(Math.abs(x),Math.abs(y))<=16+b&&Math.abs(x)+Math.abs(y)<=24+b?1:0}
 m.obj=m.obj.filter(o=>g[(o.y|0)*N+(o.x|0)]);m.obj.push({k:'prop',im:'fzcool',x:C+.5,y:C+.5});for(const o of m.obj){const i=(o.y|0)*N+(o.x|0);g[i]=0;wl[i]=4}
 for(const[x,y]of ash)m.obj.push({k:'fza',x,y});m.obj.push(...liv);
 m.dec=m.dec.map(d=>[d[0],d[1],'rub',0]);return Object.assign(m,{n:35,mobs:[],lights:[],lz:null,start:{x:FZH[0],y:FZH[1]},ex:{x:C,y:C}})}
// безодня духа: той самий острівець, але печать згасла, свічок і мосту до воріт немає
function fzAbyss(){const m=genCult(),C=56;m.obj=m.obj.filter(o=>o.k=='prop'&&o.x<C);m.dec=m.dec.map(d=>d[2]=='candle'?[d[0],d[1],'rub',0]:d);m.obj.push({k:'fzo',i:4,x:C+.5,y:C+.5},{k:'fza',x:C+4.6,y:C-2.4},{k:'fza',x:C-3.4,y:C+2.2});return Object.assign(m,{start:{x:C+3.2,y:C+4.6}})}
function fzIsle(){const r=rng(515),m=a2Base(38,r),[X,Y]=FZI;m.dig(X,Y,10.2,1);
 // довкола порожнеча: від світу лишився сам острів; після кінця немає вже й острова
 if(S.a.ft){m.g.fill(0);m.wl.fill(0);m.obj=[];return Object.assign(m,{town:1,start:{x:X,y:Y},ex:{x:X,y:Y},cx:-99,cy:-99})}
 const blk=(x,y)=>{const j=(y|0)*N+(x|0);m.g[j]=0;m.wl[j]=4};
 FZA.forEach((a,i)=>{const x=X+Math.cos(a)*6.1,y=Y+Math.sin(a)*6.1;m.obj.push({k:'fzo',i,x,y});blk(x,y)});m.obj.push({k:'fzo',i:3,x:X,y:Y});blk(X,Y);
 for(let i=0;i<120;i++){const a=r()*TAU,q=Math.sqrt(r())*9.6,x=X+Math.cos(a)*q,y=Y+Math.sin(a)*q;if(m.g[(y|0)*N+(x|0)]&&q>1.7)m.dec.push([x,y,r()<.8?'fzgr'+(r()*3|0):'rub',0])}
 m.obj.push({k:'frs',x:X-2.1,y:Y+.7,m:'idle',a:0,dir:1});return Object.assign(m,{town:1,start:{x:X+2,y:Y+3.4},ex:{x:X,y:Y},cx:-99,cy:-99})}
const gtFz=genTown;genTown=function(){const f=FZ();return f&&!dzOn()?[fzHome,fzAbyss,fzIsle][Math.min(f,3)-1]():gtFz.apply(this,arguments)};
/* --- малюнки --- */
for(let i=0;i<3;i++){OBJ['fzst'+i]=()=>{const c=['#565e6c','#6c7482','#434a58'],h=1.05+i*.16;return pr([[[-.17,0,0],[-.15,0,h],.2,.17,c[0]],[[.13,.02,0],[.12,.02,h*.8],.21,.16,c[1]],[[-.02,.12,0],[-.02,.1,h*.62],.17,.13,c[2]],[[-.2,0,h],[-.06,0,h+.2],.13,.07,c[1]],[[.14,0,h*.8],[.24,0,h*.86],.1,.05,c[0]],[[.4,.1,0],[.42,.1,.1],.14,.09,c[2]],[[-.42,.05,0],[-.4,.05,.07],.12,.08,c[0]]],76,120,106,40,PI/2)};
 OBJ['fzgr'+i]=()=>{const s=ob('tuft'+i),c=cnv(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=['rgba(120,136,140,.6)','rgba(130,130,156,.6)','rgba(96,116,120,.6)'][i];x.fillRect(0,0,c.width,c.height);c.oy=s.oy;return c}}
OBJ.fzash=()=>{const c=cnv(40,20),x=c.getContext('2d'),r=rng(8);for(let i=0;i<150;i++){const a=r()*TAU,q=Math.sqrt(r()),h=(1-q)*5;x.fillStyle=(a=>a[r()*4|0])(['#5a5452','#6e6866','#48423f','#8a8480']);x.fillRect(20+Math.cos(a)*q*15|0,13+Math.sin(a)*q*4-h|0,2,1)}c.oy=14;return c};
// вогнище без вогню: ті самі поліна, лише попіл
OBJ.fzcool=()=>{const s=ob('cool'),c=cnv(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(70,64,64,.35)';x.fillRect(0,0,c.width,c.height);c.oy=s.oy;return c};
/* --- попіл: постать розсипається згори вниз --- */
const FZG={},fzGray=k=>{if(FZG[k])return FZG[k];const s=frame(k,'idle',0,2),c=cnv(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(74,68,68,.5)';x.fillRect(0,0,c.width,c.height);c.oy=s.oy;return FZG[k]=c};
function fzDie(o,d){if(o.fd)return;o.fd=T+(d||0)}
const fzGo=o=>{const i=M.obj.indexOf(o);if(i<0)return;M.obj[i]={k:'fzd',n:o.n||'guard',im:o.k=='guard'?o.sk||'mek':o.n,x:o.x,y:o.y,t:T};SN.drop();kdSnd(420,120,.9,.07)};
// печать, з якої пішла сила: ті самі кола, але розірвані
function fzSeal(e,lit){const k=FZO[4]?clamp((T-FZO[4])/4.4,0,1):0,c=k?'#b890ff':'#5a4a58';g.globalAlpha=k?.35+.6*k:.6;g.strokeStyle=c;g.lineWidth=k?2:1;for(const[r,n]of[[3,11],[2.6,9],[1.1,5]])for(let i=0;i<n;i++){if(!k&&hash(i,r*9|0)<.45)continue;g.beginPath();for(let j=0;j<=4;j++){const w=(i+j/4*(k?1:.8))*TAU/n,[x,y]=iso(e.x+Math.cos(w)*r,e.y+Math.sin(w)*r);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 if(k){g.beginPath();for(let i=0;i<=7;i++){const w=i*3*TAU/7+T*.5,[x,y]=iso(e.x+Math.cos(w)*2.6,e.y+Math.sin(w)*2.6);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();const[a,b]=iso(e.x,e.y);lit(a,b-20,60+150*k,'#b890ff')}g.globalAlpha=1}
const qdFz=qDraw;qDraw=function(e,a,b,put,lit){
 if(e.k=='frs'&&FZ()==3){const n=labels.length,r=qdFz(e,a,b,put,lit);if(fx.some(f=>f.k=='t'&&f.o==e))labels.length=n;return r}// підпис не лізе на репліку
 if(e.k=='fzt'&&e.ap<=0)return 1;
 if(e.k=='fzt'){shd(e.x,e.y,.5);shadeBk(a,b);sprite('tin',...npcAn(e),e.dir==null?2:e.dir,e.x,e.y,{a:.92*Math.max(.02,e.ap),z:6+Math.sin(T*2)*3});shadeFx(e,a,b,lit);return 1}
 if(e.k=='fza'){put(ob('fzash'));return 1}
 if(e.k=='fzd'){const u=clamp((T-e.t)/1.7,0,1),im=fzGray(e.im),top=im.top||0,H=im.height-top;g.globalAlpha=Math.min(1,u*2);put(ob('fzash'));g.globalAlpha=1;for(let y=0;y<H;y+=2){const k=u*1.25-y/H-hash(y,3)*.14;if(k>0&&k<.12)g.globalAlpha=.4;else if(k>=.12)continue;else g.globalAlpha=1;g.drawImage(im,0,top+y,im.width,2,(a-im.width/2+(k>-.12?(hash(y,T*20|0)-.5)*5:0))|0,b-im.oy+top+y|0,im.width,2)}g.globalAlpha=1;if(!calm&&u<.95&&Math.random()<.6)fx.push({k:'p',x:e.x+rnd(-.3,.3),y:e.y+rnd(-.3,.3),z:H*(1-u)*.8,vx:rnd(.4,1.6),vy:rnd(-1.2,-.2),vz:rnd(10,40),c:pick(['#8a8480','#5a5452','#b0a8a4']),t:.9,b:2});return 1}
 if(e.k=='fzo'){const lb=(s,y)=>labels.push({x:a,y:b-y,s,c:'#c8c0bc',o:e});
  if(e.i==4){if(!FZO[4]&&!JG){ell(e.x,e.y,1.5+.1*Math.sin(T*3),'#ffd060',1.4);lb('Стати на печать (G)',30)}return 1}
  if(e.i==3){put(ob('cool'));flame(a,b-4,18,T,16);lit(a,b-10,170,'#ff9a4a');return 1}
  // камінь бар'єра: доки мовчить, сірий, а запалений тримає промінь
  const t=FZC&&FZC.b?0:FZO[e.i],k=t?clamp((T-t)/.7,0,1):0;put(ob('fzst'+e.i));if(!t){if(!e.i&&FZ()==3&&!FZC){ell(e.x,e.y,1.3+.1*Math.sin(T*3),'#ffd060',1.4);lb('Поставити бар’єр (G)',66)}return 1}
  g.fillStyle='#cfe0ff';for(let i=0;i<5*k;i++){g.fillRect(a-1+(i%2?1:-1)|0,b-12-i*7|0,3,1);g.fillRect(a|0,b-14-i*7|0,1,5)}const f=FZD?clamp(1-(T-FZD)/1.2,0,1):1;if(f>0){g.save();g.globalCompositeOperation='lighter';for(const[w,o]of[[9,.16],[4,.3],[1.4,.8]]){g.globalAlpha=o*k*f;g.fillStyle=w<2?'#fff':'#8fb0ff';g.fillRect(a-w/2,b-50-190*k,w,190*k)}g.restore()}lit(a,b-30,60+70*k,'#8fb0ff');return 1}
 return qdFz(e,a,b,put,lit)};
/* --- бар'єр: купол із променів, що тримається на трьох каменях --- */
let FZD=0,FZB=[],FZBT=0;
const arFz=arena;arena=function(LG){arFz(LG);const f=FZ();if(!f||dzOn())return;if(f==2){const e=M.obj.find(o=>o.k=='fzo');if(e)fzSeal(e,(a,b,r,c)=>LG.push([a,b,r,c]));return}if(f!=3||!FZD||FZC&&FZC.b)return;
 const k=clamp((T-FZD)/.7,0,1),[X,Y]=FZI;ell(X,Y,FZR,'rgba(120,150,255,'+.05*k+')');g.strokeStyle='#8fb0ff';for(const[r,w,o]of[[FZR,2,.8],[FZR-.35,1,.45]]){g.globalAlpha=o;g.lineWidth=w;for(const s of FZA){g.beginPath();for(let j=0;j<=12;j++){const q=s+(j/12*2-1)*k*TAU/6*1.04,[x,y]=iso(X+Math.cos(q)*r,Y+Math.sin(q)*r);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}
 g.fillStyle='#cfe0ff';g.globalAlpha=.7*k;for(let i=0;i<30;i++){const w=i*TAU/30+T*.05,[x,y]=iso(X+Math.cos(w)*(FZR-.18),Y+Math.sin(w)*(FZR-.18));g.fillRect(x-1|0,y-2|0,1+i%3,1);if(i&1)g.fillRect(x|0,y-2|0,1,4)}g.globalAlpha=1};
function fzDome(LG){if(FZC&&FZC.b){fzShards();return}const k=clamp((T-FZD-.3)/1.5,0,1);if(k<=0)return;const e=1-(1-k)*(1-k),[a,b]=iso(...FZI),A=FZR*22.63,H=A*.84,q=e*PI/2,pt=(f,t)=>[a+A*Math.cos(t)*Math.cos(f),b+A*.5*Math.cos(t)*Math.sin(f)-H*Math.sin(t)];
 g.strokeStyle='#8fb0ff';g.lineWidth=1;const n=GF.l>1?6:10;for(let i=0;i<n;i++){const f=i*TAU/n+T*.05,fr=Math.sin(f)>0;g.globalAlpha=fr?.3:.14;g.beginPath();for(let j=0;j<=8;j++){const[x,y]=pt(f,j/8*q);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 for(const t of[.42,.84,1.2])if(t<q){g.globalAlpha=.2;g.beginPath();g.ellipse(a,b-H*Math.sin(t),A*Math.cos(t),A*.5*Math.cos(t),0,0,TAU);g.stroke()}
 if(FZC)fzCrk(pt);
 // край купола і передня дуга яскравіші
 g.globalAlpha=.55;g.strokeStyle='#b8ccff';g.beginPath();for(let j=0;j<=24;j++){const w=PI+j/24*PI,x=a+Math.cos(w)*A,y=b+Math.max(Math.sin(w)*H*1.02,-H*Math.sin(q));j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
 if(k<1){g.globalAlpha=1-k*.6;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.ellipse(a,b-H*Math.sin(q),A*Math.cos(q)+.1,A*.5*Math.cos(q)+.1,0,0,TAU);g.stroke();g.lineWidth=1}
 // уламки б'ються об купол
 for(const h of[...FZB]){const u=T-h.t,[x,y]=pt(h.f,h.q),dx=Math.cos(h.f)*70,dy=-150;if(u<.55){const z=1-u/.55,X=x+dx*z,Y=y+dy*z,s=h.s;g.globalAlpha=1;pg('#0c0a10',[X-s,Y],[X,Y+s*1.2],[X+s,Y]);pg('#5a5866',[X-s,Y],[X,Y-s*.6],[X+s,Y],[X,Y+s*.5]);continue}
  const z=(u-.55)/.8;if(z>1){FZB.splice(FZB.indexOf(h),1);continue}if(!h.d){h.d=1;kdSnd(420,70,.5,.05)}g.strokeStyle='#e0eaff';for(const o of[0,.25]){const r=(z-o)*34;if(r<=0)continue;g.globalAlpha=(1-z)*.8;g.beginPath();g.ellipse(x,y,r,r*.7,0,0,TAU);g.stroke()}g.fillStyle='#5a5866';for(let i=0;i<4;i++){const w=hash(i,h.t*9|0)*2-1;g.globalAlpha=1-z;g.fillRect(x+w*40*z+Math.cos(h.f)*20*z|0,y+z*z*60-z*20|0,2,2)}if(z<.4)LG.push([x,y,70*(1-z),'#a8c0ff'])}
 g.globalAlpha=1;LG.push([a,b-40,210*e,'#6a88d0'])}
/* --- повітря: попіл і жар --- */
const aiFz=air;air=function(n,LG){const f=FZ();if(!f||dzOn())return aiFz(n,LG);if(!calm&&!GF.l){const W=LW+60,H=LH+60,wr=(v,m)=>((v%m)+m)%m;for(let i=0;i<(f==3?34:60);i++){const s=hash(i,95),z=.5+s,x=wr(hash(i,93)*W-cam[0]*(.9+s*.25)+Math.sin(T*.6+i)*12*z,W)-30,y=wr(hash(i,94)*H-cam[1]*(.9+s*.25)+T*(14+22*s)*(f==3?1:-1),H)-30;g.globalAlpha=.3+s*.4;g.fillStyle=i%7||f==3?(i%2?'#6e6866':'#9a9490'):'#ff8a40';g.fillRect(x|0,y|0,s>.7?2:1,s>.7?2:1)}g.globalAlpha=1}if(f==3&&FZD)fzDome(LG)};
/* --- земля відлущується навмання, звідусіль; цілою лишається тільки стежка від героя до мети --- */
let FZW=0,FZO=[0,0,0,0,0],FZT=0,FZX=0;
// земля падає справжніми плитами (crack.js): плита рушає, лише якщо жодної її клітинки не треба берегти
function fzCut(X,Y,R,keep,o){let n=0;for(const p of plNear(X,Y,R+.7)){if(p.st||!plHas(p))continue;let ok=1;for(const i of p.ce)if(keep(i%N+.5,(i/N|0)+.5,i)){ok=0;break}if(!ok)continue;plDrop(p,o?0:rnd(0,.22),o);n++}return n}
const FZQ=new Int32Array(N*N),FZB_=new Int32Array(N*N);
// клітинки, які чіпати не можна: під ногами, біля мети й найкоротша стежка між ними
function fzSafe(){const S_=new Uint8Array(N*N),mark=(x,y,r)=>{for(let v=-r|0;v<=r;v++)for(let u=-r|0;u<=r;u++)if(Math.hypot(u,v)<=r+.3){const i=((y|0)+v)*N+(x|0)+u;if(i>=0&&i<N*N)S_[i]=1}},f=FZ(),u=T-FZT;for(const d of dr)mark(d.x,d.y,1);
 if(f==3){mark(...FZI,FZR+.2);mark(P.x,P.y,2.2);return S_}
 // удома під ногами щосекунди менше землі
 mark(P.x,P.y,f==1?clamp(4-u*.3,1.6,4):2.6);const G=JG&&JG.o||f&&fzGoal()||M.obj.find(o=>o.n=='tin');if(!G)return S_;mark(G.x,G.y,f==1?clamp(5-u*.35,2.2,4):f==2?3:4);
 FZB_.fill(-1);const s=(P.y|0)*N+(P.x|0),t=(G.y|0)*N+(G.x|0);let h=0,n=0,e=-1;FZQ[n++]=s;FZB_[s]=s;while(h<n){const i=FZQ[h++];if(Math.abs(i%N-t%N)+Math.abs((i/N|0)-(t/N|0))<3){e=i;break}for(const k of[1,-1,N,-N,N+1,N-1,-N+1,-N-1]){const j=i+k;if(FZB_[j]<0&&M.g[j]&&(k==1||k==-1||k==N||k==-N||M.g[i+(k>0?N:-N)]&&M.g[j-(k>0?N:-N)])){FZB_[j]=i;FZQ[n++]=j}}}
 for(let i=e;i>=0&&i!=s;i=FZB_[i])mark(i%N,i/N|0,1.2);
 // стрілка веде в обхід дірок: остання точка стежки, до якої можна йти прямо
 const L=[];for(let i=e;i>=0&&i!=s;i=FZB_[i])L.push(i);M.fzw=null;for(let q=L.length-1;q>=0&&L.length-q<16;q--){const x=L[q]%N+.5,y=(L[q]/N|0)+.5,n=Math.ceil(Math.hypot(x-P.x,y-P.y)*3);let ok=1;for(let k=1;k<=n&&ok;k++){const X=mix(P.x,x,k/n),Y=mix(P.y,y,k/n);if(sol(X-.35,Y-.35)||sol(X+.35,Y+.35)||sol(X-.35,Y+.35)||sol(X+.35,Y-.35))ok=0}if(ok||!M.fzw)M.fzw={x,y}}return S_}
function fzFall(dt){if((FZW-=dt)>0)return;const f=FZ(),u=T-FZT;FZW=f==1?rnd(.05,.12)*(GF.l>1?1.5:1):f==2?rnd(.1,.26):f==3?FZD?rnd(.35,1):rnd(.1,.24):rnd(.07,.2);const S_=fzSafe(),O=f==3?{x:FZI[0],y:FZI[1]}:P,R=f==3?4.4:18;
 for(let q=0;q<60;q++){const w=rnd(0,TAU),r=(f==3?FZR:2)+Math.sqrt(Math.random())*R,x=O.x+Math.cos(w)*r|0,y=O.y+Math.sin(w)*r|0,i=y*N+x;if(x<3||y<3||x>N-4||y>N-4||!(M.g[i]||M.wl[i])||S_[i])continue;fzCut(x+.5,y+.5,f==1?rnd(1.2,2.4+Math.min(1.4,u*.2)):f==0?rnd(.9,3):rnd(.8,f==3?1.7:2.1),(a,b,j)=>S_[j]);if(Math.random()<.3)kdSnd(150,50,.7,.08*clamp(1.2-r/24,.2,1)*(f==3&&FZD?.5:1));return}}
/* --- портал духа: герой сам у нього стрибає --- */
function fzPort(x,y,f,s){if(JG)return;const t=M.obj.find(o=>o.k=='fzt')||P,o={k:'jgt',x,y};M.obj.push(o);JG={o,sp:t,ice:0,f,st:0,t:0,tin:s};kdDrone(58,2.6,.18);kdSnd(140,1900,2.1,.2)}
const fzTo=z=>{S.a.fz=z;S.a.fv=3;S.tw=7;enter();P.x=M.start.x;P.y=M.start.y;P.dir=dirOf(0,-1);P.fall=null;P.jz=0;P.inv=2;flash=.2;banner=null;xAn('wake',1.7,1);save()};
// слова духа в польоті
const ktFz=kdTunnel;kdTunnel=function(u){const O=JG;if(O&&O.tin&&KTT)KTT=()=>{const W=tx.width,H=tx.height,k=tx.k;q.textAlign='center';const s=O.tin,v=Math.min((u-.15)*5,(2-u)*9);if(v>0){q.globalAlpha=Math.min(1,v);q.font=`${24*k}px ${FNT}`;q.lineWidth=24*k*.2;q.strokeStyle='#000';q.strokeText(tr(s),W/2,H*.2);q.fillStyle='#d8c8ff';q.fillText(tr(s),W/2,H*.2)}q.globalAlpha=1};return ktFz(u)};
// дух пливе туди, де він потрібен, а в портал стрибає слідом
function fzPal(dt,f){const t=M.obj.find(o=>o.k=='fzt'||o.k=='npc'&&o.n=='tin');if(!t)return;if(JG&&JG.st>1){return}
 if(!f)return;const A=FZA[1],[X,Y]=FZI,F=f==1?[FZG_[0]+1.6,FZG_[1]-1.4]:f==2?[56.9,54.2]:FZO[0]&&!FZD?[X+Math.cos(A)*4.6,Y+Math.sin(A)*4.6]:[X+1.7,Y-1.5],dx=F[0]-t.x,dy=F[1]-t.y,d=Math.hypot(dx,dy);if(d>.15){const v=Math.min(d,(f==1?7.5:4.6)*dt);t.x+=dx/d*v;t.y+=dy/d*v}t.dir=d>1?dirOf(dx,dy):dirOf(P.x-t.x,P.y-t.y)}
const fzT=()=>M.obj.find(o=>o.k=='fzt'),fzS=()=>M.obj.find(o=>o.k=='frs'),fzSay=(l,s)=>{const t=fzT();if(t){say(t,l,'#d8c8ff',s||3);vox('tin',5)}},fzSev=(l,s)=>{const t=fzS();if(t){say(t,l,'#ffe9b0',s||3);vox('frsev',5)}};
/* --- вхід і хід подій --- */
/* --- картини в самому кінці: короля вбито, а світ не спасти (boss/fin.js) --- */
let FZIMG=null;function fzPic(m){const p={};let n=0;for(const k in m){n++;const i=new Image();i.onload=()=>{if(!--n)FZIMG=p};i.src=m[k];p[k]=i}}
TALE.fzk=()=>[{s:'k1',x:'Короля вбито. Тоді здавалося, що це перемога.'},{s:'k2',x:'Але від його тіла пішли тріщини. Крізь табір, крізь вогонь, з якого все почалося.'},{s:'k3',x:'Північ, ліс, пустеля. Уся дорога посипалася вниз.'},{s:'k4',x:'Короля вбито. Але світ уже не спасти.'}];
// повільна мережа: екран чорний, доки картини не прийдуть, і лише за 12 секунд без них
function fzCine(cb){if(FZIMG){cine('fzk',cb);return}fdOut(1,1);const s=S;let n=0;const h=setInterval(()=>{if(S!==s||mode!='play'){clearInterval(h);fdOff();return}if(FZIMG||++n>60){clearInterval(h);FZIMG?cine('fzk',cb):cb()}else fzArt()},200)}
const fzLast=()=>fzCine(()=>{S.a.fp=1;save();a5Fine();fdIn(900)});
for(const n of[1,2,3,4])SCN['k'+n]={draw(x,W,H,u,t){x.fillStyle='#080308';x.fillRect(0,0,W,H);const I=FZIMG;if(!I)return;const l=GF.l,s=Math.max(W/640,H/360)*(1.02+Math.min(.07,u*.007)),e=1-Math.exp(-u*.5),dr=(k,a,b)=>x.drawImage(I[k],Math.round(a),Math.round(b)),
  man=(k,a,b,z,d,al)=>{const f=frame(k,'idle',(t*(k=='tin'?3:2.4)|0)%4,d);x.globalAlpha=al||1;x.drawImage(f,Math.round(a-f.width*z/2),Math.round(b-f.oy*z),f.width*z,f.height*z);x.globalAlpha=1},shd=(a,b,w)=>{x.fillStyle='rgba(6,0,6,.5)';x.beginPath();x.ellipse(a,b,w,w*.36,0,0,7);x.fill()};
 x.save();x.translate((W-640*s)/2,(H-360*s)/2-(H-360*s?0:6*s));x.scale(s,s);x.imageSmoothingEnabled=false;dr(''+n,0,0);
 if(n<3){x.globalCompositeOperation='lighter';x.globalAlpha=l>1?.4:(.38+.3*Math.sin(t*2.6)+.14*Math.sin(t*7.1))*Math.min(1,u*1.4);x.drawImage(I[n+'g'],0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 if(n==1&&S){shd(492,268,20);man(S.p.cls,492,268,1.6,3)}
 if(n==3){dr('3b',318+u*1.2,52+e*14+u*3);dr('3a',22-u*1.6,74+e*20+u*4.2);dr('3c',196,150+e*26+u*6)}
 if(n==4){dr('4a',-52,196+e*10+u*3.4)}
 // уламки летять униз, попіл здіймається вгору
 if(n>1)for(let j=0;j<(l>1?8:l?14:26);j++){const z=.5+hash(j,7),y=(hash(j,5)*420+t*z*70)%420-30,a=(hash(j,6)*660+t*z*5)%660-10,w=1+z*2.6|0;x.fillStyle=j%3?'#2a1a1e':'#4c3230';x.fillRect(a|0,y|0,w+1,w);if(w>2){x.fillStyle='#8a5c4c';x.fillRect(a|0,y|0,w+1,1)}}
 for(let j=0;j<(l>1?12:l?24:44);j++){const z=.5+hash(j,3);x.globalAlpha=.25+.5*Math.abs(Math.sin(t*2+j));x.fillStyle=j%3?'#ff6a3c':'#ffc890';x.fillRect((hash(j,1)*640+Math.sin(t+j)*12+640)%640|0,((hash(j,2)*360-t*18*z)%360+360)%360|0,z>1.2?2:1,z>1.2?2:1)}
 x.globalAlpha=1;x.restore()}};
function fzArt(){if(!FZG._fin){FZG._fin=1;const s=document.createElement('script');s.src='boss/fin.js';s.onerror=()=>{s.remove();FZG._fin=0};document.head.append(s)}if(!FZG._fal){FZG._fal=1;const s=document.createElement('script');s.src='boss/fall.js';s.onerror=()=>{s.remove();FZG._fal=0};document.head.append(s);const z=document.createElement('script');z.src='boss/drop.js?r=2';document.head.append(z);rubLoad()}}
const enFz=enter;enter=function(){
 // збереження з попередніх версій фіналу починають новий від дому; нагороду, яку вже дали, вдруге не дає
 if(S&&S.a&&A5()&&S.tw==7&&S.a.fin&&S.a.fv!=3){if(S.a.fv!=2)S.a.fz=0;S.a.fv=3;delete S.a.fs;if(S.a.ft){S.a.ft=0;S.a.frw=1}}
 FZC=null;document.body.classList.remove('fe');FZW=.6;FZD=0;FZB=[];FZX=0;FZO=[0,0,0,0,0];const r=enFz.apply(this,arguments),f=FZ();FZT=T;if(A5()&&S.a.n==15&&!dzOn())fzArt();if(!f||!P||dzOn())return r;
 al=[];P.x=M.start.x;P.y=M.start.y;P.hid=0;if(f==3&&S.a.ft){P.hid=1;banner=null;later(.2,S.a.fp?a5Fine:fzLast);return r}M.obj.push({k:'fzt',n:'tin',x:P.x+1.4,y:P.y-.4,ap:1})
 const at=(t,g_)=>later(t,()=>{if(FZ()==f&&mode=='play'&&!(JG&&JG.st>1))g_()});
 if(f==1){at(.9,()=>say(P,'Дім! Де всі?','#e8dcd8',2));at(2.2,()=>fzSay('За вогнище! Біжи! Мені треба кілька вдихів!',2.6));at(4.8,()=>fzPort(FZG_[0],FZG_[1],()=>fzTo(1),'Тримайся мого голосу. Я поруч.'));at(9.5,()=>fzSay('Зараз! Воно падає!',2.4))}
 if(f==2){at(.8,()=>say(P,'Тут ти давав мені завдання.','#e8dcd8',2.4));at(9,()=>{if(!FZO[4])fzSay('Стань на печать. Її вистачить на один стрибок.',3.4)})}
 if(f==3&&!S.a.ft){const q=(t,g_)=>at(t,()=>{if(!FZO[0])g_()});q(1,()=>fzSev('О. Живые. А я думал, это меня одного штормит.',3.2));q(4.4,()=>say(P,'Сєво? Ти як тут?','#ffe0b0',2.2));q(6.8,()=>fzSev('Лёг в лесу. Проснулся, леса нет. Бутылка есть.',3.4));q(10.4,()=>fzSay('Потім! Воно йде сюди. Каміння, швидко!',3))}
 return r};
// Сєва живе своїм життям і тут
function fzSv(dt){const o=fzS();if(!o)return;if(!(TK&&TK.sp=='frsev'))o.a=(o.a||0)+dt;const set=m=>{o.m=m;o.a=0};if(o.m=='walk'){const[X,Y]=o.go,x=X-o.x,y=Y-o.y;dzStep(o,Math.atan2(y,x),3.2,dt);if(Math.hypot(x,y)<.7||o.a>4)set('sway');return}
 if(o.m=='drink'&&o.a>1.9||o.m=='sway'&&o.a>2.4||o.m=='up'&&o.a>1.6)set('idle');else if(o.m=='fall'&&o.a>1)set('lie');else if(o.m=='lie'&&o.a>3)set('up');else if(o.m=='idle'&&o.a>3){o.dir=dirOf(P.x-o.x,P.y-o.y);set(Math.random()<.45?'drink':'sway')}}
function fzHits(dt){if(!FZD||T-FZD<2.4||(FZBT-=dt)>0)return;FZBT=rnd(.5,1.7);if(FZB.length<4)FZB.push({t:T,f:rnd(0,TAU),q:rnd(.25,1.25),s:rnd(4,9)});{const w=rnd(0,TAU),r=rnd(11,22);plRock(FZI[0]+Math.cos(w)*r,FZI[1]+Math.sin(w)*r,330,{vz:-40,vx:0,vy:0,b:Math.random()<.3})}}
// в арені ніщо не лишається висіти: ні саме тіло, ні стовпи й кристали довкола
let FZLT=0;function fzLoose(dt){for(const c of corp)if(c.boss){if(!c.fl){if(!plNear(c.x,c.y,2.6).some(plHas)){c.fl=T;stSnd('fall',.7);kdSnd(120,24,1.8,.2)}}else if(T-c.fl>2.6)c.gone=1}corp=corp.filter(c=>!c.gone);
 if((FZLT-=dt)>0)return;FZLT=.22;const o=M.obj.find(o=>(o.k=='prop'||o.k=='torch')&&!M.g[(o.y|0)*N+(o.x|0)]&&!plNear(o.x,o.y,1.8).some(plHas));if(o)fzDn(o,ob(o.k=='prop'?o.im:o.k),rnd(-1,1))}
const spFz=step;step=function(dt){spFz(dt);if(!P||DEMO||!M||mode!='play')return;if(A5()&&S.a.n==15&&!boss&&!dzOn()&&!es.some(e=>e.hp>0&&e.st!='idle')&&FZ()<3&&(!FZ()||T>FZWT)){fzWarm(3);FZWT=T+.12}// коли все вже сиплеться, земля наступних місць готується зрідка, а на острові зовсім ні
 const f=FZ(),J=JG&&JG.st>1;if(!f&&S.tw==2&&A5()&&S.a.n==15&&S.a.bd&&!boss&&!dzOn()){if(!M.bd0){M.bd0=T;const c=corp.find(c=>c.boss)||M.ar||P;M.bdp=[c.x,c.y]}const u=T-M.bd0;
  if(u>4&&!M.ck){M.ck=1;SN.boom();kdSnd(240,40,1.6,.2);plWave(...M.bdp,{v:8,R:24,k:.72,h:1,w:4.8,tr:1});plWave(...M.bdp,{v:9,R:30,k:.98,h:1,w:2.8,d:1.3});stSnd('roar',.5)}
  if(!J&&u>6.4){const w=FZW;fzFall(dt);if(FZW>w)FZW*=clamp(3.4-(u-6.4)*.5,1,3.4)}if(u>7)fzLoose(dt);fzPal(dt,0);return}if(!f||dzOn())return;
 if(FZC);else if(!J)fzFall(dt);else if(f<3&&JG.t>JT[1]+.55&&!FZX){// відштовхнулися, і земля падає вся одразу
  FZX=1;fzCut(JG.o.x,JG.o.y,7,()=>0,{hv:.1});SN.boom();kdSnd(180,40,1.4,.2)}
 if(!FZC)fzPal(dt,f);
 for(const o of[...M.obj])if(o.fd&&o.fd<=T)fzGo(o);else if(o.k=='fzd'&&T-o.t>1.8)o.k='fza';
 if(f==1){// останні люди вдома: встигають сказати по слову
  const L=M.obj.filter(o=>!o.fd&&(o.k=='guard'||o.k=='npc'));for(const o of L)if(T-FZT>1.6+L.length*.2&&(Math.hypot(o.x-P.x,o.y-P.y)<6||T-FZT>1.4+hash(o.x|0,o.y|0)*3.6)){say(o,FZL[o.n]||'Капітане... я тримав ворота.','#ffe0d0',2.2);vox(VX[o.n]?o.n:'capt',4);fzDie(o,1.4);break}}
 if(f==3){airWarm();airWarmP(1)}if(f==3&&FZC){fzFin(dt);return}
 if(f==3){fzSv(dt);fzHits(dt);if(FZD&&!S.a.ft){if(!M.ft1&&T-FZD>9||M.ft1&&!M.ft2)fzTalk();else if(M.ft2&&T-M.ft2>11)fzBreak();if(!M.ck&&T-FZD>2){M.ck=1;for(const s of M.isl||[])if(!(s.i&1))plWave(s.x,s.y,{v:1.2,R:s.r+2,k:.8,w:2,h:1,d:rnd(0,26)})}}const x=P.x-FZI[0],y=P.y-FZI[1],d=Math.hypot(x,y);if(FZD&&d>FZR-.5){P.x=FZI[0]+x/d*(FZR-.5);P.y=FZI[1]+y/d*(FZR-.5)}}};
const FZL={eld:'Ти повертаєшся... Я ж казав, що ти повернешся.',heal:'Не чіпай мене. Розсиплюся.',smith:'Залізо сиплеться, як пісок. І я теж.'};
// під час розмови на острові світ за бар'єром сиплеться далі
const ttFz=talkTick;talkTick=function(dt){ttFz(dt);if(TK&&TK.fz&&FZ()==3){fzFall(dt);fzHits(dt);fzSv(dt)}};
// у розмові двоє: третій знак рядка каже, хто говорить
const tlFz=talkL;talkL=function(){const k=TK;if(k&&k.fz){const s=k.l[k.i][3]=='s';k.sp=k.vx=s?'frsev':'tin';k.nm=s?'Сєва':NPC.tin.n}return tlFz()};
/* --- камені, розмова, кінець --- */
const FZE=[['b','Тримає.'],['h','Що там, за ним?'],['b','Нічого. Ні лісу, ні пустелі, ні півночі.'],['b','А таверна?','sway','s'],['b','І таверни.'],['b','Вот теперь я понял. Это конец.','stand','s'],
 ['h','Ми ж перемогли. Він мертвий.'],['b','Він був порожнечею. І кришкою над нею теж. Ми витягли корок.'],['b','Первый раз в жизни жалею, что кто-то что-то открыл.','drink','s'],
 ['h','Куди тепер?'],['b','Нікуди. П’ять тисяч років я завжди знав, де двері. Дверей більше немає.'],['h','Отже, це кінець.'],['b','Так. Це кінець.',1],
 ['b','Ну, значит, никуда не опаздываем. Тут как раз на троих.','drink','s'],['b','Я не пив п’ять тисяч років.'],['b','Тем более.','stand','s'],['h','Лишаймося.'],['b','Лишаймося.']];
for(const l of FZE)if(l[3])DZR.add(l[1]);
for(const l of['О-о-о...','О. Живые. А я думал, это меня одного штормит.','Лёг в лесу. Проснулся, леса нет. Бутылка есть.','Держу! Или он меня держит.','За тех, кого нет.','А вот теперь опаздываем.','Ну, за нас.','Долго падаем.'])DZR.add(l);
function fzTalk(){if(FZ()!=3||S.a.ft||FZC||M.ft2)return;if(mode!='play'){later(.5,fzTalk);return}M.ft1=T;tkOpen({fz:1,sp:'tin',nm:NPC.tin.n,vx:'tin',l:FZE,bt:[['Лишитися',()=>{TK=null;M.ft2=T;show('play');P.goal=null;const s=fzS();if(s){s.m='drink';s.a=0}
 later(1.6,()=>fzSev('За тех, кого нет.',3));later(5,()=>fzSay('За тих, хто був.',2.6));later(7.6,fzBreak)}]]})}
function fzEnd(){if(FZ()!=3||S.a.ft)return;if(mode!='play'){later(.5,fzEnd);return}S.a.ft=1;S.done=1;S.p.acts=5;const p=S.p;if(!S.a.frw){S.a.frw=1;p.pt+=3;p.gold+=25000;dots()}S.a.fp=0;save();fzLast()}
function a5Bye(){}
Object.assign(QNR,{fzf:.01,fzr:.01,fzo:2.3,fza:.01,fzd:.01,fzt:.01});const nrFz=qNear;qNear=function(o){if(FZ()==3&&o.k=='frs')return 0;if(o.k!='fzo')return nrFz(o);return o.i==4?!FZO[4]&&!JG:!o.i&&!FZO[0]};
const acFz=act;act=function(){const o=near,f=FZ();if(!o||!f)return acFz();if(o.k!='fzo')return acFz();if(!qNear(o))return;P.goal=null;P.dir=dirOf(o.x-P.x,o.y-P.y);
 FZO[o.i]=T;SN.zap();
 if(o.i==4){xAn('shout',.6);kdDrone(52,2.4,.2);ring(o.x,o.y,3.2,'#b890ff',.9);later(.6,()=>fzSay('П’ять тисяч років я чекав тут. Тепер і чекати нема де.',3.2));later(4,()=>fzSay('Печаті вистачить на один стрибок.',2.4));later(4.4,()=>{if(FZ()==2)fzPort(o.x+.01,o.y+.01,()=>fzTo(2),'Там є острів. Останній.')});return}
 // троє каменів: герой, дух і Сєва
 xAn('shout',.7);ring(o.x,o.y,2.4,'#8fb0ff',.7);kdDrone(65,1.8,.16);say(P,'Тримаю!','#ffe0b0',1.6);const s=fzS(),A=FZA[2],X=FZI[0]+Math.cos(A)*5,Y=FZI[1]+Math.sin(A)*5,lt=i=>{if(FZ()!=3||FZO[i])return;FZO[i]=T;const q=M.obj.find(o=>o.k=='fzo'&&o.i==i);SN.zap();kdDrone(65*(i==1?1.25:1.5),1.8,.16);ring(q.x,q.y,2.4,'#8fb0ff',.7)};if(s){s.go=[X,Y];s.m='walk';s.a=0}
 later(1.5,()=>{lt(1);fzSay('Другий мій!',1.8)});later(3,()=>{lt(2);const s=fzS();if(s&&s.m=='walk'){s.m='sway';s.a=0}fzSev('Держу! Или он меня держит.',2.6)});
 later(4.6,()=>{if(FZ()!=3||FZD)return;FZD=T;flash=.6;SN.boom();SN.lvl();ring(...FZI,FZR,'#cfe0ff',1);kdDrone(98,3.4,.2)});later(6.4,()=>{const s=fzS();if(FZ()==3&&s){s.go=[FZI[0]-1.9,FZI[1]+1.1];s.m='walk';s.a=0}});later(9.6,fzTalk)};
/* --- бар'єр ламається: портал не встигає, острів розсипається, усі падають --- */
let FZC=null;const FZQP=[FZI[0]+1.2,FZI[1]-4.2],
 fzEv=(n,t,f)=>{if(FZC&&FZC.t>=t&&!FZC[n]){FZC[n]=1;f()}},
 fzDn=(o,im,fl,gr)=>{const i=M.obj.indexOf(o),d={k:'fzf',im,x:o.x,y:o.y,t:T,r:fl||1,gr:gr||260};i>=0?M.obj[i]=d:M.obj.push(d);kdSnd(260,60,1.1,.09)},
 // людина падає всім тілом: кадр перекидання росте з часом, спершу повільно, поки ноги ще шукають землю
 fzAir=(o,k,y,sg,v,gr,vx)=>{const i=M.obj.indexOf(o),d={k:'fzf',bd:k,yw:y,sg,v,x:o.x,y:o.y,t:T,gr,vx};i>=0?M.obj[i]=d:M.obj.push(d);kdSnd(260,60,1.1,.09)},
 // земля пішла з-під ніг: людина з'їжджає, хапається за край своєї плити й висить на руках, доки та тримається. te: коли зривається
 fzPl=(o,sd)=>{const p=plOf(plAt(o.x,o.y)),X=p.cx+(sd||0)*(p.bb[2]-p.bb[0])*.27,q=p.po.reduce((a,b)=>b[1]-Math.abs(b[0]-X)*.7>a[1]-Math.abs(a[0]-X)*.7?b:a);return{p,x:(q[0]/16+q[1]/8)/2,y:(q[1]/8-q[0]/16)/2}},
 fzHang=(o,k,e,te,v,gr,vx)=>{const i=M.obj.indexOf(o),d={k:'fzf',bd:k,hg:[o.x,o.y],te,v,x:e.x+.02,y:e.y+.02,t:T,gr,vx};i>=0?M.obj[i]=d:M.obj.push(d);SN.drop();kdSnd(260,60,1.1,.09)},
 fzAll=(K,o)=>{for(const p of plNear(...FZI,15))if(!K.includes(p)&&plHas(p))plDrop(p,rnd(0,.12),o)},
 fzBody=(k,an,i,dir)=>frame(BS[k]||k!='frsev'?k:'tin',an,i,dir);
function fzBreak(){if(FZ()!=3||S.a.ft||FZC)return;if(mode!='play'){later(.4,fzBreak);return}
 const r=rng(77),cr=[];for(let i=0;i<11;i++){let f=r()*TAU,q=.15+r()*1.05;const l=[[f,q]],w=r()*TAU;for(let j=0;j<7;j++){f+=Math.cos(w)*.16+(r()-.5)*.22;q=clamp(q+Math.sin(w)*.12+(r()-.5)*.16,.02,1.5);l.push([f,q])}cr.push({l,s:.2+r()*6.2})}
 FZC={t:0,cr,b:0,d:0,u:0,w:0,sh:[]};panels(null,null);P.goal=null;P.mv=0;near=hov=null;banner=null;document.body.classList.add('fe');FZB=[]}
function fzCrk(pt){const n=FZC.t;for(const c of FZC.cr){const k=clamp((n-c.s)/2.1,0,1)*(c.l.length-1);if(k<=0)continue;for(const[w,o,cl]of[[3,.35,'#8fb0ff'],[1,.95,'#fff']]){g.globalAlpha=o;g.lineWidth=w;g.strokeStyle=cl;g.beginPath();for(let j=0;j<=k+1&&j<c.l.length;j++){const a=c.l[j],z=j>k?k-(j-1):1,p=j?c.l[j-1]:a,[x,y]=pt(mix(p[0],a[0],z),mix(p[1],a[1],z));j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}g.lineWidth=1}
// скалки купола летять навсібіч
function fzShards(){const v=T-FZC.b;if(v>2.4)return;const[a,b]=iso(...FZI),A=FZR*22.63,H=A*.84;for(const s of FZC.sh){const x=a+A*Math.cos(s.q)*Math.cos(s.f)+Math.cos(s.f)*s.v*v,y=b+A*.5*Math.cos(s.q)*Math.sin(s.f)-H*Math.sin(s.q)-s.z*v+230*v*v,w=s.r+v*s.w,z=s.s;if(y>LH+30)continue;g.globalAlpha=Math.min(1,(2.4-v)*.9);const X=i=>x+Math.cos(w+i*2.1)*z*(i==1?.6:1),Y=i=>y+Math.sin(w+i*2.1)*z*.8;pg(s.c,[X(0),Y(0)],[X(1),Y(1)],[X(2),Y(2)]);g.strokeStyle='#eaf0ff';g.beginPath();g.moveTo(X(0),Y(0));g.lineTo(X(1),Y(1));g.stroke()}g.globalAlpha=1}
function fzFin(dt){const C=FZC,[X,Y]=FZI,o=fzT(),s=fzS();C.t+=dt;P.inv=1;P.hp=sf.life;P.goal=null;P.mv=0;const t=C.t;
 if(C.d){C.u+=dt;if(C.u>14.4)fzOver();return}
 if(!C.b){FZBT-=dt;if(FZBT<=0){FZBT=.34;if(FZB.length<6)FZB.push({t:T,f:rnd(0,TAU),q:rnd(.25,1.25),s:rnd(6,12)})}}
 fzEv('a',.1,()=>{SN.boom();kdSnd(900,120,.8,.16);kdDrone(41,6,.22)});
 fzEv('b0',1,()=>fzSay('Ні. Тільки не зараз. Він тріскає!',2.4));
 // тріщини йдуть островом від вогню до країв
 fzEv('is',.3,()=>{plWave(X,Y,{v:1.6,R:12,k:.72,w:3.8,h:1,d:1,tr:1});plWave(X,Y,{v:2.4,R:13,k:1,w:2.4,h:1,d:5.4})});
 for(const e of[...M.obj])if((e.k=='prop'||e.k=='fzo'&&(e.i!=3||t>15.9))&&!M.g[(e.y|0)*N+(e.x|0)]&&!M.wl[(e.y|0)*N+(e.x|0)])fzDn(e,ob(e.k=='prop'?e.im:e.i==3?'fzcool':'fzst'+e.i),rnd(-1,1));
 fzEv('c',3.6,()=>say(P,'Портал! Хоч кудись!','#ffe0b0',1.8));
 fzEv('e',5,()=>{fzSay('Нікуди ж... Пробую!',1.8);C.p={k:'fzr',x:FZQP[0],y:FZQP[1],t:T};M.obj.push(C.p);kdDrone(58,5,.18);SN.zap()});
 fzEv('f',6.9,()=>fzSev('А вот теперь опаздываем.',2.2));
 for(let i=0;i<4;i++)fzEv('k'+i,1.5+i*1.9,()=>{SN.boom();kdSnd(1200-i*200,160,.5,.12)});
 fzEv('g',8.8,()=>{C.b=T;FZB=[];FZT=T;flash=calm?.3:.7;SN.boom();SN.zap();kdSnd(2600,90,1.6,.2);const n=GF.l>1?16:GF.l?30:52,r=rng(5);for(let i=0;i<n;i++)C.sh.push({f:r()*TAU,q:r()*1.5,v:40+r()*150,z:20+r()*110,s:4+r()*10,r:r()*TAU,w:(r()-.5)*9,c:['rgba(143,176,255,.75)','rgba(200,216,255,.8)','rgba(90,120,210,.7)'][i%3]})});
 fzEv('h',9.4,()=>say(P,'Ще трохи!','#ffe0b0',1.4));
 // герой біжить до порталу, дух тримає його з останніх сил
 const go=(q,x,y,v)=>{const a=x-q.x,b=y-q.y,d=Math.hypot(a,b);if(d<.12)return 0;const k=Math.min(d,v*dt);q.x+=a/d*k;q.y+=b/d*k;q.dir=dirOf(a,b);return 1};
 if(o&&t<17.6){go(o,FZQP[0]+1.7,FZQP[1]+1.3,3.4);if(C.p)o.dir=dirOf(FZQP[0]-o.x,FZQP[1]-o.y)}
 if(t>9.1&&t<11.8&&!P.hid){P.mv=go(P,FZQP[0]+.1,FZQP[1]+1.9,t<11.1?2.9:0);if(P.mv)P.fr=(P.fr||0)+dt*10}
 fzEv('i',11.2,()=>{C.x=T;kdSnd(1800,40,1,.2);SN.zap();const[a,b]=FZQP;for(let i=0;i<(calm?6:26);i++){const w=rnd(0,TAU);fx.push({k:'p',x:a,y:b,z:50,vx:Math.cos(w)*rnd(1,4),vy:Math.sin(w)*rnd(1,4),vz:rnd(-20,90),c:pick(['#b890ff','#e8dcff','#6a48c8']),t:rnd(.4,1),b:3})}});
 fzEv('j',11.7,()=>fzSay('Не встигли.',2));
 if(s){if(t>8.8&&t<12.8&&s.m!='sway'){s.m='sway';s.a=0}s.a=(s.a||0)+dt}
 fzEv('l',13,()=>{if(s){s.m='drink';s.a=0}fzSev('Ну, за нас.',2)});
 // земля обривається від краю до середини
 if(C.b&&t<17.6&&(C.w-=dt)<=0){C.w=GF.l>1?.16:.09;const R=mix(FZR+3,2,clamp((t-9.4)/7.4,0,1)),q=[P,s||0,o||0,C.eS?C.eS.p:0];for(let i=0;i<8;i++){const w=rnd(0,TAU),r=R+rnd(0,3.2);if(fzCut(X+Math.cos(w)*r,Y+Math.sin(w)*r,rnd(.9,1.9),(a,b)=>q.some(z=>z&&Math.hypot(a-z.x,b-z.y)<1.7))){if(Math.random()<.4)kdSnd(150,45,.7,.09);break}}}
 fzEv('n',14.6,()=>fzSay('Я міг би злетіти. Та вже нікуди.',2));
 // останній клаптик тріскається під ногами, і вони починають падати
 fzEv('n1',16.4,()=>{say(P,'Тримайтесь!','#ffe0b0',1.4);SN.boom();stSnd('crack',.6);plWave(P.x,P.y,{v:5,R:4,k:1.4,w:3.4,h:1})});
 // спершу відламується клаптик під Сєвою, за ним решта
 // кожен висить на своїй плиті, і вони зриваються по одному: Сєва, дух, герой
 const lo=(n,t,e)=>fzEv(n,t,()=>{if(C[e])plDrop(C[e].p,0,{hv:.05,gr:430,q:1});stSnd('crack',.6);SN.atk()});
 fzEv('m',16.9,()=>{if(!s)return;C.eS=fzPl(s);for(const p of plNear(s.x,s.y,2.4))if(p!=C.eS.p&&plHas(p)&&![P,o].some(z=>z&&Math.hypot(p.x-z.x,p.y-z.y)<1.5))plDrop(p,0,{hv:.05,gr:430,q:1});fzHang(s,'frsev',C.eS,1.5,-10.5,300,-9);fzSev('О-о-о...',1.6)});
 fzEv('o',17.6,()=>{C.eO=o&&fzPl(o,1);C.eP=fzPl(P,-1);fzAll([C.eS,C.eO,C.eP].map(e=>e&&e.p),{hv:.05,gr:400,q:1});SN.boom();stSnd('roar',.8);kdSnd(200,28,2.6,.2);kdDrone(33,16,.22);if(o)fzHang(o,'tin',C.eO,1,-8,280,12);for(const e of[...M.obj])if(e.k=='fzo'||e.k=='prop')fzDn(e,ob(e.k=='prop'?e.im:e.i==3?'fzcool':'fzst'+e.i),rnd(-1,1))});
 fzEv('o1',17.85,()=>{fzHang({x:P.x,y:P.y},airK(),C.eP,1.55,12.5,320,-8);P.hid=1;C.px=[P.x,P.y]});
 lo('d1',18.4,'eS');lo('d2',18.6,C.eO&&C.eP&&C.eO.p==C.eP.p?'':'eO');lo('d3',19.4,'eP');
 // камера падає слідом, але відстає
 if(t>19.4){const v=(t-19.4)*4.6*dt;P.x+=v;P.y+=v}
 fzEv('p',20.3,()=>fdOut(700,1));
 fzEv('q',21.1,()=>{C.d=1;C.u=0;C.sh=[];fx=[];fdOff()})}
function fzOver(){if(!FZC)return;document.body.classList.remove('fe');P.hid=1;M.obj=[];if(M.g)M.g.fill(0);const C=FZC;FZC={...C,d:1,u:99};fzEnd();FZC=null}
const fzSkip=()=>{if(FZC&&mode=='play'&&FZC.t>.6)fzOver()};
const qdFe=qDraw;qDraw=function(e,a,b,put,lit){
 if(e.k=='fzf'&&e.bd){const u=T-e.t,k=e.bd,at=n=>{const f=airF(k,n,airY(k),'hang');return f?[a-f.h[0],b-6-f.h[1]]:[a,b+30]},v=u-e.te;
  if(v<0){const w=u/.32;if(w<1){const[p,q]=iso(...e.hg),[x,y]=at(0);airP(k,'lift',u*15|0,mix(p,x,w),mix(q-24,y,w*w),1)}else{const o=v>-.62,n=(u*13|0)%8+(o?8:0);airP(k,'hang',n,a+Math.sin(T*41)*(o?1.2:.4),b-6+(v>-.18?(v+.18)*26:0),1,1)}const[x,y]=at(0);lit(x,y,70,'#9aa8d8');return 1}
  const[X,Y]=at(8),x=X+e.vx*v*(1+v),y=Y+e.gr*v*v;if(y>LH+200)return 1;airP(k,'fall',Math.round(e.v*v*Math.min(1,.45+v*.6)),x,y,1);lit(x,y,70,'#9aa8d8');return 1}
 if(e.k=='fzf'){const u=T-e.t,y=b-6*u+e.gr*u*u,im=e.im;if(!im)return 1;if(y>LH+260){e.x=e.y=-99;return 1}const h=(im.oy||im.height)*.5;g.save();g.translate(a|0,y-h|0);g.rotate(e.r*u*2.2);g.drawImage(im,-im.width/2|0,h-(im.oy||im.height)|0);g.restore();return 1}
 if(e.k=='fzr'){// портал росте ривками й гасне перед самим героєм
  const t=T-e.t,x=FZC&&FZC.x?T-FZC.x:0,u=uE(t,.2,4.2);let w=(4+u*44)*(1+Math.sin(T*31)*.1+(hash(T*9|0,3)<.25?-.35:0)),h=112*uE(t,.1,1)*(1+Math.sin(T*23)*.04);if(x){const v=clamp(x/.35,0,1);w=v<1?w*(1+v*.5):0;h*=1-v*.96}
  if(w<2||h<2)return 1;const o=fzT();if(o&&!x){const[p,q]=iso(o.x,o.y);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){g.globalAlpha=.55;g.strokeStyle=['#6a48c8','#b890ff','#e8dcff'][i%3];g.lineWidth=1+i%2;g.beginPath();g.moveTo(p+(i%2?9:-9),q-44);for(let j=1;j<=7;j++){const z=j/7;g.lineTo(mix(p,a,z)+Math.sin(T*15+j*2+i)*6*(1-z),mix(q-44,b-h/2,z)-Math.sin(z*PI)*(10+i*6))}g.stroke()}g.restore()}
  jgPort(a,b,w,h,0,1);lit(a,b-60,80+170*u*(x?0:1),'#8a50ff');return 1}
 return qdFe(e,a,b,put,lit)};
/* --- падіння здалеку: куски острова й троє між ними (малюнки boss/fall.js) --- */
let FLI=null;function fallPic(m){const p={};let n=0;for(const k in m){n++;const i=new Image();i.onload=()=>{if(!--n)FLI=p};i.src=m[k];p[k]=i}}
// повернутий малюнок печеться один раз на кут, тож у польоті нічого не мерехтить
const FLR={},flRot=(id,im,a,rim)=>{const n=((Math.round(a/TAU*36)%36)+36)%36,k=id+n;if(FLR[k])return FLR[k];const d=Math.ceil(Math.hypot(im.width,im.height))+2,mk=()=>{const c=cnv(d,d),x=c.getContext('2d');x.imageSmoothingEnabled=false;return[c,x]},[c,x]=mk();x.translate(d/2,d/2);x.rotate(n*TAU/36);x.drawImage(im,-im.width/2|0,-im.height/2|0);if(!rim)return FLR[k]=c;
 // світло згори: край і легкий холодний відтінок кладуться вже після повороту
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=rim;x.fillRect(0,0,d,d);const[e,y]=mk();y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#7f9ed6';y.fillRect(0,0,d,d);y.globalCompositeOperation='source-over';y.drawImage(c,0,1);return FLR[k]=e};
const FLC_=[[5,262,58,-3,-24,.02],[3,436,84,8,-17,.05],[2,206,106,-8,-12,-.04],[1,322,92,1,-13,.03],[6,520,150,7,-9,-.06],[4,408,186,10,5,.07],[7,150,214,-7,8,-.08],[10,300,150,-4,-30,.3],[8,356,142,5,-36,-.4],[11,250,176,-9,-6,.5],[9,462,232,8,12,-.3],[8,560,60,4,-20,.2],[11,90,120,-5,-15,-.3]];
let HGP=[0,0];function fzDrop(u){const W=LW,H=LH,l=GF.l;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;g.fillStyle='#04050b';g.fillRect(0,0,W,H);const s=Math.max(W/640,H/360);g.save();g.translate((W-640*s)/2|0,(H-360*s)/2|0);g.scale(s,s);
 const pan=clamp((u-.4)/11.6,0,1),e=pan*pan*(3-2*pan);if(FLI)g.drawImage(FLI.d0,0,-Math.round(400*e));
 const px=(x,y,w,h,c,a)=>{g.globalAlpha=a==null?1:a;g.fillStyle=c;g.fillRect(x|0,y|0,w,h)},t=u+.7*(Math.exp(-u*1.4)-1)*.6,out=clamp((u-10.6)/3,0,1);
 // дрібне каміння далеко позаду, повільне
 for(let i=0;i<(l>1?14:l?26:44);i++){const z=.3+hash(i,51)*.7,y=(hash(i,52)*420-u*(10+26*z)*(1-out*.8)+4200)%420-30,w=1+z*2.2|0;px((hash(i,53)*640+Math.sin(u*.4+i)*3),y,w+(i&1),w,i%3?'#2c3044':'#454a62',.4+.5*z)}
 // куски острова: одні відстають, інші обганяють
 if(FLI)for(const[k,x,y,vx,vy,w]of FLC_){const X=x+vx*t,Y=y+vy*t+out*out*vy*2+Math.sin(u*.8+x)*1.5,a=w*t*1.1;if(Y<-110||Y>470)continue;const c=flRot('d'+k,FLI['d'+k],a);g.globalAlpha=1;g.drawImage(c,X-c.width/2|0,Y-c.height/2|0)}
 // скалки купола ще блимають довкола
 for(let i=0;i<(l>1?6:l?12:22);i++){const y=(hash(i,61)*400-u*(18+20*hash(i,62))+4000)%400-20,b=Math.sin(u*(2+hash(i,63)*3)+i*2);if(b>.1)px(90+hash(i,64)*470,y,b>.8?2:1,b>.8?2:1,'#c4d8ff',b*.8)}
 // троє: ледь розлітаються, тягнуться одне до одного, а тоді темрява їх забирає
 const man=(k,yw,sp,i0,x0,y0,x1,y1,dl,rim,gl,mv)=>{const q=1-Math.pow(1-clamp(u/4.2,0,1),3),m=mv?mv(u):[sp*u,0,0],n=Math.round(i0+m[0]+(m[3]?0:Math.sin(u*.9+dl*3)*1.2)),f=airF(k,m[3]?m[4]:n,yw,m[3]);if(!f)return 0;const v=Math.max(0,u-10.4-dl),x=mix(x0,x1,q)+Math.sin(u*.7+dl*5)*11+m[1],y=mix(y0,y1,q)+Math.sin(u*.9+dl*7)*9+v*v*36+m[2];if(y>430)return 0;if(gl){g.globalAlpha=.5;const G=glow(64,gl);g.globalCompositeOperation='lighter';g.drawImage(G,x-34,y-34,68,68);g.globalCompositeOperation='source-over'}
   const c=flRot('a'+k+(m[3]?m[3]+m[4]:((n%AIRN)+AIRN)%AIRN),f,0,rim);g.globalAlpha=1;g.drawImage(c,x-c.width/2|0,y-c.height/2|0);return[x,y,f]};
 const brk=(n,x,y,a)=>{if(y<-60||y>430)return;if(!FLI)return;const c=flRot('d'+n,FLI['d'+n],a);g.globalAlpha=1;g.drawImage(c,x-c.width/2|0,y-c.height/2|0)},cl=(a,b)=>clamp((u-a)/(b-a),0,1),
  // Сєва гепається спиною об брилу, його відкидає й крутить навпаки; герой ловить край іншої, висить, і руки зісковзують
  hS=2.9,sevM=u=>u<hS?[-7.4*u,0,0]:[-7.4*hS+5.6*(u-hS),18*(1-Math.exp(-(u-hS)*2.2)),-22*Math.sin(clamp((u-hS)/1.3,0,1)*PI)],
  gA=4.3,gB=7.3,herM=u=>u<gA?u>gA-.45?[0,0,0,'lift',(u*12|0)%8]:[6.2*u,0,0]:u<gB?[0,0,0,'hang',(u*9|0)%8+(u>gB-1.2?8:0)]:[6.8*(u-gB),0,10*smq(0,1.2,u-gB)];
 const T_=man('tin',2,-4.6,20,300,116,242,170,.55,'rgba(120,110,210,.22)','#4a3a90');if(T_)for(let i=0;i<(l>1?5:12);i++){const z=(u*.7+hash(i,71))%1;px(T_[0]-4+hash(i,72)*10+Math.sin(u*3+i)*4*z,T_[1]-8-z*46,z<.5?2:1,z<.5?2:1,i%3?'#5a48a0':'#9a86e0',(1-z)*.8)}
 const V=man('frsev',0,-7.4,2,338,128,402,214,0,'rgba(120,150,220,.12)',0,sevM);{const h=u-hS,q=1-Math.pow(1-clamp(hS/4.2,0,1),3),X=mix(338,402,q)+Math.sin(hS*.7)*11,Y=mix(128,214,q)+Math.sin(hS*.9)*9+30;brk(10,X-2+(h>0?h*30:0),h<0?Y+8-h*96:Y+8+h*40+h*h*7,h<0?.1:.1+h*1.1);if(h>0&&h<.8)for(let i=0;i<8;i++){const w=hash(i,3)*TAU;px(X+Math.cos(w)*h*60,Y-8+Math.sin(w)*h*30+h*h*40,2,2,i%2?'#8088a8':'#4a5068',1-h/.8)}}if(V){const c=u*2.1,x=V[0]+30+Math.sin(u*.8)*4,y=V[1]-26-Math.sin(u*.6)*5;for(let j=-3;j<4;j++)px(x+Math.cos(c)*j,y+Math.sin(c)*j,j>1?1:2,j>1?1:2,j>1?'#7ab08a':j==-2?'#a8d8b4':'#3a6a4c')}
 const H_=man(S.p.cls,1.35,6.2,3,318,124,322,192,.95,'rgba(120,150,220,.10)',0,herM);if(H_){const w=u<gA?0:smq(gA,gB,u)*.42,z=u<gA?gA-u:0,o=u>gB?u-gB:0,f=H_[2].h;if(!o&&f)HGP=[H_[0]+f[0],H_[1]+f[1]];else if(!o)HGP=[H_[0],H_[1]-30];{const A=-w-o*.7,c=Math.cos(-w),n=Math.sin(-w);brk(6,HGP[0]+39*c-17*n+z*60,HGP[1]+39*n+17*c+z*z*50+z*24-o*o*34,A)}}
 // пил і травинки зблизу
 for(let i=0;i<(l>1?8:l?16:26);i++){const z=hash(i,81),y=(hash(i,82)*460-u*(70+90*z)*(1-out*.85)+9200)%460-40;px(hash(i,83)*640+Math.sin(u+i)*6,y,1+(z>.7),2+z*4|0,i%4?'#5a6480':'#6c9a86',.35+.35*z)}
 g.restore();
 g.globalAlpha=Math.max(clamp(1-u/.9,0,1),clamp((u-13.1)/1.1,0,1));g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1;cam=[0,0];crush();q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,tx.width,tx.height);
 const k=tx.k||1;q.textAlign='center';for(const[s,a,b,c]of[['Долго падаем.',1.8,4,'#ffe9b0'],['А дна й не видно.',4.9,7,'#ffe0b0'],['Тепер справді тихо.',8.4,11,'#d8c8ff']]){const v=Math.min((u-a)*4,(b-u)*4,1);if(v<=0)continue;q.globalAlpha=v;q.font=`${24*k}px ${FNT}`;q.lineWidth=24*k*.2;q.strokeStyle='#000';q.strokeText(tr(s),tx.width/2,tx.height*.2);q.fillStyle=c;q.fillText(tr(s),tx.width/2,tx.height*.2)}q.globalAlpha=1}
const drFe=draw;draw=function(){if(FZC&&FZC.d&&!DEMO){fzDrop(FZC.u);return}drFe()};
const ctFe=control;control=function(){if(FZC){In.f=false;In.r=In.l=0;In.d=-1;In.fb=0;In.qb=null;return null}return ctFe()};
{const b=document.createElement('button');b.id='fesk';b.textContent='Пропустити';b.onclick=e=>{e.stopPropagation();fzSkip()};document.body.append(b)}
addEventListener('keydown',e=>{if(e.code=='Escape'&&FZC&&mode=='play'){fzSkip();e.stopImmediatePropagation();e.preventDefault()}},true);
const tkFz=talk;talk=function(k){if(FZ()&&!dzOn())return;return tkFz(k)};
function a5Fine(){msg('Кінець','Світу більше немає. І тих, хто тримав його до останнього, теж.',[...((S.df||0)<2?[[DFN[(S.df||0)+1]+': пройти ще раз',()=>{S.df=(S.df||0)+1;S.done=0;newArea(0);S.p.fl=S.p.flm;S.p.ml=S.p.mlm;enter();note('Вороги стали сильніші, а здобич краща')}]]:[]),['Підсумки',()=>rsShow(()=>{show('play');a5Fine()})],['Подивитися кінець ще раз',()=>{S.a.ft=0;S.a.fp=0;S.a.frw=1;show('play');fzTo(2)}],['У меню',menu]])}
/* --- сумна музика: повільна віолончель над тихим хором --- */
trkA('fin',{b:50,n:8,ch:[[38,50,57,65],[34,50,53,62],[41,48,57,60],[40,48,55,60],[43,50,55,58],[45,50,57,62],[34,46,53,58],[33,45,52,61]],mel:'69 . . . 65 . 64 . | 62 . . . . . 65 . | 72 . . . 70 . 69 . | 67 . . . . . . . | 70 . . 69 67 . . . | 69 . . 65 62 . . . | 65 . . . 62 . 65 . | 64 . . . 61 . . .',ar:'0 . 2 . 3 . 2 .',pad:.038,cho:.024,mv:.072,av:.042});
function mCel(c,o,t,m,d,v){const g=c.createGain(),f=c.createBiquadFilter(),L=c.createOscillator(),lg=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(1250,t+Math.min(.5,d*.4));f.frequency.linearRampToValueAtTime(420,t+d);f.Q.value=1.2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.16);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(0,t+d+.25);L.frequency.value=4.8;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(11,t+.6);L.connect(lg);f.connect(g).connect(o);for(const u of[-4,5]){const s=c.createOscillator();s.type='sawtooth';s.frequency.value=MHz(m);s.detune.value=u;lg.connect(s.detune);s.connect(f);s.start(t);s.stop(t+d+.3)}L.start(t);L.stop(t+d+.3)}
const msFz=mStep;mStep=function(c,o,k,i,t,hot){if(k!='fin')return msFz(c,o,k,i,t,hot);const K=TRK.fin,e=60/K.b/2,s=i%8,br=i/8|0,b=br%8,rd=(br/8|0)%4,ch=K.ch[b],L=K.ml[b];if(!s){mPad(c,o,t,ch.slice(0,3),e*8,K.pad);if(rd)mChoir(c,o,t,ch[3],e*7.6,K.cho*(rd==3?1.5:1))}
 const m=L[s];if(m){let n=1;while(s+n<8&&!L[s+n])n++;mCel(c,o,t,rd==2?m:m-12,e*n*.96,K.mv);if(rd==3)mCel(c,o,t,m,e*n*.96,K.mv*.35)}const a=K.al[s];if(rd&&a>=0)mPluck(c,o,t+Math.random()*.03,ch[a]+12,K.av*(s%4?.7:1))};
/* --- куди йти, що писати, що грає --- */
const fzOn=()=>FZ()&&!dzOn(),fzQ=()=>{const f=FZ();if(JG)return JG.st==1?'Стрибай у портал':f==1&&!JG.st?'Біжи до духа':'';return f==1?'Біжи до духа':f==2?FZO[4]?'':'Стань на печать':FZO[0]?'':'Постав бар’єр'};
const qtFz=qText;qText=function(){return fzOn()?fzQ():qtFz()};const qkFz=qTrack;qTrack=function(){if(!fzOn()||!P)return qkFz();const x=fzQ();return x?[{m:1,t:FZN[FZ()-1],l:[{x}]}]:[]};
const glFz=goal_,fzGoal=()=>{if(JG)return JG.st<2?JG.o:null;const f=FZ();return f==1?{x:FZG_[0],y:FZG_[1]}:f==2?FZO[4]?null:M.obj.find(o=>o.k=='fzo'):FZO[0]?null:M.obj.find(o=>o.k=='fzo'&&!o.i)};
goal_=function(){if(!fzOn()||!P||!M)return glFz();if(FZC)return null;const G=fzGoal(),w=FZ()<3&&M.fzw;return G&&w&&Math.hypot(w.x-G.x,w.y-G.y)>2.9?w:G};
const mwFz=mWant;mWant=function(){return fzOn()&&P&&!['menu','sel','cine','pc'].includes(mode)?FZ()==1||FZC&&!FZC.d?'doom':'fin':S&&S.a&&A5()&&S.tw==7&&mode=='cine'?'fin':mwFz()};
const ptFz=portal;portal=function(){if(fzOn()&&!JG&&mode=='play'){need1('Порталам більше нікуди вести');return}return ptFz()};
