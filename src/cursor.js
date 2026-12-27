// Курсор: коване залізне вістря. Малює його сам браузер (CSS cursor), тож кадр гри не важчає і вістря не відстає від миші.
// Малюнок робить tools/art/cursor.py. Клацає рівно кінчик вістря: перші два числа в кожного стану.
const CUA={w:18,h:18,pal:{n:'06050716151a292830424149605f6885848daeabacd8d3c8f7f1e2',f:'06050716151a2928304241496a5f64947f81bd9c94e1b6a2f9c4aa',u:'06050716151a2928304241496c696d989391c0b9ace4d9bffaeecd'},point:[1,1,'.aaa..............ahhhaaa...........aehffhhaa.........aeehffffgaa........aeehffffgga.......aeeehfffefga......aeeddhfffffga......addddhfffffa......adedddhfffa........adddddheea........adddddddda.........aeddddcdda.........addaaacdda.........aa...acdda..............acdda..............acda...............aa....................'],press:[0,0,0]};
// палітра ледь міняє світло на залізі: n звичайне, f тепле над ворогом, u ясніше над річчю, людиною чи кнопкою
let cuK='',cuW=38,cuH=50,cuX=-999,cuY=-999;const cuE=document.head.appendChild(document.createElement('style'));
function cuPic(s,o,k,w,h){const c=cnr(w,h),x=c.getContext('2d'),A=CUA[s][2]||CUA.point[2],W=CUA.w;for(let i=0;i<A.length;i++){const q=A[i];if(q=='.')continue;x.fillStyle='#'+CUA.pal[o].substr((q.charCodeAt(0)-97)*6,6);x.fillRect(i%W*k,(i/W|0)*k,k,k)}return c.toDataURL()}
// Піксель малюнка завжди ціле число пікселів екрана, тому вістря чітке за будь-якого масштабу.
// Курсор понад 32 px браузер ховає, коли той вилазить за край вікна, і бере наступний зі списку: там те саме вістря, підрізане краєм.
function cuMake(){const r=window.devicePixelRatio||1,k=clamp(Math.round((innerHeight>1250?3:2)*r),1,4),K=r+'/'+k;if(K==cuK)return;cuK=K;
 const w=CUA.w*k,h=CUA.h*k,m=Math.floor(32*r),S=(n)=>CSS.supports('cursor',n+'(url("a.png") 1.5x) 1 1,auto'),fn=S('image-set')?'image-set':S('-webkit-image-set')?'-webkit-image-set':'';const Z=[];for(let b=h-2*k;b>m;b-=2*k)Z.push(b);Z.push(m);cuW=w/r;cuH=h/r;
 const cur=(s,o)=>{const X=((CUA[s][0]+.5)*k/r).toFixed(2),Y=((CUA[s][1]+.5)*k/r).toFixed(2),L=[[w,h],...Z.map(b=>[w,b]),[m,h],[m,m]].map(([a,b])=>{const u=`url("${cuPic(s,o,k,Math.min(a,w),Math.min(b,h))}")`;return(fn?`${fn}(${u} ${r}x)`:u)+` ${X} ${Y}`});return L.join()+',default'};
 const n='body:not(.gp) ',C=(q,s,o)=>`${q}{cursor:${cur(s,o)}!important}`;
 cuE.textContent=C('html,body:not(.gp)','point','n')+n+'*{cursor:inherit!important}'+C(`${n}#c[style*="cursor: pointer"],${n}button:enabled,${n}#fcv[style*="cursor: pointer"]`,'point','u')+C(n+'#c[data-cu=f]','point','f')+C(`${n}#c:active,${n}button:enabled:active`,'press','n')+C(n+'#c[data-cu=f]:active','press','f')+C(n+'#fcv[style*="cursor: grabbing"]','press','u')+'body.cud:not(.gp),body.cud:not(.gp) *{cursor:none!important}'}
CUA.w&&!TCH&&(cuMake(),addEventListener('resize',cuMake));
{const h=hud;hud=function(dt){h(dt);const f=hov&&hov.hp>0?'f':'';if((cv.dataset.cu||'')!=f)cv.dataset.cu=f}}
// річ чи вміння в руці самі стають курсором, як годиться
{const f=e=>{cuX=e.clientX;cuY=e.clientY;const o=!$('ghost').hidden;if(o!=document.body.classList.contains('cud'))document.body.classList.toggle('cud',o)};for(const n of['pointermove','pointerup','pointercancel','pointerdown'])addEventListener(n,f)}
// підказка не ховається під вістрям
{const t0=tip;tip=function(a,b,c){t0(a,b,c);if(GMP.on||TCH)return;const t=$('tt'),w=t.offsetWidth,h=t.offsetHeight,x=parseFloat(t.style.left),y=parseFloat(t.style.top);if(x+w<=cuX||x>=cuX+cuW||y+h<=cuY||y>=cuY+cuH)return;const r=cuX+cuW+4;t.style.left=(r+w<innerWidth-6?r:Math.max(6,cuX-w-10))+'px'}}
