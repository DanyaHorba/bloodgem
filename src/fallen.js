// Падіння людей: тіло справді падає, перекидається, махає руками й шукає ногами опору. Героя й духа малює той самий кістяк, що й у бою (art.js, рух fall),
// Сєву наперед малює tools/art/friends.py fall (boss/drop.js). airF дає кадр i з 24 на повний оберт, полотно квадратне, середина тіла в центрі.
let AIR={},AIRS=null;const AIRN=24;
function airSet(m,u){const i=new Image();i.onload=()=>{AIRS={m,i}};i.src=u}
function airF(k,i,y){i=((i%AIRN)+AIRN)%AIRN|0;const id=k+i+'|'+y;if(AIR[id])return AIR[id];
 if(k=='frsev'){if(!AIRS)return airF('tin',i,y);const[x,Y,w,h,ox,oy]=AIRS.m[i],c=cnv(110,110);c.getContext('2d').drawImage(AIRS.i,x,Y,w,h,55+ox,55+oy,w,h);return AIR[id]=c}
 const L=LOOK[k];if(!L||L[0]!='human')return null;const s=L[1],W=Math.ceil(s*4.1);return AIR[id]=render(human(L[2],'fall',i/AIRN),y,W,W,W/2,W/2+s*.95*.86|0,s,{})}
// хто падає в кінці гри; напрям погляду й куди перекидається
const airL=()=>[[S.p.cls,1.35],['tin',2.0],['frsev',0]];
let AIRQ=null;function airWarm(){if(!AIRQ){AIRQ=[];for(const[k,y]of airL())if(k!='frsev'||AIRS)for(let i=0;i<AIRN;i++)AIRQ.push([k,i,y])}if(AIRQ.length)airF(...AIRQ.shift())}
