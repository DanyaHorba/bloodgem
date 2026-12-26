// Курсор: мала темна латна рука. Малює її сам браузер (CSS cursor), тож кадр гри не важчає і рука не відстає від миші.
// Малюнок робить tools/art/cursor.py. Клацає рівно кінчик пальця: перші два числа в кожного стану.
const CUA={w:19,h:19,pal:{n:'07060819191e32333a50525a7579819ea2a7c8cac6f0eee2',f:'07060819191e32333a50525a7e777bab9996d3b4a7f4c8b2',u:'07060819191e32333a50525a818385aeafa9d6d3c1f5edd2'},point:[1,1,'.aa................ahgaa..............ahgfea..............aggfea.............afggfea.aa..........aefgfbagfa..........aedcdfeeddaa.......aebfffebbffca.......aefffedcdeca........aeffedfebffa......aadeeegfecfda.....agfccdgfedccca.....agfggffedccbcda.....adefeedcccbfea......addbcccccffa........aaaabbcfaa............abffa..............aeea................aa.......'],press:[0,0,0]};
// палітра ледь міняє світло на сталі: n звичайне, f тепле над ворогом, u ясніше над річчю, людиною чи кнопкою
let cuK='',cuW=38,cuH=50,cuX=-999,cuY=-999;const cuE=document.head.appendChild(document.createElement('style'));
function cuPic(s,o,k,w,h){const c=cnr(w,h),x=c.getContext('2d'),A=CUA[s][2]||CUA.point[2],W=CUA.w;for(let i=0;i<A.length;i++){const q=A[i];if(q=='.')continue;x.fillStyle='#'+CUA.pal[o].substr((q.charCodeAt(0)-97)*6,6);x.fillRect(i%W*k,(i/W|0)*k,k,k)}return c.toDataURL()}
// Піксель малюнка завжди ціле число пікселів екрана, тому рука чітка за будь-якого масштабу.
// Курсор понад 32 px браузер ховає, коли той вилазить за край вікна, і бере наступний зі списку: там та сама рука, підрізана краєм.
function cuMake(){const r=window.devicePixelRatio||1,k=clamp(Math.round((innerHeight>1250?3:2)*r),1,4),K=r+'/'+k;if(K==cuK)return;cuK=K;
 const w=CUA.w*k,h=CUA.h*k,m=Math.floor(32*r),S=(n)=>CSS.supports('cursor',n+'(url("a.png") 1.5x) 1 1,auto'),fn=S('image-set')?'image-set':S('-webkit-image-set')?'-webkit-image-set':'';const Z=[];for(let b=h-2*k;b>m;b-=2*k)Z.push(b);Z.push(m);cuW=w/r;cuH=h/r;
 const cur=(s,o)=>{const X=((CUA[s][0]+.5)*k/r).toFixed(2),Y=((CUA[s][1]+.5)*k/r).toFixed(2),L=[[w,h],...Z.map(b=>[w,b]),[m,h],[m,m]].map(([a,b])=>{const u=`url("${cuPic(s,o,k,Math.min(a,w),Math.min(b,h))}")`;return(fn?`${fn}(${u} ${r}x)`:u)+` ${X} ${Y}`});return L.join()+',default'};
 const n='body:not(.gp) ',C=(q,s,o)=>`${q}{cursor:${cur(s,o)}!important}`;
 cuE.textContent=C('html,body:not(.gp)','point','n')+n+'*{cursor:inherit!important}'+C(`${n}#c[style*="cursor: pointer"],${n}button:enabled,${n}#fcv[style*="cursor: pointer"]`,'point','u')+C(n+'#c[data-cu=f]','point','f')+C(`${n}#c:active,${n}button:enabled:active`,'press','n')+C(n+'#c[data-cu=f]:active','press','f')+C(n+'#fcv[style*="cursor: grabbing"]','press','u')+'body.cud:not(.gp),body.cud:not(.gp) *{cursor:none!important}'}
CUA.w&&(cuMake(),addEventListener('resize',cuMake));
{const h=hud;hud=function(dt){h(dt);const f=hov&&hov.hp>0?'f':'';if((cv.dataset.cu||'')!=f)cv.dataset.cu=f}}
// річ чи вміння в руці самі стають курсором, як годиться
{const f=e=>{cuX=e.clientX;cuY=e.clientY;const o=!$('ghost').hidden;if(o!=document.body.classList.contains('cud'))document.body.classList.toggle('cud',o)};for(const n of['pointermove','pointerup','pointercancel','pointerdown'])addEventListener(n,f)}
// підказка не ховається під рукою
{const t0=tip;tip=function(a,b,c){t0(a,b,c);if(GMP.on)return;const t=$('tt'),w=t.offsetWidth,h=t.offsetHeight,x=parseFloat(t.style.left),y=parseFloat(t.style.top);if(x+w<=cuX||x>=cuX+cuW||y+h<=cuY||y>=cuY+cuH)return;const r=cuX+cuW+4;t.style.left=(r+w<innerWidth-6?r:Math.max(6,cuX-w-10))+'px'}}
