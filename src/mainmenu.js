// Головне меню «Палаюче поле» (вибрав Даня). Краєвиди в boss/mn.js, вигляд у mainmenu.css, назва в logo.js. Після фіналу те саме поле, розірване на уламки.
// Кнопки лишаються звичайними кнопками в .col (миша, джойстик, дотик, переклад працюють як усюди), а їхні слова малює канва поверх, бо CSS не вміє такого контуру й вогню.
const MN={p:null,ask:0,bad:0,k:'',fr:null,sel:null,it:[],w:null,last:0,dt:0};
const mnLoad=()=>{if(MN.ask)return;MN.ask=1;const s=document.createElement('script');s.src='boss/mn.js';s.onerror=()=>{s.remove();MN.bad=1;setTimeout(()=>MN.ask=0,5000)};document.head.append(s)};
function mnPics(o){const p={fire:o.fire,ch:o.ch},K=Object.keys(o).filter(k=>typeof o[k][0]=='string');Promise.all(K.map(k=>{const i=new Image();i.src=o[k][0];p[k]=[i,o[k][1],o[k][2]];return i.decode()})).then(()=>{MN.p=p;MN.bad=0}).catch(()=>{MN.bad=1})}
// нерухомий вогонь: вимкнено рух або найлегша графіка на комп'ютері; телефон найлегшу має з коробки, а меню тягне, тому там вогонь живий, лише рідший
const mnStill=()=>calm||GF.l>1&&!TCH;
/* --- краєвид --- */
// Власна канва #mnb на 800x360 клітинок лежить над ігровою: малюнок не перераховується під розмір гри, тому пікселі рівні, а кадр дешевий.
const mnB=document.createElement('canvas');mnB.id='mnb';mnB.width=800;mnB.height=360;mnB.hidden=true;{const L=[...document.querySelectorAll('#c,#t,#cg')];L[L.length-1].after(mnB)}
const mnFit=()=>{const s=Math.max(innerHeight/360,innerWidth/800);mnB.style.cssText=`width:${800*s}px;height:${360*s}px;left:${innerWidth-800*s}px;top:${innerHeight-360*s}px`};mnFit();addEventListener('resize',mnFit);
const dtMn=drawTitle;drawTitle=function(t){const p=MN.p;if(!p){mnLoad();if(MN.bad)return dtMn(t);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#0a0405';g.fillRect(0,0,LW,LH);if(GX)GX.c.hidden=true;txClr();return}
 const l=GF.l,fin=afDone(),u=calm?0:t,x=mnB.getContext('2d'),still=mnStill(),k=fin+'|'+LANG;MN.seen=performance.now();if(mnB.hidden)mnB.hidden=false;
 if(!MN.fr)MN.fr=p.fire.map(([,w])=>{const a=[];for(let i=0;i<w-2;i++)a.push([i+16,46,.95]);return new Fire(w+26,48,a,.062,.45).step(60)});
 if(still&&MN.k==k)return;MN.k=k;
 if(!still&&(t-MN.dt>(l?.08:.045)||MN.dt>t)){MN.dt=t;for(const f of MN.fr)f.step()}else if(!still&&l)return;
 const put=(q,dy=0)=>x.drawImage(q[0],q[1],q[2]+dy),fl=(q,dx,dy)=>{const[a,,b]=p.fire[q];x.drawImage(MN.fr[q].paint(),a-15+dx,b-45+dy)};x.globalAlpha=1;x.globalCompositeOperation='source-over';put(fin?p.v:p.f);
 if(fin){for(const c of[0,2,1]){const b=still?0:Math.round(Math.sin(u*(.34+c*.07)+c*2.1)*2),[a,d]=p.ch[c];put(p['r'+c],b);p.fire.forEach((f,q)=>{if(f[3]==c)fl(q,a,d+b)})}put(p.s)}
 else{x.globalCompositeOperation='lighter';x.globalAlpha=still?.3:clamp(.30+.20*Math.sin(u*1.1)+.09*Math.sin(u*2.9),0,1);put(p.l);x.globalAlpha=1;x.globalCompositeOperation='source-over';for(let q=0;q<4;q++)fl(q,0,0)}
 // іскри, а після кінця попіл
 const C=fin?['#8fa6d0','#ff9a40','#d8e6ff']:['#ffd070','#ff8a2c','#c83a10'];for(let i=0,n=l>1?12:l?34:70;i<n;i++){const a=hash(i,71),z=.5+a,X=((hash(i,72)*820+u*z*(fin?4:13)+Math.sin(u*.8+i)*7)%820+820)%820-10,Y=365-(hash(i,73)*370+u*z*(fin?6:22))%370,d=a>.75?2:1;x.globalAlpha=.35+.6*a*(.6+.4*Math.sin(u*3+i));x.fillStyle=C[i%3];x.fillRect(X|0,Y|0,d,d)}x.globalAlpha=1;
 cam=[0,0];txClr();cv.style.cursor='default'};
/* --- слова --- */
const mnC=document.createElement('canvas'),mnW=document.createElement('canvas'),mnEl=$('menu'),mnCol=mnEl.querySelector('.col');mnC.id='mnc';mnW.id='mnf';mnEl.prepend(mnC,mnW);
const mnBtns=()=>[...mnCol.querySelectorAll('button')].filter(b=>!b.hidden&&b.offsetParent),mnMain=()=>$('cont').hidden?$('play'):$('cont');
const mnK=()=>Math.min(2,(devicePixelRatio||1)*(TCP?Math.max(.7,TCP.tcS):1));
const MNG={iron:[[0,'#f4e6c8'],[.3,'#cdb892'],[.62,'#93795a'],[1,'#4a2c20']],blood:[[0,'#ffd9c4'],[.18,'#f06a4c'],[.45,'#c3161e'],[.75,'#7a0a10'],[1,'#2c0306']],hot:[[0,'#fff6d0'],[.3,'#ffcf6a'],[.62,'#f0701e'],[1,'#8a1408']]};
function mnWord(x,o,G,bx=o.x,by=o.y){const s=o.s;x.font=s+'px Mire,"Descendant Rune",serif';x.lineJoin='round';x.strokeStyle='#050102';x.lineWidth=Math.max(5,s*.13);x.strokeText(o.t,bx,by+s*.035);if(!G){x.fillStyle=o.c;x.fillText(o.t,bx,by);return}
 const q=x.createLinearGradient(0,by-s*.72,0,by+s*.12);MNG[G].forEach(c=>q.addColorStop(...c));x.fillStyle=q;x.fillText(o.t,bx,by);if(s>36&&G!='hot'){x.save();x.globalAlpha=.36;x.beginPath();x.rect(bx-s,by-s,o.w+s*2,s*.62);x.clip();x.strokeStyle='#fff4e2';x.lineWidth=1;x.strokeText(o.t,bx,by+1);x.restore()}}
// вістря, що показує на вибраний рядок
const MNS=['..............a.......................','.............aba......................','.............aca......................','aaaa.........acaaaaaaaaaaaaaaaaaaaaa..','abbaaaaaaaaaaacdffffffffffffffffffffaa','acbdedededededcdgggggggggggggggggggga.','abbaaaaaaaaaaacdeeeeeeeeeeeeeeeeeaaa..','aaaa.........acaaaaaaaaaaaaaaaaaa.....','.............aca......................','.............aba......................','..............a.......................'],MNP={a:'#080304',b:'#e09640',c:'#96541e',d:'#5a2814',e:'#625c64',f:'#e8dece',g:'#a09696'};
function mnPaint(){MN.q=0;if(mode!='menu'||!MN.f)return;const B=mnBtns(),R=mnEl.getBoundingClientRect(),k=mnK(),I=MN.it=[],m=mnMain(),x=mnC.getContext('2d');if(!B.includes(MN.sel))MN.sel=null;const sel=MN.sel||m;
 for(const b of B){const w=document.createTreeWalker(b,4);let n;while(n=w.nextNode()){const t=n.data.trim();if(!t)continue;const r=document.createRange();r.selectNodeContents(n);const c=r.getBoundingClientRect(),e=n.parentElement,s=parseFloat(getComputedStyle(e).fontSize);if(!c.width)continue;x.font=s+'px Mire,"Descendant Rune",serif';const q=x.measureText(t),A=q.fontBoundingBoxAscent||s*.8,D=q.fontBoundingBoxDescent||s*.2;
  I.push({b,t,s,w:q.width,x:c.left-R.left,y:c.top-R.top+(c.height-A-D)/2+A,sub:e!=b,c:e.className=='clm'?'#9db4c4':'#d8b888'})}}
 if(!I.length)return;const one=!TCH,S=I.find(o=>o.b==sel&&!o.sub),row=sel.closest('.bt'),z=S&&one&&!row&&sel!=m?Math.max(2,Math.round(S.s/16)):0;
 const x0=Math.floor(Math.min(...I.map(o=>o.x-o.s*.4))-(one?150:0)),y0=Math.floor(Math.min(...I.map(o=>o.y-o.s))),x1=Math.max(...I.map(o=>o.x+o.w+o.s*.4)),y1=Math.max(...I.map(o=>o.y+o.s*.4)),W=Math.ceil(x1-x0),H=Math.ceil(y1-y0);
 mnC.width=W*k;mnC.height=H*k;mnC.style.cssText=`left:${x0}px;top:${y0}px;width:${W}px;height:${H}px`;x.setTransform(k,0,0,k,-x0*k,-y0*k);for(const o of I)if(o!=S)mnWord(x,o,o.sub?null:o.b==m?'blood':'iron');
 if(z){const px=S.x-38*z-10,py=S.y-S.s*.36-5.5*z;MNS.forEach((r,j)=>[...r].forEach((c,i)=>{if(MNP[c]){x.fillStyle=MNP[c];x.fillRect(px+i*z,py+j*z,z,z)}}))}
 mnFire(S,sel==m?'blood':'hot',k);mnEl.classList.add('mnc')}
function mnFire(o,G,k){if(!o){MN.w=null;mnW.width=1;return}const key=o.t+o.s+G+k+(o.x|0)+(o.y|0);if(MN.w&&MN.w.key==key)return;const p=o.s*.5,W=Math.ceil(o.w+p*2),H=Math.ceil(o.s*1.9),bx=p,by=o.s*1.42,Z=Math.max(2,o.s/26),n=Math.ceil(W/Z),m=Math.ceil(H/Z),c=document.createElement('canvas'),T=document.createElement('canvas');
 mnW.width=W*k;mnW.height=H*k;mnW.style.cssText=`left:${o.x-bx}px;top:${o.y-by}px;width:${W}px;height:${H}px`;T.width=W*k;T.height=H*k;const x=T.getContext('2d');x.scale(k,k);mnWord(x,o,G,bx,by);
 c.width=n;c.height=m;const y=c.getContext('2d',{willReadFrequently:true});y.scale(1/Z,1/Z);y.font=o.s+'px Mire,"Descendant Rune",serif';y.fillText(o.t,bx,by);const d=y.getImageData(0,0,n,m).data,src=[];for(let i=0;i<n;i++)for(let j=m-1;j>=0;j--)if(d[(j*n+i)*4+3]>110){if(G=='hot'||hash(i>>3,o.s|0)<.62)src.push([i,j,G=='hot'?.9:1]);break}
 MN.w={key,T,W,H,Z,k,G,s:o.s,by,f:new Fire(n,m,src,G=='hot'?.085:.07,.15).step(mnStill()?50:5),o:document.createElement('canvas')};MN.w.o.width=n;MN.w.o.height=m;mnBurn(mnStill())}
function mnBurn(st){const w=MN.w;if(!w)return;const x=mnW.getContext('2d'),f=w.f;if(!st)f.step();const c=f.paint(),Z=w.Z*w.k;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,mnW.width,mnW.height);x.imageSmoothingEnabled=false;x.globalAlpha=.85;x.drawImage(c,0,0,f.n*Z,f.m*Z);x.globalAlpha=1;x.drawImage(w.T,0,0);
 const y=w.o.getContext('2d');y.globalCompositeOperation='copy';y.drawImage(c,0,0);y.globalCompositeOperation='destination-in';const q=y.createLinearGradient(0,(w.by-w.s*.42)/w.Z,0,w.by/w.Z);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${w.G=='hot'?.45:.8})`);y.fillStyle=q;y.fillRect(0,0,f.n,f.m);x.drawImage(w.o,0,0,f.n*Z,f.m*Z)}
const mnAsk=()=>{if(!MN.q){MN.q=1;requestAnimationFrame(mnPaint)}},mnSel=b=>{if(MN.sel!=b){MN.sel=b;mnAsk()}};
new MutationObserver(mnAsk).observe(mnCol,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']});addEventListener('resize',()=>{MN.w=null;MNL.st=0;mnAsk()});
mnCol.addEventListener('pointerover',e=>{if(e.pointerType!='touch'){const b=e.target.closest('button');if(b)mnSel(b)}});mnCol.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b)mnSel(b)});mnCol.addEventListener('pointerleave',()=>{if(!GMP.on)mnSel(null)});mnCol.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))mnSel(e.target)});
/* --- слова кнопок і показ --- */
const mnMn=menu;menu=function(){const r=mnMn.apply(this,arguments),n=$('cont').hidden;mnEl.classList.toggle('nh',n);$('play').textContent=n?'Обрати героя':'Інший герой';$('msn').textContent=sound?'Звук гримить':'Звук мовчить';$('mmu').textContent=['Музика мовчить','Музика тихо грає','Музика грає'][MUS.vol];MN.sel=null;mnAsk();return r};
const shMn=show;show=function(m){if(m=='play')mnB.hidden=true;const r=shMn.apply(this,arguments);document.body.classList.toggle('mnu',mode=='menu');if(mode=='menu')mnAsk();return r};
// один спокійний лічильник на назву й слово; на найлегшій графіці й за вимкненого руху малюється один раз
(function mnTick(q){requestAnimationFrame(mnTick);if(!mnB.hidden&&performance.now()-(MN.seen||0)>250&&!document.hidden)mnB.hidden=true;if(mode!='menu'||document.hidden)return;if(GMP.on&&GMP.f&&GMP.f.el&&mnCol.contains(GMP.f.el))mnSel(GMP.f.el);const st=mnStill();if(st){if(MNL.st!=2&&MNL.ok){MNL.draw(1);MNL.st=2;if(MN.w)mnBurn(1)}return}if(q-MN.last<(GF.l?80:42))return;MN.last=q;MNL.st=1;if(MNL.ok)MNL.draw(0);mnBurn(0)})(0);
MNL.rdy.then(()=>{MNL.ok=1;MNL.draw(mnStill()?1:0)});document.fonts.load('80px Mire','Продовжити Vesperith').then(()=>{MN.f=1;mnAsk()}).catch(()=>{});mnLoad();
document.body.classList.toggle('mnu',mode=='menu');if(mode=='menu')menu();
