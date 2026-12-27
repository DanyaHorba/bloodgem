// Фінал: бога вбито, і світ гине слідом за ним. Усе грається, без сцен-картинок.
// S.a.fz: 0 дім, де майже нікого немає, портал в останню мить; 1 безодня, де дух давав завдання: печать згасла; 2 останній острів: бар'єр, розмова з духом і Сєвою.
// S.a.fv=2 версія фіналу: збереження зі старими кроками починають від дому. S.a.ft стає 1 після розмови на острові, S.a.frw не дає нагороду вдруге.
// Нічого важкого в кадрі: земля обсипається шматками через flcStale. Бар'єр малюється лініями на всіх рівнях графіки.
const FZ=()=>a5Ph()?(S.a.fz|0)+1:0,FZN=['Дім','Безодня','Останній острів'],FZI=[98,98],FZR=7.2,FZA=[.3,4.55,2.5];
/* --- кольори: дім вигорілий, острів холодний --- */
Object.assign(TH,{35:{bg:'#0a0809',amb:[112,104,108],fog:'#141012'},38:{bg:'#05080f',amb:[112,122,142],fog:'#0c1622'}});
const srFz=surf;surf=function(t,u,v){if(t!=35&&t!=38)return srFz(t,u,v);const s=srFz(t==35?0:34,u,v),c=s[1],m=c[0]*.3+c[1]*.5+c[2]*.2;return[s[0],t==38?[m*.42+c[0]*.1+10,m*.6+c[1]*.2+12,m*.62+c[2]*.3+18]:c.map((q,i)=>mix(q,m*[1.04,.98,.98][i],.72)*.86),0]};
const scFz=scene;scene=function(t){if(t!=35&&t!=38)return scFz(t);if(SETS[t])return SETS[t];const D=[ob('nzt')];return SETS[t]={f:floorSet(t),c:null,cd:null,tr:D,lo:D}};
// підлога нових місць готується наперед по кілька плиток за кадр, щоб перехід не фризив
const FZF={},FZK=[35,1,38];let FZJ=null;function fzTile(t,tx,ty){const im=new ImageData(32,16);let wt=0;for(let y=0;y<16;y++){const hw=y<8?y*2+2:(15-y)*2+2;for(let x=16-hw;x<16+hw;x++){const X=(x-15.5)/16,Y=(y+.5)/8,u=(X+Y)/2+tx+GP,v=(Y-X)/2+ty+GP;let c;{const s=surf(t,u,v),e=.045,g=(surf(t,u+e,v)[0]-surf(t,u-e,v)[0])*1.5+(surf(t,u,v+e)[0]-surf(t,u,v-e)[0])*.45,l=clamp(1+g*1.35,.42,1.9);c=s[1].map(q=>q*l);if(s[2]==1){wt++;const gl=vn(u*2.4,v*5.5,38,81);if(gl>.74)c=c.map((q,i)=>q+[34,48,54][i])}else if(s[2]){const gl=sm(.62,.8,vn((u-v)*.7+20,(u+v)*.35,64,83));c=c.map(q=>q*(1+gl*.55))}}const i=(y*32+x)*4;for(let q=0;q<3;q++)im.data[i+q]=Q(c[q],x+(tx-ty)*16+256,y+(tx+ty)*8);im.data[i+3]=255}}const c=cnv(32,16);c.getContext('2d').putImageData(im,0,0);c.wt=wt>90;return c}
const fsFz=floorSet;floorSet=function(t,car){if(!car&&FZJ&&FZJ.t==t)while(!FZF[t])fzWarm(50);return!car&&FZF[t]||fsFz(t,car)};
function fzWarm(ms){const e=performance.now()+ms;while(performance.now()<e){if(!FZJ){const t=FZK.find(t=>!FZF[t]&&!SETS[t]);if(t==null)return;FZJ={t,o:Object.assign([],{wet:[]})}}const{t,o}=FZJ,i=o.length,c=fzTile(t,i%GP,i/GP|0);o.push(c);o.wet.push(c.wt);if(o.length==GP*GP){FZF[t]=o;FZJ=null}}}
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
const FZP=['tower','rar0','ship10','pil4','wl50','rib1','obl4','rg1','tw50','rt41','ban5','sp1','wl53','rib0','pl50'];
function fzIsle(){const r=rng(515),m=a2Base(38,r),[X,Y]=FZI;m.dig(X,Y,10.2,1);
 // довкола висять уламки всіх земель, до них уже не дійти; після розмови лишається саме те, що під куполом
 if(S.a.ft)for(let i=0;i<N*N;i++)if(Math.hypot(i%N+.5-X,(i/N|0)+.5-Y)>FZR+.3)m.g[i]=0;
 if(!S.a.ft)for(let i=0,k=0;i<34;i++){const a=i*2.4+r()*.5,R=14+r()*13,x=X+Math.cos(a)*R,y=Y+Math.sin(a)*R;m.dig(x,y,1.3+r()*1.9,.8);if(i%4&&Math.cos(a)+Math.sin(a)<.25){m.add('prop',x,y,{im:FZP[k++%FZP.length],ht:1});const j=(y|0)*N+(x|0);m.g[j]=0;m.wl[j]=4}}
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
 if(e.k=='fzt'){shd(e.x,e.y,.5);shadeBk(a,b);sprite('tin',...npcAn(e),e.dir==null?2:e.dir,e.x,e.y,{a:.92*Math.max(.02,e.ap),z:6+Math.sin(T*2)*3});shadeFx(e,a,b,lit);return 1}
 if(e.k=='fza'){put(ob('fzash'));return 1}
 if(e.k=='fzd'){const u=clamp((T-e.t)/1.7,0,1),im=fzGray(e.im),top=im.top||0,H=im.height-top;g.globalAlpha=Math.min(1,u*2);put(ob('fzash'));g.globalAlpha=1;for(let y=0;y<H;y+=2){const k=u*1.25-y/H-hash(y,3)*.14;if(k>0&&k<.12)g.globalAlpha=.4;else if(k>=.12)continue;else g.globalAlpha=1;g.drawImage(im,0,top+y,im.width,2,(a-im.width/2+(k>-.12?(hash(y,T*20|0)-.5)*5:0))|0,b-im.oy+top+y|0,im.width,2)}g.globalAlpha=1;if(!calm&&u<.95&&Math.random()<.6)fx.push({k:'p',x:e.x+rnd(-.3,.3),y:e.y+rnd(-.3,.3),z:H*(1-u)*.8,vx:rnd(.4,1.6),vy:rnd(-1.2,-.2),vz:rnd(10,40),c:pick(['#8a8480','#5a5452','#b0a8a4']),t:.9,b:2});return 1}
 if(e.k=='fzo'){const lb=(s,y)=>labels.push({x:a,y:b-y,s,c:'#c8c0bc',o:e});
  if(e.i==4){if(!FZO[4]&&!JG){ell(e.x,e.y,1.5+.1*Math.sin(T*3),'#ffd060',1.4);lb('Стати на печать (G)',30)}return 1}
  if(e.i==3){put(ob('cool'));flame(a,b-4,18,T,16);lit(a,b-10,170,'#ff9a4a');if(S.a.ft&&Math.hypot(e.x-P.x,e.y-P.y)<3)lb('Вогнище (G)',40);return 1}
  // камінь бар'єра: доки мовчить, сірий, а запалений тримає промінь
  const t=FZO[e.i],k=t?clamp((T-t)/.7,0,1):0;put(ob('fzst'+e.i));if(!t){if(!e.i&&FZ()==3){ell(e.x,e.y,1.3+.1*Math.sin(T*3),'#ffd060',1.4);lb('Поставити бар’єр (G)',66)}return 1}
  g.fillStyle='#cfe0ff';for(let i=0;i<5*k;i++){g.fillRect(a-1+(i%2?1:-1)|0,b-12-i*7|0,3,1);g.fillRect(a|0,b-14-i*7|0,1,5)}const f=FZD?clamp(1-(T-FZD)/1.2,0,1):1;if(f>0){g.save();g.globalCompositeOperation='lighter';for(const[w,o]of[[9,.16],[4,.3],[1.4,.8]]){g.globalAlpha=o*k*f;g.fillStyle=w<2?'#fff':'#8fb0ff';g.fillRect(a-w/2,b-50-190*k,w,190*k)}g.restore()}lit(a,b-30,60+70*k,'#8fb0ff');return 1}
 return qdFz(e,a,b,put,lit)};
/* --- бар'єр: купол із променів, що тримається на трьох каменях --- */
let FZD=0,FZB=[],FZBT=0;
const arFz=arena;arena=function(LG){arFz(LG);const f=FZ();if(!f||dzOn())return;if(f==2){const e=M.obj.find(o=>o.k=='fzo');if(e)fzSeal(e,(a,b,r,c)=>LG.push([a,b,r,c]));return}if(f!=3||!FZD)return;
 const k=clamp((T-FZD)/.7,0,1),[X,Y]=FZI;ell(X,Y,FZR,'rgba(120,150,255,'+.05*k+')');g.strokeStyle='#8fb0ff';for(const[r,w,o]of[[FZR,2,.8],[FZR-.35,1,.45]]){g.globalAlpha=o;g.lineWidth=w;for(const s of FZA){g.beginPath();for(let j=0;j<=12;j++){const q=s+(j/12*2-1)*k*TAU/6*1.04,[x,y]=iso(X+Math.cos(q)*r,Y+Math.sin(q)*r);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}
 g.fillStyle='#cfe0ff';g.globalAlpha=.7*k;for(let i=0;i<30;i++){const w=i*TAU/30+T*.05,[x,y]=iso(X+Math.cos(w)*(FZR-.18),Y+Math.sin(w)*(FZR-.18));g.fillRect(x-1|0,y-2|0,1+i%3,1);if(i&1)g.fillRect(x|0,y-2|0,1,4)}g.globalAlpha=1};
function fzDome(LG){const k=clamp((T-FZD-.3)/1.5,0,1);if(k<=0)return;const e=1-(1-k)*(1-k),[a,b]=iso(...FZI),A=FZR*22.63,H=A*.84,q=e*PI/2,pt=(f,t)=>[a+A*Math.cos(t)*Math.cos(f),b+A*.5*Math.cos(t)*Math.sin(f)-H*Math.sin(t)];
 g.strokeStyle='#8fb0ff';g.lineWidth=1;const n=GF.l>1?6:10;for(let i=0;i<n;i++){const f=i*TAU/n+T*.05,fr=Math.sin(f)>0;g.globalAlpha=fr?.3:.14;g.beginPath();for(let j=0;j<=8;j++){const[x,y]=pt(f,j/8*q);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 for(const t of[.42,.84,1.2])if(t<q){g.globalAlpha=.2;g.beginPath();g.ellipse(a,b-H*Math.sin(t),A*Math.cos(t),A*.5*Math.cos(t),0,0,TAU);g.stroke()}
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
function fzCut(X,Y,R,keep){let n=0;for(let y=Y-R|0;y<=Y+R;y++)for(let x=X-R|0;x<=X+R;x++){const i=y*N+x;if(!(M.g[i]||M.wl[i])||Math.hypot(x+.5-X,y+.5-Y)>R+hash(x,y)*.6||keep(x+.5,y+.5,i))continue;M.g[i]=0;M.wl[i]=0;if(n++%2==0&&A5D.length<70)A5D.push({x:x+.5,y:y+.5,z:0,v:-rnd(.6,3.6),s:5+hash(x,y)*8,c:pick(['#4a4446','#5e5658','#2e2a2c'])})}
 if(!n)return 0;const gone=o=>!(['jgt','fzt','jsky'].includes(o.k)||o.n=='tin'||['fzo','frs'].includes(o.k))&&Math.hypot(o.x-X,o.y-Y)<R+.5&&!M.g[(o.y|0)*N+(o.x|0)]&&!keep(o.x,o.y,(o.y|0)*N+(o.x|0));for(const o of[...M.obj])if(gone(o)&&(o.k=='npc'||o.k=='guard'||o.k=='merch'))fzGo(o);else if(gone(o)&&o.k!='fzd')M.obj.splice(M.obj.indexOf(o),1);M.dec=M.dec.filter(d=>M.g[(d[1]|0)*N+(d[0]|0)]);flcStale(X,Y,R+1);return n}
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
function fzFall(dt){if((FZW-=dt)>0)return;const f=FZ(),u=T-FZT;FZW=f==1?rnd(.05,.12)*(GF.l>1?1.5:1):f==2?rnd(.1,.26):f==3?FZD?rnd(.35,1):rnd(.1,.24):rnd(.07,.2);const S_=fzSafe(),O=f==3?{x:FZI[0],y:FZI[1]}:P,R=f==3?FZD&&Math.random()<.5?20:5:18;
 for(let q=0;q<60;q++){const w=rnd(0,TAU),r=(f==3?FZR:2)+Math.sqrt(Math.random())*R,x=O.x+Math.cos(w)*r|0,y=O.y+Math.sin(w)*r|0,i=y*N+x;if(x<3||y<3||x>N-4||y>N-4||!(M.g[i]||M.wl[i])||S_[i])continue;fzCut(x+.5,y+.5,f==1?rnd(1.2,2.4+Math.min(1.4,u*.2)):f==0?rnd(.9,3):rnd(.8,f==3?1.7:2.1),(a,b,j)=>S_[j]);if(Math.random()<.3)kdSnd(150,50,.7,.08*clamp(1.2-r/24,.2,1)*(f==3&&FZD?.5:1));return}}
/* --- портал духа: герой сам у нього стрибає --- */
function fzPort(x,y,f,s){if(JG)return;const t=M.obj.find(o=>o.k=='fzt')||P,o={k:'jgt',x,y};M.obj.push(o);JG={o,sp:t,ice:0,f,st:0,t:0,tin:s};kdDrone(58,2.6,.18);kdSnd(140,1900,2.1,.2)}
const fzTo=z=>{S.a.fz=z;S.a.fv=2;S.tw=7;enter();P.x=M.start.x;P.y=M.start.y;P.dir=dirOf(0,-1);P.fall=null;P.jz=0;P.inv=2;flash=1;banner=null;xAn('roll',.5);save()};
// слова духа в польоті
const ktFz=kdTunnel;kdTunnel=function(u){const O=JG;if(O&&O.tin&&KTT)KTT=()=>{const W=tx.width,H=tx.height,k=tx.k;q.textAlign='center';const s=O.tin,v=Math.min((u-.15)*5,(2-u)*9);if(v>0){q.globalAlpha=Math.min(1,v);q.font=`${24*k}px ${FNT}`;q.lineWidth=24*k*.2;q.strokeStyle='#000';q.strokeText(tr(s),W/2,H*.2);q.fillStyle='#d8c8ff';q.fillText(tr(s),W/2,H*.2)}q.globalAlpha=1};return ktFz(u)};
// дух пливе туди, де він потрібен, а в портал стрибає слідом
function fzPal(dt,f){const t=M.obj.find(o=>o.k=='fzt'||o.k=='npc'&&o.n=='tin');if(!t)return;if(JG&&JG.st>1){const k=Math.min(1,dt*3.4);t.x=mix(t.x,JG.o.x,k);t.y=mix(t.y,JG.o.y,k);if(JG.t>JT[1])t.ap=Math.max(0,(t.ap==null?1:t.ap)-dt*2.6);return}
 if(!f)return;const A=FZA[1],[X,Y]=FZI,F=f==1?[FZG_[0]+1.6,FZG_[1]-1.4]:f==2?[56.9,54.2]:FZO[0]&&!FZD?[X+Math.cos(A)*4.6,Y+Math.sin(A)*4.6]:[X+1.7,Y-1.5],dx=F[0]-t.x,dy=F[1]-t.y,d=Math.hypot(dx,dy);if(d>.15){const v=Math.min(d,(f==1?7.5:4.6)*dt);t.x+=dx/d*v;t.y+=dy/d*v}t.dir=d>1?dirOf(dx,dy):dirOf(P.x-t.x,P.y-t.y)}
const fzT=()=>M.obj.find(o=>o.k=='fzt'),fzS=()=>M.obj.find(o=>o.k=='frs'),fzSay=(l,s)=>{const t=fzT();if(t){say(t,l,'#d8c8ff',s||3);vox('tin',5)}},fzSev=(l,s)=>{const t=fzS();if(t){say(t,l,'#ffe9b0',s||3);vox('frsev',5)}};
/* --- вхід і хід подій --- */
/* --- картини: короля вбито, а світ не спасти (boss/fin.js) --- */
let FZIMG=null;function fzPic(m){const p={};let n=0;for(const k in m){n++;const i=new Image();i.onload=()=>{if(!--n)FZIMG=p};i.src=m[k];p[k]=i}}
TALE.fzk=()=>[{s:'k1',x:'Короля вбито. Він лежить посеред неба й більше не встане.'},{s:'k2',x:'Але від його тіла пішли тріщини. Вони вже в таборі, під вогнем, з якого все почалося.'},{s:'k3',x:'Північ, ліс, пустеля. Уся твоя дорога сиплеться вниз.'},{s:'k4',x:'Короля вбито. Але світ уже не спасти.'}];
function fzCine(cb){FZIMG?cine('fzk',cb):cb()} // не довантажилось: йдемо далі без картин
for(const n of[1,2,3,4])SCN['k'+n]={draw(x,W,H,u,t){x.fillStyle='#080308';x.fillRect(0,0,W,H);const I=FZIMG;if(!I)return;const l=GF.l,s=Math.max(W/640,H/360)*(1.02+Math.min(.07,u*.007)),e=1-Math.exp(-u*.5),dr=(k,a,b)=>x.drawImage(I[k],Math.round(a),Math.round(b)),
  man=(k,a,b,z,d,al)=>{const f=frame(k,'idle',(t*(k=='tin'?3:2.4)|0)%4,d);x.globalAlpha=al||1;x.drawImage(f,Math.round(a-f.width*z/2),Math.round(b-f.oy*z),f.width*z,f.height*z);x.globalAlpha=1},shd=(a,b,w)=>{x.fillStyle='rgba(6,0,6,.5)';x.beginPath();x.ellipse(a,b,w,w*.36,0,0,7);x.fill()};
 x.save();x.translate((W-640*s)/2,(H-360*s)/2-(H-360*s?0:6*s));x.scale(s,s);x.imageSmoothingEnabled=false;dr(''+n,0,0);
 if(n<3){x.globalCompositeOperation='lighter';x.globalAlpha=l>1?.4:(.38+.3*Math.sin(t*2.6)+.14*Math.sin(t*7.1))*Math.min(1,u*1.4);x.drawImage(I[n+'g'],0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 if(n==1&&S){shd(492,268,20);man(S.p.cls,492,268,1.6,3)}
 if(n==3){dr('3b',318+u*1.2,52+e*14+u*3);dr('3a',22-u*1.6,74+e*20+u*4.2);dr('3c',196,150+e*26+u*6)}
 if(n==4){dr('4a',-52,232);if(S){shd(292,290,17);shd(356,286,13);man(S.p.cls,292,290,1.35,5);man('tin',356,278+Math.sin(t*2)*3,1.35,5,.92)}}
 // уламки летять униз, попіл здіймається вгору
 if(n>1)for(let j=0;j<(l>1?8:l?14:26);j++){const z=.5+hash(j,7),y=(hash(j,5)*420+t*z*70)%420-30,a=(hash(j,6)*660+t*z*5)%660-10,w=1+z*2.6|0;x.fillStyle=j%3?'#2a1a1e':'#4c3230';x.fillRect(a|0,y|0,w+1,w);if(w>2){x.fillStyle='#8a5c4c';x.fillRect(a|0,y|0,w+1,1)}}
 for(let j=0;j<(l>1?12:l?24:44);j++){const z=.5+hash(j,3);x.globalAlpha=.25+.5*Math.abs(Math.sin(t*2+j));x.fillStyle=j%3?'#ff6a3c':'#ffc890';x.fillRect((hash(j,1)*640+Math.sin(t+j)*12+640)%640|0,((hash(j,2)*360-t*18*z)%360+360)%360|0,z>1.2?2:1,z>1.2?2:1)}
 x.globalAlpha=1;x.restore()}};
function fzArt(){if(!FZG._fin){FZG._fin=1;const s=document.createElement('script');s.src='boss/fin.js';document.head.append(s)}for(const[k,o]of[['a2','tower'],['a4','rar0']])if(!OBJ[o]&&!FZG['_'+k]){FZG['_'+k]=1;const s=document.createElement('script');s.src='boss/'+k+'.js';document.head.append(s)}}
const enFz=enter;enter=function(){
 // збереження з попередніх версій фіналу починають новий від дому; нагороду, яку вже дали, вдруге не дає
 if(S&&S.a&&A5()&&S.tw==7&&S.a.fin&&S.a.fv!=2){S.a.fv=2;S.a.fz=0;delete S.a.fs;if(S.a.ft){S.a.ft=0;S.a.frw=1}}
 FZW=.6;FZD=0;FZB=[];FZX=0;FZO=[0,0,0,0,0];const r=enFz.apply(this,arguments),f=FZ();FZT=T;if(A5()&&S.a.n==15&&!dzOn())fzArt();if(!f||!P||dzOn())return r;
 al=[];P.x=M.start.x;P.y=M.start.y;M.obj.push({k:'fzt',n:'tin',x:P.x+1.4,y:P.y-.4,ap:1});if(f==3&&S.a.ft){FZO=[1,1,1,0,0].map(v=>v&&T-9);FZD=T-9;P.x=FZI[0]+2;P.y=FZI[1]+1.4}
 const at=(t,g_)=>later(t,()=>{if(FZ()==f&&mode=='play'&&!(JG&&JG.st>1))g_()});
 if(f==1){at(.9,()=>say(P,'Дім! Де всі?','#e8dcd8',2));at(2.2,()=>fzSay('За вогнище! Біжи! Мені треба кілька вдихів!',2.6));at(4.8,()=>fzPort(FZG_[0],FZG_[1],()=>fzTo(1),'Тримайся мого голосу. Я поруч.'));at(9.5,()=>fzSay('Зараз! Воно падає!',2.4))}
 if(f==2){at(.8,()=>say(P,'Тут ти давав мені завдання.','#e8dcd8',2.4));at(9,()=>{if(!FZO[4])fzSay('Стань на печать. Її вистачить на один стрибок.',3.4)})}
 if(f==3&&!S.a.ft){const q=(t,g_)=>at(t,()=>{if(!FZO[0])g_()});q(1,()=>fzSev('О. Живые. А я думал, это меня одного штормит.',3.2));q(4.4,()=>say(P,'Сєво? Ти як тут?','#ffe0b0',2.2));q(6.8,()=>fzSev('Лёг в лесу. Проснулся, леса нет. Бутылка есть.',3.4));q(10.4,()=>fzSay('Потім! Воно йде сюди. Каміння, швидко!',3))}
 return r};
// Сєва живе своїм життям і тут
function fzSv(dt){const o=fzS();if(!o)return;if(!(TK&&TK.sp=='frsev'))o.a=(o.a||0)+dt;const set=m=>{o.m=m;o.a=0};if(o.m=='walk'){const[X,Y]=o.go,x=X-o.x,y=Y-o.y;dzStep(o,Math.atan2(y,x),3.2,dt);if(Math.hypot(x,y)<.7||o.a>4)set('sway');return}
 if(o.m=='drink'&&o.a>1.9||o.m=='sway'&&o.a>2.4||o.m=='up'&&o.a>.8)set('idle');else if(o.m=='fall'&&o.a>.6)set('lie');else if(o.m=='lie'&&o.a>3)set('up');else if(o.m=='idle'&&o.a>3){o.dir=dirOf(P.x-o.x,P.y-o.y);set(Math.random()<.45?'drink':'sway')}}
function fzHits(dt){if(!FZD||T-FZD<2.4||(FZBT-=dt)>0)return;FZBT=rnd(.5,1.7);if(FZB.length<4)FZB.push({t:T,f:rnd(0,TAU),q:rnd(.25,1.25),s:rnd(4,9)});if(A5D.length<20){const w=rnd(0,TAU),r=rnd(11,22);A5D.push({x:FZI[0]+Math.cos(w)*r,y:FZI[1]+Math.sin(w)*r,z:-330,v:rnd(.5,2),s:rnd(4,10),c:pick(['#3a3c4a','#4a4c5a','#2c2e3a'])})}}
const spFz=step;step=function(dt){spFz(dt);if(!P||DEMO||!M||mode!='play')return;if(A5()&&S.a.n==15&&!boss&&!dzOn()&&!es.some(e=>e.hp>0&&e.st!='idle'))fzWarm(3);const f=FZ(),J=JG&&JG.st>1;if(!f&&S.tw==2&&A5()&&S.a.n==15&&S.a.bd&&!boss&&!dzOn()){if(!J)fzFall(dt);fzPal(dt,0);return}if(!f||dzOn())return;
 if(!J)fzFall(dt);else if(f<3&&JG.t>JT[1]+.12&&!FZX){// відштовхнулися, і земля падає вся одразу
  FZX=1;fzCut(JG.o.x,JG.o.y,6,()=>0);SN.boom();kdSnd(180,40,1.4,.2)}
 fzPal(dt,f);
 for(const o of[...M.obj])if(o.fd&&o.fd<=T)fzGo(o);else if(o.k=='fzd'&&T-o.t>1.8)o.k='fza';
 if(f==1){// останні люди вдома: встигають сказати по слову
  const L=M.obj.filter(o=>!o.fd&&(o.k=='guard'||o.k=='npc'));for(const o of L)if(T-FZT>1.6+L.length*.2&&(Math.hypot(o.x-P.x,o.y-P.y)<6||T-FZT>1.4+hash(o.x|0,o.y|0)*3.6)){say(o,FZL[o.n]||'Капітане... я тримав ворота.','#ffe0d0',2.2);vox(VX[o.n]?o.n:'capt',4);fzDie(o,1.4);break}}
 if(f==3){fzSv(dt);fzHits(dt);const x=P.x-FZI[0],y=P.y-FZI[1],d=Math.hypot(x,y);if(FZD&&d>FZR-.5){P.x=FZI[0]+x/d*(FZR-.5);P.y=FZI[1]+y/d*(FZR-.5)}}};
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
const FZV={s:['Сколько там до открытия? А. Точно.','Тихо. Даже похмелья не слышно.','Дух, а дух. У тебя закуски нет?','Если это конец, то где счёт?','Последняя бутылка. Я ей имя дал.','Красиво падает. Наливай.'],t:['Бар’єр стоїть. Я рахую кожну тріщину.','П’ять тисяч років я був сам. Утрьох краще.','Он там був ліс. Я його пам’ятаю.','Спи, якщо хочеш. Я посторожу.']};for(const s of[...FZV.s,'О. Живые. А я думал, это меня одного штормит.','Лёг в лесу. Проснулся, леса нет. Бутылка есть.','Держу! Или он меня держит.','За тех, кого нет.'])DZR.add(s);
function fzTalk(){if(FZ()!=3||S.a.ft)return;if(mode!='play'){later(.5,fzTalk);return}tkOpen({fz:1,sp:'tin',nm:NPC.tin.n,vx:'tin',l:FZE,bt:[['Лишитися',()=>{TK=null;show('play');P.goal=null;const s=fzS();if(s){s.m='drink';s.a=0}
 later(1.6,()=>fzSev('За тех, кого нет.',3));later(5,()=>fzSay('За тих, хто був.',3));later(8.6,fzEnd)}]]})}
function fzEnd(){if(FZ()!=3||S.a.ft)return;if(mode!='play'){later(.5,fzEnd);return}S.a.ft=1;S.done=1;S.p.acts=5;const p=S.p;if(!S.a.frw){S.a.frw=1;p.pt+=3;p.gold+=25000;dots()}save();a5Fine()}
function a5Bye(){}
Object.assign(QNR,{fzo:2.3,fza:.01,fzd:.01,fzt:.01});const nrFz=qNear;qNear=function(o){if(FZ()==3&&o.k=='frs')return S.a.ft?1:0;if(o.k!='fzo')return nrFz(o);return o.i==4?!FZO[4]&&!JG:o.i==3?!!S.a.ft:!o.i&&!FZO[0]};
const acFz=act;act=function(){const o=near,f=FZ();if(!o||!f)return acFz();if(f==3&&o.k=='frs'){const s=dzBag('fzs',FZV.s);fzSev(s,3.4);if(!['lie','fall'].includes(o.m)){o.m='sway';o.a=0}if(Math.random()<.6)later(3.6,()=>fzSay(dzBag('fzt',FZV.t),3.4));return}if(o.k!='fzo')return acFz();if(!qNear(o))return;P.goal=null;P.dir=dirOf(o.x-P.x,o.y-P.y);
 if(o.i==3){a5Fine();return}FZO[o.i]=T;SN.zap();
 if(o.i==4){xAn('shout',.6);kdDrone(52,2.4,.2);ring(o.x,o.y,3.2,'#b890ff',.9);later(.6,()=>fzSay('П’ять тисяч років я чекав тут. Тепер і чекати нема де.',3.2));later(4,()=>fzSay('Печаті вистачить на один стрибок.',2.4));later(4.4,()=>{if(FZ()==2)fzPort(o.x+.01,o.y+.01,()=>fzTo(2),'Там є острів. Останній.')});return}
 // троє каменів: герой, дух і Сєва
 xAn('shout',.7);ring(o.x,o.y,2.4,'#8fb0ff',.7);kdDrone(65,1.8,.16);say(P,'Тримаю!','#ffe0b0',1.6);const s=fzS(),A=FZA[2],X=FZI[0]+Math.cos(A)*5,Y=FZI[1]+Math.sin(A)*5,lt=i=>{if(FZ()!=3||FZO[i])return;FZO[i]=T;const q=M.obj.find(o=>o.k=='fzo'&&o.i==i);SN.zap();kdDrone(65*(i==1?1.25:1.5),1.8,.16);ring(q.x,q.y,2.4,'#8fb0ff',.7)};if(s){s.go=[X,Y];s.m='walk';s.a=0}
 later(1.5,()=>{lt(1);fzSay('Другий мій!',1.8)});later(3,()=>{lt(2);const s=fzS();if(s&&s.m=='walk'){s.m='sway';s.a=0}fzSev('Держу! Или он меня держит.',2.6)});
 later(4.6,()=>{if(FZ()!=3||FZD)return;FZD=T;flash=.6;SN.boom();SN.lvl();ring(...FZI,FZR,'#cfe0ff',1);kdDrone(98,3.4,.2)});later(6.4,()=>{const s=fzS();if(FZ()==3&&s){s.go=[FZI[0]-1.9,FZI[1]+1.1];s.m='walk';s.a=0}});later(9.6,fzTalk)};
const tkFz=talk;talk=function(k){if(FZ()&&!dzOn())return;return tkFz(k)};
function a5Fine(){msg('Кінець','Світу більше немає. Є острів, вогонь і троє біля нього. Рівень '+S.p.lv+', убито ворогів: '+S.p.kills+', часу в дорозі: '+Math.round(S.p.time/60)+' хв.',[['Лишитися біля вогню',()=>show('play')],...((S.df||0)<2?[[DFN[(S.df||0)+1]+': пройти ще раз',()=>{S.df=(S.df||0)+1;S.done=0;newArea(0);S.p.fl=S.p.flm;S.p.ml=S.p.mlm;enter();note('Вороги стали сильніші, а здобич краща')}]]:[]),['У меню',menu]])}
/* --- сумна музика: повільна віолончель над тихим хором --- */
trkA('fin',{b:50,n:8,ch:[[38,50,57,65],[34,50,53,62],[41,48,57,60],[40,48,55,60],[43,50,55,58],[45,50,57,62],[34,46,53,58],[33,45,52,61]],mel:'69 . . . 65 . 64 . | 62 . . . . . 65 . | 72 . . . 70 . 69 . | 67 . . . . . . . | 70 . . 69 67 . . . | 69 . . 65 62 . . . | 65 . . . 62 . 65 . | 64 . . . 61 . . .',ar:'0 . 2 . 3 . 2 .',pad:.038,cho:.024,mv:.072,av:.042});
function mCel(c,o,t,m,d,v){const g=c.createGain(),f=c.createBiquadFilter(),L=c.createOscillator(),lg=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(1250,t+Math.min(.5,d*.4));f.frequency.linearRampToValueAtTime(420,t+d);f.Q.value=1.2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.16);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(0,t+d+.25);L.frequency.value=4.8;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(11,t+.6);L.connect(lg);f.connect(g).connect(o);for(const u of[-4,5]){const s=c.createOscillator();s.type='sawtooth';s.frequency.value=MHz(m);s.detune.value=u;lg.connect(s.detune);s.connect(f);s.start(t);s.stop(t+d+.3)}L.start(t);L.stop(t+d+.3)}
const msFz=mStep;mStep=function(c,o,k,i,t,hot){if(k!='fin')return msFz(c,o,k,i,t,hot);const K=TRK.fin,e=60/K.b/2,s=i%8,br=i/8|0,b=br%8,rd=(br/8|0)%4,ch=K.ch[b],L=K.ml[b];if(!s){mPad(c,o,t,ch.slice(0,3),e*8,K.pad);if(rd)mChoir(c,o,t,ch[3],e*7.6,K.cho*(rd==3?1.5:1))}
 const m=L[s];if(m){let n=1;while(s+n<8&&!L[s+n])n++;mCel(c,o,t,rd==2?m:m-12,e*n*.96,K.mv);if(rd==3)mCel(c,o,t,m,e*n*.96,K.mv*.35)}const a=K.al[s];if(rd&&a>=0)mPluck(c,o,t+Math.random()*.03,ch[a]+12,K.av*(s%4?.7:1))};
/* --- куди йти, що писати, що грає --- */
const fzOn=()=>FZ()&&!dzOn(),fzQ=()=>{const f=FZ();if(JG)return JG.st==1?'Стрибай у портал':f==1&&!JG.st?'Біжи до духа':'';return f==1?'Біжи до духа':f==2?FZO[4]?'':'Стань на печать':FZO[0]?'':'Постав бар’єр'};
const qtFz=qText;qText=function(){return fzOn()?fzQ():qtFz()};const qkFz=qTrack;qTrack=function(){if(!fzOn()||!P)return qkFz();const x=fzQ();return x?[{m:1,t:FZN[FZ()-1],l:[{x}]}]:[]};
const glFz=goal_,fzGoal=()=>{if(JG)return JG.st<2?JG.o:null;const f=FZ();return f==1?{x:FZG_[0],y:FZG_[1]}:f==2?FZO[4]?null:M.obj.find(o=>o.k=='fzo'):FZO[0]?null:M.obj.find(o=>o.k=='fzo'&&!o.i)};
goal_=function(){if(!fzOn()||!P||!M)return glFz();const G=fzGoal(),w=FZ()<3&&M.fzw;return G&&w&&Math.hypot(w.x-G.x,w.y-G.y)>2.9?w:G};
const mwFz=mWant;mWant=function(){return fzOn()&&P&&!['menu','sel','cine','pc'].includes(mode)?FZ()==1?'doom':'fin':mwFz()};
const ptFz=portal;portal=function(){if(fzOn()&&!JG&&mode=='play'){need1('Порталам більше нікуди вести');return}return ptFz()};
