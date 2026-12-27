// Повний екран: Escape лишається грі, а вихід лише за трьома швидкими натисканнями.
// на телефоні на весь екран стає зовнішня сторінка, у якій лежить рамка з грою
const FSD=TCP?TCP.document:document,inFs=()=>!!FSD.fullscreenElement,fsLock=()=>{try{navigator.keyboard&&navigator.keyboard.lock&&navigator.keyboard.lock(['Escape']).catch(()=>{});const o=TCP&&TCP.screen.orientation;if(o&&o.lock)o.lock('landscape').catch(()=>{})}catch(e){}};
function fsOn(){const r=FSD.documentElement;if(!r.requestFullscreen){note('Цей браузер не вміє повний екран');return}store('gc_fs',1);r.requestFullscreen({navigationUI:'hide'}).then(fsLock,()=>note('Браузер не дозволив повний екран'))}
const fsOff=()=>{store('gc_fs',0);FSD.exitFullscreen().catch(()=>{})},fsTog=()=>inFs()?fsOff():fsOn();
let fsE=[],fsW=0;addEventListener('keydown',e=>{if(e.code=='F11'){e.preventDefault();fsTog();return}if(e.code!='Escape'||e.repeat||!inFs())return;const n=performance.now();fsE=fsE.filter(t=>n-t<900);fsE.push(n);const h=$('fsh');if(fsE.length>=3){fsE=[];h.hidden=true;fsOff();return}h.textContent=fsE.length==2?'Ще раз Escape: вийти з повного екрана':'';h.hidden=fsE.length<2;clearTimeout(fsW);fsW=setTimeout(()=>h.hidden=true,1100)},true);
FSD.addEventListener('fullscreenchange',()=>{if(inFs())fsLock();$('fsb').textContent=inFs()?'Вийти з повного екрана':'На весь екран';size()});
$('fsb').onclick=()=>{SN.ui();fsTog()};
// якщо минулого разу грали на весь екран, перший клік по кнопці поверне його
if(!TCH)document.addEventListener('click',function f(e){if(load('gc_fs')===1&&!inFs()&&e.target.closest('button')&&e.target.id!='fsb'){document.removeEventListener('click',f);fsOn()}});
