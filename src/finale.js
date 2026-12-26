// Фінал: бога вбито, і світ гине слідом за ним. Усе грається, без сцен-картинок.
// S.a.fz: 0 берег, де всі зникають; 1 дім, де вже нікого немає; 2 розломи (S.a.fs 0..2: уламки півночі, пустелі й замку); 3 інший вимір.
// S.a.ft стає 1 аж тоді, коли в іншому вимірі розпалено вогонь. Нічого важкого в кадрі: земля обсипається шматками через flcStale.
const FZ=()=>a5Ph()?(S.a.fz|0)+1:0,FZN=['Багряний берег','Дім','Розлом','Інший вимір'],FZC=[98,98];
/* --- кольори уламків: ті самі землі, але вигорілі --- */
Object.assign(TH,{35:{bg:'#0a0809',amb:[112,104,108],fog:'#141012'},36:{bg:'#070a10',amb:[106,114,128],fog:'#0e1420'},37:{bg:'#0c0708',amb:[122,104,98],fog:'#180e0e'},38:{bg:'#04101a',amb:[116,150,160],fog:'#0a2230'}});
const srFz=surf;surf=function(t,u,v){if(t<35||t>38)return srFz(t,u,v);const s=srFz([0,3,9,34][t-35],u,v),c=s[1],m=c[0]*.3+c[1]*.5+c[2]*.2,k=t==38?0:[.72,.6,.62][t-35];
 return[s[0],t==38?[c[0]*.5+8,c[1]*.74+8,c[2]*1.25+22]:c.map((q,i)=>mix(q,m*[1.04,.98,.98][i],k)*.86),t==36?s[2]:0]};
const scFz=scene;scene=function(t){if(t<35||t>38)return scFz(t);if(SETS[t])return SETS[t];const D=[ob('nzt')];return SETS[t]={f:floorSet(t),c:null,cd:null,tr:D,lo:D}};
// підлога нових місць готується наперед по кілька плиток за кадр, щоб перехід не фризив
const FZF={},FZK=[30,34,35,36,37,31,38];let FZJ=null;function fzTile(t,tx,ty){const im=new ImageData(32,16);let wt=0;for(let y=0;y<16;y++){const hw=y<8?y*2+2:(15-y)*2+2;for(let x=16-hw;x<16+hw;x++){const X=(x-15.5)/16,Y=(y+.5)/8,u=(X+Y)/2+tx+GP,v=(Y-X)/2+ty+GP;let c;{const s=surf(t,u,v),e=.045,g=(surf(t,u+e,v)[0]-surf(t,u-e,v)[0])*1.5+(surf(t,u,v+e)[0]-surf(t,u,v-e)[0])*.45,l=clamp(1+g*1.35,.42,1.9);c=s[1].map(q=>q*l);if(s[2]==1){wt++;const gl=vn(u*2.4,v*5.5,38,81);if(gl>.74)c=c.map((q,i)=>q+[34,48,54][i])}else if(s[2]){const gl=sm(.62,.8,vn((u-v)*.7+20,(u+v)*.35,64,83));c=c.map(q=>q*(1+gl*.55))}}const i=(y*32+x)*4;for(let q=0;q<3;q++)im.data[i+q]=Q(c[q],x+(tx-ty)*16+256,y+(tx+ty)*8);im.data[i+3]=255}}const c=cnv(32,16);c.getContext('2d').putImageData(im,0,0);c.wt=wt>90;return c}
const fsFz=floorSet;floorSet=function(t,car){if(!car&&FZJ&&FZJ.t==t)while(!FZF[t])fzWarm(50);return!car&&FZF[t]||fsFz(t,car)};
function fzWarm(ms){const e=performance.now()+ms;while(performance.now()<e){if(!FZJ){const t=FZK.find(t=>!FZF[t]&&!SETS[t]&&!(t==34&&SETS.gr5));if(t==null)return;FZJ={t,o:Object.assign([],{wet:[]})}}const{t,o}=FZJ,i=o.length,c=fzTile(t,i%GP,i/GP|0);o.push(c);o.wet.push(c.wt);if(o.length==GP*GP){FZF[t]=o;FZJ=null}}}
/* --- карти --- */
function fzHome(){const a=S.a,w=S.tw;let m;S.a={...a,n:0,ret:null};S.tw=1;try{m=genTown()}finally{S.a=a;S.tw=w}
 const C=56,r=rng(41),{g,wl}=m,ash=[];for(const o of m.obj)if(['npc','merch','guard','dog'].includes(o.k)&&o.n!='tin')ash.push([o.x,o.y]);
 // від табору лишилися земля, уламки частоколу й кілька речей
 const keep=o=>o.k=='prop'&&(/^pal/.test(o.im)?r()<.38:o.im=='well'?o.y<C:o.im=='crates'?o.x>C&&o.y<C:0);m.obj=m.obj.filter(keep);
 for(let i=0;i<N*N;i++){const x=i%N-C,y=(i/N|0)-C;wl[i]=0;g[i]=Math.max(Math.abs(x),Math.abs(y))<=18+Math.sin(Math.atan2(y,x)*9)*1.6&&Math.abs(x)+Math.abs(y)<=29?1:0;if(!g[i]&&x>=0&&x<=6+Math.sin(y)*.8&&y<-14&&y>-34)g[i]=1}
 for(const o of m.obj){const i=(o.y|0)*N+(o.x|0);g[i]=0;wl[i]=4}
 for(const[x,y]of ash)m.obj.push({k:'fza',x,y});m.obj.push({k:'fzo',i:0,x:C+.5,y:C+.5},{k:'fzo',i:1,x:C+9.6,y:C+4.4},{k:'fzo',i:2,x:61.4,y:49.2},{k:'fzo',i:3,x:C-3.6,y:C+2.6});
 for(const o of m.obj)if(o.k=='fzo'&&o.i<2){g[(o.y|0)*N+(o.x|0)]=0;wl[(o.y|0)*N+(o.x|0)]=4}
 m.dec=m.dec.map(d=>[d[0],d[1],'rub',0]);return Object.assign(m,{n:35,mobs:[],lights:[],lz:null,start:{x:C+3.5,y:C-30},ex:{x:C,y:C}})}
const FZP=[['tower','ship10','rg1','sp1','rg3','dt0','sp0'],['rar0','pil4','rib1','obl4','rib0','rt41','pib4'],['wl50','pl51','tw50','ban5','wl53','tm50','pl50']];
function fzShard(){const s=S.a.fs|0,r=rng(900+s*31),m=a2Base(36,r),P_=[];let x=70,y=124;const sd=s%2?-1:1;
 for(let i=0;i<7;i++){P_.push([x,y]);m.dig(x,y,3.6+r()*1.6+(i==6?1.6:0),1.1);if(i){const[u,v]=P_[i-1];for(let k=0;k<=1;k+=.04)m.dig(mix(u,x,k)+Math.sin(k*PI)*sd*1.6,mix(v,y,k),1.5,.4)}x+=4+r()*3+(i%2?5:0)*(sd>0?1:0);y-=5+r()*3+(i%2?0:4)}
 // міра шляху: за нею земля позаду героя відвалюється
 const sp=new Float32Array(N*N).fill(-1),q=[(124)*N+70];sp[q[0]]=0;for(let h=0;h<q.length;h++)for(const k of[1,-1,N,-N])if(sp[q[h]+k]<0&&m.g[q[h]+k]){sp[q[h]+k]=sp[q[h]]+1;q.push(q[h]+k)}
 for(let i=0;i<N*N;i++)if(sp[i]<0)m.g[i]=0;m.sp=sp;
 P_.forEach(([a,b],i)=>{if(i==0)return;const w=i*2.4+s,im=FZP[s][i%7],R=i%2?4.2:3.4;let X=a-Math.abs(Math.cos(w))*R,Y=b-Math.abs(Math.sin(w))*R;if(i==6){X=a-4;Y=b-4}m.add('prop',X,Y,{im,ht:1});const j=(Y|0)*N+(X|0);m.g[j]=0;m.wl[j]=4;if(i%2)m.obj.push({k:'fza',x:a+1.6,y:b+1})});
 // уламки, до яких уже не дійти
 for(let i=0;i<16;i++){const p=P_[i%7],a=r()*TAU,R=11+r()*9,X=p[0]+Math.cos(a)*R,Y=p[1]+Math.sin(a)*R;let ok=1;for(let v=-5;v<6&&ok;v++)for(let u=-5;u<6;u++)if(m.g[((Y|0)+v)*N+(X|0)+u]&&sp[((Y|0)+v)*N+(X|0)+u]>=0){ok=0;break}if(ok){m.dig(X,Y,1.2+r()*1.4,.8);if(r()<.6){m.add('prop',X,Y,{im:FZP[s][r()*7|0],ht:1})}}}
 for(let i=0;i<34;i++){const p=pickR(r,P_),X=p[0]+(r()-.5)*7,Y=p[1]+(r()-.5)*7;if(m.g[(Y|0)*N+(X|0)])m.dec.push([X,Y,'rub',0])}
 const e=P_[6];return Object.assign(m,{n:[36,37,31][s],town:1,start:{x:70.5,y:123},ex:{x:e[0],y:e[1]},cx:-99,cy:-99,fze:e})}
const pickR=(r,a)=>a[r()*a.length|0];
function fzNew(){const r=rng(515),m=a2Base(38,r),px=y=>98+Math.sin((y-60)*.07)*9,E=[px(70),70];for(let y=122;y>=70;y-=.5)m.dig(px(y),y,4.6+Math.sin(y*.31)*1.4,.7);m.dig(px(122),122,7,1);m.dig(...E,9.5,1);
 for(let i=0;i<9;i++){const a=i*TAU/9+.35,X=E[0]+Math.cos(a)*7.6,Y=E[1]+Math.sin(a)*7.6;if(Math.sin(a)>.3||Math.cos(a)>.5)continue;m.add('prop',X,Y,{im:'fzst'+i%3,ht:1});const j=(Y|0)*N+(X|0);m.g[j]=0;m.wl[j]=4}
 for(let y=116;y>82;y-=9){const s=(y/9|0)%2?1:-1,X=px(y)+s*4.6;m.add('prop',X,y,{im:'fzst'+(y/9|0)%3,ht:1});const j=(y|0)*N+(X|0);m.g[j]=0;m.wl[j]=4}
 for(let i=0;i<190;i++){const y=68+r()*56,X=px(y)+(r()-.5)*11;if(m.g[(y|0)*N+(X|0)]&&Math.hypot(X-E[0],y-E[1])>1.6)m.dec.push([X,y,'fzgr'+(r()*3|0),0])}
 m.obj.push({k:'fzo',i:4,x:E[0],y:E[1]});m.g[(E[1]|0)*N+(E[0]|0)]=0;m.wl[(E[1]|0)*N+(E[0]|0)]=4;return Object.assign(m,{town:1,start:{x:px(122),y:120},ex:{x:E[0],y:E[1]},cx:-99,cy:-99})}
// мертвий берег: табір той самий, але живої землі навколо вже немає
function fzShore(){const m=a5Calm();for(let i=0;i<N*N;i++)if(Math.hypot(i%N-98,(i/N|0)-98)>10+hash(i%N,i/N|0)*3)m.lz[i]=0;
 for(const o of m.obj)if(o.k=='npc'&&N5M[o.n])o.n=N5M[o.n];chFw().concat('nb14').forEach((k,i)=>{const a=i*TAU/22+.1,r=9+i%3*2.6;m.obj.push({k:'chr',n:k,x:m.cx+Math.cos(a)*r,y:m.cy+Math.sin(a)*r,pa:1})});return m}
const gtFz=genTown;genTown=function(){const f=FZ();return f&&!dzOn()?[fzShore,fzHome,fzShard,fzNew][f-1]():gtFz.apply(this,arguments)};
/* --- малюнки --- */
for(let i=0;i<3;i++){OBJ['fzst'+i]=()=>pr([[[0,0,0],[.03-i*.05,0,1+i*.3],.24,.19,'#46626c'],[[.03-i*.05,0,1+i*.3],[.1-i*.1,.02,1.55+i*.35],.19,.07,'#5e828a'],[[.2,.12,0],[.24,.14,.16],.12,.07,'#38545e']],76,120,106,38,PI/2);
 OBJ['fzgr'+i]=()=>{const s=ob('tuft'+i),c=cnv(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=['rgba(110,190,170,.55)','rgba(140,140,200,.5)','rgba(90,170,150,.55)'][i];x.fillRect(0,0,c.width,c.height);c.oy=s.oy;return c}}
OBJ.fzash=()=>{const c=cnv(40,20),x=c.getContext('2d'),r=rng(8);for(let i=0;i<150;i++){const a=r()*TAU,q=Math.sqrt(r()),h=(1-q)*5;x.fillStyle=pickR(r,['#5a5452','#6e6866','#48423f','#8a8480']);x.fillRect(20+Math.cos(a)*q*15|0,13+Math.sin(a)*q*4-h|0,2,1)}c.oy=14;return c};
// вогнище без вогню: ті самі поліна, лише попіл
OBJ.fzcool=()=>{const s=ob('cool'),c=cnv(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(70,64,64,.35)';x.fillRect(0,0,c.width,c.height);c.oy=s.oy;return c};
OBJ.fzbk=()=>ob('r_book')||ob('fzash');
/* --- попіл: постать розсипається згори вниз --- */
const FZG={},fzGray=k=>{if(FZG[k])return FZG[k];const s=frame(k,'idle',0,2),c=cnv(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(74,68,68,.5)';x.fillRect(0,0,c.width,c.height);c.oy=s.oy;return FZG[k]=c};
function fzDie(o,d){if(o.fd)return;o.fd=T+(d||0)}
const fzGo=o=>{const i=M.obj.indexOf(o);if(i<0)return;M.obj[i]={k:'fzd',n:o.n||'guard',im:o.k=='guard'?o.sk:o.n,x:o.x,y:o.y,t:T};SN.drop();kdSnd(420,120,.9,.07)};
const qdFz=qDraw;qDraw=function(e,a,b,put,lit){
 if(e.k=='jgt'&&e.fz){const O=JG;if(!O)return 1;const n=labels.length;if(O.st==2)qdFz({...e},a,b,()=>{},()=>{});const v=O.st==2&&O.t>JT[2]?clamp(1-(O.t-JT[2])/.4,0,1):Math.min(1,(T-e.t0)*1.2);labels.length=n;if(v<=0)return 1;for(let i=0;i<7;i++){const w=i*.9+e.x,q=1.1+hash(i,e.y|0)*1.5;g.strokeStyle=i&1?'#ff8a30':'#6a1a08';g.lineWidth=i&1?1:2;g.beginPath();g.moveTo(a,b);const[X,Y]=iso(e.x+Math.cos(w)*q*v,e.y+Math.sin(w)*q*v);g.lineTo((a+X)/2+4,(b+Y)/2-2);g.lineTo(X,Y);g.stroke()}
  riftDraw(a,b,1.9*v,T,1);lit(a,b-60,230*v,'#ff7a20');if(O.st==1)labels.push({x:a,y:b-134,s:'Іди в розлом',c:'#ffd0a0',o:e});return 1}
 if(e.k=='fzt'){shd(e.x,e.y,.5);shadeBk(a,b);sprite('tin',...npcAn(e),e.dir==null?2:e.dir,e.x,e.y,{a:.92*Math.max(.02,e.ap),z:6+Math.sin(T*2)*3});shadeFx(e,a,b,lit);return 1}
 if(e.k=='fza'){put(ob('fzash'));return 1}
 if(e.k=='fzd'){const u=clamp((T-e.t)/1.7,0,1),im=fzGray(e.im),top=im.top||0,H=im.height-top;g.globalAlpha=Math.min(1,u*2);put(ob('fzash'));g.globalAlpha=1;for(let y=0;y<H;y+=2){const k=u*1.25-y/H-hash(y,3)*.14;if(k>0&&k<.12)g.globalAlpha=.4;else if(k>=.12)continue;else g.globalAlpha=1;g.drawImage(im,0,top+y,im.width,2,(a-im.width/2+(k>-.12?(hash(y,T*20|0)-.5)*5:0))|0,b-im.oy+top+y|0,im.width,2)}g.globalAlpha=1;if(!calm&&u<.95&&Math.random()<.6)fx.push({k:'p',x:e.x+rnd(-.3,.3),y:e.y+rnd(-.3,.3),z:H*(1-u)*.8,vx:rnd(.4,1.6),vy:rnd(-1.2,-.2),vz:rnd(10,40),c:pick(['#8a8480','#5a5452','#b0a8a4']),t:.9,b:2});return 1}
 if(e.k=='fzo'){const lb=(s,y)=>labels.push({x:a,y:b-y,s,c:'#c8c0bc',o:e});
  if(e.i==4){const k=S.a.ft?1:FZL?clamp((T-FZL)/2,0,1):0;put(ob(k?'cool':'fzcool'));if(k){flame(a,b-4,20*k,T,16);lit(a,b-10,60+150*k,'#ff9a4a')}else{ell(e.x,e.y,1.5+.1*Math.sin(T*3),'#ffd060',1.4);lb('Розпалити вогонь (G)',40)}return 1}
  const dn=FZO[e.i];if(e.i==0){put(ob('fzcool'));if(!dn){ell(e.x,e.y,1.5+.1*Math.sin(T*3),'#ffd060',1.4);g.fillStyle=Math.sin(T*3)>0?'#ff7a30':'#b03a10';g.fillRect(a-1|0,b-6|0,2,2);lit(a,b-6,30,'#ff6a20');lb('Згасле вогнище (G)',40)}return 1}
  put(ob(['','anvil','r_book','frcup'][e.i]));if(!dn&&Math.hypot(e.x-P.x,e.y-P.y)<7)lb(['','Ковадло','Книга Літописця','Кухоль'][e.i],e.i==1?46:26);return 1}
 return qdFz(e,a,b,put,lit)};
/* --- повітря: попіл і жар, у новому вимірі світляки --- */
const aiFz=a2Air;a2Air=function(n,LG){const f=FZ();if(f<2||dzOn())return aiFz(n,LG);if(calm||GF.l)return;const W=LW+60,H=LH+60,wr=(v,m)=>((v%m)+m)%m;for(let i=0;i<(f==4?34:60);i++){const s=hash(i,95),z=.5+s,x=wr(hash(i,93)*W-cam[0]*(.9+s*.25)+Math.sin(T*.6+i)*(f==4?26:12)*z,W)-30,y=wr(hash(i,94)*H-cam[1]*(.9+s*.25)-(f==4?Math.sin(T*.4+i*2)*20:-T*(14+22*s)),H)-30;if(f==4){const q=.5+.5*Math.sin(T*1.6+i*3);g.globalAlpha=q*.8;g.fillStyle=i%3?'#a8ffe0':'#e8d8ff'}else{g.globalAlpha=.3+s*.4;g.fillStyle=i%7?(i%2?'#6e6866':'#9a9490'):'#ff8a40'}g.fillRect(x|0,y|0,s>.7?2:1,s>.7?2:1)}g.globalAlpha=1};
/* --- земля відлущується навмання, звідусіль; цілою лишається тільки стежка від героя до мети --- */
let FZW=0,FZL=0,FZO=[0,0,0,0],FZT=0;
function fzCut(X,Y,R,keep){let n=0;for(let y=Y-R|0;y<=Y+R;y++)for(let x=X-R|0;x<=X+R;x++){const i=y*N+x;if(!(M.g[i]||M.wl[i])||Math.hypot(x+.5-X,y+.5-Y)>R+hash(x,y)*.6||keep(x+.5,y+.5,i))continue;M.g[i]=0;M.wl[i]=0;if(n++%2==0&&A5D.length<70)A5D.push({x:x+.5,y:y+.5,z:0,v:-rnd(.6,3.6),s:5+hash(x,y)*8,c:pick(['#4a4446','#5e5658','#2e2a2c'])})}
 if(!n)return 0;const gone=o=>!(['jgt','fzt','jsky'].includes(o.k)||o.n=='tin'||o.k=='fzo'&&!(o.i%4))&&Math.hypot(o.x-X,o.y-Y)<R+.5&&!M.g[(o.y|0)*N+(o.x|0)]&&!keep(o.x,o.y,(o.y|0)*N+(o.x|0));for(const o of[...M.obj])if(gone(o)&&(o.k=='chr'||o.k=='npc'||o.k=='guard'))fzGo(o);else if(gone(o)&&o.k!='fzd')M.obj.splice(M.obj.indexOf(o),1);M.dec=M.dec.filter(d=>M.g[(d[1]|0)*N+(d[0]|0)]);flcStale(X,Y,R+1);return n}
const FZQ=new Int32Array(N*N),FZB_=new Int32Array(N*N);
// клітинки, які чіпати не можна: під ногами, біля мети й найкоротша стежка між ними
function fzSafe(){const S_=new Uint8Array(N*N),mark=(x,y,r)=>{for(let v=-r|0;v<=r;v++)for(let u=-r|0;u<=r;u++)if(Math.hypot(u,v)<=r+.3){const i=((y|0)+v)*N+(x|0)+u;if(i>=0&&i<N*N)S_[i]=1}};mark(P.x,P.y,3);for(const d of dr)mark(d.x,d.y,1);
 const G=JG&&JG.o||FZ()&&fzGoal()||M.obj.find(o=>o.n=='tin'||o.k=='fzo'&&!(o.i%4));if(!G)return S_;mark(G.x,G.y,4);
 FZB_.fill(-1);const s=(P.y|0)*N+(P.x|0),t=(G.y|0)*N+(G.x|0);let h=0,n=0,e=-1;FZQ[n++]=s;FZB_[s]=s;while(h<n){const i=FZQ[h++];if(Math.abs(i%N-t%N)+Math.abs((i/N|0)-(t/N|0))<3){e=i;break}for(const k of[1,-1,N,-N,N+1,N-1,-N+1,-N-1]){const j=i+k;if(FZB_[j]<0&&M.g[j]&&(k==1||k==-1||k==N||k==-N||M.g[i+(k>0?N:-N)]&&M.g[j-(k>0?N:-N)])){FZB_[j]=i;FZQ[n++]=j}}}
 for(let i=e;i>=0&&i!=s;i=FZB_[i])mark(i%N,i/N|0,1.2);
 // стрілка веде в обхід дірок: остання точка стежки, до якої можна йти прямо
 const L=[];for(let i=e;i>=0&&i!=s;i=FZB_[i])L.push(i);M.fzw=null;for(let q=L.length-1;q>=0&&L.length-q<16;q--){const x=L[q]%N+.5,y=(L[q]/N|0)+.5,n=Math.ceil(Math.hypot(x-P.x,y-P.y)*3);let ok=1;for(let k=1;k<=n&&ok;k++){const X=mix(P.x,x,k/n),Y=mix(P.y,y,k/n);if(sol(X-.35,Y-.35)||sol(X+.35,Y+.35)||sol(X-.35,Y+.35)||sol(X+.35,Y-.35))ok=0}if(ok||!M.fzw)M.fzw={x,y}}return S_}
function fzFall(dt){if((FZW-=dt)>0)return;FZW=FZ()<2?rnd(.07,.2):rnd(.12,.3);const S_=fzSafe();for(let q=0;q<60;q++){const w=rnd(0,TAU),r=3.5+Math.sqrt(Math.random())*19,x=P.x+Math.cos(w)*r|0,y=P.y+Math.sin(w)*r|0,i=y*N+x;if(x<3||y<3||x>N-4||y>N-4||!(M.g[i]||M.wl[i])||S_[i])continue;fzCut(x+.5,y+.5,rnd(.9,FZ()<2?3:2.3),(a,b,j)=>S_[j]);if(Math.random()<.3)kdSnd(150,50,.7,.08*clamp(1.2-r/24,.2,1));return}}
/* --- розлом: герой сам у нього стрибає --- */
// місце для розлому: ціла земля за кілька кроків від героя
const fzSpot=()=>{let b=null,bd=9;for(let i=0;i<40;i++)for(const r of[3,3.8,4.6]){const x=P.x+Math.cos(i*TAU/40)*r,y=P.y+Math.sin(i*TAU/40)*r,o=M.obj.find(o=>o.k=='fzo'&&Math.hypot(o.x-x,o.y-y)<2);if(o||[0,.25,.5,.75,1].some(k=>sol(mix(P.x,x,k),mix(P.y,y,k))))continue;const c=Math.abs(r-3.8)+Math.random()*.3;if(c<bd){bd=c;b=[x,y]}}return b};
function fzRift(x,y,f){if(JG)return;const o={k:'jgt',x,y,ice:2,fz:1,t0:T};M.obj.push(o);JG={o,sp:{x,y},ice:0,f,st:1,t:0};kdDrone(46,2.6,.2);kdSnd(140,1900,1.6,.2);SN.zap();ring(x,y,3.4,'#ff8a30',.7);note('Відкрився розлом','#ffb070')}
const fzTo=(z,s,f)=>{S.a.fz=z;S.a.fs=s;S.tw=7;enter();P.x=M.start.x;P.y=M.start.y;P.dir=dirOf(0,-1);P.fall=null;P.jz=0;P.inv=2;flash=1;banner=null;xAn('roll',.5);save();f&&f()};
const fzNext=()=>{const s=S.a.fs|0;if(S.a.fz==1)fzTo(2,0);else if(s<2)fzTo(2,s+1);else fzTo(3,0)};
// слова духа в польоті
const ktFz=kdTunnel;kdTunnel=function(u){const O=JG;if(O&&O.o&&O.o.fz)KTC='#e8742a';if(O&&O.tin&&KTT)KTT=()=>{const W=tx.width,H=tx.height,k=tx.k;q.textAlign='center';for(const[s,a,b]of[['Тримайся мого голосу. Я поруч.',.15,2]]){const v=Math.min((u-a)*5,(b-u)*9);if(v<=0)continue;q.globalAlpha=Math.min(1,v);q.font=`${24*k}px ${FNT}`;q.lineWidth=24*k*.2;q.strokeStyle='#000';q.strokeText(tr(s),W/2,H*.2);q.fillStyle='#d8c8ff';q.fillText(tr(s),W/2,H*.2)}q.globalAlpha=1};return ktFz(u)};
// дух пливе поруч, а в портал чи розлом стрибає слідом
function fzPal(dt,f){const t=M.obj.find(o=>o.k=='fzt'||o.k=='npc'&&o.n=='tin');if(!t)return;if(JG&&JG.st>1){const k=Math.min(1,dt*3.4);t.x=mix(t.x,JG.o.x,k);t.y=mix(t.y,JG.o.y,k);if(JG.t>JT[1])t.ap=Math.max(0,(t.ap==null?1:t.ap)-dt*2.6);return}
 if(f<2)return;const F=f==4&&(FZL||S.a.ft)?M.obj.find(o=>o.k=='fzo'):null,x=F?F.x+2:P.x+1.5,y=F?F.y-1.2:P.y-.9,dx=x-t.x,dy=y-t.y,d=Math.hypot(dx,dy);if(d>.25){const v=Math.min(d,(d>4?7:4.4)*dt);t.x+=dx/d*v;t.y+=dy/d*v}t.dir=dirOf(P.x-t.x,P.y-t.y)}
/* --- вхід і хід подій --- */
function fzArt(){for(const[k,o]of[['a2','tower'],['a4','rar0']])if(!OBJ[o]&&!FZG['_'+k]){FZG['_'+k]=1;const s=document.createElement('script');s.src='boss/'+k+'.js';document.head.append(s)}}
const enFz=enter;enter=function(){
 // хто пройшов гру зі старим кінцем, бачить новий: нагороду він уже має
 if(S&&S.a&&A5()&&S.tw==7&&S.a.fin&&S.a.fz==null){S.a.fz=0;if(S.a.ft){S.a.ft=0;S.a.frw=1}}
 FZW=1;FZL=0;FZO=[0,0,0,0];FZT=0;const r=enFz.apply(this,arguments),f=FZ();if(A5()&&S.a.n==15&&!dzOn())fzArt();if(f&&P&&!dzOn()){if(f>1){al=[];M.obj.push({k:'fzt',n:'tin',x:M.start.x+1.6,y:M.start.y+.4,ap:1})}
  const c=[M.start.x,M.start.y];P.x=c[0];P.y=c[1];FZT=T;const at=(t,l)=>later(t,()=>{if(FZ()==f&&(f!=3||(S.a.fs|0)==s0)&&mode=='play'&&!(JG&&JG.st>1))say(P,l,'#e8dcd8',3)}),s0=S.a.fs|0,dt_=(t,l)=>later(t,()=>{const o=M.obj.find(o=>o.k=='fzt');if(o&&FZ()==f&&(f!=3||(S.a.fs|0)==s0)&&mode=='play'&&!(JG&&JG.st>1)){say(o,l,'#d8c8ff',3);vox('tin',5)}});
  if(f==1)at(2.4,'Берег обсипається. Де наші?');
  if(f==2){at(1.6,'Дім. Чому так тихо?');dt_(4.8,'Бо кричати вже нікому.')}
  if(f==3){at(1.2,['Це північ. Точніше, шматок півночі.','Пустеля. Сонця над нею вже немає.','Його замок. Навіть він не встояв.'][s0]);dt_(4.6,['Не зупиняйся. Воно сиплеться звідусіль.','Я пам’ятаю її зеленою.','П’ять тисяч років я боявся цього замку.'][s0])}
  if(f==4&&!S.a.ft){at(2,'Тихо. Але це інша тиша.');dt_(5.4,'Я не знаю цього місця. Уперше за п’ять тисяч років.');at(9.4,'Небо чуже. Зате воно є.')}}return r};
const spFz=step;step=function(dt){spFz(dt);if(!P||DEMO||!M||mode!='play')return;if(A5()&&S.a.n==15&&!boss&&!dzOn()&&!es.some(e=>e.hp>0&&e.st!='idle'))fzWarm(3);const f=FZ();if(!f&&S.tw==2&&A5()&&S.a.n==15&&S.a.bd&&!boss&&!dzOn()){if(!(JG&&JG.st>1))fzFall(dt);fzPal(dt,0);return}if(!f||dzOn())return;
 if(f<4&&!(JG&&JG.st>1))fzFall(dt);
 fzPal(dt,f);
 for(const o of[...M.obj])if(o.fd&&o.fd<=T)fzGo(o);else if(o.k=='fzd'&&T-o.t>1.8){o.k='fza'}
 if(f==1){
  // юрба зникає по одному, а знайомі встигають щось сказати
  const L=M.obj.filter(o=>!o.fd&&(o.k=='chr'||o.k=='guard'||o.k=='npc'&&o.n!='tin'));if(L.length&&T-FZT>3&&(FZL-=dt)<=0){FZL=.62;const far=L.filter(o=>o.k!='npc'),o=far.length?pick(far):L[0];if(o.k=='npc')fzBye(o);else{if(Math.random()<.55)say(o,pick(FZX),'#e8d0c8',1.6);fzDie(o,.7)}}
  for(const o of L)if(o.k=='npc'&&Math.hypot(o.x-P.x,o.y-P.y)<4.6)fzBye(o);
  for(const z of al)if(z.id=='merc'&&T-FZT>9){M.obj.push({k:'fzd',n:'guard',im:LOOK[z.k]?z.k:'capt',x:z.x,y:z.y,t:T});al=al.filter(q=>q!=z);break}
  const t=M.obj.find(o=>o.k=='npc'&&o.n=='tin');if(JG&&JG.st==1&&t&&!t.fw_){t.fw_=1;later(.5,()=>say(t,'Стрибай! Я за тобою!','#d8c8ff',2.6));vox('tin',5)}
 }
 if(f==2&&FZO[0]&&!JG&&T-FZO[0]>3.4&&!TK){const c=[56.5,56.5],p=fzSpot()||c;fzRift(p[0],p[1],fzNext)}
 if(f==3&&!JG&&M.fze&&Math.hypot(P.x-M.fze[0],P.y-M.fze[1])<11)fzRift(M.fze[0]+.01,M.fze[1]+.01,fzNext)};
const FZX=['Небо падає!','Тримайтеся за руки!','Мені не боляче. Дивно.','Ми ж перемогли?','Не дивися вниз.','Я не чую своїх ніг.','Там, удома, хтось лишився?','Суп... не доварився.'],
 FZB={smith:'Залізо сиплеться, як пісок. І я теж.',heal:'Бинтів вистачило б. Рани немає.',capt:'Варта... вільна.',lys:'Я не бачу своїх рук.',seraf:'Світло стояло, доки стояла я.',ruta:'Крига ж зійшла. Ми мали пливти додому.',chron:'Зажди, я не дописав!'},
 fzBye=o=>{if(o.fd)return;const k=Object.keys(FZB).find(k=>o.n==k||N5M[k]==o.n);say(o,FZB[k]||pick(FZX),'#ffe0d0',2.4);vox(VX[o.n]?o.n:'heal',4);fzDie(o,2)};
/* --- останні слова духа --- */
function a5Bye(){for(const o of M.obj)if(!o.fd&&(o.k=='chr'||o.k=='guard'||o.k=='npc'&&o.n!='tin'))fzDie(o,rnd(.2,2.4));if(JG)return;
 const go=()=>{TK=null;show('play');const t=M.obj.find(o=>o.k=='npc'&&o.n=='tin')||P;jgOpen(t,0,()=>fzTo(1,0));if(JG)JG.tin=1};
 a5Say([['b','Чуєш? Їх більше не чути.'],['h','Він мертвий. Чому гине все інше?'],['b','Бо він був порожнечею. І кришкою над нею теж.'],['b','Ми думали, що зачиняємо діру. А ми витягли корок.'],['h','Ти знав?'],['b','П’ять тисяч років я думав, як його вбити. І жодного разу не подумав, що буде далі.'],['h','Ходімо додому.'],['b','Якщо він ще є. Портал витримає двох. Не відставай!',1]],[['Відкривай портал',go]])}
/* --- речі, що лишилися вдома, і новий вогонь --- */
Object.assign(QNR,{fzo:2.3,fza:.01,fzd:.01,fzt:.01});const nrFz=qNear;qNear=function(o){if(o.k!='fzo')return nrFz(o);return o.i==4?!FZL:!FZO[o.i]};
const acFz=act;act=function(){const o=near;if(!o||o.k!='fzo'||!FZ())return acFz();if(!qNear(o))return;P.goal=null;P.dir=dirOf(o.x-P.x,o.y-P.y);xAn('pick',.7);
 if(o.i==4){if(S.a.ft){a5Fine();return}FZL=T;SN.fire();flash=.25;P.mv=0;say(P,'Жаринка ще тепла.','#ffe0b0',2.4);kdSnd(300,1400,1.6,.1);later(3,()=>{const t=M.obj.find(o=>o.k=='fzt');if(t){say(t,'Кращої знахідки я не мав.','#d8c8ff',2.8);vox('tin',5)}});later(6,()=>say(P,'Ну що ж. Спочатку.','#ffe0b0',2.8));later(9.4,()=>{if(FZ()!=4)return;S.a.ft=1;S.done=1;S.p.acts=5;const p=S.p;if(!S.a.frw){S.a.frw=1;p.pt+=3;p.gold+=25000;dots()}save();SN.lvl();a5Fine()});return}
 FZO[o.i]=T;if(o.i==0){SN.drop();say(P,'Під попелом одна жаринка. Ще дихає.','#ffd0a0',3);note('Жаринка в тебе','#ffb070');later(2.6,()=>{const t=M.obj.find(o=>o.k=='fzt');if(t&&FZ()==2){say(t,'Тут уже нічого немає. Далі розломами.','#d8c8ff',3);vox('tin',5)}})}else{SN.know();say(P,['','Молот на місці. Бити нікому.','Остання сторінка: «І герой повернувся додому». Далі порожньо.','Кухоль Сєви. Порожній. Оце якраз не дивно.'][o.i],'#e8dcd8',3.6)}};
const tkFz=talk;talk=function(k){if(FZ()&&!dzOn()&&k!='tin')return;return tkFz(k)};
function a5Fine(){msg('Кінець','Старого світу більше немає. Рівень '+S.p.lv+', убито ворогів: '+S.p.kills+', часу в дорозі: '+Math.round(S.p.time/60)+' хв.',[['Лишитися біля вогню',()=>show('play')],...((S.df||0)<2?[[DFN[(S.df||0)+1]+': пройти ще раз',()=>{S.df=(S.df||0)+1;S.done=0;newArea(0);S.p.fl=S.p.flm;S.p.ml=S.p.mlm;enter();note('Вороги стали сильніші, а здобич краща')}]]:[]),['У меню',menu]])}
/* --- куди йти, що писати, що грає --- */
const fzOn=()=>FZ()&&!dzOn(),fzQ=()=>{const f=FZ();if(JG)return JG.st==1?f==1?'Стрибай у портал':'Іди в розлом':'';return f==1?'Поговори з духом':f==2?FZO[0]?'Прислухайся':'Знайди вогнище':f==3?'Біжи, доки є земля':S.a.ft||FZL?'':'Іди до каменів і розпали вогонь'};
const qtFz=qText;qText=function(){return fzOn()?fzQ():qtFz()};const qkFz=qTrack;qTrack=function(){if(!fzOn()||!P)return qkFz();const x=fzQ();return x?[{m:1,t:FZN[FZ()-1],l:[{x}]}]:[]};
const glFz=goal_,fzGoal=()=>{if(JG)return JG.st==1?JG.o:null;const f=FZ(),F_=q=>M.obj.find(q)||null;return f==1?F_(o=>o.k=='npc'&&o.n=='tin'):f==2?FZO[0]?null:F_(o=>o.k=='fzo'&&!o.i):f==3?{x:M.fze[0],y:M.fze[1]}:S.a.ft||FZL?null:F_(o=>o.k=='fzo')};
goal_=function(){if(!fzOn()||!P||!M)return glFz();const G=fzGoal(),w=FZ()<4&&M.fzw;return G&&w&&Math.hypot(w.x-G.x,w.y-G.y)>2.9?w:G};
const mwFz=mWant;mWant=function(){return fzOn()&&P&&!['menu','sel','cine','pc'].includes(mode)?['doom','ribs','doom','heav'][FZ()-1]:mwFz()};
